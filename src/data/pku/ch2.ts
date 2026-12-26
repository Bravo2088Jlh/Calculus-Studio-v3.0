import type { CourseChapter } from '../types'

export const ch2: CourseChapter = {
  "id": "pk-ch2",
  "number": 2,
  "title": "导数、微分与积分",
  "subtitle": "用导数与微分刻画变化率，再以不定积分与定积分沟通微分与积分，最终建立微积分基本定理",
  "sections": [
    {
      "id": "pk-2-1",
      "chapterId": "pk-ch2",
      "number": "2.1",
      "title": "导数",
      "intro": "导数的定义与几何意义、左右导数、导函数、可导与连续的关系、四则运算法则与基本导数公式。",
      "sources": [
        "main_03.pdf"
      ],
      "cards": [
        {
          "id": "pc-2-1-01",
          "sectionId": "pk-2-1",
          "kind": "definition",
          "title": "导数的定义",
          "brief": "导数是增量比的极限 $f'(x_0)=\\lim_{\\Delta x\\to0}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$，几何上是切线斜率，物理上是瞬时变化率。",
          "body": [
            "设 $y=f(x)$ 在 $x_0$ 的某邻域内有定义。若极限 $\\lim_{\\Delta x\\to0}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$ 存在，则称 $f$ 在 $x_0$ 处可导，该极限值称为 $f$ 在 $x_0$ 处的导数，记作 $f'(x_0)$、$y'\\big|_{x=x_0}$ 或 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}\\big|_{x=x_0}$。",
            "几何意义：$f'(x_0)$ 是曲线 $y=f(x)$ 在点 $(x_0,f(x_0))$ 处切线的斜率，切线方程为 $y-f(x_0)=f'(x_0)(x-x_0)$。",
            "物理意义：若 $s=s(t)$ 是位移，则 $s'(t)$ 是瞬时速度；导数刻画一切「瞬时变化率」。自由落体 $s=\\frac12gt^2$ 的瞬时速度即 $s'(t)=gt$。"
          ],
          "formulas": [
            "f'(x_0)=\\lim_{\\Delta x\\to0}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}=\\lim_{x\\to x_0}\\frac{f(x)-f(x_0)}{x-x_0}"
          ],
          "tips": [
            "切线斜率 $k_1$ 与法线斜率 $k_2$ 满足 $k_1k_2=-1$，故法线斜率为 $-1/f'(x_0)$（$f'(x_0)\\ne0$）。"
          ],
          "exampleIds": [
            "pe-2-1-02"
          ],
          "source": "main_03.pdf",
          "pages": "第 3–11 页",
          "figure": {
            "src": "/figures/tangent.svg",
            "caption": "导数定义：$f'(x_0)=\\lim_{\\Delta x\\to 0}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$，几何上为切线斜率。"
          }
        },
        {
          "id": "pc-2-1-02",
          "sectionId": "pk-2-1",
          "kind": "definition",
          "title": "左导数与右导数",
          "brief": "右导数 $f'_+(x_0)$ 取 $\\Delta x\\to0^+$，左导数 $f'_-(x_0)$ 取 $\\Delta x\\to0^-$；可导 $\\iff$ 左右导数存在且相等。",
          "body": [
            "右导数 $f'_+(x_0)=\\lim_{\\Delta x\\to0^+}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$；左导数 $f'_-(x_0)=\\lim_{\\Delta x\\to0^-}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$。",
            "$f$ 在 $x_0$ 处可导的充要条件是左、右导数都存在且相等，即 $f'_-(x_0)=f'_+(x_0)$。",
            "典型反例 $y=|x|$ 在 $x=0$ 处：右导数为 $1$，左导数为 $-1$，两者不等，故不可导。分段函数在分界点的可导性必须用左右导数判断。"
          ],
          "formulas": [
            "f'(x_0)\\text{ 存在}\\iff f'_-(x_0)=f'_+(x_0)"
          ],
          "exampleIds": [
            "pe-2-1-01",
            "pe-2-1-03"
          ],
          "source": "main_03.pdf",
          "pages": "第 6 页"
        },
        {
          "id": "pc-2-1-03",
          "sectionId": "pk-2-1",
          "kind": "definition",
          "title": "导函数",
          "brief": "若 $f$ 在区间内每一点都可导，则导数随 $x$ 变化构成导函数 $f'(x)$；导数恒为零 $\\iff$ 函数为常数。",
          "body": [
            "若 $f$ 在开区间 $(a,b)$ 内每一点都可导，则对每个 $x\\in(a,b)$ 都有唯一导数与之对应，由此得到的函数称为导函数，记作 $f'(x)$、$y'$ 或 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$。",
            "命题 1.1：$f$ 在区间上导数恒为零，当且仅当 $f$ 在该区间上是常数。这说明导数完全刻画了函数的「变化」，相差一个常数的函数有相同的导数。",
            "导函数在某点的值就是该点的导数：$f'(x_0)=f'(x)\\big|_{x=x_0}$。先求导函数再代入，是计算导数的常规流程。"
          ],
          "formulas": [
            "f'(x)\\equiv0\\text{ 于区间 }I\\iff f(x)\\equiv C\\text{ 于 }I"
          ],
          "source": "main_03.pdf",
          "pages": "第 7–8 页",
          "exampleIds": [
            "pe-2-1-01"
          ]
        },
        {
          "id": "pc-2-1-04",
          "sectionId": "pk-2-1",
          "kind": "theorem",
          "title": "可导与连续的关系",
          "brief": "可导必连续，连续未必可导：连续是可导的必要而非充分条件。",
          "body": [
            "命题 1.2：若 $f$ 在 $x_0$ 处可导，则 $f$ 在 $x_0$ 处连续。证明思路：由 $f(x_0+\\Delta x)-f(x_0)=f'(x_0)\\Delta x+\\eta(\\Delta x)\\Delta x\\to0$ 即得。",
            "逆命题不成立：连续函数未必可导。例如 $y=|x|$ 在 $x=0$ 连续但不可导；$y=x^{1/3}$ 在 $x=0$ 处切线竖直，导数不存在。",
            "更极端的例子：魏尔斯特拉斯函数处处连续却处处不可导，说明「连续」远弱于「可导」。"
          ],
          "formulas": [
            "f\\text{ 在 }x_0\\text{ 可导}\\Longrightarrow f\\text{ 在 }x_0\\text{ 连续}"
          ],
          "tips": [
            "判断分段函数在分界点可导，先验证连续（左右极限相等且等于函数值），再验证左右导数相等。"
          ],
          "exampleIds": [
            "pe-2-1-03"
          ],
          "source": "main_03.pdf",
          "pages": "第 11–13 页"
        },
        {
          "id": "pc-2-1-05",
          "sectionId": "pk-2-1",
          "kind": "theorem",
          "title": "导数的四则运算",
          "brief": "和差求导逐项进行；积的导数 $(fg)'=f'g+fg'$；商的导数 $\\left(\\frac{f}{g}\\right)'=\\frac{f'g-fg'}{g^2}$。",
          "body": [
            "设 $f,g$ 在公共区间内可导，则 $(f\\pm g)'=f'\\pm g'$，$(cf)'=cf'$（$c$ 为常数）。",
            "乘积法则：$(fg)'=f'g+fg'$。注意不是 $f'g'$；多个因子相乘时逐项「求导一个、保留其余」再相加。",
            "商法则：$\\left(\\frac{f}{g}\\right)'=\\frac{f'g-fg'}{g^2}$（$g\\ne0$）。分子是「上导下不导 减 上不导下导」，分母是下方的平方。"
          ],
          "formulas": [
            "(fg)'=f'g+fg',\\qquad \\left(\\frac{f}{g}\\right)'=\\frac{f'g-fg'}{g^2}"
          ],
          "source": "main_03.pdf",
          "pages": "第 13–15 页",
          "exampleIds": [
            "pe-2-1-02"
          ]
        },
        {
          "id": "pc-2-1-06",
          "sectionId": "pk-2-1",
          "kind": "formula",
          "title": "基本初等函数的导数",
          "brief": "$(\\sin x)'=\\cos x$，$(\\cos x)'=-\\sin x$，$(x^m)'=mx^{m-1}$，$(e^x)'=e^x$，$(a^x)'=a^x\\ln a$。",
          "body": [
            "由定义可直接推出：$(\\sin x)'=\\cos x$，$(\\cos x)'=-\\sin x$；对正整数 $m$，$(x^m)'=mx^{m-1}$。",
            "指数函数：$(e^x)'=e^x$（自然指数函数的导数是自身）；一般地 $(a^x)'=a^x\\ln a$（$a>0$）。",
            "命题 1.3（中心差分形式）：若 $f$ 在 $x_0$ 可导，则 $f'(x_0)=\\lim_{h\\to0}\\frac{f(x_0+h)-f(x_0-h)}{2h}$，对称形式在某些问题中更便于计算。注意反之不真：该极限存在未必可导，如 $f(x)=|x|$ 在 $x=0$ 处此极限为 $0$，但 $f$ 在该点不可导，故它不是导数的等价定义。"
          ],
          "formulas": [
            "(\\sin x)'=\\cos x,\\quad (\\cos x)'=-\\sin x,\\quad (x^m)'=mx^{m-1}",
            "(e^x)'=e^x,\\quad (a^x)'=a^x\\ln a"
          ],
          "source": "main_03.pdf",
          "pages": "第 8–10、16 页",
          "exampleIds": [
            "pe-2-1-01"
          ]
        }
      ],
      "examples": [
        {
          "id": "pe-2-1-01",
          "sectionId": "pk-2-1",
          "label": "例 1",
          "problem": "讨论函数 $y=|x|$ 在点 $x=0$ 处的可导性。",
          "solution": [
            "右导数：$f'_+(0)=\\lim_{\\Delta x\\to0^+}\\frac{|\\Delta x|-0}{\\Delta x}=\\lim_{\\Delta x\\to0^+}\\frac{\\Delta x}{\\Delta x}=1$。",
            "左导数：$f'_-(0)=\\lim_{\\Delta x\\to0^-}\\frac{|\\Delta x|-0}{\\Delta x}=\\lim_{\\Delta x\\to0^-}\\frac{-\\Delta x}{\\Delta x}=-1$。",
            "左、右导数存在但不相等，故 $y=|x|$ 在 $x=0$ 处不可导。几何上曲线在原点出现「尖角」，没有唯一切线。"
          ],
          "answer": "$f'_+(0)=1$，$f'_-(0)=-1$，左右导数不等，故在 $x=0$ 处不可导。",
          "source": "main_03.pdf",
          "pages": "第 6 页"
        },
        {
          "id": "pe-2-1-02",
          "sectionId": "pk-2-1",
          "label": "例 2",
          "problem": "求等边双曲线 $y=\\frac{1}{x}$ 在点 $\\left(\\frac12,2\\right)$ 处的切线斜率，并写出该点处的切线方程与法线方程。",
          "solution": [
            "由 $y'=\\left(\\frac1x\\right)'=-\\frac{1}{x^2}$，得切线斜率 $k_1=y'\\big|_{x=1/2}=-\\frac{1}{(1/2)^2}=-4$。",
            "切线方程：$y-2=-4\\left(x-\\frac12\\right)$，整理得 $4x+y-4=0$。",
            "法线斜率 $k_2=-\\frac{1}{k_1}=\\frac14$，法线方程：$y-2=\\frac14\\left(x-\\frac12\\right)$，整理得 $2x-8y+15=0$。"
          ],
          "answer": "切线斜率 $-4$；切线 $4x+y-4=0$；法线 $2x-8y+15=0$。",
          "source": "main_03.pdf",
          "pages": "第 11 页"
        },
        {
          "id": "pe-2-1-03",
          "sectionId": "pk-2-1",
          "label": "例 3",
          "problem": "求出 $a$ 和 $b$ 的值，使得函数 $f(x)=\\begin{cases}ax+b,&x<2,\\\\x^2,&x\\ge2\\end{cases}$ 处处可导。",
          "solution": [
            "$x\\ne2$ 处显然可导，只需讨论 $x=2$。先由连续性：$\\lim_{x\\to2^+}x^2=4=\\lim_{x\\to2^-}(ax+b)=2a+b$，得 $2a+b=4$。",
            "右导数：$\\lim_{x\\to2^+}\\frac{x^2-4}{x-2}=\\lim_{x\\to2^+}(x+2)=4$。",
            "左导数：利用 $2a+b=4$，$\\lim_{x\\to2^-}\\frac{(ax+b)-4}{x-2}=\\lim_{x\\to2^-}\\frac{(ax+b)-(2a+b)}{x-2}=a$。",
            "左右导数相等要求 $a=4$，再由 $2a+b=4$ 得 $b=-4$。"
          ],
          "answer": "$a=4$，$b=-4$。",
          "source": "main_03.pdf",
          "pages": "第 13 页"
        }
      ]
    },
    {
      "id": "pk-2-2",
      "chapterId": "pk-ch2",
      "number": "2.2",
      "title": "复合函数与反函数的导数",
      "intro": "链式法则、反函数求导法则、反三角函数与对数的导数、对数求导法与幂指函数。",
      "sources": [
        "main_03.pdf"
      ],
      "cards": [
        {
          "id": "pc-2-2-01",
          "sectionId": "pk-2-2",
          "kind": "theorem",
          "title": "复合函数的导数（链式法则）",
          "brief": "若 $y=f(u)$、$u=g(x)$ 均可导，则 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=\\frac{\\mathrm{d}y}{\\mathrm{d}u}\\cdot\\frac{\\mathrm{d}u}{\\mathrm{d}x}$，逐层求导再相乘。",
          "body": [
            "定理 2.1：设 $u=g(x)$ 在 $x$ 处可导，$y=f(u)$ 在对应点 $u=g(x)$ 处可导，则复合函数 $y=f(g(x))$ 在 $x$ 处可导，且 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=f'(u)\\,g'(x)$。",
            "链式法则可推广到多层复合：$\\frac{\\mathrm{d}y}{\\mathrm{d}x}=\\frac{\\mathrm{d}y}{\\mathrm{d}u}\\cdot\\frac{\\mathrm{d}u}{\\mathrm{d}v}\\cdot\\frac{\\mathrm{d}v}{\\mathrm{d}x}$，像链条一样逐环相扣。",
            "操作要领：先认清「外层函数」与「内层函数」，对外层求导时把内层当作整体，再乘以内层的导数。"
          ],
          "formulas": [
            "\\frac{\\mathrm{d}y}{\\mathrm{d}x}=\\frac{\\mathrm{d}y}{\\mathrm{d}u}\\cdot\\frac{\\mathrm{d}u}{\\mathrm{d}x}=f'(g(x))\\,g'(x)"
          ],
          "exampleIds": [
            "pe-2-2-01"
          ],
          "source": "main_03.pdf",
          "pages": "第 17–19 页"
        },
        {
          "id": "pc-2-2-02",
          "sectionId": "pk-2-2",
          "kind": "theorem",
          "title": "反函数的导数",
          "brief": "若 $y=f(x)$ 严格单调可导且 $f'(x)\\ne0$，则反函数 $x=f^{-1}(y)$ 可导，且 $(f^{-1})'(y)=\\frac{1}{f'(x)}$。",
          "body": [
            "定理 2.2：设 $y=f(x)$ 在区间内连续、严格单调，在 $x_0$ 处可导且 $f'(x_0)\\ne0$，记 $y_0=f(x_0)$，则反函数 $x=f^{-1}(y)$ 在 $y_0$ 处可导，且 $(f^{-1})'(y_0)=\\frac{1}{f'(x_0)}$。",
            "直观理解：反函数的图像是原函数关于 $y=x$ 的对称，切线斜率互为倒数。",
            "由此可推出反三角函数的导数，例如 $(\\arcsin x)'=\\frac{1}{\\sqrt{1-x^2}}$、$(\\arctan x)'=\\frac{1}{1+x^2}$。"
          ],
          "formulas": [
            "(f^{-1})'(y_0)=\\frac{1}{f'(x_0)},\\qquad y_0=f(x_0)"
          ],
          "exampleIds": [
            "pe-2-2-02",
            "pe-2-2-03"
          ],
          "source": "main_03.pdf",
          "pages": "第 20–22 页"
        },
        {
          "id": "pc-2-2-03",
          "sectionId": "pk-2-2",
          "kind": "formula",
          "title": "反三角函数与对数、幂函数的导数",
          "brief": "$(\\arcsin x)'=\\frac{1}{\\sqrt{1-x^2}}$，$(\\arctan x)'=\\frac{1}{1+x^2}$，$(\\ln|x|)'=\\frac1x$，$(x^\\alpha)'=\\alpha x^{\\alpha-1}$。",
          "body": [
            "反三角函数：$(\\arcsin x)'=\\frac{1}{\\sqrt{1-x^2}}$（$-1<x<1$）；$(\\arccos x)'=-\\frac{1}{\\sqrt{1-x^2}}$；$(\\arctan x)'=\\frac{1}{1+x^2}$。",
            "对数函数：$(\\ln|x|)'=\\frac1x$（$x\\ne0$）；一般地 $(\\log_a|x|)'=\\frac{1}{x\\ln a}$。注意绝对值使公式在负半轴也成立。",
            "幂函数推广到任意实指数：$(x^\\alpha)'=\\alpha x^{\\alpha-1}$（$x>0$）。结合上述结果，基本初等函数的导数表全部建立。"
          ],
          "formulas": [
            "(\\arcsin x)'=\\frac{1}{\\sqrt{1-x^2}},\\quad (\\arctan x)'=\\frac{1}{1+x^2}",
            "(\\ln|x|)'=\\frac1x,\\quad (x^\\alpha)'=\\alpha x^{\\alpha-1}"
          ],
          "exampleIds": [
            "pe-2-2-03"
          ],
          "source": "main_03.pdf",
          "pages": "第 22–23 页"
        },
        {
          "id": "pc-2-2-04",
          "sectionId": "pk-2-2",
          "kind": "method",
          "title": "对数求导法与幂指函数",
          "brief": "幂指函数 $u^v=e^{v\\ln u}$ 先取指数化；多因子乘除式两边取对数，把乘除化为加减再求导。",
          "body": [
            "幂指函数 $y=u(x)^{v(x)}$（$u>0$）改写为 $y=e^{v\\ln u}$，再用链式法则：$y'=u^v\\left(v'\\ln u+\\frac{v\\,u'}{u}\\right)$。",
            "对数求导法：对含多个因子乘、除、乘方、开方的复杂式子，两边取绝对值再取对数 $\\ln|y|$，把乘除化为加减、指数化为系数，然后两边对 $x$ 求导（左边得 $\\frac{y'}{y}$），最后解出 $y'$。",
            "典型例子 $y=x^x$：$y=e^{x\\ln x}$，$y'=x^x(\\ln x+1)$。"
          ],
          "formulas": [
            "y=u^v=e^{v\\ln u}\\ \\Longrightarrow\\ y'=u^v\\left(v'\\ln u+\\frac{v\\,u'}{u}\\right)"
          ],
          "exampleIds": [
            "pe-2-2-04"
          ],
          "source": "main_03.pdf",
          "pages": "第 24–25 页"
        }
      ],
      "examples": [
        {
          "id": "pe-2-2-01",
          "sectionId": "pk-2-2",
          "label": "例 1",
          "problem": "求函数 $y=e^{x^2}$ 的导数。",
          "solution": [
            "把 $y=e^{x^2}$ 看作 $y=e^u$ 与 $u=x^2$ 的复合。",
            "由链式法则 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=\\frac{\\mathrm{d}y}{\\mathrm{d}u}\\cdot\\frac{\\mathrm{d}u}{\\mathrm{d}x}=e^u\\cdot2x$。",
            "代回 $u=x^2$，得 $y'=2x\\,e^{x^2}$。"
          ],
          "answer": "$y'=2x\\,e^{x^2}$。",
          "source": "main_03.pdf",
          "pages": "第 19 页"
        },
        {
          "id": "pe-2-2-02",
          "sectionId": "pk-2-2",
          "label": "例 2",
          "problem": "设函数 $y=f(x)=x^5+2x+1$，$x=f^{-1}(y)$ 是它的反函数，求 $(f^{-1})'(4)$。",
          "solution": [
            "先找 $f(x)=4$ 的点：$f(1)=1+2+1=4$，故 $f^{-1}(4)=1$。",
            "由反函数求导法则 $(f^{-1})'(4)=\\frac{1}{f'(1)}$。",
            "而 $f'(x)=5x^4+2$，$f'(1)=7$，所以 $(f^{-1})'(4)=\\frac17$。"
          ],
          "answer": "$(f^{-1})'(4)=\\dfrac17$。",
          "source": "main_03.pdf",
          "pages": "第 21 页"
        },
        {
          "id": "pe-2-2-03",
          "sectionId": "pk-2-2",
          "label": "例 3",
          "problem": "求函数 $y=\\arcsin x$（$x\\in(-1,1)$）的导数。",
          "solution": [
            "$y=\\arcsin x$ 在 $(-1,1)$ 内连续且严格单调，值域为 $\\left(-\\frac{\\pi}{2},\\frac{\\pi}{2}\\right)$，其反函数为 $x=\\sin y$。",
            "反函数的导数 $(\\sin y)'=\\cos y\\ne0$（在该值域内）。由定理 2.2，$(\\arcsin x)'=\\frac{1}{\\cos y}$，其中 $y=\\arcsin x$。",
            "由 $\\cos y=\\sqrt{1-\\sin^2y}=\\sqrt{1-x^2}$（值域内 $\\cos y>0$），得 $(\\arcsin x)'=\\frac{1}{\\sqrt{1-x^2}}$。"
          ],
          "answer": "$(\\arcsin x)'=\\dfrac{1}{\\sqrt{1-x^2}}$（$-1<x<1$）。",
          "source": "main_03.pdf",
          "pages": "第 22 页"
        },
        {
          "id": "pe-2-2-04",
          "sectionId": "pk-2-2",
          "label": "例 4",
          "problem": "求函数 $y=x^x$（$x>0$）的导数。",
          "solution": [
            "这是幂指函数，先改写为 $y=e^{x\\ln x}$。",
            "用复合函数求导法则：$\\frac{\\mathrm{d}y}{\\mathrm{d}x}=e^{x\\ln x}\\cdot\\frac{\\mathrm{d}}{\\mathrm{d}x}(x\\ln x)$。",
            "而 $(x\\ln x)'=\\ln x+1$，故 $y'=e^{x\\ln x}(\\ln x+1)=x^x(\\ln x+1)$。"
          ],
          "answer": "$y'=x^x(\\ln x+1)$。",
          "source": "main_03.pdf",
          "pages": "第 24 页"
        }
      ]
    },
    {
      "id": "pk-2-3",
      "chapterId": "pk-ch2",
      "number": "2.3",
      "title": "无穷小量与微分",
      "intro": "无穷小量与等价无穷小、常用等价无穷小表、等价替换求极限、微分的定义与可微可导等价。",
      "sources": [
        "main_03.pdf"
      ],
      "cards": [
        {
          "id": "pc-2-3-01",
          "sectionId": "pk-2-3",
          "kind": "definition",
          "title": "无穷小量与等价无穷小",
          "brief": "极限为 $0$ 的量是无穷小量；若 $\\lim\\frac{f}{g}=1$ 则称 $f$ 与 $g$ 等价，记 $f\\sim g$。",
          "body": [
            "定义 3.2：在某个极限过程中以 $0$ 为极限的变量称为无穷小量。无穷小量是「变量」而非「很小的数」，必须指明极限过程。",
            "定义 3.3：若 $\\lim\\frac{f(x)}{g(x)}=1$，则称 $f$ 与 $g$ 是等价无穷小量，记作 $f\\sim g$。",
            "命题 3.2：$f\\sim g\\iff f=g+o(g)$，即等价无穷小之间只相差一个更高阶的无穷小。这为「抓主要部分」提供了依据。"
          ],
          "formulas": [
            "f\\sim g\\iff \\lim\\frac{f}{g}=1\\iff f=g+o(g)"
          ],
          "source": "main_03.pdf",
          "pages": "第 26–30 页",
          "exampleIds": [
            "pe-2-3-01"
          ]
        },
        {
          "id": "pc-2-3-02",
          "sectionId": "pk-2-3",
          "kind": "formula",
          "title": "常用等价无穷小表",
          "brief": "$x\\to0$ 时：$\\sin x\\sim x$，$\\tan x\\sim x$，$\\ln(1+x)\\sim x$，$e^x-1\\sim x$，$1-\\cos x\\sim\\frac{x^2}{2}$，$(1+x)^\\alpha-1\\sim\\alpha x$。",
          "body": [
            "一阶等价：$\\sin x\\sim x$，$\\tan x\\sim x$，$\\arcsin x\\sim x$，$\\arctan x\\sim x$，$\\ln(1+x)\\sim x$，$e^x-1\\sim x$。",
            "二阶与高阶：$1-\\cos x\\sim\\frac{x^2}{2}$；$(1+x)^\\alpha-1\\sim\\alpha x$（$\\alpha$ 为常数）。",
            "差式的高阶等价：$\\tan x-\\sin x\\sim\\frac{x^3}{2}$，$x-\\sin x\\sim\\frac{x^3}{6}$，$\\tan x-x\\sim\\frac{x^3}{3}$。这些是处理「相消」型极限的关键。"
          ],
          "formulas": [
            "\\sin x\\sim x,\\ \\tan x\\sim x,\\ \\ln(1+x)\\sim x,\\ e^x-1\\sim x",
            "1-\\cos x\\sim\\frac{x^2}{2},\\quad (1+x)^\\alpha-1\\sim\\alpha x,\\quad \\tan x-\\sin x\\sim\\frac{x^3}{2}"
          ],
          "tips": [
            "等价无穷小表默认 $x\\to0$；若 $x\\to a$，需先令 $t=x-a\\to0$ 再套用。"
          ],
          "exampleIds": [
            "pe-2-3-01",
            "pe-2-3-02"
          ],
          "source": "main_03.pdf",
          "pages": "第 27–30 页",
          "figure": {
            "src": "/figures/equiv.svg",
            "caption": "常用等价无穷小（$x\\to 0$）：$\\sin x\\sim x$、$1-\\cos x\\sim\\frac{x^2}{2}$、$e^x-1\\sim x$ 等，用于乘除因子替换。"
          }
        },
        {
          "id": "pc-2-3-03",
          "sectionId": "pk-2-3",
          "kind": "method",
          "title": "等价替换求极限与阶的比较",
          "brief": "求极限时可把分子分母的「因子」换成等价无穷小，但不能替换「加项」；$\\lim\\frac{f}{g}=c\\ne0$ 为同阶，$=0$ 为高阶。",
          "body": [
            "命题 3.3（等价替换）：若 $f\\sim f_1$、$g\\sim g_1$，且 $\\lim\\frac{f_1}{g_1}$ 存在，则 $\\lim\\frac{f}{g}=\\lim\\frac{f_1}{g_1}$。",
            "关键限制：只能替换分子或分母中的因子（乘除结构），不能替换加减式中的某个加项，否则可能丢失主部导致错误。",
            "定义 3.5（阶的比较）：若 $\\lim\\frac{f}{g}=c\\ne0$，称 $f,g$ 同阶；若 $=0$，称 $f$ 是比 $g$ 高阶的无穷小，记 $f=o(g)$；若 $\\lim\\frac{f}{g^k}=c\\ne0$，称 $f$ 是 $g$ 的 $k$ 阶无穷小。"
          ],
          "formulas": [
            "\\lim\\frac{f}{g}=\\lim\\frac{f_1}{g_1}\\quad(f\\sim f_1,\\ g\\sim g_1)"
          ],
          "tips": [
            "反例警示：求 $\\lim_{x\\to0}\\frac{\\tan x-\\sin x}{\\sin^3x}$ 时若把分子 $\\tan x,\\sin x$ 都换成 $x$，分子变 $0$ 会得出错误答案 $0$；正确做法是整体处理差式。"
          ],
          "exampleIds": [
            "pe-2-3-02"
          ],
          "source": "main_03.pdf",
          "pages": "第 30–32 页"
        },
        {
          "id": "pc-2-3-04",
          "sectionId": "pk-2-3",
          "kind": "definition",
          "title": "微分的定义",
          "brief": "若增量 $\\Delta y=A\\Delta x+o(\\Delta x)$（$A$ 与 $\\Delta x$ 无关），则称 $f$ 可微，线性主部 $A\\Delta x$ 称为微分 $\\mathrm{d}y$。",
          "body": [
            "定义 3.6：设 $f$ 在 $x_0$ 某邻域有定义，若增量可表为 $\\Delta y=f(x_0+\\Delta x)-f(x_0)=A\\Delta x+o(\\Delta x)$，其中 $A$ 不依赖于 $\\Delta x$，则称 $f$ 在 $x_0$ 可微，$A\\Delta x$ 称为 $f$ 在 $x_0$ 的微分，记 $\\mathrm{d}y=A\\Delta x$。",
            "定义 3.7（线性函数）：满足加法性 $L(x+y)=L(x)+L(y)$ 与齐次性 $L(cx)=cL(x)$ 的函数；一元线性函数必为 $L(x)=ax$。微分正是增量关于 $\\Delta x$ 的线性主部。",
            "几何意义：$\\mathrm{d}y=f'(x)\\Delta x$ 是切线上纵坐标的增量，它是曲线纵坐标增量 $\\Delta y$ 的主要部分，二者相差 $o(\\Delta x)$。"
          ],
          "formulas": [
            "\\Delta y=A\\Delta x+o(\\Delta x),\\qquad \\mathrm{d}y=A\\Delta x"
          ],
          "source": "main_03.pdf",
          "pages": "第 33–37 页",
          "figure": {
            "src": "/figures/differential.svg",
            "caption": "微分 $dy=f'(x)\\,dx$ 为切线增量，$\\Delta y=dy+o(\\Delta x)$，可微与可导等价。"
          },
          "exampleIds": [
            "pe-2-3-03"
          ]
        },
        {
          "id": "pc-2-3-05",
          "sectionId": "pk-2-3",
          "kind": "theorem",
          "title": "可微与可导等价·微商",
          "brief": "一元函数可微 $\\iff$ 可导，且 $\\mathrm{d}f=f'(x)\\mathrm{d}x$；约定 $\\mathrm{d}x\\equiv\\Delta x$，导数即微分之商（微商）。",
          "body": [
            "定理 3.1：一元函数 $f$ 在 $x_0$ 可微的充要条件是它在 $x_0$ 可导，且 $\\mathrm{d}f=f'(x_0)\\Delta x$。注意这一等价性仅对一元函数成立，多元情形可微强于偏导存在。",
            "结论 3.2：对自变量 $x$ 有 $\\mathrm{d}x\\equiv\\Delta x$，于是 $\\mathrm{d}f=f'(x)\\mathrm{d}x$，从而 $\\frac{\\mathrm{d}f}{\\mathrm{d}x}=f'(x)$——导数是因变量微分与自变量微分之商，故称「微商」。",
            "定理 3.2（微分四则运算）：$\\mathrm{d}(f\\pm g)=\\mathrm{d}f\\pm\\mathrm{d}g$，$\\mathrm{d}(fg)=g\\,\\mathrm{d}f+f\\,\\mathrm{d}g$，$\\mathrm{d}\\left(\\frac{f}{g}\\right)=\\frac{g\\,\\mathrm{d}f-f\\,\\mathrm{d}g}{g^2}$。"
          ],
          "formulas": [
            "\\mathrm{d}f=f'(x)\\,\\mathrm{d}x,\\qquad \\frac{\\mathrm{d}f}{\\mathrm{d}x}=f'(x)",
            "\\mathrm{d}(fg)=g\\,\\mathrm{d}f+f\\,\\mathrm{d}g"
          ],
          "exampleIds": [
            "pe-2-3-03"
          ],
          "source": "main_03.pdf",
          "pages": "第 35–38 页"
        }
      ],
      "examples": [
        {
          "id": "pe-2-3-01",
          "sectionId": "pk-2-3",
          "label": "例 1",
          "problem": "求极限 $\\lim_{x\\to0}\\frac{\\tan 2x}{\\sin 5x}$。",
          "solution": [
            "当 $x\\to0$ 时，$\\tan 2x\\sim 2x$，$\\sin 5x\\sim 5x$。",
            "分子分母均为单一因子，可作等价替换：$\\lim_{x\\to0}\\frac{\\tan 2x}{\\sin 5x}=\\lim_{x\\to0}\\frac{2x}{5x}$。",
            "约去 $x$ 得极限 $\\frac25$。"
          ],
          "answer": "$\\dfrac25$。",
          "source": "main_03.pdf",
          "pages": "第 31 页"
        },
        {
          "id": "pe-2-3-02",
          "sectionId": "pk-2-3",
          "label": "例 2",
          "problem": "求极限 $\\lim_{x\\to0}\\frac{\\tan x-\\sin x}{\\sin^3 x}$。",
          "solution": [
            "分子是差式，不能把 $\\tan x,\\sin x$ 分别换成 $x$（否则分子为 $0$ 致错）。先提取公因子：$\\tan x-\\sin x=\\sin x\\left(\\frac{1}{\\cos x}-1\\right)=\\frac{\\sin x(1-\\cos x)}{\\cos x}$。",
            "于是原式 $=\\lim_{x\\to0}\\frac{1-\\cos x}{\\cos x\\,\\sin^2 x}$。当 $x\\to0$ 时 $1-\\cos x\\sim\\frac{x^2}{2}$，$\\sin^2x\\sim x^2$，$\\cos x\\to1$。",
            "代入得 $\\lim_{x\\to0}\\frac{x^2/2}{x^2}=\\frac12$。（亦可直接用 $\\tan x-\\sin x\\sim\\frac{x^3}{2}$、$\\sin^3x\\sim x^3$。）"
          ],
          "answer": "$\\dfrac12$。",
          "source": "main_03.pdf",
          "pages": "第 32 页"
        },
        {
          "id": "pe-2-3-03",
          "sectionId": "pk-2-3",
          "label": "例 3",
          "problem": "求微分 $\\mathrm{d}(\\sin^2 x)$。",
          "solution": [
            "由 $\\mathrm{d}f=f'(x)\\mathrm{d}x$，先求导数 $(\\sin^2x)'=2\\sin x\\cos x$（链式法则）。",
            "故 $\\mathrm{d}(\\sin^2x)=2\\sin x\\cos x\\,\\mathrm{d}x$。",
            "也可写成 $\\sin 2x\\,\\mathrm{d}x$。"
          ],
          "answer": "$\\mathrm{d}(\\sin^2x)=2\\sin x\\cos x\\,\\mathrm{d}x$。",
          "source": "main_03.pdf",
          "pages": "第 37 页"
        }
      ]
    },
    {
      "id": "pk-2-4",
      "chapterId": "pk-ch2",
      "number": "2.4",
      "title": "一阶微分的形式不变性及其应用",
      "intro": "一阶微分形式不变性、隐函数求导法、参数方程所确定函数的求导。",
      "sources": [
        "main_03.pdf"
      ],
      "cards": [
        {
          "id": "pc-2-4-01",
          "sectionId": "pk-2-4",
          "kind": "theorem",
          "title": "一阶微分的形式不变性",
          "brief": "无论 $y$ 是自变量还是中间变量，都有 $\\mathrm{d}z=g'(y)\\mathrm{d}y$；这一性质仅对一阶微分成立。",
          "body": [
            "结论 4.1：设 $z=g(y)$ 可导。若 $y$ 是自变量，则 $\\mathrm{d}z=g'(y)\\mathrm{d}y$；若 $y$ 又是 $x$ 的可导函数 $y=\\varphi(x)$，则 $\\mathrm{d}z=g'(y)\\varphi'(x)\\mathrm{d}x=g'(y)\\mathrm{d}y$，形式完全相同。",
            "这就是「一阶微分的形式不变性」：微分表达式 $\\mathrm{d}z=g'(y)\\mathrm{d}y$ 不因 $y$ 的地位（自变量或中间变量）而改变。",
            "注意：高阶微分没有形式不变性。例如 $\\mathrm{d}^2z=g''(y)\\mathrm{d}y^2+g'(y)\\mathrm{d}^2y$，当 $y$ 是中间变量时多出 $g'(y)\\mathrm{d}^2y$ 一项。"
          ],
          "formulas": [
            "\\mathrm{d}z=g'(y)\\,\\mathrm{d}y\\quad(\\text{无论 }y\\text{ 是自变量还是中间变量})"
          ],
          "source": "main_03.pdf",
          "pages": "第 39–41 页",
          "exampleIds": [
            "pe-2-4-01"
          ]
        },
        {
          "id": "pc-2-4-02",
          "sectionId": "pk-2-4",
          "kind": "method",
          "title": "隐函数求导法",
          "brief": "方程 $F(x,y)=0$ 两边对 $x$ 求导，把 $y$ 视作 $x$ 的函数（用链式法则），再解出 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$。",
          "body": [
            "结论 4.2：由方程 $F(x,y)=0$ 确定的隐函数 $y=y(x)$，求导时把方程两边同时对 $x$ 求导，凡遇到 $y$ 都按复合函数处理（乘上 $y'$），然后从所得方程中解出 $y'$。",
            "例如 $e^y+xy-e=0$ 两边对 $x$ 求导得 $e^y y'+y+xy'=0$，解出 $y'=-\\frac{y}{x+e^y}$。",
            "结果中通常仍含 $y$，这是正常的——$y$ 由原方程隐式确定。隐函数的存在性由后续的「隐函数存在定理」保证，本节只要求会计算导数。"
          ],
          "formulas": [
            "F(x,y)=0\\ \\xrightarrow{\\frac{\\mathrm{d}}{\\mathrm{d}x}}\\ \\text{含 }y'\\text{ 的方程}\\ \\Longrightarrow\\ y'"
          ],
          "exampleIds": [
            "pe-2-4-01",
            "pe-2-4-02"
          ],
          "source": "main_03.pdf",
          "pages": "第 42 页"
        },
        {
          "id": "pc-2-4-03",
          "sectionId": "pk-2-4",
          "kind": "theorem",
          "title": "参数方程所确定函数的导数",
          "brief": "若 $x=\\varphi(t)$、$y=\\psi(t)$ 可导且 $\\varphi'(t)\\ne0$，则 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=\\frac{\\psi'(t)}{\\varphi'(t)}$。",
          "body": [
            "定理 4.1：设参数方程 $x=\\varphi(t)$、$y=\\psi(t)$ 确定 $y$ 为 $x$ 的函数，$\\varphi,\\psi$ 可导且 $\\varphi'(t)\\ne0$，则 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=\\frac{\\mathrm{d}y/\\mathrm{d}t}{\\mathrm{d}x/\\mathrm{d}t}=\\frac{\\psi'(t)}{\\varphi'(t)}$。",
            "原理：由反函数求导 $\\frac{\\mathrm{d}t}{\\mathrm{d}x}=\\frac{1}{\\varphi'(t)}$，再用链式法则 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=\\frac{\\mathrm{d}y}{\\mathrm{d}t}\\cdot\\frac{\\mathrm{d}t}{\\mathrm{d}x}$。",
            "求二阶导数时，把 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$ 看作新的参数函数，再次套用公式：$\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}=\\frac{\\frac{\\mathrm{d}}{\\mathrm{d}t}\\left(\\frac{\\mathrm{d}y}{\\mathrm{d}x}\\right)}{\\varphi'(t)}$。"
          ],
          "formulas": [
            "\\frac{\\mathrm{d}y}{\\mathrm{d}x}=\\frac{\\psi'(t)}{\\varphi'(t)}"
          ],
          "exampleIds": [
            "pe-2-4-03"
          ],
          "source": "main_03.pdf",
          "pages": "第 43–45 页"
        }
      ],
      "examples": [
        {
          "id": "pe-2-4-01",
          "sectionId": "pk-2-4",
          "label": "例 1",
          "problem": "求由方程 $e^y+xy-e=0$ 所确定的隐函数的导数 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$。",
          "solution": [
            "方程两边对 $x$ 求导，注意 $y=y(x)$：$\\frac{\\mathrm{d}}{\\mathrm{d}x}(e^y+xy-e)=e^y\\frac{\\mathrm{d}y}{\\mathrm{d}x}+y+x\\frac{\\mathrm{d}y}{\\mathrm{d}x}$。",
            "右边 $(0)'=0$，故 $e^y\\frac{\\mathrm{d}y}{\\mathrm{d}x}+y+x\\frac{\\mathrm{d}y}{\\mathrm{d}x}=0$。",
            "解出 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=-\\frac{y}{x+e^y}$（$x+e^y\\ne0$），其中 $y$ 由原方程隐式确定。"
          ],
          "answer": "$\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=-\\dfrac{y}{x+e^y}$。",
          "source": "main_03.pdf",
          "pages": "第 42 页"
        },
        {
          "id": "pe-2-4-02",
          "sectionId": "pk-2-4",
          "label": "例 2",
          "problem": "设 $y=f(x)$ 是由方程 $e^{xy}+x^2y-1=0$ 所确定的隐函数，求 $y'$。",
          "solution": [
            "方程两边对 $x$ 求导，注意 $y$ 是 $x$ 的函数：$e^{xy}(y+xy')+2xy+x^2y'=0$。",
            "把含 $y'$ 的项归并：$(xe^{xy}+x^2)y'=-(ye^{xy}+2xy)$。",
            "解得 $y'=-\\frac{ye^{xy}+2xy}{xe^{xy}+x^2}$。"
          ],
          "answer": "$y'=-\\dfrac{ye^{xy}+2xy}{xe^{xy}+x^2}$。",
          "source": "main_03.pdf",
          "pages": "第 42 页"
        },
        {
          "id": "pe-2-4-03",
          "sectionId": "pk-2-4",
          "label": "例 3",
          "problem": "设 $y=f(x)$ 由参数方程 $\\begin{cases}x=\\ln(1+t^2),\\\\y=t-\\arctan t\\end{cases}$（$t\\ne0$）确定，求 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$。",
          "solution": [
            "分别对 $t$ 求导：$\\frac{\\mathrm{d}x}{\\mathrm{d}t}=\\frac{2t}{1+t^2}$，$\\frac{\\mathrm{d}y}{\\mathrm{d}t}=1-\\frac{1}{1+t^2}=\\frac{t^2}{1+t^2}$。",
            "由参数方程求导公式 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=\\frac{\\mathrm{d}y/\\mathrm{d}t}{\\mathrm{d}x/\\mathrm{d}t}=\\frac{t^2/(1+t^2)}{2t/(1+t^2)}$。",
            "约去公因子得 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=\\frac{t}{2}$。注意 $t=0$ 时 $\\frac{\\mathrm{d}x}{\\mathrm{d}t}=0$，且 $t$ 与 $-t$ 对应同一点，参数曲线在 $t=0$ 处折返，切线竖直，上述公式不适用。"
          ],
          "answer": "$\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=\\dfrac{t}{2}$（$t\\ne0$）；$t=0$ 处 $\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}=0$，切线竖直。",
          "source": "main_03.pdf",
          "pages": "第 45 页"
        }
      ]
    },
    {
      "id": "pk-2-5",
      "chapterId": "pk-ch2",
      "number": "2.5",
      "title": "微分与近似计算",
      "intro": "用微分作函数值的线性近似，以及几个常用近似公式。",
      "sources": [
        "main_03.pdf"
      ],
      "cards": [
        {
          "id": "pc-2-5-01",
          "sectionId": "pk-2-5",
          "kind": "method",
          "title": "微分近似公式",
          "brief": "当 $|\\Delta x|$ 很小时，$f(x_0+\\Delta x)\\approx f(x_0)+f'(x_0)\\Delta x$，用切线代替曲线。",
          "body": [
            "由 $f(x_0+\\Delta x)=f(x_0)+f'(x_0)\\Delta x+o(\\Delta x)$，当 $\\Delta x$ 很小时高阶项可忽略，得近似公式 $f(x_0+\\Delta x)\\approx f(x_0)+f'(x_0)\\Delta x$。",
            "几何上就是「以直代曲」：用 $x_0$ 处的切线近似代替曲线。只要知道 $f(x_0)$ 与 $f'(x_0)$，就能估算邻近点的函数值。",
            "选取 $x_0$ 的原则：$x_0$ 靠近目标点、且 $f(x_0)$ 与 $f'(x_0)$ 都容易算出（如完全平方数、特殊角）。"
          ],
          "formulas": [
            "f(x_0+\\Delta x)\\approx f(x_0)+f'(x_0)\\Delta x"
          ],
          "exampleIds": [
            "pe-2-5-01",
            "pe-2-5-02"
          ],
          "source": "main_03.pdf",
          "pages": "第 45 页"
        },
        {
          "id": "pc-2-5-02",
          "sectionId": "pk-2-5",
          "kind": "formula",
          "title": "常用近似公式",
          "brief": "$|x|$ 很小时：$e^x\\approx1+x$，$\\ln(1+x)\\approx x$，$(1+x)^\\alpha\\approx1+\\alpha x$。",
          "body": [
            "在近似公式中取 $x_0=0$、$\\Delta x=x$，即得几个常用近似：$e^x\\approx1+x$，$\\ln(1+x)\\approx x$，$(1+x)^\\alpha\\approx1+\\alpha x$（$\\alpha>0$）。",
            "它们正是等价无穷小关系 $e^x-1\\sim x$、$\\ln(1+x)\\sim x$、$(1+x)^\\alpha-1\\sim\\alpha x$ 的近似写法，要求 $|x|$ 很小。",
            "更一般地 $\\sqrt[n]{1+x}\\approx1+\\frac{x}{n}$。精度要求不高时这些公式十分有效；误差估计需待泰勒公式给出。"
          ],
          "formulas": [
            "e^x\\approx1+x,\\quad \\ln(1+x)\\approx x,\\quad (1+x)^\\alpha\\approx1+\\alpha x"
          ],
          "source": "main_03.pdf",
          "pages": "第 45 页",
          "exampleIds": [
            "pe-2-5-01"
          ]
        }
      ],
      "examples": [
        {
          "id": "pe-2-5-01",
          "sectionId": "pk-2-5",
          "label": "例 1",
          "problem": "计算 $\\sqrt{4.6}$ 和 $\\sqrt{8.2}$ 的近似值。",
          "solution": [
            "设 $f(x)=\\sqrt{x}$，则 $f'(x)=\\frac{1}{2\\sqrt{x}}$。",
            "求 $\\sqrt{4.6}$：取 $x_0=4$，$\\Delta x=0.6$，$\\sqrt{4.6}\\approx\\sqrt4+\\frac{1}{2\\sqrt4}\\times0.6=2+0.15=2.15$。",
            "求 $\\sqrt{8.2}$：取 $x_0=9$，$\\Delta x=-0.8$，$\\sqrt{8.2}\\approx\\sqrt9+\\frac{1}{2\\sqrt9}\\times(-0.8)=3-\\frac{0.8}{6}\\approx2.867$。"
          ],
          "answer": "$\\sqrt{4.6}\\approx2.15$，$\\sqrt{8.2}\\approx2.867$。",
          "source": "main_03.pdf",
          "pages": "第 45 页"
        },
        {
          "id": "pe-2-5-02",
          "sectionId": "pk-2-5",
          "label": "例 2",
          "problem": "计算 $\\tan\\left(\\frac{\\pi}{4}+0.01\\right)$ 的近似值。",
          "solution": [
            "取 $f(x)=\\tan x$，$x_0=\\frac{\\pi}{4}$，$\\Delta x=0.01$，$f'(x)=\\sec^2x$。",
            "$\\tan\\left(\\frac{\\pi}{4}+0.01\\right)\\approx\\tan\\frac{\\pi}{4}+\\sec^2\\frac{\\pi}{4}\\times0.01$。",
            "$\\tan\\frac{\\pi}{4}=1$，$\\sec^2\\frac{\\pi}{4}=\\frac{1}{(\\sqrt2/2)^2}=2$，故近似值 $\\approx1+2\\times0.01=1.02$。"
          ],
          "answer": "$\\approx1.02$。",
          "source": "main_03.pdf",
          "pages": "第 46 页"
        }
      ]
    },
    {
      "id": "pk-2-6",
      "chapterId": "pk-ch2",
      "number": "2.6",
      "title": "高阶导数与高阶微分",
      "intro": "高阶导数的定义、常见函数的高阶导数公式、莱布尼茨公式、高阶微分及其无形式不变性。",
      "sources": [
        "main_03.pdf"
      ],
      "cards": [
        {
          "id": "pc-2-6-01",
          "sectionId": "pk-2-6",
          "kind": "definition",
          "title": "高阶导数",
          "brief": "导函数的导数是二阶导数 $f''(x)$，逐次求导得 $n$ 阶导数 $f^{(n)}(x)$，记作 $\\frac{\\mathrm{d}^ny}{\\mathrm{d}x^n}$。",
          "body": [
            "定义 6.1：若 $f'(x)$ 在 $x_0$ 处仍可导，其导数称为 $f$ 在 $x_0$ 的二阶导数，记 $f''(x_0)$、$f^{(2)}(x_0)$ 或 $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}\\big|_{x=x_0}$。",
            "类似地，二阶导数的导数是三阶导数，依此类推定义 $n$ 阶导数 $f^{(n)}(x)=\\frac{\\mathrm{d}^ny}{\\mathrm{d}x^n}$。四阶及以上通常只用 $f^{(n)}$ 记号。",
            "物理上二阶导数是加速度（位移对时间的二阶导数）。求复合函数的高阶导数没有一般公式，需重复使用链式法则逐阶计算。"
          ],
          "formulas": [
            "f^{(n)}(x)=\\frac{\\mathrm{d}^ny}{\\mathrm{d}x^n}=\\left(f^{(n-1)}(x)\\right)'"
          ],
          "source": "main_03.pdf",
          "pages": "第 46–47 页",
          "exampleIds": [
            "pe-2-6-03"
          ]
        },
        {
          "id": "pc-2-6-02",
          "sectionId": "pk-2-6",
          "kind": "formula",
          "title": "常见函数的高阶导数公式",
          "brief": "$(\\sin x)^{(n)}=\\sin\\left(x+\\frac{n\\pi}{2}\\right)$，$(e^x)^{(n)}=e^x$，$(x^\\mu)^{(n)}=\\mu(\\mu-1)\\cdots(\\mu-n+1)x^{\\mu-n}$。",
          "body": [
            "三角函数：$(\\sin x)^{(n)}=\\sin\\left(x+\\frac{n\\pi}{2}\\right)$，$(\\cos x)^{(n)}=\\cos\\left(x+\\frac{n\\pi}{2}\\right)$（每求导一次相位加 $\\frac{\\pi}{2}$）。",
            "指数与对数：$(e^x)^{(n)}=e^x$；$(\\ln(1+x))^{(n)}=(-1)^{n-1}\\frac{(n-1)!}{(1+x)^n}$；$\\left(\\frac1x\\right)^{(n)}=(-1)^n\\frac{n!}{x^{n+1}}$。",
            "幂函数：$(x^\\mu)^{(n)}=\\mu(\\mu-1)\\cdots(\\mu-n+1)x^{\\mu-n}$。特别地 $(x^n)^{(n)}=n!$，且 $(x^n)^{(n+k)}=0$（$k\\ge1$）。"
          ],
          "formulas": [
            "(\\sin x)^{(n)}=\\sin\\left(x+\\frac{n\\pi}{2}\\right),\\quad (x^\\mu)^{(n)}=\\mu(\\mu-1)\\cdots(\\mu-n+1)x^{\\mu-n}",
            "(\\ln(1+x))^{(n)}=(-1)^{n-1}\\frac{(n-1)!}{(1+x)^n}"
          ],
          "source": "main_03.pdf",
          "pages": "第 47 页",
          "exampleIds": [
            "pe-2-6-01"
          ]
        },
        {
          "id": "pc-2-6-03",
          "sectionId": "pk-2-6",
          "kind": "theorem",
          "title": "莱布尼茨公式",
          "brief": "乘积的 $n$ 阶导数 $(fg)^{(n)}=\\sum_{k=0}^{n}\\binom{n}{k}f^{(k)}g^{(n-k)}$，形式类比二项式定理。",
          "body": [
            "命题 6.1（莱布尼茨公式）：若 $f,g$ 都有 $n$ 阶导数，则 $(fg)^{(n)}=\\sum_{k=0}^{n}\\binom{n}{k}f^{(k)}g^{(n-k)}$，其中 $f^{(0)}=f$。",
            "公式结构与二项式定理 $(a+b)^n=\\sum\\binom{n}{k}a^kb^{n-k}$ 完全类似，把「幂次」换成「求导阶数」。",
            "当一个因子是低次多项式（高阶导数很快为零）时特别有效：求和只剩有限几项。例如 $x^2$ 的三阶及以上导数全为零。"
          ],
          "formulas": [
            "(fg)^{(n)}=\\sum_{k=0}^{n}\\binom{n}{k}f^{(k)}g^{(n-k)}"
          ],
          "exampleIds": [
            "pe-2-6-01"
          ],
          "source": "main_03.pdf",
          "pages": "第 48 页"
        },
        {
          "id": "pc-2-6-04",
          "sectionId": "pk-2-6",
          "kind": "formula",
          "title": "高阶微分",
          "brief": "$\\mathrm{d}^nf=f^{(n)}(x)\\mathrm{d}x^n$，其中 $\\mathrm{d}x^n\\equiv(\\mathrm{d}x)^n$；高阶微分没有形式不变性。",
          "body": [
            "固定 $\\mathrm{d}x$ 为常量，对 $\\mathrm{d}f=f'(x)\\mathrm{d}x$ 再求微分得二阶微分 $\\mathrm{d}^2f=f''(x)\\mathrm{d}x^2$；一般地 $\\mathrm{d}^nf=f^{(n)}(x)\\mathrm{d}x^n$。",
            "记号约定：$\\mathrm{d}x^n$ 表示 $(\\mathrm{d}x)^n$，而 $\\mathrm{d}(x^n)$ 才是函数 $x^n$ 的微分，二者不可混淆。于是 $f^{(n)}(x)=\\frac{\\mathrm{d}^nf}{\\mathrm{d}x^n}$。",
            "高阶微分无形式不变性：若 $z=g(y)$、$y=\\varphi(x)$，则 $\\mathrm{d}^2z=g''(y)\\mathrm{d}y^2+g'(y)\\mathrm{d}^2y$，比 $y$ 为自变量时多出 $g'(y)\\mathrm{d}^2y$ 项。"
          ],
          "formulas": [
            "\\mathrm{d}^nf=f^{(n)}(x)\\,\\mathrm{d}x^n,\\qquad \\mathrm{d}x^n\\equiv(\\mathrm{d}x)^n"
          ],
          "exampleIds": [
            "pe-2-6-04"
          ],
          "source": "main_03.pdf",
          "pages": "第 49–52 页"
        }
      ],
      "examples": [
        {
          "id": "pe-2-6-01",
          "sectionId": "pk-2-6",
          "label": "例 1",
          "problem": "设函数 $y=x^2\\sin x$，求 $y$ 的五阶导数。",
          "solution": [
            "注意 $(x^2)^{(k)}\\equiv0$（$k>2$），由莱布尼茨公式只保留前三项：$y^{(5)}=x^2(\\sin x)^{(5)}+5(x^2)'(\\sin x)^{(4)}+10(x^2)''(\\sin x)^{(3)}$。",
            "代入 $(\\sin x)^{(n)}=\\sin\\left(x+\\frac{n\\pi}{2}\\right)$：$(\\sin x)^{(5)}=\\cos x$，$(\\sin x)^{(4)}=\\sin x$，$(\\sin x)^{(3)}=-\\cos x$；又 $(x^2)'=2x$，$(x^2)''=2$。",
            "于是 $y^{(5)}=x^2\\cos x+10x\\sin x-20\\cos x=(x^2-20)\\cos x+10x\\sin x$。"
          ],
          "answer": "$y^{(5)}=(x^2-20)\\cos x+10x\\sin x$。",
          "source": "main_03.pdf",
          "pages": "第 48 页"
        },
        {
          "id": "pe-2-6-02",
          "sectionId": "pk-2-6",
          "label": "例 2",
          "problem": "设 $y=y(x)$ 是由方程 $x^3+y^3-3xy=0$ 所确定的隐函数，求 $y''$。",
          "solution": [
            "方程两边对 $x$ 求导：$3x^2+3y^2y'-3y-3xy'=0$，解得 $y'=\\frac{x^2-y}{x-y^2}$。",
            "推荐方法：对 $3x^2+3y^2y'-3y-3xy'=0$ 再求导一次，得 $6x+6y(y')^2+3y^2y''-6y'-3xy''=0$。",
            "解出 $y''=\\frac{2x+2y(y')^2-2y'}{x-y^2}$，代入 $y'=\\frac{x^2-y}{x-y^2}$ 并利用原方程 $x^3+y^3-3xy=0$ 化简，得 $y''=\\frac{2xy}{(x-y^2)^3}$。"
          ],
          "answer": "$y''=\\dfrac{2xy}{(x-y^2)^3}$。",
          "source": "main_03.pdf",
          "pages": "第 49 页"
        },
        {
          "id": "pe-2-6-03",
          "sectionId": "pk-2-6",
          "label": "例 3",
          "problem": "设函数 $y=f(x)$ 由参数方程 $\\begin{cases}x=t-\\sin t,\\\\y=1-\\cos t\\end{cases}$ 确定，求 $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}$。",
          "solution": [
            "先求一阶导：$\\frac{\\mathrm{d}y}{\\mathrm{d}x}=\\frac{\\mathrm{d}y/\\mathrm{d}t}{\\mathrm{d}x/\\mathrm{d}t}=\\frac{\\sin t}{1-\\cos t}$。",
            "$\\frac{\\mathrm{d}y}{\\mathrm{d}x}$ 仍是 $x$ 的函数（经 $t$ 表示），再次用参数方程求导：$\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}=\\frac{\\frac{\\mathrm{d}}{\\mathrm{d}t}\\left(\\frac{\\sin t}{1-\\cos t}\\right)}{\\frac{\\mathrm{d}x}{\\mathrm{d}t}}$。",
            "分子 $\\frac{\\cos t(1-\\cos t)-\\sin^2t}{(1-\\cos t)^2}=\\frac{\\cos t-1}{(1-\\cos t)^2}$，除以 $\\frac{\\mathrm{d}x}{\\mathrm{d}t}=1-\\cos t$，得 $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}=\\frac{\\cos t-1}{(1-\\cos t)^3}=-\\frac{1}{(1-\\cos t)^2}$。"
          ],
          "answer": "$\\dfrac{\\mathrm{d}^2y}{\\mathrm{d}x^2}=-\\dfrac{1}{(1-\\cos t)^2}$。",
          "source": "main_03.pdf",
          "pages": "第 50 页"
        },
        {
          "id": "pe-2-6-04",
          "sectionId": "pk-2-6",
          "label": "例 4",
          "problem": "求函数 $y=x^4$ 的四阶微分 $\\mathrm{d}^4y$。",
          "solution": [
            "逐阶求导：$y'=4x^3$，$y''=12x^2$，$y'''=24x$，$y^{(4)}=24$。",
            "由高阶微分公式 $\\mathrm{d}^4y=y^{(4)}\\mathrm{d}x^4$。",
            "代入 $y^{(4)}=24$，得 $\\mathrm{d}^4y=24\\,\\mathrm{d}x^4$。"
          ],
          "answer": "$\\mathrm{d}^4y=24\\,\\mathrm{d}x^4$。",
          "source": "main_03.pdf",
          "pages": "第 52 页"
        }
      ]
    },
    {
      "id": "pk-2-7",
      "chapterId": "pk-ch2",
      "number": "2.7",
      "title": "不定积分",
      "intro": "原函数与不定积分的概念、基本积分表、不定积分的线性性质及其在微分方程中的应用。",
      "sources": [
        "main_04.pdf"
      ],
      "cards": [
        {
          "id": "pc-2-7-01",
          "sectionId": "pk-2-7",
          "kind": "definition",
          "title": "原函数与不定积分",
          "brief": "若 $F'(x)=f(x)$ 则 $F$ 是 $f$ 的原函数；$f$ 的全体原函数 $F(x)+C$ 称为不定积分 $\\int f(x)\\mathrm{d}x$。",
          "body": [
            "定义 1.1：若在区间上 $F'(x)=f(x)$，则称 $F$ 是 $f$ 的一个原函数。命题 1.1：同一函数的任意两个原函数只相差一个常数。",
            "定义 1.2：$f$ 的全体原函数称为 $f$ 的不定积分，记作 $\\int f(x)\\mathrm{d}x=F(x)+C$，其中 $C$ 是任意常数（积分常数）。不定积分是一个函数族（集合），而非单个函数。",
            "积分与求导互为逆运算：$\\frac{\\mathrm{d}}{\\mathrm{d}x}\\int f(x)\\mathrm{d}x=f(x)$，$\\int F'(x)\\mathrm{d}x=F(x)+C$。"
          ],
          "formulas": [
            "\\int f(x)\\,\\mathrm{d}x=F(x)+C,\\qquad F'(x)=f(x)"
          ],
          "tips": [
            "切勿漏写积分常数 $C$；连续两次不定积分会出现两个独立常数 $C_1,C_2$，不可互相吞并。"
          ],
          "exampleIds": [
            "pe-2-7-03"
          ],
          "source": "main_04.pdf",
          "pages": "第 3–6 页"
        },
        {
          "id": "pc-2-7-02",
          "sectionId": "pk-2-7",
          "kind": "formula",
          "title": "基本积分表",
          "brief": "$\\int x^\\alpha\\mathrm{d}x=\\frac{x^{\\alpha+1}}{\\alpha+1}+C$（$\\alpha\\ne-1$），$\\int\\frac{\\mathrm{d}x}{x}=\\ln|x|+C$，$\\int e^x\\mathrm{d}x=e^x+C$。",
          "body": [
            "幂函数与指数：$\\int x^\\alpha\\mathrm{d}x=\\frac{x^{\\alpha+1}}{\\alpha+1}+C$（$\\alpha\\ne-1$）；$\\int\\frac{\\mathrm{d}x}{x}=\\ln|x|+C$；$\\int e^x\\mathrm{d}x=e^x+C$；$\\int a^x\\mathrm{d}x=\\frac{a^x}{\\ln a}+C$。",
            "三角函数：$\\int\\cos x\\mathrm{d}x=\\sin x+C$；$\\int\\sin x\\mathrm{d}x=-\\cos x+C$；$\\int\\sec^2x\\mathrm{d}x=\\tan x+C$。",
            "反三角型：$\\int\\frac{\\mathrm{d}x}{\\sqrt{1-x^2}}=\\arcsin x+C$；$\\int\\frac{\\mathrm{d}x}{1+x^2}=\\arctan x+C$。这些公式都是基本导数公式的逆写。"
          ],
          "formulas": [
            "\\int x^\\alpha\\,\\mathrm{d}x=\\frac{x^{\\alpha+1}}{\\alpha+1}+C\\ (\\alpha\\ne-1),\\quad \\int\\frac{\\mathrm{d}x}{x}=\\ln|x|+C",
            "\\int\\frac{\\mathrm{d}x}{1+x^2}=\\arctan x+C,\\quad \\int\\frac{\\mathrm{d}x}{\\sqrt{1-x^2}}=\\arcsin x+C"
          ],
          "tips": [
            "$\\int\\frac1x\\mathrm{d}x$ 必须写 $\\ln|x|+C$ 而非 $\\ln x+C$：不定积分默认在被积函数的全部自然定义域（含负半轴）上求原函数。"
          ],
          "exampleIds": [
            "pe-2-7-01",
            "pe-2-7-02"
          ],
          "source": "main_04.pdf",
          "pages": "第 5–7 页"
        },
        {
          "id": "pc-2-7-03",
          "sectionId": "pk-2-7",
          "kind": "theorem",
          "title": "不定积分的线性性质",
          "brief": "$\\int[\\alpha f(x)+\\beta g(x)]\\mathrm{d}x=\\alpha\\int f(x)\\mathrm{d}x+\\beta\\int g(x)\\mathrm{d}x$，积分是线性运算。",
          "body": [
            "定理 1.1：不定积分运算是线性函数，即 $\\int[\\alpha f+\\beta g]\\mathrm{d}x=\\alpha\\int f\\mathrm{d}x+\\beta\\int g\\mathrm{d}x$（$\\alpha,\\beta$ 为常数）。",
            "由此可把复杂被积函数拆成若干基本形式逐项积分，再合并常数。例如 $\\int(3x^3+\\sin x+\\frac5x)\\mathrm{d}x$ 逐项处理。",
            "技巧：对有理式先做代数变形（如 $\\frac{x^2}{1+x^2}=1-\\frac{1}{1+x^2}$）化为基本积分表中的形式。"
          ],
          "formulas": [
            "\\int[\\alpha f(x)+\\beta g(x)]\\,\\mathrm{d}x=\\alpha\\int f(x)\\,\\mathrm{d}x+\\beta\\int g(x)\\,\\mathrm{d}x"
          ],
          "exampleIds": [
            "pe-2-7-01",
            "pe-2-7-02"
          ],
          "source": "main_04.pdf",
          "pages": "第 6–7 页"
        },
        {
          "id": "pc-2-7-04",
          "sectionId": "pk-2-7",
          "kind": "method",
          "title": "不定积分的应用·微分方程初值",
          "brief": "已知导数（变化率）求原函数，用初始条件确定积分常数，得到具体函数。",
          "body": [
            "不定积分是求导的逆运算，可直接用于求解简单微分方程：已知 $f'(x)$ 积分得 $f(x)+C$，再由初始条件定出 $C$。",
            "自由落体：由 $\\frac{\\mathrm{d}^2s}{\\mathrm{d}t^2}=-g$ 积分两次得 $s=-\\frac12gt^2+C_1t+C_2$，代入 $s(0)=h_0$、$s'(0)=v_0$ 得 $s=-\\frac12gt^2+v_0t+h_0$。",
            "放射性衰变：由 $-\\frac{\\mathrm{d}m}{\\mathrm{d}t}=km$ 解得 $m=m_0e^{-kt}$。初始条件的作用是从函数族中选出唯一适用于具体场景的函数。"
          ],
          "formulas": [
            "f'(x)=g(x)\\ \\Longrightarrow\\ f(x)=\\int g(x)\\,\\mathrm{d}x+C\\ \\xrightarrow{\\text{初值}}\\ C"
          ],
          "exampleIds": [
            "pe-2-7-03",
            "pe-2-7-04"
          ],
          "source": "main_04.pdf",
          "pages": "第 7–10 页",
          "figure": {
            "src": "/figures/separable.svg",
            "caption": "微分方程初值问题：分离变量后两边积分并代入初值定常数，方向场展示解曲线族。"
          }
        }
      ],
      "examples": [
        {
          "id": "pe-2-7-01",
          "sectionId": "pk-2-7",
          "label": "例 1",
          "problem": "求不定积分 $\\int\\left(3x^3+\\sin x+\\frac{5}{x}\\right)\\mathrm{d}x$。",
          "solution": [
            "由线性性质逐项积分：$\\int3x^3\\mathrm{d}x+\\int\\sin x\\mathrm{d}x+\\int\\frac5x\\mathrm{d}x$。",
            "分别得 $\\frac34x^4$、$-\\cos x$、$5\\ln|x|$。",
            "合并并加积分常数：$\\frac34x^4-\\cos x+5\\ln|x|+C$。注意 $\\frac1x$ 的原函数须写 $\\ln|x|$。"
          ],
          "answer": "$\\dfrac34x^4-\\cos x+5\\ln|x|+C$。",
          "source": "main_04.pdf",
          "pages": "第 7 页"
        },
        {
          "id": "pe-2-7-02",
          "sectionId": "pk-2-7",
          "label": "例 2",
          "problem": "求不定积分 $\\int\\left(e^x+\\frac{3x^2}{1+x^2}\\right)\\mathrm{d}x$。",
          "solution": [
            "拆分：$\\int e^x\\mathrm{d}x+3\\int\\frac{x^2}{1+x^2}\\mathrm{d}x$。",
            "对有理式变形 $\\frac{x^2}{1+x^2}=1-\\frac{1}{1+x^2}$，故 $3\\int\\left(1-\\frac{1}{1+x^2}\\right)\\mathrm{d}x=3x-3\\arctan x$。",
            "合并得 $e^x+3x-3\\arctan x+C$。"
          ],
          "answer": "$e^x+3x-3\\arctan x+C$。",
          "source": "main_04.pdf",
          "pages": "第 7 页"
        },
        {
          "id": "pe-2-7-03",
          "sectionId": "pk-2-7",
          "label": "例 3",
          "problem": "设 $f''(x)=3x+1$，求 $f(x)$。",
          "solution": [
            "第一次积分：$f'(x)=\\int(3x+1)\\mathrm{d}x=\\frac32x^2+x+C_1$。",
            "第二次积分：$f(x)=\\int\\left(\\frac32x^2+x+C_1\\right)\\mathrm{d}x=\\frac12x^3+\\frac12x^2+C_1x+C_2$。",
            "两次积分产生两个独立的任意常数 $C_1,C_2$，不可合并。"
          ],
          "answer": "$f(x)=\\dfrac12x^3+\\dfrac12x^2+C_1x+C_2$。",
          "source": "main_04.pdf",
          "pages": "第 7–8 页"
        },
        {
          "id": "pe-2-7-04",
          "sectionId": "pk-2-7",
          "label": "例 4",
          "problem": "已知曲线 $y=f(x)$ 上任意一点处的切线斜率为 $4x^3$，且曲线通过点 $(1,2)$，求曲线方程 $y=f(x)$。",
          "solution": [
            "由条件 $f'(x)=4x^3$，积分得 $f(x)=\\int4x^3\\mathrm{d}x=x^4+C$。",
            "代入 $f(1)=2$：$2=1+C$，故 $C=1$。",
            "所求曲线方程为 $y=x^4+1$。"
          ],
          "answer": "$y=x^4+1$。",
          "source": "main_04.pdf",
          "pages": "第 10 页"
        }
      ]
    },
    {
      "id": "pk-2-8",
      "chapterId": "pk-ch2",
      "number": "2.8",
      "title": "定积分",
      "intro": "分割—近似—求和—取极限的思想、黎曼积分的定义、可积性与定积分的性质、几何意义。",
      "sources": [
        "main_04.pdf"
      ],
      "cards": [
        {
          "id": "pc-2-8-01",
          "sectionId": "pk-2-8",
          "kind": "method",
          "title": "分割—近似—求和—取极限",
          "brief": "把曲边梯形分成窄条，以直代曲求近似和，再令分割无限加细取极限得精确值。",
          "body": [
            "求曲边梯形面积的策略：先求近似值，再取极限达精确值。把区间 $[a,b]$ 分割成 $n$ 个小区间，每个窄曲边梯形用小矩形近似。",
            "四步：分割（插入分点）→ 近似（每段以 $f(\\xi_i)\\Delta x_i$ 代替）→ 求和（$\\sum_{i=1}^n f(\\xi_i)\\Delta x_i$）→ 取极限（令最大小区间长度 $\\lambda\\to0$）。",
            "这一思想同样适用于变力做功、变速直线运动的位移等「累积量」问题，是微积分的核心思想。"
          ],
          "formulas": [
            "S\\approx\\sum_{i=1}^{n}f(\\xi_i)\\Delta x_i\\ \\xrightarrow{\\lambda\\to0}\\ S"
          ],
          "source": "main_04.pdf",
          "pages": "第 10–12 页",
          "exampleIds": [
            "pe-2-8-01"
          ]
        },
        {
          "id": "pc-2-8-02",
          "sectionId": "pk-2-8",
          "kind": "definition",
          "title": "定积分（黎曼积分）的定义",
          "brief": "$\\int_a^b f(x)\\mathrm{d}x=\\lim_{\\lambda(T)\\to0}\\sum_{i=1}^n f(\\xi_i)\\Delta x_i$，其中 $\\lambda(T)=\\max\\Delta x_i$。",
          "body": [
            "定义 2.1：设 $f$ 在 $[a,b]$ 上有定义。对任意分割 $T:a=x_0<x_1<\\cdots<x_n=b$，任取 $\\xi_i\\in[x_{i-1},x_i]$，作黎曼和 $\\sum_{i=1}^n f(\\xi_i)\\Delta x_i$。若当 $\\lambda(T)=\\max_i\\Delta x_i\\to0$ 时该和的极限存在且与分割、取点无关，则称 $f$ 在 $[a,b]$ 上可积，极限值称为定积分 $\\int_a^b f(x)\\mathrm{d}x$。",
            "$\\lambda(T)\\to0$ 意味着所有小区间都无限变细（从而 $n\\to\\infty$）；但 $n\\to\\infty$ 未必有 $\\lambda\\to0$（可能某段始终很宽）。",
            "约定 2.1：$\\int_a^a f\\mathrm{d}x=0$；当 $b<a$ 时 $\\int_a^b f\\mathrm{d}x=-\\int_b^a f\\mathrm{d}x$。定积分的值与积分变量的记号无关。"
          ],
          "formulas": [
            "\\int_a^b f(x)\\,\\mathrm{d}x=\\lim_{\\lambda(T)\\to0}\\sum_{i=1}^{n}f(\\xi_i)\\Delta x_i,\\quad \\lambda(T)=\\max_i\\Delta x_i"
          ],
          "exampleIds": [
            "pe-2-8-01"
          ],
          "source": "main_04.pdf",
          "pages": "第 13–15 页",
          "figure": {
            "src": "/figures/riemann.svg",
            "caption": "黎曼积分定义：分割—近似—求和—取极限，$\\int_a^b f\\,dx=\\lim_{\\|T\\|\\to 0}\\sum f(\\xi_i)\\Delta x_i$。"
          }
        },
        {
          "id": "pc-2-8-03",
          "sectionId": "pk-2-8",
          "kind": "theorem",
          "title": "可积性与定积分的性质",
          "brief": "连续函数、单调函数可积；可积必有界；定积分满足线性、区间可加性、保号性与保序性。",
          "body": [
            "命题 2.1：闭区间上的连续函数可积；单调函数可积；可积函数必有界。狄利克雷函数（有理点取 $1$、无理点取 $0$）处处不连续，不可积。",
            "线性：$\\int_a^b[\\alpha f+\\beta g]\\mathrm{d}x=\\alpha\\int_a^b f\\mathrm{d}x+\\beta\\int_a^b g\\mathrm{d}x$。区间可加性：$\\int_a^b f\\mathrm{d}x=\\int_a^c f\\mathrm{d}x+\\int_c^b f\\mathrm{d}x$。",
            "保号性：$f\\ge0\\Rightarrow\\int_a^b f\\mathrm{d}x\\ge0$；保序性：$f\\ge g\\Rightarrow\\int_a^b f\\mathrm{d}x\\ge\\int_a^b g\\mathrm{d}x$。在有限个点处改变函数值不影响可积性与积分值。"
          ],
          "formulas": [
            "\\int_a^b f\\,\\mathrm{d}x=\\int_a^c f\\,\\mathrm{d}x+\\int_c^b f\\,\\mathrm{d}x",
            "f\\ge g\\ \\Longrightarrow\\ \\int_a^b f\\,\\mathrm{d}x\\ge\\int_a^b g\\,\\mathrm{d}x"
          ],
          "source": "main_04.pdf",
          "pages": "第 15–18 页",
          "exampleIds": [
            "pe-2-8-01"
          ]
        },
        {
          "id": "pc-2-8-04",
          "sectionId": "pk-2-8",
          "kind": "definition",
          "title": "定积分的几何意义",
          "brief": "$\\int_a^b f(x)\\mathrm{d}x$ 是曲线与 $x$ 轴间各部分面积的代数和：$x$ 轴上方取正、下方取负。",
          "body": [
            "当 $f(x)\\ge0$ 时，$\\int_a^b f(x)\\mathrm{d}x$ 等于曲边梯形的面积；当 $f$ 有正有负时，定积分是 $x$ 轴上方面积减去下方面积的代数和。",
            "因此「定积分」与「面积」不完全等同：求几何面积应对 $|f(x)|$ 积分，或分段处理正负部分。",
            "物理上定积分表示累积量：速度对时间的积分是位移，力对位移的积分是功，线密度对长度的积分是质量。"
          ],
          "formulas": [
            "\\int_a^b f(x)\\,\\mathrm{d}x=\\text{上方面积}-\\text{下方面积}"
          ],
          "source": "main_04.pdf",
          "pages": "第 13–18 页",
          "exampleIds": [
            "pe-2-8-01"
          ]
        }
      ],
      "examples": [
        {
          "id": "pe-2-8-01",
          "sectionId": "pk-2-8",
          "label": "例 1",
          "problem": "利用定积分的定义求 $\\int_0^1 2^x\\,\\mathrm{d}x$。",
          "solution": [
            "$f(x)=2^x$ 在 $[0,1]$ 上连续故可积，可选便于计算的分割与取点。将 $[0,1]$ $n$ 等分，$x_i=\\frac{i}{n}$，$\\Delta x_i=\\frac1n$，$\\lambda=\\frac1n\\to0$ 等价于 $n\\to\\infty$。",
            "取右端点 $\\xi_i=\\frac{i}{n}$，由等比数列求和，黎曼和 $\\frac1n\\sum_{i=1}^n 2^{i/n}=\\frac1n\\cdot\\frac{2^{1/n}(2-1)}{2^{1/n}-1}=\\frac{2^{1/n}}{(2^{1/n}-1)/(1/n)}$。",
            "由 $\\lim_{n\\to\\infty}\\frac{2^{1/n}-1}{1/n}=(2^x)'\\big|_{x=0}=\\ln2$ 及 $2^{1/n}\\to1$，得黎曼和极限 $\\frac{1}{\\ln2}$。故 $\\int_0^1 2^x\\mathrm{d}x=\\frac{1}{\\ln2}$。"
          ],
          "answer": "$\\dfrac{1}{\\ln2}$。",
          "editorNote": "用定义计算十分繁琐；求出原函数 $\\frac{2^x}{\\ln2}$ 后代入上下限作差即得同一结果，这正是微积分基本定理的威力。",
          "source": "main_04.pdf",
          "pages": "第 15–16 页"
        }
      ]
    },
    {
      "id": "pk-2-9",
      "chapterId": "pk-ch2",
      "number": "2.9",
      "title": "变上限的定积分",
      "intro": "变上限积分函数、积分中值定理、变上限积分是原函数、变限积分的求导法则。",
      "sources": [
        "main_04.pdf"
      ],
      "cards": [
        {
          "id": "pc-2-9-01",
          "sectionId": "pk-2-9",
          "kind": "definition",
          "title": "变上限积分函数",
          "brief": "设 $f$ 在 $[a,b]$ 连续，则 $F_0(x)=\\int_a^x f(t)\\mathrm{d}t$ 是关于上限 $x$ 的函数。",
          "body": [
            "定义 3.1：设 $f$ 在 $[a,b]$ 上连续，则对任意 $x\\in[a,b]$，$f$ 在 $[a,x]$ 上可积，积分 $\\int_a^x f(t)\\mathrm{d}t$ 称为变上限积分。它确定一个函数 $F_0(x)=\\int_a^x f(t)\\mathrm{d}t$。",
            "积分变量写成 $t$ 是为了避免与上限 $x$ 混淆；$t$ 是「哑变量」，积分结果只依赖上限 $x$。",
            "对连续函数，变上限积分函数总是存在，可放心使用；它正是沟通定积分与不定积分的桥梁。"
          ],
          "formulas": [
            "F_0(x)=\\int_a^x f(t)\\,\\mathrm{d}t,\\quad x\\in[a,b]"
          ],
          "source": "main_04.pdf",
          "pages": "第 19 页",
          "exampleIds": [
            "pe-2-9-03"
          ]
        },
        {
          "id": "pc-2-9-02",
          "sectionId": "pk-2-9",
          "kind": "theorem",
          "title": "积分中值定理",
          "brief": "若 $f$ 在 $[a,b]$ 连续，则存在 $c\\in[a,b]$ 使 $\\int_a^b f(x)\\mathrm{d}x=f(c)(b-a)$。",
          "body": [
            "定理 3.1：设 $f$ 在 $[a,b]$ 上连续，则至少存在一点 $c\\in[a,b]$，使得 $\\int_a^b f(x)\\mathrm{d}x=f(c)(b-a)$，即 $f(c)=\\frac{1}{b-a}\\int_a^b f(x)\\mathrm{d}x$。",
            "证明思路：由最值定理 $m\\le f\\le M$，积分保序性得 $m\\le\\frac{1}{b-a}\\int_a^b f\\mathrm{d}x\\le M$，再由介值定理知该平均值被某点 $c$ 取到。",
            "几何意义：曲边梯形面积等于以 $f(c)$ 为高的矩形面积。物理上：一段时间内的平均速度等于该段时间内某时刻的瞬时速度。"
          ],
          "formulas": [
            "\\int_a^b f(x)\\,\\mathrm{d}x=f(c)(b-a),\\quad c\\in[a,b]"
          ],
          "exampleIds": [
            "pe-2-9-01"
          ],
          "source": "main_04.pdf",
          "pages": "第 19–21 页"
        },
        {
          "id": "pc-2-9-03",
          "sectionId": "pk-2-9",
          "kind": "theorem",
          "title": "变上限积分是原函数",
          "brief": "若 $f$ 连续，则 $F_0(x)=\\int_a^x f(t)\\mathrm{d}t$ 可导且 $F_0'(x)=f(x)$；从而任意连续函数都有原函数。",
          "body": [
            "定理 3.2：设 $f$ 在 $[a,b]$ 上连续，则变上限积分函数 $F_0(x)=\\int_a^x f(t)\\mathrm{d}t$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可导，且 $F_0'(x)=f(x)$。",
            "证明核心：由积分中值定理 $F_0(x)-F_0(x_0)=\\int_{x_0}^x f(t)\\mathrm{d}t=f(c)(x-x_0)$，除以 $x-x_0$ 令 $x\\to x_0$（此时 $c\\to x_0$），由连续性得 $F_0'(x_0)=f(x_0)$。",
            "推论 3.1：任意连续函数都有原函数。这把定积分与不定积分联系起来，是微积分基本定理的基础。几何上：面积函数 $S(x)$ 的变化率恰为 $f(x)$。"
          ],
          "formulas": [
            "\\frac{\\mathrm{d}}{\\mathrm{d}x}\\int_a^x f(t)\\,\\mathrm{d}t=f(x)"
          ],
          "exampleIds": [
            "pe-2-9-02"
          ],
          "source": "main_04.pdf",
          "pages": "第 21–22 页"
        },
        {
          "id": "pc-2-9-04",
          "sectionId": "pk-2-9",
          "kind": "method",
          "title": "变限积分的求导法则",
          "brief": "$\\frac{\\mathrm{d}}{\\mathrm{d}x}\\int_{u(x)}^{v(x)}f(t)\\mathrm{d}t=f(v(x))v'(x)-f(u(x))u'(x)$；变下限求导添负号。",
          "body": [
            "上限复合：把 $\\int_a^{v(x)}f(t)\\mathrm{d}t$ 看作 $G(v)$ 与 $v(x)$ 的复合，由链式法则导数为 $f(v(x))v'(x)$。",
            "一般变限公式：$\\frac{\\mathrm{d}}{\\mathrm{d}x}\\int_{u(x)}^{v(x)}f(t)\\mathrm{d}t=f(v(x))v'(x)-f(u(x))u'(x)$。特别地，变下限 $\\frac{\\mathrm{d}}{\\mathrm{d}x}\\int_x^b f(t)\\mathrm{d}t=-f(x)$。",
            "含参因子：积分中只有 $t$ 是积分变量，$x$ 的函数可提到积分号外，如 $\\int_1^x h(x)f(t)\\mathrm{d}t=h(x)\\int_1^x f(t)\\mathrm{d}t$，再用乘积法则求导。"
          ],
          "formulas": [
            "\\frac{\\mathrm{d}}{\\mathrm{d}x}\\int_{u(x)}^{v(x)}f(t)\\,\\mathrm{d}t=f(v(x))v'(x)-f(u(x))u'(x)"
          ],
          "exampleIds": [
            "pe-2-9-02",
            "pe-2-9-03"
          ],
          "source": "main_04.pdf",
          "pages": "第 23–25 页"
        }
      ],
      "examples": [
        {
          "id": "pe-2-9-01",
          "sectionId": "pk-2-9",
          "label": "例 1",
          "problem": "设函数 $f(x)=2^x$，求实数 $c$，使得 $\\int_0^1 f(x)\\mathrm{d}x=f(c)(1-0)$。",
          "solution": [
            "由上一节例 1 的结果 $\\int_0^1 2^x\\,\\mathrm{d}x=\\frac{1}{\\ln2}$。",
            "按积分中值定理，存在 $c\\in[0,1]$ 使 $\\frac{1}{\\ln2}=2^c(1-0)=2^c$。",
            "两边取自然对数：$c\\ln2=-\\ln\\ln2$，解出 $c=-\\frac{\\ln\\ln2}{\\ln2}$。"
          ],
          "answer": "$c=-\\dfrac{\\ln\\ln2}{\\ln2}$。",
          "source": "main_04.pdf",
          "pages": "第 20–21 页"
        },
        {
          "id": "pe-2-9-02",
          "sectionId": "pk-2-9",
          "label": "例 2",
          "problem": "设函数 $F(x)=\\int_0^{2x+1} e^t\\sin 5t\\,\\mathrm{d}t$，求 $F'(x)$。",
          "solution": [
            "把 $F(x)$ 看作 $G(y)=\\int_0^y e^t\\sin5t\\,\\mathrm{d}t$ 与 $y=2x+1$ 的复合。",
            "由链式法则与定理 3.2：$F'(x)=G'(y)\\cdot y'=e^y\\sin5y\\cdot2$。",
            "代回 $y=2x+1$，得 $F'(x)=2e^{2x+1}\\sin5(2x+1)$。"
          ],
          "answer": "$F'(x)=2e^{2x+1}\\sin5(2x+1)$。",
          "source": "main_04.pdf",
          "pages": "第 23 页"
        },
        {
          "id": "pe-2-9-03",
          "sectionId": "pk-2-9",
          "label": "例 3",
          "problem": "求函数 $F(x)=\\int_{x^2}^{x}\\sqrt{1+t}\\,\\mathrm{d}t$ 的导数。",
          "solution": [
            "拆成两个变上限积分之差：$F(x)=\\int_0^x\\sqrt{1+t}\\,\\mathrm{d}t-\\int_0^{x^2}\\sqrt{1+t}\\,\\mathrm{d}t$。",
            "第一项导数为 $\\sqrt{1+x}$；第二项用链式法则，导数为 $\\sqrt{1+x^2}\\cdot2x$。",
            "故 $F'(x)=\\sqrt{1+x}-2x\\sqrt{1+x^2}$。"
          ],
          "answer": "$F'(x)=\\sqrt{1+x}-2x\\sqrt{1+x^2}$。",
          "source": "main_04.pdf",
          "pages": "第 23–24 页"
        }
      ]
    },
    {
      "id": "pk-2-10",
      "chapterId": "pk-ch2",
      "number": "2.10",
      "title": "微积分基本定理",
      "intro": "牛顿-莱布尼茨公式、用黎曼和极限求定积分、定积分求面积与使用公式的注意事项。",
      "sources": [
        "main_04.pdf"
      ],
      "cards": [
        {
          "id": "pc-2-10-01",
          "sectionId": "pk-2-10",
          "kind": "theorem",
          "title": "微积分基本定理（牛顿-莱布尼茨公式）",
          "brief": "若 $f$ 在 $[a,b]$ 连续、$F$ 是 $f$ 的原函数且在 $[a,b]$ 连续，则 $\\int_a^b f(x)\\mathrm{d}x=F(b)-F(a)$。",
          "body": [
            "定理 4.1：设 $f$ 在 $[a,b]$ 上连续，$F$ 在 $(a,b)$ 内满足 $F'(x)=f(x)$ 且 $F$ 在 $[a,b]$ 上连续，则 $\\int_a^b f(x)\\mathrm{d}x=F(x)\\big|_a^b=F(b)-F(a)$。",
            "证明思路：变上限积分 $F_0(x)=\\int_a^x f\\mathrm{d}t$ 也是原函数，故 $F=F_0+C$；由端点连续性得 $F(a)=C$、$F(b)=F_0(b)+C$，相减即得。",
            "意义：定积分的计算归结为求原函数，无需再处理复杂的黎曼和极限。这是微积分中最重要的定理，把微分学与积分学连成一体。"
          ],
          "formulas": [
            "\\int_a^b f(x)\\,\\mathrm{d}x=F(b)-F(a)=F(x)\\Big|_a^b"
          ],
          "exampleIds": [
            "pe-2-10-01"
          ],
          "source": "main_04.pdf",
          "pages": "第 26–28 页"
        },
        {
          "id": "pc-2-10-02",
          "sectionId": "pk-2-10",
          "kind": "method",
          "title": "黎曼和极限的求法",
          "brief": "形如 $\\lim_{n\\to\\infty}\\frac1n\\sum_{k=1}^n f\\left(\\frac{k}{n}\\right)$ 的极限可化为 $\\int_0^1 f(x)\\mathrm{d}x$。",
          "body": [
            "将 $[0,1]$ $n$ 等分，$\\Delta x_k=\\frac1n$。取右端点 $\\xi_k=\\frac{k}{n}$，则 $\\lim_{n\\to\\infty}\\frac1n\\sum_{k=1}^n f\\left(\\frac{k}{n}\\right)=\\int_0^1 f(x)\\mathrm{d}x$。",
            "取左端点 $\\xi_k=\\frac{k-1}{n}$、中点 $\\xi_k=\\frac{2k-1}{2n}$，或更一般 $\\xi_k=\\frac{k}{n}-\\eta_k$（$0\\le\\eta_k\\le\\frac1n$），极限都等于同一积分。",
            "难点在于「构造」：把和式凑成 $\\frac1n\\sum f(\\xi_k)$ 的形式，认出被积函数 $f$ 与积分区间，再用牛顿-莱布尼茨公式计算。"
          ],
          "formulas": [
            "\\lim_{n\\to\\infty}\\frac1n\\sum_{k=1}^{n}f\\left(\\frac{k}{n}\\right)=\\int_0^1 f(x)\\,\\mathrm{d}x"
          ],
          "exampleIds": [
            "pe-2-10-02"
          ],
          "source": "main_04.pdf",
          "pages": "第 28–30 页"
        },
        {
          "id": "pc-2-10-03",
          "sectionId": "pk-2-10",
          "kind": "method",
          "title": "定积分求面积与使用注意",
          "brief": "画准图形、选对积分变量（$x$ 或 $y$）、确定被积函数与区间；使用公式前务必验证连续性条件。",
          "body": [
            "求多曲线围成面积的三步：画出正确图形；选择合适的积分变量（以 $x$ 还是 $y$ 为变量直接影响难易）；确定被积函数（上减下、右减左）与积分区间（交点）。",
            "分段函数的定积分等于各子区间积分之和；被积函数有间断点时不能整体套用牛顿-莱布尼茨公式，需分段处理。",
            "使用条件警示：被积函数须在积分区间上连续（积分才存在）；$F'(x)=f(x)$ 须在区间内部处处成立，不能有例外点，否则可能得出错误结果。"
          ],
          "formulas": [
            "S=\\int_a^b[\\text{上曲线}-\\text{下曲线}]\\,\\mathrm{d}x"
          ],
          "tips": [
            "反例：$x+\\frac{1}{x^2}$ 在 $x=0$ 无定义，$\\int_{-1}^1\\left(x+\\frac{1}{x^2}\\right)\\mathrm{d}x$ 不收敛，不能机械代入原函数作差。"
          ],
          "exampleIds": [
            "pe-2-10-03",
            "pe-2-10-04"
          ],
          "source": "main_04.pdf",
          "pages": "第 30–32 页"
        }
      ],
      "examples": [
        {
          "id": "pe-2-10-01",
          "sectionId": "pk-2-10",
          "label": "例 1",
          "problem": "求定积分 $\\int_0^1(e^x+x)\\,\\mathrm{d}x$。",
          "solution": [
            "验证 $\\left(e^x+\\frac12x^2\\right)'=e^x+x$，故 $e^x+\\frac12x^2$ 是 $e^x+x$ 的一个原函数，且二者在 $[0,1]$ 上连续，满足定理条件。",
            "由牛顿-莱布尼茨公式：$\\int_0^1(e^x+x)\\mathrm{d}x=\\left(e^x+\\frac12x^2\\right)\\Big|_0^1$。",
            "代入得 $\\left(e+\\frac12\\right)-(1+0)=e-\\frac12$。"
          ],
          "answer": "$e-\\dfrac12$。",
          "source": "main_04.pdf",
          "pages": "第 27–28 页"
        },
        {
          "id": "pe-2-10-02",
          "sectionId": "pk-2-10",
          "label": "例 2",
          "problem": "求极限 $\\lim_{n\\to\\infty}\\sum_{k=1}^{n}\\left(\\frac{k}{n}+1\\right)^3\\frac1n$。",
          "solution": [
            "设 $f(x)=(x+1)^3$，将 $[0,1]$ $n$ 等分，取右端点 $\\xi_k=\\frac{k}{n}$，$\\Delta x_k=\\frac1n$，则和式正是 $f$ 的黎曼和。",
            "因 $f$ 在 $[0,1]$ 可积，极限等于 $\\int_0^1(x+1)^3\\mathrm{d}x$。",
            "由牛顿-莱布尼茨公式：$\\int_0^1(x+1)^3\\mathrm{d}x=\\frac14(x+1)^4\\Big|_0^1=\\frac14(2^4-1)=\\frac{15}{4}$。"
          ],
          "answer": "$\\dfrac{15}{4}$。",
          "source": "main_04.pdf",
          "pages": "第 28–29 页"
        },
        {
          "id": "pe-2-10-03",
          "sectionId": "pk-2-10",
          "label": "例 3",
          "problem": "求由曲线 $y=x^2$ 及 $y=\\sqrt{x}$ 所围成图形的面积。",
          "solution": [
            "两曲线交于 $(0,0)$ 与 $(1,1)$；在 $[0,1]$ 上 $\\sqrt{x}\\ge x^2$，故面积 $S=\\int_0^1(\\sqrt{x}-x^2)\\mathrm{d}x$。",
            "求原函数：$\\int(\\sqrt{x}-x^2)\\mathrm{d}x=\\frac23x^{3/2}-\\frac13x^3$。",
            "代入上下限：$S=\\left(\\frac23-\\frac13\\right)-0=\\frac13$。"
          ],
          "answer": "$\\dfrac13$。",
          "source": "main_04.pdf",
          "pages": "第 30–31 页"
        },
        {
          "id": "pe-2-10-04",
          "sectionId": "pk-2-10",
          "label": "例 4",
          "problem": "求由曲线 $y^2=4x$ 和直线 $4x-3y=4$ 所围成图形的面积。",
          "solution": [
            "联立 $y^2=4x$ 与 $4x-3y=4$，解得交点 $(4,4)$ 与 $\\left(\\frac14,-1\\right)$。",
            "以纵坐标 $y$ 为积分变量更简便：右边界 $x=\\frac{3y+4}{4}$，左边界 $x=\\frac{y^2}{4}$，$S=\\int_{-1}^4\\left(\\frac{3y+4}{4}-\\frac{y^2}{4}\\right)\\mathrm{d}y=\\frac14\\int_{-1}^4(3y+4-y^2)\\mathrm{d}y$。",
            "计算：$\\frac14\\left(\\frac32y^2+4y-\\frac13y^3\\right)\\Big|_{-1}^4=\\frac{125}{24}$。若以 $x$ 为变量需分两段，计算更繁。"
          ],
          "answer": "$\\dfrac{125}{24}$。",
          "source": "main_04.pdf",
          "pages": "第 31 页"
        }
      ]
    }
  ]
}
