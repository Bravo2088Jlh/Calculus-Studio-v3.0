import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, FileText, Layers, PencilLine } from 'lucide-react'
import type { University } from '@/types'
import { Badge } from '@/components/ui/Badge'

export function UniversityCard({ university: u }: { university: University }) {
  return (
    <Link
      to={`/universities/${u.id}`}
      className="cs-card cs-focus group relative flex flex-col overflow-hidden p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-pop"
    >
      <span className="absolute inset-x-0 top-0 h-[3px]" style={{ background: u.accent }} aria-hidden />
      <div className="flex items-start justify-between gap-3">
        <span
          className="flex h-12 w-12 items-center justify-center rounded-[10px] font-serif text-[17px] font-bold tracking-wide"
          style={{ background: u.accentSoft, color: u.accent }}
        >
          {u.shortName}
        </span>
        <Badge tone="success">教材内容已接入</Badge>
      </div>
      <h3 className="mt-4 text-[18px] font-semibold text-ink">{u.name}</h3>
      <p className="mt-0.5 truncate text-[14px] text-ink-mute">主编 · {u.textbookEditor}</p>
      <p className="mt-3 line-clamp-2 text-[15px] leading-relaxed text-ink-soft">{u.description}</p>
      <div className="mt-4 rounded-lg border border-line bg-paper px-3 py-2.5">
        <div className="text-[15px] font-medium text-ink">
          {u.textbook}
          <span className="ml-1.5 text-[14px] font-normal text-ink-mute">{u.id === 'tongji' ? '经典版' : '校本版'}</span>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-3 text-ink-faint">
        {[Layers, BookOpen, PencilLine, FileText].map((Icon, i) => (
          <span key={i} className="flex items-center gap-1 text-[13px]">
            <Icon size={13} />
          </span>
        ))}
        <span className="text-[13px]">知识点 · 例题 · 习题 · 试卷</span>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-line pt-3.5">
        <span className="text-[15px] font-medium" style={{ color: u.accent }}>
          进入版本课程
        </span>
        <ArrowRight size={15} className="text-ink-faint transition-all duration-200 group-hover:translate-x-0.5" style={{ color: u.accent }} />
      </div>
    </Link>
  )
}
