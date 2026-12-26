import type { CourseChapter } from '../types'

export const ch4: CourseChapter = {
  "id": "tj-ch4",
  "number": 4,
  "title": "不定积分",
  "subtitle": "求导的逆运算：原函数与不定积分，换元与分部两大积分法",
  "sections": [
    {
      "id": "tj-4-1",
      "chapterId": "tj-ch4",
      "number": "4.1",
      "title": "不定积分的概念与性质",
      "intro": "原函数与不定积分的定义、基本积分表、不定积分的线性性质。",
      "sources": [
        "D4_1不定积分.ppt"
      ],
      "cards": [
        {
          "id": "tc-4-1-01",
          "sectionId": "tj-4-1",
          "kind": "definition",
          "title": "原函数与不定积分",
          "brief": "在同一区间上，若 $F'(x)=f(x)$，则 $F$ 是 $f$ 的原函数；$f$ 的全体原函数 $F(x)+C$ 称不定积分 $\\int f(x)\\,dx$。",
          "body": [
            "原函数存在定理：区间上的连续函数有原函数。在同一个区间上，若 $F$ 是 $f$ 的一个原函数，则全体原函数为 $F(x)+C$（$C$ 为任意常数）。定义域分成多个互不连通的区间时，各区间可取独立的常数。",
            "不定积分：$\\int f(x)\\,dx=F(x)+C$。求不定积分与求导互为逆运算：$\\frac{d}{dx}\\int f(x)\\,dx=f(x)$，$\\int F'(x)\\,dx=F(x)+C$。",
            "几何意义：不定积分表示一族积分曲线，彼此沿 $y$ 方向平移，在横坐标相同处切线斜率相等。"
          ],
          "formulas": [
            "\\int f(x)\\,dx=F(x)+C,\\quad F'(x)=f(x)"
          ],
          "tips": [
            "结果务必加任意常数 $C$；检验积分对错的最快方法是对结果求导看是否回到被积函数。",
            "不定积分是一族函数，结果必须加任意常数 $C$；任何两个原函数只差一个常数。"
          ],
          "source": "D4_1不定积分.ppt",
          "pages": "第 1–10 页",
          "exampleIds": [
            "te-4-1-01"
          ]
        },
        {
          "id": "tc-4-1-02",
          "sectionId": "tj-4-1",
          "kind": "formula",
          "title": "基本积分表与线性性质",
          "brief": "积分表是求导公式的逆写；积分满足线性：$\\int[k_1f+k_2g]=k_1\\int f+k_2\\int g$。",
          "body": [
            "基本积分：$\\int x^a\\,dx=\\frac{x^{a+1}}{a+1}+C$（$a\\neq -1$），$\\int\\frac{1}{x}\\,dx=\\ln|x|+C$，$\\int e^x\\,dx=e^x+C$，$\\int\\sin x\\,dx=-\\cos x+C$，$\\int\\cos x\\,dx=\\sin x+C$。",
            "$\\int\\sec^2 x\\,dx=\\tan x+C$，$\\int\\frac{1}{1+x^2}\\,dx=\\arctan x+C$，$\\int\\frac{1}{\\sqrt{1-x^2}}\\,dx=\\arcsin x+C$。",
            "线性性质：$\\int[k_1f(x)+k_2g(x)]\\,dx=k_1\\int f(x)\\,dx+k_2\\int g(x)\\,dx$。"
          ],
          "formulas": [
            "\\int x^a\\,dx=\\frac{x^{a+1}}{a+1}+C\\ (a\\neq -1),\\qquad \\int\\frac{dx}{x}=\\ln|x|+C"
          ],
          "exampleIds": [
            "te-4-1-01"
          ],
          "source": "D4_1不定积分.ppt",
          "pages": "第 11–20 页",
          "tips": [
            "基本积分表是导数公式的逆，须牢记；$\\int\\frac{1}{x}\\mathrm{d}x=\\ln|x|+C$ 的绝对值不可漏。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-4-1-01",
          "sectionId": "tj-4-1",
          "label": "例 1",
          "problem": "求 $\\int\\left(3x^2+\\frac{1}{x}-e^x\\right)dx$。",
          "solution": [
            "由线性性质分项积分：$3\\int x^2\\,dx+\\int\\frac{dx}{x}-\\int e^x\\,dx$。",
            "$=3\\cdot\\frac{x^3}{3}+\\ln|x|-e^x+C$。",
            "化简得 $x^3+\\ln|x|-e^x+C$。"
          ],
          "answer": "$x^3+\\ln|x|-e^x+C$。",
          "source": "D4_1不定积分.ppt",
          "pages": "第 15–17 页"
        }
      ]
    },
    {
      "id": "tj-4-2",
      "chapterId": "tj-ch4",
      "number": "4.2",
      "title": "换元积分法",
      "intro": "第一类换元法（凑微分法）、第二类换元法（三角代换、根式代换）。",
      "sources": [
        "D4_2换元法.ppt"
      ],
      "cards": [
        {
          "id": "tc-4-2-01",
          "sectionId": "tj-4-2",
          "kind": "method",
          "title": "第一类换元法（凑微分法）",
          "brief": "把被积式凑成 $f(\\varphi(x))\\varphi'(x)\\,dx=f(u)\\,du$，核心是「凑出内层函数的微分」。",
          "body": [
            "设 $\\int f(u)\\,du=F(u)+C$，$u=\\varphi(x)$ 可导，则 $\\int f(\\varphi(x))\\varphi'(x)\\,dx=F(\\varphi(x))+C$。",
            "常用凑微分：$\\cos x\\,dx=d(\\sin x)$，$\\frac{dx}{x}=d(\\ln x)$，$e^x\\,dx=d(e^x)$，$\\frac{dx}{1+x^2}=d(\\arctan x)$，$x\\,dx=\\frac{1}{2}d(x^2)$。",
            "关键是识别复合结构并把多余因子凑进微分号。"
          ],
          "formulas": [
            "\\int f(\\varphi(x))\\varphi'(x)\\,dx=\\int f(u)\\,du=F(\\varphi(x))+C"
          ],
          "exampleIds": [
            "te-4-2-01"
          ],
          "source": "D4_2换元法.ppt",
          "pages": "第 1–12 页",
          "tips": [
            "凑微分关键是识别 $\\varphi'(x)$ 因子：$\\int f[\\varphi(x)]\\varphi'(x)\\mathrm{d}x=\\int f(u)\\mathrm{d}u$；$\\int f(g(x))\\mathrm{d}x\\ne F(g(x))+C$（除非 $g'=1$）。"
          ]
        },
        {
          "id": "tc-4-2-02",
          "sectionId": "tj-4-2",
          "kind": "method",
          "title": "第二类换元法",
          "brief": "令 $x=\\psi(t)$ 主动换元消去根式：$\\sqrt{a^2-x^2}$ 用 $x=a\\sin t$，$\\sqrt{a^2+x^2}$ 用 $x=a\\tan t$。",
          "body": [
            "设 $x=\\psi(t)$ 单调可导且 $\\psi'(t)\\neq 0$，则 $\\int f(x)\\,dx=\\int f(\\psi(t))\\psi'(t)\\,dt$，求出后回代 $t=\\psi^{-1}(x)$。",
            "三角代换：含 $\\sqrt{a^2-x^2}$ 令 $x=a\\sin t$；含 $\\sqrt{a^2+x^2}$ 令 $x=a\\tan t$；含 $\\sqrt{x^2-a^2}$ 令 $x=a\\sec t$。",
            "根式代换：含 $\\sqrt[n]{ax+b}$ 令 $t=\\sqrt[n]{ax+b}$ 直接有理化。"
          ],
          "formulas": [
            "\\sqrt{a^2-x^2}:\\ x=a\\sin t;\\qquad \\sqrt{a^2+x^2}:\\ x=a\\tan t"
          ],
          "exampleIds": [
            "te-4-2-02"
          ],
          "source": "D4_2换元法.ppt",
          "pages": "第 13–24 页",
          "tips": [
            "三角代换：$\\sqrt{a^2-x^2}\\to x=a\\sin t$，$\\sqrt{a^2+x^2}\\to x=a\\tan t$，$\\sqrt{x^2-a^2}\\to x=a\\sec t$；注意 $t$ 的取值范围。",
            "第二类换元积分后必须回代为原变量 $x$。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-4-2-01",
          "sectionId": "tj-4-2",
          "label": "例 1",
          "problem": "求 $\\int\\frac{x}{1+x^2}\\,dx$。",
          "solution": [
            "凑微分：$x\\,dx=\\frac{1}{2}d(x^2)=\\frac{1}{2}d(1+x^2)$。",
            "原式 $=\\frac{1}{2}\\int\\frac{d(1+x^2)}{1+x^2}=\\frac{1}{2}\\ln(1+x^2)+C$。"
          ],
          "answer": "$\\frac{1}{2}\\ln(1+x^2)+C$。",
          "source": "D4_2换元法.ppt",
          "pages": "第 6–8 页"
        },
        {
          "id": "te-4-2-02",
          "sectionId": "tj-4-2",
          "label": "例 2",
          "problem": "求 $\\int\\sqrt{1-x^2}\\,dx$。",
          "solution": [
            "令 $x=\\sin t$（$-\\frac{\\pi}{2}\\le t\\le\\frac{\\pi}{2}$），则 $dx=\\cos t\\,dt$，$\\sqrt{1-x^2}=\\cos t$。",
            "原式 $=\\int\\cos^2 t\\,dt=\\int\\frac{1+\\cos 2t}{2}\\,dt=\\frac{t}{2}+\\frac{\\sin 2t}{4}+C$。",
            "回代 $t=\\arcsin x$，$\\sin 2t=2\\sin t\\cos t=2x\\sqrt{1-x^2}$，得 $\\frac{1}{2}\\arcsin x+\\frac{x}{2}\\sqrt{1-x^2}+C$。"
          ],
          "answer": "$\\frac{1}{2}\\arcsin x+\\frac{x}{2}\\sqrt{1-x^2}+C$。",
          "source": "D4_2换元法.ppt",
          "pages": "第 16–19 页"
        }
      ]
    },
    {
      "id": "tj-4-3",
      "chapterId": "tj-ch4",
      "number": "4.3",
      "title": "分部积分法",
      "intro": "分部积分公式 $\\int u\\,dv=uv-\\int v\\,du$、$u$ 与 $dv$ 的选取原则、循环型积分。",
      "sources": [
        "D4_3分部.ppt"
      ],
      "cards": [
        {
          "id": "tc-4-3-01",
          "sectionId": "tj-4-3",
          "kind": "formula",
          "title": "分部积分公式与选取原则",
          "brief": "$\\int u\\,dv=uv-\\int v\\,du$；按「反对幂指三」优先选 $u$，把易积分的部分凑进 $dv$。",
          "body": [
            "由乘积求导法则 $(uv)'=u'v+uv'$ 移项积分得分部积分公式：$\\int u\\,dv=uv-\\int v\\,du$。",
            "选取原则「反对幂指三」：反三角、对数、幂函数、指数、三角，排在前面的优先选作 $u$（求导后简化），其余凑进 $dv$。",
            "对 $\\int e^x\\sin x\\,dx$ 等循环型，连续分部两次后移项解方程求得。"
          ],
          "formulas": [
            "\\int u\\,dv=uv-\\int v\\,du"
          ],
          "exampleIds": [
            "te-4-3-01"
          ],
          "source": "D4_3分部.ppt",
          "pages": "第 1–14 页",
          "tips": [
            "LIATE 选 $u$：对数>反三角>幂>三角>指数（靠前优先为 $u$）；$\\int e^{ax}\\sin bx\\,\\mathrm{d}x$ 两次分部后解方程。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-4-3-01",
          "sectionId": "tj-4-3",
          "label": "例 1",
          "problem": "求 $\\int x e^x\\,dx$。",
          "solution": [
            "按「幂指」选 $u=x$，$dv=e^x\\,dx$，则 $du=dx$，$v=e^x$。",
            "分部积分：$\\int x e^x\\,dx=x e^x-\\int e^x\\,dx=x e^x-e^x+C$。",
            "提取公因式得 $(x-1)e^x+C$。"
          ],
          "answer": "$(x-1)e^x+C$。",
          "source": "D4_3分部.ppt",
          "pages": "第 5–8 页"
        }
      ]
    },
    {
      "id": "tj-4-4",
      "chapterId": "tj-ch4",
      "number": "4.4",
      "title": "有理函数的积分",
      "intro": "有理函数的部分分式分解、可化为有理函数的积分（三角有理式、简单根式）。",
      "sources": [
        "D4_4有理函数积分.ppt"
      ],
      "cards": [
        {
          "id": "tc-4-4-01",
          "sectionId": "tj-4-4",
          "kind": "method",
          "title": "有理函数的部分分式积分",
          "brief": "真分式按分母因式分解为部分分式之和，逐项积分；假分式先做多项式除法。",
          "body": [
            "有理函数 $\\frac{P(x)}{Q(x)}$：若分子次数不低于分母（假分式），先做除法化为多项式加真分式。",
            "真分式分解：分母的一次因式 $(x-a)$ 对应 $\\frac{A}{x-a}$；重因式 $(x-a)^k$ 对应 $\\frac{A_1}{x-a}+\\cdots+\\frac{A_k}{(x-a)^k}$；二次质因式 $(x^2+px+q)$ 对应 $\\frac{Bx+C}{x^2+px+q}$。",
            "用待定系数法确定常数后逐项积分，结果由有理函数、对数与反正切构成。"
          ],
          "formulas": [
            "\\frac{1}{(x-a)(x-b)}=\\frac{1}{a-b}\\left(\\frac{1}{x-a}-\\frac{1}{x-b}\\right)"
          ],
          "exampleIds": [
            "te-4-4-01"
          ],
          "source": "D4_4有理函数积分.ppt",
          "pages": "第 1–14 页",
          "tips": [
            "步骤：化真分式（多项式除法）→分母因式分解→部分分式分解→逐项积分。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-4-4-01",
          "sectionId": "tj-4-4",
          "label": "例 1",
          "problem": "求 $\\int\\frac{dx}{x^2-1}$。",
          "solution": [
            "部分分式：$\\frac{1}{x^2-1}=\\frac{1}{(x-1)(x+1)}=\\frac{1}{2}\\left(\\frac{1}{x-1}-\\frac{1}{x+1}\\right)$。",
            "逐项积分：$\\frac{1}{2}(\\ln|x-1|-\\ln|x+1|)+C$。",
            "合并得 $\\frac{1}{2}\\ln\\left|\\frac{x-1}{x+1}\\right|+C$。"
          ],
          "answer": "$\\frac{1}{2}\\ln\\left|\\frac{x-1}{x+1}\\right|+C$。",
          "source": "D4_4有理函数积分.ppt",
          "pages": "第 6–9 页"
        }
      ]
    }
  ]
}
