import { BackLink } from '@/components/ui/BackLink'
import { SolverDirectory } from './SolverDirectory'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Compass, ExternalLink, RotateCcw } from 'lucide-react'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { Button, buttonStyles } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { useApp } from '@/context/AppContext'
import { SOLVER_SRC, canGuideExercise, solverPathFor, solverPayloadById, type SolverPayload } from '@/services/solverBridge'
import { exerciseById, universityOfExercise } from '@/data/exercises'
import { practiceStore } from '@/services/practice'
import { quizBankStore } from '@/services/quizBank'
import { useThemeMode } from '@/services/theme'
import { AiAskButton } from '@/components/ai/AiAskButton'
import { guidedReference } from '@/services/aiReference'

const ORIGIN = typeof window === 'undefined' ? '' : window.location.origin

type Status = { phase: 'pending' | 'open' | 'fail'; message?: string }

export default function Solver() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const problemId = params.get('p') ?? ''
  const [payload, setPayload] = useState<SolverPayload | null>(null)
  const [resolved, setResolved] = useState(false)
  const [status, setStatus] = useState<Status>({ phase: 'pending' })
  const frameRef = useRef<HTMLIFrameElement | null>(null)
  const { notify } = useApp()
  const theme = useThemeMode()
  // 首屏按当前模式带上 theme，避免引擎先闪一次浅色；之后只靠 postMessage 同步，不重载 iframe
  const [initialTheme] = useState(theme)
  const embedSrc = `${SOLVER_SRC}?embed=1&theme=${initialTheme}`

  useEffect(() => {
    setResolved(false)
    setStatus({ phase: 'pending' })
    if (!problemId) return
    let alive = true
    // 载荷需要扫全量题库，放到下一帧装配，避免卡住路由切换的首屏
    const timer = window.setTimeout(() => {
      if (!alive) return
      setPayload(solverPayloadById(problemId))
      setResolved(true)
    }, 0)
    return () => {
      alive = false
      window.clearTimeout(timer)
    }
  }, [problemId])

  const pushProblem = useCallback(() => {
    if (!payload || payload.id !== problemId) return
    setStatus({ phase: 'pending' })
    frameRef.current?.contentWindow?.postMessage({ type: 'cs:open-problem', payload }, ORIGIN)
  }, [payload, problemId])

  useEffect(() => {
    if (!payload || payload.id !== problemId || status.phase !== 'pending') return
    const timer = window.setTimeout(() => {
      setStatus({ phase: 'fail', message: '引导页面加载超时，可重试或返回题目。' })
    }, 12000)
    return () => window.clearTimeout(timer)
  }, [payload, problemId, status])

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.origin !== ORIGIN || event.source !== frameRef.current?.contentWindow) return
      const data = event.data as { type?: string; payload?: { ok?: boolean; message?: string; id?: string; step?: string; answer?: string } } | null
      if (!data || typeof data.type !== 'string') return
      if (data.type === 'cs:request-return' && payload) {
        if (Number(window.history.state?.idx) > 0) navigate(-1)
        else navigate(payload.returnTo, {replace:true})
      }
      if (data.type === 'cs:guided-mistake') {
        const { id, step, answer } = data.payload ?? {}
        if (id !== problemId || typeof step !== 'string' || typeof answer !== 'string') return
        if (payload?.origin === 'quiz') {
          quizBankStore.recordGuidedMistake(id, step, answer)
          return
        }
        const ex = exerciseById(id)
        const uni = universityOfExercise(id)
        if (ex && uni && canGuideExercise(ex)) {
          practiceStore.recordGuidedMistake(ex, uni, step, answer)
        }
      }
      if (data.type === 'cs:open-problem-result') {
        const result = data.payload ?? {}
        if (result.id !== problemId) return
        setStatus({ phase: result.ok ? 'open' : 'fail', message: result.message })
        if (!result.ok) notify(result.message ?? '这道题暂时无法引导')
      }
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [payload, problemId, notify, navigate])

  // 时钟翻转时把主题推给已挂载的引擎，重载会丢掉进行中的推导，所以不重建 iframe
  useEffect(() => {
    frameRef.current?.contentWindow?.postMessage({ type: 'cs:set-theme', theme }, ORIGIN)
  }, [theme, resolved])

  const deepLink = solverPathFor(problemId)

  if (!problemId) {
    return <SolverDirectory />
  }

  if (!resolved || (payload && payload.id !== problemId)) {
    return (
      <PageContainer>
        <PageHeader eyebrow="引导解题" title="正在准备原题数据" description="读取题干、提示与参考答案……" />
        <div className="cs-card h-[58vh] w-full animate-pulse" />
      </PageContainer>
    )
  }

  if (!payload) {
    return (
      <PageContainer>
        <PageHeader eyebrow="引导解题" title="这道题无法引导" />
        <EmptyState
          icon={Compass}
          title="未找到可引导的题目"
          description={`编号 ${problemId} 不存在，或缺少参考答案与选项。引导需要原题的题干，以及选项、可比对的填空答案或解答中的至少一种。`}
          action={<BackLink fallback="/exercises" />}
        />
      </PageContainer>
    )
  }

  return (
    <div className="mx-auto w-full max-w-[980px] px-3 py-3 sm:px-4 lg:py-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <BackLink
            fallback={payload.returnTo}
            className="cs-focus inline-flex shrink-0 items-center gap-1.5 rounded text-[14px] font-medium text-ink-mute transition-colors hover:text-accent">
            <ArrowLeft size={15} /> 返回题目
          </BackLink>
          <span className="h-5 w-px shrink-0 bg-line" aria-hidden="true" />
          <div className="min-w-0">
            <h1 className="truncate text-[15px] font-semibold text-brand">{payload.title}</h1>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <AiAskButton title="询问 AI 导师：这道引导题" reference={() => guidedReference(payload)} />
          <Button variant="secondary" size="sm" onClick={pushProblem} disabled={status.phase === 'pending'}>
            <RotateCcw size={14} />
            重做本题
          </Button>
          <Link to={deepLink} target="_blank" rel="noreferrer" className={buttonStyles('secondary', 'sm')}>
            <ExternalLink size={14} />
            新窗口打开
          </Link>
        </div>
      </div>

      {status.phase === 'fail' && (
        <p className="mb-2 rounded-lg border border-danger/30 bg-danger-soft px-3 py-2 text-sm text-danger">
          引导引擎拒绝载入这道题：{status.message ?? '原题缺少可引导的步骤'}。可点「返回题目」直接看原解析。
        </p>
      )}

      <iframe
        key={problemId}
        ref={frameRef}
        title={`引导解题：${payload.title}`}
        src={embedSrc}
        onLoad={() => {
          frameRef.current?.contentWindow?.postMessage({ type: 'cs:set-theme', theme }, ORIGIN)
          pushProblem()
        }}
        className="h-[calc(100vh-7rem)] min-h-[520px] w-full rounded-[10px] border border-line bg-paper"
      />
    </div>
  )
}
