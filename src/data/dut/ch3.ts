import type { CourseChapter } from '../types'
import { averageValueCard, averageValueExamples, improperExamples } from './ch3Applications'

export const ch3: CourseChapter = {
  "id": "dut-ch3",
  "number": 3,
  "title": "一元函数积分学及其应用",
  "subtitle": "从黎曼和到微积分基本定理：累积、计算与应用",
  "sections": [
    {
      "id": "dut-3-1",
      "chapterId": "dut-ch3",
      "number": "3.1",
      "title": "不定积分",
      "intro": "原函数与积分曲线族、基本积分公式表与运算性质；第一类换元（凑微分）、第二类换元与分部积分三大计算法。",
      "sources": [
        "3.2.3不定积分的计算.pdf",
        "高等数学上册课件4.ppt",
        "3.1 不定积分(1).pdf",
        "3.1 不定积分(2).pdf",
        "3.1 不定积分(3).pdf",
        "3.1 不定积分(4).pdf"
      ],
      "cards": [
        {
          "id": "c-3-1-11",
          "sectionId": "dut-3-1",
          "kind": "definition",
          "title": "原函数与原函数存在定理",
          "brief": "F′(x)=f(x) 则 F 是 f 的原函数；同一区间上任意两个原函数只差一个常数；连续函数必有原函数。",
          "body": [
            "定义：在区间 $I$ 内，若 $\\forall x\\in I$ 都有 $F'(x)=f(x)$（或 $dF(x)=f(x)dx$），则称 $F(x)$ 为 $f(x)$ 在区间 $I$ 上的一个原函数。例如 $(\\sin x)'=\\cos x$，故 $\\sin x$ 是 $\\cos x$ 的一个原函数。",
            "原函数不唯一：若 $F(x)$ 是原函数，则 $F(x)+C$ 也是（$C$ 为任意常数）；若 $F(x)$ 与 $G(x)$ 都是原函数，则 $F(x)-G(x)=C$——因为 $(F-G)'=0$，由拉格朗日中值定理推论，区间上导数恒为零的函数必为常数。",
            "原函数存在定理：若 $f(x)$ 在区间 $I$ 上连续，则 $f(x)$ 在 $I$ 上存在原函数。证明将在定积分部分用变上限积分求导给出。",
            "初等函数在其定义区间内都存在原函数，但初等函数的原函数不一定是初等函数：如 $e^{x^2}$、$\\frac{\\sin x}{x}$、$\\frac{\\cos x}{x}$、$\\frac{1}{\\ln x}$ 的原函数都不能用初等函数有限表示。"
          ],
          "formulas": [
            "F'(x)=f(x)\\iff dF(x)=f(x)\\,dx"
          ],
          "tips": [
            "「同一区间」是前提：$F-G=C$ 只在同一区间上成立，不同区间上常数可以不同。",
            "「积不出来」通常指原函数不是初等函数，而不是原函数不存在——连续保证存在。"
          ],
          "source": "3.1 不定积分(1).pdf",
          "pages": "4-6",
          "exampleIds": [
            "ex-dut-3-1-1"
          ]
        },
        {
          "id": "c-3-5-01",
          "sectionId": "dut-3-1",
          "kind": "definition",
          "title": "不定积分：求导的逆运算",
          "brief": "∫f(x)dx = F(x)+c 是原函数的全体；先积后导还原被积函数，先导后积还原函数加常数。",
          "body": [
            "不定积分的定义：$\\int f(x)dx=F(x)+c$，其中 $F(x)$ 是 $f(x)$ 的一个原函数，即 $F'(x)=f(x)$，$c$ 为任意常数。函数族 $F(x)+C$ 表示 $f(x)$ 在区间上一切原函数。",
            "记号各部分名称：$\\int$ 积分号，$f(x)$ 被积函数，$f(x)dx$ 被积表达式，$x$ 积分变量，$C$ 任意常数。",
            "因此不定积分的计算可以看作求导或微分的「逆运算」（相差一个常数）。",
            "两个恒等式：$\\left(\\int f(x)dx\\right)'=f(x)$，$d\\int f(x)dx=f(x)dx$；反过来 $\\int f'(x)dx=f(x)+C$，$\\int df(x)=f(x)+C$。"
          ],
          "formulas": [
            "\\left(\\int f(x)dx\\right)'=f(x),\\qquad d\\int f(x)dx=f(x)dx",
            "\\int f'(x)dx=f(x)+C,\\qquad \\int df(x)=f(x)+C"
          ],
          "tips": [
            "任意常数 $c$ 不能丢：不定积分是一族函数，不是一个函数。",
            "两种顺序不对称：先积后导得 $f(x)$ 本身；先导后积得 $f(x)+c$。"
          ],
          "source": "3.2.3不定积分的计算.pdf；3.1 不定积分(1).pdf",
          "pages": "2；课件(1) p7、10",
          "exampleIds": [
            "e2-3-01",
            "ex-dut-3-1-1"
          ]
        },
        {
          "id": "c2-3-03",
          "kind": "definition",
          "title": "积分曲线族",
          "brief": "F(x)+C 是一族沿 y 轴平移的曲线，同横坐标处切线平行。",
          "body": [
            "$y=F(x)$ 的图形称为 $f(x)$ 的一条积分曲线；沿 $y$ 轴平移 $|C|$ 得 $y=F(x)+C$，全体构成积分曲线族。",
            "因 $(F(x)+C)'=f(x)$ 与 $C$ 无关，族中各曲线在横坐标相同点处的切线斜率相等，即切线相互平行。",
            "给定一点 $(x_0,y_0)$ 即从族中选出唯一一条积分曲线：代入定出 $C$。"
          ],
          "exampleIds": [
            "e2-3-02",
            "ex-dut-3-1-1"
          ],
          "source": "高等数学上册课件4.ppt",
          "pages": "第 9–10 页",
          "sectionId": "dut-3-1"
        },
        {
          "id": "c2-3-01",
          "kind": "formula",
          "title": "基本积分公式表",
          "brief": "由导数公式逆推的基本积分；幂、指、对、三角与反三角型。",
          "body": [
            "求不定积分与求导互为逆运算，故由基本导数公式立即得到基本积分表（$C$ 为任意常数）。",
            "幂与指数：$\\int k\\,dx=kx+C$；$\\int x^\\mu dx=\\frac{x^{\\mu+1}}{\\mu+1}+C\\ (\\mu\\neq -1)$；$\\int \\frac{dx}{x}=\\ln|x|+C$；$\\int a^x dx=\\frac{a^x}{\\ln a}+C$；$\\int e^x dx=e^x+C$。",
            "三角：$\\int \\sin x\\,dx=-\\cos x+C$；$\\int \\cos x\\,dx=\\sin x+C$；$\\int \\sec^2 x\\,dx=\\tan x+C$；$\\int \\csc^2 x\\,dx=-\\cot x+C$；$\\int \\sec x\\tan x\\,dx=\\sec x+C$；$\\int \\csc x\\cot x\\,dx=-\\csc x+C$。",
            "反三角型：$\\int \\frac{dx}{\\sqrt{1-x^2}}=\\arcsin x+C$；$\\int \\frac{dx}{1+x^2}=\\arctan x+C$。",
            "双曲函数：$\\int \\sinh x\\,dx=\\cosh x+C$；$\\int \\cosh x\\,dx=\\sinh x+C$，其中 $\\sinh x=\\frac{e^x-e^{-x}}{2}$，$\\cosh x=\\frac{e^x+e^{-x}}{2}$，$(\\sinh x)'=\\cosh x$，$(\\cosh x)'=\\sinh x$。"
          ],
          "formulas": [
            "\\int x^{\\mu}\\,dx=\\frac{x^{\\mu+1}}{\\mu+1}+C\\quad(\\mu\\neq -1)",
            "\\int \\frac{dx}{x}=\\ln|x|+C",
            "\\int \\frac{dx}{1+x^2}=\\arctan x+C"
          ],
          "tips": [
            "同一积分可有不同形式的答案，只相差一个常数：如 $\\int\\frac{dx}{\\sqrt{1-x^2}}$ 也可写成 $-\\arccos x+C$，$\\int\\frac{dx}{1+x^2}$ 也可写成 $-\\operatorname{arccot} x+C$，因为 $\\arcsin x+\\arccos x=\\frac{\\pi}{2}$，$\\arctan x+\\operatorname{arccot} x=\\frac{\\pi}{2}$。",
            "$\\int a^x dx=\\frac{a^x}{\\ln a}+C$ 要求 $a>0$ 且 $a\\neq 1$；$\\int\\frac{dx}{x}=\\ln|x|+C$ 的绝对值不能丢。"
          ],
          "exampleIds": [
            "e2-3-01",
            "ex-dut-3-1-2",
            "ex-dut-3-1-3"
          ],
          "source": "高等数学上册课件4.ppt；3.1 不定积分(1).pdf",
          "pages": "第 6–7 页；课件(1) p12-14",
          "sectionId": "dut-3-1"
        },
        {
          "id": "c-3-1-12",
          "sectionId": "dut-3-1",
          "kind": "formula",
          "title": "补充积分表",
          "brief": "由换元法推导的常用积分：tan/cot/sec/csc、三类有理式与三类根式，可作为公式直接使用。",
          "body": [
            "三角函数类：$\\int \\tan x\\,dx=-\\ln|\\cos x|+C$；$\\int \\cot x\\,dx=\\ln|\\sin x|+C$；$\\int \\sec x\\,dx=\\ln|\\sec x+\\tan x|+C$；$\\int \\csc x\\,dx=\\ln|\\csc x-\\cot x|+C$。",
            "有理函数类：$\\int\\frac{dx}{\\sqrt{a^2-x^2}}=\\arcsin\\frac{x}{a}+C\\ (a>0)$；$\\int\\frac{dx}{a^2+x^2}=\\frac{1}{a}\\arctan\\frac{x}{a}+C\\ (a\\neq 0)$；$\\int\\frac{dx}{x^2-a^2}=\\frac{1}{2a}\\ln\\left|\\frac{x-a}{x+a}\\right|+C\\ (a\\neq 0)$；类似地 $\\int\\frac{dx}{a^2-x^2}=\\frac{1}{2a}\\ln\\left|\\frac{x+a}{x-a}\\right|+C$。",
            "根式类（三角代换推导）：$\\int\\sqrt{a^2-x^2}\\,dx=\\frac{x}{2}\\sqrt{a^2-x^2}+\\frac{a^2}{2}\\arcsin\\frac{x}{a}+C$；$\\int\\frac{dx}{\\sqrt{x^2+a^2}}=\\ln\\left|x+\\sqrt{x^2+a^2}\\right|+C$；$\\int\\frac{dx}{\\sqrt{x^2-a^2}}=\\ln\\left|x+\\sqrt{x^2-a^2}\\right|+C\\ (a>0)$。",
            "反双曲函数形式：$\\operatorname{arsinh} x=\\ln(x+\\sqrt{x^2+1})$，$\\operatorname{arcosh} x=\\ln(x+\\sqrt{x^2-1})\\ (x>1)$，故 $\\int\\frac{dx}{\\sqrt{x^2+1}}=\\operatorname{arsinh} x+C$，$\\int\\frac{dx}{\\sqrt{x^2-1}}=\\operatorname{arcosh} x+C$。"
          ],
          "formulas": [
            "\\int \\sec x\\,dx=\\ln|\\sec x+\\tan x|+C,\\qquad \\int \\csc x\\,dx=\\ln|\\csc x-\\cot x|+C",
            "\\int\\frac{dx}{x^2-a^2}=\\frac{1}{2a}\\ln\\left|\\frac{x-a}{x+a}\\right|+C",
            "\\int\\frac{dx}{\\sqrt{x^2\\pm a^2}}=\\ln\\left|x+\\sqrt{x^2\\pm a^2}\\right|+C"
          ],
          "tips": [
            "这些公式都由凑微分、分式分解或三角代换推导而来，要求会推导，不只是背结论。",
            "使用时注意参数条件（$a>0$ 或 $a\\neq 0$）与绝对值号；$\\frac{1}{2a}\\ln\\left|\\frac{x-a}{x+a}\\right|$ 与 $\\frac{1}{2a}\\ln\\left|\\frac{x+a}{x-a}\\right|$ 相差一个符号，对应分母 $x^2-a^2$ 与 $a^2-x^2$。"
          ],
          "source": "3.1 不定积分(2).pdf；3.1 不定积分(3).pdf",
          "pages": "28；课件(3) p25",
          "exampleIds": [
            "ex-dut-3-1-18",
            "ex-dut-3-1-19",
            "ex-dut-3-1-20",
            "ex-dut-3-1-21",
            "ex-dut-3-1-37",
            "ex-dut-3-1-38"
          ]
        },
        {
          "id": "c2-3-02",
          "kind": "theorem",
          "title": "不定积分的运算性质",
          "brief": "和差可拆、常数因子可提；微分与积分互逆。",
          "body": [
            "性质一：$\\int[f(x)\\pm g(x)]dx=\\int f(x)dx\\pm\\int g(x)dx$，可推广到有限个函数的代数和。",
            "性质二：$\\int k f(x)dx=k\\int f(x)dx$（$k\\neq 0$）。",
            "性质三、四：$\\int f'(x)dx=f(x)+C$，$\\int df(x)=f(x)+C$；即先微分后积分相差一个常数，先积分后微分完全还原：$\\frac{d}{dx}\\int f(x)dx=f(x)$。",
            "注意：多个积分常数可合并为一个；算式中积分号全部消失时只需在末尾写一个 $C$。"
          ],
          "formulas": [
            "\\int[f(x)\\pm g(x)]\\,dx=\\int f(x)\\,dx\\pm\\int g(x)\\,dx",
            "\\frac{d}{dx}\\int f(x)\\,dx=f(x),\\qquad \\int f'(x)\\,dx=f(x)+C"
          ],
          "derivation": [
            "性质一的证明：对右端求导，$\\left(\\int f(x)dx+\\int g(x)dx\\right)'=\\left(\\int f(x)dx\\right)'+\\left(\\int g(x)dx\\right)'=f(x)+g(x)$，",
            "即右端是 $f(x)+g(x)$ 的原函数，且含任意常数，故等式成立。"
          ],
          "exampleIds": [
            "e2-3-03",
            "ex-dut-3-1-4",
            "ex-dut-3-1-5",
            "ex-dut-3-1-6",
            "ex-dut-3-1-7",
            "ex-dut-3-1-8"
          ],
          "source": "高等数学上册课件4.ppt；3.1 不定积分(1).pdf；3.1 不定积分(2).pdf",
          "pages": "第 8 页、12；课件(1) p17；课件(2) p1-6",
          "sectionId": "dut-3-1"
        },
        {
          "id": "c-3-5-02",
          "sectionId": "dut-3-1",
          "kind": "method",
          "title": "第一类换元公式（凑微分法）",
          "brief": "在被积函数中「凑」出 φ′(x)dx = du，把 ∫f(φ(x))φ′(x)dx 化成 ∫f(u)du。",
          "body": [
            "若 $\\int f(x)dx=F(x)+c$，$u=\\varphi(x)$ 是可微函数，则由一阶微分的形式不变性，$dF(\\varphi(x))=f(u)du=f(\\varphi(x))\\varphi'(x)dx$。",
            "即 $F(\\varphi(x))$ 是 $f(\\varphi(x))\\varphi'(x)$ 的一个原函数，所以得第一类换元公式。",
            "操作要点：观察被积函数，「凑」出 $\\varphi'(x)dx$，即把某一部分凑成某个函数的微分 $d\\varphi(x)$；使用公式的关键在于把 $\\int g(x)dx$ 化为 $\\int f(\\varphi(x))\\varphi'(x)dx$。",
            "分类结论（一般地）：线性函数类 $\\int f(ax+b)dx=\\frac{1}{a}\\int f(ax+b)d(ax+b)$；幂函数类 $\\int x^{\\mu-1}f(x^\\mu)dx=\\frac{1}{\\mu}\\int f(x^\\mu)d(x^\\mu)$；对数类 $\\int\\frac{1}{x}f(\\ln x)dx=\\int f(\\ln x)d(\\ln x)$；指数类 $\\int e^x f(e^x)dx=\\int f(e^x)d(e^x)$；反三角类 $\\int\\frac{f(\\arctan x)}{1+x^2}dx=\\int f(\\arctan x)d(\\arctan x)$，$\\int\\frac{f(\\arcsin x)}{\\sqrt{1-x^2}}dx=\\int f(\\arcsin x)d(\\arcsin x)$；以及 $\\int\\sec^2 x\\,f(\\tan x)dx=\\int f(\\tan x)d(\\tan x)$，$\\int\\sec x\\tan x\\,f(\\sec x)dx=\\int f(\\sec x)d(\\sec x)$。"
          ],
          "formulas": [
            "\\int f(\\varphi(x))\\varphi'(x)dx=\\int f(u)du=F(u)+c=F(\\varphi(x))+c"
          ],
          "derivation": [
            "若 $\\int f(x)dx=F(x)+c$，$u=\\varphi(x)$ 是可微函数，则由一阶微分的形式不变性",
            "$dF(\\varphi(x))=f(u)du=f(\\varphi(x))\\varphi'(x)dx$",
            "即 $F(\\varphi(x))$ 是 $f(\\varphi(x))\\varphi'(x)$ 的一个原函数",
            "所以 $\\int f(\\varphi(x))\\varphi'(x)dx=\\int f(u)du=F(u)+c=F(\\varphi(x))+c$。"
          ],
          "tips": [
            "常见凑法：$dx=\\frac{1}{a}d(ax+b)$、$\\cos x\\,dx=d\\sin x$、$\\frac{dx}{x}=d\\ln x$、$\\frac{dx}{\\sqrt{x}}=2d\\sqrt{x}$。",
            "凑完后整个被积表达式应能只用 $u$ 表示；若还剩多余的 $x$，说明凑法不对。",
            "三角函数幂次积分策略：$\\int\\sin^m x\\cos^n x\\,dx$，$m,n$ 至少一个为奇数时拆出一个奇次因子凑微分化多项式；都为偶数时用倍角公式降幂；也可用分部积分。$\\sin mx\\cos nx$、$\\sin mx\\sin nx$、$\\cos mx\\cos nx$（$m\\neq n$）用积化和差。",
            "技巧补充：部分项求导观察有助于凑微分；还有加减项、乘除项、分式分解、分式有理化、拆分计算等技巧（见例题）。",
            "观察重点不同，所得答案形式可能不同，但最多相差一个常数；可通过求导验证答案。"
          ],
          "source": "3.2.3不定积分的计算.pdf；3.1 不定积分(2).pdf",
          "pages": "3-4；课件(2) p8-38",
          "exampleIds": [
            "e-3-5-01",
            "ex-dut-3-1-9",
            "ex-dut-3-1-10",
            "ex-dut-3-1-11",
            "ex-dut-3-1-12",
            "ex-dut-3-1-13",
            "ex-dut-3-1-14",
            "ex-dut-3-1-15",
            "ex-dut-3-1-16",
            "ex-dut-3-1-17",
            "ex-dut-3-1-18",
            "ex-dut-3-1-19",
            "ex-dut-3-1-20",
            "ex-dut-3-1-21",
            "ex-dut-3-1-22",
            "ex-dut-3-1-23",
            "ex-dut-3-1-24",
            "ex-dut-3-1-25",
            "ex-dut-3-1-26",
            "ex-dut-3-1-27",
            "ex-dut-3-1-28",
            "ex-dut-3-1-29"
          ]
        },
        {
          "id": "c-3-5-03",
          "sectionId": "dut-3-1",
          "kind": "method",
          "title": "第二类换元公式",
          "brief": "主动令 x=φ(t)，把被积函数「换」成全新的 g(t)；要求 φ′ 连续且不变号，算完回代。",
          "body": [
            "设 $f(x)$ 是连续函数，$x=\\varphi(t)$ 有连续导数，且 $\\varphi'(t)$ 不变号，则 $\\int f(x)dx=\\int f(\\varphi(t))\\varphi'(t)dt\\triangleq\\int g(t)dt$，称为第二类换元公式。",
            "与第一类不同：第二类是主动引入新变量，希望通过变量替换得到一个全新的、更容易积分的被积函数 $g(t)$。",
            "条件「$\\varphi'(t)$ 不变号」保证 $\\varphi$ 单调，从而反函数存在，积分完成后才能回代 $t=\\varphi^{-1}(x)$。"
          ],
          "formulas": [
            "\\int f(x)dx=\\int f(\\varphi(t))\\varphi'(t)dt\\triangleq\\int g(t)dt"
          ],
          "derivation": [
            "证明：设 $\\int f(\\varphi(t))\\varphi'(t)dt=G(t)+C$，回代 $t=\\varphi^{-1}(x)$，对 $x$ 求导：",
            "$\\frac{d}{dx}G(\\varphi^{-1}(x))=\\frac{d}{dt}\\int f(\\varphi(t))\\varphi'(t)dt\\cdot\\frac{dt}{dx}=f(\\varphi(t))\\varphi'(t)\\cdot\\frac{1}{\\varphi'(t)}=f(\\varphi(t))=f(x)$，",
            "故右端回代后确是 $f(x)$ 的原函数，公式成立。"
          ],
          "tips": [
            "三角代换（目的：化掉根式）：含 $\\sqrt{a^2-x^2}$ 令 $x=a\\sin t$（用 $\\sin^2 t+\\cos^2 t=1$）；含 $\\sqrt{a^2+x^2}$ 令 $x=a\\tan t$；含 $\\sqrt{x^2-a^2}$ 令 $x=a\\sec t$（用 $\\sec^2 t-\\tan^2 t=1$）。",
            "根式代换：$R(x,\\sqrt[n]{ax+b})$ 令 $\\sqrt[n]{ax+b}=t$；$R\\left(x,\\sqrt[n]{\\frac{ax+b}{cx+d}}\\right)$ 令整个根式为 $t$。",
            "倒代换：当分母次数较高时，可令 $x=\\frac{1}{t}$ 降低分母次数。",
            "算完 $t$ 的积分必须回代成 $x$：不定积分的答案必须是原变量的函数；同一题可用多种代换，答案最多相差一个常数。"
          ],
          "source": "3.2.3不定积分的计算.pdf；3.1 不定积分(3).pdf",
          "pages": "5-6；课件(3) p19-31",
          "exampleIds": [
            "e-3-5-02",
            "ex-dut-3-1-37",
            "ex-dut-3-1-38",
            "ex-dut-3-1-39",
            "ex-dut-3-1-40",
            "ex-dut-3-1-41",
            "ex-dut-3-1-42"
          ]
        },
        {
          "id": "c-3-5-04",
          "sectionId": "dut-3-1",
          "kind": "method",
          "title": "两类换元公式的区别",
          "brief": "第一类「凑」微分：结构已在被积函数中；第二类「换」变量：结构由自己引入。",
          "body": [
            "第一类换元公式：$\\int f(\\varphi(x))\\varphi'(x)dx=\\int f(u)du$——观察被积函数，「凑」出 $\\varphi'(x)dx$；",
            "第二类换元公式：$\\int f(x)dx=\\int f(\\varphi(t))\\varphi'(t)dt$——观察被积函数，「换」成 $g(t)$。",
            "两种方法都有一定的技巧性，需要平时的训练和积累。"
          ],
          "tips": [
            "方向区别：第一类是 $u=\\varphi(x)$（把已有的复合结构收拢）；第二类是 $x=\\varphi(t)$（把难积的结构展开换新）。"
          ],
          "source": "3.2.3不定积分的计算.pdf",
          "pages": "7",
          "exampleIds": [
            "e-3-5-02"
          ]
        },
        {
          "id": "c-3-1-13",
          "sectionId": "dut-3-1",
          "kind": "method",
          "title": "有理函数的不定积分",
          "brief": "假分式先长除法化为多项式＋真分式；真分式按分母因式分解为部分分式，再逐项积分。",
          "body": [
            "有理函数：两个多项式的商 $\\frac{P(x)}{Q(x)}$（假定分子分母无公因式）。分母次数高于分子次数称为真分式，否则称为假分式。",
            "第一步（分式分解）：假分式用多项式长除法化成多项式与真分式之和；真分式按分母因式分解：含因式 $(x-a)^k$ 时分解出 $\\frac{A_1}{x-a}+\\frac{A_2}{(x-a)^2}+\\cdots+\\frac{A_k}{(x-a)^k}$；含因式 $(x^2+px+q)^k$（$p^2-4q<0$）时分解出 $\\frac{M_1x+N_1}{x^2+px+q}+\\cdots+\\frac{M_kx+N_k}{(x^2+px+q)^k}$。",
            "第二步（逐项积分）：$\\int\\frac{A}{x-a}dx=A\\ln|x-a|+C$；$\\int\\frac{A}{(x-a)^k}dx=\\frac{A}{(1-k)(x-a)^{k-1}}+C\\ (k>1)$；$\\int\\frac{Mx+N}{x^2+px+q}dx$ 把分子凑成 $\\frac{M}{2}d(x^2+px+q)$ 加常数项，前者出对数，后者配方后出 $\\arctan$：$=\\frac{M}{2}\\ln|x^2+px+q|+\\frac{N-\\frac{Mp}{2}}{\\sqrt{q-\\frac{p^2}{4}}}\\arctan\\frac{x+\\frac{p}{2}}{\\sqrt{q-\\frac{p^2}{4}}}+C$。",
            "高次幂 $\\int\\frac{Mx+N}{(x^2+px+q)^k}dx$：同样拆成凑微分部分与 $\\int\\frac{dt}{(t^2+a^2)^k}$（$t=x+\\frac{p}{2}$，$a=\\sqrt{q-\\frac{p^2}{4}}$），后者用分部积分法建立递推公式计算。"
          ],
          "formulas": [
            "\\int\\frac{Mx+N}{x^2+px+q}dx=\\frac{M}{2}\\ln|x^2+px+q|+\\frac{2N-Mp}{2\\sqrt{q-\\frac{p^2}{4}}}\\arctan\\frac{x+\\frac{p}{2}}{\\sqrt{q-\\frac{p^2}{4}}}+C"
          ],
          "tips": [
            "理论上任何有理函数都能积出初等函数：分解后只剩多项式与四类简单分式。",
            "实际计算要根据函数特点灵活应用拆分、凑微分等技巧，不必机械套用部分分式（见例题的解法二）。"
          ],
          "source": "3.1 不定积分(3).pdf",
          "pages": "3-12",
          "exampleIds": [
            "ex-dut-3-1-30",
            "ex-dut-3-1-31",
            "ex-dut-3-1-32",
            "ex-dut-3-1-33",
            "ex-dut-3-1-61"
          ]
        },
        {
          "id": "c-3-1-14",
          "sectionId": "dut-3-1",
          "kind": "method",
          "title": "三角函数有理式与万能置换",
          "brief": "R(sin x, cos x) 令 u=tan(x/2) 化为有理函数积分；万能但未必最简，优先凑微分与辅助角。",
          "body": [
            "三角函数有理式：由三角函数和常数经过有限次四则运算构成的函数，记为 $R(\\sin x,\\cos x)$。",
            "万能置换：令 $u=\\tan\\frac{x}{2}$，则 $\\sin x=\\frac{2u}{1+u^2}$，$\\cos x=\\frac{1-u^2}{1+u^2}$，$x=2\\arctan u$，$dx=\\frac{2}{1+u^2}du$。",
            "于是 $\\int R(\\sin x,\\cos x)dx=\\int R\\left(\\frac{2u}{1+u^2},\\frac{1-u^2}{1+u^2}\\right)\\cdot\\frac{2}{1+u^2}du$，化为有理函数的积分，算完回代 $u=\\tan\\frac{x}{2}$。"
          ],
          "formulas": [
            "\\sin x=\\frac{2u}{1+u^2},\\qquad \\cos x=\\frac{1-u^2}{1+u^2},\\qquad dx=\\frac{2}{1+u^2}du\\quad\\left(u=\\tan\\frac{x}{2}\\right)"
          ],
          "tips": [
            "万能置换是「保底」方法，但计算往往繁琐：如 $\\frac{1}{\\sin x+\\cos x}$ 用辅助角公式化成一个 $\\sec$ 更简便。",
            "要注意综合使用基本积分法，简便计算：奇次幂凑 $d\\sin x$ 或 $d\\cos x$、倍角降幂、积化和差常比万能置换快。"
          ],
          "source": "3.1 不定积分(3).pdf",
          "pages": "13-18",
          "exampleIds": [
            "ex-dut-3-1-34",
            "ex-dut-3-1-35",
            "ex-dut-3-1-36",
            "ex-dut-3-1-59",
            "ex-dut-3-1-60"
          ]
        },
        {
          "id": "c-3-5-05",
          "sectionId": "dut-3-1",
          "kind": "method",
          "title": "分部积分公式",
          "exampleIds": [
            "e-3-5-03",
            "ex-dut-3-1-43",
            "ex-dut-3-1-44",
            "ex-dut-3-1-45",
            "ex-dut-3-1-46",
            "ex-dut-3-1-47",
            "ex-dut-3-1-48",
            "ex-dut-3-1-49",
            "ex-dut-3-1-50",
            "ex-dut-3-1-51"
          ],
          "brief": "∫u dv = uv − ∫v du：把微分从难积的因子转移给易导的因子。",
          "body": [
            "设 $u=u(x)$、$v=v(x)$ 都有连续导数。由 $d(uv)=u\\,dv+v\\,du$，移项得 $u\\,dv=d(uv)-v\\,du$。",
            "两边求不定积分，得分部积分公式：$\\int u\\,dv=\\int d(uv)-\\int v\\,du=uv-\\int v\\,du$。",
            "当 $\\int u\\,dv$ 不易计算而 $\\int v\\,du$ 容易计算时，便可用分部积分公式。",
            "对分部积分来说，合适的选择是关键：$u$ 求导后应变简单，$dv$ 应容易积出 $v$，即 $\\int v\\,du$ 要比 $\\int u\\,dv$ 容易计算。",
            "$u$ 与 $v'$ 的选取口诀「反对幂指三」：把被积函数视为两个函数之积，按反三角、对数、幂、指数、三角的顺序，排前者取为 $u$，排后者取为 $v'$。",
            "常见类型：$\\int x^n e^{ax}dx$、$\\int x^n\\sin ax\\,dx$、$\\int x^n\\cos ax\\,dx$、$\\int x^n\\ln x\\,dx$、$\\int x^n\\arcsin x\\,dx$、$\\int x^n\\arctan x\\,dx$（幂优先于指/三作 $u$，对/反优先于幂作 $u$）。",
            "对 $\\int e^{ax}\\sin bx\\,dx$、$\\int e^{ax}\\cos bx\\,dx$ 型：两次分部后出现循环形式，移项即可解出积分。"
          ],
          "formulas": [
            "\\int u\\,dv=uv-\\int v\\,du"
          ],
          "derivation": [
            "$d(uv)=u\\,dv+v\\,du$",
            "移项得 $u\\,dv=d(uv)-v\\,du$",
            "两边求不定积分：$\\int u\\,dv=\\int d(uv)-\\int v\\,du=uv-\\int v\\,du$。"
          ],
          "tips": [
            "经验选择：多项式×三角/指数时取多项式为 $u$；多项式×对数/反三角时取对数/反三角为 $u$。",
            "若分部后新积分更复杂，说明 $u,dv$ 选反了——交换重试（见例题中的反面对照）。",
            "循环形式：分部两次后等式两边出现同一个积分，移项合并即可得结果（如 $\\int e^x\\sin x\\,dx$）。",
            "单项积分（如 $\\int\\ln x\\,dx$、$\\int\\arctan x\\,dx$）可补一个 $dx$ 当 $v'$，照样用分部积分。"
          ],
          "source": "3.2.3不定积分的计算.pdf；3.1 不定积分(3).pdf；3.1 不定积分(4).pdf",
          "pages": "8-9；课件(3) p32；课件(4) p1-11"
        },
        {
          "id": "c-3-1-15",
          "sectionId": "dut-3-1",
          "kind": "method",
          "title": "其他情况的积分：抽象函数与分段函数",
          "brief": "含未知 f 的积分先代换求出 f 或直接凑 F′=f；分段函数分段积分后用连续性衔接常数。",
          "body": [
            "抽象函数型（如已知 $f(\\sin^2 x)=\\cos^2 x$ 求 $f(x)$、已知 $f$ 的原函数求 $\\int xf(x)dx$）：关键是先处理掉复合结构——令中间变量 $u=\\sin^2 x$ 代入已知方程求出 $f(u)$，再积分。",
            "常见错误：对 $f(\\varphi(x))=g(x)$ 两边直接积分，得 $f(\\varphi(x))+C=\\int g(x)dx$——这是错的，因为左端 $\\int f(\\varphi(x))dx\\neq f(\\varphi(x))+C$（被积表达式不是 $d\\varphi(x)$）。",
            "已知 $F$ 是 $f$ 的原函数时，$\\int x f(x)dx=\\int x\\,dF=xF-\\int F\\,dx$ 等凑微分技巧常常更简便；$\\int f(x)F(x)dx=\\int F\\,dF=\\frac12 F^2+C$。",
            "分段函数型：分段求不定积分，再利用「原函数可导必连续」，在分段点处令左右极限相等，确定各段常数之间的关系。"
          ],
          "formulas": [
            "\\int x f(x)\\,dx=\\int x\\,dF=xF-\\int F\\,dx,\\qquad \\int f(x)F(x)\\,dx=\\frac{F^2}{2}+C\\quad(F'=f)"
          ],
          "tips": [
            "分段函数的不定积分中，各段常数不是独立的：由连续性衔接后只剩一个任意常数。",
            "对含 $f(\\varphi(x))$ 的等式，先换元求 $f$ 的显式表达式，再做题，避免直接积分出错。"
          ],
          "source": "3.1 不定积分(4).pdf",
          "pages": "12-15",
          "exampleIds": [
            "ex-dut-3-1-52",
            "ex-dut-3-1-53",
            "ex-dut-3-1-54",
            "ex-dut-3-1-55"
          ]
        },
        {
          "id": "c-3-1-16",
          "sectionId": "dut-3-1",
          "kind": "formula",
          "title": "常用递推公式",
          "brief": "分部积分导出的三类递推：1/(x²+a²)ⁿ、sinⁿx/cosⁿx、1/sinⁿx/1/cosⁿx。",
          "body": [
            "有理型：$I_n=\\int\\frac{dx}{(x^2+a^2)^n}=\\frac{x}{2(n-1)a^2(x^2+a^2)^{n-1}}+\\frac{2n-3}{2(n-1)a^2}I_{n-1}$（$n\\geq 2$），其中 $I_1=\\frac1a\\arctan\\frac{x}{a}+C$。可用于 $\\int\\frac{Mx+N}{(x^2+px+q)^k}dx$（$p^2-4q<0$，$k>1$）。",
            "正弦余弦幂：$\\int\\sin^n x\\,dx=-\\frac{\\sin^{n-1}x\\cos x}{n}+\\frac{n-1}{n}\\int\\sin^{n-2}x\\,dx$（$n\\geq 2$）；$\\int\\cos^n x\\,dx=\\frac{\\cos^{n-1}x\\sin x}{n}+\\frac{n-1}{n}\\int\\cos^{n-2}x\\,dx$（$n\\geq 2$）。",
            "正余弦幂的倒数：$\\int\\frac{dx}{\\sin^n x}=-\\frac{\\cos x}{(n-1)\\sin^{n-1}x}+\\frac{n-2}{n-1}\\int\\frac{dx}{\\sin^{n-2}x}$（$n\\geq 3$）；$\\int\\frac{dx}{\\cos^n x}=\\frac{\\sin x}{(n-1)\\cos^{n-1}x}+\\frac{n-2}{n-1}\\int\\frac{dx}{\\cos^{n-2}x}$（$n\\geq 3$）。",
            "初始值：$\\int\\frac{dx}{\\sin x}=\\ln|\\csc x-\\cot x|+C$，$\\int\\frac{dx}{\\cos x}=\\ln|\\sec x+\\tan x|+C$，$\\int\\frac{dx}{\\sin^2 x}=-\\cot x+C$，$\\int\\frac{dx}{\\cos^2 x}=\\tan x+C$。"
          ],
          "formulas": [
            "I_n=\\int\\frac{dx}{(x^2+a^2)^n}=\\frac{x}{2(n-1)a^2(x^2+a^2)^{n-1}}+\\frac{2n-3}{2(n-1)a^2}I_{n-1}\\ (n\\geq 2)",
            "\\int\\sin^n x\\,dx=-\\frac{\\sin^{n-1}x\\cos x}{n}+\\frac{n-1}{n}\\int\\sin^{n-2}x\\,dx\\ (n\\geq 2)"
          ],
          "tips": [
            "这些公式都由分部积分法推导，要求会推导。",
            "$\\int\\sin^m x\\cos^n x\\,dx$ 与 $\\int\\frac{\\cos^m x}{\\sin^n x}dx$ 的完整策略：至少一个奇次幂时凑微分；都为偶数时倍角降幂或平方和公式化为单名函数后用递推公式。"
          ],
          "source": "3.1 不定积分(4).pdf",
          "pages": "16-24",
          "exampleIds": [
            "ex-dut-3-1-56",
            "ex-dut-3-1-57",
            "ex-dut-3-1-58"
          ]
        }
      ],
      "examples": [
        {
          "id": "e2-3-02",
          "label": "例 1",
          "problem": "求过点 $(1,1)$、斜率为 $x^2$ 的曲线方程。",
          "solution": [
            "由 $y'=x^2$ 得 $y=\\int x^2 dx=\\frac13 x^3+C$。",
            "曲线过 $(1,1)$：$1=\\frac13\\times 1^3+C$，得 $C=\\frac23$。",
            "所求曲线方程为 $y=\\frac13 x^3+\\frac23$。"
          ],
          "answer": "$y=\\frac13 x^3+\\frac23$。",
          "source": "高等数学上册课件4.ppt",
          "pages": "第 10 页",
          "sectionId": "dut-3-1"
        },
        {
          "id": "e2-3-01",
          "label": "例 2",
          "problem": "用不定积分的定义求 $\\int \\frac{dx}{x}$。",
          "solution": [
            "当 $x>0$ 时 $(\\ln x)'=\\frac1x$，故 $\\ln x$ 是 $\\frac1x$ 在 $(0,+\\infty)$ 上的一个原函数。",
            "当 $x<0$ 时 $[\\ln(-x)]'=\\frac1{-x}\\cdot(-1)=\\frac1x$，故 $\\ln(-x)$ 是 $\\frac1x$ 在 $(-\\infty,0)$ 上的一个原函数。",
            "合并即 $\\ln|x|$ 是 $\\frac1x$ 在 $x\\neq 0$ 时的原函数，所以 $\\int\\frac{dx}{x}=\\ln|x|+C$。"
          ],
          "answer": "$\\ln|x|+C$。",
          "source": "高等数学上册课件4.ppt",
          "pages": "第 6 页",
          "sectionId": "dut-3-1"
        },
        {
          "id": "e-3-5-01",
          "sectionId": "dut-3-1",
          "label": "例 3",
          "problem": "求 $\\int\\frac{dx}{2x+3}$。",
          "solution": [
            "如何找到适合的 $u$？什么是我们熟悉的？$d\\ln u=\\frac{du}{u}$。",
            "令 $u=2x+3$，则 $\\int\\frac{dx}{2x+3}=\\frac{1}{2}\\int\\frac{d(2x+3)}{2x+3}=\\frac{1}{2}\\int\\frac{du}{u}$",
            "$=\\frac{1}{2}\\ln|u|+c=\\frac{1}{2}\\ln|2x+3|+c$。"
          ],
          "answer": "$\\frac{1}{2}\\ln|2x+3|+c$",
          "source": "3.2.3不定积分的计算.pdf",
          "pages": "4"
        },
        {
          "id": "e-3-5-02",
          "sectionId": "dut-3-1",
          "label": "例 4",
          "problem": "求 $\\int\\sqrt{a^2-x^2}\\,dx$，$a>0$。",
          "solution": [
            "与第一类换元法的思路不同，我们希望通过变量替换得到一个全新的被积函数 $g(t)$。",
            "令 $x=a\\sin t$（$|t|<\\frac{\\pi}{2}$），则 $dx=a\\cos t\\,dt$，$\\sqrt{a^2-x^2}=a\\cos t$",
            "$\\int\\sqrt{a^2-x^2}\\,dx=\\int a\\cos t\\cdot a\\cos t\\,dt=\\frac{a^2}{2}\\int(1+\\cos 2t)dt$",
            "$=\\frac{a^2}{2}t+\\frac{a^2}{4}\\sin 2t+c$。"
          ],
          "answer": "$\\frac{a^2}{2}t+\\frac{a^2}{4}\\sin 2t+c$，其中 $t=\\arcsin\\frac{x}{a}$；回代即 $\\frac{a^2}{2}\\arcsin\\frac{x}{a}+\\frac{x}{2}\\sqrt{a^2-x^2}+c$",
          "source": "3.2.3不定积分的计算.pdf",
          "pages": "6"
        },
        {
          "id": "e-3-5-03",
          "sectionId": "dut-3-1",
          "label": "例 5",
          "problem": "求 $\\int x\\sin x\\,dx$，并对照说明选择合适的 $u,dv$ 是关键。",
          "solution": [
            "令 $u=x$，$dv=\\sin x\\,dx$，则 $v=-\\cos x$，$du=dx$，于是",
            "$\\int x\\sin x\\,dx=\\int x\\,d(-\\cos x)=-x\\cos x-\\int(-\\cos x)dx=-x\\cos x+\\sin x+c$",
            "如果令 $u=\\sin x$，$dv=x\\,dx$，则 $\\int x\\sin x\\,dx=\\int\\sin x\\,d\\left(\\frac{x^2}{2}\\right)=\\frac{x^2}{2}\\sin x-\\frac{1}{2}\\int x^2\\cos x\\,dx$，更麻烦了！"
          ],
          "answer": "$-x\\cos x+\\sin x+c$",
          "source": "3.2.3不定积分的计算.pdf",
          "pages": "9"
        },
        {
          "id": "e2-3-03",
          "label": "例 6",
          "problem": "求 $\\int (3x^2-2x+1-5\\cos x)\\,dx$。",
          "solution": [
            "由运算性质拆开：原式 $=3\\int x^2 dx-2\\int x\\,dx+\\int dx-5\\int \\cos x\\,dx$。",
            "逐项积分得 $x^3-x^2+x-5\\sin x+C$（四个积分常数合并为一个）。"
          ],
          "answer": "$x^3-x^2+x-5\\sin x+C$。",
          "source": "高等数学上册课件4.ppt",
          "pages": "第 11–12 页",
          "sectionId": "dut-3-1"
        },
        {
          "id": "ex-dut-3-1-1",
          "sectionId": "dut-3-1",
          "label": "例 7",
          "problem": "设曲线通过点 $(1,2)$，且其上任一点处的切线斜率等于这点横坐标的两倍，求此曲线方程。",
          "solution": [
            "设曲线方程为 $y=f(x)$，由题意 $\\frac{dy}{dx}=2x$，即 $f(x)$ 是 $2x$ 的一个原函数。",
            "$y=\\int 2x\\,dx=x^2+C$。",
            "曲线过点 $(1,2)$：$2=1+C$，得 $C=1$。"
          ],
          "answer": "$y=x^2+1$",
          "source": "3.1 不定积分(1).pdf",
          "pages": "9"
        },
        {
          "id": "ex-dut-3-1-2",
          "sectionId": "dut-3-1",
          "label": "例 8",
          "problem": "求 $\\int x^2\\sqrt{x}\\,dx$。",
          "solution": [
            "化为幂函数：$x^2\\sqrt{x}=x^{\\frac52}$。",
            "由幂函数积分公式 $\\int x^\\mu dx=\\frac{x^{\\mu+1}}{\\mu+1}+C$：原式 $=\\frac{x^{\\frac52+1}}{\\frac52+1}+C=\\frac{2}{7}x^{\\frac72}+C$。"
          ],
          "answer": "$\\frac{2}{7}x^{\\frac72}+C$",
          "source": "3.1 不定积分(1).pdf",
          "pages": "15"
        },
        {
          "id": "ex-dut-3-1-3",
          "sectionId": "dut-3-1",
          "label": "例 9",
          "problem": "求 $\\int 2^x e^x\\,dx$。",
          "solution": [
            "合并底数：$2^x e^x=(2e)^x$。",
            "由 $\\int a^x dx=\\frac{a^x}{\\ln a}+C$：原式 $=\\frac{(2e)^x}{\\ln(2e)}+C=\\frac{2^x e^x}{1+\\ln 2}+C$。"
          ],
          "answer": "$\\frac{2^x e^x}{1+\\ln 2}+C$",
          "source": "3.1 不定积分(1).pdf",
          "pages": "16"
        },
        {
          "id": "ex-dut-3-1-4",
          "sectionId": "dut-3-1",
          "label": "例 10",
          "problem": "求 $\\int\\frac{x^4+1}{x^2+1}\\,dx$。",
          "solution": [
            "先做除法拆分：$\\frac{x^4+1}{x^2+1}=\\frac{(x^4-1)+2}{x^2+1}=x^2-1+\\frac{2}{x^2+1}$。",
            "逐项积分：原式 $=\\frac13 x^3-x+2\\arctan x+C$。"
          ],
          "answer": "$\\frac13 x^3-x+2\\arctan x+C$",
          "source": "3.1 不定积分(2).pdf",
          "pages": "2"
        },
        {
          "id": "ex-dut-3-1-5",
          "sectionId": "dut-3-1",
          "label": "例 11",
          "problem": "求 $\\int\\tan^2 x\\,dx$。",
          "solution": [
            "利用三角公式 $\\sec^2 x-\\tan^2 x=1$，即 $\\tan^2 x=\\sec^2 x-1$。",
            "原式 $=\\int(\\sec^2 x-1)dx=\\tan x-x+C$。"
          ],
          "answer": "$\\tan x-x+C$",
          "source": "3.1 不定积分(2).pdf",
          "pages": "3"
        },
        {
          "id": "ex-dut-3-1-6",
          "sectionId": "dut-3-1",
          "label": "例 12",
          "problem": "求 $\\int\\frac{dx}{\\sin^2 x\\cos^2 x}$。",
          "solution": [
            "利用 $\\sin^2 x+\\cos^2 x=1$ 拆项：原式 $=\\int\\frac{\\sin^2 x+\\cos^2 x}{\\sin^2 x\\cos^2 x}dx=\\int\\frac{dx}{\\cos^2 x}+\\int\\frac{dx}{\\sin^2 x}$。",
            "$=\\int\\sec^2 x\\,dx+\\int\\csc^2 x\\,dx=\\tan x-\\cot x+C$。"
          ],
          "answer": "$\\tan x-\\cot x+C$",
          "source": "3.1 不定积分(2).pdf",
          "pages": "4"
        },
        {
          "id": "ex-dut-3-1-7",
          "sectionId": "dut-3-1",
          "label": "例 13",
          "problem": "求 $\\int\\sin^2\\frac{x}{2}\\,dx$。",
          "solution": [
            "利用倍角公式降幂：$\\sin^2\\frac{x}{2}=\\frac{1-\\cos x}{2}$。",
            "原式 $=\\frac12\\int(1-\\cos x)dx=\\frac12(x-\\sin x)+C$。"
          ],
          "answer": "$\\frac12(x-\\sin x)+C$",
          "source": "3.1 不定积分(2).pdf",
          "pages": "5"
        },
        {
          "id": "ex-dut-3-1-8",
          "sectionId": "dut-3-1",
          "label": "例 14",
          "problem": "求 $\\int\\frac{\\cos 2x}{\\sin x+\\cos x}\\,dx$。",
          "solution": [
            "$\\cos 2x=\\cos^2 x-\\sin^2 x=(\\cos x-\\sin x)(\\cos x+\\sin x)$，与分母约去。",
            "原式 $=\\int(\\cos x-\\sin x)dx=\\sin x+\\cos x+C$。"
          ],
          "answer": "$\\sin x+\\cos x+C$",
          "source": "3.1 不定积分(2).pdf",
          "pages": "6"
        },
        {
          "id": "ex-dut-3-1-9",
          "sectionId": "dut-3-1",
          "label": "例 15",
          "problem": "求 $\\int\\sqrt{3x+2}\\,dx$。",
          "solution": [
            "线性函数类凑微分：$dx=\\frac13 d(3x+2)$，令 $u=3x+2$。",
            "原式 $=\\frac13\\int u^{\\frac12}du=\\frac13\\cdot\\frac23 u^{\\frac32}+C=\\frac29(3x+2)^{\\frac32}+C$。",
            "一般地：$\\int f(ax+b)dx=\\frac1a\\int f(ax+b)d(ax+b)$（$a\\neq 0$）。"
          ],
          "answer": "$\\frac29(3x+2)^{\\frac32}+C$",
          "source": "3.1 不定积分(2).pdf",
          "pages": "11"
        },
        {
          "id": "ex-dut-3-1-10",
          "sectionId": "dut-3-1",
          "label": "例 16",
          "problem": "求 $\\int\\frac{dx}{3-2x}$。",
          "solution": [
            "凑微分：$dx=-\\frac12 d(3-2x)$。",
            "原式 $=-\\frac12\\int\\frac{d(3-2x)}{3-2x}=-\\frac12\\ln|3-2x|+C$。"
          ],
          "answer": "$-\\frac12\\ln|3-2x|+C$",
          "source": "3.1 不定积分(2).pdf",
          "pages": "12"
        },
        {
          "id": "ex-dut-3-1-11",
          "sectionId": "dut-3-1",
          "label": "例 17",
          "problem": "求 $\\int 2x e^{x^2}\\,dx$。",
          "solution": [
            "幂函数类：$2x\\,dx=d(x^2)$，令 $u=x^2$。",
            "原式 $=\\int e^u du=e^u+C=e^{x^2}+C$。",
            "一般地：$\\int x^{\\mu-1}f(x^\\mu)dx=\\frac1\\mu\\int f(x^\\mu)d(x^\\mu)$（$\\mu\\neq 0$）。"
          ],
          "answer": "$e^{x^2}+C$",
          "source": "3.1 不定积分(2).pdf",
          "pages": "13"
        },
        {
          "id": "ex-dut-3-1-12",
          "sectionId": "dut-3-1",
          "label": "例 18",
          "problem": "求 $\\int\\frac{1}{x^2}\\sin\\frac1x\\,dx$。",
          "solution": [
            "凑微分：$\\frac{dx}{x^2}=-d\\left(\\frac1x\\right)$，令 $u=\\frac1x$。",
            "原式 $=-\\int\\sin u\\,du=\\cos u+C=\\cos\\frac1x+C$。"
          ],
          "answer": "$\\cos\\frac1x+C$",
          "source": "3.1 不定积分(2).pdf",
          "pages": "14"
        },
        {
          "id": "ex-dut-3-1-13",
          "sectionId": "dut-3-1",
          "label": "例 19",
          "problem": "求 $\\int\\frac{e^{\\sqrt{3x}}}{\\sqrt{3x}}\\,dx$。",
          "solution": [
            "令 $u=\\sqrt{3x}$，则 $du=\\frac{3}{2\\sqrt{3x}}dx$，即 $\\frac{dx}{\\sqrt{3x}}=\\frac23 du$。",
            "原式 $=\\frac23\\int e^u du=\\frac23 e^u+C=\\frac23 e^{\\sqrt{3x}}+C$。"
          ],
          "answer": "$\\frac23 e^{\\sqrt{3x}}+C$",
          "source": "3.1 不定积分(2).pdf",
          "pages": "15"
        },
        {
          "id": "ex-dut-3-1-14",
          "sectionId": "dut-3-1",
          "label": "例 20",
          "problem": "求 $\\int\\frac{dx}{x(1+2\\ln x)}$。",
          "solution": [
            "对数函数类：$\\frac{dx}{x}=d(\\ln x)$，原式 $=\\int\\frac{d(\\ln x)}{1+2\\ln x}=\\frac12\\int\\frac{d(1+2\\ln x)}{1+2\\ln x}$。",
            "$=\\frac12\\ln|1+2\\ln x|+C$。",
            "一般地：$\\int\\frac1x f(\\ln x)dx=\\int f(\\ln x)d(\\ln x)$。"
          ],
          "answer": "$\\frac12\\ln|1+2\\ln x|+C$",
          "source": "3.1 不定积分(2).pdf",
          "pages": "16"
        },
        {
          "id": "ex-dut-3-1-15",
          "sectionId": "dut-3-1",
          "label": "例 21",
          "problem": "求 $\\int\\frac{e^x}{1+e^{2x}}\\,dx$。",
          "solution": [
            "指数函数类：$e^x dx=d(e^x)$，令 $u=e^x$。",
            "原式 $=\\int\\frac{du}{1+u^2}=\\arctan u+C=\\arctan e^x+C$。",
            "一般地：$\\int e^x f(e^x)dx=\\int f(e^x)d(e^x)$。"
          ],
          "answer": "$\\arctan e^x+C$",
          "source": "3.1 不定积分(2).pdf",
          "pages": "17"
        },
        {
          "id": "ex-dut-3-1-16",
          "sectionId": "dut-3-1",
          "label": "例 22",
          "problem": "求 $\\int\\frac{(\\arctan x)^2}{1+x^2}\\,dx$。",
          "solution": [
            "反三角函数类：$\\frac{dx}{1+x^2}=d(\\arctan x)$，令 $u=\\arctan x$。",
            "原式 $=\\int u^2 du=\\frac13 u^3+C=\\frac13(\\arctan x)^3+C$。",
            "一般地：$\\int\\frac{1}{1+x^2}f(\\arctan x)dx=\\int f(\\arctan x)d(\\arctan x)$。"
          ],
          "answer": "$\\frac13(\\arctan x)^3+C$",
          "source": "3.1 不定积分(2).pdf",
          "pages": "18"
        },
        {
          "id": "ex-dut-3-1-17",
          "sectionId": "dut-3-1",
          "label": "例 23",
          "problem": "求 $\\int\\frac{dx}{\\sqrt{4-x^2}\\,\\arcsin\\frac{x}{2}}$。",
          "solution": [
            "注意 $d\\left(\\arcsin\\frac{x}{2}\\right)=\\frac{dx}{\\sqrt{4-x^2}}$。",
            "原式 $=\\int\\frac{d\\left(\\arcsin\\frac{x}{2}\\right)}{\\arcsin\\frac{x}{2}}=\\ln\\left|\\arcsin\\frac{x}{2}\\right|+C$。",
            "一般地：$\\int\\frac{1}{\\sqrt{1-x^2}}f(\\arcsin x)dx=\\int f(\\arcsin x)d(\\arcsin x)$。"
          ],
          "answer": "$\\ln\\left|\\arcsin\\frac{x}{2}\\right|+C$",
          "source": "3.1 不定积分(2).pdf",
          "pages": "19"
        },
        {
          "id": "ex-dut-3-1-18",
          "sectionId": "dut-3-1",
          "label": "例 24",
          "problem": "求 $\\int\\frac{dx}{x^2-a^2}$（$a\\neq 0$）。",
          "solution": [
            "分式分解：$\\frac{1}{x^2-a^2}=\\frac{1}{2a}\\left(\\frac{1}{x-a}-\\frac{1}{x+a}\\right)$。",
            "原式 $=\\frac{1}{2a}\\left(\\int\\frac{d(x-a)}{x-a}-\\int\\frac{d(x+a)}{x+a}\\right)=\\frac{1}{2a}\\ln\\left|\\frac{x-a}{x+a}\\right|+C$。",
            "类似可得 $\\int\\frac{dx}{a^2-x^2}=\\frac{1}{2a}\\ln\\left|\\frac{x+a}{x-a}\\right|+C$。"
          ],
          "answer": "$\\frac{1}{2a}\\ln\\left|\\frac{x-a}{x+a}\\right|+C$",
          "source": "3.1 不定积分(2).pdf",
          "pages": "22"
        },
        {
          "id": "ex-dut-3-1-19",
          "sectionId": "dut-3-1",
          "label": "例 25",
          "problem": "求 $\\int\\tan x\\,dx$ 与 $\\int\\cot x\\,dx$。",
          "solution": [
            "$\\int\\tan x\\,dx=\\int\\frac{\\sin x}{\\cos x}dx=-\\int\\frac{d(\\cos x)}{\\cos x}=-\\ln|\\cos x|+C$。",
            "$\\int\\cot x\\,dx=\\int\\frac{\\cos x}{\\sin x}dx=\\int\\frac{d(\\sin x)}{\\sin x}=\\ln|\\sin x|+C$。"
          ],
          "answer": "$\\int\\tan x\\,dx=-\\ln|\\cos x|+C$；$\\int\\cot x\\,dx=\\ln|\\sin x|+C$",
          "source": "3.1 不定积分(2).pdf",
          "pages": "23-24"
        },
        {
          "id": "ex-dut-3-1-20",
          "sectionId": "dut-3-1",
          "label": "例 26",
          "problem": "求 $\\int\\sec x\\,dx$（两种解法）。",
          "solution": [
            "解法一：原式 $=\\int\\frac{\\cos x}{\\cos^2 x}dx=\\int\\frac{d(\\sin x)}{1-\\sin^2 x}=\\frac12\\ln\\left|\\frac{1+\\sin x}{1-\\sin x}\\right|+C$（用例 24 公式）。",
            "$=\\frac12\\ln\\frac{(1+\\sin x)^2}{\\cos^2 x}+C=\\ln\\left|\\frac{1+\\sin x}{\\cos x}\\right|+C=\\ln|\\sec x+\\tan x|+C$。",
            "解法二：分子分母同乘 $\\sec x+\\tan x$：原式 $=\\int\\frac{\\sec^2 x+\\sec x\\tan x}{\\sec x+\\tan x}dx=\\int\\frac{d(\\sec x+\\tan x)}{\\sec x+\\tan x}=\\ln|\\sec x+\\tan x|+C$。"
          ],
          "answer": "$\\ln|\\sec x+\\tan x|+C$",
          "source": "3.1 不定积分(2).pdf",
          "pages": "25"
        },
        {
          "id": "ex-dut-3-1-21",
          "sectionId": "dut-3-1",
          "label": "例 27",
          "problem": "求 $\\int\\csc x\\,dx$（两种解法）。",
          "solution": [
            "解法一：原式 $=\\int\\frac{\\sin x}{\\sin^2 x}dx=-\\int\\frac{d(\\cos x)}{1-\\cos^2 x}=\\frac12\\ln\\left|\\frac{1-\\cos x}{1+\\cos x}\\right|+C$。",
            "$=\\frac12\\ln\\frac{(1-\\cos x)^2}{\\sin^2 x}+C=\\ln\\left|\\frac{1-\\cos x}{\\sin x}\\right|+C=\\ln|\\csc x-\\cot x|+C$。",
            "解法二：分子分母同乘 $\\csc x-\\cot x$：由 $d(\\csc x-\\cot x)=\\csc x(\\csc x-\\cot x)dx$，原式 $=\\int\\frac{d(\\csc x-\\cot x)}{\\csc x-\\cot x}=\\ln|\\csc x-\\cot x|+C$。",
            "还可利用 $\\csc x=\\sec\\left(x-\\frac{\\pi}{2}\\right)$ 化为例 26 计算，结果相同。"
          ],
          "answer": "$\\ln|\\csc x-\\cot x|+C$",
          "source": "3.1 不定积分(2).pdf",
          "pages": "26-27"
        },
        {
          "id": "ex-dut-3-1-22",
          "sectionId": "dut-3-1",
          "label": "例 28",
          "problem": "求 $\\int\\cos 3x\\cos 2x\\,dx$。",
          "solution": [
            "积化和差：$\\cos x\\cos y=\\frac12[\\cos(x+y)+\\cos(x-y)]$，故 $\\cos 3x\\cos 2x=\\frac12(\\cos 5x+\\cos x)$。",
            "原式 $=\\frac12\\int(\\cos x+\\cos 5x)dx=\\frac12\\sin x+\\frac{1}{10}\\sin 5x+C$。",
            "一般地，$\\int\\sin mx\\cos nx\\,dx$、$\\int\\sin mx\\sin nx\\,dx$、$\\int\\cos mx\\cos nx\\,dx$（$m\\neq n$）都可用积化和差公式计算。"
          ],
          "answer": "$\\frac12\\sin x+\\frac{1}{10}\\sin 5x+C$",
          "source": "3.1 不定积分(2).pdf",
          "pages": "29"
        },
        {
          "id": "ex-dut-3-1-23",
          "sectionId": "dut-3-1",
          "label": "例 29",
          "problem": "求 $\\int\\sin^2 x\\cos^5 x\\,dx$。",
          "solution": [
            "$\\cos$ 的次数为奇数：拆出一个 $\\cos x$ 凑微分，$\\cos x\\,dx=d(\\sin x)$。",
            "原式 $=\\int\\sin^2 x(1-\\sin^2 x)^2 d(\\sin x)=\\int(\\sin^2 x-2\\sin^4 x+\\sin^6 x)d(\\sin x)$。",
            "$=\\frac13\\sin^3 x-\\frac25\\sin^5 x+\\frac17\\sin^7 x+C$。",
            "一般结论：$\\int\\sin^m x\\cos^n x\\,dx$，$m,n$ 至少一个为奇数时凑微分化多项式；都为偶数时用倍角公式降幂；也可用分部积分。"
          ],
          "answer": "$\\frac13\\sin^3 x-\\frac25\\sin^5 x+\\frac17\\sin^7 x+C$",
          "source": "3.1 不定积分(2).pdf",
          "pages": "30、32"
        },
        {
          "id": "ex-dut-3-1-24",
          "sectionId": "dut-3-1",
          "label": "例 30",
          "problem": "求 $\\int\\cos^2 x\\,dx$。",
          "solution": [
            "偶次幂用倍角公式降幂：$\\cos^2 x=\\frac{1+\\cos 2x}{2}$。",
            "原式 $=\\frac12\\int(1+\\cos 2x)dx=\\frac12 x+\\frac14\\int\\cos 2x\\,d(2x)=\\frac12 x+\\frac14\\sin 2x+C$。"
          ],
          "answer": "$\\frac12 x+\\frac14\\sin 2x+C$",
          "source": "3.1 不定积分(2).pdf",
          "pages": "31"
        },
        {
          "id": "ex-dut-3-1-25",
          "sectionId": "dut-3-1",
          "label": "例 31",
          "problem": "求 $\\int\\tan^3 x\\sec^2 x\\,dx$（两种解法，并说明答案形式不同但只差常数）。",
          "solution": [
            "解法一：$\\sec^2 x\\,dx=d(\\tan x)$，原式 $=\\int\\tan^3 x\\,d(\\tan x)=\\frac14\\tan^4 x+C$。",
            "解法二：$\\sec x\\tan x\\,dx=d(\\sec x)$，原式 $=\\int\\tan^2 x\\sec x\\,d(\\sec x)=\\int(\\sec^2 x-1)\\sec x\\,d(\\sec x)=\\frac14\\sec^4 x-\\frac12\\sec^2 x+C$。",
            "对照：$\\frac14\\tan^4 x=\\frac14(\\sec^2 x-1)^2=\\frac14\\sec^4 x-\\frac12\\sec^2 x+\\frac14$，两答案只差常数 $\\frac14$。",
            "说明：观察重点不同，所得解的形式不同，但最多相差一个常数；可通过求导验证答案。"
          ],
          "answer": "$\\frac14\\tan^4 x+C$（或 $\\frac14\\sec^4 x-\\frac12\\sec^2 x+C$）",
          "source": "3.1 不定积分(2).pdf",
          "pages": "33-34"
        },
        {
          "id": "ex-dut-3-1-26",
          "sectionId": "dut-3-1",
          "label": "例 32",
          "problem": "求 $\\int\\left(1-\\frac{1}{x^2}\\right)e^{x+\\frac1x}\\,dx$。",
          "solution": [
            "部分项求导观察：$\\left(x+\\frac1x\\right)'=1-\\frac{1}{x^2}$，恰好是前面的因子。",
            "原式 $=\\int e^{x+\\frac1x}d\\left(x+\\frac1x\\right)=e^{x+\\frac1x}+C$。",
            "说明：对部分项求导观察，有助于凑微分。"
          ],
          "answer": "$e^{x+\\frac1x}+C$",
          "source": "3.1 不定积分(2).pdf",
          "pages": "35"
        },
        {
          "id": "ex-dut-3-1-27",
          "sectionId": "dut-3-1",
          "label": "例 33",
          "problem": "求 $\\int\\frac{dx}{1+e^x}$（两种解法）。",
          "solution": [
            "解法一（加减项技巧）：$\\frac{1}{1+e^x}=\\frac{1+e^x-e^x}{1+e^x}=1-\\frac{e^x}{1+e^x}$，原式 $=\\int dx-\\int\\frac{d(1+e^x)}{1+e^x}=x-\\ln(1+e^x)+C$。",
            "解法二（乘除项＋分式分解技巧）：原式 $=\\int\\frac{e^x}{e^x(1+e^x)}dx=\\int\\frac{d(e^x)}{e^x(1+e^x)}=\\int\\frac{d(e^x)}{e^x}-\\int\\frac{d(1+e^x)}{1+e^x}$。",
            "$=\\ln e^x-\\ln(1+e^x)+C=x-\\ln(1+e^x)+C$。"
          ],
          "answer": "$x-\\ln(1+e^x)+C$",
          "source": "3.1 不定积分(2).pdf",
          "pages": "36"
        },
        {
          "id": "ex-dut-3-1-28",
          "sectionId": "dut-3-1",
          "label": "例 34",
          "problem": "求 $\\int\\frac{dx}{\\sqrt{2x+3}+\\sqrt{2x-1}}$。",
          "solution": [
            "分式有理化：分子分母同乘 $\\sqrt{2x+3}-\\sqrt{2x-1}$，分母变为 $(2x+3)-(2x-1)=4$。",
            "原式 $=\\frac14\\int(\\sqrt{2x+3}-\\sqrt{2x-1})dx=\\frac18\\int\\sqrt{2x+3}\\,d(2x+3)-\\frac18\\int\\sqrt{2x-1}\\,d(2x-1)$。",
            "$=\\frac{1}{12}(2x+3)^{\\frac32}-\\frac{1}{12}(2x-1)^{\\frac32}+C$。"
          ],
          "answer": "$\\frac{1}{12}(2x+3)^{\\frac32}-\\frac{1}{12}(2x-1)^{\\frac32}+C$",
          "source": "3.1 不定积分(2).pdf",
          "pages": "37"
        },
        {
          "id": "ex-dut-3-1-29",
          "sectionId": "dut-3-1",
          "label": "例 35",
          "problem": "求 $\\int\\frac{1-x}{\\sqrt{9-4x^2}}\\,dx$。",
          "solution": [
            "拆分计算：原式 $=\\int\\frac{dx}{\\sqrt{9-4x^2}}-\\int\\frac{x\\,dx}{\\sqrt{9-4x^2}}$。",
            "第一项：$=\\frac12\\int\\frac{d(2x)}{\\sqrt{3^2-(2x)^2}}=\\frac12\\arcsin\\frac{2x}{3}$。",
            "第二项：$-\\int\\frac{x\\,dx}{\\sqrt{9-4x^2}}=\\frac18\\int\\frac{d(9-4x^2)}{\\sqrt{9-4x^2}}=\\frac14\\sqrt{9-4x^2}$。",
            "合并：原式 $=\\frac12\\arcsin\\frac{2x}{3}+\\frac14\\sqrt{9-4x^2}+C$。"
          ],
          "answer": "$\\frac12\\arcsin\\frac{2x}{3}+\\frac14\\sqrt{9-4x^2}+C$",
          "source": "3.1 不定积分(2).pdf",
          "pages": "38"
        },
        {
          "id": "ex-dut-3-1-30",
          "sectionId": "dut-3-1",
          "label": "例 36",
          "problem": "求 $\\int\\frac{x+3}{x^2-5x+6}\\,dx$。",
          "solution": [
            "分母分解：$x^2-5x+6=(x-2)(x-3)$，设 $\\frac{x+3}{(x-2)(x-3)}=\\frac{A}{x-2}+\\frac{B}{x-3}$。",
            "通分比较：$x+3=A(x-3)+B(x-2)=(A+B)x-(3A+2B)$，得 $A+B=1$，$-3A-2B=3$，解出 $A=-5$，$B=6$。",
            "原式 $=\\int\\left(\\frac{-5}{x-2}+\\frac{6}{x-3}\\right)dx=-5\\ln|x-2|+6\\ln|x-3|+C$。"
          ],
          "answer": "$-5\\ln|x-2|+6\\ln|x-3|+C$",
          "source": "3.1 不定积分(3).pdf",
          "pages": "7"
        },
        {
          "id": "ex-dut-3-1-31",
          "sectionId": "dut-3-1",
          "label": "例 37",
          "problem": "求 $\\int\\frac{dx}{(1+2x)(1+x^2)}$。",
          "solution": [
            "设 $\\frac{1}{(1+2x)(1+x^2)}=\\frac{A}{1+2x}+\\frac{Bx+C}{1+x^2}$，则 $1=A(1+x^2)+(Bx+C)(1+2x)$。",
            "比较系数：$A+2B=0$，$B+2C=0$，$A+C=1$，解出 $A=\\frac45$，$B=-\\frac25$，$C=\\frac15$。",
            "原式 $=\\frac25\\int\\frac{d(1+2x)}{1+2x}-\\frac15\\int\\frac{d(1+x^2)}{1+x^2}+\\frac15\\int\\frac{dx}{1+x^2}$。",
            "$=\\frac25\\ln|1+2x|-\\frac15\\ln(1+x^2)+\\frac15\\arctan x+C$。"
          ],
          "answer": "$\\frac25\\ln|1+2x|-\\frac15\\ln(1+x^2)+\\frac15\\arctan x+C$",
          "source": "3.1 不定积分(3).pdf",
          "pages": "8"
        },
        {
          "id": "ex-dut-3-1-32",
          "sectionId": "dut-3-1",
          "label": "例 38",
          "problem": "求 $\\int\\frac{3x^5-x^4-6x^3+3x^2+3x}{x^3+x^2-x-1}\\,dx$。",
          "solution": [
            "假分式先做多项式长除法：被积函数 $=3x^2-4x+1+\\frac{x^2+1}{x^3+x^2-x-1}$。",
            "分母 $x^3+x^2-x-1=(x-1)(x+1)^2$，设 $\\frac{x^2+1}{(x-1)(x+1)^2}=\\frac{A}{x-1}+\\frac{B}{x+1}+\\frac{C}{(x+1)^2}$。",
            "比较系数得 $A=\\frac12$，$B=\\frac12$，$C=-1$。",
            "原式 $=\\int\\left(3x^2-4x+1+\\frac{1}{2(x-1)}+\\frac{1}{2(x+1)}-\\frac{1}{(x+1)^2}\\right)dx$。",
            "$=x^3-2x^2+x+\\frac12\\ln|x^2-1|+\\frac{1}{x+1}+C$。"
          ],
          "answer": "$x^3-2x^2+x+\\frac12\\ln|x^2-1|+\\frac{1}{x+1}+C$",
          "source": "3.1 不定积分(3).pdf",
          "pages": "9-10"
        },
        {
          "id": "ex-dut-3-1-33",
          "sectionId": "dut-3-1",
          "label": "例 39",
          "problem": "求 $\\int\\frac{2x^2-x-1}{x^3+1}\\,dx$（两种解法）。",
          "solution": [
            "解法一（部分分式）：$x^3+1=(x+1)(x^2-x+1)$，设被积函数 $=\\frac{A}{x+1}+\\frac{Bx+C}{x^2-x+1}$，比较系数解出 $A=\\frac23$，$B=\\frac43$，$C=-\\frac53$，逐项积分（二次项凑微分＋配方）。",
            "解法二（灵活拆分）：$\\frac{2x^2-x-1}{x^3+1}=\\frac{2x^2}{x^3+1}-\\frac{x+1}{(x+1)(x^2-x+1)}=\\frac{2x^2}{x^3+1}-\\frac{1}{x^2-x+1}$。",
            "第一项 $=\\frac23\\int\\frac{d(x^3+1)}{x^3+1}=\\frac23\\ln|x^3+1|$；第二项配方 $x^2-x+1=\\left(x-\\frac12\\right)^2+\\frac34$，得 $\\frac{2}{\\sqrt3}\\arctan\\frac{2x-1}{\\sqrt3}$。",
            "原式 $=\\frac23\\ln|x^3+1|-\\frac{2}{\\sqrt3}\\arctan\\frac{2x-1}{\\sqrt3}+C$。",
            "说明：有理函数的积分可根据函数特点，灵活应用分式分解等技巧，解法二明显更简。"
          ],
          "answer": "$\\frac23\\ln|x^3+1|-\\frac{2}{\\sqrt3}\\arctan\\frac{2x-1}{\\sqrt3}+C$",
          "source": "3.1 不定积分(3).pdf",
          "pages": "11-12"
        },
        {
          "id": "ex-dut-3-1-34",
          "sectionId": "dut-3-1",
          "label": "例 40",
          "problem": "求 $\\int\\frac{\\sin x}{1+\\sin x+\\cos x}\\,dx$（万能置换）。",
          "solution": [
            "令 $u=\\tan\\frac{x}{2}$，则 $\\sin x=\\frac{2u}{1+u^2}$，$\\cos x=\\frac{1-u^2}{1+u^2}$，$dx=\\frac{2}{1+u^2}du$。",
            "原式 $=\\int\\frac{2u}{(1+u)(1+u^2)}du=\\int\\left(\\frac{1+u}{1+u^2}-\\frac{1}{1+u}\\right)du$。",
            "$=\\arctan u+\\frac12\\ln(1+u^2)-\\ln|1+u|+C$。",
            "回代 $u=\\tan\\frac{x}{2}$：原式 $=\\frac{x}{2}+\\ln\\left|\\sec\\frac{x}{2}\\right|-\\ln\\left|1+\\tan\\frac{x}{2}\\right|+C$。"
          ],
          "answer": "$\\frac{x}{2}+\\ln\\left|\\sec\\frac{x}{2}\\right|-\\ln\\left|1+\\tan\\frac{x}{2}\\right|+C$",
          "source": "3.1 不定积分(3).pdf",
          "pages": "14"
        },
        {
          "id": "ex-dut-3-1-35",
          "sectionId": "dut-3-1",
          "label": "例 41",
          "problem": "求 $\\int\\frac{dx}{\\sin x+\\cos x}$（两种解法，体会简便计算）。",
          "solution": [
            "解法一（万能置换）：令 $u=\\tan\\frac{x}{2}$，原式 $=\\int\\frac{2\\,du}{1+2u-u^2}=-2\\int\\frac{du}{(u-1)^2-2}$。",
            "$=-\\frac{\\sqrt2}{2}\\ln\\left|\\frac{u-1-\\sqrt2}{u-1+\\sqrt2}\\right|+C=-\\frac{\\sqrt2}{2}\\ln\\left|\\frac{\\tan\\frac{x}{2}-1-\\sqrt2}{\\tan\\frac{x}{2}-1+\\sqrt2}\\right|+C$。",
            "解法二（辅助角公式）：$\\sin x+\\cos x=\\sqrt2\\cos\\left(x-\\frac{\\pi}{4}\\right)$。",
            "原式 $=\\frac{\\sqrt2}{2}\\int\\sec\\left(x-\\frac{\\pi}{4}\\right)d\\left(x-\\frac{\\pi}{4}\\right)=\\frac{\\sqrt2}{2}\\ln\\left|\\sec\\left(x-\\frac{\\pi}{4}\\right)+\\tan\\left(x-\\frac{\\pi}{4}\\right)\\right|+C$。",
            "说明：要注意综合使用基本积分法，简便计算——解法二比万能置换简洁得多。"
          ],
          "answer": "$\\frac{\\sqrt2}{2}\\ln\\left|\\sec\\left(x-\\frac{\\pi}{4}\\right)+\\tan\\left(x-\\frac{\\pi}{4}\\right)\\right|+C$",
          "source": "3.1 不定积分(3).pdf",
          "pages": "15-16"
        },
        {
          "id": "ex-dut-3-1-36",
          "sectionId": "dut-3-1",
          "label": "例 42",
          "problem": "求 $\\int\\frac{\\cos^3 x-2\\cos x}{1+\\sin^2 x+\\sin^4 x}\\,dx$。",
          "solution": [
            "分子 $\\cos^3 x-2\\cos x=(\\cos^2 x-2)\\cos x=-(\\sin^2 x+1)\\cos x$，令 $t=\\sin x$。",
            "原式 $=-\\int\\frac{t^2+1}{t^4+t^2+1}dt$。",
            "因式分解 $t^4+t^2+1=(t^2+t+1)(t^2-t+1)$，且 $\\frac{t^2+1}{t^4+t^2+1}=\\frac12\\left(\\frac{1}{t^2+t+1}+\\frac{1}{t^2-t+1}\\right)$。",
            "配方积分：$\\int\\frac{dt}{t^2\\pm t+1}=\\frac{2}{\\sqrt3}\\arctan\\frac{2t\\pm1}{\\sqrt3}$。",
            "原式 $=-\\frac{1}{\\sqrt3}\\arctan\\frac{2\\sin x+1}{\\sqrt3}-\\frac{1}{\\sqrt3}\\arctan\\frac{2\\sin x-1}{\\sqrt3}+C$。"
          ],
          "answer": "$-\\frac{1}{\\sqrt3}\\left(\\arctan\\frac{2\\sin x+1}{\\sqrt3}+\\arctan\\frac{2\\sin x-1}{\\sqrt3}\\right)+C$",
          "source": "3.1 不定积分(3).pdf",
          "pages": "17-18"
        },
        {
          "id": "ex-dut-3-1-37",
          "sectionId": "dut-3-1",
          "label": "例 43",
          "problem": "求 $\\int\\frac{dx}{\\sqrt{x^2+a^2}}$（$a>0$）。",
          "solution": [
            "三角代换：令 $x=a\\tan t$，$t\\in\\left(-\\frac{\\pi}{2},\\frac{\\pi}{2}\\right)$，则 $dx=a\\sec^2 t\\,dt$，$\\sqrt{x^2+a^2}=a\\sec t$。",
            "原式 $=\\int\\frac{a\\sec^2 t}{a\\sec t}dt=\\int\\sec t\\,dt=\\ln|\\sec t+\\tan t|+C_1$。",
            "回代 $\\tan t=\\frac{x}{a}$，$\\sec t=\\frac{\\sqrt{x^2+a^2}}{a}$：原式 $=\\ln\\left|\\frac{x+\\sqrt{x^2+a^2}}{a}\\right|+C_1=\\ln\\left|x+\\sqrt{x^2+a^2}\\right|+C$。"
          ],
          "answer": "$\\ln\\left|x+\\sqrt{x^2+a^2}\\right|+C$",
          "source": "3.1 不定积分(3).pdf",
          "pages": "21"
        },
        {
          "id": "ex-dut-3-1-38",
          "sectionId": "dut-3-1",
          "label": "例 44",
          "problem": "求 $\\int\\frac{dx}{\\sqrt{x^2-a^2}}$（$a>0$）。",
          "solution": [
            "被积函数定义域为 $(-\\infty,-a)\\cup(a,+\\infty)$。先在 $(a,+\\infty)$ 内：令 $x=a\\sec t$，$t\\in\\left(0,\\frac{\\pi}{2}\\right)$，$dx=a\\sec t\\tan t\\,dt$，$\\sqrt{x^2-a^2}=a\\tan t$。",
            "原式 $=\\int\\sec t\\,dt=\\ln|\\sec t+\\tan t|+C_1=\\ln\\left|\\frac{x+\\sqrt{x^2-a^2}}{a}\\right|+C_1=\\ln\\left|x+\\sqrt{x^2-a^2}\\right|+C$。",
            "在 $(-\\infty,-a)$ 内：令 $x=-u$（$u>a$），原式 $=-\\int\\frac{du}{\\sqrt{u^2-a^2}}=-\\ln\\left|u+\\sqrt{u^2-a^2}\\right|+C_1$。",
            "回代并有理化：$=\\ln\\left|\\frac{1}{-x+\\sqrt{x^2-a^2}}\\right|+C_1=\\ln\\left|x+\\sqrt{x^2-a^2}\\right|+C$，两区间公式统一。"
          ],
          "answer": "$\\ln\\left|x+\\sqrt{x^2-a^2}\\right|+C$",
          "source": "3.1 不定积分(3).pdf",
          "pages": "22-23"
        },
        {
          "id": "ex-dut-3-1-39",
          "sectionId": "dut-3-1",
          "label": "例 45",
          "problem": "求 $\\int\\frac{\\sqrt{x-1}}{x}\\,dx$。",
          "solution": [
            "根式代换：令 $t=\\sqrt{x-1}$（$t\\geq 0$），则 $x=t^2+1$，$dx=2t\\,dt$。",
            "原式 $=\\int\\frac{t}{t^2+1}\\cdot 2t\\,dt=2\\int\\left(1-\\frac{1}{t^2+1}\\right)dt=2(t-\\arctan t)+C$。",
            "回代：原式 $=2\\sqrt{x-1}-2\\arctan\\sqrt{x-1}+C$。"
          ],
          "answer": "$2\\sqrt{x-1}-2\\arctan\\sqrt{x-1}+C$",
          "source": "3.1 不定积分(3).pdf",
          "pages": "26"
        },
        {
          "id": "ex-dut-3-1-40",
          "sectionId": "dut-3-1",
          "label": "例 46",
          "problem": "求 $\\int\\frac{1}{x}\\sqrt{\\frac{1+x}{1-x}}\\,dx$（$0<x<1$）。",
          "solution": [
            "根式代换：令 $t=\\sqrt{\\frac{1+x}{1-x}}$（$t>0$），则 $x=\\frac{t^2-1}{t^2+1}$，$dx=\\frac{4t}{(t^2+1)^2}dt$。",
            "原式 $=\\int\\frac{t^2+1}{t^2-1}\\cdot t\\cdot\\frac{4t}{(t^2+1)^2}dt=\\int\\frac{4t^2}{(t^2-1)(t^2+1)}dt=2\\int\\left(\\frac{1}{t^2-1}+\\frac{1}{t^2+1}\\right)dt$。",
            "$=\\ln\\left|\\frac{t-1}{t+1}\\right|+2\\arctan t+C$。",
            "回代：$\\frac{t-1}{t+1}=\\frac{\\sqrt{1+x}-\\sqrt{1-x}}{\\sqrt{1+x}+\\sqrt{1-x}}=\\frac{1-\\sqrt{1-x^2}}{x}$。",
            "原式 $=\\ln\\left|\\frac{1-\\sqrt{1-x^2}}{x}\\right|+2\\arctan\\sqrt{\\frac{1+x}{1-x}}+C$。"
          ],
          "answer": "$\\ln\\left|\\frac{1-\\sqrt{1-x^2}}{x}\\right|+2\\arctan\\sqrt{\\frac{1+x}{1-x}}+C$",
          "source": "3.1 不定积分(3).pdf",
          "pages": "27"
        },
        {
          "id": "ex-dut-3-1-41",
          "sectionId": "dut-3-1",
          "label": "例 47",
          "problem": "求 $\\int\\frac{dx}{x(x^7+2)}$。",
          "solution": [
            "分母次数较高，用倒代换：令 $x=\\frac1t$（$t\\neq 0$），则 $dx=-\\frac{1}{t^2}dt$。",
            "原式 $=\\int\\frac{1}{\\frac1t\\left(\\frac{1}{t^7}+2\\right)}\\cdot\\left(-\\frac{1}{t^2}\\right)dt=-\\int\\frac{t^6}{1+2t^7}dt=-\\frac{1}{14}\\int\\frac{d(1+2t^7)}{1+2t^7}$。",
            "$=-\\frac{1}{14}\\ln|1+2t^7|+C=-\\frac{1}{14}\\ln\\left|\\frac{x^7+2}{x^7}\\right|+C$。",
            "$=-\\frac{1}{14}\\ln|x^7+2|+\\frac12\\ln|x|+C$。"
          ],
          "answer": "$-\\frac{1}{14}\\ln|x^7+2|+\\frac12\\ln|x|+C$",
          "source": "3.1 不定积分(3).pdf",
          "pages": "29"
        },
        {
          "id": "ex-dut-3-1-42",
          "sectionId": "dut-3-1",
          "label": "例 48",
          "problem": "求 $\\int\\frac{dx}{x\\sqrt{x^2-1}}$（$x>1$），体会一题多解。",
          "solution": [
            "解法一（三角代换）：令 $x=\\sec t$，$t\\in\\left(0,\\frac{\\pi}{2}\\right)$，$dx=\\sec t\\tan t\\,dt$，原式 $=\\int dt=t+C=\\operatorname{arcsec} x+C$。",
            "解法二（根式代换）：令 $t=\\sqrt{x^2-1}$，则 $x^2=t^2+1$，$x\\,dx=t\\,dt$；原式 $=\\int\\frac{x\\,dx}{x^2\\sqrt{x^2-1}}=\\int\\frac{t\\,dt}{(t^2+1)t}=\\arctan t+C=\\arctan\\sqrt{x^2-1}+C$。",
            "解法三（倒代换）：令 $x=\\frac1t$（$0<t<1$），原式 $=-\\int\\frac{dt}{\\sqrt{1-t^2}}=-\\arcsin t+C=-\\arcsin\\frac1x+C$。",
            "三个答案只差常数：$x>1$ 时 $\\operatorname{arcsec} x=\\arctan\\sqrt{x^2-1}=\\arccos\\frac1x$，而 $-\\arcsin\\frac1x=\\arccos\\frac1x-\\frac{\\pi}{2}$。"
          ],
          "answer": "$\\operatorname{arcsec} x+C$（或 $\\arctan\\sqrt{x^2-1}+C$、$-\\arcsin\\frac1x+C$）",
          "source": "3.1 不定积分(3).pdf",
          "pages": "30-31"
        },
        {
          "id": "ex-dut-3-1-43",
          "sectionId": "dut-3-1",
          "label": "例 49",
          "problem": "求 $\\int x e^x\\,dx$。",
          "solution": [
            "利用乘积求导法则的逆运算——分部积分：$\\int u\\,dv=uv-\\int v\\,du$。",
            "取 $u=x$，$dv=e^x dx$，则 $v=e^x$：原式 $=\\int x\\,d(e^x)=xe^x-\\int e^x dx$。",
            "$=xe^x-e^x+C=(x-1)e^x+C$。"
          ],
          "answer": "$(x-1)e^x+C$",
          "source": "3.1 不定积分(3).pdf",
          "pages": "32"
        },
        {
          "id": "ex-dut-3-1-44",
          "sectionId": "dut-3-1",
          "label": "例 50",
          "problem": "求 $\\int x\\cos x\\,dx$。",
          "solution": [
            "若取 $u=\\cos x$，$v'=x$，则 $\\int x\\cos x\\,dx=\\frac{x^2}{2}\\cos x+\\int\\frac{x^2}{2}\\sin x\\,dx$，新积分反而更难——说明 $u$、$v'$ 选取不当。",
            "按「反对幂指三」，幂函数 $x$ 应作 $u$：取 $u=x$，$\\cos x\\,dx=d(\\sin x)$。",
            "原式 $=\\int x\\,d(\\sin x)=x\\sin x-\\int\\sin x\\,dx=x\\sin x+\\cos x+C$。"
          ],
          "answer": "$x\\sin x+\\cos x+C$",
          "source": "3.1 不定积分(4).pdf",
          "pages": "3"
        },
        {
          "id": "ex-dut-3-1-45",
          "sectionId": "dut-3-1",
          "label": "例 51",
          "problem": "求 $\\int x^2 e^x\\,dx$。",
          "solution": [
            "取 $u=x^2$，$e^x dx=d(e^x)$：原式 $=\\int x^2\\,d(e^x)=x^2e^x-\\int e^x d(x^2)=x^2e^x-2\\int xe^x\\,dx$。",
            "对 $\\int xe^x\\,dx$ 再用一次分部积分（$u=x$）：$=x^2e^x-2\\left[xe^x-\\int e^x\\,dx\\right]$。",
            "$=x^2e^x-2xe^x+2e^x+C$。（幂函数次数较高时，可连续使用分部积分，每用一次幂次降一次。）"
          ],
          "answer": "$(x^2-2x+2)e^x+C$",
          "source": "3.1 不定积分(4).pdf",
          "pages": "4"
        },
        {
          "id": "ex-dut-3-1-46",
          "sectionId": "dut-3-1",
          "label": "例 52",
          "problem": "求 $\\int x\\arctan x\\,dx$。",
          "solution": [
            "取 $u=\\arctan x$，$x\\,dx=d\\left(\\frac{x^2}{2}\\right)$。",
            "原式 $=\\int\\arctan x\\,d\\left(\\frac{x^2}{2}\\right)=\\frac{x^2}{2}\\arctan x-\\int\\frac{x^2}{2}\\cdot\\frac{1}{1+x^2}\\,dx$。",
            "$=\\frac{x^2}{2}\\arctan x-\\frac12\\int\\frac{x^2}{1+x^2}\\,dx=\\frac{x^2}{2}\\arctan x-\\frac12\\int\\left(1-\\frac{1}{1+x^2}\\right)dx$。",
            "$=\\frac{x^2}{2}\\arctan x-\\frac12(x-\\arctan x)+C$。"
          ],
          "answer": "$\\frac{x^2}{2}\\arctan x-\\frac12(x-\\arctan x)+C$",
          "source": "3.1 不定积分(4).pdf",
          "pages": "5"
        },
        {
          "id": "ex-dut-3-1-47",
          "sectionId": "dut-3-1",
          "label": "例 53",
          "problem": "求 $\\int x^3\\ln x\\,dx$。",
          "solution": [
            "取 $u=\\ln x$，$x^3dx=d\\left(\\frac{x^4}{4}\\right)$。",
            "原式 $=\\int\\ln x\\,d\\left(\\frac{x^4}{4}\\right)=\\frac{x^4}{4}\\ln x-\\int\\frac{x^4}{4}\\,d(\\ln x)$。",
            "$=\\frac{x^4}{4}\\ln x-\\frac14\\int x^3\\,dx=\\frac{x^4}{4}\\ln x-\\frac{1}{16}x^4+C$。"
          ],
          "answer": "$\\frac{x^4}{4}\\ln x-\\frac{1}{16}x^4+C$",
          "source": "3.1 不定积分(4).pdf",
          "pages": "6"
        },
        {
          "id": "ex-dut-3-1-48",
          "sectionId": "dut-3-1",
          "label": "例 54",
          "problem": "求 $\\int e^x\\sin x\\,dx$。",
          "solution": [
            "取 $u=\\sin x$，$e^x dx=d(e^x)$：原式 $=\\int\\sin x\\,d(e^x)=e^x\\sin x-\\int e^x\\cos x\\,dx$。",
            "对 $\\int e^x\\cos x\\,dx$ 再用分部（仍取 $u=\\cos x$）：$=e^x\\sin x-\\left[e^x\\cos x+\\int e^x\\sin x\\,dx\\right]$。",
            "注意出现了与原积分相同的项（循环形式）：设 $I=\\int e^x\\sin x\\,dx$，则 $I=e^x\\sin x-e^x\\cos x-I$，移项得 $2I=e^x(\\sin x-\\cos x)$。",
            "$\\therefore I=\\frac12 e^x(\\sin x-\\cos x)+C$。"
          ],
          "answer": "$\\frac12 e^x(\\sin x-\\cos x)+C$",
          "source": "3.1 不定积分(4).pdf",
          "pages": "7"
        },
        {
          "id": "ex-dut-3-1-49",
          "sectionId": "dut-3-1",
          "label": "例 55",
          "problem": "求 $\\int\\ln x\\,dx$。",
          "solution": [
            "被积函数视为 $\\ln x\\cdot 1$，取 $u=\\ln x$，$dx=d(x)$：原式 $=\\int\\ln x\\,d x$。",
            "$=x\\ln x-\\int x\\,d(\\ln x)=x\\ln x-\\int x\\cdot\\frac1x\\,dx$。",
            "$=x\\ln x-x+C$。"
          ],
          "answer": "$x\\ln x-x+C$",
          "source": "3.1 不定积分(4).pdf",
          "pages": "8"
        },
        {
          "id": "ex-dut-3-1-50",
          "sectionId": "dut-3-1",
          "label": "例 56",
          "problem": "求 $\\int\\arcsin x\\,dx$。",
          "solution": [
            "取 $u=\\arcsin x$，$dx=d(x)$：原式 $=x\\arcsin x-\\int x\\,d(\\arcsin x)$。",
            "$=x\\arcsin x-\\int\\frac{x}{\\sqrt{1-x^2}}\\,dx$。",
            "对后一积分凑微分 $x\\,dx=-\\frac12\\,d(1-x^2)$：$=x\\arcsin x+\\frac12\\int\\frac{d(1-x^2)}{\\sqrt{1-x^2}}$。",
            "$=x\\arcsin x+\\sqrt{1-x^2}+C$。"
          ],
          "answer": "$x\\arcsin x+\\sqrt{1-x^2}+C$",
          "source": "3.1 不定积分(4).pdf",
          "pages": "9"
        },
        {
          "id": "ex-dut-3-1-51",
          "sectionId": "dut-3-1",
          "label": "例 57",
          "problem": "求 $\\int\\arctan x\\,dx$。",
          "solution": [
            "取 $u=\\arctan x$，$dx=d(x)$：原式 $=x\\arctan x-\\int x\\,d(\\arctan x)$。",
            "$=x\\arctan x-\\int\\frac{x}{1+x^2}\\,dx$。",
            "凑微分 $x\\,dx=\\frac12\\,d(1+x^2)$：$=x\\arctan x-\\frac12\\int\\frac{d(1+x^2)}{1+x^2}$。",
            "$=x\\arctan x-\\frac12\\ln(1+x^2)+C$。"
          ],
          "answer": "$x\\arctan x-\\frac12\\ln(1+x^2)+C$",
          "source": "3.1 不定积分(4).pdf",
          "pages": "10"
        },
        {
          "id": "ex-dut-3-1-52",
          "sectionId": "dut-3-1",
          "label": "例 58",
          "problem": "设 $f'(\\sin^2 x)=\\cos^2 x$，求 $f$ 在 $[0,1]$ 上的表达式。",
          "solution": [
            "令 $u=\\sin^2 x$（$x$ 变化时 $u$ 取遍 $[0,1]$），则 $\\cos^2 x=1-u$，代入得 $f'(u)=1-u$（$0\\le u\\le 1$）。",
            "两边对 $u$ 积分：$f(u)=\\int(1-u)\\,du=u-\\dfrac{u^2}{2}+C$（$0\\le u\\le 1$）。",
            "$\\therefore$ 在 $[0,1]$ 上 $f(x)=x-\\dfrac{x^2}{2}+C$，其中 $C$ 为任意常数，可由初值确定。"
          ],
          "answer": "$f(x)=x-\\dfrac{x^2}{2}+C$（$0\\le x\\le 1$）",
          "editorNote": "题干原为 $f(\\sin^2 x)=\\cos^2 x$：此时 $u=\\sin^2 x$ 只取遍 $[0,1]$，仅能确定 $f(u)=1-u$ 在该区间上的值，推不出原答案的积分式；已按课件解答意图把题干改为 $f'(\\sin^2 x)=\\cos^2 x$。",
          "source": "3.1 不定积分(4).pdf",
          "pages": "12"
        },
        {
          "id": "ex-dut-3-1-53",
          "sectionId": "dut-3-1",
          "label": "例 59",
          "problem": "已知 $f(x)$ 的一个原函数为 $e^{-x^2}$，求 $\\int x f'(x)\\,dx$。",
          "solution": [
            "由题设 $\\int f(x)\\,dx=e^{-x^2}+C$，两边求导得 $f(x)=-2xe^{-x^2}$。",
            "注意 $f'(x)\\,dx=d\\big(f(x)\\big)$，用分部积分：原式 $=\\int x\\,d\\big(f(x)\\big)=xf(x)-\\int f(x)\\,dx$。",
            "$=x\\cdot(-2xe^{-x^2})-e^{-x^2}+C=-2x^2e^{-x^2}-e^{-x^2}+C$。"
          ],
          "answer": "$-2x^2e^{-x^2}-e^{-x^2}+C$",
          "source": "3.1 不定积分(4).pdf",
          "pages": "13"
        },
        {
          "id": "ex-dut-3-1-54",
          "sectionId": "dut-3-1",
          "label": "例 60",
          "problem": "设 $F(x)$ 是 $f(x)$ 的一个原函数，且 $F(1)=\\frac{\\sqrt{2}\\pi}{4}$，当 $x>0$ 时 $f(x)F(x)=\\dfrac{\\arctan\\sqrt{x}}{\\sqrt{x}(1+x)}$，求 $f(x)$。",
          "solution": [
            "由 $F'=f$ 得 $\\int f(x)F(x)\\,dx=\\int F\\,dF=\\frac{F^2}{2}+C$。",
            "又 $f(x)F(x)=\\dfrac{\\arctan\\sqrt{x}}{\\sqrt{x}(1+x)}$，而 $\\dfrac{dx}{\\sqrt{x}(1+x)}=2\\,d\\big(\\arctan\\sqrt{x}\\big)$，故 $\\int fF\\,dx=\\int\\arctan\\sqrt{x}\\cdot 2\\,d(\\arctan\\sqrt{x})=\\arctan^2\\sqrt{x}+C$。",
            "于是 $\\frac{F^2}{2}=\\arctan^2\\sqrt{x}+C$。代入 $F(1)=\\frac{\\sqrt{2}\\pi}{4}$：$\\frac12\\left(\\frac{\\sqrt2\\pi}{4}\\right)^2=\\left(\\frac\\pi4\\right)^2+C$，得 $C=0$。",
            "$\\therefore F(x)=\\sqrt{2}\\arctan\\sqrt{x}$，$f(x)=F'(x)=\\dfrac{\\sqrt{2}}{2\\sqrt{x}(1+x)}$。"
          ],
          "answer": "$f(x)=\\dfrac{\\sqrt{2}}{2\\sqrt{x}(1+x)}$",
          "source": "3.1 不定积分(4).pdf",
          "pages": "14"
        },
        {
          "id": "ex-dut-3-1-55",
          "sectionId": "dut-3-1",
          "label": "例 61",
          "problem": "设 $f(x)=\\begin{cases}-\\sin x, & x\\geq 0\\\\ x, & x<0\\end{cases}$，求 $\\int f(x)\\,dx$。",
          "solution": [
            "设 $g(x)$ 是 $f(x)$ 的不定积分，分段积分：$g(x)=\\begin{cases}\\cos x+C_1, & x\\geq 0\\\\ \\frac{x^2}{2}+C_2, & x<0\\end{cases}$。",
            "原函数可导必连续，故 $\\lim\\limits_{x\\to 0^+}g(x)=\\lim\\limits_{x\\to 0^-}g(x)$，即 $1+C_1=C_2$。",
            "令 $C_1=C$，则 $C_2=1+C$。",
            "$\\therefore\\int f(x)\\,dx=\\begin{cases}\\cos x+C, & x\\geq 0\\\\ \\frac{x^2}{2}+1+C, & x<0\\end{cases}$。"
          ],
          "answer": "$\\begin{cases}\\cos x+C, & x\\geq 0\\\\ \\frac{x^2}{2}+C+1, & x<0\\end{cases}$",
          "source": "3.1 不定积分(4).pdf",
          "pages": "15"
        },
        {
          "id": "ex-dut-3-1-56",
          "sectionId": "dut-3-1",
          "label": "例 62",
          "problem": "求 $I_n=\\displaystyle\\int\\frac{dx}{(x^2+a^2)^n}$（$n\\geq 1$ 是自然数，$a\\ne 0$）的递推公式，并计算 $I_1$。",
          "solution": [
            "当 $n\\geq 1$ 时，分部积分（$u=\\dfrac{1}{(x^2+a^2)^n}$，$dv=dx$）：$I_n=\\dfrac{x}{(x^2+a^2)^n}+2n\\displaystyle\\int\\dfrac{x^2\\,dx}{(x^2+a^2)^{n+1}}$。",
            "拆 $x^2=(x^2+a^2)-a^2$：$=\\dfrac{x}{(x^2+a^2)^n}+2n\\big(I_n-a^2I_{n+1}\\big)$，移项得 $I_{n+1}=\\dfrac{1}{2na^2}\\left[\\dfrac{x}{(x^2+a^2)^n}+(2n-1)I_n\\right]$。",
            "换回以 $n$ 表述（$n\\to n-1$）得递推公式：$I_n=\\dfrac{x}{2(n-1)a^2(x^2+a^2)^{n-1}}+\\dfrac{2n-3}{2(n-1)a^2}I_{n-1}$（$n\\geq 2$）。",
            "初始值 $I_1=\\displaystyle\\int\\frac{dx}{x^2+a^2}=\\frac1a\\arctan\\frac{x}{a}+C$。",
            "若 $a=0$，则 $I_n=\\displaystyle\\int x^{-2n}\\,dx=\\dfrac{x^{1-2n}}{1-2n}+C$（$x\\ne0$）。"
          ],
          "answer": "$I_n=\\dfrac{x}{2(n-1)a^2(x^2+a^2)^{n-1}}+\\dfrac{2n-3}{2(n-1)a^2}I_{n-1}$（$n\\geq 2$，$a\\ne0$），$I_1=\\dfrac1a\\arctan\\dfrac{x}{a}+C$；$a=0$ 时 $I_n=\\dfrac{x^{1-2n}}{1-2n}+C$（$x\\ne0$）",
          "source": "3.1 不定积分(4).pdf",
          "pages": "16-17"
        },
        {
          "id": "ex-dut-3-1-57",
          "sectionId": "dut-3-1",
          "label": "例 63",
          "problem": "求 $I_n=\\displaystyle\\int\\sin^n x\\,dx$ 的递推公式（$n$ 是自然数）。",
          "solution": [
            "当 $n\\geq 2$ 时，$I_n=\\displaystyle\\int\\sin^{n-1}x\\sin x\\,dx=-\\int\\sin^{n-1}x\\,d(\\cos x)$。",
            "分部积分：$=-\\sin^{n-1}x\\cos x+\\int\\cos x\\,d(\\sin^{n-1}x)=-\\sin^{n-1}x\\cos x+(n-1)\\int\\sin^{n-2}x\\cos^2 x\\,dx$。",
            "以 $\\cos^2x=1-\\sin^2x$ 代入：$=-\\sin^{n-1}x\\cos x+(n-1)\\displaystyle\\int\\sin^{n-2}x\\,dx-(n-1)\\int\\sin^n x\\,dx$，即 $I_n=-\\sin^{n-1}x\\cos x+(n-1)I_{n-2}-(n-1)I_n$。",
            "整理得 $I_n=-\\dfrac{\\sin^{n-1}x\\cos x}{n}+\\dfrac{n-1}{n}I_{n-2}$（$n\\geq 2$），其中 $I_1=-\\cos x+C$，$I_0=x+C$。",
            "同理可得 $\\displaystyle\\int\\cos^n x\\,dx=\\frac{\\cos^{n-1}x\\sin x}{n}+\\frac{n-1}{n}\\int\\cos^{n-2}x\\,dx$（$n\\geq 2$）。"
          ],
          "answer": "$I_n=-\\dfrac{\\sin^{n-1}x\\cos x}{n}+\\dfrac{n-1}{n}I_{n-2}$（$n\\geq 2$）",
          "source": "3.1 不定积分(4).pdf",
          "pages": "19-20"
        },
        {
          "id": "ex-dut-3-1-58",
          "sectionId": "dut-3-1",
          "label": "例 64",
          "problem": "求 $I_n=\\displaystyle\\int\\frac{dx}{\\sin^n x}$ 的递推公式（$n\\geq 1$ 是自然数）。",
          "solution": [
            "当 $n\\geq 3$ 时，$I_n=\\displaystyle\\int\\frac{1}{\\sin^{n-2}x}\\cdot\\frac{1}{\\sin^2 x}\\,dx=-\\int\\frac{1}{\\sin^{n-2}x}\\,d(\\cot x)$。",
            "分部积分：$=-\\dfrac{\\cot x}{\\sin^{n-2}x}+\\int\\cot x\\,d\\left(\\dfrac{1}{\\sin^{n-2}x}\\right)=-\\dfrac{\\cos x}{\\sin^{n-1}x}-(n-2)\\int\\dfrac{\\cos^2 x}{\\sin^n x}\\,dx$。",
            "以 $\\cos^2x=1-\\sin^2x$ 代入：$=-\\dfrac{\\cos x}{\\sin^{n-1}x}-(n-2)\\left[\\displaystyle\\int\\frac{dx}{\\sin^n x}-\\int\\frac{dx}{\\sin^{n-2}x}\\right]$，即 $I_n=-(n-2)I_n+(n-2)I_{n-2}-\\dfrac{\\cos x}{\\sin^{n-1}x}$ 的移项形式。",
            "整理得 $I_n=-\\dfrac{\\cos x}{(n-1)\\sin^{n-1}x}+\\dfrac{n-2}{n-1}I_{n-2}$（$n\\geq 3$），其中 $I_1=\\ln|\\csc x-\\cot x|+C$，$I_2=-\\cot x+C$。",
            "同理可得 $\\displaystyle\\int\\frac{dx}{\\cos^n x}=\\frac{\\sin x}{(n-1)\\cos^{n-1}x}+\\frac{n-2}{n-1}\\int\\frac{dx}{\\cos^{n-2}x}$（$n\\geq 3$）。"
          ],
          "answer": "$I_n=-\\dfrac{\\cos x}{(n-1)\\sin^{n-1}x}+\\dfrac{n-2}{n-1}I_{n-2}$（$n\\geq 3$）",
          "source": "3.1 不定积分(4).pdf",
          "pages": "22-23"
        },
        {
          "id": "ex-dut-3-1-59",
          "sectionId": "dut-3-1",
          "label": "例 65",
          "problem": "求 $\\displaystyle\\int\\frac{1+\\sin x}{\\sin x(1+\\cos x)}\\,dx$。",
          "solution": [
            "这是三角函数有理式，用万能置换：令 $u=\\tan\\dfrac{x}{2}$，则 $\\sin x=\\dfrac{2u}{1+u^2}$，$\\cos x=\\dfrac{1-u^2}{1+u^2}$，$dx=\\dfrac{2\\,du}{1+u^2}$。",
            "原式 $=\\displaystyle\\int\\dfrac{1+\\frac{2u}{1+u^2}}{\\frac{2u}{1+u^2}\\left(1+\\frac{1-u^2}{1+u^2}\\right)}\\cdot\\dfrac{2\\,du}{1+u^2}=\\int\\dfrac{(1+u)^2}{2u}\\,du$。",
            "$=\\displaystyle\\int\\left(\\frac{u}{2}+1+\\frac{1}{2u}\\right)du=\\frac{u^2}{4}+u+\\frac12\\ln|u|+C$。",
            "回代 $u=\\tan\\dfrac{x}{2}$：$=\\dfrac14\\tan^2\\dfrac{x}{2}+\\tan\\dfrac{x}{2}+\\dfrac12\\ln\\left|\\tan\\dfrac{x}{2}\\right|+C$。"
          ],
          "answer": "$\\dfrac14\\tan^2\\dfrac{x}{2}+\\tan\\dfrac{x}{2}+\\dfrac12\\ln\\left|\\tan\\dfrac{x}{2}\\right|+C$",
          "source": "3.1 不定积分(4).pdf",
          "pages": "32"
        },
        {
          "id": "ex-dut-3-1-60",
          "sectionId": "dut-3-1",
          "label": "例 66",
          "problem": "求 $\\displaystyle\\int\\frac{dx}{a^2\\sin^2 x+b^2\\cos^2 x}$（$ab\\ne0$）。",
          "solution": [
            "分子分母同除以 $\\cos^2 x$：原式 $=\\displaystyle\\int\\frac{\\sec^2 x}{a^2\\tan^2 x+b^2}\\,dx$。",
            "凑微分 $\\sec^2 x\\,dx=d(\\tan x)$：$=\\displaystyle\\int\\frac{d(\\tan x)}{a^2\\tan^2 x+b^2}$。",
            "提出 $a^2$：$=\\dfrac{1}{a^2}\\displaystyle\\int\\frac{d(\\tan x)}{\\tan^2 x+\\left(\\frac{b}{a}\\right)^2}=\\dfrac{1}{a^2}\\cdot\\dfrac{a}{b}\\arctan\\dfrac{a\\tan x}{b}+C$。",
            "$=\\dfrac{1}{ab}\\arctan\\dfrac{a\\tan x}{b}+C$（在 $\\tan x$ 连续的每个区间上分别成立）。（注：万能代换对三角有理式总是有效的，但并不总是简便的，此题凑微分更简。）",
            "若 $a=0,\\ b\\ne0$：原式 $=\\displaystyle\\int\\dfrac{dx}{b^2\\cos^2 x}=\\dfrac{\\tan x}{b^2}+C$；若 $b=0,\\ a\\ne0$：原式 $=\\displaystyle\\int\\dfrac{dx}{a^2\\sin^2 x}=-\\dfrac{\\cot x}{a^2}+C$。"
          ],
          "answer": "$\\dfrac{1}{ab}\\arctan\\dfrac{a\\tan x}{b}+C$（$ab\\ne0$，在 $\\tan x$ 连续的区间上）",
          "source": "3.1 不定积分(4).pdf",
          "pages": "33"
        },
        {
          "id": "ex-dut-3-1-61",
          "sectionId": "dut-3-1",
          "label": "例 67",
          "problem": "求 $\\displaystyle\\int\\frac{2x^2-x-1}{(x+1)(x^3+1)}\\,dx$。",
          "solution": [
            "由于 $x^3+1=(x+1)(x^2-x+1)$，分母 $(x+1)(x^3+1)=(x+1)^2(x^2-x+1)$。设 $\\dfrac{2x^2-x-1}{(x+1)(x^3+1)}=\\dfrac{A}{x+1}+\\dfrac{B}{(x+1)^2}+\\dfrac{Cx+D}{x^2-x+1}$。",
            "通分比较系数：$2x^2-x-1=(A+C)x^3+(B+2C+D)x^2+(C+2D-B)x+(A+B+D)$。",
            "解方程组 $\\begin{cases}A+C=0\\\\ B+2C+D=2\\\\ C+2D-B=-1\\\\ A+B+D=-1\\end{cases}$ 得 $A=-1$，$B=\\dfrac23$，$C=1$，$D=-\\dfrac23$。",
            "原式 $=\\displaystyle\\int\\left[-\\frac{1}{x+1}+\\frac{2}{3(x+1)^2}+\\frac{x-\\frac23}{x^2-x+1}\\right]dx$。",
            "其中 $\\dfrac{x-\\frac23}{x^2-x+1}=\\dfrac12\\cdot\\dfrac{2x-1}{x^2-x+1}-\\dfrac{1}{6}\\cdot\\dfrac{1}{x^2-x+1}$，逐项积分得：",
            "$-\\ln|x+1|-\\dfrac{2}{3(x+1)}+\\dfrac12\\ln(x^2-x+1)-\\dfrac{1}{6}\\displaystyle\\int\\dfrac{dx}{\\left(x-\\frac12\\right)^2+\\frac34}$。",
            "由 $\\displaystyle\\int\\dfrac{dx}{\\left(x-\\frac12\\right)^2+\\frac34}=\\dfrac{2}{\\sqrt{3}}\\arctan\\dfrac{2x-1}{\\sqrt{3}}$，最终得：",
            "$-\\ln|x+1|-\\dfrac{2}{3(x+1)}+\\dfrac12\\ln(x^2-x+1)-\\dfrac{1}{3\\sqrt{3}}\\arctan\\dfrac{2x-1}{\\sqrt{3}}+C$。"
          ],
          "answer": "$-\\ln|x+1|-\\dfrac{2}{3(x+1)}+\\dfrac12\\ln(x^2-x+1)-\\dfrac{1}{3\\sqrt{3}}\\arctan\\dfrac{2x-1}{\\sqrt{3}}+C$",
          "source": "3.1 不定积分(4).pdf",
          "pages": "34-35"
        }
      ]
    },
    {
      "id": "dut-3-2",
      "chapterId": "dut-ch3",
      "number": "3.2",
      "title": "定积分的定义与初等性质",
      "intro": "定积分是黎曼和的极限：分划、代替、求和、取极限；性质与可积准则把定义变成可操作的工具。",
      "sources": [
        "3.1.1 定积分的概念.pdf",
        "3.1.2定积分的性质、可积准则.pdf"
      ],
      "cards": [
        {
          "id": "c-3-1-01",
          "sectionId": "dut-3-2",
          "kind": "method",
          "title": "两个原型问题与四步法",
          "exampleIds": [
            "e-3-1-01",
            "e-3-1-02"
          ],
          "brief": "面积与质量都「不能直接套公式」，因为高和密度在变化；办法是切小、以常代变、求和、取极限。",
          "body": [
            "背景：1609—1619 年间 Kepler 提出行星运动三大定律（椭圆轨道、相等时间扫过相等面积、周期平方与半长轴立方成正比），其中「扫过的面积」需要计算曲边图形；古希腊阿基米德的穷竭法是这一思路的历史源头。",
            "例 1（曲边梯形的面积）：设 $f(x)$ 在 $[a,b]$ 上连续且 $f(x)\\geq 0$，由曲线 $y=f(x)$、直线 $x=a$、$x=b$（$a<b$）及 $x$ 轴围成的图形称为曲边梯形。高在变化，矩形面积公式失效。",
            "例 2（非均匀细棒的质量）：细棒置于 $x$ 轴上，两端点坐标为 $a,b$，点 $x$ 处线密度为 $\\rho(x)$（连续）。密度在变化，「密度×长度」公式失效。",
            "两题共用四步：① 分划——插入分点把区间分成 $n$ 个小区间；② 代替——在每个小区间上「以常代变」，部分量近似为 $f(\\xi_i)\\Delta x_i$（或 $\\rho(\\xi_i)\\Delta x_i$）；③ 求和——把各部分量的近似值加起来；④ 取极限——令小区间最大长度 $\\lambda\\to 0$，和式的极限就是所求量的精确值。"
          ],
          "tips": [
            "「代替」的合理性来自连续性：区间足够小时函数值变化足够小，才可以看作常数。",
            "分划越细近似越好，但只有取极限之后近似才变成精确值——极限一步不可省。"
          ],
          "source": "3.1.1 定积分的概念.pdf",
          "pages": "2-10"
        },
        {
          "id": "c-3-1-02",
          "sectionId": "dut-3-2",
          "kind": "method",
          "title": "可积量的三个共性",
          "brief": "依赖一个区间和其上的函数、对区间可加、部分量近似是区间长度的线性函数——满足这三条的量都能用四步法处理。",
          "body": [
            "① 所求量（面积 $S$、质量 $m$）与一个区间 $[a,b]$ 以及该区间上的一个函数（$f(x)$ 或 $\\rho(x)$）有关；",
            "② 所求量对区间具有可加性：$[a,b]$ 上的总量等于各个子区间上部分量之和；",
            "③ 所求量在每个子区间 $[x_{i-1},x_i]$ 上部分量的近似量是 $\\Delta x_i$ 的线性函数，即 $f(\\xi_i)\\Delta x_i$ 或 $\\rho(\\xi_i)\\Delta x_i$。",
            "凡是具备这三个共性的量，都可以用「分划、代替、求和、取极限」的同一程序计算——这正是定积分概念的原型。"
          ],
          "tips": [
            "可加性是「化整为零」的前提：不满足可加性，部分量加起来就不等于总量。",
            "第三条保证近似误差可控：部分量近似与 $\\Delta x_i$ 成正比，误差才是高阶无穷小。"
          ],
          "source": "3.1.1 定积分的概念.pdf",
          "pages": "11",
          "exampleIds": [
            "e-3-2-01"
          ]
        },
        {
          "id": "c-3-1-03",
          "sectionId": "dut-3-2",
          "kind": "definition",
          "title": "定积分的定义（黎曼和）",
          "exampleIds": [
            "e-3-2-01"
          ],
          "brief": "任意分划、任意取点作和式；若 λ→0 时和式总趋于同一个常数，则函数可积，该常数就是定积分。",
          "body": [
            "设 $f(x)$ 在 $[a,b]$ 上有定义。任插分点 $a=x_0<x_1<\\cdots<x_{n-1}<x_n=b$，把 $[a,b]$ 分成 $n$ 个小区间 $[x_{i-1},x_i]$，长度 $\\Delta x_i=x_i-x_{i-1}$，记 $\\lambda=\\max_{1\\leq i\\leq n}\\Delta x_i$。",
            "在每个小区间上任取 $\\xi_i$，作乘积 $f(\\xi_i)\\Delta x_i$ 并求和：$S_n(f;\\Delta)=\\sum_{i=1}^{n}f(\\xi_i)\\Delta x_i$，称为积分和（黎曼和）。",
            "若不论对 $[a,b]$ 怎样分划、也不论 $\\xi_i$ 在小区间上怎样选取，当 $\\lambda\\to 0$ 时积分和都以同一个常数 $I$ 为极限，则称 $f(x)$ 在 $[a,b]$ 上可积，$I$ 称为 $f(x)$ 在 $[a,b]$ 上的定积分，记作 $\\int_a^b f(x)\\,dx$。",
            "术语：$f(x)$ 为被积函数，$f(x)dx$ 为被积表达式，$x$ 为积分变量，$[a,b]$ 为积分区间，$a$ 为积分下限，$b$ 为积分上限，$\\int$ 为积分符号。",
            "注 1：定积分表示一个数，它取决于积分区间 $[a,b]$ 与被积函数 $f$，而与积分变量的记号无关，即 $\\int_a^b f(x)dx=\\int_a^b f(t)dt$。",
            "注 2：定积分是一个和式的极限，既不同于函数极限也不同于数列极限；这个极限一旦存在，它与 $[a,b]$ 的分划无关，也与 $\\xi_i$ 的选取方式无关。"
          ],
          "formulas": [
            "\\int_a^b f(x)\\,dx=\\lim_{\\lambda\\to 0}\\sum_{i=1}^{n}f(\\xi_i)\\Delta x_i"
          ],
          "tips": [
            "两个「任意」加一个「同一」：分划任意、取点任意、极限同一，三者缺一不可，否则不能断言可积。",
            "$\\lambda\\to 0$ 要求每个小区间都缩向零，而不是仅 $n\\to\\infty$：分点很多但个别区间不缩小，仍不满足定义。"
          ],
          "source": "3.1.1 定积分的概念.pdf",
          "pages": "12-14",
          "figure": {
            "src": "/figures/riemann.svg",
            "caption": "分割、近似、求和、取极限：小矩形面积之和趋于曲边梯形面积，即定积分 $\\int_a^b f(x)\\,dx$。"
          }
        },
        {
          "id": "c-3-2-01",
          "sectionId": "dut-3-2",
          "kind": "theorem",
          "title": "可积的必要条件：有界",
          "brief": "可积必有界，无界必不可积；但有界未必可积——狄利克雷函数就是反例。",
          "body": [
            "定理（必要条件）：若 $f(x)$ 在 $[a,b]$ 上可积，则 $f(x)$ 在 $[a,b]$ 上必有界。",
            "逆否命题：凡是无界函数均不可积（黎曼意义下）。",
            "反之不真：有界函数也未必可积，例如狄利克雷函数 $D(x)$（$x$ 为有理数时取 $1$，无理数时取 $0$）：任何小区间内既可选到有理点也可选到无理点，积分和随之恒为 $b-a$ 或 $0$，极限不存在。"
          ],
          "tips": [
            "有界只是「入场券」：判断可积性接着看充分条件三条。",
            "狄利克雷函数是「有界但不可积」的标准反例，用来说明定义中「任意取点极限同一」的要求有多强。"
          ],
          "source": "3.1.2定积分的性质、可积准则.pdf",
          "pages": "2",
          "exampleIds": [
            "e-3-2-01"
          ]
        },
        {
          "id": "c-3-2-02",
          "sectionId": "dut-3-2",
          "kind": "theorem",
          "title": "可积的充分条件（三条）",
          "brief": "连续、有界且只有有限个间断点、单调——满足其一即可积。",
          "body": [
            "定理（充分条件）：若 $f(x)$ 在 $[a,b]$ 上满足下列条件之一，则 $f(x)$ 在 $[a,b]$ 上可积：",
            "⑴ $f(x)$ 在 $[a,b]$ 上连续；⑵ $f(x)$ 在 $[a,b]$ 上有界，且只有有限个间断点；⑶ $f(x)$ 在 $[a,b]$ 上单调。"
          ],
          "tips": [
            "三条都是充分条件而非必要条件：不满足它们的函数仍可能可积。",
            "最常用的是⑴：连续函数必可积，因此遇到连续被积函数可以放心先写出定积分再考虑计算。"
          ],
          "source": "3.1.2定积分的性质、可积准则.pdf",
          "pages": "3",
          "exampleIds": [
            "e-3-2-01"
          ]
        },
        {
          "id": "c-3-2-03",
          "sectionId": "dut-3-2",
          "kind": "formula",
          "title": "性质 1：线性性",
          "brief": "线性组合的积分等于积分的同系数线性组合；可推广到有限项。",
          "body": [
            "$\\int_a^b[\\alpha f(x)+\\beta g(x)]dx=\\alpha\\int_a^b f(x)dx+\\beta\\int_a^b g(x)dx$。",
            "证明思路：把积分和逐项拆开 $\\sum[\\alpha f(\\xi_i)+\\beta g(\\xi_i)]\\Delta x_i=\\alpha\\sum f(\\xi_i)\\Delta x_i+\\beta\\sum g(\\xi_i)\\Delta x_i$，再取极限。",
            "性质 1 可以推广到有限个函数的线性组合。"
          ],
          "formulas": [
            "\\int_a^b[\\alpha f(x)+\\beta g(x)]dx=\\alpha\\int_a^b f(x)dx+\\beta\\int_a^b g(x)dx"
          ],
          "derivation": [
            "$\\int_a^b[\\alpha f(x)+\\beta g(x)]dx=\\lim_{\\lambda\\to 0}\\sum_{i=1}^{n}[\\alpha f(\\xi_i)+\\beta g(\\xi_i)]\\Delta x_i$",
            "$=\\lim_{\\lambda\\to 0}\\alpha\\sum_{i=1}^{n}f(\\xi_i)\\Delta x_i+\\lim_{\\lambda\\to 0}\\beta\\sum_{i=1}^{n}g(\\xi_i)\\Delta x_i$",
            "$=\\alpha\\lim_{\\lambda\\to 0}\\sum_{i=1}^{n}f(\\xi_i)\\Delta x_i+\\beta\\lim_{\\lambda\\to 0}\\sum_{i=1}^{n}g(\\xi_i)\\Delta x_i$",
            "$=\\alpha\\int_a^b f(x)dx+\\beta\\int_a^b g(x)dx$。"
          ],
          "tips": [
            "线性性 = 可拆加 + 可提常数，是积分一切代数运算的基础。"
          ],
          "source": "3.1.2定积分的性质、可积准则.pdf",
          "pages": "6",
          "exampleIds": [
            "e-3-2-01"
          ]
        },
        {
          "id": "c-3-2-04",
          "sectionId": "dut-3-2",
          "kind": "formula",
          "title": "性质 2–3：常数积分与保号性",
          "brief": "∫₁dx = b−a；f≥0 则积分≥0；非负、连续且不恒为零则积分严格大于 0。",
          "body": [
            "性质 2：若在 $[a,b]$ 上 $f(x)\\equiv 1$，则 $\\int_a^b 1\\,dx=\\int_a^b dx=b-a$。",
            "性质 3：若在 $[a,b]$ 上 $f(x)\\geq 0$，则 $\\int_a^b f(x)dx\\geq 0$。证：函数值非负，故积分和非负，其极限也非负。",
            "性质 3 的改进：若在 $[a,b]$ 上 $f(x)$ 非负、连续且不恒等于零，则 $\\int_a^b f(x)dx>0$。"
          ],
          "formulas": [
            "\\int_a^b dx=b-a",
            "f(x)\\geq 0\\ \\Rightarrow\\ \\int_a^b f(x)dx\\geq 0"
          ],
          "tips": [
            "性质 2 的几何意义：高为 1 的矩形面积就是区间长度。",
            "改进版中「连续且不恒为零」不可少：仅非负可积时，个别点为正不影响积分值为 0。"
          ],
          "source": "3.1.2定积分的性质、可积准则.pdf",
          "pages": "7",
          "exampleIds": [
            "e-3-2-01"
          ]
        },
        {
          "id": "c-3-2-05",
          "sectionId": "dut-3-2",
          "kind": "formula",
          "title": "性质 4–6：保序性与估值",
          "exampleIds": [
            "e-3-2-02"
          ],
          "brief": "函数大则积分大；积分被最大最小值夹住；积分的绝对值不超过绝对值的积分。",
          "body": [
            "性质 4：若在 $[a,b]$ 上 $f(x)\\leq g(x)$，则 $\\int_a^b f(x)dx\\leq\\int_a^b g(x)dx$。证：对 $g(x)-f(x)\\geq 0$ 用性质 3。",
            "性质 5：设 $M,m$ 分别为 $f(x)$ 在 $[a,b]$ 上的最大值与最小值，则 $m(b-a)\\leq\\int_a^b f(x)dx\\leq M(b-a)$。证：对 $m\\leq f(x)\\leq M$ 用性质 4，再结合性质 1、2。",
            "性质 6：$\\left|\\int_a^b f(x)dx\\right|\\leq\\int_a^b|f(x)|dx$。证：由 $-|f(x)|\\leq f(x)\\leq|f(x)|$ 及性质 4、1。",
            "性质 4~6 常用于估计定积分的大小：不必算出积分值就能给出范围或比较大小。"
          ],
          "formulas": [
            "m(b-a)\\leq\\int_a^b f(x)dx\\leq M(b-a)",
            "\\left|\\int_a^b f(x)dx\\right|\\leq\\int_a^b|f(x)|dx"
          ],
          "tips": [
            "性质 5 即估值定理：用两个矩形面积夹住曲边梯形面积。",
            "性质 6 的方向：绝对值放进积分号内只会变大或不变，因为正负部分不再相互抵消。"
          ],
          "source": "3.1.2定积分的性质、可积准则.pdf",
          "pages": "8-9"
        },
        {
          "id": "c-3-2-06",
          "sectionId": "dut-3-2",
          "kind": "theorem",
          "title": "性质 7：对积分区间的可加性",
          "brief": "在 c 处把区间切成两段，积分等于两段积分之和；a、b、c 任意相对位置都成立；分段函数分段算。",
          "body": [
            "设 $a<c<b$，则 $\\int_a^b f(x)dx=\\int_a^c f(x)dx+\\int_c^b f(x)dx$。",
            "证：$f$ 可积，故任何分划下积分值不变；取使 $c$ 成为分点的分划，则 $[a,b]$ 的积分和等于 $[a,c]$ 与 $[c,b]$ 上积分和之和，令 $\\lambda\\to 0$ 取极限即得。",
            "可证无论 $a,b,c$ 的相对位置如何，此性质都成立。",
            "应用：计算分段表示的可积函数的定积分时，可以分区间进行计算。"
          ],
          "formulas": [
            "\\int_a^b f(x)dx=\\int_a^c f(x)dx+\\int_c^b f(x)dx"
          ],
          "derivation": [
            "取 $[a,b]$ 的一个分划使 $c$ 成为一个分点，则 $\\sum_{[a,b]}f(\\xi_i)\\Delta x_i=\\sum_{[a,c]}f(\\xi_i)\\Delta x_i+\\sum_{[c,b]}f(\\xi_i)\\Delta x_i$",
            "令 $\\lambda\\to 0$，上式两端同时取极限，得 $\\int_a^b f(x)dx=\\int_a^c f(x)dx+\\int_c^b f(x)dx$。"
          ],
          "tips": [
            "这条性质是「分段积分」的桥梁：分段函数在分界点处切开，各段用各段的表达式。",
            "证明的关键是可积性保证「取哪个分划都一样」，因此可以特意选含 $c$ 的分划。"
          ],
          "source": "3.1.2定积分的性质、可积准则.pdf",
          "pages": "11",
          "exampleIds": [
            "e-3-2-01"
          ]
        },
        {
          "id": "c-3-2-07",
          "sectionId": "dut-3-2",
          "kind": "theorem",
          "title": "性质 8：定积分中值定理",
          "brief": "连续函数必在某个 ξ 处取到它的「平均高度」：∫ₐᵇf = f(ξ)(b−a)。",
          "body": [
            "若 $f(x)$ 在 $[a,b]$ 上连续，则在 $[a,b]$ 上至少存在一点 $\\xi$，使得 $\\int_a^b f(x)dx=f(\\xi)(b-a)$。",
            "证：由性质 5，$m\\leq\\frac{1}{b-a}\\int_a^b f(x)dx\\leq M$；这个确定的数介于最小值与最大值之间，由连续函数的介值定理，存在 $\\xi\\in[a,b]$ 使 $f(\\xi)$ 等于它。",
            "$\\frac{1}{b-a}\\int_a^b f(x)dx$ 称为函数 $f(x)$ 在区间 $[a,b]$ 上的平均值。"
          ],
          "formulas": [
            "\\int_a^b f(x)dx=f(\\xi)(b-a),\\quad \\xi\\in[a,b]",
            "\\bar{f}=\\frac{1}{b-a}\\int_a^b f(x)dx"
          ],
          "derivation": [
            "由性质 5，$m\\leq\\frac{1}{b-a}\\int_a^b f(x)dx\\leq M$",
            "即确定的数值 $\\frac{1}{b-a}\\int_a^b f(x)dx$ 介于 $f(x)$ 的最小值 $m$ 与最大值 $M$ 之间",
            "由连续函数的介值定理，在 $[a,b]$ 上至少存在一点 $\\xi$，使 $f(\\xi)=\\frac{1}{b-a}\\int_a^b f(x)dx$",
            "即 $\\int_a^b f(x)dx=f(\\xi)(b-a)$。"
          ],
          "tips": [
            "几何意义：曲边梯形可以「削峰填谷」成同面积的矩形，矩形的高就是 $f(\\xi)$。",
            "连续性是条件：仅可积时平均值未必被取到，结论可能不成立。"
          ],
          "source": "3.1.2定积分的性质、可积准则.pdf",
          "pages": "12",
          "exampleIds": [
            "e-3-2-01"
          ]
        }
      ],
      "examples": [
        {
          "id": "e-3-1-01",
          "sectionId": "dut-3-2",
          "label": "例 1",
          "problem": "设 $f(x)$ 在 $[a,b]$ 上连续且 $f(x)\\geq 0$，求由曲线 $y=f(x)$、直线 $x=a$、$x=b$ 及 $x$ 轴围成的曲边梯形的面积 $A$。",
          "solution": [
            "1、分划：在 $[a,b]$ 中插入分点 $a=x_0<x_1<\\cdots<x_{n-1}<x_n=b$，把曲边梯形分成 $n$ 个小曲边梯形；",
            "2、代替：在每个小区间 $[x_{i-1},x_i]$ 上任取 $\\xi_i$，以小矩形近似小曲边梯形：$\\Delta A_i\\approx f(\\xi_i)\\Delta x_i$；",
            "3、求和：$A\\approx\\sum_{i=1}^{n}f(\\xi_i)\\Delta x_i$；",
            "4、取极限：记 $\\lambda=\\max\\Delta x_i$，令 $\\lambda\\to 0$，得 $A=\\lim_{\\lambda\\to 0}\\sum_{i=1}^{n}f(\\xi_i)\\Delta x_i$。"
          ],
          "answer": "$A=\\lim_{\\lambda\\to 0}\\sum_{i=1}^{n}f(\\xi_i)\\Delta x_i$",
          "source": "3.1.1 定积分的概念.pdf",
          "pages": "3-9"
        },
        {
          "id": "e-3-1-02",
          "sectionId": "dut-3-2",
          "label": "例 2",
          "problem": "质量分布不均匀的细棒置于 $x$ 轴上，左、右端点坐标为 $a,b$，点 $x$ 处线密度为 $\\rho(x)$（连续），求细棒的质量 $m$。",
          "solution": [
            "1、分划：插入分点把 $[a,b]$ 分成 $n$ 个小段，每段长 $\\Delta x_i$；",
            "2、代替：在每小段上任取 $\\xi_i$，以常密度近似变密度：$\\Delta m_i\\approx\\rho(\\xi_i)\\Delta x_i$；",
            "3、求和：$m\\approx\\sum_{i=1}^{n}\\rho(\\xi_i)\\Delta x_i$；",
            "4、取极限：$m=\\lim_{\\lambda\\to 0}\\sum_{i=1}^{n}\\rho(\\xi_i)\\Delta x_i$。"
          ],
          "answer": "$m=\\lim_{\\lambda\\to 0}\\sum_{i=1}^{n}\\rho(\\xi_i)\\Delta x_i$",
          "source": "3.1.1 定积分的概念.pdf",
          "pages": "10"
        },
        {
          "id": "e-3-2-01",
          "sectionId": "dut-3-2",
          "label": "例 3",
          "problem": "利用定义计算定积分 $\\int_0^1 x^2\\,dx$。",
          "solution": [
            "被积函数 $f(x)=x^2$ 在积分区间上连续，所以可积；积分值与区间的分划方式无关、与小区间上的选点方式无关，故可选便于计算的分划与选点。",
            "把 $[0,1]$ 等分成 $n$ 个小区间，分点 $x_i=\\frac{i}{n}\\ (i=0,1,2,\\cdots,n)$，每个小区间长度 $\\Delta x_i=\\frac{1}{n}$；取 $\\xi_i=x_i\\ (i=1,2,\\cdots,n)$。",
            "$\\sum_{i=1}^{n}f(\\xi_i)\\Delta x_i=\\sum_{i=1}^{n}\\left(\\frac{i}{n}\\right)^2\\cdot\\frac{1}{n}=\\frac{1}{n^3}\\sum_{i=1}^{n}i^2=\\frac{1}{n^3}\\cdot\\frac{n(n+1)(2n+1)}{6}=\\frac{1}{6}\\left(1+\\frac{1}{n}\\right)\\left(2+\\frac{1}{n}\\right)$",
            "令 $\\lambda\\to 0$ 即 $n\\to\\infty$，得 $\\int_0^1 x^2dx=\\lim_{n\\to\\infty}\\frac{1}{6}\\left(1+\\frac{1}{n}\\right)\\left(2+\\frac{1}{n}\\right)=\\frac{1}{3}$。"
          ],
          "answer": "$\\frac{1}{3}$",
          "source": "3.1.2定积分的性质、可积准则.pdf",
          "pages": "4-5"
        },
        {
          "id": "e-3-2-02",
          "sectionId": "dut-3-2",
          "label": "例 4",
          "problem": "比较 $\\int_0^1 e^{x^2}dx$ 与 $\\int_0^1 e^{x}dx$ 的大小。",
          "solution": [
            "在区间 $[0,1]$ 上有 $x^2\\leq x$，从而 $e^{x^2}\\leq e^{x}$",
            "故 $\\int_0^1 e^{x^2}dx<\\int_0^1 e^{x}dx$。"
          ],
          "answer": "$\\int_0^1 e^{x^2}dx<\\int_0^1 e^{x}dx$",
          "source": "3.1.2定积分的性质、可积准则.pdf",
          "pages": "10"
        }
      ]
    },
    {
      "id": "dut-3-3",
      "chapterId": "dut-ch3",
      "number": "3.3",
      "title": "Newton-Leibniz 公式",
      "intro": "牛顿-莱布尼兹公式把定积分化为原函数增量；积分上限函数给出原函数存在定理与求导法则。",
      "sources": [
        "3.2.1 牛顿-莱布尼兹公式.pdf",
        "3.2.2原函数存在定理.pdf"
      ],
      "cards": [
        {
          "id": "c-3-3-01",
          "sectionId": "dut-3-3",
          "kind": "theorem",
          "title": "牛顿-莱布尼兹公式（微积分基本定理）",
          "exampleIds": [
            "e-3-3-01"
          ],
          "brief": "定积分等于任一原函数在区间端点的增量：∫ₐᵇf = F(b)−F(a)。",
          "body": [
            "引例：变速直线运动中，物体在 $[a,b]$ 内经过的路程一方面为 $\\int_a^b v(t)dt$，另一方面为位置函数的增量 $S(b)-S(a)$；而 $S'(t)=v(t)$，即位置函数是速度函数的原函数。于是 $\\int_a^b v(t)dt=S(b)-S(a)$。",
            "定理：设 $f(x)$ 是 $[a,b]$ 上的可积函数，$F(x)$ 是 $f(x)$ 在 $[a,b]$ 上的一个原函数，则 $\\int_a^b f(x)dx=F(b)-F(a)$。",
            "记 $F(x)\\big|_a^b=F(b)-F(a)$。",
            "牛顿-莱布尼兹公式揭示了微分与积分之间的关系，称为微积分基本定理：它把「和式极限」的定积分计算化为「求原函数、作增量」的代数计算。"
          ],
          "formulas": [
            "\\int_a^b f(x)dx=F(b)-F(a)=F(x)\\Big|_a^b"
          ],
          "derivation": [
            "任取 $[a,b]$ 的一个分划：$a=x_0<x_1<\\cdots<x_{n-1}<x_n=b$",
            "由微分中值定理，存在 $\\xi_i\\in(x_{i-1},x_i)$，使得 $F(x_i)-F(x_{i-1})=F'(\\xi_i)(x_i-x_{i-1})=f(\\xi_i)\\Delta x_i$",
            "从而（叠缩求和）$F(b)-F(a)=\\sum_{i=1}^{n}[F(x_i)-F(x_{i-1})]=\\sum_{i=1}^{n}f(\\xi_i)\\Delta x_i$",
            "$\\sum_{i=1}^{n}f(\\xi_i)\\Delta x_i$ 是 $f(x)$ 在 $[a,b]$ 上的一个特殊积分和；由于 $f(x)$ 可积，在上式两端取极限：",
            "$F(b)-F(a)=\\lim_{\\lambda\\to 0}[F(b)-F(a)]=\\lim_{\\lambda\\to 0}\\sum_{i=1}^{n}f(\\xi_i)\\Delta x_i=\\int_a^b f(x)dx$。"
          ],
          "tips": [
            "用公式的关键是求被积函数的原函数——这正是不定积分的重要性所在。",
            "任取一个原函数即可：原函数之间相差常数，在增量 $F(b)-F(a)$ 中自动抵消。"
          ],
          "source": "3.2.1 牛顿-莱布尼兹公式.pdf",
          "pages": "3-6"
        },
        {
          "id": "c-3-3-02",
          "sectionId": "dut-3-3",
          "kind": "method",
          "title": "公式的使用要点与适用范围",
          "exampleIds": [
            "e-3-3-02"
          ],
          "brief": "关键求原函数；连续函数必有原函数，故连续（或分段连续）被积函数应优先尝试牛顿-莱布尼兹公式。",
          "body": [
            "用牛顿-莱布尼兹公式计算定积分，其关键在于求被积函数的原函数；由此可见不定积分的重要性。",
            "连续函数有原函数，所以求连续函数的定积分时，一般应尝试用牛顿-莱布尼兹公式进行计算。",
            "计算分段连续函数的定积分时亦然：先按分界点拆分区间（性质 7），再在每一段上分别用公式。"
          ],
          "tips": [
            "流程固定：先求不定积分（原函数），再代入上、下限作差。",
            "分段函数别忘了先拆区间，每段只用该段上的表达式求原函数。"
          ],
          "source": "3.2.1 牛顿-莱布尼兹公式.pdf",
          "pages": "8"
        },
        {
          "id": "c-3-4-01",
          "sectionId": "dut-3-3",
          "kind": "theorem",
          "title": "原函数存在定理（积分上限函数）",
          "brief": "连续函数必有原函数：φ(x)=∫ₐf(t)dt 就是其中之一。",
          "body": [
            "回顾：牛顿-莱布尼兹公式中 $F'(x)=f(x)$，称 $F(x)$ 是 $f(x)$ 的一个原函数；原函数是否存在，决定了能否用牛顿-莱布尼兹公式计算定积分。",
            "定理：若 $f(x)$ 在 $[a,b]$ 上连续，则 $\\varphi(x)=\\int_a^x f(t)dt$ 就是 $f(x)$ 在 $[a,b]$ 上的一个原函数。",
            "$\\varphi(x)$ 「人如其名」叫积分上限函数：上限是变量 $x$，积分变量另记作 $t$ 以免混淆。",
            "证明思路：只需证 $\\varphi'(x)=f(x)$。增量 $\\varphi(x+\\Delta x)-\\varphi(x)=\\int_x^{x+\\Delta x}f(t)dt$，由积分中值定理等于 $f(\\epsilon)\\Delta x$（$\\epsilon$ 介于 $x$ 与 $x+\\Delta x$ 之间）；除以 $\\Delta x$ 取极限，由连续性 $f(\\epsilon)\\to f(x)$。",
            "注：原函数存在定理告诉我们，连续函数必有原函数，其对应的积分上限函数就是其中之一。"
          ],
          "formulas": [
            "\\varphi(x)=\\int_a^x f(t)dt,\\qquad \\varphi'(x)=f(x)"
          ],
          "derivation": [
            "$\\varphi(x+\\Delta x)-\\varphi(x)=\\int_a^{x+\\Delta x}f(t)dt-\\int_a^x f(t)dt=\\int_x^{x+\\Delta x}f(t)dt$",
            "由定积分中值定理，$\\int_x^{x+\\Delta x}f(t)dt=f(\\epsilon)\\Delta x$，其中 $\\epsilon$ 介于 $x$ 与 $x+\\Delta x$ 之间",
            "$\\varphi'(x)=\\lim_{\\Delta x\\to 0}\\frac{\\varphi(x+\\Delta x)-\\varphi(x)}{\\Delta x}=\\lim_{\\Delta x\\to 0}\\frac{f(\\epsilon)\\Delta x}{\\Delta x}=\\lim_{\\Delta x\\to 0}f(\\epsilon)=f(x)$（最后一步用 $f$ 的连续性）。"
          ],
          "tips": [
            "「连续 ⇒ 有原函数」是充分条件：有间断点的函数也可能有原函数，但定理不再保证。",
            "这是构造性证明：不仅断言存在，还明确写出一个原函数。"
          ],
          "source": "3.2.2原函数存在定理.pdf",
          "pages": "2-4",
          "exampleIds": [
            "e-3-4-01"
          ]
        },
        {
          "id": "c-3-4-02",
          "sectionId": "dut-3-3",
          "kind": "formula",
          "title": "积分上限函数的求导法则（链式法则）",
          "exampleIds": [
            "e-3-4-01"
          ],
          "brief": "上限是 x 的函数时：把上限代入被积函数，再乘上限的导数。",
          "body": [
            "当积分上限是 $x$ 的函数 $u(x)$ 时，$F(x)=\\int_a^{u(x)}f(t)dt$ 是复合函数：令 $u=u(x)$，由复合函数求导的链式法则 $\\frac{dF}{dx}=\\frac{dF}{du}\\cdot\\frac{du}{dx}=f(u)\\cdot u'(x)$。",
            "即「上限代入被积函数，再乘上限的导数」：$\\frac{d}{dx}\\int_a^{u(x)}f(t)dt=f(u(x))\\cdot u'(x)$。"
          ],
          "formulas": [
            "\\frac{d}{dx}\\int_a^{u(x)}f(t)dt=f(u(x))\\cdot u'(x)"
          ],
          "tips": [
            "别漏乘上限的导数：只写 $f(u(x))$ 是最常见的错误。",
            "若下限也是 $x$ 的函数，先利用区间可加性拆成两个积分上限函数，再分别用法则。"
          ],
          "source": "3.2.2原函数存在定理.pdf",
          "pages": "4"
        }
      ],
      "examples": [
        {
          "id": "e-3-3-01",
          "sectionId": "dut-3-3",
          "label": "例 1",
          "problem": "用牛顿-莱布尼兹公式计算：⑴ $\\int_0^1 x^2dx$；⑵ $\\int_0^1\\frac{dx}{1+x^2}$；⑶ $\\int_1^2\\frac{dx}{x}$。",
          "solution": [
            "⑴ $\\int_0^1 x^2dx=\\frac{x^3}{3}\\Big|_0^1=\\frac{1}{3}-0=\\frac{1}{3}$",
            "⑵ $\\int_0^1\\frac{dx}{1+x^2}=\\arctan x\\Big|_0^1=\\arctan 1-\\arctan 0=\\frac{\\pi}{4}$",
            "⑶ $\\int_1^2\\frac{dx}{x}=\\ln x\\Big|_1^2=\\ln 2-\\ln 1=\\ln 2$。"
          ],
          "answer": "⑴ $\\frac{1}{3}$；⑵ $\\frac{\\pi}{4}$；⑶ $\\ln 2$",
          "source": "3.2.1 牛顿-莱布尼兹公式.pdf",
          "pages": "7"
        },
        {
          "id": "e-3-3-02",
          "sectionId": "dut-3-3",
          "label": "例 2",
          "problem": "设函数 $f(x)=\\begin{cases}\\sin x, & 0\\leq x\\leq\\frac{\\pi}{2}\\\\ 2x, & \\frac{\\pi}{2}<x\\leq\\pi\\end{cases}$，求 $\\int_0^{\\pi}f(x)dx$。",
          "solution": [
            "$\\int_0^{\\pi}f(x)dx=\\int_0^{\\frac{\\pi}{2}}f(x)dx+\\int_{\\frac{\\pi}{2}}^{\\pi}f(x)dx=\\int_0^{\\frac{\\pi}{2}}\\sin x\\,dx+\\int_{\\frac{\\pi}{2}}^{\\pi}2x\\,dx$",
            "$=(-\\cos x)\\Big|_0^{\\frac{\\pi}{2}}+x^2\\Big|_{\\frac{\\pi}{2}}^{\\pi}=1+\\frac{3}{4}\\pi^2$。"
          ],
          "answer": "$1+\\frac{3}{4}\\pi^2$",
          "source": "3.2.1 牛顿-莱布尼兹公式.pdf",
          "pages": "9"
        },
        {
          "id": "e-3-4-01",
          "sectionId": "dut-3-3",
          "label": "例 3",
          "problem": "计算 $F(x)=\\int_0^{\\sqrt{x}}\\sin t^3\\,dt$ 的导数。",
          "solution": [
            "此时积分上限是 $x$ 的函数，需要复合函数求导的链式法则。",
            "令 $u(x)=\\sqrt{x}$，则 $\\frac{dF(u(x))}{dx}=\\frac{dF}{du}\\cdot\\frac{du}{dx}$",
            "$\\frac{dF}{du}=\\frac{d\\int_0^u\\sin t^3dt}{du}=\\sin u^3$",
            "$\\frac{du}{dx}=\\frac{d\\sqrt{x}}{dx}=\\frac{1}{2\\sqrt{x}}$",
            "故 $F'(x)=\\frac{1}{2\\sqrt{x}}\\sin x^{\\frac{3}{2}}$。"
          ],
          "answer": "$F'(x)=\\frac{1}{2\\sqrt{x}}\\sin x^{\\frac32}$",
          "source": "3.2.2原函数存在定理.pdf",
          "pages": "4"
        }
      ]
    },
    {
      "id": "dut-3-4",
      "chapterId": "dut-ch3",
      "number": "3.4",
      "title": "定积分的计算",
      "intro": "换元必换限、对称区间先查奇偶性；分部积分的边界项与华里士公式递推。",
      "sources": [
        "3.4.1 定积分的换元法.pdf",
        "3.4.2 定积分的分部积分法.pdf"
      ],
      "cards": [
        {
          "id": "c-3-6-01",
          "sectionId": "dut-3-4",
          "kind": "theorem",
          "title": "定积分换元定理",
          "exampleIds": [
            "e-3-6-01",
            "e-3-6-02",
            "e-3-6-03"
          ],
          "brief": "换元必换限：∫ₐᵇf(x)dx = ∫ᵝf(φ(t))φ′(t)dt；新变量下直接代新限，无需回代。",
          "body": [
            "定理：假设 $f(x)$ 在 $[a,b]$ 上连续，函数 $x=\\varphi(t)$ 满足：⑴ $\\varphi(\\alpha)=a$，$\\varphi(\\beta)=b$；⑵ $\\varphi(t)$ 在 $[\\alpha,\\beta]$（或 $[\\beta,\\alpha]$）上具有连续导数，且其值域 $R_\\varphi\\subseteq[a,b]$。则有 $\\int_a^b f(x)dx=\\int_\\alpha^\\beta f(\\varphi(t))\\varphi'(t)dt$。",
            "证明思路：设 $F$ 是 $f$ 的原函数，则 $\\Phi(t)=F(\\varphi(t))$ 是 $f(\\varphi(t))\\varphi'(t)$ 的原函数；两边各用牛顿-莱布尼兹公式，并由 $\\Phi(\\beta)-\\Phi(\\alpha)=F(b)-F(a)$ 衔接。",
            "操作要点：换元的同时换限（$x=a\\to t=\\alpha$，$x=b\\to t=\\beta$）；求出新变量的原函数后直接代入新限作差，不必回代原变量。"
          ],
          "formulas": [
            "\\int_a^b f(x)dx=\\int_\\alpha^\\beta f(\\varphi(t))\\varphi'(t)dt,\\quad \\varphi(\\alpha)=a,\\ \\varphi(\\beta)=b"
          ],
          "derivation": [
            "设 $F(x)$ 是 $f(x)$ 的一个原函数，则 $\\int_a^b f(x)dx=F(b)-F(a)$",
            "设 $\\Phi(t)=F(\\varphi(t))$，则 $\\Phi'(t)=f(\\varphi(t))\\varphi'(t)$，即 $\\Phi(t)$ 为 $f(\\varphi(t))\\varphi'(t)$ 的一个原函数",
            "因此 $\\int_\\alpha^\\beta f(\\varphi(t))\\varphi'(t)dt=\\Phi(\\beta)-\\Phi(\\alpha)$",
            "又有 $\\Phi(\\beta)-\\Phi(\\alpha)=F(\\varphi(\\beta))-F(\\varphi(\\alpha))=F(b)-F(a)$",
            "所以 $\\int_a^b f(x)dx=\\int_\\alpha^\\beta f(\\varphi(t))\\varphi'(t)dt$。"
          ],
          "tips": [
            "与不定积分换元对照：不定积分必须回代原变量；定积分换限后不回代。",
            "上下限对应关系必须由 $\\varphi(\\alpha)=a,\\varphi(\\beta)=b$ 确定，不要凭大小直觉颠倒。"
          ],
          "source": "3.4.1 定积分的换元法.pdf",
          "pages": "2-4"
        },
        {
          "id": "c-3-6-02",
          "sectionId": "dut-3-4",
          "kind": "theorem",
          "title": "对称区间上奇偶函数的积分",
          "exampleIds": [
            "e-3-6-04",
            "e-3-6-05"
          ],
          "brief": "偶函数：半区间积分的两倍；奇函数：零。见到对称区间先查奇偶性。",
          "body": [
            "设 $f(x)$ 在 $[-a,a]$ 上连续。⑴ 若 $f$ 为偶函数，则 $\\int_{-a}^a f(x)dx=2\\int_0^a f(x)dx$；⑵ 若 $f$ 为奇函数，则 $\\int_{-a}^a f(x)dx=0$。",
            "证明思路：拆成 $\\int_{-a}^0+\\int_0^a$；前一段作代换 $x=-t$ 化为 $\\int_0^a f(-x)dx$；合并得 $\\int_{-a}^a f(x)dx=\\int_0^a[f(x)+f(-x)]dx$，再按奇偶性化简。",
            "当计算对称区间上的积分时，可以利用被积函数的奇偶性简化计算。"
          ],
          "formulas": [
            "\\int_{-a}^a f(x)dx=\\int_0^a[f(x)+f(-x)]dx",
            "\\int_{-a}^a f(x)dx=2\\int_0^a f(x)dx\\quad(f(-x)=f(x));\\qquad \\int_{-a}^a f(x)dx=0\\quad(f(-x)=-f(x))"
          ],
          "derivation": [
            "$\\int_{-a}^a f(x)dx=\\int_{-a}^0 f(x)dx+\\int_0^a f(x)dx$",
            "对 $\\int_{-a}^0 f(x)dx$ 作变换 $x=-t$：$\\int_{-a}^0 f(x)dx=-\\int_a^0 f(-t)dt=\\int_0^a f(-t)dt=\\int_0^a f(-x)dx$",
            "于是 $\\int_{-a}^a f(x)dx=\\int_0^a f(-x)dx+\\int_0^a f(x)dx=\\int_0^a[f(x)+f(-x)]dx$",
            "若 $f$ 为偶函数，$f(x)+f(-x)=2f(x)$，得 $\\int_{-a}^a f(x)dx=2\\int_0^a f(x)dx$；若 $f$ 为奇函数，$f(x)+f(-x)=0$，得 $\\int_{-a}^a f(x)dx=0$。"
          ],
          "tips": [
            "例如 $x\\cos x$ 是奇函数，故 $\\int_{-1}^1 x\\cos x\\,dx=0$，无需计算。",
            "被积函数非奇非偶时，有时可拆成奇部与偶部之和分别处理。"
          ],
          "figure": {
            "src": "/figures/oddeven.svg",
            "caption": "偶函数图像关于 $y$ 轴对称，两侧面积相等，故 $\\int_{-a}^a f=2\\int_0^a f$；奇函数关于原点对称，正负面积相消，故 $\\int_{-a}^a f=0$。"
          },
          "source": "3.4.1 定积分的换元法.pdf",
          "pages": "8-10"
        },
        {
          "id": "c-3-6-03",
          "sectionId": "dut-3-4",
          "kind": "corollary",
          "title": "[0, ½π] 上的 sin–cos 互换公式",
          "exampleIds": [
            "e-3-6-06",
            "e-3-6-07"
          ],
          "brief": "$\\int_0^{\\frac{\\pi}{2}}f(\\sin x)\\,dx=\\int_0^{\\frac{\\pi}{2}}f(\\cos x)\\,dx$：代换 $x=\\frac{\\pi}{2}-t$ 让 sin 与 cos 互换。",
          "body": [
            "若 $f(x)$ 在 $[0,1]$ 上连续，则 $\\int_0^{\\frac{\\pi}{2}}f(\\sin x)dx=\\int_0^{\\frac{\\pi}{2}}f(\\cos x)dx$。",
            "证：设 $x=\\frac{\\pi}{2}-t$，则 $dx=-dt$；$x=0\\to t=\\frac{\\pi}{2}$，$x=\\frac{\\pi}{2}\\to t=0$；且 $\\sin\\left(\\frac{\\pi}{2}-t\\right)=\\cos t$，换限整理即得。",
            "应用：形如 $\\frac{\\sin^p x}{\\sin^p x+\\cos^p x}$ 的积分，把原式与互换后的式子相加，被积函数化为 1，立即得值。"
          ],
          "formulas": [
            "\\int_0^{\\frac{\\pi}{2}}f(\\sin x)dx=\\int_0^{\\frac{\\pi}{2}}f(\\cos x)dx"
          ],
          "derivation": [
            "设 $x=\\frac{\\pi}{2}-t$，则 $dx=-dt$，且当 $x=0$ 时 $t=\\frac{\\pi}{2}$；当 $x=\\frac{\\pi}{2}$ 时 $t=0$",
            "于是 $\\int_0^{\\frac{\\pi}{2}}f(\\sin x)dx=-\\int_{\\frac{\\pi}{2}}^0 f\\left(\\sin\\left(\\frac{\\pi}{2}-t\\right)\\right)dt$",
            "$=\\int_0^{\\frac{\\pi}{2}}f(\\cos t)dt=\\int_0^{\\frac{\\pi}{2}}f(\\cos x)dx$。"
          ],
          "tips": [
            "公式的本质是 $\\sin$ 与 $\\cos$ 在 $[0,\\frac{\\pi}{2}]$ 上关于代换 $x\\to\\frac{\\pi}{2}-x$ 对称。",
            "配合「相加再除以 2」的技巧，可算出一类原函数写不成初等函数的积分。"
          ],
          "source": "3.4.1 定积分的换元法.pdf",
          "pages": "11-12"
        },
        {
          "id": "c-3-7-01",
          "sectionId": "dut-3-4",
          "kind": "formula",
          "title": "定积分的分部积分公式",
          "exampleIds": [
            "e-3-7-01",
            "e-3-7-02"
          ],
          "brief": "∫ₐu dv = [uv]ᵇ − ∫ₐᵇv du：边界项 [uv] 要代限求值，是一个数。",
          "body": [
            "根据牛顿-莱布尼兹公式和导数公式 $(uv)'=uv'+u'v$：一方面 $\\int_a^b(uv)'dx=[uv]_a^b$；另一方面 $\\int_a^b(uv)'dx=\\int_a^b uv'dx+\\int_a^b u'v\\,dx$。",
            "消去 $\\int_a^b(uv)'dx$，就得到定积分的分部积分公式：$\\int_a^b uv'dx=[uv]_a^b-\\int_a^b vu'dx$，即 $\\int_a^b u\\,dv=[uv]_a^b-\\int_a^b v\\,du$。",
            "与不定积分版本的差别：$uv$ 一项带上、下限，必须求出数值，不能留作函数。"
          ],
          "formulas": [
            "\\int_a^b u\\,dv=[uv]_a^b-\\int_a^b v\\,du"
          ],
          "derivation": [
            "由牛顿-莱布尼兹公式，$\\int_a^b(uv)'dx=[uv]_a^b$",
            "又 $(uv)'=uv'+u'v$，故 $\\int_a^b(uv)'dx=\\int_a^b uv'dx+\\int_a^b u'v\\,dx$",
            "两式消去 $\\int_a^b(uv)'dx$，得 $\\int_a^b uv'dx=[uv]_a^b-\\int_a^b vu'dx$。"
          ],
          "tips": [
            "边界项 $[uv]_a^b$ 不可漏：它是数，不是函数。",
            "有时先换元再分部更顺畅（见例 2）。"
          ],
          "source": "3.4.2 定积分的分部积分法.pdf",
          "pages": "2"
        },
        {
          "id": "c-3-7-02",
          "sectionId": "dut-3-4",
          "kind": "formula",
          "title": "华里士公式（正弦幂积分递推）",
          "exampleIds": [
            "e-3-7-03",
            "e-3-7-04"
          ],
          "brief": "$I_n=\\int_0^{\\frac{\\pi}{2}}\\sin^n x\\,dx$ 满足 $I_n=\\frac{n-1}{n}I_{n-2}$；偶数次结尾乘 $\\frac{\\pi}{2}$，奇数次结尾乘 1。",
          "body": [
            "记 $I_n=\\int_0^{\\frac{\\pi}{2}}\\sin^n x\\,dx=\\int_0^{\\frac{\\pi}{2}}\\cos^n x\\,dx$。分部积分可得递推 $I_n=\\frac{n-1}{n}I_{n-2}$。",
            "依此进行下去，直到 $I$ 的下标递减到 0 或 1 为止：$I_{2m}=\\frac{2m-1}{2m}\\cdot\\frac{2m-3}{2m-2}\\cdots\\frac{5}{6}\\cdot\\frac{3}{4}\\cdot\\frac{1}{2}\\cdot I_0$，$I_{2m+1}=\\frac{2m}{2m+1}\\cdot\\frac{2m-2}{2m-1}\\cdots\\frac{6}{7}\\cdot\\frac{4}{5}\\cdot\\frac{2}{3}\\cdot I_1$（$m=1,2,\\cdots$）。",
            "而 $I_0=\\int_0^{\\frac{\\pi}{2}}dx=\\frac{\\pi}{2}$，$I_1=\\int_0^{\\frac{\\pi}{2}}\\sin x\\,dx=1$。",
            "因此 $n$ 为正偶数时连乘式以 $\\frac{\\pi}{2}$ 收尾，$n$ 为大于 1 的正奇数时以 $1$ 收尾（即不含 $\\pi$）。"
          ],
          "formulas": [
            "I_n=\\frac{n-1}{n}I_{n-2}",
            "I_{2m}=\\frac{2m-1}{2m}\\cdot\\frac{2m-3}{2m-2}\\cdots\\frac{3}{4}\\cdot\\frac{1}{2}\\cdot\\frac{\\pi}{2},\\qquad I_{2m+1}=\\frac{2m}{2m+1}\\cdot\\frac{2m-2}{2m-1}\\cdots\\frac{4}{5}\\cdot\\frac{2}{3}"
          ],
          "derivation": [
            "$I_n=-\\int_0^{\\frac{\\pi}{2}}\\sin^{n-1}x\\,d(\\cos x)$",
            "$=[-\\cos x\\sin^{n-1}x]_0^{\\frac{\\pi}{2}}+(n-1)\\int_0^{\\frac{\\pi}{2}}\\sin^{n-2}x\\cos^2 x\\,dx$",
            "$=(n-1)\\int_0^{\\frac{\\pi}{2}}\\sin^{n-2}x\\,dx-(n-1)\\int_0^{\\frac{\\pi}{2}}\\sin^n x\\,dx=(n-1)I_{n-2}-(n-1)I_n$",
            "由此得 $I_n=\\frac{n-1}{n}I_{n-2}$；同理 $I_{n-2}=\\frac{n-3}{n-2}I_{n-4}$，所以 $I_n=\\frac{n-1}{n}\\cdot\\frac{n-3}{n-2}I_{n-4}$",
            "依此进行下去，直到 $I_n$ 的下标递减到 0 或 1 为止，代入 $I_0=\\frac{\\pi}{2}$、$I_1=1$ 即得连乘公式。"
          ],
          "tips": [
            "口诀：分母从 $n$ 起、分子从 $n-1$ 起，每次减 2 连乘；偶次收尾 $\\frac{\\pi}{2}$，奇次收尾 $1$。",
            "由 sin–cos 互换公式，同一公式对 $\\int_0^{\\frac{\\pi}{2}}\\cos^n x\\,dx$ 同样成立。"
          ],
          "source": "3.4.2 定积分的分部积分法.pdf",
          "pages": "5-8"
        }
      ],
      "examples": [
        {
          "id": "e-3-6-01",
          "sectionId": "dut-3-4",
          "label": "例 1",
          "problem": "计算 $\\int_0^a\\sqrt{a^2-x^2}\\,dx$（$a>0$）。",
          "solution": [
            "设 $x=a\\sin t$，则 $dx=a\\cos t\\,dt$；当 $x=0$ 时 $t=0$；当 $x=a$ 时 $t=\\frac{\\pi}{2}$",
            "于是 $\\int_0^a\\sqrt{a^2-x^2}\\,dx=\\int_0^{\\frac{\\pi}{2}}a^2\\cos^2 t\\,dt=\\frac{a^2}{2}\\int_0^{\\frac{\\pi}{2}}(1+\\cos 2t)dt$",
            "$=\\frac{a^2}{2}\\left[t+\\frac{1}{2}\\sin 2t\\right]_0^{\\frac{\\pi}{2}}=\\frac{\\pi a^2}{4}$。"
          ],
          "answer": "$\\frac{\\pi a^2}{4}$",
          "source": "3.4.1 定积分的换元法.pdf",
          "pages": "5"
        },
        {
          "id": "e-3-6-02",
          "sectionId": "dut-3-4",
          "label": "例 2",
          "problem": "计算 $\\int_0^{\\frac{\\pi}{2}}\\cos^5 x\\sin x\\,dx$。",
          "solution": [
            "设 $t=\\cos x$，则 $dt=-\\sin x\\,dx$；当 $x=0$ 时 $t=1$；当 $x=\\frac{\\pi}{2}$ 时 $t=0$",
            "于是 $\\int_0^{\\frac{\\pi}{2}}\\cos^5 x\\sin x\\,dx=-\\int_1^0 t^5dt=\\left[\\frac{t^6}{6}\\right]_0^1=\\frac{1}{6}$",
            "也可以不写出新变量，以第一换元法的形式计算：$\\int_0^{\\frac{\\pi}{2}}\\cos^5 x\\sin x\\,dx=-\\int_0^{\\frac{\\pi}{2}}\\cos^5 x\\,d(\\cos x)=-\\left[\\frac{\\cos^6 x}{6}\\right]_0^{\\frac{\\pi}{2}}=\\frac{1}{6}$。"
          ],
          "answer": "$\\frac{1}{6}$",
          "source": "3.4.1 定积分的换元法.pdf",
          "pages": "6"
        },
        {
          "id": "e-3-6-03",
          "sectionId": "dut-3-4",
          "label": "例 3",
          "problem": "计算 $\\int_0^4\\frac{x+2}{\\sqrt{2x+1}}dx$。",
          "solution": [
            "设 $\\sqrt{2x+1}=t$，则 $x=\\frac{t^2-1}{2}$，$dx=t\\,dt$；当 $x=0$ 时 $t=1$；当 $x=4$ 时 $t=3$",
            "于是 $\\int_0^4\\frac{x+2}{\\sqrt{2x+1}}dx=\\int_1^3\\frac{\\frac{t^2-1}{2}+2}{t}\\cdot t\\,dt=\\frac{1}{2}\\int_1^3(t^2+3)dt$",
            "$=\\frac{1}{2}\\left[\\frac{t^3}{3}+3t\\right]_1^3=\\frac{22}{3}$。"
          ],
          "answer": "$\\frac{22}{3}$",
          "source": "3.4.1 定积分的换元法.pdf",
          "pages": "7"
        },
        {
          "id": "e-3-6-04",
          "sectionId": "dut-3-4",
          "label": "例 4",
          "problem": "证明：⑴ 若 $f(x)$ 在 $[-a,a]$ 上连续且为偶函数，则 $\\int_{-a}^a f(x)dx=2\\int_0^a f(x)dx$；⑵ 若 $f(x)$ 在 $[-a,a]$ 上连续且为奇函数，则 $\\int_{-a}^a f(x)dx=0$。",
          "solution": [
            "因为 $\\int_{-a}^a f(x)dx=\\int_{-a}^0 f(x)dx+\\int_0^a f(x)dx$",
            "对积分 $\\int_{-a}^0 f(x)dx$ 作变换 $x=-t$，得 $\\int_{-a}^0 f(x)dx=-\\int_a^0 f(-t)dt=\\int_0^a f(-t)dt=\\int_0^a f(-x)dx$",
            "于是 $\\int_{-a}^a f(x)dx=\\int_0^a f(-x)dx+\\int_0^a f(x)dx=\\int_0^a[f(x)+f(-x)]dx$",
            "⑴ 若 $f(x)$ 为偶函数，则 $f(x)+f(-x)=2f(x)$，从而 $\\int_{-a}^a f(x)dx=2\\int_0^a f(x)dx$；⑵ 若 $f(x)$ 为奇函数，则 $f(x)+f(-x)=0$，从而 $\\int_{-a}^a f(x)dx=0$。"
          ],
          "source": "3.4.1 定积分的换元法.pdf",
          "pages": "8-9"
        },
        {
          "id": "e-3-6-05",
          "sectionId": "dut-3-4",
          "label": "例 5",
          "problem": "计算 $\\int_{-1}^1 x\\cos x\\,dx$。",
          "solution": [
            "$x\\cos x$ 为奇函数，积分区间 $[-1,1]$ 关于原点对称",
            "故 $\\int_{-1}^1 x\\cos x\\,dx=0$。"
          ],
          "answer": "$0$",
          "source": "3.4.1 定积分的换元法.pdf",
          "pages": "10"
        },
        {
          "id": "e-3-6-06",
          "sectionId": "dut-3-4",
          "label": "例 6",
          "problem": "若 $f(x)$ 在 $[0,1]$ 上连续，证明 $\\int_0^{\\frac{\\pi}{2}}f(\\sin x)dx=\\int_0^{\\frac{\\pi}{2}}f(\\cos x)dx$。",
          "solution": [
            "设 $x=\\frac{\\pi}{2}-t$，则 $dx=-dt$，且当 $x=0$ 时 $t=\\frac{\\pi}{2}$；当 $x=\\frac{\\pi}{2}$ 时 $t=0$",
            "于是 $\\int_0^{\\frac{\\pi}{2}}f(\\sin x)dx=-\\int_{\\frac{\\pi}{2}}^0 f\\left(\\sin\\left(\\frac{\\pi}{2}-t\\right)\\right)dt$",
            "$=\\int_0^{\\frac{\\pi}{2}}f(\\cos t)dt=\\int_0^{\\frac{\\pi}{2}}f(\\cos x)dx$。"
          ],
          "source": "3.4.1 定积分的换元法.pdf",
          "pages": "11"
        },
        {
          "id": "e-3-6-07",
          "sectionId": "dut-3-4",
          "label": "例 7",
          "problem": "计算 $I=\\int_0^{\\frac{\\pi}{2}}\\frac{\\sin^p x}{\\sin^p x+\\cos^p x}dx$（$p>0$）。",
          "solution": [
            "由例 6（把 $\\cos^p x$ 写成 $(1-\\sin^2 x)^{\\frac p2}$）：$I=\\int_0^{\\frac{\\pi}{2}}\\frac{\\sin^p x}{\\sin^p x+(1-\\sin^2 x)^{\\frac p2}}dx=\\int_0^{\\frac{\\pi}{2}}\\frac{\\cos^p x}{\\cos^p x+(1-\\cos^2 x)^{\\frac p2}}dx=\\int_0^{\\frac{\\pi}{2}}\\frac{\\cos^p x}{\\cos^p x+\\sin^p x}dx$",
            "两式相加：$2I=\\int_0^{\\frac{\\pi}{2}}\\frac{\\sin^p x+\\cos^p x}{\\sin^p x+\\cos^p x}dx=\\int_0^{\\frac{\\pi}{2}}dx=\\frac{\\pi}{2}$",
            "所以 $I=\\frac{\\pi}{4}$。"
          ],
          "answer": "$\\frac{\\pi}{4}$",
          "source": "3.4.1 定积分的换元法.pdf",
          "pages": "12"
        },
        {
          "id": "e-3-7-01",
          "sectionId": "dut-3-4",
          "label": "例 8",
          "problem": "计算 $\\int_0^{\\frac{1}{2}}\\arcsin x\\,dx$。",
          "solution": [
            "$\\int_0^{\\frac{1}{2}}\\arcsin x\\,dx=[x\\arcsin x]_0^{\\frac{1}{2}}-\\int_0^{\\frac{1}{2}}\\frac{x}{\\sqrt{1-x^2}}dx$",
            "$=\\frac{1}{2}\\cdot\\frac{\\pi}{6}+[\\sqrt{1-x^2}]_0^{\\frac{1}{2}}=\\frac{\\pi}{12}+\\frac{\\sqrt{3}}{2}-1$。"
          ],
          "answer": "$\\frac{\\pi}{12}+\\frac{\\sqrt{3}}{2}-1$",
          "source": "3.4.2 定积分的分部积分法.pdf",
          "pages": "3"
        },
        {
          "id": "e-3-7-02",
          "sectionId": "dut-3-4",
          "label": "例 9",
          "problem": "计算 $\\int_0^1 e^{\\sqrt{x}}dx$。",
          "solution": [
            "先用换元法：令 $\\sqrt{x}=t$，则 $x=t^2$，$dx=2t\\,dt$；当 $x=0$ 时 $t=0$；当 $x=1$ 时 $t=1$",
            "于是 $\\int_0^1 e^{\\sqrt{x}}dx=2\\int_0^1 te^t dt=2\\int_0^1 t\\,de^t$",
            "$=2\\left([te^t]_0^1-\\int_0^1 e^t dt\\right)=2\\left(e-[e^t]_0^1\\right)$",
            "$=2[e-(e-1)]=2$。"
          ],
          "answer": "$2$",
          "source": "3.4.2 定积分的分部积分法.pdf",
          "pages": "4"
        },
        {
          "id": "e-3-7-03",
          "sectionId": "dut-3-4",
          "label": "例 10",
          "problem": "证明定积分公式 $I_n=\\int_0^{\\frac{\\pi}{2}}\\sin^n x\\,dx\\left(=\\int_0^{\\frac{\\pi}{2}}\\cos^n x\\,dx\\right)=\\begin{cases}\\frac{n-1}{n}\\cdot\\frac{n-3}{n-2}\\cdots\\frac{3}{4}\\cdot\\frac{1}{2}\\cdot\\frac{\\pi}{2}, & n\\ \\text{为正偶数}\\\\ \\frac{n-1}{n}\\cdot\\frac{n-3}{n-2}\\cdots\\frac{4}{5}\\cdot\\frac{2}{3}, & n\\ \\text{为大于 1 的正奇数}\\end{cases}$",
          "solution": [
            "$I_n=-\\int_0^{\\frac{\\pi}{2}}\\sin^{n-1}x\\,d(\\cos x)=[-\\cos x\\sin^{n-1}x]_0^{\\frac{\\pi}{2}}+(n-1)\\int_0^{\\frac{\\pi}{2}}\\sin^{n-2}x\\cos^2 x\\,dx$",
            "$=(n-1)\\int_0^{\\frac{\\pi}{2}}\\sin^{n-2}x\\,dx-(n-1)\\int_0^{\\frac{\\pi}{2}}\\sin^n x\\,dx=(n-1)I_{n-2}-(n-1)I_n$",
            "由此得 $I_n=\\frac{n-1}{n}I_{n-2}$；同理 $I_{n-2}=\\frac{n-3}{n-2}I_{n-4}$，所以 $I_n=\\frac{n-1}{n}\\cdot\\frac{n-3}{n-2}I_{n-4}$",
            "依此进行下去，直到 $I_n$ 的下标递减到 0 或 1 为止：$I_{2m}=\\frac{2m-1}{2m}\\cdot\\frac{2m-3}{2m-2}\\cdots\\frac{5}{6}\\cdot\\frac{3}{4}\\cdot\\frac{1}{2}I_0$，$I_{2m+1}=\\frac{2m}{2m+1}\\cdot\\frac{2m-2}{2m-1}\\cdots\\frac{6}{7}\\cdot\\frac{4}{5}\\cdot\\frac{2}{3}I_1$（$m=1,2,\\cdots$）",
            "而 $I_0=\\int_0^{\\frac{\\pi}{2}}dx=\\frac{\\pi}{2}$，$I_1=\\int_0^{\\frac{\\pi}{2}}\\sin x\\,dx=1$，代入即得所证公式。"
          ],
          "source": "3.4.2 定积分的分部积分法.pdf",
          "pages": "5-8"
        },
        {
          "id": "e-3-7-04",
          "sectionId": "dut-3-4",
          "label": "例 11",
          "problem": "计算 $\\int_0^{\\frac{\\pi}{2}}\\sin^6 x\\,dx$ 与 $\\int_0^{\\frac{\\pi}{2}}\\sin^5 x\\,dx$。",
          "solution": [
            "$\\int_0^{\\frac{\\pi}{2}}\\sin^6 x\\,dx=\\frac{5}{6}\\cdot\\frac{3}{4}\\cdot\\frac{1}{2}\\cdot\\frac{\\pi}{2}=\\frac{5\\pi}{32}$",
            "$\\int_0^{\\frac{\\pi}{2}}\\sin^5 x\\,dx=\\frac{4}{5}\\cdot\\frac{2}{3}=\\frac{8}{15}$。"
          ],
          "answer": "$\\frac{5\\pi}{32}$ 与 $\\frac{8}{15}$",
          "source": "3.4.2 定积分的分部积分法.pdf",
          "pages": "9"
        }
      ]
    },
    {
      "id": "dut-3-5",
      "chapterId": "dut-ch3",
      "number": "3.5",
      "title": "微元法，定积分在几何学与物理学中的应用",
      "intro": "用微元法计算面积、体积、弧长、旋转体侧面积、变力做功、液体静压力和引力，再用总积累量计算函数的平均值。",
      "sources": [
        "1-平面图形面积.pdf",
        "3.5.2-旋转体体积、弧长和侧面积.pdf",
        "3.5.3-物理力学应用举例.pdf",
        "大工《高等数学（上册）》`3.5.9 · OpenStax《Calculus Volume 1》`5.3"
      ],
      "cards": [
        {
          "id": "c-3-8-01",
          "sectionId": "dut-3-5",
          "kind": "method",
          "title": "总量可加性与微元法",
          "brief": "微元法两步：化整为零写出 dQ=f(x)dx（误差为 o(dx)），再积分 Q=∫ₐf(x)dx。",
          "body": [
            "总量可加性：总量 $Q$ 对区间 $[a,b]$ 具有可加性，即把 $[a,b]$ 分成若干子区间时，$Q$ 等于相应子区间上部分量 $\\Delta Q$ 之和。曲边梯形面积等问题都符合，具体步骤是「分划、代替、求和、取极限」。",
            "微元法：任取子区间 $[x,x+dx]$，相应部分量 $\\Delta Q\\approx f(x)dx$，其中 $f(x)$ 是 $[a,b]$ 上的连续函数，且 $\\Delta Q-f(x)dx$ 是当 $dx\\to 0$ 时比 $dx$ 高阶的无穷小；则称 $f(x)dx$ 为量 $Q$ 的微元，记作 $dQ=f(x)dx$。",
            "微元法步骤：第一步「化整为零，以常代变」，写出微元表达式 $dQ=f(x)dx$；第二步以微元作为积分表达式在 $[a,b]$ 上积分：$Q=\\int_a^b f(x)dx$。",
            "微元法实质上就是「分划、代替、求和、取极限」方法的概括与简化。"
          ],
          "formulas": [
            "dQ=f(x)dx,\\qquad Q=\\int_a^b f(x)dx"
          ],
          "tips": [
            "微元写对的关键是误差为 $o(dx)$：用「常值×区间长」近似部分量通常自动满足。",
            "微元一旦写出，积分限就是变量的取值范围：量从哪里累积到哪里。"
          ],
          "source": "1-平面图形面积.pdf",
          "pages": "3-4",
          "exampleIds": [
            "e-3-10-03"
          ]
        },
        {
          "id": "c-3-8-02",
          "sectionId": "dut-3-5",
          "kind": "formula",
          "title": "直角坐标下的面积",
          "exampleIds": [
            "e-3-8-01"
          ],
          "brief": "dA=f(x)dx，A=∫ₐᵇf(x)dx（f≥0）：面积微元是高 f(x)、宽 dx 的窄矩形。",
          "body": [
            "设曲线 $y=f(x)\\ (\\geq 0)$ 与直线 $x=a$、$x=b$（$a<b$）及 $x$ 轴所围图形的面积为 $A$。",
            "对于子区间 $[x,x+dx]$，$\\Delta A\\approx f(x)dx$；且 $\\frac{\\Delta A-f(x)dx}{dx}\\approx f(\\xi)-f(x)\\to 0$（$dx\\to 0$），即误差是比 $dx$ 高阶的无穷小，故可取面积微元 $dA=f(x)dx$。",
            "则 $A=\\int_a^b f(x)dx$。"
          ],
          "formulas": [
            "dA=f(x)dx,\\qquad A=\\int_a^b f(x)dx"
          ],
          "tips": [
            "若 $f$ 有负值部分，面积应为 $\\int_a^b|f(x)|dx$：定积分本身带符号。",
            "两曲线围成的图形，微元为「上曲线减下曲线」乘 $dx$。"
          ],
          "source": "1-平面图形面积.pdf",
          "pages": "5-6"
        },
        {
          "id": "c-3-8-03",
          "sectionId": "dut-3-5",
          "kind": "formula",
          "title": "参数方程下的面积",
          "exampleIds": [
            "e-3-8-01"
          ],
          "brief": "把 y=ψ(t)、dx=φ′(t)dt 代入 dA=y dx，得 A=∫ᵝψ(t)φ′(t)dt。",
          "body": [
            "曲线由参数方程确定：$x=\\varphi(t)$，$y=\\psi(t)$（$\\alpha\\leq t\\leq\\beta$）。",
            "代入 $y=f(x)=\\psi(t)$、$dx=\\varphi'(t)dt$，面积微元 $dA=f(x)dx=\\psi(t)\\varphi'(t)dt$。",
            "则 $A=\\int_\\alpha^\\beta\\psi(t)\\varphi'(t)dt$（积分限取曲线段对应的参数范围，方向按换元规则处理）。"
          ],
          "formulas": [
            "A=\\int_\\alpha^\\beta\\psi(t)\\varphi'(t)dt"
          ],
          "tips": [
            "参数限要与曲线段的起、止对应；方向反了会出现负号，可用交换上下限或取绝对值处理。"
          ],
          "source": "1-平面图形面积.pdf",
          "pages": "7"
        },
        {
          "id": "c-3-8-04",
          "sectionId": "dut-3-5",
          "kind": "formula",
          "title": "极坐标下曲边扇形的面积",
          "exampleIds": [
            "e-3-8-02"
          ],
          "brief": "dA=½r²(θ)dθ：小曲边扇形用圆扇形近似，面积微元来自扇形公式。",
          "body": [
            "设曲线 $r=r(\\theta)\\geq 0$，$\\theta\\in[\\alpha,\\beta]$，求由曲线及射线 $\\theta=\\alpha$、$\\theta=\\beta$ 所围成的曲边扇形的面积。",
            "在 $[\\alpha,\\beta]$ 上任取小区间 $[\\theta,\\theta+d\\theta]$，对应的小曲边扇形可近似为半径 $r(\\theta)$、圆心角 $d\\theta$ 的圆扇形，面积微元 $dA=\\frac{1}{2}r^2(\\theta)d\\theta$。",
            "则所求曲边扇形的面积为 $A=\\frac{1}{2}\\int_\\alpha^\\beta r^2(\\theta)d\\theta$。"
          ],
          "formulas": [
            "dA=\\frac{1}{2}r^2(\\theta)d\\theta,\\qquad A=\\frac{1}{2}\\int_\\alpha^\\beta r^2(\\theta)d\\theta"
          ],
          "tips": [
            "圆扇形面积公式 $\\frac{1}{2}r^2\\theta$ 是微元的来源：小角度下半径变化很小，可视为常数。",
            "两条极坐标曲线围成的图形，微元为 $\\frac{1}{2}(r_{\\text{外}}^2-r_{\\text{内}}^2)d\\theta$。"
          ],
          "source": "1-平面图形面积.pdf",
          "pages": "9"
        },
        {
          "id": "c-3-9-01",
          "sectionId": "dut-3-5",
          "kind": "formula",
          "title": "已知平行截面面积的立体体积",
          "exampleIds": [
            "e-3-9-01"
          ],
          "brief": "dV=A(x)dx，V=∫ₐᵇA(x)dx；背后的原理是祖暅原理。",
          "body": [
            "设立体垂直于 $x$ 轴的截面面积为 $A(x)$，且 $A(x)$ 在 $[a,b]$ 上连续。",
            "对应于小区间 $[x,x+dx]$ 的立体体积可近似看成以 $A(x)$ 为底、$dx$ 为高的薄柱体体积，即体积微元 $dV=A(x)dx$。",
            "该立体的体积为 $V=\\int_a^b A(x)dx$。",
            "祖暅原理：两个等高立体在等高处截面的面积恒相等，则两立体的体积必相等。祖暅是中国南北朝时期数学家、天文学家，祖冲之之子。"
          ],
          "formulas": [
            "dV=A(x)dx,\\qquad V=\\int_a^b A(x)dx"
          ],
          "tips": [
            "这是体积微元的一般形式：旋转体只是 $A(x)=\\pi f^2(x)$ 的特例。",
            "祖暅原理即「等截面则等体积」，与西方卡瓦列里原理同旨。"
          ],
          "source": "3.5.2-旋转体体积、弧长和侧面积.pdf",
          "pages": "3"
        },
        {
          "id": "c-3-9-02",
          "sectionId": "dut-3-5",
          "kind": "formula",
          "title": "旋转体的体积",
          "brief": "绕 x 轴：V=∫πf²(x)dx；绕 y 轴：V=∫πφ²(y)dy。微元是薄圆盘。",
          "body": [
            "旋转体是由一个平面图形绕着平面内一条直线旋转一周而成的立体，这条直线叫做旋转轴。矩形、三角形、直线段旋转分别得圆柱体、圆锥体、圆台，体积为 $\\pi r^2 h$、$\\frac{\\pi}{3}r^2 h$、$\\frac{\\pi}{3}(R^2+r^2+Rr)h$。",
            "连续曲线段 $y=f(x)$（$a\\leq x\\leq b$）绕 $x$ 轴旋转一周：以 $dx$ 为底的窄边梯形绕 $x$ 轴旋转而成的薄片体积作为体积微元 $dV=\\pi f^2(x)dx$，故 $V=\\int_a^b\\pi f^2(x)dx$。",
            "连续曲线段 $x=\\varphi(y)$（$c\\leq y\\leq d$）绕 $y$ 轴旋转一周：同理 $dV=\\pi\\varphi^2(y)dy$，$V=\\int_c^d\\pi\\varphi^2(y)dy$。"
          ],
          "formulas": [
            "V=\\int_a^b\\pi f^2(x)dx\\quad(\\text{绕 }x\\text{ 轴});\\qquad V=\\int_c^d\\pi\\varphi^2(y)dy\\quad(\\text{绕 }y\\text{ 轴})"
          ],
          "tips": [
            "先认旋转轴再写半径：绕 $x$ 轴用 $y$ 作半径，绕 $y$ 轴用 $x$ 作半径。",
            "圆盘微元 = 圆面积×厚度：$\\pi r^2\\,dx$。"
          ],
          "source": "3.5.2-旋转体体积、弧长和侧面积.pdf",
          "pages": "4-5",
          "figure": {
            "src": "/figures/disk.svg",
            "caption": "绕 $x$ 轴旋转：垂直于轴的截面是半径 $|f(x)|$ 的圆盘，体积微元 $dV=\\pi f(x)^2\\,dx$。"
          },
          "exampleIds": [
            "e-3-9-03"
          ]
        },
        {
          "id": "c-3-9-03",
          "sectionId": "dut-3-5",
          "kind": "formula",
          "title": "平面曲线的弧长（三种形式）",
          "exampleIds": [
            "e-3-9-02"
          ],
          "brief": "弧微分 ds 就是弧长微元：直角坐标 √(1+y′²)dx，参数 √(φ′²+ψ′²)dt，极坐标 √(r²+r′²)dθ。",
          "body": [
            "⑴ 直角坐标：设 $y=f(x)$ 在 $[a,b]$ 上有连续导数。子区间 $[x,x+dx]$ 上的曲线弧长 $\\Delta s$ 可用点 $(x,f(x))$ 处的切线段 $ds$ 近似代替，它正是弧微分：$ds=\\sqrt{(dx)^2+(dy)^2}=\\sqrt{1+(y')^2}\\,dx$；故 $S=\\int_a^b\\sqrt{1+[f'(x)]^2}\\,dx$。",
            "⑵ 参数方程：$x=\\varphi(t)$，$y=\\psi(t)$（$\\alpha\\leq t\\leq\\beta$），$ds=\\sqrt{[\\varphi'(t)]^2+[\\psi'(t)]^2}\\,dt$，$S=\\int_\\alpha^\\beta\\sqrt{[\\varphi'(t)]^2+[\\psi'(t)]^2}\\,dt$。",
            "⑶ 极坐标：$r=r(\\theta)$（$\\alpha\\leq\\theta\\leq\\beta$）。令 $x=r(\\theta)\\cos\\theta$，$y=r(\\theta)\\sin\\theta$，化简得 $ds=\\sqrt{r^2(\\theta)+[r'(\\theta)]^2}\\,d\\theta$，$S=\\int_\\alpha^\\beta\\sqrt{r^2(\\theta)+[r'(\\theta)]^2}\\,d\\theta$。"
          ],
          "formulas": [
            "S=\\int_a^b\\sqrt{1+[f'(x)]^2}\\,dx",
            "S=\\int_\\alpha^\\beta\\sqrt{[\\varphi'(t)]^2+[\\psi'(t)]^2}\\,dt",
            "S=\\int_\\alpha^\\beta\\sqrt{r^2(\\theta)+[r'(\\theta)]^2}\\,d\\theta"
          ],
          "derivation": [
            "极坐标形式：令 $x=r(\\theta)\\cos\\theta$，$y=r(\\theta)\\sin\\theta$",
            "$ds=\\sqrt{[x'(\\theta)]^2+[y'(\\theta)]^2}\\,d\\theta=\\sqrt{[r'\\cos\\theta-r\\sin\\theta]^2+[r'\\sin\\theta+r\\cos\\theta]^2}\\,d\\theta$",
            "展开后交叉项相消：$=\\sqrt{r^2(\\theta)+[r'(\\theta)]^2}\\,d\\theta$。"
          ],
          "tips": [
            "三种形式都是同一个勾股结构 $ds=\\sqrt{(dx)^2+(dy)^2}$，只是参数化不同。",
            "用切线段（而非弦）近似弧长，误差才是高阶无穷小。"
          ],
          "source": "3.5.2-旋转体体积、弧长和侧面积.pdf",
          "pages": "7-9"
        },
        {
          "id": "c-3-9-04",
          "sectionId": "dut-3-5",
          "kind": "formula",
          "title": "旋转体的侧面积",
          "exampleIds": [
            "e-3-9-03"
          ],
          "brief": "dS=2πy·ds：周长×弧长；微元是小圆台的侧面积。",
          "body": [
            "⑴ 设平面光滑曲线 $y=f(x)$（$a\\leq x\\leq b$）且 $f(x)\\geq 0$，绕 $x$ 轴旋转一周得旋转曲面。面积微元取位于 $[x,x+dx]$ 上的圆台侧面积：$dS=2\\pi y\\,ds=2\\pi f(x)\\sqrt{1+[f'(x)]^2}\\,dx$（「周长×弧长」）。",
            "积分后得旋转体的侧面积 $S=2\\pi\\int_a^b f(x)\\sqrt{1+[f'(x)]^2}\\,dx$。",
            "⑵ 参数方程给出的光滑曲线 $x=\\varphi(t)$，$y=\\psi(t)$（$\\alpha\\leq t\\leq\\beta$）：$dS=2\\pi\\psi(t)\\sqrt{[\\varphi'(t)]^2+[\\psi'(t)]^2}\\,dt$，$S=2\\pi\\int_\\alpha^\\beta\\psi(t)\\sqrt{[\\varphi'(t)]^2+[\\psi'(t)]^2}\\,dt$。"
          ],
          "formulas": [
            "S=2\\pi\\int_a^b f(x)\\sqrt{1+[f'(x)]^2}\\,dx",
            "S=2\\pi\\int_\\alpha^\\beta\\psi(t)\\sqrt{[\\varphi'(t)]^2+[\\psi'(t)]^2}\\,dt"
          ],
          "tips": [
            "与体积对照：体积微元用圆盘面积 $\\pi y^2dx$，侧面积微元用周长 $2\\pi y$ 乘弧长 $ds$——不要把 $dx$ 与 $ds$ 混用。",
            "圆台侧面积「周长×斜高」的近似是微元的关键。"
          ],
          "source": "3.5.2-旋转体体积、弧长和侧面积.pdf",
          "pages": "11-12"
        },
        {
          "id": "c-3-10-01",
          "sectionId": "dut-3-5",
          "kind": "method",
          "title": "变力沿直线所作的功",
          "exampleIds": [
            "e-3-10-01"
          ],
          "brief": "W=∫ₐᵇF(x)dx：小区间上以常力代变力，功微元 dW=F(x)dx。",
          "body": [
            "问题：物体在连续变力 $F(x)$ 作用下沿 $x$ 轴从 $x=a$ 移动到 $x=b$，力的方向与运动方向平行，求变力所作的功。",
            "在 $[a,b]$ 上任取子区间 $[x,x+dx]$，在其上作功的功微元为 $dW=F(x)dx$（小区间上变力近似为常力）。",
            "因此变力 $F(x)$ 在区间 $[a,b]$ 所作的功为 $W=\\int_a^b F(x)dx$。"
          ],
          "formulas": [
            "dW=F(x)dx,\\qquad W=\\int_a^b F(x)dx"
          ],
          "tips": [
            "常力功公式 $W=F\\cdot s$ 是微元的原型；变力情形就是「化整为零、以常代变」再积分。"
          ],
          "source": "3.5.3-物理力学应用举例.pdf",
          "pages": "3"
        },
        {
          "id": "c-3-10-02",
          "sectionId": "dut-3-5",
          "kind": "method",
          "title": "液体的静压力",
          "exampleIds": [
            "e-3-10-02"
          ],
          "brief": "压强 p=gρh 随深度变化；平板垂直水面时按水平细条积分压力微元 dF=p·dA。",
          "body": [
            "设液体密度为 $\\rho$，则深为 $h$ 处的压强 $p=g\\rho h$（$g$ 为重力加速度）。",
            "① 若平板与水面平行，平板一侧所受压力为 $F=p\\cdot S$（$S$ 为平板面积），压强均匀，无需积分。",
            "② 若平板与水面垂直，由于水深不同导致压强不同，平板所受的侧压力就需要用积分解决：在深度 $x$ 处取水平细条，面积微元 $dA$，则压力微元 $dF=g\\rho x\\,dA$，沿深度范围积分。"
          ],
          "formulas": [
            "p=g\\rho h,\\qquad F=\\int g\\rho x\\,dA"
          ],
          "tips": [
            "两个因子都随深度变：压强是 $x$ 的函数，细条宽度由图形形状决定也是 $x$ 的函数，二者相乘才是压力微元。",
            "平行水面直接乘、垂直水面才积分——先判断放置方式。"
          ],
          "source": "3.5.3-物理力学应用举例.pdf",
          "pages": "5"
        },
        {
          "id": "c-3-10-03",
          "sectionId": "dut-3-5",
          "kind": "method",
          "title": "引力问题：先分解再积分",
          "exampleIds": [
            "e-3-10-03"
          ],
          "brief": "引力按矢量叠加。将各引力微元的带符号分量分别积分，可利用对称性判断某分量是否为零。",
          "body": [
            "质量分别为 $m_1,m_2$ 的质点相距 $r$，二者间引力大小 $F=G\\frac{m_1m_2}{r^2}$（$G$ 为引力系数），方向沿着两质点的连线。",
            "考虑物体对质点的引力时有两个困难：① 物体各位置与质点的距离不同，故引力大小不同；② 各位置对质点的引力方向不同，合力的大小通常小于各引力大小之和。",
            "方法：取质量微元，写出引力微元大小 $dF$；把 $dF$ 分解为沿坐标轴的分力微元 $dF_x,dF_y$；各坐标轴上的带符号分量可分别积分；利用对称性可使某方向分力为零。"
          ],
          "formulas": [
            "F=G\\frac{m_1m_2}{r^2}"
          ],
          "tips": [
            "矢量不能按大小直接积分：先投影到固定方向，把「方向不同」化为「符号与大小不同」，再积分。",
            "对称性是省力工具：中垂线上水平分力两两抵消，只需算垂直分力。"
          ],
          "source": "3.5.3-物理力学应用举例.pdf",
          "pages": "7-8"
        },
        averageValueCard
      ],
      "examples": [
        {
          "id": "e-3-8-01",
          "sectionId": "dut-3-5",
          "label": "例 1",
          "problem": "求椭圆 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ 所围图形的面积。",
          "solution": [
            "解 1：利用对称性，$A=4\\int_0^a y\\,dx=\\frac{4b}{a}\\int_0^a\\sqrt{a^2-x^2}\\,dx$",
            "令 $x=a\\sin t$：$x=0$ 时 $t=0$；$x=a$ 时 $t=\\frac{\\pi}{2}$；$A=4ab\\int_0^{\\frac{\\pi}{2}}\\cos^2 t\\,dt=4ab\\times\\frac{1}{2}\\times\\frac{\\pi}{2}=\\pi ab$",
            "解 2：利用椭圆的参数方程 $x=a\\cos t$，$y=b\\sin t$（$0\\leq t\\leq 2\\pi$）；第一象限内 $x=0$ 时 $t=\\frac{\\pi}{2}$，$x=a$ 时 $t=0$；$dx=-a\\sin t\\,dt$",
            "应用定积分换元法和对称性：$A=4\\int_{\\frac{\\pi}{2}}^0 b\\sin t\\cdot(-a\\sin t)dt=4ab\\int_0^{\\frac{\\pi}{2}}\\sin^2 t\\,dt=\\pi ab$。"
          ],
          "answer": "$\\pi ab$",
          "source": "1-平面图形面积.pdf",
          "pages": "8"
        },
        {
          "id": "e-3-8-02",
          "sectionId": "dut-3-5",
          "label": "例 2",
          "problem": "计算心形线 $r=a(1+\\cos\\theta)$（$a>0$）所围图形的面积。",
          "solution": [
            "利用对称性，只需要计算 $x$ 轴上部面积，乘以 2 即可。",
            "由微元法：$dA=\\frac{1}{2}r^2(\\theta)d\\theta=\\frac{1}{2}a^2(1+\\cos\\theta)^2d\\theta$",
            "$A=2\\int_0^{\\pi}\\frac{1}{2}a^2(1+\\cos\\theta)^2d\\theta$；利用 $1+\\cos\\theta=2\\cos^2\\frac{\\theta}{2}$，得 $A=4a^2\\int_0^{\\pi}\\cos^4\\frac{\\theta}{2}d\\theta$",
            "令 $t=\\frac{\\theta}{2}$：$A=8a^2\\int_0^{\\frac{\\pi}{2}}\\cos^4 t\\,dt$",
            "由余弦幂积分公式 $\\int_0^{\\frac{\\pi}{2}}\\cos^4 t\\,dt=\\frac{3}{4}\\cdot\\frac{1}{2}\\cdot\\frac{\\pi}{2}$：$A=8a^2\\cdot\\frac{3}{4}\\cdot\\frac{1}{2}\\cdot\\frac{\\pi}{2}=\\frac{3}{2}\\pi a^2$。"
          ],
          "answer": "$\\frac{3}{2}\\pi a^2$",
          "source": "1-平面图形面积.pdf",
          "pages": "10"
        },
        {
          "id": "e-3-9-01",
          "sectionId": "dut-3-5",
          "label": "例 3",
          "problem": "计算由椭圆 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ 所围图形绕 $x$ 轴旋转而成的椭球体体积。",
          "solution": [
            "利用直角坐标方程：$y=\\frac{b}{a}\\sqrt{a^2-x^2}$（$-a\\leq x\\leq a$）",
            "则 $V=\\int_{-a}^a\\pi y^2dx=\\pi\\frac{b^2}{a^2}\\int_{-a}^a(a^2-x^2)dx$",
            "$=\\pi\\frac{b^2}{a^2}\\left[a^2x-\\frac{x^3}{3}\\right]_{-a}^a=\\frac{4}{3}\\pi ab^2$",
            "特别的，当 $a=b$ 时，就得到半径为 $a$ 的球体体积：$V=\\frac{4}{3}\\pi a^3$。"
          ],
          "answer": "$\\frac{4}{3}\\pi ab^2$",
          "source": "3.5.2-旋转体体积、弧长和侧面积.pdf",
          "pages": "6"
        },
        {
          "id": "e-3-9-02",
          "sectionId": "dut-3-5",
          "label": "例 4",
          "problem": "计算阿基米德螺线 $r=a\\theta$（$a>0$）相应于 $0\\leq\\theta\\leq 2\\pi$ 的弧段长度。",
          "solution": [
            "$ds=\\sqrt{r^2(\\theta)+[r'(\\theta)]^2}\\,d\\theta=\\sqrt{a^2\\theta^2+a^2}\\,d\\theta=a\\sqrt{1+\\theta^2}\\,d\\theta$",
            "故弧长 $S=a\\int_0^{2\\pi}\\sqrt{1+\\theta^2}\\,d\\theta=a\\left[\\frac{\\theta}{2}\\sqrt{1+\\theta^2}+\\frac{1}{2}\\ln\\left(\\theta+\\sqrt{1+\\theta^2}\\right)\\right]_0^{2\\pi}$",
            "$=\\frac{a}{2}\\left[2\\pi\\sqrt{1+4\\pi^2}+\\ln\\left(2\\pi+\\sqrt{1+4\\pi^2}\\right)\\right]$。"
          ],
          "answer": "$\\frac{a}{2}\\left[2\\pi\\sqrt{1+4\\pi^2}+\\ln(2\\pi+\\sqrt{1+4\\pi^2})\\right]$",
          "source": "3.5.2-旋转体体积、弧长和侧面积.pdf",
          "pages": "10"
        },
        {
          "id": "e-3-9-03",
          "sectionId": "dut-3-5",
          "label": "例 5",
          "problem": "设有曲线 $y=\\sqrt{x-1}$，过原点 $O(0,0)$ 作其切线，求此切线、曲线和 $x$ 轴围成的平面图形绕 $x$ 轴旋转一周所得立体的表面积。",
          "solution": [
            "设切点为 $(x_0,\\sqrt{x_0-1})$，切线斜率 $K=\\frac{\\sqrt{x_0-1}}{x_0}=y'\\big|_{x=x_0}=\\frac{1}{2\\sqrt{x_0-1}}$",
            "解得 $x_0=2$，切点为 $(2,1)$，切线方程为 $y=\\frac{1}{2}x$",
            "由曲线 $y=\\sqrt{x-1}$（$1\\leq x\\leq 2$）旋转所得表面积：$S_1=2\\pi\\int_1^2 y\\sqrt{1+(y')^2}\\,dx=\\pi\\int_1^2\\sqrt{4x-3}\\,dx=\\frac{\\pi}{6}(5\\sqrt{5}-1)$",
            "由直线 $y=\\frac{1}{2}x$（$0\\leq x\\leq 2$）旋转所得表面积：$S_2=2\\pi\\int_0^2\\frac{x}{2}\\cdot\\frac{\\sqrt{5}}{2}\\,dx=\\sqrt{5}\\pi$",
            "所求旋转体的全表面积 $S=S_1+S_2=\\frac{\\pi}{6}(11\\sqrt{5}-1)$。"
          ],
          "answer": "$\\frac{\\pi}{6}(11\\sqrt{5}-1)$",
          "source": "3.5.2-旋转体体积、弧长和侧面积.pdf",
          "pages": "13-14"
        },
        {
          "id": "e-3-10-01",
          "sectionId": "dut-3-5",
          "label": "例 6",
          "problem": "在底面积为 $S$ 的封闭圆柱形容器中盛有一定量的理想气体，气体保持恒温并准静态膨胀，把容器中的一个面积为 $S$ 的活塞从点 $a$ 处移动到点 $b$ 处（$x$ 表示气柱长度），求移动过程中气体压力所作的功。",
          "solution": [
            "如图建立坐标系，等温过程中由波义耳-马略特定律知：压强 $p$ 与体积 $V$ 成反比，即 $p=\\frac{k}{V}=\\frac{k}{xS}$（$x$ 为气柱长度）",
            "故作用在活塞上的力为 $F=p\\cdot S=\\frac{k}{x}$",
            "功的微元 $dW=F\\,dx=\\frac{k}{x}dx$",
            "所求功为 $W=\\int_a^b\\frac{k}{x}dx=k\\ln x\\Big|_a^b=k\\ln\\frac{b}{a}$。"
          ],
          "answer": "$k\\ln\\frac{b}{a}$",
          "source": "3.5.3-物理力学应用举例.pdf",
          "pages": "4"
        },
        {
          "id": "e-3-10-02",
          "sectionId": "dut-3-5",
          "label": "例 7",
          "problem": "一水平横放的半径为 $R$ 的圆桶，内盛半桶密度为 $\\rho$ 的液体，求桶的一个端面所受的侧压力。",
          "solution": [
            "如图建立坐标系（$x$ 轴竖直向下度量深度），半圆的方程为 $y=\\pm\\sqrt{R^2-x^2}$（$0\\leq x\\leq R$）",
            "利用微元法和对称性，水平细条可近似看成以 $2y$ 为宽、$dx$ 为高的小矩形，其面积 $dA=2y\\,dx=2\\sqrt{R^2-x^2}\\,dx$",
            "侧压力微元：$dF=p\\cdot dA=g\\rho x\\cdot 2\\sqrt{R^2-x^2}\\,dx$（深度 $x$ 处压强×微元面积）",
            "侧压力：$F=\\int_0^R 2g\\rho x\\sqrt{R^2-x^2}\\,dx=\\frac{2g\\rho}{3}R^3$（令 $x=R\\sin t$）。"
          ],
          "answer": "$\\frac{2}{3}g\\rho R^3$",
          "source": "3.5.3-物理力学应用举例.pdf",
          "pages": "6"
        },
        {
          "id": "e-3-10-03",
          "sectionId": "dut-3-5",
          "label": "例 8",
          "problem": "设有一长度为 $l$、质量为 $m$ 的均匀细直棒，在其中垂线上距 $a$ 单位处有一质量为 1 的质点 $P$，计算该棒对质点的引力。",
          "solution": [
            "如图建立坐标系（棒在 $x$ 轴上、原点为中点，$P$ 在 $(0,a)$）。考虑细棒上小段 $[x,x+dx]$ 对质点的引力：质量微元 $\\frac{m}{l}dx$",
            "引力微元的大小：$dF=G\\frac{1\\cdot\\frac{m}{l}dx}{a^2+x^2}$（距离 $r=\\sqrt{a^2+x^2}$）",
            "引力微元按矢量叠加。将引力微元分解为沿 $x$ 轴方向的分力微元 $dF_x$ 与沿 $y$ 轴方向的分力微元 $dF_y$，设夹角为 $\\alpha$；$dF_y$ 是沿 $y$ 轴的带符号分量",
            "$dF_y=-dF\\cos\\alpha=-\\frac{Gm\\,dx}{l(a^2+x^2)}\\cdot\\frac{a}{\\sqrt{a^2+x^2}}=-\\frac{Gma}{l}\\cdot\\frac{dx}{(a^2+x^2)^{\\frac32}}$（其中 $\\cos\\alpha=\\frac{a}{\\sqrt{a^2+x^2}}$）",
            "垂直分力：$F_y=-\\frac{Gma}{l}\\int_{-\\frac{l}{2}}^{\\frac{l}{2}}\\frac{dx}{(a^2+x^2)^{\\frac32}}=-\\frac{2Gma}{l}\\int_0^{\\frac{l}{2}}\\frac{dx}{(a^2+x^2)^{\\frac32}}=-\\frac{2Gma}{l}\\left[\\frac{x}{a^2\\sqrt{a^2+x^2}}\\right]_0^{\\frac{l}{2}}=-\\frac{2Gm}{a\\sqrt{4a^2+l^2}}$",
            "水平分力：利用对称性 $F_x=0$。故引力沿中垂线指向棒（$y$ 轴负方向），大小为 $\\frac{2Gm}{a\\sqrt{4a^2+l^2}}$。"
          ],
          "answer": "$F_x=0$，$F_y=-\\frac{2Gm}{a\\sqrt{4a^2+l^2}}$",
          "source": "3.5.3-物理力学应用举例.pdf",
          "pages": "7-9"
        },
        ...averageValueExamples
      ]
    },
    {
      "id": "dut-3-6",
      "chapterId": "dut-ch3",
      "number": "3.6",
      "title": "反常积分",
      "intro": "无穷区间反常积分与无界函数的瑕积分；收敛判别以 p 积分为尺子，Γ 函数是重要例子。",
      "sources": [
        "3.6-反常积分.pdf"
      ],
      "cards": [
        {
          "id": "c-3-11-01",
          "sectionId": "dut-3-6",
          "kind": "definition",
          "title": "无穷区间上的反常积分",
          "exampleIds": [
            "e-3-11-01",
            "e-3-11-03"
          ],
          "brief": "先积有限区间再令上限趋于无穷：极限存在即收敛，否则发散；双侧无穷必须拆成两段。",
          "body": [
            "引例：火箭发射到高度 $h$ 克服引力作功 $W=\\int_R^{R+h}G\\frac{Mm}{x^2}dx=GMm\\left(\\frac{1}{R}-\\frac{1}{R+h}\\right)$；要摆脱地球引力范围即令 $h\\to+\\infty$，得 $W=\\frac{GMm}{R}$——这就是「无穷区间上的积分」。",
            "定义 1：设对任何大于 $a$ 的实数 $b$，$f(x)$ 在 $[a,b]$ 上均可积，则称极限 $\\lim_{b\\to+\\infty}\\int_a^b f(x)dx$ 为 $f(x)$ 在无穷区间 $[a,+\\infty)$ 上的反常积分（或广义积分），记为 $\\int_a^{+\\infty}f(x)dx$。",
            "当此极限存在时，称反常积分收敛，否则称为发散。",
            "类似地 $\\int_{-\\infty}^b f(x)dx=\\lim_{a\\to-\\infty}\\int_a^b f(x)dx$；$\\int_{-\\infty}^{+\\infty}f(x)dx=\\int_{-\\infty}^c f(x)dx+\\int_c^{+\\infty}f(x)dx$（$c$ 为任一实常数），它收敛的充要条件是右端两个反常积分同时收敛。",
            "为方便记 $\\int_a^{+\\infty}f(x)dx=F(x)\\big|_a^{+\\infty}=F(+\\infty)-F(a)$，其中 $F$ 是 $f$ 的原函数，$F(+\\infty)=\\lim_{x\\to+\\infty}F(x)$（$-\\infty$ 类似）。"
          ],
          "formulas": [
            "\\int_a^{+\\infty}f(x)dx=\\lim_{b\\to+\\infty}\\int_a^b f(x)dx",
            "\\int_{-\\infty}^{+\\infty}f(x)dx=\\int_{-\\infty}^c f(x)dx+\\int_c^{+\\infty}f(x)dx"
          ],
          "tips": [
            "双侧无穷必须拆两段：两段都收敛才收敛，不能靠「对称」抵消发散。",
            "积分法（换元、分部）对反常积分仍适用；若适当代换把反常积分化成定积分，则该反常积分收敛。",
            "几何意义：$f\\geq 0$ 时 $\\int_a^{+\\infty}f(x)dx$ 是无限延伸图形的面积；收敛即面积有限。"
          ],
          "source": "3.6-反常积分.pdf",
          "pages": "3-7、9"
        },
        {
          "id": "c-3-11-02",
          "sectionId": "dut-3-6",
          "kind": "definition",
          "title": "无界函数的反常积分（瑕积分）",
          "brief": "无界点叫奇点；先避开奇点积分，再令避开宽度趋于 0；内部奇点要两个独立的极限都存在。",
          "body": [
            "奇点：若函数 $f(x)$ 在点 $x_0$ 附近无界，则称 $x_0$ 为 $f(x)$ 的奇点。",
            "定义 2：设 $f(x)$ 在 $[a,b)$ 上连续，$b$ 为奇点。考察 $\\varepsilon>0$（$\\varepsilon$ 足够小使 $b-\\varepsilon>a$），若极限 $\\lim_{\\varepsilon\\to 0^+}\\int_a^{b-\\varepsilon}f(x)dx$ 存在，则称该极限为无界函数 $f(x)$ 在 $[a,b)$ 上的反常积分（或瑕积分），记为 $\\int_a^b f(x)dx$，并称其收敛；否则称其发散。",
            "类似地，若 $f(x)$ 在 $(a,b]$ 上连续、$a$ 为奇点：$\\int_a^b f(x)dx=\\lim_{\\varepsilon\\to 0^+}\\int_{a+\\varepsilon}^b f(x)dx$。",
            "若 $f(x)$ 在 $[a,c)$、$(c,b]$ 内连续、$c$ 为奇点：$\\int_a^b f(x)dx=\\lim_{\\varepsilon_1\\to 0^+}\\int_a^{c-\\varepsilon_1}f(x)dx+\\lim_{\\varepsilon_2\\to 0^+}\\int_{c+\\varepsilon_2}^b f(x)dx$，其中 $\\varepsilon_1,\\varepsilon_2$ 为彼此无关的正数，只有两个极限同时存在，反常积分才收敛。"
          ],
          "formulas": [
            "\\int_a^b f(x)dx=\\lim_{\\varepsilon\\to 0^+}\\int_a^{b-\\varepsilon}f(x)dx\\quad(b\\ \\text{为奇点})"
          ],
          "tips": [
            "内部奇点的两个 $\\varepsilon$ 必须独立趋于 0：令 $\\varepsilon_1=\\varepsilon_2$ 一起趋于 0 不是这里的收敛定义。",
            "计算前先找奇点：形似定积分的式子可能是瑕积分，直接套牛顿-莱布尼兹公式会出错。"
          ],
          "source": "3.6-反常积分.pdf",
          "pages": "10-11",
          "exampleIds": [
            "e-3-11-04"
          ]
        },
        {
          "id": "c-3-11-03",
          "sectionId": "dut-3-6",
          "kind": "formula",
          "title": "p 积分的敛散性（比较的尺子）",
          "exampleIds": [
            "e-3-11-02"
          ],
          "brief": "$\\int_1^{+\\infty}\\frac{dx}{x^p}$：$p>1$ 收敛（值 $\\frac1{p-1}$），$p\\le1$ 发散。",
          "body": [
            "当 $p\\neq 1$ 时：$\\int_1^{+\\infty}\\frac{dx}{x^p}=\\frac{x^{1-p}}{1-p}\\Big|_1^{+\\infty}=\\begin{cases}+\\infty, & p<1\\\\ \\frac{1}{p-1}, & p>1\\end{cases}$",
            "当 $p=1$ 时：$\\int_1^{+\\infty}\\frac{dx}{x}=\\ln x\\Big|_1^{+\\infty}=+\\infty$。",
            "所以无穷积分 $\\int_1^{+\\infty}\\frac{dx}{x^p}$ 当 $p\\leq 1$ 时发散，$p>1$ 时收敛（收敛值为 $\\frac{1}{p-1}$）。"
          ],
          "formulas": [
            "\\int_1^{+\\infty}\\frac{dx}{x^p}=\\begin{cases}\\frac{1}{p-1}, & p>1\\\\ +\\infty, & p\\leq 1\\end{cases}"
          ],
          "tips": [
            "临界点 $p=1$ 发散（对数式发散）：「刚好够」是不行的。",
            "这条结论是比较判别法的「尺子」：极限形式判别法本质上都是与它对照。"
          ],
          "source": "3.6-反常积分.pdf",
          "pages": "8"
        },
        {
          "id": "c-3-11-04",
          "sectionId": "dut-3-6",
          "kind": "theorem",
          "title": "比较判别法及其极限形式",
          "brief": "大收敛则小收敛，小发散则大发散；极限形式看 x^λf(x) 的极限 l 与阶 λ 的搭配。",
          "body": [
            "定理 1（无穷区间的比较判别法）：设 $f(x),g(x)$ 在 $[a,+\\infty)$ 上都连续，且存在 $c\\geq a$，使 $x\\geq c$ 时 $0\\leq f(x)\\leq g(x)$。则 ⑴ 若 $\\int_a^{+\\infty}g(x)dx$ 收敛，则 $\\int_a^{+\\infty}f(x)dx$ 收敛；⑵ 若 $\\int_a^{+\\infty}f(x)dx$ 发散，则 $\\int_a^{+\\infty}g(x)dx$ 发散。",
            "定理 2（比较法的极限形式）：设 $f(x)$ 在 $[a,+\\infty)$ 上非负连续，且 $\\lim_{x\\to+\\infty}x^\\lambda f(x)=l$。则 ⑴ 当 $0\\leq l<+\\infty$ 且 $\\lambda>1$ 时，$\\int_a^{+\\infty}f(x)dx$ 收敛；⑵ 当 $0<l\\leq+\\infty$ 且 $\\lambda\\leq 1$ 时发散。",
            "定理 3（无界函数积分的比较法极限形式）：设 $f(x)$ 在 $(a,b]$ 上非负连续，$x=a$ 为奇点，若 $\\lim_{x\\to a^+}(x-a)^\\lambda f(x)=l$。则 ⑴ 当 $0\\leq l<+\\infty$ 且 $\\lambda<1$ 时，$\\int_a^b f(x)dx$ 收敛；⑵ 当 $0<l\\leq+\\infty$ 且 $\\lambda\\geq 1$ 时发散。"
          ],
          "formulas": [
            "\\lim_{x\\to+\\infty}x^\\lambda f(x)=l:\\quad \\lambda>1,\\ 0\\leq l<+\\infty\\Rightarrow \\text{收敛};\\quad \\lambda\\leq 1,\\ 0<l\\leq+\\infty\\Rightarrow \\text{发散}",
            "\\lim_{x\\to a^+}(x-a)^\\lambda f(x)=l:\\quad \\lambda<1,\\ 0\\leq l<+\\infty\\Rightarrow \\text{收敛};\\quad \\lambda\\geq 1,\\ 0<l\\leq+\\infty\\Rightarrow \\text{发散}"
          ],
          "tips": [
            "尺子是 p 积分：无穷远处 $\\frac{1}{x^p}$ 以 $p>1$ 收敛；奇点处 $\\frac{1}{(x-a)^p}$ 以 $p<1$ 收敛——方向相反，别记反。",
            "极限形式的思路：看 $f$ 相当于几阶的无穷小（或无穷大），再与 p 积分对照。"
          ],
          "source": "3.6-反常积分.pdf",
          "pages": "12-13",
          "exampleIds": [
            "e-3-11-02"
          ]
        },
        {
          "id": "c-3-11-05",
          "sectionId": "dut-3-6",
          "kind": "formula",
          "title": "Γ 函数及其性质",
          "exampleIds": [
            "e-3-11-04"
          ],
          "brief": "Γ(s+1)=sΓ(s)，Γ(n+1)=n!：Γ 函数把阶乘延拓到正实数。",
          "body": [
            "$\\Gamma(s)=\\int_0^{+\\infty}x^{s-1}e^{-x}dx$ 当 $s>0$ 时收敛，称为 Γ-函数。",
            "性质：$\\Gamma(s+1)=s\\,\\Gamma(s)$。",
            "$\\Gamma(1)=\\int_0^{+\\infty}e^{-x}dx=1$；于是 $\\Gamma(2)=1\\cdot\\Gamma(1)=1$，$\\Gamma(3)=2\\cdot\\Gamma(2)=2!$，……，$\\Gamma(n+1)=n!$（$n$ 为正整数）。"
          ],
          "formulas": [
            "\\Gamma(s+1)=s\\,\\Gamma(s),\\qquad \\Gamma(n+1)=n!\\quad(n\\ \\text{为正整数})"
          ],
          "tips": [
            "递推关系 $\\Gamma(s+1)=s\\Gamma(s)$ 使正整数处的函数值恰为阶乘：Γ 函数是「连续版的阶乘」。"
          ],
          "source": "3.6-反常积分.pdf",
          "pages": "14-15"
        }
      ],
      "examples": [
        {
          "id": "e-3-11-01",
          "sectionId": "dut-3-6",
          "label": "例 1",
          "problem": "自地面垂直向上发射火箭，火箭质量为 $m$，试计算将火箭发射到距离地面高度为 $h$ 时所作的功，并由此计算初速度至少为多少时，才能使火箭超出地球引力范围。",
          "solution": [
            "如图所设坐标系，设地球半径为 $R$、质量为 $M$；根据万有引力定律，火箭受地球引力的大小为 $F(x)=G\\frac{Mm}{x^2}$",
            "则火箭发射到 $h$ 高度，克服引力作功为 $W=\\int_R^{R+h}G\\frac{Mm}{x^2}dx=GMm\\left[-\\frac{1}{x}\\right]_R^{R+h}=GMm\\left(\\frac{1}{R}-\\frac{1}{R+h}\\right)$",
            "为了使火箭摆脱地球的引力范围，也就是将火箭发射到无穷远处，即令 $h\\to+\\infty$，所需作功 $W=\\lim_{h\\to+\\infty}GMm\\left(\\frac{1}{R}-\\frac{1}{R+h}\\right)=\\frac{GMm}{R}$",
            "由能量守恒定律，所作功由火箭的动能转化，设初速度 $v_0$：$\\frac{1}{2}mv_0^2=\\frac{GMm}{R}$",
            "利用 $\\frac{GMm}{R^2}=mg$，得 $v_0=\\sqrt{2Rg}\\approx 11.2$ 千米每秒（第二宇宙速度）。"
          ],
          "answer": "$W=GMm\\left(\\frac{1}{R}-\\frac{1}{R+h}\\right)$；$v_0=\\sqrt{2Rg}\\approx 11.2$ 千米每秒",
          "source": "3.6-反常积分.pdf",
          "pages": "3-4"
        },
        {
          "id": "e-3-11-03",
          "sectionId": "dut-3-6",
          "label": "例 2",
          "problem": "计算 $I=\\int_1^{+\\infty}\\frac{dx}{x(x^2+1)}$。",
          "solution": [
            "令 $x=\\tan t$；当 $x=1$ 时 $t=\\frac{\\pi}{4}$；当 $x\\to+\\infty$ 时 $t\\to\\frac{\\pi}{2}$",
            "$I=\\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{2}}\\frac{\\sec^2 t\\,dt}{\\tan t(\\tan^2 t+1)}=\\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{2}}\\frac{\\cos t\\,dt}{\\sin t}$",
            "$=\\left[\\ln\\sin t\\right]_{\\frac{\\pi}{4}}^{\\frac{\\pi}{2}}=\\frac{1}{2}\\ln 2$。"
          ],
          "answer": "$\\frac{1}{2}\\ln 2$",
          "source": "3.6-反常积分.pdf",
          "pages": "9"
        },
        {
          "id": "e-3-11-02",
          "sectionId": "dut-3-6",
          "label": "例 3",
          "problem": "讨论 $\\int_1^{+\\infty}\\frac{dx}{x^p}$（$p$ 为任意实数）的敛散性。",
          "solution": [
            "当 $p\\neq 1$ 时，$\\int_1^{+\\infty}\\frac{dx}{x^p}=\\frac{x^{1-p}}{1-p}\\Big|_1^{+\\infty}=\\begin{cases}+\\infty, & p<1\\\\ \\frac{1}{p-1}, & p>1\\end{cases}$",
            "当 $p=1$ 时，$\\int_1^{+\\infty}\\frac{dx}{x}=\\ln x\\Big|_1^{+\\infty}=+\\infty$",
            "所以，无穷积分 $\\int_1^{+\\infty}\\frac{dx}{x^p}$ 当 $p\\leq 1$ 时发散，$p>1$ 时收敛。"
          ],
          "answer": "$p>1$ 收敛（值 $\\frac{1}{p-1}$）；$p\\leq 1$ 发散",
          "source": "3.6-反常积分.pdf",
          "pages": "8"
        },
        {
          "id": "e-3-11-04",
          "sectionId": "dut-3-6",
          "label": "例 4",
          "problem": "讨论反常积分 $\\Gamma(s)=\\int_0^{+\\infty}x^{s-1}e^{-x}dx$（$s>0$）的敛散性。",
          "solution": [
            "注意：当 $s<1$ 时 $x=0$ 是奇点，同时又是无穷区间上的无穷积分；在 1 处拆分：$\\Gamma(s)=\\Gamma_1(s)+\\Gamma_2(s)=\\int_0^1 x^{s-1}e^{-x}dx+\\int_1^{+\\infty}x^{s-1}e^{-x}dx$",
            "对于 $\\Gamma_1(s)$：当 $0<s<1$ 时 $x=0$ 是奇点，由于 $\\lim_{x\\to 0^+}x^{1-s}(x^{s-1}e^{-x})=\\lim_{x\\to 0^+}e^{-x}=1$，即 $\\lambda=1-s<1$，故 $\\Gamma_1(s)$ 收敛；当 $s\\geq 1$ 时 $\\Gamma_1(s)$ 是定积分。所以对于一切 $s>0$，$\\Gamma_1(s)$ 均收敛",
            "对于 $\\Gamma_2(s)$：因为 $\\lim_{x\\to+\\infty}x^2(x^{s-1}e^{-x})=\\lim_{x\\to+\\infty}\\frac{x^{s+1}}{e^x}=0$，即 $\\lambda=2>1$，所以对于一切 $s$，$\\Gamma_2(s)$ 均收敛",
            "综上所述，$\\Gamma(s)$ 当 $s>0$ 时收敛，称为 Γ-函数。"
          ],
          "answer": "对一切 $s>0$ 收敛",
          "source": "3.6-反常积分.pdf",
          "pages": "14-15"
        },
        ...improperExamples
      ]
    }
  ]
}
