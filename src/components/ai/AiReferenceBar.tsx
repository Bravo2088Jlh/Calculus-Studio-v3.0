import { useState } from 'react'
import { ChevronDown, Link2, Paperclip, X } from 'lucide-react'
import { aiStore, referenceLabel, useAi } from '@/services/ai'
import { AiMarkdown } from './AiMarkdown'

/** 输入框上方的引用状态条：可展开核对、可移除、可换一题（再点任意资源的 AI 按钮即可）。 */
export function AiReferenceBar() {
  const { reference, allowPersonalData } = useAi()
  const [expanded, setExpanded] = useState(false)
  if (!reference) return null
  const detail = [reference.stem, ...(reference.options ?? [])].filter(Boolean).join('\n\n')
  return (
    <div className="relative rounded-[10px] border border-accent/30 bg-accent-50/70 px-2.5 py-2 max-lg:[@media(max-height:700px)]:py-1.5">
      <div className="flex items-start gap-2">
        <Paperclip size={14} className="mt-[3px] shrink-0 text-accent-solid" aria-hidden />
        <div className="min-w-0 flex-1 max-lg:[@media(max-height:700px)]:flex max-lg:[@media(max-height:700px)]:items-center max-lg:[@media(max-height:700px)]:gap-2">
          <p className="truncate text-[13.5px] font-semibold text-ink max-lg:[@media(max-height:700px)]:min-w-0">
            已引用{referenceLabel(reference)}
            <span className="ml-1.5 font-normal text-ink-mute">
              {[reference.textbook, reference.sectionTitle].filter(Boolean).join(' · ')}
            </span>
          </p>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="cs-focus mt-1 inline-flex items-center gap-1 rounded text-[12.5px] text-accent-solid hover:underline max-lg:[@media(max-height:700px)]:mt-0 max-lg:[@media(max-height:700px)]:shrink-0"
          >
            <ChevronDown size={13} className={expanded ? 'rotate-180 transition-transform' : 'transition-transform'} />
            {expanded ? '收起原文' : '查看携带内容'}
          </button>
        </div>
        <button
          type="button"
          onClick={() => aiStore.clearReference()}
          aria-label="移除当前引用"
          title="移除当前引用"
          className="cs-focus shrink-0 rounded p-1 text-ink-mute transition-colors hover:bg-paper-sunken hover:text-ink"
        >
          <X size={14} />
        </button>
      </div>
      {expanded && (
        <div className="mt-2 max-h-[min(8rem,22dvh)] space-y-2 overflow-y-auto overscroll-contain border-t border-accent/20 pt-2 max-lg:[@media(max-height:700px)]:absolute max-lg:[@media(max-height:700px)]:inset-x-0 max-lg:[@media(max-height:700px)]:bottom-full max-lg:[@media(max-height:700px)]:mb-2 max-lg:[@media(max-height:700px)]:max-h-[min(10rem,40dvh)] max-lg:[@media(max-height:700px)]:rounded-lg max-lg:[@media(max-height:700px)]:border max-lg:[@media(max-height:700px)]:border-accent/40 max-lg:[@media(max-height:700px)]:bg-paper-raised max-lg:[@media(max-height:700px)]:px-3 max-lg:[@media(max-height:700px)]:py-2 max-lg:[@media(max-height:700px)]:shadow-modal">
          {detail
            ? <AiMarkdown text={detail.slice(0, 1200)} className="text-[14.5px] leading-relaxed text-ink-soft" />
            : <p className="text-[13.5px] text-ink-mute">该引用只携带标题与知识点，无题干正文。</p>}
          {(reference.concepts?.length ?? 0) > 0 && (
            <p className="flex flex-wrap items-center gap-1 text-[12.5px] text-ink-mute">
              <Link2 size={12} aria-hidden />
              {(reference.concepts ?? []).slice(0, 8).map((c) => (
                <span key={c} className="rounded bg-paper-sunken px-1.5 py-0.5 text-ink-soft">{c}</span>
              ))}
            </p>
          )}
          <p className="text-[12px] leading-relaxed text-ink-faint">
            {reference.userAnswer
              ? allowPersonalData
                ? '已授权：本次会带上你的作答内容。'
                : '检测到作答内容，默认不发送；勾选下方「允许传输我的作答内容」后才会提交。'
              : '本次未携带你的作答。'}
            {' '}标准答案与解析按教学模式自动取舍。
          </p>
        </div>
      )}
    </div>
  )
}
