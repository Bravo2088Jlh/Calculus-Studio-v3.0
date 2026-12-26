import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronUp, AlertTriangle, BookOpen, PencilLine, Target, Tags } from 'lucide-react'
import type { CourseExample } from '@/data/types'
import { MathText } from '@/components/ui/MathText'
import { Badge } from '@/components/ui/Badge'
import { cardForExample, reviewUrlForSection, sectionLinks } from '@/services/knowledgeLinks'
import { resolveSection } from '@/data/courses'
import { AiAskButton } from '@/components/ai/AiAskButton'
import { exampleReference } from '@/services/aiReference'
import { formatSource } from '@/services/sourceLabel'

interface ExampleBlockProps {
  example: CourseExample
  context?: string
  highlight?: boolean
  universityId?: string
  sectionId?: string
}

const HEADER_LINK = 'cs-focus inline-flex items-center gap-1 rounded text-[13px] font-medium text-accent transition-colors hover:underline'

export function ExampleBlock({ example, context, highlight, universityId, sectionId }: ExampleBlockProps) {
  const [open, setOpen] = useState(!!highlight)
  const links = sectionLinks(universityId, sectionId ?? example.sectionId)
  const card = universityId ? cardForExample(universityId, example) : null
  const reviewUrl = links ? reviewUrlForSection(links.universityId, links.sectionId, card?.id) : null
  const sourceText = formatSource(universityId ?? resolveSection(example.sectionId)?.universityId, example.source, example.pages)
  return (
    <article
      className={`rounded-[10px] border transition-colors ${
        highlight ? 'border-accent-300 bg-accent-50/40 ring-2 ring-accent-200/60' : 'border-line bg-paper-raised'
      }`}
    >
      <div className="px-4 py-3.5 sm:px-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[16px] font-semibold text-ink">{example.label}</span>
          {highlight && <Badge tone="info">本知识点例题</Badge>}
          {context && <span className="text-[14px] text-ink-faint">{context}</span>}
          <Badge tone="neutral">{sourceText}</Badge>
          <AiAskButton
            className="ml-auto"
            title={`询问 AI 导师：${example.label}`}
            reference={() => exampleReference(universityId ?? resolveSection(example.sectionId)?.universityId ?? '', example)}
          />
          {(reviewUrl || (links && links.exerciseCount > 0)) && (
            <div className="flex flex-wrap items-center gap-3">
              {reviewUrl && (
                <Link to={reviewUrl} className={HEADER_LINK} title={card ? `回到知识卡片「${card.title}」` : '回到本节知识卡片'}>
                  <BookOpen size={13} /> 知识卡片
                </Link>
              )}
              {links && links.exerciseCount > 0 && (
                <Link to={links.exercisesUrl} className={HEADER_LINK} title={`进入本节练习（${links.exerciseCount} 题）`}>
                  <PencilLine size={13} /> 本节练习
                </Link>
              )}
            </div>
          )}
        </div>
        <div className="mt-2 text-[18px] leading-relaxed text-ink">
          <MathText text={example.problem} />
        </div>
        <button
          onClick={() => setOpen((v) => !v)}
          className="cs-focus mt-3 inline-flex items-center gap-1 rounded-md border border-line bg-paper px-2.5 py-1 text-[15px] font-medium text-accent transition-colors hover:border-accent-100 hover:bg-accent-50"
          aria-expanded={open}
        >
          {open ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          {open ? '收起' : '查看解析'}
        </button>
      </div>
      {open && (
        <div className="animate-fade-in border-t border-line bg-paper px-4 py-4 sm:px-5">
          {!!example.approach?.length && (
            <div className="mb-3.5 rounded-lg border border-info/20 bg-info-soft/60 px-3.5 py-3">
              <p className="flex items-center gap-1.5 text-[14px] font-semibold text-info">
                <Target size={14} /> 解题思路
              </p>
              <ul className="mt-1.5 space-y-1.5">
                {example.approach.map((step, i) => (
                  <li key={i} className="flex gap-2 text-[16px] leading-relaxed text-ink-soft">
                    <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-info" />
                    <span className="min-w-0"><MathText text={step} /></span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {!!example.knowledgePoints?.length && (
            <div className="mb-3 flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-[13px] text-ink-mute"><Tags size={13} /> 对应知识点</span>
              {example.knowledgePoints.map((point) => (
                <Badge key={point} tone="neutral">{point}</Badge>
              ))}
            </div>
          )}
          <ol className="space-y-2.5">
            {example.solution.map((step, i) => (
              <li key={i} className="flex gap-2.5 text-[17px] leading-relaxed text-ink-soft">
                <span className="mt-0.5 shrink-0 font-mono text-[14px] text-ink-faint">{i + 1}.</span>
                <span className="min-w-0">
                  <MathText text={step} />
                </span>
              </li>
            ))}
          </ol>
          {example.answer && (
            <div className="mt-3.5 rounded-lg border border-accent-100 bg-accent-50 px-3.5 py-2.5 text-[17px] text-ink">
              <span className="mr-2 text-[14px] font-semibold uppercase tracking-wide text-accent">结论</span>
              <MathText text={example.answer} />
            </div>
          )}
          {example.keyMethod && (
            <div className="mt-3 rounded-lg border border-line bg-paper-sunken/50 px-3.5 py-2.5 text-[15px] leading-relaxed text-ink-mute">
              <span className="mr-2 font-semibold text-ink-soft">核心方法</span>
              <MathText text={example.keyMethod} />
            </div>
          )}
          {example.commonError && (
            <div className="mt-3 flex items-start gap-2 rounded-lg border border-warning/25 bg-warning-soft px-3.5 py-2.5 text-[15px] leading-relaxed text-warning">
              <AlertTriangle size={15} className="mt-0.5 shrink-0" />
              <span><span className="font-semibold">常见错误 </span><MathText text={example.commonError} /></span>
            </div>
          )}
          {example.editorNote && (
            <div className="mt-3 flex items-start gap-2 rounded-lg border border-warning/25 bg-warning-soft px-3.5 py-2.5 text-[15px] leading-relaxed text-warning">
              <AlertTriangle size={15} className="mt-0.5 shrink-0" />
              <span>
                <MathText text={example.editorNote} />
              </span>
            </div>
          )}
        </div>
      )}
    </article>
  )
}