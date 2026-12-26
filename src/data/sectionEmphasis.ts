export type SectionEmphasis = 'key-difficult'

const KEY_DIFFICULT_SECTIONS: Record<string, readonly string[]> = {
  dlut: [
    'dut-1-2', 'dut-1-4',
    'dut-2-7', 'dut-2-9', 'dut-2-10',
    'dut-3-1', 'dut-3-4', 'dut-3-5', 'dut-3-6',
    'dut-4-2', 'dut-4-4',
    'dut-8-5', 'dut-8-6', 'dut-8-7',
    'dut-9-2', 'dut-9-6', 'dut-9-9',
    'dut-10-2', 'dut-10-5', 'dut-10-6',
  ],
  tongji: [
    'tj-1-6', 'tj-1-7', 'tj-1-10',
    'tj-3-1', 'tj-3-2', 'tj-3-3', 'tj-3-5',
    'tj-5-3', 'tj-5-4', 'tj-5-5',
    'tj-9-4', 'tj-9-5', 'tj-9-7', 'tj-9-8',
    'tj-10-2', 'tj-10-3',
    'tj-11-2', 'tj-11-3', 'tj-11-5', 'tj-11-6',
    'tj-12-2', 'tj-12-3', 'tj-12-5',
  ],
  pku: [
    'pk-2-9', 'pk-2-10',
    'pk-3-1', 'pk-3-2', 'pk-3-3', 'pk-3-4',
    'pk-4-1', 'pk-4-3', 'pk-4-4', 'pk-4-5',
    'pk-6-2', 'pk-6-5', 'pk-6-6', 'pk-6-8', 'pk-6-9',
    'pk-7-2', 'pk-7-3',
    'pk-8-2', 'pk-8-3', 'pk-8-5', 'pk-8-6',
    'pk-10-2', 'pk-10-3', 'pk-10-5', 'pk-10-6',
    'pk-11-1', 'pk-11-3',
    'pk-12-2', 'pk-12-3',
  ],
}

export const SECTION_EMPHASIS_LABELS: Record<SectionEmphasis, string> = {
  'key-difficult': '重难点',
}

export function getSectionEmphasis(universityId: string | undefined, sectionId: string): SectionEmphasis | undefined {
  if (!universityId) return undefined
  return KEY_DIFFICULT_SECTIONS[universityId]?.includes(sectionId) ? 'key-difficult' : undefined
}

export function sectionOptionLabel(universityId: string, sectionId: string, label: string): string {
  return getSectionEmphasis(universityId, sectionId) ? `${label} · 重难点` : label
}
