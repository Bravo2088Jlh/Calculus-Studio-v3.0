import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Network, Sparkles } from 'lucide-react'
import { getKnowledgeGraph } from '@/data/knowledgeGraph'
import { QUIZ_QUESTIONS } from '@/data/quiz-bank'
import { useApp } from '@/context/AppContext'
import { useQuizBank } from '@/services/quizBank'
import { usePractice } from '@/services/practice'
import { engineEvidence, useLearningEngine } from '@/services/learningEngine/store'
import { assessKnowledgeGraph, weakKnowledgeNodes } from '@/services/knowledgeGraphMastery'
import { MASTERY_META } from '@/components/knowledge-graph/graphUtils'
import { Button } from '@/components/ui/Button'

export function GraphSummary() {
  const { prefs } = useApp()
  const state = useQuizBank()
  const practice = usePractice()
  const engine = useLearningEngine()
  const graph = getKnowledgeGraph(prefs.defaultUniversity) ?? getKnowledgeGraph('dlut')!
  const mastery = useMemo(
    () => assessKnowledgeGraph(graph, state.attempts, QUIZ_QUESTIONS, { practice, engine: engineEvidence(engine) }),
    [graph, state.attempts, practice, engine],
  )
  const knowledgeNodes = useMemo(() => graph.nodes.filter((node) => node.kind === 'knowledge'), [graph])
  const weakNodes = useMemo(() => weakKnowledgeNodes(graph, mastery).slice(0, 3), [graph, mastery])
  const counts = useMemo(() => {
    const result = { mastered: 0, presumed: 0, consolidate: 0, insufficient: 0 }
    for (const node of knowledgeNodes) result[mastery[node.id]?.status ?? 'insufficient'] += 1
    return result
  }, [knowledgeNodes, mastery])

  return (
    <section className="cs-card overflow-hidden" aria-label="知识图谱学习概览">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-4 sm:p-5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-50 text-accent"><Network size={18} /></span>
          <div>
            <h2 className="text-[17px] font-semibold text-ink">知识图谱 · 学习关系概览</h2>
            <p className="mt-0.5 text-[12px] text-ink-mute">贝叶斯掌握度追踪 · 前置依赖诊断 · 自动更新</p>
          </div>
        </div>
        <Button to={`/knowledge-graph?uni=${graph.universityId}`} variant="secondary" size="sm">打开交互图谱 <ArrowRight size={14} /></Button>
      </div>
      <div className="grid gap-4 p-4 sm:p-5 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <div className="grid grid-cols-2 gap-2.5">
            {(Object.keys(MASTERY_META) as (keyof typeof MASTERY_META)[]).map((key) => (
              <div key={key} className="rounded-xl border border-line bg-paper-sunken/40 p-3">
                <div className="flex items-center gap-1.5 text-[12px] text-ink-mute"><span className="h-2 w-2 rounded-full" style={{ background: MASTERY_META[key].color }} />{MASTERY_META[key].label}</div>
                <p className="mt-1 font-mono text-[24px] font-semibold text-ink">{counts[key]}<span className="ml-1 text-[12px] font-normal text-ink-faint">个知识点</span></p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[12px] leading-5 text-ink-mute">状态由随机题库、课后练习与快速诊断的真实作答证据共同决定；没有任何作答证据的知识点显示为「证据不足」，不给出掌握概率。</p>
        </div>
        <div className="rounded-xl border border-line p-3.5">
          <h3 className="flex items-center gap-1.5 text-[13px] font-semibold text-ink"><Sparkles size={15} className="text-warning" /> 优先诊断</h3>
          {weakNodes.length ? (
            <div className="mt-2.5 space-y-2">
              {weakNodes.map((node) => (
                <Link
                  key={node.id}
                  to={`/knowledge-graph?uni=${graph.universityId}&view=chapter&chapter=${node.chapterId}&node=${encodeURIComponent(node.id)}`}
                  className="cs-focus flex items-center justify-between gap-2 rounded-lg border border-line px-3 py-2 text-[13px] text-ink-soft transition-colors hover:border-accent/40 hover:text-accent"
                >
                  <span className="min-w-0 truncate">{node.title}</span>
                  <span className="shrink-0 font-mono text-[12px]" style={{ color: MASTERY_META[mastery[node.id]?.status ?? 'insufficient'].color }}>
                    {mastery[node.id]?.score === null ? '—' : `${mastery[node.id]?.score}%`}
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-[13px] leading-6 text-ink-mute">暂未发现有作答证据支撑的薄弱知识点。继续练习后，这里会显示优先诊断结果与学习路径。</p>
          )}
        </div>
      </div>
    </section>
  )
}

export default GraphSummary
