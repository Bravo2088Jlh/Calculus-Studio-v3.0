/** 验证层出题辅助：把正确项散布到固定位置，避免"永远选第一个"。 */
export function placeBySeed<T>(items: T[], correctIndex: number, seed: number): { list: T[]; answerIndex: number } {
  const n = items.length
  const shift = ((seed % n) + n) % n
  const list = items.map((_, i) => items[(i + shift) % n])
  return { list, answerIndex: (correctIndex - shift + n) % n }
}

export const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']

/** 选项题：正确项下标 + 种子 → 完整 VerifyTask 的 options/answer 部分。 */
export function choiceTask(labels: string[], correctIndex: number, seed: number) {
  const { list, answerIndex } = placeBySeed(labels, correctIndex, seed)
  return {
    options: list.map((label, i) => ({ key: LETTERS[i], label })),
    answer: LETTERS[answerIndex],
  }
}
