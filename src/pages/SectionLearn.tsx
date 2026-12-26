import { BackLink } from '@/components/ui/BackLink'
import { readView } from '@/utils/pageHistory'
import { useEffect, useMemo, useRef } from 'react'
import { Link, useParams, useSearchParams, useLocation, useNavigationType } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen, Crosshair, Layers, Library, ListTree, PencilLine, X } from 'lucide-react'
import type { CourseCard } from '@/data/types'
import { findChapter, findSection, getCourse } from '@/data/courses'
import { crossVersionSections } from '@/data/conceptLinks'
import { crossProblemsForSection, toExercise } from '@/data/crossProblems'
import { CrossProblemCard } from '@/components/cross/CrossProblemCard'
import { MarkAllStudied } from '@/components/learning/MarkAllStudied'
import { ExerciseCard } from '@/components/exercises/ExerciseCard'
import { getUniversity } from '@/data/universities'
import { labsForSection } from '@/lab/engine/registry'
import { learningStore, sectionStats, useLearning } from '@/services/learning'
import { sectionPractice, usePractice } from '@/services/practice'
import { useApp } from '@/context/AppContext'
import { PageContainer } from '@/components/layout/PageContainer'
import { Badge } from '@/components/ui/Badge'
import { SectionEmphasisBadge } from '@/components/ui/SectionEmphasisBadge'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { MathText } from '@/components/ui/MathText'
import { CardView } from '@/components/dut/CardView'
import { ExampleBlock } from '@/components/dut/ExampleBlock'
import { SectionExercises } from '@/components/exercises/SectionExercises'
import { SectionFlowNav, type FlowStep, type FlowTarget } from '@/components/learn/SectionFlowNav'
import { sectionExerciseTotal, exercisesByDifficulty } from '@/data/exercises'
import { DIFFICULTY_META, DIFFICULTY_ORDER } from '@/data/exercises/types'
import { scrollParentToTop } from '@/utils/scroll'
import NotFound from '@/pages/NotFound'

const STATUS_LABEL = { new: '未开始', doing: '进行中', done: '已完成' } as const
const STATUS_TONE = { new: 'neutral', doing: 'info', done: 'success' } as const

type TabKey = 'cards' | 'examples' | 'exercises' | 'cross'
const TABS: { key: TabKey; label: string; icon: typeof Layers }[] = [
  { key: 'cards', label: '知识梳理', icon: Layers },
  { key: 'examples', label: '课堂例题', icon: BookOpen },
  { key: 'exercises', label: '课后练习', icon: PencilLine },
  { key: 'cross', label: '跨教材精选', icon: Library },
]

export default function SectionLearn() {
  const { universityId, sectionId } = useParams()
  const [params, setParams] = useSearchParams()
  const course = getCourse(universityId)
  const section = findSection(universityId, sectionId)
  const { prefs } = useApp()
  const { studied } = useLearning()
  const practice = usePractice()
  const rootRef = useRef<HTMLDivElement>(null)

  const entry = useLocation()
  const navigation = useNavigationType()
  const question = params.get('question')
  const tabParam = params.get('tab')
  const cardParam = params.get('card')
  const exParam = params.get('ex')
  const tab: TabKey = TABS.some((t) => t.key === tabParam) ? (tabParam as TabKey) : 'cards'
  const focus = useMemo(() => {
    if (tab !== 'examples' || !cardParam || !section) return null
    const card = section.cards.find((c) => c.id === cardParam)
    return card ? { title: card.title, ids: card.exampleIds ?? [] } : null
  }, [tab, cardParam, section])

  useEffect(() => {
    if (course && section) learningStore.touchSection(section.id)
  }, [course, section])

  const crossProblems = useMemo(() => crossProblemsForSection(section?.id), [section])

  const crossLinks = useMemo(() => crossVersionSections(section?.id, prefs.defaultUniversity), [section, prefs.defaultUniversity])

  const grouped = useMemo(() => exercisesByDifficulty(section?.id), [section])
  const tierParam = params.get('tier')

  useEffect(() => {
    if (navigation === 'POP' && readView<number>(entry, 'scroll') !== undefined) return
    let target: string | null = question ? 'problem-' + question : null
    if (tab === 'cards' && cardParam) target = `card-${cardParam}`
    else if (tab === 'examples' && exParam) target = `ex-${exParam}`
    else if (tab === 'examples' && focus && focus.ids.length > 0) target = `ex-${focus.ids[0]}`
    if (!target) {
      scrollParentToTop(rootRef.current)
      const raf = requestAnimationFrame(() => scrollParentToTop(rootRef.current))
      return () => cancelAnimationFrame(raf)
    }
    let raf2 = 0
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      })
    })
    return () => {
      cancelAnimationFrame(raf1)
      cancelAnimationFrame(raf2)
    }
  }, [tab, cardParam, exParam, focus, sectionId, entry, navigation, question])

  if (!course || !section) return <NotFound />
  const chapter = findChapter(universityId, section.chapterId)
  const labs = labsForSection(universityId, section.id)
  const st = sectionStats(section, studied)
  const basicStats = sectionPractice(practice, exercisesByDifficulty(section.id).basic)
  const basicPct = basicStats.total ? Math.round((basicStats.answered / basicStats.total) * 100) : 0
  const idx = course.sections.findIndex((s) => s.id === section.id)
  const prev = [...course.sections.slice(0, idx)].reverse().find((s) => s.cards.length > 0)
  const next = course.sections.slice(idx + 1).find((s) => s.cards.length > 0)

  const requestedTier = DIFFICULTY_ORDER.find((d) => d === tierParam) ?? 'basic'
  const activeTier = grouped[requestedTier].length > 0
    ? requestedTier
    : DIFFICULTY_ORDER.find((d) => grouped[d].length > 0) ?? 'basic'

  const base = `/universities/${universityId}/learn/${section.id}`
  const steps: FlowStep[] = [
    {
      key: 'cards', tab: 'cards', label: '知识梳理', icon: Layers, count: section.cards.length,
      color: 'rgb(var(--c-accent))', solid: 'rgb(var(--c-accent-solid))', to: base, done: st.done, total: st.total,
    },
  ]
  if (section.examples.length > 0) {
    steps.push({
      key: 'examples', tab: 'examples', label: '课堂例题', icon: BookOpen, count: section.examples.length,
      color: 'rgb(var(--c-tongji))', solid: 'rgb(var(--c-tongji-solid))', to: `${base}?tab=examples`,
    })
  }
  for (const d of DIFFICULTY_ORDER) {
    if (grouped[d].length === 0) continue
    const s = sectionPractice(practice, grouped[d])
    steps.push({
      key: `tier-${d}`, tab: 'exercises', label: `${DIFFICULTY_META[d].label}题`, icon: PencilLine,
      count: grouped[d].length, color: DIFFICULTY_META[d].color, solid: DIFFICULTY_META[d].solid,
      to: `${base}?tab=exercises&tier=${d}`,
      done: s.answered, total: s.total,
    })
  }
  if (crossProblems.length + crossLinks.length > 0) {
    const s = sectionPractice(practice, crossProblems.flatMap((p) => { const e = toExercise(p); return e ? [e] : [] }))
    steps.push({
      key: 'cross', tab: 'cross', label: '跨教材精选', icon: Library, count: crossProblems.length,
      color: 'rgb(var(--c-pku))', solid: 'rgb(var(--c-pku-solid))', to: `${base}?tab=cross`, done: s.answered, total: s.total,
    })
  }

  const currentKey = tab === 'exercises' ? `tier-${activeTier}` : tab
  const foundIdx = steps.findIndex((s) => s.key === currentKey)
  const tabOrder: Record<TabKey, number> = { cards: 0, examples: 1, exercises: 2, cross: 3 }
  const insertIdx = foundIdx >= 0
    ? foundIdx
    : (() => { const i = steps.findIndex((s) => tabOrder[s.tab as TabKey] > tabOrder[tab]); return i < 0 ? steps.length : i })()
  const nextStep = foundIdx >= 0 ? steps[foundIdx + 1] : steps[insertIdx]
  const prevStep = steps[insertIdx - 1]

  const prevTarget: FlowTarget | null = prevStep
    ? { to: prevStep.to, label: prevStep.label, hint: '上一部分' }
    : prev
      ? { to: `/universities/${universityId}/learn/${prev.id}`, label: `${prev.number} ${prev.title}`, hint: '上一小节' }
      : null
  const nextTarget: FlowTarget | null = nextStep
    ? { to: nextStep.to, label: nextStep.label, hint: '下一部分' }
    : next
      ? { to: `/universities/${universityId}/learn/${next.id}`, label: `${next.number} ${next.title}`, hint: '下一小节' }
      : null

  const switchTab = (key: TabKey) => {
    setParams(key === 'cards' ? {} : { tab: key }, { replace: true })
  }
  const jumpToExamples = (card: CourseCard) => {
    setParams({ tab: 'examples', card: card.id }, { replace: true })
  }
  const counts: Record<TabKey, number> = {
    cards: section.cards.length,
    examples: section.examples.length,
    exercises: sectionExerciseTotal(section.id),
    cross: crossProblems.length + crossLinks.length,
  }

  return (
    <PageContainer ref={rootRef} className="animate-fade-up">
      {st.total === 0 && (
        <Link
          to={`/universities/${universityId}#sec-${section.id}`}
          className="cs-focus mb-4 inline-flex items-center gap-1.5 rounded text-[15px] font-medium text-ink-mute transition-colors hover:text-accent">
          <ListTree size={14} /> 返回目录
        </Link>
      )}

      <header className="cs-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2 text-[14px] text-ink-mute">
          <span className="font-mono font-medium text-accent">
            第 {chapter?.number} 章 · {chapter?.title}
          </span>
          <span className="h-3 w-px bg-line-strong" />
          <SectionEmphasisBadge universityId={universityId} sectionId={section.id} />
          {st.total === 0 ? (
            <Badge tone="neutral">{section.optional ? '选学 · 尚未整理' : '尚未整理'}</Badge>
          ) : (
            <>
              <Badge tone={STATUS_TONE[st.status]}>{STATUS_LABEL[st.status]}</Badge>
              {section.optional && <Badge tone="warning">选学</Badge>}
            </>
          )}
        </div>
        <h1 className="mt-2 text-[22px] font-semibold tracking-[-0.015em] text-brand">
          <span className="mr-2.5 font-mono text-[18px] text-ink-faint">{section.number}</span>
          {section.title}
        </h1>
        <p className="mt-1.5 max-w-3xl text-[15px] leading-relaxed text-ink-mute">
          <MathText text={section.intro} />
        </p>
        {labs.length > 0 && (
          <div className="mt-3.5 flex flex-wrap gap-2">
            {labs.map((l) => {
              const LabIcon = l.icon
              return (
                <Link
                  key={l.id}
                  to={`/lab/${l.id}`}
                  className="cs-focus group inline-flex items-center gap-2 rounded-[10px] border border-line bg-paper px-3 py-2 text-[14.5px] font-medium text-ink-soft transition-colors hover:border-accent-200 hover:bg-accent-50 hover:text-accent">
                  <LabIcon size={15} className="text-accent" />
                  在实验室里查看
                  <span className="text-ink-mute transition-colors group-hover:text-accent">{l.title}</span>
                  <ArrowRight size={14} className="text-ink-faint transition-colors group-hover:text-accent" />
                </Link>
              )
            })}
          </div>
        )}
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-3 text-[13px] text-ink-mute">
          {st.total > 0 && (
            <span className="inline-flex items-center gap-2">
              已读卡片 <span className="font-mono font-semibold text-ink">{st.done}/{st.total}</span>
              <span className="h-1 w-24 overflow-hidden rounded-full bg-paper-sunken">
                <span className="block h-full rounded-full bg-accent transition-[width] duration-500" style={{ width: `${st.pct}%` }} />
              </span>
              <span className="font-mono">{st.pct}%</span>
            </span>
          )}
          {basicStats.total > 0 && (
            <span className="inline-flex items-center gap-2">
              基础自测 <span className="font-mono font-semibold text-ink">{basicStats.answered}/{basicStats.total}</span>
              <span className="h-1 w-24 overflow-hidden rounded-full bg-paper-sunken">
                <span className="block h-full rounded-full bg-success transition-[width] duration-500" style={{ width: `${basicPct}%` }} />
              </span>
              <span className="font-mono">{basicPct}%</span>
            </span>
          )}
        </div>
      </header>

      {st.total === 0 ? (
        <div className="mt-5">
          <EmptyState
            icon={BookOpen}
            title="本节内容尚未整理"
            description={`本节对应教材目录「${section.number} ${section.title}」。${section.optional ? '该节为选学内容。' : ''}现有内容尚未覆盖此处，整理上线后将提供知识卡片与课堂例题；可先学习相邻小节。`}
            action={
              next ? (
                <Button to={`/universities/${universityId}/learn/${next.id}`} size="sm">
                  学习下一节 {next.number} <ArrowRight size={14} />
                </Button>
              ) : (
                <BackLink fallback={`/universities/${universityId}`} />
              )
            }
          />
        </div>
      ) : (
        <>
          <div className="sticky top-0 z-30 -mx-1 mt-5 border-b border-line bg-paper/95 px-1 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <Link
                to={`/universities/${universityId}#sec-${section.id}`}
                className="cs-focus inline-flex shrink-0 items-center gap-1.5 rounded px-2 py-2.5 text-[14px] font-medium text-ink-mute transition-colors hover:text-accent">
                <ListTree size={14} /> 返回目录
              </Link>
              <span className="h-4 w-px shrink-0 bg-line-strong" aria-hidden />
              <div className="flex gap-0.5 overflow-x-auto" role="tablist" aria-label="小节学习内容">
                {TABS.map(({ key, label, icon: Icon }) => (
                  <button
                    key={key}
                    role="tab"
                    aria-selected={tab === key}
                    onClick={() => switchTab(key)}
                    className={`cs-focus inline-flex shrink-0 items-center gap-1.5 border-b-2 px-3.5 py-2.5 text-[15px] font-medium transition-colors ${
                      tab === key
                        ? 'border-accent text-accent'
                        : 'border-transparent text-ink-mute hover:border-line-strong hover:text-ink'
                    }`}
                  >
                    <Icon size={14} />
                    {label}
                    <span
                      className={`rounded-full px-1.5 font-mono text-[12px] leading-[18px] ${
                        tab === key ? 'bg-accent-50 text-accent' : 'bg-paper-sunken text-ink-mute'
                      }`}
                    >
                      {counts[key]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {tab === 'cards' && (
            <div className="mt-5 space-y-4">
              {section.cards.map((card) => (
                <CardView
                  key={card.id}
                  card={card}
                  studied={!!studied[card.id]}
                  onToggleStudied={() => learningStore.toggleStudied(card.id)}
                  onJumpExamples={jumpToExamples}
                  universityId={universityId}
                />
              ))}
              <MarkAllStudied section={section} variant="bar" />
            </div>
          )}

          {tab === 'examples' && (
            <div className="mt-5 space-y-3">
              {focus && focus.ids.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 rounded-[10px] border border-accent-200 bg-accent-50 px-3.5 py-2.5 text-[14px] font-medium text-accent">
                  <Crosshair size={14} className="shrink-0" />
                  已定位：知识卡片「{focus.title}」的 {focus.ids.length} 道课堂例题
                  <button
                    onClick={() => setParams({ tab: 'examples' }, { replace: true })}
                    className="cs-focus ml-auto inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[13px] font-medium text-accent transition-colors hover:bg-accent-100"
                  >
                    <X size={12} /> 清除定位
                  </button>
                </div>
              )}
              {section.examples.length === 0 ? (
                <EmptyState
                  icon={BookOpen}
                  title="本节暂无课堂例题"
                  description="本节以概念与推导为主，未附课堂例题；可回到「知识梳理」查看卡片推导。"
                  action={
                    <Button variant="secondary" size="sm" onClick={() => switchTab('cards')}>
                      <Layers size={14} /> 查看知识梳理
                    </Button>
                  }
                />
              ) : (
                section.examples.map((e) => (
                  <div key={e.id} id={`ex-${e.id}`} className="scroll-mt-[130px]">
                    <ExampleBlock
                      example={e}
                      highlight={!!focus?.ids.includes(e.id) || e.id === exParam}
                      universityId={universityId}
                      sectionId={section.id}
                    />
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'exercises' && (
            <div className="mt-5">
              <SectionExercises
                sectionId={section.id}
                universityId={universityId as string}
                initialTier={activeTier}
              />
            </div>
          )}

          {tab === 'cross' && (
            <div className="mt-5 space-y-4">
              {crossProblems.length > 0 && (
                <>
                  <div className="text-[13px] leading-relaxed text-ink-mute">
                    <span className="font-semibold text-ink">跨教材精选例题</span>
                    <span className="mx-1.5 text-line-strong">·</span>
                    选择与填空可在线批改，其余题型提供提示与完整解答。
                  </div>
                  <div className="space-y-3">
                    {crossProblems.map((p, i) => {
                      const ex = toExercise(p)
                      return ex ? (
                        <ExerciseCard key={p.id} ex={ex} universityId={universityId ?? ''} index={i} />
                      ) : (
                        <CrossProblemCard key={p.id} p={p} index={i} />
                      )
                    })}
                  </div>
                </>
              )}
              {crossLinks.length > 0 && (
                <div className="cs-card p-4 sm:p-5">
                  <div className="cs-eyebrow">其他教材对应小节</div>
                  <p className="mt-1 text-[14px] leading-relaxed text-ink-mute">
                    按概念关联到其它教材版本讲解同一内容的小节，可对照阅读、取两者之长。
                  </p>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {crossLinks.map((l) => {
                      const u = getUniversity(l.universityId)
                      return (
                        <Link
                          key={l.section.id}
                          to={`/universities/${l.universityId}/learn/${l.section.id}`}
                          className="cs-focus group rounded-[10px] border border-line bg-paper p-3.5 transition-colors hover:border-accent-200 hover:bg-accent-50"
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className="inline-flex items-center rounded-md px-1.5 py-0.5 text-[12.5px] font-semibold text-white"
                              style={{ background: u?.accentSolid }}
                            >
                              {u?.shortName}
                            </span>
                            <span className="font-mono text-[13px] text-ink-faint">{l.section.number}</span>
                            <SectionEmphasisBadge universityId={l.universityId} sectionId={l.section.id} />
                            <span className="ml-auto text-[12.5px] text-ink-faint">{l.cardCount} 张卡片</span>
                          </div>
                          <div className="mt-1.5 text-[16px] font-semibold text-ink group-hover:text-accent">
                            {l.section.title}
                          </div>
                          <div className="mt-1.5 flex flex-wrap gap-1">
                            {l.concepts.map((c) => (
                              <span key={c} className="rounded bg-paper-sunken px-1.5 py-0.5 text-[12px] text-ink-mute">
                                {c}
                              </span>
                            ))}
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              )}
              {crossProblems.length === 0 && crossLinks.length === 0 && (
                <EmptyState
                  icon={Library}
                  title="跨教材精选整理中"
                  description="本节跨教材精选例题正按章节逐步整理上线；可先查看其它教材对应小节，或返回知识梳理与课后练习。"
                />
              )}
            </div>
          )}
        </>
      )}

      {st.total === 0 ? (
        <nav className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
          {prev ? (
            <Button to={`/universities/${universityId}/learn/${prev.id}`} variant="secondary" size="sm">
              <ArrowLeft size={14} /> {prev.number} {prev.title}
            </Button>
          ) : (
            <span />
          )}
          {next ? (
            <Button to={`/universities/${universityId}/learn/${next.id}`} size="sm">
              {next.number} {next.title} <ArrowRight size={14} />
            </Button>
          ) : (
            <BackLink fallback={`/universities/${universityId}`} />
          )}
        </nav>
      ) : (
        <nav className="mt-6" aria-label="小节学习流程导航">
          <SectionFlowNav
            steps={steps}
            currentKey={currentKey}
            index={foundIdx}
            prev={prevTarget}
            next={nextTarget}
            endFallback={`/universities/${universityId}`}
          />
        </nav>
      )}
    </PageContainer>
  )
}