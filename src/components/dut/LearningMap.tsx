import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, BookOpen, CheckCircle2, Layers } from 'lucide-react'
import type { CourseChapter } from '@/data/types'
import { chapterStats, sectionStats, useLearning } from '@/services/learning'
import { Badge } from '@/components/ui/Badge'
import { SectionEmphasisBadge } from '@/components/ui/SectionEmphasisBadge'
import { MarkAllStudied } from '@/components/learning/MarkAllStudied'

function ProgressRing({ pct, status, empty }: { pct: number; status: 'new' | 'doing' | 'done'; empty?: boolean }) {
  const r = 15
  const c = 2 * Math.PI * r
  const color = status === 'done' ? 'rgb(var(--c-success))' : status === 'doing' ? 'rgb(var(--c-accent))' : 'rgb(var(--c-line-strong))'
  return (
    <span className="relative flex h-10 w-10 shrink-0 items-center justify-center">
      <svg viewBox="0 0 40 40" className="h-10 w-10 -rotate-90">
        <circle cx="20" cy="20" r={r} fill="none" stroke="rgb(var(--c-line))" strokeWidth="3.5" />
        <circle
          cx="20"
          cy="20"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct / 100)}
          className="transition-[stroke-dashoffset] duration-500"
        />
      </svg>
      <span className="absolute font-mono text-[12px] font-semibold text-ink-soft">
        {empty ? '—' : status === 'done' ? <CheckCircle2 size={14} className="text-success" /> : `${pct}`}
      </span>
    </span>
  )
}

const STATUS_LABEL = { new: '未开始', doing: '进行中', done: '已完成' } as const
const STATUS_TONE = { new: 'neutral', doing: 'info', done: 'success' } as const

export function LearningMap({ chapters, universityId = 'dlut' }: { chapters: CourseChapter[]; universityId?: string }) {
  const { studied } = useLearning()
  const { hash } = useLocation()

  return (
    <div className="space-y-6">
      {chapters.map((ch) => {
        const cs = chapterStats(ch, studied)
        return (
          <section key={ch.id} id={`ch-${ch.id}`} className="relative scroll-mt-[76px] pl-7 sm:pl-9">
            <span className="absolute left-[9px] top-2 bottom-2 w-px bg-line-strong/70 sm:left-[13px]" aria-hidden />
            <span
              className={`absolute left-0 top-1 flex h-[19px] w-[19px] items-center justify-center rounded-full border-2 bg-paper-raised sm:h-[27px] sm:w-[27px] ${
                cs.pct === 100 ? 'border-success' : cs.pct > 0 ? 'border-accent' : 'border-line-strong'
              }`}
              aria-hidden
            >
              <span className={`h-1.5 w-1.5 rounded-full ${cs.pct === 100 ? 'bg-success' : cs.pct > 0 ? 'bg-accent' : 'bg-line-strong'}`} />
            </span>

            <header className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-mono text-[15px] font-semibold text-accent">第 {ch.number} 章</span>
              <h2 className="text-[19px] font-semibold tracking-[-0.01em] text-ink">{ch.title}</h2>
              <span className="text-[14px] text-ink-faint">{ch.subtitle}</span>
              <span className="ml-auto flex items-center gap-2 text-[13px] text-ink-mute">
                <span className="font-mono">
                  {cs.done}/{cs.total} 知识点 · {cs.sectionsDone}/{cs.sections} 小节
                </span>
                <span className="h-1 w-20 overflow-hidden rounded-full bg-paper-sunken">
                  <span className="block h-full rounded-full bg-accent transition-[width] duration-500" style={{ width: `${cs.pct}%` }} />
                </span>
              </span>
            </header>

            <div className="mt-3.5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {ch.sections.map((s) => {
                const st = sectionStats(s, studied)
                const empty = s.cards.length === 0
                const linkClass = `cs-focus flex items-start gap-3 p-3.5 ${empty ? '' : 'pb-10'}`
                return (
                  <div
                    key={s.id}
                    id={`sec-${s.id}`}
                    className={`cs-card group relative scroll-mt-[76px] transition-colors duration-200 hover:border-line-strong ${
                      hash === `#sec-${s.id}` ? 'border-accent ring-2 ring-accent/25' : ''
                    }`}
                  >
                    <Link
                      to={`/universities/${universityId}/learn/${s.id}`}
                      className={linkClass}
                    >
                      <ProgressRing pct={st.pct} status={st.status} empty={empty} />
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[13px] font-medium text-ink-faint">{s.number}</span>
                          {empty ? (
                            <Badge tone="neutral">{s.optional ? '选学 · 尚未整理' : '尚未整理'}</Badge>
                          ) : (
                            <>
                              <Badge tone={STATUS_TONE[st.status]}>{STATUS_LABEL[st.status]}</Badge>
                              {s.optional && <Badge tone="warning">选学</Badge>}
                            </>
                          )}
                          <SectionEmphasisBadge universityId={universityId} sectionId={s.id} />
                        </span>
                        <span className="mt-1 block text-[15.5px] font-semibold leading-snug text-ink group-hover:text-accent">
                          {s.title}
                        </span>
                        <span className="mt-1.5 flex items-center gap-3 text-[13px] text-ink-mute">
                          {empty ? (
                            <span className="inline-flex items-center gap-1">
                              <BookOpen size={11} /> 内容尚未整理
                            </span>
                          ) : (
                            <>
                              <span className="inline-flex items-center gap-1">
                                <Layers size={11} /> {s.cards.length} 卡片
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <BookOpen size={11} /> {s.examples.length} 例题
                              </span>
                            </>
                          )}
                        </span>
                      </span>
                      <ArrowRight size={14} className="mt-1 shrink-0 text-ink-faint transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-accent" />
                    </Link>
                    {!empty && (
                      <div className="absolute inset-x-3.5 bottom-2.5 flex items-center justify-between gap-2">
                        <span className="font-mono text-[12px] text-ink-faint">
                          已学 {st.done}/{st.total}
                        </span>
                        <MarkAllStudied section={s} variant="chip" />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}