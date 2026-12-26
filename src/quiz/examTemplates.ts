import { APPLICATION_TEMPLATES } from './examApplications'
import { CHALLENGE_TEMPLATES, LEGACY_CHALLENGE_TEMPLATES } from './examChallenging'
import { DERIVATIVE_TEMPLATES } from './examDerivatives'
import { INTEGRAL_TEMPLATES } from './examIntegrals'
import { LIMIT_TEMPLATES } from './examLimits'
import { DOMAIN_SUPERSEDED_IDS, DOMAIN_UPGRADE_TEMPLATES } from './examDomainUpgradeTemplates'
import { FROZEN_DOMAIN_UPGRADE_TEMPLATES } from './examDomainLegacyTemplates'
import { STRUCTURE_SUPERSEDED_IDS, STRUCTURE_UPGRADE_TEMPLATES } from './examStructureUpgradeTemplates'
import { FROZEN_STRUCTURE_UPGRADE_TEMPLATES } from './examStructureLegacyTemplates'
import type { ExamTemplate } from './examTemplateSupport'
import { FROZEN_UPGRADE_TEMPLATES, UPGRADE_TEMPLATES } from './examUpgradeTemplates'

const EXAM_TEMPLATE_CANDIDATES: ExamTemplate[] = [
  ...LIMIT_TEMPLATES,
  ...DERIVATIVE_TEMPLATES,
  ...APPLICATION_TEMPLATES,
  ...INTEGRAL_TEMPLATES,
  ...CHALLENGE_TEMPLATES,
  ...UPGRADE_TEMPLATES,
]

const examTemplateBaseId = (template: ExamTemplate) => template.id.replace(/-v[12]$/, '')
const supersededExamIds = new Set<string>([...DOMAIN_SUPERSEDED_IDS, ...STRUCTURE_SUPERSEDED_IDS])

export const EXAM_TEMPLATES = [
  ...EXAM_TEMPLATE_CANDIDATES.filter(template => !supersededExamIds.has(examTemplateBaseId(template))),
  ...DOMAIN_UPGRADE_TEMPLATES,
  ...STRUCTURE_UPGRADE_TEMPLATES,
]

/** 退出组卷但仍需可恢复历史试卷的旧模板。 */
export const LEGACY_EXAM_TEMPLATES = [
  ...EXAM_TEMPLATE_CANDIDATES.filter(template => supersededExamIds.has(examTemplateBaseId(template))),
  ...LEGACY_CHALLENGE_TEMPLATES,
  ...FROZEN_UPGRADE_TEMPLATES,
  ...FROZEN_DOMAIN_UPGRADE_TEMPLATES,
  ...FROZEN_STRUCTURE_UPGRADE_TEMPLATES,
]
