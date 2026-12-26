const API = '/functions/v1/app/api'

export interface AdminUser {
  id: string
  username: string
  displayName: string
  status: 'active' | 'banned'
  createdAt: string
  mustChangePassword: boolean
  roles: string[]
  lastLoginAt: string | null
}

export interface AdminOverview {
  totalUsers: number
  bannedUsers: number
  activeUsers7d: number
  newUsers7d: number
  newUsers30d: number
  administratorCount: number
  pendingPasswordChanges: number
  registrations: { date: string; count: number }[]
  generatedAt: string
}

export interface AdminUserPage {
  users: AdminUser[]
  total: number
  page: number
  pageSize: number
  counts: { all: number; active: number; banned: number; administrators: number }
}

export interface AuditEntry {
  id: string
  action: string
  targetType: string
  targetId: string
  payload: Record<string, unknown>
  createdAt: string
  actor: { id: string; username: string; displayName: string } | null
}

export interface AdminAuthorizations {
  administrators: AdminUser[]
  history: AuditEntry[]
}

export interface UserFilters {
  query: string
  status: 'all' | 'active' | 'banned'
  page: number
  pageSize: number
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API}${path}`, {
    credentials: 'same-origin',
    ...init,
    headers: { 'content-type': 'application/json', ...init?.headers },
  })
  const payload = await response.json().catch(() => null) as (T & { error?: string }) | null
  if (!response.ok) throw Object.assign(new Error(payload?.error ?? `http_${response.status}`), { status: response.status })
  if (payload == null) throw Object.assign(new Error('invalid_response'), { status: response.status })
  return payload as T
}

export function isAdminUser(user: { roles: string[] } | null | undefined) {
  return Boolean(user?.roles.some((role) => role === 'admin' || role === 'platform_owner'))
}

export function isPlatformOwner(user: { roles: string[] } | null | undefined) {
  return Boolean(user?.roles.includes('platform_owner'))
}

export const adminApi = {
  overview: () => request<AdminOverview>('/admin/overview'),
  users: (filters: UserFilters) => {
    const params = new URLSearchParams({
      query: filters.query,
      status: filters.status,
      page: String(filters.page),
      pageSize: String(filters.pageSize),
    })
    return request<AdminUserPage>(`/admin/users?${params}`)
  },
  setUserStatus: (id: string, ban: boolean, reason: string) => request<AdminUser>(
    `/admin/users/${id}/${ban ? 'ban' : 'unban'}`,
    { method: 'POST', body: JSON.stringify({ reason }) },
  ),
  deleteUser: (id: string, reason: string) => request<{ deleted: true }>(
    `/admin/users/${id}`,
    { method: 'DELETE', body: JSON.stringify({ reason }) },
  ),
  grantAdmin: (id: string, reason: string) => request<AdminUser>(
    `/admin/users/${id}/admin`,
    { method: 'POST', body: JSON.stringify({ reason }) },
  ),
  revokeAdmin: (id: string, reason: string) => request<AdminUser>(
    `/admin/users/${id}/admin`,
    { method: 'DELETE', body: JSON.stringify({ reason }) },
  ),
  authorizations: () => request<AdminAuthorizations>('/admin/authorizations'),
  audit: () => request<{ entries: AuditEntry[] }>('/admin/audit'),
}

export function errorStatus(error: unknown) {
  return (error as Error & { status?: number }).status
}

export function errorMessage(error: unknown) {
  const code = (error as Error).message
  const status = errorStatus(error)
  if (status === 401) return '会话已过期，请重新登录管理员入口。'
  if (status === 403) {
    if (code === 'admin_required' || code === 'owner_required') return '当前账号没有执行此操作的权限。'
    if (code === 'owner_protected') return '平台所有者权限受保护，不能被修改。'
    if (code === 'admin_protected') return '管理员之间不能互相操作，只有平台所有者可以处理管理员账号。'
    if (code === 'self_protected') return '不能对当前登录账号执行此操作。'
    return '没有权限执行此操作。'
  }
  if (status === 429) return '操作过于频繁，请稍后再试。'
  if (status === 400) return '提交内容不符合要求，请检查后重试。'
  if (code === 'already_admin') return '该用户已经是管理员。'
  if (code === 'not_admin') return '该用户当前不是管理员。'
  if (code === 'user_already_banned') return '该用户已被封禁。'
  if (code === 'user_already_active') return '该用户当前状态正常。'
  if (code === 'user_not_active') return '请先恢复该账号，再授予管理员权限。'
  if (code === 'user_not_banned') return '只能删除已封禁的账号。'
  if (code === 'user_owns_classes') return '该账号仍拥有班级，请先移交或删除班级后再删除账号。'
  if (code === 'user_has_teaching_responsibility') return '该账号仍有教师身份、教学任务或成绩记录，请先处理教学关联后再删除账号。'
  if (code === 'not_found') return '目标用户不存在或已被移除。'
  if (code === 'already_replied') return '这条反馈已经回复过了，请刷新列表。'
  if (status === 409) return '操作与当前状态冲突，请刷新后重试。'
  return '操作未完成，请稍后重试。'
}

export function formatTime(value: string | null | undefined) {
  if (!value) return '—'
  const time = new Date(value)
  return Number.isNaN(time.getTime()) ? '—' : time.toLocaleString('zh-CN', { hour12: false })
}

export function roleLabels(roles: string[]) {
  const labels: string[] = []
  if (roles.includes('platform_owner')) labels.push('平台所有者')
  if (roles.includes('admin')) labels.push('管理员')
  if (roles.includes('teacher')) labels.push('教师')
  if (roles.includes('student')) labels.push('学生')
  if (labels.length === 0) labels.push('普通用户')
  return labels
}