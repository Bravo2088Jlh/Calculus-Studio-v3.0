import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  AlertTriangle, BarChart3, BookOpenCheck, Database, GraduationCap, Loader2, MessageSquare, ScrollText, Send, ShieldCheck,
} from 'lucide-react'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { useApp } from '@/context/AppContext'
import {
  FEEDBACK_CATEGORY_LABELS, feedbackApi, formatDateTime,
  type FeedbackCategory, type FeedbackEntry,
} from '@/services/feedback'

const QUALITY_ITEMS = [
  {
    title: '教材体系整理',
    desc: '三套课程结构按对应教材目录与课件整理，可能存在整理偏差或与课堂进度不一致之处；以教材和课堂讲授为准。',
  },
  {
    title: '程序校验及数学复核',
    desc: '关键公式、例题与习题经过自动化测试、判题回归和数值核验，并在编写过程中做了数学复核；校验覆盖不保证触及全部内容。',
  },
  {
    title: '掌握度模型与 AI 输出',
    desc: '贝叶斯知识追踪的参数是未经真实学生数据校准的工程假设，掌握概率只用于同一口径下的相对参考，不是考试成绩；AI 导师的回答也可能出错，请以教材和教师讲解为准。',
  },
]

function describeFeedbackError(cause: unknown) {
  const status = (cause as Error & { status?: number }).status
  if (status === 401) return '登录状态已过期，请重新登录后再提交。'
  if (status === 429) return '提交过于频繁，请稍后再试。'
  if (status === 400) return '反馈内容不符合要求，请检查后再提交。'
  return '暂时无法连接反馈服务，请稍后重试。'
}

function FeedbackSection() {
  const { user, authLoading, localMode, staticHosting, notify } = useApp()
  const location = useLocation()
  const [category, setCategory] = useState<FeedbackCategory>('content')
  const [content, setContent] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [entries, setEntries] = useState<FeedbackEntry[] | null>(null)
  const [listLoading, setListLoading] = useState(false)
  const [listError, setListError] = useState('')

  const loadMine = useCallback(() => {
    if (!user) {
      setEntries(null)
      return
    }
    setListLoading(true)
    setListError('')
    feedbackApi.mine()
      .then((list) => setEntries(list))
      .catch((cause) => setListError(describeFeedbackError(cause)))
      .finally(() => setListLoading(false))
  }, [user])

  useEffect(() => {
    loadMine()
  }, [loadMine])

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    const cleaned = content.trim()
    if (!cleaned) {
      setError('请先填写反馈内容。')
      return
    }
    if ([...cleaned].length > 2000) {
      setError('反馈内容不能超过 2000 字。')
      return
    }
    setBusy(true)
    try {
      const created = await feedbackApi.submit({ category, content: cleaned, pagePath: location.pathname })
      setEntries((prev) => [created, ...(prev ?? [])])
      setContent('')
      notify('反馈已提交，管理员回复后会显示在下方。')
    } catch (cause) {
      setError(describeFeedbackError(cause))
    } finally {
      setBusy(false)
    }
  }

  return (
    <section>
      <SectionHeader
        title="反馈渠道"
        description="内容纠错、功能建议或使用问题都可以在这里提交；登录后提交，管理员的回复会显示在本页。"
      />
      <div className="cs-card space-y-4 p-4">
        {localMode ? (
          <p className="text-[15px] leading-relaxed text-ink-soft">
            当前打开的是{staticHosting ? 'GitHub Pages 静态版，不连接云端服务与 AI 后端' : '本机桌面版，不连接云端账号'}；在线反馈渠道在{staticHosting ? '完整' : '部署的'}网页版中提供。
          </p>
        ) : authLoading ? (
          <p role="status" className="flex items-center gap-2 text-[15px] text-ink-mute">
            <Loader2 size={15} className="animate-spin" />
            正在确认登录状态…
          </p>
        ) : !user ? (
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-[15px] leading-relaxed text-ink-soft">
              提交反馈需要先登录账号，管理员回复会与反馈一一对应显示在本页。
            </p>
            <Button to="/login" size="sm">去登录</Button>
          </div>
        ) : (
          <>
            <form onSubmit={submit} className="space-y-3.5">
              <div>
                <span className="cs-label">反馈类型</span>
                <div role="radiogroup" aria-label="反馈类型" className="mt-1.5 flex flex-wrap gap-2">
                  {(Object.keys(FEEDBACK_CATEGORY_LABELS) as FeedbackCategory[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      role="radio"
                      aria-checked={category === key}
                      onClick={() => setCategory(key)}
                      className={`cs-focus rounded-lg border px-3 py-1.5 text-[14px] font-medium transition-colors ${
                        category === key
                          ? 'border-accent bg-brand-50 text-brand-700'
                          : 'border-line bg-paper-raised text-ink-soft hover:border-line-strong'
                      }`}
                    >
                      {FEEDBACK_CATEGORY_LABELS[key]}
                    </button>
                  ))}
                </div>
              </div>
              <label className="block">
                <span className="cs-label">反馈内容</span>
                <textarea
                  className="cs-input min-h-[110px] resize-y"
                  placeholder="请尽量写明所在教材、章节与题号，或描述问题的复现步骤。"
                  value={content}
                  onChange={(event) => setContent(event.target.value)}
                  maxLength={2000}
                />
              </label>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-[13px] text-ink-mute">已输入 {[...content.trim()].length} / 2000 字</span>
                <Button type="submit" size="sm" loading={busy} className="gap-1.5">
                  {!busy && <Send size={14} />}
                  提交反馈
                </Button>
              </div>
              {error && <p role="alert" className="text-[14px] text-danger">{error}</p>}
            </form>

            <div className="border-t border-line pt-3.5">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <span className="text-[14px] font-semibold text-ink">我的反馈</span>
                <button
                  type="button"
                  onClick={loadMine}
                  className="cs-focus rounded text-[13px] text-ink-mute hover:text-ink"
                >
                  刷新
                </button>
              </div>
              {listLoading && entries == null ? (
                <p role="status" className="flex items-center gap-2 text-[14px] text-ink-mute">
                  <Loader2 size={14} className="animate-spin" />
                  正在加载…
                </p>
              ) : listError ? (
                <p role="alert" className="text-[14px] text-danger">{listError}</p>
              ) : entries == null || entries.length === 0 ? (
                <p className="text-[14px] text-ink-mute">还没有提交过反馈。</p>
              ) : (
                <ul className="space-y-2.5">
                  {entries.map((item) => (
                    <li key={item.id} className="rounded-lg border border-line bg-paper-raised p-3">
                      <div className="flex flex-wrap items-center gap-2 text-[13px] text-ink-mute">
                        <Badge tone="info">{FEEDBACK_CATEGORY_LABELS[item.category]}</Badge>
                        {item.status === 'replied' ? (
                          <Badge tone="success">已回复</Badge>
                        ) : (
                          <Badge tone="warning">待回复</Badge>
                        )}
                        <span>{formatDateTime(item.createdAt)}</span>
                      </div>
                      <p className="mt-1.5 whitespace-pre-wrap text-[14px] leading-relaxed text-ink-soft">{item.content}</p>
                      {item.status === 'replied' && item.reply && (
                        <div className="mt-2 rounded-md border-l-2 border-accent bg-paper-sunken px-3 py-2">
                          <div className="flex items-center gap-1.5 text-[13px] text-ink-mute">
                            <MessageSquare size={13} />
                            {item.repliedByName || '管理员'} 回复 · {formatDateTime(item.repliedAt)}
                          </div>
                          <p className="mt-1 whitespace-pre-wrap text-[14px] leading-relaxed text-ink">{item.reply}</p>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>
        )}
        <p className="border-t border-line pt-3 text-[13px] leading-relaxed text-ink-mute">
          核对后会以新版本修订题目并保留历史作答记录；你也可以在{' '}
          <Link to="/settings" className="cs-focus rounded font-medium text-accent hover:underline">设置</Link>
          {' '}中导出学习档案备份，避免数据丢失。
        </p>
      </div>
    </section>
  )
}

export default function About() {
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' })
  }, [hash])

  return (
    <PageContainer className="animate-fade-up space-y-6">
      <PageHeader
        title="关于本站"
        badge={<Badge tone="info">内容质量与使用声明</Badge>}
        description="了解三套教材体系的整理方式、程序校验与数学复核的范围，以及如何提交反馈。"
      />

      <section>
        <SectionHeader title="平台定位" />
        <div className="cs-card space-y-3 p-4 text-[15px] leading-relaxed text-ink-soft">
          <p>
            Calculus Studio 是一个面向高等数学学习的本地化学习平台，内置大连理工、同济、北大三套独立教材体系，
            提供知识卡片、课堂例题、课后练习、跨教材精选、随机化题库、知识诊断、数学实验室、引导解题与公式速查等资源。
          </p>
          <p>
            全部教学功能无需登录即可使用，学习记录保存在本机浏览器；登录仅用于云端同步、账户管理，以及自行配置模型服务（BYOK）后使用 AI 导师。
          </p>
        </div>
      </section>

      <section id="source" className="scroll-mt-24">
        <SectionHeader title="内容来源与制作方式" />
        <div className="cs-card space-y-2.5 p-4 text-[15px] leading-relaxed text-ink-soft">
          <p className="flex gap-2.5">
            <BookOpenCheck size={18} className="mt-0.5 shrink-0 text-accent" />
            <span>章节结构与知识点依据对应教材目录、课程课件整理；例题与习题参考课件例题、教材课后习题及考研真题风格改写，并在题目与卡片中保留来源标注。</span>
          </p>
          <p className="flex gap-2.5">
            <ShieldCheck size={18} className="mt-0.5 shrink-0 text-accent" />
            <span>数学内容经过程序校验（判题回归、数值核验与自动化测试）和编写过程中的数学复核；公式渲染采用本地 KaTeX。</span>
          </p>
          <p className="flex gap-2.5">
            <GraduationCap size={18} className="mt-0.5 shrink-0 text-accent" />
            <span>本平台为学习辅助工具，未获得任何院校、教材出版方或教师的官方授权或背书，也不代任何课程的成绩评定。</span>
          </p>
        </div>
      </section>

      <section id="quality" className="scroll-mt-24">
        <SectionHeader title="内容质量声明" description="以下声明同样适用于习题中心、随机化题库、知识卡片、公式速查、知识诊断与 AI 导师的生成内容。" />
        <ul className="grid gap-3 lg:grid-cols-2">
          {QUALITY_ITEMS.map((item) => (
            <li key={item.title} className="cs-card flex gap-3 p-4">
              <AlertTriangle size={17} className="mt-0.5 shrink-0 text-warning" />
              <div>
                <div className="text-[15px] font-semibold text-ink">{item.title}</div>
                <p className="mt-1 text-[14px] leading-relaxed text-ink-mute">{item.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="privacy" className="scroll-mt-24">
        <SectionHeader title="学习数据与隐私" />
        <div className="cs-card space-y-2.5 p-4 text-[15px] leading-relaxed text-ink-soft">
          <p className="flex gap-2.5">
            <Database size={18} className="mt-0.5 shrink-0 text-accent" />
            <span>学习记录默认保存在本机浏览器；登录后同步到云端账户并按账号隔离，游客注册后可选择将本机记录合并到账户，不会自动覆盖任何一方数据。</span>
          </p>
          <p className="flex gap-2.5">
            <BarChart3 size={18} className="mt-0.5 shrink-0 text-accent" />
            <span>习题统计区分已完成题数、累计作答次数、首次正确率与重复练习正确率；主观自评的完成记录不计入客观正确率。</span>
          </p>
          <p className="flex gap-2.5">
            <ScrollText size={18} className="mt-0.5 shrink-0 text-accent" />
            <span>AI 导师只在用户自行配置模型服务与密钥后调用。密钥经 HTTPS 提交后由服务端加密保存，页面只回显尾号；生产环境加密链路已通过合成密钥验收，未配置真实模型密钥前不会发起模型调用。管理后台权限仅用于平台运维，不改变教学内容。</span>
          </p>
        </div>
      </section>

      <FeedbackSection />
    </PageContainer>
  )
}
