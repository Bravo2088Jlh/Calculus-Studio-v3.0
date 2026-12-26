import type { QuizChapterId } from './types'
import { EXAM_TEMPLATES, LEGACY_EXAM_TEMPLATES } from './examTemplates'
import { createTemplateRegistry } from './templateIntegrity'

export interface MathSpec {
  constantSemantics?: readonly number[]
  stem: string
  options: string[]
  reasons: string[]
  explanation: string[]
  evaluate: (option: number, x: number) => number
  target: (x: number) => number
  points?: number[]
  tolerance?: number
}
export interface QuestionTemplate {
  id: string
  version: number
  chapter: QuizChapterId
  topic: string
  keys: string[]
  build: (p: Record<string, number>) => MathSpec
}
function formatted(v: number) {
  const text=Number.isInteger(v) ? String(v) : v.toFixed(6).replace(/0+$/, '').replace(/\.$/, '')
  return text.replace(/e([+-]?\d+)/i,'\\times10^{$1}')
}
function scalar(stem: string, values: number[], explanation: string[], reasons: string[]): MathSpec {
  return {
    stem: stem + '（非整数结果取六位小数。）',
    options: values.map(v => '$' + formatted(v) + '$'),
    explanation: [...explanation, '因此结果为 $' + formatted(values[0]) + '$。'],
    reasons: ['正确。', ...reasons],
    evaluate: i => values[i], target: () => values[0],
  }
}
const limitReasons = ['将比值误写为乘积。', '将系数误作差。', '颠倒分子与分母。']
export const LEGACY_TEMPLATES: QuestionTemplate[] = []
function add(id: string, chapter: QuizChapterId, topic: string, keys: string[],
  build: QuestionTemplate['build']) {
  LEGACY_TEMPLATES.push({ id: id + '-v1', version: 1, chapter, topic, keys, build })
}
add('sequence', 1, '数列极限', ['a','b','c','n'], ({a,b,c,n}) =>
  scalar('求 $\\lim_{k\\to\\infty}\\frac{' + a + 'k^{' + n + '}+' + c + '}{' + b + 'k^{' + n + '}+1}$。',
    [a/b,a*b,a-b,b/a], ['分子分母同除以最高次幂，低阶项趋于零，取最高次项系数之比。'], limitReasons))
add('sine-limit', 1, '无穷小等价替换', ['a','b'], ({a,b}) =>
  scalar('求 $\\lim_{x\\to0}\\frac{\\sin(' + a + 'x)}{' + b + 'x}$。',
    [a/b,a*b,a-b,b/a], ['$\\sin u/u\\to1$，令 $u=' + a + 'x$，提出系数比。'], limitReasons))
add('important-limit', 1, '两个重要极限', ['a','b'], ({a,b}) =>
  scalar('求 $\\ln\\left(\\lim_{x\\to\\infty}(1+\\frac{' + a + '}{x})^{' + b + 'x}\\right)$。',
    [a*b,a+b,a/b,b/a], ['先利用重要极限得到 $e^{' + a*b + '}$，再取自然对数。'],
    ['指数系数应相乘。','换元时系数方向错误。','误取倒数。']))
add('power-limit', 1, '函数极限', ['a','n'], ({a,n}) =>
  scalar('求 $\\lim_{x\\to' + a + '}\\frac{x^{' + n + '}-' + a + '^{' + n + '}}{x-' + a + '}$。',
    [n*a**(n-1),a**(n-1),n*a**n,-n*a**(n-1)],
    ['原式为 $x^{' + n + '}$ 在 $x=' + a + '$ 处的导数，使用幂函数求导公式。'],
    ['遗漏指数系数。','幂次没有减一。','差商符号颠倒。']))
add('definition', 2, '导数定义', ['a','b','c'], ({a,b,c}) =>
  scalar('设 $f(x)=' + a + 'x^2+' + b + 'x$，求 $\\lim_{h\\to0}\\frac{f(' + c + '+h)-f(' + c + ')}{h}$。',
    [2*a*c+b,a*c+b,2*a*c,2*a*c-b], ['原式为 $f\\,\\prime(' + c + ')$。先求导 $f\\,\\prime(x)=' + 2*a + 'x+' + b + '$，再代入。'],
    ['二次项遗漏系数二。','遗漏一次项导数。','一次项符号错误。']))
add('chain', 2, '复合函数求导', ['a','b','n'], ({a,b,n}) =>
  scalar('设 $f(x)=(' + a + 'x^2+' + b + ')^{' + n + '}$，求 $f\\,\\prime(1)$。',
    [2*a*n*(a+b)**(n-1),n*(a+b)**(n-1),2*a*(a+b)**(n-1),2*a*n*(a+b)**n],
    ['由链式法则，$f\\,\\prime(x)=' + 2*a*n + 'x(' + a + 'x^2+' + b + ')^{' + (n-1) + '}$，然后代入 $x=1$。'],
    ['遗漏内层导数。','遗漏外层指数系数。','指数没有减一。']))
add('implicit', 2, '隐函数求导', ['a','b'], ({a,b}) =>
  scalar('在 $x^2+' + a + 'y^2=' + (1+a*b*b) + '$ 的点 $(1,' + b + ')$ 处求 $y\\,\\prime$。',
    [-1/(a*b),1/(a*b),-a/b,-b/a], ['隐函数两边对 $x$ 求导，$2x+' + 2*a + 'yy\\,\\prime=0$。因 $y\\ne0$，解出导数后代入该点。'],
    ['移项遗漏负号。','系数应除而误乘。','混淆自变量与因变量。']))
add('parametric', 2, '参数方程求导', ['a','b','c'], ({a,b,c}) =>
  scalar('曲线 $x=' + a + 't^2,\\ y=' + b + 't^3$，求 $t=' + c + '$ 时的 $dy/dx$。',
    [3*b*c/(2*a),2*a/(3*b*c),3*b*c/a,3*b*c*c/(2*a)],
    ['$dx/dt\\ne0$，使用 $dy/dx=(dy/dt)/(dx/dt)$，约去一个 $t$ 后代入。'],
    ['颠倒了两个导数。','分母遗漏二。','参数幂次约分错误。']))
add('second-derivative', 2, '高阶导数', ['a','b','n'], ({a,b,n}) =>
  scalar('设 $f(x)=' + a + 'x^{' + n + '}+' + b + 'x$，求 $f\\,\\prime\\prime(1)$。',
    [a*n*(n-1),a*n*(n+1),a*n*(n-1)+b,-a*n*(n-1)],
    ['连续求导两次，幂函数系数为 $' + a + '\\cdot' + n + '\\cdot' + (n-1) + '$，一次项二阶导数为零。'],
    ['第二次求导时错误地将指数加一。','一次项求两次导应为零。','多加了负号。']))
add('mvt', 3, '拉格朗日中值定理', ['a','b','c'], ({a,b,c}) =>
  scalar('对 $f(x)=' + a + 'x^2+' + b + 'x$ 在 $[0,' + c + ']$ 使用拉格朗日中值定理，求 $\\xi$。',
    [c/2,c,2*c,-c/2], ['多项式满足闭区间连续、开区间可导。令导数等于割线斜率，$' + 2*a + '\\xi+' + b + '=' + (a*c+b) + '$，解出的点在开区间内。'],
    ['端点不属于开区间。','解方程时系数错误。','所得点不在给定区间。']))
add('lhopital', 3, '洛必达法则', ['a','b'], ({a,b}) =>
  scalar('求 $\\lim_{x\\to0}\\frac{e^{' + a + 'x}-1-' + a + 'x}{' + b + 'x^2}$。',
    [a*a/(2*b),a/b,a*a/b,-a*a/(2*b)], ['原式及求导一次后均为 $0/0$ 型，去心邻域内分母导数非零。使用两次洛必达法则得 $' + a*a + '/' + 2*b + '$。'],
    ['仅处理了一阶项。','分母二阶导数遗漏二。','二阶主项符号错误。']))
add('minimum', 3, '极值与最值', ['a','b','c'], ({a,b,c}) =>
  scalar('求 $f(x)=' + a + '(x-' + b + ')^2+' + c + '$ 在 $\\mathbb R$ 上的最小值。',
    [c,b,-c,c+a], ['二次项系数为正，平方项非负，在 $x=' + b + '$ 时等于零。'],
    ['混淆极小值点与极小值。','常数项符号错误。','平方项尚未取到零。']))
add('inflection', 3, '拐点', ['a','b','c'], ({a,b,c}) =>
  scalar('函数 $f(x)=' + a + '(x-' + b + ')^3+' + c + 'x$ 的拐点横坐标是多少？',
    [b,-b,b+1,0], ['$f\\,\\prime\\prime(x)=' + 6*a + '(x-' + b + ')$ 在其零点两侧变号，凹凸性改变。'],
    ['二阶导零点符号错误。','二阶导零点计算错误。','忽略横向平移。']))
function primitive(stem: string, options: string[], explanation: string[], factors: number[],
  target: MathSpec['target'], reasons: string[]): MathSpec {
  return {stem,options:options.map(s=>'$'+s+'+C$'),explanation,reasons:['正确。',...reasons],
    target,evaluate:(i,x)=>factors[i]*target(x)}
}
add('power-integral', 4, '基本积分公式', ['a','n'], ({a,n}) =>
  primitive('求 $\\int ' + a*n + 'x^{' + (n-1) + '}dx$。',
    [a+'x^{'+n+'}',a*n+'x^{'+n+'}','-'+a+'x^{'+n+'}',a*(n+1)+'x^{'+n+'}'],
    ['幂次加一后除以新指数，系数为 $'+a*n+'/'+n+'='+a+'$。对结果求导可还原被积函数。'],
    [1,n,-1,n+1], x=>a*n*x**(n-1), ['升幂后忘记除以新指数。','积分符号错误。','积分系数计算错误。']))
add('substitution', 4, '第一类换元积分法', ['a','b','n'], ({a,b,n}) => {
  const f='('+a+'x^2+'+b+')^{'+n+'}'
  return primitive('求 $\\int '+2*a*n+'x('+a+'x^2+'+b+')^{'+(n-1)+'}dx$。',
    [f,2*a+f,n+f,'-'+f],
    ['令 $u='+a+'x^2+'+b+'$，$du='+2*a+'x\\,dx$。积分化为 $\\int '+n+'u^{'+(n-1)+'}du=u^{'+n+'}+C$，回代。'],
    [1,2*a,n,-1],x=>2*a*n*x*(a*x*x+b)**(n-1),['重复保留内层导数系数。','积分后漏除以新指数。','换元符号错误。'])
})
add('rational-integral', 4, '有理函数积分', ['a','b'], ({a,b}) => {
  const f='\\ln|'+a+'x+'+b+'|'
  return primitive('在 $x\\ne-'+b+'/'+a+'$ 的任一连通区间上求 $\\int\\frac{'+a+'}{'+a+'x+'+b+'}dx$。',
    [f,a+f,'-'+f,'\\frac{1}{'+a+'}'+f],
    ['令 $u='+a+'x+'+b+'$，$du='+a+'dx$，积分为 $\\ln|u|+C$。在 $u\\ne0$ 的连通区间回代并保留绝对值。'],
    [1,a,-1,1/a], x=>a/(a*x+b),['换元后重复保留系数。','对数积分符号错误。','重复除以内层导数。'])
})
add('trig-substitution', 4, '第二类换元积分法', ['a','b'], ({a,b}) => {
  const f='\\sqrt{x^2+'+b*b+'}'
  return primitive('在 $x>0$ 上求 $\\int\\frac{'+a+'x}{\\sqrt{x^2+'+b*b+'}}dx$。',
    [a+f,'-'+a+f,2*a+f,'\\frac{'+a+'}{'+b+'}'+f],
    ['令 $x='+b+'\\tan t$，取 $0<t<\\pi/2$，于是根式为 $'+b+'\\sec t$，无绝对值歧义。',
      '积分化为 $'+a*b+'\\int\\sec t\\tan t\\,dt='+a*b+'\\sec t+C$。由 $\\sec t=\\sqrt{x^2+'+b*b+'}/'+b+'$ 回代。'],
    [1,-1,2,1/b], x=>a*x/Math.sqrt(x*x+b*b),['三角换元符号错误。','根式求导漏掉二分之一。','回代时多除以参数。'])
})
add('parts', 4, '分部积分法', ['a','b'], ({a,b}) => ({
  stem:'求 $\\int '+a+'xe^{'+b+'x}dx$。',
  options:['\\frac{'+a+'}{'+b*b+'}e^{'+b+'x}('+b+'x-1)',
    '\\frac{'+a+'}{'+b*b+'}e^{'+b+'x}('+b+'x+1)',
    '\\frac{'+a+'}{'+b+'}xe^{'+b+'x}','-'+a+'xe^{'+b+'x}'].map(s=>'$'+s+'+C$'),
  reasons:['正确。','分部积分中减号错误。','遗漏减去余下的积分。','系数及符号错误。'],
  explanation:['取 $u=x$，$dv=e^{'+b+'x}dx$。由 $\\int u\\,dv=uv-\\int v\\,du$，再计算指数函数积分并整理。'],
  target:x=>a*x*Math.exp(b*x),
  evaluate:(i,x)=>[a*x*Math.exp(b*x),a/b*Math.exp(b*x)*(b*x+2),a/b*Math.exp(b*x)*(1+b*x),-a*Math.exp(b*x)*(1+b*x)][i],
}))

export const QUESTION_TEMPLATES = EXAM_TEMPLATES
export const TEMPLATE_BY_ID = createTemplateRegistry<QuestionTemplate>(
  [...LEGACY_TEMPLATES, ...LEGACY_EXAM_TEMPLATES, ...QUESTION_TEMPLATES],
)
