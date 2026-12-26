import { Link } from 'react-router-dom'
import { BadgeCheck } from 'lucide-react'
import type { QuizQuestion } from '@/quiz/types'
import { templateCorrection } from '@/quiz/templateCorrections'

export function TemplateCorrectionNotice({ question }: { question: QuizQuestion }) {
  const correction = templateCorrection(question)
  if (!correction) return null
  const search = new URLSearchParams({
    mode: 'free',
    chapter: String(question.chapter),
  })
  return (
    <div className="mt-3 flex flex-wrap items-start gap-x-2 gap-y-1 rounded-lg border border-warning/30 bg-warning-soft/60 px-3.5 py-2.5 text-[14px] leading-relaxed text-ink-soft">
      <span className="inline-flex items-center gap-1 font-semibold text-warning"><BadgeCheck size={14} /> 本题模板已修正（历史成绩保留）</span>
      <span className="min-w-0 flex-1">
        {correction.note || `该模板已有更新版本 v${correction.newerVersion}，新组卷将使用更新后的内容。`}
      </span>
      <Link to={`/randomized-quiz?${search.toString()}`} className="cs-focus font-medium text-accent hover:underline">去练最新版</Link>
    </div>
  )
}
