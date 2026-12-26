import { useMemo } from 'react'
import { Katex } from '@/components/ui/Katex'

export function MathText({ text, className = '' }: { text: string; className?: string }) {
  const parts = useMemo(() => text.split(/\$([^$]+)\$/g), [text])
  return (
    <span className={className}>
      {parts.map((p, i) =>
        i % 2 === 1 ? <Katex key={i} expr={p} /> : <span key={i}>{p}</span>,
      )}
    </span>
  )
}