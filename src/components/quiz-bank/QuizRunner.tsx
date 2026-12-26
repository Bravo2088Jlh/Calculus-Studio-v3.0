import { Bookmark, BookmarkCheck, ChevronLeft, ChevronRight, Flag, Send } from 'lucide-react'
import { QUIZ_QUESTIONS } from '@/data/quiz-bank'
import { DIFFICULTY_LABELS } from '@/data/quiz-bank/chapters'
import { displayedOption, questionForItem } from '@/quiz/paper'
import type { QuizAnswer, QuizDraft, QuizOptionId } from '@/quiz/types'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { MathText } from '@/components/ui/MathText'
import { QuizGuideButton } from './QuizGuideButton'
import { TemplateCorrectionNotice } from './TemplateCorrectionNotice'
import { AiAskButton } from '@/components/ai/AiAskButton'
import { quizReference } from '@/services/aiReference'

interface QuizRunnerProps {
  draft: QuizDraft
  onAnswer: (questionId: string, answer: QuizAnswer) => void
  onResponse: (questionId: string, text: string) => void
  onToggleMarked: (questionId: string) => void
  onGoTo: (index: number) => void
  onSubmit: () => void
  onBack: () => void
}

const KIND_LABELS = { choice: '单项选择题', truefalse: '判断题', solution: '解答题', proof: '证明题' } as const

export function QuizRunner({ draft, onAnswer, onResponse, onToggleMarked, onGoTo, onSubmit, onBack }: QuizRunnerProps) {
  const { paper, answers, marked, currentIndex } = draft
  const item = paper.items[currentIndex]
  const question = questionForItem(item, QUIZ_QUESTIONS)
  const answer = answers[question.id]
  const responses = draft.responses ?? {}
  const isAnswered = (questionId: string) => {
    const target = questionForItem(paper.items.find((paperItem) => paperItem.questionId === questionId) ?? item, QUIZ_QUESTIONS)
    return target.kind === 'solution' || target.kind === 'proof'
      ? Boolean(responses[questionId]?.trim())
      : Boolean(answers[questionId])
  }
  const answeredCount = paper.items.filter((paperItem) => isAnswered(paperItem.questionId)).length
  const isMarked = marked.includes(question.id)
  const chapterName = `第${question.chapter}章`

  const submit = () => {
    const missing = paper.items.length - answeredCount
    if (missing > 0 && !window.confirm(`还有 ${missing} 题未作答。客观题未答将计错，开放题可在成绩页对照标准解答后自评。确定提交试卷吗？`)) return
    onSubmit()
  }

  return (
    <div className="space-y-4">
      <section className="cs-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[20px] font-semibold text-ink">{currentIndex + 1}</span>
              <span className="text-[15px] text-ink-mute">/ {paper.items.length} 题</span>
              <Badge tone={paper.source === 'wrong' ? 'warning' : 'brand'}>{paper.source === 'wrong' ? '错题重练' : paper.config.mode === 'review' ? '已答题复习' : '随机练习'}</Badge>
            </div>
            <p className="mt-1 text-[13px] text-ink-mute">已作答 {answeredCount} 题 · 已标记 {marked.length} 题 · 进度自动保存</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="ghost" size="sm" onClick={onBack}>返回组卷</Button>
            <Button size="sm" onClick={submit}><Send size={14} /> 提交试卷</Button>
          </div>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-paper-sunken">
          <div className="h-full rounded-full bg-accent-solid transition-[width] duration-300" style={{ width: `${(answeredCount / paper.items.length) * 100}%` }} />
        </div>
      </section>

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_240px]">
        <section className="cs-card min-w-0 p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              <Badge tone="neutral">{chapterName}</Badge>
              <Badge tone="info">{question.topic}</Badge>
              <Badge tone={question.difficulty === 'basic' ? 'success' : question.difficulty === 'intermediate' ? 'warning' : 'danger'}>
                {DIFFICULTY_LABELS[question.difficulty]}
              </Badge>
              <Badge tone="neutral">{KIND_LABELS[question.kind]}</Badge>
              <AiAskButton
                title="询问 AI 导师：这道题库题目"
                reference={() => quizReference(
                  question.textbook,
                  question,
                  question.kind === 'solution' || question.kind === 'proof'
                    ? responses[question.id] ?? ''
                    : typeof answer === 'string' ? answer : '',
                )}
              />
            </div>
            <button
              type="button"
              onClick={() => onToggleMarked(question.id)}
              aria-pressed={isMarked}
              className={`cs-focus inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[14px] font-medium transition-colors ${isMarked ? 'bg-warning-soft text-warning' : 'text-ink-mute hover:bg-paper-sunken hover:text-ink'}`}
            >
              {isMarked ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
              {isMarked ? '已标记' : '标记题目'}
            </button>
          </div>

          <div className="mt-4"><QuizGuideButton question={question} /></div>
          <TemplateCorrectionNotice question={question} />
          <div className="mt-4 text-[18px] font-medium leading-[1.85] text-ink sm:text-[19px]">
            <MathText text={question.stem} />
          </div>

          {question.kind === 'choice' ? (
            <div className="mt-6 space-y-2.5">
              {item.optionOrder.map((optionId) => {
                const displayed = displayedOption(question, item, optionId as QuizOptionId)
                if (!displayed) return null
                const selected = answer === optionId
                return (
                  <button
                    key={optionId}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onAnswer(question.id, optionId)}
                    className={`cs-focus flex w-full items-start gap-3 rounded-[10px] border px-4 py-3.5 text-left transition-all ${
                      selected ? 'border-accent bg-accent-50/70 shadow-[0_1px_2px_rgba(16,58,124,0.08)]' : 'border-line bg-paper-raised hover:border-line-strong hover:bg-paper-sunken/50'
                    }`}
                  >
                    <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border font-mono text-[14px] font-semibold ${selected ? 'border-accent-solid bg-accent-solid text-white' : 'border-line-strong bg-paper text-ink-mute'}`}>
                      {displayed.label}
                    </span>
                    <span className="min-w-0 flex-1 text-[16px] leading-[1.75] text-ink sm:text-[17px]"><MathText text={displayed.option.text} /></span>
                  </button>
                )
              })}
            </div>
          ) : question.kind === 'truefalse' ? (
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {(['true', 'false'] as const).map((value) => {
                const selected = answer === value
                return (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onAnswer(question.id, value)}
                    className={`cs-focus flex items-center justify-center gap-2 rounded-[10px] border px-4 py-4 text-[17px] font-medium transition-colors ${selected ? 'border-accent bg-accent-50/70 text-accent' : 'border-line bg-paper-raised text-ink-soft hover:border-line-strong'}`}
                  >
                    {value === 'true' ? '正确' : '错误'}
                  </button>
                )
              })}
            </div>
          ) : (
            <div className="mt-6 space-y-3">
              <p className="rounded-lg bg-paper-sunken px-3.5 py-2.5 text-[13px] leading-relaxed text-ink-mute">
                解答/证明题不自动批改。请写出完整推导；提交后在成绩页先看标准解答，再单独自评。
              </p>
              <textarea
                value={responses[question.id] ?? ''}
                onChange={(event) => onResponse(question.id, event.target.value)}
                rows={9}
                maxLength={5000}
                placeholder="写出推导过程、关键步骤与最终结论……"
                className="cs-focus w-full resize-y rounded-[10px] border border-line bg-paper-raised px-4 py-3 text-[16px] leading-[1.8] text-ink placeholder:text-ink-faint"
              />
              <div className="text-right text-[12px] text-ink-faint">{(responses[question.id] ?? '').length} / 5000</div>
            </div>
          )}

          <div className="mt-7 flex items-center justify-between gap-3 border-t border-line pt-5">
            <Button variant="secondary" disabled={currentIndex === 0} onClick={() => onGoTo(currentIndex - 1)}>
              <ChevronLeft size={16} /> 上一题
            </Button>
            {currentIndex < paper.items.length - 1 ? (
              <Button onClick={() => onGoTo(currentIndex + 1)}>下一题 <ChevronRight size={16} /></Button>
            ) : (
              <Button onClick={submit}><Flag size={15} /> 检查并提交</Button>
            )}
          </div>
        </section>

        <aside className="cs-card p-4 lg:sticky lg:top-24">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[15px] font-semibold text-ink">答题卡</h2>
            <span className="text-[13px] text-ink-mute">{answeredCount}/{paper.items.length}</span>
          </div>
          <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-10 lg:grid-cols-5">
            {paper.items.map((paperItem, index) => {
              const current = index === currentIndex
              const answered = Boolean(answers[paperItem.questionId])
              const flagged = marked.includes(paperItem.questionId)
              return (
                <button
                  key={paperItem.questionId}
                  type="button"
                  onClick={() => onGoTo(index)}
                  aria-label={`第 ${index + 1} 题${answered ? '，已作答' : '，未作答'}${flagged ? '，已标记' : ''}`}
                  aria-current={current ? 'step' : undefined}
                  className={`cs-focus relative flex h-9 items-center justify-center rounded-md border font-mono text-[13px] transition-colors ${
                    current ? 'border-accent-solid bg-accent-solid text-white' : answered ? 'border-accent-100 bg-accent-50 text-accent' : 'border-line bg-paper-raised text-ink-mute hover:border-line-strong'
                  }`}
                >
                  {index + 1}
                  {flagged && <span className="absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-warning" />}
                </button>
              )
            })}
          </div>
          <div className="mt-4 space-y-1.5 border-t border-line pt-3 text-[12px] text-ink-mute">
            <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm bg-accent-solid" /> 当前题</div>
            <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm border border-accent-100 bg-accent-50" /> 已作答</div>
            <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm border border-line bg-paper-raised" /> 未作答</div>
            <div className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-warning" /> 已标记</div>
          </div>
        </aside>
      </div>
    </div>
  )
}
