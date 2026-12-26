import { Katex } from '@/components/ui/Katex'
import { MathText } from '@/components/ui/MathText'
import type { DataTable, FormulaLine, LabNote, ReadoutGroup, ReadoutTone, TheoryBlock } from '@/lab/engine/types'

/** LabOutput 各数据块的展示组件：只做排版，不做任何数学判断。 */

const FORMULA_TONE: Record<ReadoutTone, string> = {
  default: 'border-line bg-paper-raised',
  accent: 'border-accent-100 bg-accent-50',
  success: 'border-success/25 bg-success-soft',
  warning: 'border-warning/25 bg-warning-soft',
  danger: 'border-danger/25 bg-danger-soft',
}

const VALUE_TONE: Record<ReadoutTone, string> = {
  default: 'text-ink',
  accent: 'text-accent',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-danger',
}

export function FormulaList({ items }: { items: FormulaLine[] }) {
  return (
    <div className="space-y-2">
      {items.map((f, i) => (
        <div key={i} className={`rounded-lg border px-3 py-2 ${FORMULA_TONE[f.tone ?? 'default']}`}>
          {f.label && (
            <div className="mb-1 text-[13px] font-medium tracking-wide text-ink-mute">
              <MathText text={f.label} />
            </div>
          )}
          <div className="overflow-x-auto">
            <Katex expr={f.latex} block />
          </div>
        </div>
      ))}
    </div>
  )
}

export function ReadoutGroups({ groups }: { groups: ReadoutGroup[] }) {
  return (
    <div className="space-y-4">
      {groups.map((g) => (
        <div key={g.title}>
          <div className="cs-eyebrow mb-2">{g.title}</div>
          <dl className="divide-y divide-line rounded-lg border border-line bg-paper-raised">
            {g.items.map((it, i) => (
              <div key={i} className="flex items-baseline justify-between gap-3 px-3 py-2">
                <dt className="min-w-0 text-[15px] text-ink-soft">
                  <MathText text={it.label} />
                  {it.latex && (
                    <>
                      {' '}
                      <Katex expr={it.latex} className="text-ink-mute" />
                    </>
                  )}
                  {it.note && <span className="ml-1 text-[13px] text-ink-faint">(<MathText text={it.note} />)</span>}
                </dt>
                <dd className={`shrink-0 text-right font-mono text-[16px] font-semibold ${VALUE_TONE[it.tone ?? 'default']}`}>
                  {it.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  )
}

export function TablePanel({ table }: { table: DataTable }) {
  const highlight = new Set(table.highlight ?? [])
  return (
    <div className="cs-card overflow-hidden">
      {table.caption && (
        <div className="border-b border-line px-3 py-2 text-[15px] font-medium text-ink-soft">
          <MathText text={table.caption} />
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-[15px]">
          <thead>
            <tr className="bg-paper-sunken text-left">
              {table.columns.map((c, i) => (
                <th key={i} className="px-3 py-2 font-medium text-ink-soft">
                  <MathText text={c} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {table.rows.map((row, r) => (
              <tr key={r} className={highlight.has(r) ? 'bg-accent-50' : undefined}>
                {row.map((cell, c) => (
                  <td key={c} className={`px-3 py-1.5 font-mono ${c === 0 ? 'text-ink-soft' : 'text-ink'}`}>
                    <MathText text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function NoteList({ notes }: { notes: LabNote[] }) {
  return (
    <div className="space-y-2">
      {notes.map((n, i) => (
        <div key={i} className={`rounded-lg border-l-4 px-3 py-2 ${FORMULA_TONE[n.tone ?? 'default']}`}>
          {n.title && <div className="cs-eyebrow mb-0.5">{n.title}</div>}
          <p className="text-[15px] leading-7 text-ink-soft">
            <MathText text={n.text} />
          </p>
        </div>
      ))}
    </div>
  )
}

/** 支持 **粗体** 与行内公式 $...$ 的轻量正文渲染。 */
export function RichText({ text, className = '' }: { text: string; className?: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return (
    <span className={className}>
      {parts.map((p, i) =>
        p.startsWith('**') && p.endsWith('**') && p.length > 4 ? (
          <strong key={i} className="font-semibold text-ink">
            <MathText text={p.slice(2, -2)} />
          </strong>
        ) : (
          <MathText key={i} text={p} />
        ),
      )}
    </span>
  )
}

export function TheoryPanel({ blocks }: { blocks: TheoryBlock[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((b, i) => (
        <section key={i}>
          {b.heading && <h3 className="mb-1.5 text-[17px] font-semibold text-ink">{b.heading}</h3>}
          <p className="text-[16px] leading-8 text-ink-soft">
            <RichText text={b.text} />
          </p>
          {b.formulas?.map((f, k) => (
            <div key={k} className="mt-2 overflow-x-auto rounded-lg border border-line bg-paper-sunken/70 px-3 py-2.5">
              <Katex expr={f} block />
            </div>
          ))}
        </section>
      ))}
    </div>
  )
}
