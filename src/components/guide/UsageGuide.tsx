import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Compass,
  FlaskConical,
  GraduationCap,
  Network,
  Route,
  ShieldCheck,
  Shuffle,
  Sigma,
  Sparkles,
  Star,
  Stethoscope,
  SunMoon,
  type LucideIcon,
} from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { storage } from '@/services/storage'

interface GuideSection {
  id: string
  icon: LucideIcon
  tile: string
  dot: string
  title: string
  lead: string
  points: string[]
  link?: { to: string; label: string }
}

export const GUIDE_SECTIONS: GuideSection[] = [
  {
    id: 'start',
    icon: BookOpen,
    tile: 'bg-accent-50 text-accent',
    dot: 'bg-accent',
    title: '从三套教材开始学习',
    lead: '平台内置大连理工、同济、北大三套独立教材体系，可沿各自章节与小节学习；全部教学功能无需登录。',
    points: [
      '在总览或「教材版本」选择版本，按章 → 小节进入学习地图，优先关注带「重难点」标记的小节。',
      '「知识卡片中心」可按教材、章节、类型、核心重点与学习难点集中筛选卡片。',
      '在「设置 → 个人偏好」保存默认版本后，各学习页会优先按该版本排列并作为初始筛选。',
    ],
    link: { to: '/universities', label: '选择教材版本' },
  },
  {
    id: 'loop',
    icon: GraduationCap,
    tile: 'bg-violet-soft text-violet',
    dot: 'bg-violet',
    title: '用小节四页签完成学习闭环',
    lead: '每个小节按「理解 → 范式 → 训练 → 对照」组织内容，学完及时记录，后续诊断与复习才有依据。',
    points: [
      '知识梳理：阅读概念、定理、公式与方法卡片，逐张标记已学；重难点卡片配有辅助图像。',
      '课堂例题：查看分步解析与思路标注；课后练习：完成选择、填空或主观题自查。',
      '跨教材精选：对照同一知识点在不同教材中的例题与讲解。',
      '知识梳理末尾和目录小节卡片均可「全部标记已学」，也可一键取消，不会覆盖首次学习时间。',
    ],
  },
  {
    id: 'diagnosis',
    icon: Stethoscope,
    tile: 'bg-tongji-soft text-tongji',
    dot: 'bg-tongji',
    title: '快速诊断：找到薄弱点',
    lead: '选择「已学章节」「全课程基础诊断」或自定义章节，再选择 10、15 或 20 题；系统会根据作答动态调整后续题目。',
    points: [
      '体检报告包含正确率、知识点热力图、薄弱与相对较好知识点、待诊断项和优先学习清单。',
      '清单可直达知识卡片、课堂例题、专项练习与错题；历史报告可回看，作答会作为后续掌握度估计的证据。',
      '掌握概率是模型估计，不是考试成绩；独立证据不足时会明确显示「证据不足」，不会强行下结论。',
    ],
    link: { to: '/diagnosis', label: '开始快速诊断' },
  },
  {
    id: 'progress',
    icon: Network,
    tile: 'bg-accent-50 text-accent',
    dot: 'bg-accent',
    title: '知识图谱与我的学习',
    lead: '「知识图谱」呈现知识依赖、真实作答形成的掌握状态和基础缺陷诊断；「我的学习」集中保存学习足迹。',
    points: [
      '在图谱中查看先修关系与按依赖排序的补强路径，先补早期基础，再回到目标薄弱点训练。',
      '在「我的学习」查看各版本进度、待巩固知识点、最近访问小节和已学卡片记录，并可直接返回原内容。',
      '没有作答证据的知识点不显示掌握概率；模型估计与实际正确率、证据充分程度分开呈现。',
    ],
    link: { to: '/knowledge-graph', label: '查看知识图谱' },
  },
  {
    id: 'practice',
    icon: Shuffle,
    tile: 'bg-warning-soft text-warning',
    dot: 'bg-warning',
    title: '习题中心与随机化题库',
    lead: '习题中心适合按教材章节训练；随机化题库适合用动态模板生成新题，并按真实首次作答调整练习。',
    points: [
      '习题中心可按版本、章节和难度筛选；选择与填空即时判题，证明与解答题自主完成后对照解析。',
      '随机化题库提供自由练习、随机组卷、薄弱点专项、自适应组卷和复习已答题，可继续筛选章节、题型与难度。',
      '练习历史、题库错题本和试卷报告独立保存；复习与重复练习不会覆盖首次作答统计。',
      '主观自评的完成记录不计入客观正确率；掌握度证据不足时会显示积累进度。',
    ],
    link: { to: '/randomized-quiz', label: '前往随机化题库' },
  },
  {
    id: 'marked',
    icon: Star,
    tile: 'bg-violet-soft text-violet',
    dot: 'bg-violet',
    title: '错题复习与好题标记',
    lead: '错题与主动收藏的好题分区保存，既能针对错误复习，也能建立自己的重点题清单。',
    points: [
      '答错后自动收录错题；可查看错因与解析、「再练一次」，掌握后归入「已掌握」。',
      '答对或完成后可「标记这道题」，在「标记过的题」中按来源筛选、再练或移除标记。',
      '移除标记不会删除作答记录；快速诊断报告也可直接跳转到对应小节的错题。',
    ],
    link: { to: '/wrong-questions', label: '前往错题本' },
  },
  {
    id: 'solver',
    icon: Route,
    tile: 'bg-tongji-soft text-tongji',
    dot: 'bg-tongji',
    title: '引导解题：一步一步想',
    lead: '从精选例题、习题卡片或「引导解题」页进入原题推导，先自己选择下一步，再根据反馈修正思路。',
    points: [
      '可按教材 → 章 → 小节选择题库中已有引导内容的原题，不是任意题目都自动生成推导。',
      '推导逐段揭示，训练报告可单独导出；需要自由讨论时可转交 AI 导师，并携带当前题目上下文。',
    ],
    link: { to: '/solver', label: '前往引导解题' },
  },
  {
    id: 'lab',
    icon: FlaskConical,
    tile: 'bg-success-soft text-success',
    dot: 'bg-success',
    title: '数学实验室：动手验证直觉',
    lead: '六个交互实验覆盖极限、导数、积分、泰勒展开、微分方程与多元函数微积分，图像和读数由本地数值引擎计算。',
    points: [
      '拖动考察点、缩放或平移图像，切换预设函数并观察曲线、数值和公式如何联动。',
      '自动演示支持播放、暂停、继续、重播、变速与循环；手动调参会打断演示，方便自己探索。',
      '小节页的「在实验室里查看」可直达相关实验。',
    ],
    link: { to: '/lab', label: '打开数学实验室' },
  },
  {
    id: 'formula',
    icon: Sigma,
    tile: 'bg-accent-50 text-accent',
    dot: 'bg-accent',
    title: '公式速查与全局搜索',
    lead: '公式速查按主题整理适用条件、结论与易错提醒；全局搜索用于快速回到具体学习内容。',
    points: [
      '公式支持关键词与 LaTeX 片段搜索、「只看必背」「含易错提醒」筛选，并可复制完整 LaTeX。',
      '任意页面按 Ctrl + K（Mac 为 ⌘ + K）搜索三版教材的章节、卡片、例题、习题与公式。',
      '搜索结果可跳转到对应小节页签、卡片或公式组。',
    ],
    link: { to: '/formula-reference', label: '打开公式速查' },
  },
  {
    id: 'ai',
    icon: Sparkles,
    tile: 'bg-violet-soft text-violet',
    dot: 'bg-violet',
    title: 'AI 导师：使用自己的模型服务',
    lead: '登录后在「设置 → AI 导师 · 模型与密钥」配置服务商、模型名和自己的 API Key，再做连接测试；推理费用由你的服务商账号结算。',
    points: [
      '可点击题目、卡片、公式、图谱或诊断报告旁的 AI 入口，也可在 AI 导师页主动引用站内资源后提问。',
      '支持多轮对话、历史管理、停止生成与失败重试；引用只携带所选资源内容，不会上传整章资料。',
      '密钥由服务端加密保存，页面只回显尾号；对话仅保存在本机。AI 可能出错，答案应与教材和课堂内容核对。',
    ],
    link: { to: '/ai-tutor', label: '前往 AI 导师' },
  },
  {
    id: 'theme',
    icon: SunMoon,
    tile: 'bg-warning-soft text-warning',
    dot: 'bg-warning',
    title: '浅色、深色与自动切换',
    lead: '主题可设为自动、浅色或深色；自动模式在 07:00–18:00 使用浅色，其余时间使用深色。',
    points: [
      '右下角主题开关和「设置 → 主题设置」都可调整外观，选择保存在本机并即时生效。',
      '深色与浅色会同步应用到实验室图像和内嵌引导解题，公式与图表保持一致可读。',
    ],
  },
  {
    id: 'data',
    icon: ShieldCheck,
    tile: 'bg-success-soft text-success',
    dot: 'bg-success',
    title: '账号同步、备份与内容反馈',
    lead: '学习记录默认保存在本机浏览器；登录后按账号同步到云端，游客注册时可选择是否合并本机记录。',
    points: [
      '「设置 → 学习记录与备份」可导出或导入 JSON 学习档案，包含完成记录、作答、错题、标记、随机试卷、实验与诊断记录。',
      '导入前会自动备份当前状态，校验失败不会清除原数据；存储不可用时请及时导出备份。',
      '内容纠错、功能建议或使用问题可在「关于本站 → 反馈渠道」提交；登录后可在本页查看管理员回复。',
      '教材来源、程序校验范围、内容质量与隐私边界均在「关于本站」公开说明。',
    ],
    link: { to: '/about', label: '查看说明与反馈渠道' },
  },
]

function GuideSectionBlock({
  section,
  index,
  onFollow,
  hideHeader = false,
}: {
  section: GuideSection
  index: number
  onFollow?: () => void
  hideHeader?: boolean
}) {
  return (
    <section>
      {!hideHeader && (
        <div className="flex items-center gap-3">
          <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${section.tile}`}>
            <section.icon size={16} strokeWidth={1.9} />
          </span>
          <h3 className="min-w-0 flex-1 text-[15px] font-semibold text-ink">{section.title}</h3>
          <span className="text-[12px] font-semibold tabular-nums text-ink-faint">{String(index + 1).padStart(2, '0')}</span>
        </div>
      )}
      <p className={`text-[14px] leading-relaxed text-ink-mute ${hideHeader ? '' : 'mt-2'}`}>{section.lead}</p>
      <ul className="mt-2 space-y-1.5">
        {section.points.map((point) => (
          <li key={point} className="flex gap-2.5 text-[14px] leading-relaxed text-ink-soft">
            <span className={`mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full ${section.dot}`} />
            <span>{point}</span>
          </li>
        ))}
      </ul>
      {section.link && (
        <Link
          to={section.link.to}
          onClick={onFollow}
          className="cs-focus mt-2.5 inline-flex items-center gap-1 rounded text-[13px] font-medium text-accent hover:underline"
        >
          {section.link.label} <ArrowRight size={12} />
        </Link>
      )}
    </section>
  )
}

export function UsageGuideModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      width="max-w-2xl"
      title={
        <span className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-50 text-accent">
            <Compass size={15} />
          </span>
          使用说明
        </span>
      }
      description="按实际学习路径了解课程、诊断、练习、AI 导师与数据管理。"
      footer={
        <>
          <span className="mr-auto hidden self-center text-[13px] text-ink-faint sm:block">
            仅首次打开时展示 · 之后可在「设置 → 使用说明」回看
          </span>
          <Button size="sm" onClick={onClose}>开始使用</Button>
        </>
      }
    >
      <div className="-mr-3 max-h-[56vh] overflow-y-auto pr-3">
        <p className="rounded-[10px] border border-line bg-gradient-to-r from-accent-50 via-violet-soft to-tongji-soft px-4 py-3 text-[14px] font-medium leading-relaxed text-ink-soft">
          选教材、学小节、做诊断，再按知识图谱与优先清单针对练习；错题、公式、实验、引导解题和 AI 导师随时支援。
        </p>
        <div className="mt-4 divide-y divide-line">
          {GUIDE_SECTIONS.map((section, index) => (
            <div key={section.id} className="py-4 first:pt-0 last:pb-0">
              <GuideSectionBlock section={section} index={index} onFollow={onClose} />
            </div>
          ))}
        </div>
      </div>
    </Modal>
  )
}

const GUIDE_SEEN_KEY = 'guide-seen'

export function FirstVisitGuide() {
  const [open, setOpen] = useState(() => !storage.get<boolean>(GUIDE_SEEN_KEY, false))
  const close = () => {
    storage.set(GUIDE_SEEN_KEY, true)
    setOpen(false)
  }
  return <UsageGuideModal open={open} onClose={close} />
}

export function SettingsGuide() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13px] text-ink-faint">共 {GUIDE_SECTIONS.length} 节 · 按需展开阅读</span>
        <Button variant="secondary" size="sm" onClick={() => setOpen(true)}>
          <BookOpen size={13} /> 弹窗阅读
        </Button>
      </div>
      <div className="space-y-2">
        {GUIDE_SECTIONS.map((section, index) => (
          <details key={section.id} open={index === 0} className="group rounded-[10px] border border-line bg-paper">
            <summary className="cs-focus flex cursor-pointer list-none items-center gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${section.tile}`}>
                <section.icon size={15} strokeWidth={1.9} />
              </span>
              <span className="min-w-0 flex-1 truncate text-[14px] font-medium text-ink">{section.title}</span>
              <span className="text-[12px] font-semibold tabular-nums text-ink-faint">{String(index + 1).padStart(2, '0')}</span>
              <ArrowRight size={14} className="shrink-0 text-ink-faint transition-transform duration-200 group-open:rotate-90" />
            </summary>
            <div className="border-t border-line px-4 py-3.5">
              <GuideSectionBlock section={section} index={index} hideHeader />
            </div>
          </details>
        ))}
      </div>
      <UsageGuideModal open={open} onClose={() => setOpen(false)} />
    </>
  )
}