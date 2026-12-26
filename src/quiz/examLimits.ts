import { exam, fraction, labels, math, powers, shift, signed, small, term, values } from './examTemplateSupport'
import type { Pair } from './examTemplateSupport'

const f = fraction
const domain = '函数定义域与值域', parity = '函数的基本性质', limit = '函数极限'
const equivalents = '无穷小等价替换', sequences = '数列极限', keyLimits = '两个重要极限'
const existence = '极限存在准则'
const add = (id: string, topic: string, difficulty: 'basic'|'intermediate'|'advanced', structure: string,
  parameters: Parameters<typeof exam>[5], build: Parameters<typeof exam>[6]) =>
  exam(id, 1, topic, difficulty, structure, parameters, build)
const intervalEnds = { a:signed, b:small }

export const LIMIT_TEMPLATES = [
  add('domain-log-root', domain, 'intermediate', '内层根式与外层对数', intervalEnds, ({a,b}) => {
    const r = a+b
    return labels(`求 ${math(`\\ln(${b}-\\sqrt{${shift('x',-a)}})`)} 的定义域。`,
      [`[${a},${a+b*b})`,`(${a},${a+b*b})`,`[${a},${r})`,`[${a},${a+b*b}]`].map(math),
      [0,1,2,3], () => 0,
      [`根式要求 ${math(`x\\ge ${a}`)}。对数真数要求 ${math(`\\sqrt{${shift('x',-a)}}<${b}`)}，两边非负，平方得 ${math(`x<${a+b*b}`)}。取两项条件的交集。`],
      ['根号内可以等于零。','平方时漏平方右边。','对数真数不能等于零。'])
  }),
  add('domain-rational-root', domain, 'basic', '分母根式与二次符号', intervalEnds, ({a,b}) => {
    const r=a+b
    return labels(`求 ${math(`\\frac{1}{\\sqrt{(${shift('x',-a)})(${shift('x',-r)})}}`)} 的定义域。`,
      [`(-\\infty,${a})\\cup(${r},+\\infty)`,`(${a},${r})`,`(-\\infty,${a}]\\cup[${r},+\\infty)`,`(${r},+\\infty)`].map(math),
      [0,1,2,3], () => 0,
      ['分母内的根式必须严格为正。二次式开口向上，在两根外侧为正。'],
      ['把二次式正负区间颠倒了。','端点使分母为零。','两个因子同为负时乘积也为正。'])
  }),
  add('domain-arcsin', domain, 'basic', '反三角函数取值限制', intervalEnds, ({a,b}) =>
    labels(`求 ${math(`\\arcsin\\frac{${shift('x',-a)}}{${b}}`)} 的定义域。`,
      [`[${a-b},${a+b}]`,`(${a-b},${a+b})`,`[${a},${a+b}]`,`[${a-b},${a}]`].map(math),
      [0,1,2,3], () => 0, ['反正弦的自变量在闭区间 $[-1,1]$ 内。把双边不等式同时乘以正数，再平移。'],
      ['反正弦允许取两个端点。','遗漏负自变量。','遗漏正自变量。'])),
  add('domain-log-quotient', domain, 'intermediate', '有理式真数符号表', intervalEnds, ({a,b}) => {
    const r=a+b
    return labels(`求 ${math(`\\ln\\frac{${shift('x',-a)}}{${shift('x',-r)}}`)} 的定义域。`,
      [`(-\\infty,${a})\\cup(${r},+\\infty)`,`(${a},${r})`,`[${a},${r})`,`(${r},+\\infty)`].map(math),
      [0,1,2,3], () => 0, ['对数要求分式严格为正。分子与分母须同号，并排除各自的零点。'],
      ['两根之间分子分母异号。','真数不能为零，且区间内分式为负。','分子分母同时为负也满足条件。'])
  }),
  add('parity-centered-log', parity, 'intermediate', '对数互逆对称', {a:small,b:signed}, ({a,b}) =>
    labels(`设 ${math(`f(x)=\\ln\\frac{${a}+x}{${a}-x}${shift('',b)}`.replace('+-','-'))}。函数图像关于哪个点中心对称？`,
      [`(0,${b})`,`(${b},0)`,`(0,${-b})`,'(0,0)'].map(math), [0,1,2,3], () => 0,
      [`定义域 ${math(`(-${a},${a})`)} 关于原点对称。令 $x$ 变为 $-x$，分式变成倒数，所以 ${math(`f(x)+f(-x)=${2*b}`)}。`],
      ['纵向平移不改变中心的横坐标。','纵向平移方向弄反。','原对数部分为奇函数，添上非零常数后中心上移或下移。'])),
  add('parity-exponential', parity, 'basic', '指数与倒数配对', {a:small,b:small}, ({a,b}) =>
    labels(`设 ${math(`f(x)=e^{${a}x}+e^{-${a}x}-${b}`)}，判断其奇偶性。`,
      ['偶函数','奇函数','既奇又偶','非奇非偶'], [0,1,2,3], () => 0,
      ['代入 $-x$ 时两个指数项互换，常数项不变，故 $f(-x)=f(x)$。函数并非恒为零。'],
      ['指数换号后应重新比较整个和。','定义域对称且既奇又偶的函数必须恒为零。','指数两项组成偶函数，常数项也是偶函数。'])),
  add('parity-restricted-domain', parity, 'basic', '定义域对称性', {a:[2,3],b:small}, ({a,b}) =>
    labels(`设 ${math(`f(x)=\\frac{x^{${a%2?3:2}}}{${shift('x',-b)}}`)}，判断其奇偶性。`,
      ['非奇非偶','偶函数','奇函数','既奇又偶'], [0,1,2,3], () => 0,
      [`定义域只排除了 ${math(`x=${b}`)}，却包含 ${math(`x=${-b}`)}，因此关于原点不对称。`],
      ['奇偶性首先要求定义域对称。','不能只看分子幂次。','既奇又偶也要求定义域对称。'])),
  add('parity-period', parity, 'intermediate', '周期公倍数', {a:[1,2,3],b:[2,3,4,5]}, ({a,b}) =>
    labels(`已知 ${math(`f(x)=${a}\\sin(${b}x)+\\cos(${2*b}x)`)}，求最小正周期。`,
      ([[2,b],[1,b],[4,b],[1,2*b]] as Pair[]).map(v=>math((f(v)==='1'?'':f(v))+'\\pi')), [2/b,1/b,4/b,1/(2*b)], () => 2/b,
      ['代入 $f(x+T)=f(x)$ 并使用和角公式。比较频率为 $b$ 的正弦、余弦系数，必须有 $bT$ 为 $2\\pi$ 的整数倍，其中 $b$ 是正弦自变量中 $x$ 的系数。最小正值也使频率为 $2b$ 的一项复原。'],
      ['取了高频项的最小周期，低频项变号。','公倍数不一定是最小正周期。','将高频项的周期又除以二。'])),
  add('limit-factor', limit, 'basic', '多项式因式分解', {a:signed,b:small}, ({a,b}) =>
    values(`求 ${math(`\\lim_{x\\to ${a}}\\frac{x^2-${a*a}+${b}(${shift('x',-a)})}{${shift('x',-a)}}`)}。`,
      [2*a+b,a+b,b,-2*a+b], () => a+a+b,
      [`利用平方差分解，约去 ${math(shift('x',-a))} 后得到 ${math(shift('x',a+b))}，再取极限。`],
      ['平方差约去后还有一个常数项。','分子中平方差项也贡献极限。','平方差分解后保留的常数为原极限点。'])),
  add('limit-radical', limit, 'basic', '根式有理化', {a:[2,3,4,5],b:small}, ({a,b}) =>
    values(`求 ${math(`\\lim_{x\\to0}\\frac{\\sqrt{${a*a}+${b}x}-${a}}{x}`)}。`,
      [[b,2*a],[b,a],[-b,2*a],[1,2*a]], () => b / (a+a),
      ['乘以分子的共轭式并约去 $x$。分母中的两个根值都趋于同一个正数。'],
      ['分母漏加了一个根值。','平方差的次序弄反。','漏掉根号内一次项系数。'])),
  add('limit-double-radical', limit, 'advanced', '双端有理化与消去', {a:[2,3,4],b:[2,3,4,5],c:signed}, ({a,b,c}) =>
    values(`求 ${math(`\\lim_{x\\to0}\\frac{\\sqrt{${a*a}+${b}x}-\\sqrt{${a*a}+x}}{\\sqrt{${b*b}+${term(c,'x')}}-${b}}`)}。`,
      [[b*(b-1),a*c],[b*b,a*c],[-b*(b-1),a*c],[b-1,c]], () => ((b-1)/(2*a))/(c/(2*b)),
      ['分子和分母分别乘共轭。约去公共的 $x$ 后，原分子对应的共轭和趋于 $2a$，原分母对应的共轭和趋于 $2b$，其中 $a,b$ 是题中的正根值。'],
      ['分子有理化后是两个一次项系数之差。','平方差的顺序弄反。','两个共轭和的极限一般不同。'])),
  add('limit-cancellation', limit, 'advanced', '根式二阶消去', {a:[2,3,4],b:small}, ({a,b}) =>
    values(`求 ${math(`\\lim_{x\\to0}\\frac{\\sqrt{1+${2*a}x}-1-${a}x}{${b}x^2}`)}。`,
      [[-a*a,2*b],[a*a,2*b],[-a*a,b],0], () => -Math.pow(a,2)/b/2,
      ['以 $1+ax$ 为整体乘共轭，分子化为 $-a^2x^2$。约去 $x^2$ 后，共轭和趋于 $2$。'],
      ['展开平方时漏掉负号。','忽略了有理化后的共轭和。','一阶项相消后必须保留二阶项。'])),
  add('equiv-sine-product', equivalents, 'basic', '三角乘积比阶', {a:small,b:small}, ({a,b}) =>
    values(`求 ${math(`\\lim_{x\\to0}\\frac{x\\sin(${a}x)}{1-\\cos(${b}x)}`)}。`,
      [[2*a,b*b],[a,b*b],[2*a,b],[-2*a,b*b]], () => (a/(b*b))*2,
      ['用 $\\sin u\\sim u$ 与 $1-\\cos u=2\\sin^2(u/2)$，比较分子分母的二阶系数。'],
      ['余弦差缺少二分之一。','余弦的自变量系数需要平方。','$1-\\cos u$ 的首项为正。'])),
  add('equiv-log-composition', equivalents, 'intermediate', '对数复合等价替换', {a:small,b:small}, ({a,b}) =>
    values(`求 ${math(`\\lim_{x\\to0}\\frac{\\ln(1+${a}x^2)}{(\\arctan(${b}x))^2}`)}。`,
      [[a,b*b],[a,b],[a*a,b*b],[-a,b*b]], () => a / b / b,
      ['先用 $\\ln(1+u)\\sim u$，再用 $\\arctan v\\sim v$。分母整个等价式都须平方。'],
      ['分母系数漏平方。','误将对数内的系数也平方了。','两项的二阶主系数均为正。'])),
  add('equiv-order', equivalents, 'intermediate', '首个非零项与阶数比较', {a:small,n:powers}, ({a,n}) =>
    values(`设 ${math(`u=1-\\cos(${a}x^{${n}})`)}。当 $x\\to0$ 时，$u$ 是 $x$ 的几阶无穷小？`,
      [2*n,n,n+1,2*n+1], () => n+n,
      ['用半角公式可知 $1-\\cos t\\sim t^2/2$。代入内层幂函数后，指数翻倍且首项系数非零。'],
      ['将余弦差误用成一阶等价。','复合幂次应相乘。','误把首个非零项推迟一阶。'])),
  add('equiv-coefficient', equivalents, 'advanced', '泰勒主部反求参数', {a:[2,3,4,5],b:signed}, ({a,b}) =>
    values(`当 $x\\to0$ 时，若 ${math(`\\ln(1+${a}x)-${a}x+\\lambda x^2\\sim ${b}x^2`)}，求 $\\lambda$。`,
      [[2*b+a*a,2],[2*b-a*a,2],b,b+a*a], () => b+(a*a)/2,
      ['对数展开至二阶，线性项抵消，剩下的二阶系数为 $\\lambda-a^2/2$，其中 $a$ 为对数内的线性系数。令它等于右侧系数。'],
      ['移项符号错误。','丢掉对数展开的二阶项。','二阶系数遗漏 $1/2$。'])),
  add('important-sine-shift', keyLimits, 'basic', '平移后正弦重要极限', {a:signed,b:small}, ({a,b}) =>
    values(`求 ${math(`\\lim_{x\\to ${a}}\\frac{\\sin(${b}(${shift('x',-a)}))}{${shift('x',-a)}}`)}。`,
      [b,1,[1,b],0], () => b,
      ['令 $t$ 等于正弦括号中的整个自变量，则 $t\\to0$。写成 $b\\sin t/t$ 后应用第一个重要极限。'],
      ['把不同的分母当成了同一自变量。','提出系数的方向颠倒。','直接代入出现的是未定式。'])),
  add('important-exp-power', keyLimits, 'intermediate', '指数乘积与第二重要极限', {a:[1,2,3],b:[2,3,4,5]}, ({a,b}) =>
    labels(`求 ${math(`\\lim_{n\\to\\infty}\\left(1+\\frac{${a}}{n}\\right)^{${b}n}`)}。`,
      ([a*b,a+b,[a,b],-a*b] as (number|Pair)[]).map(v=>math(`e^{${f(v)}}`)),
      [a*b,a+b,a/b,-a*b], () => a*b,
      ['底数对数与 $a/n$ 等价，乘上指数 $bn$ 后极限是 $ab$，再取指数。'],
      ['两个系数相乘。','把指数系数误放在分母。','底数从 $1$ 上方趋近，所得指数为正。'])),
  add('important-exp-rate', keyLimits, 'advanced', '第二重要极限的收敛速度', {a:[1,2,3],b:[1,2,3,4]}, ({a,b}) =>
    values(`求 ${math(`\\lim_{n\\to\\infty}n\\left[${b}n\\ln\\left(1+\\frac{${a}}{n}\\right)-${a*b}\\right]`)}。`,
      [[-a*a*b,2],[a*a*b,2],0,-a*a*b], () => -b*a*a/2,
      ['将对数展开至二阶。一阶项乘指数尺度后抵消括号中的常数，外层的 $n$ 正好消去剩余的 $1/n$。'],
      ['对数二阶主项为负。','只保留了一阶等价。','遗漏对数二阶展开的二分之一。'])),
  add('important-sine-ratio', keyLimits, 'intermediate', '双正弦重要极限', {a:small,b:small}, ({a,b}) =>
    values(`求 ${math(`\\lim_{x\\to0}\\frac{\\sin(${a}x)}{\\sin(${b}x)}`)}。`,
      [[a,b],[b,a],1,a*b], () => a/b,
      ['分子、分母分别除以各自的自变量，两部分趋于 $1$，留下系数之比。'],
      ['把比值写成了倒数。','两个自变量的系数不能忽略。','比值中两个系数相除。'])),
  add('sequence-telescope', sequences, 'intermediate', '裂项与望远镜求和', {a:small,b:signed}, ({a,b}) => {
    const k=a+3, c=b+4
    return values(`求 ${math(`\\lim_{n\\to\\infty}\\sum_{j=1}^{n}\\frac{${k}}{(j+${c})(j+${c+1})}`)}。`,
      [[k,c+1],[k,c],[k,c+2],0], () => k/(c+1),
      ['先写成相邻两个倒数的差，相加后只剩首项和末项。末项趋于零，首项对应 $j=1$。'],
      ['把下标误从零开始。','保留了第二个分母而非第一个。','中间项抵消不影响首项。'])
  }),
  add('sequence-squeeze', sequences, 'basic', '有界振荡与夹逼', {a:small,b:small}, ({a,b}) =>
    values(`求 ${math(`\\lim_{n\\to\\infty}\\frac{${a}n+${b}\\sin n}{n+${b}}`)}。`,
      [a,b,a+b,0], () => a,
      ['分子、分母同除以 $n$。由 $|\\sin n|\\le1$ 可将振荡项夹逼到零。'],
      ['常数除以 $n$ 后趋于零。','振荡项不贡献常数。','分子线性项除以 $n$ 后仍为非零常数。'])),
  add('sequence-recurrence', sequences, 'advanced', '线性递推与不动点', {a:small,b:small}, ({a,b}) =>
    values(`数列满足 ${math(`x_1=${a+b+1},\\ x_{n+1}=\\frac{x_n+${a}}2`)}，求极限。`,
      [a,[a,2],a+b+1,0], () => a,
      ['先解不动点方程，再将不动点从递推式两边减去。误差每次减半，故极限存在并等于不动点。'],
      ['分子里还有未知极限本身。','初值与不动点不同。','只有误差趋于零。'])),
  add('sequence-ratio-factor', sequences, 'intermediate', '相邻项之比与几何上界', {a:[1,2],b:small}, ({a,b}) =>
    labels(`设 ${math(`u_n=\\frac{${b}\\,${a===1?'':a+'^n'} n!}{(n+1)^n}`)}。下列哪条推理能说明 $u_n\\to0$？`,
      ['相邻项之比趋于小于 $1$ 的正常数，可用等比数列作上界。',
       '数列每项为正即可推出极限为零。','分母趋于无穷大即可推出极限为零。','相邻项之比有极限，原数列必收敛。'],
      [1,2,3,4], () => (a/Math.E < 1 ? 1 : 4),
      [`相邻项之比为 ${math(`${a}\\left(\\frac{n+1}{n+2}\\right)^{n+1}`)}，趋于 ${math(`${a}/e<1`)}。取这个极限与 $1$ 之间的常数，即得几何上界。`],
      ['常数正数列就是反例。','分子也增长，需要比较相对增长。','比值大于 $1$ 时可发散。'])),
  add('existence-abs', existence, 'basic', '绝对值的左右极限', intervalEnds, ({a,b}) =>
    labels(`求 ${math(`\\lim_{x\\to ${a}}\\frac{${b}|${shift('x',-a)}|}{${shift('x',-a)}}`)}。`,
      ['不存在',math(String(b)),math(String(-b)),math('0')], [0,b,-b,1], () => 0,
      [`左右极限分别为 ${math(String(-b))} 与 ${math(String(b))}。有限双侧极限存在要求两侧相同。`],
      ['只计算了右极限。','只计算了左极限。','双侧极限不能拿左右极限平均。'])),
  add('existence-piecewise', existence, 'intermediate', '分段极限匹配参数', {a:signed,b:small,c:signed}, ({a,b,c}) =>
    values(`设 ${math(`f(x)=\\begin{cases}\\lambda+${term(c,'x')},&x<${a},\\\\x^2+${b},&x\\ge ${a}.\\end{cases}`.replace(/\+-/g,'-'))}。若 $f$ 在分界点的极限存在，求 $\\lambda$。`,
      [a*a+b-c*a,a*a+b,c*a-(a*a+b),a*a+b+c*a], () => a*(a-c)+b,
      ['左侧趋于 $\\lambda+ca$，右侧趋于 $a^2+b$。令两者相等，其中 $a$ 是分界点，$c$ 是左段的斜率。'],
      ['漏去左段一次项。','移项方向反了。','左段一次项移项后符号应反转。'])),
  add('existence-oscillation', existence, 'intermediate', '振荡子列与极限不存在', {a:small,b:signed}, ({a,b}) =>
    labels(`设 ${math(`f(x)=${shift(`\\sin(${a}/x)`,b)}`)}，判断 $x\\to0$ 时的极限。`,
      ['不存在',math(String(b)),math(String(b+1)),math(String(b-1))], [0,1,2,3], () => 0,
      ['可分别取两列正数，使正弦的角度为 $2n\\pi+\\pi/2$ 和 $2n\\pi+3\\pi/2$。两列都趋于零，函数值却相差 $2$。'],
      ['有界振荡不等于趋于零。','只取了达到最大值的一列。','只取了达到最小值的一列。'])),
  add('existence-removable', existence, 'advanced', '分子消去与有限极限', {a:signed,b:small}, ({a,b}) =>
    values(`若 ${math(`\\lim_{x\\to ${a}}\\frac{x^2+\\lambda x+${b}}{${shift('x',-a)}}`)} 为有限值，求 $\\lambda$。`,
      [[-a*a-b,a],[a*a+b,a],[-b,a],-a], () => -a-b/a,
      ['分母趋于零而极限有限，分子必在分界点为零。解出参数后，分子可因式分解，约去对应因子，因此条件也充分。'],
      ['移项后应取负号。','漏掉二次项。','漏掉常数项。'])),
  add('inverse-exp', '复合函数与反函数', 'basic', '指数反解与值域', {a:small,b:signed}, ({a,b}) =>
    labels(`设 ${math(`f(x)=e^{${a}x}${shift('',b)}`)}，求反函数 $g$。`,
      [`\\frac1{${a}}\\ln(${shift('x',-b)})`,`${a}\\ln(${shift('x',-b)})`,`\\frac1{${a}}\\ln(${shift('x',b)})`,`\\frac1{${a}}\\ln(${shift('x',-b)})-${a}`].map(math),
      [0,1,2,3],()=>0,
      [`先从 $y$ 中减去平移量，取对数，再除以指数系数。反函数定义域为 ${math(`x>${b}`)}。`],
      ['取对数后还要除以指数系数。','纵向平移需要用反向操作抵消。','指数系数是乘法，反解时不能用减法。'])),
  add('inverse-restricted', '复合函数与反函数', 'intermediate', '二次函数限制区间选根', intervalEnds, ({a,b}) =>
    labels(`令 ${math(`f(x)=(${shift('x',-a)})^2+${b},\\quad x\\le ${a}`)}，求其反函数。`,
      [`${a}-\\sqrt{x-${b}}`,`${a}+\\sqrt{x-${b}}`,`${-a}-\\sqrt{x-${b}}`,`${a}-\\sqrt{x+${b}}`].map(math),
      [0,1,2,3],()=>0,
      ['对二次项开根时必须读取给定区间。原自变量减去平移中心后非正，取负根，再恢复平移。'],
      ['正根落在另一支上。','恢复水平平移时符号错误。','先从函数值中减去纵向平移量。'])),
  add('composition-order', '复合函数与反函数', 'basic', '复合次序与代入', {a:small,b:small}, ({a,b}) =>
    values(`设 ${math(`f(x)=x^2+${a},\\quad g(x)=${b}x+1`)}，求 $(g\\circ f)(0)$。`,
      [a*b+1,1+a,a*b,b],()=>b*a+1,
      [`先把 $0$ 代入内层 $f$，得到 $${a}$，再把这个值代入外层的一次函数。`],
      ['先代入了外层，相当于求另一种复合次序。','漏掉外层常数。','内层在零点的值并非 $1$。'])),
  add('inverse-mobius', '复合函数与反函数', 'advanced', '分式反解与排除值', {a:[2,3,4],b:[2,3,4,5]}, ({a,b}) =>
    labels(`设 ${math(`f(x)=${a}+\\frac{${b}}{x-1},\\quad x\\ne 1`)}，求 $f^{-1}$ 的表达式和定义域。`,
      [`1+\\frac{${b}}{x-${a}},\\ x\\ne${a}`,`1+\\frac{${b}}{x-${a}},\\ x\\ne1`,
       `1-\\frac{${b}}{x-${a}},\\ x\\ne${a}`,`1+\\frac{${a}}{x-${b}},\\ x\\ne${b}`].map(math),
      [0,1,2,3],()=>0,
      ['先找原函数值域。倒数项从不为零，故排除纵向平移值 $a$。从 $y-a=b/(x-1)$ 解出 $x$，再交换变量。'],
      ['反函数的定义域是原函数的值域。','取倒数后符号不变。','分子原系数和原函数排除值不能交换。'])),
]
