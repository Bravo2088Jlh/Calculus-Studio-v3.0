import type { CourseChapter } from '../types'

export const ch3: CourseChapter = {
  "id": "pk-ch3",
  "number": 3,
  "title": "积分计算与应用",
  "subtitle": "系统掌握换元法、分部积分法与有理式积分，再用定积分计算弧长、面积与体积",
  "sections": [
    {
      "id": "pk-3-1",
      "chapterId": "pk-ch3",
      "number": "3.1",
      "title": "不定积分的换元法",
      "intro": "换元法是求不定积分的核心方法。第一换元法（凑微分法）把 $\\varphi'(x)\\,\\mathrm{d}x$ 凑成 $\\mathrm{d}\\varphi(x)$；第二换元法引入 $x=\\varphi(t)$ 化去根式，最后回代。三角换元配合辅助三角形可处理含 $\\sqrt{x^2\\pm a^2}$ 的无理式。",
      "sources": [
        "main_05-1.pdf"
      ],
      "cards": [
        {
          "id": "pc-3-1-01",
          "sectionId": "pk-3-1",
          "kind": "method",
          "title": "第一换元法（凑微分法）",
          "brief": "若 $F$ 是 $f$ 的原函数，则 $\\int f(\\varphi(x))\\varphi'(x)\\,\\mathrm{d}x=F(\\varphi(x))+C$。",
          "body": [
            "核心是把被积函数的一部分移入微分号：$\\int f(\\varphi(x))\\varphi'(x)\\,\\mathrm{d}x=\\int f(\\varphi(x))\\,\\mathrm{d}\\varphi(x)$，令 $y=\\varphi(x)$ 即化为 $\\int f(y)\\,\\mathrm{d}y=F(y)+C$。",
            "依据是微分定义 $\\mathrm{d}\\varphi(x)=\\varphi'(x)\\,\\mathrm{d}x$ 与复合函数求导法则。难点在于识别该把哪一部分凑进 $\\mathrm{d}$ 内。"
          ],
          "formulas": [
            "\\int f(\\varphi(x))\\varphi'(x)\\,\\mathrm{d}x=\\int f(\\varphi(x))\\,\\mathrm{d}\\varphi(x)=F(\\varphi(x))+C",
            "\\int f(ax+b)\\,\\mathrm{d}x=\\frac1a\\int f(ax+b)\\,\\mathrm{d}(ax+b)",
            "\\int f(\\sin x)\\cos x\\,\\mathrm{d}x=\\int f(\\sin x)\\,\\mathrm{d}(\\sin x)",
            "\\int \\frac{f(\\ln x)}{x}\\,\\mathrm{d}x=\\int f(\\ln x)\\,\\mathrm{d}(\\ln x)"
          ],
          "tips": [
            "算完不定积分务必对结果求导验证，尤其考试中。",
            "常见凑微分：$x\\,\\mathrm{d}x=\\tfrac12\\mathrm{d}(x^2)$，$\\frac{\\mathrm{d}x}{\\sqrt{x}}=2\\,\\mathrm{d}\\sqrt{x}$，$\\sec^2x\\,\\mathrm{d}x=\\mathrm{d}\\tan x$。"
          ],
          "exampleIds": [
            "pe-3-1-01",
            "pe-3-1-02"
          ],
          "source": "main_05-1.pdf",
          "pages": "第 3–8 页"
        },
        {
          "id": "pc-3-1-02",
          "sectionId": "pk-3-1",
          "kind": "method",
          "title": "第二换元法",
          "brief": "令 $x=\\varphi(t)$（单调可导、$\\varphi'\\ne0$、值域为 $f$ 的定义域），求出关于 $t$ 的原函数后回代 $t=\\varphi^{-1}(x)$。",
          "body": [
            "换元公式 $\\int f(x)\\,\\mathrm{d}x=\\left[\\int f(\\varphi(t))\\varphi'(t)\\,\\mathrm{d}t\\right]_{t=\\varphi^{-1}(x)}$。条件保证反函数存在且可导，从而能用反函数求导法则验证。",
            "与第一换元法不同，第二换元法最后必须把 $t$ 换回 $x$。常见技巧是令 $t$ 等于被积函数中的某个无理式（如 $t=\\sqrt{x+1}$），再反解出 $x=\\varphi(t)$。"
          ],
          "formulas": [
            "\\int f(x)\\,\\mathrm{d}x=\\left[\\int f(\\varphi(t))\\varphi'(t)\\,\\mathrm{d}t\\right]_{t=\\varphi^{-1}(x)}"
          ],
          "tips": [
            "务必验证换元函数单调、可导、$\\varphi'(t)\\ne0$ 且值域恰为 $f$ 的定义域，否则极易出错。",
            "回代时可借助辅助三角形一步到位，不必死板代入反三角函数。"
          ],
          "exampleIds": [
            "pe-3-1-03"
          ],
          "source": "main_05-1.pdf",
          "pages": "第 11–12 页"
        },
        {
          "id": "pc-3-1-03",
          "sectionId": "pk-3-1",
          "kind": "method",
          "title": "三角换元与辅助三角形",
          "brief": "含 $\\sqrt{a^2-x^2}$ 令 $x=a\\sin t$；含 $\\sqrt{x^2+a^2}$ 令 $x=a\\tan t$；含 $\\sqrt{x^2-a^2}$ 令 $x=a\\sec t$。",
          "body": [
            "被积函数含 $\\sqrt{x^2\\pm a^2}$ 型无理式时，用勾股定理画辅助三角形，通过观察即可选定换元函数，把根式化为三角函数。",
            "$x=a\\sin t$（$-\\frac\\pi2<t<\\frac\\pi2$）：$\\sqrt{a^2-x^2}=a\\cos t$；$x=a\\tan t$：$\\sqrt{x^2+a^2}=a\\sec t$；$x=a\\sec t$（$0<t<\\frac\\pi2$）：$\\sqrt{x^2-a^2}=a\\tan t$。"
          ],
          "formulas": [
            "\\sqrt{a^2-x^2}\\ \\Rightarrow\\ x=a\\sin t,\\quad \\sqrt{a^2-x^2}=a\\cos t",
            "\\sqrt{x^2+a^2}\\ \\Rightarrow\\ x=a\\tan t,\\quad \\sqrt{x^2+a^2}=a\\sec t",
            "\\sqrt{x^2-a^2}\\ \\Rightarrow\\ x=a\\sec t,\\quad \\sqrt{x^2-a^2}=a\\tan t"
          ],
          "tips": [
            "限定 $t$ 的范围使换元函数单调且根式开方后符号确定（如 $\\cos t>0$）。"
          ],
          "exampleIds": [
            "pe-3-1-04",
            "pe-3-1-05"
          ],
          "source": "main_05-1.pdf",
          "pages": "第 12–15 页"
        },
        {
          "id": "pc-3-1-04",
          "sectionId": "pk-3-1",
          "kind": "formula",
          "title": "几个常用的积分公式",
          "brief": "记住 $\\int\\frac{\\mathrm{d}x}{a^2+x^2}$、$\\int\\frac{\\mathrm{d}x}{\\sqrt{a^2-x^2}}$、$\\int\\frac{\\mathrm{d}x}{\\sqrt{x^2\\pm a^2}}$ 的结果可大幅提速。",
          "body": [
            "许多不定积分都能化成这几个标准形式，记住它们非常有益。最后一个公式对 $x^2+a^2$ 与 $x^2-a^2$ 统一成立。"
          ],
          "formulas": [
            "\\int\\frac{\\mathrm{d}x}{a^2+x^2}=\\frac1a\\arctan\\frac{x}{a}+C",
            "\\int\\frac{\\mathrm{d}x}{\\sqrt{a^2-x^2}}=\\arcsin\\frac{x}{a}+C",
            "\\int\\frac{\\mathrm{d}x}{\\sqrt{x^2\\pm a^2}}=\\ln\\left|x+\\sqrt{x^2\\pm a^2}\\right|+C",
            "\\int\\frac{\\mathrm{d}x}{a^2-x^2}=\\frac{1}{2a}\\ln\\left|\\frac{a+x}{a-x}\\right|+C"
          ],
          "tips": [
            "最后一式可把被积函数拆成 $\\frac{1}{2a}\\left(\\frac{1}{a-x}+\\frac{1}{a+x}\\right)$ 再凑微分得到。"
          ],
          "source": "main_05-1.pdf",
          "pages": "第 5–7、14–15 页",
          "exampleIds": [
            "pe-3-1-03"
          ]
        }
      ],
      "examples": [
        {
          "id": "pe-3-1-01",
          "sectionId": "pk-3-1",
          "label": "例 1",
          "problem": "求 $\\displaystyle\\int\\frac{x\\,\\mathrm{d}x}{1+x^4}$。",
          "solution": [
            "把 $x\\,\\mathrm{d}x$ 看作 $\\frac12\\mathrm{d}(x^2)$，并注意到 $x^4=(x^2)^2$：",
            "$\\displaystyle\\int\\frac{x\\,\\mathrm{d}x}{1+x^4}=\\frac12\\int\\frac{\\mathrm{d}(x^2)}{1+(x^2)^2}=\\frac12\\arctan x^2+C$。"
          ],
          "answer": "$\\dfrac12\\arctan x^2+C$",
          "source": "main_05-1.pdf",
          "pages": "第 4–5 页"
        },
        {
          "id": "pe-3-1-02",
          "sectionId": "pk-3-1",
          "label": "例 2",
          "problem": "求 $\\displaystyle\\int\\tan x\\,\\mathrm{d}x$。",
          "solution": [
            "化为正弦余弦之比，再凑微分：$\\tan x=\\frac{\\sin x}{\\cos x}$，而 $\\sin x\\,\\mathrm{d}x=-\\mathrm{d}(\\cos x)$。",
            "$\\displaystyle\\int\\tan x\\,\\mathrm{d}x=\\int\\frac{\\sin x}{\\cos x}\\,\\mathrm{d}x=-\\int\\frac{\\mathrm{d}(\\cos x)}{\\cos x}=-\\ln|\\cos x|+C$。"
          ],
          "answer": "$-\\ln|\\cos x|+C$",
          "source": "main_05-1.pdf",
          "pages": "第 5 页"
        },
        {
          "id": "pe-3-1-03",
          "sectionId": "pk-3-1",
          "label": "例 3",
          "problem": "求 $\\displaystyle\\int\\frac{\\mathrm{d}x}{\\sqrt{x+1}+1}$。",
          "solution": [
            "令 $t=\\sqrt{x+1}$，即 $x=t^2-1$（$t>0$），则 $\\mathrm{d}x=2t\\,\\mathrm{d}t$，$\\sqrt{x+1}=t$。",
            "$\\displaystyle\\int\\frac{\\mathrm{d}x}{\\sqrt{x+1}+1}=\\int\\frac{2t\\,\\mathrm{d}t}{t+1}=2\\int\\left(1-\\frac{1}{t+1}\\right)\\mathrm{d}t=2\\bigl(t-\\ln(t+1)\\bigr)+C$。",
            "回代 $t=\\sqrt{x+1}$ 得最终结果。"
          ],
          "answer": "$2\\bigl(\\sqrt{x+1}-\\ln(\\sqrt{x+1}+1)\\bigr)+C$",
          "source": "main_05-1.pdf",
          "pages": "第 12 页"
        },
        {
          "id": "pe-3-1-04",
          "sectionId": "pk-3-1",
          "label": "例 4",
          "problem": "求 $\\displaystyle\\int\\sqrt{a^2-x^2}\\,\\mathrm{d}x$（$a>0$）。",
          "solution": [
            "令 $x=a\\sin t$（$-\\frac\\pi2<t<\\frac\\pi2$），则 $\\sqrt{a^2-x^2}=a\\cos t$，$\\mathrm{d}x=a\\cos t\\,\\mathrm{d}t$。",
            "$\\displaystyle\\int\\sqrt{a^2-x^2}\\,\\mathrm{d}x=a^2\\int\\cos^2t\\,\\mathrm{d}t=\\frac{a^2}{2}\\int(1+\\cos2t)\\,\\mathrm{d}t=\\frac{a^2}{2}(t+\\sin t\\cos t)+C$。",
            "回代 $t=\\arcsin\\frac{x}{a}$，$\\sin t=\\frac{x}{a}$，$\\cos t=\\frac{\\sqrt{a^2-x^2}}{a}$。"
          ],
          "answer": "$\\dfrac{a^2}{2}\\arcsin\\dfrac{x}{a}+\\dfrac{x}{2}\\sqrt{a^2-x^2}+C$",
          "source": "main_05-1.pdf",
          "pages": "第 12–13 页"
        },
        {
          "id": "pe-3-1-05",
          "sectionId": "pk-3-1",
          "label": "例 5",
          "problem": "求 $\\displaystyle\\int\\frac{\\mathrm{d}x}{\\sqrt{x^2+a^2}}$（$a>0$）。",
          "solution": [
            "令 $x=a\\tan t$（$-\\frac\\pi2<t<\\frac\\pi2$），则 $\\sqrt{x^2+a^2}=a\\sec t$，$\\mathrm{d}x=a\\sec^2t\\,\\mathrm{d}t$。",
            "$\\displaystyle\\int\\frac{\\mathrm{d}x}{\\sqrt{x^2+a^2}}=\\int\\frac{a\\sec^2t}{a\\sec t}\\,\\mathrm{d}t=\\int\\sec t\\,\\mathrm{d}t=\\ln|\\sec t+\\tan t|+C$。",
            "由辅助三角形 $\\sec t=\\frac{\\sqrt{x^2+a^2}}{a}$，$\\tan t=\\frac{x}{a}$，代入并把 $-\\ln a$ 并入 $C$。"
          ],
          "answer": "$\\ln\\left|x+\\sqrt{x^2+a^2}\\right|+C$",
          "source": "main_05-1.pdf",
          "pages": "第 13–14 页"
        }
      ]
    },
    {
      "id": "pk-3-2",
      "chapterId": "pk-ch3",
      "number": "3.2",
      "title": "不定积分的分部积分法",
      "intro": "分部积分法 $\\int u\\,\\mathrm{d}v=uv-\\int v\\,\\mathrm{d}u$ 把难积分转化为易积分。选取 $u,v$ 的原则是使 $\\int v\\,\\mathrm{d}u$ 更简单；对 $e^{ax}\\cos bx$、$\\sec^3t$ 等可用两次分部后循环移项求解。",
      "sources": [
        "main_05-2.pdf"
      ],
      "cards": [
        {
          "id": "pc-3-2-01",
          "sectionId": "pk-3-2",
          "kind": "method",
          "title": "分部积分法",
          "brief": "$\\int u\\,\\mathrm{d}v=uv-\\int v\\,\\mathrm{d}u$，选取 $u,v$ 使新积分 $\\int v\\,\\mathrm{d}u$ 比原积分更易求。",
          "body": [
            "由乘积求导法则 $(uv)'=u'v+uv'$ 移项积分即得。关键在于把被积表达式拆成 $u$ 与 $\\mathrm{d}v$ 两部分。",
            "经验顺序“反对幂指三”（反三角、对数、幂函数、指数、三角）：排在前面的优先选作 $u$，后面的凑进 $\\mathrm{d}v$。例如 $\\int x e^x\\,\\mathrm{d}x$ 取 $u=x$，$\\mathrm{d}v=e^x\\,\\mathrm{d}x$。"
          ],
          "formulas": [
            "\\int u\\,\\mathrm{d}v=uv-\\int v\\,\\mathrm{d}u",
            "\\int u(x)v'(x)\\,\\mathrm{d}x=u(x)v(x)-\\int v(x)u'(x)\\,\\mathrm{d}x"
          ],
          "tips": [
            "对 $\\int\\arctan x\\,\\mathrm{d}x$、$\\int\\ln x\\,\\mathrm{d}x$ 这类只有一个因子的积分，把 $\\mathrm{d}x$ 看作 $\\mathrm{d}v$，令 $u$ 为该函数。"
          ],
          "exampleIds": [
            "pe-3-2-01",
            "pe-3-2-02"
          ],
          "source": "main_05-2.pdf",
          "pages": "第 3–6 页"
        },
        {
          "id": "pc-3-2-02",
          "sectionId": "pk-3-2",
          "kind": "method",
          "title": "循环分部与递推公式",
          "brief": "两次分部后原积分重新出现，移项解方程即得；对含正整数 $n$ 的积分可建立递推公式。",
          "body": [
            "如 $\\int e^{ax}\\cos bx\\,\\mathrm{d}x$、$\\int\\sec^3t\\,\\mathrm{d}t$，连续分部两次后右边又出现原积分，把它移到左边合并系数即可解出。",
            "对 $I_n=\\int\\frac{\\mathrm{d}t}{(t^2+a^2)^n}$ 等可导出 $I_n$ 与 $I_{n-1}$ 的递推关系，逐步降阶求解。"
          ],
          "formulas": [
            "\\int e^{ax}\\cos bx\\,\\mathrm{d}x=\\frac{e^{ax}(a\\cos bx+b\\sin bx)}{a^2+b^2}+C",
            "\\int e^{ax}\\sin bx\\,\\mathrm{d}x=\\frac{e^{ax}(a\\sin bx-b\\cos bx)}{a^2+b^2}+C"
          ],
          "tips": [
            "循环分部时两次选取 $u,\\mathrm{d}v$ 的类型要保持一致，否则会退回原式。"
          ],
          "exampleIds": [
            "pe-3-2-03",
            "pe-3-2-04"
          ],
          "source": "main_05-2.pdf",
          "pages": "第 7–10 页"
        },
        {
          "id": "pc-3-2-03",
          "sectionId": "pk-3-2",
          "kind": "formula",
          "title": "补充积分表",
          "brief": "三角函数与几类无理式的积分结果，建议熟记以便直接套用。",
          "body": [
            "这些公式由凑微分法、分部积分法与三角恒等式推出，是后续计算的基本构件。"
          ],
          "formulas": [
            "\\int\\tan x\\,\\mathrm{d}x=-\\ln|\\cos x|+C,\\quad \\int\\cot x\\,\\mathrm{d}x=\\ln|\\sin x|+C",
            "\\int\\sec x\\,\\mathrm{d}x=\\ln|\\sec x+\\tan x|+C,\\quad \\int\\csc x\\,\\mathrm{d}x=\\ln|\\csc x-\\cot x|+C",
            "\\int\\frac{\\mathrm{d}x}{x^2+a^2}=\\frac1a\\arctan\\frac{x}{a}+C,\\quad \\int\\frac{\\mathrm{d}x}{x^2-a^2}=\\frac{1}{2a}\\ln\\left|\\frac{x-a}{x+a}\\right|+C",
            "\\int\\frac{\\mathrm{d}x}{\\sqrt{a^2-x^2}}=\\arcsin\\frac{x}{a}+C,\\quad \\int\\frac{\\mathrm{d}x}{\\sqrt{x^2\\pm a^2}}=\\ln\\left|x+\\sqrt{x^2\\pm a^2}\\right|+C"
          ],
          "source": "main_05-2.pdf",
          "pages": "第 10 页",
          "exampleIds": [
            "pe-3-2-04"
          ]
        }
      ],
      "examples": [
        {
          "id": "pe-3-2-01",
          "sectionId": "pk-3-2",
          "label": "例 1",
          "problem": "求 $\\displaystyle\\int x e^x\\,\\mathrm{d}x$。",
          "solution": [
            "取 $u=x$，$\\mathrm{d}v=e^x\\,\\mathrm{d}x$，则 $\\mathrm{d}u=\\mathrm{d}x$，$v=e^x$。",
            "$\\displaystyle\\int x e^x\\,\\mathrm{d}x=x e^x-\\int e^x\\,\\mathrm{d}x=x e^x-e^x+C$。"
          ],
          "answer": "$x e^x-e^x+C$",
          "source": "main_05-2.pdf",
          "pages": "第 3 页"
        },
        {
          "id": "pe-3-2-02",
          "sectionId": "pk-3-2",
          "label": "例 2",
          "problem": "求 $\\displaystyle\\int\\arctan x\\,\\mathrm{d}x$。",
          "solution": [
            "取 $u=\\arctan x$，$\\mathrm{d}v=\\mathrm{d}x$，则 $\\mathrm{d}u=\\frac{\\mathrm{d}x}{1+x^2}$，$v=x$。",
            "$\\displaystyle\\int\\arctan x\\,\\mathrm{d}x=x\\arctan x-\\int\\frac{x}{1+x^2}\\,\\mathrm{d}x=x\\arctan x-\\frac12\\ln(1+x^2)+C$。"
          ],
          "answer": "$x\\arctan x-\\dfrac12\\ln(1+x^2)+C$",
          "source": "main_05-2.pdf",
          "pages": "第 5 页"
        },
        {
          "id": "pe-3-2-03",
          "sectionId": "pk-3-2",
          "label": "例 3",
          "problem": "求 $\\displaystyle\\int\\sec^3t\\,\\mathrm{d}t$。",
          "solution": [
            "取 $u=\\sec t$，$\\mathrm{d}v=\\sec^2t\\,\\mathrm{d}t$，则 $\\mathrm{d}u=\\sec t\\tan t\\,\\mathrm{d}t$，$v=\\tan t$。",
            "$\\displaystyle\\int\\sec^3t\\,\\mathrm{d}t=\\sec t\\tan t-\\int\\sec t\\tan^2t\\,\\mathrm{d}t=\\sec t\\tan t-\\int\\sec t(\\sec^2t-1)\\,\\mathrm{d}t$。",
            "右边出现原积分，移项：$2\\int\\sec^3t\\,\\mathrm{d}t=\\sec t\\tan t+\\int\\sec t\\,\\mathrm{d}t=\\sec t\\tan t+\\ln|\\sec t+\\tan t|$，除以 $2$。"
          ],
          "answer": "$\\dfrac12\\sec t\\tan t+\\dfrac12\\ln|\\sec t+\\tan t|+C$",
          "source": "main_05-2.pdf",
          "pages": "第 7 页"
        },
        {
          "id": "pe-3-2-04",
          "sectionId": "pk-3-2",
          "label": "例 4",
          "problem": "求 $\\displaystyle\\int e^{ax}\\cos bx\\,\\mathrm{d}x$（$a,b$ 不全为零）。",
          "solution": [
            "连续两次分部积分（均把指数函数凑进微分），右边会重新出现原积分 $I=\\int e^{ax}\\cos bx\\,\\mathrm{d}x$。",
            "整理得 $(a^2+b^2)I=e^{ax}(a\\cos bx+b\\sin bx)$，解出 $I$ 并加任意常数。"
          ],
          "answer": "$\\dfrac{e^{ax}(a\\cos bx+b\\sin bx)}{a^2+b^2}+C$",
          "source": "main_05-2.pdf",
          "pages": "第 9 页"
        }
      ]
    },
    {
      "id": "pk-3-3",
      "chapterId": "pk-ch3",
      "number": "3.3",
      "title": "有理式的不定积分与有理化方法",
      "intro": "有理函数积分的一般思路是“拆拆拆”：先化为真分式，再做部分分式分解，逐项积分后求和。三角函数有理式可用万能代换 $t=\\tan\\frac{x}{2}$ 化为有理式。",
      "sources": [
        "main_05-2.pdf"
      ],
      "cards": [
        {
          "id": "pc-3-3-01",
          "sectionId": "pk-3-3",
          "kind": "method",
          "title": "有理函数积分的一般步骤",
          "brief": "①检查真分式（否则多项式长除法）；②部分分式分解；③逐项积分；④求和。",
          "body": [
            "任何有理函数 $\\frac{P(x)}{Q(x)}$ 都可分解为多项式与若干最简分式之和。最简分式只有四种类型。",
            "对分母 $Q(x)$ 因式分解：实根 $a$ 对应 $\\frac{A}{(x-a)^k}$；无实根的二次因子 $x^2+px+q$（$p^2-4q<0$）对应 $\\frac{Bx+D}{(x^2+px+q)^k}$。"
          ],
          "formulas": [
            "\\frac{A}{x-a},\\quad \\frac{A}{(x-a)^n},\\quad \\frac{Bx+D}{x^2+px+q},\\quad \\frac{Bx+D}{(x^2+px+q)^n}\\ (p^2-4q<0)"
          ],
          "tips": [
            "分子次数不低于分母时，先做多项式除法分出整式部分。",
            "二次因子项可拆成 $\\frac{B}{2}\\cdot\\frac{2x+p}{x^2+px+q}+\\frac{D-Bp/2}{x^2+px+q}$，前者凑微分、后者配方后用 arctan。"
          ],
          "exampleIds": [
            "pe-3-3-01"
          ],
          "source": "main_05-2.pdf",
          "pages": "第 11–18 页"
        },
        {
          "id": "pc-3-3-02",
          "sectionId": "pk-3-3",
          "kind": "method",
          "title": "待定系数法",
          "brief": "设出部分分式后通分，比较两端同次幂系数（或代入特殊 $x$ 值）解出待定常数。",
          "body": [
            "把分解式通分，令分子恒等于原分子，比较 $x$ 各次幂的系数得到线性方程组；也可代入分母的根快速求出部分系数。",
            "重根需为每一幂次各设一项，如三重根 $x=1$ 设 $\\frac{A_1}{x-1}+\\frac{A_2}{(x-1)^2}+\\frac{A_3}{(x-1)^3}$。"
          ],
          "tips": [
            "代入分母的根可立即求出对应单根项的系数，再比较其余系数。"
          ],
          "exampleIds": [
            "pe-3-3-01"
          ],
          "source": "main_05-2.pdf",
          "pages": "第 18–24 页"
        },
        {
          "id": "pc-3-3-03",
          "sectionId": "pk-3-3",
          "kind": "method",
          "title": "三角有理式与万能代换",
          "brief": "三角有理式 $R(\\sin x,\\cos x)$ 用 $t=\\tan\\frac{x}{2}$ 可化为 $t$ 的有理式。",
          "body": [
            "把 $\\sin x,\\cos x$ 换成 $u,v$ 后为二元有理式的称为三角函数有理式（含根号则不是）。万能代换把它彻底有理化。",
            "万能代换公式：$\\sin x=\\frac{2t}{1+t^2}$，$\\cos x=\\frac{1-t^2}{1+t^2}$，$\\tan x=\\frac{2t}{1-t^2}$，$\\mathrm{d}x=\\frac{2\\,\\mathrm{d}t}{1+t^2}$。代换后按有理函数积分。"
          ],
          "formulas": [
            "t=\\tan\\frac{x}{2}:\\quad \\sin x=\\frac{2t}{1+t^2},\\quad \\cos x=\\frac{1-t^2}{1+t^2},\\quad \\mathrm{d}x=\\frac{2\\,\\mathrm{d}t}{1+t^2}"
          ],
          "tips": [
            "万能代换计算量较大，能凑微分或先用三角恒等式化简时优先用更简便的方法。"
          ],
          "exampleIds": [
            "pe-3-3-02"
          ],
          "source": "main_05-2.pdf",
          "pages": "第 28–34 页"
        }
      ],
      "examples": [
        {
          "id": "pe-3-3-01",
          "sectionId": "pk-3-3",
          "label": "例 1",
          "problem": "求 $\\displaystyle\\int\\frac{5x+3}{x^3-2x^2-3x}\\,\\mathrm{d}x$。",
          "solution": [
            "分母 $Q(x)=x(x^2-2x-3)=x(x+1)(x-3)$，均为单根。设 $\\frac{5x+3}{x(x+1)(x-3)}=\\frac{A_1}{x}+\\frac{A_2}{x+1}+\\frac{A_3}{x-3}$。",
            "通分比较（或代入根）：$x=0$ 得 $A_1=-1$；$x=-1$ 得 $A_2=-\\frac12$；$x=3$ 得 $A_3=\\frac32$。",
            "逐项积分：$\\displaystyle\\int\\left(-\\frac1x-\\frac{1}{2(x+1)}+\\frac{3}{2(x-3)}\\right)\\mathrm{d}x=-\\ln|x|-\\frac12\\ln|x+1|+\\frac32\\ln|x-3|+C$。"
          ],
          "answer": "$-\\ln|x|-\\dfrac12\\ln|x+1|+\\dfrac32\\ln|x-3|+C$",
          "source": "main_05-2.pdf",
          "pages": "第 20–21 页"
        },
        {
          "id": "pe-3-3-02",
          "sectionId": "pk-3-3",
          "label": "例 2",
          "problem": "求 $\\displaystyle\\int\\frac{\\cot x}{\\sin x+\\cos x-1}\\,\\mathrm{d}x$。",
          "solution": [
            "用万能代换 $t=\\tan\\frac{x}{2}$：$\\sin x=\\frac{2t}{1+t^2}$，$\\cos x=\\frac{1-t^2}{1+t^2}$，$\\cot x=\\frac{1-t^2}{2t}$，$\\mathrm{d}x=\\frac{2\\,\\mathrm{d}t}{1+t^2}$。",
            "代入化简，分母 $\\sin x+\\cos x-1=\\frac{2t-2t^2}{1+t^2}=\\frac{2t(1-t)}{1+t^2}$，被积式化为 $\\frac{1+t}{2t^2}\\,\\mathrm{d}t=\\left(\\frac{1}{2t^2}+\\frac{1}{2t}\\right)\\mathrm{d}t$（约分时用 $1-t^2=(1-t)(1+t)$）。",
            "积分得 $-\\frac{1}{2t}+\\frac12\\ln|t|+C$，回代 $t=\\tan\\frac{x}{2}$ 得 $-\\frac12\\cot\\frac{x}{2}+\\frac12\\ln\\left|\\tan\\frac{x}{2}\\right|+C$。"
          ],
          "answer": "$-\\dfrac{1}{2}\\cot\\dfrac{x}{2}+\\dfrac12\\ln\\left|\\tan\\dfrac{x}{2}\\right|+C$",
          "editorNote": "原讲义以 $t$ 表示中间结果，回代后写成半角形式；约分时注意 $1-t^2=(1-t)(1+t)$，对数项系数为正。",
          "source": "main_05-2.pdf",
          "pages": "第 33–34 页"
        }
      ]
    },
    {
      "id": "pk-3-4",
      "chapterId": "pk-ch3",
      "number": "3.4",
      "title": "定积分的分部积分法与换元法",
      "intro": "定积分的分部积分与换元法由不定积分相应公式结合牛顿-莱布尼茨公式得到。换元时“换元必换限”，无需回代；利用奇偶性、周期性与翻转公式可大幅简化计算。",
      "sources": [
        "main_05-3.pdf"
      ],
      "cards": [
        {
          "id": "pc-3-4-01",
          "sectionId": "pk-3-4",
          "kind": "formula",
          "title": "定积分的分部积分公式",
          "brief": "设 $u,v$ 在 $[a,b]$ 上可导且导数连续，则 $\\int_a^b u\\,\\mathrm{d}v=uv\\big|_a^b-\\int_a^b v\\,\\mathrm{d}u$。",
          "body": [
            "由不定积分分部公式两边取 $[a,b]$ 上的增量即得。与不定积分相比，多出边界项 $uv\\big|_a^b$，其余积分仍是定积分。"
          ],
          "formulas": [
            "\\int_a^b u(x)v'(x)\\,\\mathrm{d}x=u(x)v(x)\\Big|_a^b-\\int_a^b v(x)u'(x)\\,\\mathrm{d}x"
          ],
          "exampleIds": [
            "pe-3-4-01"
          ],
          "source": "main_05-3.pdf",
          "pages": "第 3 页"
        },
        {
          "id": "pc-3-4-02",
          "sectionId": "pk-3-4",
          "kind": "method",
          "title": "定积分的换元法（换元必换限）",
          "brief": "令 $x=\\varphi(t)$，$\\varphi(\\alpha)=a$、$\\varphi(\\beta)=b$，则 $\\int_a^b f(x)\\,\\mathrm{d}x=\\int_\\alpha^\\beta f(\\varphi(t))\\varphi'(t)\\,\\mathrm{d}t$。",
          "body": [
            "要求 $\\varphi'$ 连续且 $\\varphi([\\alpha,\\beta])$ 落在 $f$ 的定义域内。换元后积分上下限随之改变，求出关于 $t$ 的定积分即可，不必回代。",
            "上下限按端点对应：$a=\\varphi(\\alpha)$、$b=\\varphi(\\beta)$，无须考虑 $\\alpha,\\beta$ 谁大谁小（牛顿-莱布尼茨公式不限定上限大于下限）。"
          ],
          "formulas": [
            "\\int_a^b f(x)\\,\\mathrm{d}x=\\int_\\alpha^\\beta f(\\varphi(t))\\varphi'(t)\\,\\mathrm{d}t\\quad(a=\\varphi(\\alpha),\\ b=\\varphi(\\beta))"
          ],
          "tips": [
            "定积分换元不要求 $\\varphi$ 有反函数，这与不定积分换元不同。",
            "正确写出换元后的上下限是关键，务必逐端点对应。"
          ],
          "exampleIds": [
            "pe-3-4-02"
          ],
          "source": "main_05-3.pdf",
          "pages": "第 5–7 页"
        },
        {
          "id": "pc-3-4-03",
          "sectionId": "pk-3-4",
          "kind": "theorem",
          "title": "奇偶函数与周期函数的定积分",
          "brief": "对称区间上：偶函数 $\\int_{-a}^a f=2\\int_0^a f$，奇函数 $\\int_{-a}^a g=0$；周期函数 $\\int_a^{a+T}f=\\int_0^T f$。",
          "body": [
            "偶函数关于 $y$ 轴对称，对称区间积分等于右半区间两倍；奇函数关于原点对称，正负面积相消为零。",
            "周期为 $T$ 的连续函数，只要积分区间长度等于 $T$，从任何位置起积分值都相等；将区间整体平移整数个周期积分值也不变。"
          ],
          "formulas": [
            "\\int_{-a}^a f(x)\\,\\mathrm{d}x=2\\int_0^a f(x)\\,\\mathrm{d}x\\ (f\\text{ 偶}),\\qquad \\int_{-a}^a g(x)\\,\\mathrm{d}x=0\\ (g\\text{ 奇})",
            "\\int_a^{a+T} f(x)\\,\\mathrm{d}x=\\int_0^T f(x)\\,\\mathrm{d}x\\quad(f\\text{ 以 }T\\text{ 为周期})"
          ],
          "tips": [
            "先判断奇偶性再积分常可省大量计算；$f(\\cos x)$ 总是偶函数。"
          ],
          "exampleIds": [
            "pe-3-4-03"
          ],
          "source": "main_05-3.pdf",
          "pages": "第 8–14 页",
          "figure": {
            "src": "/figures/oddeven.svg",
            "caption": "奇偶函数的定积分：对称区间上奇函数积分为 $0$，偶函数积分为半区间的 $2$ 倍。"
          }
        },
        {
          "id": "pc-3-4-04",
          "sectionId": "pk-3-4",
          "kind": "formula",
          "title": "翻转公式",
          "brief": "$\\int_a^b f(x)\\,\\mathrm{d}x=\\int_a^b f(a+b-x)\\,\\mathrm{d}x$，几何上是以区间中点翻转、面积不变。",
          "body": [
            "令 $u=a+b-x$ 即证。当 $a=-b$ 时简化为 $\\int_{-b}^b f(x)\\,\\mathrm{d}x=\\int_{-b}^b f(-x)\\,\\mathrm{d}x$。",
            "重要推论：$\\int_0^\\pi x f(\\sin x)\\,\\mathrm{d}x=\\pi\\int_0^{\\pi/2} f(\\sin x)\\,\\mathrm{d}x$，可消去被积函数中的因子 $x$。"
          ],
          "formulas": [
            "\\int_a^b f(x)\\,\\mathrm{d}x=\\int_a^b f(a+b-x)\\,\\mathrm{d}x",
            "\\int_0^\\pi x f(\\sin x)\\,\\mathrm{d}x=\\pi\\int_0^{\\pi/2} f(\\sin x)\\,\\mathrm{d}x"
          ],
          "exampleIds": [
            "pe-3-4-04"
          ],
          "source": "main_05-3.pdf",
          "pages": "第 15–16 页"
        }
      ],
      "examples": [
        {
          "id": "pe-3-4-01",
          "sectionId": "pk-3-4",
          "label": "例 1",
          "problem": "求 $\\displaystyle\\int_1^2 x\\ln x\\,\\mathrm{d}x$。",
          "solution": [
            "取 $u=\\ln x$，$\\mathrm{d}v=x\\,\\mathrm{d}x$，则 $v=\\frac{x^2}{2}$。",
            "$\\displaystyle\\int_1^2 x\\ln x\\,\\mathrm{d}x=\\frac{x^2}{2}\\ln x\\Big|_1^2-\\int_1^2\\frac{x^2}{2}\\cdot\\frac1x\\,\\mathrm{d}x=2\\ln2-\\frac12\\int_1^2 x\\,\\mathrm{d}x$。",
            "$=2\\ln2-\\frac14 x^2\\Big|_1^2=2\\ln2-\\frac14(4-1)=2\\ln2-\\frac34$。"
          ],
          "answer": "$2\\ln2-\\dfrac34$",
          "source": "main_05-3.pdf",
          "pages": "第 3 页"
        },
        {
          "id": "pe-3-4-02",
          "sectionId": "pk-3-4",
          "label": "例 2",
          "problem": "计算椭圆 $\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}\\le1$（$a,b>0$）的面积 $S$。",
          "solution": [
            "由对称性 $S=2\\int_{-a}^a b\\sqrt{1-\\frac{x^2}{a^2}}\\,\\mathrm{d}x$。令 $x=a\\sin t$，$t$ 从 $-\\frac\\pi2$ 到 $\\frac\\pi2$，$\\sqrt{1-x^2/a^2}=\\cos t$。",
            "$S=2ab\\int_{-\\pi/2}^{\\pi/2}\\cos^2t\\,\\mathrm{d}t=ab\\int_{-\\pi/2}^{\\pi/2}(1+\\cos2t)\\,\\mathrm{d}t=ab\\left(t+\\frac{\\sin2t}{2}\\right)\\Big|_{-\\pi/2}^{\\pi/2}=\\pi ab$。"
          ],
          "answer": "$S=\\pi ab$",
          "source": "main_05-3.pdf",
          "pages": "第 6–7 页"
        },
        {
          "id": "pe-3-4-03",
          "sectionId": "pk-3-4",
          "label": "例 3",
          "problem": "求 $\\displaystyle\\int_{-\\pi/2}^{\\pi/2}\\cos^5x\\,\\mathrm{d}x$。",
          "solution": [
            "$\\cos^5x$ 是偶函数，故原式 $=2\\int_0^{\\pi/2}\\cos^5x\\,\\mathrm{d}x=2I_5$。",
            "由递推 $I_5=\\frac45 I_3=\\frac45\\cdot\\frac23 I_1=\\frac{8}{15}$（$I_1=1$），所以原式 $=2\\cdot\\frac{8}{15}=\\frac{16}{15}$。"
          ],
          "answer": "$\\dfrac{16}{15}$",
          "source": "main_05-3.pdf",
          "pages": "第 11 页"
        },
        {
          "id": "pe-3-4-04",
          "sectionId": "pk-3-4",
          "label": "例 4",
          "problem": "设 $f$ 在 $[0,1]$ 上连续，证明 $\\displaystyle\\int_0^\\pi x f(\\sin x)\\,\\mathrm{d}x=\\pi\\int_0^{\\pi/2} f(\\sin x)\\,\\mathrm{d}x$。",
          "solution": [
            "把区间拆为 $[0,\\frac\\pi2]$ 与 $[\\frac\\pi2,\\pi]$。对第二个积分令 $u=\\pi-x$，则 $\\sin x=\\sin u$，$x=\\pi-u$。",
            "$\\displaystyle\\int_{\\pi/2}^\\pi x f(\\sin x)\\,\\mathrm{d}x=\\int_0^{\\pi/2}(\\pi-u)f(\\sin u)\\,\\mathrm{d}u=\\pi\\int_0^{\\pi/2}f(\\sin u)\\,\\mathrm{d}u-\\int_0^{\\pi/2}u f(\\sin u)\\,\\mathrm{d}u$。",
            "代回后与第一项 $\\int_0^{\\pi/2}x f(\\sin x)\\,\\mathrm{d}x$ 相消，即得结论。"
          ],
          "answer": "等式成立",
          "source": "main_05-3.pdf",
          "pages": "第 16 页"
        }
      ]
    },
    {
      "id": "pk-3-5",
      "chapterId": "pk-ch3",
      "number": "3.5",
      "title": "定积分的若干应用",
      "intro": "定积分的灵魂是“分割→近似代替→求和→取极限”。用它可计算曲线弧长、旋转体体积与侧面积、以及截面面积已知的立体体积。本节重在建立公式与计算。",
      "sources": [
        "main_05-4.pdf"
      ],
      "cards": [
        {
          "id": "pc-3-5-01",
          "sectionId": "pk-3-5",
          "kind": "formula",
          "title": "曲线的弧长与弧微分",
          "brief": "参数方程 $s=\\int_\\alpha^\\beta\\sqrt{x'^2+y'^2}\\,\\mathrm{d}t$；直角坐标 $s=\\int_a^b\\sqrt{1+f'^2}\\,\\mathrm{d}x$；极坐标 $s=\\int_\\alpha^\\beta\\sqrt{r^2+r'^2}\\,\\mathrm{d}\\theta$。",
          "body": [
            "把曲线弧分割成小段，用弦长近似（截弯取直），由勾股定理与微分近似得 $\\Delta s_i\\approx\\sqrt{x'^2+y'^2}\\,\\Delta t$，求和取极限即得弧长积分。",
            "弧微分：参数 $\\mathrm{d}s=\\sqrt{x'^2(t)+y'^2(t)}\\,\\mathrm{d}t$；直角坐标 $\\mathrm{d}s=\\sqrt{1+f'^2(x)}\\,\\mathrm{d}x$；极坐标 $\\mathrm{d}s=\\sqrt{r^2(\\theta)+r'^2(\\theta)}\\,\\mathrm{d}\\theta$。"
          ],
          "formulas": [
            "s=\\int_\\alpha^\\beta\\sqrt{(x'(t))^2+(y'(t))^2}\\,\\mathrm{d}t",
            "s=\\int_a^b\\sqrt{1+(f'(x))^2}\\,\\mathrm{d}x",
            "s=\\int_\\alpha^\\beta\\sqrt{r^2(\\theta)+(r'(\\theta))^2}\\,\\mathrm{d}\\theta"
          ],
          "tips": [
            "要求曲线光滑（导数连续）。极坐标公式由 $x=r\\cos\\theta,y=r\\sin\\theta$ 求导化简得到。"
          ],
          "exampleIds": [
            "pe-3-5-01"
          ],
          "source": "main_05-4.pdf",
          "pages": "第 3–6 页"
        },
        {
          "id": "pc-3-5-02",
          "sectionId": "pk-3-5",
          "kind": "formula",
          "title": "旋转体与已知截面立体的体积",
          "brief": "绕 $x$ 轴旋转 $V=\\pi\\int_a^b f^2(x)\\,\\mathrm{d}x$；截面面积已知 $V=\\int_a^b A(x)\\,\\mathrm{d}x$。",
          "body": [
            "曲边梯形绕 $x$ 轴旋转，用底面半径 $f(\\xi_i)$、高 $\\Delta x_i$ 的小圆柱近似薄片体积，取极限得 $V=\\pi\\int_a^b f^2(x)\\,\\mathrm{d}x$（圆盘法）。绕 $y$ 轴把 $y$ 视作自变量同理。",
            "若立体垂直于 $x$ 轴的截面面积为 $A(x)$，则 $V=\\int_a^b A(x)\\,\\mathrm{d}x$。绕平行于坐标轴的直线旋转可通过平移处理。"
          ],
          "formulas": [
            "V=\\pi\\int_a^b (f(x))^2\\,\\mathrm{d}x\\quad(\\text{绕 }x\\text{ 轴})",
            "V=\\int_a^b A(x)\\,\\mathrm{d}x\\quad(\\text{截面面积已知})"
          ],
          "exampleIds": [
            "pe-3-5-02",
            "pe-3-5-03"
          ],
          "source": "main_05-4.pdf",
          "pages": "第 7–12 页",
          "figure": {
            "src": "/figures/disk.svg",
            "caption": "旋转体体积：绕 $x$ 轴旋转，截面为圆盘，$V=\\pi\\int_a^b f(x)^2\\,dx$。"
          }
        },
        {
          "id": "pc-3-5-03",
          "sectionId": "pk-3-5",
          "kind": "formula",
          "title": "旋转体的侧面积",
          "brief": "曲线 $y=f(x)$（$a\\le x\\le b$）绕 $x$ 轴旋转的侧面积 $S=2\\pi\\int_a^b f(x)\\sqrt{1+f'^2(x)}\\,\\mathrm{d}x$。",
          "body": [
            "把侧面展开成无数小圆台侧面，半径 $f(x)$、母线微元 $\\mathrm{d}s=\\sqrt{1+f'^2}\\,\\mathrm{d}x$，侧面积微元 $\\mathrm{d}S=2\\pi f(x)\\,\\mathrm{d}s$，积分即得。"
          ],
          "formulas": [
            "S=2\\pi\\int_a^b f(x)\\sqrt{1+(f'(x))^2}\\,\\mathrm{d}x"
          ],
          "source": "main_05-4.pdf",
          "pages": "第 12–15 页",
          "exampleIds": [
            "pe-3-5-02"
          ]
        }
      ],
      "examples": [
        {
          "id": "pe-3-5-01",
          "sectionId": "pk-3-5",
          "label": "例 1",
          "problem": "求摆线（旋轮线）$x=R(\\theta-\\sin\\theta)$，$y=R(1-\\cos\\theta)$ 第一拱（$0\\le\\theta\\le2\\pi$）的弧长。",
          "solution": [
            "$x'=R(1-\\cos\\theta)$，$y'=R\\sin\\theta$，故 $\\sqrt{x'^2+y'^2}=R\\sqrt{2(1-\\cos\\theta)}=2R\\left|\\sin\\frac\\theta2\\right|$。",
            "在 $[0,2\\pi]$ 上 $\\sin\\frac\\theta2\\ge0$，$s=2R\\int_0^{2\\pi}\\sin\\frac\\theta2\\,\\mathrm{d}\\theta=4R\\int_0^\\pi\\sin t\\,\\mathrm{d}t=8R$。"
          ],
          "answer": "$s=8R$",
          "source": "main_05-4.pdf",
          "pages": "第 6–7 页"
        },
        {
          "id": "pe-3-5-02",
          "sectionId": "pk-3-5",
          "label": "例 2",
          "problem": "区域 $D$ 由椭圆周 $4(x-4)^2+9y^2=9$ 围成，求 $D$ 绕 $x$ 轴、绕 $y$ 轴旋转一周所得旋转体的体积。",
          "solution": [
            "绕 $x$ 轴：上半椭圆 $y=\\sqrt{1-\\frac49(x-4)^2}$（$\\frac52\\le x\\le\\frac{11}2$），$V_1=\\pi\\int_{5/2}^{11/2}\\left(1-\\frac49(x-4)^2\\right)\\mathrm{d}x=2\\pi$。",
            "绕 $y$ 轴：右半 $x=4+\\frac32\\sqrt{1-y^2}$、左半 $x=4-\\frac32\\sqrt{1-y^2}$，体积为两者绕 $y$ 轴旋转之差。",
            "$V_2=\\pi\\int_{-1}^1\\left[\\left(4+\\tfrac32\\sqrt{1-y^2}\\right)^2-\\left(4-\\tfrac32\\sqrt{1-y^2}\\right)^2\\right]\\mathrm{d}y=24\\pi\\int_{-1}^1\\sqrt{1-y^2}\\,\\mathrm{d}y=12\\pi^2$。"
          ],
          "answer": "$V_1=2\\pi$，$V_2=12\\pi^2$",
          "source": "main_05-4.pdf",
          "pages": "第 8–10 页"
        },
        {
          "id": "pe-3-5-03",
          "sectionId": "pk-3-5",
          "label": "例 3",
          "problem": "物体底座由 $y=\\sin x$（$0\\le x\\le\\pi$）与 $x$ 轴围成，垂直于 $x$ 轴的横截面都是等边三角形，求其体积。",
          "solution": [
            "过 $x$ 的截面是边长 $\\sin x$ 的等边三角形，面积 $A(x)=\\frac{\\sqrt3}{4}\\sin^2x$。",
            "$V=\\int_0^\\pi\\frac{\\sqrt3}{4}\\sin^2x\\,\\mathrm{d}x=\\frac{\\sqrt3}{8}\\int_0^\\pi(1-\\cos2x)\\,\\mathrm{d}x=\\frac{\\sqrt3}{8}\\cdot\\pi=\\frac{\\sqrt3\\,\\pi}{8}$。"
          ],
          "answer": "$V=\\dfrac{\\sqrt3\\,\\pi}{8}$",
          "source": "main_05-4.pdf",
          "pages": "第 12 页"
        }
      ]
    }
  ]
}
