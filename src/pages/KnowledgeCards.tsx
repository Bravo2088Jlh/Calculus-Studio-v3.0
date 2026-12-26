import { useEntryState } from '@/utils/pageHistory'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Layers, Search } from 'lucide-react'
import { orderedUniversities, UNIVERSITIES } from '@/data/universities'
import { getCourse } from '@/data/courses'
import type { CardKind, CardTag, CourseSection } from '@/data/types'
import { CARD_TAG_META, KIND_LABEL } from '@/data/types'
import { visibleCardTags, EXAM_HIGH_LABEL_ENABLED } from '@/data/enhancements/cardTags'
import { learningStore, useLearning } from '@/services/learning'
import { useApp } from '@/context/AppContext'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { FilterSelect } from '@/components/ui/FilterSelect'
import { EmptyState } from '@/components/ui/EmptyState'
import { Badge } from '@/components/ui/Badge'
import { SectionEmphasisBadge } from '@/components/ui/SectionEmphasisBadge'
import { CardView } from '@/components/dut/CardView'
import { ContentQualityNote } from '@/components/ui/ContentQualityNote'

const KINDS: { key: 'all' | CardKind; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'definition', label: KIND_LABEL.definition },
  { key: 'theorem', label: KIND_LABEL.theorem },
  { key: 'corollary', label: KIND_LABEL.corollary },
  { key: 'formula', label: KIND_LABEL.formula },
  { key: 'method', label: KIND_LABEL.method },
]

const TAGS: { key: 'all' | CardTag; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'core', label: CARD_TAG_META.core.label },
  { key: 'difficult', label: CARD_TAG_META.difficult.label },
  { key: 'exam-high', label: CARD_TAG_META['exam-high'].label },
]

interface Group {
  universityId: string
  section: CourseSection
  cards: CourseSection['cards']
}

const INITIAL_CARDS = 24
const LOAD_CARDS = 36

export default function KnowledgeCards() {
  const { prefs } = useApp()
  const [params] = useSearchParams()
  const [uni, setUni] = useEntryState('uni', params.get('uni') ?? prefs.defaultUniversity ?? 'dlut')
  const [chapterId, setChapterId] = useEntryState('chapterId', 'all')
  const [kind, setKind] = useEntryState<'all' | CardKind>('kind', 'all')
  const [tag, setTag] = useEntryState<'all' | CardTag>('tag', 'all')
  const [query, setQuery] = useEntryState('query', '')
  const { studied } = useLearning()

  const activeCourses = useMemo(() => {
    if (uni === 'all') {
      return orderedUniversities(prefs.defaultUniversity).flatMap((u) => {
        const course = getCourse(u.id)
        return course ? [course] : []
      })
    }
    const c = getCourse(uni)
    return c ? [c] : []
  }, [uni, prefs.defaultUniversity])
  const singleCourse = uni !== 'all' ? getCourse(uni) : undefined
  const hasContent = activeCourses.length > 0

  const tagCounts = useMemo(() => {
    const counts: Record<CardTag, number> = { core: 0, difficult: 0, 'exam-high': 0 }
    const q = query.trim().toLowerCase()
    for (const course of activeCourses) {
      for (const s of course.sections) {
        if (singleCourse && chapterId !== 'all' && s.chapterId !== chapterId) continue
        for (const c of s.cards) {
          if (kind !== 'all' && c.kind !== kind) continue
          if (q && !`${c.title} ${c.brief} ${c.body.join(' ')}`.toLowerCase().includes(q)) continue
          for (const value of visibleCardTags(c.tags ?? [])) counts[value]++
        }
      }
    }
    return counts
  }, [activeCourses, singleCourse, chapterId, kind, query])

  const groups = useMemo<Group[]>(() => {
    const q = query.trim().toLowerCase()
    const out: Group[] = []
    for (const course of activeCourses) {
      for (const s of course.sections) {
        if (singleCourse && chapterId !== 'all' && s.chapterId !== chapterId) continue
        const cards = s.cards.filter((c) => {
          if (kind !== 'all' && c.kind !== kind) return false
          if (tag !== 'all' && !visibleCardTags(c.tags ?? []).includes(tag)) return false
          if (!q) return true
          return `${c.title} ${c.brief} ${c.body.join(' ')}`.toLowerCase().includes(q)
        })
        if (cards.length > 0) out.push({ universityId: course.universityId, section: s, cards })
      }
    }
    return out
  }, [activeCourses, singleCourse, chapterId, kind, tag, query])

  const count = groups.reduce((n, g) => n + g.cards.length, 0)
  const uniLabel = (id: string) => UNIVERSITIES.find((u) => u.id === id)?.shortName ?? id

  // 默认筛选会命中数百张卡片，一次性同步渲染全部 KaTeX 会阻塞主线程数秒；
  // 这里按小节分批渲染，滚动接近底部时再追加下一批。
  const filterKey = `${uni}\u0000${chapterId}\u0000${kind}\u0000${tag}\u0000${query.trim()}`
  const [batch, setBatch] = useState({ key: filterKey, limit: INITIAL_CARDS })
  if (batch.key !== filterKey) setBatch({ key: filterKey, limit: INITIAL_CARDS })
  const limit = batch.key === filterKey ? batch.limit : INITIAL_CARDS

  const visibleGroups = useMemo(() => {
    let used = 0
    const out: Group[] = []
    for (const group of groups) {
      if (used >= limit) break
      out.push(group)
      used += group.cards.length
    }
    return out
  }, [groups, limit])
  const shown = visibleGroups.reduce((n, g) => n + g.cards.length, 0)
  const hasMore = shown < count

  const sentinelRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = sentinelRef.current
    if (!node || !hasMore) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setBatch((current) =>
            current.key === filterKey ? { ...current, limit: current.limit + LOAD_CARDS } : current,
          )
        }
      },
      { rootMargin: '800px 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [filterKey, hasMore, shown])

  return (
    <PageContainer className="animate-fade-up space-y-6">
      <PageHeader
        title="知识卡片中心"
        description="按教材章节浏览定义、定理、推论、公式与方法，并按核心重点、学习难点和考研高频筛选。"
      />

      <div className="cs-card p-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <FilterSelect
            label="教材版本"
            value={uni}
            onChange={(v) => {
              setUni(v)
              setChapterId('all')
            }}
            options={[{ value: 'all', label: '全部版本' }, ...orderedUniversities(prefs.defaultUniversity).map((u) => ({ value: u.id, label: u.name }))]}
          />
          <FilterSelect
            label="章节"
            value={chapterId}
            onChange={setChapterId}
            disabled={!singleCourse}
            options={
              singleCourse
                ? [{ value: 'all', label: '全部章节' }, ...singleCourse.chapters.map((c) => ({ value: c.id, label: `第 ${c.number} 章 ${c.title}` }))]
                : [{ value: 'all', label: uni === 'all' ? '全部版本混合浏览' : '教材导入后可选' }]
            }
          />
          <label className="block">
            <span className="mb-1 block text-[12px] font-medium text-ink-mute">搜索卡片</span>
            <span className="relative block">
              <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="如：中值定理、换元、曲率"
                className="cs-input pl-8"
              />
            </span>
          </label>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-line pt-3">
          <span className="mr-1 text-[13px] text-ink-mute">卡片类型</span>
          {KINDS.map((k) => (
            <button
              key={k.key}
              onClick={() => setKind(k.key)}
              className={`cs-focus rounded-full px-2.5 py-1 text-[13px] font-medium transition-colors ${
                kind === k.key
                  ? 'bg-brand-solid text-white'
                  : 'border border-line bg-paper-raised text-ink-soft hover:border-line-strong'
              }`}
            >
              {k.label}
            </button>
          ))}
          <span className="ml-auto text-[13px] text-ink-faint">共 {count} 张卡片</span>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-line pt-3">
          <span className="mr-1 text-[13px] text-ink-mute">学习标签</span>
          {TAGS.map((item) => (
            <button
              key={item.key}
              onClick={() => setTag(item.key)}
              className={`cs-focus inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[13px] font-medium transition-colors ${
                tag === item.key
                  ? 'bg-brand-solid text-white'
                  : 'border border-line bg-paper-raised text-ink-soft hover:border-line-strong'
              }`}
            >
              {item.label}
              {item.key !== 'all' && (
                <span className={tag === item.key ? 'font-mono text-white/80' : 'font-mono text-ink-faint'}>
                  {item.key === 'exam-high' && !EXAM_HIGH_LABEL_ENABLED ? '待核验' : tagCounts[item.key]}
                </span>
              )}
            </button>
          ))}
          <span className="ml-auto text-[12px] text-ink-faint">
            {tag === 'exam-high' && !EXAM_HIGH_LABEL_ENABLED
              ? '真题频次尚未完成人工核验，高频结论暂不展示'
              : '标签精确到单张卡片，点击即可筛选'}
          </span>
        </div>
      </div>

      {!hasContent ? (
        <EmptyState
          icon={Layers}
          title="该版本知识卡片尚未接入"
          description="当前大连理工大学版与同济大学版已完成知识点整理。其余版本内容将在教材授权确认后上线，不会展示虚构卡片。"
        />
      ) : tag === 'exam-high' && !EXAM_HIGH_LABEL_ENABLED ? (
        <EmptyState
          icon={Layers}
          title="考研高频标签待核验"
          description="真题频次数据尚未达到人工核验要求，且公开仓库不包含该数据集，因此暂不展示高频结论。"
        />
      ) : groups.length === 0 ? (
        <EmptyState icon={Layers} title="没有匹配的卡片" description="尝试更换章节、类型筛选或搜索关键词。" compact />
      ) : (
        <div className="space-y-8">
          {visibleGroups.map(({ universityId, section, cards }) => (
            <section key={section.id}>
              <SectionHeader
                eyebrow={`${section.number} · 小节${uni === 'all' ? ` · ${uniLabel(universityId)}版` : ''}`}
                title={section.title}
                action={
                  <span className="flex flex-wrap items-center gap-2">
                    <SectionEmphasisBadge universityId={universityId} sectionId={section.id} />
                    <Badge tone="neutral">
                      {cards.length} 张 · 已学 {cards.filter((c) => studied[c.id]).length}
                    </Badge>
                  </span>
                }
              />
              <div className="space-y-4">
                {cards.map((card) => (
                  <CardView
                    key={card.id}
                    card={card}
                    studied={!!studied[card.id]}
                    onToggleStudied={() => learningStore.toggleStudied(card.id)}
                    universityId={universityId}
                  />
                ))}
              </div>
            </section>
          ))}
          {hasMore && (
            <div
              ref={sentinelRef}
              role="status"
              className="flex items-center justify-center gap-2 rounded-lg border border-dashed border-line py-4 text-[13px] text-ink-faint"
            >
              已显示 {shown} / {count} 张卡片 · 继续向下滚动加载更多
            </div>
          )}
        </div>
      )}
      <ContentQualityNote />
    </PageContainer>
  )
}