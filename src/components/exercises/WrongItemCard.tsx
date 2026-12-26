import { useEntryState } from '@/utils/pageHistory'
import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import { canGuideExercise, solverPathFor } from '@/services/solverBridge'
import { BookX, Check, ChevronDown, ChevronUp, RotateCcw, Trash2, X } from 'lucide-react'
import type { WrongItem } from '@/services/practice'
import { practiceStore } from '@/services/practice'
import { exerciseById } from '@/data/exercises'
import { DIFFICULTY_META, KIND_LABEL } from '@/data/exercises/types'
import { findChapter, resolveSection } from '@/data/courses'
import { getUniversity } from '@/data/universities'
import { MathText } from '@/components/ui/MathText'
import { Badge } from '@/components/ui/Badge'
import { SectionEmphasisBadge } from '@/components/ui/SectionEmphasisBadge'
import { Button } from '@/components/ui/Button'
import { ExerciseCard } from './ExerciseCard'
import { ErratumNotice } from './ErratumNotice'
import { OPTION_LETTERS } from './grading'
import { AiAskButton } from '@/components/ai/AiAskButton'
import { wrongReference } from '@/services/aiReference'
import { ErrorAnalysisPanel } from './ErrorAnalysisPanel'
import { VariantVerifyPanel } from './VariantVerifyPanel'
import { analyzeError } from '@/services/learningEngine/errorAnalysis'

export function WrongItemCard({ item }: { item: WrongItem }) {
  const ex = exerciseById(item.exerciseId)
  const [analysisOpen, setAnalysisOpen] = useEntryState(item.exerciseId + ':analysisOpen', false)
  const [practiceOpen, setPracticeOpen] = useEntryState(item.exerciseId + ':practiceOpen', false)
  if (!ex) return null

  const resolved = resolveSection(ex.sectionId)
  const uni = getUniversity(item.universityId)
  const chapter = resolved ? findChapter(item.universityId, resolved.section.chapterId) : undefined
  const meta = DIFFICULTY_META[ex.difficulty]

  const correctDisplay =
    ex.kind === 'choice'
      ? `${ex.answer}（${ex.options?.[OPTION_LETTERS.indexOf(ex.answer ?? '')] ?? ''}）`
      : ex.answerLatex
        ? `$${ex.answerLatex}$`
        : (ex.answer ?? '')
  const myDisplay =
    ex.kind === 'choice'
      ? `${item.lastUserAnswer}（${ex.options?.[OPTION_LETTERS.indexOf(item.lastUserAnswer)] ?? ''}）`
      : item.lastUserAnswer

  // 错因只用于挑选检验同一错因的变式题；不确定时保持「尚无法确定」。
  const errorCategory = analyzeError({
    kind: ex.kind,
    stem: ex.stem,
    options: ex.options?.map((text, index) => ({ id: String.fromCharCode(65 + index), text })),
    answer: ex.answer,
    accept: ex.accept,
    analysis: ex.analysis,
    solution: ex.solution,
    keySteps: ex.solution,
  }, item.lastUserAnswer, item.guidedMistake ? [item.guidedMistake.step] : []).category

  return (
    <article className={`cs-card overflow-hidden ${item.mastered ? 'opacity-90' : ''}`}>
      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center rounded-md px-1.5 py-0.5 text-[13px] font-semibold leading-4"
            style={{ background: meta.soft, color: meta.color }}
          >
            {meta.label}
          </span>
          <Badge tone="neutral">{KIND_LABEL[ex.kind]}</Badge>
          {item.mastered ? (
            <Badge tone="success">
              <Check size={12} /> 已掌握
            </Badge>
          ) : item.manual ? (
            <Badge tone="info">
              <BookX size={12} /> 手动收藏
            </Badge>
          ) : (
            <Badge tone="danger">
              <BookX size={12} /> 错 {item.wrongCount} 次
            </Badge>
          )}
          {item.reviewCount > 0 && <Badge tone="info">复习 {item.reviewCount} 次</Badge>}
          {resolved && uni && (
            <Link
              to={`/universities/${item.universityId}/learn/${ex.sectionId}?tab=${item.exerciseId.startsWith('xp-') ? 'cross' : 'exercises'}`}
              className="cs-focus ml-auto inline-flex items-center gap-1 rounded text-[13px] font-medium text-ink-mute hover:text-accent"
            >
              {uni.shortName} · {chapter ? `第${chapter.number}章 ` : ''}
              {resolved.section.number} {resolved.section.title}
              <SectionEmphasisBadge universityId={item.universityId} sectionId={resolved.section.id} />
            </Link>
          )}
          <AiAskButton
            className={resolved && uni ? '' : 'ml-auto'}
            title="询问 AI 导师：分析这道错题"
            reference={() => wrongReference(item.universityId, item)}
          />
        </div>

        <div className="mt-2.5 text-[17.5px] leading-relaxed text-ink">
          <MathText text={ex.stem} />
        </div>

        <ErratumNotice ex={ex} universityId={item.universityId} />

        {item.guidedMistake && (
          <div className="mt-3 rounded-lg bg-danger-soft px-3 py-2">
            <p className="text-sm font-medium text-danger">引导中答错的步骤 · {item.guidedMistake.step}</p>
            <MathText text={item.guidedMistake.answer} />
          </div>
        )}
        {item.lastUserAnswer && (ex.kind === 'choice' || ex.kind === 'blank') && (
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <div className="rounded-lg border border-danger/25 bg-danger-soft px-3 py-2">
              <div className="text-[12.5px] font-semibold uppercase tracking-wide text-danger">我的答案</div>
              <div className="mt-0.5 text-[16px] text-ink">
                <MathText text={myDisplay || '（未作答）'} />
              </div>
            </div>
            <div className="rounded-lg border border-success/25 bg-success-soft px-3 py-2">
              <div className="text-[12.5px] font-semibold uppercase tracking-wide text-success">正确答案</div>
              <div className="mt-0.5 text-[16px] text-ink">
                <MathText text={correctDisplay} />
              </div>
            </div>
          </div>
        )}

        <button
          onClick={() => setAnalysisOpen((v) => !v)}
          className="cs-focus mt-2.5 inline-flex items-center gap-1 rounded-md border border-line bg-paper px-2.5 py-1 text-[15px] font-medium text-accent transition-colors hover:border-accent-100 hover:bg-accent-50"
          aria-expanded={analysisOpen}
        >
          {analysisOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          {analysisOpen ? '收起解析' : '查看解析'}
        </button>
        {analysisOpen && (
          <ol className="animate-fade-in mt-2.5 space-y-2 rounded-lg border border-line bg-paper px-3.5 py-3">
            {ex.analysis.map((a, i) => (
              <li key={i} className="flex gap-2.5 text-[16px] leading-relaxed text-ink-soft">
                <span className="mt-0.5 shrink-0 font-mono text-[13px] text-ink-faint">{i + 1}.</span>
                <span className="min-w-0">
                  <MathText text={a} />
                </span>
              </li>
            ))}
          </ol>
        )}

        <ErrorAnalysisPanel
          ex={ex}
          universityId={item.universityId}
          userAnswer={item.lastUserAnswer}
          guidedStep={item.guidedMistake?.step}
        />

        <VariantVerifyPanel source={ex} universityId={item.universityId} errorCategory={errorCategory} />

        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-3">
          <Button variant="secondary" size="sm" onClick={() => setPracticeOpen((v) => !v)}>
            <RotateCcw size={14} /> {practiceOpen ? '收起练习' : '再练一次'}
          </Button>
          {canGuideExercise(ex) && (
            <Button to={solverPathFor(ex.id)} variant="secondary" size="sm">
              <Compass size={14} /> 引导解题
            </Button>
          )}
          <Button
            variant={item.mastered ? 'ghost' : 'primary'}
            size="sm"
            onClick={() => practiceStore.setMastered(item.exerciseId, !item.mastered)}
          >
            {item.mastered ? <X size={14} /> : <Check size={14} />}
            {item.mastered ? '取消掌握' : '标记掌握'}
          </Button>
          <Button variant="ghost" size="sm" onClick={() => practiceStore.removeWrong(item.exerciseId)}>
            <Trash2 size={14} /> 移除
          </Button>
        </div>

        {practiceOpen && (
          <div className="animate-fade-in mt-3">
            <ExerciseCard ex={ex} universityId={item.universityId} index={0} fresh />
          </div>
        )}
      </div>
    </article>
  )
}
