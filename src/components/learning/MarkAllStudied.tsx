import { CheckCheck, Undo2 } from 'lucide-react'
import type { CourseSection } from '@/data/types'
import { learningStore, sectionStats, useLearning } from '@/services/learning'
import { useApp } from '@/context/AppContext'
import { Button } from '@/components/ui/Button'

export function MarkAllStudied({ section, variant }: { section: CourseSection; variant: 'bar' | 'chip' }) {
  const { studied } = useLearning()
  const { notify } = useApp()
  const st = sectionStats(section, studied)
  if (st.total === 0) return null
  const all = st.done === st.total

  const act = () => {
    learningStore.setStudiedBulk(section.cards.map((c) => c.id), !all)
    notify(all ? `已取消本节 ${st.total} 张卡片的已学标记` : `已将本节 ${st.total} 张卡片全部标记为已学`)
  }

  if (variant === 'chip') {
    return (
      <button
        type="button"
        onClick={act}
        aria-label={all ? `取消全部标记已学（${section.number} ${section.title}）` : `全部标记已学（${section.number} ${section.title}）`}
        className={`cs-focus inline-flex h-7 shrink-0 items-center gap-1 rounded-md border px-2 text-[12px] font-medium transition-colors ${
          all
            ? 'border-transparent text-ink-faint hover:bg-paper-sunken hover:text-ink'
            : 'border-line bg-paper-raised text-ink-soft hover:border-accent-200 hover:bg-accent-50 hover:text-accent'
        }`}
      >
        {all ? <Undo2 size={11} /> : <CheckCheck size={11} />}
        {all ? '取消全部已学' : '全部标记已学'}
      </button>
    )
  }

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-[10px] border border-line bg-paper-raised px-4 py-3">
      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${all ? 'bg-success-soft text-success' : 'bg-accent-50 text-accent'}`}>
        <CheckCheck size={15} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[14px] font-medium text-ink">
          {all ? '本节卡片已全部学完' : `已学 ${st.done}/${st.total} 张卡片`}
        </span>
        <span className="mt-1.5 block h-1 w-full max-w-[240px] overflow-hidden rounded-full bg-paper-sunken">
          <span className="block h-full rounded-full bg-success transition-[width] duration-500" style={{ width: `${st.pct}%` }} />
        </span>
      </span>
      <Button variant={all ? 'ghost' : 'primary'} size="sm" onClick={act}>
        {all ? <Undo2 size={13} /> : <CheckCheck size={13} />}
        {all ? '取消全部已学' : '全部标记已学'}
      </Button>
    </div>
  )
}