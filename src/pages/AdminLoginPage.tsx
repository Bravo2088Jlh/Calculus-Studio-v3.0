import { useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, LockKeyhole, ShieldCheck } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { isAdminUser } from '@/services/admin'
import { Button } from '@/components/ui/Button'

export default function AdminLoginPage() {
  const { user, authLoading, localMode, staticHosting, adminLogin } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const expired = Boolean((location.state as { expired?: boolean } | null)?.expired)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (localMode) return (
    <main className="flex min-h-full items-center justify-center bg-paper px-4 py-10">
      <section className="cs-card w-full max-w-[440px] space-y-4 p-6">
        <ShieldCheck size={30} className="text-ink-mute" />
        <h1 className="text-[24px] font-semibold text-brand">{staticHosting ? '静态版不连接管理后台' : '本机桌面版不连接管理后台'}</h1>
        <p className="text-[15px] leading-relaxed text-ink-mute">{staticHosting ? '管理员入口只在连接服务端账号的完整网页版中提供。静态版本不包含云端用户数据。' : '管理员入口只在使用服务端账号的网页版中提供。本机版本不包含云端用户数据。'}</p>
        <Button to="/" variant="secondary">返回学习</Button>
      </section>
    </main>
  )

  if (authLoading) return <main className="flex min-h-full items-center justify-center bg-paper"><p role="status" className="text-ink-mute">正在确认管理员会话…</p></main>
  if (isAdminUser(user) && !expired) return <Navigate to="/admin" replace />

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      await adminLogin(username.trim(), password)
      navigate('/admin', { replace: true })
    } catch (cause) {
      const status = (cause as Error & { status?: number }).status
      setError(status === 401 ? '用户名或密码不正确。' : status === 403 ? '该账号没有管理员权限，无法进入管理后台。'
        : status === 429 ? '尝试次数过多，请稍后再试。' : status === 400 ? '请检查用户名和密码格式。'
          : status === 503 ? '管理员入口暂时不可用，请稍后重试。' : '暂时无法连接账号服务，请检查网络后重试。')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="relative flex min-h-full items-center justify-center overflow-hidden bg-paper px-4 py-10">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full bg-accent/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-24 h-[380px] w-[380px] rounded-full bg-violet/10 blur-3xl" />
      <div className="relative w-full max-w-[440px]">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-solid text-white"><ShieldCheck size={19} /></div>
            <div>
              <div className="cs-eyebrow">CALCULUS STUDIO</div>
              <div className="text-[17px] font-semibold text-brand">管理员入口</div>
            </div>
          </div>
          <LinkBack />
        </div>

        <section className="cs-card space-y-5 p-5 sm:p-6" aria-labelledby="admin-login-title">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-warning/30 bg-warning-soft px-2.5 py-1 text-[12px] font-medium text-warning">
              <LockKeyhole size={12} /> 受限入口
            </div>
            <h1 id="admin-login-title" className="text-[24px] font-semibold tracking-[-0.01em] text-brand">管理员身份验证</h1>
            <p className="mt-1.5 text-[14px] leading-relaxed text-ink-mute">仅限平台所有者与已授权管理员。权限在服务端校验，登录与管理操作都会写入操作日志。</p>
          </div>

          {expired && !error && <p role="status" className="rounded-lg border border-warning/30 bg-warning-soft px-3 py-2 text-[14px] text-warning">管理员会话已过期，请重新登录。</p>}
          {user && !isAdminUser(user) && (
            <p className="rounded-lg border border-line bg-paper px-3 py-2 text-[13px] leading-relaxed text-ink-mute">
              当前浏览器正以普通账号 <span className="font-medium text-ink">{user.username}</span> 登录。管理员登录成功后将切换为管理员会话，不会修改该账号的学习数据。
            </p>
          )}

          <form onSubmit={submit} className="space-y-4">
            <label className="block">
              <span className="cs-label">管理员用户名</span>
              <input className="cs-input" autoComplete="username" value={username}
                onChange={event => setUsername(event.target.value)} minLength={3} maxLength={32} required
                pattern={"[A-Za-z0-9][A-Za-z0-9_\\-]*"} placeholder="输入管理员账号" />
            </label>
            <label className="block">
              <span className="cs-label">密码</span>
              <input className="cs-input" type="password" autoComplete="current-password" value={password}
                onChange={event => setPassword(event.target.value)} minLength={8} maxLength={256} required placeholder="输入密码" />
            </label>
            {error && <p role="alert" className="text-[14px] leading-relaxed text-danger">{error}</p>}
            <Button type="submit" loading={busy} className="w-full">进入管理后台</Button>
          </form>

          <div className="border-t border-line pt-4 text-[13px] leading-relaxed text-ink-faint">
            管理员账号不能通过公开注册获得；普通用户账号无法使用此入口。首次登录的初始密码必须立即修改。
          </div>
        </section>

        <div className="mt-4 text-center">
          <Button to="/login" variant="ghost" size="sm"><ArrowLeft size={14} /> 返回普通用户登录</Button>
        </div>
      </div>
    </main>
  )
}

function LinkBack() {
  return (
    <Button to="/login" variant="ghost" size="sm" aria-label="返回普通用户登录">
      <ArrowLeft size={14} /> 普通登录
    </Button>
  )
}