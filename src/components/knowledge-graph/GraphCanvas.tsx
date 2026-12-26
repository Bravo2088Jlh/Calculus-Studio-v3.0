import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { LocateFixed, Maximize, Minus, Plus } from 'lucide-react'
import type { GraphMasteryMap, KnowledgeGraphEdge, KnowledgeGraphNode } from '@/data/knowledgeGraphTypes'
import { layoutKnowledgeGraph } from './layout'
import { MASTERY_META, NODE_KIND_META, truncateLabel } from './graphUtils'

interface GraphCanvasProps {
  nodes: KnowledgeGraphNode[]
  edges: KnowledgeGraphEdge[]
  mastery: GraphMasteryMap
  mode: 'global' | 'chapter' | 'layered'
  selectedId: string | null
  highlightedIds: Set<string>
  focusNodeId?: string | null
  focusNonce?: number
  onSelect: (id: string) => void
}

interface Transform {
  x: number
  y: number
  scale: number
}

type Gesture =
  | { kind: 'pan'; pointerId: number; startX: number; startY: number; originX: number; originY: number }
  | { kind: 'pinch'; distance: number; centerX: number; centerY: number; origin: Transform }

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value))

function wrapLabel(value: string, maxUnits: number, maxLines = 2): string[] {
  const chars = Array.from(value)
  const lines: string[] = []
  let line = ''
  let units = 0
  for (let index = 0; index < chars.length; index += 1) {
    const char = chars[index]
    const code = char.codePointAt(0) ?? 0
    const charUnits = /\s/u.test(char) ? 0.34 : code >= 0x2e80 ? 1 : 'il.,:;\'`|!'.includes(char) ? 0.3 : 0.58
    if (line && units + charUnits > maxUnits) {
      if (lines.length === maxLines - 1) {
        lines.push(`${line.trim()}…`)
        return lines
      }
      lines.push(line.trim())
      line = ''
      units = 0
    }
    line += char
    units += charUnits
  }
  if (line.trim()) lines.push(line.trim())
  return lines.length ? lines : [value]
}

export function GraphCanvas({
  nodes,
  edges,
  mastery,
  mode,
  selectedId,
  highlightedIds,
  focusNodeId,
  focusNonce = 0,
  onSelect,
}: GraphCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const gesture = useRef<Gesture | null>(null)
  const interacted = useRef(false)
  const [transform, setTransform] = useState<Transform>({ x: 0, y: 0, scale: 1 })
  const [size, setSize] = useState({ width: 900, height: 620 })

  const layout = useMemo(
    () => layoutKnowledgeGraph(
      nodes,
      edges,
      mode === 'global' ? 'roadmap' : mode === 'chapter' && nodes.every((node) => node.kind === 'knowledge') ? 'chapter' : 'layered',
    ),
    [nodes, edges, mode],
  )
  const nodeById = useMemo(() => new Map(layout.nodes.map((node) => [node.id, node])), [layout])
  const sourceById = useMemo(() => new Map(nodes.map((node) => [node.id, node])), [nodes])

  const fit = useCallback((readable = false) => {
    const element = containerRef.current
    if (!element || !layout.width || !layout.height) return
    const width = element.clientWidth
    const height = element.clientHeight
    // 窄屏全览会把章节名缩到几像素高：初始视图保底可读缩放，全览仍可通过「适应画布」/缩小获得。
    const minScale = readable && width < 640 ? 0.75 : 0.12
    const scale = clamp(Math.min((width - 48) / layout.width, (height - 48) / layout.height), minScale, 1.25)
    setTransform({
      scale,
      x: (width - layout.width * scale) / 2,
      y: (height - layout.height * scale) / 2,
    })
  }, [layout])

  useLayoutEffect(() => {
    const element = containerRef.current
    if (!element) return
    const update = () => setSize({ width: element.clientWidth, height: element.clientHeight })
    update()
    const observer = new ResizeObserver(update)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    interacted.current = false
    fit(true)
  }, [fit])

  useEffect(() => {
    const element = containerRef.current
    if (!element) return
    const observer = new ResizeObserver(() => {
      if (!interacted.current) fit(true)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [fit])

  useEffect(() => {
    if (!focusNodeId || !focusNonce) return
    const node = nodeById.get(focusNodeId)
    if (!node) return
    interacted.current = true
    setTransform((current) => {
      const scale = clamp(Math.max(current.scale, 0.9), 0.9, 1.6)
      return {
        scale,
        x: size.width / 2 - node.x * scale,
        y: size.height / 2 - node.y * scale,
      }
    })
  }, [focusNodeId, focusNonce, nodeById, size.width, size.height])

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const onWheel = (event: WheelEvent) => {
      event.preventDefault()
      const matrix = svg.getScreenCTM()
      if (!matrix) return
      const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse())
      interacted.current = true
      setTransform((current) => {
        const scale = clamp(current.scale * Math.exp(-event.deltaY * 0.0015), 0.12, 2.8)
        const ratio = scale / current.scale
        return { scale, x: point.x - (point.x - current.x) * ratio, y: point.y - (point.y - current.y) * ratio }
      })
    }
    svg.addEventListener('wheel', onWheel, { passive: false })
    return () => svg.removeEventListener('wheel', onWheel)
  }, [])

  const zoomBy = (factor: number) => {
    interacted.current = true
    setTransform((current) => {
      const scale = clamp(current.scale * factor, 0.12, 2.8)
      const ratio = scale / current.scale
      return {
        scale,
        x: size.width / 2 - (size.width / 2 - current.x) * ratio,
        y: size.height / 2 - (size.height / 2 - current.y) * ratio,
      }
    })
  }

  const beginGesture = () => {
    const points = [...pointers.current.values()]
    if (points.length >= 2) {
      const [a, b] = points
      gesture.current = {
        kind: 'pinch',
        distance: Math.hypot(a.x - b.x, a.y - b.y),
        centerX: (a.x + b.x) / 2,
        centerY: (a.y + b.y) / 2,
        origin: transform,
      }
    } else if (points.length === 1) {
      gesture.current = {
        kind: 'pan',
        pointerId: [...pointers.current.keys()][0],
        startX: points[0].x,
        startY: points[0].y,
        originX: transform.x,
        originY: transform.y,
      }
    }
  }

  return (
    <div className="relative overflow-hidden rounded-xl border border-line bg-paper-sunken/40" ref={containerRef}>
      <svg
        ref={svgRef}
        width="100%"
        height="100%"
        viewBox={`0 0 ${size.width} ${size.height}`}
        className="block h-[calc(100vh-260px)] min-h-[520px] w-full touch-none select-none sm:h-[calc(100vh-250px)] sm:min-h-[580px] sm:max-h-[760px]"
        role="img"
        aria-label="数学知识图谱，可拖拽画布、滚轮缩放并点击节点"
        onPointerDown={(event) => {
          if (event.button !== 0) return
          interacted.current = true
          event.currentTarget.setPointerCapture(event.pointerId)
          pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
          beginGesture()
        }}
        onPointerMove={(event) => {
          if (!pointers.current.has(event.pointerId)) return
          pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
          const active = gesture.current
          if (!active) return
          if (active.kind === 'pan' && pointers.current.size === 1) {
            setTransform((current) => ({
              ...current,
              x: active.originX + event.clientX - active.startX,
              y: active.originY + event.clientY - active.startY,
            }))
          } else if (active.kind === 'pinch' && pointers.current.size >= 2) {
            const [a, b] = [...pointers.current.values()]
            const distance = Math.hypot(a.x - b.x, a.y - b.y)
            const centerX = (a.x + b.x) / 2
            const centerY = (a.y + b.y) / 2
            const scale = clamp(active.origin.scale * (distance / Math.max(1, active.distance)), 0.12, 2.8)
            const ratio = scale / active.origin.scale
            setTransform({
              scale,
              x: centerX - (active.centerX - active.origin.x) * ratio,
              y: centerY - (active.centerY - active.origin.y) * ratio,
            })
          }
        }}
        onPointerUp={(event) => {
          pointers.current.delete(event.pointerId)
          if (pointers.current.size) beginGesture()
          else gesture.current = null
        }}
        onPointerCancel={(event) => {
          pointers.current.delete(event.pointerId)
          gesture.current = null
        }}
        onDoubleClick={() => fit()}
      >
        <defs>
          <marker id="kg-arrow-prerequisite" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="rgb(var(--c-accent) / 0.75)" />
          </marker>
          <marker id="kg-arrow-related" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="rgb(var(--c-line-strong))" />
          </marker>
          <filter id="kg-node-shadow" x="-30%" y="-30%" width="160%" height="180%">
            <feDropShadow dx="0" dy="5" stdDeviation="7" floodColor="rgb(var(--c-shadow) / 0.16)" />
          </filter>
          <pattern id="kg-dots" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="rgb(var(--c-line-strong) / 0.45)" />
          </pattern>
        </defs>
        <rect width={size.width} height={size.height} fill="url(#kg-dots)" opacity="0.55" />
        <g transform={`translate(${transform.x} ${transform.y}) scale(${transform.scale})`}>
          {layout.edges.map((edge) => {
            const active = selectedId && highlightedIds.has(edge.source) && highlightedIds.has(edge.target)
            const dimmed = Boolean(selectedId && !active)
            const flow = edge.id.startsWith('kg-flow:')
            const opacity = dimmed ? 0.07 : active ? 0.95 : flow ? 0.55 : edge.kind === 'contains' ? 0.28 : edge.kind === 'related' ? 0.42 : 0.62
            return (
              <path
                key={edge.id}
                d={edge.path}
                fill="none"
                stroke={flow || edge.kind === 'prerequisite' ? 'rgb(var(--c-accent))' : 'rgb(var(--c-line-strong))'}
                strokeWidth={active ? 2.2 : flow ? 1.8 : edge.kind === 'contains' ? 1 : 1.5}
                strokeDasharray={flow ? undefined : edge.kind === 'related' ? '5 5' : edge.kind === 'contains' ? '2 5' : undefined}
                strokeLinecap="round"
                opacity={opacity}
                markerEnd={flow || edge.kind === 'prerequisite' ? 'url(#kg-arrow-prerequisite)' : edge.kind === 'related' ? 'url(#kg-arrow-related)' : undefined}
              />
            )
          })}
          {layout.nodes.map((placed) => {
            const node = sourceById.get(placed.id)
            if (!node) return null
            const status = mastery[node.id]?.status ?? 'insufficient'
            const meta = MASTERY_META[status]
            const selected = node.id === selectedId
            const dimmed = Boolean(selectedId && !highlightedIds.has(node.id))
            const kind = NODE_KIND_META[node.kind]
            const titleSize = node.kind === 'chapter' ? 16 : node.kind === 'knowledge' ? 14 : 13
            const titleLines = wrapLabel(node.title, (placed.width - 40) / titleSize, 2)
            const titleTop = node.kind === 'chapter' ? 47 : node.kind === 'knowledge' ? 42 : 36
            return (
              <g
                key={node.id}
                transform={`translate(${placed.x} ${placed.y})`}
                className="cursor-pointer outline-none"
                role="button"
                tabIndex={0}
                aria-label={`${kind.label}：${node.title}，${meta.label}`}
                onPointerDown={(event) => event.stopPropagation()}
                onClick={(event) => {
                  event.stopPropagation()
                  onSelect(node.id)
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    onSelect(node.id)
                  }
                }}
                opacity={dimmed ? 0.28 : 1}
              >
                <title>{`${node.title} · ${meta.label}`}</title>
                <rect
                  width={placed.width}
                  height={placed.height}
                  rx={node.kind === 'chapter' ? 18 : 14}
                  fill={selected ? 'rgb(var(--c-accent-50))' : node.kind === 'chapter' ? 'rgb(var(--c-brand-50))' : 'rgb(var(--c-paper-raised))'}
                  stroke={selected ? 'rgb(var(--c-accent))' : meta.stroke}
                  strokeWidth={selected ? 2.5 : 1.2}
                  filter={selected ? 'url(#kg-node-shadow)' : undefined}
                />
                <circle cx="18" cy="19" r="4.5" fill={meta.color} />
                <text x="30" y="23" fill="rgb(var(--c-ink-faint))" fontSize="10.5" fontWeight="600" letterSpacing="0.04em">
                  {kind.label} · {truncateLabel(node.subtitle, node.kind === 'chapter' ? 18 : 14)}
                </text>
                <text x="16" y={titleTop} fill="rgb(var(--c-ink))" fontSize={titleSize} fontWeight="650">
                  {titleLines.map((line, index) => (
                    <tspan key={index} x="16" dy={index === 0 ? 0 : 19}>{line}</tspan>
                  ))}
                </text>
                <text x="16" y={placed.height - 10} fill={meta.color} fontSize="10.5" fontWeight="600">
                  {meta.label}{node.kind === 'knowledge' && mastery[node.id]?.score !== null && mastery[node.id]?.score !== undefined ? ` · ${mastery[node.id]?.score}%` : ''}
                </text>
              </g>
            )
          })}
        </g>
      </svg>

      {!nodes.length && (
        <div className="absolute inset-0 flex items-center justify-center p-6 text-center text-[14px] text-ink-mute">
          当前视图暂无可显示节点。请切换章节或先完成针对性练习。
        </div>
      )}

      <div className="absolute right-3 top-3 flex flex-col overflow-hidden rounded-lg border border-line bg-paper-raised/95 shadow-card backdrop-blur">
        <button type="button" className="cs-focus p-2 text-ink-soft hover:bg-paper-sunken hover:text-ink" onClick={() => zoomBy(1.2)} aria-label="放大图谱">
          <Plus size={16} />
        </button>
        <button type="button" className="cs-focus border-t border-line p-2 text-ink-soft hover:bg-paper-sunken hover:text-ink" onClick={() => zoomBy(1 / 1.2)} aria-label="缩小图谱">
          <Minus size={16} />
        </button>
        <button type="button" className="cs-focus border-t border-line p-2 text-ink-soft hover:bg-paper-sunken hover:text-ink" onClick={() => fit()} aria-label="适应画布">
          <Maximize size={15} />
        </button>
        {focusNodeId && (
          <button
            type="button"
            className="cs-focus border-t border-line p-2 text-accent hover:bg-accent-50"
            onClick={() => {
              const node = nodeById.get(focusNodeId)
              if (!node) return
              interacted.current = true
              setTransform((current) => {
                const scale = clamp(Math.max(current.scale, 0.9), 0.9, 1.6)
                return { scale, x: size.width / 2 - node.x * scale, y: size.height / 2 - node.y * scale }
              })
            }}
            aria-label="定位当前节点"
          >
            <LocateFixed size={15} />
          </button>
        )}
      </div>
      <div className="pointer-events-none absolute bottom-3 left-3 rounded-md border border-line bg-paper-raised/90 px-2.5 py-1.5 text-[12px] text-ink-mute backdrop-blur">
        拖拽平移 · 滚轮/双指缩放 · 点击节点查看依赖
      </div>
      <div className="pointer-events-none absolute bottom-3 right-3 rounded-md border border-line bg-paper-raised/90 px-2 py-1 font-mono text-[12px] text-ink-mute backdrop-blur">
        {Math.round(transform.scale * 100)}%
      </div>
    </div>
  )
}
