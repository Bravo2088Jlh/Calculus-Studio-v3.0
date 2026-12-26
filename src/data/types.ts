export type CardKind = 'definition' | 'theorem' | 'corollary' | 'formula' | 'method'
export type CardTag = 'core' | 'difficult' | 'exam-high'

export const CARD_TAG_META: Record<CardTag, { label: string; tone: 'brand' | 'warning' | 'info'; description: string }> = {
  core: {
    label: '核心重点',
    tone: 'brand',
    description: '依据教材知识体系判断的核心概念、定理与必会方法。',
  },
  difficult: {
    label: '学习难点',
    tone: 'warning',
    description: '概念抽象、条件辨析或解题链条较长的知识点。',
  },
  'exam-high': {
    label: '考研高频',
    tone: 'info',
    description: '依据已核验真题频率映射；当前真题数据未达人工核验等级，暂不展示结论。',
  },
}

export interface CourseExample {
  id: string
  sectionId: string
  label: string
  problem: string
  /** 解题思路：先分析什么、选择什么方法。 */
  approach?: string[]
  solution: string[]
  answer?: string
  /** 本题训练的核心方法。 */
  keyMethod?: string
  /** 常见错误与辨析。 */
  commonError?: string
  /** 对应知识点（卡片标题）。 */
  knowledgePoints?: string[]
  editorNote?: string
  source: string
  pages?: string
}

export interface CourseCard {
  id: string
  sectionId: string
  kind: CardKind
  title: string
  brief: string
  body: string[]
  formulas?: string[]
  tips?: string[]
  exampleIds?: string[]
  derivation?: string[]
  figure?: { src: string; caption: string }
  /** 卡片级重难点标签；同一卡片可多选。 */
  tags?: CardTag[]
  editorNote?: string
  source: string
  pages?: string
}

export interface CourseSection {
  id: string
  chapterId: string
  number: string
  title: string
  optional?: boolean
  intro: string
  sources: string[]
  cards: CourseCard[]
  examples: CourseExample[]
}

export interface CourseChapter {
  id: string
  number: number
  title: string
  subtitle: string
  sections: CourseSection[]
}

export const KIND_LABEL: Record<CardKind, string> = {
  definition: '定义',
  theorem: '定理',
  corollary: '推论',
  formula: '公式',
  method: '方法',
}

export function formatPages(pages?: string): string {
  if (!pages) return ''
  if (pages.startsWith('幻灯片') || pages.startsWith('第') || pages.startsWith('§')) return pages
  return `P${pages}`
}