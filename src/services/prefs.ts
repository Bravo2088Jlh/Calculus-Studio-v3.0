import { storage } from './storage'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function readLocalPreferences(): Record<string, unknown> {
  return storage.getValidated<Record<string, unknown>>('prefs', {
    fallback: {},
    validate: value => isRecord(value) ? value : null,
    quarantine: 'corrupt',
  })
}
