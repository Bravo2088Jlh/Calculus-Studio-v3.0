import { QUESTION_TEMPLATES, TEMPLATE_BY_ID } from './questionTemplates'
import type { ExamTemplate } from './examTemplateSupport'
import { isHandComputable, validateMath, validateParameters, validateComputation } from './questionValidator'
import { OPEN_TEMPLATE_BY_ID, OPEN_TEMPLATES, type OpenTemplate } from './openTemplates'
import type { QuizChapterId, QuizDifficulty, QuizOptionId, QuizOpenQuestion, QuizQuestion, QuizKind } from './types'
import { assertTemplateBaselineCoverage, createTemplateRegistry, sha256Hex, stableStringify } from './templateIntegrity'

const registeredTemplates = createTemplateRegistry([...TEMPLATE_BY_ID.values(), ...OPEN_TEMPLATE_BY_ID.values()])
assertTemplateBaselineCoverage([...registeredTemplates.values()])

const OPTION_LETTERS: QuizOptionId[] = ['A', 'B', 'C', 'D']
/** 二代生成题编号后缀：选项在生成阶段已重排，稳定快照可跨设备复现。 */
export const SHUFFLED_SUFFIX = ':s2'

export function questionBaseId(id: string) {
  return id.replace(/(?::s2|:tf)$/, '')
}

export function generatedContentHash(question: QuizQuestion): string {
  const { contentHash: _contentHash, ...content } = question
  return sha256Hex(stableStringify(content))
}

function withContentHash<T extends QuizQuestion>(question: T): T {
  return { ...question, contentHash: generatedContentHash(question) }
}

function hashSeed(text: string) {
  let hash = 2166136261
  for (const character of text) hash = Math.imul(hash ^ character.charCodeAt(0), 16777619)
  return hash >>> 0
}

function optionPermutation(seed: string, size: number): number[] {
  let state = hashSeed(seed)
  const next = () => {
    state = (state + 0x6d2b79f5) | 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const order = Array.from({ length: size }, (_, index) => index)
  for (let i = size - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}

export function generateQuestion(templateId: string, difficulty: QuizDifficulty, parameters: Record<string, number>,
  textbook = 'dlut', kind:QuizKind='choice', optionVersion: 1 | 2 = 2): QuizQuestion {
  const template = TEMPLATE_BY_ID.get(templateId)
  if (!template || !validateParameters(templateId,parameters)) throw new Error('题型参数不合法')
  const current = 'structure' in template ? template as ExamTemplate : undefined
  if (current && current.difficulty !== difficulty) throw new Error('题目与模板难度不一致')
  const spec = template.build(parameters)
  if (!validateMath(spec,!!current) || (current ? !isHandComputable(spec) : !validateComputation(templateId,parameters,spec))) {
    throw new Error('题目未通过答案、选项或计算量校验')
  }
  const baseId = 'dg:' + template.id + ':' + template.keys.map(k=>parameters[k]).join(',')
  const metadata = { templateId, templateVersion: template.version, parameters: { ...parameters }, textbook, chapter:template.chapter, topic:template.topic, difficulty,
    ...(current ? { structure:current.structure } : {}),
    source:current ? '原创变式 · '+current.structure : '数学引擎 · 参数化命题' }
  if(kind==='truefalse') {
    const index=template.keys.reduce((sum,key)=>sum+parameters[key],0)%2===0?0:1
    const legacyIndex=parameters.a%2===0?0:1
    const claim=current?index:legacyIndex
    return withContentHash({
      id:baseId+':tf',...metadata,
      kind:'truefalse',stem:spec.stem+(current?' 判断以下作答是否正确：“'+spec.options[claim]+'”。':
        ' 判断命题“结果为 '+spec.options[claim]+'”是否正确。'),
      answer:claim===0?'true':'false',
      misconception:claim===0?(current?'该结论可由题设条件推出，请核对推导。':'题设结论与计算结果一致，请核对推导。'):spec.reasons[claim],
      explanation:[...spec.explanation,(current?'正确结论为 '+spec.options[0]+'，因此所给作答':
        '正确结果为 '+spec.options[0]+'，因此题设命题')+(claim===0?'正确。':'错误。')],
    })
  }
  const order = optionVersion === 2 ? optionPermutation(baseId, spec.options.length) : spec.options.map((_,i)=>i)
  return withContentHash({
    id: optionVersion === 2 ? baseId + SHUFFLED_SUFFIX : baseId, ...metadata,
    stem:spec.stem, kind:'choice', answer:OPTION_LETTERS[order.indexOf(0)],
    options:order.map((source,position)=>({id:OPTION_LETTERS[position],text:spec.options[source],
      misconception:spec.reasons[source]})) as Extract<QuizQuestion,{kind:'choice'}>['options'],
    explanation:[...spec.explanation, (current?'因此正确结论为 ':'正确原式为 ') +spec.options[0]+'。'],
  })
}
/** 解答/证明题编号：og:<模板>:<参数>，不带选项后缀。 */
export const OPEN_ID_PREFIX = 'og:'

export function isOpenQuestion(question: QuizQuestion): question is QuizOpenQuestion {
  return question.kind === 'solution' || question.kind === 'proof'
}

export function generateOpenQuestion(templateId: string, parameters: Record<string, number>, textbook = 'dlut'): QuizOpenQuestion {
  const template = OPEN_TEMPLATE_BY_ID.get(templateId)
  if (!template || Object.keys(parameters).length !== template.keys.length || !template.keys.every(key =>
    Number.isSafeInteger(parameters[key]) && template.domain[key]?.includes(parameters[key]))) {
    throw new Error('题型参数不合法')
  }
  const spec = template.build(parameters)
  if (!spec.solution.length || !spec.keySteps.length || !spec.pitfalls.length || !spec.selfCheck.length) {
    throw new Error('解答信息不完整')
  }
  return withContentHash({
    id: OPEN_ID_PREFIX + template.id + ':' + template.keys.map(key => parameters[key]).join(','),
    templateId, templateVersion: template.version, parameters: { ...parameters }, textbook,
    chapter: template.chapter, topic: template.topic, difficulty: template.difficulty,
    structure: template.structure, kind: template.kind, stem: spec.stem,
    solution: spec.solution, keySteps: spec.keySteps, pitfalls: spec.pitfalls, selfCheck: spec.selfCheck,
    explanation: spec.solution,
    ...(spec.answerText ? { answerText: spec.answerText } : {}),
    source: '原创变式 · ' + template.structure,
  })
}

export function generateOpenFromTemplate(template: OpenTemplate, seen: ReadonlySet<string>, textbook: string,
  random: () => number): QuizQuestion | null {
  const capacity = template.keys.reduce((n, key) => n * template.domain[key].length, 1)
  const start = Math.floor(random() * capacity)
  for (let offset = 0; offset < capacity; offset++) {
    let index = (start + offset) % capacity
    const parameters = Object.fromEntries(template.keys.map(key => {
      const choices = template.domain[key]
      const value = choices[index % choices.length]
      index = Math.floor(index / choices.length)
      return [key, value]
    }))
    if (seen.has(OPEN_ID_PREFIX + template.id + ':' + template.keys.map(key => parameters[key]).join(','))) continue
    const question = generateOpenQuestion(template.id, parameters, textbook)
    return question
  }
  return null
}

export function randomOpenQuestion(chapter: QuizChapterId, difficulty: QuizDifficulty, topic = '',
  textbook = 'dlut', random = Math.random): QuizQuestion | null {
  const templates = OPEN_TEMPLATES.filter(t => t.chapter === chapter && t.difficulty === difficulty && (!topic || t.topic === topic))
  const start = Math.floor(random() * templates.length)
  for (let i = 0; i < templates.length; i++) {
    const result = generateOpenFromTemplate(templates[(start + i) % templates.length], new Set(), textbook, random)
    if (result) return result
  }
  return null
}

export function generateFromTemplate(template: ExamTemplate, seen: ReadonlySet<string>, textbook: string,
  random: () => number, kind: QuizKind, seenStems: ReadonlySet<string> = new Set()): QuizQuestion | null {
  // Traverse the parameter grid from a random offset, so valid scarce variants are not missed.
  const capacity = template.keys.reduce((n,k)=>n*template.domain[k].length,1)
  const start = Math.floor(random()*capacity)
  for (let offset=0;offset<capacity;offset++) {
    let index = (start+offset)%capacity
    const parameters = Object.fromEntries(template.keys.map(key => {
      const choices = template.domain[key]
      const value = choices[index%choices.length]
      index = Math.floor(index/choices.length)
      return [key,value]
    }))
    const identity = 'dg:'+template.id+':'+template.keys.map(key=>parameters[key]).join(',')
    if (seen.has(identity)) continue
    try {
      const question = generateQuestion(template.id,template.difficulty,parameters,textbook,kind)
      if (!seenStems.has(baseStem(question))) return question
    }
    catch { /* Degenerate combinations can make two distractors coincide. */ }
  }
  return null
}

export function baseStem(question: QuizQuestion) {
  return question.stem.split(' 判断以下作答是否正确：',1)[0]
}

export function randomQuestion(chapter: QuizChapterId, difficulty: QuizDifficulty, topic = '',
  textbook = 'dlut', random = Math.random, kind:QuizKind='choice'): QuizQuestion | null {
  const templates = QUESTION_TEMPLATES.filter(t=>t.chapter===chapter && t.difficulty===difficulty && (!topic || t.topic===topic))
  const start = Math.floor(random()*templates.length)
  for (let i=0;i<templates.length;i++) {
    const result=generateFromTemplate(templates[(start+i)%templates.length],new Set(),textbook,random,kind)
    if (result) return result
  }
  return null
}
/** Rebuild imported snapshots from trusted templates. Stored formulas are never executed. */
export const GENERATED_SNAPSHOT_VERSION = 2

export function restoreGenerated(raw: unknown, onInvalid?: () => void): QuizQuestion[] {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return []
  const questions: QuizQuestion[] = []
  for (const [id, value] of Object.entries(raw)) {
    try {
      if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('动态题目档案不完整')
      const q = value as Record<string, unknown>
      if (typeof q.templateId !== 'string' || !q.templateId ||
        !q.parameters || typeof q.parameters !== 'object' || Array.isArray(q.parameters)) {
        throw new Error('动态题目档案不完整')
      }
      if (q.snapshotVersion !== undefined && q.snapshotVersion !== GENERATED_SNAPSHOT_VERSION) {
        throw new Error('动态题目快照版本不受支持')
      }
      const modern = q.snapshotVersion === GENERATED_SNAPSHOT_VERSION
      if (modern) {
        const allowedKeys = new Set(['snapshotVersion', 'templateId', 'templateVersion', 'contentHash',
          'parameters', 'difficulty', 'textbook', 'kind'])
        if (Object.keys(q).some(key => !allowedKeys.has(key))) throw new Error('动态题目快照包含不受支持字段')
        if (!Number.isSafeInteger(q.templateVersion) || typeof q.contentHash !== 'string' ||
          !/^[a-f0-9]{64}$/.test(q.contentHash)) throw new Error('动态题目完整性字段缺失')
      }
      const parameters = q.parameters as Record<string, number>
      const textbook = q.textbook === undefined ? 'dlut' : q.textbook
      if (typeof textbook !== 'string' || !textbook || textbook.length > 64) throw new Error('动态题目教材无效')
      if (!['basic','intermediate','advanced','exam'].includes(String(q.difficulty))) {
        throw new Error('动态题目档案不完整')
      }
      let rebuilt: QuizQuestion
      if (q.kind === 'solution' || q.kind === 'proof') {
        rebuilt = generateOpenQuestion(q.templateId, parameters, textbook)
      } else {
        if (!['choice','truefalse'].includes(String(q.kind))) {
          throw new Error('动态题目档案不完整')
        }
        const optionVersion = id.endsWith(SHUFFLED_SUFFIX) ? 2 : 1
        rebuilt = generateQuestion(q.templateId, q.difficulty as QuizDifficulty, parameters, textbook,
          q.kind as QuizKind, optionVersion)
      }
      if (rebuilt.id !== id || rebuilt.kind !== q.kind) throw new Error('动态题目编号或题型与参数不一致')
      if (rebuilt.difficulty !== q.difficulty) throw new Error('动态题目难度与模板不一致')
      if (modern) {
        if (rebuilt.templateVersion !== q.templateVersion) throw new Error('动态题目模板版本不一致')
        if (rebuilt.contentHash !== q.contentHash) throw new Error('动态题目内容哈希不一致')
      }
      questions.push(rebuilt)
    } catch (error) {
      if (!onInvalid) throw error
      onInvalid()
    }
  }
  return questions
}
