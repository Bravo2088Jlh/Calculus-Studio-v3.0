import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  ClipboardList,
  History,
  ListChecks,
  LogIn,
  Route,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { EmptyState } from '@/components/ui/EmptyState'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { FilterSelect } from '@/components/ui/FilterSelect'
import { MathText } from '@/components/ui/MathText'
import { AiAskButton } from '@/components/ai/AiAskButton'
import { getCourse } from '@/data/courses'
import { DIFFICULTY_META } from '@/data/exercises/types'
import { orderedUniversities } from '@/data/universities'
import { useApp } from '@/context/AppContext'
import { gradeBlank, gradeChoice, OPTION_LETTERS } from '@/components/exercises/grading'
import {
  buildDiagnosisPool,
  buildDiagnosisReport,
  selectDiagnosisQuestion,
} from '@/services/learningEngine/diagnosis'
import type { DiagnosisCandidate, DiagnosisConceptState, DiagnosisPriorityItem, DiagnosisReport } from '@/services/learningEngine/diagnosis'
import { ERROR_CATEGORY_LABEL } from '@/services/learningEngine/errorAnalysis'
import { learningEngineStore, useLearningEngine } from '@/services/learningEngine/store'
import type { DiagnosisSession } from '@/services/learningEngine/store'
import { sectionKey } from '@/services/learningEngine/knowledgeState'
import { BKT_STATUS_LABEL } from '@/services/learningEngine/bkt'
import { MASTERY_META } from '@/components/knowledge-graph/graphUtils'
import { diagnosisReference } from '@/services/aiReference'
import { useLearning } from '@/services/learning'

interface AnsweredItem {
  candidate: DiagnosisCandidate
  correct: boolean
  userAnswer: string
  assisted: boolean
  at: number
}

type ScopeMode = 'studied' | 'full' | 'custom'

const LENGTH_OPTIONS = [10, 15, 20] as const
const SCOPE_MODES: { value: ScopeMode; label: string; hint: string }[] = [
  { value: 'studied', label: '已学章节', hint: '只诊断你标记过已学内容的小节所在章节' },
  { value: 'full', label: '全课程基础诊断', hint: '覆盖当前教材版本全部章节' },
  { value: 'custom', label: '自定义范围', hint: '手动选择要诊断的章节' },
]

function conceptEvidenceText(state: DiagnosisConceptState): string {
  if (state.evidenceCount === 0) return '本次未被抽到题目，暂无证据'
  return `独立作答 ${state.evidenceCount} 次 · 答对 ${state.correctCount} 次`
}

function ConceptStateRow({ state }: { state: DiagnosisConceptState }) {
  const meta = MASTERY_META[state.status]
  return (
    <li className="flex items-start gap-2 py-1.5 text-[13px] leading-6">
      <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full" style={{ background: meta.color }} />
      <span className="min-w-0 flex-1">
        <span className="text-ink">{state.title}</span>
        <span className="ml-1.5 text-[12px] text-ink-faint">{conceptEvidenceText(state)}</span>
      </span>
      <Badge tone="neutral">{BKT_STATUS_LABEL[state.status]}</Badge>
    </li>
  )
}

export default function DiagnosisPage() {
  const { prefs, user, localMode, staticHosting, notify } = useApp()
  const [params, setParams] = useSearchParams()
  const engine = useLearningEngine()
  const learning = useLearning()
  const universityId = params.get('uni') ?? prefs.defaultUniversity ?? 'dlut'
  const course = getCourse(universityId)
  const chapters = useMemo(() => course?.chapters ?? [], [course])
  const allChapterIds = useMemo(() => chapters.map((chapter) => chapter.id), [chapters])
  const studiedChapterIds = useMemo(() => {
    const ids: string[] = []
    for (const chapter of chapters) {
      const studied = chapter.sections.some((section) => section.cards.some((card) => learning.studied[card.id]))
      if (studied) ids.push(chapter.id)
    }
    return ids
  }, [chapters, learning.studied])
  const [chapterIds, setChapterIds] = useState<string[]>(() => chapters.slice(0, 1).map((chapter) => chapter.id))
  const [scopeMode, setScopeMode] = useState<ScopeMode>(() => (studiedChapterIds.length ? 'studied' : 'full'))
  const [length, setLength] = useState<number>(LENGTH_OPTIONS[0])
  const [sessionScope, setSessionScope] = useState<string[]>(() => chapters.slice(0, 1).map((chapter) => chapter.id))
  const [sessionId, setSessionId] = useState('')
  const [createdAt, setCreatedAt] = useState(0)
  const [current, setCurrent] = useState<DiagnosisCandidate | null>(null)
  const [history, setHistory] = useState<AnsweredItem[]>([])
  const [input, setInput] = useState('')
  const [report, setReport] = useState<DiagnosisReport | null>(null)
  const [finished, setFinished] = useState(false)

  const effectiveChapterIds = useMemo(() => {
    if (scopeMode === 'studied') return studiedChapterIds
    if (scopeMode === 'full') return allChapterIds
    return chapterIds
  }, [scopeMode, studiedChapterIds, allChapterIds, chapterIds])

  const candidates = useMemo(
    () => buildDiagnosisPool({ universityId, chapterIds: effectiveChapterIds }),
    [universityId, effectiveChapterIds],
  )

  const currentAnswered = current ? history.find((item) => item.candidate.exercise.id === current.exercise.id) : undefined
  const totalQuestions = Math.min(length, candidates.length)

  const toggleChapter = (id: string) => {
    setChapterIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  const selectUniversity = (id: string) => {
    const next = new URLSearchParams(params)
    next.set('uni', id)
    setParams(next, { replace: true })
    setChapterIds(getCourse(id)?.chapters.slice(0, 1).map((chapter) => chapter.id) ?? [])
    setReport(null)
    setFinished(false)
    setCurrent(null)
    setHistory([])
  }

  const persist = (list: AnsweredItem[], completed: boolean, scope: string[] = sessionScope) => {
    learningEngineStore.saveDiagnosis({
      id: sessionId,
      universityId,
      chapterIds: scope,
      createdAt,
      completedAt: completed ? Date.now() : undefined,
      questionIds: list.map((item) => item.candidate.exercise.id),
      answers: list.map((item) => ({
        questionId: item.candidate.exercise.id,
        exerciseId: item.candidate.exercise.id,
        sectionId: item.candidate.sectionId,
        knowledgePointId: sectionKey(item.candidate.sectionId),
        correct: item.correct,
        independent: !item.assisted,
        at: item.at,
        kind: item.candidate.exercise.kind === 'choice' ? 'choice' : 'blank',
        userAnswer: item.userAnswer,
      })),
    })
  }

  const start = () => {
    if (!effectiveChapterIds.length) return
    const first = selectDiagnosisQuestion(candidates, [], { count: length })
    if (!first) return
    const id = `diagnosis-${Date.now().toString(36)}`
    const now = Date.now()
    setSessionId(id)
    setCreatedAt(now)
    setSessionScope([...effectiveChapterIds])
    setCurrent(first)
    setHistory([])
    setInput('')
    setReport(null)
    setFinished(false)
    learningEngineStore.saveDiagnosis({
      id,
      universityId,
      chapterIds: [...effectiveChapterIds],
      createdAt: now,
      questionIds: [],
      answers: [],
    })
  }

  const submit = () => {
    if (!current || currentAnswered) return
    const exercise = current.exercise
    const correct = exercise.kind === 'choice'
      ? gradeChoice(exercise, input)
      : gradeBlank(exercise, input).status === 'correct'
    const item: AnsweredItem = { candidate: current, correct, userAnswer: input, assisted: false, at: Date.now() }
    const nextHistory = [...history, item]
    setHistory(nextHistory)
    persist(nextHistory, false)
  }

  const advance = () => {
    if (history.length >= length) {
      finish()
      return
    }
    const next = selectDiagnosisQuestion(candidates, history, {
      count: length,
      maxTotal: length,
    })
    if (!next) {
      finish()
      return
    }
    setCurrent(next)
    setInput('')
  }

  const finish = () => {
    if (!history.length) return
    const nextReport = buildDiagnosisReport(
      sessionId,
      universityId,
      history.map((item) => ({
        candidate: item.candidate,
        correct: item.correct,
        userAnswer: item.userAnswer,
        assisted: item.assisted,
        at: item.at,
      })),
      createdAt,
    )
    setReport(nextReport)
    setFinished(true)
    setCurrent(null)
    persist(history, true)
  }

  const openHistory = (session: DiagnosisSession) => {
    const scope = session.chapterIds.length ? session.chapterIds : allChapterIds
    const pool = buildDiagnosisPool({ universityId: session.universityId, chapterIds: scope })
    const byId = new Map(pool.map((candidate) => [candidate.exercise.id, candidate]))
    const items: AnsweredItem[] = []
    for (const answer of session.answers) {
      const candidate = byId.get(answer.exerciseId)
      if (!candidate) continue
      items.push({
        candidate,
        correct: answer.correct,
        userAnswer: answer.userAnswer,
        assisted: !answer.independent,
        at: answer.at,
      })
    }
    if (!items.length) {
      notify('这条历史记录对应的题目已更新，暂时无法回看，请重新诊断。')
      return
    }
    if (session.universityId !== universityId) {
      const next = new URLSearchParams(params)
      next.set('uni', session.universityId)
      setParams(next, { replace: true })
    }
    setSessionId(session.id)
    setCreatedAt(session.createdAt)
    setSessionScope(scope)
    setHistory(items)
    setCurrent(null)
    setFinished(true)
    setReport(buildDiagnosisReport(
      session.id,
      session.universityId,
      items.map((item) => ({
        candidate: item.candidate,
        correct: item.correct,
        userAnswer: item.userAnswer,
        assisted: item.assisted,
        at: item.at,
      })),
      session.createdAt,
    ))
  }

  const restart = () => {
    setReport(null)
    setFinished(false)
    setHistory([])
    setCurrent(null)
    setInput('')
  }

  const history_ = engine.diagnoses.filter((item) => item.completedAt)

  if (!course) {
    return (
      <PageContainer className="animate-fade-up">
        <EmptyState icon={ClipboardList} title="该教材版本尚未接入" description="选择已接入的教材版本后再进行快速诊断。" />
      </PageContainer>
    )
  }

  return (
    <PageContainer className="animate-fade-up space-y-6">
      <PageHeader
        title="快速知识诊断"
        badge={<Badge tone="info">10–20 题 · 动态选题</Badge>}
        description="选择诊断范围，系统从现有题库中挑选具有诊断价值的题目，并根据作答动态调整后续题目；结束后生成高数体检报告。无需登录即可完整使用。"
        action={
          <>
            <Button to={`/knowledge-graph?uni=${universityId}`} variant="secondary" size="sm"><BrainCircuit size={14} /> 知识图谱</Button>
            <Button to="/my-learning" variant="secondary" size="sm"><Target size={14} /> 我的学习</Button>
          </>
        }
      />

      {!finished && !current && (
        <section>
          <SectionHeader title="诊断范围" description="诊断只使用你所选范围内的已发布客观题；题池不足时会提前结束并如实标注。" />
          <div className="cs-card space-y-4 p-4">
            <div role="radiogroup" aria-label="诊断范围模式" className="grid gap-2 sm:grid-cols-3">
              {SCOPE_MODES.map((mode) => {
                const active = scopeMode === mode.value
                const disabled = mode.value === 'studied' && !studiedChapterIds.length
                return (
                  <button
                    key={mode.value}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    disabled={disabled}
                    onClick={() => setScopeMode(mode.value)}
                    className={`cs-focus rounded-[10px] border px-3 py-2.5 text-left transition-colors ${
                      active ? 'border-accent/50 bg-accent-50' : 'border-line hover:border-accent/30'
                    } ${disabled ? 'cursor-not-allowed opacity-55' : ''}`}
                  >
                    <span className={`block text-[14px] font-semibold ${active ? 'text-accent' : 'text-ink'}`}>{mode.label}</span>
                    <span className="mt-0.5 block text-[12px] leading-5 text-ink-mute">
                      {disabled ? '暂无已学记录，可先学完几张知识卡片' : mode.hint}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <FilterSelect
                label="教材版本"
                value={universityId}
                onChange={selectUniversity}
                options={orderedUniversities(prefs.defaultUniversity).map((item) => ({ value: item.id, label: item.name }))}
              />
              <div>
                <span className="mb-1 block text-[12px] font-medium text-ink-mute">诊断题量</span>
                <div className="flex flex-wrap gap-1.5">
                  {LENGTH_OPTIONS.map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setLength(value)}
                      className={`cs-focus rounded-lg border px-3 py-1.5 text-[12px] font-medium transition-colors ${
                        length === value ? 'border-accent/40 bg-accent-50 text-accent' : 'border-line text-ink-mute hover:border-accent/30'
                      }`}
                    >
                      {value} 题
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {scopeMode === 'custom' ? (
              <div>
                <span className="mb-1 block text-[12px] font-medium text-ink-mute">选择章节（可多选）</span>
                <div className="flex flex-wrap gap-1.5">
                  {chapters.map((chapter) => {
                    const active = chapterIds.includes(chapter.id)
                    return (
                      <button
                        key={chapter.id}
                        type="button"
                        onClick={() => toggleChapter(chapter.id)}
                        className={`cs-focus rounded-lg border px-2.5 py-1.5 text-[12px] transition-colors ${
                          active ? 'border-accent/40 bg-accent-50 text-accent' : 'border-line text-ink-mute hover:border-accent/30'
                        }`}
                      >
                        第{chapter.number}章 {chapter.title}
                      </button>
                    )
                  })}
                </div>
              </div>
            ) : (
              <p className="rounded-lg border border-line bg-paper px-3 py-2 text-[13px] leading-6 text-ink-mute">
                {scopeMode === 'studied'
                  ? `已检测到 ${studiedChapterIds.length} 个有学习记录的章节：${chapters.filter((chapter) => studiedChapterIds.includes(chapter.id)).map((chapter) => `第${chapter.number}章`).join('、')}`
                  : `将覆盖当前教材版本的全部 ${allChapterIds.length} 个章节，用于全课程基础诊断。`}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <Button onClick={start} disabled={!effectiveChapterIds.length || !candidates.length} size="sm">
                <Sparkles size={14} /> 开始诊断
              </Button>
              <span className="text-[12px] text-ink-mute">
                候选题目 {candidates.length} 道 · 本次计划 {totalQuestions} 题
                {candidates.length < length ? '（题池不足，将按实际题数结束）' : ''}
              </span>
            </div>
          </div>
        </section>
      )}

      {!finished && current && (
        <section>
          <SectionHeader
            title={`第 ${currentAnswered ? history.length : history.length + 1} / ${Math.max(totalQuestions, history.length)} 题`}
            action={<Badge tone="neutral">{DIFFICULTY_META[current.exercise.difficulty]?.label ?? current.exercise.difficulty}</Badge>}
          />
          <div className="cs-card space-y-4 p-4">
            <p className="text-[15px] leading-7 text-ink"><MathText text={current.exercise.stem} /></p>
            {current.exercise.kind === 'choice' ? (
              <div className="space-y-2">
                {current.exercise.options?.map((option, index) => {
                  const letter = OPTION_LETTERS[index]
                  const selected = input === letter
                  const isRight = !!currentAnswered && current.exercise.answer === letter
                  const isWrong = !!currentAnswered && selected && !isRight
                  return (
                    <button
                      key={letter}
                      type="button"
                      disabled={!!currentAnswered}
                      onClick={() => setInput(letter)}
                      className={`cs-focus flex w-full items-start gap-2.5 rounded-lg border px-3 py-2.5 text-left text-[14px] transition-colors ${
                        isRight ? 'border-success/50 bg-success-soft text-ink'
                          : isWrong ? 'border-danger/50 bg-danger-soft text-ink'
                            : selected ? 'border-accent/50 bg-accent-50 text-ink' : 'border-line text-ink-soft hover:border-accent/30'
                      }`}
                    >
                      <span className="font-mono text-[13px] font-semibold text-ink-mute">{letter}</span>
                      <span className="flex-1"><MathText text={option} /></span>
                    </button>
                  )
                })}
              </div>
            ) : (
              <div>
                <label htmlFor="diagnosis-input" className="mb-1 block text-[12px] font-medium text-ink-mute">你的答案</label>
                <input
                  id="diagnosis-input"
                  value={input}
                  disabled={!!currentAnswered}
                  onChange={(event) => setInput(event.target.value)}
                  className="cs-input"
                  placeholder="输入答案后提交"
                />
              </div>
            )}

            {currentAnswered && (
              <div className={`rounded-lg border px-3 py-2.5 text-[13px] leading-6 ${
                currentAnswered.correct ? 'border-success/40 bg-success-soft text-ink' : 'border-danger/40 bg-danger-soft text-ink'
              }`}>
                <div className="flex items-center gap-2 font-medium">
                  {currentAnswered.correct ? <CheckCircle2 size={15} className="text-success" /> : <XCircle size={15} className="text-danger" />}
                  {currentAnswered.correct ? '回答正确' : '回答错误'}
                </div>
                {!currentAnswered.correct && (
                  <p className="mt-1.5 text-ink-mute">
                    参考答案：<MathText text={current.exercise.answerLatex ?? current.exercise.answer ?? '（见解析）'} />
                  </p>
                )}
                {current.exercise.analysis?.slice(0, 2).map((line, index) => (
                  <p key={index} className="mt-1 text-ink-mute"><MathText text={line} /></p>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2">
              {!currentAnswered ? (
                <Button onClick={submit} disabled={!input.trim()} size="sm">提交本题</Button>
              ) : (
                <Button onClick={advance} size="sm">
                  {history.length >= length || history.length >= candidates.length ? '查看诊断报告' : '下一题'} <ArrowRight size={14} />
                </Button>
              )}
              {history.length > 0 && (
                <Button onClick={finish} variant="secondary" size="sm">结束并生成初步报告</Button>
              )}
            </div>
          </div>
        </section>
      )}

      {report && (
        <section className="space-y-4">
          <SectionHeader
            title="高数体检报告"
            description={report.evidenceNote}
            action={
              <AiAskButton
                title="请 AI 导师解读诊断结果"
                reference={() => diagnosisReference({
                  sessionId: report.sessionId,
                  universityId: report.universityId,
                  report,
                })}
              />
            }
          />
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              { label: '诊断题数', value: String(report.total) },
              { label: '答对', value: String(report.correct) },
              { label: '正确率', value: `${report.accuracy}%` },
              { label: '证据等级', value: report.evidenceLevel === 'sufficient' ? '证据较充分' : '初步诊断' },
            ].map((item) => (
              <div key={item.label} className="cs-card p-3.5">
                <div className="text-[13px] text-ink-mute">{item.label}</div>
                <div className="mt-2 font-mono text-[24px] font-semibold text-ink">{item.value}</div>
              </div>
            ))}
          </div>

          <p className="rounded-lg border border-line bg-paper px-3 py-2 text-[13px] leading-6 text-ink-mute">
            {user
              ? '本次报告与作答记录已保存到你的账号，登录其他设备后可继续查看；记录同时作为贝叶斯掌握度的作答证据。'
              : localMode
                ? (staticHosting ? '本次报告已保存到本机浏览器；静态版不连接云端账号。' : '本次报告已保存到本机；本机版不连接云端账号。')
                : '本次报告已保存在本机浏览器；登录后可跨设备同步并回看历史。'}
            {!user && !localMode && (
              <Link to="/login" className="cs-focus ml-1 inline-flex items-center gap-1 rounded font-medium text-accent hover:underline">
                <LogIn size={12} /> 登录保存到云端
              </Link>
            )}
          </p>

          <div className="cs-card p-4">
            <h3 className="text-[15px] font-semibold text-ink">知识点掌握热力图</h3>
            <p className="mt-1 text-[12px] leading-5 text-ink-mute">
              颜色来自本次诊断作答的贝叶斯模型估计，参数未经真实学生数据校准，只用于相对参考；独立证据不足两条时只显示「证据不足」，不给掌握结论。
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              {report.conceptStates.map((state) => (
                <div
                  key={state.conceptId}
                  className="rounded-[10px] border px-3 py-2.5"
                  style={{ background: MASTERY_META[state.status].soft, borderColor: MASTERY_META[state.status].stroke }}
                  title={conceptEvidenceText(state)}
                >
                  <div className="flex items-start gap-1.5">
                    <span className="mt-[5px] h-2 w-2 shrink-0 rounded-full" style={{ background: MASTERY_META[state.status].color }} />
                    <span className="min-w-0 flex-1 text-[13px] font-medium leading-5 text-ink">{state.title}</span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-1 text-[11px] text-ink-mute">
                    <span>{BKT_STATUS_LABEL[state.status]}</span>
                    <span className="font-mono">
                      {state.evidenceCount ? `${state.correctCount}/${state.evidenceCount}` : '—'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[12px] text-ink-mute">
              {(Object.keys(MASTERY_META) as (keyof typeof MASTERY_META)[]).map((status) => (
                <span key={status} className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ background: MASTERY_META[status].color }} />
                  {MASTERY_META[status].label}
                </span>
              ))}
              <span>格内数字为「答对 / 独立作答」</span>
            </div>
          </div>

          <div className="grid gap-3 lg:grid-cols-3">
            <div className="cs-card p-4">
              <h3 className="flex items-center gap-1.5 text-[14px] font-semibold text-ink">
                <XCircle size={15} className="text-danger" /> 薄弱知识点
              </h3>
              {report.weakConcepts.length ? (
                <ul className="mt-1.5 divide-y divide-line">
                  {report.weakConcepts.slice(0, 6).map((state) => <ConceptStateRow key={state.conceptId} state={state} />)}
                </ul>
              ) : (
                <p className="mt-2 text-[13px] leading-6 text-ink-mute">本次诊断没有出现错误作答的知识点。</p>
              )}
            </div>
            <div className="cs-card p-4">
              <h3 className="flex items-center gap-1.5 text-[14px] font-semibold text-ink">
                <CheckCircle2 size={15} className="text-success" /> 相对较好知识点
              </h3>
              {report.strongConcepts.length ? (
                <ul className="mt-1.5 divide-y divide-line">
                  {report.strongConcepts.slice(0, 6).map((state) => <ConceptStateRow key={state.conceptId} state={state} />)}
                </ul>
              ) : (
                <p className="mt-2 text-[13px] leading-6 text-ink-mute">暂无达到两条独立证据且全部答对的知识点。</p>
              )}
            </div>
            <div className="cs-card p-4">
              <h3 className="flex items-center gap-1.5 text-[14px] font-semibold text-ink">
                <ClipboardList size={15} className="text-ink-mute" /> 样本不足待诊断
              </h3>
              {report.pendingConcepts.length ? (
                <ul className="mt-1.5 divide-y divide-line">
                  {report.pendingConcepts.slice(0, 6).map((state) => <ConceptStateRow key={state.conceptId} state={state} />)}
                </ul>
              ) : (
                <p className="mt-2 text-[13px] leading-6 text-ink-mute">覆盖范围没有证据不足的知识点。</p>
              )}
            </div>
          </div>

          <div className="cs-card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
              <div>
                <h3 className="flex items-center gap-1.5 text-[15px] font-semibold text-ink">
                  <Route size={16} className="text-accent" /> 优先学习清单
                </h3>
                <p className="mt-0.5 text-[12px] text-ink-mute">按掌握概率、证据充分程度与先修依赖排序；每条都可直达知识卡片、章节与练习。</p>
              </div>
              <Button to={`/knowledge-graph?uni=${universityId}`} variant="secondary" size="sm">
                完整学习路径 <ArrowRight size={13} />
              </Button>
            </div>
            <ol className="divide-y divide-line">
              {report.priorityItems.map((item: DiagnosisPriorityItem, index) => (
                <li key={item.sectionId} className="px-4 py-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-paper-sunken font-mono text-[11px] text-accent">{index + 1}</span>
                    <span className="text-[14px] font-semibold text-ink">{item.sectionTitle}</span>
                    <Badge tone="neutral">{BKT_STATUS_LABEL[item.status]}</Badge>
                    {item.probability !== null && item.status !== 'insufficient' && (
                      <Badge tone="info">模型估计 {Math.round(item.probability * 100)}%</Badge>
                    )}
                    {item.evidenceCount < 2 && <Badge tone="warning">证据不足</Badge>}
                  </div>
                  <p className="mt-1.5 text-[13px] leading-6 text-ink-mute">
                    {item.chapterTitle ? `${item.chapterTitle} · ` : ''}
                    本次作答 {item.correctCount}/{item.evidenceCount} 正确
                    {item.weakConceptTitles.length ? ` · 薄弱知识点：${item.weakConceptTitles.join('、')}` : ''}
                    {item.prerequisiteTitles.length ? ` · 先修：${item.prerequisiteTitles.join('、')}` : ''}
                    {item.dependentTitles.length ? ` · 后续依赖：${item.dependentTitles.slice(0, 3).join('、')}` : ''}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {item.cardIds.length > 0 && (
                      <Button to={`/universities/${universityId}/learn/${item.sectionId}?tab=cards&card=${item.cardIds[0]}`} variant="secondary" size="sm">
                        <BookOpen size={13} /> 知识卡片 {item.cardIds.length} 张
                      </Button>
                    )}
                    {item.exerciseIds.length > 0 && (
                      <Button to={`/universities/${universityId}/learn/${item.sectionId}?tab=exercises&question=${item.exerciseIds[0]}`} variant="secondary" size="sm">
                        <ListChecks size={13} /> 专项练习 {item.exerciseIds.length} 题
                      </Button>
                    )}
                    <Button to={`/universities/${universityId}/learn/${item.sectionId}?tab=examples`} variant="secondary" size="sm">
                      课堂例题
                    </Button>
                    <Button to={`/wrong-questions?uni=${universityId}&section=${item.sectionId}`} variant="secondary" size="sm">
                      查看错题
                    </Button>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="cs-card divide-y divide-line">
            {report.findings.map((finding) => (
              <div key={finding.sectionId} className="px-4 py-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[15px] font-medium text-ink">{finding.sectionTitle}</span>
                  <Badge tone={finding.correct === finding.total ? 'success' : 'warning'}>
                    {finding.correct}/{finding.total} 正确
                  </Badge>
                </div>
                <p className="mt-1.5 text-[13px] leading-6 text-ink-mute">{finding.comment}</p>
                {finding.errorCategories.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {finding.errorCategories.map((item) => (
                      <Badge key={item.category} tone="neutral">
                        {ERROR_CATEGORY_LABEL[item.category]} × {item.count}
                      </Badge>
                    ))}
                  </div>
                )}
                <div className="mt-2 flex flex-wrap gap-2">
                  <Button to={`/universities/${universityId}/learn/${finding.sectionId}`} variant="secondary" size="sm">
                    复习该小节 <ArrowRight size={13} />
                  </Button>
                  <Button to={`/wrong-questions?uni=${universityId}&section=${finding.sectionId}`} variant="secondary" size="sm">
                    查看错题
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {report.suggestions.length > 0 && (
            <div className="cs-card p-4">
              <h3 className="mb-2 text-[13px] font-semibold text-ink">下一步建议</h3>
              <ul className="space-y-1.5">
                {report.suggestions.map((item, index) => (
                  <li key={index} className="flex gap-2 text-[13px] leading-6 text-ink-soft">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <Button onClick={restart} variant="secondary" size="sm">
              再诊断一次
            </Button>
            <Button to={`/knowledge-graph?uni=${universityId}`} variant="secondary" size="sm">
              在知识图谱中查看更新结果 <ArrowRight size={13} />
            </Button>
          </div>
        </section>
      )}

      {history_.length > 0 && (
        <section>
          <SectionHeader title="诊断历史" description="历史诊断的作答会作为证据参与掌握度计算；点击记录可回看当时的报告。" />
          <div className="cs-card divide-y divide-line">
            {history_.slice(0, 8).map((item) => {
              const correct = item.answers.filter((answer) => answer.correct).length
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openHistory(item)}
                  className="cs-focus flex w-full flex-wrap items-center justify-between gap-2 px-4 py-3 text-left transition-colors hover:bg-paper-sunken/60"
                >
                  <div className="flex items-center gap-2 text-[14px] text-ink">
                    <History size={14} className="text-ink-faint" />
                    {new Date(item.createdAt).toLocaleString('zh-CN')}
                    <span className="text-[12px] text-ink-faint">{item.universityId === 'dlut' ? '大工版' : item.universityId === 'tongji' ? '同济版' : '北大版'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge tone="neutral">{item.answers.length} 题</Badge>
                    <Badge tone={correct === item.answers.length ? 'success' : 'warning'}>答对 {correct}</Badge>
                    <ArrowRight size={14} className="text-ink-faint" />
                  </div>
                </button>
              )
            })}
          </div>
        </section>
      )}
    </PageContainer>
  )
}
