import { readView, saveView } from '@/utils/pageHistory'
import { Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { CloudOff, RefreshCw, X } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { Sidebar } from '@/components/layout/Sidebar'
import { Header } from '@/components/layout/Header'
import { StorageBanner } from '@/components/layout/StorageBanner'
import { ThemeSwitcher } from '@/components/ui/ThemeSwitcher'
import { FirstVisitGuide } from '@/components/guide/UsageGuide'
import { AiPanel } from '@/components/ai/AiPanel'

export function AppLayout() {
  const { user, authLoading, sessionUnconfirmed, localMode, retrySession, dismissSessionNotice } = useApp()
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const entry = useLocation()
  const navigation = useNavigationType()
  const previousPath = useRef<string>()
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    setMobileNavOpen(false)
  }, [entry.pathname])

  useLayoutEffect(() => {
    const main = mainRef.current
    if (!main) return
    const saved = navigation === 'POP' ? readView<number>(entry, 'scroll') : undefined
    if (navigation === 'POP' || previousPath.current !== entry.pathname) main.scrollTop = saved ?? 0
    const content = main.firstElementChild
    let observer: ResizeObserver | undefined
    if (saved && main.scrollTop < saved && content) {
      observer = new ResizeObserver(() => {
        main.scrollTop = saved
        if (!content.querySelector('[data-route-loading]')) observer?.disconnect()
      })
      observer.observe(content)
    }
    previousPath.current = entry.pathname
    let position = main.scrollTop
    let scrolled = false
    const track = () => {
      if (content?.querySelector('[data-route-loading]')) return
      position = main.scrollTop
      scrolled = true
    }
    const snapshot = () => { track(); saveView(entry, 'scroll', position) }
    main.addEventListener('scroll', track, { passive: true })
    document.addEventListener('click', snapshot, true)
    window.addEventListener('pagehide', snapshot)
    return () => {
      if (scrolled) saveView(entry, 'scroll', position)
      observer?.disconnect()
      main.removeEventListener('scroll', track)
      document.removeEventListener('click', snapshot, true)
      window.removeEventListener('pagehide', snapshot)
    }
  }, [entry, navigation])

  useEffect(() => {
    if (!mobileNavOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileNavOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [mobileNavOpen])

  return (
    <div className="flex h-full overflow-hidden">
      <aside className="hidden w-[232px] shrink-0 border-r border-line lg:block">
        <Sidebar />
      </aside>

      {mobileNavOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            className="absolute inset-0 animate-fade-in bg-brand-950/40 backdrop-blur-[2px]"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden
          />
          <div className="absolute inset-y-0 left-0 w-[280px] animate-slide-in-left border-r border-line shadow-modal">
            <button
              onClick={() => setMobileNavOpen(false)}
              className="cs-focus absolute right-3 top-4 z-10 rounded-lg p-1.5 text-ink-mute hover:bg-paper-sunken hover:text-ink"
              aria-label="关闭导航菜单"
            >
              <X size={18} />
            </button>
            <Sidebar onNavigate={() => setMobileNavOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <Header onMenuClick={() => setMobileNavOpen(true)} />
        {sessionUnconfirmed && !user && !localMode && (
          <div
            role="status"
            className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-2 border-b border-line bg-paper-sunken px-4 py-2.5 text-[14px] text-ink-mute sm:px-6"
          >
            <CloudOff size={15} className="shrink-0" />
            <span className="min-w-0 flex-1 leading-relaxed">
              暂时无法确认云端登录状态，已按访客模式加载本机学习记录，账号同步暂停；网络恢复或登录成功后会自动解除。
            </span>
            <button
              type="button"
              onClick={() => void retrySession()}
              disabled={authLoading}
              className="cs-focus inline-flex shrink-0 items-center gap-1.5 rounded-md border border-line bg-paper-raised px-2.5 py-1 text-[13.5px] font-semibold text-ink transition-colors hover:bg-paper-sunken disabled:opacity-60"
            >
              <RefreshCw size={13} className={authLoading ? 'animate-spin' : undefined} />
              {authLoading ? '正在重试…' : '重试连接'}
            </button>
            <button
              type="button"
              onClick={dismissSessionNotice}
              aria-label="关闭账号状态提示"
              className="cs-focus rounded-md p-1 text-ink-mute transition-colors hover:bg-paper-raised hover:text-ink"
            >
              <X size={14} />
            </button>
          </div>
        )}
        <StorageBanner />
        <main ref={mainRef} className="flex-1 overflow-y-auto">
          <div>
            <Suspense fallback={<p data-route-loading role="status" className="p-6 text-sm text-ink-mute">正在加载页面…</p>}>
              <Outlet key={entry.pathname} />
            </Suspense>
          </div>
        </main>
        <ThemeSwitcher floating />
      </div>
      <FirstVisitGuide />
      <AiPanel />
    </div>
  )
}
