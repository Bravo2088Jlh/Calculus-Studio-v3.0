import { useLayoutEffect, useMemo, useRef, useState, type MutableRefObject, type PointerEvent as ReactPointerEvent } from 'react'
import { FORMULA_TOPICS, FORMULA_STATS } from '@/data/formulaReference'

function entryOffset(entry: HTMLElement, nav: HTMLElement) {
  const navRect = nav.getBoundingClientRect()
  const entryRect = entry.getBoundingClientRect()
  return entryRect.top - navRect.top + nav.scrollTop
}

export function FormulaTopicNav({
  selectedId,
  filterId,
  visibleTopicIds,
  onSelect,
  onCursorMove,
  topicRefs,
}: {
  selectedId: string
  filterId: string
  visibleTopicIds: string[]
  onSelect: (id: string) => void
  onCursorMove: (id: string) => void
  topicRefs: MutableRefObject<Map<string, HTMLElement>>
}) {
  const navRef = useRef<HTMLElement>(null)
  const entryRefs = useRef(new Map<string, HTMLButtonElement>())
  const dragging = useRef(false)
  const dragged = useRef(false)
  const suppressClick = useRef(false)
  const pointerStart = useRef({ x: 0, y: 0 })
  const [cursor, setCursor] = useState({ top: 0, height: 0, visible: false })

  const cursorId = useMemo(() => visibleTopicIds.includes(selectedId) ? selectedId : 'all', [selectedId, visibleTopicIds])

  useLayoutEffect(() => {
    const nav = navRef.current
    const entry = entryRefs.current.get(cursorId)
    if (!nav || !entry) {
      setCursor((prev) => ({ ...prev, visible: false }))
      return
    }
    const update = () => {
      const top = entryOffset(entry, nav)
      const height = entry.offsetHeight
      const visible = top + height >= nav.scrollTop && top <= nav.scrollTop + nav.clientHeight
      setCursor({ top, height, visible })
    }
    update()
    nav.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    const observer = new ResizeObserver(update)
    observer.observe(nav)
    observer.observe(entry)
    return () => {
      nav.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      observer.disconnect()
    }
  }, [cursorId])

  const choose = (id: string) => {
    if (id === 'all') {
      onSelect('all')
      return
    }
    if (filterId === id) {
      onSelect('all')
      return
    }
    onSelect(id)
    window.requestAnimationFrame(() => {
      const main = navRef.current?.closest('main')
      const section = topicRefs.current.get(id)
      if (main && section) main.scrollTo({ top: main.scrollTop + section.getBoundingClientRect().top - main.getBoundingClientRect().top - 16, behavior: 'smooth' })
    })
  }

  const pickAt = (clientX: number, clientY: number) => {
    const element = document.elementFromPoint(clientX, clientY)?.closest<HTMLButtonElement>('[data-formula-topic]')
    if (!element || !navRef.current?.contains(element)) return
    const id = element.dataset.formulaTopic
    if (id && visibleTopicIds.includes(id)) onCursorMove(id)
  }

  const pointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.button !== 0) return
    dragging.current = true
    dragged.current = false
    pointerStart.current = { x: event.clientX, y: event.clientY }
    const element = document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLButtonElement>('[data-formula-topic]')
    const id = element?.dataset.formulaTopic
    if (id && visibleTopicIds.includes(id)) onCursorMove(id)
  }

  const pointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (!dragging.current) return
    if (Math.hypot(event.clientX - pointerStart.current.x, event.clientY - pointerStart.current.y) > 4) dragged.current = true
    if (dragged.current) pickAt(event.clientX, event.clientY)
  }

  const pointerUp = () => {
    if (!dragging.current) return
    dragging.current = false
    suppressClick.current = dragged.current
    window.setTimeout(() => { suppressClick.current = false }, 0)
  }

  return (
    <div className="sticky top-[88px] cs-card max-h-[calc(100vh-120px)] overflow-y-auto p-3">
      <div className="cs-eyebrow px-2 pb-2">主题目录</div>
      <nav
        ref={navRef}
        aria-label="公式主题目录"
        className="relative touch-none select-none space-y-1"
        onPointerDown={pointerDown}
        onPointerMove={pointerMove}
        onPointerUp={pointerUp}
        onPointerCancel={pointerUp}
      >
        {cursor.visible && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-1 rounded-lg bg-accent-50 ring-1 ring-inset ring-accent-100 transition-[transform,height] duration-200 ease-out"
            style={{ transform: `translateY(${cursor.top}px)`, height: cursor.height }}
          />
        )}
        {['all', ...visibleTopicIds].map((id) => {
          const topic = FORMULA_TOPICS.find((item) => item.id === id)
          const active = selectedId === id
          return (
            <button
              key={id}
              ref={(node) => {
                if (node) entryRefs.current.set(id, node)
                else entryRefs.current.delete(id)
              }}
              type="button"
              data-formula-topic={id}
              aria-pressed={active}
              onClick={() => {
                if (suppressClick.current) {
                  suppressClick.current = false
                  return
                }
                choose(id)
              }}
              className={`cs-focus relative flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[14.5px] transition-colors ${
                active ? 'text-accent' : 'text-ink-soft hover:bg-paper-sunken hover:text-ink'
              }`}
            >
              {id === 'all' ? (
                <>
                  <span className="flex-1 font-semibold">全部主题</span>
                  <span className="text-[12.5px] text-ink-faint">{FORMULA_STATS.groups}</span>
                </>
              ) : topic && (
                <>
                  <span className="font-mono text-[12.5px] text-ink-faint">{String(topic.number).padStart(2, '0')}</span>
                  <span className="min-w-0 flex-1 truncate font-medium">{topic.title}</span>
                  <span className="text-[12.5px] text-ink-faint">{topic.groups.length}</span>
                </>
              )}
            </button>
          )
        })}
      </nav>
      <div className="mt-2 border-t border-line px-2 pt-2.5 text-[12.5px] leading-relaxed text-ink-faint">
        点击筛选主题，拖动光标快速浏览；再次点击当前主题返回全部。
      </div>
    </div>
  )
}
