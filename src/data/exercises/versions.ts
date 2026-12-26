export interface VersionedIdentity {
  id: string
  revision?: number
  hidden?: boolean
  supersededBy?: string
}

export function assertUniqueVersionIds(items: readonly VersionedIdentity[]): void {
  const ids = new Set<string>()
  for (const item of items) {
    if (!item.id || ids.has(item.id)) throw new Error(`题目 ID 冲突：${item.id || '(空)'}`)
    if (item.revision !== undefined && (!Number.isSafeInteger(item.revision) || item.revision < 1)) {
      throw new Error(`题目修订号无效：${item.id}`)
    }
    ids.add(item.id)
  }
}

export function assertVersionGraph(items: readonly VersionedIdentity[]): void {
  assertUniqueVersionIds(items)
  const byId = new Map(items.map(item => [item.id, item]))
  for (const item of items) {
    if (!item.supersededBy) continue
    if (item.supersededBy === item.id) throw new Error(`题目不能替代自身：${item.id}`)
    if (!byId.has(item.supersededBy)) throw new Error(`替代题目不存在：${item.id} → ${item.supersededBy}`)
    const seen = new Set([item.id])
    let current: VersionedIdentity | undefined = item
    while (current?.supersededBy) {
      if (seen.has(current.supersededBy)) throw new Error(`题目版本关系成环：${item.id}`)
      seen.add(current.supersededBy)
      current = byId.get(current.supersededBy)
    }
  }
}
