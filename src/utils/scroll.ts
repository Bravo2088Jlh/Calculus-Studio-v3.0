export function getScrollParent(node: HTMLElement | null): HTMLElement | null {
  let el: HTMLElement | null = node
  while (el) {
    const { overflowY } = getComputedStyle(el)
    if (/(auto|scroll|overlay)/.test(overflowY) && el.scrollHeight > el.clientHeight) return el
    el = el.parentElement
  }
  return null
}

export function scrollParentToTop(node: HTMLElement | null) {
  const parent =
    getScrollParent(node) ??
    (document.querySelector('main') as HTMLElement | null) ??
    (document.scrollingElement as HTMLElement | null)
  if (parent) parent.scrollTop = 0
}