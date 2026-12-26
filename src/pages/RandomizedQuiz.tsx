import { useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { generateAdaptiveQuestions, hasWeakQuizTopics } from '@/quiz/adaptiveQuizEngine'
import { QUIZ_QUESTIONS, registerGenerated } from '@/data/quiz-bank'
import { QUESTION_TEMPLATES } from '@/quiz/questionTemplates'
import { OPEN_TEMPLATES } from '@/quiz/openTemplates'
import { BookCheck, Compass, Layers3, LibraryBig, Shuffle } from 'lucide-react'
import { QUIZ_CHAPTERS } from '@/data/quiz-bank/chapters'
import { generateRandomPaper, generateWrongPaper } from '@/quiz/paper'
import type { QuizDraft, QuizChapterId, QuizPaperConfig, QuizQuestion } from '@/quiz/types'
import { quizBankStore, useQuizBank } from '@/services/quizBank'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { Badge } from '@/components/ui/Badge'
import { Tabs } from '@/components/ui/Tabs'
import { DynamicSetup } from '@/components/quiz-bank/DynamicSetup'
import { QuizRunner } from '@/components/quiz-bank/QuizRunner'
import { QuizReport } from '@/components/quiz-bank/QuizReport'
import { QuizHistory } from '@/components/quiz-bank/QuizHistory'
import { QuizWrong } from '@/components/quiz-bank/QuizWrong'
import { useEntryState } from '@/utils/pageHistory'
import { useApp } from '@/context/AppContext'
import { Button } from '@/components/ui/Button'
import { ContentQualityNote } from '@/components/ui/ContentQualityNote'

type QuizScreen = 'setup' | 'runner' | 'report'
type QuizTab = 'practice' | 'history' | 'wrong'

export default function RandomizedQuiz() {
  const { prefs } = useApp()
  const [params] = useSearchParams()
  const state = useQuizBank()
  const initialTab = params.get('tab')
  const [tab, setTab] = useEntryState<QuizTab>('quiz-tab', initialTab === 'history' || initialTab === 'wrong' ? initialTab : 'practice')
  const [screen, setScreen] = useEntryState<QuizScreen>('quiz-screen','setup')
  const [activePaperId, setActivePaperId] = useEntryState<string | null>('quiz-paper',null)
  const [reportId, setReportId] = useEntryState<string | null>('quiz-report',null)
  const report = state.attempts.find(attempt => attempt.id === reportId)
  const [setupError, setSetupError] = useState('')
  const pending = useRef<{ config: QuizPaperConfig; questions: QuizQuestion[]; state: typeof state } | null>(null)

  const activeDraft = activePaperId ? state.drafts[activePaperId] : undefined
  const latestDraft = useMemo(
    () => Object.values(state.drafts).sort((a, b) => b.updatedAt - a.updatedAt)[0],
    [state.drafts],
  )
  const topicCount = new Set([...QUESTION_TEMPLATES, ...OPEN_TEMPLATES].map(template => template.chapter + ':' + template.topic)).size
  const pendingWrong = Object.values(state.wrong).filter((item) => !item.mastered).length
  const initialConfig = useMemo<Partial<QuizPaperConfig>>(() => {
    const modes = new Set<NonNullable<QuizPaperConfig['mode']>>(['free', 'random', 'weak', 'adaptive', 'review'])
    const mode = params.get('mode') as QuizPaperConfig['mode']
    const chapter = Number(params.get('chapter'))
    const count = Number(params.get('count'))
    const textbook = params.get('textbook')
    return {
      mode: modes.has(mode ?? 'random') ? mode ?? 'random' : 'random',
      chapters: QUIZ_CHAPTERS.some((item) => item.id === chapter) ? [chapter as QuizChapterId] : [1, 2, 3, 4],
      topic: params.get('topic') ?? '',
      textbook: textbook && ['dlut', 'tongji', 'pku'].includes(textbook) ? textbook : prefs.defaultUniversity ?? 'dlut',
      count: [5, 10, 20, 30, 50].includes(count) ? count : 10,
    }
  }, [params, prefs.defaultUniversity])
  const setupKey = JSON.stringify(initialConfig)

  const startPaper = (config: QuizPaperConfig, availableOnly = false) => {
    setSetupError('')
    const questions = availableOnly && pending.current?.config === config && pending.current.state === state ? pending.current.questions
      : generateAdaptiveQuestions(config,state.attempts,QUIZ_QUESTIONS,Math.random,Object.values(state.drafts))
    pending.current = null
    if (!questions.length || (questions.length<config.count && !availableOnly)) {
      pending.current = { config, questions, state }
      return questions.length
    }
    const result = generateRandomPaper(questions, { ...config, count: questions.length })
    if (!result.ok) {
      setSetupError(`当前条件只有 ${result.available} 道题，无法生成 ${result.requested} 题试卷。请调整筛选条件。`)
      return result.available
    }
    registerGenerated(questions)
    quizBankStore.startPaper(result.paper)
    setActivePaperId(result.paper.id)
    setSetupError('')
    setReportId(null)
    setScreen('runner')
    return questions.length
  }

  const resume = (draft: QuizDraft) => {
    setActivePaperId(draft.paper.id)
    setScreen('runner')
    setReportId(null)
  }

  const retryWrong = (questionIds: string[]) => {
    const result = generateWrongPaper(QUIZ_QUESTIONS, questionIds)
    if (!result.ok) {
      setSetupError('没有可重练的有效错题。')
      setScreen('setup')
      setTab('practice')
      return
    }
    quizBankStore.startPaper(result.paper)
    setActivePaperId(result.paper.id)
    setSetupError('')
    setReportId(null)
    setScreen('runner')
    setTab('practice')
  }

  const submit = () => {
    if (!activePaperId) return
    const attempt = quizBankStore.submit(activePaperId)
    if (!attempt) return
    setReportId(attempt.id)
    setScreen('report')
  }

  const newPaper = () => {
    setScreen('setup')
    setActivePaperId(null)
    setReportId(null)
    setSetupError('')
    setTab('practice')
  }

  return (
    <PageContainer className="animate-fade-up space-y-6">
      <PageHeader
        title="随机化题库"
        badge={<Badge tone="success">动态数学命题</Badge>}
        description="根据真实首次作答数据，生成练习并调整难度。"
        action={<Button to="/solver" variant="secondary" size="sm"><Compass size={14} /> 教材引导解题</Button>}
      />

      <Tabs
        tabs={[
          { key: 'practice', label: '随机练习' },
          { key: 'history', label: '练习历史', count: state.attempts.length },
          { key: 'wrong', label: '题库错题本', count: pendingWrong },
        ]}
        active={tab}
        onChange={(key) => setTab(key as QuizTab)}
        className="mb-5"
      />

      {tab === 'history' && <QuizHistory onOpen={(attempt) => { setReportId(attempt.id); setScreen('report'); setTab('practice') }} />}
      {tab === 'wrong' && <QuizWrong onRetry={retryWrong} />}

      {tab === 'practice' && screen === 'report' && report && (
        <QuizReport
          attempt={report}
          onNew={newPaper}
          onRetryWrong={retryWrong}
          onSelfGrade={(questionId, grade) => quizBankStore.selfGrade(report.id, questionId, grade)}
        />
      )}

      {tab === 'practice' && screen === 'runner' && activeDraft && (
        <QuizRunner
          draft={activeDraft}
          onAnswer={(questionId, answer) => quizBankStore.answer(activeDraft.paper.id, questionId, answer)}
          onResponse={(questionId, text) => quizBankStore.saveResponse(activeDraft.paper.id, questionId, text)}
          onToggleMarked={(questionId) => quizBankStore.toggleMarked(activeDraft.paper.id, questionId)}
          onGoTo={(index) => quizBankStore.goTo(activeDraft.paper.id, index)}
          onSubmit={submit}
          onBack={() => { setScreen('setup'); setActivePaperId(null) }}
        />
      )}

      {tab === 'practice' && (screen === 'setup' || (screen === 'runner' && !activeDraft) || (screen === 'report' && !report)) && (
        <>
          <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              { icon: LibraryBig, label: '数学题型模板', value: `${QUESTION_TEMPLATES.length + OPEN_TEMPLATES.length}`, note: '含解答与证明题变式' },
              { icon: Layers3, label: '核心知识点', value: `${topicCount}`, note: '覆盖四个章节' },
              { icon: BookCheck, label: '已完成试卷', value: `${state.attempts.length}`, note: '含错题重练' },
              { icon: Shuffle, label: '待复习错题', value: `${pendingWrong}`, note: '答错自动收录' },
            ].map((metric) => (
              <div key={metric.label} className="cs-card p-3.5">
                <div className="flex items-center gap-2 text-[13px] text-ink-mute"><metric.icon size={14} />{metric.label}</div>
                <div className="mt-1.5 font-mono text-[24px] font-semibold text-ink">{metric.value}</div>
                <div className="mt-0.5 text-[12px] text-ink-faint">{metric.note}</div>
              </div>
            ))}
          </section>

          <DynamicSetup key={setupKey} initialMode={params.get('mode')??undefined} initialConfig={initialConfig}
            hasWeakTopics={config=>hasWeakQuizTopics(config,state.attempts,QUIZ_QUESTIONS)}
            draft={latestDraft} error={setupError} onStart={startPaper} onResume={resume} />

          <details className="cs-card p-4">
            <summary className="cs-focus cursor-pointer list-none text-[15px] font-semibold text-ink">题库覆盖</summary>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {QUIZ_CHAPTERS.map((chapter) => {
                const count = QUESTION_TEMPLATES.filter(t=>t.chapter===chapter.id).length
                return (
                  <div key={chapter.id} className="rounded-lg border border-line bg-paper-raised px-3 py-2.5">
                    <div className="text-[13px] font-medium text-ink">{chapter.shortTitle} · {chapter.title}</div>
                    <div className="mt-1 text-[12px] text-ink-mute">{count} 个模板 · 持续生成新题</div>
                  </div>
                )
              })}
            </div>
          </details>
        </>
      )}
      <ContentQualityNote />
    </PageContainer>
  )
}
