import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  BrainCircuit,
  Compass,
  GraduationCap,
  NotebookPen,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { UsageGuideModal } from '@/components/guide/UsageGuide'

const CARDS = [
  {
    icon: BookOpenCheck,
    title: '内容来源可溯源',
    badge: '自动化校验',
    tone: 'text-accent',
    tile: 'bg-accent-50',
    summary: '三版教材目录、课件与例题来源可查；关键公式与题目经程序校验和数学复核，尚未经教师全量独立审校，以教材和课堂为准。',
    to: '/about#source',
  },
  {
    icon: BrainCircuit,
    title: 'AI 能力边界透明',
    badge: '模型估计',
    tone: 'text-violet',
    tile: 'bg-violet-soft',
    summary: 'AI 导师可能出错；贝叶斯掌握度是未经真实学生数据校准的模型估计，只用于相对参考，不是考试成绩，也不代表绝对准确。',
    to: '/about#quality',
  },
  {
    icon: ShieldCheck,
    title: '用户隐私与密钥安全',
    badge: '加密链路已验收',
    tone: 'text-success',
    tile: 'bg-success-soft',
    summary: '学习记录默认存本机，登录后按账号隔离同步；BYOK 密钥由服务端加密保存、页面只回显尾号，生产加密链路已通过合成密钥验收；真实模型调用仍取决于你配置的服务商与密钥。',
    to: '/about#privacy',
  },
]

export function CredibilitySection() {
  return (
    <section aria-label="可信度声明">
      <SectionHeader
        title="可信度声明"
        description="在开始诊断之前，先如实说明内容来源、AI 与掌握度模型的能力边界，以及你的数据保存在哪里、密钥如何处理。"
      />
      <div className="grid gap-3 md:grid-cols-3">
        {CARDS.map((card) => (
          <div key={card.title} className="cs-card flex flex-col p-4">
            <div className="flex items-start justify-between gap-2">
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] ${card.tile} ${card.tone}`}>
                <card.icon size={18} strokeWidth={1.8} />
              </span>
              <Badge tone="neutral">{card.badge}</Badge>
            </div>
            <h3 className="mt-3 text-[15px] font-semibold text-ink">{card.title}</h3>
            <p className="mt-1.5 flex-1 text-[13px] leading-6 text-ink-mute">{card.summary}</p>
            <Link
              to={card.to}
              className="cs-focus mt-3 inline-flex items-center gap-1 rounded text-[13px] font-medium text-accent hover:underline"
            >
              查看详情 <ArrowRight size={12} />
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}

const GUIDE_STEPS = [
  { icon: GraduationCap, title: '选教材', desc: '大工 / 同济 / 北大三套版本，按章节进入小节' },
  { icon: BookOpen, title: '学小节', desc: '知识卡片、课堂例题、课后练习与跨教材精选' },
  { icon: Compass, title: '做诊断', desc: '10–20 道自适应题，生成高数体检报告' },
  { icon: NotebookPen, title: '补薄弱', desc: '按优先学习清单回到卡片、例题与专项练习' },
]

export function HomeUsageGuide() {
  const [open, setOpen] = useState(false)
  return (
    <section aria-label="使用说明">
      <SectionHeader
        title="使用说明"
        description="四步走完一个学习闭环；完整功能指引可随时打开回看。"
        action={
          <Button variant="secondary" size="sm" onClick={() => setOpen(true)}>
            <Sparkles size={13} /> 完整使用说明
          </Button>
        }
      />
      <div className="cs-card grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
        {GUIDE_STEPS.map((step, index) => (
          <div key={step.title} className="flex items-start gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[9px] border border-line bg-paper-sunken text-ink-mute">
              <step.icon size={16} strokeWidth={1.8} />
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-1.5 text-[14px] font-semibold text-ink">
                <span className="font-mono text-[11px] text-ink-faint">0{index + 1}</span>
                {step.title}
              </span>
              <span className="mt-0.5 block text-[12px] leading-5 text-ink-mute">{step.desc}</span>
            </span>
          </div>
        ))}
      </div>
      <p className="mt-2 text-[12px] text-ink-faint">
        首次访问已自动弹窗展示一次；之后可在
        <Link to="/settings" className="cs-focus mx-1 rounded font-medium text-accent hover:underline">设置</Link>
        中随时回看。
      </p>
      <UsageGuideModal open={open} onClose={() => setOpen(false)} />
    </section>
  )
}
