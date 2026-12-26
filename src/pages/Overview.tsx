import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  BookX,
  Compass,
  FlaskConical,
  History,
  Layers,
  Network,
  PencilLine,
  Sparkles,
  Stethoscope,
} from 'lucide-react'
import { getUniversity, orderedUniversities } from '@/data/universities'
import { findSectionOutline } from '@/data/courseOutline.generated'
import { timeAgo, useLearning } from '@/services/learning'
import { useApp } from '@/context/AppContext'
import { lazy, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { PageContainer } from '@/components/layout/PageContainer'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { UniversityCard } from '@/components/UniversityCard'
import { Button } from '@/components/ui/Button'
import { CredibilitySection, HomeUsageGuide } from '@/components/home/CredibilitySection'

const OverviewProgress = lazy(() => import('@/pages/OverviewProgress'))
const GraphSummary = lazy(() => import('@/components/knowledge-graph/GraphSummary'))
const MasteryPanel = lazy(() => import('@/components/quiz-bank/MasteryPanel').then(module => ({ default: module.MasteryPanel })))

/** 视口临近时才挂载重模块，避免首页首屏带入题库/图谱数据。 */
function LazySection({ children, fallback }: { children: ReactNode; fallback: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setShown(true)
      observer.disconnect()
    }, { rootMargin: '300px' })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return <div ref={ref}>{shown ? children : fallback}</div>
}

const QUICK_LINKS = [
  { to: '/diagnosis', icon: Sparkles, title: '快速诊断', desc: '10–20 题 · 动态选题 · 高数体检报告', color: 'rgb(var(--c-danger))', soft: 'rgb(var(--c-danger-soft))' },
  { to: '/knowledge-graph', icon: Network, title: '知识图谱', desc: '知识依赖 · 个性化学习路径', color: 'rgb(var(--c-accent))', soft: 'rgb(var(--c-accent-50))' },
  { to: '/knowledge-cards', icon: Layers, title: '知识卡片', desc: '概念 · 定理 · 公式 · 方法', color: 'rgb(var(--c-accent))', soft: 'rgb(var(--c-accent-50))' },
  { to: '/exercises', icon: PencilLine, title: '习题中心', desc: '版本 · 章节 · 难度筛选', color: 'rgb(var(--c-success))', soft: 'rgb(var(--c-success-soft))' },
  { to: '/solver', icon: Compass, title: '引导解题', desc: '按教材和小节选择原题', color: 'rgb(var(--c-accent))', soft: 'rgb(var(--c-accent-50))' },
  { to: '/wrong-questions', icon: BookX, title: '错题本', desc: '错因定位 · 变式验证', color: 'rgb(var(--c-warning))', soft: 'rgb(var(--c-warning-soft))' },
  { to: '/lab', icon: FlaskConical, title: '数学实验室', desc: '拖拽交互 · 公式可视化', color: 'rgb(var(--c-success))', soft: 'rgb(var(--c-success-soft))' },
  { to: '/ai-tutor', icon: Sparkles, title: 'AI 导师', desc: '自带模型 · 携带站内上下文', color: 'rgb(var(--c-violet))', soft: 'rgb(var(--c-violet-soft))' },
]

const LOOP_STEPS = [
  { icon: Layers, title: '知识学习', desc: '按章节精读知识卡片，公式排版清晰呈现' },
  { icon: BookOpen, title: '例题整理', desc: '课堂例题分步拆解，掌握解题范式' },
  { icon: PencilLine, title: '习题练习', desc: '按难度梯度练习，即时检验掌握程度' },
  { icon: BookX, title: '错题复习', desc: '错题自动归集，薄弱点定向突破' },
  { icon: Compass, title: '引导解题', desc: '按步骤选择推导依据，根据反馈修正思路' },
]

function greeting() {
  const h = new Date().getHours()
  if (h < 6) return '夜深了'
  if (h < 12) return '早上好'
  if (h < 18) return '下午好'
  return '晚上好'
}

export default function Overview() {
  const { prefs } = useApp()
  const { recent } = useLearning()
  const unis = orderedUniversities(prefs.defaultUniversity)
  // 只用轻量小节索引解析「继续学习」，不把三套教材正文带入首页。
  const resume = useMemo(() => {
    for (const item of recent) {
      const outline = findSectionOutline(item.sectionId)
      if (!outline) continue
      const uni = getUniversity(outline.universityId)
      if (!uni) continue
      return { ...outline, uni, at: item.at }
    }
    return null
  }, [recent])
  const showResume = !!resume
  const progressRef = useRef<HTMLDivElement>(null)
  const [showProgress, setShowProgress] = useState(false)
  useEffect(() => {
    const element = progressRef.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setShowProgress(true)
      observer.disconnect()
    }, { rootMargin: '200px' })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  const dateStr = new Date().toLocaleDateString('zh-CN', {
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  })

  return (
    <PageContainer wide className="animate-fade-up space-y-10">
      <section className="cs-card relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 select-none" aria-hidden>
          <span className="absolute -right-4 -top-10 font-serif text-[172px] italic leading-none text-brand/[0.045]">∫</span>
          <span className="absolute right-40 top-8 hidden font-serif text-[58px] italic leading-none text-brand/[0.05] md:block">π</span>
          <span className="absolute bottom-2 right-16 hidden font-serif text-[52px] italic leading-none text-brand/[0.045] lg:block">∂x</span>
          <span className="absolute right-72 bottom-6 hidden font-serif text-[42px] italic leading-none text-brand/[0.04] xl:block">Σ</span>
        </div>
        <div className={`relative grid gap-8 p-6 sm:p-8 xl:p-10 ${showResume ? 'xl:grid-cols-[minmax(0,1fr)_minmax(360px,0.9fr)] xl:items-stretch' : ''}`}>
          <div className="flex min-w-0 flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2 text-[14px] text-ink-mute">
              <span>{dateStr}</span>
              <span aria-hidden className="text-ink-faint">·</span>
              <span>{greeting()}</span>
            </div>
            <h1 className="mt-3 text-[32px] font-semibold leading-[1.18] tracking-[-0.02em] text-brand sm:text-[42px]">
              10–20 道题，<span className="text-ink">找到你的高数薄弱点。</span>
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-soft sm:text-[17px]">
              生成专属高数体检报告，发现知识盲区，规划个性化学习路径。
              <span className="mt-1 block text-[14px] text-ink-mute sm:text-[15px]">
                支持大工、同济、北大三套教材；无需注册即可完成诊断并查看完整报告。
              </span>
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <Button
                to={`/diagnosis?uni=${prefs.defaultUniversity ?? 'dlut'}`}
                size="lg"
                className="gap-2 px-6 text-[16px] shadow-pop"
              >
                <Stethoscope size={19} strokeWidth={2} /> 开始我的高数诊断
              </Button>
              <Button to={`/universities/${prefs.defaultUniversity ?? 'dlut'}`} variant="secondary" size="lg">
                <BookOpen size={18} /> 按教材学习
              </Button>
              <Link to="/universities" className="cs-focus rounded-md px-2 py-1.5 text-[14px] font-medium text-ink-mute hover:text-accent">
                选择教材版本
              </Link>
            </div>
            <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-ink-faint">
              <span>10–20 道客观题 · 动态选题</span>
              <span aria-hidden>·</span>
              <span>记录默认存本机，登录后同步云端</span>
              <span aria-hidden>·</span>
              <Link to="/knowledge-graph" className="cs-focus rounded font-medium text-accent hover:underline">
                先看知识图谱
              </Link>
            </p>
          </div>
          {resume && (
            <Link
              to={`/universities/${resume.universityId}/learn/${resume.sectionId}`}
              className="cs-focus group flex min-h-[224px] min-w-0 flex-col justify-between rounded-[18px] border border-accent-200 bg-accent-50/80 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-300 hover:shadow-pop sm:p-8"
            >
              <span className="flex items-center justify-between gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[14px] bg-accent-solid text-white shadow-card transition-colors group-hover:bg-accent-solid-hover">
                  <History size={25} />
                </span>
                <span className="rounded-full border border-accent-200 bg-paper/80 px-3 py-1 text-[13px] font-medium text-accent-700">继续学习</span>
              </span>
              <span className="mt-7 block text-[22px] font-semibold leading-snug text-ink sm:text-[26px]">
                从上一次中断的地方开始
              </span>
              <span className="mt-3 block text-[14px] leading-relaxed text-ink-mute">
                上次学到：{resume.uni.shortName}版 · 第{resume.chapterNumber}章 {resume.chapterTitle} · {resume.sectionNumber} {resume.sectionTitle}
              </span>
              <span className="mt-6 flex items-center justify-between gap-3 border-t border-accent-200/70 pt-4 text-[14px] font-medium text-accent-700">
                <span>{timeAgo(resume.at)}</span>
                <span className="flex items-center gap-1.5">
                  返回上次小节
                  <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </span>
            </Link>
          )}
        </div>
      </section>

      {/* 三个教材版本入口 */}
      <section>
        <SectionHeader
          title="三个教材版本 · 独立课程体系"
          action={
            <Link to="/universities" className="cs-focus flex items-center gap-1 rounded text-[14px] font-medium text-accent hover:text-accent-600">
              查看全部 <ArrowRight size={14} />
            </Link>
          }
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {unis.map((u) => (
            <UniversityCard key={u.id} university={u} />
          ))}
        </div>
      </section>

      <CredibilitySection />
      <HomeUsageGuide />

      <LazySection fallback={<div className="cs-card h-64 animate-pulse bg-paper-sunken/50" aria-hidden />}>
        <Suspense fallback={<div className="cs-card h-64 animate-pulse bg-paper-sunken/50" />}>
          <MasteryPanel />
        </Suspense>
      </LazySection>
      <LazySection fallback={<div className="cs-card h-48 animate-pulse bg-paper-sunken/50" aria-hidden />}>
        <Suspense fallback={<div className="cs-card h-48 animate-pulse bg-paper-sunken/50" />}>
          <GraphSummary />
        </Suspense>
      </LazySection>
      {/* 学习功能快捷入口 */}
      <section>
        <SectionHeader title="学习功能" />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {QUICK_LINKS.map((q) => (
            <Link
              key={q.to}
              to={q.to}
              className="cs-card cs-focus group flex items-center gap-3.5 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-pop"
            >
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px]"
                style={{ background: q.soft, color: q.color }}
              >
                <q.icon size={19} strokeWidth={1.75} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2 text-[16px] font-semibold text-ink">
                  {q.title}
                </span>
                <span className="mt-0.5 block truncate text-[14px] text-ink-mute">{q.desc}</span>
              </span>
              <ArrowRight size={15} className="shrink-0 text-ink-faint transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-accent" />
            </Link>
          ))}
        </div>
      </section>

      <div ref={progressRef}>
        <Suspense fallback={<p role="status" className="text-sm text-ink-mute">正在读取教材学习进度…</p>}>
          {showProgress ? <OverviewProgress /> : <h2 className="font-semibold text-ink">学习进度</h2>}
        </Suspense>
      </div>

      {/* 平台学习闭环 */}
      <section id="loop" className="scroll-mt-20 border-t border-line pt-6">
        <SectionHeader title="一个完整的学习闭环" />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {LOOP_STEPS.map((step, i) => (
            <li key={step.title} className="relative">
              {i < LOOP_STEPS.length - 1 && (
                <span className="absolute left-[calc(100%-8px)] top-5 hidden h-px w-4 bg-line-strong lg:block" aria-hidden />
              )}
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-[9px] border border-brand-100 bg-brand-50 text-brand-700">
                  <step.icon size={17} strokeWidth={1.75} />
                </span>
                <span className="font-mono text-[13px] text-ink-faint">0{i + 1}</span>
              </div>
              <h3 className="mt-2.5 text-[15px] font-semibold text-ink">{step.title}</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-ink-mute">{step.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-5 text-[14px] text-ink-faint">
        <span>Calculus Studio v3.0 · 大工 · 同济 · 北大版内容已接入</span>
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>无需登录即可使用全部学习功能；登录后学习档案同步到云端。</span>
          <Link to="/about" className="cs-focus rounded font-medium text-ink-mute hover:text-accent">关于本站与内容质量声明</Link>
        </span>
      </footer>
    </PageContainer>
  )
}
