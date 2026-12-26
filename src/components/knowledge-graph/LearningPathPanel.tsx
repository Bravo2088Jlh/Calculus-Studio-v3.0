import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, CircleHelp, ListChecks, Route, Sparkles } from 'lucide-react'
import type { KnowledgeGraph } from '@/data/knowledgeGraphTypes'
import { QUIZ_QUESTIONS } from '@/data/quiz-bank'
import { useQuizBank } from '@/services/quizBank'
import { usePractice } from '@/services/practice'
import { engineEvidence, useLearningEngine } from '@/services/learningEngine/store'
import { recommendLearningPath } from '@/services/learningEngine/learningPath'
import type { PathRecommendation } from '@/services/learningEngine/learningPath'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { MASTERY_META } from './graphUtils'
import { AiAskButton } from '@/components/ai/AiAskButton'
import { learningPathReference } from '@/services/aiReference'

interface LearningPathPanelProps {
  graph: KnowledgeGraph
  focusSectionIds?: readonly string[]
  limit?: number
}

/**
 * 个性化学习路径。
 * 每条推荐都必须写清：为什么推荐、薄弱环节、与后续知识的关系、读哪些卡片、做哪些练习。
 * 先修关系只作为推荐依据或明确标记的间接推断，不替代真实作答证据。
 */
export function LearningPathPanel({ graph, focusSectionIds, limit = 5 }: LearningPathPanelProps) {
  const quiz = useQuizBank()
  const practice = usePractice()
  const engine = useLearningEngine()

  const recommendations = useMemo(
    () => recommendLearningPath(graph, {
      quizAttempts: quiz.attempts,
      quizBank: QUIZ_QUESTIONS,
      practice,
      extra: engineEvidence(engine),
    }, { limit, focusSectionIds }),
    [graph, quiz.attempts, practice, engine, limit, focusSectionIds],
  )

  if (!recommendations.length) {
    return (
      <section className="cs-card p-4">
        <h2 className="flex items-center gap-2 text-[15px] font-semibold text-ink">
          <Route size={16} className="text-accent" /> 推荐学习路径
        </h2>
        <p className="mt-2 text-[13px] leading-6 text-ink-mute">
          暂无推荐路径。完成几道专项练习或一次快速诊断后，系统会结合掌握概率、证据充分程度与先修关系给出建议。
        </p>
      </section>
    )
  }

  return (
    <section className="cs-card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
        <h2 className="flex items-center gap-2 text-[15px] font-semibold text-ink">
          <Route size={16} className="text-accent" /> 推荐学习路径
        </h2>
        <AiAskButton
          title="请 AI 导师帮我安排学习顺序"
          reference={() => learningPathReference(graph.universityId, recommendations)}
        />
      </div>
      <ol className="divide-y divide-line">
        {recommendations.map((item, index) => (
          <li key={item.nodeId} className="px-4 py-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-paper-sunken font-mono text-[11px] text-accent">{index + 1}</span>
              <span className="text-[14px] font-semibold text-ink">{item.title}</span>
              <Badge tone="neutral">{MASTERY_META[item.status].label}</Badge>
              <Badge tone={item.basis === 'evidence' ? 'info' : 'warning'}>
                {item.basis === 'evidence' ? '作答证据' : '先修关系推断'}
              </Badge>
            </div>
            <p className="mt-1.5 text-[12px] leading-5 text-ink-faint">{item.basisNote}</p>
            <dl className="mt-2 space-y-1 text-[13px] leading-6 text-ink-soft">
              <div className="flex gap-2">
                <dt className="shrink-0 text-ink-mute">为什么推荐</dt>
                <dd>{item.why}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="shrink-0 text-ink-mute">薄弱环节</dt>
                <dd>{item.weakLink}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="shrink-0 text-ink-mute">后续关系</dt>
                <dd>{item.relation}</dd>
              </div>
            </dl>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              {item.cardIds.length > 0 && item.sectionId && (
                <Button to={`/universities/${graph.universityId}/learn/${item.sectionId}?tab=cards`} variant="secondary" size="sm">
                  <BookOpen size={13} /> 知识卡片 {item.cardIds.length} 张
                </Button>
              )}
              {item.exerciseIds.length > 0 && item.sectionId && (
                <Button to={`/universities/${graph.universityId}/learn/${item.sectionId}?tab=exercises`} variant="secondary" size="sm">
                  <ListChecks size={13} /> 专项练习 {item.exerciseIds.length} 题
                </Button>
              )}
              {item.sectionId && (
                <Button to={`/universities/${graph.universityId}/learn/${item.sectionId}?tab=examples`} variant="secondary" size="sm">
                  <CircleHelp size={13} /> 课堂例题
                </Button>
              )}
              <Link to={`/knowledge-graph?uni=${graph.universityId}&view=chapter&node=${encodeURIComponent(item.nodeId)}`} className="cs-focus rounded-md px-2 py-1 text-[12px] text-accent hover:bg-accent-50">
                <span className="inline-flex items-center gap-1"><Sparkles size={12} /> 在图谱中查看</span>
              </Link>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export type { PathRecommendation }
export default LearningPathPanel
