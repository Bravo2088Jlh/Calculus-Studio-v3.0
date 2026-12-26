import type { SolverArea, SolverCheckpoint, SolverOption } from './solverBridge'

export type IntegralMethodId =
  | 'direct'
  | 'substitution'
  | 'parts'
  | 'partial'
  | 'trig'
  | 'rationalize'
  | 'symmetry'
  | 'limits'
  | 'improper'
  | 'definite'

export interface IntegralMethod {
  id: IntegralMethodId
  name: string
  when: string
  logic: string
  formula: string
}

export interface IntegralGuide {
  kind: 'indefinite' | 'definite'
  method: IntegralMethod
  candidates: IntegralMethod[]
  rationale: string
  checkpoints: SolverCheckpoint[]
  stepGuidance: [string, string, string]
}

const METHODS: Record<IntegralMethodId, IntegralMethod> = {
  direct: {
    id: 'direct', name: '直接积分法',
    when: '被积函数能拆成基本初等函数，或只需先作代数变形。',
    logic: '先化简，再逐项使用基本积分公式；不定积分最后只合并一个任意常数。',
    formula: '$\\int (af+bg)\\,dx=a\\int f\\,dx+b\\int g\\,dx$',
  },
  substitution: {
    id: 'substitution', name: '凑微分 / 第一类换元',
    when: "能看出内函数 $g(x)$，且原式中含有与 $g'(x)\\,dx$ 成比例的因子。",
    logic: "令 $u=g(x)$，用 $du=g'(x)\\,dx$ 比较原微分，只把常数比例移到积分号外。",
    formula: "$\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du$",
  },
  parts: {
    id: 'parts', name: '分部积分法',
    when: '被积式是两类不同函数的乘积，且其中一个求导后能明显简化。',
    logic: '先验证 $u\\,dv$ 的乘积等于原被积式，再代入 $\\int u\\,dv=uv-\\int v\\,du$，重点核对余项符号。',
    formula: '$\\int u\\,dv=uv-\\int v\\,du$',
  },
  partial: {
    id: 'partial', name: '部分分式分解',
    when: '被积函数是有理函数，分母可分解，且分子次数低于分母。',
    logic: '先比较次数并作除法，再按分母的因子设置待定系数；通分后比较分子系数，最后逐项积分。',
    formula: '$\\frac{P(x)}{Q(x)}=\\sum_i \\frac{A_i}{(x-a_i)^{k_i}}$',
  },
  trig: {
    id: 'trig', name: '三角换元',
    when: '被积式含 $\\sqrt{a^2-x^2}$、$\\sqrt{a^2+x^2}$ 或 $\\sqrt{x^2-a^2}$ 等根式。',
    logic: '选择能消去根式的三角代换，限定单调区间；同时替换根式与微分，再按区间符号回代。',
    formula: '$x=a\\sin t\\Rightarrow \\sqrt{a^2-x^2}=a|\\cos t|$',
  },
  rationalize: {
    id: 'rationalize', name: '有理化 / 恒等变形',
    when: '根式出现在分子、分母或差式中，共轭相乘或代数变形可消除障碍。',
    logic: '先保持定义域不变，用共轭式或等价恒等式化简，再判断是否转化为可直接积分或凑微分的形式。',
    formula: '$(\\sqrt u-\\sqrt v)(\\sqrt u+\\sqrt v)=u-v$',
  },
  symmetry: {
    id: 'symmetry', name: '奇偶性与对称性',
    when: '定积分区间关于原点对称，或被积函数与积分区间具有可利用的对称性。',
    logic: '先拆分积分区间，用奇函数在对称区间上积分为零、偶函数积分加倍来减少计算。',
    formula: '$\\int_{-a}^{a}f(x)\\,dx=0\\ (f\\text{ 奇}),\\quad 2\\int_0^a f(x)\\,dx\\ (f\\text{ 偶})$',
  },
  limits: {
    id: 'limits', name: '换元并更换积分限',
    when: '定积分采用变量代换，原变量需要换成新变量。',
    logic: '在替换被积式和微分的同时，把原上下限代入换元关系；积分方向变化时要同步变号。',
    formula: '$x=g(t),\\ x=a\\Rightarrow t=g^{-1}(a),\\ x=b\\Rightarrow t=g^{-1}(b)$',
  },
  improper: {
    id: 'improper', name: '反常积分',
    when: '积分区间无限，或被积函数在区间内无界。',
    logic: '先写成有限上限或区间的极限，分别判断收敛性；只有极限存在时才说积分收敛。',
    formula: '$\\int_a^{+\\infty}f(x)\\,dx=\\lim_{b\\to+\\infty}\\int_a^b f(x)\\,dx$',
  },
  definite: {
    id: 'definite', name: '牛顿—莱布尼兹公式',
    when: '被积函数在闭区间上连续，能够求出原函数。',
    logic: '先求原函数，再用上限处的值减下限处的值；不要对上下限排序后忘记恢复方向。',
    formula: "$\\int_a^b f(x)\\,dx=F(b)-F(a),\\quad F'(x)=f(x)$",
  },
}

const METHOD_ORDER: IntegralMethodId[] = [
  'improper', 'partial', 'parts', 'rationalize', 'trig', 'symmetry', 'limits', 'substitution', 'direct', 'definite',
]

function hasDefiniteLimits(statement: string) {
  return /\\int\s*_/.test(statement) || /∫\s*[₀-₉]/.test(statement) || /∫\s*_/.test(statement)
}

function detectMethod(text: string, kind: IntegralGuide['kind']): IntegralMethodId {
  if (/反常积分|无穷区间|积分区间.*无穷|发散|瑕点|瑕积分|\\lim|varepsilon|epsilon/.test(text)) return 'improper'
  if (/部分分式|待定系数|比较系数|拆成.*分式/.test(text)) return 'partial'
  if (/分部积分|分部法/.test(text)) return 'parts'
  if (/有理化|共轭|分子分母同乘|分子.*同乘/.test(text)) return 'rationalize'
  if (/三角换元|万能代换|令.*(?:sin|cos|tan)|设.*(?:sin|cos|tan)/.test(text)) return 'trig'
  if (/奇函数|偶函数|对称区间|利用对称|补形|区间再现|令\s*\$?x\s*=.*-.*u/.test(text)) return 'symmetry'
  if (kind === 'definite' && /(?:换元|代换)/.test(text) && /(?:上下限|积分限)/.test(text)) return 'limits'
  if (/换限|更换.*积分限|代入.*上下限|新.*上下限/.test(text)) return 'limits'
  if (/凑微分|第一类换元|令\s*\$?u|设\s*\$?u|换元法|(?:dx|dt)\s*=\s*d\(|=\\int\s*e\^u/.test(text)) return 'substitution'
  return kind === 'definite' ? 'definite' : 'direct'
}

function structuralCandidates(statement: string, kind: IntegralGuide['kind'], selected: IntegralMethodId) {
  const candidates = new Set<IntegralMethodId>([selected])
  if (/\\ln|log|x\s*\^|\\sin|\\cos|\\exp|e\^/.test(statement)) candidates.add('parts')
  if (/\\sqrt|√/.test(statement)) candidates.add('trig')
  if (/\\(?:d?frac|tfrac)|\\over|\//.test(statement)) candidates.add('substitution')
  if (kind === 'definite' && /[-+]?\w*\^\{?[2-9]|x\^\{?2|\\sin|\\cos/.test(statement)) candidates.add('symmetry')
  if (kind === 'definite' && /令|设|换元|u\s*=/.test(statement)) candidates.add('limits')
  if (kind === 'definite') candidates.add('definite')
  if (kind === 'indefinite') candidates.add('direct')
  return [...candidates].filter((id) => id !== selected).slice(0, 2)
}

function checkpoint(title: string, prompt: string, correct: SolverOption, wrong: SolverOption[], hints: [string, string]): SolverCheckpoint {
  return { title, prompt, options: [correct, ...wrong], hints }
}

export function buildIntegralGuide(input: {
  area: SolverArea
  statement: string
  steps: string[]
  hints: string[]
}): IntegralGuide | null {
  if (!['indefinite', 'definite', 'integral'].includes(input.area)) return null
  if (!/(?:\\int|∫)/.test(input.statement) && !['indefinite', 'definite'].includes(input.area)) return null
  const kind: IntegralGuide['kind'] = input.area === 'definite' || hasDefiniteLimits(input.statement) ? 'definite' : 'indefinite'
  const material = [input.statement, ...input.steps, ...input.hints].join('\n')
  const selected = detectMethod(material, kind)
  const method = METHODS[selected]
  const alternatives = structuralCandidates(input.statement, kind, selected).map((id) => METHODS[id])
  const candidates = [method, ...alternatives]
  const evidence = [...input.steps, ...input.hints].find((line) => {
    const patterns: Record<IntegralMethodId, RegExp> = {
      improper: /反常积分|无穷区间|发散|瑕点/, partial: /部分分式/, parts: /分部积分|分部法/,
      rationalize: /有理化|共轭|同乘/, trig: /三角换元|万能代换|令.*(?:sin|cos|tan)/,
      symmetry: /奇函数|偶函数|对称|补形|区间再现/, limits: /换限|上下限/, substitution: /凑微分|换元|令.*u|设.*u/,
      direct: /积分公式|逐项/, definite: /牛顿|原函数|上限|下限/,
    }
    return patterns[selected].test(line)
  })
  const methodChoice = checkpoint(
    '选择积分方法',
    '先观察被积式的结构，本题参考推导优先采用哪种方法？',
    { label: method.name, correct: true, why: method.logic },
    alternatives.map((item) => ({
      label: item.name,
      why: `这种方法适用于“${item.when}”本题参考路径未把它作为首选；若采用，需要另行验证其适用条件。`,
    })),
    [method.when, method.formula],
  )
  const basis = checkpoint(
    '说明方法依据',
    `确定使用“${method.name}”后，哪一条逻辑说明它为什么适用？`,
    { label: method.logic, correct: true },
    [{ label: '只要最终答案形式相似，就可以直接套用该方法，不必检查题设条件。', why: '积分方法的选择取决于被积结构、定义域和区间条件，不能只由答案形式反推。' }],
    [method.when, method.formula],
  )
  const resultCheck = kind === 'definite'
    ? checkpoint('核对定积分结果', '得到定积分结果前，哪项检查必不可少？', { label: '检查积分方向和区间。若遇瑕点，检查相应极限；若换元，同时换限。', correct: true },
      [{ label: '交换上下限不会改变定积分的值。', why: '交换上下限会改变积分方向，定积分变号。' }],
      ['先回到原积分区间检查。', '$\\int_a^b f(x)\\,dx=-\\int_b^a f(x)\\,dx$'])
    : checkpoint('核对不定积分结果', '得到原函数后，怎样确认它表示完整的不定积分？', { label: '在每个连通区间上求导核对被积函数，并在各区间分别加任意常数 C。', correct: true },
      [{ label: '只需求导等于被积函数，不必写任意常数。', why: '一个原函数只代表原函数族中的一个成员，不定积分必须包含任意常数。' }],
      ['用求导逆运算检查。', "$\\frac{\\mathrm d}{\\mathrm dx}\\int f(x)\\,\\mathrm dx=f(x)$"])
  return {
    kind, method, candidates, rationale: evidence ?? method.when,
    checkpoints: [methodChoice, basis, resultCheck],
    stepGuidance: stepGuidanceFor(selected),
  }
}

function stepGuidanceFor(methodId: IntegralMethodId): [string, string, string] {
  const checks: Record<IntegralMethodId, string> = {
    direct: '逐项积分后检查幂次、系数和符号。',
    substitution: '同时核对内函数、微分和常数比例；定积分还要核对新的上下限。',
    parts: '逐项核对 u、dv、du、v，特别检查 −∫v du 的符号。',
    partial: '通分后比较分子系数，不能只检查分母。',
    trig: '先限定单调区间，再处理根式绝对值与回代。',
    rationalize: '每次变形都要保持原定义域，不能随意约去可能为零的因子。',
    symmetry: '先确认区间和函数奇偶性，再使用相应结论。',
    limits: '上下限必须随变量一起替换，并保持积分方向。',
    improper: '先写极限，再判断收敛；不能跳过极限直接写有限值。',
    definite: '原函数在上限取值减下限取值，端点条件也要核对。',
  }
  return [`先建立本题的关键关系。${checks[methodId]}`, `沿当前方法完成核心变换。${checks[methodId]}`, `整理并核对最终结果。${checks[methodId]}`]
}

export function integralStepLogic(guide: IntegralGuide, index: number, total: number) {
  return guide.stepGuidance[index === 0 ? 0 : index === total - 1 ? 2 : 1]
}

export function integralMethodIds() {
  return METHOD_ORDER.map((id) => METHODS[id])
}
