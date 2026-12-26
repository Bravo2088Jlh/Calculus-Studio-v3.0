import type { SectionEnhancementMap } from './types'
import { PKU_EXAMPLES_1 } from './pkuExamples1'
import { PKU_EXAMPLES_2 } from './pkuExamples2'

function merge(a: SectionEnhancementMap, b: SectionEnhancementMap): SectionEnhancementMap {
  const out: SectionEnhancementMap = { ...a }
  for (const [sectionId, enh] of Object.entries(b)) {
    const prev = out[sectionId]
    out[sectionId] = {
      cards: [...(prev?.cards ?? []), ...(enh.cards ?? [])],
      examples: [...(prev?.examples ?? []), ...(enh.examples ?? [])],
    }
  }
  return out
}

export const PKU_EXTRA: SectionEnhancementMap = merge(PKU_EXAMPLES_1, PKU_EXAMPLES_2)
