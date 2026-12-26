import { useEffect, useState } from 'react'
import { Check, RotateCcw, Shuffle, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { evalArithmetic } from '@/components/exercises/grading'
import { RichText } from '@/lab/ui/LabPanels'
import type { VerifyTask } from '@/lab/engine/types'

/**
 * 验证层：先预测、再动手验证、提交后即时反馈。
 * 题目由当前实验状态用数学算法生成，换一题只改 seed，不改变实验参数。
 */

interface Props {
  task: VerifyTask
  /** 实验状态变化时重置作答 */
  stateKey: string
  onResult: (correct: boolean) => void
  onReshuffle: () => void
}

export function VerifyPanel({ task, stateKey, onResult, onReshuffle }: Props) {
  const [letter, setLetter] = useState<string | null>(null)
  const [input, setInput] = useState('')
  const [verdict, setVerdict] = useState<'correct' | 'wrong' | 'invalid' | null>(null)

  useEffect(() => {
    setLetter(null)
    setInput('')
    setVerdict(null)
  }, [stateKey, task.prompt])

  const submit = () => {
    let ok: 'correct' | 'wrong' | 'invalid'
    if (task.kind === 'choice') {
      if (!letter) return
      ok = letter === task.answer ? 'correct' : 'wrong'
    } else {
      const val = evalArithmetic(input)
      if (val === null) ok = 'invalid'
      else ok = Math.abs(val - (task.value ?? NaN)) <= (task.tolerance ?? 1e-6) ? 'correct' : 'wrong'
    }
    setVerdict(ok)
    if (ok !== 'invalid') onResult(ok === 'correct')
  }

  const answered = verdict !== null
  const canSubmit = task.kind === 'choice' ? !!letter && !answered : input.trim().length > 0 && !answered

  return (
    <div className="cs-card p-4">
      <div className="cs-eyebrow mb-2">验证层 · 先预测，再动手</div>
      <p className="text-[16px] leading-8 text-ink">
        <RichText text={task.prompt} />
      </p>

      {task.kind === 'choice' ? (
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {task.options?.map((o) => {
            const picked = letter === o.key
            const showRight = answered && o.key === task.answer
            const showWrong = answered && picked && o.key !== task.answer
            return (
              <button
                key={o.key}
                type="button"
                disabled={answered}
                onClick={() => setLetter(o.key)}
                className={`cs-focus flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left text-[16px] transition-colors disabled:cursor-default ${
                  showRight
                    ? 'border-success bg-success-soft text-success'
                    : showWrong
                      ? 'border-danger bg-danger-soft text-danger'
                      : picked
                        ? 'border-accent bg-accent-50 text-accent'
                        : 'border-line bg-paper-raised text-ink-soft hover:border-line-strong hover:text-ink'
                }`}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-line font-mono text-[14px] font-semibold">
                  {o.key}
                </span>
                <span className="min-w-0">
                  <RichText text={o.label} />
                </span>
              </button>
            )
          })}
        </div>
      ) : (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <input
            className="cs-input max-w-[220px] font-mono"
            value={input}
            disabled={answered}
            placeholder={task.unit ? `输入数值（${task.unit}）` : '输入数值或算式'}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && canSubmit && submit()}
          />
          {task.unit && <span className="text-[15px] text-ink-mute">{task.unit}</span>}
        </div>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        {answered ? (
          <>
            <Button variant="secondary" size="sm" onClick={() => { setVerdict(null); setLetter(null); setInput('') }}>
              <RotateCcw size={15} />
              重答
            </Button>
            <Button variant="secondary" size="sm" onClick={onReshuffle}>
              <Shuffle size={15} />
              换一题
            </Button>
          </>
        ) : (
          <Button size="sm" onClick={submit} disabled={!canSubmit}>
            提交预测
          </Button>
        )}
      </div>

      {verdict === 'invalid' && <p className="mt-3 text-[15px] text-warning">无法识别，请输入数值或算式，如 5、1/2、2^2+1。</p>}

      {answered && verdict !== 'invalid' && (
        <div className={`mt-3 rounded-lg border px-3 py-2.5 ${verdict === 'correct' ? 'border-success/25 bg-success-soft' : 'border-danger/25 bg-danger-soft'}`}>
          <p className={`flex items-center gap-1.5 text-[16px] font-semibold ${verdict === 'correct' ? 'text-success' : 'text-danger'}`}>
            {verdict === 'correct' ? <Check size={17} /> : <X size={17} />}
            <RichText text={verdict === 'correct' ? task.correctText : task.wrongText} />
          </p>
          <div className="mt-2 space-y-2 border-t border-line pt-2">
            {task.explain.map((line, i) => (
              <p key={i} className="text-[15px] leading-8 text-ink-soft">
                <RichText text={line} />
              </p>
            ))}
          </div>
        </div>
      )}

      {task.kind === 'choice' && !answered && (
        <p className="mt-2 text-[13px] leading-5 text-ink-mute">
          提示：先在纸上估计答案，再用滑杆或图像验证。判断标准是差商、黎曼和与解析值的一致程度。
        </p>
      )}
    </div>
  )
}
