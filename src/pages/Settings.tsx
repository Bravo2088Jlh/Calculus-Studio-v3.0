import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Check, Database, Download, Globe, HardDrive, Moon, Power, Sparkles, Sun, Upload } from 'lucide-react'
import { orderedUniversities } from '@/data/universities'
import { useThemeMode, useThemePreference } from '@/services/theme'
import { useApp } from '@/context/AppContext'
import { storage, useStorageHealth } from '@/services/storage'
import { downloadBackup, importBackup, type ImportStrategy } from '@/services/backup'
import { useLearning } from '@/services/learning'
import { usePractice, practiceStats } from '@/services/practice'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { FilterSelect } from '@/components/ui/FilterSelect'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ThemeSwitcher } from '@/components/ui/ThemeSwitcher'
import { SettingsGuide } from '@/components/guide/UsageGuide'
import { AiByokForm } from '@/components/ai/AiByokForm'
import { aiStore, useAi } from '@/services/ai'

export default function Settings() {
  const { prefs, updatePrefs, notify, user, localMode, staticHosting } = useApp()
  const themeMode = useThemeMode()
  const themePreference = useThemePreference()
  const [defaultUni, setDefaultUni] = useState(prefs.defaultUniversity ?? '')
  useEffect(() => setDefaultUni(prefs.defaultUniversity ?? ''), [prefs.defaultUniversity])
  const [service, setService] = useState<'checking' | 'local' | 'dev' | 'stopped' | 'static'>(staticHosting ? 'static' : 'checking')
  const shutdownToken = useRef('')
  const [importStrategy, setImportStrategy] = useState<ImportStrategy>('merge')
  const [importStatus, setImportStatus] = useState<{ tone: 'success' | 'danger'; text: string } | null>(null)
  const importInput = useRef<HTMLInputElement>(null)
  const healthy = useStorageHealth()
  const learning = useLearning()
  const stats = practiceStats(usePractice())
  const studiedCount = Object.keys(learning.studied).length
  const { byok } = useAi()
  const { hash } = useLocation()

  useEffect(() => { void aiStore.probe() }, [])
  useEffect(() => {
    if (hash !== '#ai') return
    document.getElementById('ai')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [hash])

  useEffect(() => {
    if (staticHosting) {
      setService('static')
      return
    }
    let active = true
    fetch('/__cs/health')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('unsupported'))))
      .then((j) => {
        if (active && typeof j?.shutdownToken === 'string') shutdownToken.current = j.shutdownToken
        if (active) setService(j && j.mode === 'local' ? 'local' : 'dev')
      })
      .catch(() => {
        if (active) setService('dev')
      })
    return () => {
      active = false
    }
  }, [staticHosting])

  const stopService = async () => {
    try {
      const response = await fetch('/__cs/shutdown', { method: 'POST', headers: { 'X-CS-Shutdown': shutdownToken.current } })
      if (!response.ok) throw new Error('shutdown failed')
      setService('stopped')
      notify('本地服务已停止，可关闭本窗口')
    } catch {
      notify('未能确认本地服务已停止，请刷新设置页后重试')
    }
  }

  const savePrefs = () => {
    updatePrefs({ defaultUniversity: (defaultUni || null) as typeof prefs.defaultUniversity })
    notify(user ? '偏好已保存，正在同步到账号' : '偏好已保存到本地')
  }

  const restoreBackup = async (file: File) => {
    try {
      const result = await importBackup(await file.text(), importStrategy)
      const restoredPrefs = storage.get<Record<string, unknown> | null>('prefs', null)
      if (restoredPrefs) updatePrefs(restoredPrefs as Partial<typeof prefs>)
      const text = `${result.strategy === 'merge' ? '合并' : '覆盖'}导入完成。学习卡片 ${result.learning.studied} 张，习题作答 ${result.practice.attempts} 条，标记好题 ${result.practice.marked} 道，随机试卷 ${result.randomQuiz.attempts} 份，数学实验 ${result.labs} 项，快速诊断 ${result.learningEngine.diagnoses} 次。`
      setImportStatus({ tone: 'success', text })
      notify('学习档案导入成功')
    } catch (error) {
      const text = error instanceof Error ? error.message : '导入失败，当前数据未被清除。'
      setImportStatus({ tone: 'danger', text })
      notify('学习档案导入失败')
    } finally {
      if (importInput.current) importInput.current.value = ''
    }
  }

  return (
    <PageContainer className="animate-fade-up max-w-[860px] space-y-5">
      <PageHeader
        title="设置"
        description="管理个人偏好、外观与本地学习档案。"
      />

      {/* 使用说明 */}
      <section className="cs-card p-4 sm:p-5">
        <SectionHeader title="使用说明" description="平台功能与学习闭环的完整指引。首次打开时已自动展示，此后可随时在此回看。" />
        <SettingsGuide />
      </section>

      {/* 个人偏好 */}
      <section className="cs-card p-4 sm:p-5">
        <SectionHeader title="个人偏好" description={localMode ? (staticHosting ? '静态版偏好只保存在本机浏览器，不连接云端。' : '本机版偏好只保存在这台电脑，不连接云端。') : user ? '偏好会随当前登录账号同步到云端。' : '偏好保存在本机；登录账号后可同步到云端。'} />
        <div className="grid gap-4 sm:grid-cols-2">
          <FilterSelect
            label="默认教材版本"
            value={defaultUni}
            onChange={setDefaultUni}
            options={[{ value: '', label: '不设置默认' }, ...orderedUniversities(prefs.defaultUniversity).map((u) => ({ value: u.id, label: `${u.name} · ${u.textbook}` }))]}
          />
          <FilterSelect
            label="界面语言"
            value="zh-CN"
            onChange={() => undefined}
            options={[{ value: 'zh-CN', label: '简体中文' }]}
          />
        </div>
        <div className="mt-4 flex items-center gap-3">
          <Button size="sm" onClick={savePrefs}>保存偏好</Button>
          <span className="text-[14px] text-ink-mute">全站教材内容优先按此排列，并作为各学习页面的初始筛选。</span>
        </div>
      </section>

      {/* 主题设置 */}
      <section className="cs-card p-4 sm:p-5">
        <SectionHeader title="主题设置" description="可选择自动、浅色或深色；自动模式在 07:00–18:00 使用浅色，其余时间使用深色。" />
        <div className="flex flex-wrap items-center gap-3 rounded-[10px] border border-line bg-paper px-4 py-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-paper-sunken text-warning">
            {themeMode === 'light' ? <Sun size={17} /> : <Moon size={17} />}
          </span>
          <div className="min-w-0 flex-1">
            <span className="block text-[15px] font-medium text-ink">选择权由你决定</span>
            <span className="block text-[13px] text-ink-mute">选择会保存在本机，并同步应用到页面与内嵌实验。</span>
          </div>
          <div className="flex w-full flex-wrap items-center justify-between gap-2 sm:w-auto sm:justify-end sm:gap-3">
            <Badge tone="success"><Check size={11} /> 当前{themeMode === 'light' ? '浅色' : '深色'}</Badge>
            <ThemeSwitcher compact />
          </div>
        </div>
        {themePreference === 'auto' && (
          <p className="mt-2 text-[13px] text-ink-faint">当前为自动模式，已保留按系统时间切换。</p>
        )}
      </section>

      {/* AI 导师 BYOK */}
      <section id="ai" className="cs-card scroll-mt-24 p-4 sm:p-5">
        <SectionHeader
          title="AI 导师 · 模型与密钥"
          description="自带模型服务与 API Key（BYOK）。推理费用在你自己的服务商账号结算，本站不代付；未配置时全部学习功能照常可用。"
        />
        {staticHosting ? (
          <p className="rounded-[10px] border border-line bg-paper px-4 py-3 text-[14px] leading-relaxed text-ink-mute">
            当前为 GitHub Pages 静态版，不连接云端 AI 服务；如需配置模型与使用 AI 导师，请前往完整网页版。学习、练习与数据分析功能不受影响。
          </p>
        ) : (
          <>
            <AiByokForm />
            <p className="mt-3 text-[13px] leading-relaxed text-ink-faint">
              密钥经 HTTPS 提交后由服务端 AES-GCM 加密保存，页面只回显尾号，管理员也无法查看；对话仅存本机，不同步到云端。
              配置完成后可在任意题目或卡片旁点 <Sparkles size={12} className="inline align-[-1px]" /> 图标提问，或进入
              <Link to="/ai-tutor" className="mx-1 text-accent-solid hover:underline">AI 导师页面</Link>。
            </p>
          </>
        )}
      </section>

      {/* 数据与后端 */}
      <section className="cs-card p-4 sm:p-5">
        <SectionHeader title="运行环境" description={staticHosting ? 'GitHub Pages 静态部署：不连接云端后端，学习数据仅保存在当前浏览器。' : '程序运行于本机，学习数据仅保存在当前浏览器。'} />
        <details className="rounded-[10px] border border-line bg-paper px-4 py-3">
          <summary className="cs-focus cursor-pointer list-none text-[14px] font-medium text-ink-mute hover:text-ink">运行环境说明</summary>
          <ul className="mt-3 divide-y divide-line">
          {[
            { icon: Database, name: '云端数据库', desc: '账号学习记录与偏好同步', status: localMode ? '完整网页版可用' : user ? '已连接' : '登录后连接' },
            { icon: Sparkles, name: 'AI 导师服务', desc: '自带模型服务与 API Key（BYOK）', status: staticHosting ? '完整网页版可用' : byok?.configured ? `已配置 ${byok.connections.length} 家` : '未配置' },
            { icon: Globe, name: '内容同步', desc: '教材资料导入与版本更新', status: '未接入' },
          ].map((s) => (
            <li key={s.name} className="flex items-center gap-3.5 py-3.5 first:pt-0 last:pb-0">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-paper-sunken text-ink-mute">
                <s.icon size={16} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-medium text-ink">{s.name}</span>
                <span className="block truncate text-[14px] text-ink-mute">{s.desc}</span>
              </span>
              <Badge tone="neutral">{s.status}</Badge>
            </li>
          ))}
          </ul>
        </details>
        <div className="mt-3 flex flex-wrap items-center gap-3 rounded-[10px] border border-line bg-paper px-4 py-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-paper-sunken text-ink-mute">
            <HardDrive size={16} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-medium text-ink">本地服务</span>
            <span className="block text-[14px] text-ink-mute">{staticHosting ? 'GitHub Pages 静态托管，不运行服务端进程' : '程序运行于本机，学习偏好仅保存于本机浏览器'}</span>
          </span>
          <Badge tone={service === 'local' ? 'success' : service === 'stopped' ? 'danger' : 'neutral'}>
            {service === 'checking' ? '检测中' : service === 'local' ? '运行中' : service === 'dev' ? '开发模式' : service === 'static' ? '静态托管' : '已停止'}
          </Badge>
          {service === 'local' && (
            <Button variant="secondary" size="sm" onClick={stopService}>
              <Power size={13} /> 停止服务
            </Button>
          )}
        </div>
      </section>

      {/* 学习记录与备份 */}
      <section className="cs-card p-4 sm:p-5">
        <SectionHeader
          title="学习记录与备份"
          description="备份包含学习进度、练习、错题、数学实验与偏好。引导解题的训练报告可在工具内的「学习档案」单独导出。"
        />
        <div className="flex flex-wrap items-center gap-3 rounded-[10px] border border-line bg-paper px-4 py-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-paper-sunken text-ink-mute">
            <HardDrive size={16} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-medium text-ink">本地存储状态</span>
            <span className="block text-[14px] text-ink-mute">
              {healthy
                ? `已读卡片 ${studiedCount} 张 · 已完成 ${stats.answered} 题（累计作答 ${stats.attemptTotal} 次） · 错题 ${stats.wrongTotal} 道`
                : '存储不可用：进度仅保留在本次会话，关闭页面后将丢失，请立即导出备份。'}
            </span>
          </span>
          <Badge tone={healthy ? 'success' : 'danger'}>{healthy ? '保存正常' : '保存失败'}</Badge>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              downloadBackup()
              notify('已导出学习记录备份')
            }}
          >
            <Download size={13} /> 导出备份
          </Button>
        </div>
        <div className="mt-3 flex flex-wrap items-end gap-3 rounded-[10px] border border-line bg-paper px-4 py-3">
          <FilterSelect
            label="导入策略"
            value={importStrategy}
            onChange={(value) => setImportStrategy(value as ImportStrategy)}
            options={[
              { value: 'merge', label: '安全合并（推荐，保留现有历史）' },
              { value: 'overwrite', label: '覆盖（仅替换备份中包含的段落）' },
            ]}
          />
          <input
            ref={importInput}
            type="file"
            accept=".json,application/json"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0]
              if (file) void restoreBackup(file)
            }}
          />
          <Button size="sm" onClick={() => importInput.current?.click()}>
            <Upload size={13} /> 选择备份并导入
          </Button>
          <span className="pb-2 text-[13px] text-ink-mute">导入前会自动备份当前状态；校验失败将保持原数据不变。</span>
        </div>
        {importStatus && (
          <p role={importStatus.tone === 'danger' ? 'alert' : 'status'} className={`mt-3 text-[14px] ${importStatus.tone === 'success' ? 'text-success' : 'text-danger'}`}>
            {importStatus.text}
          </p>
        )}
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-5 text-[14px] text-ink-faint">
        <span>Calculus Studio v2.0 · 第一阶段框架版</span>
        <span>本地化运行 · 组件化工程 · 内置公式排版引擎</span>
        <span>Copyright © 蒋林宏</span>
      </footer>
    </PageContainer>
  )
}
