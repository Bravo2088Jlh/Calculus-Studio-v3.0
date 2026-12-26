import test from 'node:test'
import assert from 'node:assert/strict'
import { COURSES } from '@/data/courses'
import { KNOWLEDGE_CONCEPTS } from '@/data/knowledgeGraphCatalog'
import { getGraphNode, getKnowledgeGraph, graphNodeContent, KNOWLEDGE_GRAPHS } from '@/data/knowledgeGraph'
import { QUIZ_CHAPTERS } from '@/data/quiz-bank/chapters'
import { highlightedNodeIds } from '@/components/knowledge-graph/graphUtils'
import { calculateMastery, learningAttempts } from '@/quiz/masteryCalculator'
import type { QuizAttempt, QuizChapterId, QuizQuestion } from '@/quiz/types'
import {
  assessKnowledgeGraph,
  buildLearningPath,
  GRAPH_MINIMUM_SAMPLES,
  knowledgeGraphSummary,
  weakKnowledgeNodes,
} from '@/services/knowledgeGraphMastery'

const universities = ['dlut', 'tongji', 'pku'] as const

function questions(topic: string, chapter: QuizChapterId, count: number, prefix = topic): QuizQuestion[] {
  return Array.from({ length: count }, (_, index) => ({
    id: `kg-test:${prefix}:${index}`,
    templateId: `kg-test-template:${prefix}:${index}`,
    kind: 'truefalse',
    chapter,
    topic,
    difficulty: 'basic',
    stem: `测试题 ${index + 1}`,
    answer: 'true',
    misconception: '测试干扰项',
    explanation: ['测试解析'],
    source: 'knowledge-graph.test.ts',
  }))
}

function attempt(rows: readonly QuizQuestion[], correct: number, submittedAt = 1): QuizAttempt {
  return {
    id: `kg-attempt-${submittedAt}`,
    paperId: `kg-paper-${submittedAt}`,
    submittedAt,
    source: 'random',
    config: {
      chapters: [...new Set(rows.map(row => row.chapter))],
      kind: 'mixed',
      count: rows.length,
      difficulty: 'mixed',
      shuffleQuestions: false,
      shuffleOptions: false,
    },
    items: rows.map(row => ({ questionId: row.id, optionOrder: [] })),
    answers: rows.map((row, index) => ({
      questionId: row.id,
      answer: index < correct ? row.answer : row.answer === 'true' ? 'false' : 'true',
      correct: index < correct,
    })),
    correctCount: correct,
    total: rows.length,
    accuracy: rows.length ? Math.round(100 * correct / rows.length) : 0,
    score: rows.length ? Math.round(100 * correct / rows.length) : 0,
  }
}

test('canonical catalog has valid topics, symmetric relations and an acyclic prerequisite DAG', () => {
  const validTopics = new Set(QUIZ_CHAPTERS.flatMap(chapter => chapter.topics))
  for (const concept of Object.values(KNOWLEDGE_CONCEPTS)) {
    assert(concept.quizTopics.every(topic => validTopics.has(topic)), concept.id)
    assert.equal(new Set(concept.prerequisites).size, concept.prerequisites.length, concept.id)
    assert.equal(new Set(concept.related).size, concept.related.length, concept.id)
    for (const prerequisite of concept.prerequisites) {
      assert(KNOWLEDGE_CONCEPTS[prerequisite], `${concept.id} -> ${prerequisite}`)
      assert.notEqual(prerequisite, concept.id)
    }
    for (const related of concept.related) {
      assert(KNOWLEDGE_CONCEPTS[related], `${concept.id} -> ${related}`)
      assert.notEqual(related, concept.id)
      assert(KNOWLEDGE_CONCEPTS[related].related.includes(concept.id), `${concept.id} relation is not symmetric`)
    }
  }
  const done = new Set<string>()
  const active = new Set<string>()
  const visit = (id: string) => {
    assert(!active.has(id), `concept prerequisite cycle at ${id}`)
    if (done.has(id)) return
    active.add(id)
    KNOWLEDGE_CONCEPTS[id].prerequisites.forEach(visit)
    active.delete(id)
    done.add(id)
  }
  Object.keys(KNOWLEDGE_CONCEPTS).forEach(visit)
})

test('three graphs are independent, complete and use actual section/card ownership', () => {
  assert.deepEqual(Object.keys(KNOWLEDGE_GRAPHS).sort(), [...universities].sort())
  const allIds = new Set<string>()
  for (const universityId of universities) {
    const graph = KNOWLEDGE_GRAPHS[universityId]
    const course = COURSES[universityId]
    assert.equal(graph.universityId, universityId)
    assert.equal(new Set(graph.nodes.map(node => node.id)).size, graph.nodes.length)
    assert(graph.nodes.every(node => node.universityId === universityId && node.id.startsWith(`kg:${universityId}:`)))
    assert(graph.edges.every(edge => edge.source.startsWith(`kg:${universityId}:`) && edge.target.startsWith(`kg:${universityId}:`)))
    for (const id of graph.nodes.map(node => node.id)) {
      assert(!allIds.has(id), `cross-version node collision: ${id}`)
      allIds.add(id)
    }
    const sectionNodes = graph.nodes.filter(node => node.kind === 'knowledge')
    assert.equal(sectionNodes.length, course.sections.length)
    for (const section of course.sections) {
      const node = getGraphNode(graph, `kg:${universityId}:section:${section.id}`)
      assert(node, section.id)
      assert.equal(node?.sectionId, section.id)
      assert.equal(node?.summary, section.intro)
    }
    for (const section of course.sections) {
      for (const card of section.cards) {
        if (!['theorem', 'corollary', 'formula'].includes(card.kind)) continue
        const node = getGraphNode(graph, `kg:${universityId}:card:${card.id}`)
        assert(node, card.id)
        assert.equal(node?.sectionId, card.sectionId)
        assert.equal(node?.summary, card.brief)
        assert.equal(node?.kind, card.kind === 'formula' ? 'formula' : 'theorem')
        if (card.kind === 'formula') assert.equal(node?.formula, card.formulas?.[0])
      }
    }
    const content = graphNodeContent(graph, graph.nodes.find(node => node.kind === 'formula')!)
    assert.equal(content.card?.sectionId, content.section?.id)
  }
})

test('all edge endpoints exist, edges are unique and every prerequisite path is acyclic', () => {
  for (const universityId of universities) {
    const graph = KNOWLEDGE_GRAPHS[universityId]
    const byId = new Map(graph.nodes.map(node => [node.id, node]))
    const edgeKeys = new Set<string>()
    for (const edge of graph.edges) {
      assert(byId.has(edge.source), `${edge.id} source`)
      assert(byId.has(edge.target), `${edge.id} target`)
      assert.notEqual(edge.source, edge.target, edge.id)
      const key = `${edge.kind}:${edge.source}:${edge.target}`
      assert(!edgeKeys.has(key), key)
      edgeKeys.add(key)
    }
    for (const node of graph.nodes) {
      for (const prerequisite of node.prerequisiteIds) {
        assert(byId.has(prerequisite), `${node.id} missing prerequisite ${prerequisite}`)
        assert(edgeKeys.has(`prerequisite:${prerequisite}:${node.id}`), `${prerequisite} -> ${node.id}`)
      }
      for (const related of node.relatedIds) assert(byId.has(related), `${node.id} missing related ${related}`)
    }
    const done = new Set<string>()
    const active = new Set<string>()
    const visit = (node: KnowledgeNode) => {
      assert(!active.has(node.id), `${universityId}: prerequisite cycle at ${node.id}`)
      if (done.has(node.id)) return
      active.add(node.id)
      for (const id of node.prerequisiteIds) visit(byId.get(id)!)
      active.delete(node.id)
      done.add(node.id)
    }
    graph.nodes.forEach(visit)
  }
})

type KnowledgeNode = (typeof KNOWLEDGE_GRAPHS)['dlut']['nodes'][number]

test('knowledge state follows BKT evidence rules and repeats never inflate totals', () => {
  // 30 题不再是解锁条件，旧门槛只用于历史掌握分对照
  assert.equal(GRAPH_MINIMUM_SAMPLES, 30)
  const graph = KNOWLEDGE_GRAPHS.dlut
  const targetId = 'kg:dlut:section:dut-2-2'
  const bank = questions('求导基本公式', 2, 36)
  const first = attempt(bank.slice(0, 29), 29)
  const repeat = attempt(bank.slice(0, 29), 29, 2)
  const thirtieth = attempt(bank.slice(29, 30), 1, 3)

  // 一条证据都没有时不给概率，状态为证据不足
  const empty = assessKnowledgeGraph(graph, [], [])
  assert.equal(empty[targetId].status, 'insufficient')
  assert.equal(empty[targetId].score, null)
  assert.equal(empty[targetId].probability, null)

  const at29 = assessKnowledgeGraph(graph, [first], bank)
  assert.equal(at29[targetId].total, 29)
  assert.notEqual(at29[targetId].status, 'insufficient')
  assert.notEqual(at29[targetId].score, null)
  assert.equal(at29[targetId].remaining, 0)
  assert.equal(at29[targetId].evidenceTier, 'strong')
  // 旧口径的 30 题门槛仍然保留，用于历史掌握分对照
  assert.equal(calculateMastery(learningAttempts([first], bank), 30).score, null)

  // 重复练习不重复计数
  const repeated = assessKnowledgeGraph(graph, [first, repeat], bank)
  assert.equal(repeated[targetId].total, 29)
  assert.equal(repeated[targetId].correct, 29)

  const at30 = assessKnowledgeGraph(graph, [first, repeat, thirtieth], bank)
  assert.equal(at30[targetId].total, 30)
  assert.equal(at30[targetId].status, 'mastered')
  assert.equal(at30[targetId].remaining, 0)
})

test('cards inherit section mastery and chapters merge unique quiz topics', () => {
  const graph = KNOWLEDGE_GRAPHS.dlut
  const bank = questions('求导基本公式', 2, 30)
  const mastery = assessKnowledgeGraph(graph, [attempt(bank, 30)], bank)
  const section = mastery['kg:dlut:section:dut-2-2']
  for (const node of graph.nodes.filter(node => node.sectionId === 'dut-2-2' && (node.kind === 'theorem' || node.kind === 'formula'))) {
    assert.deepEqual(mastery[node.id], section, node.id)
  }
  const chapter = mastery['kg:dlut:chapter:dut-ch2']
  assert.equal(chapter.total, 30, 'a topic must not be counted once per section or card')
  assert.equal(chapter.score, 100)
})

test('learning path puts every prerequisite before its target and labels the target', () => {
  const graph = KNOWLEDGE_GRAPHS.dlut
  const mastery = assessKnowledgeGraph(graph, [], [])
  const targetId = 'kg:dlut:section:dut-2-2'
  const path = buildLearningPath(graph, mastery, targetId)
  assert.equal(path.at(-1)?.nodeId, targetId)
  assert.match(path.at(-1)!.reason, /目标节点/)
  assert.match(path.at(-1)!.reason, /尚无足够作答证据/)
  assert.match(path.at(-1)!.reason, /0 条独立作答/)
  const positions = new Map(path.map((step, index) => [step.nodeId, index]))
  const byId = new Map(graph.nodes.map(node => [node.id, node]))
  for (const step of path) {
    for (const prerequisite of byId.get(step.nodeId)!.prerequisiteIds) {
      assert(positions.has(prerequisite), `missing ancestor ${prerequisite}`)
      assert(positions.get(prerequisite)! < positions.get(step.nodeId)!)
    }
  }
  assert.deepEqual(buildLearningPath(graph, mastery, 'kg:dlut:section:missing'), [])
})

test('node highlighting follows prerequisite and direct relation neighborhoods, not the whole graph', () => {
  const graph = KNOWLEDGE_GRAPHS.dlut
  const targetId = 'kg:dlut:section:dut-2-8'
  const highlighted = highlightedNodeIds(graph, targetId)
  assert(highlighted.has(targetId))
  assert(highlighted.has('kg:dlut:section:dut-2-7'))
  assert(highlighted.size < graph.nodes.length)
  assert(!highlighted.has('kg:dlut:section:dut-10-1'))
  const formula = graph.nodes.find(node => node.kind === 'formula' && node.sectionId === 'dut-2-8')!
  const formulaHighlight = highlightedNodeIds(graph, formula.id)
  assert(formulaHighlight.has(formula.id))
  assert(formulaHighlight.has(`kg:dlut:section:${formula.sectionId}`))
})

test('weak nodes exclude evidence-free nodes and summary reports real assessed counts', () => {
  const graph = KNOWLEDGE_GRAPHS.dlut
  const weakRows = questions('求导基本公式', 2, 30, 'weak')
  const developingRows = questions('导数定义', 2, 30, 'developing')
  const mastery = assessKnowledgeGraph(graph, [attempt(weakRows, 0), attempt(developingRows, 20, 2)], [...weakRows, ...developingRows])
  const weak = weakKnowledgeNodes(graph, mastery)
  assert.equal(weak[0].id, 'kg:dlut:section:dut-2-2')
  assert(weak.every(node => mastery[node.id].status === 'consolidate'))
  // 没有任何作答证据的节点不会被列入薄弱环节
  assert(!weak.some(node => mastery[node.id].status === 'insufficient'))
  const summary = knowledgeGraphSummary(graph, mastery)
  assert.equal(summary.total, graph.nodes.length)
  assert.equal(summary.assessed, summary.consolidate + summary.presumed + summary.mastered)
  assert.equal(summary.unassessed, summary.total - summary.assessed)
  assert(summary.assessed > 0 && summary.unassessed > 0)
})
