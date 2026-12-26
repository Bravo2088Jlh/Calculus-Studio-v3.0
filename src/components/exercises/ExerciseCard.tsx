import { useEntryState } from '@/utils/pageHistory'
import { Link } from 'react-router-dom'
import {
  BookOpen,
  BookX,
  BookmarkCheck,
  BookmarkPlus,
  CheckCircle2,
  Compass,
  ChevronDown,
  ChevronUp,
  Eye,
  Lightbulb,
  Network,
  RotateCcw,
  Sparkles,
  Star,
  XCircle,
} from 'lucide-react'
import type { Exercise } from '@/data/exercises/types'
import { DIFFICULTY_META, KIND_LABEL } from '@/data/exercises/types'
import { MathText } from '@/components/ui/MathText'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { useApp } from '@/context/AppContext'
import { practiceStore, usePractice } from '@/services/practice'
import { canGuideExercise, solverPathFor } from '@/services/solverBridge'
import { mainCardForSection, reviewUrlForSection, sectionLinks } from '@/services/knowledgeLinks'
import { gradeBlank, gradeChoice, OPTION_LETTERS } from './grading'
import { ErratumNotice } from './ErratumNotice'
import { assetUrl } from '@/utils/assetUrl'
import { AiAskButton } from '@/components/ai/AiAskButton'
import { exerciseReference } from '@/services/aiReference'
import { GuidedSolvePanel } from './GuidedSolvePanel'

type Phase = 'idle' | 'graded' | 'peeked'

const REVIEW_LINK = 'cs-focus inline-flex items-center gap-1 rounded text-[13px] font-medium text-ink-mute transition-colors hover:text-accent'

export function ExerciseCard({
  ex,
  universityId,
  index,
  fresh = false,
}: {
  ex: Exercise
  universityId: string
  index: number
  /** 错题本「再练一次」：忽略历史作答，从空白可作答状态开始 */
  fresh?: boolean
}) {
  const { notify } = useApp()
  const prior = fresh ? undefined : practiceStore.get().attempts[ex.id]
  const [phase, setPhase] = useEntryState<Phase>(ex.id + ':phase', prior ? 'graded' : 'idle')
  const [selected, setSelected] = useEntryState<string>(ex.id + ':selected', prior?.kind === 'choice' ? prior.userAnswer : '')
  const [input, setInput] = useEntryState<string>(ex.id + ':input', prior?.kind === 'blank' ? prior.userAnswer : '')
  const [correct, setCorrect] = useEntryState<boolean>(ex.id + ':correct', prior?.correct ?? false)
  const [analysisOpen, setAnalysisOpen] = useEntryState<boolean>(ex.id + ':analysisOpen', !!prior)
  const [formatHint, setFormatHint] = useEntryState<string>(ex.id + ':formatHint', '')
  const [hintOpen, setHintOpen] = useEntryState(ex.id + ':hintOpen', false)
  const [hintStep, setHintStep] = useEntryState(ex.id + ':hintStep', 1)
  const [solutionOpen, setSolutionOpen] = useEntryState(ex.id + ':solutionOpen', false)
  const [guideOpen, setGuideOpen] = useEntryState(ex.id + ':guideOpen', false)
  const { wrong, marked, attempts } = usePractice()

  const meta = DIFFICULTY_META[ex.difficulty]
  const isProof = ex.kind === 'proof'
  const isReview = ex.kind === 'proof' || ex.kind === 'solution'
  const inWrong = !!wrong[ex.id]
  const completed = isReview && attempts[ex.id]?.correct === true
  const isMarked = !!marked[ex.id]
  const canGuide = !fresh && canGuideExercise(ex)
  const guideTo = solverPathFor(ex.id)
  const links = sectionLinks(universityId, ex.sectionId)
  const reviewCard = mainCardForSection(universityId, ex.sectionId)
  const reviewUrl = links ? reviewUrlForSection(universityId, links.sectionId, reviewCard?.id) : null

  const toggleWrong = () => {
    if (inWrong) {
      practiceStore.removeWrong(ex.id)
      notify('已移出错题本')
    } else {
      practiceStore.addToWrong(ex, universityId)
      notify('已加入错题本，可在错题本中复习')
    }
  }

  const toggleMark = () => {
    if (isMarked) {
      practiceStore.unmarkExercise(ex.id)
      notify('已移除标记')
    } else {
      practiceStore.markExercise(ex, universityId)
      notify('已标记，可在错题本「标记过的题」中回看')
    }
  }

  const completeReview = () => {
    practiceStore.recordAttempt(ex, universityId, '自主完成', true)
    setSolutionOpen(true)
    notify('已记录完成，可对照完整解答自查')
  }

  const markButton = (
    <Button variant={isMarked ? 'ghost' : 'secondary'} size="sm" onClick={toggleMark} aria-pressed={isMarked}>
      <Star size={14} fill={isMarked ? 'currentColor' : 'none'} />
      {isMarked ? '已标记' : '标记这道题'}
    </Button>
  )

  const reset = () => {
    setPhase('idle')
    setSelected('')
    setInput('')
    setCorrect(false)
    setAnalysisOpen(false)
    setFormatHint('')
  }

  const submitChoice = () => {
    if (!selected) return
    const ok = gradeChoice(ex, selected)
    setCorrect(ok)
    setPhase('graded')
    setAnalysisOpen(true)
    practiceStore.recordAttempt(ex, universityId, selected, ok)
    if (!ok) notify('答错了，已自动收入错题本')
  }

  const submitBlank = () => {
    if (!input.trim()) return
    const res = gradeBlank(ex, input)
    if (res.status === 'invalid') {
      setFormatHint(res.message ?? '答案格式无法识别，请检查后重试。')
      return
    }
    setFormatHint('')
    const ok = res.status === 'correct'
    setCorrect(ok)
    setPhase('graded')
    setAnalysisOpen(true)
    practiceStore.recordAttempt(ex, universityId, input.trim(), ok)
    if (!ok) notify('答错了，已自动收入错题本')
  }

  const peek = () => {
    setPhase('peeked')
    setAnalysisOpen(true)
  }

  const graded = phase === 'graded'
  const revealed = phase !== 'idle'
  const answerText =
    ex.kind === 'choice'
      ? `正确选项 ${ex.answer}`
      : ex.answerLatex
        ? `$${ex.answerLatex}$`
        : (ex.answer ?? '')

  return (
    <article id={`problem-${ex.id}`} className="cs-card overflow-hidden">
      <div className="p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[15px] font-semibold text-ink-faint">{index + 1}</span>
          <span
            className="inline-flex items-center rounded-md px-1.5 py-0.5 text-[13px] font-semibold leading-4"
            style={{ background: meta.soft, color: meta.color }}
          >
            {meta.label}
          </span>
          <Badge tone="neutral">{KIND_LABEL[ex.kind]}</Badge>
          {graded &&
            (correct ? (
              <Badge tone="success">
                <CheckCircle2 size={12} /> 回答正确
              </Badge>
            ) : (
              <Badge tone="danger">
                <XCircle size={12} /> 回答错误
              </Badge>
            ))}
          {completed && (
            <Badge tone="success">
              <CheckCircle2 size={12} /> 已完成
            </Badge>
          )}
          {isMarked && (
            <Badge tone="info">
              <Star size={12} fill="currentColor" /> 已标记
            </Badge>
          )}
          <AiAskButton
            className="ml-auto"
            title="询问 AI 导师：这道练习"
            reference={() => exerciseReference(universityId, ex, ex.kind === 'choice' ? selected : input.trim())}
          />
        </div>

        <div className="mt-2.5 text-[18px] leading-relaxed text-ink">
          <MathText text={ex.stem} />
          {ex.kind === 'blank' && <span className="ml-1 font-mono text-ink-faint">______</span>}
        </div>

        <ErratumNotice ex={ex} universityId={universityId} />

        {!!ex.figure && (
          <figure className="mt-3 rounded-lg border border-line bg-paper px-4 py-3">
            <img src={assetUrl(ex.figure.src)} alt="题目示意图" className="cs-figure mx-auto w-full max-w-[520px]" />
            {ex.figure.caption && (
              <figcaption className="mt-2 text-center text-[14.5px] leading-relaxed text-ink-mute">
                <MathText text={ex.figure.caption} />
              </figcaption>
            )}
          </figure>
        )}

        {ex.kind === 'choice' && (
          <div className="mt-3.5 grid gap-2 sm:grid-cols-2">
            {(ex.options ?? []).map((opt, i) => {
              const letter = OPTION_LETTERS[i]
              const isSel = selected === letter
              const isAnswer = ex.answer === letter
              let cls = 'border-line bg-paper-raised hover:border-line-strong hover:bg-paper-sunken/50'
              if (revealed) {
                if (isAnswer) cls = 'border-success bg-success-soft'
                else if (isSel && !correct) cls = 'border-danger bg-danger-soft'
                else cls = 'border-line bg-paper-raised opacity-70'
              } else if (isSel) {
                cls = 'border-accent bg-accent-50 ring-1 ring-accent-200'
              }
              return (
                <button
                  key={letter}
                  disabled={revealed}
                  onClick={() => setSelected(letter)}
                  aria-pressed={isSel}
                  className={`cs-focus flex items-start gap-2.5 rounded-lg border px-3 py-2 text-left text-[17px] leading-relaxed text-ink transition-colors disabled:cursor-default ${cls}`}
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[14px] font-semibold ${
                      revealed && isAnswer
                        ? 'bg-success-solid text-white'
                        : revealed && isSel && !correct
                          ? 'bg-danger-solid text-white'
                          : isSel
                            ? 'bg-accent-solid text-white'
                            : 'bg-paper-sunken text-ink-soft'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="min-w-0">
                    <MathText text={opt} />
                  </span>
                </button>
              )
            })}
          </div>
        )}

        {ex.kind === 'blank' && (
          <div className="mt-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <input
                value={input}
                disabled={revealed}
                onChange={(e) => {
                  setInput(e.target.value)
                  if (formatHint) setFormatHint('')
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && phase === 'idle') submitBlank()
                }}
                placeholder="填入简短答案，如 2、1/2、2x"
                aria-label="填空答案"
                aria-invalid={!!formatHint}
                className="cs-input h-10 max-w-xs flex-1 font-mono text-[17px] disabled:bg-paper-sunken/60"
              />
              {phase === 'idle' && (
                <Button onClick={submitBlank} disabled={!input.trim()} size="sm">
                  提交答案
                </Button>
              )}
            </div>
            {formatHint && phase === 'idle' && (
              <p className="animate-fade-in mt-2 text-[14px] leading-relaxed text-warning">{formatHint}</p>
            )}
          </div>
        )}

        {isReview && (
          <div className="mt-3.5 flex flex-wrap gap-2">
            {!completed && (
              <Button size="sm" onClick={completeReview}>
                <CheckCircle2 size={14} /> 完成
              </Button>
            )}
            {(completed || isMarked) && markButton}
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setHintOpen((v) => !v)
                setHintStep(1)
              }}
            >
              <Lightbulb size={14} /> 提示
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setSolutionOpen((v) => !v)}>
              <Eye size={14} /> 查看{isProof ? '证明' : '解答'}
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setGuideOpen((v) => !v)}>
              <Sparkles size={14} /> 自适应引导
            </Button>
            <Button variant={inWrong ? 'ghost' : 'secondary'} size="sm" onClick={toggleWrong} aria-pressed={inWrong}>
              {inWrong ? <BookmarkCheck size={14} /> : <BookmarkPlus size={14} />}
              {inWrong ? '已加入错题本' : '加入错题本'}
            </Button>
            {canGuide && (
              <Button variant="secondary" size="sm" to={guideTo}>
                <Compass size={14} /> 引导解题
              </Button>
            )}
            <span className="inline-flex items-center text-[13px] text-ink-faint">
              {completed ? '已完成 · 可对照完整解答自查' : '自主作答后点「完成」记录并展开解答'}
            </span>
          </div>
        )}

        {!isReview && phase === 'idle' && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {ex.kind === 'choice' && (
              <Button onClick={submitChoice} disabled={!selected} size="sm">
                提交答案
              </Button>
            )}
            {canGuide && (
              <Button variant="secondary" size="sm" to={guideTo}>
                <Compass size={14} /> 引导解题
              </Button>
            )}
            <Button variant="secondary" size="sm" onClick={() => setGuideOpen((v) => !v)}>
              <Sparkles size={14} /> 自适应引导
            </Button>
            <button
              onClick={peek}
              className="cs-focus inline-flex items-center gap-1 rounded-md px-2 py-1 text-[14px] font-medium text-ink-mute transition-colors hover:text-accent"
            >
              <Eye size={13} /> 查看答案与解析
            </button>
          </div>
        )}

        {isReview && hintOpen && (ex.hint?.length ?? 0) > 0 && (
          <div className="animate-fade-in mt-3 rounded-lg border border-warning/25 bg-warning-soft px-3.5 py-3">
            <div className="mb-1.5 flex items-center gap-1.5 text-[14px] font-semibold text-warning">
              <Lightbulb size={14} /> 提示
            </div>
            <ol className="space-y-1.5">
              {ex.hint!.slice(0, hintStep).map((h, i) => (
                <li key={i} className="flex gap-2 text-[16px] leading-relaxed text-ink-soft">
                  <span className="mt-0.5 shrink-0 font-mono text-[13px] text-warning">{i + 1}.</span>
                  <span className="min-w-0">
                    <MathText text={h} />
                  </span>
                </li>
              ))}
            </ol>
            {hintStep < ex.hint!.length && (
              <button
                onClick={() => setHintStep((s) => s + 1)}
                className="cs-focus mt-2 inline-flex items-center gap-1 rounded text-[14px] font-medium text-warning hover:underline"
              >
                <ChevronDown size={13} /> 再给一条提示（{hintStep}/{ex.hint!.length}）
              </button>
            )}
          </div>
        )}

        {isReview && solutionOpen && (
          <div className="animate-fade-in mt-3 rounded-lg border border-accent-100 bg-accent-50 px-3.5 py-3">
            <div className="mb-1.5 text-[14px] font-semibold uppercase tracking-wide text-accent">
              {isProof ? '完整证明' : '完整解答'}
            </div>
            <ol className="space-y-2">
              {(ex.solution ?? []).map((s, i) => (
                <li key={i} className="flex gap-2.5 text-[16.5px] leading-relaxed text-ink-soft">
                  <span className="mt-0.5 shrink-0 font-mono text-[13px] text-ink-faint">{i + 1}.</span>
                  <span className="min-w-0">
                    <MathText text={s} />
                  </span>
                </li>
              ))}
            </ol>
          </div>
        )}

        {guideOpen && (
          <div className="animate-fade-in">
            <GuidedSolvePanel ex={ex} universityId={universityId} />
          </div>
        )}

        {!isReview && revealed && (
          <div className="animate-fade-in mt-3.5">
            <div
              className={`flex flex-wrap items-center gap-2 rounded-lg border px-3.5 py-2.5 text-[16px] ${
                graded && correct
                  ? 'border-success/25 bg-success-soft text-success'
                  : graded
                    ? 'border-danger/25 bg-danger-soft text-danger'
                    : 'border-accent-100 bg-accent-50 text-accent'
              }`}
            >
              {graded ? (
                correct ? (
                  <CheckCircle2 size={16} className="shrink-0" />
                ) : (
                  <XCircle size={16} className="shrink-0" />
                )
              ) : (
                <Eye size={16} className="shrink-0" />
              )}
              <span className="font-semibold">
                {graded ? (correct ? '回答正确' : '回答错误') : '参考答案'}
              </span>
              <span className="text-ink">
                <MathText text={answerText} />
              </span>
              {graded && !correct && (
                <Link
                  to="/wrong-questions"
                  className="cs-focus ml-auto inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[14px] font-medium text-danger hover:underline"
                >
                  <BookX size={13} /> 已收入错题本
                </Link>
              )}
            </div>

            <button
              onClick={() => setAnalysisOpen((v) => !v)}
              className="cs-focus mt-2.5 inline-flex items-center gap-1 rounded-md border border-line bg-paper px-2.5 py-1 text-[15px] font-medium text-accent transition-colors hover:border-accent-100 hover:bg-accent-50"
              aria-expanded={analysisOpen}
            >
              {analysisOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
              {analysisOpen ? '收起解析' : '查看解析'}
            </button>

            {analysisOpen && (
              <ol className="mt-2.5 space-y-2 rounded-lg border border-line bg-paper px-3.5 py-3">
                {ex.analysis.map((a, i) => (
                  <li key={i} className="flex gap-2.5 text-[16.5px] leading-relaxed text-ink-soft">
                    <span className="mt-0.5 shrink-0 font-mono text-[13px] text-ink-faint">{i + 1}.</span>
                    <span className="min-w-0">
                      <MathText text={a} />
                    </span>
                  </li>
                ))}
              </ol>
            )}

            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <Button variant="ghost" size="sm" onClick={reset}>
                <RotateCcw size={14} /> 重做本题
              </Button>
              {((graded && correct) || isMarked) && markButton}
              {canGuide && !correct && (
                <Button variant="ghost" size="sm" to={guideTo} className="text-accent">
                  <Compass size={14} /> 跟着引导重做
                </Button>
              )}
              <Button variant="ghost" size="sm" onClick={() => setGuideOpen((v) => !v)} className="text-accent">
                <Sparkles size={14} /> 自适应引导
              </Button>
            </div>
          </div>
        )}

        {(reviewUrl || links) && (
          <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-3">
            {reviewUrl && (
              <Link to={reviewUrl} className={REVIEW_LINK} title={reviewCard ? `回到知识卡片「${reviewCard.title}」` : '回到本节知识卡片'}>
                <BookOpen size={13} /> 回到知识卡片
              </Link>
            )}
            {links && (
              <Link to={links.graphUrl} className={REVIEW_LINK} title="在知识图谱中查看本节的前置知识与掌握状态">
                <Network size={13} /> 知识图谱
              </Link>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
