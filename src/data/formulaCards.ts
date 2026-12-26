import type { CourseCard } from './types'
import { FORMULA_GROUPS } from './formulaReference'

// sectionId -> formula group ids placed in that section (per textbook version)
const PLACEMENT: Record<string, string[]> = {
  "dut-1-4": ["f-1-1", "f-1-2", "f-1-4"],
  "tj-1-6": ["f-1-1"],
  "pk-1-4": ["f-1-1", "f-1-2", "f-1-4"],
  "tj-1-3": ["f-1-2"],
  "dut-1-5": ["f-1-3", "f-3-4"],
  "tj-1-7": ["f-1-3", "f-3-4"],
  "pk-2-3": ["f-1-3", "f-3-4"],
  "tj-1-5": ["f-1-4"],
  "dut-2-8": ["f-1-5"],
  "tj-3-2": ["f-1-5"],
  "pk-4-2": ["f-1-5"],
  "dut-1-6": ["f-1-6"],
  "tj-1-8": ["f-1-6"],
  "pk-1-5": ["f-1-6"],
  "dut-2-1": ["f-2-1"],
  "tj-2-1": ["f-2-1"],
  "pk-2-1": ["f-2-1", "f-2-2"],
  "dut-2-2": ["f-2-2", "f-2-3"],
  "tj-2-2": ["f-2-2", "f-2-3"],
  "pk-2-2": ["f-2-3"],
  "dut-2-5": ["f-2-4"],
  "tj-2-3": ["f-2-4"],
  "pk-2-6": ["f-2-4"],
  "dut-2-4": ["f-2-5"],
  "tj-2-5": ["f-2-5"],
  "pk-2-4": ["f-2-5"],
  "dut-2-7": ["f-3-1"],
  "tj-3-1": ["f-3-1"],
  "pk-4-1": ["f-3-1"],
  "dut-2-9": ["f-3-2", "f-3-3"],
  "tj-3-3": ["f-3-2", "f-3-3"],
  "pk-4-3": ["f-3-2", "f-3-3"],
  "dut-2-10": ["f-3-5"],
  "tj-3-4": ["f-3-5"],
  "pk-4-6": ["f-3-5"],
  "dut-3-1": ["f-4-1", "f-4-2"],
  "tj-4-1": ["f-4-1"],
  "pk-2-7": ["f-4-1"],
  "tj-4-2": ["f-4-2"],
  "pk-3-1": ["f-4-2"],
  "dut-3-3": ["f-5-1"],
  "tj-5-2": ["f-5-1"],
  "pk-2-10": ["f-5-1"],
  "dut-3-2": ["f-5-2"],
  "tj-5-1": ["f-5-2"],
  "pk-2-8": ["f-5-2"],
  "dut-3-6": ["f-5-3"],
  "tj-5-4": ["f-5-3"],
  "dut-3-5": ["f-5-4"],
  "tj-6-2": ["f-5-4"],
  "pk-3-5": ["f-5-4"],
  "dut-4-2": ["f-6-1"],
  "tj-7-4": ["f-6-1"],
  "dut-4-4": ["f-6-2"],
  "tj-7-7": ["f-6-2"],
  "tj-12-2": ["f-7-1", "f-7-2"],
  "tj-12-3": ["f-7-3"],
  "tj-9-3": ["f-8-1"],
  "pk-6-4": ["f-8-1"],
  "tj-9-4": ["f-8-2"],
  "pk-6-5": ["f-8-2"],
  "tj-9-8": ["f-8-3"],
  "pk-6-9": ["f-8-3"],
  "tj-10-2": ["f-8-4"],
  "tj-11-3": ["f-8-5"],
  "tj-8-2": ["f-9-1"],
  "pk-5-1": ["f-9-1"],
  "tj-8-1": ["f-9-2"],
  "pk-5-2": ["f-9-2"],
  "tj-8-3": ["f-9-3"],
  "pk-5-3": ["f-9-3", "f-9-4"],
  "tj-8-4": ["f-9-4"],
  "tj-8-5": ["f-9-5", "f-9-6"],
  "pk-5-4": ["f-9-5", "f-9-6"],
}

const GROUP_MAP = new Map(FORMULA_GROUPS.map((g) => [g.id, g]))

// groupId -> sectionId per textbook version (for cross-linking from the reference page)
export const GROUP_PLACEMENT: Record<string, Partial<Record<'dlut' | 'tongji' | 'pku', string>>> = {
  "f-1-1": { dlut: "dut-1-4", tongji: "tj-1-6", pku: "pk-1-4" },
  "f-1-2": { dlut: "dut-1-4", tongji: "tj-1-3", pku: "pk-1-4" },
  "f-1-3": { dlut: "dut-1-5", tongji: "tj-1-7", pku: "pk-2-3" },
  "f-1-4": { dlut: "dut-1-4", tongji: "tj-1-5", pku: "pk-1-4" },
  "f-1-5": { dlut: "dut-2-8", tongji: "tj-3-2", pku: "pk-4-2" },
  "f-1-6": { dlut: "dut-1-6", tongji: "tj-1-8", pku: "pk-1-5" },
  "f-2-1": { dlut: "dut-2-1", tongji: "tj-2-1", pku: "pk-2-1" },
  "f-2-2": { dlut: "dut-2-2", tongji: "tj-2-2", pku: "pk-2-1" },
  "f-2-3": { dlut: "dut-2-2", tongji: "tj-2-2", pku: "pk-2-2" },
  "f-2-4": { dlut: "dut-2-5", tongji: "tj-2-3", pku: "pk-2-6" },
  "f-2-5": { dlut: "dut-2-4", tongji: "tj-2-5", pku: "pk-2-4" },
  "f-3-1": { dlut: "dut-2-7", tongji: "tj-3-1", pku: "pk-4-1" },
  "f-3-2": { dlut: "dut-2-9", tongji: "tj-3-3", pku: "pk-4-3" },
  "f-3-3": { dlut: "dut-2-9", tongji: "tj-3-3", pku: "pk-4-3" },
  "f-3-4": { dlut: "dut-1-5", tongji: "tj-1-7", pku: "pk-2-3" },
  "f-3-5": { dlut: "dut-2-10", tongji: "tj-3-4", pku: "pk-4-6" },
  "f-4-1": { dlut: "dut-3-1", tongji: "tj-4-1", pku: "pk-2-7" },
  "f-4-2": { dlut: "dut-3-1", tongji: "tj-4-2", pku: "pk-3-1" },
  "f-5-1": { dlut: "dut-3-3", tongji: "tj-5-2", pku: "pk-2-10" },
  "f-5-2": { dlut: "dut-3-2", tongji: "tj-5-1", pku: "pk-2-8" },
  "f-5-3": { dlut: "dut-3-6", tongji: "tj-5-4" },
  "f-5-4": { dlut: "dut-3-5", tongji: "tj-6-2", pku: "pk-3-5" },
  "f-6-1": { dlut: "dut-4-2", tongji: "tj-7-4" },
  "f-6-2": { dlut: "dut-4-4", tongji: "tj-7-7" },
  "f-7-1": { tongji: "tj-12-2" },
  "f-7-2": { tongji: "tj-12-2" },
  "f-7-3": { tongji: "tj-12-3" },
  "f-8-1": { tongji: "tj-9-3", pku: "pk-6-4" },
  "f-8-2": { tongji: "tj-9-4", pku: "pk-6-5" },
  "f-8-3": { tongji: "tj-9-8", pku: "pk-6-9" },
  "f-8-4": { tongji: "tj-10-2" },
  "f-8-5": { tongji: "tj-11-3" },
  "f-9-1": { tongji: "tj-8-2", pku: "pk-5-1" },
  "f-9-2": { tongji: "tj-8-1", pku: "pk-5-2" },
  "f-9-3": { tongji: "tj-8-3", pku: "pk-5-3" },
  "f-9-4": { tongji: "tj-8-4", pku: "pk-5-3" },
  "f-9-5": { tongji: "tj-8-5", pku: "pk-5-4" },
  "f-9-6": { tongji: "tj-8-5", pku: "pk-5-4" },
}

const VERSION_PREFIX: Record<string, string> = { dlut: 'dut', tongji: 'tj', pku: 'pk' }

export function formulaCardId(universityId: string, groupId: string): string {
  return `fc-${VERSION_PREFIX[universityId] ?? universityId}-${groupId}`
}

export function formulaCardsForSection(universityId: string, sectionId: string): CourseCard[] {
  const ids = PLACEMENT[sectionId]
  if (!ids) return []
  const prefix = VERSION_PREFIX[universityId] ?? universityId
  return ids.flatMap((id) => {
    const g = GROUP_MAP.get(id)
    if (!g) return []
    const card: CourseCard = {
      id: `fc-${prefix}-${g.id}`,
      sectionId,
      kind: 'formula',
      title: g.title,
      brief: g.brief,
      body: g.notes,
      formulas: g.formulas,
      tips: g.tips,
      source: '公式速查手册整理',
    }
    if (g.figure) card.figure = g.figure
    return [card]
  })
}
