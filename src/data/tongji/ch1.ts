import type { CourseChapter } from '../types'

export const ch1: CourseChapter = {
  "id": "tj-ch1",
  "number": 1,
  "title": "函数与极限",
  "subtitle": "分析基础：函数 —— 研究对象，极限 —— 研究方法，连续 —— 研究桥梁",
  "sections": [
    {
      "id": "tj-1-1",
      "chapterId": "tj-ch1",
      "number": "1.1",
      "title": "映射与函数",
      "intro": "集合与邻域的语言、映射的概念、函数的定义与二要素、函数的四种特性（有界性、单调性、奇偶性、周期性）、反函数与复合函数、基本初等函数与初等函数。",
      "sources": [
        "D1_1映射与函数.ppt"
      ],
      "cards": [
        {
          "id": "tc-1-1-01",
          "sectionId": "tj-1-1",
          "kind": "definition",
          "title": "集合、区间与邻域",
          "brief": "集合是具有某种特定性质的事物的总体；邻域是以 $a$ 为中心、$\\delta$ 为半径的开区间，是刻画极限的语言。",
          "body": [
            "组成集合的事物称为元素，不含任何元素的集合称为空集 $\\varnothing$。常用数集：自然数集 $\\mathbb{N}$、整数集 $\\mathbb{Z}$、有理数集 $\\mathbb{Q}$、实数集 $\\mathbb{R}$。集合可用列举法或描述法表示。",
            "区间是一类特殊的数集：开区间 $(a,b)$、闭区间 $[a,b]$、半开区间 $[a,b)$ 与 $(a,b]$，以及无限区间 $(a,+\\infty)$、$(-\\infty,a]$ 等。",
            "点 $a$ 的 $\\delta$ 邻域 $U(a,\\delta)=\\{x\\mid |x-a|<\\delta\\}=(a-\\delta,a+\\delta)$，$a$ 为邻域中心、$\\delta$ 为邻域半径；去掉中心得去心邻域 $\\mathring{U}(a,\\delta)=\\{x\\mid 0<|x-a|<\\delta\\}$。"
          ],
          "formulas": [
            "U(a,\\delta)=(a-\\delta,\\,a+\\delta),\\qquad \\mathring{U}(a,\\delta)=\\{x\\mid 0<|x-a|<\\delta\\}"
          ],
          "tips": [
            "「$0<|x-a|$」就是「$x\\neq a$」；极限讨论的是去心邻域内的趋势，与该点是否有定义无关。"
          ],
          "source": "D1_1映射与函数.ppt",
          "pages": "第 3–5 页",
          "exampleIds": [
            "te-1-1-01"
          ]
        },
        {
          "id": "tc-1-1-02",
          "sectionId": "tj-1-1",
          "kind": "definition",
          "title": "映射与函数的定义",
          "brief": "映射要求 $X$ 中每个元素都有唯一的像；函数是定义域为数集、陪域为实数集的映射，由定义域与对应法则二要素确定。",
          "body": [
            "设 $X,Y$ 为非空集合，若存在对应法则 $f$，使对 $X$ 中每个元素 $x$，在 $Y$ 中都有唯一确定的元素 $y$ 与之对应，则称 $f$ 为从 $X$ 到 $Y$ 的映射，记作 $f:X\\to Y$。$X$ 为定义域，$Y$ 为陪域（目标集），$y$ 称为 $x$ 的像，$x$ 称为 $y$ 的原像。",
            "映射的三要素是定义域、对应规则、陪域；像唯一，但原像不一定唯一。值域（像集）$f(X)=\\{f(x):x\\in X\\}$ 是 $Y$ 的子集；若值域等于陪域 $Y$ 称为满射，若不同元素像不同称为单射，既满又单称为双射（一一映射）。",
            "设数集 $D\\subset\\mathbb{R}$，则映射 $f:D\\to\\mathbb{R}$ 称为定义在 $D$ 上的函数，记作 $y=f(x),\\ x\\in D$。$D$ 为定义域，$f(D)=\\{y\\mid y=f(x),x\\in D\\}$ 为值域。定义域与对应法则是函数的二要素，二者相同则为同一函数。"
          ],
          "formulas": [
            "f:D\\to\\mathbb{R},\\qquad f(D)=\\{f(x)\\mid x\\in D\\}"
          ],
          "tips": [
            "判断两个函数是否相同，只看定义域与对应法则，与自变量用什么字母无关。"
          ],
          "exampleIds": [
            "te-1-1-01"
          ],
          "source": "D1_1映射与函数.ppt",
          "pages": "第 10–18 页"
        },
        {
          "id": "tc-1-1-03",
          "sectionId": "tj-1-1",
          "kind": "method",
          "title": "函数的四种特性",
          "brief": "有界性、单调性、奇偶性、周期性是刻画函数性态的四把尺子，都相对于某个区间而言。",
          "body": [
            "有界性：若存在 $M>0$ 使 $|f(x)|\\le M$ 对区间 $I$ 上一切 $x$ 成立，则 $f$ 在 $I$ 上有界；否则无界。",
            "单调性：若 $x_1<x_2$ 恒有 $f(x_1)<f(x_2)$（或 $>$），则 $f$ 在 $I$ 上单调增（或单调减）。",
            "奇偶性：定义域关于原点对称时，$f(-x)=f(x)$ 为偶函数（图形关于 $y$ 轴对称），$f(-x)=-f(x)$ 为奇函数（图形关于原点对称）；奇函数若在 $x=0$ 有定义则 $f(0)=0$。",
            "周期性：若存在 $l>0$ 使 $f(x+l)=f(x)$ 恒成立，则 $f$ 为周期函数，$l$ 为周期（一般指最小正周期）。常量函数是周期函数但无最小正周期。"
          ],
          "tips": [
            "双曲函数 $\\operatorname{sh}x=\\frac{e^x-e^{-x}}{2}$ 为奇函数，$\\operatorname{ch}x=\\frac{e^x+e^{-x}}{2}$ 为偶函数，它们都是初等函数。",
            "奇偶性先看定义域是否关于原点对称：$f(-x)=f(x)$ 为偶（图关于 $y$ 轴对称），$f(-x)=-f(x)$ 为奇（图关于原点对称）。"
          ],
          "source": "D1_1映射与函数.ppt",
          "pages": "第 20–23 页",
          "exampleIds": [
            "te-1-1-01"
          ]
        },
        {
          "id": "tc-1-1-04",
          "sectionId": "tj-1-1",
          "kind": "definition",
          "title": "反函数、复合函数与初等函数",
          "brief": "单射函数有反函数，图形关于 $y=x$ 对称；函数链满足值域与定义域相交才能复合；初等函数由基本初等函数经有限次四则与复合构成。",
          "body": [
            "若 $f$ 为单射，则存在逆映射，其反函数记作 $y=f^{-1}(x)$。单调函数必有反函数且单调性相同；$y=f(x)$ 与 $y=f^{-1}(x)$ 的图形关于直线 $y=x$ 对称。",
            "设 $y=f(u)$、$u=g(x)$，当 $g$ 的值域与 $f$ 的定义域交集非空时，可构成复合函数 $y=f(g(x))$，$u$ 称为中间变量。条件 $D_g\\cap D_f\\neq\\varnothing$ 不可少。",
            "幂函数、指数函数、对数函数、三角函数、反三角函数统称基本初等函数。由常数与基本初等函数经有限次四则运算和复合步骤构成、并能用一个式子表示的函数称为初等函数。符号函数 $\\operatorname{sgn}x$、取整函数 $[x]$ 是非初等函数。"
          ],
          "formulas": [
            "y=f(g(x)),\\qquad D_g\\cap D_f\\neq\\varnothing"
          ],
          "exampleIds": [
            "te-1-1-02"
          ],
          "source": "D1_1映射与函数.ppt",
          "pages": "第 24–29 页",
          "tips": [
            "复合函数 $f[g(x)]$ 成立的前提是内层值域落在外层定义域内：$R_g\\subseteq D_f$。",
            "只有单射才有反函数；反函数与原函数图像关于直线 $y=x$ 对称。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-1-1-01",
          "sectionId": "tj-1-1",
          "label": "例 1",
          "problem": "求函数 $y=\\sqrt{x-1}+\\ln(2-x)$ 的定义域。",
          "solution": [
            "根式要求被开方数非负：$x-1\\ge 0$，即 $x\\ge 1$。",
            "对数要求真数为正：$2-x>0$，即 $x<2$。",
            "取交集得 $1\\le x<2$。"
          ],
          "answer": "定义域为 $[1,2)$。",
          "source": "D1_1映射与函数.ppt",
          "pages": "第 18–19 页"
        },
        {
          "id": "te-1-1-02",
          "sectionId": "tj-1-1",
          "label": "例 2",
          "problem": "求函数 $y=\\begin{cases}x, & x<1\\\\ x^2, & 1\\le x\\le 4\\\\ 2^x, & x>4\\end{cases}$ 的反函数及其定义域。",
          "solution": [
            "当 $x<1$ 时 $y=x<1$，反解 $x=y$，对应 $y<1$。",
            "当 $1\\le x\\le 4$ 时 $y=x^2\\in[1,16]$，反解 $x=\\sqrt{y}$，对应 $1\\le y\\le 16$。",
            "当 $x>4$ 时 $y=2^x>16$，反解 $x=\\log_2 y$，对应 $y>16$。",
            "三段值域 $(-\\infty,1)$、$[1,16]$、$(16,+\\infty)$ 恰好拼成 $\\mathbb{R}$，故反函数定义域为 $\\mathbb{R}$。"
          ],
          "answer": "$y=\\begin{cases}x, & x<1\\\\ \\sqrt{x}, & 1\\le x\\le 16\\\\ \\log_2 x, & x>16\\end{cases}$，定义域为 $(-\\infty,+\\infty)$。",
          "source": "D1_1映射与函数.ppt",
          "pages": "第 30 页"
        }
      ]
    },
    {
      "id": "tj-1-2",
      "chapterId": "tj-ch1",
      "number": "1.2",
      "title": "数列的极限",
      "intro": "数列极限的 $\\varepsilon\\text{-}N$ 定义、收敛数列的性质（唯一性、有界性、保号性、子列收敛性）。",
      "sources": [
        "1-2-1.ppt"
      ],
      "cards": [
        {
          "id": "tc-1-2-01",
          "sectionId": "tj-1-2",
          "kind": "definition",
          "title": "数列极限的定义",
          "brief": "「$n$ 充分大以后 $x_n$ 与 $a$ 要多近有多近」：对任意 $\\varepsilon>0$，存在 $N$，当 $n>N$ 时恒有 $|x_n-a|<\\varepsilon$。",
          "body": [
            "设 $\\{x_n\\}$ 为一数列，若存在常数 $a$，对任意给定的正数 $\\varepsilon$（不论它多么小），总存在正整数 $N$，使得当 $n>N$ 时恒有 $|x_n-a|<\\varepsilon$，则称 $a$ 是数列 $\\{x_n\\}$ 的极限，或称数列收敛于 $a$，记作 $\\lim_{n\\to\\infty}x_n=a$。",
            "几何意义：对任意 $\\varepsilon$ 邻域 $(a-\\varepsilon,a+\\varepsilon)$，数列中只有有限项（至多前 $N$ 项）落在邻域之外，其余无穷多项都落在邻域之内。",
            "若不存在这样的常数 $a$，则称数列发散。$\\varepsilon$ 的任意小刻画「无限接近」，$N$ 的存在刻画「最终进入」。"
          ],
          "formulas": [
            "\\lim_{n\\to\\infty}x_n=a\\iff \\forall\\varepsilon>0,\\ \\exists N\\in\\mathbb{N}_+,\\ \\forall n>N:\\ |x_n-a|<\\varepsilon"
          ],
          "tips": [
            "$N$ 依赖于 $\\varepsilon$，一般 $\\varepsilon$ 越小 $N$ 越大；定义只要求 $N$ 存在，不要求最小。",
            "极限描述趋近行为，与数列是否取到极限值无关：$\\varepsilon$ 任意给定、$N$ 随之而定，$n>N$ 的项全部落入 $(a-\\varepsilon,a+\\varepsilon)$，带外只有有限项。"
          ],
          "exampleIds": [
            "te-1-2-01"
          ],
          "source": "1-2-1.ppt",
          "pages": "第 1–12 页",
          "figure": {
            "src": "/figures/epsn.svg",
            "caption": "数列极限的 $\\varepsilon$–$N$ 语言：任给 $\\varepsilon>0$，存在 $N$，当 $n>N$ 时 $|a_n-a|<\\varepsilon$，即项最终落入 $a$ 的 $\\varepsilon$ 邻域。"
          }
        },
        {
          "id": "tc-1-2-02",
          "sectionId": "tj-1-2",
          "kind": "theorem",
          "title": "收敛数列的性质",
          "brief": "收敛数列极限唯一、必有界、具有保号性，且任一子列都收敛于同一极限。",
          "body": [
            "唯一性：收敛数列的极限必唯一。",
            "有界性：收敛数列必有界（反之不真，如 $(-1)^n$ 有界却发散）。",
            "保号性：若 $\\lim x_n=a>0$（或 $<0$），则存在 $N$，当 $n>N$ 时 $x_n>0$（或 $<0$）；反之若从某项起 $x_n\\ge 0$ 且收敛，则极限 $a\\ge 0$。",
            "子列收敛性：数列收敛于 $a$ 的充要条件是它的任一子列都收敛于 $a$。由此可证发散：若能找到两个收敛于不同值的子列，则原数列发散。"
          ],
          "tips": [
            "证明 $\\{(-1)^n\\}$ 发散：奇子列趋于 $-1$、偶子列趋于 $1$，两子列极限不同。"
          ],
          "source": "1-2-1.ppt",
          "pages": "第 13–20 页",
          "exampleIds": [
            "te-1-2-01"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-1-2-01",
          "sectionId": "tj-1-2",
          "label": "例 1",
          "problem": "用数列极限的定义证明 $\\lim_{n\\to\\infty}\\frac{n}{n+1}=1$。",
          "solution": [
            "计算偏差 $\\left|\\frac{n}{n+1}-1\\right|=\\frac{1}{n+1}$。",
            "对任意 $\\varepsilon>0$，要使 $\\frac{1}{n+1}<\\varepsilon$，只需 $n>\\frac{1}{\\varepsilon}-1$。",
            "取 $N=\\left[\\frac{1}{\\varepsilon}\\right]$，则当 $n>N$ 时恒有 $\\left|\\frac{n}{n+1}-1\\right|<\\varepsilon$，由定义得证。"
          ],
          "answer": "$\\lim_{n\\to\\infty}\\frac{n}{n+1}=1$。",
          "source": "1-2-1.ppt",
          "pages": "第 8–10 页"
        }
      ]
    },
    {
      "id": "tj-1-3",
      "chapterId": "tj-ch1",
      "number": "1.3",
      "title": "函数的极限",
      "intro": "自变量趋于有限值 $x_0$ 与趋于无穷大两种过程的极限定义、函数极限的性质、左极限与右极限。",
      "sources": [
        "D1_3函数的极限.ppt"
      ],
      "cards": [
        {
          "id": "tc-1-3-01",
          "sectionId": "tj-1-3",
          "kind": "definition",
          "title": "函数极限的定义",
          "brief": "$x\\to x_0$ 用 $\\varepsilon\\text{-}\\delta$ 语言，$x\\to\\infty$ 用 $\\varepsilon\\text{-}X$ 语言；本质都是「自变量充分接近目标时函数值任意接近 $A$」。",
          "body": [
            "$x\\to x_0$：设 $f$ 在 $x_0$ 的某去心邻域内有定义，若对任意 $\\varepsilon>0$，存在 $\\delta>0$，使当 $0<|x-x_0|<\\delta$ 时恒有 $|f(x)-A|<\\varepsilon$，则 $\\lim_{x\\to x_0}f(x)=A$。",
            "$x\\to\\infty$：若对任意 $\\varepsilon>0$，存在 $X>0$，使当 $|x|>X$ 时恒有 $|f(x)-A|<\\varepsilon$，则 $\\lim_{x\\to\\infty}f(x)=A$。把 $|x|>X$ 换成 $x>X$（或 $x<-X$）即得 $x\\to+\\infty$（或 $x\\to-\\infty$）的情形。",
            "函数极限同样具有唯一性、局部有界性与保号性。"
          ],
          "formulas": [
            "\\lim_{x\\to x_0}f(x)=A\\iff \\forall\\varepsilon>0,\\ \\exists\\delta>0,\\ 0<|x-x_0|<\\delta\\Rightarrow |f(x)-A|<\\varepsilon"
          ],
          "tips": [
            "$x\\to x_0$ 不要求 $f$ 在 $x_0$ 有定义，极限关心的是去心邻域内的趋势。",
            "极限存在与函数在该点是否有定义、取何值完全无关——混淆“极限存在”与“函数值存在”是常见错误。"
          ],
          "source": "D1_3函数的极限.ppt",
          "pages": "第 1–14 页",
          "exampleIds": [
            "te-1-3-01"
          ]
        },
        {
          "id": "tc-1-3-02",
          "sectionId": "tj-1-3",
          "kind": "theorem",
          "title": "左极限、右极限与极限存在准则",
          "brief": "函数在 $x_0$ 的极限存在，当且仅当左、右极限都存在且相等。",
          "body": [
            "左极限 $\\lim_{x\\to x_0^-}f(x)=A$：$x$ 从左侧（$x_0-\\delta<x<x_0$）趋于 $x_0$；右极限 $\\lim_{x\\to x_0^+}f(x)=A$：$x$ 从右侧趋于 $x_0$。",
            "定理：$\\lim_{x\\to x_0}f(x)=A$ 的充要条件是 $\\lim_{x\\to x_0^-}f(x)=\\lim_{x\\to x_0^+}f(x)=A$。",
            "这是判断分段函数在分界点处极限是否存在的基本工具：左右极限不相等则极限不存在。"
          ],
          "formulas": [
            "\\lim_{x\\to x_0}f(x)=A\\iff \\lim_{x\\to x_0^-}f(x)=\\lim_{x\\to x_0^+}f(x)=A"
          ],
          "exampleIds": [
            "te-1-3-01"
          ],
          "source": "D1_3函数的极限.ppt",
          "pages": "第 15–22 页",
          "tips": [
            "分段函数分段点、含 $|x|$、含 $\\arctan\\frac{1}{x-a}$ 的极限必须分别求左右极限；左右极限存在且相等才有双侧极限。",
            "柯西极限存在准则：数列收敛 $\\iff$ 任给 $\\varepsilon>0$，存在 $N$，当 $m,n>N$ 时 $|x_n-x_m|<\\varepsilon$，不依赖极限值本身。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-1-3-01",
          "sectionId": "tj-1-3",
          "label": "例 1",
          "problem": "设 $f(x)=\\begin{cases}x-1, & x<0\\\\ x+1, & x\\ge 0\\end{cases}$，讨论 $\\lim_{x\\to 0}f(x)$ 是否存在。",
          "solution": [
            "左极限：$\\lim_{x\\to 0^-}f(x)=\\lim_{x\\to 0^-}(x-1)=-1$。",
            "右极限：$\\lim_{x\\to 0^+}f(x)=\\lim_{x\\to 0^+}(x+1)=1$。",
            "左、右极限存在但不相等，故 $\\lim_{x\\to 0}f(x)$ 不存在。"
          ],
          "answer": "极限不存在（左极限 $-1$，右极限 $1$）。",
          "source": "D1_3函数的极限.ppt",
          "pages": "第 18–20 页"
        }
      ]
    },
    {
      "id": "tj-1-4",
      "chapterId": "tj-ch1",
      "number": "1.4",
      "title": "无穷小与无穷大",
      "intro": "无穷小与无穷大的定义、无穷小与函数极限的关系、无穷大与无穷小的倒数关系、渐近线。",
      "sources": [
        "D1_4无穷小无穷大.ppt"
      ],
      "cards": [
        {
          "id": "tc-1-4-01",
          "sectionId": "tj-1-4",
          "kind": "definition",
          "title": "无穷小与无穷大",
          "brief": "无穷小是以零为极限的变量，无穷大是绝对值无限增大的变量；二者都是过程量，不是「很小的数」或「很大的数」。",
          "body": [
            "若 $\\lim f(x)=0$（在某一极限过程中），则称 $f(x)$ 为该过程中的无穷小。零是唯一可以作为无穷小的常数。",
            "若对任意 $M>0$，存在 $\\delta>0$（或 $X>0$），使当 $0<|x-x_0|<\\delta$（或 $|x|>X$）时恒有 $|f(x)|>M$，则称 $f(x)$ 为该过程中的无穷大，记作 $\\lim f(x)=\\infty$。",
            "无穷大与无穷小的关系：在同一过程中，若 $f(x)$ 为无穷大，则 $\\frac{1}{f(x)}$ 为无穷小；若 $f(x)$ 为无穷小且 $f(x)\\neq 0$，则 $\\frac{1}{f(x)}$ 为无穷大。"
          ],
          "formulas": [
            "\\lim f(x)=\\infty\\ \\Rightarrow\\ \\lim\\frac{1}{f(x)}=0;\\qquad \\lim f(x)=0,\\ f(x)\\neq 0\\ \\Rightarrow\\ \\lim\\frac{1}{f(x)}=\\infty"
          ],
          "tips": [
            "无穷大必无界，但无界未必无穷大（如 $x\\sin x$ 在 $x\\to\\infty$ 时无界却不是无穷大）。"
          ],
          "source": "D1_4无穷小无穷大.ppt",
          "pages": "第 1–10 页",
          "exampleIds": [
            "te-1-4-01"
          ]
        },
        {
          "id": "tc-1-4-02",
          "sectionId": "tj-1-4",
          "kind": "theorem",
          "title": "无穷小与极限的关系及渐近线",
          "brief": "$\\lim f(x)=A$ 等价于 $f(x)=A+\\alpha$（$\\alpha$ 为无穷小）；无穷大对应铅直渐近线，有限极限对应水平渐近线。",
          "body": [
            "定理：$\\lim f(x)=A$ 的充要条件是 $f(x)=A+\\alpha(x)$，其中 $\\alpha(x)$ 是该过程中的无穷小。这把一般极限问题转化为无穷小问题。",
            "若 $\\lim_{x\\to x_0}f(x)=\\infty$，则直线 $x=x_0$ 是曲线 $y=f(x)$ 的铅直渐近线。",
            "若 $\\lim_{x\\to\\infty}f(x)=A$（有限），则直线 $y=A$ 是曲线的水平渐近线。"
          ],
          "formulas": [
            "\\lim f(x)=A\\iff f(x)=A+\\alpha(x),\\quad \\lim\\alpha(x)=0"
          ],
          "exampleIds": [
            "te-1-4-01"
          ],
          "source": "D1_4无穷小无穷大.ppt",
          "pages": "第 11–18 页"
        }
      ],
      "examples": [
        {
          "id": "te-1-4-01",
          "sectionId": "tj-1-4",
          "label": "例 1",
          "problem": "求曲线 $y=\\frac{1}{x-1}$ 的铅直渐近线与水平渐近线。",
          "solution": [
            "因 $\\lim_{x\\to 1}\\frac{1}{x-1}=\\infty$，故 $x=1$ 是铅直渐近线。",
            "因 $\\lim_{x\\to\\infty}\\frac{1}{x-1}=0$，故 $y=0$ 是水平渐近线。"
          ],
          "answer": "铅直渐近线 $x=1$，水平渐近线 $y=0$。",
          "source": "D1_4无穷小无穷大.ppt",
          "pages": "第 15–17 页"
        }
      ]
    },
    {
      "id": "tj-1-5",
      "chapterId": "tj-ch1",
      "number": "1.5",
      "title": "极限运算法则",
      "intro": "无穷小的运算性质、极限的四则运算法则、复合函数的极限运算法则。",
      "sources": [
        "D1_5极限运算法则.ppt"
      ],
      "cards": [
        {
          "id": "tc-1-5-01",
          "sectionId": "tj-1-5",
          "kind": "theorem",
          "title": "无穷小的运算性质",
          "brief": "有限个无穷小的和、积仍是无穷小；有界函数与无穷小的乘积是无穷小。",
          "body": [
            "有限个无穷小的和仍是无穷小；有限个无穷小的积仍是无穷小。",
            "有界函数与无穷小的乘积是无穷小。特别地，常数与无穷小的积、无穷小与无穷小的积都是无穷小。",
            "注意「有限个」不可去掉：无穷多个无穷小的和未必是无穷小。"
          ],
          "tips": [
            "$\\lim_{x\\to\\infty}\\frac{\\sin x}{x}=0$：$\\sin x$ 有界、$\\frac{1}{x}$ 是无穷小，乘积为无穷小。"
          ],
          "source": "D1_5极限运算法则.ppt",
          "pages": "第 1–6 页",
          "exampleIds": [
            "te-1-5-01"
          ]
        },
        {
          "id": "tc-1-5-02",
          "sectionId": "tj-1-5",
          "kind": "formula",
          "title": "极限的四则运算法则",
          "brief": "在各极限存在的前提下，和差积商的极限等于极限的和差积商（商要求分母极限非零）。",
          "body": [
            "设 $\\lim f(x)=A$、$\\lim g(x)=B$，则 $\\lim[f(x)\\pm g(x)]=A\\pm B$，$\\lim[f(x)g(x)]=AB$，$\\lim\\frac{f(x)}{g(x)}=\\frac{A}{B}$（$B\\neq 0$）。",
            "推论：$\\lim[cf(x)]=cA$；$\\lim[f(x)]^n=A^n$（$n$ 为正整数）。",
            "对 $\\frac{\\infty}{\\infty}$ 型有理分式，分子分母同除以最高次幂再取极限；对 $\\frac{0}{0}$ 型先约去公因式或有理化。"
          ],
          "formulas": [
            "\\lim\\frac{f(x)}{g(x)}=\\frac{\\lim f(x)}{\\lim g(x)}\\quad(\\lim g(x)\\neq 0)"
          ],
          "exampleIds": [
            "te-1-5-01",
            "te-1-5-02"
          ],
          "source": "D1_5极限运算法则.ppt",
          "pages": "第 7–16 页",
          "tips": [
            "商的极限等于极限的商，仅在分母极限不为零时成立；遇到 $\\frac{0}{0}$ 或 $\\frac{\\infty}{\\infty}$ 必须先变形，不能直接拆开。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-1-5-01",
          "sectionId": "tj-1-5",
          "label": "例 1",
          "problem": "求 $\\lim_{x\\to\\infty}\\frac{3x^2+2x-1}{x^2+4}$。",
          "solution": [
            "属 $\\frac{\\infty}{\\infty}$ 型，分子分母同除以 $x^2$。",
            "原式 $=\\lim_{x\\to\\infty}\\frac{3+\\frac{2}{x}-\\frac{1}{x^2}}{1+\\frac{4}{x^2}}=\\frac{3+0-0}{1+0}=3$。"
          ],
          "answer": "$3$。",
          "source": "D1_5极限运算法则.ppt",
          "pages": "第 10–12 页"
        },
        {
          "id": "te-1-5-02",
          "sectionId": "tj-1-5",
          "label": "例 2",
          "problem": "求 $\\lim_{x\\to 0}\\frac{\\sqrt{x+1}-1}{x}$。",
          "solution": [
            "属 $\\frac{0}{0}$ 型，分子有理化：乘以 $\\frac{\\sqrt{x+1}+1}{\\sqrt{x+1}+1}$。",
            "原式 $=\\lim_{x\\to 0}\\frac{(x+1)-1}{x(\\sqrt{x+1}+1)}=\\lim_{x\\to 0}\\frac{1}{\\sqrt{x+1}+1}=\\frac{1}{2}$。"
          ],
          "answer": "$\\frac{1}{2}$。",
          "source": "D1_5极限运算法则.ppt",
          "pages": "第 13–15 页"
        }
      ]
    },
    {
      "id": "tj-1-6",
      "chapterId": "tj-ch1",
      "number": "1.6",
      "title": "极限存在准则 · 两个重要极限",
      "intro": "夹逼准则与单调有界准则、两个重要极限 $\\lim_{x\\to 0}\\frac{\\sin x}{x}=1$ 与 $\\lim_{x\\to\\infty}(1+\\frac{1}{x})^x=e$。",
      "sources": [
        "D1_6极限存在准则.ppt",
        "1-7.ppt"
      ],
      "cards": [
        {
          "id": "tc-1-6-01",
          "sectionId": "tj-1-6",
          "kind": "theorem",
          "title": "夹逼准则与单调有界准则",
          "brief": "夹逼准则用两侧函数「夹」出极限；单调有界准则保证单调有界数列必收敛。",
          "body": [
            "夹逼准则：若 $g(x)\\le f(x)\\le h(x)$，且 $\\lim g(x)=\\lim h(x)=A$，则 $\\lim f(x)=A$。数列形式同理。",
            "单调有界准则：单调有界数列必有极限。单调增有上界、或单调减有下界，都收敛。",
            "夹逼准则常用于含 $n$ 项和或难以直接计算的极限；单调有界准则常用于递推数列。"
          ],
          "tips": [
            "用夹逼准则证 $\\lim_{n\\to\\infty}\\left(\\frac{1}{n^2+1}+\\cdots+\\frac{1}{n^2+n}\\right)=0$：用 $\\frac{n}{n^2+n}\\le S_n\\le\\frac{n}{n^2+1}$ 夹逼。",
            "单调有界准则用于证明极限存在（不必知道极限值），是定义 $e$ 的基础；夹逼准则用于直接求极限。"
          ],
          "source": "D1_6极限存在准则.ppt",
          "pages": "第 1–10 页",
          "figure": {
            "src": "/figures/important2.svg",
            "caption": "单调有界准则：数列 $\\left(1+\\frac{1}{n}\\right)^n$ 单调递增且有上界，故收敛于 $e$。"
          },
          "exampleIds": [
            "te-1-6-01"
          ]
        },
        {
          "id": "tc-1-6-02",
          "sectionId": "tj-1-6",
          "kind": "formula",
          "title": "两个重要极限",
          "brief": "第一个重要极限处理 $\\frac{0}{0}$ 型三角函数比，第二个重要极限定义自然常数 $e$、处理 $1^\\infty$ 型。",
          "body": [
            "第一个重要极限：$\\lim_{x\\to 0}\\frac{\\sin x}{x}=1$。推广：只要 $\\square\\to 0$，就有 $\\frac{\\sin\\square}{\\square}\\to 1$。",
            "第二个重要极限：$\\lim_{x\\to\\infty}\\left(1+\\frac{1}{x}\\right)^x=e$，等价形式 $\\lim_{t\\to 0}(1+t)^{1/t}=e$，其中 $e\\approx 2.71828$。",
            "$1^\\infty$ 型常凑成 $(1+\\square)^{1/\\square}$ 的结构，再用第二个重要极限。"
          ],
          "formulas": [
            "\\lim_{x\\to 0}\\frac{\\sin x}{x}=1,\\qquad \\lim_{x\\to\\infty}\\left(1+\\frac{1}{x}\\right)^x=e"
          ],
          "exampleIds": [
            "te-1-6-01",
            "te-1-6-02"
          ],
          "source": "D1_6极限存在准则.ppt",
          "pages": "第 11–22 页",
          "tips": [
            "第一个重要极限由单位圆面积不等式 $\\sin x<x<\\tan x$ 夹逼得到；第二个重要极限 $\\lim_{n\\to\\infty}(1+\\frac{1}{n})^n=e$ 由单调有界准则保证。"
          ],
          "figure": {
            "src": "/figures/important1.svg",
            "caption": "重要极限 $\\lim_{x\\to 0}\\frac{\\sin x}{x}=1$：由单位圆面积夹逼 $\\cos x<\\frac{\\sin x}{x}<1$ 得到。"
          }
        }
      ],
      "examples": [
        {
          "id": "te-1-6-01",
          "sectionId": "tj-1-6",
          "label": "例 1",
          "problem": "求 $\\lim_{x\\to 0}\\frac{\\sin 3x}{x}$。",
          "solution": [
            "凑成重要极限结构：$\\frac{\\sin 3x}{x}=3\\cdot\\frac{\\sin 3x}{3x}$。",
            "当 $x\\to 0$ 时 $3x\\to 0$，故 $\\frac{\\sin 3x}{3x}\\to 1$。",
            "原式 $=3\\times 1=3$。"
          ],
          "answer": "$3$。",
          "source": "D1_6极限存在准则.ppt",
          "pages": "第 13–15 页"
        },
        {
          "id": "te-1-6-02",
          "sectionId": "tj-1-6",
          "label": "例 2",
          "problem": "求 $\\lim_{x\\to\\infty}\\left(1+\\frac{2}{x}\\right)^x$。",
          "solution": [
            "令 $t=\\frac{2}{x}$，则 $x=\\frac{2}{t}$，$x\\to\\infty$ 时 $t\\to 0$。",
            "原式 $=\\lim_{t\\to 0}(1+t)^{2/t}=\\left[\\lim_{t\\to 0}(1+t)^{1/t}\\right]^2=e^2$。"
          ],
          "answer": "$e^2$。",
          "source": "D1_6极限存在准则.ppt",
          "pages": "第 18–20 页"
        }
      ]
    },
    {
      "id": "tj-1-7",
      "chapterId": "tj-ch1",
      "number": "1.7",
      "title": "无穷小的比较",
      "intro": "高阶、低阶、同阶、等价与 $k$ 阶无穷小的定义，等价无穷小替换定理及常用等价无穷小。",
      "sources": [
        "D1_7无穷小比较.ppt"
      ],
      "cards": [
        {
          "id": "tc-1-7-01",
          "sectionId": "tj-1-7",
          "kind": "definition",
          "title": "无穷小阶的比较",
          "brief": "两个无穷小之比的极限刻画它们趋于零的快慢：比值为 0 是高阶，为常数（非零）是同阶，为 1 是等价。",
          "body": [
            "设 $\\alpha,\\beta$ 是同一过程中的无穷小且 $\\alpha\\neq 0$。若 $\\lim\\frac{\\beta}{\\alpha}=0$，称 $\\beta$ 是比 $\\alpha$ 高阶的无穷小，记作 $\\beta=o(\\alpha)$；若 $\\lim\\frac{\\beta}{\\alpha}=\\infty$，称 $\\beta$ 是比 $\\alpha$ 低阶的无穷小。",
            "若 $\\lim\\frac{\\beta}{\\alpha}=c\\neq 0$，称 $\\beta$ 与 $\\alpha$ 同阶；特别地 $c=1$ 时称等价，记作 $\\alpha\\sim\\beta$。",
            "若 $\\lim\\frac{\\beta}{\\alpha^k}=c\\neq 0$（$k>0$），称 $\\beta$ 是关于 $\\alpha$ 的 $k$ 阶无穷小。"
          ],
          "formulas": [
            "\\alpha\\sim\\beta\\iff \\lim\\frac{\\beta}{\\alpha}=1"
          ],
          "source": "D1_7无穷小比较.ppt",
          "pages": "第 1–8 页",
          "tips": [
            "无穷小比较揭示趋近零的相对速率，是泰勒展开的理论基础：等价是比为 $1$，高阶是比为 $0$，同阶是比值为非零常数。"
          ],
          "exampleIds": [
            "te-1-7-01"
          ]
        },
        {
          "id": "tc-1-7-02",
          "sectionId": "tj-1-7",
          "kind": "formula",
          "title": "等价无穷小替换定理",
          "brief": "乘除因子可用等价无穷小替换；$x\\to 0$ 时 $\\sin x\\sim x$、$\\tan x\\sim x$、$1-\\cos x\\sim\\frac{x^2}{2}$、$\\ln(1+x)\\sim x$、$e^x-1\\sim x$。",
          "body": [
            "替换定理：设 $\\alpha\\sim\\alpha'$、$\\beta\\sim\\beta'$，且 $\\lim\\frac{\\beta'}{\\alpha'}$ 存在，则 $\\lim\\frac{\\beta}{\\alpha}=\\lim\\frac{\\beta'}{\\alpha'}$。",
            "常用等价无穷小（$x\\to 0$）：$\\sin x\\sim x$，$\\tan x\\sim x$，$\\arcsin x\\sim x$，$\\arctan x\\sim x$，$1-\\cos x\\sim\\frac{x^2}{2}$，$\\ln(1+x)\\sim x$，$e^x-1\\sim x$，$(1+x)^a-1\\sim ax$。",
            "替换只对乘除因子安全；加减项中直接替换可能出错（会丢失高阶信息）。"
          ],
          "formulas": [
            "\\sin x\\sim x,\\quad \\tan x\\sim x,\\quad 1-\\cos x\\sim\\frac{x^2}{2},\\quad \\ln(1+x)\\sim x,\\quad e^x-1\\sim x\\quad(x\\to 0)"
          ],
          "tips": [
            "$\\lim_{x\\to 0}\\frac{\\tan x-\\sin x}{x^3}$ 不能把 $\\tan x$、$\\sin x$ 各自换成 $x$（会得到 0），应提取公因式后再替换。",
            "等价无穷小替换只适用于乘除因子，不适用于加减项（除非作为整体因子且满足条件）——加减中替换是高频错误。"
          ],
          "exampleIds": [
            "te-1-7-01",
            "te-1-7-02"
          ],
          "source": "D1_7无穷小比较.ppt",
          "pages": "第 9–18 页",
          "figure": {
            "src": "/figures/equiv.svg",
            "caption": "等价无穷小 $\\alpha\\sim\\beta$ 即 $\\lim\\frac{\\alpha}{\\beta}=1$，乘除因子可整体替换（加减项不可随意替换）。"
          }
        }
      ],
      "examples": [
        {
          "id": "te-1-7-01",
          "sectionId": "tj-1-7",
          "label": "例 1",
          "problem": "求 $\\lim_{x\\to 0}\\frac{1-\\cos x}{x^2}$。",
          "solution": [
            "$x\\to 0$ 时 $1-\\cos x\\sim\\frac{x^2}{2}$。",
            "原式 $=\\lim_{x\\to 0}\\frac{x^2/2}{x^2}=\\frac{1}{2}$。"
          ],
          "answer": "$\\frac{1}{2}$。",
          "source": "D1_7无穷小比较.ppt",
          "pages": "第 12–14 页"
        },
        {
          "id": "te-1-7-02",
          "sectionId": "tj-1-7",
          "label": "例 2",
          "problem": "求 $\\lim_{x\\to 0}\\frac{\\tan 2x}{\\sin 5x}$。",
          "solution": [
            "$x\\to 0$ 时 $\\tan 2x\\sim 2x$，$\\sin 5x\\sim 5x$。",
            "原式 $=\\lim_{x\\to 0}\\frac{2x}{5x}=\\frac{2}{5}$。"
          ],
          "answer": "$\\frac{2}{5}$。",
          "source": "D1_7无穷小比较.ppt",
          "pages": "第 15–17 页"
        }
      ]
    },
    {
      "id": "tj-1-8",
      "chapterId": "tj-ch1",
      "number": "1.8",
      "title": "函数的连续性与间断点",
      "intro": "函数在一点连续的定义与等价形式、左连续与右连续、间断点的分类（第一类与第二类）。",
      "sources": [
        "D1_8连续性间断点.ppt"
      ],
      "cards": [
        {
          "id": "tc-1-8-01",
          "sectionId": "tj-1-8",
          "kind": "definition",
          "title": "函数连续的定义",
          "brief": "连续就是「极限值等于函数值」：$\\lim_{x\\to x_0}f(x)=f(x_0)$，等价于增量 $\\Delta y\\to 0$。",
          "body": [
            "设 $f$ 在 $x_0$ 的某邻域内有定义，若 $\\lim_{x\\to x_0}f(x)=f(x_0)$，则称 $f$ 在 $x_0$ 连续。",
            "等价形式：$\\lim_{\\Delta x\\to 0}\\Delta y=0$，其中 $\\Delta y=f(x_0+\\Delta x)-f(x_0)$，即自变量增量趋于零时函数增量也趋于零。",
            "左连续：$\\lim_{x\\to x_0^-}f(x)=f(x_0)$；右连续：$\\lim_{x\\to x_0^+}f(x)=f(x_0)$。$f$ 在 $x_0$ 连续 $\\iff$ 既左连续又右连续。在区间上每一点都连续则称在该区间上连续。"
          ],
          "formulas": [
            "f\\text{ 在 }x_0\\text{ 连续}\\iff \\lim_{x\\to x_0}f(x)=f(x_0)"
          ],
          "source": "D1_8连续性间断点.ppt",
          "pages": "第 1–10 页",
          "tips": [
            "连续即 $\\lim_{x\\to x_0}f(x)=f(x_0)$：该点有定义、极限存在、二者相等三者须同时满足。",
            "一致连续比逐点连续更强：同一个 $\\delta$ 对所有点有效；康托定理保证闭区间上连续函数必一致连续。"
          ],
          "exampleIds": [
            "te-1-8-01"
          ]
        },
        {
          "id": "tc-1-8-02",
          "sectionId": "tj-1-8",
          "kind": "definition",
          "title": "间断点及其分类",
          "brief": "不连续的点称间断点；左右极限都存在的为第一类（可去、跳跃），否则为第二类（无穷、振荡）。",
          "body": [
            "间断点出现的三种情形：在 $x_0$ 无定义；极限不存在；极限存在但不等于函数值。",
            "第一类间断点：左、右极限都存在。若左右极限相等（但极限不存在或不等于函数值）称可去间断点；若左右极限不相等称跳跃间断点。",
            "第二类间断点：左、右极限至少有一个不存在。常见无穷间断点（如 $\\frac{1}{x}$ 在 $x=0$）与振荡间断点（如 $\\sin\\frac{1}{x}$ 在 $x=0$）。"
          ],
          "tips": [
            "可去间断点可通过补充或修改该点函数值使之连续；跳跃间断点不能。"
          ],
          "exampleIds": [
            "te-1-8-01"
          ],
          "source": "D1_8连续性间断点.ppt",
          "pages": "第 11–20 页",
          "figure": {
            "src": "/figures/discontinuity.svg",
            "caption": "间断点分类：左右极限都存在为第一类（可去/跳跃），至少一侧不存在为第二类（无穷/振荡）。"
          }
        }
      ],
      "examples": [
        {
          "id": "te-1-8-01",
          "sectionId": "tj-1-8",
          "label": "例 1",
          "problem": "讨论函数 $f(x)=\\frac{\\sin x}{x}$ 在 $x=0$ 处的间断点类型。",
          "solution": [
            "$f$ 在 $x=0$ 无定义，故 $x=0$ 是间断点。",
            "由第一个重要极限 $\\lim_{x\\to 0}\\frac{\\sin x}{x}=1$，极限存在。",
            "极限存在但函数在该点无定义，故 $x=0$ 是可去间断点；补充定义 $f(0)=1$ 即连续。"
          ],
          "answer": "$x=0$ 为可去间断点（第一类）。",
          "source": "D1_8连续性间断点.ppt",
          "pages": "第 14–16 页"
        }
      ]
    },
    {
      "id": "tj-1-9",
      "chapterId": "tj-ch1",
      "number": "1.9",
      "title": "连续函数的运算与初等函数的连续性",
      "intro": "连续函数的四则运算、反函数与复合函数的连续性、基本初等函数与初等函数的连续性、利用连续性求极限。",
      "sources": [
        "1-9.ppt"
      ],
      "cards": [
        {
          "id": "tc-1-9-01",
          "sectionId": "tj-1-9",
          "kind": "theorem",
          "title": "连续函数的运算性质",
          "brief": "连续函数的和差积商（分母非零）、反函数、复合函数仍连续。",
          "body": [
            "四则运算：连续函数的和、差、积、商（分母不为零处）仍连续。",
            "反函数：若 $f$ 在区间上单调且连续，则其反函数在对应区间上也单调且连续。",
            "复合函数：若 $u=g(x)$ 在 $x_0$ 连续、$y=f(u)$ 在 $u_0=g(x_0)$ 连续，则复合函数 $y=f(g(x))$ 在 $x_0$ 连续。"
          ],
          "source": "1-9.ppt",
          "pages": "第 1–8 页",
          "exampleIds": [
            "te-1-9-01"
          ]
        },
        {
          "id": "tc-1-9-02",
          "sectionId": "tj-1-9",
          "kind": "theorem",
          "title": "初等函数的连续性与代入法",
          "brief": "基本初等函数在定义域内连续，一切初等函数在其定义区间内连续；求极限可直接代入。",
          "body": [
            "基本初等函数（幂、指数、对数、三角、反三角）在它们的定义域内都是连续的。",
            "一切初等函数在其定义区间（包含在定义域内的区间）内都是连续的。",
            "由此得代入法：若 $f$ 是初等函数且 $x_0$ 在其定义区间内，则 $\\lim_{x\\to x_0}f(x)=f(x_0)$。复合函数求极限时，极限符号可与函数符号交换：$\\lim f(g(x))=f(\\lim g(x))$。"
          ],
          "formulas": [
            "\\lim_{x\\to x_0}f(x)=f(x_0)\\quad(f\\text{ 初等},\\ x_0\\text{ 在定义区间内})"
          ],
          "exampleIds": [
            "te-1-9-01"
          ],
          "source": "1-9.ppt",
          "pages": "第 9–18 页",
          "tips": [
            "初等函数在其定义区间内处处连续，故求极限可直接代入——这是代入法的理论依据。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-1-9-01",
          "sectionId": "tj-1-9",
          "label": "例 1",
          "problem": "求 $\\lim_{x\\to 0}\\frac{\\ln(1+x)}{x}$。",
          "solution": [
            "改写 $\\frac{\\ln(1+x)}{x}=\\ln(1+x)^{1/x}$。",
            "由第二个重要极限 $\\lim_{x\\to 0}(1+x)^{1/x}=e$，且 $\\ln u$ 在 $u=e$ 连续。",
            "极限符号与连续函数符号交换：原式 $=\\ln\\left[\\lim_{x\\to 0}(1+x)^{1/x}\\right]=\\ln e=1$。"
          ],
          "answer": "$1$。",
          "source": "1-9.ppt",
          "pages": "第 14–16 页"
        }
      ]
    },
    {
      "id": "tj-1-10",
      "chapterId": "tj-ch1",
      "number": "1.10",
      "title": "闭区间上连续函数的性质",
      "intro": "最大值最小值定理、有界性定理、零点定理与介值定理。",
      "sources": [
        "1-10.ppt"
      ],
      "cards": [
        {
          "id": "tc-1-10-01",
          "sectionId": "tj-1-10",
          "kind": "theorem",
          "title": "最值定理与有界性定理",
          "brief": "闭区间上的连续函数必能取得最大值与最小值，因而必有界。",
          "body": [
            "最值定理：若 $f$ 在闭区间 $[a,b]$ 上连续，则 $f$ 在 $[a,b]$ 上必取得最大值与最小值，即存在 $\\xi_1,\\xi_2\\in[a,b]$ 使 $f(\\xi_1)$ 为最大值、$f(\\xi_2)$ 为最小值。",
            "有界性定理：闭区间上的连续函数在该区间上必有界。",
            "两个条件缺一不可：区间必须闭、函数必须连续。开区间或不连续都可能使结论失效。"
          ],
          "tips": [
            "$f(x)=\\frac{1}{x}$ 在 $(0,1]$ 上连续但无界——区间不闭；$f(x)=x$ 在 $[0,1)$ 上无最大值——区间不闭。",
            "闭区间是关键条件：开区间上连续函数未必有界、未必取到最值（如 $y=x$ 在 $(0,1)$）。"
          ],
          "source": "1-10.ppt",
          "pages": "第 1–8 页",
          "exampleIds": [
            "te-1-10-01"
          ]
        },
        {
          "id": "tc-1-10-02",
          "sectionId": "tj-1-10",
          "kind": "theorem",
          "title": "零点定理与介值定理",
          "brief": "端点异号的连续函数在区间内必有零点；连续函数能取到最大值与最小值之间的一切值。",
          "body": [
            "零点定理：若 $f$ 在 $[a,b]$ 上连续且 $f(a)f(b)<0$，则存在 $\\xi\\in(a,b)$ 使 $f(\\xi)=0$。",
            "介值定理：若 $f$ 在 $[a,b]$ 上连续，$f(a)=A$、$f(b)=B$ 且 $A\\neq B$，则对 $A$ 与 $B$ 之间任意值 $C$，存在 $\\xi\\in(a,b)$ 使 $f(\\xi)=C$。",
            "推论：闭区间上的连续函数必取得介于最大值与最小值之间的任何值。零点定理是证明方程根存在的标准工具。"
          ],
          "formulas": [
            "f(a)f(b)<0,\\ f\\in C[a,b]\\ \\Rightarrow\\ \\exists\\xi\\in(a,b):\\ f(\\xi)=0"
          ],
          "exampleIds": [
            "te-1-10-01"
          ],
          "source": "1-10.ppt",
          "pages": "第 9–18 页",
          "tips": [
            "零点定理要求 $f(a)f(b)<0$ 且 $f$ 在 $[a,b]$ 连续，结论是存在 $\\xi\\in(a,b)$ 使 $f(\\xi)=0$，用于证明方程有根。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-1-10-01",
          "sectionId": "tj-1-10",
          "label": "例 1",
          "problem": "证明方程 $x^3-4x^2+1=0$ 在区间 $(0,1)$ 内至少有一个实根。",
          "solution": [
            "令 $f(x)=x^3-4x^2+1$，它是初等函数，在 $[0,1]$ 上连续。",
            "计算端点值：$f(0)=1>0$，$f(1)=1-4+1=-2<0$，故 $f(0)f(1)<0$。",
            "由零点定理，存在 $\\xi\\in(0,1)$ 使 $f(\\xi)=0$，即方程在 $(0,1)$ 内至少有一个实根。"
          ],
          "answer": "由零点定理，方程在 $(0,1)$ 内至少有一实根。",
          "source": "1-10.ppt",
          "pages": "第 12–15 页"
        }
      ]
    }
  ]
}
