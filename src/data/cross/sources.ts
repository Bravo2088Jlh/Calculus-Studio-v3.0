// 跨教材精选的题源标签：国内教材（同济、北大、大工、华东师大）+ 北美主流教材。
// 与 src/data/crossProblems.ts 共用，新增章节模块也从这里取，保证题源写法一致。

export const TJ = '同济大学《高等数学》第七版 · 精选'
export const PK = '北京大学《高等数学》· 精选'
export const DUT = '大连理工大学《高等数学》· 精选'
export const ECNU = '华东师范大学《数学分析》· 精选'
export const STEWART = '斯图尔特《微积分（早期超越函数版）》· 精选'
export const THOMAS = '托马斯《微积分》· 精选'

export const CROSS_SOURCES = [TJ, PK, DUT, ECNU, STEWART, THOMAS] as const
export type CrossSource = (typeof CROSS_SOURCES)[number]

// 历史数据里留存的内部批次标记只用于审计，不直接展示给学习者。
const SOURCE_LABEL_OVERRIDES: Record<string, string> = {
  'Phase C.1.2 跨教材结构化升级': '跨教材精选 · 原创改编',
  'Phase C.1.2 结构化升级': '原创改编',
}

export function displaySource(source: string) {
  return SOURCE_LABEL_OVERRIDES[source] ?? source
}
