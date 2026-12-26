import type { LabId } from './types'

/**
 * 统一功能权限接口（商业化预留，本阶段不实现支付/会员）。
 * 每个实验有独立 featureId；页面与埋点只依赖 isAvailable(featureId)，
 * 未来接入会员体系时只需替换 provider，不改任何实验代码。
 */

export interface EntitlementProvider {
  /** 当前账户是否可用某功能 */
  isAvailable(featureId: string): boolean
  /** 当前套餐标识，预留 free / member / school */
  plan(): string
}

/** 默认全开放：本地学习版无任何付费墙 */
const openAccess: EntitlementProvider = {
  isAvailable: () => true,
  plan: () => 'local',
}

let provider: EntitlementProvider = openAccess

export function setEntitlementProvider(next: EntitlementProvider): void {
  provider = next
}

export function isFeatureAvailable(featureId: string): boolean {
  return provider.isAvailable(featureId)
}

export function currentPlan(): string {
  return provider.plan()
}

export const LAB_ROOT_FEATURE = 'lab'

export function labFeatureId(id: LabId): string {
  return `lab.${id}`
}
