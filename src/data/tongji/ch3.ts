import type { CourseChapter } from '../types'

export const ch3: CourseChapter = {
  "id": "tj-ch3",
  "number": 3,
  "title": "微分中值定理与导数的应用",
  "subtitle": "用导数研究函数：中值定理搭桥，洛必达与泰勒算极限，导数刻画性态",
  "sections": [
    {
      "id": "tj-3-1",
      "chapterId": "tj-ch3",
      "number": "3.1",
      "title": "微分中值定理",
      "intro": "罗尔定理、拉格朗日中值定理、柯西中值定理及其关系，中值定理的初步应用。",
      "sources": [
        "D3_1中值定理.ppt"
      ],
      "cards": [
        {
          "id": "tc-3-1-01",
          "sectionId": "tj-3-1",
          "kind": "theorem",
          "title": "罗尔定理",
          "brief": "闭区间连续、开区间可导、端点值相等，则区间内至少有一点导数为零。",
          "body": [
            "若 $f$ 满足：(1) 在 $[a,b]$ 上连续；(2) 在 $(a,b)$ 内可导；(3) $f(a)=f(b)$，则存在 $\\xi\\in(a,b)$ 使 $f'(\\xi)=0$。",
            "几何意义：满足条件的曲线上至少有一条水平切线。",
            "三个条件缺一不可，是证明「导数零点存在」的基本工具。"
          ],
          "formulas": [
            "f(a)=f(b),\\ f\\in C[a,b]\\cap D(a,b)\\ \\Rightarrow\\ \\exists\\xi\\in(a,b):\\ f'(\\xi)=0"
          ],
          "source": "D3_1中值定理.ppt",
          "pages": "第 1–10 页",
          "tips": [
            "罗尔定理三条件缺一不可：$[a,b]$ 连续、$(a,b)$ 可导、$f(a)=f(b)$；结论是存在 $\\xi\\in(a,b)$ 使 $f'(\\xi)=0$。"
          ],
          "figure": {
            "src": "/figures/rolle.svg",
            "caption": "罗尔定理：$f$ 在 $[a,b]$ 连续、$(a,b)$ 可导且 $f(a)=f(b)$，则存在 $\\xi$ 使 $f'(\\xi)=0$（水平切线）。"
          },
          "exampleIds": [
            "te-3-1-01"
          ]
        },
        {
          "id": "tc-3-1-02",
          "sectionId": "tj-3-1",
          "kind": "theorem",
          "title": "拉格朗日中值定理",
          "brief": "闭区间连续、开区间可导，则存在一点使瞬时变化率等于平均变化率：$f'(\\xi)=\\frac{f(b)-f(a)}{b-a}$。",
          "body": [
            "若 $f$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可导，则存在 $\\xi\\in(a,b)$ 使 $f(b)-f(a)=f'(\\xi)(b-a)$。",
            "几何意义：曲线上至少有一点的切线平行于两端点连线。它是罗尔定理的推广（去掉端点相等条件）。",
            "推论：若 $f$ 在区间内导数恒为零，则 $f$ 为常数。这是用导数证明恒等式与不等式的核心工具。"
          ],
          "formulas": [
            "f(b)-f(a)=f'(\\xi)(b-a),\\quad \\xi\\in(a,b)"
          ],
          "exampleIds": [
            "te-3-1-01"
          ],
          "source": "D3_1中值定理.ppt",
          "pages": "第 11–20 页",
          "tips": [
            "有限增量公式 $\\Delta y=f'(\\xi)\\Delta x$ 用某点导数控制整体增量，是证明不等式的利器。"
          ],
          "figure": {
            "src": "/figures/lagrange.svg",
            "caption": "拉格朗日中值定理：存在 $\\xi\\in(a,b)$ 使 $f'(\\xi)=\\frac{f(b)-f(a)}{b-a}$，即切线平行于弦 $AB$。"
          }
        },
        {
          "id": "tc-3-1-03",
          "sectionId": "tj-3-1",
          "kind": "theorem",
          "title": "柯西中值定理",
          "brief": "两个函数增量之比等于某点导数之比：$\\frac{f(b)-f(a)}{g(b)-g(a)}=\\frac{f'(\\xi)}{g'(\\xi)}$，是洛必达法则的依据。",
          "body": [
            "若 $f,g$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可导，且 $g'(x)\\neq 0$，则存在 $\\xi\\in(a,b)$ 使 $\\frac{f(b)-f(a)}{g(b)-g(a)}=\\frac{f'(\\xi)}{g'(\\xi)}$。",
            "取 $g(x)=x$ 即退化为拉格朗日中值定理；罗尔、拉格朗日、柯西三者层层推广。",
            "柯西中值定理是证明洛必达法则的关键工具。"
          ],
          "formulas": [
            "\\frac{f(b)-f(a)}{g(b)-g(a)}=\\frac{f'(\\xi)}{g'(\\xi)},\\quad \\xi\\in(a,b)"
          ],
          "source": "D3_1中值定理.ppt",
          "pages": "第 21–28 页",
          "tips": [
            "柯西中值定理是洛必达法则的理论基础；要求 $g'(x)\\ne0$，从而 $g(b)\\ne g(a)$。"
          ],
          "exampleIds": [
            "te-3-1-01"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-3-1-01",
          "sectionId": "tj-3-1",
          "label": "例 1",
          "problem": "验证 $f(x)=x^2$ 在 $[1,3]$ 上满足拉格朗日中值定理，并求出 $\\xi$。",
          "solution": [
            "$f(x)=x^2$ 在 $[1,3]$ 连续、在 $(1,3)$ 可导，满足条件。",
            "平均变化率 $\\frac{f(3)-f(1)}{3-1}=\\frac{9-1}{2}=4$。",
            "令 $f'(\\xi)=2\\xi=4$，得 $\\xi=2\\in(1,3)$。"
          ],
          "answer": "$\\xi=2$。",
          "source": "D3_1中值定理.ppt",
          "pages": "第 14–17 页"
        }
      ]
    },
    {
      "id": "tj-3-2",
      "chapterId": "tj-ch3",
      "number": "3.2",
      "title": "洛必达法则",
      "intro": "$\\frac{0}{0}$ 型与 $\\frac{\\infty}{\\infty}$ 型未定式的洛必达法则，其他未定式（$0\\cdot\\infty$、$\\infty-\\infty$、$1^\\infty$、$0^0$、$\\infty^0$）的转化。",
      "sources": [
        "D3_2洛必塔.ppt"
      ],
      "cards": [
        {
          "id": "tc-3-2-01",
          "sectionId": "tj-3-2",
          "kind": "theorem",
          "title": "洛必达法则",
          "brief": "对 $\\frac{0}{0}$ 或 $\\frac{\\infty}{\\infty}$ 型，分子分母分别求导后再求极限：$\\lim\\frac{f}{g}=\\lim\\frac{f'}{g'}$（后者存在或为无穷）。",
          "body": [
            "设 $f,g$ 在 $x_0$ 的某去心邻域内可导、$g'(x)\\neq 0$，且 $\\lim f(x)=\\lim g(x)=0$（或同为 $\\infty$），若 $\\lim\\frac{f'(x)}{g'(x)}$ 存在（或为 $\\infty$），则 $\\lim\\frac{f(x)}{g(x)}=\\lim\\frac{f'(x)}{g'(x)}$。",
            "法则对 $x\\to x_0$、$x\\to\\infty$ 等过程都成立；可连续使用，但每次使用前都要确认仍是未定式。",
            "注意：不是未定式不能用；若 $\\lim\\frac{f'}{g'}$ 不存在（振荡），不能断言原极限不存在，需改用其他方法。"
          ],
          "formulas": [
            "\\lim\\frac{f(x)}{g(x)}=\\lim\\frac{f'(x)}{g'(x)}\\quad\\left(\\frac{0}{0}\\text{ 或 }\\frac{\\infty}{\\infty}\\text{ 型}\\right)"
          ],
          "tips": [
            "$\\lim_{x\\to\\infty}\\frac{x+\\sin x}{x}$ 是 $\\frac{\\infty}{\\infty}$ 型，但求导后 $\\frac{1+\\cos x}{1}$ 振荡无极限，洛必达失效；原式 $=1+\\frac{\\sin x}{x}\\to 1$。",
            "洛必达是分子分母分别求导（不是商的导数！）；须验证为 $\\frac{0}{0}$ 或 $\\frac{\\infty}{\\infty}$ 型且导数比的极限存在（或为无穷）。",
            "$\\lim_{x\\to0}\\frac{\\sin x}{x}$ 不宜用洛必达——会循环论证（需先知 $(\\sin x)'=\\cos x$）。"
          ],
          "exampleIds": [
            "te-3-2-01"
          ],
          "source": "D3_2洛必塔.ppt",
          "pages": "第 1–12 页"
        },
        {
          "id": "tc-3-2-02",
          "sectionId": "tj-3-2",
          "kind": "method",
          "title": "其他未定式的转化",
          "brief": "$0\\cdot\\infty$ 取倒数化商，$\\infty-\\infty$ 通分化商，$1^\\infty$、$0^0$、$\\infty^0$ 取对数化 $0\\cdot\\infty$。",
          "body": [
            "$0\\cdot\\infty$ 型：把其中一个因子取倒数放到分母，化为 $\\frac{0}{0}$ 或 $\\frac{\\infty}{\\infty}$。",
            "$\\infty-\\infty$ 型：通分（或有理化）化为商。",
            "幂指型 $1^\\infty$、$0^0$、$\\infty^0$：令 $y=u^v$，取对数 $\\ln y=v\\ln u$ 化为 $0\\cdot\\infty$，求出 $\\lim\\ln y$ 后再取指数。"
          ],
          "formulas": [
            "u^v=e^{v\\ln u}\\quad(\\text{幂指型取对数转化})"
          ],
          "exampleIds": [
            "te-3-2-02"
          ],
          "source": "D3_2洛必塔.ppt",
          "pages": "第 13–19 页",
          "tips": [
            "$0\\cdot\\infty$、$\\infty-\\infty$、$0^0$、$1^\\infty$、$\\infty^0$ 都要先化为 $\\frac{0}{0}$ 或 $\\frac{\\infty}{\\infty}$；幂指型取对数化乘积。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-3-2-01",
          "sectionId": "tj-3-2",
          "label": "例 1",
          "problem": "求 $\\lim_{x\\to 0}\\frac{e^x-1-x}{x^2}$。",
          "solution": [
            "属 $\\frac{0}{0}$ 型，用洛必达法则：原式 $=\\lim_{x\\to 0}\\frac{e^x-1}{2x}$。",
            "仍是 $\\frac{0}{0}$ 型，再用一次：$=\\lim_{x\\to 0}\\frac{e^x}{2}=\\frac{1}{2}$。"
          ],
          "answer": "$\\frac{1}{2}$。",
          "source": "D3_2洛必塔.ppt",
          "pages": "第 6–8 页"
        },
        {
          "id": "te-3-2-02",
          "sectionId": "tj-3-2",
          "label": "例 2",
          "problem": "求 $\\lim_{x\\to 0^+}x^x$（$0^0$ 型）。",
          "solution": [
            "令 $y=x^x$，取对数 $\\ln y=x\\ln x$，属 $0\\cdot\\infty$ 型。",
            "化为 $\\frac{\\infty}{\\infty}$：$\\lim_{x\\to 0^+}x\\ln x=\\lim_{x\\to 0^+}\\frac{\\ln x}{1/x}=\\lim_{x\\to 0^+}\\frac{1/x}{-1/x^2}=\\lim_{x\\to 0^+}(-x)=0$。",
            "故 $\\lim\\ln y=0$，原式 $=e^0=1$。"
          ],
          "answer": "$1$。",
          "source": "D3_2洛必塔.ppt",
          "pages": "第 15–17 页"
        }
      ]
    },
    {
      "id": "tj-3-3",
      "chapterId": "tj-ch3",
      "number": "3.3",
      "title": "泰勒公式",
      "intro": "泰勒中值定理、带拉格朗日余项与佩亚诺余项的泰勒公式、麦克劳林公式、常用展开式及其应用。",
      "sources": [
        "D3_3泰勒.ppt"
      ],
      "cards": [
        {
          "id": "tc-3-3-01",
          "sectionId": "tj-3-3",
          "kind": "theorem",
          "title": "泰勒中值定理",
          "brief": "用多项式逼近函数，误差由高阶导数控制：$f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+R_n(x)$。",
          "body": [
            "若 $f$ 在含 $x_0$ 的区间内有直到 $n+1$ 阶导数，则 $f(x)=f(x_0)+f'(x_0)(x-x_0)+\\cdots+\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n+R_n(x)$。",
            "拉格朗日余项：$R_n(x)=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-x_0)^{n+1}$，$\\xi$ 介于 $x_0$ 与 $x$ 之间，可用于误差估计。",
            "佩亚诺余项：$R_n(x)=o((x-x_0)^n)$，用于定性讨论（如求极限）。$n=0$ 时即拉格朗日中值定理。"
          ],
          "formulas": [
            "f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-x_0)^{n+1}"
          ],
          "source": "D3_3泰勒.ppt",
          "pages": "第 1–12 页",
          "tips": [
            "泰勒多项式是函数在一点的最佳多项式逼近：拉格朗日余项给出误差界，佩亚诺余项用于求极限。"
          ],
          "figure": {
            "src": "/figures/taylor.svg",
            "caption": "泰勒公式用多项式逼近函数：$f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+R_n(x)$，图中为 $\\sin x$ 的麦克劳林逼近。"
          },
          "exampleIds": [
            "te-3-3-01"
          ]
        },
        {
          "id": "tc-3-3-02",
          "sectionId": "tj-3-3",
          "kind": "formula",
          "title": "常用麦克劳林展开式",
          "brief": "$x_0=0$ 的泰勒公式称麦克劳林公式；$e^x$、$\\sin x$、$\\cos x$、$\\ln(1+x)$、$(1+x)^a$ 的展开要熟记。",
          "body": [
            "$e^x=1+x+\\frac{x^2}{2!}+\\cdots+\\frac{x^n}{n!}+o(x^n)$。",
            "$\\sin x=x-\\frac{x^3}{3!}+\\frac{x^5}{5!}-\\cdots$；$\\cos x=1-\\frac{x^2}{2!}+\\frac{x^4}{4!}-\\cdots$。",
            "$\\ln(1+x)=x-\\frac{x^2}{2}+\\frac{x^3}{3}-\\cdots$；$(1+x)^a=1+ax+\\frac{a(a-1)}{2!}x^2+\\cdots$。用泰勒展开求极限往往比洛必达更简洁。"
          ],
          "formulas": [
            "e^x=\\sum_{k=0}^{n}\\frac{x^k}{k!}+o(x^n),\\qquad \\sin x=x-\\frac{x^3}{6}+o(x^3)"
          ],
          "exampleIds": [
            "te-3-3-01"
          ],
          "source": "D3_3泰勒.ppt",
          "pages": "第 13–24 页",
          "tips": [
            "求 $\\frac{0}{0}$ 极限时展开到分子分母第一个非零项即可——阶数不够得不出结果，过多浪费时间。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-3-3-01",
          "sectionId": "tj-3-3",
          "label": "例 1",
          "problem": "用泰勒公式求 $\\lim_{x\\to 0}\\frac{e^x-1-x}{x^2}$。",
          "solution": [
            "展开 $e^x=1+x+\\frac{x^2}{2}+o(x^2)$。",
            "分子 $e^x-1-x=\\frac{x^2}{2}+o(x^2)$。",
            "原式 $=\\lim_{x\\to 0}\\frac{\\frac{x^2}{2}+o(x^2)}{x^2}=\\frac{1}{2}$。"
          ],
          "answer": "$\\frac{1}{2}$。",
          "source": "D3_3泰勒.ppt",
          "pages": "第 18–21 页"
        }
      ]
    },
    {
      "id": "tj-3-4",
      "chapterId": "tj-ch3",
      "number": "3.4",
      "title": "函数单调性与曲线的凹凸性",
      "intro": "用一阶导数判定单调性、用二阶导数判定凹凸性与拐点。",
      "sources": [
        "D3_4单调性.ppt"
      ],
      "cards": [
        {
          "id": "tc-3-4-01",
          "sectionId": "tj-3-4",
          "kind": "theorem",
          "title": "单调性的判定",
          "brief": "区间内 $f'(x)>0$ 则单调增，$f'(x)<0$ 则单调减。",
          "body": [
            "设 $f$ 在 $[a,b]$ 连续、在 $(a,b)$ 可导。若在 $(a,b)$ 内 $f'(x)>0$，则 $f$ 在 $[a,b]$ 上单调增；若 $f'(x)<0$ 则单调减。",
            "判定步骤：求 $f'(x)$，找出驻点（$f'=0$）与不可导点，用它们划分区间，逐段判断 $f'$ 符号。",
            "个别点导数为零不影响整体单调性（如 $x^3$ 在 $x=0$ 处 $f'=0$ 但整体单调增）。"
          ],
          "formulas": [
            "f'(x)>0\\Rightarrow f\\text{ 单调增};\\qquad f'(x)<0\\Rightarrow f\\text{ 单调减}"
          ],
          "source": "D3_4单调性.ppt",
          "pages": "第 1–10 页",
          "tips": [
            "$f'(x)>0$ 单调增、$f'(x)<0$ 单调减；区间内个别点导数为零不影响整体单调性。"
          ],
          "exampleIds": [
            "te-3-4-01"
          ]
        },
        {
          "id": "tc-3-4-02",
          "sectionId": "tj-3-4",
          "kind": "theorem",
          "title": "凹凸性与拐点",
          "brief": "同济约定：$f''(x)>0$ 曲线为凹（开口向上），$f''(x)<0$ 为凸；凹凸分界点称拐点。",
          "body": [
            "设 $f$ 在区间 $I$ 连续。若 $f''(x)>0$，曲线弧位于切线上方，称为凹的（开口向上）；若 $f''(x)<0$，曲线弧位于切线下方，称为凸的。",
            "拐点是连续曲线凹凸弧的分界点，求法：找 $f''(x)=0$ 或 $f''$ 不存在的点，检验两侧 $f''$ 是否异号。",
            "不同教材对「凹」「凸」的命名可能相反，判断时以 $f''$ 的符号与开口方向为准。"
          ],
          "formulas": [
            "f''(x)>0\\Rightarrow\\text{凹（开口向上）};\\qquad f''(x)<0\\Rightarrow\\text{凸}"
          ],
          "tips": [
            "拐点要写成曲线上的点 $(x_0,f(x_0))$，而不是只写横坐标 $x_0$。",
            "拐点是连续曲线凹凸性改变的分界点。若二阶导数在点的两侧存在且异号，可据此判定。仅有 $f''(x_0)=0$ 不能判定。"
          ],
          "exampleIds": [
            "te-3-4-01"
          ],
          "source": "D3_4单调性.ppt",
          "pages": "第 11–22 页",
          "figure": {
            "src": "/figures/convex.svg",
            "caption": "凹凸性：$f''>0$ 曲线凹（弦在弧上方），$f''<0$ 曲线凸；拐点处凹凸性发生改变。"
          }
        }
      ],
      "examples": [
        {
          "id": "te-3-4-01",
          "sectionId": "tj-3-4",
          "label": "例 1",
          "problem": "求曲线 $y=x^3$ 的凹凸区间与拐点。",
          "solution": [
            "$y'=3x^2$，$y''=6x$。",
            "当 $x<0$ 时 $y''<0$，曲线为凸；当 $x>0$ 时 $y''>0$，曲线为凹。",
            "$x=0$ 两侧 $y''$ 异号，且 $y(0)=0$，故拐点为 $(0,0)$。"
          ],
          "answer": "凸区间 $(-\\infty,0)$，凹区间 $(0,+\\infty)$，拐点 $(0,0)$。",
          "source": "D3_4单调性.ppt",
          "pages": "第 16–19 页"
        }
      ]
    },
    {
      "id": "tj-3-5",
      "chapterId": "tj-ch3",
      "number": "3.5",
      "title": "函数的极值与最大值最小值",
      "intro": "极值的定义与必要条件、第一充分条件与第二充分条件、闭区间上最值的求法、实际应用问题。",
      "sources": [
        "D3_5极值与最值.ppt"
      ],
      "cards": [
        {
          "id": "tc-3-5-01",
          "sectionId": "tj-3-5",
          "kind": "theorem",
          "title": "极值的判定",
          "brief": "可导极值点必为驻点；第一充分条件看 $f'$ 变号，第二充分条件看 $f''$ 符号。",
          "body": [
            "必要条件：若 $f$ 在 $x_0$ 可导且取极值，则 $f'(x_0)=0$（驻点）。极值点只可能是驻点或不可导点。",
            "第一充分条件：$f'$ 在 $x_0$ 左侧正、右侧负则极大；左负右正则极小；不变号则非极值。",
            "第二充分条件：$f'(x_0)=0$ 且 $f''(x_0)\\neq 0$，$f''(x_0)<0$ 为极大，$f''(x_0)>0$ 为极小。"
          ],
          "formulas": [
            "f'(x_0)=0,\\ f''(x_0)<0\\Rightarrow\\text{极大};\\qquad f''(x_0)>0\\Rightarrow\\text{极小}"
          ],
          "exampleIds": [
            "te-3-5-01"
          ],
          "source": "D3_5极值与最值.ppt",
          "pages": "第 1–14 页",
          "tips": [
            "仅 $f'(x_0)=0$ 不能断定极值（反例 $y=x^3$ 在 $x=0$）；需一阶导变号或二阶导非零判别。"
          ]
        },
        {
          "id": "tc-3-5-02",
          "sectionId": "tj-3-5",
          "kind": "method",
          "title": "闭区间上最值的求法",
          "brief": "比较所有驻点、不可导点与端点的函数值，最大者为最大值、最小者为最小值。",
          "body": [
            "求 $f$ 在 $[a,b]$ 上的最值：求出 $(a,b)$ 内全部驻点与不可导点，计算这些点及端点 $a,b$ 的函数值，比较大小即得最值。",
            "若 $f$ 在区间内只有一个极值点且为极大（小）值，则它就是最大（小）值（实际问题常用）。",
            "应用题步骤：建立目标函数、确定定义域、求导找驻点、判断最值。"
          ],
          "source": "D3_5极值与最值.ppt",
          "pages": "第 15–24 页",
          "tips": [
            "极值是局部概念、最值是全局概念；闭区间最值可能在端点取到，须比较驻点、不可导点与端点的函数值。"
          ],
          "exampleIds": [
            "te-3-5-01"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-3-5-01",
          "sectionId": "tj-3-5",
          "label": "例 1",
          "problem": "求 $f(x)=x^3-3x$ 的极值。",
          "solution": [
            "$f'(x)=3x^2-3=3(x-1)(x+1)$，驻点 $x=\\pm 1$。",
            "$f''(x)=6x$。$f''(-1)=-6<0$，故 $x=-1$ 为极大值点，极大值 $f(-1)=2$。",
            "$f''(1)=6>0$，故 $x=1$ 为极小值点，极小值 $f(1)=-2$。"
          ],
          "answer": "极大值 $f(-1)=2$，极小值 $f(1)=-2$。",
          "source": "D3_5极值与最值.ppt",
          "pages": "第 8–11 页"
        }
      ]
    },
    {
      "id": "tj-3-6",
      "chapterId": "tj-ch3",
      "number": "3.6",
      "title": "函数图形的描绘",
      "intro": "渐近线（水平、铅直、斜）的求法、函数作图的一般步骤。",
      "sources": [
        "D3_6图形.ppt"
      ],
      "cards": [
        {
          "id": "tc-3-6-01",
          "sectionId": "tj-3-6",
          "kind": "method",
          "title": "渐近线的求法",
          "brief": "水平看 $x\\to\\infty$ 的极限，铅直看使函数趋于无穷的有限点，斜渐近线用 $k=\\lim\\frac{f}{x}$、$b=\\lim(f-kx)$。",
          "body": [
            "水平渐近线：若 $\\lim_{x\\to\\infty}f(x)=A$，则 $y=A$ 为水平渐近线。",
            "铅直渐近线：若 $\\lim_{x\\to x_0}f(x)=\\infty$，则 $x=x_0$ 为铅直渐近线（常在无定义点处寻找）。",
            "斜渐近线：若 $k=\\lim_{x\\to\\infty}\\frac{f(x)}{x}$、$b=\\lim_{x\\to\\infty}[f(x)-kx]$ 都存在，则 $y=kx+b$ 为斜渐近线。"
          ],
          "formulas": [
            "k=\\lim_{x\\to\\infty}\\frac{f(x)}{x},\\qquad b=\\lim_{x\\to\\infty}[f(x)-kx]"
          ],
          "source": "D3_6图形.ppt",
          "pages": "第 1–10 页",
          "exampleIds": [
            "te-3-6-01"
          ]
        },
        {
          "id": "tc-3-6-02",
          "sectionId": "tj-3-6",
          "kind": "method",
          "title": "函数作图的一般步骤",
          "brief": "定定义域与对称性 → 求 $f',f''$ 找关键点 → 列表判单调凹凸极值拐点 → 求渐近线 → 描点连线。",
          "body": [
            "确定定义域，讨论奇偶性、周期性以简化作图。",
            "求 $f'(x)$、$f''(x)$，找出驻点、$f''=0$ 的点与不可导点，用它们划分区间。",
            "列表确定各区间单调性、凹凸性、极值与拐点；求出渐近线；补充若干特殊点后光滑连线。"
          ],
          "exampleIds": [
            "te-3-6-01"
          ],
          "source": "D3_6图形.ppt",
          "pages": "第 11–20 页",
          "tips": [
            "作图流程：定义域→奇偶/周期→一阶导定单调极值→二阶导定凹凸拐点→渐近线→描点作图。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-3-6-01",
          "sectionId": "tj-3-6",
          "label": "例 1",
          "problem": "求曲线 $y=\\frac{x^2}{x-1}$ 的渐近线。",
          "solution": [
            "铅直：$\\lim_{x\\to 1}\\frac{x^2}{x-1}=\\infty$，故 $x=1$ 为铅直渐近线。",
            "斜：$k=\\lim_{x\\to\\infty}\\frac{x^2}{x(x-1)}=1$，$b=\\lim_{x\\to\\infty}\\left(\\frac{x^2}{x-1}-x\\right)=\\lim_{x\\to\\infty}\\frac{x}{x-1}=1$。",
            "故斜渐近线为 $y=x+1$；无水平渐近线。"
          ],
          "answer": "铅直渐近线 $x=1$，斜渐近线 $y=x+1$。",
          "source": "D3_6图形.ppt",
          "pages": "第 6–9 页"
        }
      ]
    },
    {
      "id": "tj-3-7",
      "chapterId": "tj-ch3",
      "number": "3.7",
      "title": "曲率",
      "intro": "弧微分、曲率与曲率半径的定义与计算、曲率圆。",
      "sources": [
        "D3_7曲率.ppt"
      ],
      "cards": [
        {
          "id": "tc-3-7-01",
          "sectionId": "tj-3-7",
          "kind": "formula",
          "title": "曲率与曲率半径",
          "brief": "曲率刻画曲线弯曲程度：$K=\\frac{|y''|}{(1+y'^2)^{3/2}}$，曲率半径 $\\rho=\\frac{1}{K}$。",
          "body": [
            "弧微分：$ds=\\sqrt{1+y'^2}\\,dx$。",
            "曲率定义：$K=\\left|\\frac{d\\alpha}{ds}\\right|$，即切线转角对弧长的变化率。直角坐标下 $K=\\frac{|y''|}{(1+y'^2)^{3/2}}$。",
            "曲率半径 $\\rho=\\frac{1}{K}$。直线的曲率为 0；半径为 $R$ 的圆曲率处处为 $\\frac{1}{R}$。曲率圆（密切圆）在该点与曲线有相同切线与曲率。"
          ],
          "formulas": [
            "K=\\frac{|y''|}{(1+y'^2)^{3/2}},\\qquad \\rho=\\frac{1}{K}=\\frac{(1+y'^2)^{3/2}}{|y''|}"
          ],
          "exampleIds": [
            "te-3-7-01"
          ],
          "source": "D3_7曲率.ppt",
          "pages": "第 1–14 页",
          "tips": [
            "曲率 $K=\\frac{|y''|}{(1+y'^2)^{3/2}}$，曲率半径 $\\rho=\\frac{1}{K}$；直线曲率为 $0$，圆的曲率恒为半径的倒数。"
          ],
          "figure": {
            "src": "/figures/curvature.svg",
            "caption": "曲率 $K=\\frac{|y''|}{(1+y'^2)^{3/2}}$ 刻画弯曲程度，曲率半径 $R=1/K$，曲率圆与曲线在该点二阶密接。"
          }
        }
      ],
      "examples": [
        {
          "id": "te-3-7-01",
          "sectionId": "tj-3-7",
          "label": "例 1",
          "problem": "求抛物线 $y=x^2$ 在点 $(0,0)$ 处的曲率与曲率半径。",
          "solution": [
            "$y'=2x$，$y''=2$。在 $x=0$ 处 $y'=0$，$y''=2$。",
            "$K=\\frac{|2|}{(1+0)^{3/2}}=2$。",
            "曲率半径 $\\rho=\\frac{1}{K}=\\frac{1}{2}$。"
          ],
          "answer": "$K=2$，$\\rho=\\frac{1}{2}$。",
          "source": "D3_7曲率.ppt",
          "pages": "第 10–13 页"
        }
      ]
    },
    {
      "id": "tj-3-8",
      "chapterId": "tj-ch3",
      "number": "3.8",
      "title": "方程的近似解",
      "intro": "二分法与切线法（牛顿法）求方程近似根。",
      "sources": [
        "D3_8方程近似解.ppt"
      ],
      "cards": [
        {
          "id": "tc-3-8-01",
          "sectionId": "tj-3-8",
          "kind": "method",
          "title": "二分法与切线法",
          "brief": "二分法用零点定理不断缩半含根区间；切线法用迭代 $x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}$ 快速逼近根。",
          "body": [
            "二分法：在 $f(a)f(b)<0$ 的区间上取中点 $c$，判断 $f(c)$ 符号，保留含根的半区间，反复进行直到区间长度小于精度要求。",
            "切线法（牛顿法）：从初值 $x_0$ 出发，用切线与 $x$ 轴交点作为下一次近似，$x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}$。",
            "切线法收敛快（平方收敛），但要求初值靠近根且 $f'$ 不为零；二分法稳健但收敛慢。"
          ],
          "formulas": [
            "x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}"
          ],
          "exampleIds": [
            "te-3-8-01"
          ],
          "source": "D3_8方程近似解.ppt",
          "pages": "第 1–12 页"
        }
      ],
      "examples": [
        {
          "id": "te-3-8-01",
          "sectionId": "tj-3-8",
          "label": "例 1",
          "problem": "用切线法求方程 $x^2-2=0$ 的正根，取初值 $x_0=1$，迭代一次。",
          "solution": [
            "$f(x)=x^2-2$，$f'(x)=2x$。迭代公式 $x_{n+1}=x_n-\\frac{x_n^2-2}{2x_n}=\\frac{1}{2}\\left(x_n+\\frac{2}{x_n}\\right)$。",
            "$x_1=\\frac{1}{2}\\left(1+\\frac{2}{1}\\right)=1.5$。",
            "再迭代 $x_2=\\frac{1}{2}\\left(1.5+\\frac{2}{1.5}\\right)\\approx 1.4167$，迅速逼近 $\\sqrt{2}\\approx 1.4142$。"
          ],
          "answer": "$x_1=1.5$（继续迭代收敛于 $\\sqrt{2}$）。",
          "source": "D3_8方程近似解.ppt",
          "pages": "第 6–10 页"
        }
      ]
    }
  ]
}
