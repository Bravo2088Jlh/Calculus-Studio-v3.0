import { lazy, Suspense, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Maximize2, Minimize2, Plus, Sparkles, Trash2, X } from 'lucide-react'
import { aiStore, referenceLabel, useAi } from '@/services/ai'

// 对话区依赖 aiReference（三套教材/习题/题库的引用快照），首次打开面板时再加载。
const AiChat = lazy(() => import('./AiChat').then(module => ({ default: module.AiChat })))

/**
 * 全局 AI 面板：桌面端右侧抽屉（不遮挡题目、不加遮罩），移动端底部弹层。
 * 常驻 AppLayout，仅切换可见性，因此开关面板不会重挂载页面、也不影响作答与滚动位置。
 */
export function AiPanel() {
  const { panelOpen, panelWide, reference, conversations, activeId, streaming } = useAi()
  const route = useLocation()
  const navigate = useNavigate()
  const onTutorPage = route.pathname.startsWith('/ai-tutor')
  const visible = panelOpen && !onTutorPage

  useEffect(() => {
    if (!visible) return
    const onKey = (e: KeyboardEvent) => {
      // 只响应面板自身的 Escape，避免误关用户在页面其他地方的编辑状态。
      if (e.key === 'Escape') aiStore.closePanel()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [visible])

  useEffect(() => {
    const onHide = () => aiStore.dispose()
    window.addEventListener('pagehide', onHide)
    return () => window.removeEventListener('pagehide', onHide)
  }, [])

  if (!visible) return null

  return (
    <>
      <div
        className="fixed inset-0 z-[70] animate-fade-in bg-brand-950/30 lg:hidden"
        onClick={() => aiStore.closePanel()}
        aria-hidden
      />
      <section
        role="dialog"
        aria-modal="false"
        aria-label="AI 导师面板"
        className={`fixed z-[75] flex flex-col overflow-hidden border-line bg-paper-raised shadow-modal
          inset-x-0 bottom-0 h-[85vh] max-h-[760px] rounded-t-2xl border-t pb-[env(safe-area-inset-bottom)] supports-[height:100dvh]:h-[85dvh]
          max-lg:[@media(max-height:480px)]:!h-[calc(100dvh-8px)]
          lg:inset-x-auto lg:inset-y-0 lg:right-0 lg:h-full lg:max-h-none lg:rounded-none lg:border-l lg:pb-0
          ${panelWide ? 'lg:w-[640px]' : 'lg:w-[420px]'} animate-fade-up lg:animate-slide-in-right`}
      >
        <header className="flex shrink-0 items-center gap-2 border-b border-line px-3 py-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-50 text-accent-solid" aria-hidden>
            <Sparkles size={15} />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-[15.5px] font-semibold leading-tight text-ink">AI 导师</h2>
            <p className="truncate text-[12.5px] text-ink-mute">
              {reference ? referenceLabel(reference) : conversations.length ? '继续之前的对话' : '未引用具体资源'}
              {streaming ? ' · 正在生成…' : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={() => aiStore.newConversation()}
            title="开始新对话"
            aria-label="开始新对话"
            className="cs-focus rounded-md p-1.5 text-ink-mute transition-colors hover:bg-paper-sunken hover:text-ink"
          >
            <Plus size={16} />
          </button>
          {activeId && (
            <button
              type="button"
              onClick={() => aiStore.removeConversation(activeId)}
              title="删除当前对话"
              aria-label="删除当前对话"
              className="cs-focus rounded-md p-1.5 text-ink-mute transition-colors hover:bg-paper-sunken hover:text-danger"
            >
              <Trash2 size={15} />
            </button>
          )}
          <button
            type="button"
            onClick={() => aiStore.togglePanelWide()}
            aria-pressed={panelWide}
            title={panelWide ? '收起面板宽度' : '加宽面板'}
            aria-label={panelWide ? '收起面板宽度' : '加宽面板'}
            className="cs-focus hidden rounded-md p-1.5 text-ink-mute transition-colors hover:bg-paper-sunken hover:text-ink lg:block"
          >
            {panelWide ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
          </button>
          <button
            type="button"
            onClick={() => { aiStore.closePanel(); navigate('/ai-tutor') }}
            title="进入完整 AI 导师页"
            aria-label="进入完整 AI 导师页"
            className="cs-focus rounded-md p-1.5 text-ink-mute transition-colors hover:bg-paper-sunken hover:text-ink"
          >
            <Maximize2 size={15} className="lg:hidden" />
            <Sparkles size={15} className="hidden lg:block" />
          </button>
          <button
            type="button"
            onClick={() => aiStore.closePanel()}
            title="关闭面板（Esc）"
            aria-label="关闭面板"
            className="cs-focus -mr-1 rounded-md p-1.5 text-ink-mute transition-colors hover:bg-paper-sunken hover:text-ink"
          >
            <X size={16} />
          </button>
        </header>
        <div className="min-h-0 flex-1 overflow-hidden">
          <Suspense fallback={<div className="h-full animate-pulse bg-paper-sunken/40" aria-hidden />}>
            <AiChat variant="panel" />
          </Suspense>
        </div>
      </section>
    </>
  )
}
