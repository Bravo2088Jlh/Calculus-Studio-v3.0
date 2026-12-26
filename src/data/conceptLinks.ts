import { findSection, getCourse } from './courses'
import type { CourseSection } from './types'

/**
 * 跨教材概念关联。每个概念组列出三个教材版本中讲解同一概念的小节 id，
 * 用于「跨教材精选」按概念（而非课件来源后缀）关联到其它版本的对应小节。
 * 仅收录概念上确实对应的小节；某版本未覆盖处不强加链接。
 */
export interface ConceptGroup {
  concept: string
  ids: string[]
}

export const CONCEPT_GROUPS: ConceptGroup[] = [
  { concept: '集合·映射·函数概念', ids: ['dut-1-1', 'tj-1-1', 'pk-1-2'] },
  { concept: '实数与确界', ids: ['dut-1-3', 'pk-1-1'] },
  { concept: '数列极限', ids: ['dut-1-2', 'tj-1-2', 'pk-1-3'] },
  { concept: '函数极限', ids: ['dut-1-4', 'tj-1-3', 'pk-1-4'] },
  { concept: '极限运算法则', ids: ['dut-1-4', 'tj-1-5', 'pk-1-4'] },
  { concept: '极限存在准则·两个重要极限', ids: ['dut-1-4', 'tj-1-6', 'pk-1-4'] },
  { concept: '无穷小与无穷大', ids: ['dut-1-5', 'tj-1-4', 'pk-2-3'] },
  { concept: '无穷小的比较', ids: ['dut-1-5', 'tj-1-7'] },
  { concept: '函数连续性与间断点', ids: ['dut-1-6', 'tj-1-8', 'tj-1-9', 'pk-1-5'] },
  { concept: '闭区间上连续函数的性质', ids: ['dut-1-6', 'tj-1-10', 'pk-1-6'] },
  { concept: '导数的概念', ids: ['dut-2-1', 'tj-2-1', 'pk-2-1'] },
  { concept: '求导法则', ids: ['dut-2-2', 'tj-2-2', 'pk-2-2'] },
  { concept: '高阶导数与高阶微分', ids: ['dut-2-5', 'tj-2-3', 'pk-2-6'] },
  { concept: '隐函数与参数方程求导·相关变化率', ids: ['dut-2-6', 'dut-2-3', 'tj-2-4'] },
  { concept: '函数的微分', ids: ['dut-2-4', 'tj-2-5', 'pk-2-3', 'pk-2-4', 'pk-2-5'] },
  { concept: '微分中值定理', ids: ['dut-2-7', 'tj-3-1', 'pk-4-1'] },
  { concept: '洛必达法则', ids: ['dut-2-8', 'tj-3-2', 'pk-4-2'] },
  { concept: '泰勒公式', ids: ['dut-2-9', 'tj-3-3', 'pk-4-3', 'pk-4-4'] },
  { concept: '函数性态·单调凹凸极值作图', ids: ['dut-2-10', 'tj-3-4', 'tj-3-5', 'tj-3-6', 'pk-4-5', 'pk-4-6'] },
  { concept: '曲率', ids: ['dut-2-11', 'tj-3-7'] },
  { concept: '不定积分的概念与性质', ids: ['dut-3-1', 'tj-4-1', 'pk-2-7'] },
  { concept: '换元积分法', ids: ['dut-3-1', 'tj-4-2', 'pk-3-1'] },
  { concept: '分部积分法', ids: ['dut-3-1', 'tj-4-3', 'pk-3-2'] },
  { concept: '有理函数的积分', ids: ['tj-4-4', 'pk-3-3'] },
  { concept: '定积分的概念与性质', ids: ['dut-3-2', 'tj-5-1', 'pk-2-8'] },
  { concept: '微积分基本公式·Newton-Leibniz', ids: ['dut-3-3', 'tj-5-2', 'pk-2-9', 'pk-2-10'] },
  { concept: '定积分的计算', ids: ['dut-3-4', 'tj-5-3', 'pk-3-4'] },
  { concept: '反常积分', ids: ['dut-3-6', 'tj-5-4', 'tj-5-5'] },
  { concept: '定积分的应用·微元法', ids: ['dut-3-5', 'tj-6-1', 'tj-6-2', 'tj-6-3', 'pk-3-5'] },
  { concept: '微分方程的基本概念', ids: ['dut-4-1', 'tj-7-1'] },
  { concept: '一阶微分方程初等积分法', ids: ['dut-4-2', 'tj-7-2', 'tj-7-3', 'tj-7-4'] },
  { concept: '可降阶的高阶微分方程', ids: ['dut-4-4', 'tj-7-5'] },
  { concept: '高阶线性微分方程', ids: ['dut-4-4', 'tj-7-6', 'tj-7-7', 'tj-7-8'] },
  { concept: '欧拉方程', ids: ['dut-4-2', 'tj-7-9'] },
  { concept: '常系数线性微分方程组', ids: ['dut-4-5', 'tj-7-10'] },
  { concept: '向量及其线性运算·数量积向量积', ids: ['tj-8-1', 'tj-8-2', 'pk-5-1', 'pk-5-2'] },
  { concept: '平面与空间直线方程', ids: ['tj-8-3', 'tj-8-4', 'pk-5-3'] },
  { concept: '曲面与空间曲线', ids: ['tj-8-5', 'tj-8-6', 'pk-5-4', 'pk-5-5'] },
  { concept: '多元函数的概念·极限·连续', ids: ['tj-9-1', 'pk-6-1', 'pk-6-2', 'pk-6-3'] },
  { concept: '偏导数与全微分', ids: ['tj-9-2', 'tj-9-3', 'pk-6-4'] },
  { concept: '多元复合函数求导', ids: ['tj-9-4', 'pk-6-5'] },
  { concept: '隐函数求导·隐函数存在定理', ids: ['tj-9-5', 'pk-6-8'] },
  { concept: '方向导数与梯度', ids: ['tj-9-7', 'pk-6-6'] },
  { concept: '多元函数的极值', ids: ['tj-9-8', 'pk-6-9'] },
  { concept: '多元微分中值定理与泰勒公式', ids: ['pk-6-7'] },
]

const UNIVERSITY_ORDER = ['dlut', 'tongji', 'pku']

export interface CrossVersionLink {
  universityId: string
  section: CourseSection
  cardCount: number
  concepts: string[]
}

const GROUPS_BY_SECTION = new Map<string, ConceptGroup[]>()
for (const g of CONCEPT_GROUPS) {
  for (const id of g.ids) {
    const arr = GROUPS_BY_SECTION.get(id) ?? []
    arr.push(g)
    GROUPS_BY_SECTION.set(id, arr)
  }
}

/** 给定小节，返回其它教材版本中按概念对应的小节（去重、含卡片数与概念标签）。 */
export function crossVersionSections(sectionId: string | undefined, preferred?: string | null): CrossVersionLink[] {
  if (!sectionId) return []
  const groups = GROUPS_BY_SECTION.get(sectionId) ?? []
  const homeUni = universityOfSection(sectionId)
  const byId = new Map<string, CrossVersionLink>()
  for (const g of groups) {
    for (const id of g.ids) {
      if (id === sectionId) continue
      const uni = universityOfSection(id)
      if (!uni || uni === homeUni) continue
      const sec = findSection(uni, id)
      if (!sec || sec.cards.length === 0) continue
      const prev = byId.get(id)
      if (prev) {
        if (!prev.concepts.includes(g.concept)) prev.concepts.push(g.concept)
      } else {
        byId.set(id, { universityId: uni, section: sec, cardCount: sec.cards.length, concepts: [g.concept] })
      }
    }
  }
  const rank = (id: string) => (preferred && id === preferred ? -1 : UNIVERSITY_ORDER.indexOf(id))
  return [...byId.values()].sort((a, b) => rank(a.universityId) - rank(b.universityId))
}

function universityOfSection(sectionId: string): string | undefined {
  for (const uni of UNIVERSITY_ORDER) {
    if (getCourse(uni)?.sections.some((s) => s.id === sectionId)) return uni
  }
  return undefined
}