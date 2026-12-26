import assert from 'node:assert/strict'
import test from 'node:test'
import type { GraphEdgeKind, GraphNodeKind, KnowledgeGraphEdge, KnowledgeGraphNode } from '../../data/knowledgeGraphTypes'
import { layoutKnowledgeGraph, nodeAtPoint, type GraphLayout, type GraphLayoutNode } from './layout'

function node(id: string, kind: GraphNodeKind = 'knowledge', order = 0): KnowledgeGraphNode {
  return {
    id,
    universityId: 'test-university',
    kind,
    chapterId: 'chapter-1',
    title: `${id}：微积分基本定理与典型应用`,
    subtitle: '',
    summary: '',
    prerequisiteIds: [],
    relatedIds: [],
    quizTopics: [],
    order,
  }
}

function edge(id: string, source: string, target: string, kind: GraphEdgeKind = 'prerequisite'): KnowledgeGraphEdge {
  return { id, source, target, kind }
}

function assertNoOverlap(layout: GraphLayout): void {
  for (const item of layout.nodes) {
    assert.ok(Number.isFinite(item.x) && Number.isFinite(item.y))
    assert.ok(item.width > 0 && item.height > 0)
    assert.ok(item.x >= 47.99 && item.y >= 47.99, `${item.id} lacks left/top padding`)
    assert.ok(item.x + item.width <= layout.width - 47.99, `${item.id} lacks right padding`)
    assert.ok(item.y + item.height <= layout.height - 47.99, `${item.id} lacks bottom padding`)
    for (const other of layout.nodes) {
      if (item.id >= other.id) continue
      const overlapX = Math.min(item.x + item.width, other.x + other.width) - Math.max(item.x, other.x)
      const overlapY = Math.min(item.y + item.height, other.y + other.height) - Math.max(item.y, other.y)
      assert.ok(overlapX <= 0 || overlapY <= 0, `${item.id} overlaps ${other.id}`)
    }
  }
}

function assertBoundaryEndpoints(layout: GraphLayout): void {
  const byId = new Map(layout.nodes.map((item) => [item.id, item]))
  for (const item of layout.edges) {
    assert.match(item.path, /^M -?[\d.]+ -?[\d.]+ C -?[\d.]+ -?[\d.]+, -?[\d.]+ -?[\d.]+, -?[\d.]+ -?[\d.]+$/)
    assert.ok(!item.path.includes('NaN'))
    const numbers = item.path.match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? []
    assert.equal(numbers.length, 8)
    for (const [rect, x, y] of [
      [byId.get(item.source)!, numbers[0], numbers[1]],
      [byId.get(item.target)!, numbers[6], numbers[7]],
    ] as [GraphLayoutNode, number, number][]) {
      const distanceToVertical = Math.min(Math.abs(x - rect.x), Math.abs(x - rect.x - rect.width))
      const distanceToHorizontal = Math.min(Math.abs(y - rect.y), Math.abs(y - rect.y - rect.height))
      const insideX = x >= rect.x - 0.02 && x <= rect.x + rect.width + 0.02
      const insideY = y >= rect.y - 0.02 && y <= rect.y + rect.height + 0.02
      assert.ok(insideX && insideY)
      assert.ok(distanceToVertical < 0.03 || distanceToHorizontal < 0.03,
        `edge endpoint is not on ${rect.id}'s boundary: point=${x},${y}, rect=${JSON.stringify(rect)}`)
    }
  }
}

test('global ring adapts to node count and title size without overlap', () => {
  for (const count of [0, 1, 2, 3, 4, 9, 24, 40]) {
    const nodes = Array.from({ length: count }, (_, index) => node(`chapter-${index}`, 'chapter', index))
    if (count > 3) nodes[1].title = '第三章 一元函数积分学的完整知识体系与广泛应用'
    const layout = layoutKnowledgeGraph(nodes, [], 'global')
    assert.equal(layout.nodes.length, count)
    assertNoOverlap(layout)
    assert.deepEqual(layoutKnowledgeGraph(nodes, [], 'global'), layout)
  }
})

test('roadmap mode arranges chapters in a compact serpentine learning route', () => {
  const nodes = Array.from({ length: 8 }, (_, index) => node(`chapter-${index}`, 'chapter', index))
  const layout = layoutKnowledgeGraph(nodes, [], 'roadmap')
  const byId = new Map(layout.nodes.map((item) => [item.id, item]))
  assertNoOverlap(layout)
  assert.equal(byId.get('chapter-0')?.y, byId.get('chapter-1')?.y)
  assert.ok(byId.get('chapter-2')!.y < byId.get('chapter-3')!.y)
  assert.equal(byId.get('chapter-2')?.x, byId.get('chapter-3')?.x)
  assert.ok(byId.get('chapter-5')!.x < byId.get('chapter-4')!.x)
  assert.ok(layout.width < 1200 && layout.height < 500)
})

test('chapter mode keeps the current chapter dominant and prerequisites in a separate lane', () => {
  const nodes = Array.from({ length: 8 }, (_, index) => node(`main-${index}`, 'knowledge', index))
  nodes.push(node('prior-a', 'knowledge', 0), node('prior-b', 'knowledge', 1))
  nodes[8].chapterId = 'chapter-0'
  nodes[9].chapterId = 'chapter-0'
  const edges = [edge('prior-main', 'prior-a', 'main-7'), edge('main-flow', 'main-0', 'main-1')]
  const layout = layoutKnowledgeGraph(nodes, edges, 'chapter')
  const byId = new Map(layout.nodes.map((item) => [item.id, item]))
  assertNoOverlap(layout)
  assertBoundaryEndpoints(layout)
  assert.ok(byId.get('prior-a')!.x + byId.get('prior-a')!.width < byId.get('main-0')!.x)
  assert.ok(layout.width < 1100 && layout.height < 800)
})

test('layered mode uses longest prerequisite depth and places children below parents', () => {
  const nodes = [
    node('chapter', 'chapter'),
    node('a', 'knowledge', 0),
    node('b', 'knowledge', 1),
    node('c', 'knowledge', 2),
    node('d', 'knowledge', 3),
    node('f', 'formula', 4),
    node('t', 'theorem', 5),
    node('orphan', 'formula', 6),
  ]
  nodes[4].formula = '∫ₐᵇ f(x) dx = F(b) − F(a)'
  const edges = [
    edge('ac', 'a', 'c'),
    edge('bc', 'b', 'c'),
    edge('cd', 'c', 'd'),
    edge('cf', 'c', 'f', 'contains'),
    edge('ct', 'c', 't', 'contains'),
    edge('missing', 'a', 'not-in-input'),
    edge('self', 'd', 'd'),
  ]
  const layout = layoutKnowledgeGraph(nodes, edges, 'layered')
  const byId = new Map(layout.nodes.map((item) => [item.id, item]))
  assert.equal(byId.get('a')?.depth, 0)
  assert.equal(byId.get('b')?.depth, 0)
  assert.equal(byId.get('c')?.depth, 1)
  assert.equal(byId.get('d')?.depth, 2)
  for (const child of ['f', 't']) {
    assert.ok(byId.get(child)!.y > byId.get('c')!.y + byId.get('c')!.height)
    assert.equal(byId.get(child)!.x + byId.get(child)!.width / 2, byId.get('c')!.x + byId.get('c')!.width / 2)
  }
  assert.equal(layout.edges.length, 5)
  assertNoOverlap(layout)
  assertBoundaryEndpoints(layout)
  assert.deepEqual(layoutKnowledgeGraph(nodes, edges, 'layered'), layout)
})

test('dense layers grow vertically and cycles terminate deterministically', () => {
  const nodes = Array.from({ length: 30 }, (_, index) => node(`k${index}`, 'knowledge', index))
  const edges = nodes.slice(1).map((item, index) => edge(`e${index}`, 'k0', item.id))
  edges.push(edge('cycle-a', 'k1', 'k2'), edge('cycle-b', 'k2', 'k1'))
  const layout = layoutKnowledgeGraph(nodes, edges, 'layered')
  assert.ok(layout.nodes.filter((item) => item.depth === 0).length >= 1)
  assert.ok(layout.nodes.every((item) => Number.isInteger(item.depth) && item.depth >= 0))
  assert.ok(layout.height > 2000)
  assertNoOverlap(layout)
  assertBoundaryEndpoints(layout)
  assert.deepEqual(layoutKnowledgeGraph(nodes, edges, 'layered'), layout)
})

test('nodeAtPoint uses inclusive bounds and returns the last rendered node', () => {
  const layout = layoutKnowledgeGraph([node('a', 'chapter'), node('b', 'chapter')], [], 'global')
  const last = layout.nodes[layout.nodes.length - 1]
  assert.equal(nodeAtPoint(layout, last.x, last.y), last)
  assert.equal(nodeAtPoint(layout, last.x + last.width, last.y + last.height), last)
  assert.equal(nodeAtPoint(layout, -1, -1), undefined)

  const overlapping: GraphLayout = {
    width: 100,
    height: 100,
    edges: [],
    nodes: [
      { id: 'bottom', x: 0, y: 0, width: 20, height: 20, depth: 0, kind: 'chapter' },
      { id: 'top', x: 0, y: 0, width: 20, height: 20, depth: 0, kind: 'chapter' },
    ],
  }
  assert.equal(nodeAtPoint(overlapping, 10, 10)?.id, 'top')
})

test('only supplied nodes are laid out and duplicate ids are collapsed', () => {
  const layout = layoutKnowledgeGraph([
    node('a', 'knowledge'),
    node('a', 'knowledge'),
    node('b', 'theorem'),
  ], [edge('ab', 'a', 'b', 'related')], 'layered')
  assert.deepEqual(layout.nodes.map((item) => item.id).sort(), ['a', 'b'])
  assert.equal(layout.edges.length, 1)
  assertNoOverlap(layout)
})
