import type { LabDefinition, LabId } from './types'
import { limitLab } from '@/lab/labs/limit'
import { derivativeLab } from '@/lab/labs/derivative'
import { integralLab } from '@/lab/labs/integral'
import { taylorLab } from '@/lab/labs/taylor'
import { odeLab } from '@/lab/labs/ode'
import { multivariableLab } from '@/lab/labs/multivariable'

const GRAPH_RANGE_SCALE = 3

function expandRange([lo, hi]: [number, number]): [number, number] {
  const mid = (lo + hi) / 2
  const half = ((hi - lo) * GRAPH_RANGE_SCALE) / 2
  return [mid - half, mid + half]
}

function withWiderGraphs(lab: LabDefinition): LabDefinition {
  return {
    ...lab,
    presets: lab.presets.map((preset) => ({
      ...preset,
      view: { x: expandRange(preset.view.x), y: expandRange(preset.view.y) },
    })),
  }
}

/** 实验注册表：新增实验只需在此追加一项，页面外壳与绘图层无需改动。 */
export const LAB_DEFS: LabDefinition[] = [limitLab, derivativeLab, integralLab, taylorLab, odeLab, multivariableLab].map(withWiderGraphs)

const BY_ID = new Map(LAB_DEFS.map((lab) => [lab.id, lab]))

// 小节 → 实验的反向索引：唯一事实源仍是各实验自己的 relatedSections，新增关联不用改这里
const BY_SECTION = new Map<string, LabDefinition[]>()
for (const lab of LAB_DEFS) {
  for (const r of lab.relatedSections) {
    const key = `${r.universityId}:${r.sectionId}`
    const list = BY_SECTION.get(key)
    if (list) list.push(lab)
    else BY_SECTION.set(key, [lab])
  }
}

export const LAB_IDS = LAB_DEFS.map((lab) => lab.id)

export function getLab(id: string | undefined): LabDefinition | null {
  if (!id) return null
  return BY_ID.get(id as LabId) ?? null
}

/** 某一课程小节对应的实验（可能没有，也可能对应多个）。 */
export function labsForSection(universityId: string | undefined, sectionId: string | undefined): LabDefinition[] {
  if (!universityId || !sectionId) return []
  return BY_SECTION.get(`${universityId}:${sectionId}`) ?? []
}
