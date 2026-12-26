import type { CourseChapter } from '../types'

export const ch5: CourseChapter = {
  "id": "tj-ch5",
  "number": 5,
  "title": "定积分",
  "subtitle": "和式的极限：定积分概念、微积分基本公式与反常积分",
  "sections": [
    {
      "id": "tj-5-1",
      "chapterId": "tj-ch5",
      "number": "5.1",
      "title": "定积分的概念与性质",
      "intro": "定积分的定义（黎曼和的极限）、几何意义、可积条件、定积分的基本性质与估值定理、积分中值定理。",
      "sources": [
        "D5_1定积分.ppt"
      ],
      "cards": [
        {
          "id": "tc-5-1-01",
          "sectionId": "tj-5-1",
          "kind": "definition",
          "title": "定积分的定义",
          "brief": "定积分是黎曼和的极限：$\\int_a^b f(x)\\,dx=\\lim_{\\lambda\\to 0}\\sum_{i=1}^{n}f(\\xi_i)\\Delta x_i$，与分割、取点方式无关。",
          "body": [
            "在 $[a,b]$ 中插入分点分成 $n$ 个小区间，任取 $\\xi_i$，作和 $\\sum f(\\xi_i)\\Delta x_i$。记 $\\lambda=\\max\\Delta x_i$，若 $\\lambda\\to 0$ 时该和的极限存在且与分割、取点无关，则称 $f$ 在 $[a,b]$ 可积，极限值为定积分 $\\int_a^b f(x)\\,dx$。",
            "几何意义：$f(x)\\ge 0$ 时定积分等于曲边梯形面积；一般情形是 $x$ 轴上、下方面积的代数和。",
            "可积条件：闭区间上的连续函数必可积；有界且只有有限个间断点的函数也可积。"
          ],
          "formulas": [
            "\\int_a^b f(x)\\,dx=\\lim_{\\lambda\\to 0}\\sum_{i=1}^{n}f(\\xi_i)\\Delta x_i"
          ],
          "source": "D5_1定积分.ppt",
          "pages": "第 1–14 页",
          "tips": [
            "定积分四步：分割→近似→求和→取极限；几何意义是有向面积（$f(x)<0$ 部分为负）。"
          ],
          "figure": {
            "src": "/figures/riemann.svg",
            "caption": "定积分是黎曼和的极限：$\\int_a^b f(x)\\,dx=\\lim_{\\lambda\\to 0}\\sum f(\\xi_i)\\Delta x_i$，几何上为曲边梯形面积。"
          },
          "exampleIds": [
            "ex-tj-5-1-1"
          ]
        },
        {
          "id": "tc-5-1-02",
          "sectionId": "tj-5-1",
          "kind": "theorem",
          "title": "定积分的性质与积分中值定理",
          "brief": "线性、区间可加、保号与估值；积分中值定理给出连续函数在区间上的平均值。",
          "body": [
            "线性：$\\int_a^b[k_1f+k_2g]=k_1\\int_a^b f+k_2\\int_a^b g$；区间可加：$\\int_a^b=\\int_a^c+\\int_c^b$；$\\int_a^b f=-\\int_b^a f$，$\\int_a^a f=0$。",
            "保号性：$f\\ge 0$ 则 $\\int_a^b f\\ge 0$；估值：若 $m\\le f\\le M$，则 $m(b-a)\\le\\int_a^b f\\le M(b-a)$。",
            "积分中值定理：$f$ 在 $[a,b]$ 连续，则存在 $\\xi\\in[a,b]$ 使 $\\int_a^b f(x)\\,dx=f(\\xi)(b-a)$，$f(\\xi)$ 即函数在区间上的平均值。"
          ],
          "formulas": [
            "\\int_a^b f(x)\\,dx=f(\\xi)(b-a),\\quad \\xi\\in[a,b]"
          ],
          "source": "D5_1定积分.ppt",
          "pages": "第 15–26 页",
          "tips": [
            "对称区间先判奇偶：偶函数 $\\int_{-a}^{a}f=2\\int_0^a f$，奇函数 $\\int_{-a}^{a}f=0$，可大幅简化。"
          ],
          "exampleIds": [
            "ex-tj-5-1-2"
          ]
        }
      ],
      "examples": [
        {
          "id": "ex-tj-5-1-1",
          "sectionId": "tj-5-1",
          "label": "例 1",
          "problem": "利用定积分的几何意义求 $\\int_0^1 \\sqrt{1-x^2}\\,dx$。",
          "solution": [
            "$y=\\sqrt{1-x^2}$ 在 $[0,1]$ 上是单位圆 $x^2+y^2=1$ 在第一象限的四分之一圆弧。",
            "定积分等于该曲边梯形面积，即单位圆面积的四分之一：$\\frac{1}{4}\\pi\\cdot 1^2=\\frac{\\pi}{4}$。"
          ],
          "answer": "$\\int_0^1\\sqrt{1-x^2}\\,dx=\\frac{\\pi}{4}$。",
          "source": "D5_1定积分.ppt"
        },
        {
          "id": "ex-tj-5-1-2",
          "sectionId": "tj-5-1",
          "label": "例 2",
          "problem": "估计 $\\int_0^1 e^{-x}\\,dx$ 的取值范围，并说明积分中值定理给出的平均值。",
          "solution": [
            "在 $[0,1]$ 上 $e^{-1}\\le e^{-x}\\le 1$，由估值定理 $e^{-1}(1-0)\\le\\int_0^1 e^{-x}dx\\le 1$。",
            "积分中值定理：存在 $\\xi\\in[0,1]$ 使 $\\int_0^1 e^{-x}dx=e^{-\\xi}$，即函数在区间上的平均值。"
          ],
          "answer": "$e^{-1}\\le\\int_0^1 e^{-x}dx\\le 1$；$e^{-x}$ 在 $[0,1]$ 上的平均值 $=\\int_0^1 e^{-x}dx=1-e^{-1}$。",
          "source": "D5_1定积分.ppt"
        }
      ]
    },
    {
      "id": "tj-5-2",
      "chapterId": "tj-ch5",
      "number": "5.2",
      "title": "微积分基本公式",
      "intro": "积分上限函数及其导数、原函数存在定理、牛顿—莱布尼茨公式。",
      "sources": [
        "D5_2牛莱公式.ppt"
      ],
      "cards": [
        {
          "id": "tc-5-2-01",
          "sectionId": "tj-5-2",
          "kind": "theorem",
          "title": "积分上限函数与原函数存在定理",
          "brief": "变上限积分 $\\Phi(x)=\\int_a^x f(t)\\,dt$ 的导数就是 $f(x)$，故连续函数必有原函数。",
          "body": [
            "设 $f$ 在 $[a,b]$ 连续，则积分上限函数 $\\Phi(x)=\\int_a^x f(t)\\,dt$ 在 $[a,b]$ 可导，且 $\\Phi'(x)=f(x)$。",
            "这就是原函数存在定理：连续函数一定存在原函数，$\\Phi(x)$ 就是它的一个原函数。",
            "复合上限求导：$\\frac{d}{dx}\\int_a^{\\varphi(x)}f(t)\\,dt=f(\\varphi(x))\\varphi'(x)$；上下限都变时 $\\frac{d}{dx}\\int_{\\psi(x)}^{\\varphi(x)}f=f(\\varphi)\\varphi'-f(\\psi)\\psi'$。"
          ],
          "formulas": [
            "\\frac{d}{dx}\\int_a^x f(t)\\,dt=f(x),\\qquad \\frac{d}{dx}\\int_a^{\\varphi(x)}f(t)\\,dt=f(\\varphi(x))\\varphi'(x)"
          ],
          "exampleIds": [
            "te-5-2-01"
          ],
          "source": "D5_2牛莱公式.ppt",
          "pages": "第 1–12 页",
          "tips": [
            "变上限积分 $\\Phi(x)=\\int_a^x f(t)\\mathrm{d}t$ 必连续，$f$ 连续时 $\\Phi'(x)=f(x)$；变限求导 $\\frac{\\mathrm{d}}{\\mathrm{d}x}\\int_{\\varphi_1(x)}^{\\varphi_2(x)}f=f(\\varphi_2)\\varphi_2'-f(\\varphi_1)\\varphi_1'$。"
          ]
        },
        {
          "id": "tc-5-2-02",
          "sectionId": "tj-5-2",
          "kind": "formula",
          "title": "牛顿—莱布尼茨公式",
          "brief": "定积分等于原函数在上下限的增量：$\\int_a^b f(x)\\,dx=F(b)-F(a)$，把求和极限转化为求原函数。",
          "body": [
            "若 $F$ 是连续函数 $f$ 在 $[a,b]$ 上的一个原函数，则 $\\int_a^b f(x)\\,dx=F(b)-F(a)=[F(x)]_a^b$。",
            "公式建立了定积分与不定积分的联系，是微积分基本定理，使定积分计算摆脱了黎曼和的极限。",
            "使用时先求被积函数的一个原函数，再代入上下限作差。"
          ],
          "formulas": [
            "\\int_a^b f(x)\\,dx=F(b)-F(a)=[F(x)]_a^b"
          ],
          "exampleIds": [
            "te-5-2-02"
          ],
          "source": "D5_2牛莱公式.ppt",
          "pages": "第 13–22 页",
          "tips": [
            "使用前提：$F$ 是 $f$ 在整个 $[a,b]$ 上的原函数；$\\int_{-1}^{1}\\frac{1}{x^2}\\mathrm{d}x$ 不能直接用 $-\\frac{1}{x}$（$x=0$ 处不连续）。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-5-2-01",
          "sectionId": "tj-5-2",
          "label": "例 1",
          "problem": "求 $\\frac{d}{dx}\\int_0^{x^2}\\sin t\\,dt$。",
          "solution": [
            "上限为 $\\varphi(x)=x^2$，由复合上限求导法则。",
            "$\\frac{d}{dx}\\int_0^{x^2}\\sin t\\,dt=\\sin(x^2)\\cdot(x^2)'=2x\\sin(x^2)$。"
          ],
          "answer": "$2x\\sin(x^2)$。",
          "source": "D5_2牛莱公式.ppt",
          "pages": "第 8–10 页"
        },
        {
          "id": "te-5-2-02",
          "sectionId": "tj-5-2",
          "label": "例 2",
          "problem": "计算 $\\int_0^1 x^2\\,dx$。",
          "solution": [
            "$x^2$ 的一个原函数为 $F(x)=\\frac{x^3}{3}$。",
            "由牛顿—莱布尼茨公式：$\\int_0^1 x^2\\,dx=\\left[\\frac{x^3}{3}\\right]_0^1=\\frac{1}{3}-0=\\frac{1}{3}$。"
          ],
          "answer": "$\\frac{1}{3}$。",
          "source": "D5_2牛莱公式.ppt",
          "pages": "第 15–17 页"
        }
      ]
    },
    {
      "id": "tj-5-3",
      "chapterId": "tj-ch5",
      "number": "5.3",
      "title": "定积分的换元法和分部积分法",
      "intro": "定积分换元法（换元必换限）、定积分分部积分法、对称区间与奇偶函数的积分性质。",
      "sources": [
        "D5_3换元分部.ppt"
      ],
      "cards": [
        {
          "id": "tc-5-3-01",
          "sectionId": "tj-5-3",
          "kind": "method",
          "title": "定积分换元法",
          "brief": "换元的同时必须更换积分上下限，求出后无需回代：$\\int_a^b f(x)\\,dx=\\int_\\alpha^\\beta f(\\psi(t))\\psi'(t)\\,dt$。",
          "body": [
            "设 $x=\\psi(t)$ 在 $[\\alpha,\\beta]$ 上单调可导，$\\psi(\\alpha)=a$、$\\psi(\\beta)=b$，则 $\\int_a^b f(x)\\,dx=\\int_\\alpha^\\beta f(\\psi(t))\\psi'(t)\\,dt$。",
            "与不定积分换元的最大区别：换元必换限，算出新限下的定积分即可，不必回代原变量。",
            "对称区间性质：$\\int_{-a}^a f=0$（$f$ 奇）；$\\int_{-a}^a f=2\\int_0^a f$（$f$ 偶）。"
          ],
          "formulas": [
            "\\int_{-a}^{a}f(x)\\,dx=\\begin{cases}0, & f\\text{ 奇}\\\\ 2\\int_0^a f(x)\\,dx, & f\\text{ 偶}\\end{cases}"
          ],
          "exampleIds": [
            "te-5-3-01"
          ],
          "source": "D5_3换元分部.ppt",
          "pages": "第 1–12 页",
          "tips": [
            "定积分换元精髓：换元同时换限，无需回代。"
          ]
        },
        {
          "id": "tc-5-3-02",
          "sectionId": "tj-5-3",
          "kind": "formula",
          "title": "定积分分部积分法",
          "brief": "$\\int_a^b u\\,dv=[uv]_a^b-\\int_a^b v\\,du$，边界项直接代入上下限。",
          "body": [
            "定积分分部积分公式：$\\int_a^b u\\,dv=[uv]_a^b-\\int_a^b v\\,du$。",
            "选取 $u,dv$ 的原则与不定积分一致（反对幂指三）。",
            "边界项 $[uv]_a^b$ 先代入上下限算出数值，再处理剩余积分。"
          ],
          "formulas": [
            "\\int_a^b u\\,dv=[uv]_a^b-\\int_a^b v\\,du"
          ],
          "exampleIds": [
            "te-5-3-02"
          ],
          "source": "D5_3换元分部.ppt",
          "pages": "第 13–20 页",
          "tips": [
            "定积分分部 $\\int_a^b u\\,\\mathrm{d}v=[uv]_a^b-\\int_a^b v\\,\\mathrm{d}u$，直接在积分限上计算。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-5-3-01",
          "sectionId": "tj-5-3",
          "label": "例 1",
          "problem": "计算 $\\int_0^1\\sqrt{1-x^2}\\,dx$。",
          "solution": [
            "令 $x=\\sin t$，$x=0$ 时 $t=0$，$x=1$ 时 $t=\\frac{\\pi}{2}$，$dx=\\cos t\\,dt$。",
            "原式 $=\\int_0^{\\pi/2}\\cos^2 t\\,dt=\\int_0^{\\pi/2}\\frac{1+\\cos 2t}{2}\\,dt=\\left[\\frac{t}{2}+\\frac{\\sin 2t}{4}\\right]_0^{\\pi/2}=\\frac{\\pi}{4}$。",
            "几何上即单位圆在第一象限的面积 $\\frac{\\pi}{4}$。"
          ],
          "answer": "$\\frac{\\pi}{4}$。",
          "source": "D5_3换元分部.ppt",
          "pages": "第 6–9 页"
        },
        {
          "id": "te-5-3-02",
          "sectionId": "tj-5-3",
          "label": "例 2",
          "problem": "计算 $\\int_0^1 x e^x\\,dx$。",
          "solution": [
            "取 $u=x$，$dv=e^x\\,dx$，则 $du=dx$，$v=e^x$。",
            "原式 $=[x e^x]_0^1-\\int_0^1 e^x\\,dx=e-[e^x]_0^1=e-(e-1)=1$。"
          ],
          "answer": "$1$。",
          "source": "D5_3换元分部.ppt",
          "pages": "第 15–17 页"
        }
      ]
    },
    {
      "id": "tj-5-4",
      "chapterId": "tj-ch5",
      "number": "5.4",
      "title": "反常积分",
      "intro": "无穷限的反常积分、无界函数的反常积分（瑕积分）的定义与计算。",
      "sources": [
        "D5_4反常积分.ppt"
      ],
      "cards": [
        {
          "id": "tc-5-4-01",
          "sectionId": "tj-5-4",
          "kind": "definition",
          "title": "两类反常积分",
          "brief": "无穷限积分用上限趋于无穷的极限定义；瑕积分在被积函数无界点（瑕点）处取极限。",
          "body": [
            "无穷限：$\\int_a^{+\\infty}f(x)\\,dx=\\lim_{b\\to+\\infty}\\int_a^b f(x)\\,dx$，极限存在则收敛，否则发散。",
            "瑕积分：若 $f$ 在 $x=a$ 附近无界（$a$ 为瑕点），$\\int_a^b f(x)\\,dx=\\lim_{\\varepsilon\\to 0^+}\\int_{a+\\varepsilon}^b f(x)\\,dx$。",
            "重要结论：$\\int_1^{+\\infty}\\frac{dx}{x^p}$ 当 $p>1$ 收敛、$p\\le 1$ 发散；$\\int_0^1\\frac{dx}{x^p}$ 当 $p<1$ 收敛、$p\\ge 1$ 发散。"
          ],
          "formulas": [
            "\\int_a^{+\\infty}f(x)\\,dx=\\lim_{b\\to+\\infty}\\int_a^b f(x)\\,dx"
          ],
          "exampleIds": [
            "te-5-4-01"
          ],
          "source": "D5_4反常积分.ppt",
          "pages": "第 1–16 页",
          "tips": [
            "区分无穷区间反常积分与无界函数（瑕积分）；都用极限定义，先求定积分再取极限。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-5-4-01",
          "sectionId": "tj-5-4",
          "label": "例 1",
          "problem": "讨论 $\\int_1^{+\\infty}\\frac{dx}{x^2}$ 的敛散性，若收敛求其值。",
          "solution": [
            "$\\int_1^{+\\infty}\\frac{dx}{x^2}=\\lim_{b\\to+\\infty}\\int_1^b x^{-2}\\,dx=\\lim_{b\\to+\\infty}\\left[-\\frac{1}{x}\\right]_1^b$。",
            "$=\\lim_{b\\to+\\infty}\\left(1-\\frac{1}{b}\\right)=1$，极限存在。",
            "故积分收敛，值为 $1$（与 $p=2>1$ 的结论一致）。"
          ],
          "answer": "收敛，值为 $1$。",
          "source": "D5_4反常积分.ppt",
          "pages": "第 8–11 页"
        }
      ]
    },
    {
      "id": "tj-5-5",
      "chapterId": "tj-ch5",
      "number": "5.5",
      "title": "反常积分的审敛法 · Γ 函数",
      "intro": "反常积分的比较审敛法与极限审敛法、Γ 函数的定义与性质。",
      "sources": [
        "D5_5反常积分审敛法.ppt"
      ],
      "cards": [
        {
          "id": "tc-5-5-01",
          "sectionId": "tj-5-5",
          "kind": "theorem",
          "title": "反常积分的审敛法",
          "brief": "比较审敛法用大小关系判敛散；极限审敛法用与 $\\frac{1}{x^p}$ 的比值极限判定。",
          "body": [
            "比较审敛法：若 $0\\le f\\le g$，则 $\\int g$ 收敛推出 $\\int f$ 收敛，$\\int f$ 发散推出 $\\int g$ 发散。",
            "极限审敛法：若 $\\lim_{x\\to+\\infty}x^p f(x)=l$，则 $p>1$ 且 $l$ 有限时收敛，$p\\le 1$ 且 $l>0$（或 $\\infty$）时发散。",
            "Γ 函数：$\\Gamma(s)=\\int_0^{+\\infty}x^{s-1}e^{-x}\\,dx$（$s>0$），满足 $\\Gamma(s+1)=s\\Gamma(s)$，$\\Gamma(n+1)=n!$，$\\Gamma(\\frac{1}{2})=\\sqrt{\\pi}$。"
          ],
          "formulas": [
            "\\Gamma(s)=\\int_0^{+\\infty}x^{s-1}e^{-x}\\,dx,\\qquad \\Gamma(s+1)=s\\,\\Gamma(s)"
          ],
          "exampleIds": [
            "te-5-5-01"
          ],
          "source": "D5_5反常积分审敛法.ppt",
          "pages": "第 1–16 页"
        }
      ],
      "examples": [
        {
          "id": "te-5-5-01",
          "sectionId": "tj-5-5",
          "label": "例 1",
          "problem": "利用 Γ 函数计算 $\\int_0^{+\\infty}x^2 e^{-x}\\,dx$。",
          "solution": [
            "对照定义 $\\Gamma(s)=\\int_0^{+\\infty}x^{s-1}e^{-x}\\,dx$，此处 $s-1=2$，即 $s=3$。",
            "原式 $=\\Gamma(3)=2!=2$。"
          ],
          "answer": "$2$。",
          "source": "D5_5反常积分审敛法.ppt",
          "pages": "第 12–15 页"
        }
      ]
    }
  ]
}
