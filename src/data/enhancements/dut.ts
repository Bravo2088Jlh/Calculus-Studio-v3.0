import type { SectionEnhancementMap } from './types'
import { DUT_EXAMPLES_1 } from './dutExamples1'
import { DUT_EXAMPLES_2 } from './dutExamples2'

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

export const DUT_EXTRA: SectionEnhancementMap = merge(DUT_EXAMPLES_1, DUT_EXAMPLES_2)
