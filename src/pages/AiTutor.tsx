import { lazy, Suspense, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MessageSquarePlus, Settings2, Sparkles, Trash2 } from 'lucide-react'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { aiStore, useAi } from '@/services/ai'
import { useApp } from '@/context/AppContext'

// 聊天与资源选择器会拉起全站引用语料，改为页面框架渲染后再加载。
const AiChat = lazy(() => import('@/components/ai/AiChat').then(module => ({ default: module.AiChat })))
const AiResourcePicker = lazy(() => import('@/components/ai/AiResourcePicker').then(module => ({ default: module.AiResourcePicker })))

function ConversationList() {
  const { conversations, activeId } = useAi()
  if (conversations.length === 0) {
    return <EmptyState compact icon={Sparkles} title="还没有对话" description="在任意题目或卡片旁点 AI 图标，或直接在下方提问。" />
  }
  return (
    <ul className="space-y-1.5">
      {conversations.map((conversation) => (
        <li key={conversation.id}>
          <div
            className={`flex items-center gap-1.5 rounded-lg border px-2 py-1.5 transition-colors ${
              conversation.id === activeId ? 'border-accent/40 bg-accent-50' : 'border-line bg-paper-raised hover:bg-paper-sunken/60'
            }`}
          >
            <button
              type="button"
              onClick={() => aiStore.selectConversation(conversation.id)}
              className="cs-focus min-w-0 flex-1 rounded text-left"
              aria-current={conversation.id === activeId}
            >
              <span className="block truncate text-[14px] font-medium text-ink">{conversation.title}</span>
              <span className="block text-[12px] text-ink-mute">
                {conversation.messages.length} 条消息 · {new Date(conversation.updatedAt).toLocaleDateString('zh-CN')}
              </span>
            </button>
            <button
              type="button"
              onClick={() => aiStore.removeConversation(conversation.id)}
              aria-label={`删除对话「${conversation.title}」`}
              className="cs-focus rounded p-1 text-ink-mute transition-colors hover:text-danger"
            >
              <Trash2 size={13} />
            </button>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default function AiTutor() {
  const { byok, conversations, needsLogin, hosted } = useAi()
  const { staticHosting } = useApp()

  useEffect(() => {
    void aiStore.probe()
    return () => aiStore.dispose()
  }, [])

  return (
    <PageContainer wide>
      <PageHeader
        eyebrow="AI 导师"
        title="AI 导师"
        description="使用你自己的模型服务与 API Key（BYOK）。费用在你的服务商账号结算，本站不代付；对话只保存在本机，不同步到云端。"
        badge={!hosted ? <Badge tone="neutral">{staticHosting ? '静态版暂不可用' : '离线版暂不可用'}</Badge> : byok?.configured ? <Badge tone="success">已配置 {byok.connections.length} 家服务商</Badge> : <Badge tone="warning">未配置模型服务</Badge>}
        action={
          <>
            <Button variant="secondary" size="sm" onClick={() => aiStore.newConversation()}>
              <MessageSquarePlus size={14} /> 新对话
            </Button>
            <Button variant="ghost" size="sm" to="/settings#ai">
              <Settings2 size={14} /> 模型与密钥设置
            </Button>
          </>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="flex min-h-[480px] flex-col overflow-hidden rounded-[12px] border border-line bg-paper-raised shadow-card lg:h-[calc(100vh-190px)]">
          <Suspense fallback={<div className="h-full min-h-[480px] animate-pulse bg-paper-sunken/40" aria-hidden />}>
            <AiChat variant="page" />
          </Suspense>
        </div>

        <aside className="space-y-4">
          <div className="rounded-[10px] border border-line bg-paper-raised p-3.5">
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-[14px] font-semibold text-ink">对话历史</p>
              {conversations.length > 0 && (
                <button
                  type="button"
                  onClick={() => aiStore.clearAll()}
                  className="cs-focus rounded px-1.5 py-0.5 text-[12.5px] text-ink-mute transition-colors hover:bg-paper-sunken hover:text-danger"
                >
                  全部清空
                </button>
              )}
            </div>
            <ConversationList />
          </div>

          <Suspense fallback={<div className="h-40 animate-pulse rounded-[10px] border border-line bg-paper-raised" aria-hidden />}>
            <AiResourcePicker />
          </Suspense>

          <div className="rounded-[10px] border border-line bg-paper-sunken/50 p-3.5 text-[12.5px] leading-relaxed text-ink-mute">
            <p className="mb-1 font-semibold text-ink-soft">用量与隐私</p>
            {byok
              ? <>
                  <p>今日调用 {byok.usage.calls}/{byok.usage.limit} 次，单次输入 ≤ {byok.limits.inputChars} 字，同时最多 2 条流式回答。</p>
                  <p className="mt-1">密钥经服务端 AES-GCM 加密保存，浏览器只回显尾号；管理员无法查看。</p>
                </>
              : <p>{needsLogin ? '登录后才能保存模型配置。' : hosted ? '正在读取模型服务状态…' : (staticHosting ? 'GitHub Pages 静态版不提供云端 AI 服务。' : '本机桌面版不提供云端 AI 服务。')}</p>}
            <p className="mt-1">
              <Link to="/settings#ai" className="text-accent-solid hover:underline">前往设置</Link>
              {' '}可随时更换或彻底删除密钥。
            </p>
            <p className="mt-1 text-ink-faint">AI 生成的题目不会进入官方题库，也不计入客观掌握度统计。</p>
          </div>
        </aside>
      </div>
    </PageContainer>
  )
}
