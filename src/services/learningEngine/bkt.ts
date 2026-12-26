/**
 * 贝叶斯知识追踪（BKT）服务。
 *
 * 模型说明（重要）：
 * - 本模块的参数是**未经校准的模型假设**，只用于在同一套口径下比较与排序，
 *   不得对外表述为「科学测定」或「精确掌握概率」。
 * - 掌握概率是模型估计值，与用户实际答题正确率、证据充分程度三者分开呈现，互不替代。
 * - 没有直接作答证据的知识点，概率一律为 null（不虚构概率），状态为「证据不足」。
 */

export type BktStatus = 'mastered' | 'presumed' | 'consolidate' | 'insufficient'

export type BktEvidenceTier = 'none' | 'weak' | 'moderate' | 'strong'

export type BktItemKind = 'choice' | 'truefalse' | 'blank' | 'solution' | 'proof'

export interface BktParams {
  /** 未学习时的先验掌握概率 */
  prior: number
  /** 猜测答对的概率（按题型取值，见 BKT_GUESS_BY_KIND） */
  guess: number
  /** 已掌握但偶然答错的概率 */
  slip: number
  /** 两次作答之间的学习转移速率 */
  learnRate: number
}

/** 默认参数：面向大学高等数学常规题型的经验假设值，未做人群校准。 */
export const BKT_DEFAULT_PARAMS: BktParams = {
  prior: 0.25,
  guess: 0.25,
  slip: 0.1,
  learnRate: 0.15,
}

/**
 * 题型对应的合理猜测概率假设。
 * choice：四选一 → 0.25；truefalse：二选一 → 0.5；blank：短文本答案 → 0.2；
 * 解答 / 证明题不做客观判分，猜测概率记为 0，且不参与客观掌握度计算。
 */
export const BKT_GUESS_BY_KIND: Record<BktItemKind, number> = {
  choice: 0.25,
  truefalse: 0.5,
  blank: 0.2,
  solution: 0,
  proof: 0,
}

/** 允许后续校准：外部可覆盖默认假设，校准结果仍只作为模型估计使用。 */
let calibrated: Partial<Record<BktItemKind, Partial<BktParams>>> = {}

export function calibrateBkt(kind: BktItemKind, patch: Partial<BktParams>) {
  calibrated[kind] = { ...(calibrated[kind] ?? {}), ...patch }
}

export function resetBktCalibration() {
  calibrated = {}
}

export function bktParams(kind: BktItemKind): BktParams {
  const override = calibrated[kind] ?? {}
  return {
    prior: override.prior ?? BKT_DEFAULT_PARAMS.prior,
    guess: override.guess ?? BKT_GUESS_BY_KIND[kind],
    slip: override.slip ?? BKT_DEFAULT_PARAMS.slip,
    learnRate: override.learnRate ?? BKT_DEFAULT_PARAMS.learnRate,
  }
}

/** 单次作答后的后验概率（不含学习转移）。 */
export function bktPosterior(prior: number, correct: boolean, params: BktParams): number {
  const p = clamp01(prior)
  const { guess: g, slip: s } = params
  if (correct) {
    const numerator = p * (1 - s)
    const denominator = numerator + (1 - p) * g
    return denominator > 0 ? clamp01(numerator / denominator) : p
  }
  const numerator = p * s
  const denominator = numerator + (1 - p) * (1 - g)
  return denominator > 0 ? clamp01(numerator / denominator) : p
}

/** 学习转移：掌握概率向 1 靠拢。 */
export function bktLearn(probability: number, learnRate: number): number {
  const p = clamp01(probability)
  return clamp01(p + (1 - p) * clamp01(learnRate))
}

/**
 * 顺序处理一条证据链：首次作答前用先验，之后每次作答前先做一次学习转移。
 * 学习转移是模型假设（假定两次作答之间存在学习机会），不代表真实学习一定发生；
 * 它只在第 2 条及以后的独立证据前应用，不会凭空抬高首次作答后的概率。
 */
export function bktSequence(
  evidence: readonly { correct: boolean; kind?: BktItemKind }[],
  options: { params?: BktParams; prior?: number } = {},
): number {
  const prior = options.prior ?? options.params?.prior ?? BKT_DEFAULT_PARAMS.prior
  let probability = clamp01(prior)
  let started = false
  for (const item of evidence) {
    const params = item.kind ? bktParams(item.kind) : options.params ?? bktParams('choice')
    if (started) probability = bktLearn(probability, params.learnRate)
    started = true
    probability = bktPosterior(probability, item.correct, params)
  }
  return probability
}

export interface BktEvidence {
  questionId: string
  /** 知识点标识：与既有 learningAttempts.knowledge_point_id 同口径（题目标签） */
  knowledgePointId: string
  correct: boolean
  /** 独立作答（未使用提示）；提示后作答不参与客观掌握度计算 */
  independent: boolean
  at: number
  kind: BktItemKind
  /** 作答来源，便于区分首次作答 / 重复练习 / 诊断 / 变式验证 */
  origin?: 'practice' | 'diagnosis' | 'variant' | 'review'
}

export interface BktKnowledgeState {
  knowledgePointId: string
  /** 模型估计的掌握概率；没有任何证据时为 null */
  probability: number | null
  status: BktStatus
  /** 实际答题正确率（与模型概率分开统计） */
  accuracy: number | null
  correctCount: number
  wrongCount: number
  /** 参与模型计算的独立证据条数 */
  evidenceCount: number
  evidenceTier: BktEvidenceTier
  /** 提示后作答次数（记录但不进入客观掌握度） */
  assistedCount: number
  /** 主观自评的解答 / 证明题次数（记录但不进入客观掌握度） */
  selfReportedCount: number
  lastAt: number | null
}

export const BKT_STATUS_LABEL: Record<BktStatus, string> = {
  mastered: '已掌握',
  presumed: '推定掌握',
  consolidate: '待巩固',
  insufficient: '证据不足',
}

export const BKT_EVIDENCE_TIER_LABEL: Record<BktEvidenceTier, string> = {
  none: '暂无证据',
  weak: '证据偏少',
  moderate: '证据一般',
  strong: '证据较充分',
}

/** 状态判定阈值：全部为工程约定值，用于稳定排序，不代表科学测定标准。 */
export const BKT_THRESHOLDS = {
  masteredProbability: 0.85,
  presumedProbability: 0.7,
  /** 少于该条数独立证据时，无论概率高低都只判「证据不足」 */
  minimumEvidence: 2,
  masteredEvidence: 3,
  presumedEvidence: 2,
  strongEvidence: 4,
}

export function evidenceTier(count: number): BktEvidenceTier {
  if (count <= 0) return 'none'
  if (count === 1) return 'weak'
  if (count < BKT_THRESHOLDS.strongEvidence) return 'moderate'
  return 'strong'
}

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0
  return Math.min(1, Math.max(0, value))
}

/**
 * 依据证据链计算知识点状态。
 * - 仅独立作答参与概率更新；提示后作答、主观自评只分别计入 assistedCount / selfReportedCount。
 * - 单次答对不会直接判定「已掌握」：还需要足够的独立证据条数。
 * - 单次答错也不会直接判定「未掌握」：会给出「待巩固」而非否定结论。
 * - 证据条数与掌握概率分开判定：证据够、概率低 → 「待巩固」；证据不够 → 「证据不足」。
 */
export function assessBkt(evidence: readonly BktEvidence[]): Record<string, BktKnowledgeState> {
  const grouped = new Map<string, BktEvidence[]>()
  for (const item of evidence) {
    if (!item.knowledgePointId) continue
    const list = grouped.get(item.knowledgePointId)
    if (list) list.push(item)
    else grouped.set(item.knowledgePointId, [item])
  }
  const states: Record<string, BktKnowledgeState> = {}
  for (const [id, list] of grouped) states[id] = assessEvidenceSet(list, id)
  return states
}

/**
 * 把一组证据当作同一个知识点整体评估（用于图谱节点等聚合口径）。
 * 聚合时合并的是原始证据，再统一走一次后验更新，而不是对各知识点概率取平均。
 */
export function assessEvidenceSet(
  evidence: readonly BktEvidence[],
  knowledgePointId = 'aggregate',
): BktKnowledgeState {
  const sorted = [...evidence].sort((a, b) => a.at - b.at)
  // 解答 / 证明题为主观自评，任何来源的这类证据都不进入客观掌握度。
  const objective = sorted.filter((item) => item.kind !== 'solution' && item.kind !== 'proof')
  const independent = objective.filter((item) => item.independent)
  const assistedCount = objective.length - independent.length
  const selfReportedCount = sorted.length - objective.length
  const correctCount = independent.filter((item) => item.correct).length
  const wrongCount = independent.length - correctCount
  const probability = independent.length
    ? bktSequence(independent.map((item) => ({ correct: item.correct, kind: item.kind })))
    : null
  const evidenceCount = independent.length
  const tier = evidenceTier(evidenceCount)
  const status = decideStatus(probability, evidenceCount)
  return {
    knowledgePointId,
    probability,
    status,
    accuracy: evidenceCount ? correctCount / evidenceCount : null,
    correctCount,
    wrongCount,
    evidenceCount,
    evidenceTier: tier,
    assistedCount,
    selfReportedCount,
    lastAt: sorted.length ? sorted[sorted.length - 1].at : null,
  }
}

/**
 * 证据充分程度与掌握概率分开判定：
 * - 没有独立证据、或独立证据不足两条 → 「证据不足」，不给掌握结论；
 * - 证据足够但概率未达「推定掌握」→ 「待巩固」（低概率不会被误标成证据不足）；
 * - 概率达到推定 / 已掌握阈值 → 对应状态，已掌握另需至少三条独立证据。
 */
function decideStatus(probability: number | null, evidenceCount: number): BktStatus {
  if (probability === null || evidenceCount === 0) return 'insufficient'
  if (evidenceCount < BKT_THRESHOLDS.minimumEvidence) return 'insufficient'
  if (evidenceCount >= BKT_THRESHOLDS.masteredEvidence && probability >= BKT_THRESHOLDS.masteredProbability) {
    return 'mastered'
  }
  if (probability >= BKT_THRESHOLDS.presumedProbability) return 'presumed'
  return 'consolidate'
}

/** 无证据知识点：概率为 null，状态「证据不足」，不做任何掌握结论。 */
export function emptyBktState(knowledgePointId: string): BktKnowledgeState {
  return {
    knowledgePointId,
    probability: null,
    status: 'insufficient',
    accuracy: null,
    correctCount: 0,
    wrongCount: 0,
    evidenceCount: 0,
    evidenceTier: 'none',
    assistedCount: 0,
    selfReportedCount: 0,
    lastAt: null,
  }
}
