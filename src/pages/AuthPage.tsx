import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Check, ShieldCheck } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { PageContainer } from '@/components/layout/PageContainer'
import { Button } from '@/components/ui/Button'
import { UNIVERSITIES } from '@/data/universities'
import type { UniversityId } from '@/types'

export default function AuthPage({ mode }: { mode: 'login' | 'register' }) {
  const { user, authLoading, localMode, staticHosting, login, register, updatePrefs } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: unknown } | null)?.from
  const backTo = typeof from === 'string' && from.startsWith('/') && !from.startsWith('//') ? from : '/account'
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [preferredUniversity, setPreferredUniversity] = useState<UniversityId>('tongji')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const registering = mode === 'register'

  if (localMode) return (
    <PageContainer className="animate-fade-up mx-auto max-w-[480px] space-y-5 py-8">
      <div>
        <div className="cs-eyebrow mb-2">{staticHosting ? 'GitHub Pages 静态版' : '本机桌面版'}</div>
        <h1 className="text-[26px] font-semibold tracking-[-0.02em] text-brand">{staticHosting ? '静态网页版不连接云端账号' : '此版本不连接云端账号'}</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-mute">
          {staticHosting
            ? '当前为 GitHub Pages 静态部署：课程、题库、知识图谱、实验室与本机学习记录都可正常使用。账号登录、跨设备同步、AI 导师与在线反馈只在完整网页版中提供。'
            : '当前打开的是保存在这台电脑上的离线版本：课程、题库、知识图谱、实验室与本机学习记录都可正常使用。账号登录、跨设备同步与云端备份只在部署的网页版中提供。'}
        </p>
      </div>
      <div className="cs-card space-y-3 p-5">
        <p className="text-[14px] leading-relaxed text-ink-soft">
          {staticHosting
            ? '学习数据只写在你当前浏览器的本地存储中。更换设备、清理浏览器数据前，请先导出备份。'
            : '学习数据只写在这台电脑的浏览器中。更换电脑、清理浏览器数据前，请先导出备份。'}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button to="/">返回学习</Button>
          <Button to="/settings" variant="secondary">{staticHosting ? '导出学习备份' : '导出本机备份'}</Button>
        </div>
      </div>
    </PageContainer>
  )
  if (authLoading) return <PageContainer><p role="status" className="text-ink-mute">正在恢复账号会话…</p></PageContainer>
  if (user) return <Navigate to="/account" replace />

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    if (registering && password !== confirmation) { setError('两次输入的密码不一致。'); return }
    setBusy(true)
    try {
      const next = registering ? await register(username.trim(), password) : await login(username.trim(), password)
      if (registering) updatePrefs({ defaultUniversity: preferredUniversity })
      const adminPasswordChange = next.mustChangePassword && next.roles.some(role => role === 'admin' || role === 'platform_owner')
      navigate(adminPasswordChange ? '/admin' : backTo, { replace: true })
    } catch (cause) {
      const status = (cause as Error & { status?: number }).status
      setError(status === 401 ? '用户名或密码不正确。' : status === 409 ? '该用户名已被使用。'
        : status === 429 ? '尝试次数过多，请稍后再试。' : status === 400 ? '请检查用户名和密码格式。'
          : '暂时无法连接账号服务，请稍后重试。')
    } finally {
      setBusy(false)
    }
  }

  return (
    <PageContainer className="animate-fade-up mx-auto max-w-[480px] space-y-5 py-8">
      <div>
        <div className="cs-eyebrow mb-2">Calculus Studio 3.0</div>
        <h1 className="text-[26px] font-semibold tracking-[-0.02em] text-brand">{registering ? '创建账号' : '欢迎回来'}</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-mute">
          {registering ? '注册后学习档案将同步到云端，可在不同设备恢复；不注册也可直接使用全部学习功能。' : '登录后恢复云端学习档案；本地学习记录可在个人中心合并到账户。'}
        </p>
      </div>
      <form onSubmit={submit} className="cs-card space-y-4 p-5">
        <label className="block">
          <span className="cs-label">用户名</span>
          <input className="cs-input" autoComplete="username" value={username} onChange={event => setUsername(event.target.value)}
            minLength={3} maxLength={32} pattern={"[A-Za-z0-9][A-Za-z0-9_\\-]*"} required placeholder="3–32 位字母、数字、下划线或连字符" />
        </label>
        <label className="block">
          <span className="cs-label">密码</span>
          <input className="cs-input" type="password" autoComplete={registering ? 'new-password' : 'current-password'}
            value={password} onChange={event => setPassword(event.target.value)} minLength={8} maxLength={256} required
            placeholder={registering ? '至少 8 个字符' : '输入密码'} />
        </label>
        {registering && (
          <label className="block">
            <span className="cs-label">确认密码</span>
            <input className="cs-input" type="password" autoComplete="new-password" value={confirmation}
              onChange={event => setConfirmation(event.target.value)} minLength={8} required />
          </label>
        )}
        {registering && (
          <fieldset>
            <legend className="cs-label">偏爱的教材版本</legend>
            <p className="mb-2.5 text-[13px] leading-relaxed text-ink-mute">注册后全站教材内容优先按你的选择排列。</p>
            <div className="space-y-2">
              {UNIVERSITIES.map((u) => {
                const selected = preferredUniversity === u.id
                return (
                  <label
                    key={u.id}
                    className={`flex cursor-pointer items-center gap-3 rounded-[10px] border px-3 py-2.5 transition-colors ${
                      selected ? 'border-accent bg-accent-50/70' : 'border-line bg-paper hover:border-line-strong'
                    }`}
                  >
                    <input
                      type="radio"
                      name="preferred-university"
                      value={u.id}
                      checked={selected}
                      onChange={() => setPreferredUniversity(u.id)}
                      className="sr-only"
                    />
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-serif text-[13px] font-bold"
                      style={{ background: u.accentSoft, color: u.accent }}
                    >
                      {u.shortName}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] font-medium text-ink">{u.name}</span>
                      <span className="mt-0.5 block text-[13px] leading-relaxed text-ink-mute">{u.description}</span>
                    </span>
                    <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      selected ? 'border-accent-solid bg-accent-solid text-white' : 'border-line-strong text-transparent'
                    }`}>
                      <Check size={12} strokeWidth={2.5} />
                    </span>
                  </label>
                )
              })}
            </div>
          </fieldset>
        )}
        {error && <p role="alert" className="text-[14px] text-danger">{error}</p>}
        <Button type="submit" loading={busy} className="w-full">{registering ? '注册并进入个人中心' : '登录'}</Button>
        <p className="text-center text-[14px] text-ink-mute">
          {registering ? '已有账号？' : '还没有账号？'}{' '}
          <Link to={registering ? '/login' : '/register'} className="font-medium text-brand underline">{registering ? '登录' : '注册'}</Link>
        </p>
      </form>
      {!registering && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-line bg-paper-raised px-4 py-3">
          <div className="flex items-start gap-2.5">
            <ShieldCheck size={18} className="mt-0.5 shrink-0 text-ink-mute" />
            <div>
              <div className="text-[14px] font-medium text-ink">管理员入口</div>
              <div className="text-[12px] text-ink-mute">平台所有者与已授权管理员使用独立身份验证。</div>
            </div>
          </div>
          <Link to="/admin/login" className="cs-focus inline-flex h-8 items-center rounded-lg border border-line-strong bg-paper px-3 text-[14px] font-medium text-brand transition-colors hover:border-accent hover:text-accent">
            管理员登录
          </Link>
        </div>
      )}
      <p className="text-center text-[13px] leading-relaxed text-ink-faint">仅使用虚构测试数据。教师与管理员权限不会通过注册获得，需由服务端审核授予。</p>
    </PageContainer>
  )
}
