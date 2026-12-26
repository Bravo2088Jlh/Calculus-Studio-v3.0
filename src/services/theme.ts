import { useSyncExternalStore } from 'react'
import { storage } from '@/services/storage'

export type ThemeMode = 'light' | 'dark'
export type ThemePreference = 'auto' | ThemeMode

const LIGHT_FROM = 7 * 60
const LIGHT_TO = 18 * 60
const PREFERENCE_KEY = 'cs-theme-preference'

export function modeAt(at: Date = new Date()): ThemeMode {
  const minutes = at.getHours() * 60 + at.getMinutes()
  return minutes >= LIGHT_FROM && minutes < LIGHT_TO ? 'light' : 'dark'
}

export function currentMode(): ThemeMode {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

type ModeListener = (mode: ThemeMode) => void
type PreferenceListener = (preference: ThemePreference) => void
const modeListeners = new Set<ModeListener>()
const preferenceListeners = new Set<PreferenceListener>()

export function themePreference(): ThemePreference {
  return storage.getValidated<ThemePreference>(PREFERENCE_KEY, {
    validate: (value) => value === 'auto' || value === 'light' || value === 'dark' ? value : null,
    fallback: 'auto',
  })
}

export function subscribeTheme(fn: ModeListener): () => void {
  modeListeners.add(fn)
  return () => void modeListeners.delete(fn)
}

function subscribePreference(fn: PreferenceListener): () => void {
  preferenceListeners.add(fn)
  return () => void preferenceListeners.delete(fn)
}

export function applyMode(mode: ThemeMode) {
  const root = document.documentElement
  root.classList.toggle('dark', mode === 'dark')
  root.dataset.theme = mode
  for (const fn of modeListeners) fn(mode)
}

export function setThemePreference(preference: ThemePreference) {
  storage.set(PREFERENCE_KEY, preference)
  for (const fn of preferenceListeners) fn(preference)
  applyMode(preference === 'auto' ? modeAt() : preference)
}

/** 到下一个明暗边界（+1s）的毫秒数，定时器因此始终贴着 07:00 / 18:00 对齐。 */
function msToNextBoundary(now = new Date()): number {
  const offsets = [LIGHT_FROM, LIGHT_TO, LIGHT_FROM + 24 * 60]
  const target = offsets
    .map((m) => {
      const t = new Date(now)
      t.setHours(0, m, 1, 0)
      return t.getTime()
    })
    .filter((t) => t > now.getTime())
  return Math.min(...target) - now.getTime()
}

export function startClockTheme(): () => void {
  let timer = 0
  const sync = () => {
    window.clearTimeout(timer)
    const preference = themePreference()
    applyMode(preference === 'auto' ? modeAt() : preference)
    if (preference === 'auto') timer = window.setTimeout(sync, msToNextBoundary())
  }
  const onActive = () => {
    if (document.visibilityState === 'visible') sync()
  }
  const unsubscribe = subscribePreference(sync)
  sync()
  document.addEventListener('visibilitychange', onActive)
  window.addEventListener('focus', onActive)
  return () => {
    window.clearTimeout(timer)
    unsubscribe()
    document.removeEventListener('visibilitychange', onActive)
    window.removeEventListener('focus', onActive)
  }
}

export function useThemeMode(): ThemeMode {
  return useSyncExternalStore(subscribeTheme, currentMode, () => 'light')
}

export function useThemePreference(): ThemePreference {
  return useSyncExternalStore(subscribePreference, themePreference, () => 'auto')
}
