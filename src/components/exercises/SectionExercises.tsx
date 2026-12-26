import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { BookX, CheckCircle2, PencilLine } from 'lucide-react'
import type { ExerciseDifficulty } from '@/data/exercises/types'
import { DIFFICULTY_META, DIFFICULTY_ORDER } from '@/data/exercises/types'
import { exercisesByDifficulty } from '@/data/exercises'
import { EmptyState } from '@/components/ui/EmptyState'
import { Button } from '@/components/ui/Button'
import { usePractice } from '@/services/practice'
import { ExerciseCard } from './ExerciseCard'

export function SectionExercises({
  sectionId,
  universityId,
  initialTier = 'basic',
}: {
  sectionId: string
  universityId: string
  initialTier?: ExerciseDifficulty
}) {
  const grouped = useMemo(() => exercisesByDifficulty(sectionId), [sectionId])
  const total = DIFFICULTY_ORDER.reduce((n, d) => n + grouped[d].length, 0)
  const [, setSearch] = useSearchParams()
  const tier = initialTier
  const setTier = (value: ExerciseDifficulty) => setSearch(prev => {
    const next = new URLSearchParams(prev)
    next.set('tier', value)
    next.delete('question')
    return next
  }, { replace: true })
  const { attempts } = usePractice()

  if (total === 0) {
    return (
      <EmptyState
        icon={PencilLine}
        title="本节练习整理中"
        description="本节配套练习正在编写，上线后按基础 / 进阶 / 提升 / 考研四档提供选择、填空与证明题，答错自动收入错题本。可先在课堂例题中巩固本节方法。"
      />
    )
  }

  const tierStat = (d: ExerciseDifficulty) => {
    const gradable = grouped[d].filter((e) => e.kind !== 'proof' && e.kind !== 'solution')
    let answered = 0
    let correct = 0
    for (const e of gradable) {
      const a = attempts[e.id]
      if (a) {
        answered++
        if (a.firstCorrect ?? a.correct) correct++
      }
    }
    return { total: gradable.length, answered, correct, pct: answered ? Math.round((correct / answered) * 100) : 0 }
  }

  const allGradable = DIFFICULTY_ORDER.flatMap((d) => grouped[d]).filter((e) => e.kind !== 'proof' && e.kind !== 'solution')
  const allAnswered = allGradable.filter((e) => attempts[e.id]).length
  const allCorrect = allGradable.filter((e) => {
    const a = attempts[e.id]
    return !!a && (a.firstCorrect ?? a.correct)
  }).length
  const overallPct = allAnswered ? Math.round((allCorrect / allAnswered) * 100) : 0
  const active = grouped[tier]
  const activeMeta = DIFFICULTY_META[tier]
  const st = tierStat(tier)

  return (
    <div className="space-y-4">
      <div className="cs-card flex flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-50 text-accent">
            <PencilLine size={16} strokeWidth={1.75} />
          </span>
          <div>
            <div className="text-[15px] font-semibold text-ink">本节练习 · {total} 题</div>
            <div className="text-[12px] text-ink-mute">选择 / 填空在线批改，证明 / 解答自主完成后记录</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-right">
            <span className="block font-mono text-[18px] font-semibold text-ink">
              {allAnswered}/{allGradable.length}
            </span>
            <span className="block text-[12px] text-ink-faint">已作答</span>
          </span>
          <span className="h-1.5 w-24 overflow-hidden rounded-full bg-paper-sunken">
            <span
              className="block h-full rounded-full bg-accent transition-[width] duration-500"
              style={{ width: `${allGradable.length ? (allAnswered / allGradable.length) * 100 : 0}%` }}
            />
          </span>
          <span className="text-right">
            <span className="block font-mono text-[18px] font-semibold text-ink">{overallPct}%</span>
            <span className="block text-[12px] text-ink-faint">首次正确率</span>
          </span>
        </div>
        <span className="ml-auto inline-flex items-center gap-1.5 rounded-md bg-paper-sunken px-2.5 py-1 text-[13px] text-ink-mute">
          <BookX size={13} /> 答错自动收入错题本
        </span>
      </div>

      <div className="flex gap-1.5 overflow-x-auto border-b border-line" role="tablist" aria-label="练习难度">
        {DIFFICULTY_ORDER.map((d) => {
          const m = DIFFICULTY_META[d]
          const s = tierStat(d)
          const isActive = tier === d
          return (
            <button
              key={d}
              role="tab"
              aria-selected={isActive}
              onClick={() => setTier(d)}
              className="cs-focus relative -mb-px flex shrink-0 items-center gap-2 border-b-2 px-3.5 py-2.5 text-[15px] font-medium transition-colors"
              style={{
                borderColor: isActive ? m.color : 'transparent',
                color: isActive ? m.color : undefined,
              }}
            >
              <span className={isActive ? '' : 'text-ink-mute'}>{m.label}</span>
              <span
                className="rounded px-1 font-mono text-[13px]"
                style={{ background: isActive ? m.soft : 'rgb(var(--c-paper-sunken))', color: isActive ? m.color : 'rgb(var(--c-ink-mute))' }}
              >
                {grouped[d].length}
              </span>
              {s.answered > 0 && s.answered === s.total && (
                <CheckCircle2 size={13} style={{ color: m.color }} />
              )}
            </button>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center gap-2 text-[14px] text-ink-mute">
        <span className="font-medium" style={{ color: activeMeta.color }}>
          {activeMeta.label}档
        </span>
        <span>{activeMeta.desc}</span>
        {st.total > 0 && (
          <span className="ml-auto font-mono text-[13px] text-ink-faint">
            已答 {st.answered}/{st.total} · 首次正确 {st.correct}
          </span>
        )}
      </div>

      {active.length === 0 ? (
        <EmptyState
          icon={PencilLine}
          title={`本档暂无题目`}
          description="该难度档题目整理中，可切换其他难度档练习。"
          action={
            <Button variant="secondary" size="sm" onClick={() => setTier('basic')}>
              回到基础档
            </Button>
          }
        />
      ) : (
        <div className="space-y-3">
          {active.map((ex, i) => (
            <div key={ex.id} id={`q-${ex.id}`} className="scroll-mt-[130px]">
              <ExerciseCard ex={ex} universityId={universityId} index={i} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}