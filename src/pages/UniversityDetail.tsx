import { BackLink } from '@/components/ui/BackLink'
import { useEffect } from 'react'
import { useEntryState } from '@/utils/pageHistory'
import { Link, useLocation, useParams } from 'react-router-dom'
import { ArrowLeft, BookOpen, FileText, Layers, Library, Map, PencilLine } from 'lucide-react'
import { getUniversity, orderedUniversities } from '@/data/universities'
import { getCourse } from '@/data/courses'
import { chapterStats, useLearning } from '@/services/learning'
import { useApp } from '@/context/AppContext'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { Tabs } from '@/components/ui/Tabs'
import { EmptyState } from '@/components/ui/EmptyState'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { LearningMap } from '@/components/dut/LearningMap'
import NotFound from '@/pages/NotFound'

const TABS = [
  { key: 'structure', label: '课程结构' },
  { key: 'cards', label: '知识卡片' },
  { key: 'examples', label: '课堂例题' },
  { key: 'exercises', label: '习题' },
  { key: 'exams', label: '试卷' },
]

export default function UniversityDetail() {
  const { prefs } = useApp()
  const { universityId } = useParams()
  const uni = getUniversity(universityId)
  const [tab, setTab] = useEntryState('tab', 'structure')
  const { studied } = useLearning()
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' })
  }, [hash])

  if (!uni) return <NotFound />

  const others = orderedUniversities(prefs.defaultUniversity).filter((u) => u.id !== uni.id)
  const course = getCourse(uni.id)
  const hasContent = !!course
  const overall = (course?.chapters ?? []).reduce(
    (acc, ch) => {
      const s = chapterStats(ch, studied)
      return { total: acc.total + s.total, done: acc.done + s.done }
    },
    { total: 0, done: 0 },
  )
  const overallPct = overall.total ? Math.round((overall.done / overall.total) * 100) : 0
  const pendingSections = course?.sections.filter(section => !section.cards.length || !section.examples.length).length ?? 0

  return (
    <PageContainer className="animate-fade-up">
      <BackLink
        fallback="/universities"
        className="cs-focus mb-4 inline-flex items-center gap-1.5 rounded text-[15px] font-medium text-ink-mute transition-colors hover:text-accent">
          <ArrowLeft size={14} /> 返回上一页
        </BackLink>

      <PageHeader
        title={uni.name}
        badge={hasContent ? <Badge tone="success">教材内容已接入</Badge> : <Badge tone="neutral">教材接入准备中</Badge>}
      />

      <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-ink-mute">
        {hasContent && (
          <span>
            {course.totals.chapters} 章 · {course.totals.sections} 小节 · {course.totals.cards} 张卡片 · {course.totals.examples} 道例题{pendingSections ? ` · ${pendingSections} 小节待整理` : ''}
          </span>
        )}
        <div className="ml-auto flex gap-1.5">
          {others.map((o) => (
            <Link
              key={o.id}
              to={`/universities/${o.id}`}
              className="cs-focus rounded-md px-2 py-1 text-[13px] font-medium text-ink-soft transition-colors hover:bg-paper-sunken hover:text-ink"
            >
              切换到{o.shortName}
            </Link>
          ))}
        </div>
      </div>

      {hasContent ? (
        <>
          <div className="cs-card mb-5 flex flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-[9px] bg-brand-50 text-brand-700">
              <Map size={18} strokeWidth={1.75} />
            </span>
            <div className="min-w-[200px] flex-1">
              <h2 className="text-[16px] font-semibold text-ink">学习地图</h2>
              <p className="mt-0.5 text-[13px] leading-relaxed text-ink-mute">
                按教材章节顺序学习，标记「已学」后自动同步进度。
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-right">
                <span className="block font-mono text-[19px] font-semibold text-ink">{overallPct}%</span>
                <span className="block text-[13px] text-ink-faint">
                  已学 {overall.done}/{overall.total} 知识点
                </span>
              </span>
              <span className="h-1.5 w-28 overflow-hidden rounded-full bg-paper-sunken">
                <span className="block h-full rounded-full bg-accent transition-[width] duration-500" style={{ width: `${overallPct}%` }} />
              </span>
            </div>
            <div className="flex gap-2">
              <Button to={`/universities/${uni.id}/learn/${course.sections[0].id}`} size="sm">
                <BookOpen size={14} /> 开始学习
              </Button>
              <Button to={`/knowledge-cards?uni=${uni.id}`} variant="secondary" size="sm">
                <Layers size={14} /> 全部卡片
              </Button>
            </div>
          </div>
          <LearningMap chapters={course.chapters} universityId={uni.id} />
        </>
      ) : (
        <>
          <Tabs tabs={TABS} active={tab} onChange={setTab} className="mb-5" />

          {tab === 'structure' && (
            <div className="space-y-4">
              <EmptyState
                icon={Library}
                title="章节结构将在教材导入后生成"
                description="课程将按「册 → 章 → 小节 → 知识点」组织。以下为结构占位预览，不代表真实教材目录。"
              />
              <div className="cs-card p-5" aria-label="课程结构占位预览">
                <div className="mb-3 flex items-center justify-between">
                  <span className="cs-eyebrow">结构占位预览</span>
                  <Badge tone="neutral">非真实目录</Badge>
                </div>
                <div className="space-y-4">
                  {[0, 1].map((vol) => (
                    <div key={vol}>
                      <div className="mb-2 h-4 w-24 animate-pulse rounded bg-paper-sunken" />
                      <div className="space-y-2 pl-4">
                        {[0, 1, 2].map((ch) => (
                          <div key={ch} className="flex items-center gap-3">
                            <div className="h-3.5 w-3.5 rounded border border-line-strong/60" />
                            <div className="h-3 rounded bg-paper-sunken" style={{ width: `${180 - ch * 30}px` }} />
                            <div className="ml-auto flex gap-1.5">
                              <div className="h-3 w-10 rounded bg-paper-sunken/70" />
                              <div className="h-3 w-10 rounded bg-paper-sunken/70" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'cards' && (
            <EmptyState
              icon={Layers}
              title={`${uni.shortName}版知识卡片即将上线`}
              description="概念、定理、公式与方法将以卡片形式按小节组织，公式由内置引擎高精度排版。"
              action={<Button to="/knowledge-cards" variant="secondary" size="sm">查看知识卡片中心</Button>}
            />
          )}
          {tab === 'examples' && (
            <EmptyState
              icon={BookOpen}
              title="课堂例题整理中"
              description="教材配套课堂例题将按章节归档，支持分步解析与思路标注。"
              action={<Button to="/knowledge-cards" variant="secondary" size="sm">查看知识卡片中心</Button>}
            />
          )}
          {tab === 'exercises' && (
            <EmptyState
              icon={PencilLine}
              title="习题尚未导入"
              description="习题将按章节与难度分级，练习记录与错题自动关联。"
              action={<Button to="/exercises" variant="secondary" size="sm">查看习题中心</Button>}
            />
          )}
          {tab === 'exams' && (
            <EmptyState
              icon={FileText}
              title="试卷资料准备中"
              description="期末试题与历年试卷将在资料授权确认后上线，不会展示虚构试卷。"
            />
          )}
        </>
      )}
    </PageContainer>
  )
}
