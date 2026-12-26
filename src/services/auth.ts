export interface AccountUser {
  id: string
  username: string
  display_name: string
  created_at: string
  roles: string[]
  mustChangePassword?: boolean
}

interface AuthResponse { user: Omit<AccountUser, 'roles'> & { roles?: string[] }; roles?: string[] }
const API = '/functions/v1/app/api'
const GUEST_MIGRATION_KEY = 'calculus-studio.guestMigration'
const GUEST_MODE_KEY = 'calculus-studio.guestMode'

let currentUser: AccountUser | null = null
let restorePromise: Promise<AccountUser | null> | null = null

// dataSync 携带全部学习数据与题库引擎，只有真正建立云端会话时才按需加载。
async function dataSyncService() {
  const { dataSync } = await import('./dataSync')
  return dataSync
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API}${path}`, {
    credentials: 'same-origin',
    ...init,
    headers: { 'content-type': 'application/json', ...init?.headers },
  })
  const payload = await response.json().catch(() => null) as (T & { error?: string }) | null
  if (!response.ok) throw Object.assign(new Error(payload?.error ?? `http_${response.status}`), { status: response.status })
  // 静态预览或网关登录页会以 200/HTML 响应接口路径，不能当作有效 JSON 继续使用。
  if (payload == null) throw Object.assign(new Error('invalid_response'), { status: response.status })
  return payload as T
}

function normalize(response: AuthResponse): AccountUser {
  return { ...response.user, roles: response.user.roles ?? response.roles ?? ['open'] }
}

async function establishSession(user: AccountUser) {
  const { buildBackup } = await import('./backup')
  const backup = buildBackup()
  const hasGuestData = Object.keys(backup.learning.studied).length > 0 ||
    Object.keys(backup.practice.attempts).length > 0 || Object.keys(backup.practice.wrong).length > 0 ||
    Object.keys(backup.practice.marked).length > 0 || (backup.randomQuiz?.attempts.length ?? 0) > 0 ||
    Object.keys(backup.randomQuiz?.wrong ?? {}).length > 0 || Object.keys(backup.lab?.labs ?? {}).length > 0
  if (hasGuestData) {
    try { sessionStorage.setItem(GUEST_MIGRATION_KEY, JSON.stringify(backup)) } catch { /* Migration remains optional. */ }
  } else {
    sessionStorage.removeItem(GUEST_MIGRATION_KEY)
  }
  ;(await dataSyncService()).startSession(user.id)
  try { sessionStorage.removeItem(GUEST_MODE_KEY) } catch { /* Storage may be unavailable. */ }
  currentUser = user
}

async function establishAdminSession(user: AccountUser) {
  ;(await dataSyncService()).startSession(user.id)
  try { sessionStorage.removeItem(GUEST_MODE_KEY) } catch { /* Storage may be unavailable. */ }
  currentUser = user
}

function clearLocalSession() {
  currentUser = null
  void import('./dataSync')
    .then(({ dataSync }) => dataSync.endSession())
    .catch(() => { /* 同步模块不可用时本机数据仍在，下次会话重建。 */ })
}

if (typeof window !== 'undefined') {
  window.addEventListener('cs3:auth-expired', () => clearLocalSession())
}

export const auth = {
  getUser: () => currentUser,
  enterGuest() {
    try { sessionStorage.setItem(GUEST_MODE_KEY, '1') } catch { /* Storage may be unavailable. */ }
    clearLocalSession()
  },
  restoreSession(): Promise<AccountUser | null> {
    if (restorePromise) return restorePromise
    try { if (sessionStorage.getItem(GUEST_MODE_KEY) === '1') return Promise.resolve(null) } catch { /* Storage may be unavailable. */ }
    restorePromise = request<{ user: AccountUser }>('/me')
      .then(async response => {
        currentUser = response.user
        ;(await dataSyncService()).startSession(response.user.id)
        return response.user
      })
      .catch((error: unknown) => {
        const status = (error as Error & { status?: number }).status
        if (status === 401) { currentUser = null; return null }
        throw error
      })
      .finally(() => { restorePromise = null })
    return restorePromise
  },
  async login(username: string, password: string) {
    const user = normalize(await request<AuthResponse>('/login', {
      method: 'POST', body: JSON.stringify({ username, password }),
    }))
    await establishSession(user)
    return user
  },
  async adminLogin(username: string, password: string) {
    const user = normalize(await request<AuthResponse>('/admin/login', {
      method: 'POST', body: JSON.stringify({ username, password }),
    }))
    await establishAdminSession(user)
    return user
  },
  async register(username: string, password: string) {
    const response = await request<AuthResponse>('/register', {
      method: 'POST', body: JSON.stringify({ username, password }),
    })
    const user = normalize(response)
    await establishSession(user)
    return user
  },
  async logout() {
    try {
      await request('/logout', { method: 'POST' })
    } catch (error) {
      if ((error as Error & { status?: number }).status !== 401) throw error
    } finally {
      clearLocalSession()
    }
  },
  async changePassword(currentPassword: string, newPassword: string) {
    const response = await request<{ user: AccountUser }>('/me/password', {
      method: 'PUT', body: JSON.stringify({ currentPassword, newPassword }),
    })
    currentUser = {
      ...currentUser,
      ...response.user,
      roles: response.user.roles ?? currentUser?.roles ?? ['open'],
    }
    return currentUser
  },
}

export function pendingGuestBackup(): string | null {
  try { return sessionStorage.getItem(GUEST_MIGRATION_KEY) } catch { return null }
}

export function clearPendingGuestBackup() {
  try { sessionStorage.removeItem(GUEST_MIGRATION_KEY) } catch { /* Storage may be unavailable. */ }
}
