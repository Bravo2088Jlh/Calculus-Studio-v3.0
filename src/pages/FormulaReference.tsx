import { useEntryState } from '@/utils/pageHistory'
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Check, Copy, Lightbulb, Search, Sigma, SlidersHorizontal, X } from 'lucide-react'
import { FORMULA_TOPICS, FORMULA_STATS, type FormulaGroup, type FormulaTopic } from '@/data/formulaReference'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { EmptyState } from '@/components/ui/EmptyState'
import { Badge } from '@/components/ui/Badge'
import { MathText } from '@/components/ui/MathText'
import { FormulaTopicNav } from '@/components/formula/FormulaTopicNav'
import { FormulaDisplay } from '@/components/formula/FormulaDisplay'
import { AiAskButton } from '@/components/ai/AiAskButton'
import { formulaReference } from '@/services/aiReference'
import { ContentQualityNote } from '@/components/ui/ContentQualityNote'
import { assetUrl } from '@/utils/assetUrl'

const INITIAL_GROUPS = 8
const LOAD_GROUPS = 12

function useCopy() {
  const [copied, setCopied] = useState<string | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const copy = async (text: string, id: string) => {
    let ok = false
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
        ok = true
      }
    } catch {
      ok = false
    }
    if (!ok) {
      try {
        const ta = document.createElement('textarea')
        ta.value = text
        ta.style.position = 'fixed'
        ta.style.top = '0'
        ta.style.left = '0'
        ta.style.opacity = '0'
        document.body.appendChild(ta)
        ta.focus()
        ta.select()
        ok = document.execCommand('copy')
        document.body.removeChild(ta)
      } catch {
        ok = false
      }
    }
    if (ok) {
      setCopied(id)
      if (timer.current) clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(null), 1600)
    }
  }
  return { copied, copy }
}

function CopyButton({
  active,
  onClick,
  label,
  className = '',
}: {
  active: boolean
  onClick: () => void
  label: string
  className?: string
}) {
  return (
    <button
      onClick={onClick}
      title={label}
      aria-label={label}
      className={`cs-focus inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[13px] font-medium transition-colors ${
        active
          ? 'border-success/25 bg-success-soft text-success'
          : 'border-line bg-paper-raised text-ink-mute hover:border-accent-100 hover:bg-accent-50 hover:text-accent'
      } ${className}`}
    >
      {active ? <Check size={13} /> : <Copy size={13} />}
      {active ? '已复制' : label}
    </button>
  )
}

function GroupCard({
  group,
  topic,
  copied,
  copy,
}: {
  group: FormulaGroup
  topic: FormulaTopic
  copied: string | null
  copy: (text: string, id: string) => void
}) {
  const allLatex = group.formulas.join('\n')

  return (
    <article className="cs-card group/card p-4 transition-colors duration-200 hover:border-line-strong">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-md bg-brand-50 px-1.5 font-mono text-[13px] font-semibold text-brand-700">
          {group.num}
        </span>
        <h3 className="min-w-0 flex-1 text-[18px] font-semibold leading-snug text-ink">{group.title}</h3>
        {group.tag && <Badge tone="warning">{group.tag}</Badge>}
        <AiAskButton title={`询问 AI 导师：${group.title}`} reference={() => formulaReference(topic, group)} />
        {group.formulas.length > 0 && (
          <CopyButton
            active={copied === `${group.id}-all`}
            onClick={() => copy(allLatex, `${group.id}-all`)}
            label="复制全部"
          />
        )}
      </div>

      <p className="mt-2.5 text-[16px] leading-relaxed text-ink-mute">
        <MathText text={group.brief} />
      </p>

      {group.formulas.length > 0 && (
        <div className="mt-3.5 space-y-2">
          {group.formulas.map((f, i) => {
            const fid = `${group.id}-${i}`
            return (
              <div
                key={i}
                className="relative rounded-lg border border-line bg-paper px-3 py-3 text-[16px] text-ink transition-colors hover:border-line-strong sm:px-4 sm:py-3.5 sm:text-[18px]"
              >
                <div className="pr-8">
                  <FormulaDisplay expr={f} />
                </div>
                <button
                  onClick={() => copy(f, fid)}
                  title="复制该公式 LaTeX"
                  aria-label="复制该公式 LaTeX"
                  className={`cs-focus absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-md border transition-all ${
                    copied === fid
                      ? 'border-success/25 bg-success-soft text-success opacity-100'
                      : 'border-line bg-paper-raised/90 text-ink-mute opacity-0 hover:border-accent-100 hover:bg-accent-50 hover:text-accent focus-visible:opacity-100 group-hover/card:opacity-100'
                  }`}
                >
                  {copied === fid ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>
            )
          })}
        </div>
      )}

      {group.figure && (
        <figure className="mt-3.5 overflow-x-auto rounded-lg border border-line bg-paper px-4 py-3">
          <img src={assetUrl(group.figure.src)} alt={`${group.title} 示意图`} className="cs-figure mx-auto w-full max-w-[760px]" />
          <figcaption className="mt-2 text-center text-[14.5px] leading-relaxed text-ink-mute">
            <MathText text={group.figure.caption} />
          </figcaption>
        </figure>
      )}

      {group.notes.length > 0 && (
        <div className="mt-3.5 space-y-2 border-l-2 border-accent-100 pl-3.5">
          {group.notes.map((n, i) => (
            <p key={i} className="text-[16px] leading-relaxed text-ink-soft">
              <MathText text={n} />
            </p>
          ))}
        </div>
      )}

      {group.tips.length > 0 && (
        <ul className="mt-3.5 space-y-1.5 rounded-lg border border-warning/25 bg-warning-soft/60 px-3.5 py-3">
          {group.tips.map((t, i) => (
            <li key={i} className="flex gap-2 text-[15px] leading-relaxed text-ink-soft">
              <Lightbulb size={15} className="mt-0.5 shrink-0 text-warning" />
              <span>
                <MathText text={t} />
              </span>
            </li>
          ))}
        </ul>
      )}

    </article>
  )
}

export default function FormulaReference() {
  const [query, setQuery] = useEntryState('query', '')
  const [topicId, setTopicId] = useEntryState<string>('topicId', 'all')
  const [onlyTag, setOnlyTag] = useEntryState('onlyTag', false)
  const [onlyTips, setOnlyTips] = useEntryState('onlyTips', false)
  const [cursorTopic, setCursorTopic] = useState('all')
  const topicRefs = useRef(new Map<string, HTMLElement>())
  const { copied, copy } = useCopy()

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const match = (g: FormulaGroup) => {
      if (onlyTag && !g.tag) return false
      if (onlyTips && g.tips.length === 0) return false
      if (!q) return true
      return `${g.num} ${g.title} ${g.brief} ${g.notes.join(' ')} ${g.tips.join(' ')} ${g.formulas.join(' ')}`
        .toLowerCase()
        .includes(q)
    }
    const out: { topic: FormulaTopic; groups: FormulaGroup[] }[] = []
    for (const t of FORMULA_TOPICS) {
      if (topicId !== 'all' && t.id !== topicId) continue
      const groups = t.groups.filter(match)
      if (groups.length) out.push({ topic: t, groups })
    }
    return out
  }, [query, topicId, onlyTag, onlyTips])

  const shownGroups = filtered.reduce((n, f) => n + f.groups.length, 0)
  const visibleTopicIds = useMemo(() => filtered.map((item) => item.topic.id), [filtered])
  const isFiltering = query.trim() !== '' || topicId !== 'all' || onlyTag || onlyTips

  // 全部主题一次同步渲染 60+ 组公式会阻塞主线程；按组渐进渲染，滚动接近底部再追加。
  const filterKey = `${query.trim()}\u0000${topicId}\u0000${onlyTag}\u0000${onlyTips}`
  const [batch, setBatch] = useState({ key: filterKey, limit: INITIAL_GROUPS })
  if (batch.key !== filterKey) setBatch({ key: filterKey, limit: INITIAL_GROUPS })
  const limit = batch.key === filterKey ? batch.limit : INITIAL_GROUPS

  const visible = useMemo(() => {
    let used = 0
    const out: { topic: FormulaTopic; groups: FormulaGroup[] }[] = []
    for (const item of filtered) {
      if (used >= limit) break
      out.push(item)
      used += item.groups.length
    }
    return out
  }, [filtered, limit])
  const shownVisible = visible.reduce((n, item) => n + item.groups.length, 0)
  const hasMore = shownVisible < shownGroups

  const sentinelRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = sentinelRef.current
    if (!node || !hasMore) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setBatch((current) =>
            current.key === filterKey ? { ...current, limit: current.limit + LOAD_GROUPS } : current,
          )
        }
      },
      { rootMargin: '800px 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [filterKey, hasMore, shownVisible])
  const reset = () => {
    setQuery('')
    setTopicId('all')
    setCursorTopic('all')
    setOnlyTag(false)
    setOnlyTips(false)
  }

  useEffect(() => {
    setCursorTopic(topicId)
  }, [topicId])

  useLayoutEffect(() => {
    if (topicId !== 'all' || filtered.length < 2) return
    const main = document.querySelector('main')
    if (!main) return
    let frame = 0
    const update = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        const mainTop = main.getBoundingClientRect().top
        let current = filtered[0].topic.id
        for (const { topic } of filtered) {
          const section = topicRefs.current.get(topic.id)
          if (section && section.getBoundingClientRect().top <= mainTop + 120) current = topic.id
        }
        setCursorTopic((prev) => (prev === current ? prev : current))
      })
    }
    update()
    main.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.cancelAnimationFrame(frame)
      main.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [filtered, topicId])

  const chip = (active: boolean) =>
    `cs-focus shrink-0 rounded-full px-3 py-1 text-[14px] font-medium transition-colors ${
      active ? 'bg-brand-solid text-white' : 'border border-line bg-paper-raised text-ink-soft hover:border-line-strong'
    }`

  return (
    <PageContainer wide className="animate-fade-up space-y-5 2xl:max-w-[1760px]">
      <PageHeader
        title="公式速查"
        badge={
          <Badge tone="brand">
            {FORMULA_STATS.topics} 大主题 · {FORMULA_STATS.groups} 组公式
          </Badge>
        }
        description="按主题检索核心公式，复制 LaTeX，并查看适用条件与易错提醒。"
      />

      <div className="sticky top-0 z-30 -mx-4 border-b border-line bg-paper/90 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <label className="relative min-w-0 flex-1 basis-64">
            <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索公式、关键词或 LaTeX，如：等价无穷小、Wallis、\frac"
              className="cs-input pl-9 pr-9"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                aria-label="清空搜索"
                className="cs-focus absolute right-2 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-ink-mute hover:bg-paper-sunken hover:text-ink"
              >
                <X size={14} />
              </button>
            )}
          </label>
          <button onClick={() => setOnlyTag((v) => !v)} className={chip(onlyTag)} aria-pressed={onlyTag}>
            只看必背
          </button>
          <button onClick={() => setOnlyTips((v) => !v)} className={chip(onlyTips)} aria-pressed={onlyTips}>
            含易错提醒
          </button>
          <span className="ml-auto inline-flex items-center gap-1.5 text-[13px] text-ink-faint">
            <SlidersHorizontal size={13} />
            {shownGroups} / {FORMULA_STATS.groups} 组
          </span>
        </div>
        <div className="mt-2.5 flex gap-1.5 overflow-x-auto pb-0.5 2xl:hidden">
          <button onClick={() => setTopicId('all')} className={chip(topicId === 'all')}>
            全部
          </button>
          {FORMULA_TOPICS.map((t) => (
            <button key={t.id} onClick={() => setTopicId(t.id)} className={chip(topicId === t.id)}>
              {t.number}. {t.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 pt-1 2xl:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="hidden 2xl:block">
          <FormulaTopicNav
            selectedId={cursorTopic}
            filterId={topicId}
            visibleTopicIds={visibleTopicIds}
            onSelect={setTopicId}
            onCursorMove={setCursorTopic}
            topicRefs={topicRefs}
          />
        </aside>

        <div className="min-w-0">
          {filtered.length === 0 ? (
            <EmptyState
              icon={Search}
              title="没有匹配的公式"
              description="尝试更换关键词、关闭筛选，或切换到全部主题。"
              action={
                <button
                  onClick={reset}
                  className="cs-focus inline-flex items-center gap-1.5 rounded-md border border-line bg-paper-raised px-3 py-1.5 text-[14px] font-medium text-ink-soft hover:border-line-strong"
                >
                  <X size={14} /> 清除筛选
                </button>
              }
            />
          ) : (
            <div className="space-y-6">
              {isFiltering && (
                <div className="flex items-center gap-2 text-[14px] text-ink-mute">
                  <span>
                    命中 <span className="font-semibold text-ink">{shownGroups}</span> 组公式
                  </span>
                  <button onClick={reset} className="cs-focus inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-accent hover:bg-accent-50">
                    <X size={13} /> 清除筛选
                  </button>
                </div>
              )}
              {visible.map(({ topic, groups }) => (
                <section
                  key={topic.id}
                  id={`formula-topic-${topic.id}`}
                  ref={(node) => {
                    if (node) topicRefs.current.set(topic.id, node)
                    else topicRefs.current.delete(topic.id)
                  }}
                  className="animate-fade-up scroll-mt-24 space-y-4"
                >
                  <div className="border-l-4 border-accent bg-accent-50/45 px-4 py-3 sm:px-5">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-serif text-[25px] italic leading-none text-accent sm:text-[28px]">
                        {String(topic.number).padStart(2, '0')}
                      </span>
                      <h2 className="min-w-0 flex-1 text-[24px] font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-[26px]">
                        {topic.title}
                      </h2>
                      <Badge tone="neutral">{groups.length} 组</Badge>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {groups.map((g) => (
                      <GroupCard key={g.id} group={g} topic={topic} copied={copied} copy={copy} />
                    ))}
                  </div>
                </section>
              ))}
              {hasMore ? (
                <div
                  ref={sentinelRef}
                  role="status"
                  className="flex items-center justify-center gap-2 rounded-lg border border-dashed border-line py-4 text-[13px] text-ink-faint"
                >
                  <Sigma size={14} />
                  已显示 {shownVisible} / {shownGroups} 组 · 继续向下滚动加载更多
                </div>
              ) : (
                <p className="flex items-center justify-center gap-2 py-2 text-center text-[13px] text-ink-faint">
                  <Sigma size={14} />
                  已展示全部 {shownGroups} 组公式 · 线性代数主题仅供速查
                </p>
              )}
            </div>
          )}
        </div>
      </div>
      <ContentQualityNote />
    </PageContainer>
  )
}