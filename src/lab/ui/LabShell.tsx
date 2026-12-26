import { BackLink } from '@/components/ui/BackLink'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Lock, Pause, Play, Repeat, RotateCcw } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { Tabs } from '@/components/ui/Tabs'
import { MathText } from '@/components/ui/MathText'
import { Controls } from '@/lab/ui/Controls'
import { FormulaList, NoteList, ReadoutGroups, TablePanel, TheoryPanel } from '@/lab/ui/LabPanels'
import { PlotCanvas } from '@/lab/ui/PlotCanvas'
import { VerifyPanel } from '@/lab/ui/VerifyPanel'
import { isFeatureAvailable } from '@/lab/engine/access'
import { exprToLatex } from '@/lab/math/ast'
import { clampNum, type ControlSpec, type LabContext, type LabDefinition, type LabParamState, type LabPreset } from '@/lab/engine/types'
import { labProgressStore, useLabProgress } from '@/services/labProgress'

/**
 * 实验外壳：四个教学层次的统一装配。
 * 理论（页签）· 观察（图像区）· 探索（参数区）· 验证（页签），
 * 任何实验只要给出 LabDefinition 就能得到完整页面。
 */

export function LabShell({ lab }: { lab: LabDefinition }) {
  const progress = useLabProgress()
  const record = progress.labs[lab.id]

  const initial = useMemo(() => defaultState(lab, record?.lastState), [lab, record?.lastState])
  const [presetId, setPresetId] = useState(initial.presetId)
  const [num, setNum] = useState(initial.num)
  const [sel, setSel] = useState(initial.sel)
  const [flag, setFlag] = useState(initial.flag)
  const [seed, setSeed] = useState(0)
  const [tab, setTab] = useState('theory')
  const [plotHeight, setPlotHeight] = useState(() =>
    window.innerWidth <= 700 ? 280 : Math.min(360, Math.max(240, Math.round(window.innerHeight * 0.34))),
  )
  const demoRef = useRef<number | null>(null)
  const demoTRef = useRef(0)
  const [demo, setDemo] = useState<{ status: 'idle' | 'playing' | 'paused' | 'done'; t: number }>({ status: 'idle', t: 0 })
  const [speed, setSpeed] = useState(1)
  const [loop, setLoop] = useState(false)
  const speedRef = useRef(speed)
  speedRef.current = speed
  const loopRef = useRef(loop)
  loopRef.current = loop
  const openedRef = useRef<string | null>(null)

  useEffect(() => {
    const updateHeight = () => {
      const mainHeight = document.querySelector('main')?.clientHeight ?? window.innerHeight
      setPlotHeight(window.innerWidth <= 700 ? 280 : Math.min(360, Math.max(240, Math.round(mainHeight * 0.34))))
    }
    updateHeight()
    window.addEventListener('resize', updateHeight, { passive: true })
    return () => window.removeEventListener('resize', updateHeight)
  }, [])

  const preset = useMemo(() => lab.presets.find((p) => p.id === presetId) ?? lab.presets[0], [lab.presets, presetId])
  // 预设按 group 分行展示（无 group 时保持原来的单行横向滚动）
  const presetGroups = useMemo(() => {
    const map = new Map<string, LabPreset[]>()
    for (const p of lab.presets) {
      const items = map.get(p.group ?? '')
      if (items) items.push(p)
      else map.set(p.group ?? '', [p])
    }
    return [...map.entries()]
  }, [lab.presets])
  const hasGroups = lab.presets.some((p) => p.group)
  const presetChip = (p: LabPreset) => {
    const isActive = p.id === preset.id
    return (
      <button
        key={p.id}
        type="button"
        onClick={() => applyPreset(p.id)}
        className={`cs-focus shrink-0 rounded-lg border px-2.5 py-1 text-[14px] font-medium transition-colors ${
          isActive ? 'border-accent bg-accent-50 text-accent' : 'border-line bg-paper-raised text-ink-soft hover:border-line-strong hover:text-ink'
        }`}
      >
        <MathText text={p.label} />
      </button>
    )
  }

  const specs = useMemo(() => resolveSpecs(lab, preset), [lab, preset])
  const ctx: LabContext = useMemo(() => ({ preset, num, sel, flag, seed }), [preset, num, sel, flag, seed])
  const output = useMemo(() => lab.build(ctx), [lab, ctx])
  const task = useMemo(() => lab.verify(ctx), [lab, ctx])
  const stateKey = `${lab.id}|${preset.id}|${seed}`
  const demoSpec = specs.find((s) => s.key === lab.demo.key)
  const demoDecimals =
    demoSpec && demoSpec.type === 'slider' ? (demoSpec.step >= 1 ? 0 : demoSpec.step >= 0.1 ? 1 : demoSpec.step >= 0.01 ? 2 : 3) : 2
  const fmtDemo = (v: number) => v.toFixed(demoDecimals)

  useEffect(() => {
    if (openedRef.current !== lab.id) {
      openedRef.current = lab.id
      labProgressStore.open(lab.id, { presetId: preset.id, num, sel, flag })
      return
    }
    // 参数改动防抖落盘，避免拖拽时高频写入
    const t = window.setTimeout(() => labProgressStore.saveState(lab.id, { presetId: preset.id, num, sel, flag }), 400)
    return () => window.clearTimeout(t)
  }, [lab.id, preset.id, num, sel, flag])

  useEffect(() => haltDemo, [])

  const haltDemo = () => {
    if (demoRef.current !== null) {
      cancelAnimationFrame(demoRef.current)
      demoRef.current = null
    }
  }

  const stopDemo = () => {
    haltDemo()
    demoTRef.current = 0
    setDemo({ status: 'idle', t: 0 })
  }

  const startDemo = (fromT: number) => {
    haltDemo()
    const { key, from, to, durationMs } = lab.demo
    const dur = durationMs / speedRef.current
    const start = performance.now() - fromT * dur
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur)
      demoTRef.current = t
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
      setNum((prev) => ({ ...prev, [key]: from + (to - from) * eased }))
      if (t < 1) {
        setDemo({ status: 'playing', t })
        demoRef.current = requestAnimationFrame(tick)
      } else if (loopRef.current) {
        startDemo(0)
      } else {
        setDemo({ status: 'done', t: 1 })
        demoRef.current = null
      }
    }
    demoRef.current = requestAnimationFrame(tick)
    setDemo({ status: 'playing', t: fromT })
  }

  const toggleDemo = () => {
    if (demo.status === 'playing') {
      haltDemo()
      setDemo({ status: 'paused', t: demoTRef.current })
    } else {
      startDemo(demo.status === 'paused' ? demoTRef.current : 0)
    }
  }

  useEffect(() => {
    if (demo.status === 'playing') startDemo(demoTRef.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [speed])

  const applyPreset = (id: string) => {
    stopDemo()
    const p = lab.presets.find((x) => x.id === id) ?? lab.presets[0]
    setPresetId(p.id)
    setSeed(0)
    setNum(applyPoint(lab, p, { ...lab.defaults.num }))
    setSel({ ...lab.defaults.sel })
    setFlag({ ...lab.defaults.flag })
  }

  const reset = () => applyPreset(lab.presets[0].id)

  /** 滑杆与图像拖拽共用同一区间约束：越界值直接夹回，避免出现"显示夹紧、计算越界"的不一致 */
  const clampBySpec = useCallback(
    (key: string, value: number) => {
      const spec = specs.find((s) => s.key === key)
      return spec && spec.type === 'slider' ? clampNum(value, spec.min, spec.max) : value
    },
    [specs],
  )

  const setNumber = useCallback(
    (key: string, value: number) => {
      stopDemo()
      setNum((prev) => ({ ...prev, [key]: clampBySpec(key, value) }))
    },
    [clampBySpec],
  )

  const onPlotParams = useCallback(
    (patch: Record<string, number>) => {
      stopDemo()
      setNum((prev) => {
        const next = { ...prev }
        for (const [k, v] of Object.entries(patch)) next[k] = clampBySpec(k, v)
        return next
      })
    },
    [clampBySpec],
  )

  if (!isFeatureAvailable(lab.featureId)) {
    return (
      <EmptyState
        icon={Lock}
        title="该实验尚未开放"
        description="数学实验室会陆续解锁，先在「学习地图」中巩固对应小节的知识点。"
        action={<BackLink fallback="/universities" />}
      />
    )
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-[330px_minmax(0,1fr)] xl:grid-cols-[300px_minmax(0,1fr)]">
        <section className="cs-card h-fit min-w-0 p-4 lg:sticky lg:top-4 lg:max-h-[calc(100vh-13rem)] lg:overflow-y-auto">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[17px] font-semibold text-ink">探索 · 自主调参</h2>
            <Badge tone="brand">实时联动</Badge>
          </div>

          <div className="mb-4 border-b border-line pb-3">
            <div className="cs-eyebrow mb-2">选择函数</div>
            <div className="lg:max-h-[320px] lg:overflow-y-auto lg:pr-1">
              {hasGroups ? (
                <div className="space-y-2">
                  {presetGroups.map(([name, items]) => (
                    <div key={name || 'default'} className="flex flex-wrap items-center gap-1.5">
                      {name && <span className="mr-1 text-[12px] font-medium text-ink-mute">{name}</span>}
                      {items.map(presetChip)}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">{lab.presets.map(presetChip)}</div>
              )}
            </div>
            {preset.remark && (
              <p className="mt-2 text-[14px] leading-5 text-ink-mute">
                <MathText text={preset.remark} />
              </p>
            )}
          </div>

          <Controls
            specs={specs}
            num={num}
            sel={sel}
            flag={flag}
            onNum={setNumber}
            onSel={(k, v) => {
              stopDemo()
              setSel((prev) => ({ ...prev, [k]: v }))
            }}
            onFlag={(k, v) => setFlag((prev) => ({ ...prev, [k]: v }))}
          />
          <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-3">
            <Button size="sm" variant="secondary" onClick={reset}>
              <RotateCcw size={15} />
              重置
            </Button>
          </div>
          <p className="mt-2 text-[13px] leading-5 text-ink-mute">
            函数 <MathText text={`$${preset.latex ?? exprToLatex(preset.expr)}$`} />，参数改动即刻反映到图像与读数。
          </p>
        </section>

        <section className="min-w-0 space-y-4">
          <div className="cs-card p-3.5 xl:p-3">
            <h2 className="mb-2.5 text-[17px] font-semibold text-ink">观察 · 动态图像</h2>
            <div className={output.plots.length > 1 ? 'grid gap-4 xl:grid-cols-2' : 'space-y-4'}>
              {output.plots.map((plot, i) => (
                <figure key={i} className="min-w-0 space-y-1">
                  {plot.title && (
                    <figcaption className="text-[14px] font-medium text-ink-soft">
                      <MathText text={plot.title} />
                    </figcaption>
                  )}
                  <PlotCanvas view={plot} scene={`${preset.id}:${i}`} onParams={onPlotParams} height={plotHeight} />
                  {plot.caption && (
                    <p className="text-[13px] leading-5 text-ink-mute">
                      <MathText text={plot.caption} />
                    </p>
                  )}
                </figure>
              ))}
            </div>
            <div
              className={`mt-3 rounded-[10px] border px-3.5 py-3 transition-colors duration-300 ${
                demo.status === 'playing' ? 'border-accent-200 bg-accent-50/70' : 'border-line bg-paper'
              }`}
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2.5">
                <Button
                  size="sm"
                  variant={demo.status === 'playing' ? 'secondary' : 'primary'}
                  onClick={toggleDemo}
                  className="shrink-0"
                >
                  {demo.status === 'playing' ? <Pause size={14} /> : demo.status === 'done' ? <RotateCcw size={14} /> : <Play size={14} />}
                  {demo.status === 'playing' ? '暂停' : demo.status === 'paused' ? '继续' : demo.status === 'done' ? '重播' : '自动演示'}
                </Button>
                <div className="min-w-[180px] flex-1">
                  <div className="flex items-baseline justify-between gap-2 text-[13px]">
                    <span className="truncate text-ink-mute">
                      <MathText text={demoSpec && demoSpec.type === 'slider' ? demoSpec.label : lab.demo.key} /> 连续扫描
                    </span>
                    <span className="shrink-0 font-mono text-ink-soft">
                      {fmtDemo(num[lab.demo.key] ?? lab.demo.from)}
                      <span className="text-ink-faint"> → {fmtDemo(lab.demo.to)}</span>
                    </span>
                  </div>
                  <div
                    className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-paper-sunken"
                    role="progressbar"
                    aria-label="自动演示进度"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(demo.t * 100)}
                  >
                    <div
                      className={`h-full rounded-full ${demo.status === 'paused' ? 'bg-warning' : 'bg-accent'}`}
                      style={{ width: `${demo.t * 100}%` }}
                    />
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1" role="group" aria-label="演示速度">
                  {[0.5, 1, 2].map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={speed === s}
                      onClick={() => setSpeed(s)}
                      className={`cs-focus h-7 rounded-md border px-2 font-mono text-[12px] font-medium transition-colors ${
                        speed === s ? 'border-accent bg-accent-50 text-accent' : 'border-line bg-paper-raised text-ink-mute hover:text-ink'
                      }`}
                    >
                      {s}×
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  aria-pressed={loop}
                  onClick={() => setLoop((v) => !v)}
                  className={`cs-focus inline-flex h-7 shrink-0 items-center gap-1 rounded-md border px-2 text-[12px] font-medium transition-colors ${
                    loop ? 'border-success bg-success-soft text-success' : 'border-line bg-paper-raised text-ink-mute hover:text-ink'
                  }`}
                >
                  <Repeat size={12} /> 循环
                </button>
              </div>
            </div>
            <details className="group mt-3 border-t border-line pt-2.5">
              <summary className="cs-focus flex cursor-pointer list-none items-center gap-2 text-[13px] font-medium text-ink-mute">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                观察提示（{lab.observeGuide.length}）
                <span className="text-[12px] font-normal text-ink-faint group-open:hidden">点击展开</span>
              </summary>
              <ul className="mt-2 space-y-1.5">
                {lab.observeGuide.map((g, i) => (
                  <li key={i} className="flex gap-2 text-[14px] leading-6 text-ink-soft">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <MathText text={g} />
                  </li>
                ))}
              </ul>
            </details>
          </div>

          <div className="grid gap-4 xl:grid-cols-2">
            <div className="cs-card p-4">
              <h2 className="mb-3 text-[17px] font-semibold text-ink">计算结果</h2>
              <FormulaList items={output.formulas} />
            </div>
            <div className="space-y-4">
              <div className="cs-card p-4">
                <ReadoutGroups groups={output.readouts} />
              </div>
              <NoteList notes={output.notes} />
            </div>
          </div>

          {output.table && (
            <div>
              <h2 className="mb-2 text-[17px] font-semibold text-ink">数据表</h2>
              <TablePanel table={output.table} />
            </div>
          )}
        </section>
      </div>

      <div className="cs-card">
        <Tabs
          tabs={[
            { key: 'theory', label: '理论' },
            { key: 'verify', label: '验证' },
          ]}
          active={tab}
          onChange={setTab}
          className="px-4"
        />
        <div className="p-4">
          {tab === 'theory' ? (
            <div className="space-y-5">
              <TheoryPanel blocks={lab.theory} />
              {lab.relatedSections.length > 0 && (
                <div className="border-t border-line pt-3">
                  <div className="cs-eyebrow mb-2">对应课程小节</div>
                  <div className="flex flex-wrap gap-2">
                    {lab.relatedSections.map((r) => (
                      <Link
                        key={`${r.universityId}-${r.sectionId}`}
                        to={`/universities/${r.universityId}/learn/${r.sectionId}`}
                        className="cs-focus rounded-lg border border-line bg-paper-raised px-3 py-1.5 text-[15px] text-ink-soft transition-colors hover:border-accent hover:text-accent"
                      >
                        {r.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <VerifyPanel
              task={task}
              stateKey={stateKey}
              onResult={(ok) => labProgressStore.recordVerify(lab.id, ok)}
              onReshuffle={() => setSeed((s) => s + 1)}
            />
          )}
        </div>
      </div>
    </div>
  )
}

/** 预置函数的典型中心写入滑杆中名为 a 的主参数，set 里的次要参数一并写入 */
function applyPoint(lab: LabDefinition, preset: LabDefinition['presets'][number], vals: Record<string, number>): Record<string, number> {
  const out = { ...vals }
  if ('a' in out || lab.controls.some((c) => c.key === 'a')) out.a = preset.at
  for (const [k, v] of Object.entries(preset.set ?? {})) out[k] = v
  for (const b of preset.bounds ?? []) {
    if (b.key in out) out[b.key] = clampNum(out[b.key], b.min, b.max)
  }
  return out
}

function defaultState(lab: LabDefinition, saved?: LabParamState) {
  const preset = lab.presets.find((p) => p.id === saved?.presetId) ?? lab.presets[0]
  const vals = saved && saved.presetId === preset.id ? { ...lab.defaults.num, ...saved.num } : applyPoint(lab, preset, { ...lab.defaults.num })
  return {
    presetId: preset.id,
    num: clampToRange(lab, preset, vals),
    sel: { ...lab.defaults.sel, ...saved?.sel },
    flag: { ...lab.defaults.flag, ...saved?.flag },
  }
}

/** 恢复历史状态时也要落在当前预置的合法区间内（换预置后旧值可能越界） */
function clampToRange(lab: LabDefinition, preset: LabPreset, vals: Record<string, number>): Record<string, number> {
  const out: Record<string, number> = { ...vals }
  for (const spec of resolveSpecs(lab, preset)) {
    if (spec.type === 'slider' && spec.key in out) out[spec.key] = clampNum(out[spec.key], spec.min, spec.max)
  }
  return out
}

/** 预置给出的合法区间直接接管滑杆范围（定义域受限的函数不让滑杆滑出画面） */
function resolveSpecs(lab: LabDefinition, preset: LabDefinition['presets'][number]): ControlSpec[] {
  const bounds = new Map((preset.bounds ?? []).map((b) => [b.key, b]))
  return lab.controls.map((spec) => {
    if (spec.type !== 'slider') return spec
    const b = bounds.get(spec.key) ?? lab.controlRange?.(preset, spec.key) ?? null
    if (!b || !(b.max > b.min)) return spec
    return { ...spec, min: b.min, max: b.max }
  })
}
