import { useMemo, useState } from 'react'
import { CheckCircle2, FlaskConical, RefreshCcw, XCircle } from 'lucide-react'
import type { Exercise } from '@/data/exercises/types'
import { MathText } from '@/components/ui/MathText'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { gradeBlank, gradeChoice, OPTION_LETTERS } from './grading'
import { isCorrectAnswer } from '@/quiz/paper'
import { isOpenQuestion } from '@/quiz/questionGenerator'
import {
  selectVariantItem,
  variantKnowledgePoint,
  variantStage,
} from '@/services/learningEngine/variant'
import type { VariantItem } from '@/services/learningEngine/variant'
import { learningEngineStore, useLearningEngine } from '@/services/learningEngine/store'

interface VariantVerifyPanelProps {
  source: Exercise
  universityId: string
  /** 目标错因，用于优先挑选检验同一错因的题。 */
  errorCategory?: string
}

/**
 * 变式验证。
 *
 * 选题优先来自现有题库中考查同一知识点、但结构不同的题；
 * 判定口径：一次答对只记「初步纠正」，多次独立答对才记「多次独立验证通过」。
 */
export function VariantVerifyPanel({ source, universityId, errorCategory }: VariantVerifyPanelProps) {
  const engine = useLearningEngine()
  const [item, setItem] = useState<VariantItem | null>(null)
  const [selected, setSelected] = useState('')
  const [input, setInput] = useState('')
  const [result, setResult] = useState<{ correct: boolean; reason: string } | null>(null)

  const records = useMemo(
    () => engine.variants.filter((record) => record.sourceExerciseId === source.id),
    [engine.variants, source.id],
  )
  const stage = useMemo(() => variantStage(records), [records])

  const load = () => {
    const usedIds = engine.variants.map((record) => record.variantExerciseId)
    const next = selectVariantItem(source, {
      universityId,
      usedIds,
      answeredIds: usedIds,
      errorCategory,
    })
    setItem(next ?? null)
    setSelected('')
    setInput('')
    setResult(null)
  }

  const submit = () => {
    if (!item) return
    let correct = false
    if (item.kind === 'exercise') {
      correct = item.exercise.kind === 'choice'
        ? gradeChoice(item.exercise, selected)
        : gradeBlank(item.exercise, input).status === 'correct'
    } else if (!isOpenQuestion(item.question)) {
      correct = isCorrectAnswer(item.question, item.question.kind === 'choice' ? selected : input.trim())
    }
    setResult({ correct, reason: item.reason })
    learningEngineStore.recordVariant({
      sourceExerciseId: source.id,
      variantExerciseId: item.kind === 'exercise' ? item.exercise.id : item.question.id,
      universityId,
      knowledgePointId: variantKnowledgePoint(source, universityId),
      correct,
      at: Date.now(),
    })
  }

  if (!item) {
    return (
      <div className="mt-3 rounded-xl border border-line bg-paper-sunken/40 p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="flex items-center gap-1.5 text-[13px] font-semibold text-ink">
            <FlaskConical size={14} className="text-accent" /> 变式验证
          </h4>
          <Badge tone={stage.stage === 'verified' ? 'success' : stage.stage === 'correcting' ? 'warning' : 'neutral'}>
            {stage.label}
          </Badge>
        </div>
        <p className="mt-2 text-[13px] leading-6 text-ink-soft">{stage.note}</p>
        <Button onClick={load} variant="secondary" size="sm" className="mt-2.5">
          <FlaskConical size={14} /> 找一道变式题
        </Button>
      </div>
    )
  }

  const stem = item.kind === 'exercise' ? item.exercise.stem : item.question.stem
  const quizChoice = item.kind === 'quiz' && item.question.kind === 'choice' ? item.question : null
  const options = item.kind === 'exercise' ? item.exercise.options ?? [] : quizChoice ? quizChoice.options.map((o) => o.text) : []
  const isChoice = item.kind === 'exercise' ? item.exercise.kind === 'choice' : !!quizChoice
  const answerText = item.kind === 'exercise'
    ? (item.exercise.answerLatex ? `$${item.exercise.answerLatex}$` : item.exercise.answer ?? '')
    : quizChoice ? quizChoice.answer : ''

  return (
    <div className="mt-3 rounded-xl border border-accent/25 bg-accent-50/50 p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="flex items-center gap-1.5 text-[13px] font-semibold text-ink">
          <FlaskConical size={14} className="text-accent" /> 变式验证
        </h4>
        <Badge tone={stage.stage === 'verified' ? 'success' : stage.stage === 'correcting' ? 'warning' : 'neutral'}>
          {stage.label}
        </Badge>
      </div>

      <p className="mt-1.5 text-[12px] leading-5 text-ink-mute">选题理由：{item.reason}</p>

      <p className="mt-2.5 text-[14px] leading-6 text-ink"><MathText text={stem} /></p>

      {isChoice ? (
        <div className="mt-2.5 space-y-1.5">
          {options.map((option, index) => {
            const letter = OPTION_LETTERS[index]
            const chosen = selected === letter
            const revealed = !!result
            const isAnswer = item.kind === 'exercise'
              ? item.exercise.answer === letter
              : quizChoice?.answer === letter
            return (
              <button
                key={letter}
                type="button"
                disabled={revealed}
                onClick={() => setSelected(letter)}
                className={`cs-focus flex w-full items-start gap-2 rounded-lg border px-2.5 py-2 text-left text-[13px] transition-colors ${
                  revealed && isAnswer ? 'border-success/50 bg-success-soft'
                    : revealed && chosen ? 'border-danger/50 bg-danger-soft'
                      : chosen ? 'border-accent/50 bg-accent-50' : 'border-line'
                }`}
              >
                <span className="font-mono text-[12px] text-ink-mute">{letter}</span>
                <span className="min-w-0"><MathText text={option} /></span>
              </button>
            )
          })}
        </div>
      ) : (
        <input
          value={input}
          disabled={!!result}
          onChange={(event) => setInput(event.target.value)}
          placeholder="填入答案"
          className="cs-input mt-2.5 h-10 font-mono text-[15px]"
        />
      )}

      {!result && (
        <Button onClick={submit} size="sm" className="mt-3" disabled={!(selected || input.trim())}>
          提交变式题
        </Button>
      )}

      {result && (
        <div className={`mt-3 rounded-lg border px-3 py-2.5 text-[13px] leading-6 ${
          result.correct ? 'border-success/40 bg-success-soft text-ink' : 'border-danger/40 bg-danger-soft text-ink'
        }`}>
          <div className="flex items-center gap-2 font-medium">
            {result.correct ? <CheckCircle2 size={15} className="text-success" /> : <XCircle size={15} className="text-danger" />}
            {result.correct ? '变式题答对' : '变式题答错'}
          </div>
          {!result.correct && <p className="mt-1 text-ink-mute">参考答案：<MathText text={answerText} /></p>}
          <p className="mt-1 text-ink-mute">{stage.note}</p>
          <Button onClick={load} variant="secondary" size="sm" className="mt-2">
            <RefreshCcw size={13} /> 再来一题
          </Button>
        </div>
      )}
    </div>
  )
}

export default VariantVerifyPanel
