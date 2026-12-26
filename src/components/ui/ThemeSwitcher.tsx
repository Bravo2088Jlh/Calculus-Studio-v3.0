import { Monitor, Moon, Sun } from 'lucide-react'
import { setThemePreference, useThemeMode, useThemePreference, type ThemePreference } from '@/services/theme'

const OPTIONS: { value: ThemePreference; label: string; icon: typeof Sun }[] = [
  { value: 'auto', label: '自动', icon: Monitor },
  { value: 'light', label: '浅色', icon: Sun },
  { value: 'dark', label: '深色', icon: Moon },
]

export function ThemeSwitcher({ compact = false, floating = false }: { compact?: boolean; floating?: boolean }) {
  const preference = useThemePreference()
  const mode = useThemeMode()

  return (
    <div
      role="group"
      aria-label="界面主题"
      title={`主题：${OPTIONS.find((option) => option.value === preference)?.label}${preference === 'auto' ? ` · 当前${mode === 'light' ? '浅色' : '深色'}` : ''}`}
      className={`inline-flex items-center gap-0.5 rounded-full border border-line bg-paper-raised/95 p-1 shadow-pop backdrop-blur ${
        floating ? 'fixed bottom-4 right-4 z-50 hidden lg:inline-flex' : ''
      }`}
    >
      {OPTIONS.map((option) => {
        const active = preference === option.value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            aria-label={option.label}
            onClick={() => setThemePreference(option.value)}
            className={`cs-focus inline-flex h-8 items-center justify-center gap-1.5 rounded-full px-2.5 text-[13px] font-medium transition-colors ${
              active ? 'bg-brand-solid text-white' : 'text-ink-mute hover:bg-paper-sunken hover:text-ink'
            }`}
          >
            <option.icon size={14} strokeWidth={1.8} />
            <span className={compact ? 'sr-only' : ''}>{option.label}</span>
          </button>
        )
      })}
    </div>
  )
}
