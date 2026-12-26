import { getSectionEmphasis, SECTION_EMPHASIS_LABELS, type SectionEmphasis } from '@/data/sectionEmphasis'
import { Badge } from './Badge'

export function SectionEmphasisBadge({
  universityId,
  sectionId,
  emphasis,
  className = '',
}: {
  universityId?: string
  sectionId?: string
  emphasis?: SectionEmphasis
  className?: string
}) {
  const value = emphasis ?? (universityId && sectionId ? getSectionEmphasis(universityId, sectionId) : undefined)
  if (!value) return null
  return <Badge tone="warning" className={className}>{SECTION_EMPHASIS_LABELS[value]}</Badge>
}
