import { useMemo, useState } from 'react'
import { CheckCircle2, HelpCircle, Lightbulb, ListChecks, Sparkles, XCircle } from 'lucide-react'
import type { Exercise } from '@/data/exercises/types'
import { MathText } from '@/components/ui/MathText'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { buildGuideLadder, checkCurrentStep, summarizeGuideUsage } from '@/services/learningEngine/guide'
import { learningEngineStore, useLearningEngine } from '@/services/learningEngine/store'
import { AiAskButton } from '@/components/ai/AiAskButton'
import { exerciseReference } from '@/services/aiReference'

interface GuidedSolvePanelProps {
  ex: Exercise
  universityId: string
}

/**
 * 自适应引导解题。
 *
 * 阶梯：自主尝试 → 检查当前步骤 → 一级提示 → 二级提示 → 关键步骤 → 完整解析。
 * 判断能力边界：有可机械核验步骤的题目给出 ok / invalid 结论；
 * 无法核验的开放式推导只提示自查或请求 AI 复核，不伪造自动判分。
 */
export function GuidedSolvePanel({ ex, universityId }: GuidedSolvePanelProps) {
  const engine = useLearningEngine()
  const saved = engine.guides[ex.id]
  const [stage, setStage] = useState(saved?.stage ?? 0)
  const [hintsUsed, setHintsUsed] = useState(saved?.hintsUsed ?? 0)
  const [stepText, setStepText] = useState('')
  const [verdict, setVerdict] = useState<{ verdict: 'ok' | 'invalid' | 'unknown'; basis: string } | null>(null)

  const ladder = useMemo(() => buildGuideLadder(ex, stage, hintsUsed), [ex, stage, hintsUsed])
  const usage = useMemo(() => summarizeGuideUsage(stage, hintsUsed), [stage, hintsUsed])
  /** 下一个可用的阶段：跳不过没有内容的阶段。 */
  const nextStage = useMemo(() => {
    for (let index = ladder.index + 1; index < ladder.stages.length; index += 1) {
      if (ladder.stages[index].available) return { index, view: ladder.stages[index] }
    }
    return null
  }, [ladder])

  const persist = (nextStage: number, nextHints: number) => {
    setStage(nextStage)
    setHintsUsed(nextHints)
    learningEngineStore.saveGuide({
      exerciseId: ex.id,
      hintsUsed: nextHints,
      stage: nextStage,
      answeredIndependently: nextHints === 0 && nextStage <= 1,
      updatedAt: Date.now(),
    })
  }

  const advance = (index: number) => {
    const isHint = index >= 2
    persist(index, isHint ? hintsUsed + 1 : hintsUsed)
  }

  const check = () => {
    setVerdict(checkCurrentStep(ex, stepText))
  }

  return (
    <div className="mt-3 rounded-xl border border-line bg-paper-sunken/40 p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="flex items-center gap-1.5 text-[13px] font-semibold text-ink">
          <Sparkles size={14} className="text-accent" /> 自适应引导解题
        </h4>
        <div className="flex items-center gap-2">
          <Badge tone={usage.mode === 'independent' ? 'success' : 'warning'}>{usage.label}</Badge>
          <AiAskButton title="请 AI 导师复核这一步" reference={() => exerciseReference(universityId, ex, stepText)} />
        </div>
      </div>

      <ol className="mt-2.5 flex flex-wrap items-center gap-1.5">
        {ladder.stages.map((item, index) => (
          <li key={item.stage}>
            <button
              type="button"
              onClick={() => advance(index)}
              disabled={!item.available}
              className={`cs-focus rounded-lg border px-2.5 py-1 text-[12px] transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                index === ladder.index
                  ? 'border-accent/50 bg-accent-50 text-accent'
                  : index < ladder.index
                    ? 'border-line bg-paper-raised text-ink-soft'
                    : 'border-line bg-paper-raised text-ink-mute'
              }`}
            >
              {index + 1}. {item.label}
            </button>
          </li>
        ))}
      </ol>

      <p className="mt-2 text-[12px] leading-5 text-ink-mute">{ladder.stages[ladder.index].note}</p>

      {ladder.stages[ladder.index].content.length > 0 && (
        <ol className="mt-2 space-y-1.5">
          {ladder.stages[ladder.index].content.map((line, index) => (
            <li key={index} className="flex gap-2 text-[13px] leading-6 text-ink-soft">
              <span className="mt-1 shrink-0 font-mono text-[12px] text-ink-faint">{index + 1}.</span>
              <span className="min-w-0"><MathText text={line} /></span>
            </li>
          ))}
        </ol>
      )}

      {ladder.current === 'check' && (
        <div className="mt-3 rounded-lg border border-line bg-paper-raised p-3">
          <p className="flex items-center gap-1.5 text-[13px] font-medium text-ink">
            <ListChecks size={14} className="text-ink-mute" /> 写下你当前正在做的那一步
          </p>
          <textarea
            value={stepText}
            onChange={(event) => setStepText(event.target.value)}
            rows={3}
            placeholder="例如：设 F(x)=x^2+1，则 F'(x)=2x"
            className="cs-input mt-2 h-auto resize-y py-2 font-mono text-[13px]"
          />
          <Button onClick={check} disabled={!stepText.trim()} size="sm" className="mt-2">
            核验这一步
          </Button>
          {verdict && (
            <div className={`mt-2.5 flex items-start gap-1.5 rounded-lg px-3 py-2 text-[13px] leading-6 ${
              verdict.verdict === 'ok' ? 'bg-success-soft text-ink'
                : verdict.verdict === 'invalid' ? 'bg-danger-soft text-ink'
                  : 'bg-paper-sunken text-ink-mute'
            }`}>
              {verdict.verdict === 'ok' ? <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-success" />
                : verdict.verdict === 'invalid' ? <XCircle size={15} className="mt-0.5 shrink-0 text-danger" />
                  : <HelpCircle size={15} className="mt-0.5 shrink-0 text-ink-mute" />}
              <span>{verdict.basis}</span>
            </div>
          )}
        </div>
      )}

      {nextStage && (
        <Button variant="secondary" size="sm" className="mt-3" onClick={() => advance(nextStage.index)}>
          <Lightbulb size={14} /> 继续：{nextStage.view.label}
        </Button>
      )}

      <p className="mt-2 text-[12px] leading-5 text-ink-faint">
        提示使用情况会被记录，用于区分独立解题与辅助解题；无法机械核验的推导不会给出自动判分结论。
      </p>
    </div>
  )
}

export default GuidedSolvePanel
