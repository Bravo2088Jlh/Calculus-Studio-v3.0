import { useEntryState } from '@/utils/pageHistory'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronUp, Compass, RotateCcw, Star, StarOff } from 'lucide-react'
import type { MarkedItem } from '@/services/practice'
import { practiceStore } from '@/services/practice'
import { exerciseById } from '@/data/exercises'
import { DIFFICULTY_META, KIND_LABEL } from '@/data/exercises/types'
import { findChapter, resolveSection } from '@/data/courses'
import { getUniversity } from '@/data/universities'
import { canGuideExercise, solverPathFor } from '@/services/solverBridge'
import { useApp } from '@/context/AppContext'
import { MathText } from '@/components/ui/MathText'
import { Badge } from '@/components/ui/Badge'
import { SectionEmphasisBadge } from '@/components/ui/SectionEmphasisBadge'
import { Button } from '@/components/ui/Button'
import { ExerciseCard } from './ExerciseCard'
import { OPTION_LETTERS } from './grading'
import { AiAskButton } from '@/components/ai/AiAskButton'
import { exerciseReference } from '@/services/aiReference'

export function MarkedItemCard({ item }: { item: MarkedItem }) {
  const { notify } = useApp()
  const ex = exerciseById(item.exerciseId)
  const [analysisOpen, setAnalysisOpen] = useEntryState(item.exerciseId + ':markedAnalysis', false)
  const [practiceOpen, setPracticeOpen] = useEntryState(item.exerciseId + ':markedPractice', false)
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

  return (
    <article className="cs-card overflow-hidden">
      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center rounded-md px-1.5 py-0.5 text-[13px] font-semibold leading-4"
            style={{ background: meta.soft, color: meta.color }}
          >
            {meta.label}
          </span>
          <Badge tone="neutral">{KIND_LABEL[ex.kind]}</Badge>
          <Badge tone="info">
            <Star size={12} fill="currentColor" /> 已标记
          </Badge>
          <span className="text-[12.5px] text-ink-faint">
            标记于 {new Date(item.at).toLocaleDateString('zh-CN')}
          </span>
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
            title="询问 AI 导师：这道标记题"
            reference={() => exerciseReference(item.universityId, ex)}
          />
        </div>

        <div className="mt-2.5 text-[17.5px] leading-relaxed text-ink">
          <MathText text={ex.stem} />
        </div>

        <div className="mt-3 rounded-lg border border-success/25 bg-success-soft px-3 py-2">
          <div className="text-[12.5px] font-semibold uppercase tracking-wide text-success">
            {ex.kind === 'proof' || ex.kind === 'solution' ? '参考解答要点' : '正确答案'}
          </div>
          <div className="mt-0.5 text-[16px] text-ink">
            {ex.kind === 'proof' || ex.kind === 'solution' ? (
              <span className="text-[14.5px] text-ink-soft">展开解析查看完整{ex.kind === 'proof' ? '证明' : '解答'}步骤</span>
            ) : (
              <MathText text={correctDisplay} />
            )}
          </div>
        </div>

        <button
          onClick={() => setAnalysisOpen((v) => !v)}
          className="cs-focus mt-2.5 inline-flex items-center gap-1 rounded-md border border-line bg-paper px-2.5 py-1 text-[15px] font-medium text-accent transition-colors hover:border-accent-100 hover:bg-accent-50"
          aria-expanded={analysisOpen}
        >
          {analysisOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          {analysisOpen ? '收起解析' : ex.kind === 'proof' || ex.kind === 'solution' ? '查看完整解答' : '查看解析'}
        </button>
        {analysisOpen && (
          <ol className="animate-fade-in mt-2.5 space-y-2 rounded-lg border border-line bg-paper px-3.5 py-3">
            {(ex.kind === 'proof' || ex.kind === 'solution' ? (ex.solution ?? []) : ex.analysis).map((a, i) => (
              <li key={i} className="flex gap-2.5 text-[16px] leading-relaxed text-ink-soft">
                <span className="mt-0.5 shrink-0 font-mono text-[13px] text-ink-faint">{i + 1}.</span>
                <span className="min-w-0">
                  <MathText text={a} />
                </span>
              </li>
            ))}
          </ol>
        )}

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
            variant="ghost"
            size="sm"
            onClick={() => {
              practiceStore.unmarkExercise(item.exerciseId)
              notify('已移除标记')
            }}
          >
            <StarOff size={14} /> 移除标记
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