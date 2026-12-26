import { BackLink } from '@/components/ui/BackLink'
import { useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { PageContainer } from '@/components/layout/PageContainer'
import { Badge } from '@/components/ui/Badge'
import { EmptyState } from '@/components/ui/EmptyState'
import { Button } from '@/components/ui/Button'
import { getLab } from '@/lab/engine/registry'
import { LabShell } from '@/lab/ui/LabShell'

export default function LabDetail() {
  const { labId } = useParams()
  const lab = getLab(labId)

  if (!lab) {
    return (
      <PageContainer>
        <EmptyState
          icon={ArrowLeft}
          title="没有这个实验"
          description="实验可能尚未上线，返回列表查看已经可用的项目。"
          action={<BackLink fallback="/lab" />}
        />
      </PageContainer>
    )
  }

  const Icon = lab.icon

  return (
    <PageContainer wide>
      <div className="mb-4">
        <BackLink fallback="/lab" className="cs-focus inline-flex items-center gap-1.5 rounded text-[14px] font-medium text-ink-mute transition-colors hover:text-accent">
          <ArrowLeft size={15} /> 返回实验室
        </BackLink>
        <div className="mt-3 flex flex-wrap items-start gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-50 text-accent">
            <Icon size={19} strokeWidth={1.9} />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-brand">{lab.title}</h1>
              <Badge tone="neutral">{lab.subtitle}</Badge>
            </div>
            <p className="mt-1 max-w-3xl text-[14px] leading-relaxed text-ink-mute">{lab.tagline}</p>
          </div>
        </div>
      </div>

      <LabShell key={lab.id} lab={lab} />
    </PageContainer>
  )
}
