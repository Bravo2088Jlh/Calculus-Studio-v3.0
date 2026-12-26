import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Bell, BellOff, LineChart, Menu, Settings, UserRound } from 'lucide-react'
import { findNav } from '@/config/navigation'
import { prefetchRoute } from '@/routes'
import { useApp } from '@/context/AppContext'
import { getUniversity } from '@/data/universities'
import { SearchBar } from '@/components/ui/SearchBar'

export function Header({ onMenuClick }: { onMenuClick: () => void }) {
  const { user, localMode, staticHosting } = useApp()
  const { pathname } = useLocation()
  const nav = findNav(pathname)
  const uniMatch = pathname.match(/^\/universities\/([^/]+)/)
  const uni = uniMatch ? getUniversity(uniMatch[1]) : undefined
  const [bellOpen, setBellOpen] = useState(false)
  const bellRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!bellOpen) return
    const onClick = (e: MouseEvent) => {
      if (bellRef.current && !bellRef.current.contains(e.target as Node)) setBellOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [bellOpen])

  const title = uni ? uni.name : nav?.label ?? '页面不存在'
  const subtitle = uni ? '教材版本体系' : nav?.description ?? ''

  return (
    <header className="cs-topbar sticky top-0 z-40 flex h-14 shrink-0 items-center gap-3 border-b border-line bg-paper-raised/85 px-4 backdrop-blur-md sm:px-6">
      <button
        onClick={onMenuClick}
        className="cs-focus -ml-1 rounded-lg p-2 text-ink-soft transition-colors hover:bg-paper-sunken lg:hidden"
        aria-label="打开导航菜单"
      >
        <Menu size={19} />
      </button>

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <h1 className="truncate text-[14px] font-semibold text-ink-soft">{title}</h1>
          {subtitle && <span className="hidden truncate text-[12px] text-ink-faint xl:block">{subtitle}</span>}
        </div>
      </div>

      <div className="hidden flex-1 justify-center md:flex">
        <SearchBar />
      </div>

      <div className="flex items-center gap-1.5">
        <div className="md:hidden">
          <SearchBar compact />
        </div>
        <div className="relative" ref={bellRef}>
          <button
            onClick={() => setBellOpen((v) => !v)}
            className="cs-focus rounded-lg p-2 text-ink-soft transition-colors hover:bg-paper-sunken"
            aria-label="通知"
            aria-expanded={bellOpen}
          >
            <Bell size={18} />
          </button>
          {bellOpen && (
            <div className="fixed left-3 right-3 top-[60px] z-50 w-auto animate-scale-in overflow-hidden rounded-xl border border-line bg-paper-raised shadow-pop sm:absolute sm:left-auto sm:right-0 sm:top-[calc(100%+8px)] sm:w-72">
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <span className="text-[15px] font-semibold text-ink">通知</span>
                <span className="text-[13px] text-ink-faint">0 条未读</span>
              </div>
              <div className="flex flex-col items-center px-4 py-8 text-center">
                <BellOff size={20} className="text-ink-faint" />
                <p className="mt-2.5 text-[15px] font-medium text-ink-soft">暂无通知</p>
                <p className="mt-1 text-[14px] text-ink-mute">课程更新与学习提醒将在后续版本上线</p>
              </div>
            </div>
          )}
        </div>
        <Link
          to="/my-learning"
          onMouseEnter={() => prefetchRoute('/my-learning')}
          onFocus={() => prefetchRoute('/my-learning')}
          className="cs-focus rounded-lg p-2 text-ink-soft transition-colors hover:bg-paper-sunken"
          aria-label="我的学习"
        >
          <LineChart size={18} />
        </Link>
        <Link
          to={user ? '/account' : '/login'}
          onMouseEnter={() => prefetchRoute(user ? '/account' : '/login')}
          onFocus={() => prefetchRoute(user ? '/account' : '/login')}
          className="cs-focus rounded-lg p-2 text-ink-soft transition-colors hover:bg-paper-sunken"
          aria-label={localMode ? (staticHosting ? '静态版账号说明' : '本机版账号说明') : user ? '个人中心' : '登录或注册'}
          title={localMode ? (staticHosting ? '静态版不连接云端账号' : '本机版不连接云端账号') : user ? `个人中心 · ${user.username}` : '登录或注册'}
        >
          <UserRound size={18} />
        </Link>
        <Link
          to="/settings"
          onMouseEnter={() => prefetchRoute('/settings')}
          onFocus={() => prefetchRoute('/settings')}
          className="cs-focus rounded-lg p-2 text-ink-soft transition-colors hover:bg-paper-sunken"
          aria-label="设置"
        >
          <Settings size={18} />
        </Link>
      </div>
    </header>
  )
}