import type { CourseChapter } from '../types'

export const ch1: CourseChapter = {
  "id": "pk-ch1",
  "number": 1,
  "title": "实数、函数、极限与连续",
  "subtitle": "从实数的完备性出发，建立函数概念，用 ε 语言刻画极限，奠定连续函数的理论基础",
  "sections": [
    {
      "id": "pk-1-1",
      "chapterId": "pk-ch1",
      "number": "1.1",
      "title": "实数",
      "intro": "有理数与无理数、实数的完备性、区间与邻域、绝对值与三角不等式。",
      "sources": [
        "main_01.pdf"
      ],
      "cards": [
        {
          "id": "pc-1-1-01",
          "sectionId": "pk-1-1",
          "kind": "definition",
          "title": "实数系与完备性",
          "brief": "有理数 $\\mathbb{Q}=\\{m/n\\mid m,n\\in\\mathbb{Z},n>0,(m,n)=1\\}$；实数 $\\mathbb{R}$ 是完备的有序数域。",
          "body": [
            "有理数是可以写成两个整数之比的数；不能写成这种形式的数称为无理数，例如 $\\sqrt{2}$。有理数与无理数合称实数。",
            "实数域 $\\mathbb{R}$ 是一个有序数域：满足加法与乘法的交换律、结合律、分配律，且有全序关系与运算相容。",
            "完备性（连续性）：实数域中任意单调且有界的数列必有极限，且极限仍是实数。这是实数区别于有理数的本质特征，也是一切极限理论的出发点。"
          ],
          "formulas": [
            "\\mathbb{Q}=\\left\\{\\frac{m}{n}\\ \\middle|\\ m,n\\in\\mathbb{Z},\\ n>0,\\ (m,n)=1\\right\\}"
          ],
          "tips": [
            "有理数域不完备：单调有界的有理数列其极限可能是无理数（如逼近 $\\sqrt{2}$ 的数列），极限「跑出」了有理数域。"
          ],
          "exampleIds": [
            "pe-1-1-01"
          ],
          "source": "main_01.pdf",
          "pages": "第 6–8 页"
        },
        {
          "id": "pc-1-1-02",
          "sectionId": "pk-1-1",
          "kind": "definition",
          "title": "区间与邻域",
          "brief": "区间是实数轴的连通片段；点 $a$ 的 $r$ 邻域 $U_r(a)=(a-r,a+r)$，去掉中心即空心邻域。",
          "body": [
            "开区间 $(a,b)=\\{x\\mid a<x<b\\}$，闭区间 $[a,b]=\\{x\\mid a\\le x\\le b\\}$，以及半开半闭区间与无穷区间。区间长度为 $b-a$，中心为 $\\frac{a+b}{2}$。",
            "点 $a$ 的 $r$ 邻域定义为 $U_r(a)=(a-r,a+r)$；空心邻域 $\\mathring{U}_r(a)=(a-r,a)\\cup(a,a+r)$ 去掉中心 $a$。",
            "$|x-a|<r\\iff a-r<x<a+r$，即 $x\\in U_r(a)$。邻域是刻画「无限接近」的几何工具，极限定义中的 $\\delta$ 邻域即由此而来。"
          ],
          "formulas": [
            "U_r(a)=(a-r,\\,a+r),\\qquad |x-a|<r\\iff x\\in U_r(a)"
          ],
          "source": "main_01.pdf",
          "pages": "第 9–11 页",
          "exampleIds": [
            "pe-1-1-01"
          ]
        },
        {
          "id": "pc-1-1-03",
          "sectionId": "pk-1-1",
          "kind": "formula",
          "title": "绝对值与三角不等式",
          "brief": "$|x|$ 表示 $x$ 到原点的距离；核心不等式 $|x+y|\\le|x|+|y|$ 与 $\\big||x|-|y|\\big|\\le|x-y|$。",
          "body": [
            "绝对值定义：$|x|=x$（$x\\ge0$），$|x|=-x$（$x<0$）。基本性质：$|x|\\ge0$，$|x|=|-x|$，$|xy|=|x||y|$。",
            "三角不等式：$|x+y|\\le|x|+|y|$；推广形式 $|a-c|\\le|a-b|+|b-c|$（三点形式）。",
            "反向三角不等式：$\\big||x|-|y|\\big|\\le|x-y|$，常用于估计极限误差与证明连续性。"
          ],
          "formulas": [
            "|x+y|\\le|x|+|y|,\\qquad \\big||x|-|y|\\big|\\le|x-y|"
          ],
          "tips": [
            "证明 $|f(x)-L|$ 小时，常把 $f(x)-L$ 拆成若干因子，分别用三角不等式放大控制。"
          ],
          "source": "main_01.pdf",
          "pages": "第 9–11 页",
          "exampleIds": [
            "pe-1-1-01"
          ]
        }
      ],
      "examples": [
        {
          "id": "pe-1-1-01",
          "sectionId": "pk-1-1",
          "label": "例 1",
          "problem": "证明 $\\sqrt{2}$ 是无理数。",
          "solution": [
            "反证法：设 $\\sqrt{2}=\\frac{m}{n}$，其中 $m,n$ 为互素正整数。则 $m^2=2n^2$，故 $m^2$ 为偶数，从而 $m$ 为偶数。",
            "设 $m=2k$，代入得 $4k^2=2n^2$，即 $n^2=2k^2$，故 $n$ 也是偶数。",
            "于是 $m,n$ 都有因子 $2$，与互素矛盾。故 $\\sqrt{2}$ 不能写成整数之比，是无理数。"
          ],
          "answer": "$\\sqrt{2}$ 是无理数。",
          "source": "main_01.pdf",
          "pages": "第 7 页"
        }
      ]
    },
    {
      "id": "pk-1-2",
      "chapterId": "pk-ch1",
      "number": "1.2",
      "title": "变量与函数",
      "intro": "函数的定义、基本初等函数、复合函数、反函数与一一对应、有界性与奇偶性。",
      "sources": [
        "main_01.pdf"
      ],
      "cards": [
        {
          "id": "pc-1-2-01",
          "sectionId": "pk-1-2",
          "kind": "definition",
          "title": "函数的概念",
          "brief": "函数 $f:X\\to Y$ 把定义域 $X$ 中每个 $x$ 对应到唯一的 $f(x)$；值域 $f(X)\\subseteq Y$。",
          "body": [
            "函数由定义域 $X$、到达域 $Y$ 与对应法则三要素确定。值域 $f(X)=\\{f(x)\\mid x\\in X\\}$ 是到达域的子集，二者未必相等。",
            "六类基本初等函数：常数函数、幂函数 $x^\\alpha$、指数函数 $a^x$、对数函数 $\\log_a x$、三角函数与反三角函数。",
            "初等函数是基本初等函数经有限次四则运算与复合得到的函数。狄利克雷函数 $D(x)$（有理数取 $1$、无理数取 $0$）是处处不连续、处处无极限的典型反例。"
          ],
          "formulas": [
            "f:X\\to Y,\\qquad f(X)=\\{f(x)\\mid x\\in X\\}\\subseteq Y"
          ],
          "source": "main_01.pdf",
          "pages": "第 12–16 页",
          "exampleIds": [
            "pe-1-2-01"
          ]
        },
        {
          "id": "pc-1-2-02",
          "sectionId": "pk-1-2",
          "kind": "method",
          "title": "复合函数",
          "brief": "把 $f$ 的输出作为 $g$ 的输入得 $(g\\circ f)(x)=g(f(x))$；注意复合次序与定义域。",
          "body": [
            "设 $f:X\\to Y$，$g:Y\\to Z$，则复合函数 $g\\circ f:X\\to Z$ 定义为 $(g\\circ f)(x)=g(f(x))$。一般 $g\\circ f\\neq f\\circ g$。",
            "求复合函数定义域：先保证内层 $f(x)$ 有定义，再保证 $f(x)$ 落在外层 $g$ 的定义域内。",
            "典型例子：$\\sqrt{x^2}=|x|$；$\\sin(\\arcsin x)=x$（$x\\in[-1,1]$），但 $\\arcsin(\\sin x)$ 是周期为 $2\\pi$ 的分段线性函数，仅在 $[-\\frac{\\pi}{2},\\frac{\\pi}{2}]$ 上等于 $x$。"
          ],
          "formulas": [
            "(g\\circ f)(x)=g(f(x))"
          ],
          "exampleIds": [
            "pe-1-2-01"
          ],
          "source": "main_01.pdf",
          "pages": "第 14–18 页"
        },
        {
          "id": "pc-1-2-03",
          "sectionId": "pk-1-2",
          "kind": "definition",
          "title": "反函数与一一对应",
          "brief": "满射、单射、双射；函数有反函数当且仅当它是一一对应（双射）。",
          "body": [
            "满射：值域等于到达域；单射：不同自变量对应不同函数值；双射：既满又单，即一一对应。",
            "反函数存在的充要条件是 $f$ 为双射。此时 $f^{-1}$ 满足 $f^{-1}(f(x))=x$ 与 $f(f^{-1}(y))=y$。",
            "例如 $\\sin x$ 在 $[-\\frac{\\pi}{2},\\frac{\\pi}{2}]$ 上严格单调，是到 $[-1,1]$ 的双射，其反函数为 $\\arcsin x$。注意：一一对应未必单调（存在非单调的双射）。"
          ],
          "formulas": [
            "f\\ \\text{有反函数}\\iff f\\ \\text{是双射（一一对应）}"
          ],
          "tips": [
            "单调函数一定是单射，但单射未必单调；只有加上「定义域为区间且函数连续」的条件，单射才推出严格单调。"
          ],
          "source": "main_01.pdf",
          "pages": "第 19–23 页",
          "exampleIds": [
            "pe-1-2-01"
          ]
        },
        {
          "id": "pc-1-2-04",
          "sectionId": "pk-1-2",
          "kind": "theorem",
          "title": "有界性与奇偶分解",
          "brief": "有界即 $|f(x)|\\le C$；任何函数可分解为偶函数与奇函数之和。",
          "body": [
            "有界函数：存在常数 $C$ 使 $|f(x)|\\le C$ 对定义域内一切 $x$ 成立。两个有界函数的积仍有界。",
            "奇偶分解定理：定义在对称区间上的任意函数 $f$ 可唯一写成 $f(x)=g(x)+h(x)$，其中 $g(x)=\\frac{f(x)+f(-x)}{2}$ 为偶函数，$h(x)=\\frac{f(x)-f(-x)}{2}$ 为奇函数。",
            "奇偶运算规律：偶×偶=偶，奇×奇=偶，偶×奇=奇；偶+偶=偶，奇+奇=奇。"
          ],
          "formulas": [
            "g(x)=\\frac{f(x)+f(-x)}{2}\\ (\\text{偶}),\\qquad h(x)=\\frac{f(x)-f(-x)}{2}\\ (\\text{奇})"
          ],
          "exampleIds": [
            "pe-1-2-02"
          ],
          "source": "main_01.pdf",
          "pages": "第 23–26 页"
        }
      ],
      "examples": [
        {
          "id": "pe-1-2-01",
          "sectionId": "pk-1-2",
          "label": "例 1",
          "problem": "求函数 $y=\\sqrt{\\ln x}$ 的定义域。",
          "solution": [
            "外层根号要求 $\\ln x\\ge0$；内层对数要求 $x>0$。",
            "由 $\\ln x\\ge0$ 得 $x\\ge1$，已自动满足 $x>0$。",
            "故定义域为 $[1,+\\infty)$。"
          ],
          "answer": "定义域为 $[1,+\\infty)$。",
          "source": "main_01.pdf",
          "pages": "第 16 页"
        },
        {
          "id": "pe-1-2-02",
          "sectionId": "pk-1-2",
          "label": "例 2",
          "problem": "设双曲正弦 $\\operatorname{sh}x=\\frac{e^x-e^{-x}}{2}$，双曲余弦 $\\operatorname{ch}x=\\frac{e^x+e^{-x}}{2}$，证明 $\\operatorname{ch}^2x-\\operatorname{sh}^2x=1$。",
          "solution": [
            "$\\operatorname{ch}^2x=\\frac{e^{2x}+2+e^{-2x}}{4}$，$\\operatorname{sh}^2x=\\frac{e^{2x}-2+e^{-2x}}{4}$。",
            "两式相减，交叉项 $e^{2x}$ 与 $e^{-2x}$ 抵消，常数项 $\\frac{2-(-2)}{4}=1$。",
            "故 $\\operatorname{ch}^2x-\\operatorname{sh}^2x=1$。这与三角恒等式 $\\cos^2x+\\sin^2x=1$ 形式相似，双曲函数由此得名。"
          ],
          "answer": "$\\operatorname{ch}^2x-\\operatorname{sh}^2x=1$。",
          "source": "main_01.pdf",
          "pages": "第 18 页"
        }
      ]
    },
    {
      "id": "pk-1-3",
      "chapterId": "pk-ch1",
      "number": "1.3",
      "title": "序列极限",
      "intro": "ε-N 定义、唯一性、夹逼定理、四则运算与保序性、子序列、单调有界准则与重要极限。",
      "sources": [
        "main_01.pdf"
      ],
      "cards": [
        {
          "id": "pc-1-3-01",
          "sectionId": "pk-1-3",
          "kind": "definition",
          "title": "序列极限的定义",
          "brief": "$\\lim_{n\\to\\infty}a_n=l$：任给 $\\varepsilon>0$，存在 $N$，当 $n>N$ 时恒有 $|a_n-l|<\\varepsilon$。",
          "body": [
            "ε-N 语言：对任意 $\\varepsilon>0$，存在正整数 $N=N(\\varepsilon)$，使得只要 $n>N$，就有 $|a_n-l|<\\varepsilon$。此时称数列收敛于 $l$。",
            "唯一性定理：收敛数列的极限唯一。有限项的改动（截断）不影响数列的收敛性与极限值。",
            "几何意义：从某项之后，所有 $a_n$ 都落入 $l$ 的 $\\varepsilon$ 邻域内；$\\varepsilon$ 任意小意味着「无限接近」。"
          ],
          "formulas": [
            "\\forall\\varepsilon>0,\\ \\exists N,\\ \\forall n>N:\\ |a_n-l|<\\varepsilon"
          ],
          "tips": [
            "证明极限时，$N$ 通常由解不等式 $|a_n-l|<\\varepsilon$ 反推得到，可取放大后的整数。"
          ],
          "exampleIds": [
            "pe-1-3-01"
          ],
          "source": "main_01.pdf",
          "pages": "第 27–33 页",
          "figure": {
            "src": "/figures/epsn.svg",
            "caption": "序列极限的 $\\varepsilon$–$N$ 定义：任给 $\\varepsilon>0$，存在 $N$，当 $n>N$ 时 $|a_n-a|<\\varepsilon$。"
          }
        },
        {
          "id": "pc-1-3-02",
          "sectionId": "pk-1-3",
          "kind": "theorem",
          "title": "夹逼定理",
          "brief": "若 $b_n\\le a_n\\le c_n$ 且 $b_n,c_n$ 同趋于 $l$，则 $a_n\\to l$。",
          "body": [
            "夹逼（三明治）定理：设从某项起 $b_n\\le a_n\\le c_n$，且 $\\lim b_n=\\lim c_n=l$，则 $\\lim a_n=l$。",
            "非负情形推论：若 $0\\le a_n\\le c_n$ 且 $c_n\\to0$，则 $a_n\\to0$。",
            "夹逼定理是处理含阶乘、指数、根式等复杂数列极限的利器，关键在于构造合适的上下界。"
          ],
          "formulas": [
            "b_n\\le a_n\\le c_n,\\quad b_n\\to l,\\ c_n\\to l\\ \\Longrightarrow\\ a_n\\to l"
          ],
          "exampleIds": [
            "pe-1-3-02"
          ],
          "source": "main_01.pdf",
          "pages": "第 34–37 页"
        },
        {
          "id": "pc-1-3-03",
          "sectionId": "pk-1-3",
          "kind": "theorem",
          "title": "四则运算与保序性",
          "brief": "收敛数列的和差积商（分母极限非零）仍收敛；极限保持不等号方向（非严格）。",
          "body": [
            "四则运算：若 $a_n\\to a$，$b_n\\to b$，则 $a_n\\pm b_n\\to a\\pm b$，$a_nb_n\\to ab$，$\\frac{a_n}{b_n}\\to\\frac{a}{b}$（$b\\neq0$）。",
            "保序性：若从某项起 $a_n\\le b_n$，且两者收敛，则 $\\lim a_n\\le\\lim b_n$。注意极限只能保证非严格不等号。",
            "收敛数列必有界；但有界数列未必收敛（如 $(-1)^n$）。"
          ],
          "formulas": [
            "\\lim(a_n\\pm b_n)=a\\pm b,\\quad \\lim(a_nb_n)=ab,\\quad \\lim\\frac{a_n}{b_n}=\\frac{a}{b}\\ (b\\neq0)"
          ],
          "source": "main_01.pdf",
          "pages": "第 38–40 页",
          "exampleIds": [
            "pe-1-3-01"
          ]
        },
        {
          "id": "pc-1-3-04",
          "sectionId": "pk-1-3",
          "kind": "theorem",
          "title": "单调有界准则与重要极限",
          "brief": "单调有界数列必收敛；重要极限 $\\lim_{n\\to\\infty}\\left(1+\\frac{1}{n}\\right)^n=e$。",
          "body": [
            "单调有界准则：单调递增且有上界（或单调递减且有下界）的数列必收敛。这是实数完备性的直接体现。",
            "子序列定理：数列收敛于 $l$ 当且仅当它的每个子序列都收敛于 $l$。若能找到两个收敛于不同值的子序列，则原数列发散。",
            "重要极限：数列 $\\left(1+\\frac{1}{n}\\right)^n$ 单调递增且有上界，其极限定义为自然常数 $e\\approx2.71828$。"
          ],
          "formulas": [
            "\\lim_{n\\to\\infty}\\left(1+\\frac{1}{n}\\right)^n=e"
          ],
          "exampleIds": [
            "pe-1-3-03"
          ],
          "source": "main_01.pdf",
          "pages": "第 40–45 页",
          "figure": {
            "src": "/figures/important2.svg",
            "caption": "单调有界准则与重要极限：$\\left(1+\\frac{1}{n}\\right)^n$ 单调有界，收敛于 $e$。"
          }
        }
      ],
      "examples": [
        {
          "id": "pe-1-3-01",
          "sectionId": "pk-1-3",
          "label": "例 1",
          "problem": "求 $\\lim_{n\\to\\infty}\\frac{n^2+3n+10}{3n^2-n+2}$。",
          "solution": [
            "分子分母同除以 $n^2$：$\\frac{1+\\frac{3}{n}+\\frac{10}{n^2}}{3-\\frac{1}{n}+\\frac{2}{n^2}}$。",
            "当 $n\\to\\infty$ 时，$\\frac{1}{n}\\to0$，$\\frac{1}{n^2}\\to0$。",
            "由四则运算法则，极限为 $\\frac{1+0+0}{3-0+0}=\\frac{1}{3}$。"
          ],
          "answer": "$\\frac{1}{3}$。",
          "source": "main_01.pdf",
          "pages": "第 32 页"
        },
        {
          "id": "pe-1-3-02",
          "sectionId": "pk-1-3",
          "label": "例 2",
          "problem": "设 $a>1$，证明 $\\lim_{n\\to\\infty}\\frac{n}{a^n}=0$。",
          "solution": [
            "令 $a=1+h$（$h>0$）。由二项式定理，$a^n=(1+h)^n\\ge\\frac{n(n-1)}{2}h^2$（$n\\ge2$）。",
            "于是 $0\\le\\frac{n}{a^n}\\le\\frac{n}{\\frac{n(n-1)}{2}h^2}=\\frac{2}{(n-1)h^2}$。",
            "右端趋于 $0$，由夹逼定理得 $\\frac{n}{a^n}\\to0$。这说明指数增长（底大于 $1$）远快于幂增长。"
          ],
          "answer": "$\\lim_{n\\to\\infty}\\frac{n}{a^n}=0$。",
          "source": "main_01.pdf",
          "pages": "第 36 页"
        },
        {
          "id": "pe-1-3-03",
          "sectionId": "pk-1-3",
          "label": "例 3",
          "problem": "说明数列 $a_n=\\left(1+\\frac{1}{n}\\right)^n$ 收敛，并指出其极限。",
          "solution": [
            "用二项式展开可证 $a_n$ 单调递增：每一项随 $n$ 增大而不减，且项数增多。",
            "又可证 $a_n<3$（展开后各项之和小于等比级数 $1+1+\\frac{1}{2}+\\frac{1}{2^2}+\\cdots<3$），故有上界。",
            "由单调有界准则，$a_n$ 收敛，其极限记为 $e$，即 $\\lim_{n\\to\\infty}\\left(1+\\frac{1}{n}\\right)^n=e$。"
          ],
          "answer": "数列收敛，极限为 $e$。",
          "source": "main_01.pdf",
          "pages": "第 40–41 页"
        }
      ]
    },
    {
      "id": "pk-1-4",
      "chapterId": "pk-ch1",
      "number": "1.4",
      "title": "函数的极限",
      "intro": "ε-δ 定义、左右极限、运算法则与归结原则、两个重要极限、无穷大量。",
      "sources": [
        "main_02.pdf"
      ],
      "cards": [
        {
          "id": "pc-1-4-01",
          "sectionId": "pk-1-4",
          "kind": "definition",
          "title": "函数极限的定义",
          "brief": "$\\lim_{x\\to a}f(x)=l$：任给 $\\varepsilon>0$，存在 $\\delta>0$，当 $0<|x-a|<\\delta$ 时 $|f(x)-l|<\\varepsilon$。",
          "body": [
            "双侧极限用空心邻域 $0<|x-a|<\\delta$ 刻画，不要求 $f$ 在 $a$ 处有定义；单侧极限 $x\\to a+0$ 用 $0<x-a<\\delta$，$x\\to a-0$ 用 $0<a-x<\\delta$。",
            "双侧极限存在的充要条件是左、右极限都存在且相等。例如 $\\operatorname{sgn}x$ 在 $0$ 处右极限为 $1$、左极限为 $-1$，故双侧极限不存在。",
            "唯一性定理：函数极限若存在则唯一。$x\\to\\infty$ 的情形用 $|x|>A$ 刻画，且 $\\lim_{x\\to\\infty}f(x)$ 存在当且仅当 $x\\to+\\infty$ 与 $x\\to-\\infty$ 的极限存在且相等。"
          ],
          "formulas": [
            "\\forall\\varepsilon>0,\\ \\exists\\delta>0,\\ 0<|x-a|<\\delta\\Rightarrow|f(x)-l|<\\varepsilon"
          ],
          "source": "main_02.pdf",
          "pages": "第 3–8 页",
          "exampleIds": [
            "pe-1-4-01"
          ]
        },
        {
          "id": "pc-1-4-02",
          "sectionId": "pk-1-4",
          "kind": "theorem",
          "title": "运算法则与归结原则",
          "brief": "函数极限满足四则运算与夹逼；海涅定理把函数极限归结为序列极限。",
          "body": [
            "四则运算、夹逼定理、保序性对函数极限同样成立（分母极限非零）。",
            "归结原则（海涅定理）：$\\lim_{x\\to a}f(x)=l$ 当且仅当对任何收敛于 $a$（且 $x_n\\neq a$）的数列 $\\{x_n\\}$，都有 $f(x_n)\\to l$。",
            "归结原则常用于证明极限不存在：取两个趋于 $a$ 的数列，若 $f(x_n)$ 趋于不同值，则极限不存在。狄利克雷函数处处无极限即用此法。"
          ],
          "formulas": [
            "\\lim_{x\\to a}f(x)=l\\iff \\forall x_n\\to a\\ (x_n\\neq a):\\ f(x_n)\\to l"
          ],
          "exampleIds": [
            "pe-1-4-02"
          ],
          "source": "main_02.pdf",
          "pages": "第 12–16 页"
        },
        {
          "id": "pc-1-4-03",
          "sectionId": "pk-1-4",
          "kind": "formula",
          "title": "两个重要极限",
          "brief": "$\\lim_{x\\to0}\\frac{\\sin x}{x}=1$ 与 $\\lim_{x\\to\\infty}\\left(1+\\frac{1}{x}\\right)^x=e$。",
          "body": [
            "第一重要极限 $\\lim_{x\\to0}\\frac{\\sin x}{x}=1$：由几何不等式 $\\cos x<\\frac{\\sin x}{x}<1$（$0<|x|<\\frac{\\pi}{2}$）及夹逼定理得到。",
            "第二重要极限 $\\lim_{x\\to\\infty}\\left(1+\\frac{1}{x}\\right)^x=e$，等价形式 $\\lim_{y\\to0}(1+y)^{1/y}=e$。它是序列极限的推广，用取整函数夹逼证明。",
            "派生形式：$\\lim_{x\\to0}\\frac{\\tan x}{x}=1$，$\\lim_{x\\to0}\\frac{\\ln(1+x)}{x}=1$，$\\lim_{x\\to0}\\frac{e^x-1}{x}=1$，$\\lim_{x\\to0}\\frac{1-\\cos x}{x^2}=\\frac{1}{2}$。"
          ],
          "formulas": [
            "\\lim_{x\\to0}\\frac{\\sin x}{x}=1,\\qquad \\lim_{x\\to\\infty}\\left(1+\\frac{1}{x}\\right)^x=e"
          ],
          "exampleIds": [
            "pe-1-4-01",
            "pe-1-4-03"
          ],
          "source": "main_02.pdf",
          "pages": "第 9–11, 18–19 页",
          "figure": {
            "src": "/figures/important1.svg",
            "caption": "重要极限 $\\lim_{x\\to 0}\\frac{\\sin x}{x}=1$，由单位圆中的面积夹逼得到。"
          }
        },
        {
          "id": "pc-1-4-04",
          "sectionId": "pk-1-4",
          "kind": "definition",
          "title": "无穷大量",
          "brief": "若任给 $M>0$，存在 $\\delta>0$ 使 $0<|x-x_0|<\\delta$ 时 $|f(x)|>M$，则 $f$ 为无穷大量。",
          "body": [
            "无穷大量记作 $\\lim_{x\\to x_0}f(x)=\\infty$，但这只是记号——此时极限不存在。无穷大量是极限不存在的一种特殊情况。",
            "无穷大量必无界，但无界未必是无穷大量。例如 $f(x)=\\frac{1}{x}\\cos\\frac{\\pi}{x}$ 在 $0$ 的任何邻域内无界，却不是无穷大量（振荡）。",
            "极限不存在还有振荡情形，如 $\\lim_{x\\to0}\\sin\\frac{1}{x}$ 既不收敛也不发散到无穷。无穷大量不满足通常的四则运算法则。"
          ],
          "formulas": [
            "\\forall M>0,\\ \\exists\\delta>0,\\ 0<|x-x_0|<\\delta\\Rightarrow|f(x)|>M"
          ],
          "tips": [
            "「无界」与「无穷大」不同：无穷大要求最终所有值都任意大，无界只要求存在任意大的值。"
          ],
          "source": "main_02.pdf",
          "pages": "第 20–21 页",
          "exampleIds": [
            "pe-1-4-01"
          ]
        }
      ],
      "examples": [
        {
          "id": "pe-1-4-01",
          "sectionId": "pk-1-4",
          "label": "例 1",
          "problem": "证明第一重要极限 $\\lim_{x\\to0}\\frac{\\sin x}{x}=1$。",
          "solution": [
            "在单位圆中，对 $0<x<\\frac{\\pi}{2}$，比较三角形、扇形面积得 $\\sin x<x<\\tan x$。",
            "同除以 $\\sin x>0$ 得 $1<\\frac{x}{\\sin x}<\\frac{1}{\\cos x}$，取倒数得 $\\cos x<\\frac{\\sin x}{x}<1$。",
            "因 $\\lim_{x\\to0}\\cos x=1$，由夹逼定理得 $\\lim_{x\\to0+0}\\frac{\\sin x}{x}=1$；被积函数为偶函数，左极限相同，故双侧极限为 $1$。"
          ],
          "answer": "$\\lim_{x\\to0}\\frac{\\sin x}{x}=1$。",
          "source": "main_02.pdf",
          "pages": "第 9–10 页"
        },
        {
          "id": "pe-1-4-02",
          "sectionId": "pk-1-4",
          "label": "例 2",
          "problem": "求 $\\lim_{x\\to0}\\frac{\\sqrt{1+x}-1}{x+\\sin x}$。",
          "solution": [
            "分子有理化：$\\sqrt{1+x}-1=\\frac{x}{\\sqrt{1+x}+1}$。",
            "原式 $=\\frac{x}{(\\sqrt{1+x}+1)(x+\\sin x)}=\\frac{1}{(\\sqrt{1+x}+1)\\left(1+\\frac{\\sin x}{x}\\right)}$。",
            "当 $x\\to0$ 时，$\\sqrt{1+x}+1\\to2$，$\\frac{\\sin x}{x}\\to1$，故极限为 $\\frac{1}{2\\cdot2}=\\frac{1}{4}$。"
          ],
          "answer": "$\\frac{1}{4}$。",
          "source": "main_02.pdf",
          "pages": "第 13 页"
        },
        {
          "id": "pe-1-4-03",
          "sectionId": "pk-1-4",
          "label": "例 3",
          "problem": "求 $\\lim_{x\\to0}\\frac{\\sin5x-\\tan3x}{2x}$。",
          "solution": [
            "拆项：$\\frac{\\sin5x}{2x}-\\frac{\\tan3x}{2x}=\\frac{5}{2}\\cdot\\frac{\\sin5x}{5x}-\\frac{3}{2}\\cdot\\frac{\\tan3x}{3x}$。",
            "由重要极限 $\\frac{\\sin u}{u}\\to1$、$\\frac{\\tan u}{u}\\to1$（$u\\to0$）。",
            "极限为 $\\frac{5}{2}\\cdot1-\\frac{3}{2}\\cdot1=1$。"
          ],
          "answer": "$1$。",
          "source": "main_02.pdf",
          "pages": "第 14 页"
        }
      ]
    },
    {
      "id": "pk-1-5",
      "chapterId": "pk-ch1",
      "number": "1.5",
      "title": "连续函数",
      "intro": "连续性的三种表达、左右连续、连续函数的运算与复合、反函数连续性、间断点分类。",
      "sources": [
        "main_02.pdf"
      ],
      "cards": [
        {
          "id": "pc-1-5-01",
          "sectionId": "pk-1-5",
          "kind": "definition",
          "title": "连续性的定义",
          "brief": "$f$ 在 $x_0$ 连续即 $\\lim_{x\\to x_0}f(x)=f(x_0)$，须同时满足有定义、极限存在、二者相等。",
          "body": [
            "三种等价表达：(1) $\\lim_{x\\to x_0}f(x)=f(x_0)$；(2) $\\lim_{\\Delta x\\to0}f(x_0+\\Delta x)=f(x_0)$；(3) ε-δ 语言（此处不要求 $0<|x-x_0|$）。",
            "左连续：$\\lim_{x\\to x_0-0}f(x)=f(x_0)$；右连续类似。连续的充要条件是既左连续又右连续。",
            "闭区间 $[a,b]$ 上连续：在 $(a,b)$ 内每点连续，在 $a$ 右连续、在 $b$ 左连续。所有基本初等函数在其定义域内连续，初等函数在其定义域的任一区间上连续。"
          ],
          "formulas": [
            "\\lim_{x\\to x_0}f(x)=f(x_0)\\iff \\lim_{\\Delta x\\to0}f(x_0+\\Delta x)=f(x_0)"
          ],
          "source": "main_02.pdf",
          "pages": "第 21–23 页",
          "exampleIds": [
            "pe-1-5-02"
          ]
        },
        {
          "id": "pc-1-5-02",
          "sectionId": "pk-1-5",
          "kind": "theorem",
          "title": "连续函数的运算与复合",
          "brief": "连续函数的和差积商仍连续；连续函数的复合仍连续，极限号可与连续函数号交换。",
          "body": [
            "四则运算：若 $f,g$ 在 $x_0$ 连续，则 $f\\pm g$、$fg$、$f/g$（$g(x_0)\\neq0$）在 $x_0$ 连续。",
            "复合连续：若 $f$ 在 $x_0$ 连续、$g$ 在 $f(x_0)$ 连续，则 $g\\circ f$ 在 $x_0$ 连续。",
            "更一般地，若 $\\lim_{x\\to a}f(x)=y_0$ 且 $g$ 在 $y_0$ 连续，则 $\\lim_{x\\to a}g(f(x))=g(y_0)=g\\left(\\lim_{x\\to a}f(x)\\right)$，即极限号与连续函数号可交换次序。"
          ],
          "formulas": [
            "\\lim_{x\\to a}g(f(x))=g\\left(\\lim_{x\\to a}f(x)\\right)\\quad(g\\ \\text{连续})"
          ],
          "exampleIds": [
            "pe-1-5-01"
          ],
          "source": "main_02.pdf",
          "pages": "第 23–25 页"
        },
        {
          "id": "pc-1-5-03",
          "sectionId": "pk-1-5",
          "kind": "theorem",
          "title": "反函数的连续性",
          "brief": "区间上严格单调的连续双射，其反函数也严格单调且连续。",
          "body": [
            "单调性定义：$x_1<x_2\\Rightarrow f(x_1)\\le f(x_2)$ 为递增，严格不等号为严格递增。",
            "定理：设 $f:(a,b)\\to(c,d)$ 是严格单调的双射，则 $f^{-1}$ 与 $f$ 单调性相同，且 $f$ 与 $f^{-1}$ 都连续。",
            "由此推出反三角函数 $\\arcsin x,\\arccos x,\\arctan x$ 在各自定义域内连续；幂函数 $x^\\alpha=e^{\\alpha\\ln x}$ 作为复合函数在 $(0,+\\infty)$ 连续。"
          ],
          "formulas": [
            "f\\ \\text{严格单调连续双射}\\Rightarrow f^{-1}\\ \\text{严格单调且连续}"
          ],
          "source": "main_02.pdf",
          "pages": "第 26–28 页",
          "exampleIds": [
            "pe-1-5-01"
          ]
        },
        {
          "id": "pc-1-5-04",
          "sectionId": "pk-1-5",
          "kind": "definition",
          "title": "间断点的分类",
          "brief": "第一类：左右极限都存在（可去/跳跃）；第二类：左右极限至少一个不存在（无穷/振荡）。",
          "body": [
            "第一类间断点：左右极限都存在。若相等但不等于函数值（或函数无定义），称可去间断点，可通过修改该点函数值使之连续；若左右极限不等，称跳跃间断点。",
            "第二类间断点：左右极限至少一个不存在。常见无穷间断点（如 $1/x$ 在 $0$）与振荡间断点（如 $\\sin\\frac{1}{x}$ 在 $0$）。",
            "例如 $\\operatorname{sgn}x$ 在 $0$ 是跳跃间断点；$x-[x]$ 在整数点是跳跃间断点；狄利克雷函数处处是第二类间断点。"
          ],
          "formulas": [
            "\\text{第一类：左右极限都存在};\\qquad \\text{第二类：至少一个不存在}"
          ],
          "exampleIds": [
            "pe-1-5-02"
          ],
          "source": "main_02.pdf",
          "pages": "第 28–29 页",
          "figure": {
            "src": "/figures/discontinuity.svg",
            "caption": "间断点分类：第一类（可去、跳跃）左右极限均存在；第二类（无穷、振荡）至少一侧极限不存在。"
          }
        }
      ],
      "examples": [
        {
          "id": "pe-1-5-01",
          "sectionId": "pk-1-5",
          "label": "例 1",
          "problem": "求 $\\lim_{x\\to0}\\frac{\\ln(1+x)}{x}$。",
          "solution": [
            "改写为 $\\ln\\left((1+x)^{1/x}\\right)$。由第二重要极限 $\\lim_{x\\to0}(1+x)^{1/x}=e$。",
            "因对数函数连续，极限号可与 $\\ln$ 交换：$\\lim_{x\\to0}\\ln\\left((1+x)^{1/x}\\right)=\\ln\\left(\\lim_{x\\to0}(1+x)^{1/x}\\right)$。",
            "故极限为 $\\ln e=1$。"
          ],
          "answer": "$1$。",
          "source": "main_02.pdf",
          "pages": "第 25 页"
        },
        {
          "id": "pe-1-5-02",
          "sectionId": "pk-1-5",
          "label": "例 2",
          "problem": "指出 $f(x)=\\begin{cases}\\frac{\\sin x}{x(1-x)},&x\\neq0,1\\\\-1,&x=0\\\\1,&x=1\\end{cases}$ 的间断点及类型，可去者请修改函数值使之连续。",
          "solution": [
            "$x\\neq0,1$ 时为初等函数，连续。只需考察 $x=0,1$。",
            "$x=0$：$\\lim_{x\\to0}\\frac{\\sin x}{x}\\cdot\\frac{1}{1-x}=1\\cdot1=1$，而 $f(0)=-1$，极限存在但不等于函数值，故为可去间断点。改定义 $f(0)=1$ 即连续。",
            "$x=1$：$\\lim_{x\\to1+0}\\frac{\\sin x}{x}\\cdot\\frac{1}{1-x}=-\\infty$，$\\lim_{x\\to1-0}=+\\infty$，左右极限都不存在，故为第二类（无穷）间断点。"
          ],
          "answer": "$x=0$ 为可去间断点（改 $f(0)=1$）；$x=1$ 为第二类间断点。",
          "source": "main_02.pdf",
          "pages": "第 29 页"
        }
      ]
    },
    {
      "id": "pk-1-6",
      "chapterId": "pk-ch1",
      "number": "1.6",
      "title": "闭区间上连续函数的性质",
      "intro": "介值定理与零点存在定理、最值定理与有界性定理、确界与实数连续性公理。",
      "sources": [
        "main_02.pdf"
      ],
      "cards": [
        {
          "id": "pc-1-6-01",
          "sectionId": "pk-1-6",
          "kind": "theorem",
          "title": "介值定理与零点存在定理",
          "brief": "闭区间连续函数取得两端点值之间的一切值；若 $f(a)f(b)<0$ 则区间内必有零点。",
          "body": [
            "介值定理：设 $f$ 在 $[a,b]$ 连续且 $f(a)\\neq f(b)$，则对介于 $f(a),f(b)$ 之间的任意 $\\eta$，存在 $\\xi\\in(a,b)$ 使 $f(\\xi)=\\eta$。",
            "零点存在定理（介值定理的特例）：若 $f$ 在 $[a,b]$ 连续且 $f(a)f(b)<0$，则存在 $\\xi\\in(a,b)$ 使 $f(\\xi)=0$。",
            "直观：连续曲线从直线 $y=\\eta$ 一侧连到另一侧，必与之相交。连续性条件不可少，符号函数即无此性质。"
          ],
          "formulas": [
            "f(a)f(b)<0,\\ f\\in C[a,b]\\ \\Longrightarrow\\ \\exists\\xi\\in(a,b):\\ f(\\xi)=0"
          ],
          "exampleIds": [
            "pe-1-6-01"
          ],
          "source": "main_02.pdf",
          "pages": "第 30–31 页"
        },
        {
          "id": "pc-1-6-02",
          "sectionId": "pk-1-6",
          "kind": "theorem",
          "title": "最值定理与有界性定理",
          "brief": "闭区间连续函数必取得最大值与最小值，因而有界；值域是闭区间 $[m,M]$。",
          "body": [
            "最值定理：设 $f$ 在 $[a,b]$ 连续，则存在 $x_1,x_2\\in[a,b]$ 使 $f(x_1)\\le f(x)\\le f(x_2)$ 对一切 $x\\in[a,b]$ 成立。",
            "有界性定理：闭区间上的连续函数必有界。最值存在推出有界，反之不然。",
            "推论：闭区间连续函数的值域是闭区间 $[m,M]$。注意「闭区间」与「连续」两个条件缺一不可：开区间连续函数可能无界（$1/x$ 于 $(0,1)$），有间断点的闭区间函数可能取不到最值。"
          ],
          "formulas": [
            "f\\in C[a,b]\\Rightarrow \\exists x_1,x_2:\\ f(x_1)\\le f(x)\\le f(x_2),\\quad \\text{值域}=[m,M]"
          ],
          "exampleIds": [
            "pe-1-6-02"
          ],
          "source": "main_02.pdf",
          "pages": "第 31–33 页"
        },
        {
          "id": "pc-1-6-03",
          "sectionId": "pk-1-6",
          "kind": "definition",
          "title": "确界与实数连续性公理",
          "brief": "上确界是最小上界 $\\sup A$，下确界是最大下界 $\\inf A$；连续性公理保证确界存在。",
          "body": [
            "上界：$\\forall x\\in A,x\\le a$；上确界 $\\sup A$ 是最小的上界。等价刻画：$a=\\sup A\\iff(\\forall x\\in A,x\\le a)\\land(\\forall y<a,\\exists x\\in A,x>y)$。",
            "实数连续性公理：上有界的非空实数集必有上确界（下有界必有下确界）。它与「单调有界数列必收敛」「柯西数列必收敛」「有界数列必有收敛子列」等价。",
            "连续的单射必严格单调：若连续函数在区间上是一一映射，则它严格单调。由此推出连续函数的反函数也连续。介值定理可用确界原理严格证明。"
          ],
          "formulas": [
            "a=\\sup A\\iff (\\forall x\\in A,\\ x\\le a)\\land(\\forall y<a,\\ \\exists x\\in A,\\ x>y)"
          ],
          "tips": [
            "最大值必属于集合，上确界未必属于集合（如 $[0,1)$ 的上确界 $1$ 不是最大值）。"
          ],
          "source": "main_02.pdf",
          "pages": "第 33–36 页",
          "exampleIds": [
            "pe-1-6-02"
          ]
        }
      ],
      "examples": [
        {
          "id": "pe-1-6-01",
          "sectionId": "pk-1-6",
          "label": "例 1",
          "problem": "证明方程 $x-\\cos x=0$ 在区间 $\\left(0,\\frac{\\pi}{2}\\right)$ 内有唯一解。",
          "solution": [
            "存在性：设 $f(x)=x-\\cos x$，在 $[0,\\frac{\\pi}{2}]$ 连续，$f(0)=-1<0$，$f(\\frac{\\pi}{2})=\\frac{\\pi}{2}>0$。由零点存在定理，存在 $\\xi$ 使 $f(\\xi)=0$。",
            "唯一性：设另有解 $\\xi'$，不妨 $\\xi>\\xi'$。由 $\\xi-\\cos\\xi=\\xi'-\\cos\\xi'$ 得 $\\xi-\\xi'=\\cos\\xi-\\cos\\xi'$。",
            "左端 $>0$；而 $\\cos x$ 在 $(0,\\frac{\\pi}{2})$ 严格递减，右端 $<0$，矛盾。故解唯一。"
          ],
          "answer": "方程在 $\\left(0,\\frac{\\pi}{2}\\right)$ 内有唯一解。",
          "source": "main_02.pdf",
          "pages": "第 30 页"
        },
        {
          "id": "pe-1-6-02",
          "sectionId": "pk-1-6",
          "label": "例 2",
          "problem": "证明奇数次实系数多项式 $P(x)=a_0x^5+a_1x^4+\\cdots+a_5$（$a_0>0$）至少有一个实根。",
          "solution": [
            "提出最高次项：$P(x)=x^5\\left(a_0+\\frac{a_1}{x}+\\cdots+\\frac{a_5}{x^5}\\right)$。当 $|x|$ 充分大时括号内趋于 $a_0>0$，故与 $x^5$ 同号。",
            "于是 $P(x)\\to+\\infty$（$x\\to+\\infty$），$P(x)\\to-\\infty$（$x\\to-\\infty$）。存在 $b$ 使 $P(b)>0$，存在 $a$ 使 $P(a)<0$。",
            "多项式在 $\\mathbb{R}$ 上连续，由介值定理，在 $a,b$ 之间存在 $c$ 使 $P(c)=0$。此论证对任意奇数次多项式成立。"
          ],
          "answer": "奇数次实系数多项式至少有一个实根。",
          "source": "main_02.pdf",
          "pages": "第 31–32 页"
        }
      ]
    }
  ]
}
