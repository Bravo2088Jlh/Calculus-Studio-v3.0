/**
 * 将数据中以站点根开头的静态资源路径转换为部署基路径。
 * 本地开发与 Qoder 部署的 BASE_URL 为 `/`，GitHub Pages 项目站点为 `/Calculus-Studio-v3.0/`。
 */
export function assetUrl(path: string): string {
  if (/^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(path) || path.startsWith('data:') || path.startsWith('blob:')) return path
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}
