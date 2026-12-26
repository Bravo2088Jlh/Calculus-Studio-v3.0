import { useCallback, useState } from 'react'
import { Sparkles } from 'lucide-react'
import { aiStore } from '@/services/ai'
import type { AiReference } from '@/services/ai'

interface AiAskButtonProps {
  /** 懒构建：只有真正点击时才组装引用，列表渲染不承担上下文拼接成本。 */
  reference: AiReference | (() => AiReference | null)
  title?: string
  className?: string
  size?: number
}

/** 十类资源通用的小型 AI 入口，不改变所在卡片布局。 */
export function AiAskButton({ reference, title = '询问 AI 导师', className = '', size = 15 }: AiAskButtonProps) {
  const [failed, setFailed] = useState(false)

  const open = useCallback(() => {
    const built = typeof reference === 'function' ? reference() : reference
    if (!built) {
      setFailed(true)
      return
    }
    aiStore.openPanel(built)
  }, [reference])

  if (failed) return null

  return (
    <button
      type="button"
      onClick={open}
      title={title}
      aria-label={title}
      className={`cs-focus inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-paper-raised text-ink-mute transition-all duration-150 hover:border-accent/60 hover:bg-accent-50 hover:text-accent-solid active:scale-[0.96] ${className}`}
    >
      <Sparkles size={size} strokeWidth={1.9} />
    </button>
  )
}
