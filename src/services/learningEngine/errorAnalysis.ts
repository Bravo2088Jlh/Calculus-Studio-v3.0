/**
 * 错因定位服务。
 *
 * 规则化分析，全部结论都带「判定依据」；无法可靠判定时一律归入「尚无法确定」，
 * 绝不根据最终错误答案反推用户推导过程里的具体错误行。
 */

export type ErrorCategory =
  | 'concept'
  | 'formula'
  | 'condition'
  | 'calculation'
  | 'notation'
  | 'domain'
  | 'method'
  | 'case'
  | 'reasoning'
  | 'unknown'

export const ERROR_CATEGORY_LABEL: Record<ErrorCategory, string> = {
  concept: '概念理解错误',
  formula: '公式使用错误',
  condition: '定理条件遗漏',
  calculation: '计算错误',
  notation: '符号错误',
  domain: '定义域或参数范围错误',
  method: '解题方法选择错误',
  case: '分类讨论遗漏',
  reasoning: '推理及证明错误',
  unknown: '尚无法确定',
}

export const ERROR_CATEGORY_ORDER: ErrorCategory[] = [
  'concept',
  'formula',
  'condition',
  'calculation',
  'notation',
  'domain',
  'method',
  'case',
  'reasoning',
  'unknown',
]

/** 判定依据强度的展示分级：启发式档位，不是统计准确率。 */
export type EvidenceStrength = 'strong' | 'medium' | 'weak'

export const EVIDENCE_STRENGTH_LABEL: Record<EvidenceStrength, string> = {
  strong: '强',
  medium: '中',
  weak: '弱',
}

export function evidenceStrength(confidence: number): EvidenceStrength {
  if (confidence >= 0.55) return 'strong'
  if (confidence >= 0.35) return 'medium'
  return 'weak'
}

export interface ErrorAnalysis {
  category: ErrorCategory
  /** 置信度：来自可核查证据的强度（0–1），不是统计测量值 */
  confidence: number
  /** 判定依据：可直接展示给用户 */
  basis: string
  /** 是否已定位到具体步骤。仅在存在结构化步骤且该步骤可被机械核验时为 true。 */
  stepLocated: boolean
  stepIndex?: number
  stepText?: string
  /** 是否需要用户补充自己的解题过程才能进一步定位 */
  needsUserProcess: boolean
  /** 涉及的知识点（可选） */
  knowledgePointId?: string
}

export interface AnalyzableItem {
  kind: 'choice' | 'truefalse' | 'blank' | 'solution' | 'proof'
  stem: string
  options?: { id: string; text: string; misconception?: string }[]
  /** 客观题正确答案；解答 / 证明题为 undefined */
  answer?: string
  /** 填空题可接受的等价答案 */
  accept?: string[]
  /** 解析（客观题） */
  analysis?: string[]
  /** 标准解答 / 证明步骤（解答题） */
  solution?: string[]
  /** 关键步骤（结构化判分依据） */
  keySteps?: string[]
  /** 常见错误描述 */
  commonError?: string
  knowledgePointId?: string
}

/** 关键词 → 错因类别。顺序即优先级，靠前的类别先命中。 */
const KEYWORD_RULES: { category: ErrorCategory; patterns: RegExp }[] = [
  { category: 'domain', patterns: /定义域|参数范围|自变量|取值范围|区间|连续区间|初值范围/ },
  { category: 'case', patterns: /分类讨论|分情况|遗漏情况|漏解|增解|特解|单独讨论/ },
  { category: 'condition', patterns: /条件|前提|适用|充要|充分必要|定理.*(要求|成立)|满足.*条件/ },
  { category: 'notation', patterns: /符号|正负号|记号|书写|下标|角标/ },
  { category: 'formula', patterns: /公式|公式记忆|用错公式|等式变形|恒等式/ },
  { category: 'method', patterns: /方法|解法|思路|工具|选错|不知道用/ },
  { category: 'reasoning', patterns: /推理|证明|逻辑|矛盾|循环论证|论证|归纳/ },
  { category: 'calculation', patterns: /计算|算错|运算|化简|求导|积分.*算|符号运算/ },
  { category: 'concept', patterns: /概念|定义|含义|理解|混淆|意义|性质.*错/ },
]

export function emptyAnalysis(reason = '缺少可用于判定的信息'): ErrorAnalysis {
  return {
    category: 'unknown',
    confidence: 0,
    basis: reason,
    stepLocated: false,
    needsUserProcess: false,
  }
}

/** 从一段描述里猜测错因类别；命中多个时取优先级最高的一个。 */
export function classifyByText(text: string | undefined): { category: ErrorCategory; hit: string } | null {
  if (!text) return null
  for (const rule of KEYWORD_RULES) {
    const match = text.match(rule.patterns)
    if (match) return { category: rule.category, hit: match[0] }
  }
  return null
}

function normalizeAnswer(text: string): string {
  return text
    .replace(/\s+/g, '')
    .replace(/[（(]/g, '(')
    .replace(/[）)]/g, ')')
    .replace(/[，,]/g, ',')
    .replace(/[。；;]/g, '')
    .toLowerCase()
}

/** 填空题：把用户答案与标准答案、常见错误逐一比对。 */
export function matchBlankAnswer(
  userAnswer: string,
  item: AnalyzableItem,
): { category: ErrorCategory; confidence: number; basis: string } | null {
  const expected = [item.answer ?? '', ...(item.accept ?? [])].filter(Boolean).map(normalizeAnswer)
  const given = normalizeAnswer(userAnswer)
  if (!given) return null
  if (expected.includes(given)) return null

  // 1) 常见错误描述里是否直接给出了这个错误答案
  const errorText = item.commonError ?? ''
  if (errorText && errorText.includes(userAnswer.trim())) {
    const hit = classifyByText(errorText)
    return {
      category: hit?.category ?? 'concept',
      confidence: 0.55,
      basis: `题目给出的常见错误中出现了你的答案「${userAnswer.trim()}」`,
    }
  }
  // 2) 解析文本里是否包含用户答案（典型的错误示范）
  for (const paragraph of item.analysis ?? []) {
    if (paragraph.includes(userAnswer.trim()) && userAnswer.trim().length > 0) {
      const hit = classifyByText(paragraph)
      return {
        category: hit?.category ?? 'concept',
        confidence: 0.5,
        basis: `解析中出现你填写的「${userAnswer.trim()}」，该段说明了这一错误`,
      }
    }
  }
  // 3) 形态启发式：仅符号 / 仅正负号 / 仅常数因子不同 → 计算或符号错误
  if (expected.length) {
    const target = expected[0]
    // 答案里还留着未完成的乘法运算
    if (/[-+]?\d\s*[×*·]\s*[-+]?\d/.test(given) && /^[-+]?\d+(\.\d+)?$/.test(target)) {
      return {
        category: 'calculation',
        confidence: 0.35,
        basis: '你的答案里还留着没有算完的乘法运算，更可能是计算过程出错',
      }
    }
    if (target && given.replace(/[+-]/g, '') === target.replace(/[+-]/g, '')) {
      return { category: 'notation', confidence: 0.4, basis: '你的答案与标准答案仅差正负号，可能是符号处理错误' }
    }
    const numbers = given.match(/-?\d+(?:\.\d+)?/g)
    const targetNumbers = target.match(/-?\d+(?:\.\d+)?/g)
    if (numbers && targetNumbers && numbers.length === targetNumbers.length) {
      const differs = numbers.some((value, index) => value !== targetNumbers[index])
      if (differs) {
        return { category: 'calculation', confidence: 0.3, basis: '答案结构一致但数值不同，更可能是计算过程出错' }
      }
    }
    if (given.length > 0 && target.includes(given)) {
      return { category: 'condition', confidence: 0.3, basis: '你的答案只覆盖了标准答案的一部分，可能遗漏了某个条件' }
    }
  }
  return null
}

/**
 * 从作答记录里还原所选选项。
 *
 * 历史记录里的选择题作答形如「B（[1,2]）」，既有字母也有选项文本，
 * 因此这里先按字母匹配，再按文本包含匹配。
 */
function resolveChosenOption(
  userAnswer: string,
  item: AnalyzableItem,
): { id: string; text: string; misconception?: string } | undefined {
  const raw = userAnswer.trim()
  const letter = raw.match(/^[A-D]/i)?.[0]?.toUpperCase()
  if (letter) {
    const byId = item.options?.find((entry) => entry.id === letter)
    if (byId) return byId
  }
  return item.options?.find((entry) => entry.text && raw.includes(entry.text))
}

/** 选择题：优先使用选项自带的干扰原因，其次比对解析与常见错误。 */
export function matchChoiceAnswer(
  userAnswer: string,
  item: AnalyzableItem,
): { category: ErrorCategory; confidence: number; basis: string } | null {
  const option = resolveChosenOption(userAnswer, item)
  if (option?.misconception) {
    const hit = classifyByText(option.misconception)
    return {
      category: hit?.category ?? 'concept',
      confidence: 0.6,
      basis: `你选择的选项对应「${option.misconception}」`,
    }
  }
  if (option?.text && item.commonError && item.commonError.includes(option.text)) {
    const hit = classifyByText(item.commonError)
    return {
      category: hit?.category ?? 'concept',
      confidence: 0.5,
      basis: `你选择的选项出现在题目的常见错误说明中`,
    }
  }
  if (option?.text) {
    for (const paragraph of item.analysis ?? []) {
      if (paragraph.includes(option.text)) {
        const hit = classifyByText(paragraph)
        return {
          category: hit?.category ?? 'concept',
          confidence: 0.45,
          basis: `你选择的选项在解析中被作为反例讲解`,
        }
      }
    }
  }
  // 兜底：与你所选选项和正确选项的文本结构直接比较（可机械核验的差异）
  const shape = option ? compareOptionShapes(option.id, item) : null
  if (shape) return shape
  return null
}

/**
 * 比较「所选错误选项」与「正确选项」的文本结构。
 *
 * 只有结构相同、差异可逐字符核验时才给出结论，并且明确写出差异位置；
 * 两者毫无可比性时返回 null，交由上层给出「尚无法确定」。
 */
function compareOptionShapes(
  userAnswer: string,
  item: AnalyzableItem,
): { category: ErrorCategory; confidence: number; basis: string } | null {
  const correctId = item.answer?.trim()
  if (!correctId || correctId === userAnswer) return null
  const chosen = item.options?.find((entry) => entry.id === userAnswer)
  const correct = item.options?.find((entry) => entry.id === correctId)
  if (!chosen?.text || !correct?.text) return null

  const chosenText = chosen.text.trim()
  const correctText = correct.text.trim()
  if (chosenText === correctText) return null

  // 仅区间端点开闭不同
  const bracketNormalized = (text: string) => text.replace(/[[(]/g, '#').replace(/[\])]/g, '#')
  if (bracketNormalized(chosenText) === bracketNormalized(correctText)) {
    return {
      category: 'domain',
      confidence: 0.4,
      basis: `你选择的「${chosenText}」与正确选项「${correctText}」只有区间端点开闭不同，属于定义域判断问题`,
    }
  }
  // 仅正负号不同
  if (chosenText.replace(/[+-]/g, '') === correctText.replace(/[+-]/g, '')) {
    return {
      category: 'notation',
      confidence: 0.4,
      basis: `你选择的「${chosenText}」与正确选项「${correctText}」仅正负号不同，可能是符号处理错误`,
    }
  }
  // 结构一致、数值不同
  const chosenShape = chosenText.replace(/-?\d+(?:\.\d+)?/g, '#')
  const correctShape = correctText.replace(/-?\d+(?:\.\d+)?/g, '#')
  if (chosenShape === correctShape) {
    return {
      category: 'calculation',
      confidence: 0.35,
      basis: `你选择的「${chosenText}」与正确选项「${correctText}」结构相同但数值不同，更可能是计算过程出错`,
    }
  }
  // 一方是另一方的子串：答案只覆盖了正确结论的一部分
  if (correctText.includes(chosenText) || chosenText.includes(correctText)) {
    return {
      category: 'condition',
      confidence: 0.3,
      basis: `你选择的「${chosenText}」与正确选项「${correctText}」只覆盖了一部分，可能遗漏了某个条件`,
    }
  }
  return null
}

/** 归一化数学表达式，用于机械比对（去空白、去乘号、统一括号）。 */
function normalizeExpression(text: string): string {
  return text
    .replace(/\s+/g, '')
    .replace(/[×·*]/g, '*')
    .replace(/[（(]/g, '(')
    .replace(/[）)]/g, ')')
    .replace(/[，,]/g, ',')
    .replace(/[。；;]/g, '')
    .replace(/[，]/g, ',')
    .toLowerCase()
}

function extractNumbers(text: string): string[] {
  return text.match(/-?\d+(?:\.\d+)?/g) ?? []
}

/**
 * 在有结构化步骤的题目里定位「首个不成立的步骤」。
 *
 * 只有当用户步骤与参考步骤在结构上一致、但数值 / 系数不同（可机械核验的矛盾）时才定位；
 * 无法机械核验时返回 null，交由自评或 AI 辅助判断。
 */
export function locateFirstInvalidStep(
  learnerSteps: readonly string[],
  referenceSteps: readonly string[],
): { index: number; text: string; basis: string } | null {
  for (let index = 0; index < learnerSteps.length; index++) {
    const learner = learnerSteps[index]
    if (!learner || !learner.trim()) continue
    const normalized = normalizeExpression(learner)
    for (const reference of referenceSteps) {
      const target = normalizeExpression(reference)
      if (!target) continue
      if (normalized === target) return null
      const learnerNumbers = extractNumbers(learner)
      const targetNumbers = extractNumbers(reference)
      const sameShape =
        learnerNumbers.length === targetNumbers.length &&
        learnerNumbers.length > 0 &&
        normalized.replace(/-?\d+(?:\.\d+)?/g, '#') === target.replace(/-?\d+(?:\.\d+)?/g, '#')
      if (sameShape) {
        return {
          index,
          text: learner,
          basis: `第 ${index + 1} 步与参考步骤结构相同但数值不同：参考为「${reference.trim()}」`,
        }
      }
    }
    return {
      index,
      text: learner,
      basis: `第 ${index + 1} 步与参考步骤的写法不一致，需要人工或 AI 复核`,
    }
  }
  return null
}

export type StepVerdict = 'ok' | 'invalid' | 'unknown'

/**
 * 机械核验一步推导是否与参考步骤一致。
 *
 * - ok：与某一步参考步骤完全一致；
 * - invalid：结构相同但数值 / 系数不同，属于可机械核验的矛盾；
 * - unknown：无法机械核验（开放式推导），交由用户自评或经授权的 AI 辅助判断。
 */
export function verifyStep(
  learnerStep: string,
  referenceSteps: readonly string[],
): { verdict: StepVerdict; basis: string } {
  const normalized = normalizeExpression(learnerStep)
  if (!normalized) return { verdict: 'unknown', basis: '这一步没有可核验的内容' }
  for (const reference of referenceSteps) {
    const target = normalizeExpression(reference)
    if (!target) continue
    if (normalized === target) {
      return { verdict: 'ok', basis: `与参考步骤「${reference.trim()}」一致` }
    }
  }
  for (const reference of referenceSteps) {
    const target = normalizeExpression(reference)
    if (!target) continue
    const learnerNumbers = extractNumbers(learnerStep)
    const targetNumbers = extractNumbers(reference)
    const sameShape =
      learnerNumbers.length === targetNumbers.length &&
      learnerNumbers.length > 0 &&
      normalized.replace(/-?\d+(?:\.\d+)?/g, '#') === target.replace(/-?\d+(?:\.\d+)?/g, '#')
    if (sameShape) {
      return {
        verdict: 'invalid',
        basis: `结构与参考步骤相同但数值不同：参考写法是「${reference.trim()}」`,
      }
    }
  }
  return { verdict: 'unknown', basis: '这一步无法机械核验，请对照参考步骤自查，或交由 AI 导师复核' }
}

/**
 * 综合判定一道错题的错因。
 *
 * @param userAnswer 客观题的作答（选择题为选项字母，填空题为文本）；解答 / 证明题可为空
 * @param learnerSteps 用户提交的解题步骤（可选）
 */export function analyzeError(
  item: AnalyzableItem,
  userAnswer?: string | null,
  learnerSteps?: readonly string[],
): ErrorAnalysis {
  if (item.kind === 'solution' || item.kind === 'proof') {
    const reference = item.solution ?? []
    if (learnerSteps?.length && reference.length) {
      const located = locateFirstInvalidStep(learnerSteps, reference)
      if (located && located.basis.includes('数值不同')) {
        return {
          category: 'calculation',
          confidence: 0.55,
          basis: located.basis,
          stepLocated: true,
          stepIndex: located.index,
          stepText: located.text,
          needsUserProcess: false,
          knowledgePointId: item.knowledgePointId,
        }
      }
      return {
        category: 'unknown',
        confidence: 0.2,
        basis: located
          ? `${located.basis}；已提交解题过程，可请求 AI 导师协助复核`
          : '已提交解题过程，但缺少可机械核验的参考步骤，建议由 AI 导师协助复核',
        stepLocated: false,
        needsUserProcess: !located,
        knowledgePointId: item.knowledgePointId,
      }
    }
    return {
      category: 'unknown',
      confidence: 0,
      basis: '解答 / 证明题没有客观对错，需提交自己的解题过程后才能进一步定位',
      stepLocated: false,
      needsUserProcess: true,
      knowledgePointId: item.knowledgePointId,
    }
  }

  const answer = userAnswer?.trim()
  if (!answer) {
    return {
      category: 'unknown',
      confidence: 0,
      basis: '没有记录到作答内容，无法判定错因',
      stepLocated: false,
      needsUserProcess: false,
      knowledgePointId: item.knowledgePointId,
    }
  }

  const matched =
    item.kind === 'choice' || item.kind === 'truefalse'
      ? matchChoiceAnswer(answer, item)
      : matchBlankAnswer(answer, item)

  if (matched) {
    return {
      category: matched.category,
      confidence: matched.confidence,
      basis: matched.basis,
      stepLocated: false,
      needsUserProcess: false,
      knowledgePointId: item.knowledgePointId,
    }
  }

  const fallback = classifyByText([item.commonError, ...(item.analysis ?? [])].filter(Boolean).join(' '))
  if (fallback) {
    return {
      category: fallback.category,
      confidence: 0.25,
      basis: `题目解析中提到「${fallback.hit}」相关问题，但无法与你的作答直接对应`,
      stepLocated: false,
      needsUserProcess: false,
      knowledgePointId: item.knowledgePointId,
    }
  }
  return {
    category: 'unknown',
    confidence: 0,
    basis: '现有题目信息不足以判定具体错因，可提交自己的解题过程再分析',
    stepLocated: false,
    needsUserProcess: true,
    knowledgePointId: item.knowledgePointId,
  }
}
