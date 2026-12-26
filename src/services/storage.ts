import { useSyncExternalStore } from 'react'

const PREFIX = 'calculus-studio.'
const USER_NAMESPACE_PREFIX = 'user.'
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

let healthy = true
let activeNamespace: string | null = null
const healthListeners = new Set<() => void>()

function setHealthy(v: boolean) {
  if (healthy !== v) {
    healthy = v
    healthListeners.forEach((l) => l())
  }
}

try {
  const probe = PREFIX + '__probe__'
  localStorage.setItem(probe, '1')
  localStorage.removeItem(probe)
} catch {
  healthy = false
}

export interface StoredValueOptions<T> {
  /** 无效数据另存到独立键，避免静默丢失，也避免下次启动再次触发异常。 */
  quarantine?: string
  /** 可选的旧版本迁移；返回 null 表示数据无效。 */
  validate: (value: unknown) => T | null
  fallback: T
}

/** 账号 ID 来自服务端 UUID；拒绝其他内容，避免命名空间拼接歧义或键注入。 */
export function validateStorageNamespace(namespace: string): string {
  if (typeof namespace !== 'string' || !UUID_PATTERN.test(namespace)) {
    throw new Error('无效的账号存储命名空间')
  }
  const normalized = namespace.toLowerCase()
  const encoded = encodeURIComponent(normalized)
  if (!/^[a-z0-9-]+$/.test(encoded)) throw new Error('无效的账号存储命名空间编码')
  return normalized
}

function storageKey(key: string, namespace = activeNamespace): string {
  if (namespace === null) return PREFIX + key
  return PREFIX + USER_NAMESPACE_PREFIX + encodeURIComponent(namespace) + '.' + key
}

export const storage = {
  getNamespace: () => activeNamespace,
  /** 切换当前标签页的存储命名空间；null 表示保留原有行为的游客空间。 */
  setNamespace(namespace: string | null): string | null {
    const next = namespace === null ? null : validateStorageNamespace(namespace)
    const previous = activeNamespace
    activeNamespace = next
    return previous
  },
  /** 返回指定逻辑键在当前命名空间下的真实 localStorage 键。 */
  getStorageKey: (key: string) => storageKey(key),
  has(key: string): boolean {
    try {
      return localStorage.getItem(storageKey(key)) !== null
    } catch {
      return false
    }
  },
  get<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(storageKey(key))
      return raw ? (JSON.parse(raw) as T) : fallback
    } catch {
      return fallback
    }
  },
  /** 读取并校验持久化数据；解析或 schema 失败时隔离原值并返回安全默认值。 */
  getValidated<T>(key: string, options: StoredValueOptions<T>): T {
    let raw: string | null
    try {
      raw = localStorage.getItem(storageKey(key))
    } catch {
      return options.fallback
    }
    if (raw === null) return options.fallback
    let parsed: unknown
    try {
      parsed = JSON.parse(raw)
    } catch {
      this.quarantine(key, raw, options.quarantine)
      return options.fallback
    }
    const value = options.validate(parsed)
    if (value !== null) return value
    this.quarantine(key, raw, options.quarantine)
    return options.fallback
  },
  quarantine(key: string, raw: string, suffix = 'corrupt'): void {
    const safeSuffix = suffix.replace(/[^a-zA-Z0-9._-]/g, '-')
    try {
      localStorage.setItem(storageKey(key + '.' + safeSuffix + '.' + Date.now()), raw)
    } catch {
      /* 隔离失败不影响安全回退。 */
    }
  },
  set(key: string, value: unknown): boolean {
    try {
      localStorage.setItem(storageKey(key), JSON.stringify(value))
      setHealthy(true)
      return true
    } catch {
      /* 写入失败（隐私模式/配额满）：标记不可用，进度仍保留在内存中 */
      setHealthy(false)
      return false
    }
  },
  remove(key: string): void {
    try {
      localStorage.removeItem(storageKey(key))
      setHealthy(true)
    } catch {
      setHealthy(false)
    }
  },
  isHealthy: () => healthy,
  subscribeHealth(fn: () => void) {
    healthListeners.add(fn)
    return () => {
      healthListeners.delete(fn)
    }
  },
}

export function useStorageHealth(): boolean {
  return useSyncExternalStore(storage.subscribeHealth, storage.isHealthy, storage.isHealthy)
}