import { Link } from 'react-router-dom'
import { Beaker, CheckCircle2 } from 'lucide-react'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { Badge } from '@/components/ui/Badge'
import { LAB_DEFS } from '@/lab/engine/registry'
import { useLabProgress } from '@/services/labProgress'
import type { LabDefinition } from '@/lab/engine/types'

const TINT: Record<LabDefinition['tint'], string> = {
  accent: 'bg-accent-50 text-accent',
  success: 'bg-success-soft text-success',
  warning: 'bg-warning-soft text-warning',
  danger: 'bg-danger-soft text-danger',
}

export default function Lab() {
  const progress = useLabProgress()

  return (
    <PageContainer>
      <PageHeader
        title="数学实验室"
        description="拖动函数、调整参数，在图像与数值变化中理解微积分。"
        badge={<Badge tone="brand">{LAB_DEFS.length} 个实验</Badge>}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {LAB_DEFS.map((lab) => {
          const rec = progress.labs[lab.id]
          const Icon = lab.icon
          return (
            <Link
              key={lab.id}
              to={`/lab/${lab.id}`}
              className="cs-card cs-focus group flex items-start gap-3.5 p-4 transition-colors hover:border-accent-100"
            >
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${TINT[lab.tint]}`}>
                <Icon size={21} strokeWidth={1.9} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-[17px] font-semibold text-ink group-hover:text-accent">{lab.title}</h2>
                  {rec?.completed && (
                    <span className="inline-flex items-center gap-1 text-[13px] font-medium text-success">
                      <CheckCircle2 size={14} />
                      已通过验证
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-[15px] text-ink-soft">{lab.subtitle}</p>
                <p className="mt-1.5 text-[14px] leading-6 text-ink-mute">{lab.tagline}</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5 text-[13px] text-ink-mute">
                  <span className="rounded bg-paper-sunken px-1.5 py-0.5">{lab.presets.length} 组典型函数</span>
                  <span className="rounded bg-paper-sunken px-1.5 py-0.5">
                    {rec ? `验证 ${rec.verifyCorrect}/${rec.verifyTotal}` : '尚未开始'}
                  </span>
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      <p className="mt-5 flex items-center justify-center gap-2 text-center text-[13px] leading-relaxed text-ink-faint">
        <Beaker size={14} className="shrink-0" />
        曲线与读数由内置数学引擎实时计算，可用于计算校验。
      </p>
    </PageContainer>
  )
}
