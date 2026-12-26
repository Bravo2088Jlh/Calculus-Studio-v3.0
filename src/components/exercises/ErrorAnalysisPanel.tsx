import { useMemo, useState } from 'react'
import { AlertTriangle, ClipboardPen, HelpCircle, ShieldCheck } from 'lucide-react'
import type { Exercise } from '@/data/exercises/types'
import { analyzeError, ERROR_CATEGORY_LABEL, EVIDENCE_STRENGTH_LABEL, evidenceStrength } from '@/services/learningEngine/errorAnalysis'
import type { ErrorCategory } from '@/services/learningEngine/errorAnalysis'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { MathText } from '@/components/ui/MathText'
import { AiAskButton } from '@/components/ai/AiAskButton'
import { wrongReference } from '@/services/aiReference'

interface ErrorAnalysisPanelProps {
  ex: Exercise
  universityId: string
  /** 用户的客观题作答（选择题字母或填空文本）。 */
  userAnswer: string
  /** 引导解题中记录的错误步骤。 */
  guidedStep?: string
}

const CATEGORY_TONE: Record<ErrorCategory, 'danger' | 'warning' | 'info' | 'neutral'> = {
  concept: 'danger',
  formula: 'warning',
  condition: 'warning',
  calculation: 'warning',
  notation: 'info',
  domain: 'warning',
  method: 'danger',
  case: 'warning',
  reasoning: 'danger',
  unknown: 'neutral',
}

/**
 * 错因定位面板。
 *
 * 规则化结论全部附带判定依据与置信度；无法可靠判定时显示「尚无法确定」，
 * 不根据最终错误答案虚构用户推导中的具体错误行。
 */
export function ErrorAnalysisPanel({ ex, universityId, userAnswer, guidedStep }: ErrorAnalysisPanelProps) {
  const [process, setProcess] = useState('')
  const [submitted, setSubmitted] = useState<string[]>([])

  const learnerSteps = useMemo(
    () => (submitted.length ? submitted : guidedStep ? [guidedStep] : []),
    [submitted, guidedStep],
  )

  const analysis = useMemo(
    () => analyzeError({
      kind: ex.kind,
      stem: ex.stem,
      options: ex.options?.map((text, index) => ({ id: String.fromCharCode(65 + index), text })),
      answer: ex.answer,
      accept: ex.accept,
      analysis: ex.analysis,
      solution: ex.solution,
      keySteps: ex.solution,
    }, userAnswer, learnerSteps),
    [ex, userAnswer, learnerSteps],
  )

  const submitProcess = () => {
    const lines = process
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
    setSubmitted(lines)
  }

  return (
    <div className="mt-3 rounded-xl border border-line bg-paper-sunken/40 p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="flex items-center gap-1.5 text-[13px] font-semibold text-ink">
          <ShieldCheck size={14} className="text-accent" /> 错因定位
        </h4>
        <AiAskButton
          title="请 AI 导师复核这道错题"
          reference={() => wrongReference(universityId, {
            exerciseId: ex.id,
            universityId,
            sectionId: ex.sectionId,
            difficulty: ex.difficulty,
            kind: ex.kind,
            wrongCount: 1,
            reviewCount: 0,
            lastWrongAt: Date.now(),
            lastUserAnswer: userAnswer,
            mastered: false,
            guidedMistake: guidedStep ? { step: guidedStep, answer: userAnswer } : undefined,
          })}
        />
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-2">
        <Badge tone={CATEGORY_TONE[analysis.category]}>{ERROR_CATEGORY_LABEL[analysis.category]}</Badge>
        {analysis.category !== 'unknown' && (
          <span className="text-[12px] text-ink-mute">
            判定依据强度：{EVIDENCE_STRENGTH_LABEL[evidenceStrength(analysis.confidence)]}
            （按可核查证据分级的启发式档位，不是统计准确率）
          </span>
        )}
      </div>

      <p className="mt-2 text-[13px] leading-6 text-ink-soft"><MathText text={analysis.basis} /></p>

      {analysis.stepLocated && analysis.stepText && (
        <div className="mt-2 rounded-lg border border-danger/25 bg-danger-soft px-3 py-2">
          <p className="text-[12px] font-semibold text-danger">首个不成立的步骤（第 {(analysis.stepIndex ?? 0) + 1} 步）</p>
          <p className="mt-0.5 text-[13px] leading-6 text-ink"><MathText text={analysis.stepText} /></p>
        </div>
      )}

      {analysis.category === 'unknown' && (
        <p className="mt-2 flex items-start gap-1.5 text-[12px] leading-5 text-ink-mute">
          <AlertTriangle size={13} className="mt-0.5 shrink-0 text-warning" />
          <span>现有题目信息不足以判定具体错因。系统不会仅凭最终错误答案推断你推导中的某一行。</span>
        </p>
      )}

      {analysis.needsUserProcess && (
        <div className="mt-3 rounded-lg border border-line bg-paper-raised p-3">
          <p className="flex items-center gap-1.5 text-[13px] font-medium text-ink">
            <ClipboardPen size={14} className="text-ink-mute" /> 提交你的解题过程，可做更精确的定位
          </p>
          <p className="mt-1 text-[12px] leading-5 text-ink-mute">
            每行写一步。系统只做机械核验（与参考步骤结构一致但数值不同才会判为不成立）；
            无法核验的开放式推导不会给出自动结论，可交由 AI 导师复核，结果仅供参考。
          </p>
          <textarea
            value={process}
            onChange={(event) => setProcess(event.target.value)}
            rows={4}
            placeholder={'例：\n设 f(x)=x^2\nf\'(x)=2x\n代入得 2x=4'}
            className="cs-input mt-2 h-auto resize-y py-2 font-mono text-[13px]"
          />
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Button onClick={submitProcess} disabled={!process.trim()} size="sm">核验这一步</Button>
            {submitted.length > 0 && (
              <span className="text-[12px] text-ink-mute">已提交 {submitted.length} 行用于核验</span>
            )}
          </div>
          {submitted.length > 0 && (
            <ol className="mt-2 space-y-1.5">
              {submitted.map((line, index) => (
                <li key={index} className="flex gap-2 text-[12px] leading-5 text-ink-mute">
                  <span className="shrink-0 font-mono">{index + 1}.</span>
                  <span className="min-w-0 break-words">{line}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      )}

      {analysis.category !== 'unknown' && !analysis.needsUserProcess && (
        <p className="mt-2 flex items-start gap-1.5 text-[12px] leading-5 text-ink-faint">
          <HelpCircle size={13} className="mt-0.5 shrink-0" />
          <span>该判定基于题目自带的干扰项说明、解析、选项文本与你的作答比对，不等于对你解题过程的完整复原。</span>
        </p>
      )}
    </div>
  )
}

export default ErrorAnalysisPanel
