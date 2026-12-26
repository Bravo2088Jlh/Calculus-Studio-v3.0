import { useRef, useState } from 'react'
import { Download, FileJson, History, RotateCcw, Trash2, Upload } from 'lucide-react'
import { DIFFICULTY_LABELS, QUIZ_CHAPTERS } from '@/data/quiz-bank/chapters'
import { QUIZ_QUESTIONS } from '@/data/quiz-bank'
import { objectiveStats } from '@/quiz/paper'
import { quizBankStore, quizKnowledgeStats, serializeQuizArchive, useQuizBank } from '@/services/quizBank'
import { useStorageHealth } from '@/services/storage'
import type { QuizAttempt, QuizPaperConfig } from '@/quiz/types'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { SectionHeader } from '@/components/ui/SectionHeader'

interface QuizHistoryProps {
  onOpen: (attempt: QuizAttempt) => void
}

const KIND_FILTER_LABELS: Record<QuizPaperConfig['kind'], string> = {
  choice: '选择题', truefalse: '判断题', solution: '解答题', proof: '证明题', open: '解答与证明', mixed: '混合题型',
}

export function QuizHistory({ onOpen }: QuizHistoryProps) {
  const state = useQuizBank()
  const healthy = useStorageHealth()
  const inputRef = useRef<HTMLInputElement>(null)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const knowledge = quizKnowledgeStats(state)

  const exportArchive = () => {
    const blob = new Blob([serializeQuizArchive(state)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `calculus-studio-random-quiz-${new Date().toISOString().slice(0, 10)}.json`
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
    setNotice('学习档案已导出。')
    setError('')
  }

  const importArchive = async (file: File | undefined) => {
    if (!file) return
    setNotice('')
    setError('')
    if (!window.confirm('导入会替换当前随机题库的全部练习历史、错题和未完成试卷。建议先导出备份。确定继续吗？')) return
    try {
      const result = await quizBankStore.importArchive(await file.text())
      setNotice(`导入成功：${result.attempts} 份试卷，${result.wrong} 条错题记录。`)
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : '导入失败，档案未被修改。')
    } finally {
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  const reset = () => {
    if (!window.confirm('确定清空随机题库的全部历史、错题、知识点统计和未完成试卷吗？此操作不可撤销。')) return
    quizBankStore.reset()
    setNotice('随机题库学习数据已清空。')
    setError('')
  }

  return (
    <div className="space-y-6">
      <section className="grid gap-3 sm:grid-cols-3">
        {[
          { label: '累计试卷', value: state.attempts.length },
          { label: '累计作答', value: state.attempts.reduce((sum, attempt) => sum + attempt.total, 0) },
          { label: '待复习错题', value: Object.values(state.wrong).filter((item) => !item.mastered).length },
        ].map((metric) => (
          <div key={metric.label} className="cs-card p-4">
            <div className="text-[14px] text-ink-mute">{metric.label}</div>
            <div className="mt-1.5 font-mono text-[26px] font-semibold text-ink">{metric.value}</div>
          </div>
        ))}
      </section>

      <section>
        <SectionHeader eyebrow="练习记录" title="历史试卷" description="记录保存在当前浏览器，刷新页面不会丢失。" />
        {state.attempts.length === 0 ? (
          <EmptyState icon={History} title="还没有练习记录" description="完成第一份随机试卷后，这里会显示得分、题型范围与提交时间。" />
        ) : (
          <div className="space-y-2.5">
            {state.attempts.map((attempt) => {
              const objective = objectiveStats(attempt, QUIZ_QUESTIONS)
              const hasObjective = objective.total > 0
              return (
                <button
                  key={attempt.id}
                  type="button"
                  onClick={() => onOpen(attempt)}
                  className="cs-card cs-focus flex w-full flex-col gap-3 p-4 text-left transition-colors hover:border-line-strong hover:bg-paper-sunken/30 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[16px] font-semibold text-ink">{attempt.source === 'wrong' ? '错题重练' : attempt.config.mode === 'review' ? '已答题复习' : '随机练习'} · {attempt.total} 题</span>
                      <Badge tone={!hasObjective ? 'neutral' : objective.accuracy >= 80 ? 'success' : objective.accuracy >= 60 ? 'warning' : 'danger'}>{hasObjective ? `${objective.accuracy} 分` : '自评卷'}</Badge>
                    </div>
                    <p className="mt-1 text-[13px] text-ink-mute">
                      {attempt.config.chapters.map((chapter) => QUIZ_CHAPTERS.find((item) => item.id === chapter)?.shortTitle).join('、')} · {KIND_FILTER_LABELS[attempt.config.kind]} · {attempt.config.difficulty === 'mixed' ? '混合难度' : DIFFICULTY_LABELS[attempt.config.difficulty]}
                    </p>
                    <p className="mt-0.5 text-[13px] text-ink-mute">{new Date(attempt.submittedAt).toLocaleString('zh-CN')} · 客观题正确 {objective.correct}/{objective.total}</p>
                  </div>
                  <span className="shrink-0 text-[14px] font-medium text-accent">查看报告 →</span>
                </button>
              )
            })}
          </div>
        )}
      </section>

      {knowledge.length > 0 && (
        <section className="cs-card p-5">
          <SectionHeader eyebrow="学习画像" title="知识点正确率" description="统计每个不同题目的首次有效作答，重复练习用于复习记录。" />
          <div className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {knowledge.map((item) => {
              const accuracy = item.total ? Math.round((item.correct / item.total) * 100) : 0
              return (
                <div key={`${item.chapter}:${item.topic}`} className="rounded-lg border border-line bg-paper-raised px-3.5 py-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="min-w-0 truncate text-[14px] text-ink-soft">第{item.chapter}章 · {item.topic}</span>
                    <span className={`shrink-0 font-mono text-[14px] ${item.total<10?'text-ink-mute':accuracy >= 80 ? 'text-success' : accuracy >= 60 ? 'text-warning' : 'text-danger'}`}>{accuracy}%</span>
                  </div>
                  <div className="mt-1 text-[12px] text-ink-mute">{item.correct}/{item.total} 题正确 · 最近 {new Date(item.lastAt).toLocaleDateString('zh-CN')}</div>
                </div>
              )
            })}
          </div>
        </section>
      )}

      <section className="cs-card p-5">
        <SectionHeader eyebrow="本地档案" title="导出与导入" description="JSON 档案包含练习历史、错题、知识点统计和未完成试卷，可迁移到另一台设备。" />
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={exportArchive}><Download size={15} /> 导出 JSON 档案</Button>
          <Button variant="secondary" onClick={() => inputRef.current?.click()}><Upload size={15} /> 导入 JSON 档案</Button>
          <Button variant="ghost" onClick={reset} disabled={state.attempts.length === 0 && Object.keys(state.wrong).length === 0 && Object.keys(state.drafts).length === 0}><Trash2 size={15} /> 清空数据</Button>
          <input ref={inputRef} type="file" accept="application/json,.json" className="hidden" onChange={(event) => void importArchive(event.target.files?.[0])} />
        </div>
        <div className={`mt-3 flex items-center gap-2 text-[13px] ${healthy ? 'text-success' : 'text-warning'}`}>
          <FileJson size={14} /> {healthy ? 'LocalStorage 可用，数据正在本机持久化。' : 'LocalStorage 当前不可用，数据仅保留在本次页面内存中。'}
        </div>
        {state.recentPracticeAt && <p className="mt-1 text-[13px] text-ink-mute">最近练习：{new Date(state.recentPracticeAt).toLocaleString('zh-CN')}</p>}
        {notice && <p role="status" className="mt-3 rounded-lg bg-success-soft px-3 py-2 text-[14px] text-success">{notice}</p>}
        {error && <p role="alert" className="mt-3 rounded-lg bg-danger-soft px-3 py-2 text-[14px] text-danger">{error}</p>}
      </section>

      <p className="flex items-center gap-1.5 text-[12px] leading-relaxed text-ink-faint"><RotateCcw size={12} /> 清除浏览器站点数据会同时清除本模块记录，重要档案请定期导出备份。</p>
    </div>
  )
}
