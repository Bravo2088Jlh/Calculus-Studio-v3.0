import type { CourseChapter } from '../types'

export const ch6: CourseChapter = {
  "id": "pk-ch6",
  "number": 6,
  "title": "多元函数微分学",
  "subtitle": "从多元函数的极限与连续出发，建立偏导数、全微分、链式法则与方向导数，再用隐函数定理与泰勒公式研究多元函数性态",
  "sections": [
    {
      "id": "pk-6-1",
      "chapterId": "pk-ch6",
      "number": "6.1",
      "title": "多元函数",
      "intro": "把一元函数推广到多个自变量：n 元函数是 R^n 的子集到 R 的映射，二元函数的图像是空间曲面。本节还建立 R^n 中的距离、邻域、开集与区域等基本概念，为多元极限与连续做准备。",
      "sources": [
        "main_08-1.pdf"
      ],
      "cards": [
        {
          "id": "pc-6-1-01",
          "sectionId": "pk-6-1",
          "kind": "definition",
          "title": "多元函数的概念与定义域",
          "brief": "$n$ 元函数 $f:D\\subseteq\\mathbb{R}^n\\to\\mathbb{R}$ 把 $n$ 维点映为实数；二元函数 $z=f(x,y)$ 的图像是空间曲面，定义域由使表达式有意义的点组成。",
          "body": [
            "$\\mathbb{R}^n=\\{(x_1,\\dots,x_n)\\mid x_j\\in\\mathbb{R}\\}$。设 $D\\subseteq\\mathbb{R}^n$，按某法则 $f$ 使每个 $P\\in D$ 对应唯一实数 $z$，记 $z=f(x_1,\\dots,x_n)$，$D$ 为定义域，$\\{f(P)\\mid P\\in D\\}$ 为值域。",
            "二元函数 $z=f(x,y)$ 的图像 $\\{(x,y,z)\\mid z=f(x,y),(x,y)\\in D\\}$ 通常是空间中的一张曲面。求定义域就是找出使表达式有意义的所有 $(x,y)$。"
          ],
          "formulas": [
            "z=f(x_1,x_2,\\dots,x_n),\\quad (x_1,\\dots,x_n)\\in D\\subseteq\\mathbb{R}^n"
          ],
          "exampleIds": [
            "pe-6-1-01",
            "pe-6-1-02"
          ],
          "source": "main_08-1.pdf",
          "pages": "第 4–6 页"
        },
        {
          "id": "pc-6-1-02",
          "sectionId": "pk-6-1",
          "kind": "definition",
          "title": "从 R^n 到 R^m 的映射",
          "brief": "到达域为 $\\mathbb{R}^m$ 的映射由 $m$ 个 $n$ 元函数（分量）组成；$m=1$ 时就是通常的多元实值函数。",
          "body": [
            "映射 $f:D\\subseteq\\mathbb{R}^n\\to\\mathbb{R}^m$ 可写成 $f(P)=(f_1(P),\\dots,f_m(P))$，每个 $f_j$ 都是 $n$ 元实值函数，称为 $f$ 的分量。",
            "例如 $(x,y)\\mapsto(u,v)$，$u=\\sin x+\\cos y$，$v=e^x\\sin y$ 是 $\\mathbb{R}^2\\to\\mathbb{R}^2$ 的映射。本书默认“函数”指实值函数（$m=1$），$m>1$ 时称“映射”。"
          ],
          "source": "main_08-1.pdf",
          "pages": "第 6–7 页",
          "exampleIds": [
            "pe-6-1-01"
          ]
        },
        {
          "id": "pc-6-1-03",
          "sectionId": "pk-6-1",
          "kind": "definition",
          "title": "距离·邻域·开集与区域",
          "brief": "欧氏距离 $d(P,Q)=\\sqrt{\\sum(x_j-x_j^0)^2}$；由此定义邻域、内点、边界点、开集、闭集与区域，它们是多元极限与连续的语言基础。",
          "body": [
            "距离满足正定性、对称性、三角不等式。常用欧氏距离，也可用切比雪夫距离 $\\max|x_j-x_j^0|$ 或曼哈顿距离 $\\sum|x_j-x_j^0|$，它们导出的邻域等价。",
            "邻域 $U_r(P_0)=\\{P\\mid d(P_0,P)<r\\}$。每点都是内点的集合是开集；含全部边界点的集合是闭集。非空连通开集称开区域，开区域连同其边界称闭区域。",
            "存在 $M$ 使集合含于 $U_M(0)$ 则为有界集，否则无界。区域（连通开集）保证任意两点可用落在其中的折线相连。"
          ],
          "formulas": [
            "d(P,Q)=\\sqrt{\\sum_{j=1}^{n}(x_j-x_j^0)^2}"
          ],
          "exampleIds": [
            "pe-6-1-03"
          ],
          "source": "main_08-1.pdf",
          "pages": "第 8–13 页"
        }
      ],
      "examples": [
        {
          "id": "pe-6-1-01",
          "sectionId": "pk-6-1",
          "label": "例 1",
          "problem": "求函数 $z=\\sqrt{r^2-(x^2+y^2)}$（$r>0$）的定义域，并描述其图像。",
          "solution": [
            "根号内须非负：$r^2-(x^2+y^2)\\ge0$，即 $x^2+y^2\\le r^2$。",
            "定义域 $D=\\{(x,y)\\mid x^2+y^2\\le r^2\\}$ 是以原点为心、$r$ 为半径的闭圆盘。",
            "由 $z\\ge0$ 且 $x^2+y^2+z^2=r^2$，图像是球心在原点、半径 $r$ 的上半球面。"
          ],
          "answer": "定义域 $x^2+y^2\\le r^2$（闭圆盘），图像为上半球面",
          "source": "main_08-1.pdf",
          "pages": "第 5 页"
        },
        {
          "id": "pe-6-1-02",
          "sectionId": "pk-6-1",
          "label": "例 2",
          "problem": "求函数 $z=\\sqrt{y-x^2}+\\ln\\!\\bigl(4-(x^2+y^2)\\bigr)$ 的定义域。",
          "solution": [
            "根号要求 $y-x^2\\ge0$，即 $y\\ge x^2$（抛物线 $y=x^2$ 及其上方）。",
            "对数要求 $4-(x^2+y^2)>0$，即 $x^2+y^2<4$（半径 $2$ 的开圆盘内部）。",
            "两者取交集：$D=\\{(x,y)\\mid y\\ge x^2,\\ x^2+y^2<4\\}$。"
          ],
          "answer": "$D=\\{(x,y)\\mid y\\ge x^2,\\ x^2+y^2<4\\}$",
          "source": "main_08-1.pdf",
          "pages": "第 6 页"
        },
        {
          "id": "pe-6-1-03",
          "sectionId": "pk-6-1",
          "label": "例 3",
          "problem": "设矩形区域 $R=\\{(x,y)\\mid -a<x<a,\\ -b<y<b\\}$（$a,b>0$），判断原点、$(a,b)$、$(2a,2b)$ 各是 $R$ 的内点、边界点还是外点。",
          "solution": [
            "原点 $(0,0)$ 有完整小邻域含于 $R$，是内点。",
            "$(a,b)$ 的任意邻域既含 $R$ 中的点又含 $R$ 外的点，是边界点。",
            "$(2a,2b)$ 有邻域与 $R$ 不相交，是外点。"
          ],
          "answer": "原点为内点，$(a,b)$ 为边界点，$(2a,2b)$ 为外点",
          "source": "main_08-1.pdf",
          "pages": "第 11 页"
        }
      ]
    },
    {
      "id": "pk-6-2",
      "chapterId": "pk-ch6",
      "number": "6.2",
      "title": "多元函数的极限",
      "intro": "多元极限要求动点沿任意路径趋向定点时函数值都趋于同一常数。本节给出 ε-δ 定义、极限不存在的判定（两条路径极限不同），以及四则运算、夹逼与复合函数的极限定理。",
      "sources": [
        "main_08-2.pdf"
      ],
      "cards": [
        {
          "id": "pc-6-2-01",
          "sectionId": "pk-6-2",
          "kind": "definition",
          "title": "二元函数极限的定义",
          "brief": "$\\lim_{(x,y)\\to(x_0,y_0)}f(x,y)=A$：$\\forall\\varepsilon>0,\\exists\\delta>0$，当 $0<d((x,y),(x_0,y_0))<\\delta$ 时 $|f(x,y)-A|<\\varepsilon$。",
          "body": [
            "用欧氏距离即 $0<\\sqrt{(x-x_0)^2+(y-y_0)^2}<\\delta$；用切比雪夫距离即 $0<|x-x_0|<\\delta,\\ 0<|y-y_0|<\\delta$。两种距离导出的极限概念等价。",
            "关键：动点 $(x,y)$ 以任意方式、沿任意路径趋向 $(x_0,y_0)$ 时，$f$ 都必须趋于同一个常数 $A$。这是一元极限（只有左右两个方向）所没有的复杂性。"
          ],
          "formulas": [
            "\\lim_{(x,y)\\to(x_0,y_0)}f(x,y)=A"
          ],
          "exampleIds": [
            "pe-6-2-01",
            "pe-6-2-02"
          ],
          "source": "main_08-2.pdf",
          "pages": "第 3–6 页"
        },
        {
          "id": "pc-6-2-02",
          "sectionId": "pk-6-2",
          "kind": "method",
          "title": "极限不存在的判定",
          "brief": "若沿两条不同路径趋向定点得到不同的极限值，则二重极限不存在；这是判定多元极限不存在的最常用手段。",
          "body": [
            "常取直线路径 $y=kx$（或 $y=kx^2$ 等）。若化简后的极限值依赖斜率 $k$，说明不同路径极限不同，故极限不存在。",
            "即使沿所有直线极限都相同，也不能断定极限存在——还需考察曲线路径。例如沿 $y=kx$ 趋于 $0$、沿 $y=\\sqrt{x}$ 趋于非零值，即可否定极限存在。"
          ],
          "exampleIds": [
            "pe-6-2-03",
            "pe-6-2-04"
          ],
          "source": "main_08-2.pdf",
          "pages": "第 7–8 页"
        },
        {
          "id": "pc-6-2-03",
          "sectionId": "pk-6-2",
          "kind": "theorem",
          "title": "极限运算法则与夹逼定理",
          "brief": "多元极限同样满足四则运算法则、保序性与夹逼定理；放大不等式 $|f|\\le g$ 且 $g\\to0$ 是证明极限为 $0$ 的利器。",
          "body": [
            "若 $\\lim f=A,\\lim g=B$，则 $\\lim(f\\pm g)=A\\pm B$，$\\lim(fg)=AB$，$\\lim(f/g)=A/B$（$B\\ne0$）。",
            "夹逼定理：若在定点附近 $g\\le f\\le h$ 且 $\\lim g=\\lim h=A$，则 $\\lim f=A$。特别地 $|f|\\le g$ 且 $g\\to0$ 蕴含 $f\\to0$。",
            "常用放大：$|xy|\\le\\tfrac12(x^2+y^2)$，$|x|\\le\\sqrt{x^2+y^2}$，$|\\sin t|\\le|t|$。"
          ],
          "exampleIds": [
            "pe-6-2-05",
            "pe-6-2-06"
          ],
          "source": "main_08-2.pdf",
          "pages": "第 8–10 页"
        },
        {
          "id": "pc-6-2-04",
          "sectionId": "pk-6-2",
          "kind": "theorem",
          "title": "复合函数的极限定理",
          "brief": "连续函数相复合保持极限：把 $x^2+y^2$ 等看作整体 $u$，可借用一元极限 $\\lim_{u\\to0}(1+u)^{1/u}=e$ 等结果。",
          "body": [
            "设 $\\lim_{P\\to P_0}g(P)=u_0$，$f$ 在 $u_0$ 连续，则 $\\lim_{P\\to P_0}f(g(P))=f(u_0)$。逐层嵌套的复合仍成立。",
            "求 $\\lim_{(x,y)\\to(0,0)}(1+x^2+y^2)^{1/(x^2+y^2)}$：令 $u=x^2+y^2\\to0^+$，化为一元重要极限 $\\lim_{u\\to0}(1+u)^{1/u}=e$。"
          ],
          "exampleIds": [
            "pe-6-2-07"
          ],
          "source": "main_08-2.pdf",
          "pages": "第 10–12 页"
        }
      ],
      "examples": [
        {
          "id": "pe-6-2-01",
          "sectionId": "pk-6-2",
          "label": "例 1",
          "problem": "证明 $\\lim_{(x,y)\\to(0,0)}\\dfrac{x\\sin y}{\\sqrt{x^2+y^2}}=0$。",
          "solution": [
            "利用 $|\\sin y|\\le|y|$ 与 $|xy|\\le\\tfrac12(x^2+y^2)$：$\\left|\\dfrac{x\\sin y}{\\sqrt{x^2+y^2}}\\right|\\le\\dfrac{|xy|}{\\sqrt{x^2+y^2}}\\le\\dfrac{\\tfrac12(x^2+y^2)}{\\sqrt{x^2+y^2}}=\\tfrac12\\sqrt{x^2+y^2}$。",
            "对任意 $\\varepsilon>0$，取 $\\delta=2\\varepsilon$，当 $0<\\sqrt{x^2+y^2}<\\delta$ 时上式 $<\\varepsilon$。故极限为 $0$。"
          ],
          "answer": "$0$",
          "source": "main_08-2.pdf",
          "pages": "第 3–4 页"
        },
        {
          "id": "pe-6-2-02",
          "sectionId": "pk-6-2",
          "label": "例 2",
          "problem": "证明 $\\lim_{(x,y)\\to(3,0)}(x^2+\\sin y)=9$。",
          "solution": [
            "$|x^2+\\sin y-9|\\le|x^2-9|+|\\sin y|\\le|x+3||x-3|+|y|$。",
            "限制 $|x-3|<1$ 则 $|x+3|<7$，于是上式 $<7|x-3|+|y|\\le8\\max(|x-3|,|y|)$。",
            "取 $\\delta=\\min\\{1,\\varepsilon/8\\}$（切比雪夫距离），即得 $|f-9|<\\varepsilon$。"
          ],
          "answer": "$9$",
          "source": "main_08-2.pdf",
          "pages": "第 6 页"
        },
        {
          "id": "pe-6-2-03",
          "sectionId": "pk-6-2",
          "label": "例 3",
          "problem": "讨论 $\\lim_{(x,y)\\to(0,0)}\\dfrac{|x|}{\\sqrt{x^2+y^2}}$ 是否存在。",
          "solution": [
            "沿直线 $y=kx$ 趋向原点：$\\dfrac{|x|}{\\sqrt{x^2+k^2x^2}}=\\dfrac{1}{\\sqrt{1+k^2}}$。",
            "该值随 $k$ 变化（$k=0$ 得 $1$，$k=1$ 得 $1/\\sqrt2$），不同路径极限不同，故极限不存在。"
          ],
          "answer": "极限不存在（沿 $y=kx$ 得 $1/\\sqrt{1+k^2}$，依赖 $k$）",
          "source": "main_08-2.pdf",
          "pages": "第 7 页"
        },
        {
          "id": "pe-6-2-04",
          "sectionId": "pk-6-2",
          "label": "例 4",
          "problem": "讨论 $\\lim_{(x,y)\\to(0,0)}\\dfrac{x^4y^4}{(x^2+y^4)^3}$ 是否存在。",
          "solution": [
            "沿 $y=kx$：分子为 $k^4x^8$，分母 $(x^2+k^4x^4)^3$ 的主部为 $x^6$，比值趋于 $0$。沿任意直线都得 $0$。",
            "但沿曲线 $y=\\sqrt{x}$（$x>0$）：$y^4=x^2$，比值 $=\\dfrac{x^4\\cdot x^2}{(2x^2)^3}=\\dfrac{x^6}{8x^6}=\\dfrac18$。",
            "两条路径极限不同（$0$ 与 $1/8$），故极限不存在。"
          ],
          "answer": "极限不存在（沿直线得 $0$，沿 $y=\\sqrt{x}$ 得 $1/8$）",
          "source": "main_08-2.pdf",
          "pages": "第 8 页"
        },
        {
          "id": "pe-6-2-05",
          "sectionId": "pk-6-2",
          "label": "例 5",
          "problem": "求 $\\lim_{(x,y)\\to(1,2)}\\dfrac{2x^2+y}{xy}$。",
          "solution": [
            "该函数为初等函数，$(1,2)$ 在其定义域内（$xy\\ne0$），故极限等于函数值。",
            "代入：$\\dfrac{2\\cdot1^2+2}{1\\cdot2}=\\dfrac{4}{2}=2$。"
          ],
          "answer": "$2$",
          "source": "main_08-2.pdf",
          "pages": "第 9 页"
        },
        {
          "id": "pe-6-2-06",
          "sectionId": "pk-6-2",
          "label": "例 6",
          "problem": "求 $\\lim_{(x,y)\\to(0,0)}\\dfrac{\\sin(x^3+y^4)}{x^2+y^2}$。",
          "solution": [
            "用 $|\\sin t|\\le|t|$：$\\left|\\dfrac{\\sin(x^3+y^4)}{x^2+y^2}\\right|\\le\\dfrac{|x|^3+y^4}{x^2+y^2}$。",
            "因 $|x|\\le\\sqrt{x^2+y^2}$，$y^2\\le x^2+y^2$，故 $\\dfrac{|x|^3}{x^2+y^2}\\le|x|\\to0$，$\\dfrac{y^4}{x^2+y^2}\\le y^2\\to0$。",
            "由夹逼定理，极限为 $0$。"
          ],
          "answer": "$0$",
          "source": "main_08-2.pdf",
          "pages": "第 9–10 页"
        },
        {
          "id": "pe-6-2-07",
          "sectionId": "pk-6-2",
          "label": "例 7",
          "problem": "求 $\\lim_{(x,y)\\to(0,0)}(1+x^2+y^2)^{\\frac{1}{x^2+y^2}}$。",
          "solution": [
            "令 $u=x^2+y^2$，当 $(x,y)\\to(0,0)$ 时 $u\\to0^+$。",
            "原式化为一元重要极限 $\\lim_{u\\to0^+}(1+u)^{1/u}=e$。"
          ],
          "answer": "$e$",
          "source": "main_08-2.pdf",
          "pages": "第 12 页"
        }
      ]
    },
    {
      "id": "pk-6-3",
      "chapterId": "pk-ch6",
      "number": "6.3",
      "title": "多元函数的连续性",
      "intro": "连续即极限值等于函数值。本节给出多元连续的定义、四则与复合保持连续、初等函数在其定义区域内连续，以及有界闭区域上连续函数的介值、最值与有界性定理。",
      "sources": [
        "main_08-3.pdf"
      ],
      "cards": [
        {
          "id": "pc-6-3-01",
          "sectionId": "pk-6-3",
          "kind": "definition",
          "title": "多元函数的连续性",
          "brief": "$f$ 在 $(x_0,y_0)$ 连续即 $\\lim_{(x,y)\\to(x_0,y_0)}f(x,y)=f(x_0,y_0)$；在区域每点连续则称在区域内连续。",
          "body": [
            "ε-δ 说法：$\\forall\\varepsilon>0,\\exists\\delta>0$，当 $d((x,y),(x_0,y_0))<\\delta$ 时 $|f(x,y)-f(x_0,y_0)|<\\varepsilon$。",
            "分段函数在分段点（如原点）的连续性须单独验证：若沿不同路径极限不同，或极限不等于函数值，则不连续。"
          ],
          "exampleIds": [
            "pe-6-3-01",
            "pe-6-3-02"
          ],
          "source": "main_08-3.pdf",
          "pages": "第 2–3 页"
        },
        {
          "id": "pc-6-3-02",
          "sectionId": "pk-6-3",
          "kind": "theorem",
          "title": "连续函数的运算与初等函数连续性",
          "brief": "连续函数的和差积商（分母非零）与复合仍连续；任意多元初等函数在其有定义的区域内连续。",
          "body": [
            "四则运算与复合运算都保持连续性，因此常见初等函数无需逐点用定义验证。",
            "二元初等函数：由 $x,y$ 经有限次四则运算与一元初等函数复合而成。它在有定义的区域内连续，故区域内求极限只需代入函数值。",
            "映射 $f:D\\to\\mathbb{R}^m$ 连续当且仅当每个分量 $f_j$ 连续。"
          ],
          "source": "main_08-3.pdf",
          "pages": "第 4–6 页",
          "exampleIds": [
            "pe-6-3-02"
          ]
        },
        {
          "id": "pc-6-3-03",
          "sectionId": "pk-6-3",
          "kind": "theorem",
          "title": "有界闭区域上连续函数的性质",
          "brief": "有界闭区域上的连续实值函数必有界、必取得最大值与最小值，并满足介值定理——这是一元闭区间结论的高维推广。",
          "body": [
            "有界性定理：存在 $M>0$ 使 $|f(P)|\\le M$ 对所有 $P\\in\\bar D$ 成立。",
            "最值定理：存在 $P_1,P_2\\in\\bar D$ 使 $f(P_1)\\le f(P)\\le f(P_2)$。介值定理：介于最小值 $m$ 与最大值 $M$ 之间的任何 $\\eta$ 都能被取到。",
            "边界点处的连续性只要求邻域中落在 $\\bar D$ 内的部分满足 $|f(P)-f(P_0)|<\\varepsilon$。"
          ],
          "source": "main_08-3.pdf",
          "pages": "第 6–7 页",
          "exampleIds": [
            "pe-6-3-02"
          ]
        }
      ],
      "examples": [
        {
          "id": "pe-6-3-01",
          "sectionId": "pk-6-3",
          "label": "例 1",
          "problem": "证明 $f(x,y)=\\sin(x+y)+|x+y+1|$ 在 $\\mathbb{R}^2$ 中任意一点处连续。",
          "solution": [
            "用和差化积与 $|\\sin t|\\le|t|$：$|\\sin(x+y)-\\sin(x_0+y_0)|\\le|(x-x_0)+(y-y_0)|\\le|x-x_0|+|y-y_0|$。",
            "用 $||a|-|b||\\le|a-b|$：$||x+y+1|-|x_0+y_0+1||\\le|x-x_0|+|y-y_0|$。",
            "相加得 $|f(x,y)-f(x_0,y_0)|\\le2|x-x_0|+2|y-y_0|$。取 $\\delta=\\varepsilon/4$（切比雪夫距离）即得连续。"
          ],
          "answer": "在 $\\mathbb{R}^2$ 上处处连续",
          "source": "main_08-3.pdf",
          "pages": "第 2–3 页"
        },
        {
          "id": "pe-6-3-02",
          "sectionId": "pk-6-3",
          "label": "例 2",
          "problem": "设 $f(x,y)=\\begin{cases}\\dfrac{x^2y^2}{x^4+y^4},&(x,y)\\ne(0,0)\\\\0,&(x,y)=(0,0)\\end{cases}$，问 $f$ 在何处连续？",
          "solution": [
            "当 $(x_0,y_0)\\ne(0,0)$ 时分母 $x_0^4+y_0^4\\ne0$，由四则运算法则极限等于函数值，故连续。",
            "在原点沿 $y=kx$：$f=\\dfrac{x^2k^2x^2}{x^4+k^4x^4}=\\dfrac{k^2}{1+k^4}$，随 $k$ 变化，极限不存在，故在原点不连续。"
          ],
          "answer": "除原点 $(0,0)$ 外处处连续",
          "source": "main_08-3.pdf",
          "pages": "第 3 页"
        }
      ]
    },
    {
      "id": "pk-6-4",
      "chapterId": "pk-ch6",
      "number": "6.4",
      "title": "偏导数与全微分",
      "intro": "固定其余变量、只对其中一个变量求导得到偏导数；全微分则是全增量的线性主部。本节厘清可微、连续、可偏导三者的关系，并给出高阶偏导数与克莱罗定理。",
      "sources": [
        "main_08-4.pdf"
      ],
      "cards": [
        {
          "id": "pc-6-4-01",
          "sectionId": "pk-6-4",
          "kind": "definition",
          "title": "偏导数的定义与计算",
          "brief": "固定其余变量、只对其中一个变量求导即偏导数；计算二元初等函数的偏导数只需用一元导数公式，关键是分清谁是变量谁是常数。",
          "body": [
            "定义 $f_x(x_0,y_0)=\\lim_{\\Delta x\\to0}\\dfrac{f(x_0+\\Delta x,y_0)-f(x_0,y_0)}{\\Delta x}$，$f_y$ 类似。偏导数本身仍是二元函数（偏导函数）。",
            "求 $\\partial f/\\partial x$ 时把 $y$ 视作常数，求 $\\partial f/\\partial y$ 时把 $x$ 视作常数。$n$ 元函数有 $n$ 个偏导函数。"
          ],
          "formulas": [
            "f_x(x_0,y_0)=\\lim_{\\Delta x\\to0}\\frac{f(x_0+\\Delta x,y_0)-f(x_0,y_0)}{\\Delta x}"
          ],
          "exampleIds": [
            "pe-6-4-01",
            "pe-6-4-02"
          ],
          "source": "main_08-4.pdf",
          "pages": "第 4–6 页"
        },
        {
          "id": "pc-6-4-02",
          "sectionId": "pk-6-4",
          "kind": "definition",
          "title": "偏导数的几何意义与连续的关系",
          "brief": "$f_x(x_0,y_0)$ 是曲面与平面 $y=y_0$ 的交线在该点切线的斜率；偏导数存在不能保证函数连续，这与一元情形实质不同。",
          "body": [
            "几何意义：固定 $y=y_0$，曲面 $z=f(x,y)$ 被截出一条曲线，$f_x$ 就是该曲线在 $(x_0,y_0)$ 处切线对 $x$ 轴的斜率。",
            "一元中可导必连续；多元中两个偏导数都存在也未必连续（甚至极限都不存在）。反例 $z=\\operatorname{sgn}(xy)$ 在原点两偏导均为 $0$ 却不连续。"
          ],
          "tips": [
            "可偏导 $\\not\\Rightarrow$ 连续；连续 $\\not\\Rightarrow$ 可偏导。"
          ],
          "exampleIds": [
            "pe-6-4-03"
          ],
          "source": "main_08-4.pdf",
          "pages": "第 8–9 页",
          "figure": {
            "src": "/figures/partial.svg",
            "caption": "偏导数的几何意义：固定 $y=y_0$ 截曲面得一条曲线，$f_x$ 为该截线在 $P$ 处的切线斜率。"
          }
        },
        {
          "id": "pc-6-4-03",
          "sectionId": "pk-6-4",
          "kind": "theorem",
          "title": "高阶偏导数与克莱罗定理",
          "brief": "偏导函数再求偏导得高阶偏导数；本书记号 $\\frac{\\partial^2 f}{\\partial x\\partial y}=\\frac{\\partial}{\\partial y}\\!\\left(\\frac{\\partial f}{\\partial x}\\right)$（先 $x$ 后 $y$）。二阶混合偏导连续则相等。",
          "body": [
            "二元函数有四个二阶偏导 $f_{xx},f_{xy},f_{yx},f_{yy}$。克莱罗定理：若 $f_{xy},f_{yx}$ 在区域内连续，则 $f_{xy}=f_{yx}$。",
            "含未知函数偏导数的方程称偏微分方程（PDE）。$z=\\ln\\sqrt{x^2+y^2}$ 满足平面拉普拉斯方程 $z_{xx}+z_{yy}=0$。"
          ],
          "formulas": [
            "\\frac{\\partial^2 f}{\\partial x\\partial y}=\\frac{\\partial}{\\partial y}\\left(\\frac{\\partial f}{\\partial x}\\right)",
            "f_{xy}=f_{yx}\\quad(\\text{混合偏导连续})"
          ],
          "tips": [
            "记号 $f_{xy}$ 表示先对 $x$ 再对 $y$ 求偏导；部分外文教材顺序相反，阅读时须留意。"
          ],
          "exampleIds": [
            "pe-6-4-04",
            "pe-6-4-05"
          ],
          "source": "main_08-4.pdf",
          "pages": "第 10–13 页"
        },
        {
          "id": "pc-6-4-04",
          "sectionId": "pk-6-4",
          "kind": "definition",
          "title": "全微分的定义",
          "brief": "若全增量 $\\Delta z=A\\Delta x+B\\Delta y+o(\\rho)$（$\\rho=\\sqrt{\\Delta x^2+\\Delta y^2}$），则称可微，线性主部即全微分 $dz=f_xdx+f_ydy$。",
          "body": [
            "可微要求增量能被自变量增量的线性函数逼近，误差是 $\\rho$ 的高阶无穷小。常数 $A,B$ 只与定点有关。",
            "可微时 $A=f_x,B=f_y$，故 $dz=f_x(x_0,y_0)dx+f_y(x_0,y_0)dy$。几何上对应曲面在该点的切平面近似。"
          ],
          "formulas": [
            "\\Delta z=A\\Delta x+B\\Delta y+o(\\rho),\\quad \\rho=\\sqrt{\\Delta x^2+\\Delta y^2}",
            "dz=f_x\\,dx+f_y\\,dy"
          ],
          "source": "main_08-4.pdf",
          "pages": "第 16–17 页",
          "figure": {
            "src": "/figures/tangentplane.svg",
            "caption": "全微分 $dz=f_x\\,dx+f_y\\,dy$ 为切平面增量，可微时 $\\Delta z=dz+o(\\rho)$，以平代曲。"
          },
          "exampleIds": [
            "pe-6-4-07"
          ]
        },
        {
          "id": "pc-6-4-05",
          "sectionId": "pk-6-4",
          "kind": "theorem",
          "title": "可微·连续·可偏导的关系",
          "brief": "可微 $\\Rightarrow$ 连续且可偏导；偏导数连续 $\\Rightarrow$ 可微。反向均不成立，这是多元与一元微分学的实质差异。",
          "body": [
            "可微必连续、必可偏导；但可偏导未必连续（$\\operatorname{sgn}(xy)$），更未必可微（$xy/(x^2+y^2)$ 在原点）。",
            "充分条件（定理1.4）：若 $f_x,f_y$ 在定点某邻域存在且在该点连续，则 $f$ 在该点可微。"
          ],
          "tips": [
            "关系链：偏导连续 $\\Rightarrow$ 可微 $\\Rightarrow$ 连续；可微 $\\Rightarrow$ 可偏导。箭头均不可逆。"
          ],
          "exampleIds": [
            "pe-6-4-06"
          ],
          "source": "main_08-4.pdf",
          "pages": "第 18–20 页"
        },
        {
          "id": "pc-6-4-06",
          "sectionId": "pk-6-4",
          "kind": "formula",
          "title": "全微分的计算",
          "brief": "求出各偏导数代入 $dz=f_xdx+f_ydy$ 即得全微分；三元为 $du=u_xdx+u_ydy+u_zdz$。已知全微分也可反求原函数。",
          "body": [
            "先验证偏导数连续（保证可微），再代入公式。如 $z=x^y$：$dz=yx^{y-1}dx+x^y\\ln x\\,dy$。",
            "已知 $dz=Pdx+Qdy$ 反求 $z$：对 $P$ 关于 $x$ 积分得 $z=\\int Pdx+\\varphi(y)$，再由 $\\partial z/\\partial y=Q$ 定出 $\\varphi(y)$。"
          ],
          "formulas": [
            "du=\\frac{\\partial u}{\\partial x}dx+\\frac{\\partial u}{\\partial y}dy+\\frac{\\partial u}{\\partial z}dz"
          ],
          "exampleIds": [
            "pe-6-4-07",
            "pe-6-4-08",
            "pe-6-4-09"
          ],
          "source": "main_08-4.pdf",
          "pages": "第 21–23 页"
        }
      ],
      "examples": [
        {
          "id": "pe-6-4-01",
          "sectionId": "pk-6-4",
          "label": "例 1",
          "problem": "设 $f(x,y)=x^2+y^2+xy+e^x\\cos y$，求 $\\dfrac{\\partial f}{\\partial x}$ 与 $\\dfrac{\\partial f}{\\partial y}$。",
          "solution": [
            "把 $y$ 视作常数对 $x$ 求导：$\\dfrac{\\partial f}{\\partial x}=2x+y+e^x\\cos y$。",
            "把 $x$ 视作常数对 $y$ 求导：$\\dfrac{\\partial f}{\\partial y}=2y+x-e^x\\sin y$。"
          ],
          "answer": "$\\dfrac{\\partial f}{\\partial x}=2x+y+e^x\\cos y$，$\\dfrac{\\partial f}{\\partial y}=2y+x-e^x\\sin y$",
          "source": "main_08-4.pdf",
          "pages": "第 5 页"
        },
        {
          "id": "pe-6-4-02",
          "sectionId": "pk-6-4",
          "label": "例 2",
          "problem": "设 $f(x,y)=x^y$（$x,y>0$），求 $\\dfrac{\\partial f}{\\partial x}$ 与 $\\dfrac{\\partial f}{\\partial y}$。",
          "solution": [
            "把 $y$ 视作常数，$x^y$ 是 $x$ 的幂函数：$\\dfrac{\\partial f}{\\partial x}=yx^{y-1}$。",
            "把 $x$ 视作常数，$x^y$ 是 $y$ 的指数函数：$\\dfrac{\\partial f}{\\partial y}=x^y\\ln x$。"
          ],
          "answer": "$\\dfrac{\\partial f}{\\partial x}=yx^{y-1}$，$\\dfrac{\\partial f}{\\partial y}=x^y\\ln x$",
          "source": "main_08-4.pdf",
          "pages": "第 5–6 页"
        },
        {
          "id": "pe-6-4-03",
          "sectionId": "pk-6-4",
          "label": "例 3",
          "problem": "考虑 $z=\\operatorname{sgn}(xy)=\\begin{cases}1,&xy>0\\\\0,&xy=0\\\\-1,&xy<0\\end{cases}$，说明它在 $(0,0)$ 处两偏导数存在但不连续。",
          "solution": [
            "固定 $y=0$：$\\operatorname{sgn}(x\\cdot0)=0$，故 $\\dfrac{\\partial z}{\\partial x}\\Big|_{(0,0)}=0$；同理 $\\dfrac{\\partial z}{\\partial y}\\Big|_{(0,0)}=0$。",
            "沿 $y=x$ 趋近原点，$xy=x^2>0$，$z=1$；沿 $y=-x$，$xy=-x^2<0$，$z=-1$。极限不存在，故不连续。"
          ],
          "answer": "两偏导数在 $(0,0)$ 均为 $0$，但函数在该点不连续",
          "source": "main_08-4.pdf",
          "pages": "第 9 页"
        },
        {
          "id": "pe-6-4-04",
          "sectionId": "pk-6-4",
          "label": "例 4",
          "problem": "设 $z=ye^{xy}$，求全部二阶偏导数。",
          "solution": [
            "一阶：$z_x=y^2e^{xy}$，$z_y=(1+xy)e^{xy}$。",
            "二阶：$z_{xx}=y^3e^{xy}$，$z_{xy}=(2y+xy^2)e^{xy}$，$z_{yx}=(2y+xy^2)e^{xy}$，$z_{yy}=(2x+x^2y)e^{xy}$。",
            "可见 $z_{xy}=z_{yx}$，与克莱罗定理一致（混合偏导连续）。"
          ],
          "answer": "$z_{xx}=y^3e^{xy}$，$z_{xy}=z_{yx}=(2y+xy^2)e^{xy}$，$z_{yy}=(2x+x^2y)e^{xy}$",
          "source": "main_08-4.pdf",
          "pages": "第 12 页"
        },
        {
          "id": "pe-6-4-05",
          "sectionId": "pk-6-4",
          "label": "例 5",
          "problem": "证明 $z=\\ln\\sqrt{x^2+y^2}$ 满足平面拉普拉斯方程 $\\dfrac{\\partial^2 z}{\\partial x^2}+\\dfrac{\\partial^2 z}{\\partial y^2}=0$。",
          "solution": [
            "$\\dfrac{\\partial z}{\\partial x}=\\dfrac{x}{x^2+y^2}$，$\\dfrac{\\partial^2 z}{\\partial x^2}=\\dfrac{(x^2+y^2)-x\\cdot2x}{(x^2+y^2)^2}=\\dfrac{y^2-x^2}{(x^2+y^2)^2}$。",
            "由对称性交换 $x,y$：$\\dfrac{\\partial^2 z}{\\partial y^2}=\\dfrac{x^2-y^2}{(x^2+y^2)^2}$。两式相加为 $0$。"
          ],
          "answer": "$z_{xx}+z_{yy}=0$，故 $z=\\ln\\sqrt{x^2+y^2}$ 是拉普拉斯方程的解",
          "source": "main_08-4.pdf",
          "pages": "第 13 页"
        },
        {
          "id": "pe-6-4-06",
          "sectionId": "pk-6-4",
          "label": "例 6",
          "problem": "设 $f(x,y)=\\begin{cases}\\dfrac{xy}{x^2+y^2},&(x,y)\\ne(0,0)\\\\0,&(x,y)=(0,0)\\end{cases}$，说明它在原点可偏导但不可微。",
          "solution": [
            "沿坐标轴 $f(x,0)=f(0,y)=0$，故 $f_x(0,0)=f_y(0,0)=0$，偏导数存在。",
            "沿 $y=kx$：$f=\\dfrac{k}{1+k^2}$ 随 $k$ 变化，极限不存在，故不连续。",
            "连续是可微的必要条件，不连续必不可微。"
          ],
          "answer": "在原点偏导数存在（均为 $0$）但不连续，因而不可微",
          "source": "main_08-4.pdf",
          "pages": "第 20 页"
        },
        {
          "id": "pe-6-4-07",
          "sectionId": "pk-6-4",
          "label": "例 7",
          "problem": "设 $z=x^y$（$x,y>0$），求 $dz$。",
          "solution": [
            "由前例 $z_x=yx^{y-1}$，$z_y=x^y\\ln x$，二者连续故可微。",
            "$dz=z_xdx+z_ydy=yx^{y-1}dx+x^y\\ln x\\,dy$。"
          ],
          "answer": "$dz=yx^{y-1}dx+x^y\\ln x\\,dy$",
          "source": "main_08-4.pdf",
          "pages": "第 22 页"
        },
        {
          "id": "pe-6-4-08",
          "sectionId": "pk-6-4",
          "label": "例 8",
          "problem": "已知 $dz=(6xy-y^2)dx+(3x^2-2xy)dy$，求 $z(x,y)$。",
          "solution": [
            "由 $\\dfrac{\\partial z}{\\partial x}=6xy-y^2$ 对 $x$ 积分：$z=3x^2y-xy^2+\\varphi(y)$。",
            "再对 $y$ 求偏导：$\\dfrac{\\partial z}{\\partial y}=3x^2-2xy+\\varphi'(y)$，与已知 $3x^2-2xy$ 比较得 $\\varphi'(y)=0$，$\\varphi(y)=C$。",
            "故 $z=3x^2y-xy^2+C$。"
          ],
          "answer": "$z=3x^2y-xy^2+C$（$C$ 为任意常数）",
          "source": "main_08-4.pdf",
          "pages": "第 22 页"
        },
        {
          "id": "pe-6-4-09",
          "sectionId": "pk-6-4",
          "label": "例 9",
          "problem": "求 $u=\\left(\\dfrac{y}{x}\\right)^z$ 在点 $(1,2,-1)$ 处的全微分。",
          "solution": [
            "偏导数：$u_x=z\\left(\\dfrac{y}{x}\\right)^{z-1}\\!\\left(-\\dfrac{y}{x^2}\\right)$，$u_y=z\\left(\\dfrac{y}{x}\\right)^{z-1}\\dfrac1x$，$u_z=\\left(\\dfrac{y}{x}\\right)^z\\ln\\dfrac{y}{x}$。",
            "代入 $(1,2,-1)$：$u_x=\\dfrac12$，$u_y=-\\dfrac14$，$u_z=\\dfrac12\\ln2$。",
            "$du\\big|_{(1,2,-1)}=\\dfrac12dx-\\dfrac14dy+\\dfrac12\\ln2\\,dz$。"
          ],
          "answer": "$du\\big|_{(1,2,-1)}=\\dfrac12dx-\\dfrac14dy+\\dfrac12\\ln2\\,dz$",
          "source": "main_08-4.pdf",
          "pages": "第 23 页"
        }
      ]
    },
    {
      "id": "pk-6-5",
      "chapterId": "pk-ch6",
      "number": "6.5",
      "title": "复合函数微分法·一阶全微分形式不变性",
      "intro": "链式法则把复合函数的偏导数拆成沿各中间变量路径的乘积之和；一阶全微分的形式不变性则让 dz=f_u du+f_v dv 不论中间变量还是自变量都成立，并由此引出高阶微分。",
      "sources": [
        "main_08-5.pdf"
      ],
      "cards": [
        {
          "id": "pc-6-5-01",
          "sectionId": "pk-6-5",
          "kind": "theorem",
          "title": "多元复合函数链式法则",
          "brief": "复合函数对自变量的偏导数等于沿各中间变量路径的偏导数之积之和；结果须代回中间变量，只含自变量。",
          "body": [
            "2-2-1 型 $z=f(u,v),u=u(x,y),v=v(x,y)$：$\\dfrac{\\partial z}{\\partial x}=\\dfrac{\\partial f}{\\partial u}\\dfrac{\\partial u}{\\partial x}+\\dfrac{\\partial f}{\\partial v}\\dfrac{\\partial v}{\\partial x}$，对 $y$ 同理。",
            "1-2-1 型（中间变量是一元函数）得全导数 $\\dfrac{dz}{dx}$；$n$-$m$-1 型 $\\dfrac{\\partial z}{\\partial x_j}=\\sum_{i=1}^{m}\\dfrac{\\partial f}{\\partial u_i}\\dfrac{\\partial u_i}{\\partial x_j}$。",
            "特殊地 $z=f(x,y,w(x,y))$：$\\dfrac{\\partial z}{\\partial x}=\\dfrac{\\partial f}{\\partial x}+\\dfrac{\\partial f}{\\partial w}\\dfrac{\\partial w}{\\partial x}$，常记 $f'_1,f'_2$ 表示对第一、第二个位置求偏导。"
          ],
          "formulas": [
            "\\frac{\\partial z}{\\partial x}=\\frac{\\partial f}{\\partial u}\\frac{\\partial u}{\\partial x}+\\frac{\\partial f}{\\partial v}\\frac{\\partial v}{\\partial x}"
          ],
          "exampleIds": [
            "pe-6-5-01",
            "pe-6-5-02"
          ],
          "source": "main_08-5.pdf",
          "pages": "第 2–8 页"
        },
        {
          "id": "pc-6-5-02",
          "sectionId": "pk-6-5",
          "kind": "theorem",
          "title": "一阶全微分形式不变性",
          "brief": "无论 $u,v$ 是自变量还是中间变量，都有 $dz=f_u du+f_v dv$；由此得到全微分的四则与复合运算法则，提供求偏导的新途径。",
          "body": [
            "形式不变性：$z=f(u,v)$ 可微时 $dz=\\dfrac{\\partial f}{\\partial u}du+\\dfrac{\\partial f}{\\partial v}dv$ 恒成立，不必区分 $u,v$ 的身份。",
            "运算法则：$d(u\\pm v)=du\\pm dv$，$d(cu)=c\\,du$，$d(uv)=v\\,du+u\\,dv$，$d(u/v)=(v\\,du-u\\,dv)/v^2$，$d(f(u))=f'(u)du$。"
          ],
          "formulas": [
            "dz=\\frac{\\partial f}{\\partial u}du+\\frac{\\partial f}{\\partial v}dv",
            "d(uv)=v\\,du+u\\,dv,\\quad d\\!\\left(\\frac{u}{v}\\right)=\\frac{v\\,du-u\\,dv}{v^2}"
          ],
          "exampleIds": [
            "pe-6-5-03"
          ],
          "source": "main_08-5.pdf",
          "pages": "第 9–12 页"
        },
        {
          "id": "pc-6-5-03",
          "sectionId": "pk-6-5",
          "kind": "formula",
          "title": "高阶微分",
          "brief": "$d^nf=\\left(dx\\frac{\\partial}{\\partial x}+dy\\frac{\\partial}{\\partial y}\\right)^n f$ 按牛顿二项式展开；高阶微分不具形式不变性，公式只对自变量成立。",
          "body": [
            "二阶：$d^2f=f_{xx}dx^2+2f_{xy}dxdy+f_{yy}dy^2$（用混合偏导连续）。这里 $dx^2=(dx)^2$，不是 $d(x^2)$。",
            "三元二阶：$d^2f=f_{xx}dx^2+f_{yy}dy^2+f_{zz}dz^2+2f_{xy}dxdy+2f_{yz}dydz+2f_{xz}dxdz$。",
            "高阶微分不具有形式不变性，上述算子公式仅当 $x,y$（或 $x,y,z$）为自变量时成立。"
          ],
          "formulas": [
            "d^2f=f_{xx}dx^2+2f_{xy}dxdy+f_{yy}dy^2",
            "d^nf=\\left(dx\\frac{\\partial}{\\partial x}+dy\\frac{\\partial}{\\partial y}\\right)^n f"
          ],
          "tips": [
            "$dx^2$ 表示 $(dx)^2$，切勿与 $d(x^2)$ 混淆；二元与三元高阶微分展开形式不同。"
          ],
          "exampleIds": [
            "pe-6-5-04",
            "pe-6-5-05"
          ],
          "source": "main_08-5.pdf",
          "pages": "第 13–15 页"
        }
      ],
      "examples": [
        {
          "id": "pe-6-5-01",
          "sectionId": "pk-6-5",
          "label": "例 1",
          "problem": "设 $z=e^{xy}\\sin(x+y)$，求 $\\dfrac{\\partial z}{\\partial x}$ 与 $\\dfrac{\\partial z}{\\partial y}$。",
          "solution": [
            "令 $u=xy,v=x+y$，则 $z=e^u\\sin v$。由链式法则 $\\dfrac{\\partial z}{\\partial x}=e^u\\sin v\\cdot y+e^u\\cos v\\cdot1$。",
            "代回：$\\dfrac{\\partial z}{\\partial x}=e^{xy}\\bigl(y\\sin(x+y)+\\cos(x+y)\\bigr)$。",
            "由对称性交换 $x,y$：$\\dfrac{\\partial z}{\\partial y}=e^{xy}\\bigl(x\\sin(x+y)+\\cos(x+y)\\bigr)$。"
          ],
          "answer": "$\\dfrac{\\partial z}{\\partial x}=e^{xy}(y\\sin(x+y)+\\cos(x+y))$，$\\dfrac{\\partial z}{\\partial y}=e^{xy}(x\\sin(x+y)+\\cos(x+y))$",
          "source": "main_08-5.pdf",
          "pages": "第 5 页"
        },
        {
          "id": "pe-6-5-02",
          "sectionId": "pk-6-5",
          "label": "例 2",
          "problem": "设 $z=uv+vw+uw$，其中 $u=x^2,v=1-x^2,w=1-x$，求 $\\dfrac{dz}{dx}$。",
          "solution": [
            "这是 1-3-1 型，$\\dfrac{dz}{dx}=(v+w)\\dfrac{du}{dx}+(u+w)\\dfrac{dv}{dx}+(v+u)\\dfrac{dw}{dx}$。",
            "代入 $u'=2x,v'=-2x,w'=-1$：$\\dfrac{dz}{dx}=(v+w)2x+(u+w)(-2x)+(v+u)(-1)=-4x^3+2x-1$。"
          ],
          "answer": "$\\dfrac{dz}{dx}=-4x^3+2x-1$",
          "source": "main_08-5.pdf",
          "pages": "第 8 页"
        },
        {
          "id": "pe-6-5-03",
          "sectionId": "pk-6-5",
          "label": "例 3",
          "problem": "设 $u=\\sin(x^2+y^2)+e^{xz}$，求在点 $(1,0,1)$ 处的全微分 $du$。",
          "solution": [
            "由形式不变性：$du=\\cos(x^2+y^2)d(x^2+y^2)+e^{xz}d(xz)=\\cos(x^2+y^2)(2xdx+2ydy)+e^{xz}(zdx+xdz)$。",
            "代入 $(1,0,1)$：$du=\\cos1\\cdot2dx+e(dx+dz)=(2\\cos1+e)dx+e\\,dz$。"
          ],
          "answer": "$du\\big|_{(1,0,1)}=(2\\cos1+e)dx+e\\,dz$",
          "source": "main_08-5.pdf",
          "pages": "第 12 页"
        },
        {
          "id": "pe-6-5-04",
          "sectionId": "pk-6-5",
          "label": "例 4",
          "problem": "设 $f(x,y)=y^2e^x$，求 $d^3f$。",
          "solution": [
            "$d^3f=\\dfrac{\\partial^3f}{\\partial x^3}dx^3+3\\dfrac{\\partial^3f}{\\partial x^2\\partial y}dx^2dy+3\\dfrac{\\partial^3f}{\\partial x\\partial y^2}dxdy^2+\\dfrac{\\partial^3f}{\\partial y^3}dy^3$。",
            "计算：$\\dfrac{\\partial^3f}{\\partial x^3}=y^2e^x$，$\\dfrac{\\partial^3f}{\\partial x^2\\partial y}=2ye^x$，$\\dfrac{\\partial^3f}{\\partial x\\partial y^2}=2e^x$，$\\dfrac{\\partial^3f}{\\partial y^3}=0$。",
            "故 $d^3f=y^2e^xdx^3+6ye^xdx^2dy+6e^xdxdy^2$。"
          ],
          "answer": "$d^3f=y^2e^x\\,dx^3+6ye^x\\,dx^2dy+6e^x\\,dxdy^2$",
          "source": "main_08-5.pdf",
          "pages": "第 14–15 页"
        },
        {
          "id": "pe-6-5-05",
          "sectionId": "pk-6-5",
          "label": "例 5",
          "problem": "设 $f(x,y,z)=xy^2+z^3-xyz$，求 $d^2f$。",
          "solution": [
            "一阶：$f_x=y^2-yz$，$f_y=2xy-xz$，$f_z=3z^2-xy$。",
            "二阶：$f_{xx}=0,f_{xy}=2y-z,f_{xz}=-y,f_{yy}=2x,f_{yz}=-x,f_{zz}=6z$。",
            "$d^2f=2xdy^2+6zdz^2+2(2y-z)dxdy-2xdydz-2ydxdz$。"
          ],
          "answer": "$d^2f=2x\\,dy^2+6z\\,dz^2+2(2y-z)dxdy-2x\\,dydz-2y\\,dxdz$",
          "source": "main_08-5.pdf",
          "pages": "第 15 页"
        }
      ]
    },
    {
      "id": "pk-6-6",
      "chapterId": "pk-ch6",
      "number": "6.6",
      "title": "方向导数与梯度",
      "intro": "方向导数刻画函数沿任意方向的变化率，梯度则指向变化最快的方向。本节给出方向导数的定义与计算公式，并揭示梯度作为方向导数最大值的几何意义。",
      "sources": [
        "main_08-6.pdf"
      ],
      "cards": [
        {
          "id": "pc-6-6-01",
          "sectionId": "pk-6-6",
          "kind": "definition",
          "title": "方向导数的定义",
          "brief": "沿单位方向 $l^0=(\\cos\\alpha,\\cos\\beta)$ 的变化率 $\\frac{\\partial f}{\\partial l}\\big|_{P_0}=\\lim_{t\\to0}\\frac{f(P_0+tl^0)-f(P_0)}{t}$；偏导数是沿坐标轴方向的特例。",
          "body": [
            "方向余弦满足 $\\cos^2\\alpha+\\cos^2\\beta=1$（三元再加 $\\cos^2\\gamma$）。$t$ 是有向距离，可正可负。",
            "沿 $x$ 轴正向的方向导数即 $f_x$，沿 $y$ 轴正向即 $f_y$；相反方向的方向导数差一个负号。"
          ],
          "formulas": [
            "\\frac{\\partial f}{\\partial l}\\bigg|_{P_0}=\\lim_{t\\to0}\\frac{f(P_0+t\\,l^0)-f(P_0)}{t}"
          ],
          "exampleIds": [
            "pe-6-6-01"
          ],
          "source": "main_08-6.pdf",
          "pages": "第 3–4 页"
        },
        {
          "id": "pc-6-6-02",
          "sectionId": "pk-6-6",
          "kind": "theorem",
          "title": "方向导数的计算公式",
          "brief": "可微则任意方向可导，$\\frac{\\partial f}{\\partial l}=f_x\\cos\\alpha+f_y\\cos\\beta=\\operatorname{grad}f\\cdot l^0$；但各方向可导未必可微。",
          "body": [
            "二元：$\\dfrac{\\partial f}{\\partial l}=f_x\\cos\\alpha+f_y\\cos\\beta$；三元再加 $f_z\\cos\\gamma$。写成梯度点乘 $g\\cdot l^0$。",
            "定理的逆不成立：$f=\\dfrac{x^3}{x^2+y^2}$（原点补 $0$）各方向导数都存在且为 $\\cos^3\\alpha$，但它关于方向余弦非线性，故在原点不可微。"
          ],
          "formulas": [
            "\\frac{\\partial f}{\\partial l}=f_x\\cos\\alpha+f_y\\cos\\beta+f_z\\cos\\gamma=\\operatorname{grad}f\\cdot l^0"
          ],
          "exampleIds": [
            "pe-6-6-02",
            "pe-6-6-03",
            "pe-6-6-04"
          ],
          "source": "main_08-6.pdf",
          "pages": "第 5–9 页"
        },
        {
          "id": "pc-6-6-03",
          "sectionId": "pk-6-6",
          "kind": "definition",
          "title": "梯度及其意义",
          "brief": "$\\operatorname{grad}f=(f_x,f_y)$（也写 $\\nabla f$）；方向导数 $=|g|\\cos\\langle g,l^0\\rangle$，故沿梯度方向增长最快，反向减小最快。",
          "body": [
            "$n$ 元函数的梯度是 $n$ 维向量。$\\dfrac{\\partial f}{\\partial l}=|g|\\cos\\theta$，当 $l^0$ 与 $g$ 同向时取最大值 $|g|$，反向时取最小值 $-|g|$。",
            "梯度为零则各方向变化率为 $0$（极值的必要条件）。物理中电位 $V$ 的梯度与电场强度满足 $\\operatorname{grad}V=-E$。",
            "运算法则：$\\operatorname{grad}(uv)=v\\operatorname{grad}u+u\\operatorname{grad}v$ 等。"
          ],
          "formulas": [
            "\\operatorname{grad}f=(f_x,f_y,f_z),\\quad \\frac{\\partial f}{\\partial l}=|\\operatorname{grad}f|\\cos\\langle\\operatorname{grad}f,l^0\\rangle"
          ],
          "exampleIds": [
            "pe-6-6-05"
          ],
          "source": "main_08-6.pdf",
          "pages": "第 9–10 页",
          "figure": {
            "src": "/figures/gradient.svg",
            "caption": "梯度 $\\nabla f$ 垂直于等高线并指向函数增长最快方向，$|\\nabla f|$ 等于该方向的方向导数。"
          }
        }
      ],
      "examples": [
        {
          "id": "pe-6-6-01",
          "sectionId": "pk-6-6",
          "label": "例 1",
          "problem": "设 $f(x,y)$ 在 $P_0(2,4)$ 处可微，$f_x(2,4)=-3$，$f_y(2,4)=8$，求沿从 $P_0$ 到 $P(5,0)$ 方向的方向导数。",
          "solution": [
            "$\\overrightarrow{P_0P}=(3,-4)$，模为 $5$，方向余弦 $\\cos\\alpha=\\dfrac35,\\cos\\beta=-\\dfrac45$。",
            "$\\dfrac{\\partial f}{\\partial l}\\Big|_{(2,4)}=f_x\\cos\\alpha+f_y\\cos\\beta=(-3)\\cdot\\dfrac35+8\\cdot\\left(-\\dfrac45\\right)=-\\dfrac{41}{5}$。"
          ],
          "answer": "$-\\dfrac{41}{5}$",
          "source": "main_08-6.pdf",
          "pages": "第 7 页"
        },
        {
          "id": "pe-6-6-02",
          "sectionId": "pk-6-6",
          "label": "例 2",
          "problem": "求 $f(x,y)=x^3y$ 在 $P_0(1,2)$ 处沿从 $P_0$ 到 $P(1+\\sqrt3,3)$ 方向的方向导数。",
          "solution": [
            "偏导数：$f_x(1,2)=3x^2y\\big|_{(1,2)}=6$，$f_y(1,2)=x^3\\big|_{(1,2)}=1$。",
            "$\\overrightarrow{P_0P}=(\\sqrt3,1)$，方向余弦 $(\\cos\\alpha,\\cos\\beta)=\\left(\\dfrac{\\sqrt3}{2},\\dfrac12\\right)$。",
            "$\\dfrac{\\partial f}{\\partial l}=6\\cdot\\dfrac{\\sqrt3}{2}+1\\cdot\\dfrac12=3\\sqrt3+\\dfrac12$。"
          ],
          "answer": "$3\\sqrt3+\\dfrac12$",
          "source": "main_08-6.pdf",
          "pages": "第 8 页"
        },
        {
          "id": "pe-6-6-03",
          "sectionId": "pk-6-6",
          "label": "例 3",
          "problem": "设 $u=xy+yz+zx$，向量 $l=(1,3,1)$，求 $u$ 在 $(1,1,1)$ 处沿 $l$ 方向的方向导数。",
          "solution": [
            "方向余弦 $(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)=\\dfrac{l}{|l|}=\\left(\\dfrac1{\\sqrt{11}},\\dfrac3{\\sqrt{11}},\\dfrac1{\\sqrt{11}}\\right)$。",
            "在 $(1,1,1)$ 处 $u_x=u_y=u_z=2$。",
            "$\\dfrac{\\partial u}{\\partial l}=2\\cdot\\dfrac1{\\sqrt{11}}+2\\cdot\\dfrac3{\\sqrt{11}}+2\\cdot\\dfrac1{\\sqrt{11}}=\\dfrac{10}{\\sqrt{11}}$。"
          ],
          "answer": "$\\dfrac{10}{\\sqrt{11}}$",
          "source": "main_08-6.pdf",
          "pages": "第 9 页"
        },
        {
          "id": "pe-6-6-04",
          "sectionId": "pk-6-6",
          "label": "例 4",
          "problem": "设 $f(x,y)=\\begin{cases}\\dfrac{x^3}{x^2+y^2},&(x,y)\\ne(0,0)\\\\0,&(x,y)=(0,0)\\end{cases}$，说明它在原点各方向导数都存在但不可微。",
          "solution": [
            "沿方向余弦 $(\\cos\\alpha,\\cos\\beta)$：$\\dfrac{\\partial f}{\\partial l}\\Big|_{(0,0)}=\\lim_{t\\to0}\\dfrac{f(t\\cos\\alpha,t\\cos\\beta)}{t}=\\dfrac{\\cos^3\\alpha}{\\cos^2\\alpha+\\cos^2\\beta}=\\cos^3\\alpha$，各方向都存在。",
            "若可微，方向导数应是 $\\cos\\alpha,\\cos\\beta$ 的线性函数；而 $\\cos^3\\alpha$ 非线性，矛盾。故在原点不可微。"
          ],
          "answer": "各方向导数为 $\\cos^3\\alpha$（均存在），但因非线性而在原点不可微",
          "source": "main_08-6.pdf",
          "pages": "第 9 页"
        },
        {
          "id": "pe-6-6-05",
          "sectionId": "pk-6-6",
          "label": "例 5",
          "problem": "设 $f(x,y,z)=xyz$，求 $\\operatorname{grad}f\\big|_{(1,2,3)}$。",
          "solution": [
            "$\\operatorname{grad}f=(f_x,f_y,f_z)=(yz,zx,xy)$。",
            "代入 $(1,2,3)$：$\\operatorname{grad}f\\big|_{(1,2,3)}=(6,3,2)$。"
          ],
          "answer": "$(6,3,2)$",
          "source": "main_08-6.pdf",
          "pages": "第 10 页"
        }
      ]
    },
    {
      "id": "pk-6-7",
      "chapterId": "pk-ch6",
      "number": "6.7",
      "title": "多元函数的微分中值定理与泰勒公式",
      "intro": "把一元的拉格朗日中值定理与泰勒公式推广到多元：增量等于连线上某点梯度与位移的内积，函数可用高阶微分记号展开成泰勒多项式加余项，并由唯一性定理反求偏导数。",
      "sources": [
        "main_08-7.pdf"
      ],
      "cards": [
        {
          "id": "pc-6-7-01",
          "sectionId": "pk-6-7",
          "kind": "theorem",
          "title": "多元函数的微分中值定理",
          "brief": "二元拉格朗日中值定理：$f(x_0+\\Delta x,y_0+\\Delta y)=f(x_0,y_0)+f_x(P_\\theta)\\Delta x+f_y(P_\\theta)\\Delta y$，$P_\\theta$ 在两点连线上。",
          "body": [
            "定理1.1：$f$ 在区域内有连续一阶偏导，$P_0P_1\\subset D$，则存在 $0<\\theta<1$ 使 $f(P_1)=f(P_0)+f_x(P_\\theta)\\Delta x+f_y(P_\\theta)\\Delta y$，$P_\\theta=(x_0+\\theta\\Delta x,y_0+\\theta\\Delta y)$。",
            "证明构造一元函数 $\\varphi(t)=f(x_0+t\\Delta x,y_0+t\\Delta y)$，用链式法则求 $\\varphi'(t)$ 再套用一元中值定理。向量形式 $f(P_1)=f(P_0)+\\operatorname{grad}f|_{P_\\theta}\\cdot(P_1-P_0)$。",
            "推论1.1：区域内梯度恒零（$f_x\\equiv0,f_y\\equiv0$）则 $f$ 为常数；两点连线不在区域内时用落在区域内的折线逐段连接。"
          ],
          "formulas": [
            "f(P_1)=f(P_0)+\\operatorname{grad}f\\big|_{P_\\theta}\\cdot(P_1-P_0),\\quad 0<\\theta<1"
          ],
          "source": "main_08-7.pdf",
          "pages": "第 3–5 页",
          "exampleIds": [
            "pe-6-7-01"
          ]
        },
        {
          "id": "pc-6-7-02",
          "sectionId": "pk-6-7",
          "kind": "theorem",
          "title": "多元函数的泰勒公式",
          "brief": "用高阶微分记号 $d^kf=(dx\\partial_x+dy\\partial_y)^kf$，泰勒公式 $f=\\sum_{k=0}^{n}\\frac{1}{k!}d^kf(x_0,y_0)+R_n$，余项可取拉格朗日型或佩亚诺型。",
          "body": [
            "带拉格朗日余项：$f(x_0+\\Delta x,y_0+\\Delta y)=\\sum_{k=0}^{n}\\frac{1}{k!}d^kf(x_0,y_0)+\\frac{1}{(n+1)!}d^{n+1}f(P_\\theta)$。$n=0$ 即退化为中值定理。",
            "误差估计 $|R_n|\\le\\frac{M}{(n+1)!}(|\\Delta x|+|\\Delta y|)^{n+1}\\le\\frac{2^{n+1}M}{(n+1)!}\\rho^{n+1}$；带佩亚诺余项则 $R_n=o(\\rho^n)$。",
            "一阶泰勒多项式 $f(x_0,y_0)+f_x\\Delta x+f_y\\Delta y$；二阶再加 $\\frac12(f_{xx}\\Delta x^2+2f_{xy}\\Delta x\\Delta y+f_{yy}\\Delta y^2)$。"
          ],
          "formulas": [
            "f(x_0+\\Delta x,y_0+\\Delta y)=\\sum_{k=0}^{n}\\frac{1}{k!}d^kf(x_0,y_0)+\\frac{1}{(n+1)!}d^{n+1}f(P_\\theta)"
          ],
          "exampleIds": [
            "pe-6-7-01",
            "pe-6-7-02"
          ],
          "source": "main_08-7.pdf",
          "pages": "第 6–11 页"
        },
        {
          "id": "pc-6-7-03",
          "sectionId": "pk-6-7",
          "kind": "theorem",
          "title": "泰勒多项式的唯一性",
          "brief": "若 $f=P_n(\\Delta x,\\Delta y)+o(\\rho^n)$，则 $P_n$ 必是该点的 $n$ 阶泰勒多项式；因此可用一元展开相乘等途径求得，再对比系数读出偏导数。",
          "body": [
            "定理1.5（唯一性）：任何满足 $f=P_n+o(\\rho^n)$ 的 $n$ 次多项式 $P_n$ 都等于泰勒多项式，故可借助已知一元展开式相乘、合并得到。",
            "对比系数可反求偏导：如 $e^{-x}\\ln(1+x+y)=x+y-\\frac32x^2-2xy-\\frac12y^2+o(\\rho^2)$，由 $\\frac12f_{xx}=-\\frac32$、$f_{xy}=-2$ 得 $f_{xx}(0,0)=-3,f_{xy}(0,0)=-2$。"
          ],
          "tips": [
            "讲义提醒：考试不建议用展开相乘法，易错且需验证多个二元极限；常用 $(x+y)^2\\le2(x^2+y^2)$ 控制余项。"
          ],
          "exampleIds": [
            "pe-6-7-03",
            "pe-6-7-04"
          ],
          "source": "main_08-7.pdf",
          "pages": "第 12–14 页"
        }
      ],
      "examples": [
        {
          "id": "pe-6-7-01",
          "sectionId": "pk-6-7",
          "label": "例 1",
          "problem": "求 $f(x,y)=\\sin\\!\\left(\\dfrac{\\pi}{2}x^2y\\right)$ 在点 $(1,1)$ 处的二阶泰勒多项式及带佩亚诺余项的泰勒公式。",
          "solution": [
            "计算：$f(1,1)=1$，$f_x(1,1)=f_y(1,1)=0$，$f_{xx}(1,1)=-\\pi^2$，$f_{xy}(1,1)=-\\dfrac{\\pi^2}{2}$，$f_{yy}(1,1)=-\\dfrac{\\pi^2}{4}$。",
            "令 $\\Delta x=x-1,\\Delta y=y-1$，二阶泰勒公式为 $1+\\dfrac{1}{2!}\\left[-\\pi^2\\Delta x^2-\\pi^2\\Delta x\\Delta y-\\dfrac{\\pi^2}{4}\\Delta y^2\\right]+o(\\rho^2)$。",
            "即 $\\sin\\!\\left(\\dfrac{\\pi}{2}x^2y\\right)=1-\\dfrac{\\pi^2}{2}\\left[(x-1)^2+(x-1)(y-1)+\\dfrac14(y-1)^2\\right]+o(\\rho^2)$。"
          ],
          "answer": "$1-\\dfrac{\\pi^2}{2}\\left[(x-1)^2+(x-1)(y-1)+\\dfrac14(y-1)^2\\right]+o(\\rho^2)$",
          "source": "main_08-7.pdf",
          "pages": "第 11 页"
        },
        {
          "id": "pe-6-7-02",
          "sectionId": "pk-6-7",
          "label": "例 2",
          "problem": "求 $f(x,y)=x^2y-xy^2$ 在点 $(2,1)$ 处的三阶泰勒公式。",
          "solution": [
            "各阶偏导在 $(2,1)$ 的值：$f=2$；$f_x=3,f_y=0$；$f_{xx}=2,f_{xy}=2,f_{yy}=-4$；$f_{xxx}=0,f_{xxy}=2,f_{xyy}=-2,f_{yyy}=0$。",
            "代入三阶泰勒公式并化简：$f=2+3(x-2)+(x-2)^2+2(x-2)(y-1)-2(y-1)^2+(x-2)^2(y-1)-(x-2)(y-1)^2$。",
            "化简后恰为 $x^2y-xy^2$ 本身——$n$ 次多项式的 $n$ 阶泰勒多项式就是其自身。"
          ],
          "answer": "$2+3(x-2)+(x-2)^2+2(x-2)(y-1)-2(y-1)^2+(x-2)^2(y-1)-(x-2)(y-1)^2$（即原式）",
          "source": "main_08-7.pdf",
          "pages": "第 12 页"
        },
        {
          "id": "pe-6-7-03",
          "sectionId": "pk-6-7",
          "label": "例 3",
          "problem": "在 $(0,0)$ 邻域内将 $f(x,y)=e^x\\cos y$ 按带佩亚诺余项的泰勒公式展开至二次项。",
          "solution": [
            "用一元展开 $e^x=1+x+\\frac12x^2+o(x^2)$，$\\cos y=1-\\frac12y^2+o(y^2)$。",
            "两式相乘，注意 $o(x^2),o(y^2),xy^2,x^2y^2$ 等都是 $o(\\rho^2)$，整理得 $e^x\\cos y=1+x+\\frac12x^2-\\frac12y^2+o(\\rho^2)$。",
            "由泰勒多项式唯一性，此即所求。"
          ],
          "answer": "$1+x+\\dfrac12x^2-\\dfrac12y^2+o(\\rho^2)$",
          "source": "main_08-7.pdf",
          "pages": "第 13–14 页"
        },
        {
          "id": "pe-6-7-04",
          "sectionId": "pk-6-7",
          "label": "例 4",
          "problem": "求 $f(x,y)=e^{-x}\\ln(1+x+y)$ 在 $(0,0)$ 处的二阶带佩亚诺余项泰勒公式，并由此求 $f_{xx}(0,0)$ 与 $f_{xy}(0,0)$。",
          "solution": [
            "$e^{-x}=1-x+\\frac12x^2+o(x^2)$，把 $x+y$ 看作整体：$\\ln(1+x+y)=(x+y)-\\frac12(x+y)^2+o((x+y)^2)$。",
            "相乘并用 $(x+y)^2\\le2(x^2+y^2)$ 控制余项：$f=x+y-\\frac32x^2-2xy-\\frac12y^2+o(\\rho^2)$。",
            "对比系数：$\\frac{1}{2!}f_{xx}(0,0)=-\\frac32$，$\\frac{1}{2!}\\cdot2f_{xy}(0,0)=-2$，故 $f_{xx}(0,0)=-3$，$f_{xy}(0,0)=-2$。"
          ],
          "answer": "$f=x+y-\\dfrac32x^2-2xy-\\dfrac12y^2+o(\\rho^2)$；$f_{xx}(0,0)=-3$，$f_{xy}(0,0)=-2$",
          "source": "main_08-7.pdf",
          "pages": "第 14 页"
        }
      ]
    },
    {
      "id": "pk-6-8",
      "chapterId": "pk-ch6",
      "number": "6.8",
      "title": "隐函数存在定理·逆函数存在定理",
      "intro": "方程（组）在什么条件下能确定隐函数？关键是非零的偏导数或雅可比行列式。本节给出一个方程与方程组的隐函数存在定理、隐式求导法，以及逆函数存在定理与雅可比行列式的倒数关系。",
      "sources": [
        "main_08-8.pdf"
      ],
      "cards": [
        {
          "id": "pc-6-8-01",
          "sectionId": "pk-6-8",
          "kind": "theorem",
          "title": "一个方程的隐函数存在定理",
          "brief": "$F(x_0,y_0)=0$、$F$ 有连续一阶偏导且 $F_y(x_0,y_0)\\ne0$，则在 $x_0$ 邻域唯一确定可微隐函数 $y=f(x)$，$\\frac{dy}{dx}=-\\frac{F_x}{F_y}$。",
          "body": [
            "1-1 型（定理1.1）：条件 $F(x_0,y_0)=0$，$F_x,F_y$ 连续，$F_y(x_0,y_0)\\ne0$ ⇒ 唯一 $y=f(x)$，$y_0=f(x_0)$，$\\dfrac{dy}{dx}=-\\dfrac{F_x}{F_y}$。",
            "2-1 型（定理1.2）：$F(x,y,z)=0$，$F_z\\ne0$ ⇒ $z=z(x,y)$，$\\dfrac{\\partial z}{\\partial x}=-\\dfrac{F_x}{F_z}$，$\\dfrac{\\partial z}{\\partial y}=-\\dfrac{F_y}{F_z}$。",
            "公式不必死记：隐式求导（两边对 $x$ 求导、$y$ 视作 $x$ 的函数）或全微分形式不变性都能推出。唯一性须指定点 $(x_0,y_0)$，如 $x^2+y^2=1$ 有 $y=\\pm\\sqrt{1-x^2}$ 两支。"
          ],
          "formulas": [
            "\\frac{dy}{dx}=-\\frac{F_x}{F_y},\\quad \\frac{\\partial z}{\\partial x}=-\\frac{F_x}{F_z},\\quad \\frac{\\partial z}{\\partial y}=-\\frac{F_y}{F_z}"
          ],
          "tips": [
            "导数表达式中含 $y$（或 $z$）是正常的；代入具体点时需先由方程数值解出对应的 $y_1$（或 $z_1$）。"
          ],
          "exampleIds": [
            "pe-6-8-01",
            "pe-6-8-02",
            "pe-6-8-03"
          ],
          "source": "main_08-8.pdf",
          "pages": "第 5–12 页"
        },
        {
          "id": "pc-6-8-02",
          "sectionId": "pk-6-8",
          "kind": "theorem",
          "title": "雅可比行列式与方程组的隐函数",
          "brief": "方程组能否确定隐函数取决于关于待解变量的雅可比行列式是否非零；克拉默法则给出导数所满足线性方程组的解法。",
          "body": [
            "克拉默法则（定理1.3）：二元线性方程组系数行列式 $\\Delta\\ne0$ 时有唯一解 $x=\\Delta_1/\\Delta,\\ y=\\Delta_2/\\Delta$，其中 $\\Delta_1,\\Delta_2$ 是把系数行列式的第一、第二列分别换成常数列所得。",
            "雅可比矩阵的每一行是一个分量函数的梯度。关于待解变量 $u,v$ 的雅可比行列式记 $J=\\dfrac{D(F,G)}{D(u,v)}$，是由 $F_u,F_v,G_u,G_v$ 构成的二阶行列式。",
            "定理1.4（1-2 型）：$F(x_0,u_0,v_0)=G(x_0,u_0,v_0)=0$、连续一阶偏导、$J\\ne0$ ⇒ 唯一确定 $u(x),v(x)$；对 $x$ 隐式求导得关于 $u',v'$ 的线性方程组，用克拉默法则解出。2-2 型类似，$u,v$ 各有两个偏导数，两组方程的系数矩阵相同。"
          ],
          "formulas": [
            "J=\\frac{D(F,G)}{D(u,v)}=\\begin{vmatrix}F_u&F_v\\\\G_u&G_v\\end{vmatrix}"
          ],
          "exampleIds": [
            "pe-6-8-04",
            "pe-6-8-05",
            "pe-6-8-06"
          ],
          "source": "main_08-8.pdf",
          "pages": "第 13–25 页"
        },
        {
          "id": "pc-6-8-03",
          "sectionId": "pk-6-8",
          "kind": "theorem",
          "title": "逆函数存在定理",
          "brief": "映射 $x=x(u,v),y=y(u,v)$ 有连续一阶偏导且雅可比行列式 $J\\ne0$，则在对应点邻域存在逆映射；两者雅可比行列式互为倒数。",
          "body": [
            "定理1.5：$\\dfrac{D(x,y)}{D(u,v)}\\Big|_{(u_0,v_0)}\\ne0$ ⇒ 在 $(x_0,y_0)$ 邻域存在逆映射 $u(x,y),v(x,y)$。推论1.1：雅可比非零 ⇒ 局部双射（一元 $f'\\ne0$ ⇒ 局部严格单调的推广）。",
            "倒数关系 $\\dfrac{D(u,v)}{D(x,y)}=\\dfrac1J$；逆映射偏导 $u_x=\\dfrac{y_v}{J},\\ v_x=-\\dfrac{y_u}{J},\\ u_y=-\\dfrac{x_v}{J},\\ v_y=\\dfrac{x_u}{J}$。",
            "结论可推广到 $n$ 元映射；雅可比行列式在重积分换元中有几何意义（面积、体积的伸缩率）。"
          ],
          "formulas": [
            "\\frac{D(u,v)}{D(x,y)}=\\frac{1}{J},\\quad u_x=\\frac{y_v}{J},\\ v_x=-\\frac{y_u}{J},\\ u_y=-\\frac{x_v}{J},\\ v_y=\\frac{x_u}{J}"
          ],
          "exampleIds": [
            "pe-6-8-07",
            "pe-6-8-08"
          ],
          "source": "main_08-8.pdf",
          "pages": "第 22–25 页"
        }
      ],
      "examples": [
        {
          "id": "pe-6-8-01",
          "sectionId": "pk-6-8",
          "label": "例 1",
          "problem": "求方程 $\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}=1$（$a,b>0$）在点 $\\left(\\dfrac{a}{\\sqrt2},\\dfrac{b}{\\sqrt2}\\right)$ 附近所确定隐函数 $y=y(x)$ 的导数及 $y'\\!\\left(\\dfrac{a}{\\sqrt2}\\right)$。",
          "solution": [
            "令 $F=\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}-1$，则 $F_x=\\dfrac{2x}{a^2},F_y=\\dfrac{2y}{b^2}$ 连续，且 $F_y\\!\\left(\\dfrac{a}{\\sqrt2},\\dfrac{b}{\\sqrt2}\\right)=\\dfrac{\\sqrt2}{b}\\ne0$，满足隐函数存在定理。",
            "$y'(x)=-\\dfrac{F_x}{F_y}=-\\dfrac{b^2x}{a^2y}$。",
            "代入 $x=\\dfrac{a}{\\sqrt2},y=\\dfrac{b}{\\sqrt2}$：$y'\\!\\left(\\dfrac{a}{\\sqrt2}\\right)=-\\dfrac{b^2}{a^2}\\cdot\\dfrac{a/\\sqrt2}{b/\\sqrt2}=-\\dfrac{b}{a}$，即该点处椭圆切线斜率。"
          ],
          "answer": "$y'(x)=-\\dfrac{b^2x}{a^2y}$，$y'\\!\\left(\\dfrac{a}{\\sqrt2}\\right)=-\\dfrac{b}{a}$",
          "source": "main_08-8.pdf",
          "pages": "第 7–8 页"
        },
        {
          "id": "pe-6-8-02",
          "sectionId": "pk-6-8",
          "label": "例 2",
          "problem": "求由方程 $e^y+xy-e=0$ 所确定隐函数的导数 $\\dfrac{dy}{dx}$。",
          "solution": [
            "两边对 $x$ 求导（注意 $y=y(x)$）：$e^y\\dfrac{dy}{dx}+y+x\\dfrac{dy}{dx}=0$。",
            "解出 $\\dfrac{dy}{dx}=-\\dfrac{y}{x+e^y}$（$x+e^y\\ne0$）。式中 $y$ 是由方程确定的隐函数。"
          ],
          "answer": "$\\dfrac{dy}{dx}=-\\dfrac{y}{x+e^y}$",
          "source": "main_08-8.pdf",
          "pages": "第 10 页"
        },
        {
          "id": "pe-6-8-03",
          "sectionId": "pk-6-8",
          "label": "例 3",
          "problem": "求由方程 $xy+yz+e^{xz}=3$ 所确定隐函数 $z(x,y)$ 的偏导数 $\\dfrac{\\partial z}{\\partial x}$ 与 $\\dfrac{\\partial z}{\\partial y}$。",
          "solution": [
            "令 $F=xy+yz+e^{xz}-3$，则 $F_x=y+ze^{xz}$，$F_y=x+z$，$F_z=y+xe^{xz}$。",
            "套公式：$\\dfrac{\\partial z}{\\partial x}=-\\dfrac{F_x}{F_z}=-\\dfrac{y+ze^{xz}}{y+xe^{xz}}$，$\\dfrac{\\partial z}{\\partial y}=-\\dfrac{F_y}{F_z}=-\\dfrac{x+z}{y+xe^{xz}}$。",
            "隐式求导或全微分形式不变性（$ydx+xdy+zdy+ydz+e^{xz}(zdx+xdz)=0$）可得相同结果。"
          ],
          "answer": "$\\dfrac{\\partial z}{\\partial x}=-\\dfrac{y+ze^{xz}}{y+xe^{xz}}$，$\\dfrac{\\partial z}{\\partial y}=-\\dfrac{x+z}{y+xe^{xz}}$",
          "source": "main_08-8.pdf",
          "pages": "第 11–12 页"
        },
        {
          "id": "pe-6-8-04",
          "sectionId": "pk-6-8",
          "label": "例 4",
          "problem": "用克拉默法则解方程组 $\\begin{cases}2x+3y=8\\\\4x-y=2\\end{cases}$。",
          "solution": [
            "系数行列式 $\\Delta=\\begin{vmatrix}2&3\\\\4&-1\\end{vmatrix}=-2-12=-14\\ne0$，故有唯一解。",
            "$\\Delta_1=\\begin{vmatrix}8&3\\\\2&-1\\end{vmatrix}=-8-6=-14$，$\\Delta_2=\\begin{vmatrix}2&8\\\\4&2\\end{vmatrix}=4-32=-28$。",
            "$x=\\Delta_1/\\Delta=1$，$y=\\Delta_2/\\Delta=2$。"
          ],
          "answer": "$x=1$，$y=2$",
          "source": "main_08-8.pdf",
          "pages": "第 16 页"
        },
        {
          "id": "pe-6-8-05",
          "sectionId": "pk-6-8",
          "label": "例 5",
          "problem": "由方程组 $\\begin{cases}x^2+y^2-uv=0\\\\xy+u^2-v^2=0\\end{cases}$ 能否确定 $u,v$ 为 $(x,y)$ 的函数？在能确定的条件下求 $u_x,v_x,u_y,v_y$。",
          "solution": [
            "令 $F=x^2+y^2-uv,G=xy+u^2-v^2$，$J=\\dfrac{D(F,G)}{D(u,v)}=\\begin{vmatrix}-v&-u\\\\2u&-2v\\end{vmatrix}=2(u^2+v^2)$。当 $(x,y)\\ne(0,0)$ 时满足方程组的 $u,v$ 不同时为零，故 $J\\ne0$，可确定隐函数。",
            "两方程对 $x$ 求偏导：$2x-u_xv-uv_x=0$，$y+2uu_x-2vv_x=0$，克拉默法则解得 $u_x=\\dfrac{4xv-yu}{2(u^2+v^2)}$，$v_x=\\dfrac{4xu+vy}{2(u^2+v^2)}$。",
            "同理对 $y$ 求偏导：$u_y=\\dfrac{4yv-xu}{2(u^2+v^2)}$，$v_y=\\dfrac{xv+4yu}{2(u^2+v^2)}$。"
          ],
          "answer": "$u_x=\\dfrac{4xv-yu}{2(u^2+v^2)}$，$v_x=\\dfrac{4xu+vy}{2(u^2+v^2)}$，$u_y=\\dfrac{4yv-xu}{2(u^2+v^2)}$，$v_y=\\dfrac{xv+4yu}{2(u^2+v^2)}$",
          "source": "main_08-8.pdf",
          "pages": "第 20–21 页"
        },
        {
          "id": "pe-6-8-06",
          "sectionId": "pk-6-8",
          "label": "例 6",
          "problem": "设 $u=u(x,y),v=v(x,y)$ 由方程组 $\\begin{cases}u^2-v=3x+y\\\\u-2v^2=x-2y\\end{cases}$ 确定，求 $\\dfrac{\\partial u}{\\partial x}$ 与 $\\dfrac{\\partial v}{\\partial x}$。",
          "solution": [
            "两方程对 $x$ 求偏导（$u,v$ 视作 $(x,y)$ 的函数）：$2uu_x-v_x=3$，$u_x-4vv_x=1$。",
            "克拉默法则解得 $\\dfrac{\\partial u}{\\partial x}=\\dfrac{1-12v}{1-8uv}$，$\\dfrac{\\partial v}{\\partial x}=\\dfrac{2u-3}{1-8uv}$（$uv\\ne\\dfrac18$）。"
          ],
          "answer": "$\\dfrac{\\partial u}{\\partial x}=\\dfrac{1-12v}{1-8uv}$，$\\dfrac{\\partial v}{\\partial x}=\\dfrac{2u-3}{1-8uv}$（$uv\\ne\\tfrac18$）",
          "source": "main_08-8.pdf",
          "pages": "第 25 页"
        },
        {
          "id": "pe-6-8-07",
          "sectionId": "pk-6-8",
          "label": "例 7",
          "problem": "设映射 $x=ue^v,\\ y=v$，求其雅可比行列式，验证局部可逆并求逆映射及其雅可比行列式。",
          "solution": [
            "$J=\\dfrac{D(x,y)}{D(u,v)}=\\begin{vmatrix}e^v&ue^v\\\\0&1\\end{vmatrix}=e^v\\ne0$，故处处局部可逆（事实上全局可逆）。",
            "逆映射易解出 $u=xe^{-y},\\ v=y$。",
            "$J'=\\dfrac{D(u,v)}{D(x,y)}=\\begin{vmatrix}e^{-y}&-xe^{-y}\\\\0&1\\end{vmatrix}=e^{-y}=\\dfrac1J$，验证倒数关系。"
          ],
          "answer": "$J=e^v$，逆映射 $u=xe^{-y},v=y$，$J'=e^{-y}=1/J$",
          "source": "main_08-8.pdf",
          "pages": "第 24 页"
        },
        {
          "id": "pe-6-8-08",
          "sectionId": "pk-6-8",
          "label": "例 8",
          "problem": "证明极坐标变换 $x=r\\cos\\theta,\\ y=r\\sin\\theta$ 的雅可比行列式 $\\dfrac{D(x,y)}{D(r,\\theta)}=r$。",
          "solution": [
            "按定义 $\\dfrac{D(x,y)}{D(r,\\theta)}=\\begin{vmatrix}x_r&x_\\theta\\\\y_r&y_\\theta\\end{vmatrix}=\\begin{vmatrix}\\cos\\theta&-r\\sin\\theta\\\\\\sin\\theta&r\\cos\\theta\\end{vmatrix}$。",
            "展开 $=r\\cos^2\\theta+r\\sin^2\\theta=r$。证毕。"
          ],
          "answer": "$\\dfrac{D(x,y)}{D(r,\\theta)}=r$",
          "source": "main_08-8.pdf",
          "pages": "第 24–25 页"
        }
      ]
    },
    {
      "id": "pk-6-9",
      "chapterId": "pk-ch6",
      "number": "6.9",
      "title": "极值问题",
      "intro": "从极值的局部定义与一阶必要条件出发，用黑塞矩阵给出二阶充分条件，再讨论最值与最小二乘法，最后以拉格朗日乘子法处理等式约束下的条件极值。",
      "sources": [
        "main_08-9.pdf"
      ],
      "cards": [
        {
          "id": "pc-6-9-01",
          "sectionId": "pk-6-9",
          "kind": "definition",
          "title": "二元函数的极值与一阶必要条件",
          "brief": "极值是局部概念：内点邻域内 $f\\le f(x_0,y_0)$ 为极大、$f\\ge$ 为极小；可偏导的极值点必满足 $f_x=f_y=0$（梯度为零）。",
          "body": [
            "定义1.1：在 $(x_0,y_0)$ 某邻域内恒有 $f(x,y)\\le f(x_0,y_0)$ 则称极大值，$\\ge$ 则极小值。极值点必为内点，极值是局部而非全局概念。",
            "一阶必要条件（定理1.1/1.2）：若 $f$ 在极值点可偏导，则 $f_x=f_y=0$，即 $\\operatorname{grad}f=0$（固定 $y=y_0$ 化为一元用费马定理）。梯度为零的点称稳定点。",
            "极值点必是稳定点，但稳定点未必极值（如 $xy$ 在原点）；不可偏导的点也可能取极值。几何上极值点处切平面水平。"
          ],
          "formulas": [
            "\\operatorname{grad}f(x_0,y_0)=(f_x,f_y)=(0,0)"
          ],
          "exampleIds": [
            "pe-6-9-01",
            "pe-6-9-02",
            "pe-6-9-03"
          ],
          "source": "main_08-9.pdf",
          "pages": "第 2–5 页"
        },
        {
          "id": "pc-6-9-02",
          "sectionId": "pk-6-9",
          "kind": "theorem",
          "title": "二阶充分条件与黑塞矩阵",
          "brief": "稳定点处黑塞矩阵 $H$（$A=f_{xx},B=f_{xy},C=f_{yy}$）：$AC-B^2>0$ 且 $A>0$ 极小、$A<0$ 极大；$<0$ 鞍点；$=0$ 无法论断。",
          "body": [
            "定理1.3：在稳定点处记 $\\det H=AC-B^2$。(i) $>0$ 且 $A>0$ 为极小值点；(ii) $>0$ 且 $A<0$ 为极大值点；(iii) $<0$ 为鞍点（非极值）；(iv) $=0$ 不能断定。$\\det H>0$ 时必有 $A\\ne0$。",
            "证明思路：二阶泰勒展开后考察二次型 $A\\Delta x^2+2B\\Delta x\\Delta y+C\\Delta y^2$，当 $AC>B^2$ 时它保号且与 $A$ 同号（配方法）。",
            "$\\det H=0$ 时考察过该点的两条路径上 $f-f(x_0,y_0)$ 的符号是否相反，若相反则非极值。三元及以上的判别不作简单扩张。"
          ],
          "formulas": [
            "H=\\begin{pmatrix}f_{xx}&f_{xy}\\\\f_{xy}&f_{yy}\\end{pmatrix},\\quad \\det H=f_{xx}f_{yy}-f_{xy}^2"
          ],
          "exampleIds": [
            "pe-6-9-04",
            "pe-6-9-05"
          ],
          "source": "main_08-9.pdf",
          "pages": "第 5–13 页",
          "figure": {
            "src": "/figures/saddle.svg",
            "caption": "二阶充分条件（黑塞矩阵）：$D=AC-B^2>0$ 且 $A>0$ 极小、$A<0$ 极大；$D<0$ 为鞍点（如图 $z=x^2-y^2$）。"
          }
        },
        {
          "id": "pc-6-9-03",
          "sectionId": "pk-6-9",
          "kind": "method",
          "title": "最值问题与最小二乘法",
          "brief": "有界闭区域上连续函数必有最值；一般需比较内部极值与边界值。实际问题若可断言最值在内部取得且内部只有唯一稳定点，则该稳定点即最值点。",
          "body": [
            "求最值通常要比较区域内部所有极值与边界上的函数值；边界点无穷多，直接比较往往复杂。",
            "实用判据：若由问题实际性质可断言最值在区域内部取得（如函数值在边界上恒大于或恒小于内部），且区域内部只有唯一稳定点，则该稳定点就是最值点（无须再判别二阶条件）。若最值可能落在边界上，则内部唯一稳定点未必是最值点，仍须另行比较边界上的函数值。",
            "最小二乘法：求 $y=ax+b$ 使误差平方和 $u(a,b)=\\sum(ax_i+b-y_i)^2$ 最小，化为求二元函数 $u$ 的最小值点。"
          ],
          "exampleIds": [
            "pe-6-9-06"
          ],
          "source": "main_08-9.pdf",
          "pages": "第 13–15 页"
        },
        {
          "id": "pc-6-9-04",
          "sectionId": "pk-6-9",
          "kind": "method",
          "title": "条件极值与拉格朗日乘子法",
          "brief": "约束 $\\varphi(x,y)=0$ 下求 $f$ 极值：构造 $F=f+\\lambda\\varphi$，解 $F_x=F_y=F_\\lambda=0$；$\\lambda$ 称拉格朗日乘子，只适用等式约束。",
          "body": [
            "推导：由隐函数 $y(x)$，$\\dfrac{dz}{dx}=f_x-f_y\\dfrac{\\varphi_x}{\\varphi_y}=0$，令 $\\dfrac{f_y}{\\varphi_y}=-\\lambda$ 得 $f_x+\\lambda\\varphi_x=0,\\ f_y+\\lambda\\varphi_y=0,\\ \\varphi=0$。",
            "拉格朗日函数 $F(x,y,\\lambda)=f(x,y)+\\lambda\\varphi(x,y)$，解 $F_x=F_y=F_\\lambda=0$ 得条件稳定点。三元 $F(x,y,z,\\lambda)$；$n$ 元 $k$ 个约束 $F=f+\\sum_{i=1}^{k}\\lambda_i\\varphi_i$。",
            "条件极值的判定常靠问题的实际性质；拉格朗日乘子法只处理等式约束，不等式约束本书不讨论。"
          ],
          "formulas": [
            "F(x,y,\\lambda)=f(x,y)+\\lambda\\varphi(x,y),\\quad F_x=F_y=F_\\lambda=0"
          ],
          "exampleIds": [
            "pe-6-9-07",
            "pe-6-9-08",
            "pe-6-9-09"
          ],
          "source": "main_08-9.pdf",
          "pages": "第 15–20 页",
          "figure": {
            "src": "/figures/lagrangemult.svg",
            "caption": "条件极值与拉格朗日乘子法：极值处等高线与约束相切，$\\nabla f=-\\lambda\\nabla g$。"
          }
        }
      ],
      "examples": [
        {
          "id": "pe-6-9-01",
          "sectionId": "pk-6-9",
          "label": "例 1",
          "problem": "说明 $f(x,y)=(x-1)^2+(y-2)^2$ 在点 $(1,2)$ 处取得极小值。",
          "solution": [
            "$f(1,2)=0$。",
            "对任意 $(x,y)\\in\\mathbb{R}^2$ 都有 $f(x,y)=(x-1)^2+(y-2)^2\\ge0=f(1,2)$，故 $f(1,2)=0$ 是极小值（也是全局最小值）。"
          ],
          "answer": "极小值 $f(1,2)=0$",
          "source": "main_08-9.pdf",
          "pages": "第 3 页"
        },
        {
          "id": "pe-6-9-02",
          "sectionId": "pk-6-9",
          "label": "例 2",
          "problem": "说明 $f(x,y)=xy$ 在点 $(0,0)$ 处不是极值点。",
          "solution": [
            "$f(0,0)=0$。在 $(0,0)$ 任意邻域内取 $(\\varepsilon,\\varepsilon)$ 与 $(\\varepsilon,-\\varepsilon)$（$\\varepsilon>0$ 充分小）。",
            "$f(\\varepsilon,\\varepsilon)=\\varepsilon^2>0$，$f(\\varepsilon,-\\varepsilon)=-\\varepsilon^2<0$，邻域内既有更大也有更小值，故非极值点（鞍点）。"
          ],
          "answer": "$(0,0)$ 不是极值点（鞍点）",
          "source": "main_08-9.pdf",
          "pages": "第 3 页"
        },
        {
          "id": "pe-6-9-03",
          "sectionId": "pk-6-9",
          "label": "例 3",
          "problem": "证明 $f(x,y)=y^2+x^2-x^4$ 在 $(0,0)$ 处取得局部极小值，但该点不是全局极小值点。",
          "solution": [
            "$f(0,0)=0$。取矩形邻域 $|x|<\\varepsilon<1,|y|<\\varepsilon$，当 $0<|x|<1$ 时 $x^4<x^2$，故 $f=y^2+x^2-x^4>y^2\\ge0$，是局部极小。",
            "但沿 $y=0$：$f(x,0)=x^2(1-x^2)$，当 $|x|>1$ 时为负且 $x\\to\\infty$ 时 $\\to-\\infty$，故无全局最小值，$(0,0)$ 非全局极小值点。"
          ],
          "answer": "$(0,0)$ 是局部极小值点但不是全局极小值点",
          "source": "main_08-9.pdf",
          "pages": "第 3–4 页"
        },
        {
          "id": "pe-6-9-04",
          "sectionId": "pk-6-9",
          "label": "例 4",
          "problem": "求 $f(x,y)=\\dfrac{x^3+y^3}{3}+xy$ 的稳定点，并判别是否为极值点。",
          "solution": [
            "$f_x=x^2+y,\\ f_y=y^2+x$，令其为零解得稳定点 $(0,0)$ 与 $(-1,-1)$。",
            "$f_{xx}=2x,\\ f_{yy}=2y,\\ f_{xy}=1$。在 $(0,0)$：$\\det H=0\\cdot0-1=-1<0$，鞍点。",
            "在 $(-1,-1)$：$\\det H=(-2)(-2)-1=3>0$ 且 $f_{xx}=-2<0$，故为极大值点。"
          ],
          "answer": "稳定点 $(0,0)$（鞍点）与 $(-1,-1)$（极大值点）",
          "source": "main_08-9.pdf",
          "pages": "第 11–12 页"
        },
        {
          "id": "pe-6-9-05",
          "sectionId": "pk-6-9",
          "label": "例 5",
          "problem": "求 $f(x,y)=x^4+y^4-x^2-2xy-y^2$ 的稳定点，并判别是否为极值点。",
          "solution": [
            "$f_x=4x^3-2x-2y,\\ f_y=4y^3-2x-2y$。两式相减得 $4x^3=4y^3\\Rightarrow x=y$，代入得 $4x(x^2-1)=0$，稳定点 $(0,0),(1,1),(-1,-1)$。",
            "$f_{xx}=12x^2-2,\\ f_{yy}=12y^2-2,\\ f_{xy}=-2$。在 $(\\pm1,\\pm1)$：$\\det H=100-4=96>0$ 且 $f_{xx}=10>0$，均为极小值点。",
            "在 $(0,0)$：$\\det H=4-4=0$ 无法论断。沿 $y=-x$：$f=2x^4>0$；沿 $y=0$：$f=x^2(x^2-1)<0$（$0<x<1$），符号相反，故非极值点。"
          ],
          "answer": "$(1,1),(-1,-1)$ 为极小值点，$(0,0)$ 不是极值点",
          "source": "main_08-9.pdf",
          "pages": "第 12–13 页"
        },
        {
          "id": "pe-6-9-06",
          "sectionId": "pk-6-9",
          "label": "例 6",
          "problem": "由实验数据 $(x_i,y_i)$（$i=1,\\dots,n$，$n\\ge2$，$x_i$ 互异）求最佳线性近似 $y=ax+b$，使误差平方和 $u(a,b)=\\sum_{i=1}^{n}(ax_i+b-y_i)^2$ 最小。",
          "solution": [
            "$u$ 在全平面可微，极值点必为稳定点。令 $u_a=\\sum2(ax_i+b-y_i)x_i=0$，$u_b=\\sum2(ax_i+b-y_i)=0$。",
            "记 $S_x=\\sum x_i,\\ S_{x^2}=\\sum x_i^2,\\ S_y=\\sum y_i,\\ S_{xy}=\\sum x_iy_i$，得正规方程组 $S_{x^2}a+S_xb=S_{xy},\\ S_xa+nb=S_y$。系数行列式 $nS_{x^2}-S_x^2=\\sum_{i<j}(x_i-x_j)^2>0$，故有唯一稳定点 $(a_0,b_0)$。",
            "$u_{aa}=2S_{x^2},\\ u_{ab}=2S_x,\\ u_{bb}=2n$，$\\det H=4(nS_{x^2}-S_x^2)>0$ 且 $u_{aa}>0$，故 $(a_0,b_0)$ 是极小值点即最小值点。最佳线性近似为 $y=a_0x+b_0$。"
          ],
          "answer": "最佳线性近似 $y=a_0x+b_0$，$(a_0,b_0)$ 为方程组 $S_{x^2}a+S_xb=S_{xy},\\ S_xa+nb=S_y$ 的唯一解",
          "source": "main_08-9.pdf",
          "pages": "第 14–15 页"
        },
        {
          "id": "pe-6-9-07",
          "sectionId": "pk-6-9",
          "label": "例 7",
          "problem": "求平面上直线 $x+y=1$ 上到原点距离最近的点。",
          "solution": [
            "最小化距离平方 $f=x^2+y^2$，约束 $\\varphi=x+y-1=0$。构造 $F=x^2+y^2+\\lambda(x+y-1)$。",
            "解 $F_x=2x+\\lambda=0,\\ F_y=2y+\\lambda=0,\\ F_\\lambda=x+y-1=0$，得 $x=y=\\dfrac12$。",
            "最近点 $\\left(\\dfrac12,\\dfrac12\\right)$ 正是原点到直线的垂足。"
          ],
          "answer": "最近点为 $\\left(\\dfrac12,\\dfrac12\\right)$",
          "source": "main_08-9.pdf",
          "pages": "第 17–18 页"
        },
        {
          "id": "pe-6-9-08",
          "sectionId": "pk-6-9",
          "label": "例 8",
          "problem": "求 $f(x,y,z)=xyz$ 在球面 $x^2+y^2+z^2=R^2$（$x,y,z>0,R>0$）上的最大值。",
          "solution": [
            "当点趋向第一卦限球面的三条边界时 $f\\to0$，而内部 $f>0$，故最大值必在内部达到。",
            "构造 $F=xyz+\\lambda(x^2+y^2+z^2-R^2)$，解 $yz+2x\\lambda=0,\\ xz+2y\\lambda=0,\\ xy+2z\\lambda=0$，得 $\\lambda=-\\dfrac{yz}{2x}=-\\dfrac{xz}{2y}=-\\dfrac{xy}{2z}$，从而 $x^2=y^2=z^2$，代入约束 $3x^2=R^2$。",
            "唯一稳定点 $\\left(\\dfrac{R}{\\sqrt3},\\dfrac{R}{\\sqrt3},\\dfrac{R}{\\sqrt3}\\right)$ 即最大值点，最大值 $\\dfrac{R^3}{3\\sqrt3}$。由此还可推出均值不等式 $\\sqrt[3]{abc}\\le\\dfrac{a+b+c}{3}$。"
          ],
          "answer": "最大值 $\\dfrac{R^3}{3\\sqrt3}$，在 $\\left(\\dfrac{R}{\\sqrt3},\\dfrac{R}{\\sqrt3},\\dfrac{R}{\\sqrt3}\\right)$ 处取得",
          "source": "main_08-9.pdf",
          "pages": "第 18–19 页"
        },
        {
          "id": "pe-6-9-09",
          "sectionId": "pk-6-9",
          "label": "例 9",
          "problem": "平面 $x+y+z=1$ 截圆柱面 $x^2+y^2=1$ 得椭圆周，求其上离原点最近及最远的点。",
          "solution": [
            "求 $f=x^2+y^2+z^2$ 在约束 $x+y+z=1,\\ x^2+y^2=1$ 下的最值。构造 $F=f+\\lambda_1(x+y+z-1)+\\lambda_2(x^2+y^2-1)$。",
            "$F_x=2x+\\lambda_1+2x\\lambda_2=0,\\ F_y=2y+\\lambda_1+2y\\lambda_2=0,\\ F_z=2z+\\lambda_1=0$，推出 $x(1+\\lambda_2)=z,\\ y(1+\\lambda_2)=z$。",
            "若 $\\lambda_2=-1$ 则 $z=0$，得 $(1,0,0),(0,1,0)$；若 $\\lambda_2\\ne-1$ 则 $x=y=\\dfrac{z}{1+\\lambda_2}$，得 $\\left(\\dfrac{\\sqrt2}{2},\\dfrac{\\sqrt2}{2},1-\\sqrt2\\right)$ 与 $\\left(-\\dfrac{\\sqrt2}{2},-\\dfrac{\\sqrt2}{2},1+\\sqrt2\\right)$。比较距离：最近 $(1,0,0),(0,1,0)$，最远 $\\left(-\\dfrac{\\sqrt2}{2},-\\dfrac{\\sqrt2}{2},1+\\sqrt2\\right)$。"
          ],
          "answer": "最近点 $(1,0,0),(0,1,0)$；最远点 $\\left(-\\dfrac{\\sqrt2}{2},-\\dfrac{\\sqrt2}{2},1+\\sqrt2\\right)$",
          "source": "main_08-9.pdf",
          "pages": "第 19–20 页"
        }
      ]
    }
  ]
}
