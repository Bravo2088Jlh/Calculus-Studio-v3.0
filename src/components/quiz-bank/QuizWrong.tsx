import { useEntryState } from '@/utils/pageHistory'
import { BookX, CheckCircle2, RefreshCcw, Trash2 } from 'lucide-react'
import { QUIZ_QUESTION_BY_ID } from '@/data/quiz-bank'
import { DIFFICULTY_LABELS } from '@/data/quiz-bank/chapters'
import { quizBankStore, quizWrongItems, useQuizBank } from '@/services/quizBank'
import { answerLabel } from '@/quiz/paper'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { MathText } from '@/components/ui/MathText'
import { Tabs } from '@/components/ui/Tabs'
import { QuizGuideButton } from './QuizGuideButton'
import { TemplateCorrectionNotice } from './TemplateCorrectionNotice'

interface QuizWrongProps {
  onRetry: (questionIds: string[]) => void
}

export function QuizWrong({ onRetry }: QuizWrongProps) {
  const state = useQuizBank()
  const [tab, setTab] = useEntryState('quiz-wrong-tab','pending')
  const all = quizWrongItems(state)
  const pending = all.filter((item) => !item.mastered)
  const mastered = all.filter((item) => item.mastered)
  const visible = tab === 'pending' ? pending : mastered

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs
          tabs={[
            { key: 'pending', label: '待复习', count: pending.length },
            { key: 'mastered', label: '重练正确', count: mastered.length },
          ]}
          active={tab}
          onChange={setTab}
          className="min-w-0 flex-1"
        />
        {pending.length > 0 && <Button variant="secondary" onClick={() => onRetry(pending.map((item) => item.questionId))}><RefreshCcw size={15} /> 重练全部待复习</Button>}
      </div>

      {visible.length === 0 ? (
        <EmptyState
          icon={tab === 'pending' ? CheckCircle2 : BookX}
          title={tab === 'pending' ? '待复习错题已清空' : '还没有重练正确的题目'}
          description={tab === 'pending' ? '答错的题会自动出现在这里；也可以在成绩报告中针对本卷错题重练。' : '在错题重练中答对后，题目会移入此页，仍保留完整练习记录。'}
        />
      ) : (
        <div className="space-y-3">
          {visible.map((item) => {
            const question = QUIZ_QUESTION_BY_ID.get(item.questionId)
            if (!question) return null
            const paperItem = state.attempts.find(attempt => attempt.submittedAt === item.lastWrongAt)
              ?.items.find(entry => entry.questionId === question.id)
            const choiceText = (answer: typeof item.lastAnswer) => question.kind === 'choice'
              ? (paperItem ? answerLabel(question, answer, paperItem) + '. ' : '') +
                (question.options.find(option => option.id === answer)?.text ?? '')
              : answerLabel(question, answer)
            const lastAnswer = item.lastAnswer && question.kind === 'choice'
              ? choiceText(item.lastAnswer) : answerLabel(question, item.lastAnswer)
            const isOpen = question.kind === 'solution' || question.kind === 'proof'
            const correctLabel = question.kind === 'choice' ? choiceText(question.answer)
              : question.kind === 'truefalse' ? (question.answer === 'true' ? '正确' : '错误')
                : question.answerText ?? '见下方标准解答'
            return (
              <article key={item.questionId} className="cs-card p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    <QuizGuideButton question={question} />
                    <Badge tone="neutral">第{question.chapter}章 · {question.topic}</Badge>
                    <Badge tone={question.difficulty === 'basic' ? 'success' : question.difficulty === 'intermediate' ? 'warning' : 'danger'}>{DIFFICULTY_LABELS[question.difficulty]}</Badge>
                    <Badge tone="warning">错 {item.wrongCount} 次</Badge>
                    {item.reviewCount > 0 && <Badge tone="info">重练正确 {item.reviewCount} 次</Badge>}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <Button size="sm" variant="secondary" onClick={() => onRetry([item.questionId])}><RefreshCcw size={13} /> 单题重练</Button>
                  </div>
                </div>
                <div className="mt-3 text-[17px] font-medium leading-[1.8] text-ink"><MathText text={question.stem} /></div>
                <TemplateCorrectionNotice question={question} />
                <div className="mt-3 rounded-lg bg-paper-sunken/60 px-3.5 py-3 text-[14px] text-ink-soft">
                  {item.guidedMistake ? <><MathText text={item.guidedMistake.step} /> · 选择了 <MathText text={item.guidedMistake.answer} /></>
                    : <>最近作答：<MathText text={lastAnswer} /></>} · {new Date(item.lastWrongAt).toLocaleString('zh-CN')}
                </div>
                <details className="mt-3 rounded-lg border border-line px-3.5 py-2.5">
                  <summary className="cs-focus cursor-pointer text-[14px] font-medium text-accent">查看正确答案与解析</summary>
                  <p className="mt-2 text-[15px] font-medium text-success">
                    {isOpen ? '参考答案：' : '正确答案：'}<MathText text={correctLabel} />
                  </p>
                  {isOpen ? (
                    <>
                      {question.solution.map((step, index) => <p key={index} className="mt-1.5 text-[14px] leading-relaxed text-ink-soft"><MathText text={step} /></p>)}
                      <p className="mt-2 text-[14px] leading-relaxed text-warning">易错点：<MathText text={question.pitfalls.join('；')} /></p>
                    </>
                  ) : (
                    <>
                      {question.explanation.map((step, index) => <p key={index} className="mt-1.5 text-[14px] leading-relaxed text-ink-soft"><MathText text={step} /></p>)}
                      {question.kind === 'truefalse' && <p className="mt-2 text-[14px] text-warning">易错原因：<MathText text={question.misconception} /></p>}
                    </>
                  )}
                </details>
                <div className="mt-3 flex flex-wrap gap-2 border-t border-line pt-3">
                  {item.mastered ? (
                    <Button size="sm" variant="ghost" onClick={() => quizBankStore.setMastered(item.questionId, false)}>移回待复习</Button>
                  ) : (
                    <Button size="sm" variant="ghost" onClick={() => quizBankStore.setMastered(item.questionId, true)}><CheckCircle2 size={14} /> 标记已掌握</Button>
                  )}
                  <Button size="sm" variant="ghost" onClick={() => { if (window.confirm('从错题本移除这道题？已提交的练习历史仍会保留。')) quizBankStore.removeWrong(item.questionId) }}><Trash2 size={14} /> 移除</Button>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
