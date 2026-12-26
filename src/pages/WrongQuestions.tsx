import { useEntryState } from '@/utils/pageHistory'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { BookX, Check, RefreshCcw, Star, Trophy } from 'lucide-react'
import { orderedUniversities, UNIVERSITIES } from '@/data/universities'
import { getCourse, resolveSection } from '@/data/courses'
import { markedItems, practiceStats, usePractice, wrongItems } from '@/services/practice'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { EmptyState } from '@/components/ui/EmptyState'
import { FilterSelect } from '@/components/ui/FilterSelect'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Tabs } from '@/components/ui/Tabs'
import { WrongItemCard } from '@/components/exercises/WrongItemCard'
import { MarkedItemCard } from '@/components/exercises/MarkedItemCard'
import { useApp } from '@/context/AppContext'

export default function WrongQuestions() {
  const { prefs } = useApp()
  const [params] = useSearchParams()
  const [uni, setUni] = useEntryState('uni', params.get('uni') ?? prefs.defaultUniversity ?? 'all')
  const [chapter, setChapter] = useEntryState('chapter', 'all')
  const [section, setSection] = useEntryState('section', params.get('section') ?? 'all')
  const [tab, setTab] = useEntryState('tab', 'pending')
  const [sort, setSort] = useEntryState('sort', 'recent')
  const practice = usePractice()
  const stats = practiceStats(practice)
  const all = wrongItems(practice)

  const versions = useMemo(
    () => uni === 'all' ? orderedUniversities(prefs.defaultUniversity) : UNIVERSITIES.filter((u) => u.id === uni),
    [uni, prefs.defaultUniversity],
  )
  const chapterOptions = useMemo(() => {
    const opts = [{ value: 'all', label: '全部章节' }]
    for (const u of versions) {
      for (const ch of getCourse(u.id)?.chapters ?? []) {
        opts.push({ value: ch.id, label: `${uni === 'all' ? u.shortName + ' · ' : ''}第${ch.number}章 ${ch.title}` })
      }
    }
    return opts
  }, [uni, versions])

  const sectionOptions = useMemo(() => {
    const opts = [{ value: 'all', label: '全部小节' }]
    for (const u of versions) {
      for (const item of getCourse(u.id)?.sections ?? []) {
        if (chapter !== 'all' && item.chapterId !== chapter) continue
        opts.push({ value: item.id, label: `${uni === 'all' ? u.shortName + ' · ' : ''}${item.number} ${item.title}` })
      }
    }
    return opts
  }, [uni, chapter, versions])

  const filtered = useMemo(() => {
    let list = all.filter((w) => (tab === 'mastered' ? w.mastered : !w.mastered))
    if (uni !== 'all') list = list.filter((w) => w.universityId === uni)
    if (section !== 'all') list = list.filter((w) => w.sectionId === section)
    if (chapter !== 'all') {
      list = list.filter((w) => {
        const r = resolveSection(w.sectionId)
        return r?.section.chapterId === chapter
      })
    }
    if (sort === 'most') list = [...list].sort((a, b) => b.wrongCount - a.wrongCount)
    return list
  }, [all, tab, uni, chapter, section, sort])

  const filteredMarked = useMemo(() => {
    let list = markedItems(practice)
    if (uni !== 'all') list = list.filter((m) => m.universityId === uni)
    if (section !== 'all') list = list.filter((m) => m.sectionId === section)
    if (chapter !== 'all') {
      list = list.filter((m) => {
        const r = resolveSection(m.sectionId)
        return r?.section.chapterId === chapter
      })
    }
    if (sort === 'old') list = [...list].sort((a, b) => a.at - b.at)
    return list
  }, [practice, uni, chapter, section, sort])

  const pendingCount = all.filter((w) => !w.mastered).length
  const masteredCount = all.filter((w) => w.mastered).length
  const markedCount = stats.markedTotal
  const avgWrong = all.length ? (all.reduce((n, w) => n + w.wrongCount, 0) / all.length).toFixed(1) : '0'

  const changeUni = (v: string) => {
    setUni(v)
    setChapter('all')
    setSection('all')
  }

  const changeTab = (v: string) => {
    setTab(v)
    if (v === 'marked' && sort === 'most') setSort('recent')
    if (v !== 'marked' && sort === 'old') setSort('recent')
  }

  return (
    <PageContainer className="animate-fade-up space-y-6">
      <PageHeader
        title="错题本"
        badge={<Badge tone="success">自动 + 手动收录</Badge>}
        description="按版本与章节复习错题，查看解析、重新练习并标记掌握；标记过的好题单独存放在「标记过的题」。"
        action={
          <><Button to="/randomized-quiz?tab=wrong" variant="secondary" size="sm">动态题库错题</Button>
          <Button to="/exercises" variant="secondary" size="sm">
            <RefreshCcw size={14} /> 前往习题中心
          </Button></>
        }
      />

      <section>
        <SectionHeader title="错题统计" />
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
          {[
            { icon: BookX, label: '待复习错题', value: `${pendingCount}` },
            { icon: Trophy, label: '已掌握', value: `${masteredCount}` },
            { icon: RefreshCcw, label: '累计收录', value: `${stats.wrongTotal}` },
            { icon: Check, label: '平均错误次数', value: avgWrong },
            { icon: Star, label: '标记过的题', value: `${markedCount}` },
          ].map((s) => (
            <div key={s.label} className="cs-card p-3.5">
              <div className="flex items-center gap-2 text-ink-mute">
                <s.icon size={14} strokeWidth={1.75} />
                <span className="text-[13px]">{s.label}</span>
              </div>
              <div className="mt-2 font-mono text-[24px] font-semibold text-ink">{s.value}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="cs-card p-3.5">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <FilterSelect
            label="教材版本"
            value={uni}
            onChange={changeUni}
            options={[{ value: 'all', label: '全部版本' }, ...orderedUniversities(prefs.defaultUniversity).map((u) => ({ value: u.id, label: u.name }))]}
          />
          <FilterSelect label="章节" value={chapter} onChange={(value) => { setChapter(value); setSection('all') }} options={chapterOptions} />
          <FilterSelect label="小节" value={section} onChange={setSection} options={sectionOptions} />
          <FilterSelect
            label="排序"
            value={sort}
            onChange={setSort}
            options={
              tab === 'marked'
                ? [
                    { value: 'recent', label: '最近标记' },
                    { value: 'old', label: '最早标记' },
                  ]
                : [
                    { value: 'recent', label: '最近添加' },
                    { value: 'most', label: '错误最多' },
                  ]
            }
          />
        </div>
      </div>

      <Tabs
        tabs={[
          { key: 'pending', label: '待复习', count: pendingCount },
          { key: 'mastered', label: '已掌握', count: masteredCount },
          { key: 'marked', label: '标记过的题', count: markedCount },
        ]}
        active={tab}
        onChange={changeTab}
      />

      {tab === 'marked' ? (
        filteredMarked.length === 0 ? (
          <EmptyState
            icon={Star}
            title={markedCount === 0 ? '还没有标记过的题' : '当前筛选下没有标记过的题'}
            description={
              markedCount === 0
                ? '练习中答对、或完成证明 / 解答题后点「标记这道题」，题目会收进这里，便于日后重点回看。'
                : '可调整版本、章节筛选，或切换页签查看错题。'
            }
            action={
              <Button to="/exercises" variant="secondary" size="sm">
                前往习题中心
              </Button>
            }
          />
        ) : (
          <div className="space-y-3">
            {filteredMarked.map((item) => (
              <MarkedItemCard key={item.exerciseId} item={item} />
            ))}
          </div>
        )
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={BookX}
          title={
            all.length === 0
              ? '错题本还是空的'
              : tab === 'mastered'
                ? '还没有已掌握的错题'
                : '当前筛选下没有待复习错题'
          }
          description={
            all.length === 0
              ? '开始习题练习后，答错的题目会自动进入错题本。保持全对也会留下练习记录。'
              : '可调整版本、章节筛选，或切换页签查看其他状态的错题。'
          }
          action={
            <Button to="/exercises" variant="secondary" size="sm">
              前往习题中心
            </Button>
          }
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => (
            <WrongItemCard key={item.exerciseId} item={item} />
          ))}
        </div>
      )}
    </PageContainer>
  )
}
