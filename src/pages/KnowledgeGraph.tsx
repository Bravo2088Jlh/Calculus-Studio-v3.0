import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowRight,
  Layers3,
  Network,
  Search,
  Sparkles,
  Target,
  X,
} from 'lucide-react'
import { PageContainer } from '@/components/layout/PageContainer'
import { Button } from '@/components/ui/Button'
import { FilterSelect } from '@/components/ui/FilterSelect'
import { Tabs } from '@/components/ui/Tabs'
import { GraphCanvas } from '@/components/knowledge-graph/GraphCanvas'
import { GraphDetails } from '@/components/knowledge-graph/GraphDetails'
import { LearningPathPanel } from '@/components/knowledge-graph/LearningPathPanel'
import { highlightedNodeIds, MASTERY_META, NODE_KIND_META } from '@/components/knowledge-graph/graphUtils'
import { getKnowledgeGraph, getGraphNode, graphNodeContent } from '@/data/knowledgeGraph'
import type { KnowledgeGraph, KnowledgeGraphNode } from '@/data/knowledgeGraphTypes'
import { QUIZ_QUESTIONS } from '@/data/quiz-bank'
import { getUniversity, orderedUniversities } from '@/data/universities'
import { useApp } from '@/context/AppContext'
import { useQuizBank } from '@/services/quizBank'
import { usePractice } from '@/services/practice'
import { engineEvidence, useLearningEngine } from '@/services/learningEngine/store'
import {
  assessKnowledgeGraph,
  buildLearningPath,
  knowledgeGraphSummary,
  weakKnowledgeNodes,
} from '@/services/knowledgeGraphMastery'

type GraphView = 'global' | 'chapter' | 'weak'

const VIEW_TABS = [
  { key: 'global', label: '全局视图' },
  { key: 'chapter', label: '章节视图' },
  { key: 'weak', label: '薄弱知识点' },
]

function prerequisiteClosure(graph: KnowledgeGraph, targets: KnowledgeGraphNode[]) {
  const byId = new Map(graph.nodes.map((node) => [node.id, node]))
  const result = new Map<string, KnowledgeGraphNode>()
  const queue = [...targets]
  while (queue.length) {
    const node = queue.shift()!
    if (result.has(node.id)) continue
    result.set(node.id, node)
    for (const id of node.prerequisiteIds) {
      const parent = byId.get(id)
      if (parent && parent.kind === 'knowledge') queue.push(parent)
    }
  }
  return [...result.values()]
}

export default function KnowledgeGraphPage() {
  const { prefs } = useApp()
  const quizState = useQuizBank()
  const practice = usePractice()
  const engine = useLearningEngine()
  const [params, setParams] = useSearchParams()
  const requestedUniversity = params.get('uni')
  const [universityId, setUniversityId] = useState(
    requestedUniversity && getKnowledgeGraph(requestedUniversity) ? requestedUniversity : prefs.defaultUniversity ?? 'dlut',
  )
  const graph = getKnowledgeGraph(universityId)!
  const [view, setView] = useState<GraphView>(() => {
    const value = params.get('view')
    return value === 'chapter' || value === 'weak' ? value : 'global'
  })
  const chapters = useMemo(() => graph.nodes.filter((node) => node.kind === 'chapter'), [graph])
  const [chapterId, setChapterId] = useState(() => {
    const requested = params.get('chapter')
    const chapter = chapters.find((node) => node.id === requested || node.chapterId === requested)
    return chapter?.chapterId ?? chapters[0]?.chapterId ?? ''
  })
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [showCardNodes, setShowCardNodes] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(params.get('node'))
  const [focusNodeId, setFocusNodeId] = useState<string | null>(params.get('node'))
  const [focusNonce, setFocusNonce] = useState(0)

  const mastery = useMemo(
    () => assessKnowledgeGraph(graph, quizState.attempts, QUIZ_QUESTIONS, { practice, engine: engineEvidence(engine) }),
    [graph, quizState.attempts, practice, engine],
  )
  const summary = useMemo(() => knowledgeGraphSummary(graph, mastery), [graph, mastery])
  const weakNodes = useMemo(() => weakKnowledgeNodes(graph, mastery), [graph, mastery])
  const byId = useMemo(() => new Map(graph.nodes.map((node) => [node.id, node])), [graph])
  const selectedNode = selectedId ? byId.get(selectedId) : undefined
  const selectedContent = selectedNode ? graphNodeContent(graph, selectedNode) : undefined
  const selectedMastery = selectedNode ? mastery[selectedNode.id] : undefined
  const path = useMemo(
    () => selectedNode ? buildLearningPath(graph, mastery, selectedNode.id) : [],
    [graph, mastery, selectedNode],
  )
  const highlighted = useMemo(() => highlightedNodeIds(graph, selectedId), [graph, selectedId])

  const visibleNodes = useMemo(() => {
    if (view === 'global') return graph.nodes.filter((node) => node.kind === 'chapter')
    if (view === 'weak') {
      const targets = weakNodes.length ? weakNodes : []
      return prerequisiteClosure(graph, targets).filter((node) => node.kind === 'knowledge')
    }
    const current = graph.nodes.filter((node) => node.chapterId === chapterId)
    const knowledge = current.filter((node) => node.kind === 'knowledge')
    if (!showCardNodes) {
      return [
        ...prerequisiteClosure(graph, knowledge).filter((node) => node.kind === 'knowledge'),
      ]
    }
    const target = current.find((node) => node.kind === 'knowledge'
      && (node.id === selectedId || node.sectionId === selectedNode?.sectionId))
      ?? knowledge[0]
    if (!target) return knowledge
    return [
      ...prerequisiteClosure(graph, [target]).filter((node) => node.kind === 'knowledge'),
      ...current.filter((node) => (node.kind === 'formula' || node.kind === 'theorem')
        && node.sectionId === target.sectionId),
    ]
  }, [graph, view, chapterId, weakNodes, showCardNodes, selectedId, selectedNode?.sectionId])
  const visibleIds = useMemo(() => new Set(visibleNodes.map((node) => node.id)), [visibleNodes])
  const visibleEdges = useMemo(() => {
    if (view === 'global') {
      return visibleNodes.slice(1).map((node, index) => ({
        id: `kg-flow:${node.id}`,
        source: visibleNodes[index].id,
        target: node.id,
        kind: 'related' as const,
      }))
    }
    return graph.edges.filter((edge) => {
      if (!visibleIds.has(edge.source) || !visibleIds.has(edge.target)) return false
      if (edge.kind === 'prerequisite') return true
      return view === 'chapter' && showCardNodes && edge.kind === 'contains'
    })
  }, [graph, visibleIds, visibleNodes, view, showCardNodes])

  const searchResults = useMemo(() => {
    const keyword = query.trim().toLocaleLowerCase()
    if (!keyword) return []
    return graph.nodes
      .filter((node) => `${node.title} ${node.subtitle} ${node.summary} ${node.formula ?? ''}`.toLocaleLowerCase().includes(keyword))
      .sort((a, b) => {
        const aExact = a.title.toLocaleLowerCase().includes(keyword) ? 0 : 1
        const bExact = b.title.toLocaleLowerCase().includes(keyword) ? 0 : 1
        return aExact - bExact || a.order - b.order
      })
      .slice(0, 8)
  }, [graph, query])

  const selectNode = (id: string, reveal = false) => {
    const node = byId.get(id)
    if (!node) return
    setSelectedId(id)
    setFocusNodeId(id)
    setFocusNonce((value) => value + 1)
    if (reveal) {
      if (node.kind === 'chapter') {
        setView('global')
      } else {
        setChapterId(node.chapterId)
        setView('chapter')
      }
      const next = new URLSearchParams(params)
      next.set('uni', universityId)
      next.set('node', id)
      next.set('view', node.kind === 'chapter' ? 'global' : 'chapter')
      if (node.kind !== 'chapter') next.set('chapter', node.chapterId)
      setParams(next, { replace: true })
    }
    setSearchOpen(false)
    setQuery('')
  }

  const changeUniversity = (id: string) => {
    const nextGraph = getKnowledgeGraph(id)
    if (!nextGraph) return
    const firstChapter = nextGraph.nodes.find((node) => node.kind === 'chapter')
    setUniversityId(id)
    setChapterId(firstChapter?.chapterId ?? '')
    setShowCardNodes(false)
    setSelectedId(null)
    setFocusNodeId(null)
    const next = new URLSearchParams(params)
    next.set('uni', id)
    next.delete('node')
    next.delete('chapter')
    setParams(next, { replace: true })
  }

  const changeView = (next: string) => {
    const value = next as GraphView
    setView(value)
    const nextParams = new URLSearchParams(params)
    nextParams.set('uni', universityId)
    nextParams.set('view', value)
    if (value === 'chapter') nextParams.set('chapter', chapterId)
    setParams(nextParams, { replace: true })
    if (value === 'weak') {
      const target = weakNodes[0]
      if (target) selectNode(target.id)
      else setSelectedId(null)
    }
  }

  useEffect(() => {
    if (view !== 'weak' || weakNodes.length || selectedId) return
    setSelectedId(null)
  }, [view, weakNodes.length, selectedId])

  const weakestPath = useMemo(() => {
    const target = weakNodes[0]
    return target ? buildLearningPath(graph, mastery, target.id) : []
  }, [graph, mastery, weakNodes])
  const university = getUniversity(universityId)
  const chapterNodes = selectedNode?.kind === 'chapter'
    ? graph.nodes.filter((node) => node.chapterId === selectedNode.chapterId && node.kind === 'knowledge')
    : []
  const cardSectionId = selectedNode?.sectionId
    ?? graph.nodes.find((node) => node.kind === 'knowledge' && node.chapterId === chapterId)?.sectionId
  const chapterCardCount = graph.nodes.filter((node) => node.sectionId === cardSectionId
    && (node.kind === 'formula' || node.kind === 'theorem')).length

  return (
    <PageContainer className="space-y-4">
      <div className="space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent">
              <Network size={21} strokeWidth={1.8} />
            </span>
            <div>
              <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-brand">交互式数学知识图谱</h1>
              <p className="mt-1 text-[12px] leading-5 text-ink-mute">看清知识依赖，找到薄弱起点，再回到练习完成闭环。</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button to={`/diagnosis?uni=${universityId}`} variant="secondary" size="sm"><Sparkles size={14} /> 快速诊断</Button>
            <Button to="/randomized-quiz?mode=weak" variant="secondary" size="sm"><Target size={14} /> 薄弱点专项训练</Button>
          </div>
        </div>

        <div className="cs-card grid gap-3 p-3 lg:grid-cols-[210px_minmax(320px,1fr)_280px] lg:items-end">
          <FilterSelect
            label="教材版本"
            value={universityId}
            onChange={changeUniversity}
            options={orderedUniversities(prefs.defaultUniversity).map((u) => ({ value: u.id, label: u.name }))}
          />
          <Tabs tabs={VIEW_TABS} active={view} onChange={changeView} className="h-[42px]" />
          <div className="relative">
            <label htmlFor="kg-search" className="mb-1 block text-[12px] font-medium text-ink-mute">搜索知识、公式或定理</label>
            <div className="relative">
              <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint" />
              <input
                id="kg-search"
                value={query}
                onChange={(event) => { setQuery(event.target.value); setSearchOpen(true) }}
                onFocus={() => setSearchOpen(true)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && searchResults[0]) selectNode(searchResults[0].id, true)
                  if (event.key === 'Escape') setSearchOpen(false)
                }}
                className="cs-input pl-9 pr-9"
                placeholder="泰勒、洛必达、定积分…"
                autoComplete="off"
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} className="cs-focus absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-ink-mute hover:bg-paper-sunken" aria-label="清空搜索">
                  <X size={14} />
                </button>
              )}
            </div>
            {searchOpen && query.trim() && (
              <div className="absolute left-0 right-0 top-full z-30 mt-1 overflow-hidden rounded-xl border border-line bg-paper-raised shadow-pop">
                {searchResults.length ? searchResults.map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => selectNode(node.id, true)}
                    className="cs-focus flex w-full items-center gap-2 border-b border-line px-3 py-2.5 text-left last:border-0 hover:bg-accent-50"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-paper-sunken text-[11px] text-ink-mute">{NODE_KIND_META[node.kind].symbol}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-medium text-ink">{node.title}</span>
                      <span className="block truncate text-[11px] text-ink-mute">{node.subtitle}</span>
                    </span>
                    <ArrowRight size={13} className="shrink-0 text-ink-faint" />
                  </button>
                )) : (
                  <p className="px-3 py-4 text-center text-[13px] text-ink-mute">没有匹配的节点，请尝试其他关键词。</p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-[12px] text-ink-mute">
          <div className="flex flex-wrap items-center gap-4">
            <span><strong className="font-mono text-ink">{summary.chapters}</strong> 章</span>
            <span><strong className="font-mono text-ink">{summary.knowledge}</strong> 个知识点</span>
            <span><strong className="font-mono text-success">{summary.assessed}</strong> 个已评估</span>
            <span><strong className="font-mono text-warning">{summary.consolidate}</strong> 个待巩固</span>
          </div>
          <span>{university?.shortName ?? ''} · 贝叶斯掌握度 · 仅使用本机真实作答</span>
        </div>
      </div>

      {view === 'chapter' && (
        <div className="cs-card flex flex-wrap items-end gap-3 p-3">
          <FilterSelect
            label="选择章节"
            value={chapterId}
            onChange={(id) => {
              setChapterId(id)
              setShowCardNodes(false)
              setSelectedId(null)
              const next = new URLSearchParams(params)
              next.set('chapter', id)
              next.delete('node')
              setParams(next, { replace: true })
            }}
            options={chapters.map((chapter) => ({ value: chapter.chapterId, label: `${chapter.subtitle} · ${chapter.title}` }))}
            className="w-full sm:min-w-[280px] sm:max-w-md"
          />
          <div className="flex flex-wrap items-center gap-2 pb-0.5">
            <Button
              type="button"
              variant={showCardNodes ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setShowCardNodes((value) => !value)}
            >
              <Layers3 size={14} /> {showCardNodes ? '收起公式与定理' : `展开公式与定理 · ${chapterCardCount}`}
            </Button>
            <span className="text-[12px] leading-5 text-ink-mute">
              {showCardNodes ? '仅展开当前知识点；点击其他节点可切换。' : '默认只看知识主线，避免节点与连线过密。'}
            </span>
          </div>
        </div>
      )}

      {view === 'weak' && (
        <section className="cs-card border-warning/20 bg-warning-soft/30 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-[15px] font-semibold text-ink"><Sparkles size={16} className="text-warning" /> 基础缺陷诊断</h2>
            <span className="text-[12px] text-ink-mute">{weakNodes.length ? `发现 ${weakNodes.length} 个需要加强的知识点` : '暂无判定为「待巩固」的知识点'}</span>
          </div>
          {weakestPath.length > 1 ? (
            <>
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                {weakestPath.map((step, index) => (
                  <span key={step.nodeId} className="flex items-center gap-1.5">
                    {index > 0 && <ArrowRight size={13} className="text-ink-faint" />}
                    <button type="button" onClick={() => selectNode(step.nodeId)} className="cs-focus rounded-lg border border-line bg-paper-raised px-2.5 py-1.5 text-[12px] text-ink-soft hover:border-accent/40 hover:text-accent">{step.title}</button>
                  </span>
                ))}
              </div>
              <p className="mt-2 text-[12px] leading-5 text-ink-mute">路径按前置依赖排序。建议先补齐早期节点，再回到目标薄弱点进行专项训练。</p>
            </>
          ) : (
            <p className="mt-2 text-[13px] leading-6 text-ink-mute">
              {weakNodes.length ? '该薄弱点的前置知识暂无需额外补齐，可直接进行专项训练。' : '完成几道专项练习或一次快速诊断后，系统会依据真实作答证据诊断基础依赖缺陷。'}
            </p>
          )}
        </section>
      )}

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0 space-y-3">
          <GraphCanvas
            nodes={visibleNodes}
            edges={visibleEdges}
            mastery={mastery}
            mode={view === 'global' ? 'global' : view === 'chapter' ? 'chapter' : 'layered'}
            selectedId={selectedId}
            highlightedIds={highlighted}
            focusNodeId={focusNodeId}
            focusNonce={focusNonce}
            onSelect={selectNode}
          />
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-paper-raised px-3.5 py-2.5">
            <div className="flex flex-wrap items-center gap-3">
              {(Object.keys(MASTERY_META) as (keyof typeof MASTERY_META)[]).map((key) => (
                <span key={key} className="inline-flex items-center gap-1.5 text-[12px] text-ink-mute">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: MASTERY_META[key].color }} />{MASTERY_META[key].label}
                </span>
              ))}
            </div>
            <span className="text-[12px] text-ink-mute">{university?.shortName ?? ''} · 贝叶斯证据状态 · 数据仅来自本机真实作答</span>
          </div>
          {view === 'weak' && !weakNodes.length && (
            <div className="cs-card flex flex-wrap items-center justify-between gap-3 p-4">
              <p className="text-[13px] leading-6 text-ink-mute">尚无薄弱诊断。你可以先完成专项练习，或切换到章节视图了解知识结构。</p>
              <Button to="/randomized-quiz?mode=weak" size="sm">去练习</Button>
            </div>
          )}
        </div>
        <div className="min-w-0">
          <GraphDetails
            node={selectedNode}
            content={selectedContent}
            mastery={selectedMastery}
            prerequisites={(selectedNode?.prerequisiteIds ?? []).map((id) => byId.get(id)).filter((node): node is KnowledgeGraphNode => !!node)}
            related={(selectedNode?.relatedIds ?? []).map((id) => byId.get(id)).filter((node): node is KnowledgeGraphNode => !!node)}
            chapterNodes={chapterNodes}
            path={path}
            pathTargetId={selectedNode?.id}
            onSelectNode={selectNode}
            onExpandChapter={(id) => {
              setChapterId(id)
              setView('chapter')
              const next = new URLSearchParams(params)
              next.set('uni', universityId)
              next.set('view', 'chapter')
              next.set('chapter', id)
              setParams(next, { replace: true })
            }}
          />
          <Link to="/randomized-quiz?mode=weak" className="cs-focus mt-3 flex items-center justify-between rounded-xl border border-line bg-paper-raised px-4 py-3 text-[13px] text-ink-soft transition-colors hover:border-accent/40 hover:text-accent">
            <span>练习结果会自动回写图谱，无需手动刷新</span><ArrowRight size={14} />
          </Link>
        </div>
      </div>

      <LearningPathPanel graph={graph} focusSectionIds={[cardSectionId].filter(Boolean) as string[]} />
    </PageContainer>
  )
}
