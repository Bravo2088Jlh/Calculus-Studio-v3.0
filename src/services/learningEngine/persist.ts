/**
 * 学习引擎记录的持久化结构与同步编解码。
 *
 * 与 store.ts 分开的原因：同步层（dataAccess）与备份层（backup）需要在没有 React、
 * 没有 localStorage 的环境里复用同一套解析与编解码规则。
 *
 * 兼容性约定：
 * - 所有字段都是可选的，旧记录缺字段时按缺省值补齐；只有结构性损坏才判定为无效；
 * - 同步时把每条记录编成一条同步记录（clientId 前缀区分类型），不新增同步数据集，
 *   因此云端协议与现有表结构都不需要改动。
 */

export interface DiagnosisAnswerRecord {
  questionId: string
  exerciseId: string
  sectionId: string
  /** 题目标签（与随机题库口径一致），用于回填知识状态。 */
  knowledgePointId: string
  correct: boolean
  /** 是否为独立作答（未使用提示）。 */
  independent: boolean
  at: number
  kind: BktItemKind
  userAnswer: string
}

export interface DiagnosisSession {
  id: string
  universityId: string
  /** 用户声明已学习的章节。 */
  chapterIds: string[]
  createdAt: number
  completedAt?: number
  /** 本次诊断抽中的题目 id（按展示顺序）。 */
  questionIds: string[]
  answers: DiagnosisAnswerRecord[]
}

export interface VariantRecord {
  id: string
  /** 原始错题 id。 */
  sourceExerciseId: string
  /** 变式题 id。 */
  variantExerciseId: string
  universityId: string
  knowledgePointId: string
  correct: boolean
  at: number
}

export interface GuideProgress {
  exerciseId: string
  /** 已使用的提示级别数量。 */
  hintsUsed: number
  /** 当前所处的引导阶段（0–5）。 */
  stage: number
  /** 是否在未看提示的情况下完成。 */
  answeredIndependently: boolean
  updatedAt: number
}

export interface LearningEngineState {
  version: 1
  diagnoses: DiagnosisSession[]
  variants: VariantRecord[]
  guides: Record<string, GuideProgress>
}

export type BktItemKind = 'choice' | 'truefalse' | 'blank' | 'solution' | 'proof'

export const LEARNING_ENGINE_SYNC_SOURCE = 'learningEngine'

export const DIAGNOSIS_CLIENT_PREFIX = 'engine-diagnosis:'
export const VARIANT_CLIENT_PREFIX = 'engine-variant:'
export const GUIDE_CLIENT_PREFIX = 'engine-guide:'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function finiteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

function stringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
}

export function emptyLearningEngineState(): LearningEngineState {
  return { version: 1, diagnoses: [], variants: [], guides: {} }
}

export function parseDiagnosisSession(value: unknown): DiagnosisSession | null {
  if (!isRecord(value) || typeof value.id !== 'string' || !value.id) return null
  if (typeof value.universityId !== 'string' || !value.universityId) return null
  if (!finiteNumber(value.createdAt)) return null
  const answers: DiagnosisAnswerRecord[] = []
  for (const answer of Array.isArray(value.answers) ? value.answers : []) {
    if (!isRecord(answer) || typeof answer.questionId !== 'string') continue
    if (typeof answer.correct !== 'boolean' || !finiteNumber(answer.at)) continue
    answers.push({
      questionId: answer.questionId,
      exerciseId: typeof answer.exerciseId === 'string' ? answer.exerciseId : answer.questionId,
      sectionId: typeof answer.sectionId === 'string' ? answer.sectionId : '',
      knowledgePointId: typeof answer.knowledgePointId === 'string' ? answer.knowledgePointId : '',
      correct: answer.correct,
      independent: answer.independent !== false,
      at: answer.at,
      kind: (typeof answer.kind === 'string' ? answer.kind : 'choice') as BktItemKind,
      userAnswer: typeof answer.userAnswer === 'string' ? answer.userAnswer : '',
    })
  }
  return {
    id: value.id,
    universityId: value.universityId,
    chapterIds: stringArray(value.chapterIds),
    createdAt: value.createdAt,
    completedAt: finiteNumber(value.completedAt) ? value.completedAt : undefined,
    questionIds: stringArray(value.questionIds),
    answers,
  }
}

export function parseVariantRecord(value: unknown): VariantRecord | null {
  if (!isRecord(value) || typeof value.id !== 'string' || !value.id) return null
  if (typeof value.sourceExerciseId !== 'string' || !value.sourceExerciseId) return null
  if (typeof value.variantExerciseId !== 'string' || !value.variantExerciseId) return null
  if (typeof value.correct !== 'boolean' || !finiteNumber(value.at)) return null
  return {
    id: value.id,
    sourceExerciseId: value.sourceExerciseId,
    variantExerciseId: value.variantExerciseId,
    universityId: typeof value.universityId === 'string' ? value.universityId : '',
    knowledgePointId: typeof value.knowledgePointId === 'string' ? value.knowledgePointId : '',
    correct: value.correct,
    at: value.at,
  }
}

export function parseGuideProgress(value: unknown, exerciseId?: string): GuideProgress | null {
  if (!isRecord(value)) return null
  const id = typeof value.exerciseId === 'string' && value.exerciseId ? value.exerciseId : exerciseId
  if (!id) return null
  if (!finiteNumber(value.updatedAt)) return null
  return {
    exerciseId: id,
    hintsUsed: finiteNumber(value.hintsUsed) ? value.hintsUsed : 0,
    stage: finiteNumber(value.stage) ? value.stage : 0,
    answeredIndependently: value.answeredIndependently === true,
    updatedAt: value.updatedAt,
  }
}

/** 旧版本记录缺字段时按缺省值补齐；只有结构性损坏才判定为无效。 */
export function parseLearningEngineState(value: unknown): LearningEngineState | null {
  if (!isRecord(value)) return null
  const diagnoses: DiagnosisSession[] = []
  for (const item of Array.isArray(value.diagnoses) ? value.diagnoses : []) {
    const session = parseDiagnosisSession(item)
    if (session) diagnoses.push(session)
  }
  const variants: VariantRecord[] = []
  for (const item of Array.isArray(value.variants) ? value.variants : []) {
    const record = parseVariantRecord(item)
    if (record) variants.push(record)
  }
  const guides: Record<string, GuideProgress> = {}
  if (isRecord(value.guides)) {
    for (const [exerciseId, item] of Object.entries(value.guides)) {
      const progress = parseGuideProgress(item, exerciseId)
      if (progress) guides[exerciseId] = progress
    }
  }
  return { version: 1, diagnoses, variants, guides }
}

export interface EngineSyncRecord {
  clientId: string
  payload: Record<string, unknown>
}

/**
 * 把学习引擎状态编成同步记录。
 *
 * 每条记录都带 updatedAt，云端据此做版本冲突判断；记录类型由 clientId 前缀区分，
 * 因此不需要新增同步数据集，云端表结构与协议保持不变。
 */
export function engineSyncRecords(state: LearningEngineState | undefined): EngineSyncRecord[] {
  if (!state) return []
  const records: EngineSyncRecord[] = []
  for (const session of state.diagnoses) {
    records.push({
      clientId: `${DIAGNOSIS_CLIENT_PREFIX}${session.id}`,
      payload: { ...session, updatedAt: session.completedAt ?? session.createdAt },
    })
  }
  for (const variant of state.variants) {
    records.push({
      clientId: `${VARIANT_CLIENT_PREFIX}${variant.id}`,
      payload: { ...variant, updatedAt: variant.at },
    })
  }
  for (const progress of Object.values(state.guides)) {
    records.push({
      clientId: `${GUIDE_CLIENT_PREFIX}${progress.exerciseId}`,
      payload: { ...progress, updatedAt: progress.updatedAt },
    })
  }
  return records
}

/** 从同步记录还原学习引擎状态；损坏的记录被跳过，不影响其余记录。 */
export function learningEngineStateFromRecords(
  records: readonly { clientId: string; payload: unknown; deleted?: boolean }[],
): LearningEngineState {
  const state = emptyLearningEngineState()
  for (const record of records) {
    if (record.deleted) continue
    if (record.clientId.startsWith(DIAGNOSIS_CLIENT_PREFIX)) {
      const session = parseDiagnosisSession(record.payload)
      if (session) state.diagnoses.push(session)
    } else if (record.clientId.startsWith(VARIANT_CLIENT_PREFIX)) {
      const variant = parseVariantRecord(record.payload)
      if (variant) state.variants.push(variant)
    } else if (record.clientId.startsWith(GUIDE_CLIENT_PREFIX)) {
      const exerciseId = record.clientId.slice(GUIDE_CLIENT_PREFIX.length)
      const progress = parseGuideProgress(record.payload, exerciseId)
      if (progress) state.guides[progress.exerciseId] = progress
    }
  }
  return state
}

/**
 * 合并两份学习引擎状态（导入备份时使用）。
 * 诊断按 id 去重保留较晚完成的一份，变式按 id 去重保留较晚作答的一份，
 * 引导进度按题目保留 updatedAt 较新的一份。
 */
export function mergeLearningEngineStates(
  current: LearningEngineState,
  imported: LearningEngineState,
): LearningEngineState {
  const diagnoses = new Map(current.diagnoses.map((item) => [item.id, item]))
  for (const session of imported.diagnoses) {
    const previous = diagnoses.get(session.id)
    if (!previous || (session.completedAt ?? session.createdAt) >= (previous.completedAt ?? previous.createdAt)) {
      diagnoses.set(session.id, session)
    }
  }
  const variants = new Map(current.variants.map((item) => [item.id, item]))
  for (const variant of imported.variants) {
    const previous = variants.get(variant.id)
    if (!previous || variant.at >= previous.at) variants.set(variant.id, variant)
  }
  const guides = { ...current.guides }
  for (const [exerciseId, progress] of Object.entries(imported.guides)) {
    const previous = guides[exerciseId]
    if (!previous || progress.updatedAt >= previous.updatedAt) guides[exerciseId] = progress
  }
  return {
    version: 1,
    diagnoses: [...diagnoses.values()].sort((a, b) => b.createdAt - a.createdAt),
    variants: [...variants.values()].sort((a, b) => b.at - a.at),
    guides,
  }
}
