import { useLayoutEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'

type Entry = { key: string; pathname: string; search: string }
const memory = new Map<string, string>()
const storageKey = (entry: Entry, field: string) =>
  `cs.view:${entry.key}:${entry.pathname}${entry.search}:${field}`

export function readView<T>(entry: Entry, field: string): T | undefined {
  const key = storageKey(entry, field)
  try {
    const value = memory.get(key) ?? sessionStorage.getItem(key)
    return value == null ? undefined : JSON.parse(value) as T
  } catch { return undefined }
}

export function saveView(entry: Entry, field: string, value: unknown) {
  const key = storageKey(entry, field)
  const encoded = JSON.stringify(value)
  memory.set(key, encoded)
  try { sessionStorage.setItem(key, encoded) } catch { /* Memory covers this visit. */ }
}

/** Keep controls with their own browser-history entry when a route unmounts. */
export function useEntryState<T>(field: string, initial: T) {
  const entry = useLocation()
  const [value, setValue] = useState<T>(() => readView<T>(entry, field) ?? initial)
  const previous = useRef(value)
  useLayoutEffect(() => {
    if (previous.current !== value) {
      saveView(entry, field, value)
      previous.current = value
    }
  }, [entry, field, value])
  return [value, setValue] as const
}
