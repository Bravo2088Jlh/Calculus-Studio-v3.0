import { orderedUniversities } from '@/data/universities'
import { useApp } from '@/context/AppContext'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { UniversityCard } from '@/components/UniversityCard'
import { Badge } from '@/components/ui/Badge'

export default function Universities() {
  const { prefs } = useApp()
  const unis = orderedUniversities(prefs.defaultUniversity)
  return (
    <PageContainer className="animate-fade-up">
      <PageHeader
        title="教材版本中心"
        badge={<Badge tone="brand">3 套教材体系</Badge>}
        description="选择你正在使用的教材版本，进入独立课程体系。"
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {unis.map((u) => (
          <UniversityCard key={u.id} university={u} />
        ))}
      </div>
    </PageContainer>
  )
}