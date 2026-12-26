import { BackLink } from '@/components/ui/BackLink'
import { Compass } from 'lucide-react'
import { PageContainer } from '@/components/layout/PageContainer'
import { EmptyState } from '@/components/ui/EmptyState'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <PageContainer className="animate-fade-up">
      <EmptyState
        icon={Compass}
        title="页面不存在"
        description="你访问的地址没有对应的页面，可能是链接已变更。"
        action={<BackLink fallback="/" />}
        className="mt-10"
      />
    </PageContainer>
  )
}