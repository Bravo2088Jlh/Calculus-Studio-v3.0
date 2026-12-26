import type { Exercise } from './types'

export function dedupeBlankAccept(answer: string, accept: string[] = []): string[] {
  const normalize = (raw: string) => raw.trim()
    .replace(/\$/g, '').replace(/\\\(|\\\)|\\\[|\\\]/g, '').replace(/\s+/g, '')
    .toLowerCase().replace(/[０-９ａ-ｚＡ-Ｚ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0xfee0))
    .replace(/[－—–−]/g, '-').replace(/×/g, '*').replace(/÷/g, '/')
    .replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/²/g, '^2').replace(/³/g, '^3')
    .replace(/[。．.;；,，]+$/g, '')
  const seen = new Set([normalize(answer)])
  return accept.filter(candidate => {
    const normalized = normalize(candidate)
    if (seen.has(normalized)) return false
    seen.add(normalized)
    return true
  })
}

export function applyExerciseUpgrades(source: Exercise[], upgrades: Exercise[]): Exercise[] {
  const sourceIds = new Set(source.map(exercise => exercise.id))
  if (sourceIds.size !== source.length) throw new Error('原始练习 ID 重复')
  const replacements = new Map<string, Exercise>()
  const retired: Exercise[] = []
  for (const exercise of upgrades) {
    if (replacements.has(exercise.id)) throw new Error(`升级题目 ID 重复：${exercise.id}`)
    if (sourceIds.has(exercise.id)) throw new Error(`升级题目 ID 与原始题目冲突：${exercise.id}`)
    if (!Number.isSafeInteger(exercise.revision) || (exercise.revision ?? 0) < 2) {
      throw new Error(`升级题目修订号必须不小于 2：${exercise.id}`)
    }
    if (exercise.kind === 'blank' && !exercise.answer) throw new Error(`升级填空缺少答案：${exercise.id}`)
    const normalized = exercise.kind === 'blank'
      ? { ...exercise, accept: dedupeBlankAccept(exercise.answer!, exercise.accept) }
      : exercise
    if (exercise.hidden) {
      if (!exercise.supersededBy) throw new Error(`隐藏升级题缺少替代版本：${exercise.id}`)
      retired.push(normalized)
      continue
    }
    replacements.set(exercise.id, normalized)
  }

  const versioned = new Map<string, { exercise: Exercise; version: number }[]>()
  for (const exercise of replacements.values()) {
    const match = /^(.*)-v([1-9]\d*)$/.exec(exercise.id)
    if (!match) continue
    const list = versioned.get(match[1]) ?? []
    list.push({ exercise, version: Number(match[2]) })
    versioned.set(match[1], list)
  }

  const patched = new Map<string, Exercise>()
  for (const [baseId, rawChain] of versioned) {
    if (!sourceIds.has(baseId)) continue
    const chain = rawChain.slice().sort((a, b) => a.version - b.version)
    const versions = new Set<number>()
    for (const entry of chain) {
      if (versions.has(entry.version)) throw new Error(`升级题目版本号重复：${entry.exercise.id}`)
      versions.add(entry.version)
      if (entry.exercise.sectionId !== chain[0].exercise.sectionId) {
        throw new Error(`升级题目小节不匹配：${entry.exercise.id}`)
      }
    }
    if (chain[0].version !== 2) throw new Error(`升级题目版本链必须从 v2 开始：${baseId}`)
    for (let index = 0; index < chain.length; index++) {
      if (chain[index].version !== index + 2) {
        throw new Error(`升级题目版本链不连续：${chain[index].exercise.id}`)
      }
      if (index < chain.length - 1) {
        patched.set(chain[index].exercise.id, {
          ...chain[index].exercise,
          hidden: true,
          supersededBy: chain[index + 1].exercise.id,
        })
      }
    }
  }

  const upgraded = source.map(exercise => {
    const chain = versioned.get(exercise.id)
    if (!chain?.length) return exercise
    return {
      ...exercise,
      revision: exercise.revision ?? 1,
      hidden: true,
      supersededBy: chain[0].exercise.id,
    }
  })
  return [
    ...upgraded,
    ...[...replacements.values()].map(exercise => patched.get(exercise.id) ?? exercise),
    ...retired,
  ]
}
