import type { CourseChapter } from '../types'

export const ch2: CourseChapter = {
  "id": "tj-ch2",
  "number": 2,
  "title": "导数与微分",
  "subtitle": "变化率的数学刻画：导数 —— 瞬时变化率，微分 —— 局部线性逼近",
  "sections": [
    {
      "id": "tj-2-1",
      "chapterId": "tj-ch2",
      "number": "2.1",
      "title": "导数的概念",
      "intro": "导数的定义（瞬时变化率）、导数的几何意义与物理意义、左导数与右导数、可导与连续的关系。",
      "sources": [
        "D2_1导数的概念.ppt"
      ],
      "cards": [
        {
          "id": "tc-2-1-01",
          "sectionId": "tj-2-1",
          "kind": "definition",
          "title": "导数的定义",
          "brief": "导数是增量比的极限：$f'(x_0)=\\lim_{\\Delta x\\to 0}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$，刻画瞬时变化率。",
          "body": [
            "设 $y=f(x)$ 在 $x_0$ 的某邻域内有定义，若极限 $\\lim_{\\Delta x\\to 0}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$ 存在，则称 $f$ 在 $x_0$ 可导，该极限称为 $f$ 在 $x_0$ 的导数，记作 $f'(x_0)$、$y'|_{x=x_0}$ 或 $\\frac{dy}{dx}\\big|_{x=x_0}$。",
            "等价形式：$f'(x_0)=\\lim_{x\\to x_0}\\frac{f(x)-f(x_0)}{x-x_0}$。导函数 $f'(x)=\\lim_{\\Delta x\\to 0}\\frac{f(x+\\Delta x)-f(x)}{\\Delta x}$。",
            "几何意义：$f'(x_0)$ 是曲线 $y=f(x)$ 在点 $(x_0,f(x_0))$ 处切线的斜率，切线方程 $y-f(x_0)=f'(x_0)(x-x_0)$。物理意义：位移对时间的导数是瞬时速度。"
          ],
          "formulas": [
            "f'(x_0)=\\lim_{\\Delta x\\to 0}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}=\\lim_{x\\to x_0}\\frac{f(x)-f(x_0)}{x-x_0}"
          ],
          "exampleIds": [
            "te-2-1-01"
          ],
          "source": "D2_1导数的概念.ppt",
          "pages": "第 1–14 页",
          "tips": [
            "导数有三个等价视角：物理瞬时速度、几何切线斜率、数学差商极限 $f'(x_0)=\\lim_{\\Delta x\\to0}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$。"
          ],
          "figure": {
            "src": "/figures/tangent.svg",
            "caption": "导数是割线斜率的极限：$f'(x_0)=\\lim_{\\Delta x\\to 0}\\frac{\\Delta y}{\\Delta x}$，即曲线在该点切线的斜率。"
          }
        },
        {
          "id": "tc-2-1-02",
          "sectionId": "tj-2-1",
          "kind": "theorem",
          "title": "可导与连续的关系",
          "brief": "可导必连续，连续未必可导；可导的充要条件是左、右导数存在且相等。",
          "body": [
            "左导数 $f'_-(x_0)=\\lim_{\\Delta x\\to 0^-}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$，右导数 $f'_+(x_0)$ 同理。$f$ 在 $x_0$ 可导 $\\iff$ 左、右导数存在且相等。",
            "定理：若 $f$ 在 $x_0$ 可导，则 $f$ 在 $x_0$ 连续。证明：$\\lim_{\\Delta x\\to 0}\\Delta y=\\lim_{\\Delta x\\to 0}\\frac{\\Delta y}{\\Delta x}\\cdot\\Delta x=f'(x_0)\\cdot 0=0$。",
            "逆命题不成立：$f(x)=|x|$ 在 $x=0$ 连续但不可导（左导数 $-1$、右导数 $1$）。连续是可导的必要非充分条件。"
          ],
          "formulas": [
            "f\\text{ 在 }x_0\\text{ 可导}\\iff f'_-(x_0)=f'_+(x_0)"
          ],
          "tips": [
            "分段函数在分界点处的可导性，必须用左、右导数定义分别计算，不能直接套求导公式。",
            "可导必连续，连续未必可导——$y=|x|$ 在 $x=0$ 是经典反例；分段点可导须左右导数存在且相等。"
          ],
          "exampleIds": [
            "te-2-1-02"
          ],
          "source": "D2_1导数的概念.ppt",
          "pages": "第 15–24 页"
        }
      ],
      "examples": [
        {
          "id": "te-2-1-01",
          "sectionId": "tj-2-1",
          "label": "例 1",
          "problem": "用导数定义求 $f(x)=x^2$ 在 $x=1$ 处的导数，并写出曲线在该点的切线方程。",
          "solution": [
            "$f'(1)=\\lim_{\\Delta x\\to 0}\\frac{(1+\\Delta x)^2-1}{\\Delta x}=\\lim_{\\Delta x\\to 0}\\frac{2\\Delta x+(\\Delta x)^2}{\\Delta x}=\\lim_{\\Delta x\\to 0}(2+\\Delta x)=2$。",
            "切点为 $(1,1)$，斜率为 $2$，切线方程 $y-1=2(x-1)$。"
          ],
          "answer": "$f'(1)=2$，切线方程 $y=2x-1$。",
          "source": "D2_1导数的概念.ppt",
          "pages": "第 8–12 页"
        },
        {
          "id": "te-2-1-02",
          "sectionId": "tj-2-1",
          "label": "例 2",
          "problem": "讨论 $f(x)=|x|$ 在 $x=0$ 处的连续性与可导性。",
          "solution": [
            "连续性：$\\lim_{x\\to 0}|x|=0=f(0)$，故在 $x=0$ 连续。",
            "左导数：$f'_-(0)=\\lim_{x\\to 0^-}\\frac{|x|-0}{x}=\\lim_{x\\to 0^-}\\frac{-x}{x}=-1$。",
            "右导数：$f'_+(0)=\\lim_{x\\to 0^+}\\frac{x}{x}=1$。左、右导数不相等，故在 $x=0$ 不可导。"
          ],
          "answer": "在 $x=0$ 连续但不可导。",
          "source": "D2_1导数的概念.ppt",
          "pages": "第 20–23 页"
        }
      ]
    },
    {
      "id": "tj-2-2",
      "chapterId": "tj-ch2",
      "number": "2.2",
      "title": "函数的求导法则",
      "intro": "导数的四则运算法则、反函数求导法则、复合函数求导法则（链式法则）、基本求导公式表。",
      "sources": [
        "D2_2求导法则.ppt"
      ],
      "cards": [
        {
          "id": "tc-2-2-01",
          "sectionId": "tj-2-2",
          "kind": "formula",
          "title": "导数的四则运算与反函数求导",
          "brief": "和差积商按法则展开；反函数的导数等于原函数导数的倒数。",
          "body": [
            "四则运算：$(u\\pm v)'=u'\\pm v'$，$(uv)'=u'v+uv'$，$\\left(\\frac{u}{v}\\right)'=\\frac{u'v-uv'}{v^2}$（$v\\neq 0$）。特别地 $(cu)'=cu'$。",
            "反函数求导：若 $x=\\varphi(y)$ 单调可导且 $\\varphi'(y)\\neq 0$，则其反函数 $y=f(x)$ 可导，且 $f'(x)=\\frac{1}{\\varphi'(y)}$，即 $\\frac{dy}{dx}=\\frac{1}{dx/dy}$。",
            "由此得 $(\\arcsin x)'=\\frac{1}{\\sqrt{1-x^2}}$、$(\\arctan x)'=\\frac{1}{1+x^2}$ 等反三角函数导数。"
          ],
          "formulas": [
            "(uv)'=u'v+uv',\\qquad \\left(\\frac{u}{v}\\right)'=\\frac{u'v-uv'}{v^2},\\qquad \\frac{dy}{dx}=\\frac{1}{\\,dx/dy\\,}"
          ],
          "source": "D2_2求导法则.ppt",
          "pages": "第 1–12 页",
          "exampleIds": [
            "te-2-2-01"
          ]
        },
        {
          "id": "tc-2-2-02",
          "sectionId": "tj-2-2",
          "kind": "formula",
          "title": "复合函数求导法则（链式法则）",
          "brief": "复合函数的导数等于外层导数乘内层导数：$\\frac{dy}{dx}=\\frac{dy}{du}\\cdot\\frac{du}{dx}$，逐层向外求导。",
          "body": [
            "设 $y=f(u)$、$u=g(x)$ 都可导，则复合函数 $y=f(g(x))$ 可导，且 $\\frac{dy}{dx}=f'(u)g'(x)=\\frac{dy}{du}\\cdot\\frac{du}{dx}$。",
            "链式法则可推广到多层复合：$y=f(u),u=g(v),v=h(x)$ 时 $\\frac{dy}{dx}=f'(u)g'(v)h'(x)$。求导时从最外层开始，逐层求导再相乘。",
            "基本求导公式：$(x^a)'=ax^{a-1}$，$(e^x)'=e^x$，$(a^x)'=a^x\\ln a$，$(\\ln x)'=\\frac{1}{x}$，$(\\sin x)'=\\cos x$，$(\\cos x)'=-\\sin x$，$(\\tan x)'=\\sec^2 x$。"
          ],
          "formulas": [
            "\\frac{dy}{dx}=\\frac{dy}{du}\\cdot\\frac{du}{dx},\\qquad (x^a)'=ax^{a-1},\\quad (\\ln x)'=\\frac{1}{x}"
          ],
          "exampleIds": [
            "te-2-2-01"
          ],
          "source": "D2_2求导法则.ppt",
          "pages": "第 13–24 页",
          "tips": [
            "复合函数求导由外到内层层求导再相乘，切勿漏掉内层导数（如 $(\\sin 2x)'=2\\cos 2x$ 的因子 $2$）。",
            "$f'(g(x))\\ne(f\\circ g)'(x)$：后者还要乘 $g'(x)$。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-2-2-01",
          "sectionId": "tj-2-2",
          "label": "例 1",
          "problem": "求 $y=\\ln(\\sin x)$ 的导数。",
          "solution": [
            "设外层 $y=\\ln u$、内层 $u=\\sin x$。",
            "由链式法则 $y'=\\frac{1}{u}\\cdot u'=\\frac{1}{\\sin x}\\cdot\\cos x$。",
            "化简得 $y'=\\cot x$。"
          ],
          "answer": "$y'=\\cot x$。",
          "source": "D2_2求导法则.ppt",
          "pages": "第 16–18 页"
        }
      ]
    },
    {
      "id": "tj-2-3",
      "chapterId": "tj-ch2",
      "number": "2.3",
      "title": "高阶导数",
      "intro": "高阶导数的定义、常见函数的 $n$ 阶导数公式、莱布尼茨公式。",
      "sources": [
        "D2_3高阶导数.ppt"
      ],
      "cards": [
        {
          "id": "tc-2-3-01",
          "sectionId": "tj-2-3",
          "kind": "definition",
          "title": "高阶导数的定义",
          "brief": "导函数的导数称二阶导数，依次类推得 $n$ 阶导数；记作 $f^{(n)}(x)$ 或 $\\frac{d^n y}{dx^n}$。",
          "body": [
            "若 $f'(x)$ 仍可导，则其导数称为 $f$ 的二阶导数，记作 $f''(x)=\\frac{d^2y}{dx^2}$。一般地，$n-1$ 阶导数的导数称为 $n$ 阶导数，记作 $f^{(n)}(x)$。",
            "二阶导数的物理意义：位移的二阶导数是加速度。",
            "求 $n$ 阶导数通常逐次求导找规律，再用数学归纳法证明通式。"
          ],
          "formulas": [
            "f^{(n)}(x)=\\frac{d}{dx}f^{(n-1)}(x)=\\frac{d^n y}{dx^n}"
          ],
          "source": "D2_3高阶导数.ppt",
          "pages": "第 1–8 页",
          "tips": [
            "区分 $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}$（二阶导数）与 $\\left(\\frac{\\mathrm{d}y}{\\mathrm{d}x}\\right)^2$（一阶导数的平方）。"
          ],
          "exampleIds": [
            "te-2-3-01"
          ]
        },
        {
          "id": "tc-2-3-02",
          "sectionId": "tj-2-3",
          "kind": "formula",
          "title": "常见 n 阶导数与莱布尼茨公式",
          "brief": "$(e^x)^{(n)}=e^x$、$(\\sin x)^{(n)}=\\sin(x+\\frac{n\\pi}{2})$；乘积的 $n$ 阶导数用莱布尼茨公式展开。",
          "body": [
            "常见公式：$(e^x)^{(n)}=e^x$；$(\\sin x)^{(n)}=\\sin\\left(x+\\frac{n\\pi}{2}\\right)$；$(\\cos x)^{(n)}=\\cos\\left(x+\\frac{n\\pi}{2}\\right)$；$(x^m)^{(n)}=m(m-1)\\cdots(m-n+1)x^{m-n}$。",
            "$(\\ln(1+x))^{(n)}=(-1)^{n-1}\\frac{(n-1)!}{(1+x)^n}$。",
            "莱布尼茨公式：$(uv)^{(n)}=\\sum_{k=0}^{n}\\binom{n}{k}u^{(n-k)}v^{(k)}$，形式与二项式定理一致。"
          ],
          "formulas": [
            "(\\sin x)^{(n)}=\\sin\\left(x+\\frac{n\\pi}{2}\\right),\\qquad (uv)^{(n)}=\\sum_{k=0}^{n}\\binom{n}{k}u^{(n-k)}v^{(k)}"
          ],
          "exampleIds": [
            "te-2-3-01"
          ],
          "source": "D2_3高阶导数.ppt",
          "pages": "第 9–20 页",
          "tips": [
            "莱布尼茨公式 $(uv)^{(n)}=\\sum_{k=0}^{n}\\binom{n}{k}u^{(n-k)}v^{(k)}$ 与牛顿二项式展开同构。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-2-3-01",
          "sectionId": "tj-2-3",
          "label": "例 1",
          "problem": "求 $y=\\sin x$ 的 $n$ 阶导数。",
          "solution": [
            "$y'=\\cos x=\\sin\\left(x+\\frac{\\pi}{2}\\right)$。",
            "$y''=-\\sin x=\\sin\\left(x+\\frac{2\\pi}{2}\\right)$，$y'''=-\\cos x=\\sin\\left(x+\\frac{3\\pi}{2}\\right)$。",
            "归纳规律：每求导一次相位增加 $\\frac{\\pi}{2}$，故 $y^{(n)}=\\sin\\left(x+\\frac{n\\pi}{2}\\right)$。"
          ],
          "answer": "$y^{(n)}=\\sin\\left(x+\\frac{n\\pi}{2}\\right)$。",
          "source": "D2_3高阶导数.ppt",
          "pages": "第 10–13 页"
        }
      ]
    },
    {
      "id": "tj-2-4",
      "chapterId": "tj-ch2",
      "number": "2.4",
      "title": "隐函数及参数方程求导 · 相关变化率",
      "intro": "隐函数求导法、对数求导法、参数方程确定的函数求导、相关变化率问题。",
      "sources": [
        "D2_4_1隐函数.ppt"
      ],
      "cards": [
        {
          "id": "tc-2-4-01",
          "sectionId": "tj-2-4",
          "kind": "method",
          "title": "隐函数求导与对数求导法",
          "brief": "隐函数两边对 $x$ 求导、把 $y$ 看作 $x$ 的函数；多因子乘积或幂指函数用对数求导法。",
          "body": [
            "隐函数求导：方程 $F(x,y)=0$ 两边对 $x$ 求导，凡含 $y$ 的项把 $y$ 视为 $x$ 的函数（用链式法则），再解出 $y'$。",
            "对数求导法：先两边取对数 $\\ln y=\\cdots$，再对 $x$ 求导得 $\\frac{y'}{y}=\\cdots$，最后 $y'=y\\cdot(\\cdots)$。适用于多因子乘积、商及幂指函数 $y=u(x)^{v(x)}$。",
            "幂指函数也可写成 $y=e^{v(x)\\ln u(x)}$ 再用链式法则。"
          ],
          "exampleIds": [
            "te-2-4-01"
          ],
          "source": "D2_4_1隐函数.ppt",
          "pages": "第 1–12 页",
          "tips": [
            "隐函数求导始终牢记 $y$ 是 $x$ 的函数，对含 $y$ 的项求导要乘 $y'$。",
            "幂指函数 $u(x)^{v(x)}$ 或多因子乘除首选对数求导：取对数把乘积变和、商变差、幂变系数。"
          ]
        },
        {
          "id": "tc-2-4-02",
          "sectionId": "tj-2-4",
          "kind": "formula",
          "title": "参数方程求导与相关变化率",
          "brief": "参数方程 $x=\\varphi(t),y=\\psi(t)$ 的导数 $\\frac{dy}{dx}=\\frac{\\psi'(t)}{\\varphi'(t)}$；相关变化率通过链式法则联系。",
          "body": [
            "参数方程求导：$\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}=\\frac{\\psi'(t)}{\\varphi'(t)}$（$\\varphi'(t)\\neq 0$）。",
            "二阶导数：$\\frac{d^2y}{dx^2}=\\frac{d}{dt}\\left(\\frac{dy}{dx}\\right)\\cdot\\frac{1}{\\varphi'(t)}$，注意不是 $\\frac{\\psi''(t)}{\\varphi''(t)}$。",
            "相关变化率：若变量 $x,y$ 都随时间 $t$ 变化且由方程联系，则两边对 $t$ 求导，用链式法则建立 $\\frac{dx}{dt}$ 与 $\\frac{dy}{dt}$ 的关系。"
          ],
          "formulas": [
            "\\frac{dy}{dx}=\\frac{\\psi'(t)}{\\varphi'(t)},\\qquad \\frac{d^2y}{dx^2}=\\frac{\\frac{d}{dt}\\left(\\frac{dy}{dx}\\right)}{\\varphi'(t)}"
          ],
          "exampleIds": [
            "te-2-4-02"
          ],
          "source": "D2_4_1隐函数.ppt",
          "pages": "第 13–22 页",
          "tips": [
            "参数方程求导 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=\\frac{\\psi'(t)}{\\varphi'(t)}$；求二阶导需再对 $t$ 求导后除以 $\\varphi'(t)$。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-2-4-01",
          "sectionId": "tj-2-4",
          "label": "例 1",
          "problem": "设 $y$ 由方程 $x^2+y^2=1$ 确定，求 $\\frac{dy}{dx}$。",
          "solution": [
            "方程两边对 $x$ 求导，把 $y$ 看作 $x$ 的函数：$2x+2y\\,y'=0$。",
            "解出 $y'=-\\frac{x}{y}$（$y\\neq 0$）。"
          ],
          "answer": "$\\frac{dy}{dx}=-\\frac{x}{y}$。",
          "source": "D2_4_1隐函数.ppt",
          "pages": "第 4–7 页"
        },
        {
          "id": "te-2-4-02",
          "sectionId": "tj-2-4",
          "label": "例 2",
          "problem": "求摆线 $x=a(t-\\sin t),\\ y=a(1-\\cos t)$ 在 $t=\\frac{\\pi}{2}$ 处的切线斜率。",
          "solution": [
            "$\\frac{dx}{dt}=a(1-\\cos t)$，$\\frac{dy}{dt}=a\\sin t$。",
            "$\\frac{dy}{dx}=\\frac{a\\sin t}{a(1-\\cos t)}=\\frac{\\sin t}{1-\\cos t}$。",
            "代入 $t=\\frac{\\pi}{2}$：$\\frac{dy}{dx}=\\frac{1}{1-0}=1$。"
          ],
          "answer": "切线斜率为 $1$。",
          "source": "D2_4_1隐函数.ppt",
          "pages": "第 16–19 页"
        }
      ]
    },
    {
      "id": "tj-2-5",
      "chapterId": "tj-ch2",
      "number": "2.5",
      "title": "函数的微分",
      "intro": "微分的定义、可微与可导的关系、微分的几何意义、基本微分公式与微分法则、微分在近似计算中的应用。",
      "sources": [
        "D2_5微分.ppt"
      ],
      "cards": [
        {
          "id": "tc-2-5-01",
          "sectionId": "tj-2-5",
          "kind": "definition",
          "title": "微分的定义与可微条件",
          "brief": "微分是函数增量的线性主部：$dy=f'(x)\\Delta x$；一元函数可微与可导等价。",
          "body": [
            "若函数增量可表示为 $\\Delta y=A\\Delta x+o(\\Delta x)$，其中 $A$ 不依赖于 $\\Delta x$，则称 $f$ 在 $x$ 可微，线性主部 $A\\Delta x$ 称为微分，记作 $dy=A\\Delta x$。",
            "定理：$f$ 在 $x$ 可微 $\\iff$ $f$ 在 $x$ 可导，且 $A=f'(x)$。于是 $dy=f'(x)\\,dx$（自变量微分 $dx=\\Delta x$）。",
            "几何意义：$dy$ 是切线纵坐标的增量，$\\Delta y$ 是曲线纵坐标的增量；当 $|\\Delta x|$ 很小时可用切线段近似曲线段（以直代曲）。"
          ],
          "formulas": [
            "dy=f'(x)\\,dx,\\qquad \\Delta y=dy+o(\\Delta x)"
          ],
          "source": "D2_5微分.ppt",
          "pages": "第 1–12 页",
          "tips": [
            "微分是增量的线性主部 $\\mathrm{d}y=f'(x)\\mathrm{d}x$，几何上是切线纵坐标的增量，体现“以直代曲”。"
          ],
          "figure": {
            "src": "/figures/differential.svg",
            "caption": "微分 $dy=f'(x)\\,dx$ 是切线增量，$\\Delta y=dy+o(\\Delta x)$，「以直代曲」作线性近似。"
          },
          "exampleIds": [
            "te-2-5-01"
          ]
        },
        {
          "id": "tc-2-5-02",
          "sectionId": "tj-2-5",
          "kind": "formula",
          "title": "微分法则与近似计算",
          "brief": "微分法则与求导法则平行；一阶微分形式不变；近似公式 $f(x_0+\\Delta x)\\approx f(x_0)+f'(x_0)\\Delta x$。",
          "body": [
            "微分四则运算：$d(u\\pm v)=du\\pm dv$，$d(uv)=v\\,du+u\\,dv$，$d\\left(\\frac{u}{v}\\right)=\\frac{v\\,du-u\\,dv}{v^2}$。",
            "一阶微分形式不变性：无论 $u$ 是自变量还是中间变量，都有 $dy=f'(u)\\,du$。",
            "近似计算：$f(x_0+\\Delta x)\\approx f(x_0)+f'(x_0)\\Delta x$。常用近似（$|x|$ 很小）：$\\sin x\\approx x$，$\\tan x\\approx x$，$e^x\\approx 1+x$，$\\ln(1+x)\\approx x$，$(1+x)^a\\approx 1+ax$。"
          ],
          "formulas": [
            "f(x_0+\\Delta x)\\approx f(x_0)+f'(x_0)\\Delta x"
          ],
          "exampleIds": [
            "te-2-5-01"
          ],
          "source": "D2_5微分.ppt",
          "pages": "第 13–22 页",
          "tips": [
            "一阶微分形式不变性：无论 $u$ 是自变量还是中间变量，$\\mathrm{d}y=f'(u)\\mathrm{d}u$ 形式不变，这是换元积分的基础。",
            "线性近似公式 $f(x_0+\\Delta x)\\approx f(x_0)+f'(x_0)\\Delta x$。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-2-5-01",
          "sectionId": "tj-2-5",
          "label": "例 1",
          "problem": "利用微分计算 $\\sqrt{1.02}$ 的近似值。",
          "solution": [
            "取 $f(x)=\\sqrt{x}$，$x_0=1$，$\\Delta x=0.02$。$f(1)=1$，$f'(x)=\\frac{1}{2\\sqrt{x}}$，$f'(1)=\\frac{1}{2}$。",
            "$\\sqrt{1.02}\\approx f(1)+f'(1)\\cdot 0.02=1+\\frac{1}{2}\\times 0.02=1.01$。"
          ],
          "answer": "$\\sqrt{1.02}\\approx 1.01$。",
          "source": "D2_5微分.ppt",
          "pages": "第 18–20 页"
        }
      ]
    }
  ]
}
