import type {
  GraphEdgeKind,
  GraphNodeKind,
  KnowledgeGraphEdge,
  KnowledgeGraphNode,
} from '../../data/knowledgeGraphTypes'

export interface GraphLayoutNode {
  id: string
  x: number
  y: number
  width: number
  height: number
  depth: number
  kind: GraphNodeKind
}

export interface GraphLayoutEdge {
  id: string
  source: string
  target: string
  kind: GraphEdgeKind
  path: string
}

export interface GraphLayout {
  nodes: GraphLayoutNode[]
  edges: GraphLayoutEdge[]
  width: number
  height: number
}

const PADDING = 48
const NODE_GAP = 28
const COLUMN_GAP = 112
const SECTION_GAP = 88
const RING_GAP = 24

interface Rect {
  x: number
  y: number
  width: number
  height: number
}

interface ColumnEntry {
  node: KnowledgeGraphNode
  rect: Rect
  children: KnowledgeGraphNode[]
}

function round(value: number): number {
  return Math.round(value * 100) / 100
}

/** Approximate SVG text width without a DOM: CJK/full-width glyphs take one em. */
function textUnits(text: string): number {
  let units = 0
  for (const char of text) {
    const code = char.codePointAt(0) ?? 0
    if (/\s/u.test(char)) units += 0.34
    else if (code >= 0x2e80) units += 1
    else if ('MW@#%&'.includes(char)) units += 0.86
    else if ('il.,:;\'`|!'.includes(char)) units += 0.3
    else units += 0.58
  }
  return units
}

function estimateSize(node: KnowledgeGraphNode): { width: number; height: number } {
  const isFormula = node.kind === 'formula'
  const fontSize = node.kind === 'chapter' ? 15 : node.kind === 'knowledge' ? 14 : 13
  const text = (isFormula ? node.formula?.trim() || node.title : node.title).replace(/\s+/gu, ' ').trim()
  const horizontalPadding = 36
  const ranges: Record<GraphNodeKind, [number, number]> = {
    chapter: [168, 272],
    knowledge: [184, 272],
    formula: [176, 288],
    theorem: [176, 264],
  }
  const [minWidth, maxWidth] = ranges[node.kind]
  const width = Math.min(maxWidth, Math.max(minWidth, Math.ceil(textUnits(text || ' ') * fontSize + horizontalPadding)))
  const innerWidth = width - horizontalPadding
  const lines = Math.max(1, Math.ceil((textUnits(text || ' ') * fontSize) / innerWidth))
  const baseHeight = node.kind === 'chapter' ? 96 : node.kind === 'knowledge' ? 84 : 78
  return { width, height: baseHeight + (lines - 1) * 18 }
}

function rectCenter(rect: Rect): { x: number; y: number } {
  return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 }
}

function rectanglesOverlap(a: Rect, b: Rect, gap: number): boolean {
  return Math.abs(a.x + a.width / 2 - b.x - b.width / 2) < (a.width + b.width) / 2 + gap
    && Math.abs(a.y + a.height / 2 - b.y - b.height / 2) < (a.height + b.height) / 2 + gap
}

function ringRects(nodes: KnowledgeGraphNode[]): Rect[] {
  const sizes = nodes.map(estimateSize)
  if (nodes.length <= 1) {
    const size = sizes[0] ?? { width: 0, height: 0 }
    return [{ x: -size.width / 2, y: -size.height / 2, ...size }]
  }

  const count = nodes.length
  const circumference = sizes.reduce((sum, size) => sum + size.width + NODE_GAP, 0)
  const largestHalfSize = Math.max(...sizes.map((size) => Math.max(size.width, size.height))) / 2
  let radius = Math.max(circumference / (2 * Math.PI), largestHalfSize + RING_GAP)
  const angles = nodes.map((_, index) => -Math.PI / 2 + (index * 2 * Math.PI) / count)
  const makeRects = (r: number): Rect[] => sizes.map((size, index) => ({
    x: Math.cos(angles[index]) * r - size.width / 2,
    y: Math.sin(angles[index]) * r - size.height / 2,
    ...size,
  }))
  const hasCollision = (rects: Rect[]): boolean => {
    for (let i = 0; i < rects.length; i += 1) {
      for (let j = i + 1; j < rects.length; j += 1) {
        if (rectanglesOverlap(rects[i], rects[j], RING_GAP)) return true
      }
    }
    return false
  }

  // Expanding the ring eventually separates every pair because the angles differ.
  let safeRadius = radius
  while (hasCollision(makeRects(safeRadius))) safeRadius += Math.max(12, safeRadius * 0.08)

  // Keep the ring compact while retaining the verified collision-free radius.
  let unsafeRadius = radius
  for (let iteration = 0; iteration < 28; iteration += 1) {
    const candidate = (unsafeRadius + safeRadius) / 2
    if (hasCollision(makeRects(candidate))) unsafeRadius = candidate
    else safeRadius = candidate
  }
  return makeRects(safeRadius)
}

function knowledgeDepths(
  knowledge: KnowledgeGraphNode[],
  edges: KnowledgeGraphEdge[],
): Map<string, number> {
  const ids = new Set(knowledge.map((node) => node.id))
  const predecessors = new Map<string, Set<string>>(knowledge.map((node) => [node.id, new Set<string>()]))
  for (const edge of edges) {
    if (edge.kind === 'prerequisite' && ids.has(edge.source) && ids.has(edge.target) && edge.source !== edge.target) {
      predecessors.get(edge.target)?.add(edge.source)
    }
  }
  // The API also carries prerequisite ids; honor them when an edge was filtered out.
  for (const node of knowledge) {
    for (const id of node.prerequisiteIds) {
      if (id !== node.id && ids.has(id)) predecessors.get(node.id)?.add(id)
    }
  }

  const successors = new Map<string, Set<string>>(knowledge.map((node) => [node.id, new Set<string>()]))
  const indegree = new Map<string, number>()
  for (const node of knowledge) {
    const parents = predecessors.get(node.id) ?? new Set<string>()
    indegree.set(node.id, parents.size)
    for (const parent of parents) successors.get(parent)?.add(node.id)
  }

  const depths = new Map<string, number>()
  const queue = knowledge.filter((node) => indegree.get(node.id) === 0).map((node) => node.id)
  for (let cursor = 0; cursor < queue.length; cursor += 1) {
    const id = queue[cursor]
    const depth = depths.get(id) ?? 0
    for (const child of successors.get(id) ?? []) {
      depths.set(child, Math.max(depths.get(child) ?? 0, depth + 1))
      const remaining = (indegree.get(child) ?? 0) - 1
      indegree.set(child, remaining)
      if (remaining === 0) queue.push(child)
    }
  }

  // Cycles have no topological order. Seed each remaining component from resolved
  // predecessors, ignoring back edges deterministically rather than looping forever.
  let remaining = knowledge.filter((node) => !depths.has(node.id))
  while (remaining.length > 0) {
    const next: KnowledgeGraphNode[] = []
    let progressed = false
    for (const node of remaining) {
      let depth = 0
      for (const parent of predecessors.get(node.id) ?? []) {
        if (depths.has(parent)) depth = Math.max(depth, (depths.get(parent) ?? 0) + 1)
      }
      if (depth > 0) {
        depths.set(node.id, depth)
        progressed = true
      } else next.push(node)
    }
    if (!progressed) {
      for (const node of next) depths.set(node.id, 0)
      break
    }
    remaining = next
  }
  return depths
}

function childParents(
  children: KnowledgeGraphNode[],
  knowledge: KnowledgeGraphNode[],
  edges: KnowledgeGraphEdge[],
): Map<string, string> {
  const knowledgeIds = new Set(knowledge.map((node) => node.id))
  const parents = new Map<string, string>()
  for (const edge of edges) {
    if (edge.kind === 'contains' && knowledgeIds.has(edge.source) && children.some((node) => node.id === edge.target)) {
      if (!parents.has(edge.target)) parents.set(edge.target, edge.source)
    }
  }
  for (const child of children) {
    if (parents.has(child.id)) continue
    const candidates = knowledge.filter((node) => node.chapterId === child.chapterId)
    if (candidates.length > 0) {
      candidates.sort((a, b) => a.order - b.order || a.id.localeCompare(b.id))
      parents.set(child.id, candidates[0].id)
    }
  }
  return parents
}

function roadmapRects(nodes: KnowledgeGraphNode[]): Rect[] {
  const count = nodes.length
  const columns = count <= 8 ? 3 : 4
  const cardWidth = 264
  const cardHeight = 96
  const gapX = 44
  const gapY = 54
  return nodes.map((_, index) => {
    const row = Math.floor(index / columns)
    const column = row % 2 === 0 ? index % columns : columns - 1 - (index % columns)
    return {
      x: column * (cardWidth + gapX),
      y: row * (cardHeight + gapY),
      width: cardWidth,
      height: cardHeight,
    }
  })
}

function chapterRects(nodes: KnowledgeGraphNode[]): Rect[] {
  if (!nodes.length) return []
  const chapterCounts = new Map<string, number>()
  for (const node of nodes) chapterCounts.set(node.chapterId, (chapterCounts.get(node.chapterId) ?? 0) + 1)
  const mainChapterId = [...chapterCounts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0][0]
  const main = nodes.filter((node) => node.chapterId === mainChapterId).sort((a, b) => a.order - b.order || a.id.localeCompare(b.id))
  const external = nodes.filter((node) => node.chapterId !== mainChapterId).sort((a, b) => a.order - b.order || a.id.localeCompare(b.id))
  const columns = main.length > 6 ? 2 : 1
  const cardWidth = 264
  const cardHeight = 84
  const gapX = 40
  const gapY = 24
  const externalWidth = 248
  const bridgeWidth = 104
  const rows = Math.ceil(main.length / columns)
  const mainHeight = rows * cardHeight + Math.max(0, rows - 1) * gapY
  const externalHeight = external.length * cardHeight + Math.max(0, external.length - 1) * gapY
  const height = Math.max(mainHeight, externalHeight)
  const positions = new Map<string, Rect>()
  main.forEach((node, index) => {
    const row = Math.floor(index / columns)
    const column = row % 2 === 0 ? index % columns : columns - 1 - (index % columns)
    positions.set(node.id, {
      x: externalWidth + bridgeWidth + column * (cardWidth + gapX),
      y: (height - mainHeight) / 2 + row * (cardHeight + gapY),
      width: cardWidth,
      height: cardHeight,
    })
  })
  external.forEach((node, index) => {
    positions.set(node.id, {
      x: 0,
      y: (height - externalHeight) / 2 + index * (cardHeight + gapY),
      width: externalWidth,
      height: cardHeight,
    })
  })
  return nodes.map((node) => positions.get(node.id)!)
}

function layeredRects(
  nodes: KnowledgeGraphNode[],
  edges: KnowledgeGraphEdge[],
): { rects: Rect[]; depths: Map<string, number> } {
  const chapters = nodes.filter((node) => node.kind === 'chapter')
  const knowledge = nodes.filter((node) => node.kind === 'knowledge')
  const children = nodes.filter((node) => node.kind === 'formula' || node.kind === 'theorem')
  const depths = knowledgeDepths(knowledge, edges)
  const parents = childParents(children, knowledge, edges)
  const childrenByParent = new Map<string, KnowledgeGraphNode[]>()
  const unparented: KnowledgeGraphNode[] = []
  for (const child of children) {
    const parent = parents.get(child.id)
    if (parent && knowledge.some((node) => node.id === parent)) {
      const siblings = childrenByParent.get(parent) ?? []
      siblings.push(child)
      childrenByParent.set(parent, siblings)
    } else unparented.push(child)
  }

  const byDepth = new Map<number, KnowledgeGraphNode[]>()
  for (const node of knowledge) {
    const depth = depths.get(node.id) ?? 0
    const column = byDepth.get(depth) ?? []
    column.push(node)
    byDepth.set(depth, column)
  }
  const maxDepth = Math.max(0, ...byDepth.keys())
  const columns: ColumnEntry[][] = []
  for (let depth = 0; depth <= maxDepth; depth += 1) {
    const entries = (byDepth.get(depth) ?? []).map((node) => ({
      node,
      rect: { x: 0, y: 0, ...estimateSize(node) },
      children: childrenByParent.get(node.id) ?? [],
    }))
    // A deterministic secondary sort keeps equal-order records stable but predictable.
    entries.sort((a, b) => a.node.order - b.node.order || a.node.id.localeCompare(b.node.id))
    if (depth === 0) entries.push(...unparented.map((node) => ({
      node,
      rect: { x: 0, y: 0, ...estimateSize(node) },
      children: [],
    })))
    columns.push(entries)
  }

  const childSizes = new Map<string, { width: number; height: number }>(
    children.map((node) => [node.id, estimateSize(node)]),
  )
  const columnWidths = columns.map((entries) => Math.max(
    0,
    ...entries.flatMap((entry) => [entry.rect.width, ...entry.children.map((child) => childSizes.get(child.id)?.width ?? 0)]),
  ))
  const columnHeights = columns.map((entries) => entries.reduce((sum, entry, index) => {
    const childHeights = entry.children.reduce((height, child) => height + (childSizes.get(child.id)?.height ?? 0), 0)
    const childrenHeight = childHeights + Math.max(0, entry.children.length - 1) * NODE_GAP
    return sum + entry.rect.height + (entry.children.length > 0 ? NODE_GAP + childrenHeight : 0)
      + (index > 0 ? NODE_GAP : 0)
  }, 0))
  const contentHeight = Math.max(1, ...columnHeights)
  const columnsWidth = columnWidths.reduce((sum, width) => sum + width, 0)
    + Math.max(0, columns.length - 1) * COLUMN_GAP

  const chapterRects = chapters.map((node) => ({ ...estimateSize(node), x: 0, y: 0 }))
  const chaptersWidth = chapterRects.reduce((sum, rect) => sum + rect.width, 0)
    + Math.max(0, chapterRects.length - 1) * NODE_GAP
  const width = Math.max(columnsWidth, chaptersWidth)
  const ribbonHeight = chapterRects.length > 0 ? Math.max(...chapterRects.map((rect) => rect.height)) : 0
  const mainTop = ribbonHeight > 0 ? ribbonHeight + SECTION_GAP : 0
  const height = mainTop + contentHeight
  const graphLeft = (width - columnsWidth) / 2
  const result: Rect[] = []

  let chapterX = (width - chaptersWidth) / 2
  const chapterY = (ribbonHeight - (chapterRects[0]?.height ?? 0)) / 2
  for (const rect of chapterRects) {
    result.push({ ...rect, x: chapterX, y: chapterY })
    chapterX += rect.width + NODE_GAP
  }

  let columnX = graphLeft
  columns.forEach((entries, depth) => {
    const columnHeight = columnHeights[depth]
    const columnWidth = columnWidths[depth]
    const columnCenter = columnX + columnWidth / 2
    const surplus = contentHeight - columnHeight
    let y = mainTop + (entries.length > 1 ? surplus / 2 : surplus)
    for (const entry of entries) {
      result.push({
        ...entry.rect,
        x: columnCenter - entry.rect.width / 2,
        y,
      })
      y += entry.rect.height
      if (entry.children.length > 0) {
        y += NODE_GAP
        for (const child of entry.children) {
          const size = childSizes.get(child.id) ?? estimateSize(child)
          result.push({ ...size, x: columnCenter - size.width / 2, y })
          y += size.height + NODE_GAP
        }
        y -= NODE_GAP
      }
      y += NODE_GAP
    }
    columnX += columnWidth + COLUMN_GAP
  })

  const rectById = new Map<string, Rect>()
  let cursor = 0
  const claim = (node: KnowledgeGraphNode): void => {
    rectById.set(node.id, result[cursor])
    cursor += 1
  }
  chapters.forEach(claim)
  columns.flat().forEach((entry) => {
    claim(entry.node)
    entry.children.forEach(claim)
  })
  return { rects: nodes.map((node) => rectById.get(node.id)!), depths }
}

/** Intersect the ray from a rectangle's center with its boundary. */
function boundaryPoint(rect: Rect, towardX: number, towardY: number): { x: number; y: number } {
  const center = rectCenter(rect)
  const length = Math.hypot(towardX, towardY)
  if (length < 0.0001) return { x: center.x + rect.width / 2, y: center.y }
  const dx = towardX / length
  const dy = towardY / length
  const scale = 1 / Math.max(
    Math.abs(dx) > 0.000001 ? Math.abs(dx) / (rect.width / 2) : 0,
    Math.abs(dy) > 0.000001 ? Math.abs(dy) / (rect.height / 2) : 0,
  )
  return { x: center.x + dx * scale, y: center.y + dy * scale }
}

function edgePath(source: Rect, target: Rect): string {
  const fromCenter = rectCenter(source)
  const toCenter = rectCenter(target)
  const dx = toCenter.x - fromCenter.x
  const dy = toCenter.y - fromCenter.y
  const start = boundaryPoint(source, dx, dy)
  const end = boundaryPoint(target, -dx, -dy)
  const horizontal = Math.abs(dx) >= Math.abs(dy)
  const bend = Math.max(32, (horizontal ? Math.abs(dx) : Math.abs(dy)) * 0.45)
  const direction = horizontal ? Math.sign(dx) || 1 : Math.sign(dy) || 1
  const c1 = horizontal
    ? { x: start.x + bend * direction, y: start.y }
    : { x: start.x, y: start.y + bend * direction }
  const c2 = horizontal
    ? { x: end.x - bend * direction, y: end.y }
    : { x: end.x, y: end.y - bend * direction }
  return `M ${round(start.x)} ${round(start.y)} C ${round(c1.x)} ${round(c1.y)}, ${round(c2.x)} ${round(c2.y)}, ${round(end.x)} ${round(end.y)}`
}

export function layoutKnowledgeGraph(
  nodes: KnowledgeGraphNode[],
  edges: KnowledgeGraphEdge[],
  mode: 'global' | 'roadmap' | 'chapter' | 'layered',
): GraphLayout {
  const input = nodes.map((node, index) => ({ node, index }))
  const unique = input
    .filter(({ node }, index) => input.findIndex((entry) => entry.node.id === node.id) === index)
    .map(({ node }, index) => ({ node, index }))
  const layered = mode === 'layered'
    ? layeredRects(unique.map(({ node }) => node), edges)
    : undefined
  const rects = mode === 'roadmap'
    ? roadmapRects(unique.map(({ node }) => node))
    : mode === 'chapter'
      ? chapterRects(unique.map(({ node }) => node))
      : layered?.rects ?? ringRects(unique.map(({ node }) => node))

  let minX = Number.POSITIVE_INFINITY
  let minY = Number.POSITIVE_INFINITY
  let maxX = Number.NEGATIVE_INFINITY
  let maxY = Number.NEGATIVE_INFINITY
  for (const rect of rects) {
    minX = Math.min(minX, rect.x)
    minY = Math.min(minY, rect.y)
    maxX = Math.max(maxX, rect.x + rect.width)
    maxY = Math.max(maxY, rect.y + rect.height)
  }
  const hasNodes = rects.length > 0
  const offsetX = hasNodes ? PADDING - minX : PADDING
  const offsetY = hasNodes ? PADDING - minY : PADDING
  const rectById = new Map(unique.map(({ node }, index) => [node.id, rects[index]]))
  const layoutNodes: GraphLayoutNode[] = unique.map(({ node, index }) => {
    const rect = rects[index]
    return {
      id: node.id,
      x: round(rect.x + offsetX),
      y: round(rect.y + offsetY),
      width: rect.width,
      height: rect.height,
      depth: layered?.depths.get(node.id) ?? 0,
      kind: node.kind,
    }
  })
  const layoutEdges: GraphLayoutEdge[] = []
  for (const edge of edges) {
    if (edge.source === edge.target) continue
    const source = rectById.get(edge.source)
    const target = rectById.get(edge.target)
    if (!source || !target) continue
    layoutEdges.push({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      kind: edge.kind,
      path: edgePath(
        { ...source, x: source.x + offsetX, y: source.y + offsetY },
        { ...target, x: target.x + offsetX, y: target.y + offsetY },
      ),
    })
  }

  return {
    nodes: layoutNodes,
    edges: layoutEdges,
    width: hasNodes ? Math.ceil(maxX - minX + PADDING * 2) : PADDING * 2,
    height: hasNodes ? Math.ceil(maxY - minY + PADDING * 2) : PADDING * 2,
  }
}

export function nodeAtPoint(layout: GraphLayout, x: number, y: number): GraphLayoutNode | undefined {
  // Later nodes render on top, so reverse traversal matches SVG paint order.
  for (let index = layout.nodes.length - 1; index >= 0; index -= 1) {
    const node = layout.nodes[index]
    if (x >= node.x && x <= node.x + node.width && y >= node.y && y <= node.y + node.height) return node
  }
  return undefined
}
