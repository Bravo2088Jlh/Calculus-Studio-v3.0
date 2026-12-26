import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { BackLink } from '@/components/ui/BackLink'

export type FlowStep = {
  key: string
  tab: string
  label: string
  icon: LucideIcon
  count: number
  /** 描边、图标与进度条用色（深色下自动提亮） */
  color: string
  /** 激活芯片的实底色：保持足够深，上面的白字才够对比度 */
  solid: string
  to: string
  /** 有真实完成度追踪时给出，用于显示完成勾选 */
  done?: number
  total?: number
}

export type FlowTarget = { to: string; label: string; hint: string }

/** 小节底部流程导航：知识梳理 → 课堂例题 → 基础/进阶/提升 → 跨教材精选 → 下一小节。 */
export function SectionFlowNav({
  steps,
  currentKey,
  index,
  prev,
  next,
  endFallback,
}: {
  steps: FlowStep[]
  currentKey: string
  index: number
  prev: FlowTarget | null
  next: FlowTarget | null
  endFallback?: string
}) {
  const found = steps.some((s) => s.key === currentKey)
  return (
    <div className="cs-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <span className="cs-eyebrow">本节学习流程</span>
        {found && (
          <span className="font-mono text-[12.5px] text-ink-mute">
            第 {index + 1} / {steps.length} 部分
          </span>
        )}
        <span className="ml-auto flex items-center gap-1" aria-hidden>
          {steps.map((s, i) => (
            <span
              key={s.key}
              className="h-1 w-5 rounded-full transition-colors duration-300 sm:w-7"
              style={{ background: i <= index ? s.color : 'rgb(var(--c-line))' }}
            />
          ))}
        </span>
      </div>

      <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1" role="list" aria-label="小节各部分">
        {steps.map((s) => {
          const active = s.key === currentKey
          const complete = !!s.total && s.done === s.total
          const Icon = s.icon
          return (
            <Link
              key={s.key}
              role="listitem"
              to={s.to}
              aria-current={active ? 'step' : undefined}
              className={`cs-focus group flex shrink-0 items-center gap-1.5 rounded-[10px] border px-3 py-2 text-[14.5px] font-medium transition-all duration-150 ${
                active
                  ? 'text-white shadow-[0_1px_2px_rgba(10,37,64,0.18)]'
                  : 'border-line bg-paper-raised text-ink-soft hover:bg-paper-sunken/70'
              }`}
              style={active ? { background: s.solid, borderColor: s.solid } : undefined}
            >
              <Icon size={14} strokeWidth={1.9} style={active ? undefined : { color: s.color }} />
              {s.label}
              <span
                className={`rounded px-1 font-mono text-[12px] leading-[17px] ${
                  active ? 'bg-black/20 text-white' : 'bg-paper-sunken text-ink-mute'
                }`}
              >
                {s.count}
              </span>
              {complete && !active && <Check size={13} strokeWidth={2.4} className="text-success" />}
              {complete && active && <Check size={13} strokeWidth={2.4} className="text-white/90" />}
            </Link>
          )
        })}
      </div>

      <div className="mt-3.5 flex items-end justify-between gap-3 border-t border-line pt-3.5">
        {prev ? (
          <span className="flex min-w-0 flex-col items-start gap-1">
            <span className="text-[12.5px] text-ink-mute">{prev.hint}</span>
            <Button to={prev.to} variant="secondary" size="sm" className="min-w-0 max-w-[42vw] sm:max-w-[300px]">
              <ArrowLeft size={14} className="shrink-0" />
              <span className="truncate">{prev.label}</span>
            </Button>
          </span>
        ) : (
          <span />
        )}
        {next ? (
          <span className="flex min-w-0 flex-col items-end gap-1">
            <span className="text-[12.5px] text-ink-mute">{next.hint}</span>
            <Button to={next.to} size="sm" className="min-w-0 max-w-[46vw] sm:max-w-[340px]">
              <span className="truncate">{next.label}</span>
              <ArrowRight size={14} className="shrink-0" />
            </Button>
          </span>
        ) : endFallback ? (
          <span className="flex min-w-0 flex-col items-end gap-1">
            <span className="text-[12.5px] text-ink-mute">已是最后一节</span>
            <BackLink fallback={endFallback} />
          </span>
        ) : (
          <span />
        )}
      </div>
    </div>
  )
}