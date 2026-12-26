import type { CrossProblem } from '../crossProblems'
import { dedupeBlankAccept } from '../exercises/upgradeSupport'

export function applyCrossUpgrades(source: CrossProblem[], upgrades: CrossProblem[]): CrossProblem[] {
  const sourceIds = new Set(source.map(problem => problem.id))
  if (sourceIds.size !== source.length) throw new Error('原始精选 ID 重复')
  const replacements = new Map<string, CrossProblem>()
  const retired: CrossProblem[] = []
  for (const problem of upgrades) {
    if (replacements.has(problem.id)) throw new Error(`精选升级 ID 重复：${problem.id}`)
    if (sourceIds.has(problem.id)) throw new Error(`精选升级 ID 与原始题目冲突：${problem.id}`)
    if (problem.hidden) {
      if (!problem.supersededBy) throw new Error(`隐藏精选缺少替代版本：${problem.id}`)
      retired.push(problem)
      continue
    }
    if (problem.revision === undefined || problem.revision < 2) throw new Error(`精选升级修订号必须不小于 2：${problem.id}`)
    if (problem.type === 'blank' && !problem.correct) throw new Error(`精选升级填空缺少答案：${problem.id}`)
    replacements.set(problem.id, problem.type === 'blank'
      ? { ...problem, accept: dedupeBlankAccept(problem.correct!, problem.accept) }
      : problem)
  }
  const upgraded = source.map(problem => {
    const replacement = replacements.get(`${problem.id}-v2`)
    if (!replacement) return problem
    if (replacement.sectionId !== problem.sectionId) throw new Error(`精选升级小节不匹配：${problem.id}`)
    return {
      ...problem,
      revision: problem.revision ?? 1,
      hidden: true,
      supersededBy: replacement.id,
    }
  })
  return [...upgraded, ...replacements.values(), ...retired]
}
