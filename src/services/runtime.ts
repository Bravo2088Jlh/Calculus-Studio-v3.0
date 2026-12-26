let localMode: Promise<boolean> | undefined

// 桌面快捷方式由 server.mjs 提供服务，仅本机存在该健康检查端点。
export function isLocalDesktop(): Promise<boolean> {
  localMode ??= fetch('/__cs/health', { cache: 'no-store' })
    .then(async (response) => {
      if (!response.ok) return false
      const health = await response.json().catch(() => null) as { mode?: unknown } | null
      return health?.mode === 'local'
    })
    .catch(() => false)
  return localMode
}