import { useMemo } from 'react'
import katex from 'katex'
import 'katex/dist/katex.min.css'

interface KatexProps {
  expr: string
  block?: boolean
  className?: string
}

export function Katex({ expr, block = false, className = '' }: KatexProps) {
  const html = useMemo(
    () =>
      katex.renderToString(expr, {
        displayMode: block,
        throwOnError: false,
        strict: false,
        trust: false,
        output: 'htmlAndMathml',
      }),
    [expr, block],
  )
  return block ? (
    <div className={className} dangerouslySetInnerHTML={{ __html: html }} />
  ) : (
    <span className={className} dangerouslySetInnerHTML={{ __html: html }} />
  )
}