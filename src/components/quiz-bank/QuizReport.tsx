import { BookOpen, BookOpenCheck, CheckCircle2, RefreshCcw, Target, Trophy, XCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { QUIZ_QUESTIONS } from '@/data/quiz-bank'
import { DIFFICULTY_LABELS } from '@/data/quiz-bank/chapters'
import { answerLabel, correctOptionLabel, isSelfGrade, objectiveStats, questionForItem, selectedMisconception, summarizeAttempt } from '@/quiz/paper'
import { QUIZ_SELF_GRADE_LABEL, type QuizAttempt, type QuizGroupStat, type QuizOptionId, type QuizSelfGrade } from '@/quiz/types'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { MathText } from '@/components/ui/MathText'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { useApp } from '@/context/AppContext'
import { reviewUrlForQuizTopic } from '@/services/knowledgeLinks'
import { QuizGuideButton } from './QuizGuideButton'
import { TemplateCorrectionNotice } from './TemplateCorrectionNotice'
import { AiAskButton } from '@/components/ai/AiAskButton'
import { paperReference } from '@/services/aiReference'

interface QuizReportProps {
  attempt: QuizAttempt
  onNew: () => void
  onRetryWrong: (questionIds: string[]) => void
  onSelfGrade: (questionId: string, grade: QuizSelfGrade) => void
}

function StatBar({ group }: { group: QuizGroupStat }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-3 text-[14px]">
        <span className="min-w-0 truncate text-ink-soft">{group.label}</span>
        <span className="shrink-0 font-mono text-ink">{group.correct}/{group.total} · {group.accuracy}%</span>
      </div>
      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-paper-sunken">
        <div className={`h-full rounded-full ${group.accuracy >= 80 ? 'bg-success-solid' : group.accuracy >= 60 ? 'bg-warning-solid' : 'bg-danger-solid'}`} style={{ width: `${group.accuracy}%` }} />
      </div>
    </div>
  )
}

export function QuizReport({ attempt, onNew, onRetryWrong, onSelfGrade }: QuizReportProps) {
  const { prefs } = useApp()
  const summary = summarizeAttempt(attempt, QUIZ_QUESTIONS)
  const objective = objectiveStats(attempt, QUIZ_QUESTIONS)
  const openAnswers = attempt.answers.filter((answer) => {
    const question = questionForItem(attempt.items.find((item) => item.questionId === answer.questionId) ?? attempt.items[0], QUIZ_QUESTIONS)
    return question.kind === 'solution' || question.kind === 'proof'
  })
  const wrongIds = attempt.answers.filter((answer) => !answer.correct).map((answer) => answer.questionId)
    .filter((questionId) => {
      const item = attempt.items.find((candidate) => candidate.questionId === questionId)
      const question = item ? questionForItem(item, QUIZ_QUESTIONS) : null
      return question?.kind === 'choice' || question?.kind === 'truefalse'
    })
  const wrongCount = objective.total - objective.correct
  const hasObjective = objective.total > 0
  const scoreTone = !hasObjective ? 'neutral' : objective.accuracy >= 80 ? 'success' : objective.accuracy >= 60 ? 'warning' : 'danger'
  const selfGradedCount = openAnswers.filter((answer) => answer.selfGrade ?? (isSelfGrade(answer.answer) ? answer.answer : undefined)).length

  return (
    <div className="space-y-6">
      <section className="cs-card relative overflow-hidden p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-6 -top-10 select-none font-serif text-[150px] italic leading-none text-brand/[0.04]" aria-hidden>∑</div>
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={scoreTone}>试卷已完成</Badge>
              <Badge tone="neutral">{attempt.source === 'wrong' ? '错题重练' : attempt.config.mode === 'review' ? '已答题复习' : '随机练习'}</Badge>
              <span className="text-[13px] text-ink-mute">{new Date(attempt.submittedAt).toLocaleString('zh-CN')}</span>
              <AiAskButton
                title="询问 AI 导师：分析这份试卷"
                reference={() => paperReference(attempt, attempt.config.textbook)}
              />
            </div>
            <h2 className="mt-3 text-[24px] font-semibold text-ink">成绩报告</h2>
            <p className="mt-1 max-w-xl text-[15px] leading-relaxed text-ink-mute">
              按客观题百分制计分；开放题不计入分数，提交后先对照标准解答，再单独自评。
              {openAnswers.length > 0 && ` 本卷含 ${openAnswers.length} 道开放题，已自评 ${selfGradedCount} 道。`}
            </p>
          </div>
          <div className="flex items-end gap-3">
            <span className={`font-mono text-[58px] font-semibold leading-none ${!hasObjective ? 'text-ink-mute' : objective.accuracy >= 80 ? 'text-success' : objective.accuracy >= 60 ? 'text-warning' : 'text-danger'}`}>{hasObjective ? attempt.score : '—'}</span>
            <span className="pb-1 text-[16px] text-ink-mute">{hasObjective ? '/ 100 分' : '全卷为开放题'}</span>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { icon: Trophy, label: '客观题正确', value: `${objective.correct}`, tone: 'text-success' },
          { icon: XCircle, label: '客观题错误', value: `${wrongCount}`, tone: 'text-danger' },
          { icon: Target, label: '客观题正确率', value: hasObjective ? `${objective.accuracy}%` : '—', tone: 'text-accent' },
          { icon: BookOpenCheck, label: '全卷题数', value: `${attempt.total}`, tone: 'text-ink' },
        ].map((metric) => (
          <div key={metric.label} className="cs-card p-4">
            <div className="flex items-center gap-2 text-[14px] text-ink-mute"><metric.icon size={15} />{metric.label}</div>
            <div className={`mt-2 font-mono text-[28px] font-semibold ${metric.tone}`}>{metric.value}</div>
          </div>
        ))}
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="cs-card p-5">
          <SectionHeader eyebrow="章节表现" title="各章节正确率" />
          <div className="space-y-4">{summary.chapters.map((group) => <StatBar key={group.key} group={group} />)}</div>
        </section>
        <section className="cs-card p-5">
          <SectionHeader eyebrow="难度表现" title="各难度正确率" />
          <div className="space-y-4">{summary.difficulties.map((group) => <StatBar key={group.key} group={group} />)}</div>
          {summary.topics.length > 0 && (
            <div className="mt-5 border-t border-line pt-4">
              <h3 className="text-[14px] font-medium text-ink">错误知识点</h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {summary.topics.map((group) => {
                  const reviewUrl = reviewUrlForQuizTopic(group.label, prefs.defaultUniversity)
                  const badge = <Badge tone="warning">{group.label} · 错 {group.total - group.correct} 题</Badge>
                  return reviewUrl ? (
                    <Link key={group.key} to={reviewUrl} className="cs-focus rounded transition-opacity hover:opacity-75" title={`回到「${group.label}」对应知识点复习`}>
                      {badge}
                    </Link>
                  ) : <span key={group.key}>{badge}</span>
                })}
              </div>
              <p className="mt-2 text-[12px] leading-5 text-ink-faint">点击知识点可在知识图谱中定位对应教材小节，再进入卡片或例题复习。</p>
            </div>
          )}
        </section>
      </div>

      <section>
        <SectionHeader eyebrow="逐题复盘" title="答案与详细解析" description="选择题同时列出每个干扰项对应的常见误区。" />
        <div className="space-y-3">
          {attempt.answers.map((answer, index) => {
            const item = attempt.items[index]
            const question = questionForItem(item, QUIZ_QUESTIONS)
            const isOpen = question.kind === 'solution' || question.kind === 'proof'
            const correct = question.kind === 'choice'
              ? `${correctOptionLabel(question, item)}. ${question.options.find((option) => option.id === question.answer)?.text ?? ''}`
              : question.kind === 'truefalse'
                ? question.answer === 'true' ? '正确' : '错误'
                : question.answerText ?? '见下方标准解答'
            const selected = question.kind === 'choice' && answer.answer
              ? (() => {
                  const option = question.options.find((candidate) => candidate.id === answer.answer)
                  return option ? `${answerLabel(question, answer.answer, item).split('（')[0]}. ${option.text}` : answerLabel(question, answer.answer, item)
                })()
              : isOpen
                ? attempt.responses?.[answer.questionId]?.trim() ? '已提交作答' : '未提交作答'
                : answerLabel(question, answer.answer, item)
            const selfGrade = isOpen ? answer.selfGrade ?? (isSelfGrade(answer.answer) ? answer.answer : undefined) : undefined
            const misconception = selectedMisconception(question, answer.answer)
            const reviewUrl = reviewUrlForQuizTopic(question.topic, prefs.defaultUniversity)
            return (
              <article key={answer.questionId} className={`cs-card border-l-4 p-5 ${isOpen ? 'border-l-accent' : answer.correct ? 'border-l-success' : 'border-l-danger'}`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge tone={isOpen ? (selfGrade === 'self-correct' ? 'success' : selfGrade === 'self-partial' ? 'warning' : selfGrade === 'self-wrong' ? 'danger' : 'neutral') : answer.correct ? 'success' : 'danger'}>
                      {isOpen ? (selfGrade ? `开放题 · ${QUIZ_SELF_GRADE_LABEL[selfGrade]}` : '开放题 · 待自评') : answer.correct ? <CheckCircle2 size={13} /> : <XCircle size={13} />} 第 {index + 1} 题
                    </Badge>
                    <Badge tone="neutral">第{question.chapter}章 · {question.topic}</Badge>
                    <Badge tone="neutral">{DIFFICULTY_LABELS[question.difficulty]}</Badge>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {reviewUrl && (
                      <Link
                        to={reviewUrl}
                        className="cs-focus inline-flex items-center gap-1.5 rounded-md border border-line bg-paper-raised px-2.5 py-1 text-[13px] font-medium text-ink-soft transition-colors hover:border-accent-100 hover:bg-accent-50 hover:text-accent"
                        title={`回到「${question.topic}」对应知识点复习`}
                      >
                        <BookOpen size={13} /> 复习知识点
                      </Link>
                    )}
                    <QuizGuideButton question={question} />
                  </div>
                </div>
                <TemplateCorrectionNotice question={question} />
                <div className="mt-3 text-[17px] font-medium leading-[1.8] text-ink"><MathText text={question.stem} /></div>
                <div className="mt-4 grid gap-2 rounded-lg bg-paper-sunken/60 p-3.5 text-[15px] sm:grid-cols-2">
                  <div><span className="text-ink-mute">你的{isOpen ? '作答' : '答案'}：</span><span className={isOpen ? 'text-ink-soft' : answer.correct ? 'text-success' : 'text-danger'}><MathText text={selected} /></span></div>
                  <div><span className="text-ink-mute">{isOpen ? '标准解答：' : '正确答案：'}</span><span className={isOpen ? 'font-medium text-ink-soft' : 'font-medium text-success'}><MathText text={isOpen ? '见下方完整解答' : correct} /></span></div>
                </div>
                {isOpen && attempt.responses?.[answer.questionId] && (
                  <div className="mt-3 rounded-lg border border-line bg-paper-raised px-3.5 py-3">
                    <div className="text-[13px] font-medium text-ink-mute">你的作答原文</div>
                    <div className="mt-1.5 whitespace-pre-wrap text-[15px] leading-[1.8] text-ink-soft">{attempt.responses[answer.questionId]}</div>
                  </div>
                )}
                {!answer.correct && misconception && (
                  <div className="mt-3 rounded-lg border border-warning/25 bg-warning-soft/50 px-3.5 py-3 text-[14px] leading-relaxed text-ink-soft">
                    <span className="font-medium text-warning">易错原因：</span><MathText text={misconception} />
                  </div>
                )}
                {isOpen ? (
                  <div className="mt-4 space-y-3 border-t border-line pt-3">
                    <div>
                      <div className="text-[14px] font-semibold text-ink">标准解答</div>
                      <div className="mt-1.5 text-[15px] leading-[1.85] text-ink-soft">
                        {question.solution.map((step, stepIndex) => (
                          <p key={stepIndex} className={stepIndex ? 'mt-1.5' : ''}><MathText text={step} /></p>
                        ))}
                      </div>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-lg bg-paper-sunken/60 px-3.5 py-3">
                        <div className="text-[13px] font-semibold text-ink">关键步骤</div>
                        <ol className="mt-1.5 list-decimal space-y-1 pl-4 text-[14px] leading-relaxed text-ink-soft">
                          {question.keySteps.map((step) => <li key={step}><MathText text={step} /></li>)}
                        </ol>
                      </div>
                      <div className="rounded-lg bg-warning-soft/40 px-3.5 py-3">
                        <div className="text-[13px] font-semibold text-warning">易错点</div>
                        <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[14px] leading-relaxed text-ink-soft">
                          {question.pitfalls.map((step) => <li key={step}><MathText text={step} /></li>)}
                        </ul>
                      </div>
                    </div>
                    <details className="rounded-lg border border-line bg-paper-raised px-3.5 py-2.5">
                      <summary className="cs-focus cursor-pointer text-[14px] font-medium text-accent">自查清单</summary>
                      <ul className="mt-2 space-y-2 text-[14px] leading-relaxed text-ink-soft">
                        {question.selfCheck.map((step) => <li key={step} className="flex gap-2"><span className="mt-0.5 text-success">✓</span><MathText text={step} /></li>)}
                      </ul>
                    </details>
                    <div className="rounded-lg border border-accent/20 bg-accent-50/40 px-3.5 py-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-[14px] font-semibold text-ink">对照标准解答自评</div>
                        <span className="text-[12px] text-ink-mute">自评只用于复盘，不计入客观分、掌握度与错题本</span>
                      </div>
                      <p className="mt-1 text-[13px] leading-relaxed text-ink-mute">请先阅读上方标准解答与关键步骤，再选择最符合你作答情况的评价。提交后仍可修改。</p>
                      <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                        {(['self-correct', 'self-partial', 'self-wrong'] as const).map((grade) => {
                          const gradeSelected = selfGrade === grade
                          return (
                            <button
                              key={grade}
                              type="button"
                              aria-pressed={gradeSelected}
                              onClick={() => onSelfGrade(question.id, grade)}
                              className={`cs-focus rounded-lg border px-3 py-2.5 text-[14px] font-medium transition-colors ${
                                gradeSelected
                                  ? grade === 'self-correct'
                                    ? 'border-success bg-success-soft text-success'
                                    : grade === 'self-partial'
                                      ? 'border-warning bg-warning-soft text-warning'
                                      : 'border-danger bg-danger-soft text-danger'
                                  : 'border-line bg-paper text-ink-mute hover:border-line-strong'
                              }`}
                            >
                              {QUIZ_SELF_GRADE_LABEL[grade]}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mt-3 text-[15px] leading-[1.85] text-ink-soft">
                    {question.explanation.map((step, stepIndex) => <p key={stepIndex} className={stepIndex ? 'mt-1.5' : ''}><MathText text={step} /></p>)}
                  </div>
                )}
                {question.kind === 'choice' && (
                  <details className="mt-3 rounded-lg border border-line bg-paper-raised px-3.5 py-2.5">
                    <summary className="cs-focus cursor-pointer text-[14px] font-medium text-accent">查看四个选项的误区设计</summary>
                    <ul className="mt-2.5 space-y-2">
                      {question.options.map((option) => {
                        const displayedIndex = item.optionOrder.indexOf(option.id as QuizOptionId)
                        const label = ['A', 'B', 'C', 'D'][displayedIndex]
                        return (
                          <li key={option.id} className="text-[14px] leading-relaxed text-ink-soft">
                            <span className="font-mono font-medium text-ink">{label}. </span><MathText text={option.text} />
                            <span className={option.id === question.answer ? 'text-success' : 'text-warning'}> —— {option.id === question.answer ? '正确选项' : <MathText text={option.misconception} />}</span>
                          </li>
                        )
                      })}
                    </ul>
                  </details>
                )}
              </article>
            )
          })}
        </div>
      </section>

      <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
        {wrongIds.length > 0 && <Button variant="secondary" onClick={() => onRetryWrong(wrongIds)}><RefreshCcw size={15} /> 重练本卷错题（{wrongIds.length}）</Button>}
        <Button onClick={onNew}>再组一卷</Button>
      </div>
    </div>
  )
}
