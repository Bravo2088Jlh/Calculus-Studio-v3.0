import { Link } from 'react-router-dom'
import { ArrowRight, BarChart3, BookOpenCheck, Clock, Layers, Sparkles, Target, TrendingUp } from 'lucide-react'
import { orderedUniversities } from '@/data/universities'
import { COURSES, courseProgress, resolveCard, resolveSection } from '@/data/courses'
import { sectionStats, timeAgo, useLearning } from '@/services/learning'
import { useApp } from '@/context/AppContext'
import { useMemo } from 'react'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { EmptyState } from '@/components/ui/EmptyState'
import { ProgressCard } from '@/components/ui/ProgressCard'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { SectionEmphasisBadge } from '@/components/ui/SectionEmphasisBadge'
import { QUIZ_QUESTIONS } from '@/data/quiz-bank'
import { useQuizBank } from '@/services/quizBank'
import { usePractice } from '@/services/practice'
import { engineEvidence, useLearningEngine } from '@/services/learningEngine/store'
import { computeConceptStates } from '@/services/learningEngine/knowledgeState'
import { KNOWLEDGE_CONCEPTS } from '@/data/knowledgeGraphCatalog'
import { BKT_STATUS_LABEL } from '@/services/learningEngine/bkt'
import type { BktStatus } from '@/services/learningEngine/bkt'

const ALL_COURSES = Object.values(COURSES)
const ALL_SECTIONS = ALL_COURSES.flatMap((c) => c.sections)

export default function MyLearning() {
  const { prefs } = useApp()
  const { studied, recent } = useLearning()
  const unis = orderedUniversities(prefs.defaultUniversity)
  const quiz = useQuizBank()
  const practice = usePractice()
  const engine = useLearningEngine()

  const conceptStates = useMemo(
    () => computeConceptStates({
      quizAttempts: quiz.attempts,
      quizBank: QUIZ_QUESTIONS,
      practice,
      extra: engineEvidence(engine),
    }),
    [quiz.attempts, practice, engine],
  )

  const statusCounts = useMemo(() => {
    const counts: Record<BktStatus, number> = { mastered: 0, presumed: 0, consolidate: 0, insufficient: 0 }
    for (const id of Object.keys(KNOWLEDGE_CONCEPTS)) {
      counts[conceptStates[id]?.status ?? 'insufficient'] += 1
    }
    return counts
  }, [conceptStates])

  const weakConcepts = useMemo(
    () => Object.entries(conceptStates)
      .filter(([, state]) => state.status === 'consolidate')
      .sort((a, b) => (a[1].accuracy ?? 0) - (b[1].accuracy ?? 0))
      .slice(0, 5)
      .map(([id, state]) => ({ id, title: KNOWLEDGE_CONCEPTS[id]?.title ?? id, state })),
    [conceptStates],
  )

  const studiedIds = Object.keys(studied)
  const sectionsDone = ALL_SECTIONS.filter((s) => sectionStats(s, studied).status === 'done').length
  const overall = ALL_COURSES.reduce(
    (acc, c) => {
      const p = courseProgress(c, studied)
      return { total: acc.total + p.total, done: acc.done + p.done }
    },
    { total: 0, done: 0 },
  )
  const pct = overall.total ? Math.round((overall.done / overall.total) * 100) : 0
  const record = studiedIds
    .map((id) => ({ id, at: studied[id] }))
    .sort((a, b) => b.at - a.at)
    .slice(0, 8)

  const STATS = [
    { icon: BookOpenCheck, label: '已学知识点', value: String(studiedIds.length), note: `共 ${overall.total} 个接入知识点` },
    { icon: Layers, label: '已完成小节', value: String(sectionsDone), note: `共 ${ALL_SECTIONS.length} 个接入小节` },
    { icon: Target, label: '总体进度', value: `${pct}%`, note: '全版本 · 按卡片标记统计' },
    { icon: TrendingUp, label: '最近访问小节', value: String(recent.length), note: '保留最近 8 条本机记录' },
  ]

  return (
    <PageContainer className="animate-fade-up space-y-6">
      <PageHeader
        title="我的学习"
        badge={<Badge tone="info">云端同步 · 本机缓存</Badge>}
        description="查看学习进度、最近访问与学习记录。"
      />

      <section>
        <SectionHeader title="个人学习统计" action={<Badge tone="neutral">本机真实记录</Badge>} />
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="cs-card p-3.5">
              <div className="flex items-center gap-2 text-ink-mute">
                <s.icon size={14} strokeWidth={1.75} />
                <span className="text-[13px]">{s.label}</span>
              </div>
              <div className="mt-2 font-mono text-[24px] font-semibold text-ink">{s.value}</div>
              <div className="mt-1 text-[12px] text-ink-faint">{s.note}</div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionHeader
          title="知识掌握状态"
          description="贝叶斯知识追踪：模型估计掌握概率、实际正确率与证据充分程度分开呈现；没有任何作答证据的知识点不给出掌握概率。"
          action={
            <Button to={`/diagnosis?uni=${prefs.defaultUniversity ?? 'dlut'}`} variant="secondary" size="sm">
              <Sparkles size={14} /> 快速诊断
            </Button>
          }
        />
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {(['mastered', 'presumed', 'consolidate', 'insufficient'] as BktStatus[]).map((status) => (
            <div key={status} className="cs-card p-3.5">
              <div className="text-[13px] text-ink-mute">{BKT_STATUS_LABEL[status]}</div>
              <div className="mt-2 font-mono text-[24px] font-semibold text-ink">{statusCounts[status]}</div>
              <div className="mt-1 text-[12px] text-ink-faint">个知识点</div>
            </div>
          ))}
        </div>
        <div className="cs-card mt-3 p-4">
          <h3 className="text-[14px] font-semibold text-ink">待巩固知识点</h3>
          {weakConcepts.length ? (
            <ul className="mt-2.5 space-y-2">
              {weakConcepts.map((item) => (
                <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line px-3 py-2">
                  <span className="min-w-0 truncate text-[14px] text-ink">{item.title}</span>
                  <span className="shrink-0 text-[12px] text-ink-mute">
                    独立作答 {item.state.evidenceCount} 次 · 正确率 {Math.round((item.state.accuracy ?? 0) * 100)}%
                    {item.state.probability === null ? '' : ` · 模型估计 ${Math.round(item.state.probability * 100)}%`}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-[13px] leading-6 text-ink-mute">
              当前没有判定为「待巩固」的知识点。完成一次快速诊断或继续练习后，这里会显示需要优先巩固的知识点。
            </p>
          )}
        </div>
      </section>

      <section>
        <SectionHeader title="学习进度" description="按教材版本分别记录完成度。" />
        <div className="grid gap-3 md:grid-cols-3">
          {unis.map((u) => {
            const course = COURSES[u.id]
            const prog = course ? courseProgress(course, studied) : { total: 0, done: 0, pct: 0 }
            return (
              <ProgressCard
                key={u.id}
                title={`${u.shortName}版 · 高等数学`}
                value={prog.pct}
                empty={!course || prog.done === 0}
                accent={u.accent}
                meta={course ? `已学 ${prog.done}/${prog.total} 个知识点` : undefined}
                emptyNote={course ? '进入学习地图并标记卡片已学后开始记录' : '教材接入后开始记录'}
              />
            )
          })}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div>
          <SectionHeader title="最近访问小节" />
          {recent.length === 0 ? (
            <EmptyState
              icon={Clock}
              title="暂无访问记录"
              description="进入学习地图选择小节后，这里会按时间排列最近访问。"
              compact
            />
          ) : (
            <div className="cs-card divide-y divide-line">
              {recent.map((r) => {
                const resolved = resolveSection(r.sectionId)
                if (!resolved) return null
                const { universityId, section: s } = resolved
                const st = sectionStats(s, studied)
                return (
                  <Link
                    key={r.sectionId}
                    to={`/universities/${universityId}/learn/${s.id}`}
                    className="cs-focus flex items-center gap-3 px-4 py-3 transition-colors hover:bg-paper-sunken/50"
                  >
                    <span className="font-mono text-[13px] font-medium text-accent">{s.number}</span>
                    <span className="min-w-0 flex-1 truncate text-[15px] font-medium text-ink">{s.title}</span>
                    <SectionEmphasisBadge universityId={universityId} sectionId={s.id} />
                    <span className="shrink-0 font-mono text-[13px] text-ink-mute">
                      {st.done}/{st.total}
                    </span>
                    <span className="shrink-0 text-[13px] text-ink-faint">{timeAgo(r.at)}</span>
                    <ArrowRight size={13} className="shrink-0 text-ink-faint" />
                  </Link>
                )
              })}
            </div>
          )}
        </div>
        <div>
          <SectionHeader title="学习记录" />
          {record.length === 0 ? (
            <EmptyState
              icon={BarChart3}
              title="暂无学习记录"
              description="在知识卡片上点击「标记已学」后，这里会生成可回溯的记录。"
              compact
            />
          ) : (
            <div className="cs-card divide-y divide-line">
              {record.map((r) => {
                const resolved = resolveCard(r.id)
                if (!resolved) return null
                const { universityId, card, section: s } = resolved
                return (
                  <Link
                    key={r.id}
                    to={`/universities/${universityId}/learn/${s.id}`}
                    className="cs-focus flex items-center gap-3 px-4 py-3 transition-colors hover:bg-paper-sunken/50"
                  >
                    <BookOpenCheck size={14} className="shrink-0 text-success" />
                    <span className="min-w-0 flex-1 truncate text-[15px] font-medium text-ink">{card.title}</span>
                    <span className="shrink-0 font-mono text-[13px] text-ink-faint">{s.number}</span>
                    <span className="shrink-0 text-[13px] text-ink-faint">{timeAgo(r.at)}</span>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </PageContainer>
  )
}