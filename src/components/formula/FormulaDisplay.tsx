import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Katex } from '@/components/ui/Katex'

const MIN_READABLE_SCALE = 0.55

function splitTopLevel(source: string, separator: 'row' | 'column' | 'space'): string[] {
  const parts: string[] = []
  let braces = 0
  let environments = 0
  let start = 0

  for (let i = 0; i < source.length;) {
    if (source[i] === '{') {
      braces += 1
      i += 1
      continue
    }
    if (source[i] === '}') {
      braces = Math.max(0, braces - 1)
      i += 1
      continue
    }
    if (source[i] === '\\') {
      if (separator === 'space' && source.startsWith('\\qquad', i) && braces === 0 && environments === 0) {
        parts.push(source.slice(start, i))
        i += 6
        start = i
        continue
      }
      if (source[i + 1] === '\\') {
        if (separator === 'row' && braces === 0 && environments === 0) {
          parts.push(source.slice(start, i))
          let next = i + 2
          while (/\s/.test(source[next] ?? '')) next += 1
          if (source[next] === '[') {
            const end = source.indexOf(']', next)
            if (end !== -1) next = end + 1
          }
          start = next
          i = next
          continue
        }
        i += 2
        continue
      }
      let environmentCommand = false
      for (const [command, delta] of [['\\begin{', 1], ['\\end{', -1]] as const) {
        if (!source.startsWith(command, i)) continue
        const close = source.indexOf('}', i + command.length)
        if (close !== -1) {
          environments = Math.max(0, environments + delta)
          i = close + 1
        }
        environmentCommand = true
        break
      }
      if (environmentCommand) continue
      i += 1
      continue
    }
    if (separator === 'column' && source.startsWith('&&', i) && braces === 0 && environments === 0) {
      parts.push(source.slice(start, i))
      i += 2
      start = i
      continue
    }
    i += 1
  }
  parts.push(source.slice(start))
  return parts
}

function formulaParts(formula: string): string[] {
  const aligned = formula.match(/^\s*\\begin\{aligned\}([\s\S]*)\\end\{aligned\}\s*$/)
  const rows = aligned ? splitTopLevel(aligned[1], 'row') : [formula]
  const parts: string[] = []
  for (const row of rows) {
    for (const column of splitTopLevel(row.replace(/^\s*&/, ''), 'column')) {
      for (const piece of splitTopLevel(column, 'space')) {
        const cleaned = piece
          .replace(/^(?:\s|\\qquad|\\quad|\\,)+/, '')
          .replace(/^\s*&/, '')
          .replace(/[,;]\s*$/, '')
          .trim()
        if (cleaned) parts.push(cleaned)
      }
    }
  }
  return parts
}

function FormulaBlock({ expr }: { expr: string }) {
  const outerRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const [fit, setFit] = useState<{ scale: number; height: number; scroll: boolean }>({
    scale: 1,
    height: 0,
    scroll: false,
  })

  useLayoutEffect(() => {
    const outer = outerRef.current
    const inner = innerRef.current
    if (!outer || !inner) return
    let frame = 0
    let active = true

    const measure = () => {
      if (!active) return
      const katex = inner.querySelector('.katex')
      if (!katex) return
      inner.style.transform = 'none'
      const naturalWidth = katex.getBoundingClientRect().width
      const naturalHeight = inner.getBoundingClientRect().height
      const available = outer.clientWidth
      const raw = naturalWidth > 0 ? available / naturalWidth : 1
      const scroll = raw < MIN_READABLE_SCALE
      const scale = scroll ? 1 : Math.min(1, raw * 0.995)
      inner.style.transform = scale < 1 ? `scale(${scale})` : 'none'
      const height = naturalHeight * scale
      setFit((previous) =>
        previous.scale === scale && previous.height === height && previous.scroll === scroll
          ? previous
          : { scale, height, scroll },
      )
    }

    const schedule = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(measure)
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(outer)
    measure()
    document.fonts?.ready.then(schedule)

    return () => {
      active = false
      observer.disconnect()
      window.cancelAnimationFrame(frame)
    }
  }, [expr])

  return (
    <div
      ref={outerRef}
      className={`formula-display text-[16px] sm:text-[18px] ${
        fit.scroll ? 'formula-scroll overflow-x-auto' : 'overflow-hidden'
      }`}
      style={fit.height ? { height: fit.height } : undefined}
    >
      <div ref={innerRef} className="w-max" style={{ transformOrigin: 'left top' }}>
        <Katex block expr={expr} />
      </div>
    </div>
  )
}

export function FormulaDisplay({ expr }: { expr: string }) {
  const parts = useMemo(() => formulaParts(expr), [expr])
  return (
    <div className="space-y-2.5">
      {parts.map((part, index) => (
        <FormulaBlock key={index} expr={part} />
      ))}
    </div>
  )
}