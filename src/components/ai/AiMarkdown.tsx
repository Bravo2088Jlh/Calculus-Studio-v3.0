import { Fragment, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Katex } from '@/components/ui/Katex'

/**
 * 模型输出不可信：全部按 React 节点拼装，不使用 dangerouslySetInnerHTML。
 * 只支持 Markdown 的常用子集，链接只放行站内路由。
 */
const SAFE_HREF = /^\/(?:universities|learn|exercises|cross|quiz|randomized-quiz|wrong|wrong-questions|graph|knowledge-graph|knowledge-cards|formulas|formula-reference|solver|lab|account|settings|ai-tutor)(?:[/?#][A-Za-z0-9_\-.:/?=&%#]*)?$/

function isSafeHref(url: string) {
  return SAFE_HREF.test(url) && !url.slice(1).includes('//') && !url.split(/[/?#]/).includes('..')
}

const MATH = /\$\$([^$]+?)\$\$|\$([^$\n]+?)\$/g

function renderInline(text: string, keyBase: string): ReactNode[] {
  const nodes: ReactNode[] = []
  let rest = text
  let index = 0
  MATH.lastIndex = 0
  let match = MATH.exec(rest)
  while (match) {
    if (match.index > 0) nodes.push(...renderPlain(rest.slice(0, match.index), `${keyBase}-p${index}`))
    nodes.push(<Katex key={`${keyBase}-m${index}`} expr={(match[1] ?? match[2]).trim()} block={!!match[1]} />)
    rest = rest.slice(match.index + match[0].length)
    index += 1
    MATH.lastIndex = 0
    match = MATH.exec(rest)
  }
  nodes.push(...renderPlain(rest, `${keyBase}-tail`))
  return nodes
}

const TOKEN = /`([^`\n]+)`|\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*\n]+)\*\*|__([^_\n]+)__|(?<![\w*])[*_]([^*\s_][^*_\n]*?)\1(?![\w*])/g
const LINK_ONLY = /^[A-Za-z][A-Za-z0-9+.-]*:\/\/\S+$/

function renderPlain(text: string, keyBase: string): ReactNode[] {
  const nodes: ReactNode[] = []
  let rest = text
  let index = 0
  TOKEN.lastIndex = 0
  let match = TOKEN.exec(rest)
  while (match) {
    if (match.index > 0) nodes.push(<Fragment key={`${keyBase}-t${index}`}>{rest.slice(0, match.index)}</Fragment>)
    const key = `${keyBase}-k${index}`
    if (match[1] !== undefined) nodes.push(<code key={key} className="rounded bg-paper-sunken px-1 py-0.5 font-mono text-[0.92em] text-ink">{match[1]}</code>)
    else if (match[2] !== undefined) {
      const label = match[2]
      const href = match[3] ?? ''
      nodes.push(isSafeHref(href)
        ? <Link key={key} to={href} className="font-medium text-accent-solid underline decoration-accent/40 underline-offset-2 hover:decoration-accent">{renderPlain(label, `${key}-label`)}</Link>
        : <span key={key} title="仅支持站内链接">{label}<span className="ml-1 text-[0.82em] text-ink-faint">（外部链接未采用）</span></span>)
    } else if (match[3] !== undefined || match[4] !== undefined) {
      nodes.push(<strong key={key} className="font-semibold text-ink">{renderPlain(match[3] ?? match[4] ?? '', `${key}-in`)}</strong>)
    } else {
      nodes.push(<em key={key}>{renderPlain(match[5] ?? '', `${key}-in`)}</em>)
    }
    rest = rest.slice(match.index + match[0].length)
    index += 1
    TOKEN.lastIndex = 0
    match = TOKEN.exec(rest)
  }
  if (rest.trim() && LINK_ONLY.test(rest.trim())) {
    nodes.push(<span key={`${keyBase}-bare`} className="break-all text-ink-faint">{rest.trim()}</span>)
  } else if (rest) {
    nodes.push(<Fragment key={`${keyBase}-end`}>{rest}</Fragment>)
  }
  return nodes
}

interface Block {
  type: 'heading' | 'paragraph' | 'list' | 'code' | 'quote' | 'rule'
  depth?: number
  lines?: string[]
  ordered?: boolean
  language?: string
  text?: string
}

function parseBlocks(source: string): Block[] {
  const lines = source.replace(/\r\n?/g, '\n').split('\n')
  const blocks: Block[] = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) { i += 1; continue }
    const fence = line.match(/^\s*```(.*)$/)
    if (fence) {
      const body: string[] = []
      i += 1
      while (i < lines.length && !/^\s*```/.test(lines[i])) body.push(lines[i++])
      i += 1
      blocks.push({ type: 'code', language: fence[1].trim(), text: body.join('\n') })
      continue
    }
    const heading = line.match(/^(#{1,4})\s+(.*)$/)
    if (heading) {
      blocks.push({ type: 'heading', depth: heading[1].length, lines: [heading[2].trim()] })
      i += 1
      continue
    }
    if (/^\s*([-*_]\s*){3,}$/.test(line)) {
      blocks.push({ type: 'rule' })
      i += 1
      continue
    }
    if (/^\s*>\s?/.test(line)) {
      const body: string[] = []
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) body.push(lines[i++].replace(/^\s*>\s?/, ''))
      blocks.push({ type: 'quote', lines: body })
      continue
    }
    const bullet = /^\s*([-*+]|\d+[.)])\s+/
    if (bullet.test(line)) {
      const ordered = /^\s*\d+[.)]\s+/.test(line)
      const items: string[] = []
      while (i < lines.length && bullet.test(lines[i])) {
        let item = lines[i].replace(bullet, '')
        i += 1
        while (i < lines.length && lines[i].trim() && !bullet.test(lines[i]) && !/^\s*(#{1,4}\s|```|>\s)/.test(lines[i])) {
          item += `\n${lines[i].trim()}`
          i += 1
        }
        items.push(item)
      }
      blocks.push({ type: 'list', ordered, lines: items })
      continue
    }
    const body: string[] = [line]
    i += 1
    while (i < lines.length && lines[i].trim() && !/^\s*(#{1,4}\s|```|>\s|([-*+]|\d+[.)])\s)/.test(lines[i])) body.push(lines[i++])
    blocks.push({ type: 'paragraph', lines: body })
  }
  return blocks
}

const HEADING_CLASS: Record<number, string> = {
  1: 'mt-4 mb-2 text-[19px] font-semibold text-ink first:mt-0',
  2: 'mt-3.5 mb-1.5 text-[17.5px] font-semibold text-ink first:mt-0',
  3: 'mt-3 mb-1 text-[16.5px] font-semibold text-ink first:mt-0',
  4: 'mt-2.5 mb-1 text-[16px] font-medium text-ink first:mt-0',
}

export function AiMarkdown({ text, className = '' }: { text: string; className?: string }) {
  const blocks = parseBlocks(text)
  return (
    <div className={`ai-markdown text-[16px] leading-[1.75] text-ink ${className}`}>
      {blocks.map((block, i) => {
        const key = `b${i}`
        if (block.type === 'rule') return <hr key={key} className="my-3 border-line" />
        if (block.type === 'code') {
          return (
            <pre key={key} className="my-2 overflow-x-auto rounded-[8px] border border-line bg-paper-sunken px-3 py-2.5 text-[13.5px] leading-relaxed text-ink-soft">
              <code className="font-mono">{block.text}</code>
            </pre>
          )
        }
        if (block.type === 'heading') {
          const Tag = (`h${Math.min(block.depth ?? 2, 4)}`) as 'h2'
          return <Tag key={key} className={HEADING_CLASS[block.depth ?? 2]}>{renderInline(block.lines?.[0] ?? '', key)}</Tag>
        }
        if (block.type === 'quote') {
          return (
            <blockquote key={key} className="my-2 border-l-[3px] border-accent/40 bg-accent-50/60 px-3 py-1.5 text-[15.5px] text-ink-soft">
              {block.lines?.map((l, j) => <p key={j}>{renderInline(l, `${key}-q${j}`)}</p>)}
            </blockquote>
          )
        }
        if (block.type === 'list') {
          const Tag = block.ordered ? 'ol' : 'ul'
          return (
            <Tag key={key} className={`my-2 space-y-1 pl-5 ${block.ordered ? 'list-decimal' : 'list-disc'}`}>
              {block.lines?.map((item, j) => (
                <li key={j} className="marker:text-ink-faint">{renderInline(item, `${key}-li${j}`)}</li>
              ))}
            </Tag>
          )
        }
        return <p key={key} className="my-1.5 first:mt-0 last:mb-0">{renderInline(block.lines?.join('\n') ?? '', key)}</p>
      })}
    </div>
  )
}

/** 复制与纯文本降级用：去掉标记符号但保留 LaTeX 原文。 */
export function markdownToPlainText(text: string) {
  return text
    .replace(/^#{1,4}\s+/gm, '')
    .replace(/^\s*>\s?/gm, '')
    .replace(/\*\*|__|`/g, '')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '$1（$2）')
    .replace(/^\s*([-*+]|\d+[.)])\s+/gm, '')
    .trim()
}
