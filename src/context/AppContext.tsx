import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import type { UserPreferences } from '@/types'
import { storage } from '@/services/storage'
import { readLocalPreferences } from '@/services/prefs'
import { auth, type AccountUser } from '@/services/auth'
import { isStaticHosting } from '@/services/runtime'

type DataSyncModule = typeof import('@/services/dataSync')

// 云同步模块持有题库/练习/图谱等全部学习数据和题库引擎，改为首屏之后再加载，
// 避免整包进入首屏静态依赖；本机偏好读写不依赖它。
let dataSyncModule: DataSyncModule | null = null
let prefsChangedBeforeSync = false

function loadDataSync(): Promise<DataSyncModule> {
  return import('@/services/dataSync').then((module) => {
    dataSyncModule = module
    return module
  })
}

function notifyPreferencesChanged() {
  if (dataSyncModule) dataSyncModule.dataSync.preferencesChanged()
  else prefsChangedBeforeSync = true
}

interface Toast {
  id: number
  message: string
}

interface AppContextValue {
  prefs: UserPreferences
  updatePrefs: (patch: Partial<UserPreferences>) => void
  notify: (message: string) => void
  user: AccountUser | null
  authLoading: boolean
  sessionUnconfirmed: boolean
  localMode: boolean
  staticHosting: boolean
  retrySession: () => Promise<void>
  dismissSessionNotice: () => void
  login: (username: string, password: string) => Promise<AccountUser>
  adminLogin: (username: string, password: string) => Promise<AccountUser>
  register: (username: string, password: string) => Promise<AccountUser>
  logout: () => Promise<void>
  changePassword: (currentPassword: string, newPassword: string) => Promise<void>
  refreshUser: () => Promise<void>
}

const DEFAULT_PREFS: UserPreferences = {
  defaultUniversity: null,
  language: 'zh-CN',
  theme: 'light',
}

const AppContext = createContext<AppContextValue | null>(null)

function mergePreferences(stored: Record<string, unknown>): UserPreferences {
  const defaultUniversity = stored.defaultUniversity === 'dlut' || stored.defaultUniversity === 'tongji' ||
    stored.defaultUniversity === 'pku' ? stored.defaultUniversity : null
  return { ...DEFAULT_PREFS, ...stored, defaultUniversity, language: 'zh-CN', theme: 'light' }
}

export function AppProvider({ children, localMode = false, initialAuthPending = false }: { children: ReactNode; localMode?: boolean; initialAuthPending?: boolean }) {
  const [prefs, setPrefs] = useState<UserPreferences>(() => mergePreferences(readLocalPreferences()))
  const staticHosting = isStaticHosting()
  const [user, setUser] = useState<AccountUser | null>(() => auth.getUser())
  const [authLoading, setAuthLoading] = useState(initialAuthPending)
  const [sessionUnconfirmed, setSessionUnconfirmed] = useState(false)
  const [toasts, setToasts] = useState<Toast[]>([])
  const toastId = useRef(0)

  // 首屏渲染后异步恢复会话：authLoading 在恢复期间为 true，
  // 各页面守卫先显示「正在确认」而不是误判为未登录；账号服务不可达只影响云端功能。
  useEffect(() => {
    if (!initialAuthPending) return
    let disposed = false
    auth.restoreSession()
      .then((next) => { if (!disposed) setUser(next) })
      .catch(() => { if (!disposed) setSessionUnconfirmed(true) })
      .finally(() => { if (!disposed) setAuthLoading(false) })
    return () => { disposed = true }
  }, [initialAuthPending])

  useEffect(() => {
    let disposed = false
    void loadDataSync().then((module) => {
      if (disposed) return
      module.dataSync.setPreferencesListener(stored => {
        setPrefs(mergePreferences(stored as unknown as Record<string, unknown>))
      })
      if (prefsChangedBeforeSync) {
        prefsChangedBeforeSync = false
        module.dataSync.preferencesChanged()
      }
    }).catch(() => {
      // 云同步不可用只影响跨设备同步，本机学习不受影响。
    })
    return () => { disposed = true }
  }, [])

  useEffect(() => {
    const expired = () => { setUser(null); setAuthLoading(false) }
    window.addEventListener('cs3:auth-expired', expired)
    return () => window.removeEventListener('cs3:auth-expired', expired)
  }, [])

  const login = useCallback(async (username: string, password: string) => {
    const next = await auth.login(username, password)
    setUser(next)
    return next
  }, [])

  const adminLogin = useCallback(async (username: string, password: string) => {
    const next = await auth.adminLogin(username, password)
    setUser(next)
    return next
  }, [])

  const register = useCallback(async (username: string, password: string) => {
    const next = await auth.register(username, password)
    setUser(next)
    return next
  }, [])

  const logout = useCallback(async () => {
    try {
      await auth.logout()
    } finally {
      setUser(null)
    }
  }, [])

  const changePassword = useCallback(async (currentPassword: string, newPassword: string) => {
    const next = await auth.changePassword(currentPassword, newPassword)
    setUser(next)
  }, [])

  const refreshUser = useCallback(async () => {
    const next = await auth.restoreSession()
    setUser(next)
    setAuthLoading(false)
  }, [])

  const dismissSessionNotice = useCallback(() => setSessionUnconfirmed(false), [])

  const updatePrefs = useCallback((patch: Partial<UserPreferences>) => {
    setPrefs((prev) => {
      const next = { ...prev, ...patch }
      storage.set('prefs', next)
      return next
    })
    notifyPreferencesChanged()
  }, [])

  const notify = useCallback((message: string) => {
    const id = ++toastId.current
    setToasts((prev) => [...prev, { id, message }])
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 2600)
  }, [])

  const retrySession = useCallback(async () => {
    setAuthLoading(true)
    try {
      const next = await auth.restoreSession()
      setUser(next)
      setSessionUnconfirmed(false)
      notify(next ? '云端登录状态已恢复。' : '当前未登录账号，学习记录保存在本机浏览器。')
    } catch {
      notify('仍无法连接账号服务，请检查网络后重试。')
    } finally {
      setAuthLoading(false)
    }
  }, [notify])

  const value = useMemo<AppContextValue>(
    () => ({
      prefs,
      updatePrefs,
      notify,
      user,
      authLoading,
      sessionUnconfirmed,
      localMode,
      staticHosting,
      retrySession,
      dismissSessionNotice,
      login,
      adminLogin,
      register,
      logout,
      changePassword,
      refreshUser,
    }),
    [prefs, updatePrefs, notify, user, authLoading, sessionUnconfirmed, localMode, staticHosting, retrySession, dismissSessionNotice, login, adminLogin, register, logout, changePassword, refreshUser],
  )

  return (
    <AppContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed bottom-6 left-1/2 z-[90] flex -translate-x-1/2 flex-col items-center gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="animate-fade-up rounded-lg border border-brand-800 bg-brand-solid px-4 py-2.5 text-[16px] text-white shadow-pop"
          >
            {t.message}
          </div>
        ))}
      </div>
    </AppContext.Provider>
  )
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}