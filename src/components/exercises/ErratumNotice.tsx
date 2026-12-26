import { Link } from 'react-router-dom'
import { FileWarning } from 'lucide-react'
import type { Exercise } from '@/data/exercises/types'
import { exerciseById } from '@/data/exercises'
import { MathText } from '@/components/ui/MathText'

function latestVersionId(startId: string): string {
  let id = startId
  for (let depth = 0; depth < 20; depth++) {
    const next = exerciseById(id)?.supersededBy
    if (!next) return id
    id = next
  }
  return id
}

export function ErratumNotice({ ex, universityId }: { ex: Exercise; universityId: string }) {
  if (!ex.supersededBy && !ex.erratum) return null
  const targetId = ex.supersededBy ? latestVersionId(ex.supersededBy) : undefined
  const target = targetId ? exerciseById(targetId) : undefined
  const isCross = ex.id.startsWith('xp-') || (targetId?.startsWith('xp-') ?? false)
  const query = isCross ? 'tab=cross' : `tab=exercises&tier=${target?.difficulty ?? 'basic'}`
  return (
    <div className="mt-3 rounded-lg border border-warning/30 bg-warning-soft/60 px-3.5 py-2.5 text-[14px] leading-relaxed text-ink-soft">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1 font-semibold text-warning">
          <FileWarning size={14} /> {ex.erratum ? '本题已修正 · 历史记录保留' : '本题已有更新版本 · 历史记录保留'}
        </span>
        {ex.supersededBy && (
          <Link
            to={`/universities/${universityId}/learn/${ex.sectionId}?${query}&question=${targetId}`}
            className="cs-focus font-medium text-accent hover:underline"
          >
            查看最新版
          </Link>
        )}
      </div>
      {ex.erratum && <div className="mt-1"><MathText text={ex.erratum} /></div>}
      {!ex.erratum && target && target.id !== ex.id && (
        <div className="mt-1 text-[13px] text-ink-mute">新版修订号 {target.revision ?? 1}，题面或解析已更新。</div>
      )}
    </div>
  )
}
