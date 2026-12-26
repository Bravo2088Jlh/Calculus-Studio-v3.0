import type { SectionEnhancementMap } from './types'
import { tjC2Ch1 } from './tongji-c2/ch1'
import { tjC2Ch2 } from './tongji-c2/ch2'
import { tjC2Ch3 } from './tongji-c2/ch3'
import { tjC2Ch4 } from './tongji-c2/ch4'
import { tjC2Ch5 } from './tongji-c2/ch5'
import { tjC2Ch6 } from './tongji-c2/ch6'
import { tjC2Ch7 } from './tongji-c2/ch7'
import { tjC2Ch8 } from './tongji-c2/ch8'
import { tjC2Ch9 } from './tongji-c2/ch9'
import { tjC2Ch10 } from './tongji-c2/ch10'
import { tjC2Ch11 } from './tongji-c2/ch11'
import { tjC2Ch12 } from './tongji-c2/ch12'
import { tjCh1 } from './tongji/tj-ch1'
import { tjCh2 } from './tongji/tj-ch2'
import { tjCh3 } from './tongji/tj-ch3'
import { tjCh4 } from './tongji/tj-ch4'
import { tjCh5 } from './tongji/tj-ch5'
import { tjCh6 } from './tongji/tj-ch6'
import { tjCh7 } from './tongji/tj-ch7'
import { tjCh8 } from './tongji/tj-ch8'
import { tjCh9 } from './tongji/tj-ch9'
import { tjCh10 } from './tongji/tj-ch10'
import { tjCh11 } from './tongji/tj-ch11'
import { tjCh12 } from './tongji/tj-ch12'
import { DUT_EXTRA } from './dut'
import { PKU_EXTRA } from './pku'

function mergeEnhancementMaps(...maps: SectionEnhancementMap[]): SectionEnhancementMap {
  const merged: SectionEnhancementMap = {}
  for (const map of maps) {
    for (const [sectionId, enhancement] of Object.entries(map)) {
      const prev = merged[sectionId]
      merged[sectionId] = {
        cards: [...(prev?.cards ?? []), ...(enhancement.cards ?? [])],
        examples: [...(prev?.examples ?? []), ...(enhancement.examples ?? [])],
      }
    }
  }
  return merged
}

export const COURSE_ENHANCEMENTS: Record<string, SectionEnhancementMap> = {
  dlut: DUT_EXTRA,
  tongji: mergeEnhancementMaps(
    {
      ...tjCh1,
      ...tjCh2,
      ...tjCh3,
      ...tjCh4,
      ...tjCh5,
      ...tjCh6,
      ...tjCh7,
      ...tjCh8,
      ...tjCh9,
      ...tjCh10,
      ...tjCh11,
      ...tjCh12,
    },
    tjC2Ch1,
    tjC2Ch2,
    tjC2Ch3,
    tjC2Ch4,
    tjC2Ch5,
    tjC2Ch6,
    tjC2Ch7,
    tjC2Ch8,
    tjC2Ch9,
    tjC2Ch10,
    tjC2Ch11,
    tjC2Ch12,
  ),
  pku: PKU_EXTRA,
}

export function enhancementFor(universityId: string, sectionId: string) {
  return COURSE_ENHANCEMENTS[universityId]?.[sectionId]
}
