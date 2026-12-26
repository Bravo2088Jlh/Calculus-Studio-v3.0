import { exam, labels, math, powers, signed, small, values } from './examTemplateSupport'

const chain = '复合函数求导', definition = '导数定义', continuity = '函数连续性'
const implicit = '隐函数求导', parametric = '参数方程求导', higher = '高阶导数', differential = '微分及其应用'
const discontinuity = '间断点分类'
const formulas = '求导基本公式'
const add = (id:string, topic:string, level:Parameters<typeof exam>[3], structure:string, domain:Parameters<typeof exam>[5],
  build:Parameters<typeof exam>[6]) => exam(id,2,topic,level,structure,domain,build)
const ab = { a:[2,3,4,5], b:[1,2,3,4] }
const zeroSlopeErrors = ['漏乘内层导数。','对外层求导时符号错误。','把函数值当成导数。']
const chainAtZero = (expression:string, options:number[], expected:()=>number, steps:string[], errors=zeroSlopeErrors) =>
  values(`设 ${math(`f(x)=${expression}`)}，求 $f'(0)$。`, options, expected, steps, errors)
const properties = ['在分界点连续且可导','在分界点连续但不可导','在分界点不连续','在分界点可导但不连续']
export const DERIVATIVE_TEMPLATES = [
  add('derivative-power-sum',formulas,'basic','线性组合与幂函数求导', {a:small,n:powers},({a,n})=>
    values(`设 ${math(`f(x)=${a}x^{${n}}-x+1`)}，求曲线在 $x=1$ 处的切线斜率。`,
      [a*n-1,a*n,a*(n-1)-1,a*n+1],()=>a*n-1,
      ['幂函数求导乘原指数再降幂，线性项求导得到 $-1$，常数项导数为零。'],
      ['漏掉线性项的导数。','降幂后乘的仍是原指数。','线性项的系数为负。'])),
  add('derivative-reciprocal',formulas,'basic','负幂与对数的符号',ab,({a,b})=>
    values(`在 $x>0$ 上设 ${math(`f(x)=${a}/x-${b}\\ln x`)}。求 $f'(1)$。`,
      [-a-b,a-b,-a+b,a+b],()=>-a-b,
      ['将倒数写成 $x^{-1}$，求导带负号。对数项原本带负系数，求导后符号仍为负。'],
      ['负幂求导遗漏负号。','将对数前的负号误改为正。','两项的导数在该点均为负。'])),
  add('derivative-special',formulas,'basic','三角公式和特殊角取值',ab,({a,b})=>
    values(`设 ${math(`f(x)=${a}\\sin x+${b}\\cos x`)}。求 $f'(\\pi/2)$。`,
      [-b,b,a,a+b],()=>-b,
      ['正弦导数是余弦，余弦导数是负正弦。代入 $\\pi/2$ 后只剩后一项。'],
      ['余弦求导漏掉负号。','把正弦和余弦在该角度的取值颠倒。','误把两项的三角函数值都当成一。'])),
  add('derivative-linear-condition',formulas,'intermediate','由切线斜率差反求系数',ab,({a,b})=>
    values(`若曲线 ${math(`y=\\lambda x^2+${a}\\,e^x`)} 在 $x=0$ 与 $x=1$ 处的切线斜率之差为 $${b}+${a}(e-1)$（后一处减前一处），求 $\\lambda$。`,
      [[b,2],b,[-b,2],2*b],()=>b/2,
      [`两处斜率分别为 $${a}$ 与 $2\\lambda+${a}e$。相减并约去相同的指数部分，剩下一次方程。`],
      ['对二次项求导时漏乘二。','相减顺序已经规定。','求参数应除以二。'])),
  add('chain-trig', chain, 'basic', '三角函数的链式法则', ab, ({a,b}) =>
    chainAtZero(`${b}\\sin(${a}x)`,[a*b,b,-a*b,0],()=>b*a,
      [`外层求导得到余弦，内层导数为 $${a}$。在零点余弦值是 $1$。`])),
  add('chain-log', chain, 'basic', '对数复合求导', ab, ({a,b}) =>
    values(`设 ${math(`f(x)=\\ln(${b}+${a}x)`)}，求 $f'(0)$。`,[[a,b],[1,b],[-a,b],0],()=>a/b,
      ['零点附近真数为正。先取真数的倒数，再乘真数的导数。'],zeroSlopeErrors)),
  add('chain-exp', chain, 'intermediate', '指数复合与驻点', ab, ({a,b}) =>
    chainAtZero(`e^{${a}x^2+${b}x}`,[b,1,-b,0],()=>b,
      ['指数在零点为零，指数函数值为 $1$。内层二次项的导数在零点为零，一次项留下斜率。'],
      ['遗漏指数的导数。','内层一次项为正，斜率也为正。','把指数在零点的值当成内层导数。'])),
  add('chain-nested', chain, 'advanced', '对数、指数与正弦逐层求导', ab, ({a,b}) =>
    chainAtZero(`\\ln(1+${a}\\sin(${b}x^2+x))`,[a,1,-a,a*(b+1)],()=>a,
      ['对数真数在零点附近为正。由外到内求导，三个因子在零点依次为 $1$、正弦的外部倍数和最内层在零点的斜率。'],
      ['漏掉正弦项的外部倍数。','正弦在零点的导数为正。','误把最内层二次项系数当成零点斜率的一部分。'])),
  add('chain-product', chain, 'intermediate', '乘积法则与复合求导', ab, ({a,b}) =>
    chainAtZero(`(x+${a})e^{${b === 1 ? '' : b}x}`,[1+a*b,a*b,1,1-a*b],()=>1+b*a,
      ['乘积的两项都求导。零点处指数函数取 $1$，指数项的导数还需乘内层斜率。'],
      ['漏掉线性因子的导数。','漏掉指数因子的导数。','指数导数的符号用反了。'])),
  add('chain-quotient', chain, 'advanced', '商法则与复合求导', ab, ({a,b}) =>
    chainAtZero(`\\frac{e^{${a}x}}{1+\\sin(${b}x)}`,[a-b,a+b,b-a,a],()=>a-b,
      ['分子、分母在零点均为 $1$。使用商法则，分母导数所产生的项带减号。'],
      ['将商的分子误写为加法。','交换了商法则分子中的两个乘积。','忽略了分母也随变量变化。'])),
  add('chain-inverse', chain, 'advanced', '反函数导数与原像', ab, ({a,b}) =>
    values(`设 ${math(`f(x)=${a}x^3+${b+1}x+1`)}，其反函数为 $g$，求 $g'(1)$。`,
      [[1,b+1],b+1,[1,3*a+b+1],[1,a+b+1]],()=>1/(b+1),
      ['原函数导数恒正，且 $f(0)=1$。在原像 $0$ 处求原函数导数，然后取倒数。'],
      ['反函数导数需要对原函数导数取倒数。','把反函数的自变量直接代入原函数导数。','三次项在原像处的导数为零。'])),
  add('chain-parameter', chain, 'intermediate', '从指定斜率反推指数参数', ab, ({a,b}) =>
    values(`设 ${math(`f(x)=${a}e^{\\lambda x}+${b}x`)}，且 ${math(`f'(0)=${a+b}`)}，求 $\\lambda$。`,
      [1,[a+b,a],a,-1],()=>(a+b-b)/a,
      [`链式法则给出 ${math(`f'(0)=${a}\\lambda+${b}`)}。减去一次项斜率，再除以指数项前的系数。`],
      ['没有扣除一次项的斜率。','移项后遗漏除以指数项前的系数。','指数项必须提供正斜率。'])),
  add('definition-two-sided', definition, 'intermediate', '双向差商分拆', {a:small,b:small}, ({a,b}) =>
    values(`已知 ${math(`f'(0)=${b}`)}，求 ${math(`\\lim_{h\\to0}\\frac{f(${a}h)-f(-h)}h`)}。`,
      [(a+1)*b,(a-1)*b,a*b,b],()=>a*b+b,
      ['在分子中加减 $f(0)$，拆成两个差商。第二段的自变量增量为 $-h$，与分子减号抵消。'],
      ['漏掉负向增量的符号。','漏掉负向差商。','遗忘第一个差商的增量系数。'])),
  add('definition-stretch', definition, 'basic', '凑导数定义', ab, ({a,b}) =>
    values(`已知 ${math(`f'(1)=${a}`)}，求 ${math(`\\lim_{x\\to1}\\frac{f(1+${b+1}(x-1))-f(1)}{x-1}`)}。`,
      [a*(b+1),a,[a,b+1],0],()=>a*(b+1),
      ['令 $h$ 为函数自变量的实际增量。分母改成 $h$ 后，需在外面补上增量与原分母的比值。'],
      ['遗漏实际增量系数。','把增量比例颠倒了。','分子分母都趋于零，不能直接代入。'])),
  add('definition-oscillate', definition, 'advanced', '导数存在但不连续的反例', {a:small,b:small}, ({a,b}) =>
    labels(`规定 $f(0)=0$，当 $x\\ne0$ 时 ${math(`f(x)=${a}x^2\\sin(${b}/x)`)}。关于 $x=0$ 的正确结论是？`,
      [`$f'(0)$ 存在，但 $f'$ 在 $0$ 不连续。`,`$f$ 连续但 $f'(0)$ 不存在。`,`$f'(0)$ 存在且 $f'$ 连续。`,`$f$ 在 $0$ 不连续。`],
      [0,1,2,3],()=>0,
      ['零点差商是有界正弦乘 $ax$，故导数为零。对非零点求导还有不带 $x$ 的余弦项，它沿两列趋于零的自变量有不同极限。'],
      ['除以 $x$ 后依然保留一个可夹逼的因子。','乘积求导后内层导数约去了整个 $x^2$。','原函数由 $x^2$ 夹逼到零。'])),
  add('definition-from-limit', definition, 'intermediate', '连续性补全差商信息', ab, ({a,b}) =>
    values(`$f$ 在 $0$ 连续，且 ${math(`\\lim_{x\\to0}\\frac{f(x)-${b}}{e^{${a}x}-1}=1`)}。求 $f'(0)$。`,
      [a,1,-a,[1,a]],()=>a,
      ['分母趋于零且比值有限，所以 $f(x)$ 趋于给定的常数。连续性保证该常数等于 $f(0)$。再乘 $(e^{ax}-1)/x\\to a$。'],
      ['给出的分母不是 $x$。','指数系数为正。','两个比值相乘时不要取倒数。'])),
  add('continuity-value', continuity, 'basic', '补定义与可去间断', {a:signed,b:small}, ({a,b}) =>
    values(`当 $x\\ne0$ 时 ${math(`f(x)=\\frac{e^{${a}x}-1}{x}+${b}`)}。要使 $f$ 在 $0$ 连续，应取何值作为 $f(0)$？`,
      [a+b,b,a+b+1,b-a],()=>b+a,
      ['指数差的一阶主项除以 $x$ 后趋于指数的线性系数，常数另行保留。连续要求补定义等于极限。'],
      ['漏掉了指数差的首项。','不能把指数函数在零点的取值当作差商。','指数差的符号颠倒。'])),
  add('continuity-corner', continuity, 'intermediate', '绝对值尖点与单侧导数', {a:small,b:signed}, ({a,b}) =>
    labels(`设 ${math(`f(x)=${b}+${a}|x|`)}。关于 $x=0$，哪项正确？`,
      [properties[1],properties[0],properties[2],properties[3]],[1,0,2,3],()=>1,
      [`函数值和两侧极限都为 $${b}$。但左右斜率分别为 $${-a}$ 和 $${a}$。`],
      ['左右导数不同。','绝对值函数连续。','可导必连续。'])),
  add('continuity-match', continuity, 'advanced', '函数值与斜率的双匹配', {a:small,b:signed}, ({a,b}) =>
    labels(`设 ${math(`f(x)=\\begin{cases}mx+n,&x<1,\\\\${a}x^2${b>0?'+':''}${b},&x\\ge1.\\end{cases}`)}。若在 $1$ 可导，求 $(m,n)$。`,
      [[2*a,b-a],[a,b],[2*a,a+b],[2*a,b]].map(([m,n])=>math(`(${m},${n})`)),
      [0,1,2,3],()=>0,
      [`先由连续得 $m+n=${a+b}$，再由左右导数相同得 $m=${2*a}$，代回连续条件解 $n$。`],
      ['只配了函数值，斜率不同。','截距应减去斜率。','遗漏了两段在分界点的二次项贡献。'])),
  add('continuity-endpoint', continuity, 'intermediate', '区间端点只检查单侧连续', ab, ({a,b}) =>
    labels(`在 $[${a},${a+b}]$ 上定义 ${math(`f(x)=\\sqrt{x-${a}}`)}。关于左端点哪个结论正确？`,
      ['在左端点连续，因为右极限等于函数值。','在左端点不连续，因为左极限不存在。','在左端点不连续，因为函数值为零。','在左端点不连续，因为右侧斜率无界。'],
      [0,1,2,3],()=>0,['在给定区间中，只能从右侧趋近左端点。根式趋于零，等于左端点函数值。'],
      ['区间左端点只要求右连续。','函数值为零不妨碍连续。','导数无界与函数连续是两个不同判断。'])),
  add('discontinuity-jump', discontinuity, 'intermediate', '有界单侧极限与跳跃间断', ab, ({a,b}) =>
    labels(`在 $x\\ne0$ 时设 ${math(`f(x)=\\frac{x}{|x|}+${a}x+${b}`)}。$x=0$ 属于什么间断点？`,
      ['跳跃间断点','可去间断点','无穷间断点','振荡间断点'],[0,1,2,3],()=>0,
      [`因 $x/|x|$ 在左右两侧分别恒为 $-1$ 和 $1$，左右极限分别为 $${b-1}$ 和 $${b+1}$。有限但不相等。`],
      ['改变一点的定义无法使两个极限相等。','两侧极限都有限。','每侧极限都存在。'])),
  add('discontinuity-removable', discontinuity, 'basic', '约分后补定义', ab, ({a,b}) =>
    labels(`令 ${math(`f(x)=(x^2-${a*a})/(x-${a})`)}（$x\\ne${a}$），并定义 $f(${a})=${-b}$。分界点属哪类间断点？`,
      ['可去间断点','跳跃间断点','无穷间断点','振荡间断点'],[0,1,2,3],()=>0,
      [`约分后 $f(x)=x+${a}$，两侧极限相同且等于 $${2*a}$，与函数在该点另行定义的值不同。`],
      ['左右极限没有跳变。','约去因子后极限有限。','邻近函数是一条直线。'])),
  add('discontinuity-pole', discontinuity, 'basic', '极点与单侧无界', ab, ({a,b}) =>
    labels(`判断 ${math(`f(x)=\\frac{${b}}{x-${a}}`)} 在 $x=${a}$ 的间断类型。`,
      ['无穷间断点','跳跃间断点','可去间断点','振荡间断点'],[0,1,2,3],()=>0,
      ['分子为正的非零常数。点的左侧趋于负无穷，右侧趋于正无穷。'],
      ['跳跃间断要求两侧极限都有限。','不存在可用于补定义的有限极限。','此处无界来自分母趋零。'])),
  add('discontinuity-oscillation', discontinuity, 'advanced', '有界振荡的第二类间断', ab, ({a,b}) =>
    labels(`定义 ${math(`f(x)=${b}\\cos(1/(x-${a}))`)}（$x\\ne${a}$）。点 $${a}$ 的间断类型是？`,
      ['振荡间断点','无穷间断点','跳跃间断点','可去间断点'],[0,1,2,3],()=>0,
      ['从右侧选两列点，使余弦自变量分别为偶数倍和奇数倍的 $\\pi$。两列趋向同一点却给出不同函数值，故右极限不存在。'],
      ['余弦有界。','跳跃间断的两侧极限应各自存在。','重新定义单点值不能消除邻域振荡。'])),
  add('implicit-tangent',implicit,'basic','隐式切线斜率',ab,({a,b})=>
    values(`求椭圆 ${math(`x^2+${a}y^2=${b*b+a}`)} 在 ${math(`(${b},1)`)} 处的切线斜率。`,
      [[-b,a],[b,a],-b,[-a,b]],()=>-2*b/(2*a),
      ['两边对 $x$ 求导，保留 $y^2$ 的链式因子 $y\\,\\prime$，再代入切点。'],
      ['把移项的负号漏掉。','遗漏椭圆中 $y^2$ 的系数。','把斜率比值颠倒。'])),
  add('implicit-exponential',implicit,'intermediate','乘积隐式求导',ab,({a,b})=>
    values(`曲线 ${math(`ye^{${a}x}+x=${b}`)} 在 ${math(`(0,${b})`)} 附近确定 $y=y(x)$，求 $y'(0)$。`,
      [-a*b-1,-a*b,-1,a*b-1],()=>-(1+a*b),
      ['两边求导，$ye^{ax}$ 产生两个乘积项。零点处指数为 $1$，再将余项移到等号右侧。'],
      ['忘记一次项 $x$ 的导数。','漏掉指数项的导数。','指数导数项移项后应为负。'])),
  add('implicit-second',implicit,'advanced','二次隐式求导',ab,({a,b})=>
    values(`曲线 ${math(`${a}x^2+y^2=${b*b}`)} 的上半支确定 $y(x)$，求 $y''(0)$。`,
      [[-a,b],[a,b],0,[-2*a,b]],()=>-2*a/(2*b),
      ['由 $ax+yy\\,\\prime=0$ 知 $y\\,\\prime(0)=0$。再次求导得 $a+(y\\,\\prime)^2+yy\\,\\prime\\prime=0$。用上半支的 $y(0)>0$。'],
      ['漏掉移项负号。','一阶导数为零时二阶导数仍可非零。','两侧原方程的一阶导数都含因子 $2$。'])),
  add('implicit-calibrate',implicit,'intermediate','用隐式斜率反求系数',ab,({a,b})=>
    values(`曲线 ${math(`\\lambda x+y^2=${b*b}`)} 在 ${math(`(0,${b})`)} 处斜率为 $${-a}$，求 $\\lambda$。`,
      [2*a*b,a*b,-2*a*b,a],()=>2*b*a,
      ['求导得 $\\lambda+2yy\\,\\prime=0$。代入切点的纵坐标和给定斜率。'],
      ['求导 $y^2$ 时遗漏了 $2$。','不应保留斜率的负号。','斜率还需乘 $2y$。'])),
  add('parametric-first',parametric,'basic','参数曲线斜率',ab,({a,b})=>
    values(`参数曲线 ${math(`x=${a}t,\\ y=${b}t^2`)} 在 $t=1$ 处的斜率是多少？`,
      [[2*b,a],[b,a],[-2*b,a],2*b],()=>2*b/a,
      ['分别对参数求导，再用纵坐标导数除以非零的横坐标导数。'],
      ['二次项求导漏掉了 $2$。','横坐标导数为正。','漏除横坐标导数。'])),
  add('parametric-second',parametric,'advanced','参数曲线的二阶导数',ab,({a,b})=>
    values(`参数曲线 ${math(`x=${a}t,\\ y=${b}t^3`)}，求 $t=1$ 时的 $d^2y/dx^2$。`,
      [[6*b,a*a],[6*b,a],[3*b,a*a],0],()=>6*b/a/a,
      ['先算 $dy/dx=3bt^2/a$。再对参数求导，仍需除以 $dx/dt=a$。'],
      ['第二次求导仍要除横坐标导数。','求导 $t^2$ 时遗漏了 $2$。','一阶导数随参数变化。'])),
  add('parametric-vertical',parametric,'intermediate','参数速度与竖直切线',ab,({a,b})=>
    labels(`参数曲线 ${math(`x=${a}t^2+${b},\\ y=${a}t`)} 在 $t=0$ 处的切线是哪条？`,
      [`x=${b}`,'y=0','x=0',`y=${b}`].map(math),[0,1,2,3],()=>0,
      [`切点为 $(${b},0)$。切向量的横分量为零、纵分量非零，故为通过切点的竖直线。`],
      ['横速度为零时切线竖直。','切线必须通过切点。','把横坐标当成了纵坐标。'])),
  add('parametric-normal',parametric,'intermediate','消去参数后求法线',ab,({a,b})=>
    values(`参数曲线 ${math(`x=${a}t+${b},\\ y=e^t`)} 在点 $(${b},1)$ 处的法线斜率是多少？`,
      [-a,[1,a],a,[-1,a]],()=>-a,
      ['切点对应 $t=0$，切线斜率为 $1/a$。法线垂直于切线，取斜率的负倒数。'],
      ['这是切线斜率。','漏取负号。','只改变符号，没有取倒数。'])),
  add('higher-cycle',higher,'basic','三角函数导数循环', {a:small,b:[5,9,13,17]},({a,b})=>
    values(`令 ${math(`f(x)=${a}\\sin x`)}，求 $f^{(${b})}(0)$。`,
      [a,-a,0,b*a],()=>a*Math.sin(b*Math.PI/2),
      ['正弦求导每四次回到自身。给定阶数除以四余一，相当于一次求导。'],
      ['负余弦对应余三。','正弦值与所需的余弦值混淆。','导数的阶数不会变成乘法系数。'])),
  add('higher-leibniz',higher,'advanced','莱布尼茨公式只留一项', {a:[2,3,4],n:[3,4,5,6]},({a,n})=>
    values(`设 ${math(`f(x)=${a}x^2 e^x`)}，求 $f^{(${n})}(0)$。`,
      [a*n*(n-1),a*n*(n-1)/2,a*n,0],()=>2*a*(n*(n-1)/2),
      ['零点处多项式因子只有二阶导数非零，莱布尼茨公式只保留二阶导数组合项。组合数乘以 $2a$ 即所求。'],
      ['漏乘多项式二阶导数中的 $2$。','使用了一阶导数组合系数。','原多项式在零点为零，二阶导数却非零。'])),
  add('higher-log',higher,'intermediate','对数高阶导数与符号', {a:small,n:[3,5]},({a,n})=>{
    const factorial=n===3?2:24
    return values(`设 ${math(`f(x)=${a}\\ln(1+x)`)}，求 $f^{(${n})}(0)$。`,
      [a*factorial,-a*factorial,a*factorial*n,a],()=>a*factorial,
      ['反复求导得到符号 $(-1)^{n-1}$ 和系数 $(n-1)!$。零点处分母为 $1$，奇数阶导数为正。'],
      ['符号应使用 $(-1)^{n-1}$。','将 $(n-1)!$ 错记为 $n!$。','只保留了原函数外部系数。'])
  }),
  add('higher-rational',higher,'intermediate','有理函数高阶求导', {a:[2,3,4,5],n:[2,3,4]},({a,n})=>{
    const factorial=n===2?2:n===3?6:24
    return values(`设 ${math(`f(x)=\\frac{${a}}{1-x}`)}，求 $f^{(${n})}(0)$。`,
      [a*factorial,-a*factorial,a*factorial/n,a*factorial*n],()=>a*factorial,
      ['$1-x$ 的内层负号与负指数求导的符号抵消。每求导一次分母次数增加一，系数得到 $n!$。'],
      ['内层负号也要计入。','少乘最后一次求导的系数。','多乘了一次阶数。'])
  }),
  add('diff-affine',differential,'basic','微分的线性主部',ab,({a,b})=>
    labels(`设 ${math(`y=${a}x^2+${b}x`)}，求 $x=1$ 时的 $dy$。`,
      [2*a+b,a+b,2*a,b].map(v=>math(`${v}\\,dx`)),[2*a+b,a+b,2*a,b],()=>2*a+b,
      ['按 $dy=f\\,\\prime(x)dx$。先求两项导数，再把 $x=1$ 代入系数。'],
      ['把原函数值当成了斜率。','漏掉一次项。','漏掉二次项。'])),
  add('diff-sqrt',differential,'intermediate','根式线性近似', {a:[2,3,4,5],b:[1,2,3]},({a,b})=>
    values(`在 $x=${a*a}$ 处用线性近似估计 ${math(`\\sqrt{${a*a}+${b}/10}`)}。若近似写成 $${a}+k\\cdot ${b}/10$，求 $k$。`,
      [[1,2*a],[1,a],[-1,2*a],0],()=>1/(2*a),
      ['函数初值为根值，导数是该根值的两倍的倒数。线性近似中，增量前的系数就是该点导数。'],
      ['根式求导漏掉因子 $1/2$。','自变量增加时根值增加。','只保留了线性近似的常数项。'])),
  add('diff-relative',differential,'intermediate','幂函数的相对微分', {a:small,n:powers},({a,n})=>
    labels(`设 ${math(`y=${a}x^{${n}},\\ x>0`)}。相对微分 $dy/y$ 是 $dx/x$ 的多少倍？`,
      [n,n-1,1,a*n].map(v=>math(String(v))),[n,n-1,1,a*n],()=>n,
      ['先用幂函数求导，再除回原函数。常系数约去，幂次相减后留下 $1/x$。'],
      ['相除时幂次变化不改变乘法系数。','遗漏幂函数导数的指数系数。','原系数会被 $y$ 约去。'])),
  add('diff-composite',differential,'advanced','复合变化率与微分传递',ab,({a,b})=>
    values(`设 ${math(`r=${a}+${b}t`)}，圆面积 $A=\\pi r^2$。在 $t=0$ 处，$dA$ 是 $\\pi\\,dt$ 的多少倍？`,
      [2*a*b,a*b,2*a,a*b*2+b],()=>2*a*b,
      ['先求 $dA=2\\pi r\\,dr$，再代入半径的微分和初始半径。'],
      ['平方求导缺少因子 $2$。','漏乘半径关于时间的斜率。','将微分误认为还需加上半径的斜率。'])),
]
