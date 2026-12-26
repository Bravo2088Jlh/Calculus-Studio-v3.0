import type { CourseChapter } from '../types'

export const ch7: CourseChapter = {
  "id": "pk-ch7",
  "number": 7,
  "title": "重积分",
  "subtitle": "把一元定积分的“分割、近似、求和、取极限”推广到平面与空间区域：建立二重积分的概念与性质，掌握直角坐标、极坐标与一般变量替换下的累次积分计算，并进一步推广到三重积分",
  "sections": [
    {
      "id": "pk-7-1",
      "chapterId": "pk-ch7",
      "number": "7.1",
      "title": "二重积分的概念与性质",
      "intro": "与定积分一样，二重积分通过“分割、近似、求和、取极限”定义在有界闭区域 $D$ 上的二元函数：当各小区域最大直径 $\\lambda\\to0$ 时黎曼和 $\\sum f(x_i,y_i)\\Delta\\sigma_i$ 的极限。本节给出二重积分的定义及其几何、物理意义，并建立可积条件与线性、区域可加、保序、绝对值不等式、积分中值定理等基本性质。",
      "sources": [
        "chap7-1-2.pdf"
      ],
      "cards": [
        {
          "id": "pc-7-1-01",
          "sectionId": "pk-7-1",
          "kind": "definition",
          "title": "二重积分的定义：分割、近似、求和、取极限",
          "brief": "设 $z=f(x,y)$ 在有界闭区域 $D$ 上有定义。把 $D$ 分成 $n$ 个小区域，在每个 $D_i$ 中任取 $(x_i,y_i)$ 作黎曼和；当各小区域直径的最大者 $\\lambda\\to0$ 时和的极限即二重积分。",
          "body": [
            "与定积分类似，二重积分通过四步定义：① 用曲线（也可用平行于坐标轴的直线）把 $D$ 分割成小区域 $D_1,\\dots,D_n$，记 $\\Delta\\sigma_i$ 为 $D_i$ 的面积，$\\lambda$ 为各小区域直径的最大者；② 在每个 $D_i$ 中任取一点 $(x_i,y_i)$，作近似 $f(x_i,y_i)\\Delta\\sigma_i$；③ 求和 $\\sum_{i=1}^{n}f(x_i,y_i)\\Delta\\sigma_i$；④ 令 $\\lambda\\to0$ 取极限。",
            "若该极限存在，称 $f$ 在 $D$ 上可积，极限值称为 $f$ 在 $D$ 上的二重积分。该极限与分割方式及取点方式无关。直角坐标系下常记作 $\\iint_D f(x,y)\\,dx\\,dy$。",
            "多元函数的定积分称为重积分；重积分是定积分（而非不定积分）向多元函数的推广。"
          ],
          "formulas": [
            "\\iint_D f(x,y)\\,d\\sigma=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}f(x_i,y_i)\\Delta\\sigma_i"
          ],
          "source": "chap7-1-2.pdf",
          "pages": "第 3–5 页"
        },
        {
          "id": "pc-7-1-02",
          "sectionId": "pk-7-1",
          "kind": "formula",
          "title": "二重积分的几何意义与物理意义",
          "brief": "若 $f\\ge0$，$\\iint_D f\\,d\\sigma$ 是以 $D$ 为底、曲面 $z=f(x,y)$ 为顶的曲顶柱体体积；$f$ 变号时是各小柱体体积的代数和；$f\\equiv1$ 时积分为区域面积。物理上可表示面密度为 $\\rho(x,y)$ 的薄板质量。",
          "body": [
            "$f(x,y)\\equiv1$ 时，$\\iint_D d\\sigma$ 等于区域 $D$ 的面积。",
            "$f(x,y)\\ge0$ 时，黎曼和近似曲顶柱体的体积，$\\iint_D f\\,d\\sigma$ 即该体积；若 $f$ 有正有负，则积分是各小柱体体积的代数和（$xOy$ 面上方取正、下方取负）。例如 $D=\\{-\\pi\\le x\\le\\pi,\\ -\\tfrac{\\pi}{2}\\le y\\le\\tfrac{\\pi}{2}\\}$ 上 $\\iint_D\\sin x\\cos y\\,d\\sigma=0$。",
            "面密度为 $\\rho(x,y)$ 的薄板质量：把 $D$ 分割、近似、求和、取极限得 $m=\\iint_D\\rho(x,y)\\,d\\sigma$。"
          ],
          "formulas": [
            "\\iint_D d\\sigma=D\\ \\text{的面积}",
            "\\iint_D f(x,y)\\,d\\sigma\\approx\\sum_{i=1}^{n}f(x_i,y_i)\\Delta\\sigma_i",
            "m=\\iint_D\\rho(x,y)\\,d\\sigma=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}\\rho(x_i,y_i)\\Delta\\sigma_i"
          ],
          "exampleIds": [
            "pe-7-1-01",
            "pe-7-1-02",
            "pe-7-1-03"
          ],
          "source": "chap7-1-2.pdf",
          "pages": "第 5–6 页"
        },
        {
          "id": "pc-7-1-03",
          "sectionId": "pk-7-1",
          "kind": "theorem",
          "title": "定理 1.1：连续函数可积",
          "brief": "有界闭区域上连续的二元函数一定可积；分段连续（有限条光滑曲线把 $D$ 分成有限块、每块上连续）的函数也可积。",
          "body": [
            "一个在有界闭区域上连续的二元函数是可积的。",
            "分段连续的函数也可积：有限条光滑曲线把 $D$ 分成有限块，函数在每块上连续。可积性不是本课程的重点。"
          ],
          "source": "chap7-1-2.pdf",
          "pages": "第 6 页"
        },
        {
          "id": "pc-7-1-04",
          "sectionId": "pk-7-1",
          "kind": "theorem",
          "title": "性质：线性性质与区域可加性",
          "brief": "二重积分运算是线性的：和（差）的积分等于积分的和（差），常数因子可提出；区域可分解为互不重叠的两块时，积分等于各块积分之和。",
          "body": [
            "固定有界闭区域 $D$，映射 $f\\mapsto\\iint_D f(x,y)\\,d\\sigma\\in\\mathbb{R}$ 是线性的。",
            "区域可加性：若 $D$ 可分解为两个互不重叠的区域 $D_1$ 与 $D_2$，且 $f$ 在 $D_1,D_2$ 上均可积，则积分可拆为两块之和。",
            "以下性质均假定所涉函数在有界闭区域 $D$ 上可积。"
          ],
          "formulas": [
            "\\iint_D[f(x,y)\\pm g(x,y)]\\,d\\sigma=\\iint_D f(x,y)\\,d\\sigma\\pm\\iint_D g(x,y)\\,d\\sigma",
            "\\iint_D kf(x,y)\\,d\\sigma=k\\iint_D f(x,y)\\,d\\sigma\\quad(k\\ \\text{为常数})",
            "\\iint_D f(x,y)\\,d\\sigma=\\iint_{D_1}f(x,y)\\,d\\sigma+\\iint_{D_2}f(x,y)\\,d\\sigma"
          ],
          "source": "chap7-1-2.pdf",
          "pages": "第 7 页"
        },
        {
          "id": "pc-7-1-05",
          "sectionId": "pk-7-1",
          "kind": "theorem",
          "title": "性质：保序性、非负性与绝对值不等式",
          "brief": "若 $f\\le g$ 则 $\\iint_D f\\le\\iint_D g$；$f\\ge0$ 时积分非负；绝对值不等式 $\\left|\\iint_D f\\right|\\le\\iint_D|f|$ 由 $-|f|\\le f\\le|f|$ 推出。",
          "body": [
            "保序性：若 $f(x,y)\\le g(x,y)$ 对一切 $(x,y)\\in D$ 成立，则 $\\iint_D f\\,d\\sigma\\le\\iint_D g\\,d\\sigma$。",
            "由保序性立即推出：$f\\ge0$ 时 $\\iint_D f\\,d\\sigma\\ge0$。",
            "因 $-|f|\\le f\\le|f|$，再用保序性可得绝对值不等式。"
          ],
          "formulas": [
            "\\iint_D f(x,y)\\,d\\sigma\\leqslant\\iint_D g(x,y)\\,d\\sigma",
            "\\left|\\iint_D f(x,y)\\,d\\sigma\\right|\\leqslant\\iint_D|f(x,y)|\\,d\\sigma"
          ],
          "exampleIds": [
            "pe-7-1-04",
            "pe-7-1-05"
          ],
          "source": "chap7-1-2.pdf",
          "pages": "第 7 页"
        },
        {
          "id": "pc-7-1-06",
          "sectionId": "pk-7-1",
          "kind": "theorem",
          "title": "性质：积分中值定理",
          "brief": "$f$ 在有界闭区域 $D$ 上连续，则存在 $(x_0,y_0)\\in D$ 使 $\\iint_D f\\,d\\sigma=f(x_0,y_0)\\cdot S$，其中 $S$ 为 $D$ 的面积；还可加权推广。",
          "body": [
            "证明思路：设 $m,M$ 分别是 $f$ 在 $D$ 上的最小值与最大值，由保序性 $\\iint_D m\\,d\\sigma\\le\\iint_D f\\,d\\sigma\\le\\iint_D M\\,d\\sigma$，即 $mS\\le\\iint_D f\\,d\\sigma\\le MS$；两边除以 $S$ 后对连续函数用介值定理即得。",
            "加权推广（例 1.6）：若 $f$ 连续、$g$ 可积且 $g\\ge0$，则存在 $(x_0,y_0)\\in D$ 使 $\\iint_D fg\\,d\\sigma=f(x_0,y_0)\\iint_D g\\,d\\sigma$。"
          ],
          "formulas": [
            "\\iint_D f(x,y)\\,d\\sigma=f(x_0,y_0)\\cdot S=f(x_0,y_0)\\iint_D d\\sigma"
          ],
          "exampleIds": [
            "pe-7-1-06"
          ],
          "source": "chap7-1-2.pdf",
          "pages": "第 7–9 页"
        }
      ],
      "examples": [
        {
          "id": "pe-7-1-01",
          "sectionId": "pk-7-1",
          "label": "例 1",
          "problem": "设 $f(x,y)\\equiv1$，说明二重积分 $\\iint_D d\\sigma$ 的几何意义。",
          "solution": [
            "每个小区域上 $f(x_i,y_i)=1$，黎曼和 $\\sum_{i=1}^{n}\\Delta\\sigma_i$ 近似 $D$ 的总面积。",
            "令 $\\lambda\\to0$ 取极限，和式的极限恰为区域 $D$ 的面积。"
          ],
          "answer": "$\\iint_D d\\sigma=D$ 的面积",
          "source": "chap7-1-2.pdf",
          "pages": "第 5 页"
        },
        {
          "id": "pe-7-1-02",
          "sectionId": "pk-7-1",
          "label": "例 2",
          "problem": "设 $f(x,y)\\geqslant0$，说明二重积分 $\\iint_D f(x,y)\\,d\\sigma$ 的几何意义。",
          "solution": [
            "每个小柱体的体积近似为 $f(x_i,y_i)\\Delta\\sigma_i$，黎曼和 $\\sum f(x_i,y_i)\\Delta\\sigma_i$ 近似曲顶柱体的总体积。",
            "取极限后，$\\iint_D f(x,y)\\,d\\sigma$ 等于以 $D$ 为底、曲面 $z=f(x,y)$ 为顶的曲顶柱体体积。"
          ],
          "answer": "以 $D$ 为底、曲面 $z=f(x,y)$ 为顶的曲顶柱体体积",
          "source": "chap7-1-2.pdf",
          "pages": "第 5 页"
        },
        {
          "id": "pe-7-1-03",
          "sectionId": "pk-7-1",
          "label": "例 3",
          "problem": "求面密度为 $\\rho(x,y)$ 的薄板（所占区域为 $D$）的质量。",
          "solution": [
            "把 $D$ 分割成小区域 $D_i$，每个 $D_i$ 上的质量近似为 $\\rho(x_i,y_i)\\Delta\\sigma_i$。",
            "求和并取极限 $\\lambda\\to0$：$m=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}\\rho(x_i,y_i)\\Delta\\sigma_i=\\iint_D\\rho(x,y)\\,d\\sigma$。"
          ],
          "answer": "$m=\\iint_D\\rho(x,y)\\,d\\sigma$",
          "source": "chap7-1-2.pdf",
          "pages": "第 6 页"
        },
        {
          "id": "pe-7-1-04",
          "sectionId": "pk-7-1",
          "label": "例 4",
          "problem": "设 $f(x,y)$ 在有界闭区域 $D$ 上连续且非负，且 $\\iint_D f(x,y)\\,d\\sigma=0$。证明 $f(x,y)\\equiv0$。",
          "solution": [
            "反证法。若存在 $(x_0,y_0)\\in D$ 使 $f(x_0,y_0)>0$，由连续性，存在 $(x_0,y_0)$ 的一个小邻域，在其上 $f(x,y)>\\tfrac12 f(x_0,y_0)>0$。",
            "于是积分至少包含该小邻域上的正贡献，$\\iint_D f\\,d\\sigma>0$，与已知矛盾。"
          ],
          "answer": "$f(x,y)\\equiv0$",
          "source": "chap7-1-2.pdf",
          "pages": "第 8 页"
        },
        {
          "id": "pe-7-1-05",
          "sectionId": "pk-7-1",
          "label": "例 5",
          "problem": "比较 $\\iint_D(x+y)^2\\,d\\sigma$ 与 $\\iint_D(x+y)^3\\,d\\sigma$ 的大小，其中 $D$ 为满足 $x+y\\geqslant1$ 的矩形区域。",
          "solution": [
            "在 $D$ 上 $x+y\\geqslant1$，故 $(x+y)^2\\leqslant(x+y)^3$。",
            "由保序性得 $\\iint_D(x+y)^2\\,d\\sigma\\leqslant\\iint_D(x+y)^3\\,d\\sigma$；结合例 4 可进一步判定等号不能成立。"
          ],
          "answer": "$\\iint_D(x+y)^2\\,d\\sigma\\leqslant\\iint_D(x+y)^3\\,d\\sigma$",
          "source": "chap7-1-2.pdf",
          "pages": "第 8 页"
        },
        {
          "id": "pe-7-1-06",
          "sectionId": "pk-7-1",
          "label": "例 6",
          "problem": "设 $f(x,y)$ 在有界闭区域 $D$ 上连续，$g(x,y)$ 在 $D$ 上可积且 $g(x,y)\\geqslant0$。证明：存在 $(x_0,y_0)\\in D$，使得 $\\iint_D f(x,y)g(x,y)\\,d\\sigma=f(x_0,y_0)\\iint_D g(x,y)\\,d\\sigma$。",
          "solution": [
            "情况 1：$\\iint_D g\\,d\\sigma=0$。因 $g\\ge0$ 且可积，由例 4 知 $g$ 几乎处处为零，故 $\\iint_D fg\\,d\\sigma=0$，结论成立。",
            "情况 2：$\\iint_D g\\,d\\sigma>0$。设 $m,M$ 为 $f$ 的最小值与最大值，则 $m\\iint_D g\\,d\\sigma\\le\\iint_D fg\\,d\\sigma\\le M\\iint_D g\\,d\\sigma$。",
            "两边除以 $\\iint_D g\\,d\\sigma$ 得 $m\\le\\dfrac{\\iint_D fg\\,d\\sigma}{\\iint_D g\\,d\\sigma}\\le M$；因 $f$ 在连通区域 $D$ 上连续，由介值定理存在 $(x_0,y_0)\\in D$ 使 $f(x_0,y_0)$ 等于该中间值，两边乘 $\\iint_D g\\,d\\sigma$ 即得。"
          ],
          "answer": "存在 $(x_0,y_0)\\in D$ 使 $\\iint_D f(x,y)g(x,y)\\,d\\sigma=f(x_0,y_0)\\iint_D g(x,y)\\,d\\sigma$",
          "source": "chap7-1-2.pdf",
          "pages": "第 8–9 页"
        }
      ]
    },
    {
      "id": "pk-7-2",
      "chapterId": "pk-ch7",
      "number": "7.2",
      "title": "二重积分的计算",
      "intro": "计算二重积分的基本方法是把它转化为连续计算两个定积分（累次积分）。本节先给出直角坐标下 X 型、Y 型区域的累次积分公式与交换积分次序的方法，再介绍对称性化简、极坐标替换（面积元素 $r\\,drd\\theta$）与一般变量替换公式，并通过大量典型例题展示各种技巧。",
      "sources": [
        "chap7-1-2.pdf"
      ],
      "cards": [
        {
          "id": "pc-7-2-01",
          "sectionId": "pk-7-2",
          "kind": "theorem",
          "title": "定理 2.1：X 型区域的累次积分公式",
          "brief": "若 $D=\\{(x,y)\\mid a\\le x\\le b,\\ \\varphi_1(x)\\le y\\le\\varphi_2(x)\\}$，则 $\\iint_D f\\,dxdy=\\int_a^b\\left[\\int_{\\varphi_1(x)}^{\\varphi_2(x)}f(x,y)\\,dy\\right]dx$：内层对 $y$ 积分（$x$ 视为常数），外层对 $x$ 积分。",
          "body": [
            "该公式也常写作 $\\int_a^b dx\\int_{\\varphi_1(x)}^{\\varphi_2(x)}f(x,y)\\,dy$，称这样的累次积分为 $x$ 型累次积分。",
            "直观证明：二重积分的几何意义是曲顶柱体的体积 $V$。用平面 $x=x_0$ 截该曲顶柱体，截面面积为 $A(x_0)=\\int_{\\varphi_1(x_0)}^{\\varphi_2(x_0)}f(x_0,y)\\,dy$；对一般的 $x$ 得截面面积函数 $A(x)$，于是体积 $V=\\int_a^b A(x)\\,dx$。",
            "在计算内层积分时，$y$ 是积分变量，$x$ 固定（看作常数）。"
          ],
          "formulas": [
            "\\iint_D f(x,y)\\,dxdy=\\int_a^b\\left[\\int_{\\varphi_1(x)}^{\\varphi_2(x)}f(x,y)\\,dy\\right]dx",
            "A(x_0)=\\int_{\\varphi_1(x_0)}^{\\varphi_2(x_0)}f(x_0,y)\\,dy,\\qquad V=\\int_a^b A(x)\\,dx"
          ],
          "exampleIds": [
            "pe-7-2-01",
            "pe-7-2-02"
          ],
          "source": "chap7-1-2.pdf",
          "pages": "第 10–11 页"
        },
        {
          "id": "pc-7-2-02",
          "sectionId": "pk-7-2",
          "kind": "theorem",
          "title": "Y 型区域的累次积分公式",
          "brief": "若 $D=\\{(x,y)\\mid c\\le y\\le d,\\ x_1(y)\\le x\\le x_2(y)\\}$，则 $\\iint_D f\\,dxdy=\\int_c^d dy\\int_{x_1(y)}^{x_2(y)}f(x,y)\\,dx$，称为 $y$ 型累次积分。",
          "body": [
            "同一区域既可用 X 型也可用 Y 型，两种次序结果相同，但难度可能差别很大。",
            "当区域较复杂、内层积分的上下限不统一时，需要把区域分段处理。",
            "注：可以让 $\\varphi_1,\\varphi_2$ 是分段函数，但这种做法没有什么好处。"
          ],
          "formulas": [
            "\\iint_D f(x,y)\\,dxdy=\\int_c^d dy\\int_{x_1(y)}^{x_2(y)}f(x,y)\\,dx"
          ],
          "exampleIds": [
            "pe-7-2-03"
          ],
          "source": "chap7-1-2.pdf",
          "pages": "第 14–15 页"
        },
        {
          "id": "pc-7-2-03",
          "sectionId": "pk-7-2",
          "kind": "method",
          "title": "交换积分次序",
          "brief": "先对 $y$ 积分无法进行时（如 $e^{y^2}$ 无初等原函数），需从累次积分的上下限还原区域 $D$、改画为另一型，再交换次序计算。",
          "body": [
            "化累次积分的四条事实：① 同一区域可用 X 型或 Y 型两种次序；② 无论哪种次序，外层积分的上下限永远是常数；③ 内层、外层上限都大于等于下限；④ 积分次序影响计算难度，一种次序可能难以甚至无法计算，另一种则很容易。",
            "$e^{y^2}$ 的原函数不是初等函数，$\\int_0^a dx\\int_x^a e^{y^2}dy$ 必须先交换次序：由上下限得 $D=\\{(x,y)\\mid0\\le x\\le a,\\ x\\le y\\le a\\}$，改写为 $\\int_0^a dy\\int_0^y e^{y^2}dx$。",
            "多个累次积分之和（区域分段所致）可合并：先画图还原整体区域，再按另一型定限。"
          ],
          "formulas": [
            "\\int_0^a dx\\int_x^a e^{y^2}\\,dy=\\int_0^a dy\\int_0^y e^{y^2}\\,dx=\\tfrac12(e^{a^2}-1)"
          ],
          "exampleIds": [
            "pe-7-2-04",
            "pe-7-2-05"
          ],
          "source": "chap7-1-2.pdf",
          "pages": "第 15–16 页"
        },
        {
          "id": "pc-7-2-04",
          "sectionId": "pk-7-2",
          "kind": "method",
          "title": "积分区域的四种描述方式及其转化",
          "brief": "区域 $D$ 可用集合、语言、画图、累次积分上下限四种方式描述；熟练掌握它们之间的转化（尤其画图）是交换积分次序与计算二重积分的基础。",
          "body": [
            "① 集合描述：$D=\\{(x,y)\\mid c\\le y\\le d,\\ x_1(y)\\le x\\le x_2(y)\\}$；② 语言描述：$D$ 由直线 $y=0,\\ y=1,\\ y=x,\\ y=x+1$ 所围成；③ 画图描述：画出 $D$ 的平面图像；④ 直接给出累次积分的表达式，其内外层上下限描述了 $D$。",
            "分段函数可先按分界线（如 $y=e^x$）把区域分成两块分别积分。",
            "注意：连续函数必有原函数，但原函数不一定是初等函数，如 $\\int\\tfrac{\\sin x}{x}\\,dx$、$\\int e^{-x^2}dx$ 都不能用初等函数表示。"
          ],
          "exampleIds": [
            "pe-7-2-06"
          ],
          "source": "chap7-1-2.pdf",
          "pages": "第 16–17 页"
        },
        {
          "id": "pc-7-2-05",
          "sectionId": "pk-7-2",
          "kind": "method",
          "title": "参数方程边界的区域（摆线）",
          "brief": "边界曲线由参数方程给出时（如摆线拱），先把内层积分积出，再用参数方程换元计算外层积分。",
          "body": [
            "摆线 $x=a(t-\\sin t),\\ y=a(1-\\cos t)$ 的一拱与 $x$ 轴围成区域 $D$，记上边界为 $y=y(x)$（$0\\le x\\le2\\pi a$）。",
            "先对 $y$ 积分：$\\iint_D y\\,dxdy=\\int_0^{2\\pi a}dx\\int_0^{y(x)}y\\,dy=\\int_0^{2\\pi a}\\tfrac12 y^2(x)\\,dx$。",
            "再代入参数方程换元：$x=a(t-\\sin t)$，$dx=a(1-\\cos t)\\,dt$，化为一元定积分 $\\tfrac{a^3}{2}\\int_0^{2\\pi}(1-\\cos t)^3dt$。",
            "若不会精确画图，可用特殊点描出大致图形。"
          ],
          "formulas": [
            "\\iint_D y\\,dxdy=\\tfrac{a^3}{2}\\int_0^{2\\pi}(1-\\cos t)^3\\,dt=\\tfrac{5\\pi}{2}a^3"
          ],
          "exampleIds": [
            "pe-7-2-07"
          ],
          "source": "chap7-1-2.pdf",
          "pages": "第 17–18 页"
        },
        {
          "id": "pc-7-2-06",
          "sectionId": "pk-7-2",
          "kind": "formula",
          "title": "对称区域上的奇偶性化简",
          "brief": "$D$ 关于 $x$ 轴对称时，若 $f$ 关于 $y$ 为偶函数则积分等于上半部分的两倍，为奇函数则为 $0$；关于 $y$ 轴对称时对 $x$ 的奇偶性同理。",
          "body": [
            "$D$ 关于 $x$ 轴对称（记 $D_1=\\{(x,y)\\in D\\mid y\\ge0\\}$）：$f$ 关于 $y$ 是偶函数 $\\Rightarrow\\iint_D f\\,dxdy=2\\iint_{D_1}f\\,dxdy$；关于 $y$ 是奇函数 $\\Rightarrow\\iint_D f\\,dxdy=0$。",
            "$D$ 关于 $y$ 轴对称（记 $D_2=\\{(x,y)\\in D\\mid x\\ge0\\}$）：$f$ 关于 $x$ 是偶函数 $\\Rightarrow\\iint_D f\\,dxdy=2\\iint_{D_2}f\\,dxdy$；关于 $x$ 是奇函数 $\\Rightarrow\\iint_D f\\,dxdy=0$。",
            "注意：$D$ 关于 $x$ 轴对称意味着对固定的 $x$，$y$ 的集合关于原点对称，从而可讨论 $f$ 关于 $y$ 的奇偶性。",
            "区域对称与被积函数奇偶两个条件缺一不可。"
          ],
          "formulas": [
            "\\iint_D f(x,y)\\,dxdy=2\\iint_{D_1}f(x,y)\\,dxdy\\quad\\text{或}\\quad0"
          ],
          "exampleIds": [
            "pe-7-2-08",
            "pe-7-2-09"
          ],
          "source": "chap7-1-2.pdf",
          "pages": "第 18–19 页"
        },
        {
          "id": "pc-7-2-07",
          "sectionId": "pk-7-2",
          "kind": "theorem",
          "title": "定理 2.2：极坐标替换公式",
          "brief": "$x=r\\cos\\theta,\\ y=r\\sin\\theta$ 下 $\\iint_D f(x,y)\\,d\\sigma=\\iint_{D'}f(r\\cos\\theta,r\\sin\\theta)\\,r\\,drd\\theta$，面积元素变为 $d\\sigma=r\\,drd\\theta$，不能忘记因子 $r$！",
          "body": [
            "$D'$ 是 $D$ 在 $Or\\theta$ 平面上的对应区域；直角坐标化极坐标用 $r=\\sqrt{x^2+y^2}$、$\\theta=\\arctan\\tfrac yx$。例如扇形区域 $\\{r_1^2\\le x^2+y^2\\le r_2^2,\\ 0\\le y\\le x\\}$ 在极坐标下变为矩形 $\\{r_1\\le r\\le r_2,\\ 0\\le\\theta\\le\\tfrac{\\pi}{4}\\}$。",
            "一般情形：设 $D=\\{(r,\\theta)\\mid\\alpha\\le\\theta\\le\\beta,\\ r_1(\\theta)\\le r\\le r_2(\\theta)\\}$，则 $\\iint_D f\\,d\\sigma=\\int_\\alpha^\\beta d\\theta\\int_{r_1(\\theta)}^{r_2(\\theta)}f(r\\cos\\theta,r\\sin\\theta)r\\,dr$。",
            "三种常见区域：圆环域 $\\int_0^{2\\pi}d\\theta\\int_{R_1}^{R_2}$；极点在区域内（边界 $r=r(\\theta)$）$\\int_0^{2\\pi}d\\theta\\int_0^{r(\\theta)}$；极点在边界曲线 $r=r(\\theta)$ 上 $\\int_\\alpha^\\beta d\\theta\\int_0^{r(\\theta)}$。",
            "证明思路：用同心圆与射线作极坐标网格分割 $D$，小扇形面积 $\\Delta\\sigma_{ij}\\approx r_j\\Delta r_j\\Delta\\theta_i$，故面积元素 $dxdy$ 变成 $r\\,drd\\theta$；更精确地 $\\Delta\\sigma=r\\,dr\\,d\\theta+\\tfrac12(dr)^2d\\theta$，忽略高阶无穷小取主要部分即得。靠近边界处的小区域未必是完整小扇形，但当 $\\lambda$ 足够小时其误差可忽略。"
          ],
          "formulas": [
            "\\iint_D f(x,y)\\,d\\sigma=\\iint_{D'}f(r\\cos\\theta,r\\sin\\theta)\\,r\\,drd\\theta",
            "\\iint_D f(x,y)\\,d\\sigma=\\int_\\alpha^\\beta d\\theta\\int_{r_1(\\theta)}^{r_2(\\theta)}f(r\\cos\\theta,r\\sin\\theta)r\\,dr"
          ],
          "exampleIds": [
            "pe-7-2-10",
            "pe-7-2-16"
          ],
          "source": "chap7-1-2.pdf",
          "pages": "第 21–26 页"
        },
        {
          "id": "pc-7-2-08",
          "sectionId": "pk-7-2",
          "kind": "method",
          "title": "复习：由圆的一般方程配方求圆心与半径",
          "brief": "标准方程 $(x-h)^2+(y-k)^2=r^2$，圆心 $(h,k)$、半径 $r$；一般方程 $x^2+y^2+Cx+Dy+E=0$ 配方得 $h=-\\tfrac C2,\\ k=-\\tfrac D2,\\ r=\\sqrt{h^2+k^2-E}$。",
          "body": [
            "展开标准方程得 $x^2+y^2-2hx-2ky+(h^2+k^2-r^2)=0$，与一般方程对比即得圆心半径公式。",
            "例：$x^2+y^2-6x-8y+9=0$ 配方为 $(x-3)^2+(y-4)^2=16$，圆心 $(3,4)$、半径 $4$。",
            "该技巧用于把圆域化为极坐标不等式，如 $x^2+y^2\\le ax$ 即 $r\\le a\\cos\\theta$。"
          ],
          "formulas": [
            "h=-\\frac{C}{2},\\quad k=-\\frac{D}{2},\\quad r=\\sqrt{h^2+k^2-E}"
          ],
          "exampleIds": [
            "pe-7-2-11"
          ],
          "source": "chap7-1-2.pdf",
          "pages": "第 27 页"
        },
        {
          "id": "pc-7-2-09",
          "sectionId": "pk-7-2",
          "kind": "method",
          "title": "极坐标下化累次积分的定限",
          "brief": "把直角坐标下的区域不等式逐一代入 $x=r\\cos\\theta,\\ y=r\\sin\\theta$，得到 $r$、$\\theta$ 的范围即可定限；圆的极坐标方程与直线的极坐标表示是关键。",
          "body": [
            "圆域 $x^2+y^2\\le ax$：配方后 $r\\le a\\cos\\theta$，$-\\tfrac{\\pi}{2}\\le\\theta\\le\\tfrac{\\pi}{2}$，即 $\\int_{-\\pi/2}^{\\pi/2}d\\theta\\int_0^{a\\cos\\theta}$。",
            "直线 $y=x$ 对应 $\\theta=\\tfrac{\\pi}{4}$，$y=2x$ 对应 $\\theta=\\arctan2$（倾斜角）；圆 $x^2+y^2=4x$ 即 $r=4\\cos\\theta$，$x^2+y^2=8x$ 即 $r=8\\cos\\theta$。",
            "直线 $x=1$ 对应 $r\\cos\\theta=1$，即 $r=\\tfrac{1}{\\cos\\theta}$；由 $x=1$、$y=x$、$y=0$ 围成的三角形区域化为 $0\\le\\theta\\le\\tfrac{\\pi}{4},\\ 0\\le r\\le\\tfrac{1}{\\cos\\theta}$。"
          ],
          "exampleIds": [
            "pe-7-2-11"
          ],
          "source": "chap7-1-2.pdf",
          "pages": "第 27–28 页"
        },
        {
          "id": "pc-7-2-10",
          "sectionId": "pk-7-2",
          "kind": "method",
          "title": "矩形区域也可用极坐标",
          "brief": "区域简单但被积函数含 $x^2+y^2$ 时，直角坐标可能很难计算，改用极坐标常更简单（如正方形上的 $\\tfrac{1}{(a^2+x^2+y^2)^{3/2}}$）。",
          "body": [
            "正方形 $0\\le x\\le a,\\ 0\\le y\\le a$ 用极坐标表示时，被对角线 $\\theta=\\tfrac{\\pi}{4}$ 分成两块：$0\\le\\theta\\le\\tfrac{\\pi}{4}$ 时 $0\\le r\\le\\tfrac{a}{\\cos\\theta}$；$\\tfrac{\\pi}{4}\\le\\theta\\le\\tfrac{\\pi}{2}$ 时 $0\\le r\\le\\tfrac{a}{\\sin\\theta}$。",
            "内层积分用凑微分：$\\int_0^U\\tfrac{r\\,dr}{(a^2+r^2)^{3/2}}=\\tfrac1a-\\tfrac{1}{\\sqrt{a^2+U^2}}$。"
          ],
          "formulas": [
            "\\iint_D\\frac{dxdy}{(a^2+x^2+y^2)^{3/2}}=\\int_0^{\\pi/4}d\\theta\\int_0^{a/\\cos\\theta}\\frac{r\\,dr}{(a^2+r^2)^{3/2}}+\\int_{\\pi/4}^{\\pi/2}d\\theta\\int_0^{a/\\sin\\theta}\\frac{r\\,dr}{(a^2+r^2)^{3/2}}=\\frac{\\pi}{6a}"
          ],
          "exampleIds": [
            "pe-7-2-12"
          ],
          "source": "chap7-1-2.pdf",
          "pages": "第 28–29 页"
        },
        {
          "id": "pc-7-2-11",
          "sectionId": "pk-7-2",
          "kind": "method",
          "title": "两曲面所围立体的体积",
          "brief": "两曲面 $z=z_2(x,y)\\ge z_1(x,y)$ 所围立体体积 $V=\\iint_D[z_2(x,y)-z_1(x,y)]\\,d\\sigma$，底 $D$ 由两曲面的交线在 $Oxy$ 平面上的投影确定。",
          "body": [
            "曲面 $z=\\sqrt{4-x^2-y^2}$（上半球）与 $z=\\tfrac13(x^2+y^2)$（旋转抛物面）在 $Oxy$ 平面上有公共的底 $D$，$D$ 的边界满足 $\\sqrt{4-x^2-y^2}=\\tfrac13(x^2+y^2)$，解得 $x^2+y^2=3$，极坐标下即 $r=\\sqrt3$，适合用极坐标替换。",
            "若画不出曲面的大致图像，可复习“二次曲面”一节的截痕法。"
          ],
          "formulas": [
            "V=\\iint_D\\left[\\sqrt{4-x^2-y^2}-\\tfrac13(x^2+y^2)\\right]d\\sigma"
          ],
          "exampleIds": [
            "pe-7-2-13"
          ],
          "source": "chap7-1-2.pdf",
          "pages": "第 29–30 页"
        },
        {
          "id": "pc-7-2-12",
          "sectionId": "pk-7-2",
          "kind": "formula",
          "title": "重要积分公式：$\\int_0^{+\\infty}e^{-x^2}dx=\\tfrac{\\sqrt{\\pi}}{2}$",
          "brief": "用极坐标算圆盘第一象限上的 $\\iint e^{-x^2-y^2}d\\sigma$，再夹逼可导出著名的高斯积分 $\\int_0^{+\\infty}e^{-x^2}dx=\\tfrac{\\sqrt{\\pi}}{2}$，它是概率论中最基本的积分公式之一。",
          "body": [
            "圆 $x^2+y^2\\le a^2$ 第一象限部分上的积分 $\\iint_D e^{-x^2-y^2}d\\sigma=\\tfrac{\\pi}{4}(1-e^{-a^2})$；此题用直角坐标会遇到很大困难，充分显示极坐标变换的方便。",
            "证明高斯积分的思路：令 $I(a)=\\int_0^ae^{-x^2}dx$，$J(a)=\\iint_{D_a}e^{-x^2-y^2}dxdy$（$D_a$ 为圆盘第一象限部分）。由 $x,y$ 相互独立得 $[I(a)]^2=\\iint_{R_a}e^{-x^2-y^2}dxdy$（$R_a$ 为正方形 $[0,a]^2$）；因 $D_a\\subset R_a\\subset D_{\\sqrt2a}$ 且被积函数非负，$J(a)\\le[I(a)]^2\\le J(\\sqrt2a)$；令 $a\\to+\\infty$ 夹逼。",
            "注：上限为无穷大的一元积分是广义积分，后面将系统学习。"
          ],
          "formulas": [
            "\\int_0^{+\\infty}e^{-x^2}\\,dx=\\frac{\\sqrt{\\pi}}{2}"
          ],
          "exampleIds": [
            "pe-7-2-14",
            "pe-7-2-15"
          ],
          "source": "chap7-1-2.pdf",
          "pages": "第 30–31 页"
        },
        {
          "id": "pc-7-2-13",
          "sectionId": "pk-7-2",
          "kind": "theorem",
          "title": "定理 2.3：一般变量替换公式",
          "brief": "一一变换 $(\\xi,\\eta)=(\\varphi(x,y),\\psi(x,y))$ 下 $\\iint_D f\\,dxdy=\\iint_{D'}f(x(\\xi,\\eta),y(\\xi,\\eta))|J|\\,d\\xi d\\eta$，其中 $J=\\tfrac{\\partial(x,y)}{\\partial(\\xi,\\eta)}$ 为雅可比行列式，面积元素满足 $dxdy=|J|\\,d\\xi d\\eta$。",
          "body": [
            "$D'=T(D)$ 是区域 $D$ 在变换下的像；被积函数换为新变量下的函数，并乘以 $|J|$（$J$ 的绝对值）。",
            "极坐标变换是特例：$J=\\begin{vmatrix}\\cos\\theta&-r\\sin\\theta\\\\\\sin\\theta&r\\cos\\theta\\end{vmatrix}=r$，故 $d\\sigma=r\\,drd\\theta$。",
            "证明思路（可以跳过）：$\\xi\\eta$ 平面上面积为 $d\\xi d\\eta$ 的小矩形在变换下的像近似为曲边平行四边形，利用偏导数展开并计算 $\\left|\\overrightarrow{P_0P_1}\\times\\overrightarrow{P_0P_3}\\right|$，得面积之比即雅可比行列式。"
          ],
          "formulas": [
            "\\iint_D f(x,y)\\,dxdy=\\iint_{D'}f(x(\\xi,\\eta),y(\\xi,\\eta))|J|\\,d\\xi d\\eta",
            "J=\\frac{\\partial(x,y)}{\\partial(\\xi,\\eta)}=\\begin{vmatrix}\\frac{\\partial x}{\\partial\\xi}&\\frac{\\partial x}{\\partial\\eta}\\\\\\frac{\\partial y}{\\partial\\xi}&\\frac{\\partial y}{\\partial\\eta}\\end{vmatrix}"
          ],
          "exampleIds": [
            "pe-7-2-17",
            "pe-7-2-18",
            "pe-7-2-19"
          ],
          "source": "chap7-1-2.pdf",
          "pages": "第 32–34 页"
        },
        {
          "id": "pc-7-2-14",
          "sectionId": "pk-7-2",
          "kind": "method",
          "title": "广义极坐标变换（椭圆）",
          "brief": "$x=ar\\cos\\theta,\\ y=br\\sin\\theta$ 把椭圆 $\\tfrac{x^2}{a^2}+\\tfrac{y^2}{b^2}\\le1$ 变成矩形 $0\\le r\\le1,\\ 0\\le\\theta\\le2\\pi$，雅可比行列式 $J=abr$。",
          "body": [
            "该变换是常用变换，通常称为广义极坐标变换，适合区域或被积函数含 $\\tfrac{x^2}{a^2}+\\tfrac{y^2}{b^2}$ 的情形。",
            "使用时同样乘雅可比行列式的绝对值 $abr$，内层积出 $r\\sqrt{1-r^2}$ 后用凑微分。"
          ],
          "formulas": [
            "J=\\begin{vmatrix}a\\cos\\theta&-ar\\sin\\theta\\\\b\\sin\\theta&br\\cos\\theta\\end{vmatrix}=abr"
          ],
          "exampleIds": [
            "pe-7-2-17"
          ],
          "source": "chap7-1-2.pdf",
          "pages": "第 34–35 页"
        },
        {
          "id": "pc-7-2-15",
          "sectionId": "pk-7-2",
          "kind": "method",
          "title": "自定义变量替换：联合考虑被积函数与区域",
          "brief": "当区域与被积函数中反复出现同一组合（如 $x+y$、$x-y$、$\\tfrac y{x^2}$、$\\tfrac yx$）时，把这些组合设为新变量，常能把斜置区域变成与坐标轴对齐的矩形。",
          "body": [
            "区域由 $x+y=0,1$ 与 $x-y=0,1$ 围成（斜置正方形），被积函数为 $(x+y)^2e^{(x+y)(x-y)}$：令 $\\xi=x+y,\\ \\eta=x-y$，区域变为正方形 $[0,1]^2$，逆变换 $x=\\tfrac12(\\xi+\\eta),\\ y=\\tfrac12(\\xi-\\eta)$，$J=-\\tfrac12$。",
            "抛物线 $y=ax^2,y=bx^2$ 与直线 $y=\\alpha x,y=\\beta x$ 围成区域：令 $\\xi=\\tfrac{y}{x^2},\\ \\eta=\\tfrac yx$，抛物线变为 $\\xi=a,b$，斜直线变为水平直线 $\\eta=\\alpha,\\beta$，区域变为矩形 $[a,b]\\times[\\alpha,\\beta]$；逆变换 $x=\\tfrac{\\eta}{\\xi},\\ y=\\tfrac{\\eta^2}{\\xi}$，$|J|=\\tfrac{\\eta^2}{\\xi^3}$。",
            "经验：使用自定义变量替换时，应联合考虑被积函数和积分区域的表达式特征。"
          ],
          "exampleIds": [
            "pe-7-2-18",
            "pe-7-2-19"
          ],
          "source": "chap7-1-2.pdf",
          "pages": "第 35–37 页"
        }
      ],
      "examples": [
        {
          "id": "pe-7-2-01",
          "sectionId": "pk-7-2",
          "label": "例 1",
          "problem": "求 $I=\\iint_D\\dfrac{y}{(1+x^2+y^2)^{3/2}}\\,dxdy$，其中 $D=\\{(x,y)\\mid0\\le x\\le1,\\ 0\\le y\\le1\\}$。",
          "solution": [
            "矩形区域，内外层上下限均为常数。由定理 2.1，先算内层积分（把 $x$ 当常数，凑微分）：$J=\\int_0^1\\dfrac{y}{(1+x^2+y^2)^{3/2}}\\,dy=-\\dfrac{1}{\\sqrt{1+x^2+y^2}}\\Bigg|_0^1=\\dfrac{1}{\\sqrt{1+x^2}}-\\dfrac{1}{\\sqrt{2+x^2}}$。",
            "再算外层积分，用基本积分表 $\\int\\dfrac{dx}{\\sqrt{x^2\\pm a^2}}=\\ln|x+\\sqrt{x^2\\pm a^2}|+C$：$I=\\int_0^1\\left[\\dfrac{1}{\\sqrt{1+x^2}}-\\dfrac{1}{\\sqrt{2+x^2}}\\right]dx=\\left[\\ln(x+\\sqrt{1+x^2})-\\ln(x+\\sqrt{2+x^2})\\right]_0^1=\\ln\\dfrac{2+\\sqrt2}{1+\\sqrt3}$。"
          ],
          "answer": "$\\ln\\dfrac{2+\\sqrt2}{1+\\sqrt3}$",
          "source": "chap7-1-2.pdf",
          "pages": "第 11–12 页"
        },
        {
          "id": "pe-7-2-02",
          "sectionId": "pk-7-2",
          "label": "例 2",
          "problem": "求 $I=\\iint_D(x^3+xy)\\,dxdy$，其中 $D=\\{(x,y)\\mid0\\le x\\le1,\\ x\\le y\\le3x\\}$。",
          "solution": [
            "画出区域（由 $y=x$、$y=3x$ 与 $x=1$ 围成的三角形）。外层对 $x$ 积分：$0\\le x\\le1$；对固定的 $x$，$y$ 从 $x$ 变到 $3x$。故 $I=\\int_0^1dx\\int_x^{3x}(x^3+xy)\\,dy$。",
            "内层：$\\int_x^{3x}x^3\\,dy=x^3(3x-x)=2x^4$；$\\int_x^{3x}xy\\,dy=x\\cdot\\tfrac{y^2}{2}\\big|_x^{3x}=x\\cdot4x^2=4x^3$。故 $J=2x^4+4x^3$。",
            "外层：$I=\\int_0^1(2x^4+4x^3)\\,dx=2\\cdot\\tfrac15+1=\\tfrac25+1=\\tfrac75$。",
            "要点：内层积分的计算结果就是外层积分的被积函数；内层积分本质上是带参数的一元定积分。"
          ],
          "answer": "$\\dfrac75$",
          "source": "chap7-1-2.pdf",
          "pages": "第 12–13 页"
        },
        {
          "id": "pe-7-2-03",
          "sectionId": "pk-7-2",
          "label": "例 3",
          "problem": "求 $I=\\iint_D(x^2-2y)\\,dxdy$，其中 $D$ 由直线 $y=0,\\ y=1,\\ y=x,\\ y=x+1$ 所围成。",
          "solution": [
            "画出区域（平行四边形）。外层对 $x$ 积分时内层上下限不统一，需分两段：$I=\\int_{-1}^0dx\\int_0^{x+1}(x^2-2y)\\,dy+\\int_0^1dx\\int_x^1(x^2-2y)\\,dy=\\int_{-1}^0(x^3-2x-1)\\,dx+\\int_0^1(-x^3+2x^2-1)\\,dx=-\\tfrac56$。",
            "改取 Y 型计算更简单：$I=\\int_0^1dy\\int_{y-1}^{y}(x^2-2y)\\,dx=\\int_0^1\\left(\\tfrac{x^3}{3}-2xy\\right)\\Bigg|_{y-1}^{y}dy=\\int_0^1\\left(y^2-3y+\\tfrac13\\right)dy=-\\tfrac56$，结果相同。"
          ],
          "answer": "$-\\dfrac56$",
          "source": "chap7-1-2.pdf",
          "pages": "第 14–15 页"
        },
        {
          "id": "pe-7-2-04",
          "sectionId": "pk-7-2",
          "label": "例 4",
          "problem": "求 $I=\\int_0^a dx\\int_x^a e^{y^2}\\,dy$。",
          "solution": [
            "$e^{y^2}$ 的原函数不是初等函数，先对 $y$ 积分无法进行，必须交换积分次序。",
            "由累次积分的上下限得 $D=\\{(x,y)\\mid0\\le x\\le a,\\ x\\le y\\le a\\}$，故 $I=\\iint_D e^{y^2}dxdy=\\int_0^a dy\\int_0^y e^{y^2}\\,dx$。",
            "$I=\\int_0^a e^{y^2}x\\big|_0^y\\,dy=\\int_0^a e^{y^2}y\\,dy=\\tfrac12e^{y^2}\\big|_0^a=\\tfrac12(e^{a^2}-1)$。"
          ],
          "answer": "$\\dfrac12(e^{a^2}-1)$",
          "source": "chap7-1-2.pdf",
          "pages": "第 15–16 页"
        },
        {
          "id": "pe-7-2-05",
          "sectionId": "pk-7-2",
          "label": "例 5",
          "problem": "交换积分次序：$I=\\int_{-2}^0dx\\int_0^{\\frac{2+x}{2}}f(x,y)\\,dy+\\int_0^2dx\\int_0^{\\frac{2-x}{2}}f(x,y)\\,dy$。",
          "solution": [
            "由上下限可知区域 $D$ 是两个子区域之并，画出图像后 $D$ 可描述为由 $y=0$、$x=2y-2$、$x=2-2y$ 所围成的三角形区域。",
            "按 Y 型定限：$0\\le y\\le1$，$2y-2\\le x\\le2-2y$，故 $I=\\iint_D f(x,y)\\,d\\sigma=\\int_0^1dy\\int_{2y-2}^{2-2y}f(x,y)\\,dx$。"
          ],
          "answer": "$\\int_0^1dy\\int_{2y-2}^{2-2y}f(x,y)\\,dx$",
          "source": "chap7-1-2.pdf",
          "pages": "第 16 页"
        },
        {
          "id": "pe-7-2-06",
          "sectionId": "pk-7-2",
          "label": "例 6",
          "problem": "设 $f(x,y)=\\begin{cases}1,&y\\le e^x\\\\0,&y>e^x\\end{cases}$，求 $I=\\iint_D f(x,y)\\,d\\sigma$，其中 $D=\\{(x,y)\\mid0\\le x\\le1,\\ 0\\le y\\le e\\}$。",
          "solution": [
            "用曲线 $y=e^x$ 把 $D$ 分成 $D_1$（$y\\le e^x$）与 $D_2$（$y>e^x$）两块。",
            "$I=\\iint_{D_1}1\\,d\\sigma+\\iint_{D_2}0\\,d\\sigma=\\iint_{D_1}d\\sigma=D_1$ 的面积 $=\\int_0^1e^x\\,dx=e-1$。"
          ],
          "answer": "$e-1$",
          "source": "chap7-1-2.pdf",
          "pages": "第 17 页"
        },
        {
          "id": "pe-7-2-07",
          "sectionId": "pk-7-2",
          "label": "例 7",
          "problem": "求 $I=\\iint_D y\\,dxdy$，其中 $D$ 为摆线 $\\begin{cases}x=a(t-\\sin t)\\\\y=a(1-\\cos t)\\end{cases}$（$0\\le t\\le2\\pi$，$a>0$）与 $y=0$ 所围成的区域。",
          "solution": [
            "记摆线拱的上边界为 $y=y(x)$（$0\\le x\\le2\\pi a$），先对 $y$ 积分：$I=\\int_0^{2\\pi a}dx\\int_0^{y(x)}y\\,dy=\\int_0^{2\\pi a}\\tfrac12y^2(x)\\,dx$。",
            "代入参数方程：$x=a(t-\\sin t)$，$dx=a(1-\\cos t)\\,dt$，得 $I=\\tfrac12\\int_0^{2\\pi}a^2(1-\\cos t)^2\\cdot a(1-\\cos t)\\,dt=\\tfrac{a^3}{2}\\int_0^{2\\pi}(1-\\cos t)^3dt$。",
            "展开计算得 $\\int_0^{2\\pi}(1-\\cos t)^3dt=5\\pi$（讲义略去展开过程），故 $I=\\tfrac{5\\pi}{2}a^3$。"
          ],
          "answer": "$\\dfrac{5\\pi}{2}a^3$",
          "source": "chap7-1-2.pdf",
          "pages": "第 17–18 页"
        },
        {
          "id": "pe-7-2-08",
          "sectionId": "pk-7-2",
          "label": "例 8",
          "problem": "设 $D$ 为闭圆盘 $x^2+y^2\\le a^2$，计算：1. $\\iint_D|xy|\\,d\\sigma$；2. $\\iint_D\\sin x\\cos y\\,d\\sigma$。",
          "solution": [
            "积分区域关于 $x$ 轴与 $y$ 轴都对称。",
            "1. $f(x,y)=|xy|$ 关于 $x$、$y$ 都是偶函数。记第一象限部分 $D_1=\\{(x,y)\\mid x^2+y^2\\le a^2,\\ x\\ge0,\\ y\\ge0\\}$，则 $\\iint_D|xy|d\\sigma=4\\iint_{D_1}xy\\,dxdy=4\\int_0^adx\\int_0^{\\sqrt{a^2-x^2}}xy\\,dy=4\\int_0^a\\tfrac12xy^2\\Big|_0^{\\sqrt{a^2-x^2}}dx=2\\int_0^ax(a^2-x^2)\\,dx=\\tfrac{a^4}{2}$。",
            "2. $\\sin x\\cos y$ 关于 $x$ 是奇函数，而 $D$ 关于 $y$ 轴对称，故 $\\iint_D\\sin x\\cos y\\,d\\sigma=0$。",
            "注意：区域对称与被积函数奇偶两个条件缺一不可。"
          ],
          "answer": "1. $\\dfrac{a^4}{2}$；2. $0$",
          "source": "chap7-1-2.pdf",
          "pages": "第 19–20 页"
        },
        {
          "id": "pe-7-2-09",
          "sectionId": "pk-7-2",
          "label": "例 9",
          "problem": "求旋转抛物面 $z=1-(x^2+y^2)$ 与 $Oxy$ 平面所围成的体积 $V$。",
          "solution": [
            "曲面与 $Oxy$ 平面交于圆 $x^2+y^2=1$，积分区域为 $x^2+y^2\\le1$。由区域与被积函数的对称性，$V=4\\iint_D[1-(x^2+y^2)]\\,d\\sigma$，其中 $D=\\{(x,y)\\mid x\\ge0,\\ y\\ge0,\\ x^2+y^2\\le1\\}$ 为第一象限部分。",
            "拆项：$V=4\\iint_D1\\,d\\sigma-4\\iint_D(x^2+y^2)\\,d\\sigma$。第一项 $4\\cdot\\mathrm{area}(D)=4\\cdot\\tfrac{\\pi}{4}=\\pi$；第二项用累次积分计算得 $\\tfrac{\\pi}{2}$。",
            "故 $V=\\pi-\\tfrac{\\pi}{2}=\\tfrac{\\pi}{2}$。"
          ],
          "answer": "$\\dfrac{\\pi}{2}$",
          "source": "chap7-1-2.pdf",
          "pages": "第 20–21 页"
        },
        {
          "id": "pe-7-2-10",
          "sectionId": "pk-7-2",
          "label": "例 10",
          "problem": "求 $I=\\iint_D(x^2+y)\\,dxdy$，其中 $D=\\{(x,y)\\mid a^2\\le x^2+y^2\\le b^2\\}$（$0<a<b$，圆环区域）。",
          "solution": [
            "该区域适合用极坐标替换：$D'=\\{(r,\\theta)\\mid0\\le\\theta\\le2\\pi,\\ a\\le r\\le b\\}$，$I=\\iint_{D'}(r^2\\cos^2\\theta+r\\sin\\theta)r\\,drd\\theta$。",
            "化为累次积分并拆项：$I=\\int_0^{2\\pi}d\\theta\\int_a^br^3\\cos^2\\theta\\,dr+\\int_0^{2\\pi}d\\theta\\int_a^br^2\\sin\\theta\\,dr$。第二项因 $\\int_0^{2\\pi}\\sin\\theta\\,d\\theta=0$ 为 $0$。",
            "第一项用二倍角公式 $\\cos^2\\theta=\\tfrac{1+\\cos2\\theta}{2}$ 分离变量：$I=\\int_0^{2\\pi}\\cos^2\\theta\\,d\\theta\\cdot\\int_a^br^3\\,dr=\\pi\\cdot\\tfrac{b^4-a^4}{4}=\\tfrac{\\pi}{4}(b^4-a^4)$。"
          ],
          "answer": "$\\dfrac{\\pi}{4}(b^4-a^4)$",
          "source": "chap7-1-2.pdf",
          "pages": "第 26 页"
        },
        {
          "id": "pe-7-2-11",
          "sectionId": "pk-7-2",
          "label": "例 11",
          "problem": "将 $\\iint_D f(x,y)\\,d\\sigma$ 用极坐标化为累次积分：1. $D=\\{(x,y)\\mid x^2+y^2\\le ax\\}$（$a>0$）；2. $D$ 由圆 $x^2+y^2=4x$、$x^2+y^2=8x$ 与直线 $y=x$、$y=2x$ 所围成；3. $D$ 由 $x=1$、$y=x$ 及 $y=0$ 所围成的三角形区域。",
          "solution": [
            "1. 配方（见“圆的一般方程配方”）知 $x^2+y^2\\le ax$ 即 $r\\le a\\cos\\theta$，$-\\tfrac{\\pi}{2}\\le\\theta\\le\\tfrac{\\pi}{2}$：$\\iint_D f\\,d\\sigma=\\int_{-\\pi/2}^{\\pi/2}d\\theta\\int_0^{a\\cos\\theta}f(r\\cos\\theta,r\\sin\\theta)r\\,dr$。",
            "2. $y=x$ 对应 $\\theta=\\tfrac{\\pi}{4}$，$y=2x$ 对应 $\\theta=\\arctan2$（$y=2x$ 的倾斜角）；$x^2+y^2=4x$ 即 $r=4\\cos\\theta$，$x^2+y^2=8x$ 即 $r=8\\cos\\theta$：$\\iint_D f\\,d\\sigma=\\int_{\\pi/4}^{\\arctan2}d\\theta\\int_{4\\cos\\theta}^{8\\cos\\theta}f(r\\cos\\theta,r\\sin\\theta)r\\,dr$。",
            "3. 由 $x=1$ 得 $r\\cos\\theta=1$ 即 $r=\\tfrac{1}{\\cos\\theta}$，$y=x$ 得 $\\theta=\\tfrac{\\pi}{4}$，$y=0$ 得 $\\theta=0$：$\\iint_D f\\,d\\sigma=\\int_0^{\\pi/4}d\\theta\\int_0^{1/\\cos\\theta}f(r\\cos\\theta,r\\sin\\theta)r\\,dr$。"
          ],
          "answer": "1. $\\int_{-\\pi/2}^{\\pi/2}d\\theta\\int_0^{a\\cos\\theta}f(r\\cos\\theta,r\\sin\\theta)r\\,dr$；2. $\\int_{\\pi/4}^{\\arctan2}d\\theta\\int_{4\\cos\\theta}^{8\\cos\\theta}f(r\\cos\\theta,r\\sin\\theta)r\\,dr$；3. $\\int_0^{\\pi/4}d\\theta\\int_0^{1/\\cos\\theta}f(r\\cos\\theta,r\\sin\\theta)r\\,dr$",
          "source": "chap7-1-2.pdf",
          "pages": "第 27–28 页"
        },
        {
          "id": "pe-7-2-12",
          "sectionId": "pk-7-2",
          "label": "例 12",
          "problem": "求 $I=\\iint_D\\dfrac{dxdy}{(a^2+x^2+y^2)^{3/2}}$，其中 $D=\\{(x,y)\\mid0\\le x\\le a,\\ 0\\le y\\le a\\}$。",
          "solution": [
            "矩形区域虽然简单，但被积函数的结构决定了用直角坐标很难计算（$\\int_0^adx\\int_0^a\\tfrac{dy}{(a^2+x^2+y^2)^{3/2}}$），需用极坐标。把 $x=r\\cos\\theta,\\ y=r\\sin\\theta$ 代入区域不等式，正方形被 $\\theta=\\tfrac{\\pi}{4}$ 分成两块：$I=\\int_0^{\\pi/4}d\\theta\\int_0^{a/\\cos\\theta}\\dfrac{r\\,dr}{(a^2+r^2)^{3/2}}+\\int_{\\pi/4}^{\\pi/2}d\\theta\\int_0^{a/\\sin\\theta}\\dfrac{r\\,dr}{(a^2+r^2)^{3/2}}$。",
            "内层积分（凑微分）：$\\int_0^U\\dfrac{r\\,dr}{(a^2+r^2)^{3/2}}=-\\dfrac{1}{\\sqrt{a^2+r^2}}\\Bigg|_0^U=\\dfrac1a-\\dfrac{1}{\\sqrt{a^2+U^2}}$。",
            "代入后逐项积分：$I=\\int_0^{\\pi/4}\\left[\\tfrac1a-\\tfrac{\\cos\\theta}{a\\sqrt{1+\\cos^2\\theta}}\\right]d\\theta+\\int_{\\pi/4}^{\\pi/2}\\left[\\tfrac1a-\\tfrac{\\sin\\theta}{a\\sqrt{1+\\sin^2\\theta}}\\right]d\\theta=\\tfrac1a\\cdot\\tfrac{\\pi}{2}-\\tfrac2a\\cdot\\tfrac{\\pi}{6}=\\tfrac{\\pi}{6a}$。"
          ],
          "answer": "$\\dfrac{\\pi}{6a}$",
          "source": "chap7-1-2.pdf",
          "pages": "第 28–29 页"
        },
        {
          "id": "pe-7-2-13",
          "sectionId": "pk-7-2",
          "label": "例 13",
          "problem": "求由曲面 $x^2+y^2+z^2=4$ 与 $x^2+y^2=3z$（$z\\ge0$）所围成立体的体积。",
          "solution": [
            "两个曲面分别为上半球面 $z=\\sqrt{4-x^2-y^2}$ 与旋转抛物面 $z=\\tfrac13(x^2+y^2)$，在 $Oxy$ 平面上有公共的底 $D$。",
            "$D$ 的边界曲线满足 $\\sqrt{4-x^2-y^2}=\\tfrac13(x^2+y^2)$，解得 $x^2+y^2=3$，极坐标下即 $r=\\sqrt3$。本题适合用极坐标替换。",
            "$V=\\iint_D\\left[\\sqrt{4-x^2-y^2}-\\tfrac13(x^2+y^2)\\right]d\\sigma=\\int_0^{2\\pi}d\\theta\\int_0^{\\sqrt3}\\left(\\sqrt{4-r^2}-\\tfrac13r^2\\right)r\\,dr=\\int_0^{2\\pi}\\tfrac{19}{12}\\,d\\theta=\\tfrac{19\\pi}{6}$。"
          ],
          "answer": "$\\dfrac{19\\pi}{6}$",
          "source": "chap7-1-2.pdf",
          "pages": "第 29–30 页"
        },
        {
          "id": "pe-7-2-14",
          "sectionId": "pk-7-2",
          "label": "例 14",
          "problem": "求 $\\iint_D e^{-x^2-y^2}\\,d\\sigma$，其中 $D$ 为圆 $x^2+y^2\\le a^2$ 在第一象限的部分。",
          "solution": [
            "用极坐标，$D$ 的边界曲线为 $r=a$（$0\\le\\theta\\le\\tfrac{\\pi}{2}$）。",
            "$\\iint_D e^{-x^2-y^2}d\\sigma=\\int_0^{\\pi/2}d\\theta\\int_0^a e^{-r^2}r\\,dr=\\tfrac{\\pi}{2}\\cdot\\left(-\\tfrac12e^{-r^2}\\right)\\Bigg|_0^a=\\tfrac{\\pi}{4}(1-e^{-a^2})$。",
            "此题用直角坐标会遇到很大困难，充分显示极坐标变换带来的方便。"
          ],
          "answer": "$\\dfrac{\\pi}{4}(1-e^{-a^2})$",
          "source": "chap7-1-2.pdf",
          "pages": "第 30 页"
        },
        {
          "id": "pe-7-2-15",
          "sectionId": "pk-7-2",
          "label": "例 15",
          "problem": "设 $a>0$，$I(a)=\\int_0^a e^{-x^2}dx$，$J(a)=\\iint_{D_a}e^{-x^2-y^2}dxdy$，其中 $D_a=\\{(x,y)\\mid x^2+y^2\\le a^2,\\ x\\ge0,\\ y\\ge0\\}$。证明：1. $[I(a)]^2=\\iint_{R_a}e^{-x^2-y^2}dxdy$，其中 $R_a=\\{(x,y)\\mid0\\le x\\le a,\\ 0\\le y\\le a\\}$；2. $J(a)\\le[I(a)]^2\\le J(\\sqrt2a)$；3. 利用上例结果推出 $\\lim_{a\\to+\\infty}\\int_0^ae^{-x^2}dx=\\tfrac{\\sqrt\\pi}{2}$。",
          "solution": [
            "1. $[I(a)]^2=\\left(\\int_0^ae^{-x^2}dx\\right)\\left(\\int_0^ae^{-y^2}dy\\right)=\\int_0^a\\int_0^ae^{-x^2}e^{-y^2}dydx$。因 $x,y$ 相互独立、被积函数为 $e^{-x^2-y^2}$，可写成 $R_a$ 上的二重积分 $[I(a)]^2=\\iint_{R_a}e^{-x^2-y^2}dxdy$。",
            "2. $J(a)$、$[I(a)]^2$、$J(\\sqrt2a)$ 的被积函数相同且非负，大小取决于积分区域。由于 $D_a\\subset R_a\\subset D_{\\sqrt2a}$，所以 $J(a)\\le[I(a)]^2\\le J(\\sqrt2a)$。",
            "3. 由上例，$J(a)=\\tfrac{\\pi}{4}(1-e^{-a^2})$。当 $a\\to+\\infty$ 时 $e^{-a^2}\\to0$，故 $J(a)\\to\\tfrac{\\pi}{4}$。在不等式 2 中令 $a\\to+\\infty$，用夹逼准则得 $[I(a)]^2\\to\\tfrac{\\pi}{4}$，即 $I(a)\\to\\tfrac{\\sqrt\\pi}{2}$。"
          ],
          "answer": "$\\displaystyle\\int_0^{+\\infty}e^{-x^2}dx=\\dfrac{\\sqrt{\\pi}}{2}$",
          "source": "chap7-1-2.pdf",
          "pages": "第 30–31 页"
        },
        {
          "id": "pe-7-2-16",
          "sectionId": "pk-7-2",
          "label": "例 16",
          "problem": "求 $\\iint_D x\\,dxdy$，其中 $D$ 为阿基米德螺线 $r=\\theta$ 与半射线 $\\theta=\\pi$ 所围成的区域。",
          "solution": [
            "区域为 $0\\le\\theta\\le\\pi$、$0\\le r\\le\\theta$，故 $\\iint_D x\\,dxdy=\\int_0^\\pi d\\theta\\int_0^\\theta r\\cos\\theta\\cdot r\\,dr=\\int_0^\\pi\\cos\\theta\\cdot\\tfrac13\\theta^3\\,d\\theta=\\tfrac13\\int_0^\\pi\\theta^3\\cos\\theta\\,d\\theta$。",
            "利用分部积分公式：$\\iint_D x\\,dxdy=\\tfrac13\\left[\\theta^3\\sin\\theta+3\\theta^2\\cos\\theta-6\\theta\\sin\\theta-6\\cos\\theta\\right]_0^\\pi=\\tfrac13[(-3\\pi^2+6)-(-6)]=4-\\pi^2$。"
          ],
          "answer": "$4-\\pi^2$",
          "source": "chap7-1-2.pdf",
          "pages": "第 31–32 页"
        },
        {
          "id": "pe-7-2-17",
          "sectionId": "pk-7-2",
          "label": "例 17",
          "problem": "求 $I=\\iint_D\\sqrt{1-\\dfrac{x^2}{a^2}-\\dfrac{y^2}{b^2}}\\,dxdy$，其中 $D$ 为椭圆 $\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}\\le1$。",
          "solution": [
            "作广义极坐标变换 $x=ar\\cos\\theta,\\ y=br\\sin\\theta$，雅可比行列式 $J=\\begin{vmatrix}a\\cos\\theta&-ar\\sin\\theta\\\\b\\sin\\theta&br\\cos\\theta\\end{vmatrix}=abr$。",
            "新区域为 $D'=\\{(r,\\theta)\\mid0\\le r\\le1,\\ 0\\le\\theta\\le2\\pi\\}$。",
            "$I=\\iint_{D'}\\sqrt{1-r^2}\\cdot abr\\,drd\\theta=ab\\int_0^{2\\pi}d\\theta\\int_0^1r\\sqrt{1-r^2}\\,dr=ab\\cdot2\\pi\\cdot\\tfrac13=\\tfrac23\\pi ab$。"
          ],
          "answer": "$\\dfrac{2}{3}\\pi ab$",
          "source": "chap7-1-2.pdf",
          "pages": "第 34–35 页"
        },
        {
          "id": "pe-7-2-18",
          "sectionId": "pk-7-2",
          "label": "例 18",
          "problem": "设 $D=\\{(x,y)\\mid0\\le x+y\\le1,\\ 0\\le x-y\\le1\\}$，求 $I=\\iint_D(x+y)^2e^{x^2-y^2}\\,dxdy$。",
          "solution": [
            "区域是斜置正方形（由 $x+y=0,1$ 与 $x-y=0,1$ 围成）。因 $(x+y)^2e^{x^2-y^2}=(x+y)^2e^{(x+y)(x-y)}$，区域与被积函数中都出现 $x+y$ 与 $x-y$，故作替换 $\\xi=x+y,\\ \\eta=x-y$。",
            "新区域 $D'=\\{(\\xi,\\eta)\\mid0\\le\\xi\\le1,\\ 0\\le\\eta\\le1\\}$；逆变换 $x=\\tfrac12(\\xi+\\eta),\\ y=\\tfrac12(\\xi-\\eta)$，雅可比行列式 $J=\\begin{vmatrix}\\tfrac12&\\tfrac12\\\\\\tfrac12&-\\tfrac12\\end{vmatrix}=-\\tfrac12$。",
            "$I=\\iint_{D'}\\xi^2e^{\\xi\\eta}\\cdot\\left|-\\tfrac12\\right|d\\xi d\\eta=\\tfrac12\\int_0^1d\\xi\\int_0^1\\xi^2e^{\\xi\\eta}\\,d\\eta=\\tfrac14$。"
          ],
          "answer": "$\\dfrac14$",
          "source": "chap7-1-2.pdf",
          "pages": "第 35–36 页"
        },
        {
          "id": "pe-7-2-19",
          "sectionId": "pk-7-2",
          "label": "例 19",
          "problem": "求由抛物线 $y=ax^2,\\ y=bx^2$ 与直线 $y=\\alpha x,\\ y=\\beta x$（$0<a<b,\\ 0<\\alpha<\\beta$）所围区域 $D$ 的面积。",
          "solution": [
            "区域 $D$ 的面积等于 $\\iint_D dxdy$。直接用直角坐标或极坐标都难以处理，考虑作变换 $\\xi=\\dfrac{y}{x^2},\\ \\eta=\\dfrac{y}{x}$。",
            "抛物线上的点变为 $\\xi=a$、$\\xi=b$；满足 $y=\\alpha x,\\ y=\\beta x$ 的点变为 $\\eta=\\alpha$、$\\eta=\\beta$（倾斜直线变为水平直线）。新区域 $D'=\\{(\\xi,\\eta)\\mid a\\le\\xi\\le b,\\ \\alpha\\le\\eta\\le\\beta\\}$。",
            "逆变换 $x=\\dfrac{\\eta}{\\xi},\\ y=\\dfrac{\\eta^2}{\\xi}$，雅可比行列式 $J=\\begin{vmatrix}-\\dfrac{\\eta}{\\xi^2}&\\dfrac1\\xi\\\\-\\dfrac{\\eta^2}{\\xi^2}&\\dfrac{2\\eta}{\\xi}\\end{vmatrix}=-\\dfrac{\\eta^2}{\\xi^3}$。",
            "由定理 2.3，面积 $=\\iint_D dxdy=\\iint_{D'}|J|\\,d\\xi d\\eta=\\int_a^bd\\xi\\int_\\alpha^\\beta\\dfrac{\\eta^2}{\\xi^3}\\,d\\eta=\\int_a^b\\dfrac{1}{\\xi^3}\\,d\\xi\\int_\\alpha^\\beta\\eta^2\\,d\\eta=\\dfrac12\\left(\\dfrac1{a^2}-\\dfrac1{b^2}\\right)\\cdot\\dfrac13(\\beta^3-\\alpha^3)$。"
          ],
          "answer": "$\\dfrac12\\left(\\dfrac1{a^2}-\\dfrac1{b^2}\\right)\\cdot\\dfrac13(\\beta^3-\\alpha^3)$",
          "source": "chap7-1-2.pdf",
          "pages": "第 36–37 页"
        }
      ]
    },
    {
      "id": "pk-7-3",
      "chapterId": "pk-ch7",
      "number": "7.3",
      "title": "三重积分的概念与计算",
      "intro": "三重积分是三元函数在空间区域 $\\Omega$ 上的定积分，同样按“分割、近似、求和、取极限”定义，其性质与二重积分完全类似。计算的基本思路是化为累次积分：直角坐标下有“外 2 内 1”（先对 $z$ 积分再在投影区域上做二重积分）与“外 1 内 2”（先在水平截面上做二重积分再对 $z$ 积分）两种次序；当区域或被积函数具有旋转对称性时可用柱坐标（体积元素 $r\\,drd\\theta dz$）或球坐标（体积元素 $\\rho^2\\sin\\varphi\\,d\\rho d\\varphi d\\theta$），更一般地可用雅可比行列式给出的一般变量替换公式。本节还强调对称性化简、正确画出积分区域与选择合适积分次序的重要性。",
      "sources": [
        "chap7-3-4.pdf"
      ],
      "cards": [
        {
          "id": "pc-7-3-01",
          "sectionId": "pk-7-3",
          "kind": "definition",
          "title": "定义 1.1：三重积分",
          "brief": "把空间区域 $\\Omega$ 任意分割成 $n$ 个小区域 $\\Omega_i$（体积 $\\Delta V_i$），任取 $(x_i,y_i,z_i)\\in\\Omega_i$ 作积分和；当各小区域直径的最大者 $\\lambda\\to0$ 时，积分和的极限称为 $f$ 在 $\\Omega$ 上的三重积分。",
          "body": [
            "设三元函数 $f(x,y,z)$ 在由有限个光滑曲面围成的空间区域 $\\Omega\\subseteq\\mathbb R^3$ 上有定义。将 $\\Omega$ 任意分割成 $n$ 个互不重叠的小空间区域 $\\Omega_i$，记 $\\Delta V_i$ 为 $\\Omega_i$ 的体积，在 $\\Omega_i$ 内任取一点 $(x_i,y_i,z_i)$，作积分和 $\\sum_{i=1}^{n}f(x_i,y_i,z_i)\\Delta V_i$，令 $\\lambda=\\max_{1\\le i\\le n}\\{\\Omega_i\\text{ 的直径}\\}$。",
            "若对 $\\Omega$ 的任意分割方式及中间点的任意取法，极限 $\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}f(x_i,y_i,z_i)\\Delta V_i$ 总存在且相同，则称此极限值为 $f$ 在 $\\Omega$ 上的三重积分。其中 $f$ 称为被积函数，$\\Omega$ 称为积分区域。",
            "当上述极限存在时称 $f$ 在 $\\Omega$ 上可积。有界闭区域上的连续函数或分块连续函数是可积的。",
            "注意：二重积分的尾巴 $d\\sigma=dxdy$ 称为面积元素，三重积分的尾巴 $dV=dxdydz$ 称为体积元素，它们都是微元或积分元素。"
          ],
          "formulas": [
            "\\iiint_{\\Omega}f(x,y,z)\\,dV=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}f(x_i,y_i,z_i)\\Delta V_i",
            "\\iiint_{\\Omega}f(x,y,z)\\,dV=\\iiint_{\\Omega}f(x,y,z)\\,dxdydz"
          ],
          "source": "chap7-3-4.pdf",
          "pages": "第 3 页"
        },
        {
          "id": "pc-7-3-02",
          "sectionId": "pk-7-3",
          "kind": "formula",
          "title": "三重积分的几何与物理意义、基本性质",
          "brief": "$f\\equiv1$ 时 $\\iiint_\\Omega dV$ 就是 $\\Omega$ 的体积；体密度为 $\\rho(x,y,z)$ 的物体质量为 $M=\\iiint_\\Omega\\rho\\,dV$。线性性、区域可加性、中值定理等性质与二重积分完全类似。",
          "body": [
            "计算密度分布不均匀的空间物体的质量、质心以及绕某轴的转动惯量等问题时，都需要用到三重积分。",
            "被积函数恒为 $1$ 时，三重积分的数值恰好等于积分区域的体积；体密度为 $\\rho(x,y,z)$ 的物体占有空间区域 $\\Omega$ 时，其质量是 $\\rho$ 的三重积分。",
            "三重积分的基本性质与二重积分完全类似：关于被积函数的线性性质、关于积分区域的可加性以及积分中值定理等都成立。"
          ],
          "formulas": [
            "V=\\iiint_{\\Omega}dV",
            "M=\\iiint_{\\Omega}\\rho(x,y,z)\\,dV"
          ],
          "exampleIds": [
            "pe-7-3-01",
            "pe-7-3-02"
          ],
          "source": "chap7-3-4.pdf",
          "pages": "第 3 页"
        },
        {
          "id": "pc-7-3-03",
          "sectionId": "pk-7-3",
          "kind": "theorem",
          "title": "定理 1.1：三重积分化为“外 2 内 1”型累次积分",
          "brief": "若 $\\Omega$ 是以 $z=z_1(x,y)$ 为底、$z=z_2(x,y)$ 为顶、母线平行于 $z$ 轴的柱体，$(x,y)\\in D$，则 $\\iiint_\\Omega f\\,dV=\\iint_D dxdy\\int_{z_1(x,y)}^{z_2(x,y)}f(x,y,z)\\,dz$：先固定 $(x,y)$ 对 $z$ 积分，再对所得的二元函数在 $D$ 上做二重积分。",
          "body": [
            "二重积分可化为“外 1 重 + 内 1 重 = 2 重”的累次积分；三重积分则是“一个二重积分与一个一元定积分叠合”，有两种可能性：外 2 内 1，或外 1 内 2。",
            "本定理要求 $\\Omega=\\{(x,y,z)\\mid(x,y)\\in D,\\ z_1(x,y)\\le z\\le z_2(x,y)\\}$，即以曲面 $z=z_1(x,y)$ 为底、$z=z_2(x,y)$ 为顶的正柱面体（侧面母线平行于 $z$ 轴），$D$ 为 $\\Omega$ 在 $Oxy$ 面上的投影，$z_1,z_2$ 在 $D$ 上连续，$f$ 在 $\\Omega$ 上连续。",
            "右端的意义：对固定的 $(x,y)\\in D$，一元函数 $z\\mapsto f(x,y,z)$ 在区间 $[z_1(x,y),z_2(x,y)]$ 上积分得内层积分 $F(x,y)$；再对二元函数 $F(x,y)$ 在 $D$ 上做二重积分（外层积分）。"
          ],
          "formulas": [
            "\\iiint_{\\Omega}f(x,y,z)\\,dxdydz=\\iint_D dxdy\\int_{z_1(x,y)}^{z_2(x,y)}f(x,y,z)\\,dz",
            "F(x,y):=\\int_{z_1(x,y)}^{z_2(x,y)}f(x,y,z)\\,dz"
          ],
          "exampleIds": [
            "pe-7-3-03",
            "pe-7-3-04"
          ],
          "source": "chap7-3-4.pdf",
          "pages": "第 4–5 页"
        },
        {
          "id": "pc-7-3-04",
          "sectionId": "pk-7-3",
          "kind": "method",
          "title": "写对累次积分的三步法",
          "brief": "三重积分计算中最关键的是正确写出累次积分：① 利用题目所有信息画出 $\\Omega$ 的大致图像；② 判断 $\\Omega$ 是否属于定理 1.1 要求的类型；③ 确定上下曲面表达式与投影区域 $D$ 的图像和表达式。",
          "body": [
            "三重积分计算的最大难点是如何正确画出积分立体的空间图像，需要自己积累、总结各种常见曲面的画法（可借助 Desmos 等工具）。画出立体图的同时还要画出它在 $Oxy$ 平面上的投影区域图，后者用于计算外层二重积分。",
            "步骤：① 利用题目的所有信息，画出空间中积分区域 $\\Omega$ 的大致图像；② 判断 $\\Omega$ 是否是定理 1.1 要求的类型；③ 如果是，进一步确定上下曲面函数的表达式，以及在水平面上的投影区域 $D$ 的图像和表达式。",
            "注意：在例 3 中 $\\iint_D(x+y)\\,dxdy=0$ 不能直接利用上一节“区域关于坐标轴对称、函数具有奇偶性”得到——圆盘 $D$ 关于 $y$ 轴对称而 $x$ 是奇函数，这一处其实可用；但对 $y$ 项要用 $D$ 关于 $x$ 轴对称。讲义在此提醒读者想清楚为什么，不要机械套用。"
          ],
          "source": "chap7-3-4.pdf",
          "pages": "第 6–7 页"
        },
        {
          "id": "pc-7-3-05",
          "sectionId": "pk-7-3",
          "kind": "theorem",
          "title": "定理 1.2：三重积分化为“外 1 内 2”型累次积分",
          "brief": "若 $\\Omega$ 介于平面 $z=a$ 与 $z=b$ 之间，对每个 $z$ 的水平截面为平面闭区域 $D_z$，则 $\\iiint_\\Omega f\\,dV=\\int_a^b dz\\iint_{D_z}f(x,y,z)\\,dxdy$：先固定 $z$ 在截面 $D_z$ 上做二重积分，再对 $z$ 积分。",
          "body": [
            "要求立体 $\\Omega$ 介于两个平行于 $Oxy$ 的平面 $z=a$、$z=b$ 之间，且对任意 $z_0\\in[a,b]$，平面 $z=z_0$ 与 $\\Omega$ 的交集（水平截面）是一个平面闭区域 $D_{z_0}\\subseteq\\mathbb R^2$。相当多的积分区域满足这一条件。实际计算中，$D_z$ 的集合表达式中含有 $z$。",
            "右端的意义：先任意固定 $z\\in[a,b]$，考虑二元函数 $(x,y)\\mapsto f(x,y,z)$ 在 $D_z$ 上的积分（内层积分）$F(z):=\\iint_{D_z}f(x,y,z)\\,dxdy$；再对所得一元函数 $F(z)$ 在 $[a,b]$ 上做定积分（外层积分）。",
            "同一个区域 $\\Omega$ 可能同时符合定理 1.1 与定理 1.2 的要求，但两条路的计算难易可能不同，因为积分次序不同（见例 5）；若 $\\Omega$ 不能归类到其中之一，则不能乱用对应的累次积分公式。"
          ],
          "formulas": [
            "\\iiint_{\\Omega}f(x,y,z)\\,dxdydz=\\int_a^b dz\\iint_{D_z}f(x,y,z)\\,dxdy",
            "F(z):=\\iint_{D_z}f(x,y,z)\\,dxdy"
          ],
          "exampleIds": [
            "pe-7-3-05",
            "pe-7-3-07"
          ],
          "source": "chap7-3-4.pdf",
          "pages": "第 8–9 页"
        },
        {
          "id": "pc-7-3-06",
          "sectionId": "pk-7-3",
          "kind": "method",
          "title": "两类累次积分公式的推广",
          "brief": "与二重积分的 $x$-型、$y$-型区域本质上是同一类型一样，定理 1.1 可推广到母线平行于 $y$ 轴或 $x$ 轴的曲顶曲底柱体；定理 1.2 可推广到截面平行于 $Oxz$ 或 $Oyz$ 平面的情形。",
          "body": [
            "上一节二重积分中的 $x$-型与 $y$-型积分区域本质上就是同一类型，只不过坐标轴的角色互换。类似地，定理 1.1 的类型也可以覆盖曲顶曲底柱体的母线和 $y$ 轴平行、或和 $x$ 轴平行的情形（参考 GeoGebra 的 Triple Integrals: Type 1,2,3）。",
            "定理 1.2 也可以类似地推广到截面和 $Oxz$ 平面平行、或截面和 $Oyz$ 平面平行的情形，累次积分公式请读者自行推导。"
          ],
          "source": "chap7-3-4.pdf",
          "pages": "第 9 页"
        },
        {
          "id": "pc-7-3-07",
          "sectionId": "pk-7-3",
          "kind": "method",
          "title": "对称区域上的奇偶性化简",
          "brief": "若 $\\Omega$ 关于 $Oxy$ 平面对称，$f$ 关于 $z$ 为奇函数则积分为 $0$，为偶函数则等于 $2\\iiint_{\\Omega_1}f\\,dV$（$\\Omega_1$ 为 $z\\ge0$ 的部分）。口诀：关于谁对称就固定谁，考虑剩下那个变量的奇偶性。",
          "body": [
            "设 $\\Omega$ 关于 $Oxy$ 平面对称。若 $f(x,y,z)$ 关于 $z$ 是奇函数（$f(x,y,-z)=-f(x,y,z)$），则 $\\iiint_\\Omega f\\,dV=0$；若关于 $z$ 是偶函数，则 $\\iiint_\\Omega f\\,dV=2\\iiint_{\\Omega_1}f\\,dV$，其中 $\\Omega_1=\\{(x,y,z)\\in\\Omega\\mid z\\ge0\\}$。",
            "归纳：① $\\Omega$ 关于 $Oxy$ 平面对称，固定 $x,y$，$f$ 关于 $z$ 为奇函数则积分为 $0$，偶函数类似；② $\\Omega$ 关于 $Oxz$ 平面对称，固定 $x,z$，$f$ 关于 $y$ 为奇函数则积分为 $0$；③ $\\Omega$ 关于 $Oyz$ 平面对称，固定 $y,z$，$f$ 关于 $x$ 为奇函数则积分为 $0$。",
            "对称性小技巧（注释 1.1）：关于谁对称，固定它们，考虑剩下那个变量的奇偶性。"
          ],
          "formulas": [
            "f(x,y,-z)=-f(x,y,z)\\ \\Rightarrow\\ \\iiint_{\\Omega}f\\,dV=0",
            "f(x,y,-z)=f(x,y,z)\\ \\Rightarrow\\ \\iiint_{\\Omega}f\\,dV=2\\iiint_{\\Omega_1}f\\,dV"
          ],
          "exampleIds": [
            "pe-7-3-06",
            "pe-7-3-13"
          ],
          "source": "chap7-3-4.pdf",
          "pages": "第 10–11 页"
        },
        {
          "id": "pc-7-3-08",
          "sectionId": "pk-7-3",
          "kind": "theorem",
          "title": "定理 1.3：柱坐标下的计算公式",
          "brief": "柱坐标 $(r,\\theta,z)$：$x=r\\cos\\theta,\\ y=r\\sin\\theta,\\ z=z$，即只在 $Oxy$ 平面做极坐标替换。体积元素 $dV=r\\,drd\\theta dz$，故 $\\iiint_\\Omega f\\,dV=\\iiint_{\\Omega'}f(r\\cos\\theta,r\\sin\\theta,z)\\,r\\,drd\\theta dz$。",
          "body": [
            "设 $P(x,y,z)$ 在 $Oxy$ 平面上的投影 $P_1$ 的极坐标为 $(r,\\theta)$，则称 $(r,\\theta,z)$ 为点 $P$ 的柱坐标，取值范围 $0\\le r<+\\infty$，$0\\le\\theta<2\\pi$，$-\\infty<z<+\\infty$。固定 $r$ 形成柱面，固定 $\\theta$ 形成半平面，固定 $z$ 形成全平面（极坐标系）。",
            "柱坐标替换非常简单：保持 $z$ 不变，只让前两个坐标做普通的极坐标替换。换言之，柱坐标只是在 $Oxy$ 平面使用极坐标而已，变量是 $(r,\\theta,z)$。",
            "证明思路：考察点 $(r,\\theta,z)$ 处增量 $dr,d\\theta,dz$ 形成的微元体，其体积为 $dV=dr\\cdot r\\,d\\theta\\cdot dz=r\\,drd\\theta dz$，即体积微元 $dxdydz$ 与 $drd\\theta dz$ 的比率为 $r$。",
            "转化后的三重积分 $\\Omega'=\\{(r,\\theta,z)\\mid(r\\cos\\theta,r\\sin\\theta,z)\\in\\Omega\\}$，再用上一小节的方法化为累次积分计算。"
          ],
          "formulas": [
            "x=r\\cos\\theta,\\quad y=r\\sin\\theta,\\quad z=z",
            "dV=r\\,dr\\,d\\theta\\,dz",
            "\\iiint_{\\Omega}f(x,y,z)\\,dV=\\iiint_{\\Omega'}f(r\\cos\\theta,r\\sin\\theta,z)\\,r\\,drd\\theta dz"
          ],
          "source": "chap7-3-4.pdf",
          "pages": "第 12–13 页"
        },
        {
          "id": "pc-7-3-09",
          "sectionId": "pk-7-3",
          "kind": "formula",
          "title": "柱坐标下的两种定限方式与选用时机",
          "brief": "① $\\Omega$ 为正柱体、投影的极坐标区域为 $D$、上下曲面为 $z=\\varphi(r,\\theta),z=\\psi(r,\\theta)$：$\\iint_D r\\,drd\\theta\\int_{\\varphi}^{\\psi}f\\,dz$（“外 2 内 1”）；② $\\Omega$ 介于半平面 $\\theta=\\alpha,\\theta=\\beta$ 之间，截得 $Orz$ 半平面上的区域 $D(\\theta)$：$\\int_\\alpha^\\beta d\\theta\\iint_{D(\\theta)}f\\,r\\,drdz$。区域为圆柱形/旋转体或被积函数含 $x^2+y^2$ 时考虑柱坐标。",
          "body": [
            "使用柱坐标的目的是化简积分区域或被积函数，常见两种情况（记住变量是 $(r,\\theta,z)$）。",
            "情况 1：$\\Omega$ 是正柱体，在 $Oxy$ 面上投影的极坐标区域为 $D$，底、顶曲面用柱坐标表为 $z=\\varphi(r,\\theta)$ 与 $z=\\psi(r,\\theta)$。这与“外 2 内 1”（定理 1.1）非常相似，但注意投影 $D$ 必须用极坐标表示。",
            "情况 2：$\\Omega$ 介于半平面 $\\theta=\\alpha$ 与 $\\theta=\\beta$（$0\\le\\alpha<\\beta<2\\pi$）之间，且极角为 $\\theta\\in[\\alpha,\\beta]$ 的任一半平面与 $\\Omega$ 相截得平面闭区域 $D(\\theta)$（注意该平面区域是半平面 $Orz$ 内的区域），其中 $\\theta=\\alpha$ 是柱坐标下半平面 $\\{(r,\\theta,z)\\mid\\theta=\\alpha,\\ 0\\le r<+\\infty,\\ -\\infty<z<+\\infty\\}$ 的缩写。",
            "下列情形可考虑使用柱坐标：① 积分区域是圆柱形，底面或顶面为圆形或球形的；② 被积函数中涉及 $x$ 和 $y$ 的平方和；③ 积分区域是旋转体。"
          ],
          "formulas": [
            "\\iiint_{\\Omega}f\\,dxdydz=\\iint_D r\\,drd\\theta\\int_{\\varphi(r,\\theta)}^{\\psi(r,\\theta)}f(r\\cos\\theta,r\\sin\\theta,z)\\,dz",
            "\\iiint_{\\Omega}f\\,dV=\\int_{\\alpha}^{\\beta}d\\theta\\iint_{D(\\theta)}f(r\\cos\\theta,r\\sin\\theta,z)\\,r\\,drdz"
          ],
          "exampleIds": [
            "pe-7-3-08",
            "pe-7-3-09",
            "pe-7-3-10"
          ],
          "editorNote": "讲义第 14 页情况 2 的公式中 $d\\theta$ 的下限印作 $a$，由上下文（$\\theta\\in[\\alpha,\\beta]$）应为 $\\alpha$，已按正确形式给出。",
          "source": "chap7-3-4.pdf",
          "pages": "第 13–14、17 页"
        },
        {
          "id": "pc-7-3-10",
          "sectionId": "pk-7-3",
          "kind": "definition",
          "title": "球坐标系",
          "brief": "点 $P$ 的球坐标 $(\\rho,\\varphi,\\theta)$：$\\rho$ 为到原点的距离（径向距离），$\\varphi$ 为 $\\overrightarrow{OP}$ 与 $z$ 轴正向的夹角（天顶角/极角），$\\theta$ 为投影点与 $x$ 轴正向的夹角（方位角）。$x=\\rho\\sin\\varphi\\cos\\theta,\\ y=\\rho\\sin\\varphi\\sin\\theta,\\ z=\\rho\\cos\\varphi$。",
          "body": [
            "径向距离 $\\rho\\in[0,+\\infty)$；天顶角/极角 $\\varphi\\in[0,\\pi]$；方位角 $\\theta\\in[0,2\\pi)$。三元数组 $(\\rho,\\varphi,\\theta)$ 与点 $P$ 一一对应。教材把方位角叫做极角而对与 $z$ 轴的夹角未命名；讲义为避免混淆只说天顶角和方位角。",
            "牢记球坐标系中：① 固定 $\\varphi$，自由取 $\\theta,\\rho$，形成一个以 $z$ 轴为中心轴的圆锥面，$\\varphi$ 是它的半顶角；② 固定 $\\theta$，自由取 $\\varphi,\\rho$，形成一个半平面；③ 固定 $\\rho$，自由取 $\\theta,\\varphi$，形成一个球面（类似地球经纬度但略有不同）。",
            "$\\rho\\sin\\varphi$ 就是投影点 $P_1$ 到原点的距离，由此可从几何上确认坐标替换公式。球坐标变换把 $O\\rho\\varphi\\theta$ 空间中无限延伸的长方体 $[0,+\\infty)\\times[0,\\pi]\\times[0,2\\pi)$ 映射到 $Oxyz$ 全空间。",
            "注意顺序：有些教材写成 $(\\rho,\\theta,\\varphi)$，或把径向距离写作 $r$，甚至 $\\theta,\\varphi$ 的含义正好反过来。建议默记为文字顺序：（径向距离，与 $z$ 轴正向的夹角，投影点和 $x$ 轴正向的夹角）。"
          ],
          "formulas": [
            "x=\\rho\\sin\\varphi\\cos\\theta,\\quad y=\\rho\\sin\\varphi\\sin\\theta,\\quad z=\\rho\\cos\\varphi",
            "0\\le\\rho<+\\infty,\\quad 0\\le\\varphi\\le\\pi,\\quad 0\\le\\theta<2\\pi"
          ],
          "exampleIds": [
            "pe-7-3-11"
          ],
          "source": "chap7-3-4.pdf",
          "pages": "第 17–18 页"
        },
        {
          "id": "pc-7-3-11",
          "sectionId": "pk-7-3",
          "kind": "theorem",
          "title": "定理 1.4：球坐标下的计算公式",
          "brief": "$\\iiint_\\Omega f\\,dV=\\iiint_{\\Omega'}f(\\rho\\sin\\varphi\\cos\\theta,\\rho\\sin\\varphi\\sin\\theta,\\rho\\cos\\varphi)\\,\\rho^2\\sin\\varphi\\,d\\rho d\\varphi d\\theta$，牢记额外项 $\\rho^2\\sin\\varphi$。当 $\\Omega$ 介于半平面 $\\theta=\\alpha,\\beta$ 之间且截得 $O\\rho\\varphi$ 平面上的 $D(\\theta)$ 时，$D(\\theta)$ 当作平面极坐标处理，找出 $\\rho=\\rho(\\varphi)$ 的上下曲线。",
          "body": [
            "证明思路：在点 $(\\rho,\\varphi,\\theta)$ 处，由半径 $\\rho$ 与 $\\rho+d\\rho$ 的球面、半顶角 $\\varphi$ 与 $\\varphi+d\\varphi$ 的圆锥面、方位角 $\\theta$ 与 $\\theta+d\\theta$ 的半平面围成的微元，其体积与三条棱长分别为 $\\rho\\,d\\varphi$、$\\rho\\sin\\varphi\\,d\\theta$、$d\\rho$ 的长方体体积近似，故 $dV=\\rho^2\\sin\\varphi\\,d\\rho d\\varphi d\\theta$。",
            "当 $\\Omega$ 介于半平面 $\\theta=\\alpha$ 与 $\\theta=\\beta$（$0\\le\\alpha<\\beta<2\\pi$）之间，且任一极角为 $\\theta$ 的半平面与 $\\Omega$ 相截得平面闭区域 $D(\\theta)$（$\\rho,\\varphi$ 的变化范围，是 $O\\rho\\varphi$ 平面的子集），有 $\\int_\\alpha^\\beta d\\theta\\iint_{D(\\theta)}f\\,\\rho^2\\sin\\varphi\\,d\\rho d\\varphi$。",
            "从后面的例题可以看出，我们还是把 $D(\\theta)$ 当作平面极坐标来处理，努力找出 $\\rho=\\rho(\\varphi)$ 的上、下曲线表达式。",
            "注释 1.2：特别地，若对任一 $\\theta\\in[\\alpha,\\beta]$，$D(\\theta)$ 为 $O\\rho\\varphi$ 平面上的简单矩形 $\\varphi_1\\le\\varphi\\le\\varphi_2$，$\\rho_1\\le\\rho\\le\\rho_2$（此时 $D(\\theta)$ 在 $Oxyz$ 空间中应是圆/环/扇形），公式进一步简化为三次定积分。"
          ],
          "formulas": [
            "\\iiint_{\\Omega}f(x,y,z)\\,dV=\\iiint_{\\Omega'}f(\\rho\\sin\\varphi\\cos\\theta,\\rho\\sin\\varphi\\sin\\theta,\\rho\\cos\\varphi)\\,\\rho^2\\sin\\varphi\\,d\\rho d\\varphi d\\theta",
            "dV=\\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta",
            "\\int_{\\alpha}^{\\beta}d\\theta\\int_{\\varphi_1}^{\\varphi_2}d\\varphi\\int_{\\rho_1}^{\\rho_2}f(\\rho\\sin\\varphi\\cos\\theta,\\rho\\sin\\varphi\\sin\\theta,\\rho\\cos\\varphi)\\,\\rho^2\\sin\\varphi\\,d\\rho"
          ],
          "exampleIds": [
            "pe-7-3-12",
            "pe-7-3-13"
          ],
          "editorNote": "讲义第 20 页两条公式中 $d\\theta$ 的下限均印作 $a$，应为 $\\alpha$，已按正确形式给出。",
          "source": "chap7-3-4.pdf",
          "pages": "第 19–20 页"
        },
        {
          "id": "pc-7-3-12",
          "sectionId": "pk-7-3",
          "kind": "method",
          "title": "柱坐标与球坐标的联系",
          "brief": "柱坐标 $(r,\\theta,z)$ 与球坐标 $(\\rho,\\varphi,\\theta)$ 的 $\\theta$ 是同一个东西；固定 $\\theta$ 只看半平面内的点 $(r,z)$，则 $(\\rho,\\varphi)$ 就是该半平面的极坐标表示（极轴为 $z$ 轴正半轴）：$z=\\rho\\cos\\varphi,\\ r=\\rho\\sin\\varphi$，代入柱坐标替换公式即得球坐标替换公式。",
          "body": [
            "请比较例 8、例 9（柱坐标）与例 12（球坐标）：它们有何异同？为什么一个用柱坐标、一个用球坐标？例 10 的截面是一个圆，用球坐标计算是否更简单？",
            "讲义指出尝试后会发现例 10 用球坐标并不好算：该圆位于原点外侧，对于一定的角度做过圆的交线会有两个交点，意味着一个角度值对应两个距离值，不容易写出函数表达式。",
            "柱坐标与球坐标的直接联系：两者中的 $\\theta$ 几何上和代数上完全一样。固定 $\\theta$ 只考虑半平面上的点 $(r,z)$，球坐标的 $(\\rho,\\varphi)$ 就是同一半平面的极坐标表示，注意该极坐标系中的极轴是 $z$ 轴正半轴，应视 $z$ 为自变量、$r$ 为因变量，故 $z=\\rho\\cos\\varphi,\\ r=\\rho\\sin\\varphi$。"
          ],
          "formulas": [
            "z=\\rho\\cos\\varphi,\\quad r=\\rho\\sin\\varphi"
          ],
          "source": "chap7-3-4.pdf",
          "pages": "第 21 页"
        },
        {
          "id": "pc-7-3-13",
          "sectionId": "pk-7-3",
          "kind": "theorem",
          "title": "定理 1.5：三重积分的一般变量替换公式",
          "brief": "设变换 $x=x(u,v,w),\\ y=y(u,v,w),\\ z=z(u,v,w)$ 把 $\\Omega'$ 一一对应地变到 $\\Omega$，各函数连续且有连续一阶偏导数，雅可比行列式 $J=\\dfrac{\\mathrm D(x,y,z)}{\\mathrm D(u,v,w)}$ 在 $\\Omega'$ 上处处非零，则 $\\iiint_\\Omega f\\,dV=\\iiint_{\\Omega'}f\\cdot|J|\\,dudvdw$。",
          "body": [
            "除柱坐标与球坐标外，有时还需做其他变量替换以化简三重积分。关键仍是求出体积微元的变化率；与二重积分类似，它正是变量替换的雅可比行列式的绝对值。",
            "条件：$f$ 在有界闭区域 $\\Omega$ 上连续；变换在 $\\Omega'$ 上连续、有连续的一阶偏导数，将 $\\Omega'$ 一一对应地变到 $\\Omega$，且雅可比行列式在 $\\Omega'$ 上处处不等于零。",
            "要点（讲义脚注）：无论二重/三重变量替换，为了计算雅可比行列式，都应找到“新变量如何转化为旧变量”的函数表达式，被积函数也直接代入它。三阶行列式的计算方法见上册。",
            "球坐标变换的雅可比行列式为 $\\rho^2\\sin\\varphi$，柱坐标变换的为 $r$，因此定理 1.3、1.4 都是本定理的特例。"
          ],
          "formulas": [
            "J=\\frac{\\mathrm{D}(x,y,z)}{\\mathrm{D}(u,v,w)}=\\begin{vmatrix}\\dfrac{\\partial x}{\\partial u}&\\dfrac{\\partial x}{\\partial v}&\\dfrac{\\partial x}{\\partial w}\\\\\\dfrac{\\partial y}{\\partial u}&\\dfrac{\\partial y}{\\partial v}&\\dfrac{\\partial y}{\\partial w}\\\\\\dfrac{\\partial z}{\\partial u}&\\dfrac{\\partial z}{\\partial v}&\\dfrac{\\partial z}{\\partial w}\\end{vmatrix}\\ne0",
            "\\iiint_{\\Omega}f(x,y,z)\\,dV=\\iiint_{\\Omega'}f(x(u,v,w),y(u,v,w),z(u,v,w))\\,|J|\\,dudvdw"
          ],
          "exampleIds": [
            "pe-7-3-14",
            "pe-7-3-15",
            "pe-7-3-17"
          ],
          "source": "chap7-3-4.pdf",
          "pages": "第 22–23 页"
        },
        {
          "id": "pc-7-3-14",
          "sectionId": "pk-7-3",
          "kind": "formula",
          "title": "广义球坐标变换（椭球体）",
          "brief": "$x=a\\rho\\sin\\varphi\\cos\\theta,\\ y=b\\rho\\sin\\varphi\\sin\\theta,\\ z=c\\rho\\cos\\varphi$，雅可比行列式 $J=abc\\,\\rho^2\\sin\\varphi$；椭球体 $\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}+\\dfrac{z^2}{c^2}\\le1$ 对应 $0\\le\\rho\\le1$。",
          "body": [
            "在经常使用的坐标变换中还有一类称作广义球坐标变换，其中 $a,b,c$ 是常数。它的雅可比行列式为 $J=\\dfrac{\\mathrm D(x,y,z)}{\\mathrm D(\\rho,\\varphi,\\theta)}=abc\\cdot\\rho^2\\sin\\varphi$。",
            "显然空间中的椭球体非常适合用以上变换，此时 $\\rho=\\sqrt{\\left(\\dfrac xa\\right)^2+\\left(\\dfrac yb\\right)^2+\\left(\\dfrac zc\\right)^2}$。"
          ],
          "formulas": [
            "x=a\\rho\\sin\\varphi\\cos\\theta,\\quad y=b\\rho\\sin\\varphi\\sin\\theta,\\quad z=c\\rho\\cos\\varphi",
            "J=\\frac{\\mathrm{D}(x,y,z)}{\\mathrm{D}(\\rho,\\varphi,\\theta)}=abc\\,\\rho^2\\sin\\varphi",
            "\\rho=\\sqrt{\\left(\\frac{x}{a}\\right)^2+\\left(\\frac{y}{b}\\right)^2+\\left(\\frac{z}{c}\\right)^2}"
          ],
          "exampleIds": [
            "pe-7-3-16"
          ],
          "source": "chap7-3-4.pdf",
          "pages": "第 24 页"
        }
      ],
      "examples": [
        {
          "id": "pe-7-3-01",
          "sectionId": "pk-7-3",
          "label": "例 1",
          "problem": "根据三重积分的定义说明：若 $f(x,y,z)\\equiv1$，$\\forall(x,y,z)\\in\\Omega$，则 $V=\\iiint_{\\Omega}dV$ 恰好就是积分区域 $\\Omega$ 的体积。",
          "solution": [
            "被积函数恒为 $1$ 时，积分和 $\\sum_{i=1}^{n}\\Delta V_i$ 就是各小区域体积之和，即 $\\Omega$ 的体积，与分割及取点方式无关，故极限存在且等于 $V$。"
          ],
          "answer": "$V=\\iiint_{\\Omega}dV$ 为 $\\Omega$ 的体积",
          "source": "chap7-3-4.pdf",
          "pages": "第 3 页"
        },
        {
          "id": "pe-7-3-02",
          "sectionId": "pk-7-3",
          "label": "例 2",
          "problem": "若一物体占有空间区域 $\\Omega$，其体密度为 $\\rho(x,y,z)$，用三重积分表示该物体的质量 $M$。",
          "solution": [
            "把 $\\Omega$ 分割后，每一小块 $\\Omega_i$ 的质量近似为 $\\rho(x_i,y_i,z_i)\\Delta V_i$，求和取极限即得 $M=\\iiint_{\\Omega}\\rho(x,y,z)\\,dV$。"
          ],
          "answer": "$M=\\iiint_{\\Omega}\\rho(x,y,z)\\,dV$",
          "source": "chap7-3-4.pdf",
          "pages": "第 3 页"
        },
        {
          "id": "pe-7-3-03",
          "sectionId": "pk-7-3",
          "label": "例 3",
          "problem": "求三重积分 $I=\\iiint_{\\Omega}(x+y+z)\\,dxdydz$，其中 $\\Omega$ 是柱体 $\\{(x,y,z)\\mid0\\le z\\le1,\\ x^2+y^2\\le1\\}$。",
          "solution": [
            "画出立体区域 $\\Omega$，确认它符合定理 1.1 的要求：$\\Omega$ 在 $Oxy$ 平面上的投影为 $D=\\{(x,y)\\mid x^2+y^2\\le1\\}$，底面 $z=0$，顶面 $z=1$。",
            "由定理 1.1，$I=\\iint_D dxdy\\int_0^1(x+y+z)\\,dz=\\iint_D\\left(x+y+\\dfrac12\\right)dxdy=\\dfrac{\\pi}{2}+\\iint_D(x+y)\\,dxdy$。",
            "积分区域是圆盘，利用极坐标：$\\iint_D(x+y)\\,dxdy=\\int_0^{2\\pi}d\\theta\\int_0^1(r\\cos\\theta+r\\sin\\theta)\\,r\\,dr=\\int_0^{2\\pi}(\\cos\\theta+\\sin\\theta)\\,d\\theta\\cdot\\int_0^1r^2\\,dr=0$。",
            "于是 $I=\\dfrac{\\pi}{2}$。"
          ],
          "answer": "$I=\\dfrac{\\pi}{2}$",
          "editorNote": "讲义提醒：$\\iint_D(x+y)\\,dxdy=0$ 不能不加思考地套用上节的奇偶性结论，要弄清为什么。",
          "source": "chap7-3-4.pdf",
          "pages": "第 6 页"
        },
        {
          "id": "pe-7-3-04",
          "sectionId": "pk-7-3",
          "label": "例 4",
          "problem": "求三重积分 $I=\\iiint_{\\Omega}y\\cos(x+z)\\,dxdydz$，其中 $\\Omega$ 由平面 $y=0$、$z=0$、$x+z=\\dfrac{\\pi}{2}$ 及柱面 $y=\\sqrt{x}$ 围成。",
          "solution": [
            "$\\Omega$ 是以平面 $x+z=\\dfrac{\\pi}{2}$（即 $z=\\dfrac{\\pi}{2}-x$）为顶、平面 $z=0$ 为底的曲顶柱体，在 $Oxy$ 平面上的投影区域 $D$ 由直线 $y=0$、$x=\\dfrac{\\pi}{2}$ 及曲线 $y=\\sqrt{x}$ 围成。",
            "$I=\\iint_D\\left[\\int_0^{\\frac{\\pi}{2}-x}\\cos(x+z)\\,dz\\right]y\\,dxdy=\\iint_D\\sin(x+z)\\Big|_0^{\\frac{\\pi}{2}-x}y\\,dxdy=\\iint_D(1-\\sin x)\\,y\\,dxdy$。",
            "$I=\\int_0^{\\frac{\\pi}{2}}dx\\int_0^{\\sqrt{x}}(1-\\sin x)\\,y\\,dy=\\int_0^{\\frac{\\pi}{2}}\\dfrac12x(1-\\sin x)\\,dx=\\dfrac12\\left(\\dfrac{\\pi^2}{8}-1\\right)$。"
          ],
          "answer": "$I=\\dfrac12\\left(\\dfrac{\\pi^2}{8}-1\\right)$",
          "source": "chap7-3-4.pdf",
          "pages": "第 7 页"
        },
        {
          "id": "pe-7-3-05",
          "sectionId": "pk-7-3",
          "label": "例 5",
          "problem": "求三重积分 $I=\\iiint_{\\Omega}e^{-z^2}\\,dV$，其中 $\\Omega$ 由曲面 $z=x^2+y^2$ 及平面 $z=1$ 围成。",
          "solution": [
            "$\\Omega$ 符合定理 1.2 的要求，其中 $D(z)$ 为 $x^2+y^2\\le z$，它是依赖于 $z$ 的圆盘，面积为 $\\pi z$。",
            "$I=\\int_0^1dz\\iint_{x^2+y^2\\le z}e^{-z^2}\\,dxdy=\\int_0^1\\pi z\\,e^{-z^2}\\,dz=-\\dfrac{\\pi}{2}e^{-z^2}\\Big|_0^1=\\dfrac{\\pi}{2}(1-e^{-1})$。",
            "$\\Omega$ 也符合定理 1.1 的要求，可写成 $I=\\iint_{x^2+y^2\\le1}dxdy\\int_{x^2+y^2}^{1}e^{-z^2}\\,dz$，但内层积分虽然是一元积分却算不出来，所以本题不适合用定理 1.1。"
          ],
          "answer": "$I=\\dfrac{\\pi}{2}(1-e^{-1})$",
          "source": "chap7-3-4.pdf",
          "pages": "第 9 页"
        },
        {
          "id": "pe-7-3-06",
          "sectionId": "pk-7-3",
          "label": "例 6",
          "problem": "求三重积分 $I=\\iiint_{\\Omega}(x+y+z)^2\\,dV$，其中 $\\Omega:\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}+\\dfrac{z^2}{c^2}\\le1$（$a>0,b>0,c>0$）。",
          "solution": [
            "展开得 $I=\\iiint_{\\Omega}(x^2+y^2+z^2+2xy+2yz+2zx)\\,dV$。由于椭球 $\\Omega$ 关于 $Oxy$ 平面对称，而 $2yz,2zx$ 关于 $z$ 是奇函数（固定 $x,y$），故 $\\iiint_{\\Omega}2yz\\,dV=\\iiint_{\\Omega}2zx\\,dV=0$，从而 $I=\\iiint_{\\Omega}(x^2+y^2+z^2)\\,dV$。",
            "分项求积，先求 $\\iiint_{\\Omega}z^2\\,dV$。应用定理 1.2，截面 $D(z)$：$\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}=1-\\dfrac{z^2}{c^2}$（$|z|<c$）是椭圆，半轴长分别为 $a\\sqrt{1-\\dfrac{z^2}{c^2}}$ 与 $b\\sqrt{1-\\dfrac{z^2}{c^2}}$，面积为 $\\pi ab\\left(1-\\dfrac{z^2}{c^2}\\right)$。",
            "再注意对称性，$\\iiint_{\\Omega}z^2\\,dV=2\\int_0^cdz\\iint_{D(z)}z^2\\,dxdy=2\\int_0^cz^2\\,\\pi ab\\left(1-\\dfrac{z^2}{c^2}\\right)dz=\\dfrac{4\\pi abc^3}{15}$。",
            "由椭球方程关于 $x,y,z$ 的对等性，类比得 $\\iiint_{\\Omega}y^2\\,dV=\\dfrac{4}{15}\\pi ab^3c$，$\\iiint_{\\Omega}x^2\\,dV=\\dfrac{4}{15}\\pi a^3bc$。所以 $I=\\dfrac{4\\pi}{15}abc(a^2+b^2+c^2)$。"
          ],
          "answer": "$I=\\dfrac{4\\pi}{15}abc(a^2+b^2+c^2)$",
          "source": "chap7-3-4.pdf",
          "pages": "第 10–11 页"
        },
        {
          "id": "pe-7-3-07",
          "sectionId": "pk-7-3",
          "label": "例 7",
          "problem": "改变累次积分 $I=\\int_0^1dx\\int_0^{1-x}dy\\int_0^{x+y}f(x,y,z)\\,dz$ 的积分次序为：先对 $y$，再对 $x$，最后对 $z$ 求积分。",
          "solution": [
            "先把最外层两个积分合写成二重积分：$I=\\iint_D dxdy\\int_0^{x+y}f(x,y,z)\\,dz$，$D=\\{(x,y)\\mid0\\le x\\le1,\\ 0\\le y\\le1-x\\}$，这是“外 2 内 1”型。",
            "反着来：根据定理 1.1，积分区域 $\\Omega$ 是以 $z=x+y$ 为上曲面、$z=0$ 为下曲面的柱体，即由 $z=x+y,\\ z=0,\\ x=0,\\ y=0,\\ x+y=1$ 围成的区域（四面体）。",
            "对任意 $z\\in[0,1]$，水平截面 $D_z$ 由 $x+y=1$、$x+y=z$、$x=0$、$y=0$ 围成。应用定理 1.2，$I=\\int_0^1dz\\iint_{D_z}f(x,y,z)\\,dxdy$。",
            "把 $D_z$ 上的二重积分按 $x$ 分段：当 $0\\le x\\le z$ 时 $z-x\\le y\\le1-x$；当 $z\\le x\\le1$ 时 $0\\le y\\le1-x$。故 $I=\\int_0^1dz\\int_0^zdx\\int_{z-x}^{1-x}f(x,y,z)\\,dy+\\int_0^1dz\\int_z^1dx\\int_0^{1-x}f(x,y,z)\\,dy$。",
            "本题中正确画出并想象出平面 $z=x+y$ 的图像很关键（可复习上学期的“平面的截距式方程”）。讲义留问：如何把次序改为先对 $x$、再对 $y$、最后对 $z$？提示：关键在最后如何展开 $\\iint_{D_z}f\\,dxdy$。"
          ],
          "answer": "$I=\\int_0^1dz\\int_0^zdx\\int_{z-x}^{1-x}f\\,dy+\\int_0^1dz\\int_z^1dx\\int_0^{1-x}f\\,dy$",
          "source": "chap7-3-4.pdf",
          "pages": "第 11–12 页"
        },
        {
          "id": "pe-7-3-08",
          "sectionId": "pk-7-3",
          "label": "例 8",
          "problem": "求三重积分 $I=\\iiint_{\\Omega}x^2y^2z\\,dV$，其中 $\\Omega$ 由曲面 $2z=x^2+y^2$ 及平面 $z=2$ 所围。",
          "solution": [
            "使用柱坐标的好处在于化简积分区域。直角坐标下 $\\Omega=\\{(x,y,z)\\mid x^2+y^2\\le4,\\ \\dfrac12(x^2+y^2)\\le z\\le2\\}$；柱坐标下 $\\Omega'=\\{(r,\\theta,z)\\mid0\\le\\theta\\le2\\pi,\\ 0\\le r\\le2,\\ \\dfrac{r^2}{2}\\le z\\le2\\}$。",
            "$I=\\iiint_{\\Omega'}z\\,r^4\\cos^2\\theta\\sin^2\\theta\\cdot r\\,drd\\theta dz=\\iint_Dr^5\\cos^2\\theta\\sin^2\\theta\\,drd\\theta\\int_{\\frac{r^2}{2}}^{2}z\\,dz$，其中 $D=\\{(r,\\theta)\\mid0\\le\\theta\\le2\\pi,\\ 0\\le r\\le2\\}$。",
            "内层积分 $\\int_{r^2/2}^{2}z\\,dz=\\dfrac12\\left(4-\\dfrac14r^4\\right)$，于是 $I=\\dfrac12\\int_0^{2\\pi}\\cos^2\\theta\\sin^2\\theta\\,d\\theta\\int_0^2\\left(4-\\dfrac14r^4\\right)r^5\\,dr$。",
            "$\\int_0^2\\left(4-\\dfrac{r^4}{4}\\right)r^5\\,dr=\\dfrac{256}{15}$；由对称性 $\\int_0^{2\\pi}\\cos^2\\theta\\sin^2\\theta\\,d\\theta=4\\int_0^{\\pi/2}\\cos^2\\theta(1-\\cos^2\\theta)\\,d\\theta$，故 $I=4\\cdot\\dfrac12\\cdot\\dfrac{\\pi}{4}\\left(1-\\dfrac34\\right)\\cdot\\dfrac{256}{15}=\\dfrac{32}{15}\\pi$。"
          ],
          "answer": "$I=\\dfrac{32}{15}\\pi$",
          "source": "chap7-3-4.pdf",
          "pages": "第 14–15 页"
        },
        {
          "id": "pe-7-3-09",
          "sectionId": "pk-7-3",
          "label": "例 9",
          "problem": "求三重积分 $I=\\iiint_{\\Omega}\\dfrac{dV}{\\sqrt{x^2+y^2+(z-2)^2}}$，其中 $\\Omega$ 由柱面 $x^2+y^2=1$ 及两平面 $z=-1$、$z=1$ 所围。",
          "solution": [
            "对任意取定的 $\\theta\\in[0,2\\pi)$，$D(\\theta)$ 为半平面 $Orz$ 上的矩形 $\\{(z,r)\\mid-1\\le z\\le1,\\ 0\\le r\\le1\\}$，与 $\\theta$ 无关。由柱坐标情况 2 的公式，$I=\\int_0^{2\\pi}d\\theta\\iint_{D(\\theta)}\\dfrac{r\\,drdz}{\\sqrt{r^2+(z-2)^2}}$。",
            "$I=2\\pi\\int_{-1}^{1}dz\\int_0^1\\dfrac{r\\,dr}{\\sqrt{r^2+(z-2)^2}}$（注意内层积分先对 $r$ 积分，反了就不好算）。",
            "内层积分 $=\\sqrt{r^2+(z-2)^2}\\Big|_0^1=\\sqrt{1+(z-2)^2}-|z-2|$，故 $I=2\\pi\\int_{-1}^{1}\\left(\\sqrt{1+(z-2)^2}-|z-2|\\right)dz$。",
            "算得 $I=\\pi\\left[-\\sqrt2+3\\sqrt{10}+\\ln(\\sqrt2-1)-\\ln(\\sqrt{10}-3)-8\\right]$。讲义提问：本题直接用定理 1.1 如何？"
          ],
          "answer": "$I=\\pi\\left[-\\sqrt2+3\\sqrt{10}+\\ln(\\sqrt2-1)-\\ln(\\sqrt{10}-3)-8\\right]$",
          "source": "chap7-3-4.pdf",
          "pages": "第 15–16 页"
        },
        {
          "id": "pe-7-3-10",
          "sectionId": "pk-7-3",
          "label": "例 10",
          "problem": "设 $\\Omega$ 是 $Oyz$ 平面上的圆盘 $(y-a)^2+z^2\\le\\rho^2$（$0<\\rho<a$）绕 $z$ 轴旋转一周得到的区域（圆环体），试求其体积 $V$。",
          "solution": [
            "所求体积 $V=\\iiint_{\\Omega}1\\,dxdydz$。用柱坐标计算：$V=\\int_0^{2\\pi}d\\theta\\iint_{D(\\theta)}r\\,drdz$，其中 $D(\\theta)$ 是半平面 $Orz$ 上的区域 $\\{(r,z)\\mid(r-a)^2+z^2\\le\\rho^2\\}$。",
            "$D(\\theta)$ 实际上与 $\\theta$ 无关，记之为 $D$，于是 $V=2\\pi\\int_{a-\\rho}^{a+\\rho}r\\,dr\\int_{-\\sqrt{\\rho^2-(r-a)^2}}^{\\sqrt{\\rho^2-(r-a)^2}}dz=2\\pi\\int_{a-\\rho}^{a+\\rho}2r\\sqrt{\\rho^2-(r-a)^2}\\,dr$。",
            "计算得 $V=2\\pi^2a\\rho^2$，这就是甜甜圈（圆环体）的体积公式。"
          ],
          "answer": "$V=2\\pi^2a\\rho^2$",
          "source": "chap7-3-4.pdf",
          "pages": "第 16–17 页"
        },
        {
          "id": "pe-7-3-11",
          "sectionId": "pk-7-3",
          "label": "例 11",
          "problem": "（直角坐标与球坐标之间的逆变换）给定 $x=\\rho\\sin\\varphi\\cos\\theta$，$y=\\rho\\sin\\varphi\\sin\\theta$，$z=\\rho\\cos\\varphi$，用 $x,y,z$ 表示 $\\rho,\\varphi,\\theta$。",
          "solution": [
            "$\\rho$ 表示点到原点的距离，由几何图形显然有 $\\rho=\\sqrt{x^2+y^2+z^2}$。",
            "$\\varphi$ 是与 $z$ 轴的夹角，由 $z=\\rho\\cos\\varphi$ 得 $\\cos\\varphi=\\dfrac{z}{\\rho}$，因此 $\\varphi=\\cos^{-1}\\left(\\dfrac{z}{\\sqrt{x^2+y^2+z^2}}\\right)$。",
            "$\\theta$ 是点在 $Oxy$ 面上的投影与 $x$ 轴的夹角，$\\tan\\theta=\\dfrac{y}{x}$，因此 $\\theta=\\tan^{-1}\\left(\\dfrac{y}{x}\\right)$。",
            "逆变换提供了一种快速变换的手段：例如每当被积函数出现复杂的 $\\sqrt{x^2+y^2+z^2}$，代入球坐标后就得到简单的 $\\rho$。"
          ],
          "answer": "$\\rho=\\sqrt{x^2+y^2+z^2}$，$\\varphi=\\cos^{-1}\\dfrac{z}{\\sqrt{x^2+y^2+z^2}}$，$\\theta=\\tan^{-1}\\dfrac{y}{x}$",
          "source": "chap7-3-4.pdf",
          "pages": "第 19 页"
        },
        {
          "id": "pe-7-3-12",
          "sectionId": "pk-7-3",
          "label": "例 12",
          "problem": "求三重积分 $I=\\iiint_{\\Omega}y^2\\,dV$，其中 $\\Omega=\\{(x,y,z)\\mid x^2+y^2+z^2\\le2z\\}$。",
          "solution": [
            "提示：球体方程可配方得 $x^2+y^2+(z-1)^2\\le1$，球心 $(0,0,1)$、半径 $1$。$\\theta$ 的变化域为 $[0,2\\pi)$；任意固定 $\\theta$，$D(\\theta)$ 总是一个半圆。",
            "把球坐标变换代入 $x^2+y^2+z^2=2z$，得 $\\rho=2\\cos\\varphi$（$0\\le\\varphi\\le\\dfrac{\\pi}{2}$，$0\\le\\theta<2\\pi$），这就是边界球面的方程。$D(\\theta)$ 的边界由 $z$ 轴及曲线 $\\rho=2\\cos\\varphi$ 围成（当作平面极坐标处理）。",
            "$I=\\int_0^{2\\pi}d\\theta\\int_0^{\\pi/2}d\\varphi\\int_0^{2\\cos\\varphi}\\rho^4\\sin^3\\varphi\\sin^2\\theta\\,d\\rho$，其中 $y^2\\cdot\\rho^2\\sin\\varphi=(\\rho\\sin\\varphi\\sin\\theta)^2\\rho^2\\sin\\varphi=\\rho^4\\sin^3\\varphi\\sin^2\\theta$。",
            "$I=\\int_0^{2\\pi}\\sin^2\\theta\\,d\\theta\\cdot\\int_0^{\\pi/2}\\dfrac{32}{5}\\cos^5\\varphi\\sin^3\\varphi\\,d\\varphi=\\pi\\cdot\\dfrac{32}{5}\\cdot\\dfrac{1}{24}=\\dfrac{4}{15}\\pi$。"
          ],
          "answer": "$I=\\dfrac{4}{15}\\pi$",
          "source": "chap7-3-4.pdf",
          "pages": "第 20–21 页"
        },
        {
          "id": "pe-7-3-13",
          "sectionId": "pk-7-3",
          "label": "例 13",
          "problem": "求三重积分 $I=\\iiint_{\\Omega}\\dfrac{(x+y+z)^2}{(x^2+y^2+z^2)^2}\\,dV$，其中 $\\Omega$ 是球面 $x^2+y^2+z^2=4$ 与抛物面 $3z=x^2+y^2$ 所围的 $z\\ge0$ 部分的闭区域。",
          "solution": [
            "由于 $\\Omega$ 关于 $Oyz$ 平面对称，$\\iiint_{\\Omega}\\dfrac{2xy}{(x^2+y^2+z^2)^2}\\,dV=\\iiint_{\\Omega}\\dfrac{2xz}{(x^2+y^2+z^2)^2}\\,dV=0$；由于 $\\Omega$ 关于 $Oxz$ 平面对称，$\\iiint_{\\Omega}\\dfrac{2yz}{(x^2+y^2+z^2)^2}\\,dV=0$。",
            "于是 $I=\\iiint_{\\Omega}\\dfrac{x^2+y^2+z^2}{(x^2+y^2+z^2)^2}\\,dV=\\iiint_{\\Omega}\\dfrac{1}{x^2+y^2+z^2}\\,dV$。分母出现 $x^2+y^2+z^2$，最好采用球坐标。",
            "球面方程为 $\\rho=2$；抛物面方程为 $\\rho=\\dfrac{3\\cos\\varphi}{\\sin^2\\varphi}$。两曲面交线的 $\\varphi$ 坐标满足 $\\dfrac{3\\cos\\varphi}{\\sin^2\\varphi}=2$，解得 $\\varphi=\\dfrac{\\pi}{3}$。",
            "任意固定 $\\theta\\in[0,2\\pi)$，$D(\\theta)$ 的边界由 $z$ 轴及两曲线 $\\rho=2$（$0\\le\\varphi\\le\\pi/3$）和 $\\rho=\\dfrac{3\\cos\\varphi}{\\sin^2\\varphi}$（$\\pi/3<\\varphi\\le\\pi/2$）组成。由公式，$I=\\int_0^{2\\pi}d\\theta\\left(\\int_0^{\\pi/3}d\\varphi\\int_0^2\\sin\\varphi\\,d\\rho+\\int_{\\pi/3}^{\\pi/2}d\\varphi\\int_0^{\\frac{3\\cos\\varphi}{\\sin^2\\varphi}}\\sin\\varphi\\,d\\rho\\right)$。",
            "$I=2\\pi\\left(\\int_0^{\\pi/3}2\\sin\\varphi\\,d\\varphi+\\int_{\\pi/3}^{\\pi/2}\\dfrac{3\\cos\\varphi}{\\sin\\varphi}\\,d\\varphi\\right)=2\\pi\\left(1-3\\ln\\dfrac{\\sqrt3}{2}\\right)$。"
          ],
          "answer": "$I=2\\pi\\left(1-3\\ln\\dfrac{\\sqrt3}{2}\\right)$",
          "editorNote": "讲义第 22 页第二个内层积分的上限印作 $\\dfrac{3\\cos\\varphi}{\\sin\\varphi}$，按抛物面方程应为 $\\dfrac{3\\cos\\varphi}{\\sin^2\\varphi}$（积分后得 $\\dfrac{3\\cos\\varphi}{\\sin\\varphi}$），已按正确形式给出。",
          "source": "chap7-3-4.pdf",
          "pages": "第 21–22 页"
        },
        {
          "id": "pe-7-3-14",
          "sectionId": "pk-7-3",
          "label": "例 14",
          "problem": "计算球坐标变换 $x=\\rho\\sin\\varphi\\cos\\theta$，$y=\\rho\\sin\\varphi\\sin\\theta$，$z=\\rho\\cos\\varphi$ 的雅可比行列式。",
          "solution": [
            "$J=\\dfrac{\\mathrm D(x,y,z)}{\\mathrm D(\\rho,\\varphi,\\theta)}=\\begin{vmatrix}\\sin\\varphi\\cos\\theta&\\rho\\cos\\varphi\\cos\\theta&-\\rho\\sin\\varphi\\sin\\theta\\\\\\sin\\varphi\\sin\\theta&\\rho\\cos\\varphi\\sin\\theta&\\rho\\sin\\varphi\\cos\\theta\\\\\\cos\\varphi&-\\rho\\sin\\varphi&0\\end{vmatrix}$。",
            "展开得 $J=\\rho^2\\sin^3\\varphi\\cos^2\\theta+\\rho^2\\sin\\varphi\\cos^2\\varphi\\cos^2\\theta+\\rho^2\\sin\\varphi\\sin^2\\theta=\\rho^2\\sin\\varphi$。",
            "由此可见，前面讲过的球坐标计算三重积分的公式实质上是定理 1.5 的一种特殊情况（上学期的逆函数定理一节已有此例）。"
          ],
          "answer": "$J=\\rho^2\\sin\\varphi$",
          "source": "chap7-3-4.pdf",
          "pages": "第 23 页"
        },
        {
          "id": "pe-7-3-15",
          "sectionId": "pk-7-3",
          "label": "例 15",
          "problem": "计算柱坐标变换 $x=r\\cos\\theta$，$y=r\\sin\\theta$，$z=z$ 的雅可比行列式。",
          "solution": [
            "不难计算得 $\\dfrac{\\mathrm D(x,y,z)}{\\mathrm D(r,\\theta,z)}=r$。因此前面讲过的柱坐标计算三重积分的公式也是定理 1.5 的特例。"
          ],
          "answer": "$\\dfrac{\\mathrm D(x,y,z)}{\\mathrm D(r,\\theta,z)}=r$",
          "source": "chap7-3-4.pdf",
          "pages": "第 23–24 页"
        },
        {
          "id": "pe-7-3-16",
          "sectionId": "pk-7-3",
          "label": "例 16",
          "problem": "求三重积分 $I=\\iiint_{\\Omega}\\left(\\sqrt{1-\\dfrac{x^2}{a^2}-\\dfrac{y^2}{b^2}-\\dfrac{z^2}{c^2}}\\right)^3dV$，其中 $\\Omega:\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}+\\dfrac{z^2}{c^2}\\le1$（$a>0,b>0,c>0$）。",
          "solution": [
            "做广义球坐标变换 $x=a\\rho\\sin\\varphi\\cos\\theta$，$y=b\\rho\\sin\\varphi\\sin\\theta$，$z=c\\rho\\cos\\varphi$，$0\\le\\rho\\le1$，$0\\le\\varphi\\le\\pi$，$0\\le\\theta<2\\pi$（积分限由椭球体图像直接读出）。被积函数化为 $(\\sqrt{1-\\rho^2})^3$。",
            "由定理 1.5，$I=\\int_0^{2\\pi}d\\theta\\int_0^{\\pi}d\\varphi\\int_0^1(\\sqrt{1-\\rho^2})^3\\,abc\\,\\rho^2\\sin\\varphi\\,d\\rho=2\\pi abc\\int_0^{\\pi}\\sin\\varphi\\,d\\varphi\\int_0^1(\\sqrt{1-\\rho^2})^3\\rho^2\\,d\\rho$。",
            "注意到 $\\int_0^{\\pi}\\sin\\varphi\\,d\\varphi=2$，且令 $\\rho=\\sin t$ 得 $\\int_0^1(\\sqrt{1-\\rho^2})^3\\rho^2\\,d\\rho=\\int_0^{\\pi/2}\\cos^4t\\sin^2t\\,dt=\\int_0^{\\pi/2}\\cos^4t(1-\\cos^2t)\\,dt=\\dfrac34\\cdot\\dfrac{\\pi}{4}\\left(1-\\dfrac56\\right)=\\dfrac{\\pi}{32}$。",
            "于是 $I=2\\pi abc\\cdot2\\cdot\\dfrac{\\pi}{32}=\\dfrac{\\pi^2}{8}abc$。"
          ],
          "answer": "$I=\\dfrac{\\pi^2}{8}abc$",
          "source": "chap7-3-4.pdf",
          "pages": "第 24 页"
        },
        {
          "id": "pe-7-3-17",
          "sectionId": "pk-7-3",
          "label": "例 17",
          "problem": "求三重积分 $I=\\iiint_{\\Omega}y^4\\,dV$，其中 $\\Omega$ 由 $x=az^2$、$x=bz^2$（$z>0$，$0<a<b$）、$x=\\alpha y$、$x=\\beta y$（$0<\\alpha<\\beta$）以及 $x=h$（$h>0$）围成。",
          "solution": [
            "由积分区域的特点（与二重积分中的类似例题相仿，这是目前可能唯一不需要作图就能直接算的特殊题型），容易想到变量替换 $u=x$，$v=\\dfrac{x}{z^2}$，$w=\\dfrac{x}{y}$。当 $(x,y,z)\\in\\Omega$ 时 $\\Omega'=\\{(u,v,w)\\mid0\\le u\\le h,\\ a\\le v\\le b,\\ \\alpha\\le w\\le\\beta\\}$。",
            "逆变换为 $x=u$，$y=\\dfrac{u}{w}$，$z=\\sqrt{\\dfrac{u}{v}}$。雅可比行列式 $J=\\dfrac{\\mathrm D(x,y,z)}{\\mathrm D(u,v,w)}=\\begin{vmatrix}1&0&0\\\\w^{-1}&0&-uw^{-2}\\\\\\dfrac12u^{-\\frac12}v^{-\\frac12}&-\\dfrac12u^{\\frac12}v^{-\\frac32}&0\\end{vmatrix}=-\\dfrac12u^{\\frac32}v^{-\\frac32}w^{-2}$。",
            "利用定理 1.5，$I=\\iiint_{\\Omega'}\\left(\\dfrac{u}{w}\\right)^4\\left|-\\dfrac12u^{\\frac32}v^{-\\frac32}w^{-2}\\right|dudvdw=\\dfrac12\\int_0^hdu\\int_a^bdv\\int_{\\alpha}^{\\beta}u^{\\frac{11}{2}}v^{-\\frac32}w^{-6}\\,dw$。",
            "$I=\\dfrac12\\int_0^hu^{\\frac{11}{2}}du\\cdot\\int_a^bv^{-\\frac32}dv\\cdot\\int_{\\alpha}^{\\beta}w^{-6}dw=\\dfrac{2}{65}h^{\\frac{13}{2}}\\left(\\dfrac{1}{\\sqrt b}-\\dfrac{1}{\\sqrt a}\\right)\\left(\\dfrac{1}{\\beta^5}-\\dfrac{1}{\\alpha^5}\\right)$。"
          ],
          "answer": "$I=\\dfrac{2}{65}h^{\\frac{13}{2}}\\left(\\dfrac{1}{\\sqrt b}-\\dfrac{1}{\\sqrt a}\\right)\\left(\\dfrac{1}{\\beta^5}-\\dfrac{1}{\\alpha^5}\\right)$",
          "editorNote": "讲义原稿有三处笔误，已按正确数学写法给出：积分记号 $\\iiint_a$ 的下标应为 $\\Omega$；内层 $dw$ 积分的下限印作 $a$，应为 $\\alpha$；“利用定理 3”应为定理 1.5。",
          "source": "chap7-3-4.pdf",
          "pages": "第 25 页"
        }
      ]
    },
    {
      "id": "pk-7-4",
      "chapterId": "pk-ch7",
      "number": "7.4",
      "title": "重积分的应用",
      "intro": "本节对应讲义“2 重积分的应用”的几何应用部分：被积函数为 $1$ 的二重积分、三重积分分别给出平面区域的面积与空间区域的体积；进一步用二重积分计算曲面的面积——函数曲面 $z=f(x,y)$ 的面积公式为 $\\iint_D\\sqrt{1+f_x^2+f_y^2}\\,d\\sigma$（定理 2.1），参数曲面的面积公式为 $\\iint_{D'}\\sqrt{EG-F^2}\\,dudv$（定理 2.2）。函数表达式是一种特殊的参数表达，定理 2.1 是定理 2.2 的特殊情况，正如上学期函数曲线弧长与参数曲线弧长的关系。",
      "sources": [
        "chap7-3-4.pdf"
      ],
      "cards": [
        {
          "id": "pc-7-4-01",
          "sectionId": "pk-7-4",
          "kind": "formula",
          "title": "用重积分计算面积与体积",
          "brief": "由定义直接看出：$\\iint_D 1\\,d\\sigma$ 的数值恰为平面区域 $D$ 的面积，$\\iiint_\\Omega 1\\,dV$ 的数值恰为空间区域 $\\Omega$ 的体积。因此重积分可以用来计算面积与体积（这一部分没有新东西）。",
          "body": [
            "由二重积分的定义，$\\iint_D 1\\,d\\sigma=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}\\Delta\\sigma_i$ 就是各小区域面积之和的极限，即平面区域 $D$ 的面积；同样道理，$\\iiint_\\Omega 1\\,dV=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}\\Delta V_i$ 就是空间区域 $\\Omega$ 的体积。",
            "讲义脚注提醒：注意，常函数是偶函数！常函数一定是奇函数吗？（请读者想清楚，这关系到被积函数为 $1$ 时能否用对称区域上的奇偶性化简。）"
          ],
          "formulas": [
            "\\iint_D 1\\,d\\sigma=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}\\Delta\\sigma_i=\\text{平面区域 }D\\text{ 的面积}",
            "\\iiint_{\\Omega}1\\,dV=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}\\Delta V_i=\\text{空间区域 }\\Omega\\text{ 的体积}"
          ],
          "exampleIds": [
            "pe-7-4-01",
            "pe-7-4-02"
          ],
          "source": "chap7-3-4.pdf",
          "pages": "第 26 页"
        },
        {
          "id": "pc-7-4-02",
          "sectionId": "pk-7-4",
          "kind": "theorem",
          "title": "定理 2.1：函数曲面的面积",
          "brief": "设曲面 $S$ 的方程为 $z=f(x,y)$，$(x,y)\\in D$，它在 $Oxy$ 平面上的投影为闭区域 $D$，且 $f$ 在 $D$ 上有连续的一阶偏导数，则 $S$ 的面积 $S=\\iint_D\\sqrt{1+f_x^2(x,y)+f_y^2(x,y)}\\,d\\sigma$。",
          "body": [
            "条件：曲面 $S:z=f(x,y)$，$(x,y)\\in D$，投影为闭区域 $D$，函数 $f(x,y)$ 在 $D$ 上有连续的一阶偏导数。于是曲面面积可以用一个二重积分表示，被积函数为 $\\sqrt{1+f_x^2+f_y^2}$。",
            "讲义跳过本定理的证明，感兴趣请看教材；看懂证明需要先自学上学期第六章“曲面论初步”中的“曲面的切平面与法向量”。"
          ],
          "formulas": [
            "S=\\iint_D\\sqrt{1+f_x^2(x,y)+f_y^2(x,y)}\\,d\\sigma"
          ],
          "exampleIds": [
            "pe-7-4-03",
            "pe-7-4-04",
            "pe-7-4-06"
          ],
          "editorNote": "讲义第 28 页定理 2.1 的证明说明中“上学期第六张曲面论初步”的“第六张”应为“第六章”，已按正确写法给出。",
          "source": "chap7-3-4.pdf",
          "pages": "第 28 页"
        },
        {
          "id": "pc-7-4-03",
          "sectionId": "pk-7-4",
          "kind": "theorem",
          "title": "定理 2.2：参数曲面的面积",
          "brief": "设曲面 $S$ 由参数方程 $x=x(u,v),\\ y=y(u,v),\\ z=z(u,v)$，$(u,v)\\in D'$ 给出。令 $E=x_u^2+y_u^2+z_u^2$，$F=x_ux_v+y_uy_v+z_uz_v$，$G=x_v^2+y_v^2+z_v^2$，则 $S$ 的面积 $S=\\iint_{D'}\\sqrt{EG-F^2}\\,dudv$。",
          "body": [
            "空间中更加一般的曲面通常是由参数方程给出的，其面积同样可以用二重积分计算。本定理的证明略过。",
            "令 $E=E(u,v)=x_u^2+y_u^2+z_u^2$，$F=F(u,v)=x_ux_v+y_uy_v+z_uz_v$，$G=G(u,v)=x_v^2+y_v^2+z_v^2$，则面积元素为 $\\sqrt{EG-F^2}\\,du\\,dv$，在参数区域 $D'$ 上积分即得曲面面积。"
          ],
          "formulas": [
            "\\begin{cases}x=x(u,v)\\\\y=y(u,v)\\\\z=z(u,v)\\end{cases}\\quad(u,v)\\in D'",
            "E=x_u^2+y_u^2+z_u^2,\\quad F=x_ux_v+y_uy_v+z_uz_v,\\quad G=x_v^2+y_v^2+z_v^2",
            "S=\\iint_{D'}\\sqrt{EG-F^2}\\,du\\,dv"
          ],
          "exampleIds": [
            "pe-7-4-05",
            "pe-7-4-06"
          ],
          "source": "chap7-3-4.pdf",
          "pages": "第 30 页"
        },
        {
          "id": "pc-7-4-04",
          "sectionId": "pk-7-4",
          "kind": "method",
          "title": "函数表达是特殊的参数表达",
          "brief": "计算函数曲面与参数曲面的面积，就像上学期计算平面上函数曲线与参数曲线的长度一样：函数表达式是一种特殊的参数表达。取 $x=u,\\ y=v,\\ z=f(u,v)$ 即得 $\\sqrt{EG-F^2}=\\sqrt{1+f_u^2+f_v^2}$，故定理 2.1 是定理 2.2 的特殊情况（例 2.6）。",
          "body": [
            "讲义注：计算函数曲面的面积和参数曲面的面积，就像上学期学习的计算平面上函数曲线的长度和参数曲线的长度一样。尤其是，函数表达式是一种特殊的参数表达。",
            "对函数曲面取参数表示 $x=u,\\ y=v,\\ z=f(u,v)$，$(u,v)\\in D'$，则 $E=1+f_u^2$，$F=f_uf_v$，$G=1+f_v^2$，从而 $EG-F^2=1+f_u^2+f_v^2$，参数曲面面积公式立即退化为函数曲面面积公式（详见例 2.6）。"
          ],
          "formulas": [
            "\\sqrt{EG-F^2}=\\sqrt{1+f_u^2+f_v^2}"
          ],
          "exampleIds": [
            "pe-7-4-06"
          ],
          "source": "chap7-3-4.pdf",
          "pages": "第 30–31 页"
        }
      ],
      "examples": [
        {
          "id": "pe-7-4-01",
          "sectionId": "pk-7-4",
          "label": "例 2.1",
          "problem": "求由心脏线 $r=a(1+\\cos\\theta)$（$a>0$，$0\\le\\theta\\le2\\pi$）所围区域的面积。",
          "solution": [
            "记 $D$ 为心脏线所围区域（讲义图 7.53：心脏线关于 $x$ 轴对称，与 $x$ 轴正向交于 $2a$ 处），则所求面积 $S=\\iint_D d\\sigma$。再记 $D=D_{\\text{上}}\\cup D_{\\text{下}}$，其中 $D_{\\text{上}},D_{\\text{下}}$ 分别为 $D$ 位于 $x$ 轴上方、下方的部分。",
            "利用 $D$ 的对称性，$S=2\\iint_{D_{\\text{上}}}d\\sigma=2\\int_0^{\\pi}d\\theta\\int_0^{a(1+\\cos\\theta)}r\\,dr=\\int_0^{\\pi}a^2(1+\\cos\\theta)^2\\,d\\theta$。",
            "展开并用半角公式：$S=a^2\\int_0^{\\pi}(1+2\\cos\\theta+\\cos^2\\theta)\\,d\\theta=a^2\\int_0^{\\pi}\\left(1+2\\cos\\theta+\\dfrac{1+\\cos2\\theta}{2}\\right)d\\theta=\\dfrac{3\\pi a^2}{2}$。"
          ],
          "answer": "$S=\\dfrac{3\\pi a^2}{2}$",
          "source": "chap7-3-4.pdf",
          "pages": "第 26–27 页"
        },
        {
          "id": "pe-7-4-02",
          "sectionId": "pk-7-4",
          "label": "例 2.2",
          "problem": "求两曲面 $z=x^2+3y^2$ 与 $z=8-x^2-y^2$ 所围区域的体积。",
          "solution": [
            "所求体积可表为 $V=\\iiint_{\\Omega}dV$，其中 $\\Omega$ 由曲面 $z=x^2+3y^2$ 与 $z=8-x^2-y^2$ 所围（讲义图 7.54：开口向上的椭圆抛物面与开口向下的抛物面围成的立体）。$\\Omega$ 在 $Oxy$ 平面上的投影区域 $D$ 的边界方程为 $x^2+3y^2=8-x^2-y^2$，即 $\\dfrac{x^2}{4}+\\dfrac{y^2}{2}=1$，这是 $Oxy$ 平面上的一个椭圆周。",
            "于是 $V=\\iint_D dx\\,dy\\int_{x^2+3y^2}^{8-x^2-y^2}dz=2\\iint_D(4-x^2-2y^2)\\,dx\\,dy$。",
            "注意积分区域及被积函数的对称性，并做广义极坐标变换 $x=2r\\cos\\varphi$，$y=\\sqrt2\\,r\\sin\\varphi$（$0\\le\\varphi<2\\pi$，$0\\le r\\le1$），这时 $|J|=2\\sqrt2\\,r$。",
            "则 $V=16\\sqrt2\\int_0^{\\pi/2}d\\varphi\\int_0^1 4r(1-r^2)\\,dr=8\\sqrt2\\,\\pi$。"
          ],
          "answer": "$V=8\\sqrt2\\,\\pi$",
          "source": "chap7-3-4.pdf",
          "pages": "第 27 页"
        },
        {
          "id": "pe-7-4-03",
          "sectionId": "pk-7-4",
          "label": "例 2.3",
          "problem": "求球面 $x^2+y^2+z^2=R^2$（$R>0$）的面积。",
          "solution": [
            "根据对称性，只须计算球面在第一卦限的部分即可。第一卦限部分的球面由函数 $f(x,y)=\\sqrt{R^2-x^2-y^2}$，$(x,y)\\in D$ 表示，其中 $D=\\{(x,y)\\mid x^2+y^2\\le R^2,\\ x\\ge0,\\ y\\ge0\\}$。",
            "计算偏导数：$f_x(x,y)=\\dfrac{-x}{\\sqrt{R^2-x^2-y^2}}$，$f_y(x,y)=\\dfrac{-y}{\\sqrt{R^2-x^2-y^2}}$，从而 $\\sqrt{1+f_x^2(x,y)+f_y^2(x,y)}=\\dfrac{R}{\\sqrt{R^2-x^2-y^2}}$。",
            "利用曲面面积公式（定理 2.1）并用极坐标，球面面积 $S=8\\iint_D\\dfrac{R}{\\sqrt{R^2-x^2-y^2}}\\,dx\\,dy=8R\\int_0^R dr\\int_0^{\\pi/2}\\dfrac{1}{\\sqrt{R^2-r^2}}\\,r\\,d\\theta=4\\pi R\\int_0^R\\dfrac{r}{\\sqrt{R^2-r^2}}\\,dr$。",
            "$S=4\\pi R\\cdot\\left(-\\sqrt{R^2-r^2}\\right)\\Big|_{r=0}^{R}=4\\pi R^2$。"
          ],
          "answer": "$S=4\\pi R^2$",
          "source": "chap7-3-4.pdf",
          "pages": "第 28 页"
        },
        {
          "id": "pe-7-4-04",
          "sectionId": "pk-7-4",
          "label": "例 2.4",
          "problem": "求圆柱面 $x^2+z^2=R^2$（$R>0$）被圆柱面 $x^2+y^2=R^2$ 所割部分的面积。",
          "solution": [
            "由对称性知，所求曲面面积是位于第一卦限中的曲面 $S_1$ 的面积的 $8$ 倍（讲义脚注：不是 $16$ 倍，请仔细读题目——只算圆柱面 $x^2+z^2=R^2$ 被割下的部分，不含另一圆柱面。讲义图 7.56：两圆柱面垂直相交，第一卦限内的交叠部分曲面用阴影标出，并标注“不包括这里”）。",
            "$S_1$ 在 $Oxy$ 平面上的投影区域 $D=\\{(x,y)\\mid x^2+y^2\\le R^2,\\ x\\ge0,\\ y\\ge0\\}$，$S_1$ 的函数表达式为 $z=z(x,y)=\\sqrt{R^2-x^2}$（$0\\le x\\le R$）。",
            "计算偏导数：$z_x=\\dfrac{-x}{\\sqrt{R^2-x^2}}$，$z_y=0$，从而 $\\sqrt{1+z_x^2+z_y^2}=\\dfrac{R}{\\sqrt{R^2-x^2}}$。",
            "于是所求曲面面积 $S=8\\iint_D\\sqrt{1+z_x^2+z_y^2}\\,d\\sigma=8\\int_0^R dx\\int_0^{\\sqrt{R^2-x^2}}\\dfrac{R}{\\sqrt{R^2-x^2}}\\,dy=8\\int_0^R R\\,dx=8R^2$。"
          ],
          "answer": "$S=8R^2$",
          "source": "chap7-3-4.pdf",
          "pages": "第 28–29 页"
        },
        {
          "id": "pe-7-4-05",
          "sectionId": "pk-7-4",
          "label": "例 2.5",
          "problem": "求螺旋曲面 $x=r\\cos\\theta$，$y=r\\sin\\theta$，$z=h\\theta$（$0\\le r\\le a$，$0\\le\\theta<2\\pi$）的面积。",
          "solution": [
            "由已知条件得 $x_r=\\cos\\theta$，$x_\\theta=-r\\sin\\theta$，$y_r=\\sin\\theta$，$y_\\theta=r\\cos\\theta$，$z_r=0$，$z_\\theta=h$。",
            "由此进一步计算得到 $E=1$，$F=0$，$G=r^2+h^2$，于是面积元素 $dS=\\sqrt{r^2+h^2}\\,dr\\,d\\theta$。",
            "从而 $S=\\int_0^{2\\pi}d\\theta\\int_0^a\\sqrt{r^2+h^2}\\,dr=\\pi\\left[a\\sqrt{a^2+h^2}+h^2\\ln\\left(\\dfrac{a+\\sqrt{a^2+h^2}}{h}\\right)\\right]$。"
          ],
          "answer": "$S=\\pi\\left[a\\sqrt{a^2+h^2}+h^2\\ln\\left(\\dfrac{a+\\sqrt{a^2+h^2}}{h}\\right)\\right]$",
          "source": "chap7-3-4.pdf",
          "pages": "第 30 页"
        },
        {
          "id": "pe-7-4-06",
          "sectionId": "pk-7-4",
          "label": "例 2.6",
          "problem": "证明：定理 2.1（函数曲面的面积公式）是定理 2.2（参数曲面的面积公式）的特殊情况。",
          "solution": [
            "设空间曲面 $S$ 由参数方程 $x=u$，$y=v$，$z=f(u,v)$，$(u,v)\\in D'$ 给出。首先计算各个偏导数：$x_u=1$，$x_v=0$；$y_u=0$，$y_v=1$；$z_u=\\dfrac{\\partial f}{\\partial u}=f_u$，$z_v=\\dfrac{\\partial f}{\\partial v}=f_v$。",
            "接下来计算 $E,F,G$：$E=x_u^2+y_u^2+z_u^2=1+f_u^2$；$F=x_ux_v+y_uy_v+z_uz_v=f_uf_v$；$G=x_v^2+y_v^2+z_v^2=1+f_v^2$。",
            "然后计算 $EG-F^2$：$EG=(1+f_u^2)(1+f_v^2)=1+f_u^2+f_v^2+f_u^2f_v^2$，$F^2=f_u^2f_v^2$，故 $EG-F^2=1+f_u^2+f_v^2$。",
            "因此曲面的面积元素为 $\\sqrt{EG-F^2}=\\sqrt{1+f_u^2+f_v^2}$，曲面 $S$ 的面积为 $S=\\iint_{D'}\\sqrt{1+\\left(\\dfrac{\\partial f}{\\partial u}\\right)^2+\\left(\\dfrac{\\partial f}{\\partial v}\\right)^2}\\,du\\,dv$，这正是定理 2.1 的函数曲面面积公式。"
          ],
          "answer": "$S=\\iint_{D'}\\sqrt{1+f_u^2+f_v^2}\\,du\\,dv$，即定理 2.1 的公式",
          "source": "chap7-3-4.pdf",
          "pages": "第 30–31 页"
        }
      ]
    }
  ]
}
