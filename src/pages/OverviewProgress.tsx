import { Link } from 'react-router-dom'
import { ArrowRight, Clock } from 'lucide-react'
import { orderedUniversities } from '@/data/universities'
import { COURSES, courseProgress, resolveSection } from '@/data/courses'
import { timeAgo, useLearning } from '@/services/learning'
import { useApp } from '@/context/AppContext'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { EmptyState } from '@/components/ui/EmptyState'
import { ProgressCard } from '@/components/ui/ProgressCard'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

export default function OverviewProgress() {
  const { prefs } = useApp()
  const { studied, recent } = useLearning()
  const unis = orderedUniversities(prefs.defaultUniversity)
  return (
    <section className="grid gap-4 lg:grid-cols-2">
      <div>
        <SectionHeader title="最近学习" action={<Badge tone="neutral">最近访问</Badge>} />
        {recent.length === 0 ? (
          <EmptyState
            icon={Clock}
            title="还没有学习记录"
            description="进入学习地图选择小节后，最近访问会记录在本机浏览器中。"
            action={
              <Button to="/universities" variant="secondary" size="sm">
                去学习
              </Button>
            }
          />
        ) : (
          <div className="cs-card divide-y divide-line">
            {recent.slice(0, 5).map((r) => {
              const resolved = resolveSection(r.sectionId)
              if (!resolved) return null
              const { universityId, section: s } = resolved
              return (
                <Link
                  key={r.sectionId}
                  to={`/universities/${universityId}/learn/${s.id}`}
                  className="cs-focus flex items-center gap-3 px-4 py-3 transition-colors hover:bg-paper-sunken/50"
                >
                  <span className="font-mono text-[13px] font-medium text-accent">{s.number}</span>
                  <span className="min-w-0 flex-1 truncate text-[15px] font-medium text-ink">{s.title}</span>
                  <span className="shrink-0 text-[13px] text-ink-faint">{timeAgo(r.at)}</span>
                  <ArrowRight size={13} className="shrink-0 text-ink-faint" />
                </Link>
              )
            })}
          </div>
        )}
      </div>
      <div>
        <SectionHeader
          title="学习进度"
          action={<Badge tone="neutral">按版本隔离</Badge>}
        />
        <div className="space-y-3">
          {unis.map((u) => {
            const course = COURSES[u.id]
            const prog = course ? courseProgress(course, studied) : { total: 0, done: 0, pct: 0 }
            return (
              <ProgressCard
                key={u.id}
                title={`${u.name} · 高等数学`}
                value={prog.pct}
                empty={!course || prog.done === 0}
                accent={u.accent}
                meta={course ? `已学 ${prog.done}/${prog.total} 个知识点 · 进度同步自学习地图` : undefined}
                emptyNote={course ? '进入学习地图并标记卡片已学后开始记录' : '教材接入后按章节记录完成度'}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}
