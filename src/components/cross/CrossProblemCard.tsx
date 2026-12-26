import { useEntryState } from '@/utils/pageHistory'
import { Link } from 'react-router-dom'
import { BookmarkCheck, BookmarkPlus, BookOpen, Compass, Eye, Lightbulb, ChevronRight, Network } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { MathText } from '@/components/ui/MathText'
import { OPTION_LETTERS } from '@/components/exercises/grading'
import { CROSS_TYPE_META, crossUniversity, toReviewExercise, type CrossProblem } from '@/data/crossProblems'
import { displaySource } from '@/data/cross/sources'
import { canGuideProblem, solverPathFor } from '@/services/solverBridge'
import { mainCardForSection, reviewUrlForSection, sectionLinks } from '@/services/knowledgeLinks'
import { practiceStore, usePractice } from '@/services/practice'
import { useApp } from '@/context/AppContext'
import { AiAskButton } from '@/components/ai/AiAskButton'
import { crossReference } from '@/services/aiReference'

const DEFAULT_LABEL: Record<CrossProblem['type'], string> = {
  choice: '参考答案',
  blank: '参考答案',
  judge: '参考答案',
  solution: '详解',
  proof: '证明',
}

export function CrossProblemCard({ p, index }: { p: CrossProblem; index: number }) {
  const [hintOpen, setHintOpen] = useEntryState(p.id + ':hintOpen', false)
  const [hintStep, setHintStep] = useEntryState(p.id + ':hintStep', 1)
  const [answerOpen, setAnswerOpen] = useEntryState(p.id + ':answerOpen', false)
  const meta = CROSS_TYPE_META[p.type]
  const sourceLabel = displaySource(p.source)
  const showOptions = (p.type === 'choice' || p.type === 'judge') && !!p.options?.length
  const answerLabel = p.answerLabel ?? DEFAULT_LABEL[p.type]
  const isReview = p.type === 'solution' || p.type === 'proof'
  const { wrong } = usePractice()
  const inWrong = !!wrong[p.id]
  const canGuide = canGuideProblem(p)
  const { notify } = useApp()
  const universityId = crossUniversity(p.sectionId)
  const links = sectionLinks(universityId, p.sectionId)
  const reviewCard = mainCardForSection(universityId, p.sectionId)
  const reviewUrl = links ? reviewUrlForSection(links.universityId, links.sectionId, reviewCard?.id) : null

  const toggleWrong = () => {
    if (inWrong) {
      practiceStore.removeWrong(p.id)
      notify('已移出错题本')
      return
    }
    const ex = toReviewExercise(p)
    if (!ex) return
    practiceStore.addToWrong(ex, crossUniversity(p.sectionId) ?? 'dlut')
    notify('已加入错题本，可在错题本中复习')
  }

  return (
    <article id={`problem-${p.id}`} className="cs-card overflow-hidden">
      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[15px] font-semibold text-ink-faint">{index + 1}</span>
          <span
            className="rounded-full px-2.5 py-0.5 text-[13px] font-semibold"
            style={{ color: meta.color, backgroundColor: meta.bg }}
          >
            {meta.label}
          </span>
          <span className="ml-auto max-w-full truncate text-[13px] text-ink-faint" title={sourceLabel}>
            {sourceLabel}
          </span>
          <AiAskButton
            title="询问 AI 导师：这道跨教材精选"
            reference={() => crossReference(universityId ?? '', p)}
          />
        </div>

        <div className="mt-2.5 text-[18px] leading-relaxed text-ink">
          <MathText text={p.stem} />
          {p.type === 'blank' && <span className="ml-1 font-mono text-ink-faint">______</span>}
        </div>

        {showOptions && (
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {p.options!.map((opt, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 rounded-lg border border-line bg-paper-raised px-3 py-2.5 text-[17px] leading-relaxed text-ink"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-paper-sunken font-mono text-[14px] font-semibold text-ink-soft">
                  {p.type === 'judge' ? (i === 0 ? '√' : '×') : OPTION_LETTERS[i]}
                </span>
                <span className="min-w-0">
                  <MathText text={opt} />
                </span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            className="cs-focus"
            aria-expanded={hintOpen}
            onClick={() => {
              setHintOpen((v) => !v)
              setHintStep(1)
            }}
          >
            <Lightbulb size={15} />
            提示
          </Button>
          <Button variant="secondary" size="sm" className="cs-focus" aria-expanded={answerOpen} onClick={() => setAnswerOpen((v) => !v)}>
            <Eye size={15} />
            查看答案
          </Button>
          {canGuide && (
            <Button variant="secondary" size="sm" className="cs-focus" to={solverPathFor(p.id)}>
              <Compass size={15} />
              引导解题
            </Button>
          )}
          {isReview && (
            <Button variant={inWrong ? 'ghost' : 'secondary'} size="sm" className="cs-focus" aria-pressed={inWrong} onClick={toggleWrong}>
              {inWrong ? <BookmarkCheck size={15} /> : <BookmarkPlus size={15} />}
              {inWrong ? '已加入错题本' : '加入错题本'}
            </Button>
          )}
          <span className="hidden items-center text-[13px] text-ink-faint sm:inline-flex">精选例题无需作答，重在思路与规范</span>
        </div>

        {hintOpen && (
          <div className="animate-fade-up mt-3 rounded-lg border border-warning-soft bg-warning-soft/40 p-3">
            <p className="text-[13px] font-semibold text-warning">提示</p>
            <ul className="mt-1.5 space-y-1">
              {p.hint.slice(0, hintStep).map((h, i) => (
                <li key={i} className="flex gap-1.5 text-[16px] leading-relaxed text-ink">
                  <ChevronRight size={16} className="mt-1 shrink-0 text-warning" />
                  <span className="min-w-0">
                    <MathText text={h} />
                  </span>
                </li>
              ))}
            </ul>
            {hintStep < p.hint.length && (
              <Button variant="ghost" size="sm" className="mt-1.5 text-warning" onClick={() => setHintStep((s) => s + 1)}>
                再想一步 <ChevronRight size={15} />
              </Button>
            )}
          </div>
        )}

        {answerOpen && (
          <div className="animate-fade-up mt-3 rounded-lg border border-line bg-paper-sunken p-3.5">
            <p className="text-[13px] font-semibold text-ink-mute">{answerLabel}</p>
            <div className="mt-1.5 space-y-1.5">
              {p.answer.map((a, i) => (
                <p key={i} className="text-[16px] leading-relaxed text-ink">
                  <MathText text={a} />
                </p>
              ))}
            </div>
          </div>
        )}

        {(reviewUrl || links) && (
          <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-3">
            {reviewUrl && (
              <Link
                to={reviewUrl}
                className="cs-focus inline-flex items-center gap-1 rounded text-[13px] font-medium text-ink-mute transition-colors hover:text-accent"
                title={reviewCard ? `回到知识卡片「${reviewCard.title}」` : '回到本节知识卡片'}
              >
                <BookOpen size={13} /> 回到知识卡片
              </Link>
            )}
            {links && (
              <Link
                to={links.graphUrl}
                className="cs-focus inline-flex items-center gap-1 rounded text-[13px] font-medium text-ink-mute transition-colors hover:text-accent"
                title="在知识图谱中查看本节的前置知识与掌握状态"
              >
                <Network size={13} /> 知识图谱
              </Link>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
