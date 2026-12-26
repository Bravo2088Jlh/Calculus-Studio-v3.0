import { useState, type FormEvent } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { Cloud, CloudOff, Download, RefreshCw, ShieldCheck } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { dataSync, useSyncState } from '@/services/dataSync'
import { clearPendingGuestBackup, pendingGuestBackup } from '@/services/auth'
import { downloadBackup } from '@/services/backup'
import { useLearning } from '@/services/learning'
import { practiceStats, usePractice } from '@/services/practice'
import { useLabProgress } from '@/services/labProgress'
import { useQuizBank } from '@/services/quizBank'
import { isAdminUser, isPlatformOwner } from '@/services/admin'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

const SYNC_LABELS = {
  idle: '已同步', syncing: '正在同步', offline: '离线使用', conflict: '存在冲突', error: '等待重试',
}

export default function AccountPage() {
  const { user, authLoading, logout, changePassword, notify } = useApp()
  const sync = useSyncState()
  const learning = useLearning()
  const practice = practiceStats(usePractice())
  const labs = useLabProgress()
  const quiz = useQuizBank()
  const [migrationOpen, setMigrationOpen] = useState(() => Boolean(pendingGuestBackup()))
  const [migrating, setMigrating] = useState(false)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [changing, setChanging] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)

  if (authLoading) return <PageContainer><p role="status">正在恢复账号…</p></PageContainer>
  if (!user) return <Navigate to="/login" replace />

  const migrate = async () => {
    const raw = pendingGuestBackup()
    if (!raw) return
    setMigrating(true)
    try {
      await dataSync.migrateBackup(raw)
      clearPendingGuestBackup()
      setMigrationOpen(false)
      notify('访客学习记录已合并，正在同步到当前账号')
      void dataSync.sync()
    } catch {
      notify('合并失败，当前账号数据未被清除，请稍后重试')
    } finally {
      setMigrating(false)
    }
  }

  const submitPassword = async (event: FormEvent) => {
    event.preventDefault()
    setPasswordError('')
    if (newPassword !== confirmation) { setPasswordError('两次输入的新密码不一致。'); return }
    setChanging(true)
    try {
      await changePassword(currentPassword, newPassword)
      setCurrentPassword(''); setNewPassword(''); setConfirmation('')
      notify('密码已修改，其他设备上的会话已退出')
    } catch (cause) {
      const status = (cause as Error & { status?: number }).status
      setPasswordError(status === 401 ? '当前密码不正确。' : status === 429 ? '尝试次数过多，请稍后再试。'
        : status === 400 ? '新密码至少需要 8 个字符。' : '修改失败，请稍后重试。')
    } finally {
      setChanging(false)
    }
  }

  const roleLabel = user.roles.includes('platform_owner') ? '平台所有者' : user.roles.includes('admin') ? '管理员'
    : user.roles.includes('teacher') ? '教师'
    : user.roles.includes('student') ? '学生' : '普通用户'

  return (
    <PageContainer className="animate-fade-up max-w-[920px] space-y-5">
      <PageHeader title="个人中心" description="管理账号、学习档案与云端同步。" badge={<Badge tone="neutral">{roleLabel}</Badge>} />

      {isAdminUser(user) && (
        <section className="cs-card flex flex-wrap items-center justify-between gap-3 border-accent/40 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-50 text-accent">
              <ShieldCheck size={17} />
            </span>
            <div>
              <div className="text-[15px] font-semibold text-ink">管理中心</div>
              <p className="mt-0.5 text-[13px] leading-relaxed text-ink-mute">
                {isPlatformOwner(user)
                  ? '你拥有平台所有者权限，可管理用户状态、授予或撤销管理员。'
                  : '你已被授权管理员权限，可管理用户状态与登录授权。'}
              </p>
            </div>
          </div>
          <Button to="/admin" size="sm">进入管理</Button>
        </section>
      )}

      {migrationOpen && (
        <section className="cs-card border-accent/40 p-4 sm:p-5" aria-labelledby="guest-migration-title">
          <SectionHeader title="检测到访客学习记录" description="访客数据仍安全地保留在本机。你可以合并到当前账号，或暂不迁移；不会自动覆盖任何记录。" />
          <div className="flex flex-wrap gap-3">
            <Button size="sm" loading={migrating} onClick={() => void migrate()}>合并迁移（保留双方记录）</Button>
            <Button size="sm" variant="secondary" disabled={migrating} onClick={() => { clearPendingGuestBackup(); setMigrationOpen(false) }}>暂不迁移</Button>
          </div>
        </section>
      )}

      <section className="grid gap-3 sm:grid-cols-4" aria-label="学习档案概览">
        {[
          ['已学卡片', Object.keys(learning.studied).length],
          ['已完成题目', practice.answered],
          ['错题记录', practice.wrongTotal],
          ['随机试卷', quiz.attempts.length],
          ['实验进度', Object.keys(labs.labs).length],
        ].map(([label, value]) => (
          <div key={label} className="cs-card p-4">
            <div className="text-[13px] text-ink-mute">{label}</div>
            <div className="mt-1 text-[24px] font-semibold text-brand">{value}</div>
          </div>
        ))}
        <Link to="/my-learning" className="cs-card flex items-center justify-center p-4 text-[15px] font-medium text-brand hover:border-line-strong">查看完整学习档案</Link>
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="cs-card p-4 sm:p-5">
          <SectionHeader title="账号信息" description="账号由服务端认证，角色只能由管理员审核授予。" />
          <dl className="space-y-3 text-[15px]">
            <div className="flex justify-between gap-4"><dt className="text-ink-mute">用户名</dt><dd className="font-medium text-ink">{user.username}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-ink-mute">注册时间</dt><dd className="text-ink">{new Date(user.created_at).toLocaleDateString('zh-CN')}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-ink-mute">身份</dt><dd className="text-ink">{roleLabel}</dd></div>
          </dl>
          <Button className="mt-4" variant="secondary" size="sm" loading={loggingOut} onClick={async () => {
            setLoggingOut(true)
            try { await logout() } catch { notify('退出结果未确认，请检查网络后重试') } finally { setLoggingOut(false) }
          }}>退出登录</Button>
        </section>

        <section className="cs-card p-4 sm:p-5">
          <SectionHeader title="云端同步" description="云端为权威数据源，本机缓存支持离线学习；待同步记录会在网络恢复后重试。" />
          <div className="flex items-center gap-3 rounded-[10px] border border-line bg-paper p-4">
            {sync.status === 'offline' ? <CloudOff size={22} className="text-warning" /> : <Cloud size={22} className="text-brand" />}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2"><span className="font-medium text-ink">{SYNC_LABELS[sync.status]}</span><Badge tone={sync.status === 'idle' ? 'success' : sync.status === 'offline' ? 'warning' : 'neutral'}>{sync.pending} 条待处理</Badge></div>
              <p className="mt-1 text-[13px] leading-relaxed text-ink-mute">{sync.message ?? (sync.lastSyncedAt ? `最近同步：${new Date(sync.lastSyncedAt).toLocaleString('zh-CN')}` : '正在建立同步连接。')}</p>
            </div>
          </div>
          {sync.status === 'conflict' && <p className="mt-3 text-[14px] leading-relaxed text-warning">冲突副本已保留，不会强制覆盖云端。建议先导出备份，再联系管理员处理。</p>}
          <div className="mt-4 flex flex-wrap gap-3">
            <Button size="sm" variant="secondary" loading={sync.status === 'syncing'} onClick={() => void dataSync.sync(true)}><RefreshCw size={13} /> 重试同步</Button>
            <Button size="sm" variant="ghost" onClick={() => { downloadBackup(); notify('已导出当前账号学习数据') }}><Download size={13} /> 导出数据</Button>
          </div>
        </section>
      </div>

      <section className="cs-card p-4 sm:p-5">
        <SectionHeader title="修改密码" description="修改成功后，当前设备保留登录，其他设备上的全部会话将立即失效。" />
        <form onSubmit={submitPassword} className="grid gap-4 sm:grid-cols-3">
          <label className="block"><span className="cs-label">当前密码</span><input className="cs-input" type="password" autoComplete="current-password" required value={currentPassword} onChange={event => setCurrentPassword(event.target.value)} /></label>
          <label className="block"><span className="cs-label">新密码</span><input className="cs-input" type="password" autoComplete="new-password" minLength={8} required value={newPassword} onChange={event => setNewPassword(event.target.value)} /></label>
          <label className="block"><span className="cs-label">确认新密码</span><input className="cs-input" type="password" autoComplete="new-password" minLength={8} required value={confirmation} onChange={event => setConfirmation(event.target.value)} /></label>
          {passwordError && <p role="alert" className="text-[14px] text-danger sm:col-span-3">{passwordError}</p>}
          <div className="sm:col-span-3"><Button type="submit" size="sm" loading={changing}>更新密码</Button></div>
        </form>
      </section>
    </PageContainer>
  )
}
