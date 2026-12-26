import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Lightbulb,
} from 'lucide-react'
import type { CardKind, CourseCard } from '@/data/types'
import { CARD_TAG_META, KIND_LABEL } from '@/data/types'
import { findExample } from '@/data/courses'
import { visibleCardTags } from '@/data/enhancements/cardTags'
import { MathText } from '@/components/ui/MathText'
import { Katex } from '@/components/ui/Katex'
import { Badge } from '@/components/ui/Badge'
import { AiAskButton } from '@/components/ai/AiAskButton'
import { cardReference } from '@/services/aiReference'
import { formatSource } from '@/services/sourceLabel'
import { assetUrl } from '@/utils/assetUrl'

const KIND_TONE: Record<CardKind, 'info' | 'brand' | 'success' | 'neutral' | 'warning'> = {
  definition: 'info',
  theorem: 'brand',
  corollary: 'info',
  formula: 'neutral',
  method: 'success',
}

interface CardViewProps {
  card: CourseCard
  studied: boolean
  onToggleStudied?: () => void
  onJumpExamples?: (card: CourseCard) => void
  context?: string
  universityId?: string
}

export function CardView({ card, studied, onToggleStudied, onJumpExamples, context, universityId = 'dlut' }: CardViewProps) {
  const navigate = useNavigate()
  const [showFullBody, setShowFullBody] = useState(false)
  const examples = (card.exampleIds ?? []).map((id) => findExample(universityId, id)).filter((r) => r !== undefined)
  const tags = visibleCardTags(card.tags ?? [])
  const bodyLength = card.body.join('').replace(/\$[^$]*\$/g, '').length
  const collapsible = bodyLength > 300 && card.body.length > 2
  const visibleBody = collapsible && !showFullBody ? card.body.slice(0, 2) : card.body
  const sourceText = formatSource(universityId, card.source, card.pages)

  return (
    <article id={`card-${card.id}`} className="cs-card scroll-mt-[130px] p-4 sm:p-5">
      <div className="flex flex-wrap items-start gap-2">
        <Badge tone={KIND_TONE[card.kind]}>{KIND_LABEL[card.kind]}</Badge>
        {tags.map((tag) => (
          <Badge key={tag} tone={CARD_TAG_META[tag].tone}>{CARD_TAG_META[tag].label}</Badge>
        ))}
        <h3 className="order-first w-full min-w-0 text-[18px] font-semibold leading-snug text-ink sm:order-none sm:w-auto sm:flex-1">{card.title}</h3>
        <div className="ml-auto flex shrink-0 items-center gap-2">
          <AiAskButton reference={() => cardReference(universityId, card)} title={`询问 AI 导师：${card.title}`} />
          {onToggleStudied && (
            <button
              onClick={onToggleStudied}
              className={`cs-focus inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border px-2.5 py-1 text-[14px] font-medium transition-colors ${
                studied
                  ? 'border-success/25 bg-success-soft text-success'
                  : 'border-line bg-paper-raised text-ink-mute hover:border-line-strong hover:text-ink'
              }`}
              aria-pressed={studied}
            >
              {studied ? <CheckCircle2 size={13} /> : <Circle size={13} />}
              {studied ? '已学' : '标记已学'}
            </button>
          )}
        </div>
      </div>
      {context && <div className="mt-1 text-[14px] text-ink-faint">{context}</div>}

      <p className="mt-2.5 text-[16px] leading-relaxed text-ink-mute">
        <MathText text={card.brief} />
      </p>

      <div className="mt-3 space-y-2.5">
        {visibleBody.map((p, i) => (
          <p key={i} className="text-[17px] leading-relaxed text-ink-soft">
            <MathText text={p} />
          </p>
        ))}
      </div>
      {collapsible && (
        <button
          onClick={() => setShowFullBody((value) => !value)}
          className="cs-focus mt-2 inline-flex items-center gap-1 rounded text-[14px] font-medium text-accent hover:underline"
          aria-expanded={showFullBody}
        >
          {showFullBody ? '收起长文' : '展开长文'}
        </button>
      )}

      {!!card.formulas?.length && (
        <div className="mt-3.5 space-y-2">
          {card.formulas.map((f, i) => (
            <div key={i} className="overflow-x-auto rounded-lg border border-line bg-paper px-4 py-2.5 text-ink">
              <Katex block expr={f} />
            </div>
          ))}
        </div>
      )}

      {!!card.figure && (
        <figure className="mt-3.5 rounded-lg border border-line bg-paper px-4 py-3">
          <img src={assetUrl(card.figure.src)} alt={`${card.title} 示意图`} className="cs-figure mx-auto w-full max-w-[600px]" />
          <figcaption className="mt-2 text-center text-[14.5px] leading-relaxed text-ink-mute">
            <MathText text={card.figure.caption} />
          </figcaption>
        </figure>
      )}

      {!!card.tips?.length && (
        <ul className="mt-3.5 space-y-1.5 rounded-lg border border-line bg-paper-sunken/50 px-3.5 py-3">
          {card.tips.map((t, i) => (
            <li key={i} className="flex gap-2 text-[15px] leading-relaxed text-ink-mute">
              <Lightbulb size={14} className="mt-0.5 shrink-0 text-warning" />
              <span>
                <MathText text={t} />
              </span>
            </li>
          ))}
        </ul>
      )}

      {card.editorNote && (
        <div className="mt-3 flex items-start gap-2 rounded-lg border border-warning/25 bg-warning-soft px-3.5 py-2.5 text-[15px] leading-relaxed text-warning">
          <AlertTriangle size={15} className="mt-0.5 shrink-0" />
          <span>
            <MathText text={card.editorNote} />
          </span>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-3">
        <button
          onClick={() =>
            onJumpExamples
              ? onJumpExamples(card)
              : navigate(`/universities/${universityId}/learn/${card.sectionId}?tab=examples&card=${card.id}`)
          }
          disabled={examples.length === 0}
          className="cs-focus inline-flex items-center gap-1.5 rounded-md border border-line bg-paper-raised px-2.5 py-1 text-[14px] font-medium text-ink-soft transition-colors hover:border-accent-100 hover:bg-accent-50 hover:text-accent disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:border-line disabled:hover:bg-paper-raised disabled:hover:text-ink-soft"
          title={examples.length === 0 ? '该知识点暂无关联例题' : '进入本节课堂例题并定位本知识点例题'}
        >
          <BookOpen size={13} /> 课堂例题{examples.length > 0 ? `（${examples.length}）` : ''}
          {examples.length > 0 && <ArrowRight size={12} />}
        </button>
        <span className="ml-auto text-[14px] text-ink-faint">来源：{sourceText}</span>
      </div>
    </article>
  )
}