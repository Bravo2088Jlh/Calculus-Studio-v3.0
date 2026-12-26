/**
 * 实验室支持的初等函数名（独立模块，避免 ast ↔ parser 运行期互相依赖）。
 * 词法只接受纯字母标识符，因此常用对数记作 lg，自然对数记作 ln。
 */

export type FnName =
  | 'sin'
  | 'cos'
  | 'tan'
  | 'cot'
  | 'sec'
  | 'csc'
  | 'asin'
  | 'acos'
  | 'atan'
  | 'sinh'
  | 'cosh'
  | 'tanh'
  | 'exp'
  | 'ln'
  | 'lg'
  | 'sqrt'
  | 'abs'

export const FN_NAMES: readonly FnName[] = [
  'sin',
  'cos',
  'tan',
  'cot',
  'sec',
  'csc',
  'asin',
  'acos',
  'atan',
  'sinh',
  'cosh',
  'tanh',
  'exp',
  'ln',
  'lg',
  'sqrt',
  'abs',
]

/** 反导数/对数排版需要更长命令，其余直接用函数名 */
export const FN_LATEX: Record<FnName, string> = {
  sin: '\\sin',
  cos: '\\cos',
  tan: '\\tan',
  cot: '\\cot',
  sec: '\\sec',
  csc: '\\csc',
  asin: '\\arcsin',
  acos: '\\arccos',
  atan: '\\arctan',
  sinh: '\\sinh',
  cosh: '\\cosh',
  tanh: '\\tanh',
  exp: '\\exp',
  ln: '\\ln',
  lg: '\\lg',
  sqrt: '\\sqrt',
  abs: '\\left|',
}
