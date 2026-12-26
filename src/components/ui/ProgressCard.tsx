interface ProgressCardProps {
  title: string
  value: number
  meta?: string
  empty?: boolean
  emptyNote?: string
  accent?: string
}

export function ProgressCard({ title, value, meta, empty, emptyNote, accent = 'rgb(var(--c-accent))' }: ProgressCardProps) {
  const pct = Math.max(0, Math.min(100, value))
  return (
    <div className="cs-card p-3.5">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[15px] font-medium text-ink-soft">{title}</span>
        {empty ? (
          <span className="text-[13px] text-ink-faint">未开始</span>
        ) : (
          <span className="font-mono text-[16px] font-semibold text-ink">{pct}%</span>
        )}
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-paper-sunken">
        {empty ? (
          <div className="h-full w-full rounded-full border border-dashed border-line-strong/60" />
        ) : (
          <div
            className="h-full rounded-full transition-[width] duration-500"
            style={{ width: `${pct}%`, background: accent }}
          />
        )}
      </div>
      <p className="mt-2.5 text-[14px] text-ink-mute">{empty ? emptyNote ?? '开始学习后自动记录进度' : meta}</p>
    </div>
  )
}