import { exam, fraction, labels, math, powers, primitives, shift, small, term } from './examTemplateSupport'
import type { Pair } from './examTemplateSupport'

const basic = '基本积分公式', sub = '第一类换元积分法', radical = '第二类换元积分法'
const rational = '有理函数积分', parts = '分部积分法', trig = '三角函数积分'
const methods = '积分方法选择'
const primitiveTopic = '原函数与不定积分'
const irrational = '简单无理函数积分'
const add = (id:string, topic:string, level:Parameters<typeof exam>[3], structure:string, domain:Parameters<typeof exam>[5],
  build:Parameters<typeof exam>[6]) => exam(id,4,topic,level,structure,domain,build)
const ab = { a:[2,3,4,5], b:[2,3,4,5] }
const integral = (expression:string, domain='') => `${domain}求 ${math(`\\int ${expression}\\,dx`)}。`
const scaled = (stem:string, expression:string, antiderivative:(x:number)=>number, target:(x:number)=>number,
  steps:string[], multipliers:Pair[]= [[2,1],[-1,1],[1,2]],
  errors = ['系数多乘了二。','积分符号错误。','系数少乘了二。'], points?:number[]) =>
  primitives(stem,[expression,...multipliers.map(k=>fraction(k)+'\\left('+expression+'\\right)')],
    (i,x)=>i===0?antiderivative(x):multipliers[i-1][0]/multipliers[i-1][1]*antiderivative(x),target,steps,errors,points)

export const INTEGRAL_TEMPLATES = [
  add('int-primitive-initial',primitiveTopic,'basic','由初值确定积分常数',ab,({a,b})=>
    labels(`已知 $F'(x)=${2*a}x$ 且 $F(1)=${b}$，求 $F(0)$。`,
      [b-a,b,a-b,b-2*a].map(v=>math(String(v))),[b-a,b,a-b,b-2*a],()=>b-a,
      ['记题设中 $x$ 的系数为 $2a$，积分得 $F(x)=ax^2+C$。代入初值解出常数，零点的函数值即该常数。'],
      ['初值在 $x=1$，不能直接作为常数。','移项方向颠倒。','积分时应除以新指数。'])),
  add('int-primitive-difference',primitiveTopic,'basic','相同导数推出常数差',ab,({a,b})=>
    labels(`在同一个区间上，$F'(x)=G'(x)$，且 $F(0)=${a}$、$G(0)=-${b}$。在该区间内 $F(x)-G(x)$ 是多少？`,
      [a+b,a-b,-a-b,0].map(v=>math(String(v))),[a+b,a-b,-a-b,0],()=>a+b,
      ['差函数的导数处处为零，由中值定理知差函数为常数。代入已知的共同自变量即可确定差值。'],
      ['减去负数应变为加法。','颠倒了差函数中的先后次序。','导数相同允许相差一个非零常数。'])),
  add('int-primitive-interval',primitiveTopic,'intermediate','不同连通区间的积分常数',ab,({a,b})=>
    labels(`设 ${math(`F'(x)=\\frac{${a}}{x-${b}},\\ x\\ne ${b}`)}。在其定义域上写全体原函数，积分常数应如何设置？`,
      ['极点两侧可各有一个独立常数。','两侧常数必须相同。','只允许右侧加常数。','左侧的原函数不含对数。'],
      [0,1,2,3],()=>0,
      ['极点把定义域分成两个区间。在每个区间上原函数可相差常数，但中值定理无法跨越无定义点，因此两个常数可独立。'],
      ['同一个常数只描述了原函数族的一个子集。','左侧同样可以整体平移。','左侧可用绝对值写对数原函数。'])),
  add('int-primitive-functional',primitiveTopic,'advanced','从复合原函数条件恢复被积函数',ab,({a,b})=>
    labels(`已知 $F$ 可导且 ${math(`F(${a}x+${b})=x^2+1`)}。哪一个是 $F'(t)$？`,
      [`${fraction([2,a*a])}(t-${b})`,`${fraction([2,a])}(t-${b})`,
       `${fraction([2,a*a])}(t+${b})`,`2(t-${b})`].map(math),
      [0,1,2,3],()=>0,
      ['先对等式两边求导，左边需乘以内层斜率。再令 $t=ax+b$，将右边的 $x$ 换成 $(t-b)/a$。'],
      ['求导和换回原变量各带来一个 $1/a$。','反解平移时应减去常数。','遗漏缩放对导数的影响。'])),
  add('int-sum',basic,'basic','线性拆分幂与指数',ab,({a,b})=>
    primitives(integral(`${2*a}x+${b}e^x`),
      [`${a}x^2+${b}e^x`,`${2*a}x^2+${b}e^x`,`${a}x^2-${b}e^x`,`${a}x^2+${b}xe^x`],
      (i,x)=>[a*x*x+b*Math.exp(x),2*a*x*x+b*Math.exp(x),a*x*x-b*Math.exp(x),a*x*x+b*x*Math.exp(x)][i],
      x=>2*a*x+b*Math.exp(x),
      ['用积分线性性分开。一次幂升到二次并除以二；自然指数积分保持原式。'],
      ['升幂后忘记除以新指数。','自然指数积分没有负号。','指数函数的原函数不需要乘 $x$。'])),
  add('int-log-power',basic,'basic','对数与负幂积分辨析',ab,({a,b})=>
    primitives(integral(`\\frac{${a}}x+\\frac{${b}}{x^2}`,'在 $x>0$ 上，'),
      [`${a}\\ln x-\\frac{${b}}x`,`${a}\\ln x+\\frac{${b}}x`,`${a}\\ln x+${b}\\ln x`,`${a}x-\\frac{${b}}x`],
      (i,x)=>[a*Math.log(x)-b/x,a*Math.log(x)+b/x,(a+b)*Math.log(x),a*x-b/x][i],x=>a/x+b/(x*x),
      ['$x^{-1}$ 使用对数公式，$x^{-2}$ 使用幂积分公式，原函数为 $-x^{-1}$。'],
      ['负幂积分需除以 $-1$。','仅 $x^{-1}$ 积分为对数。','第一项也需要积分。'])),
  add('int-completed-square',basic,'intermediate','配平方调用反正切公式',ab,({a,b})=>{
    const u=shift('x',-a), p=`\\arctan\\frac{${u}}{${b}}`
    return primitives(integral(`\\frac{${b}}{x^2-${2*a}x+${a*a+b*b}}`),
      [p,`${b}${p}`,`-${p}`,`\\arctan(${u})`],
      (i,x)=>[Math.atan((x-a)/b),b*Math.atan((x-a)/b),-Math.atan((x-a)/b),Math.atan(x-a)][i],
      x=>b/((x-a)**2+b*b),
      [`分母配方为 ${math(`(${u})^2+${b*b}`)}。缩放后使用 $\\int du/(1+u^2)=\\arctan u+C$。`],
      ['换元后分子系数已约去。','反正切的导数为正。','忽略了完成平方后的尺度。'])
  }),
  add('int-rewrite-root',basic,'intermediate','先拆分根式幂', {a:small,n:powers},({a,n})=>
    primitives(integral(`\\frac{x^{${n}}+${a}}{\\sqrt{x}}`,'在 $x>0$ 上，'),
      [`${fraction([2,2*n+1])}x^{${fraction([2*n+1,2])}}+${2*a}\\sqrt{x}`,`x^{${fraction([2*n+1,2])}}+${2*a}\\sqrt{x}`,
       `${fraction([2,2*n+1])}x^{${fraction([2*n+1,2])}}+${a}\\sqrt{x}`,`${fraction([2,2*n+1])}x^{${fraction([2*n+1,2])}}-${2*a}\\sqrt{x}`],
      (i,x)=>[2/(2*n+1)*x**(n+.5)+2*a*Math.sqrt(x),x**(n+.5)+2*a*Math.sqrt(x),
        2/(2*n+1)*x**(n+.5)+a*Math.sqrt(x),2/(2*n+1)*x**(n+.5)-2*a*Math.sqrt(x)][i],
      x=>(x**n+a)/Math.sqrt(x),
      ['先除开分子两项，得到 $x^{n-1/2}$ 和常数乘 $x^{-1/2}$。逐项将指数加一，然后除以新指数。'],
      ['第一项漏除以新指数。','第二项应乘以二。','第二项积分的系数仍为正。'])),
  add('int-sub-log',sub,'basic','对数导数凑微分',ab,({a,b})=>
    scaled(integral(`\\frac{2x+${a}}{x^2+${a}x+${b}}`,'在分母为正的任一连通区间上，'),
      `\\ln(x^2+${a}x+${b})`,x=>Math.log(x*x+a*x+b),x=>(2*x+a)/(x*x+a*x+b),
      ['将整个分母记为 $u$。分子恰为 $du/dx$，故直接积 $1/u$。'])),
  add('int-sub-trig',sub,'basic','三角复合凑微分',ab,({a,b})=>
    scaled(integral(`${2*a}\\sin(${b}x)\\cos(${b}x)`),
      `${fraction([a,b])}\\sin^2(${b}x)`,x=>a/b*Math.sin(b*x)**2,x=>2*a*Math.sin(b*x)*Math.cos(b*x),
      ['令 $u$ 为正弦。余弦与内层系数组成 $du$，余下积分为常数乘 $u^2/2$。'])),
  add('int-sub-exponential',sub,'intermediate','指数换元后约分',ab,({a,b})=>
    primitives(integral(`\\frac{${a}e^{2x}}{e^x+${b}}`),
      [`${a}e^x-${a*b}\\ln(e^x+${b})`,`${a}e^x+${a*b}\\ln(e^x+${b})`,`${a}\\ln(e^x+${b})`,`${a}e^x`],
      (i,x)=>[a*Math.exp(x)-a*b*Math.log(Math.exp(x)+b),a*Math.exp(x)+a*b*Math.log(Math.exp(x)+b),
        a*Math.log(Math.exp(x)+b),a*Math.exp(x)][i],
      x=>a*Math.exp(2*x)/(Math.exp(x)+b),
      ['令 $u=e^x$。换元后分式为 $au/(u+b)$，将其拆成常数和一个倒数，分别积分再回代。'],
      ['拆分时 $u=(u+b)-b$。','微分只能替换一个 $e^x$，还有一个 $u$ 留在分子。','分式拆分后仍需保留余项。'])),
  add('int-sub-double',sub,'advanced','根式换元与有理式拆分',ab,({a,b})=>
    primitives(integral(`\\frac{${a}\\sqrt{x}}{\\sqrt{x}+${b}}`,'在 $x>0$ 上，'),
      [`${a}x-${2*a*b}\\sqrt{x}+${2*a*b*b}\\ln(\\sqrt{x}+${b})`,`${a}x-${2*a*b}\\sqrt{x}`,
       `${a}x-${2*a*b}\\sqrt{x}-${2*a*b*b}\\ln(\\sqrt{x}+${b})`,`${2*a}\\sqrt{x}-${2*a*b}\\ln(\\sqrt{x}+${b})`],
      (i,x)=>{const u=Math.sqrt(x),log=Math.log(u+b), base=a*x-2*a*b*u;return [base+2*a*b*b*log,base,base-2*a*b*b*log,2*a*u-2*a*b*log][i]},
      x=>a*Math.sqrt(x)/(Math.sqrt(x)+b),
      ['令 $u=\\sqrt{x}$，则 $dx=2u\\,du$。换元得到 $2au^2/(u+b)$，用除法分解为 $2a[u-b+b^2/(u+b)]$，再积分回代。'],
      ['遗漏长除法的余项。','余数为正的 $b^2$。','换元后漏乘 $dx$ 中的 $u$。'])),
  add('int-radical-circle',radical,'basic','反正弦的三角代换',ab,({a,b})=>
    scaled(integral(`\\frac{${a}}{\\sqrt{${b*b}-x^2}}`,`在 $|x|<${b}$ 上，`),
      `${a}\\arcsin(x/${b})`,x=>a*Math.asin(x/b),x=>a/Math.sqrt(b*b-x*x),
      ['令 $x=b\\sin t$，取 $-\\pi/2<t<\\pi/2$，因而 $\\cos t>0$。根式与微分中的余弦约去，积出 $t$ 再回代。'])),
  add('int-radical-hyperbola',radical,'intermediate','正切代换与正割积分',ab,({a,b})=>
    primitives(integral(`\\frac{${a}}{\\sqrt{x^2+${b*b}}}`),
      [`${a}\\ln(x+\\sqrt{x^2+${b*b}})`,`-${a}\\ln(x+\\sqrt{x^2+${b*b}})`,`${a}\\arctan(x/${b})`,`${a}\\sqrt{x^2+${b*b}}`],
      (i,x)=>{const r=Math.hypot(x,b),log=Math.log(x+r);return [a*log,-a*log,a*Math.atan(x/b),a*r][i]},
      x=>a/Math.hypot(x,b),
      ['令 $x=b\\tan t$ 且 $-\\pi/2<t<\\pi/2$，正割为正。所得积分是常数乘 $\\int\\sec t\\,dt$。回代时 $x+\\sqrt{x^2+b^2}>0$，因子 $1/b$ 在对数中只产生常数。'],
      ['正割积分的对数项不带负号。','这是二次式倒数的原函数，分母没有正确的根号。','根式求导会额外出现分子 $x$。'],[-.5,.4,1])),
  add('int-radical-power',radical,'advanced','正切代换与正弦回代',ab,({a,b})=>
    primitives(integral(`\\frac{${a*b*b}}{(x^2+${b*b})^{3/2}}`),
      [`\\frac{${a}x}{\\sqrt{x^2+${b*b}}}`,`\\frac{${a*b}x}{\\sqrt{x^2+${b*b}}}`,`\\frac{${-a}x}{\\sqrt{x^2+${b*b}}}`,`${a}\\arctan(x/${b})`],
      (i,x)=>[a*x/Math.hypot(x,b),a*b*x/Math.hypot(x,b),-a*x/Math.hypot(x,b),a*Math.atan(x/b)][i],
      x=>a*b*b/Math.hypot(x,b)**3,
      ['取 $x=b\\tan t$ 且 $\\cos t>0$。代换后积分为 $\\int a\\cos t\\,dt$。令三角形两直角边为 $x$（有向）和 $b$，得到 $\\sin t=x/\\sqrt{x^2+b^2}$。'],
      ['尺度因子已在代换中约去。','余弦积分得到正弦。','被积式不是二次式的倒数。'])),
  add('int-radical-euler',radical,'intermediate','根式整体代换与回代', {a:[2,3,4], b:small},({a,b})=>
    primitives(integral(`\\frac{${a}x}{1+\\sqrt{x^2+${b*b}}}`),
      [`${a}\\sqrt{x^2+${b*b}}-${a}\\ln(1+\\sqrt{x^2+${b*b}})`,`${a}\\sqrt{x^2+${b*b}}`,
       `${a}\\sqrt{x^2+${b*b}}+${a}\\ln(1+\\sqrt{x^2+${b*b}})`,`${a}\\ln(1+\\sqrt{x^2+${b*b}})`],
      (i,x)=>{const u=Math.hypot(x,b), l=Math.log(1+u);return [a*(u-l),a*u,a*(u+l),a*l][i]},
      x=>a*x/(1+Math.hypot(x,b)),
      ['令 $u=\\sqrt{x^2+b^2}>0$，用 $x\\,dx=u\\,du$，将 $u/(1+u)$ 拆为 $1-1/(1+u)$。等式可通过直接求导在 $x=0$ 一并验证。'],
      ['拆分时遗漏了对数项。','余项应为负。','换元后分子还有 $u$。'])),
  add('int-parts-log',parts,'basic','对数乘一的分部积分',ab,({a,b})=>
    primitives(integral(`${a}\\ln(${b}x)`,'在 $x>0$ 上，'),
      [`${a}x\\ln(${b}x)-${a}x`,`${a}x\\ln(${b}x)+${a}x`,`${a}x\\ln(${b}x)`,`${a}\\ln(${b}x)-${a}x`],
      (i,x)=>[a*x*Math.log(b*x)-a*x,a*x*Math.log(b*x)+a*x,a*x*Math.log(b*x),a*Math.log(b*x)-a*x][i],
      x=>a*Math.log(b*x),
      ['对数为 $u$，取 $dv=dx$。$v\\,du=x\\cdot dx/x=dx$，再按分部积分公式相减。'],
      ['分部积分是减去余积分。','漏算余积分。','边界乘积应包含 $v=x$。'])),
  add('int-parts-trig',parts,'intermediate','一次式与正弦分部积分',ab,({a,b})=>
    primitives(integral(`(x+${a})\\sin(${b}x)`),
      [`-\\frac{x+${a}}{${b}}\\cos(${b}x)+\\frac{\\sin(${b}x)}{${b*b}}`,`-\\frac{x+${a}}{${b}}\\cos(${b}x)-\\frac{\\sin(${b}x)}{${b*b}}`,
       `-\\frac{x+${a}}{${b}}\\cos(${b}x)`,`-(x+${a})\\cos(${b}x)+\\frac{\\sin(${b}x)}{${b}}`],
      (i,x)=>{const u=-(x+a)*Math.cos(b*x)/b,v=Math.sin(b*x)/(b*b);return [u+v,u-v,u,b*(u+v)][i]},
      x=>(x+a)*Math.sin(b*x),
      ['一次式求导变为 $1$，正弦积分得到负余弦。减去余积分时，余积分中的负号转为正号。两次三角积分都要除以内层系数。'],
      ['余积分的负号没有抵消。','遗漏了余积分。','遗漏正弦积分的内层系数。'])),
  add('int-parts-twice',parts,'advanced','两次分部积分降幂', {a:[2,3,4],b:[1,2,3,4]},({a,b})=>
    primitives(integral(`${a}x^2e^x+${b}e^x`),
      [`e^x(${a}x^2-${2*a}x+${2*a+b})`,`e^x(${a}x^2+${2*a}x+${2*a+b})`,
       `e^x(${a}x^2-${2*a}x+${b})`,`e^x(${a}x^2-${a}x+${a+b})`],
      (i,x)=>Math.exp(x)*[a*x*x-2*a*x+2*a+b,a*x*x+2*a*x+2*a+b,a*x*x-2*a*x+b,a*x*x-a*x+a+b][i],
      x=>(a*x*x+b)*Math.exp(x),
      ['先分离可直接积分的常数倍指数项。二次项连续分部两次，多项式依次降为一次和常数。整理得 $e^x$ 乘一个二次多项式。'],
      ['第一次减去余积分时用成了加号。','第二次分部积分的常数项丢失。','二次项求导遗漏因子二。'])),
  add('int-parts-cycle',parts,'advanced','循环分部并解原积分', {a:[2,3,4],b:[1,2,3]},({a,b})=>{
    const d=1+b*b, s=`\\sin(${b}x)`, c=`\\cos(${b}x)`
    return primitives(integral(`${a}e^x${c}`),
      [`${fraction([a,d])}e^x(${c}+${term(b,s)})`,`${fraction([a,d])}e^x(${c}-${term(b,s)})`,`${a}e^x(${c}+${term(b,s)})`,`${a}e^x${c}`],
      (i,x)=>{const sin=Math.sin(b*x),cos=Math.cos(b*x);return a*Math.exp(x)*[(cos+b*sin)/d,(cos-b*sin)/d,cos+b*sin,cos][i]},
      x=>a*Math.exp(x)*Math.cos(b*x),
      ['以 $e^x$ 的原函数保持不变为线索，连续分部两次。第二次余积分出现原积分的负倍数。将其移到等式左边，系数变为 $1+b^2$，最后除以该系数。'],
      ['正弦项来自余弦导数的负号与分部公式减号。','将原积分移项后漏除了系数。','指数与三角因子均随 $x$ 变化。'])
  }),
  add('int-rational-linear',rational,'intermediate','不同一次因子的部分分式', {a:small,b:[1,2,3,4]},({a,b})=>
    primitives(integral(`\\frac{${a*b}}{x(x+${b})}`,`在排除两个极点的任一连通区间上，`),
      [`${a}\\ln\\left|\\frac{x}{x+${b}}\\right|`,`${a}\\ln|x(x+${b})|`,`${-a}\\ln\\left|\\frac{x}{x+${b}}\\right|`,`${a}\\ln|x|`],
      (i,x)=>{const l=Math.log(Math.abs(x)),r=Math.log(Math.abs(x+b));return [a*(l-r),a*(l+r),a*(r-l),a*l][i]},
      x=>a*b/(x*(x+b)),
      ['通分可将分式拆为 $a/x-a/(x+b)$。两个对数相减可合为对数比值，保留绝对值和各连通区间上的积分常数。'],
      ['通分时第二个分式应取负号。','两个一次因子的顺序反了。','只保留了一个部分分式。'],[-b-1,-b/2,.7])),
  add('int-rational-improper',rational,'advanced','假分式先除法再积分',ab,({a,b})=>
    primitives(integral(`\\frac{x^2+${b}}{x+${a}}`,`在排除极点的任一连通区间上，`),
      [`\\frac{x^2}{2}-${a}x+${a*a+b}\\ln|x+${a}|`,`\\frac{x^2}{2}-${a}x+${b}\\ln|x+${a}|`,
       `\\frac{x^2}{2}+${a}x+${a*a+b}\\ln|x+${a}|`,`\\frac{x^2}{2}-${a}x`],
      (i,x)=>{const base=x*x/2-a*x, l=Math.log(Math.abs(x+a));return [base+(a*a+b)*l,base+b*l,base+2*a*x+(a*a+b)*l,base][i]},
      x=>(x*x+b)/(x+a),
      ['分子次数不低于分母，先长除。商为 $x-a$，余数为 $a^2+b$。再对商和余项分别积分。'],
      ['余数还包含乘回分母产生的 $a^2$。','长除法的商里常数项为负。','有限余数不等于零。'],[-a-1,.4,1.4])),
  add('int-rational-repeated',rational,'intermediate','重因子的两种积分公式',ab,({a,b})=>
    primitives(integral(`\\frac{${a}(x+${b})+1}{(x+${b})^2}`,'在排除极点的任一连通区间上，'),
      [`${a}\\ln|x+${b}|-\\frac1{x+${b}}`,`${a}\\ln|x+${b}|+\\frac1{x+${b}}`,`${a}\\ln|x+${b}|`,`-\\frac{${a}+1}{x+${b}}`],
      (i,x)=>{const u=x+b,l=a*Math.log(Math.abs(u));return [l-1/u,l+1/u,l,-(a+1)/u][i]},
      x=>(a*(x+b)+1)/(x+b)**2,
      ['拆成 $a/(x+b)$ 与 $1/(x+b)^2$。前一项用对数积分，后一项用幂积分。'],
      ['负二次幂积分后带负号。','漏掉重因子的二次项。','拆分后两个分母次数不同。'],[-b-1,.4,1.4])),
  add('int-rational-quadratic',rational,'advanced','二次分母拆导数与余项',ab,({a,b})=>
    primitives(integral(`\\frac{${2*a}x+${b}}{x^2+${b*b}}`),
      [`${a}\\ln(x^2+${b*b})+\\arctan(x/${b})`,`${a}\\ln(x^2+${b*b})-\\arctan(x/${b})`,
       `${a}\\ln(x^2+${b*b})`,`${a}\\ln(x^2+${b*b})+\\arctan x`],
      (i,x)=>{const l=a*Math.log(x*x+b*b);return [l+Math.atan(x/b),l-Math.atan(x/b),l,l+Math.atan(x)][i]},
      x=>(2*a*x+b)/(x*x+b*b),
      ['线性项是分母导数的倍数，生成对数；常数项的分母配成 $1+(x/b)^2$，生成反正切。'],
      ['常数项积分为正系数反正切。','只处理了分母导数部分。','反正切内层忘了缩放。'])),
  add('int-trig-half-angle',trig,'basic','平方降幂',ab,({a,b})=>
    primitives(integral(`${2*a}\\cos^2(${b}x)`),
      [`${a}x+${fraction([a,2*b])}\\sin(${2*b}x)`,`${a}x-${fraction([a,2*b])}\\sin(${2*b}x)`,
       `${a}x+${a}\\sin(${2*b}x)`,`${fraction([a,2*b])}\\sin(${2*b}x)`],
      (i,x)=>{const s=Math.sin(2*b*x);return [a*x+a*s/(2*b),a*x-a*s/(2*b),a*x+a*s,a*s/(2*b)][i]},
      x=>2*a*Math.cos(b*x)**2,
      ['用 $2\\cos^2 u=1+\\cos(2u)$ 降幂。积分余弦时还要除以双角中的系数。'],
      ['余弦平方公式中二倍角项为正。','漏除双角频率。','降幂后还含常数项。'])),
  add('int-trig-odd-power',trig,'intermediate','奇次正弦拆因子换元', {a:small,b:[1,2,3,4]},({a,b})=>
    primitives(integral(`${a}\\sin^3(${b}x)`),
      [`${fraction([a,3*b])}\\cos^3(${b}x)-${fraction([a,b])}\\cos(${b}x)`,`${fraction([a,b])}\\cos(${b}x)-${fraction([a,3*b])}\\cos^3(${b}x)`,
       `-${fraction([a,b])}\\cos(${b}x)`,`${fraction([a,b])}\\cos^3(${b}x)-${fraction([a,b])}\\cos(${b}x)`],
      (i,x)=>{const c=Math.cos(b*x), v=a*c/b;return [v*(c*c/3-1),v*(1-c*c/3),-v,v*(c*c-1)][i]},
      x=>a*Math.sin(b*x)**3,
      ['保留一个正弦作微分，将余下的平方写成 $1-\\cos^2$。以余弦为新变量，记得微分的负号并逐项积分。'],
      ['余弦的微分带负号。','留下了线性项但遗漏三次项。','三次项漏除以三。'])),
  add('int-trig-product',trig,'intermediate','积化和差', {a:[2,3,4],b:[1,2,3]},({a,b})=>
    primitives(integral(`${2*a}\\sin(${b+2}x)\\cos(${b}x)`),
      [`-${fraction([a,2*b+2])}\\cos(${2*b+2}x)-${fraction([a,2])}\\cos(2x)`,`-${fraction([a,2*b+2])}\\cos(${2*b+2}x)+${fraction([a,2])}\\cos(2x)`,
       `-${fraction([a,2*b+2])}\\cos(${2*b+2}x)`,`${fraction([a,2*b+2])}\\cos(${2*b+2}x)+${fraction([a,2])}\\cos(2x)`],
      (i,x)=>{const u=a*Math.cos((2*b+2)*x)/(2*b+2),v=a*Math.cos(2*x)/2;return [-u-v,-u+v,-u,u+v][i]},
      x=>2*a*Math.sin((b+2)*x)*Math.cos(b*x),
      ['积化和差得到频率为和与差的两个正弦，符号都为正。分别积分并除以相应频率。'],
      ['按正弦乘余弦公式，差频项也带正号。','不能舍掉差频项。','正弦的原函数带负号。'])),
  add('int-trig-recurrence',trig,'advanced','递推系数由分部积分确定', {a:[1,2,3,4],n:[3,4,5,6,7,8]},({a,n})=>
    labels(`记 $I_k$ 为 ${math(`\\sin^k(${a===1?'':a}x)`)} 的一个原函数。将 $I_{${n}}$ 对应的积分分部降幂后，所得递推公式中 $I_{${n-2}}$ 的系数是多少？`,
      [[n-1,n],[1,n],[n,n-1],[-(n-1),n]].map(v=>math(fraction(v as [number,number]))),
      [(n-1)/n,1/n,n/(n-1),-(n-1)/n],()=>1-1/n,
      ['保留一个正弦作 $dv$，对其余因子求导。将所得余弦平方换为 $1-\\sin^2$。移项得到 $nI_n$ 等于一个边界项加 $(n-1)I_{n-2}$，等式在忽略积分常数的意义下成立。'],
      ['求导 $\\sin^{n-1}$ 后还要保留 $n-1$。','移项后应除以 $n$。','平方的常数项贡献正系数。'])),
  add('int-method-exponential',methods,'basic','换元时保留微分系数',ab,({a,b})=>
    labels(`对 ${math(`\\int ${a}xe^{${b}x^2}\\,dx`)} 令 $u=x^2$，换元后的积分是？`,
      ([ [a,2], a, 2*a, [a,2*b] ] as (number|Pair)[]).map(v=>math(`${(fraction(v)==='1'?'':fraction(v))}\\int e^{${b}u}\\,du`)),
      [a/2,a,2*a,a/(2*b)],()=>a/2,
      ['微分为 $du=2x\\,dx$。被积式中的 $x\\,dx$ 用 $du/2$ 替换；指数系数在这一步保持不变。'],
      ['换元时漏除了微分中的二。','微分中的二应该除过去。','此时还没有对新的指数函数积分。'])),
  add('int-method-log',methods,'intermediate','选分部因子令积分降阶',ab,({a,b})=>
    labels(`在 $x>0$ 上积分 ${math(`\\int x^{${a}}\\ln(${b}x)\\,dx`)}。若要求 $dv$ 可直接用幂函数积分公式求出 $v$，且余积分为非零的幂函数积分，应如何选择 $u$？`,
      [`u=\\ln(${b}x)`,`u=x^{${a}}`,`u=x^{${a}}\\ln(${b}x)`,`u=1`].map(math),
      [0,1,2,3],()=>0,
      ['对数求导后变为 $1/x$，而幂函数作为 $dv$ 容易积分。两者相乘只剩幂函数。'],
      ['对数留在 $dv$ 中，求 $v$ 本身就需要分部积分。','对整个乘积求导后仍带有对数项。','把整个被积式放入 $dv$，求 $v$ 就是原问题。'])),
  add('int-method-long-division',methods,'intermediate','比较分子分母次数后选预处理',ab,({a,b})=>
    labels(`计算 ${math(`\\int\\frac{x^2+${a}}{x+${b}}\\,dx`)}。若准备将它分解为多项式与真分式之和，第一步应做什么？`,
      ['用多项式除法将分子除以分母。','直接把整个分式写成常数除以一次式。','仅保留分子最高次项做积分。','将分母看成不可约二次式。'],
      [0,1,2,3],()=>0,
      ['二次分子除以一次分母，会得到一次商和常数余数。拆分后两部分分别采用幂函数和对数积分公式。'],
      ['假分式还含一次多项式。','求原函数不能省略低次项。','分母的一次因子已经给出。'])),
  add('int-method-radical',methods,'advanced','根式代换区间与绝对值判断',ab,({a,b})=>
    labels(`在 $x<-${b}$ 上计算 ${math(`\\int\\frac{${a}}{\\sqrt{x^2-${b*b}}}\\,dx`)}，令 ${math(`x=-${b}\\sec t,\\quad 0<t<\\pi/2`)}。变换后的被积式是？`,
      [`-${a}\\sec t\\,dt`,`${a}\\sec t\\,dt`,`-${a}\\tan t\\,dt`,`-${a}\\cos t\\,dt`].map(math),
      [-1,1,2,3],()=>-1,
      ['角度范围保证正切为正，根式化为 $b\\tan t$。由负号代换可得 $dx=-b\\sec t\\tan t\\,dt$，约掉两个公因子。'],
      ['负半轴代换的微分带负号。','被约去了正切，留下正割。','正割在分子中，不能误换成其倒数。'])),
  add('int-irrational-linear',irrational,'basic','线性根式整体积分',ab,({a,b})=>
    primitives(integral(`\\frac{${a}}{\\sqrt{${b}x+1}}`,`在 $x>-1/${b}$ 上，`),
      [`${fraction([2*a,b])}\\sqrt{${b}x+1}`,`${fraction([a,b])}\\sqrt{${b}x+1}`,
       `${2*a}\\sqrt{${b}x+1}`,`-${fraction([2*a,b])}\\sqrt{${b}x+1}`],
      (i,x)=>[2*a/b,a/b,2*a,-2*a/b][i]*Math.sqrt(b*x+1),x=>a/Math.sqrt(b*x+1),
      ['令 $u=bx+1$，积 $u^{-1/2}$ 得 $2\\sqrt u$。换元时还需要除以线性内层的斜率。'],
      ['负二分之一幂的积分系数是二。','忘记将 $dx$ 换为 $du/b$。','积分与求导都可核对符号。'])),
  add('int-irrational-rationalize',irrational,'intermediate','根式作变量后部分分式', {a:small,b:[2,3]},({a,b})=>
    primitives(integral(`\\frac{${a}}{\\sqrt{x}+${b}}`,'在 $x>0$ 上，'),
      [`${2*a}\\sqrt{x}-${2*a*b}\\ln(\\sqrt{x}+${b})`,`${2*a}\\sqrt{x}+${2*a*b}\\ln(\\sqrt{x}+${b})`,
       `${a}\\ln(\\sqrt{x}+${b})`,`${2*a}\\sqrt{x}`],
      (i,x)=>{const u=Math.sqrt(x),v=2*a*b*Math.log(u+b);return [2*a*u-v,2*a*u+v,a*Math.log(u+b),2*a*u][i]},
      x=>a/(Math.sqrt(x)+b),
      ['先令 $u=\\sqrt{x}$，$dx=2u\\,du$。将 $u$ 表成 $(u+b)-b$，积分后再换回根式。'],
      ['除法的余项为负。','换元后分子多出 $2u$。','分子拆分后有一项不能约去。'])),
  add('int-irrational-cube',irrational,'intermediate','立方根作新变量',ab,({a,b})=>
    primitives(integral(`\\frac{${a}}{\\sqrt[3]{x}}+${b}\\sqrt[3]{x}`,'在 $x>0$ 上，'),
      [`${fraction([3*a,2])}x^{2/3}+${fraction([3*b,4])}x^{4/3}`,`${a}x^{2/3}+${b}x^{4/3}`,
       `${fraction([3*a,2])}x^{2/3}-${fraction([3*b,4])}x^{4/3}`,`${fraction([3*b,2])}x^{2/3}+${fraction([3*a,4])}x^{4/3}`],
      (i,x)=>{const u=Math.cbrt(x),l=u*u,r=l*l;return [1.5*a*l+.75*b*r,a*l+b*r,1.5*a*l-.75*b*r,1.5*b*l+.75*a*r][i]},
      x=>a/Math.cbrt(x)+b*Math.cbrt(x),
      ['令 $u=\\sqrt[3]{x}$，得到 $dx=3u^2\\,du$。原式成为一次项与三次项之和，逐项积分再回代。'],
      ['遗漏了微分和升幂系数。','两项积分系数均为正。','交换了原式两项的系数。'])),
  add('int-irrational-parts',irrational,'advanced','根式与分部积分联用', {a:[2,4,6],b:[1,2,3,4]},({a,b})=>
    primitives(integral(`${a}\\sqrt{x}\\ln(${b}x)`,'在 $x>0$ 上，'),
      [`x^{3/2}(${fraction([2*a,3])}\\ln(${b}x)-${fraction([4*a,9])})`,
       `x^{3/2}(${fraction([2*a,3])}\\ln(${b}x)+${fraction([4*a,9])})`,
       `${fraction([2*a,3])}x^{3/2}\\ln(${b}x)`,`${a}x^{3/2}\\ln(${b}x)-${fraction([2*a,3])}x^{3/2}`],
      (i,x)=>{const l=Math.log(b*x);return x**1.5*[2*a*l/3-4*a/9,2*a*l/3+4*a/9,2*a*l/3,a*l-2*a/3][i]},
      x=>a*Math.sqrt(x)*Math.log(b*x),
      ['取对数为 $u$，根式部分为 $dv$。积出 $v$ 后，$v\\,du$ 约去一个 $x$，只剩根式幂，第二次积分直接用幂积分。'],
      ['应减去余积分。','漏掉分部公式中的余项。','初次积根式时应先除以 $3/2$。'])),
]
