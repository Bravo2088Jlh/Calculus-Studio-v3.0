// GitHub Pages 等纯静态构建没有同源后端，只使用本机学习数据。
const STATIC_HOSTING = import.meta.env.VITE_GITHUB_PAGES === 'true'

/** 是否为纯静态托管构建（GitHub Pages）。 */
export function isStaticHosting(): boolean {
  return STATIC_HOSTING
}

let localMode: Promise<boolean> | undefined

// 桌面快捷方式由 server.mjs 提供服务，仅本机存在该健康检查端点。
// 纯静态托管没有后端服务，直接复用离线模式（本机数据、不发起云端会话）。
export function isLocalDesktop(): Promise<boolean> {
  if (STATIC_HOSTING) return Promise.resolve(true)
  localMode ??= fetch('/__cs/health', { cache: 'no-store' })
    .then(async (response) => {
      if (!response.ok) return false
      const health = await response.json().catch(() => null) as { mode?: unknown } | null
      return health?.mode === 'local'
    })
    .catch(() => false)
  return localMode
}
