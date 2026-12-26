import { MathText } from '@/components/ui/MathText'
import type { ControlSpec } from '@/lab/engine/types'

/** 实验参数控制面板：滑杆 / 分段选择 / 开关，全部由配置驱动。 */

interface Props {
  specs: ControlSpec[]
  num: Record<string, number>
  sel: Record<string, string>
  flag: Record<string, boolean>
  onNum: (key: string, value: number) => void
  onSel: (key: string, value: string) => void
  onFlag: (key: string, value: boolean) => void
}

export function Controls({ specs, num, sel, flag, onNum, onSel, onFlag }: Props) {
  return (
    <div className="space-y-4">
      {specs.map((spec) => {
        if (spec.type === 'slider') {
          const value = num[spec.key] ?? spec.min
          return (
            <div key={spec.key}>
              <div className="mb-1 flex items-baseline justify-between gap-3">
                <label htmlFor={`ctl-${spec.key}`} className="text-[15px] font-medium text-ink-soft">
                  <MathText text={spec.label} />
                </label>
                <output htmlFor={`ctl-${spec.key}`} className="font-mono text-[15px] font-semibold text-accent">
                  {formatNum(value)}
                </output>
              </div>
              <input
                id={`ctl-${spec.key}`}
                type="range"
                min={spec.min}
                max={spec.max}
                step={spec.step}
                value={value}
                onChange={(e) => onNum(spec.key, Number(e.target.value))}
                className="cs-focus h-6 w-full cursor-pointer accent-accent"
              />
              <div className="mt-0.5 flex justify-between font-mono text-[12px] text-ink-faint">
                <span>{formatNum(spec.min)}</span>
                <span>{formatNum(spec.max)}</span>
              </div>
              {spec.hint && (
                <p className="mt-1 text-[13px] leading-5 text-ink-mute">
                  <MathText text={spec.hint} />
                </p>
              )}
            </div>
          )
        }
        if (spec.type === 'segmented') {
          const value = sel[spec.key] ?? spec.options[0]?.value
          return (
            <div key={spec.key}>
              <div className="cs-label">
                <MathText text={spec.label} />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {spec.options.map((o) => {
                  const isActive = o.value === value
                  return (
                    <button
                      key={o.value}
                      type="button"
                      onClick={() => onSel(spec.key, o.value)}
                      className={`cs-focus rounded-lg border px-3 py-1.5 text-[15px] font-medium transition-colors ${
                        isActive ? 'border-accent bg-accent-solid text-white' : 'border-line bg-paper-raised text-ink-soft hover:border-line-strong hover:text-ink'
                      }`}
                    >
                      <MathText text={o.label} />
                    </button>
                  )
                })}
              </div>
            </div>
          )
        }
        const on = !!flag[spec.key]
        return (
          <label key={spec.key} className="flex cursor-pointer items-start gap-2.5">
            <input
              type="checkbox"
              checked={on}
              onChange={(e) => onFlag(spec.key, e.target.checked)}
              className="cs-focus mt-0.5 h-4 w-4 shrink-0 accent-accent"
            />
            <span>
              <span className={`block text-[15px] font-medium ${on ? 'text-ink' : 'text-ink-soft'}`}>
                <MathText text={spec.label} />
              </span>
              {spec.hint && (
                <span className="block text-[13px] leading-5 text-ink-mute">
                  <MathText text={spec.hint} />
                </span>
              )}
            </span>
          </label>
        )
      })}
    </div>
  )
}

function formatNum(v: number): string {
  if (!Number.isFinite(v)) return '—'
  if (Number.isInteger(v)) return String(v)
  return String(Number(v.toFixed(4)))
}
