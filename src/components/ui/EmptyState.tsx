import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description?: string
  action?: ReactNode
  compact?: boolean
  className?: string
}

export function EmptyState({ icon: Icon, title, description, action, compact, className = '' }: EmptyStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-[10px] border border-dashed border-line-strong/70 bg-paper-raised/60 text-center ${
        compact ? 'px-4 py-7' : 'px-6 py-10'
      } ${className}`}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-paper-sunken text-ink-mute">
        <Icon size={20} strokeWidth={1.75} />
      </div>
      <h3 className="mt-3.5 text-[16px] font-semibold text-ink">{title}</h3>
      {description && (
        <p className="mt-1.5 max-w-sm text-[15px] leading-relaxed text-ink-mute">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}