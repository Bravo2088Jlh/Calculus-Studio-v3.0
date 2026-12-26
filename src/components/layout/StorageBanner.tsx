import { AlertTriangle, Download } from 'lucide-react'
import { useStorageHealth } from '@/services/storage'
import { useApp } from '@/context/AppContext'

export function StorageBanner() {
  const healthy = useStorageHealth()
  const { notify } = useApp()
  if (healthy) return null
  const exportBackup = () => {
    // backup 模块聚合全部学习数据与题库引擎，仅在点击导出时加载。
    void import('@/services/backup').then(({ downloadBackup }) => {
      downloadBackup()
      notify('已导出学习记录备份')
    }).catch(() => notify('导出备份失败，请稍后重试'))
  }
  return (
    <div
      role="alert"
      className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-2 border-b border-warning/25 bg-warning-soft px-4 py-2.5 text-[14px] text-warning sm:px-6"
    >
      <AlertTriangle size={15} className="shrink-0" />
      <span className="min-w-0 flex-1 leading-relaxed">
        本地存储不可用（可能处于隐私模式或存储已满）。学习进度仅保留在本次会话，关闭页面后将丢失，建议立即导出备份。
      </span>
      <button
        onClick={exportBackup}
        className="cs-focus inline-flex shrink-0 items-center gap-1.5 rounded-md border border-warning/40 bg-paper-raised px-2.5 py-1 text-[13.5px] font-semibold text-warning transition-colors hover:bg-warning-soft"
      >
        <Download size={13} /> 导出备份
      </button>
    </div>
  )
}