import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  CircleHelp,
  FlaskConical,
  Lightbulb,
  Link2,
  ListChecks,
  Map,
  RotateCcw,
  Target,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import type { GraphMastery, GraphNodeContent, KnowledgeGraphNode, LearningPathStep } from '@/data/knowledgeGraphTypes'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { MathText } from '@/components/ui/MathText'
import { MASTERY_META, NODE_KIND_META, nodeLabs, nodeLearningUrl, nodeQuizUrl, nodeWrongUrl } from './graphUtils'
import { AiAskButton } from '@/components/ai/AiAskButton'
import { graphReference } from '@/services/aiReference'

interface GraphDetailsProps {
  node?: KnowledgeGraphNode
  content?: GraphNodeContent
  mastery?: GraphMastery
  prerequisites: KnowledgeGraphNode[]
  related: KnowledgeGraphNode[]
  chapterNodes: KnowledgeGraphNode[]
  path: LearningPathStep[]
  pathTargetId?: string | null
  onSelectNode: (id: string) => void
  onExpandChapter?: (chapterId: string) => void
}

const suggestionFor = (node: KnowledgeGraphNode, mastery?: GraphMastery) => {
  const status = mastery?.status ?? 'insufficient'
  if (status === 'insufficient') {
    if ((mastery?.total ?? 0) === 0) {
      return '本知识点还没有作答证据，系统不会给出任何掌握概率。先完成几道专项练习，或用「快速诊断」检查一次。'
    }
    return `已记录 ${mastery?.total ?? 0} 条独立作答，证据仍不足以给出可靠的掌握判断，还需 ${mastery?.remaining ?? 2} 条才能进入初步判定。`
  }
  if (status === 'consolidate') {
    return `当前判定为「待巩固」：模型估计掌握概率约 ${mastery?.score ?? 0}%，实际正确率 ${mastery?.accuracy ?? 0}%。建议先复习前置知识，再按错因做变式验证，而不是重复刷同类题。`
  }
  if (status === 'presumed') {
    return `当前判定为「推定掌握」：模型估计掌握概率约 ${mastery?.score ?? 0}%，实际正确率 ${mastery?.accuracy ?? 0}%。基础已初步建立，建议混合前置知识与综合题继续验证稳定性。`
  }
  return '当前判定为「已掌握」。建议通过综合题和跨章节应用保持熟练度，并尝试向同学讲解相关定理的使用条件。'
}

export function GraphDetails({
  node,
  content,
  mastery,
  prerequisites,
  related,
  chapterNodes,
  path,
  pathTargetId,
  onSelectNode,
  onExpandChapter,
}: GraphDetailsProps) {
  if (!node) {
    return (
      <aside className="cs-card flex min-h-[360px] flex-col items-center justify-center p-6 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-accent-50 text-accent">
          <Map size={22} />
        </div>
        <h2 className="text-[16px] font-semibold text-ink">选择一个知识点</h2>
        <p className="mt-2 max-w-xs text-[13px] leading-6 text-ink-mute">
          点击图谱节点查看掌握进度、核心公式、前置依赖与专属学习入口。
        </p>
      </aside>
    )
  }

  const status = mastery?.status ?? 'insufficient'
  const meta = MASTERY_META[status]
  const kind = NODE_KIND_META[node.kind]
  const progress = Math.round((mastery?.probability ?? 0) * 100)
  const formulas = [...(node.formula ? [node.formula] : []), ...(content?.card?.formulas ?? [])].filter(Boolean).slice(0, 4)
  const labs = nodeLabs(node)
  const showPath = path.length > 1 && pathTargetId === node.id

  return (
    <aside className="cs-card overflow-hidden">
      <div className="border-b border-line p-4 sm:p-5" style={{ background: `linear-gradient(135deg, ${meta.soft}, transparent 72%)` }}>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-1.5">
              <Badge tone="brand">{kind.label}</Badge>
              <span className="text-[12px] text-ink-mute">{node.subtitle}</span>
            </div>
            <h2 className="break-words text-[18px] font-semibold leading-7 text-ink">{node.title}</h2>
          </div>
          <div className="mt-1 flex shrink-0 items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-medium" style={{ color: meta.color }}>
              <span className="h-2 w-2 rounded-full" style={{ background: meta.color }} />
              {meta.label}
            </span>
            <AiAskButton title={`询问 AI 导师：${node.title}`} reference={() => graphReference(node, content)} />
          </div>
        </div>
        {node.summary && <p className="mt-3 text-[13px] leading-6 text-ink-soft"><MathText text={node.summary} /></p>}
      </div>

      <div className="space-y-5 p-4 sm:p-5">
        <section>
          <div className="mb-2 flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-1.5 text-[13px] font-semibold text-ink">
              <Target size={15} className="text-accent" /> 掌握诊断
            </h3>
            <span className="font-mono text-[12px] text-ink-mute">{mastery?.total ?? 0} 条独立作答</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-paper-sunken">
            <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${progress}%`, background: meta.color }} />
          </div>
          {status === 'insufficient' ? (
            <p className="mt-2 text-[12px] leading-5 text-ink-mute">
              {(mastery?.total ?? 0) === 0
                ? '尚无作答证据，不给出掌握概率。完成几道专项练习或做一次快速诊断后即可评估。'
                : `证据仍不充分（已记录 ${mastery?.total ?? 0} 条独立作答），还需 ${mastery?.remaining ?? 2} 条才能给出初步判定。`}
            </p>
          ) : (
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-ink-mute">
              <span>模型估计掌握概率 <strong className="font-mono text-ink">{mastery?.score}%</strong></span>
              <span>实际正确率 <strong className="font-mono text-ink">{mastery?.accuracy}%</strong></span>
              <span>答对 <strong className="font-mono text-ink">{mastery?.correct}</strong> / {mastery?.total} 题</span>
            </div>
          )}
        </section>

        {showPath && (
          <section className="rounded-xl border border-accent/20 bg-accent-50/60 p-3.5">
            <h3 className="mb-3 flex items-center gap-1.5 text-[13px] font-semibold text-accent">
              <BrainCircuit size={15} /> 推荐学习路径
            </h3>
            <ol className="space-y-2.5">
              {path.map((step, index) => (
                <li key={step.nodeId} className="flex gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-paper-raised font-mono text-[11px] text-accent">{index + 1}</span>
                  <button type="button" onClick={() => onSelectNode(step.nodeId)} className="cs-focus min-w-0 rounded text-left">
                    <span className="block break-words text-[13px] font-medium text-ink">{step.title}</span>
                    <span className="mt-0.5 block text-[11px] leading-5 text-ink-mute">{step.reason}</span>
                  </button>
                </li>
              ))}
            </ol>
          </section>
        )}

        {formulas.length > 0 && (
          <section>
            <h3 className="mb-2 text-[13px] font-semibold text-ink">核心公式</h3>
            <div className="space-y-2 rounded-xl border border-line bg-paper-sunken/50 p-3">
              {formulas.map((formula, index) => (
                <div key={`${formula}-${index}`} className="formula-display overflow-x-auto text-[15px] text-ink">
                  <MathText text={formula.startsWith('$') ? formula : `$${formula}$`} />
                </div>
              ))}
            </div>
          </section>
        )}

        {content?.card && (
          <section>
            <h3 className="mb-2 flex items-center gap-1.5 text-[13px] font-semibold text-ink">
              <BookOpen size={15} className="text-accent" /> 知识卡片
            </h3>
            <p className="text-[13px] font-medium leading-6 text-ink-soft"><MathText text={content.card.brief} /></p>
            {content.card.body.slice(0, 2).map((paragraph, index) => (
              <p key={index} className="mt-2 text-[13px] leading-6 text-ink-mute"><MathText text={paragraph} /></p>
            ))}
            {content.card.tips?.[0] && (
              <p className="mt-2 rounded-lg bg-warning-soft px-3 py-2 text-[12px] leading-5 text-warning">学习提示：<MathText text={content.card.tips[0]} /></p>
            )}
          </section>
        )}

        <section>
          <h3 className="mb-2 flex items-center gap-1.5 text-[13px] font-semibold text-ink">
            <Lightbulb size={15} className="text-warning" /> 学习建议
          </h3>
          <p className="text-[13px] leading-6 text-ink-soft">{suggestionFor(node, mastery)}</p>
        </section>

        {prerequisites.length > 0 && (
          <section>
            <h3 className="mb-2 text-[13px] font-semibold text-ink">前置知识</h3>
            <div className="flex flex-wrap gap-1.5">
              {prerequisites.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectNode(item.id)}
                  className="cs-focus inline-flex items-center gap-1 rounded-lg border border-line bg-paper-raised px-2.5 py-1.5 text-[12px] text-ink-soft transition-colors hover:border-accent/40 hover:text-accent"
                >
                  <Link2 size={12} /> {item.title}
                </button>
              ))}
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section>
            <h3 className="mb-2 text-[13px] font-semibold text-ink">相关知识</h3>
            <div className="flex flex-wrap gap-1.5">
              {related.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectNode(item.id)}
                  className="cs-focus rounded-lg border border-line px-2.5 py-1.5 text-[12px] text-ink-mute transition-colors hover:border-accent/40 hover:text-accent"
                >
                  {item.title}
                </button>
              ))}
            </div>
          </section>
        )}

        {node.kind === 'chapter' && chapterNodes.length > 0 && (
          <section>
            <div className="mb-2 flex items-center justify-between gap-2">
              <h3 className="text-[13px] font-semibold text-ink">本章知识节点</h3>
              {onExpandChapter && <Button variant="secondary" size="sm" onClick={() => onExpandChapter(node.chapterId)}>展开本章</Button>}
            </div>
            <div className="grid gap-1.5">
              {chapterNodes.slice(0, 10).map((item) => (
                <button key={item.id} type="button" onClick={() => onSelectNode(item.id)} className="cs-focus flex items-center justify-between gap-2 rounded-lg border border-line px-3 py-2 text-left text-[12px] text-ink-soft hover:border-accent/40 hover:text-accent">
                  <span className="break-words">{item.title}</span><ArrowRight size={13} className="shrink-0" />
                </button>
              ))}
            </div>
          </section>
        )}

        <section className="border-t border-line pt-4">
          <h3 className="mb-2.5 text-[13px] font-semibold text-ink">开始学习</h3>
          <div className="grid grid-cols-2 gap-2">
            <Button to={nodeLearningUrl(node, 'cards')} variant="secondary" size="sm"><BookOpen size={14} /> 知识卡片</Button>
            <Button to={nodeLearningUrl(node, 'examples')} variant="secondary" size="sm"><CircleHelp size={14} /> 课堂例题</Button>
            <Button to={nodeQuizUrl(node, 'weak')} variant="primary" size="sm"><ListChecks size={14} /> 专项训练</Button>
            <Button to={nodeQuizUrl(node, 'adaptive')} variant="secondary" size="sm"><BrainCircuit size={14} /> 自适应组卷</Button>
            <Button to={nodeWrongUrl(node)} variant="secondary" size="sm"><RotateCcw size={14} /> 相关错题</Button>
            {labs[0] ? (
              <Button to={`/lab/${labs[0].id}`} variant="secondary" size="sm"><FlaskConical size={14} /> 数学实验</Button>
            ) : (
              <Button to={nodeLearningUrl(node, 'exercises')} variant="secondary" size="sm"><Target size={14} /> 章节练习</Button>
            )}
          </div>
          {labs.length > 1 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {labs.slice(1).map((lab) => (
                <Link key={lab.id} to={`/lab/${lab.id}`} className="cs-focus rounded-md px-2 py-1 text-[12px] text-accent hover:bg-accent-50">{lab.title}</Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </aside>
  )
}
