import { NavLink } from 'react-router-dom'
import { HardDrive } from 'lucide-react'
import { NAV_GROUPS, NAV_ITEMS } from '@/config/navigation'
import { prefetchRoute } from '@/routes'
import { useApp } from '@/context/AppContext'
import { Badge } from '@/components/ui/Badge'
import { ThemeSwitcher } from '@/components/ui/ThemeSwitcher'

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { user, localMode, staticHosting } = useApp()

  return (
    <div className="cs-sidebar flex h-full flex-col bg-paper-raised">
      <div className="flex items-center gap-2.5 px-4 pb-4 pt-4">
        <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-brand-solid font-serif text-[22px] italic leading-none text-white">
          ∫
          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full border-2 border-paper-raised bg-accent" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[17px] font-semibold tracking-[-0.01em] text-brand">
            Calculus Studio
          </span>
          <span className="block text-[12px] text-ink-mute">高等数学学习平台</span>
        </span>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-4">
        {NAV_GROUPS.map((group) => (
          <div key={group.key} className="mb-3">
            <div className="cs-eyebrow mb-1.5 px-2.5">{group.label}</div>
            <ul className="space-y-0.5">
              {NAV_ITEMS.filter((n) => n.group === group.key && !n.hidden).map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    onClick={onNavigate}
                    onMouseEnter={() => prefetchRoute(item.path)}
                    onFocus={() => prefetchRoute(item.path)}
                    onPointerDown={() => prefetchRoute(item.path)}
                    className={({ isActive }) =>
                      `cs-focus group flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[14.5px] transition-colors duration-150 ${
                        isActive
                          ? 'cs-nav-active bg-brand-50 font-semibold text-brand'
                          : 'font-medium text-ink-soft hover:bg-paper-sunken hover:text-ink'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <item.icon
                          size={17}
                          strokeWidth={isActive ? 2 : 1.75}
                          className={isActive ? 'text-accent' : 'text-ink-mute group-hover:text-ink-soft'}
                        />
                        <span className="flex-1 truncate">{item.label}</span>
                        {item.preview && <Badge tone="warning">预览</Badge>}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-line p-3">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 px-2 lg:hidden">
          <span className="text-[12px] font-medium text-ink-faint">界面主题</span>
          <ThemeSwitcher />
        </div>
        <div className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-[13px] text-ink-mute">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-paper-sunken">
            <HardDrive size={15} />
          </span>
          <span className="min-w-0">
            <span className="block font-medium text-ink-soft">{localMode ? (staticHosting ? 'GitHub Pages 静态版' : '本机离线版') : user ? user.display_name : '未登录 · 访客模式'}</span>
            <span className="block text-[12px] text-ink-faint">{localMode ? (staticHosting ? '学习记录保存在本机' : '账号同步需使用网页版') : user ? `已登录 · ${user.username}` : '学习记录保存在本机'}</span>
          </span>
        </div>
      </div>
    </div>
  )
}