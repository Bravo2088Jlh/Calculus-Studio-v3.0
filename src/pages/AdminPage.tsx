import { useCallback, useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import {
  AlertCircle, Ban, ChevronLeft, ChevronRight, Home, KeyRound, LayoutDashboard, Lock, LogOut,
  MessageSquare, RefreshCw, ScrollText, Search, Send, ShieldCheck, Trash2, TrendingUp, UserPlus, Users, X,
} from 'lucide-react'
import { useApp } from '@/context/AppContext'
import type { AccountUser } from '@/services/auth'
import {
  adminApi, errorMessage, errorStatus, formatTime, isAdminUser, isPlatformOwner, roleLabels,
  type AdminOverview, type AdminUser, type AdminUserPage, type AdminAuthorizations,
  type AuditEntry, type UserFilters,
} from '@/services/admin'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import {
  FEEDBACK_CATEGORY_LABELS, feedbackApi,
  type AdminFeedbackPage,
} from '@/services/feedback'

const TABS = [
  { key: 'overview', label: '数据总览', icon: LayoutDashboard },
  { key: 'feedback', label: '消息', icon: MessageSquare },
  { key: 'users', label: '用户管理', icon: Users },
  { key: 'banned', label: '已封禁用户', icon: Ban },
  { key: 'authorizations', label: '管理员授权', icon: ShieldCheck },
  { key: 'audit', label: '操作日志', icon: ScrollText },
] as const

type TabKey = (typeof TABS)[number]['key']
type PendingAction = { kind: 'ban' | 'unban' | 'delete' | 'grant' | 'revoke'; target: AdminUser }

export default function AdminPage() {
  const { user, authLoading } = useApp()
  if (authLoading) return <main className="flex min-h-full items-center justify-center bg-paper"><p role="status" className="text-ink-mute">正在确认管理员会话…</p></main>
  if (!user) return <Navigate to="/admin/login" replace />
  if (!isAdminUser(user)) return <AdminDenied user={user} />
  if (user.mustChangePassword) return (
    <AdminShell user={user}>
      <ForcedPasswordChange />
    </AdminShell>
  )
  return <AdminConsole user={user} />
}

function AdminConsole({ user }: { user: AccountUser }) {
  const [tab, setTab] = useState<TabKey>('overview')
  const [expired, setExpired] = useState(false)
  const expire = useCallback(() => setExpired(true), [])
  if (expired) return <Navigate to="/admin/login" replace state={{ expired: true }} />

  return (
    <AdminShell user={user} tab={tab} onTab={setTab}>
      {tab === 'overview' && <OverviewPanel onExpired={expire} />}
      {tab === 'feedback' && <FeedbackPanel onExpired={expire} />}
      {tab === 'users' && <UsersPanel key="active" user={user} status="active" onExpired={expire} />}
      {tab === 'banned' && <UsersPanel key="banned" user={user} status="banned" onExpired={expire} />}
      {tab === 'authorizations' && <AuthorizationsPanel onExpired={expire} onGoUsers={() => setTab('users')} />}
      {tab === 'audit' && <AuditPanel onExpired={expire} />}
    </AdminShell>
  )
}

function AdminShell({
  user, tab, onTab, children,
}: {
  user: AccountUser
  tab?: TabKey
  onTab?: (tab: TabKey) => void
  children: ReactNode
}) {
  const { logout, notify } = useApp()
  const navigate = useNavigate()
  const [loggingOut, setLoggingOut] = useState(false)
  const owner = isPlatformOwner(user)

  const signOut = async () => {
    setLoggingOut(true)
    try {
      await logout()
    } catch {
      notify('退出结果未确认，请检查网络后重试')
    } finally {
      setLoggingOut(false)
      navigate('/admin/login', { replace: true })
    }
  }

  return (
    <div className="flex min-h-full flex-col bg-paper">
      <header className="border-b border-line bg-paper-raised">
        <div className="mx-auto flex max-w-[1200px] items-center gap-3 px-4 py-3 sm:px-6">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-solid text-white"><ShieldCheck size={19} /></div>
          <div className="min-w-0 flex-1">
            <div className="cs-eyebrow">CALCULUS STUDIO 3.0</div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[17px] font-semibold text-brand">
              管理后台
              <Badge tone={owner ? 'brand' : 'info'} className="shrink-0 whitespace-nowrap">{owner ? '平台所有者' : '管理员'}</Badge>
            </div>
          </div>
          <div className="hidden text-right sm:block">
            <div className="text-[14px] font-medium text-ink">{user.display_name || user.username}</div>
            <div className="text-[12px] text-ink-faint">@{user.username}</div>
          </div>
          <Button to="/" size="sm" variant="ghost">
            <Home size={14} /> 退回学习
          </Button>
          <Button size="sm" variant="secondary" loading={loggingOut} onClick={() => void signOut()}>
            {!loggingOut && <LogOut size={14} />} 退出
          </Button>
        </div>
        {tab && onTab && (
          <nav aria-label="管理后台模块" className="border-t border-line">
            <div className="mx-auto flex max-w-[1200px] gap-1 overflow-x-auto px-2 sm:px-4">
              {TABS.map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => onTab(key)}
                  aria-current={tab === key ? 'page' : undefined}
                  className={`cs-focus inline-flex h-11 shrink-0 items-center gap-1.5 border-b-2 px-3 text-[14px] font-medium transition-colors ${
                    tab === key
                      ? 'border-accent text-brand'
                      : 'border-transparent text-ink-mute hover:text-ink'
                  }`}
                >
                  <Icon size={15} /> {label}
                </button>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-5 sm:px-6 sm:py-6">
        {children}
      </main>
      <footer className="border-t border-line py-3 text-center text-[12px] text-ink-faint">
        所有管理操作均在服务端校验权限，并写入审计日志。
      </footer>
    </div>
  )
}

function AdminDenied({ user }: { user: AccountUser }) {
  const { logout } = useApp()
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)

  const switchAccount = async () => {
    setBusy(true)
    try { await logout() } catch { /* Local session is cleared even when the request fails. */ }
    navigate('/admin/login', { replace: true })
  }

  return (
    <main className="flex min-h-full items-center justify-center bg-paper px-4 py-10">
      <section className="cs-card w-full max-w-[460px] space-y-4 p-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-warning-soft text-warning"><Lock size={22} /></div>
        <div>
          <h1 className="text-[24px] font-semibold text-brand">没有管理员权限</h1>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-mute">
            当前账号 <span className="font-medium text-ink">{user.username}</span> 不是管理员。普通用户无法通过此页面提升权限。
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button to="/" variant="secondary">返回学习首页</Button>
          <Button loading={busy} onClick={() => void switchAccount()}>切换管理员账号</Button>
        </div>
      </section>
    </main>
  )
}

function ForcedPasswordChange() {
  const { changePassword, notify } = useApp()
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    if (newPassword !== confirmation) { setError('两次输入的新密码不一致。'); return }
    setBusy(true)
    try {
      await changePassword(currentPassword, newPassword)
      notify('初始密码已修改，可以开始使用管理后台')
    } catch (cause) {
      const status = errorStatus(cause)
      setError(status === 401 ? '当前密码不正确。' : status === 429 ? '尝试次数过多，请稍后再试。'
        : status === 400 ? '新密码至少需要 8 个字符。' : '修改失败，请稍后重试。')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="mx-auto max-w-[560px] space-y-4 py-4">
      <div>
        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-warning/30 bg-warning-soft px-2.5 py-1 text-[12px] font-medium text-warning">
          <KeyRound size={12} /> 首次登录保护
        </div>
        <h1 className="text-[24px] font-semibold text-brand">请先修改初始密码</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-mute">
          初始密码由平台所有者一次性配置。完成修改前，除账号信息与改密接口外，管理后台和学习数据接口都会被服务端拒绝。
        </p>
      </div>
      <form onSubmit={submit} className="cs-card space-y-4 p-5">
        <label className="block">
          <span className="cs-label">当前初始密码</span>
          <input className="cs-input" type="password" autoComplete="current-password" required value={currentPassword}
            onChange={event => setCurrentPassword(event.target.value)} />
        </label>
        <label className="block">
          <span className="cs-label">新密码</span>
          <input className="cs-input" type="password" autoComplete="new-password" minLength={8} maxLength={256} required
            value={newPassword} onChange={event => setNewPassword(event.target.value)} placeholder="至少 8 个字符" />
        </label>
        <label className="block">
          <span className="cs-label">确认新密码</span>
          <input className="cs-input" type="password" autoComplete="new-password" minLength={8} maxLength={256} required
            value={confirmation} onChange={event => setConfirmation(event.target.value)} />
        </label>
        {error && <p role="alert" className="text-[14px] text-danger">{error}</p>}
        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit" loading={busy}>保存新密码并继续</Button>
          <span className="text-[13px] text-ink-faint">修改后其他设备上的会话将立即失效。</span>
        </div>
      </form>
    </div>
  )
}

function OverviewPanel({ onExpired }: { onExpired: () => void }) {
  const [data, setData] = useState<AdminOverview | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    adminApi.overview().then(result => {
      if (active) setData(result)
    }).catch(cause => {
      if (!active) return
      if (errorStatus(cause) === 401) { onExpired(); return }
      setError(errorMessage(cause))
    }).finally(() => {
      if (active) setLoading(false)
    })
    return () => { active = false }
  }, [attempt, onExpired])

  const registrations = data?.registrations ?? []
  const peak = Math.max(1, ...registrations.map(day => day.count))
  const total14 = registrations.reduce((sum, day) => sum + day.count, 0)

  return (
    <div className="space-y-5">
      <PanelHeading title="数据总览" description="平台注册、活跃与管理员规模概览；活跃定义为近 7 天产生登录会话。"
        action={<Button size="sm" variant="secondary" disabled={loading} onClick={() => setAttempt(value => value + 1)}>
          <RefreshCw size={14} className={loading ? 'animate-spin' : undefined} /> {loading ? '刷新中' : '刷新'}
        </Button>} />

      {error && <LoadError message={error} onRetry={() => setAttempt(value => value + 1)} />}
      {loading && !data && <p role="status" className="text-[14px] text-ink-mute">正在汇总平台数据…</p>}

      {data && (
        <>
          <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="核心指标">
            <StatCard label="用户总数" value={data.totalUsers} icon={<Users size={18} />} hint="全部已注册账号" />
            <StatCard label="近 7 天活跃" value={data.activeUsers7d} icon={<TrendingUp size={18} />} hint="有登录会话的有效账号" />
            <StatCard label="近 7 天新增" value={data.newUsers7d} icon={<UserPlus size={18} />} hint={`近 30 天新增 ${data.newUsers30d} 人`} />
            <StatCard label="管理员规模" value={data.administratorCount} icon={<ShieldCheck size={18} />} hint="包含平台所有者" />
          </section>

          <section className="grid gap-3 sm:grid-cols-3" aria-label="风险与待处理">
            <MiniStat label="已封禁账号" value={data.bannedUsers} />
            <MiniStat label="待修改初始密码" value={data.pendingPasswordChanges} />
            <MiniStat label="近 14 天注册合计" value={total14} />
          </section>

          <section className="cs-card p-4 sm:p-5" aria-labelledby="registration-trend-title">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 id="registration-trend-title" className="text-[16px] font-semibold text-ink">注册趋势</h2>
                <p className="mt-1 text-[13px] text-ink-mute">按 UTC 日期统计最近 14 天，峰值 {peak} 人/天。</p>
              </div>
              <div className="text-right">
                <div className="text-[12px] text-ink-faint">数据生成时间</div>
                <div className="text-[13px] text-ink-soft">{formatTime(data.generatedAt)}</div>
              </div>
            </div>
            <div className="overflow-x-auto pb-1">
              <div className="min-w-[560px]" role="group" aria-label="近 14 天注册人数柱状图">
                <div className="flex h-36 items-end gap-1.5 border-b border-line px-1">
                  {registrations.map(day => (
                    <div key={day.date} className="group flex h-full flex-1 flex-col justify-end"
                      aria-label={`${day.date} 注册 ${day.count} 人`} title={`${day.date}：${day.count} 人`}>
                      {day.count > 0 && <span className="mb-1 text-center text-[11px] font-medium text-ink-mute">{day.count}</span>}
                      <div className={`mx-auto w-full max-w-[28px] rounded-t transition-colors ${day.count > 0 ? 'bg-accent/75 group-hover:bg-accent' : 'bg-line'}`}
                        style={{ height: day.count > 0 ? `${Math.max(4, Math.round(day.count / peak * 100))}%` : '2px' }} />
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex gap-1.5 px-1">
                  {registrations.map((day, index) => (
                    <div key={day.date} className={`flex-1 truncate text-center text-[10px] ${index % 2 === 0 ? 'text-ink-faint' : 'text-transparent'}`}>
                      {day.date.slice(5).replace('-', '/')}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  )
}

function StatCard({ label, value, hint, icon }: { label: string; value: number; hint: string; icon: ReactNode }) {
  return (
    <div className="cs-card p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="text-[13px] font-medium text-ink-mute">{label}</div>
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-50 text-accent">{icon}</div>
      </div>
      <div className="mt-2 text-[28px] font-semibold leading-none tracking-[-0.02em] text-brand">{value}</div>
      <p className="mt-2 text-[12px] text-ink-faint">{hint}</p>
    </div>
  )
}

function MiniStat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-[10px] border border-line bg-paper-raised px-4 py-3">
      <div className="text-[12px] text-ink-mute">{label}</div>
      <div className="mt-1 text-[20px] font-semibold text-ink">{value}</div>
    </div>
  )
}

function UsersPanel({ user, status, onExpired }: { user: AccountUser; status: 'active' | 'banned'; onExpired: () => void }) {
  const { notify } = useApp()
  const owner = isPlatformOwner(user)
  const banned = status === 'banned'
  const [searchText, setSearchText] = useState('')
  const [filters, setFilters] = useState<UserFilters>({ query: '', status, page: 1, pageSize: 20 })
  const [data, setData] = useState<AdminUserPage | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)
  const [pending, setPending] = useState<PendingAction | null>(null)
  const [reason, setReason] = useState('')
  const [actionBusy, setActionBusy] = useState(false)
  const [actionError, setActionError] = useState('')

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    adminApi.users(filters).then(result => {
      if (active) setData(result)
    }).catch(cause => {
      if (!active) return
      if (errorStatus(cause) === 401) { onExpired(); return }
      setError(errorMessage(cause))
    }).finally(() => {
      if (active) setLoading(false)
    })
    return () => { active = false }
  }, [filters, attempt, onExpired])

  const submitSearch = (event: FormEvent) => {
    event.preventDefault()
    setFilters(prev => ({ ...prev, query: searchText.trim(), page: 1 }))
  }

  const openAction = (kind: PendingAction['kind'], target: AdminUser) => {
    setPending({ kind, target })
    setReason('')
    setActionError('')
  }

  const closeAction = () => {
    if (actionBusy) return
    setPending(null)
    setReason('')
    setActionError('')
  }

  const confirmAction = async () => {
    if (!pending) return
    setActionBusy(true)
    setActionError('')
    try {
      if (pending.kind === 'ban') await adminApi.setUserStatus(pending.target.id, true, reason.trim())
      else if (pending.kind === 'unban') await adminApi.setUserStatus(pending.target.id, false, reason.trim())
      else if (pending.kind === 'delete') await adminApi.deleteUser(pending.target.id, reason.trim())
      else if (pending.kind === 'grant') await adminApi.grantAdmin(pending.target.id, reason.trim())
      else await adminApi.revokeAdmin(pending.target.id, reason.trim())
      const done = {
        ban: '已封禁', unban: '已恢复', delete: '已删除', grant: '已授予管理员', revoke: '已撤销管理员',
      }[pending.kind]
      notify(`${pending.target.username} ${done}`)
      setPending(null)
      setReason('')
      setAttempt(value => value + 1)
    } catch (cause) {
      if (errorStatus(cause) === 401) { setPending(null); onExpired(); return }
      setActionError(errorMessage(cause))
    } finally {
      setActionBusy(false)
    }
  }

  const totalPages = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1
  const start = data && data.total > 0 ? (data.page - 1) * data.pageSize + 1 : 0
  const end = data ? Math.min(data.page * data.pageSize, data.total) : 0

  return (
    <div className="space-y-4">
      <PanelHeading
        title={banned ? '已封禁用户' : '用户管理'}
        description={banned
          ? '查看已封禁账号，可解除封禁；平台所有者还可删除没有班级与教学关联的账号。'
          : '搜索正常注册用户，查看基本资料并封禁账号。管理员之间的操作仅平台所有者可执行。'}
        action={<Button size="sm" variant="secondary" disabled={loading} onClick={() => setAttempt(value => value + 1)}>
          <RefreshCw size={14} className={loading ? 'animate-spin' : undefined} /> {loading ? '刷新中' : '刷新'}
        </Button>}
      />

      <section className="cs-card space-y-3 p-4">
        <form onSubmit={submitSearch} className="flex min-w-0 flex-1 gap-2">
          <label className="relative min-w-0 flex-1">
            <span className="sr-only">搜索用户名、显示名称或用户 ID</span>
            <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint" />
            <input className="cs-input pl-9" value={searchText} onChange={event => setSearchText(event.target.value)}
              maxLength={64} placeholder="搜索用户名、显示名称或完整用户 ID" />
          </label>
          <Button type="submit" variant="secondary" size="md">搜索</Button>
        </form>
        {data && (
          <div className="flex flex-wrap items-center gap-2 text-[12px]">
            {banned
              ? <Badge tone="danger">已封禁 {data.counts.banned}</Badge>
              : <>
                <Badge tone="success">正常 {data.counts.active}</Badge>
                <Badge tone="info">管理员 {data.counts.administrators}</Badge>
              </>}
            {banned && !owner && <span className="inline-flex items-center gap-1 text-ink-mute"><Lock size={12} /> 删除账号仅平台所有者可执行</span>}
          </div>
        )}
      </section>

      {error && <LoadError message={error} onRetry={() => setAttempt(value => value + 1)} />}
      {loading && !data && <p role="status" className="text-[14px] text-ink-mute">正在读取用户目录…</p>}

      {data && (
        <section className={`cs-card overflow-hidden transition-opacity ${loading ? 'opacity-60' : ''}`} aria-label="用户列表">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse text-[13px]">
              <thead className="bg-paper-sunken/70 text-left text-[12px] text-ink-mute">
                <tr>
                  <th className="px-4 py-2.5 font-medium">用户</th>
                  <th className="px-3 py-2.5 font-medium">角色 / 资料</th>
                  <th className="px-3 py-2.5 font-medium">状态</th>
                  <th className="px-3 py-2.5 font-medium">最近登录</th>
                  <th className="px-3 py-2.5 font-medium">注册时间</th>
                  <th className="px-4 py-2.5 text-right font-medium">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data.users.map(target => {
                  const hasAdmin = target.roles.includes('admin')
                  const hasOwner = target.roles.includes('platform_owner')
                  const self = target.id === user.id
                  const canModerate = !self && !hasOwner && (owner || !hasAdmin)
                  const canGrant = !banned && owner && !hasOwner && !hasAdmin && target.status === 'active'
                  const canRevoke = !banned && owner && hasAdmin && !hasOwner
                  const canDelete = banned && owner && !self && !hasOwner
                  return (
                    <tr key={target.id} className="align-top hover:bg-paper-sunken/35">
                      <td className="px-4 py-3">
                        <div className="font-medium text-ink">{target.username}{self && <span className="ml-1.5 text-[11px] text-ink-faint">（当前账号）</span>}</div>
                        <div className="mt-0.5 text-[12px] text-ink-faint">{target.displayName !== target.username ? target.displayName : '—'}</div>
                      </td>
                      <td className="px-3 py-3">
                        <RoleBadges roles={target.roles} />
                        {target.mustChangePassword && <div className="mt-1 text-[11px] text-warning">待修改初始密码</div>}
                      </td>
                      <td className="px-3 py-3">
                        <Badge tone={target.status === 'active' ? 'success' : 'danger'}>{target.status === 'active' ? '正常' : '已封禁'}</Badge>
                      </td>
                      <td className="px-3 py-3 text-ink-soft">{formatTime(target.lastLoginAt)}</td>
                      <td className="px-3 py-3 text-ink-soft">{formatTime(target.createdAt)}</td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap justify-end gap-1.5">
                          {canGrant && <Button size="sm" variant="secondary" onClick={() => openAction('grant', target)}>授予管理员</Button>}
                          {canRevoke && <Button size="sm" variant="ghost" onClick={() => openAction('revoke', target)}>撤销管理员</Button>}
                          {!banned && canModerate && <Button size="sm" variant="danger" onClick={() => openAction('ban', target)}>封禁</Button>}
                          {banned && canModerate && <Button size="sm" variant="secondary" onClick={() => openAction('unban', target)}>解除封禁</Button>}
                          {canDelete && <Button size="sm" variant="danger" onClick={() => openAction('delete', target)}><Trash2 size={13} /> 删除账号</Button>}
                          {self && <span className="inline-flex items-center gap-1 py-1 text-[12px] text-ink-faint"><Lock size={11} /> 当前账号</span>}
                          {!self && hasOwner && <span className="inline-flex items-center gap-1 py-1 text-[12px] text-ink-faint"><Lock size={11} /> 所有者受保护</span>}
                          {!self && !hasOwner && hasAdmin && !owner && <span className="inline-flex items-center gap-1 py-1 text-[12px] text-ink-faint"><Lock size={11} /> 受保护</span>}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          {data.users.length === 0 && <p className="px-4 py-10 text-center text-[14px] text-ink-mute">没有符合条件的用户。</p>}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3 text-[13px] text-ink-mute">
            <span>显示 {start}–{end} 条，共 {data.total} 条</span>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="ghost" disabled={data.page <= 1 || loading}
                onClick={() => setFilters(prev => ({ ...prev, page: Math.max(1, prev.page - 1) }))}>
                <ChevronLeft size={14} /> 上一页
              </Button>
              <span className="tabular-nums">{data.page} / {totalPages}</span>
              <Button size="sm" variant="ghost" disabled={data.page >= totalPages || loading}
                onClick={() => setFilters(prev => ({ ...prev, page: Math.min(totalPages, prev.page + 1) }))}>
                下一页 <ChevronRight size={14} />
              </Button>
            </div>
          </div>
        </section>
      )}

      {pending && (
        <ActionDialog
          pending={pending}
          reason={reason}
          onReason={setReason}
          error={actionError}
          busy={actionBusy}
          onCancel={closeAction}
          onConfirm={() => void confirmAction()}
        />
      )}
    </div>
  )
}

const ACTION_COPY: Record<PendingAction['kind'], { title: string; description: string; confirm: string }> = {
  ban: { title: '封禁账号', description: '封禁后该用户所有会话立即失效，并在恢复前无法登录。此操作会写入审计日志。', confirm: '确认封禁' },
  unban: { title: '解除封禁', description: '解除后该用户可以重新登录，原有学习数据与角色保持不变。', confirm: '确认解除封禁' },
  delete: { title: '永久删除账号', description: '此操作不可恢复，将删除账号、会话及关联的个人学习数据，并保留操作审计。若账号仍拥有班级或承担教学工作，系统会拒绝删除。仅平台所有者可执行。', confirm: '确认永久删除' },
  grant: { title: '授予管理员权限', description: '该用户将获得管理后台的只读总览、用户封禁/恢复与操作日志访问权限。授予管理员仅限平台所有者。', confirm: '确认授予' },
  revoke: { title: '撤销管理员权限', description: '撤销后该账号立即失去管理后台权限，普通学习功能不受影响。此操作会写入审计日志。', confirm: '确认撤销' },
}

function ActionDialog({
  pending, reason, onReason, error, busy, onCancel, onConfirm,
}: {
  pending: PendingAction
  reason: string
  onReason: (value: string) => void
  error: string
  busy: boolean
  onCancel: () => void
  onConfirm: () => void
}) {
  const copy = ACTION_COPY[pending.kind]
  const destructive = pending.kind === 'ban' || pending.kind === 'delete' || pending.kind === 'revoke'
  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-brand-950/40 p-4 backdrop-blur-[2px] sm:items-center"
      role="presentation"
      onMouseDown={event => { if (event.target === event.currentTarget) onCancel() }}>
      <section role="dialog" aria-modal="true" aria-labelledby="admin-action-title" aria-describedby="admin-action-description"
        className="animate-scale-in cs-card w-full max-w-[460px] space-y-4 p-5 shadow-modal">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="admin-action-title" className="text-[19px] font-semibold text-brand">{copy.title}</h2>
            <p className="mt-1 text-[13px] text-ink-mute">目标账号：<span className="font-medium text-ink">{pending.target.username}</span></p>
          </div>
          <button type="button" aria-label="关闭操作对话框" disabled={busy} onClick={onCancel}
            className="cs-focus rounded-lg p-1 text-ink-mute hover:bg-paper-sunken hover:text-ink disabled:opacity-50"><X size={16} /></button>
        </div>
        <p id="admin-action-description" className="text-[14px] leading-relaxed text-ink-soft">{copy.description}</p>
        <label className="block">
          <span className="cs-label">操作原因（可选）</span>
          <textarea className="cs-input h-auto min-h-[76px] resize-y py-2" maxLength={300} rows={3}
            value={reason} onChange={event => onReason(event.target.value)}
            placeholder="填写原因会一并写入操作日志" />
          <span className="mt-1 block text-right text-[11px] text-ink-faint">{reason.length}/300</span>
        </label>
        {error && <p role="alert" className="rounded-lg bg-danger-soft px-3 py-2 text-[13px] text-danger">{error}</p>}
        <div className="flex justify-end gap-2">
          <Button variant="ghost" disabled={busy} onClick={onCancel}>取消</Button>
          <Button variant={destructive ? 'danger' : 'primary'} loading={busy} onClick={onConfirm}>{copy.confirm}</Button>
        </div>
      </section>
    </div>
  )
}

function AuthorizationsPanel({ onExpired, onGoUsers }: { onExpired: () => void; onGoUsers: () => void }) {
  const { user } = useApp()
  const owner = isPlatformOwner(user)
  const [data, setData] = useState<AdminAuthorizations | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    adminApi.authorizations().then(result => {
      if (active) setData(result)
    }).catch(cause => {
      if (!active) return
      if (errorStatus(cause) === 401) { onExpired(); return }
      setError(errorMessage(cause))
    }).finally(() => {
      if (active) setLoading(false)
    })
    return () => { active = false }
  }, [attempt, onExpired])

  return (
    <div className="space-y-4">
      <PanelHeading title="管理员授权" description="查看当前管理员名单及授权、撤销历史。用户不能自行修改角色。"
        action={<Button size="sm" variant="secondary" disabled={loading} onClick={() => setAttempt(value => value + 1)}>
          <RefreshCw size={14} className={loading ? 'animate-spin' : undefined} /> {loading ? '刷新中' : '刷新'}
        </Button>} />

      {owner ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-accent/25 bg-accent-50 px-4 py-3 text-[13px] text-ink-soft">
          <span className="inline-flex items-center gap-2"><ShieldCheck size={16} className="text-accent" /> 你是平台所有者，可以在“用户管理”中授予或撤销管理员权限。</span>
          <Button size="sm" variant="secondary" onClick={onGoUsers}>前往用户管理</Button>
        </div>
      ) : (
        <div className="flex items-center gap-2 rounded-[10px] border border-line bg-paper-sunken px-4 py-3 text-[13px] text-ink-mute">
          <Lock size={15} className="shrink-0" /> 当前为只读视图。管理员不能授予或撤销管理员，只有平台所有者拥有此权限。
        </div>
      )}

      {error && <LoadError message={error} onRetry={() => setAttempt(value => value + 1)} />}
      {loading && !data && <p role="status" className="text-[14px] text-ink-mute">正在读取授权信息…</p>}

      {data && (
        <>
          <section className="cs-card overflow-hidden" aria-labelledby="current-admins-title">
            <div className="border-b border-line px-4 py-3">
              <h2 id="current-admins-title" className="text-[16px] font-semibold text-ink">当前管理员 <span className="font-normal text-ink-mute">（{data.administrators.length}）</span></h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-[13px]">
                <thead className="bg-paper-sunken/70 text-left text-[12px] text-ink-mute">
                  <tr>
                    <th className="px-4 py-2.5 font-medium">账号</th>
                    <th className="px-3 py-2.5 font-medium">角色</th>
                    <th className="px-3 py-2.5 font-medium">状态</th>
                    <th className="px-3 py-2.5 font-medium">加入时间</th>
                    <th className="px-3 py-2.5 font-medium">最近登录</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {data.administrators.map(admin => (
                    <tr key={admin.id} className="hover:bg-paper-sunken/35">
                      <td className="px-4 py-3">
                        <div className="font-medium text-ink">{admin.username}</div>
                        <div className="text-[12px] text-ink-faint">{admin.displayName !== admin.username ? admin.displayName : '—'}</div>
                      </td>
                      <td className="px-3 py-3"><RoleBadges roles={admin.roles} /></td>
                      <td className="px-3 py-3"><Badge tone={admin.status === 'active' ? 'success' : 'danger'}>{admin.status === 'active' ? '正常' : '已封禁'}</Badge></td>
                      <td className="px-3 py-3 text-ink-soft">{formatTime(admin.createdAt)}</td>
                      <td className="px-3 py-3 text-ink-soft">{formatTime(admin.lastLoginAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="cs-card overflow-hidden" aria-labelledby="authorization-history-title">
            <div className="border-b border-line px-4 py-3">
              <h2 id="authorization-history-title" className="text-[16px] font-semibold text-ink">授权与撤销记录</h2>
              <p className="mt-0.5 text-[12px] text-ink-mute">来源于服务端审计日志，按时间倒序显示最近记录。</p>
            </div>
            {data.history.length === 0
              ? <p className="px-4 py-8 text-center text-[14px] text-ink-mute">暂时没有授权记录。</p>
              : (
                <ol className="divide-y divide-line">
                  {data.history.map(entry => (
                    <li key={entry.id} className="flex flex-col gap-1.5 px-4 py-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <ActionBadge action={entry.action} />
                          <span className="font-medium text-ink">{payloadText(entry.payload, 'username') || entry.targetId.slice(0, 8)}</span>
                        </div>
                        <div className="mt-1 text-[12px] text-ink-mute">
                          操作人：{entry.actor ? `${entry.actor.displayName || entry.actor.username} (@${entry.actor.username})` : '平台初始化系统'}
                        </div>
                        {payloadText(entry.payload, 'reason') && <div className="mt-1 text-[12px] text-ink-soft">原因：{payloadText(entry.payload, 'reason')}</div>}
                      </div>
                      <time className="shrink-0 text-[12px] text-ink-faint" dateTime={entry.createdAt}>{formatTime(entry.createdAt)}</time>
                    </li>
                  ))}
                </ol>
              )}
          </section>
        </>
      )}
    </div>
  )
}

const FEEDBACK_CATEGORY_TONES = {
  content: 'warning', feature: 'info', usage: 'brand', other: 'neutral',
} as const

const FEEDBACK_FILTERS = [
  { key: 'all', label: '全部' },
  { key: 'open', label: '待回复' },
  { key: 'replied', label: '已回复' },
] as const

function FeedbackPanel({ onExpired }: { onExpired: () => void }) {
  const { notify } = useApp()
  const [filter, setFilter] = useState<'all' | 'open' | 'replied'>('open')
  const [page, setPage] = useState(1)
  const [data, setData] = useState<AdminFeedbackPage | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)
  const [drafts, setDrafts] = useState<Record<string, string>>({})
  const [busyId, setBusyId] = useState<string | null>(null)
  const [actionError, setActionError] = useState<Record<string, string>>({})

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    feedbackApi.list({ status: filter, page, pageSize: 20 }).then(result => {
      if (active) setData(result)
    }).catch(cause => {
      if (!active) return
      if (errorStatus(cause) === 401) { onExpired(); return }
      setError(errorMessage(cause))
    }).finally(() => {
      if (active) setLoading(false)
    })
    return () => { active = false }
  }, [filter, page, attempt, onExpired])

  // 回复后待回复列表变短，当前页码可能越界；收敛到最后一页。
  useEffect(() => {
    if (!data) return
    const maxPage = Math.max(1, Math.ceil(data.total / data.pageSize))
    if (data.page > maxPage) setPage(maxPage)
  }, [data])

  const reply = async (id: string) => {
    const draft = (drafts[id] ?? '').trim()
    if (!draft) {
      setActionError(prev => ({ ...prev, [id]: '请先填写回复内容。' }))
      return
    }
    setBusyId(id)
    setActionError(prev => ({ ...prev, [id]: '' }))
    try {
      await feedbackApi.reply(id, draft)
      notify('回复已发送，用户可在「关于本站」中看到')
      setDrafts(prev => {
        const next = { ...prev }
        delete next[id]
        return next
      })
      setAttempt(value => value + 1)
    } catch (cause) {
      if (errorStatus(cause) === 401) { onExpired(); return }
      setActionError(prev => ({ ...prev, [id]: errorMessage(cause) }))
    } finally {
      setBusyId(null)
    }
  }

  const totalPages = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1
  const counts = data?.counts ?? { all: 0, open: 0, replied: 0 }

  return (
    <div className="space-y-4">
      <PanelHeading title="消息" description="用户通过「关于本站」提交的反馈会汇总到这里，每位管理员都能查看和回复；回复后用户可在关于页看到内容。"
        action={<Button size="sm" variant="secondary" disabled={loading} onClick={() => setAttempt(value => value + 1)}>
          <RefreshCw size={14} className={loading ? 'animate-spin' : undefined} /> {loading ? '刷新中' : '刷新'}
        </Button>} />

      <section className="cs-card space-y-3 p-4">
        <div role="tablist" aria-label="按状态筛选反馈" className="flex flex-wrap items-center gap-2">
          {FEEDBACK_FILTERS.map(item => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={filter === item.key}
              onClick={() => { setFilter(item.key); setPage(1) }}
              className={`cs-focus rounded-lg border px-3 py-1.5 text-[13px] font-medium transition-colors ${
                filter === item.key
                  ? 'border-accent bg-brand-50 text-brand-700'
                  : 'border-line bg-paper-raised text-ink-soft hover:border-line-strong'
              }`}
            >
              {item.label}
              <span className="ml-1.5 tabular-nums text-ink-mute">{counts[item.key]}</span>
            </button>
          ))}
        </div>
      </section>

      {error && <LoadError message={error} onRetry={() => setAttempt(value => value + 1)} />}
      {loading && !data && <p role="status" className="text-[14px] text-ink-mute">正在读取反馈消息…</p>}

      {data && (
        <section className={`cs-card overflow-hidden transition-opacity ${loading ? 'opacity-60' : ''}`} aria-label="反馈消息列表">
          {data.entries.length === 0 ? (
            <p className="px-4 py-10 text-center text-[14px] text-ink-mute">
              {filter === 'open' ? '没有待回复的反馈。' : '没有符合条件的反馈。'}
            </p>
          ) : (
            <ul className="divide-y divide-line">
              {data.entries.map(item => (
                <li key={item.id} className="space-y-2.5 px-4 py-4">
                  <div className="flex flex-wrap items-center gap-2 text-[13px] text-ink-mute">
                    <span className="font-medium text-ink">
                      {item.user?.displayName || item.user?.username || '已注销用户'}
                    </span>
                    {item.user && <span className="text-ink-faint">@{item.user.username}</span>}
                    <Badge tone={FEEDBACK_CATEGORY_TONES[item.category]}>{FEEDBACK_CATEGORY_LABELS[item.category]}</Badge>
                    <Badge tone={item.status === 'replied' ? 'success' : 'warning'}>{item.status === 'replied' ? '已回复' : '待回复'}</Badge>
                    <time className="text-[12px] text-ink-faint" dateTime={item.createdAt}>{formatTime(item.createdAt)}</time>
                    {item.pagePath && <span className="font-mono text-[11px] text-ink-faint">来自 {item.pagePath}</span>}
                  </div>
                  <p className="whitespace-pre-wrap text-[14px] leading-relaxed text-ink">{item.content}</p>
                  {item.status === 'replied' ? (
                    <div className="rounded-md border-l-2 border-accent bg-paper-sunken px-3 py-2">
                      <div className="flex items-center gap-1.5 text-[12px] text-ink-mute">
                        <MessageSquare size={12} />
                        已由 {item.repliedByName || '管理员'} 回复 · {formatTime(item.repliedAt)}
                      </div>
                      <p className="mt-1 whitespace-pre-wrap text-[14px] leading-relaxed text-ink-soft">{item.reply}</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <textarea
                        className="cs-input h-auto min-h-[72px] resize-y py-2"
                        rows={3}
                        maxLength={2000}
                        placeholder="填写回复内容，发送后用户可在「关于本站」中查看"
                        value={drafts[item.id] ?? ''}
                        onChange={event => setDrafts(prev => ({ ...prev, [item.id]: event.target.value }))}
                        aria-label={`回复 ${item.user?.username ?? '用户'} 的反馈`}
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        {actionError[item.id]
                          ? <p role="alert" className="text-[13px] text-danger">{actionError[item.id]}</p>
                          : <span className="text-[11px] text-ink-faint">回复只能发送一次，发送后不可撤回。</span>}
                        <Button size="sm" loading={busyId === item.id} onClick={() => void reply(item.id)} className="gap-1.5">
                          {busyId !== item.id && <Send size={13} />}
                          回复用户
                        </Button>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3 text-[13px] text-ink-mute">
            <span>共 {data.total} 条</span>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="ghost" disabled={data.page <= 1 || loading} onClick={() => setPage(data.page - 1)}>
                <ChevronLeft size={14} /> 上一页
              </Button>
              <span className="tabular-nums">{data.page} / {totalPages}</span>
              <Button size="sm" variant="ghost" disabled={data.page >= totalPages || loading} onClick={() => setPage(data.page + 1)}>
                下一页 <ChevronRight size={14} />
              </Button>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

const AUDIT_ACTIONS: Record<string, string> = {
  'auth.login': '登录',
  'user.ban': '封禁用户',
  'user.unban': '解除封禁',
  'user.delete': '删除用户',
  'admin.grant': '授予管理员',
  'admin.revoke': '撤销管理员',
  'platform.bootstrap': '初始化平台所有者',
  'feedback.reply': '回复反馈',
}

function actionLabel(action: string) {
  return AUDIT_ACTIONS[action] ?? action
}

function ActionBadge({ action }: { action: string }) {
  const tone = action === 'user.ban' || action === 'user.delete' ? 'danger' : action === 'user.unban' ? 'success'
    : action === 'admin.grant' ? 'warning' : action === 'admin.revoke' ? 'neutral'
      : action === 'platform.bootstrap' ? 'brand' : 'info'
  return <Badge tone={tone}>{actionLabel(action)}</Badge>
}

function AuditPanel({ onExpired }: { onExpired: () => void }) {
  const [entries, setEntries] = useState<AuditEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)
  const [filter, setFilter] = useState<'all' | 'login' | 'admin' | 'users' | 'feedback'>('all')
  const [page, setPage] = useState(1)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    adminApi.audit().then(result => {
      if (active) setEntries(result.entries)
    }).catch(cause => {
      if (!active) return
      if (errorStatus(cause) === 401) { onExpired(); return }
      setError(errorMessage(cause))
    }).finally(() => {
      if (active) setLoading(false)
    })
    return () => { active = false }
  }, [attempt, onExpired])

  const visible = entries.filter(entry => {
    if (filter === 'all') return true
    if (filter === 'login') return entry.action === 'auth.login'
    if (filter === 'admin') return entry.action.startsWith('admin.') || entry.action === 'platform.bootstrap'
    if (filter === 'feedback') return entry.action === 'feedback.reply'
    return entry.action.startsWith('user.')
  })
  const pageSize = 20
  const totalPages = Math.max(1, Math.ceil(visible.length / pageSize))
  const current = Math.min(page, totalPages)
  const rows = visible.slice((current - 1) * pageSize, current * pageSize)

  return (
    <div className="space-y-4">
      <PanelHeading title="操作日志" description="记录登录、封禁/恢复、管理员授权与撤销等关键操作；最近最多读取 300 条。"
        action={<Button size="sm" variant="secondary" disabled={loading} onClick={() => setAttempt(value => value + 1)}>
          <RefreshCw size={14} className={loading ? 'animate-spin' : undefined} /> {loading ? '刷新中' : '刷新'}
        </Button>} />

      <section className="cs-card space-y-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <label htmlFor="audit-filter" className="text-[13px] text-ink-mute">操作类型</label>
            <select id="audit-filter" className="cs-input w-auto min-w-[150px]" value={filter}
              onChange={event => { setFilter(event.target.value as typeof filter); setPage(1) }}>
              <option value="all">全部操作</option>
              <option value="login">登录</option>
              <option value="admin">授权与撤销</option>
              <option value="users">封禁与恢复</option>
              <option value="feedback">回复反馈</option>
            </select>
          </div>
          <span className="text-[12px] text-ink-faint">共 {visible.length} 条</span>
        </div>
      </section>

      {error && <LoadError message={error} onRetry={() => setAttempt(value => value + 1)} />}
      {loading && entries.length === 0 && <p role="status" className="text-[14px] text-ink-mute">正在读取操作日志…</p>}

      {entries.length > 0 && (
        <section className={`cs-card overflow-hidden transition-opacity ${loading ? 'opacity-60' : ''}`} aria-label="操作日志列表">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse text-[13px]">
              <thead className="bg-paper-sunken/70 text-left text-[12px] text-ink-mute">
                <tr>
                  <th className="px-4 py-2.5 font-medium">时间</th>
                  <th className="px-3 py-2.5 font-medium">操作</th>
                  <th className="px-3 py-2.5 font-medium">操作人</th>
                  <th className="px-3 py-2.5 font-medium">目标</th>
                  <th className="px-4 py-2.5 font-medium">详情</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {rows.map(entry => {
                  const scope = payloadText(entry.payload, 'scope')
                  const reason = payloadText(entry.payload, 'reason')
                  return (
                    <tr key={entry.id} className="align-top hover:bg-paper-sunken/35">
                      <td className="whitespace-nowrap px-4 py-3 text-ink-soft">{formatTime(entry.createdAt)}</td>
                      <td className="px-3 py-3">
                        <ActionBadge action={entry.action} />
                        <div className="mt-1 font-mono text-[10px] text-ink-faint">{entry.action}</div>
                      </td>
                      <td className="px-3 py-3 text-ink-soft">
                        {entry.actor ? <><div className="text-ink">{entry.actor.username}</div><div className="text-[11px] text-ink-faint">{entry.actor.displayName}</div></> : '系统'}
                      </td>
                      <td className="px-3 py-3 text-ink-soft">
                        <div>{payloadText(entry.payload, 'username') || entry.targetId.slice(0, 8)}</div>
                        <div className="text-[11px] text-ink-faint">{entry.targetType}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[12px] text-ink-soft">
                          {scope && <span>入口：{scope === 'admin' ? '管理员入口' : '普通用户入口'}</span>}
                          {reason && <span>原因：{reason}</span>}
                          {!scope && !reason && <span className="text-ink-faint">—</span>}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          {visible.length === 0 && <p className="px-4 py-10 text-center text-[14px] text-ink-mute">当前筛选条件下没有记录。</p>}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3 text-[13px] text-ink-mute">
            <span>第 {current} / {totalPages} 页</span>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="ghost" disabled={current <= 1} onClick={() => setPage(current - 1)}><ChevronLeft size={14} /> 上一页</Button>
              <Button size="sm" variant="ghost" disabled={current >= totalPages} onClick={() => setPage(current + 1)}>下一页 <ChevronRight size={14} /></Button>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

function PanelHeading({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h1 className="text-[22px] font-semibold tracking-[-0.01em] text-brand">{title}</h1>
        <p className="mt-1 max-w-[760px] text-[13px] leading-relaxed text-ink-mute">{description}</p>
      </div>
      {action}
    </div>
  )
}

function LoadError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div role="alert" className="flex flex-wrap items-center gap-3 rounded-[10px] border border-danger/30 bg-danger-soft px-4 py-3 text-[14px] text-danger">
      <AlertCircle size={16} className="shrink-0" />
      <span className="min-w-0 flex-1">{message}</span>
      <Button size="sm" variant="secondary" onClick={onRetry}>重试</Button>
    </div>
  )
}

function RoleBadges({ roles }: { roles: string[] }) {
  return (
    <div className="flex flex-wrap gap-1">
      {roleLabels(roles).map(label => (
        <Badge key={label} tone={label === '平台所有者' ? 'brand' : label === '管理员' ? 'info' : 'neutral'}>{label}</Badge>
      ))}
    </div>
  )
}

function payloadText(payload: Record<string, unknown>, key: string) {
  const value = payload[key]
  return typeof value === 'string' ? value : ''
}