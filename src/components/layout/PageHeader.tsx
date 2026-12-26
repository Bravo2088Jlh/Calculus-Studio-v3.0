import type { ReactNode } from 'react'
import { Badge } from '@/components/ui/Badge'

interface PageHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  badge?: ReactNode
  action?: ReactNode
}

export function PageHeader({ eyebrow, title, description, badge, action }: PageHeaderProps) {
  return (
    <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
      <div className="min-w-0">
        {eyebrow && <div className="cs-eyebrow mb-1">{eyebrow}</div>}
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-brand">{title}</h1>
          {badge}
        </div>
        {description && <p className="mt-1 max-w-3xl text-[14px] leading-relaxed text-ink-mute">{description}</p>}
      </div>
      {action && <div className="flex shrink-0 flex-wrap items-center gap-2">{action}</div>}
    </div>
  )
}

export { Badge }