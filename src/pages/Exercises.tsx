import { useEntryState } from '@/utils/pageHistory'
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookX, PencilLine, Target } from 'lucide-react'
import { orderedUniversities, UNIVERSITIES } from '@/data/universities'
import { getCourse } from '@/data/courses'
import { ALL_EXERCISES, exercisesForSection, tierCounts } from '@/data/exercises'
import { DIFFICULTY_META, DIFFICULTY_ORDER, type ExerciseDifficulty } from '@/data/exercises/types'
import { useApp } from '@/context/AppContext'
import { practiceStats, sectionPractice, usePractice } from '@/services/practice'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { FilterSelect } from '@/components/ui/FilterSelect'
import { EmptyState } from '@/components/ui/EmptyState'
import { Badge } from '@/components/ui/Badge'
import { SectionEmphasisBadge } from '@/components/ui/SectionEmphasisBadge'
import { Button } from '@/components/ui/Button'
import { ContentQualityNote } from '@/components/ui/ContentQualityNote'

const DIFF_OPTIONS = [
  { value: 'all', label: '全部难度' },
  { value: 'basic', label: '基础' },
  { value: 'intermediate', label: '进阶' },
  { value: 'advanced', label: '提升' },
  { value: 'exam', label: '考研' },
]

export default function Exercises() {
  const { prefs } = useApp()
  const [uni, setUni] = useEntryState('uni', prefs.defaultUniversity ?? 'all')
  const [chapter, setChapter] = useEntryState('chapter', 'all')
  const [difficulty, setDifficulty] = useEntryState('difficulty', 'all')
  const practice = usePractice()
  const stats = practiceStats(practice)

  const versions = useMemo(
    () => uni === 'all' ? orderedUniversities(prefs.defaultUniversity) : UNIVERSITIES.filter((u) => u.id === uni),
    [uni, prefs.defaultUniversity],
  )

  const chapterOptions = useMemo(() => {
    const opts = [{ value: 'all', label: '全部章节' }]
    for (const u of versions) {
      const course = getCourse(u.id)
      for (const ch of course?.chapters ?? []) {
        opts.push({ value: ch.id, label: `${uni === 'all' ? u.shortName + ' · ' : ''}第${ch.number}章 ${ch.title}` })
      }
    }
    return opts
  }, [uni, versions])

  const groups = useMemo(() => {
    const out: {
      uni: (typeof UNIVERSITIES)[number]
      chapters: { id: string; number: number; title: string; sections: { id: string; number: string; title: string }[] }[]
    }[] = []
    for (const u of versions) {
      const course = getCourse(u.id)
      if (!course) continue
      const chapters = []
      for (const ch of course.chapters) {
        if (chapter !== 'all' && ch.id !== chapter) continue
        const sections = ch.sections
          .filter((s) => exercisesForSection(s.id).length > 0)
          .filter((s) => difficulty === 'all' || tierCounts(s.id)[difficulty as ExerciseDifficulty] > 0)
          .map((s) => ({ id: s.id, number: s.number, title: s.title }))
        if (sections.length) chapters.push({ id: ch.id, number: ch.number, title: ch.title, sections })
      }
      if (chapters.length) out.push({ uni: u, chapters })
    }
    return out
  }, [uni, chapter, difficulty, versions])

  const shownCount = groups.reduce((n, g) => n + g.chapters.reduce((m, c) => m + c.sections.length, 0), 0)

  const changeUni = (v: string) => {
    setUni(v)
    setChapter('all')
  }

  return (
    <PageContainer className="animate-fade-up space-y-6">
      <PageHeader
        title="习题中心"
        badge={<Badge tone="success">{ALL_EXERCISES.length} 题已接入</Badge>}
        description="按教材版本、章节与难度练习，在线批改并自动归集错题。"
        action={
          <><Button to="/randomized-quiz" variant="secondary" size="sm">动态命题与自适应组卷</Button>
          <Button to="/wrong-questions" variant="secondary" size="sm">
            <BookX size={14} /> 错题本{stats.wrongPending > 0 ? `（${stats.wrongPending}）` : ''}
          </Button></>
        }
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {[
          { label: '题库总量', value: `${ALL_EXERCISES.length}`, sub: '三版本 · 三档难度' },
          { label: '已完成题目', value: `${stats.answered}`, sub: `累计作答 ${stats.attemptTotal} 次` },
          { label: '首次正确率', value: `${stats.firstAccuracy}%`, sub: `首次答对 ${stats.firstCorrect} 题` },
          {
            label: '重复练习正确率',
            value: stats.repeatAccuracy === null ? '—' : `${stats.repeatAccuracy}%`,
            sub: stats.repeatTotal ? `重复作答 ${stats.repeatTotal} 次` : '暂无重复作答',
          },
          { label: '待复习错题', value: `${stats.wrongPending}`, sub: `已掌握 ${stats.wrongMastered}` },
        ].map((s) => (
          <div key={s.label} className="cs-card p-3.5">
            <div className="text-[13px] text-ink-mute">{s.label}</div>
            <div className="mt-1 font-mono text-[24px] font-semibold text-ink">{s.value}</div>
            <div className="mt-0.5 text-[12px] text-ink-faint">{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="cs-card p-3.5">
        <div className="grid gap-3 sm:grid-cols-3">
          <FilterSelect
            label="教材版本"
            value={uni}
            onChange={changeUni}
            options={[{ value: 'all', label: '全部版本' }, ...orderedUniversities(prefs.defaultUniversity).map((u) => ({ value: u.id, label: u.name }))]}
          />
          <FilterSelect label="章节" value={chapter} onChange={setChapter} options={chapterOptions} />
          <FilterSelect label="难度" value={difficulty} onChange={setDifficulty} options={DIFF_OPTIONS} />
        </div>
        <div className="mt-2.5 flex items-center justify-between border-t border-line pt-2.5 text-[12px] text-ink-faint">
          <span>基础 · 进阶 · 提升 · 考研</span>
          <span>共 {shownCount} 个小节</span>
        </div>
      </div>

      {shownCount === 0 ? (
        <EmptyState
          icon={PencilLine}
          title="没有匹配的小节"
          description="当前筛选条件下暂无练习小节，可放宽版本、章节或难度筛选。"
          action={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setUni('all')
                setChapter('all')
                setDifficulty('all')
              }}
            >
              重置筛选
            </Button>
          }
        />
      ) : (
        <div className="space-y-6">
          {groups.map((g) => (
            <section key={g.uni.id}>
              <div className="mb-3 flex items-center gap-2.5">
                <span className="h-3 w-3 rounded-full" style={{ background: g.uni.accent }} />
                <h2 className="text-[18px] font-semibold text-ink">{g.uni.name}</h2>
                <span className="text-[14px] text-ink-faint">{g.uni.textbook}</span>
                <Link
                  to={`/universities/${g.uni.id}`}
                  className="cs-focus ml-auto inline-flex items-center gap-1 rounded text-[14px] font-medium text-ink-mute hover:text-accent"
                >
                  学习地图 <ArrowRight size={13} />
                </Link>
              </div>
              <div className="space-y-4">
                {g.chapters.map((ch) => (
                  <div key={ch.id} className="cs-card overflow-hidden">
                    <div className="flex flex-wrap items-center gap-2 border-b border-line px-4 py-2 text-[14px] font-semibold text-brand">
                      第 {ch.number} 章 · {ch.title}
                    </div>
                    <div className="divide-y divide-line">
                      {ch.sections.map((s) => {
                        const exs = exercisesForSection(s.id)
                        const counts = tierCounts(s.id)
                        const sp = sectionPractice(practice, exs)
                        const tierParam = difficulty !== 'all' ? `&tier=${difficulty}` : ''
                        return (
                          <div key={s.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5">
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <Link
                                  to={`/universities/${g.uni.id}/learn/${s.id}?tab=exercises${tierParam}`}
                                  className="cs-focus rounded text-[16px] font-medium text-ink hover:text-accent"
                                >
                                  <span className="mr-2 font-mono text-[14px] text-ink-faint">{s.number}</span>
                                  {s.title}
                                </Link>
                                <SectionEmphasisBadge universityId={g.uni.id} sectionId={s.id} />
                              </div>
                              <div className="mt-1 flex flex-wrap items-center gap-2">
                                {DIFFICULTY_ORDER.map((d) => (
                                  <span
                                    key={d}
                                    className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[12.5px] font-medium"
                                    style={{
                                      background: difficulty === d ? DIFFICULTY_META[d].soft : 'rgb(var(--c-paper-sunken))',
                                      color: difficulty === d ? DIFFICULTY_META[d].color : 'rgb(var(--c-ink-mute))',
                                    }}
                                  >
                                    {DIFFICULTY_META[d].label} {counts[d]}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-right">
                                <span className="block font-mono text-[15px] font-semibold text-ink">
                                  {sp.answered}/{sp.total}
                                </span>
                                <span className="block text-[12px] text-ink-faint">
                                  {sp.answered ? `首次正确率 ${sp.accuracy}%` : '未作答'}
                                </span>
                              </span>
                              <span className="hidden h-1.5 w-16 overflow-hidden rounded-full bg-paper-sunken sm:block">
                                <span
                                  className="block h-full rounded-full bg-accent transition-[width] duration-500"
                                  style={{ width: `${sp.total ? (sp.answered / sp.total) * 100 : 0}%` }}
                                />
                              </span>
                              <Button
                                to={`/universities/${g.uni.id}/learn/${s.id}?tab=exercises${tierParam}`}
                                size="sm"
                                variant={sp.answered > 0 ? 'secondary' : 'primary'}
                              >
                                <Target size={14} /> {sp.answered > 0 ? '继续' : '练习'}
                              </Button>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
      <ContentQualityNote />
    </PageContainer>
  )
}
