import type { CourseChapter } from '../types'

export const ch9: CourseChapter = {
  "id": "dut-ch9",
  "number": 9,
  "title": "重积分与曲线曲面积分",
  "subtitle": "把定积分的“分割、近似、求和、取极限”推广到平面区域、空间区域、曲线与曲面上，掌握重积分和两类曲线积分、两类曲面积分的概念与计算，以及联系它们的格林公式、高斯公式与斯托克斯公式",
  "sections": [
    {
      "id": "dut-9-1",
      "chapterId": "dut-ch9",
      "number": "9.1",
      "title": "二重积分的概念",
      "intro": "从曲顶柱体的体积与平面薄片的质量出发，用“分割、近似、求和、取极限”的方法引入二重积分，掌握二重积分的定义、记号中各部分的名称及其几何意义。",
      "sources": [
        "高等数学（下）课件-第9章.pptx"
      ],
      "cards": [
        {
          "id": "c2-9-01",
          "sectionId": "dut-9-1",
          "kind": "definition",
          "title": "曲顶柱体",
          "brief": "以 xOy 面上有界闭区域 D 为底、以曲面 z=f(x,y) 为顶、侧面为母线平行于 z 轴的柱面所围的立体称为曲顶柱体。",
          "body": [
            "平顶柱体的体积 $=$ 底面积 $\\times$ 高，特点是“平顶”。",
            "设空间中有一立体区域，它的底是 $xOy$ 坐标面上的有界闭区域 $D$，它的侧面是以 $D$ 的边界曲线为准线、母线平行于 $z$ 轴的柱面，它的顶是非负连续函数 $z=f(x,y)$（$(x,y)\\in D$）所对应的空间曲面，称该立体区域为以 $D$ 为底、以 $z=f(x,y)$ 为顶的曲顶柱体。",
            "曲顶柱体的特点是“曲顶”，其体积不能直接用底面积乘高来计算。"
          ],
          "formulas": [
            "z=f(x,y),\\quad (x,y)\\in D"
          ],
          "exampleIds": [
            "e2-9-02"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 5 页、8"
        },
        {
          "id": "c2-9-02",
          "sectionId": "dut-9-1",
          "kind": "method",
          "title": "曲顶柱体体积的求法：分割、近似、求和、取极限",
          "brief": "仿照求曲边梯形面积的四步法，把曲顶柱体分成小柱体，用平顶小柱体近似替代，求和后取直径最大值趋于零的极限。",
          "body": [
            "回顾求曲边梯形面积的步骤：分割 $A=\\sum_{i=1}^{n}\\Delta A_i$；近似 $\\Delta A_i\\approx f(\\xi_i)\\Delta x_i$；求和 $A\\approx\\sum_{i=1}^{n}f(\\xi_i)\\Delta x_i$；取极限 $A=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}f(\\xi_i)\\Delta x_i=\\int_a^b f(x)dx$。",
            "求曲顶柱体的体积同样采用“分割、近似、求和、取极限”的方法。分割：$V=\\sum_{i=1}^{n}\\Delta V_i$，即把底面 $D$ 任意分成 $n$ 个小闭区域 $\\Delta\\sigma_k$。",
            "近似：小柱体很小时顶面高度变化不大，$\\Delta V_k\\approx f(\\xi_k,\\eta_k)\\Delta\\sigma_k$，其中 $(\\xi_k,\\eta_k)$ 是 $\\Delta\\sigma_k$ 内任一点。",
            "求和：$V\\approx\\sum_{k=1}^{n}f(\\xi_k,\\eta_k)\\Delta\\sigma_k$。",
            "取极限：令 $\\lambda=\\max_{1\\leqslant k\\leqslant n}\\{\\lambda(\\Delta\\sigma_k)\\}$ 为各小闭区域直径的最大值，则 $V=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}f(\\xi_i,\\eta_i)\\Delta\\sigma_i$。"
          ],
          "formulas": [
            "V=\\sum_{i=1}^{n}\\Delta V_i",
            "\\Delta V_k\\approx f(\\xi_k,\\eta_k)\\Delta\\sigma_k",
            "V\\approx\\sum_{k=1}^{n}f(\\xi_k,\\eta_k)\\Delta\\sigma_k",
            "V=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}f(\\xi_i,\\eta_i)\\Delta\\sigma_i,\\quad \\lambda=\\max_{1\\leqslant k\\leqslant n}\\{\\lambda(\\Delta\\sigma_k)\\}"
          ],
          "exampleIds": [
            "e2-9-01"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 6–7 页、9"
        },
        {
          "id": "c2-9-03",
          "sectionId": "dut-9-1",
          "kind": "definition",
          "title": "二重积分的定义",
          "brief": "把有界闭区域 D 任意分成 n 个小闭区域，作和式 Σf(ξᵢ,ηᵢ)Δσᵢ，当各小区域直径的最大值 λ→0 时若极限存在，则称此极限为 f(x,y) 在 D 上的二重积分。",
          "body": [
            "设 $f(x,y)$ 是有界闭区域 $D$ 上的有界函数，将闭区域 $D$ 任意分成 $n$ 个小闭区域 $\\Delta\\sigma_1,\\Delta\\sigma_2,\\cdots,\\Delta\\sigma_n$，其中 $\\Delta\\sigma_i$ 表示第 $i$ 个小闭区域，也表示它的面积。",
            "在每个 $\\Delta\\sigma_i$ 上任取一点 $(\\xi_i,\\eta_i)$，作乘积 $f(\\xi_i,\\eta_i)\\Delta\\sigma_i$（$i=1,2,\\cdots,n$），并作和 $\\sum_{i=1}^{n}f(\\xi_i,\\eta_i)\\Delta\\sigma_i$。",
            "如果当各小闭区域的直径中的最大值 $\\lambda$ 趋近于零时，这和式的极限存在，则称此极限为函数 $f(x,y)$ 在闭区域 $D$ 上的二重积分，记为 $\\iint_D f(x,y)d\\sigma$。"
          ],
          "formulas": [
            "\\iint_D f(x,y)d\\sigma=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}f(\\xi_i,\\eta_i)\\Delta\\sigma_i"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 11–12 页"
        },
        {
          "id": "c2-9-04",
          "sectionId": "dut-9-1",
          "kind": "definition",
          "title": "二重积分记号中各部分的名称",
          "brief": "∬D 为积分区域，f(x,y) 为被积函数，dσ 为积分变量（面积元素），f(x,y)dσ 为被积表达式，和式为积分和。",
          "body": [
            "在记号 $\\iint_D f(x,y)d\\sigma$ 中：$\\iint_D$ 对应积分区域 $D$；$f(x,y)$ 称为被积函数；$d\\sigma$ 称为积分变量；$f(x,y)d\\sigma$ 称为被积表达式。",
            "和式 $\\sum_{i=1}^{n}f(\\xi_i,\\eta_i)\\Delta\\sigma_i$ 称为积分和；$\\Delta\\sigma_i$ 称为面积元素。"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 12 页"
        },
        {
          "id": "c2-9-05",
          "sectionId": "dut-9-1",
          "kind": "definition",
          "title": "二重积分的几点注意与几何意义",
          "brief": "极限与分法及点的取法无关，只与函数和积分区域有关；几何上，∬D f dσ 表示以 D 为底、曲面 z=f(x,y)（f≥0）为顶的曲顶柱体的体积。",
          "body": [
            "（1）有界闭区域 $D$ 的划分及区域内的点 $(\\xi_i,\\eta_i)$ 的取法是任意的。",
            "（2）极限 $\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}f(\\xi_i,\\eta_i)\\Delta\\sigma_i$ 与 $D$ 的分法和点 $(\\xi_i,\\eta_i)$ 的取法是无关的，而与函数与积分区域有关。",
            "（3）在几何上，$\\iint_D f(x,y)d\\sigma$ 表示以区域 $D$ 为底、以曲面 $f(x,y)$（$f(x,y)\\geqslant0$）为顶的曲顶柱体的体积。"
          ],
          "formulas": [
            "\\iint_D f(x,y)d\\sigma=V\\ (f(x,y)\\geqslant0)"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 13 页"
        },
        {
          "id": "c2-9-06",
          "sectionId": "dut-9-1",
          "kind": "formula",
          "title": "性质 1–3：线性性与区域可加性",
          "brief": "常数因子可提出；和差的积分等于积分的和差；区域 D 分成 D₁、D₂ 时积分具有可加性。",
          "body": [
            "性质 1：当 $k$ 为常数时，$\\iint_D kf(x,y)d\\sigma=k\\iint_D f(x,y)d\\sigma$。",
            "性质 2：$\\iint_D[f(x,y)\\pm g(x,y)]d\\sigma=\\iint_D f(x,y)d\\sigma\\pm\\iint_D g(x,y)d\\sigma$。",
            "性质 3（对区域具有可加性）：若 $D=D_1+D_2$，则 $\\iint_D f(x,y)d\\sigma=\\iint_{D_1}f(x,y)d\\sigma+\\iint_{D_2}f(x,y)d\\sigma$。"
          ],
          "formulas": [
            "\\iint_D kf(x,y)d\\sigma=k\\iint_D f(x,y)d\\sigma",
            "\\iint_D [f(x,y)\\pm g(x,y)]d\\sigma=\\iint_D f(x,y)d\\sigma\\pm\\iint_D g(x,y)d\\sigma",
            "\\iint_D f(x,y)d\\sigma=\\iint_{D_1} f(x,y)d\\sigma+\\iint_{D_2} f(x,y)d\\sigma\\ (D=D_1+D_2)"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 16 页"
        },
        {
          "id": "c2-9-07",
          "sectionId": "dut-9-1",
          "kind": "formula",
          "title": "性质 4–5：面积公式与保序性",
          "brief": "∬D dσ 等于 D 的面积；在 D 上 f≤g 则积分也保持同样次序，且有 |∬f|≤∬|f|。",
          "body": [
            "性质 4：若 $\\sigma$ 为 $D$ 的面积，则 $\\sigma=\\iint_D 1\\cdot d\\sigma=\\iint_D d\\sigma$。",
            "性质 5（保序性）：若在 $D$ 上 $f(x,y)\\leqslant g(x,y)$，则有 $\\iint_D f(x,y)d\\sigma\\leqslant\\iint_D g(x,y)d\\sigma$。",
            "特殊地，$\\left|\\iint_D f(x,y)d\\sigma\\right|\\leqslant\\iint_D|f(x,y)|d\\sigma$。"
          ],
          "formulas": [
            "\\sigma=\\iint_D d\\sigma",
            "f(x,y)\\leqslant g(x,y)\\Rightarrow\\iint_D f(x,y)d\\sigma\\leqslant\\iint_D g(x,y)d\\sigma",
            "\\left|\\iint_D f(x,y)d\\sigma\\right|\\leqslant\\iint_D |f(x,y)|d\\sigma"
          ],
          "exampleIds": [
            "e2-9-03",
            "e2-9-04"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 17 页"
        },
        {
          "id": "c2-9-08",
          "sectionId": "dut-9-1",
          "kind": "theorem",
          "title": "性质 6：二重积分估值不等式",
          "brief": "设 M、m 分别是 f(x,y) 在闭区域 D 上的最大值和最小值，σ 为 D 的面积，则 mσ≤∬D f dσ≤Mσ。",
          "body": [
            "设 $M$、$m$ 分别是 $f(x,y)$ 在闭区域 $D$ 上的最大值和最小值，$\\sigma$ 为 $D$ 的面积，则",
            "$m\\sigma\\leqslant\\iint_D f(x,y)d\\sigma\\leqslant M\\sigma$，称为二重积分估值不等式。"
          ],
          "formulas": [
            "m\\sigma\\leqslant\\iint_D f(x,y)d\\sigma\\leqslant M\\sigma"
          ],
          "exampleIds": [
            "e2-9-05"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 18 页"
        },
        {
          "id": "c2-9-09",
          "sectionId": "dut-9-1",
          "kind": "theorem",
          "title": "性质 7：二重积分中值定理",
          "brief": "f(x,y) 在闭区域 D 上连续，则 D 上至少存在一点 (ξ,η) 使 ∬D f dσ=f(ξ,η)·σ。",
          "body": [
            "设函数 $f(x,y)$ 在闭区域 $D$ 上连续，$\\sigma$ 为 $D$ 的面积，则在 $D$ 上至少存在一点 $(\\xi,\\eta)$ 使得 $\\iint_D f(x,y)d\\sigma=f(\\xi,\\eta)\\cdot\\sigma$，称为二重积分中值定理。"
          ],
          "formulas": [
            "\\iint_D f(x,y)d\\sigma=f(\\xi,\\eta)\\cdot\\sigma"
          ],
          "exampleIds": [
            "e2-9-06"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 18 页"
        }
      ],
      "examples": [
        {
          "id": "e2-9-01",
          "sectionId": "dut-9-1",
          "label": "例 1",
          "problem": "设有一平面薄片，占有 $xOy$ 面上的闭区域 $D$，在点 $(x,y)$ 处的面密度为 $\\rho(x,y)$，假定 $\\rho(x,y)$ 在 $D$ 上连续，求平面薄片的质量。",
          "solution": [
            "分割：$M=\\sum_{i=1}^{n}\\Delta M_i$。",
            "近似：$\\Delta M_i\\approx\\rho(\\xi_i,\\eta_i)\\Delta\\sigma_i$。",
            "求和：$M\\approx\\sum_{i=1}^{n}\\rho(\\xi_i,\\eta_i)\\Delta\\sigma_i$。",
            "取极限：$M=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}\\rho(\\xi_i,\\eta_i)\\Delta\\sigma_i$。"
          ],
          "answer": "$M=\\iint_D\\rho(x,y)d\\sigma$，即薄片质量是面密度的二重积分。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 10 页"
        },
        {
          "id": "e2-9-02",
          "sectionId": "dut-9-1",
          "label": "例 2",
          "problem": "用二重积分表示上半椭球 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1$（$z\\geqslant0$）的体积，其中 $a,b,c$ 为正的常数。",
          "solution": [
            "由上半椭球方程及 $z\\geqslant0$ 解出 $0\\leqslant z\\leqslant c\\sqrt{1-\\frac{x^2}{a^2}-\\frac{y^2}{b^2}}$。",
            "积分区域 $D$ 为椭圆 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}\\leqslant1$，因此体积 $V$ 可表示为 $\\iint_D c\\sqrt{1-\\frac{x^2}{a^2}-\\frac{y^2}{b^2}}d\\sigma$。"
          ],
          "answer": "$V=\\iint_D c\\sqrt{1-\\frac{x^2}{a^2}-\\frac{y^2}{b^2}}d\\sigma$，其中 $D$ 为椭圆 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}\\leqslant1$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 14 页"
        },
        {
          "id": "e2-9-03",
          "sectionId": "dut-9-1",
          "label": "例 1",
          "problem": "比较二重积分 $\\iint_D (x+y)^2 d\\sigma$ 与 $\\iint_D (x+y)^3 d\\sigma$ 的大小，其中 $D=\\{(x,y)\\mid 1\\leqslant x\\leqslant2,\\ 0\\leqslant y\\leqslant1\\}$。",
          "solution": [
            "因为在 $D$ 上，$x+y\\geqslant1$，所以 $(x+y)^2\\leqslant(x+y)^3$。",
            "由二重积分的保序性有，$\\iint_D (x+y)^2 d\\sigma\\leqslant\\iint_D (x+y)^3 d\\sigma$。"
          ],
          "answer": "$\\iint_D (x+y)^2 d\\sigma\\leqslant\\iint_D (x+y)^3 d\\sigma$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 19 页"
        },
        {
          "id": "e2-9-04",
          "sectionId": "dut-9-1",
          "label": "例 2",
          "problem": "比较二重积分 $\\iint_D \\ln(x+y)d\\sigma$ 与 $\\iint_D [\\ln(x+y)]^2 d\\sigma$ 的大小，其中 $D$ 是三角形闭区域，三顶点各为 $(1,0)$、$(1,1)$、$(2,0)$。",
          "solution": [
            "三角形斜边方程为 $x+y=2$，在 $D$ 内有 $1\\leqslant x+y\\leqslant2<e$。",
            "故 $\\ln(x+y)<1$，从而 $\\ln(x+y)>[\\ln(x+y)]^2$（当 $0<\\ln(x+y)<1$ 时）。",
            "因此 $\\iint_D \\ln(x+y)d\\sigma>\\iint_D [\\ln(x+y)]^2 d\\sigma$。"
          ],
          "answer": "$\\iint_D \\ln(x+y)d\\sigma>\\iint_D [\\ln(x+y)]^2 d\\sigma$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 20 页"
        },
        {
          "id": "e2-9-05",
          "sectionId": "dut-9-1",
          "label": "例 3",
          "problem": "估计积分 $\\iint_D (x+y+1)d\\sigma$ 的大小，其中 $D=\\{(x,y)\\mid 0\\leqslant x\\leqslant1,\\ 0\\leqslant y\\leqslant2\\}$。",
          "solution": [
            "对函数 $f(x,y)=x+y+1$，因 $f_x=1$，$f_y=1$，故 $f(x,y)$ 在 $D$ 的内部无极值点存在，从而 $f(x,y)$ 的最值只能在边界上取得。",
            "显然 $\\max f(x,y)=4$，$\\min f(x,y)=1$，且 $D$ 的面积 $S_D=2$。",
            "由估值不等式，有 $2\\leqslant\\iint_D (x+y+1)d\\sigma\\leqslant8$。"
          ],
          "answer": "$2\\leqslant\\iint_D (x+y+1)d\\sigma\\leqslant8$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 21 页"
        },
        {
          "id": "e2-9-06",
          "sectionId": "dut-9-1",
          "label": "例 4",
          "problem": "设 $f(x,y)$ 在有界闭区域 $D$ 上连续，$(x_0,y_0)$ 是 $D$ 的内点，$D_r$ 是以 $(x_0,y_0)$ 为圆心、半径为 $r$ 的闭圆盘，试求 $\\lim_{r\\to0^+}\\frac{1}{\\pi r^2}\\iint_{D_r} f(x,y)d\\sigma$。",
          "solution": [
            "由于 $(x_0,y_0)$ 是 $D$ 的内点，故对于充分小的 $r$，有 $D_r\\subset D$。又 $f(x,y)$ 在 $D$ 上连续，因而 $f(x,y)$ 在 $D_r$ 上连续。",
            "由二重积分中值定理得，存在 $(\\xi,\\eta)\\in D_r$ 使得 $\\iint_{D_r} f(x,y)d\\sigma=f(\\xi,\\eta)\\cdot S_{D_r}=f(\\xi,\\eta)\\pi r^2$。",
            "又因为当 $r\\to0^+$ 时，$(\\xi,\\eta)\\to(x_0,y_0)$，且 $f(x,y)$ 在点 $(x_0,y_0)$ 处连续，所以",
            "$\\lim_{r\\to0^+}\\frac{1}{\\pi r^2}\\iint_{D_r} f(x,y)dxdy=\\lim_{r\\to0^+}f(\\xi,\\eta)=\\lim_{(\\xi,\\eta)\\to(x_0,y_0)}f(\\xi,\\eta)=f(x_0,y_0)$。"
          ],
          "answer": "极限为 $f(x_0,y_0)$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 22 页"
        }
      ]
    },
    {
      "id": "dut-9-2",
      "chapterId": "dut-ch9",
      "number": "9.2",
      "title": "直角坐标系下二重积分的计算",
      "intro": "在直角坐标系下用平行于坐标轴的直线网划分区域得到面积元素 dσ=dxdy，再把二重积分化为先对 y 后对 x 或先对 x 后对 y 的二次积分，关键是根据 X 型、Y 型区域正确确定积分限。",
      "sources": [
        "高等数学（下）课件-第9章.pptx"
      ],
      "cards": [
        {
          "id": "c2-9-10",
          "sectionId": "dut-9-2",
          "kind": "formula",
          "title": "直角坐标系下的面积元素",
          "brief": "用平行于坐标轴的直线网划分区域 D，面积元素 dσ=dxdy，二重积分可记为 ∬D f(x,y)dxdy。",
          "body": [
            "由二重积分的定义 $\\iint_D f(x,y)d\\sigma=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}f(\\xi_i,\\eta_i)\\Delta\\sigma_i$，在直角坐标系下用平行于坐标轴的直线网来划分区域 $D$，则每个小闭区域为矩形，面积元素为 $d\\sigma=dxdy$。",
            "故二重积分可写为 $\\iint_D f(x,y)d\\sigma=\\iint_D f(x,y)dxdy$。"
          ],
          "formulas": [
            "d\\sigma=dxdy",
            "\\iint_D f(x,y)d\\sigma=\\iint_D f(x,y)dxdy"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 25 页"
        },
        {
          "id": "c2-9-11",
          "sectionId": "dut-9-2",
          "kind": "formula",
          "title": "矩形区域上二重积分的计算",
          "brief": "D=[a,b]×[c,d] 时，∬D f dxdy=∫ₐᵇdx∫ᶜᵈ f(x,y)dy，称为先对 y 后对 x 的二次积分。",
          "body": [
            "在区间 $[a,b]$ 上任意选定一点 $x_0$，作垂直于 $x$ 轴的平面 $x=x_0$，此平面截曲顶柱体所得截面是一个以 $[c,d]$ 为底、以曲线 $z=f(x_0,y)$ 为曲边的曲边梯形，其面积 $S(x_0)=\\int_c^d f(x_0,y)dy$。",
            "对于区间 $[a,b]$ 上的任何一点 $x$，对应的截面面积为 $S(x)=\\int_c^d f(x,y)dy$，故曲顶柱体的体积 $V=\\int_a^b S(x)dx=\\int_a^b\\left[\\int_c^d f(x,y)dy\\right]dx=\\int_a^b dx\\int_c^d f(x,y)dy$。",
            "式右端称为先对 $y$ 后对 $x$ 的二次积分。这个公式表明，矩形区域上的二重积分可以转化为先对 $y$ 后对 $x$ 的二次积分来计算。"
          ],
          "formulas": [
            "S(x)=\\int_c^d f(x,y)dy",
            "\\iint_D f(x,y)dxdy=\\int_a^b dx\\int_c^d f(x,y)dy"
          ],
          "exampleIds": [
            "e2-9-07",
            "e2-9-08"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 26–27 页"
        },
        {
          "id": "c2-9-12",
          "sectionId": "dut-9-2",
          "kind": "definition",
          "title": "X 型区域与 Y 型区域",
          "brief": "X 型：a≤x≤b，φ₁(x)≤y≤φ₂(x)，平行于 y 轴的直线与边界至多交于两点；Y 型：c≤y≤d，ψ₁(y)≤x≤ψ₂(y)，平行于 x 轴的直线与边界至多交于两点。",
          "body": [
            "如果积分区域为 $a\\leqslant x\\leqslant b$，$\\varphi_1(x)\\leqslant y\\leqslant\\varphi_2(x)$，称为 X 型区域，其中函数 $\\varphi_1(x)$、$\\varphi_2(x)$ 在区间 $[a,b]$ 上连续。",
            "如果积分区域为 $c\\leqslant y\\leqslant d$，$\\psi_1(y)\\leqslant x\\leqslant\\psi_2(y)$，称为 Y 型区域，其中函数 $\\psi_1(y)$、$\\psi_2(y)$ 在区间 $[c,d]$ 上连续。",
            "X 型区域的特点：穿过区域且平行于 $y$ 轴的直线与区域边界相交不多于两个交点；Y 型区域的特点：穿过区域且平行于 $x$ 轴的直线与区域边界相交不多于两个交点。"
          ],
          "formulas": [
            "D=\\{(x,y)\\mid a\\leqslant x\\leqslant b,\\ \\varphi_1(x)\\leqslant y\\leqslant\\varphi_2(x)\\}",
            "D=\\{(x,y)\\mid c\\leqslant y\\leqslant d,\\ \\psi_1(y)\\leqslant x\\leqslant\\psi_2(y)\\}"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 30–32 页"
        },
        {
          "id": "c2-9-13",
          "sectionId": "dut-9-2",
          "kind": "method",
          "title": "区域的分割与积分限的确定",
          "brief": "既不是 X 型也不是 Y 型的区域需分割成几块分别积分；把区域写成 X 型时要把边界曲线写成 y 是 x 的函数并注意上下位置，用平行于 y 轴的直线穿线确定下限与上限。",
          "body": [
            "若区域既不满足 X 型也不满足 Y 型的特点，则必须分割，在分割后的各个区域上分别使用积分公式，例如 $\\iint_D=\\iint_{D_1}+\\iint_{D_2}+\\iint_{D_3}$。",
            "把区域写成 X 型表达式时，一定注意把边界曲线写成 $y$ 是 $x$ 的函数，同时注意边界曲线所在的上下位置。",
            "确定积分限的方法：在区间 $[a,b]$ 上任意取定一点 $x$，并过此点作一条平行于 $y$ 轴的直线，顺着 $y$ 轴正向的方向看去，直线与边界曲线的第一个交点的纵坐标 $\\varphi_1(x)$ 就是积分的下限，第二个交点的纵坐标 $\\varphi_2(x)$ 是积分的上限；关于 $y$ 的积分结果是 $x$ 的函数，再对 $x$ 在 $[a,b]$ 上作定积分即可。"
          ],
          "formulas": [
            "\\iint_D f(x,y)dxdy=\\iint_{D_1} f(x,y)dxdy+\\iint_{D_2} f(x,y)dxdy+\\iint_{D_3} f(x,y)dxdy"
          ],
          "tips": [
            "公式对 $f(x,y)\\leqslant0$ 的情形也成立。"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 32–33 页、35"
        },
        {
          "id": "c2-9-14",
          "sectionId": "dut-9-2",
          "kind": "theorem",
          "title": "定理 1：X 型区域上的二次积分公式",
          "brief": "D 为 X 型区域且 f 在 D 上连续时，∬D f dxdy=∫ₐᵇdx∫_{φ₁(x)}^{φ₂(x)} f(x,y)dy。",
          "body": [
            "设有界闭区域 $D$ 可表示为 X 型区域 $D=\\{(x,y)\\mid\\varphi_1(x)\\leqslant y\\leqslant\\varphi_2(x),\\ a\\leqslant x\\leqslant b\\}$，$f(x,y)$ 在 $D$ 上连续，则二重积分可化为先对 $y$ 后对 $x$ 的二次积分。",
            "几何推导：过 $x$ 轴上任一点 $x$ 作曲顶柱体的截面，截面面积 $S(x)=\\int_{\\varphi_1(x)}^{\\varphi_2(x)}f(x,y)dy$，立体体积 $V=\\int_a^b S(x)dx$。"
          ],
          "formulas": [
            "\\iint_D f(x,y)dxdy=\\int_a^b dx\\int_{\\varphi_1(x)}^{\\varphi_2(x)} f(x,y)dy"
          ],
          "exampleIds": [
            "e2-9-09",
            "e2-9-10",
            "e2-9-11"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 33–36 页"
        },
        {
          "id": "c2-9-15",
          "sectionId": "dut-9-2",
          "kind": "theorem",
          "title": "定理 2：Y 型区域上的二次积分公式",
          "brief": "D 为 Y 型区域且 f 在 D 上连续时，∬D f dxdy=∫ᶜᵈdy∫_{ψ₁(y)}^{ψ₂(y)} f(x,y)dx。",
          "body": [
            "设有界闭区域 $D$ 可表示为 Y 型区域 $D=\\{(x,y)\\mid\\psi_1(y)\\leqslant x\\leqslant\\psi_2(y),\\ c\\leqslant y\\leqslant d\\}$，$f(x,y)$ 在 $D$ 上连续，则二重积分可化为先对 $x$ 后对 $y$ 的二次积分。"
          ],
          "formulas": [
            "\\iint_D f(x,y)dxdy=\\int_c^d dy\\int_{\\psi_1(y)}^{\\psi_2(y)} f(x,y)dx"
          ],
          "exampleIds": [
            "e2-9-10"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 36 页"
        },
        {
          "id": "c2-9-16",
          "sectionId": "dut-9-2",
          "kind": "method",
          "title": "极坐标系下面积微元的推导",
          "brief": "以极点为中心作同心圆 r=rᵢ、从极点作射线 θ=θᵢ 划分区域，小区域面积 Δσᵢ≈rᵢΔrᵢΔθᵢ，故 dσ=r dr dθ。",
          "body": [
            "在极坐标系下，设过极点 $O$ 的射线与平面闭区域 $D$ 的边界曲线最多相交于两点。极径 $r=c$（常数）表示圆心在极点、半径为 $c$ 的圆；极角 $\\theta=c$（常数）表示从极点出发的射线。",
            "以极点为中心作一组同心圆 $r=r_i$，从极点出发作一组射线 $\\theta=\\theta_i$，将区域 $D$ 分成 $n$ 个小闭区域，其面积记为 $\\Delta\\sigma_i$。除包含边界点的一些小区域外，$\\Delta\\sigma_i$ 的面积都可以看作两个圆扇形的面积之差。",
            "因此 $\\Delta\\sigma_i=\\frac{1}{2}(r_i+\\Delta r_i)^2\\Delta\\theta_i-\\frac{1}{2}r_i^2\\Delta\\theta_i=r_i\\Delta r_i\\Delta\\theta_i+\\frac{1}{2}(\\Delta r_i)^2\\Delta\\theta_i\\approx r_i\\Delta r_i\\Delta\\theta_i$，于是得到极坐标系下的面积微元 $d\\sigma=r\\,dr\\,d\\theta$。"
          ],
          "formulas": [
            "\\Delta\\sigma_i=\\frac{1}{2}(r_i+\\Delta r_i)^2\\Delta\\theta_i-\\frac{1}{2}r_i^2\\Delta\\theta_i\\approx r_i\\Delta r_i\\Delta\\theta_i",
            "d\\sigma=r\\,dr\\,d\\theta"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 40–41 页"
        },
        {
          "id": "c2-9-17",
          "sectionId": "dut-9-2",
          "kind": "method",
          "title": "把二重积分化为极坐标形式的步骤",
          "brief": "边界曲线用极坐标方程表示；用 x=r cosθ、y=r sinθ 代入被积函数；dσ 换为 r dr dθ，得 ∬D f dxdy=∬D f(r cosθ,r sinθ) r dr dθ。",
          "body": [
            "（1）将积分区域 $D$ 的边界曲线用极坐标方程表示；",
            "（2）利用变换 $x=r\\cos\\theta$，$y=r\\sin\\theta$ 将被积函数 $f(x,y)$ 转化成 $r,\\theta$ 的函数 $f(x,y)=f(r\\cos\\theta,r\\sin\\theta)$；",
            "（3）将面积微元 $d\\sigma$ 转化为极坐标下的面积微元 $r\\,dr\\,d\\theta$。",
            "则二重积分在极坐标系下的表达式为 $\\iint_D f(x,y)d\\sigma=\\iint_D f(r\\cos\\theta,r\\sin\\theta)r\\,dr\\,d\\theta$，它同样要转化为二次积分来计算。"
          ],
          "formulas": [
            "x=r\\cos\\theta,\\quad y=r\\sin\\theta",
            "\\iint_D f(x,y)d\\sigma=\\iint_D f(r\\cos\\theta,r\\sin\\theta)r\\,dr\\,d\\theta"
          ],
          "exampleIds": [
            "e2-9-12",
            "e2-9-13",
            "e2-9-14"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 42–43 页"
        },
        {
          "id": "c2-9-18",
          "sectionId": "dut-9-2",
          "kind": "formula",
          "title": "情形一：极点在区域 D 之外",
          "brief": "D 介于射线 θ=α、θ=β 之间，极径介于 r=r₁(θ) 与 r=r₂(θ) 之间，积分限 α≤θ≤β，r₁(θ)≤r≤r₂(θ)。",
          "body": [
            "如果积分区域 $D$ 介于两条射线 $\\theta=\\alpha$、$\\theta=\\beta$ 之间，而对 $D$ 内任一点 $(r,\\theta)$，其极径总是介于曲线 $r=r_1(\\theta)$、$r=r_2(\\theta)$ 之间，则区域 $D$ 的积分限为 $\\alpha\\leqslant\\theta\\leqslant\\beta$，$r_1(\\theta)\\leqslant r\\leqslant r_2(\\theta)$。",
            "具体计算时，内层积分的上、下限可按如下方式确定：从极点出发在区间 $(\\alpha,\\beta)$ 上任意作一条极角为 $\\theta$ 的射线穿透区域 $D$，则进入点与穿出点的极径 $r_1(\\theta)$、$r_2(\\theta)$ 就分别为内层积分的下限与上限。"
          ],
          "formulas": [
            "\\iint_D f(x,y)dxdy=\\int_{\\alpha}^{\\beta} d\\theta\\int_{r_1(\\theta)}^{r_2(\\theta)} f(r\\cos\\theta,r\\sin\\theta)r\\,dr"
          ],
          "exampleIds": [
            "e2-9-12",
            "e2-9-14"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 43–44 页"
        },
        {
          "id": "c2-9-19",
          "sectionId": "dut-9-2",
          "kind": "formula",
          "title": "情形二：极点在区域 D 的边界上",
          "brief": "曲边扇形是情形一中 r₁(θ)=0、r₂(θ)=r(θ) 的特例，积分限 α≤θ≤β，0≤r≤r(θ)。",
          "body": [
            "如果积分区域 $D$ 是曲边扇形，则可以把它看作情形一中当 $r_1(\\theta)=0$，$r_2(\\theta)=r(\\theta)$ 的特例，此时区域 $D$ 的积分限为 $\\alpha\\leqslant\\theta\\leqslant\\beta$，$0\\leqslant r\\leqslant r(\\theta)$。"
          ],
          "formulas": [
            "\\iint_D f(x,y)dxdy=\\int_{\\alpha}^{\\beta} d\\theta\\int_0^{r(\\theta)} f(r\\cos\\theta,r\\sin\\theta)r\\,dr"
          ],
          "exampleIds": [
            "e2-9-12"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 45 页"
        },
        {
          "id": "c2-9-20",
          "sectionId": "dut-9-2",
          "kind": "formula",
          "title": "情形三：极点在区域 D 的内部",
          "brief": "极点在 D 内部是情形二中 α=0、β=2π 的特例，积分限 0≤θ≤2π，0≤r≤r(θ)。",
          "body": [
            "如果极点位于 $D$ 的内部，则可以把它看作情形二中当 $\\alpha=0$，$\\beta=2\\pi$ 的特例，此时区域 $D$ 的积分限为 $0\\leqslant\\theta\\leqslant2\\pi$，$0\\leqslant r\\leqslant r(\\theta)$。"
          ],
          "formulas": [
            "\\iint_D f(x,y)dxdy=\\int_0^{2\\pi} d\\theta\\int_0^{r(\\theta)} f(r\\cos\\theta,r\\sin\\theta)r\\,dr"
          ],
          "exampleIds": [
            "e2-9-13"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 46 页"
        }
      ],
      "examples": [
        {
          "id": "e2-9-07",
          "sectionId": "dut-9-2",
          "label": "例 1",
          "problem": "计算定积分 $\\int_0^1 (x^2+y^3)dx$。",
          "solution": [
            "因为被积函数 $x^2+y^3$ 是 $x,y$ 的二元函数，而积分变量是 $x$，因此求 $x^2+y^3$ 的原函数时可以把 $y$ 看成常数，故原函数为 $\\frac{1}{3}x^3+y^3x$。",
            "定积分的值为 $\\int_0^1 (x^2+y^3)dx=\\left[\\frac{1}{3}x^3+y^3x\\right]_0^1=\\frac{1}{3}+y^3$，这是一个关于 $y$ 的函数。"
          ],
          "answer": "$\\frac{1}{3}+y^3$（关于 $y$ 的函数）。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 28 页"
        },
        {
          "id": "e2-9-08",
          "sectionId": "dut-9-2",
          "label": "例 2",
          "problem": "计算积分 $I=\\iint_D xy^2 dxdy$，其中 $D=[0,1]\\times[1,2]$。",
          "solution": [
            "$f(x,y)=xy^2$ 在 $D$ 上连续。若先对 $x$ 积分后对 $y$ 积分，则 $I=\\int_1^2 dy\\int_0^1 xy^2 dx=\\int_1^2 y^2\\left[\\frac{x^2}{2}\\right]_0^1 dy=\\frac{1}{2}\\int_1^2 y^2 dy=\\left[\\frac{1}{6}y^3\\right]_1^2=\\frac{7}{6}$。",
            "若先对 $y$ 积分后对 $x$ 积分，则 $I=\\int_0^1 dx\\int_1^2 xy^2 dy=\\int_0^1 x\\left[\\frac{y^3}{3}\\right]_1^2 dx=\\frac{7}{3}\\int_0^1 x dx=\\left[\\frac{7}{6}x^2\\right]_0^1=\\frac{7}{6}$。"
          ],
          "answer": "$I=\\frac{7}{6}$，两种积分次序结果相同。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 29 页"
        },
        {
          "id": "e2-9-09",
          "sectionId": "dut-9-2",
          "label": "例 3",
          "problem": "计算二次积分 $\\int_0^1 dx\\int_x^{\\sqrt{x}} xy\\,dy$。",
          "solution": [
            "设 $S(x)=\\int_x^{\\sqrt{x}} xy\\,dy$，积分变量是 $y$，可以把 $x$ 看成常数，被积函数的原函数为 $x\\cdot\\frac{1}{2}y^2$，则 $S(x)=x\\cdot\\left[\\frac{1}{2}y^2\\right]_x^{\\sqrt{x}}=\\frac{1}{2}x(x-x^2)=\\frac{1}{2}(x^2-x^3)$。",
            "于是 $\\int_0^1 dx\\int_x^{\\sqrt{x}} xy\\,dy=\\int_0^1 S(x)dx=\\frac{1}{2}\\int_0^1 (x^2-x^3)dx=\\frac{1}{2}\\left(\\frac{x^3}{3}-\\frac{x^4}{4}\\right)\\Big|_0^1=\\frac{1}{24}$。",
            "注：计算第一个定积分 $\\int_x^{\\sqrt{x}} xy\\,dy$ 时，$y$ 是自变量，$x$ 看成常数；而计算第二个定积分 $\\int_0^1 (x^2-x^3)dx$ 时，$x$ 是积分变量。"
          ],
          "answer": "$\\frac{1}{24}$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 37 页"
        },
        {
          "id": "e2-9-10",
          "sectionId": "dut-9-2",
          "label": "例 4",
          "problem": "计算 $I=\\iint_D xy\\,d\\sigma$，其中 $D$ 是直线 $y=1$、$x=2$ 及 $y=x$ 所围的闭区域。",
          "solution": [
            "解法 1：将 $D$ 看作 X 型区域，$D:\\begin{cases}1\\leqslant y\\leqslant x\\\\ 1\\leqslant x\\leqslant 2\\end{cases}$，则 $I=\\int_1^2 dx\\int_1^x xy\\,dy=\\int_1^2\\left[\\frac{1}{2}xy^2\\right]_1^x dx=\\int_1^2\\left(\\frac{1}{2}x^3-\\frac{1}{2}x\\right)dx=\\frac{9}{8}$。",
            "解法 2：将 $D$ 看作 Y 型区域，$D:\\begin{cases}y\\leqslant x\\leqslant 2\\\\ 1\\leqslant y\\leqslant 2\\end{cases}$，则 $I=\\int_1^2 dy\\int_y^2 xy\\,dx=\\int_1^2\\left[\\frac{1}{2}x^2y\\right]_y^2 dy=\\int_1^2\\left(2y-\\frac{1}{2}y^3\\right)dy=\\frac{9}{8}$。"
          ],
          "answer": "$I=\\frac{9}{8}$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 38 页"
        },
        {
          "id": "e2-9-11",
          "sectionId": "dut-9-2",
          "label": "例 5",
          "problem": "计算 $\\iint_D (x^3+xy)\\,dxdy$，其中 $D=\\{(x,y)\\mid 0\\leqslant x\\leqslant1,\\ x\\leqslant y\\leqslant3x\\}$。",
          "solution": [
            "区域 $D$ 为 X 型区域，则 $I=\\int_0^1 dx\\int_x^{3x}(x^3+xy)\\,dy=\\int_0^1\\left[x^3y+\\frac{x}{2}y^2\\right]_x^{3x}dx$。",
            "$=\\int_0^1\\left[2x^4+\\frac{x}{2}(9x^2-x^2)\\right]dx=\\frac{7}{5}$。"
          ],
          "answer": "$\\frac{7}{5}$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 39 页"
        },
        {
          "id": "e2-9-12",
          "sectionId": "dut-9-2",
          "label": "例 1",
          "problem": "设 $D$ 是由圆周 $x^2+y^2=1$、直线 $y=x$ 与 $x$ 轴所围的第一象限部分的有界闭区域，计算 $\\iint_D \\sqrt{x^2+y^2}\\,dxdy$。",
          "solution": [
            "区域 $D$ 的极坐标表示为 $D=\\{(r,\\theta)\\mid 0\\leqslant r\\leqslant1,\\ 0\\leqslant\\theta\\leqslant\\frac{\\pi}{4}\\}$。",
            "由 $r=\\sqrt{x^2+y^2}$，则 $\\iint_D \\sqrt{x^2+y^2}\\,dxdy=\\int_0^{\\frac{\\pi}{4}} d\\theta\\int_0^1 r^2\\,dr=\\frac{\\pi}{12}$。"
          ],
          "answer": "$\\frac{\\pi}{12}$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 47 页"
        },
        {
          "id": "e2-9-13",
          "sectionId": "dut-9-2",
          "label": "例 2",
          "problem": "计算 $\\iint_D e^{-x^2-y^2}\\,d\\sigma$，其中 $D$ 是由中心在原点、半径为 $a$ 的圆周所围成的闭区域。",
          "solution": [
            "在极坐标系下，$D=\\{(r,\\theta)\\mid 0\\leqslant r\\leqslant a,\\ 0\\leqslant\\theta\\leqslant2\\pi\\}$。",
            "则 $\\iint_D e^{-x^2-y^2}d\\sigma=\\iint_D e^{-r^2}r\\,dr\\,d\\theta=\\int_0^{2\\pi} d\\theta\\int_0^a e^{-r^2}r\\,dr=\\pi(1-e^{-a^2})$。"
          ],
          "answer": "$\\pi(1-e^{-a^2})$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 48 页"
        },
        {
          "id": "e2-9-14",
          "sectionId": "dut-9-2",
          "label": "例 3",
          "problem": "求二重积分 $I=\\iint_D (x^2+y)\\,dxdy$，其中 $D=\\{(x,y)\\mid a^2\\leqslant x^2+y^2\\leqslant b^2\\}$（$0<a<b$）。",
          "solution": [
            "利用极坐标变换，$I=\\iint_D (x^2+y)dxdy=\\iint_D (r^2\\cos^2\\theta+r\\sin\\theta)r\\,dr\\,d\\theta$，其中 $0\\leqslant\\theta\\leqslant2\\pi$，$a\\leqslant r\\leqslant b$。",
            "化为二次积分：$I=\\int_0^{2\\pi} d\\theta\\int_a^b (r^2\\cos^2\\theta+r\\sin\\theta)r\\,dr=\\int_0^{2\\pi} d\\theta\\int_a^b r^3\\cos^2\\theta\\,dr+\\int_0^{2\\pi} d\\theta\\int_a^b r^2\\sin\\theta\\,dr$。",
            "$=\\int_0^{2\\pi}\\frac{1+\\cos2\\theta}{2}d\\theta\\int_a^b r^3\\,dr+\\int_0^{2\\pi}\\sin\\theta\\,d\\theta\\int_a^b r^2\\,dr=\\frac{\\pi}{4}(b^4-a^4)$。"
          ],
          "answer": "$I=\\frac{\\pi}{4}(b^4-a^4)$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 49 页"
        },
        {
          "id": "e2-9-15",
          "sectionId": "dut-9-2",
          "label": "例 4",
          "problem": "计算 $\\iint_D xy\\,dxdy$，其中 $D$ 是由直线 $y=x$ 与抛物线 $x=y^2$ 所围成的区域。",
          "solution": [
            "$D$ 可表示为 Y 型区域：$y^2\\leqslant x\\leqslant y$，$0\\leqslant y\\leqslant1$。",
            "于是由 Y 型区域公式，$\\iint_D xy\\,dxdy=\\int_0^1 dy\\int_{y^2}^y xy\\,dx=\\int_0^1 y\\cdot\\frac{1}{2}x^2\\Big|_{y^2}^y dy=\\frac{1}{2}\\int_0^1 y(y^2-y^4)\\,dy=\\frac{1}{24}$。"
          ],
          "answer": "$\\frac{1}{24}$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 50 页"
        },
        {
          "id": "e2-9-16",
          "sectionId": "dut-9-2",
          "label": "例 5",
          "problem": "求曲面 $x^2+y^2+z^2=4$ 与 $x^2+y^2=3z$ 所围的 $z\\geqslant0$ 部分的立体体积。",
          "solution": [
            "所求立体的体积可看成两个曲顶柱体体积之差，两曲顶柱体分别以曲面 $z=\\sqrt{4-x^2-y^2}$ 与 $z=\\frac{1}{3}(x^2+y^2)$ 为顶并在 $xOy$ 平面上有公共的底 $D$，所以 $V=\\iint_D\\left[\\sqrt{4-x^2-y^2}-\\frac{1}{3}(x^2+y^2)\\right]d\\sigma$。",
            "$D$ 的边界曲线应满足 $\\sqrt{4-x^2-y^2}=\\frac{1}{3}(x^2+y^2)$，由此解得 $x^2+y^2=3$，用极坐标表示即 $r=\\sqrt{3}$。",
            "所以 $V=\\int_0^{2\\pi} d\\theta\\int_0^{\\sqrt{3}}\\left(\\sqrt{4-r^2}-\\frac{1}{3}r^2\\right)r\\,dr=\\int_0^{2\\pi}\\left[-\\frac{1}{3}(4-r^2)^{\\frac{3}{2}}-\\frac{1}{12}r^4\\right]_0^{\\sqrt{3}}d\\theta=\\int_0^{2\\pi}\\frac{19}{12}d\\theta=\\frac{19\\pi}{6}$。"
          ],
          "answer": "$V=\\frac{19\\pi}{6}$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 51 页"
        }
      ]
    },
    {
      "id": "dut-9-3",
      "chapterId": "dut-ch9",
      "number": "9.3",
      "title": "三重积分的概念",
      "intro": "把定积分、二重积分作为和的极限的概念推广到空间有界闭区域上，得到三重积分的定义、直角坐标系中的体积元素及其物理意义（物体的质量）与几何意义（区域的体积）。",
      "sources": [
        "高等数学（下）课件-第9章.pptx"
      ],
      "cards": [
        {
          "id": "c2-9-21",
          "sectionId": "dut-9-3",
          "kind": "definition",
          "title": "三重积分的定义",
          "brief": "把 Ω 任意分成 n 个小区域，任取点作和式 Σf(xᵢ,yᵢ,zᵢ)Δvᵢ，当小区域直径的最大值 λ→0 时若极限存在，则称 f 在 Ω 上可积，此极限称为三重积分。",
          "body": [
            "定积分及二重积分作为和的极限的概念，可以很自然地推广到三重积分。",
            "设 $f(x,y,z)$ 是空间有界闭区域 $\\Omega$ 上的有界函数，将 $\\Omega$ 任意分割成 $n$ 个小区域 $\\Delta v_i$（$i=1,2,\\cdots,n$），其中 $\\Delta v_i$ 既表示第 $i$ 个小区域，也表示它的体积。在每个 $\\Delta v_i$ 上任取一点 $(x_i,y_i,z_i)$，记 $\\lambda=\\max_{1\\leqslant i\\leqslant n}\\{\\Delta v_i\\text{ 的直径}\\}$。",
            "若 $\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}f(x_i,y_i,z_i)\\Delta v_i$ 存在，则称 $f(x,y,z)$ 在 $\\Omega$ 上可积，并称此极限为函数 $f(x,y,z)$ 在闭区域 $\\Omega$ 上的三重积分，记为 $\\iiint_\\Omega f(x,y,z)dv$，其中 $dv$ 为体积元素。"
          ],
          "formulas": [
            "\\iiint_\\Omega f(x,y,z)dv=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}f(x_i,y_i,z_i)\\Delta v_i"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 54 页"
        },
        {
          "id": "c2-9-22",
          "sectionId": "dut-9-3",
          "kind": "formula",
          "title": "直角坐标系中的体积元素与可积条件",
          "brief": "用平行于坐标面的平面划分 Ω 得长方体小区域，Δv=ΔxΔyΔz，三重积分记作 ∭Ω f dxdydz；f 在 Ω 上连续则可积，性质与二重积分类似。",
          "body": [
            "二重积分中的“被积函数”“积分区域”等名称可类似地推广到三重积分。",
            "在直角坐标系中，如果用平行于坐标面的平面来划分 $\\Omega$，那么得到的小闭区域 $\\Delta v_i$ 为长方体（其边长分别为 $\\Delta x_i,\\Delta y_i,\\Delta z_i$），$\\Delta v_i=\\Delta x_i\\Delta y_i\\Delta z_i$。",
            "于是 $\\iiint_\\Omega f(x,y,z)dv$ 可记作 $\\iiint_\\Omega f(x,y,z)dxdydz$，其中 $dxdydz$ 称为直角坐标系中的体积元素。",
            "若 $f(x,y,z)$ 在有界闭区域 $\\Omega$ 上连续，则极限存在（即 $f$ 在 $\\Omega$ 上可积），且其性质与二重积分类似。"
          ],
          "formulas": [
            "\\Delta v_i=\\Delta x_i\\Delta y_i\\Delta z_i",
            "\\iiint_\\Omega f(x,y,z)dv=\\iiint_\\Omega f(x,y,z)dxdydz"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 55 页"
        },
        {
          "id": "c2-9-23",
          "sectionId": "dut-9-3",
          "kind": "formula",
          "title": "三重积分的物理意义与几何意义",
          "brief": "密度为 ρ(x,y,z) 的物体质量 M=∭Ω ρ dv；被积函数恒为 1 时 ∭Ω dv 等于闭区域 Ω 的体积。",
          "body": [
            "如果 $\\rho(x,y,z)$ 表示占据空间闭区域 $\\Omega$ 的物体在点 $(x,y,z)$ 的密度，且 $\\rho(x,y,z)$ 在 $\\Omega$ 上连续，那么该物体的质量为 $M=\\iiint_\\Omega\\rho(x,y,z)dv$。",
            "另外，由三重积分的定义不难看出闭区域 $\\Omega$ 的体积为 $V=\\iiint_\\Omega dv$，这里 $\\iiint_\\Omega dv$ 是被积函数 $f(x,y,z)\\equiv1$ 时三重积分 $\\iiint_\\Omega 1\\,dv$ 的常用简便记号。"
          ],
          "formulas": [
            "M=\\iiint_\\Omega \\rho(x,y,z)dv",
            "V=\\iiint_\\Omega dv=\\iiint_\\Omega 1\\,dv"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 56 页"
        },
        {
          "id": "c2-9-24",
          "sectionId": "dut-9-3",
          "kind": "method",
          "title": "投影法（先一后二法）",
          "brief": "把 Ω 投影到 xOy 面得 D_xy，过 D_xy 内任一点平行于 z 轴的直线由 z=z₁(x,y) 穿入、由 z=z₂(x,y) 穿出，先对 z 作定积分得 F(x,y)，再在 D_xy 上作二重积分。",
          "body": [
            "计算三重积分的基本方法是把三重积分化成三次积分进行计算。考虑如下几何特征的闭区域 $\\Omega$：平行于 $z$ 轴的直线与 $\\Omega$ 的边界曲面 $S$ 相交不多于两点（若多于两点，则需将 $\\Omega$ 分成几个部分），把这种闭区域 $\\Omega$ 投影到 $xOy$ 面上，得一个平面闭区域 $D_{xy}$。",
            "以 $D_{xy}$ 的边界为准线作母线平行于 $z$ 轴的柱面，该柱面与 $\\Omega$ 的边界曲面相交并把边界曲面分为下、上两部分 $S_1:z=z_1(x,y)$，$S_2:z=z_2(x,y)$。假定 $z_1(x,y)$、$z_2(x,y)$ 都是 $D_{xy}$ 上的连续函数，且不妨设 $z_1(x,y)\\leqslant z_2(x,y)$。",
            "对 $D_{xy}$ 内的任一点 $(x,y)$，过该点且平行于 $z$ 轴的直线必然通过曲面 $S_1$ 穿入 $\\Omega$ 的内部，然后又通过曲面 $S_2$ 而穿出 $\\Omega$ 的内部，穿入、穿出的点的竖坐标分别是 $z_1(x,y)$、$z_2(x,y)$，这样积分区域可以表示为 $\\Omega=\\{(x,y,z)\\mid z_1(x,y)\\leqslant z\\leqslant z_2(x,y),\\ (x,y)\\in D_{xy}\\}$。",
            "把 $x,y$ 看作常量，先对 $z$ 计算定积分，即得 $D_{xy}$ 上的函数 $F(x,y)=\\int_{z_1(x,y)}^{z_2(x,y)}f(x,y,z)dz$，再计算 $F(x,y)$ 在 $D_{xy}$ 上的二重积分。"
          ],
          "formulas": [
            "\\Omega=\\{(x,y,z)\\mid z_1(x,y)\\leqslant z\\leqslant z_2(x,y),\\ (x,y)\\in D_{xy}\\}",
            "F(x,y)=\\int_{z_1(x,y)}^{z_2(x,y)} f(x,y,z)dz",
            "\\iiint_\\Omega f(x,y,z)dv=\\iint_{D_{xy}}\\left[\\int_{z_1(x,y)}^{z_2(x,y)} f(x,y,z)dz\\right]dxdy=\\iint_{D_{xy}} dxdy\\int_{z_1(x,y)}^{z_2(x,y)} f(x,y,z)dz"
          ],
          "exampleIds": [
            "e2-9-17",
            "e2-9-18",
            "e2-9-21"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 58–60 页"
        },
        {
          "id": "c2-9-25",
          "sectionId": "dut-9-3",
          "kind": "formula",
          "title": "投影法化为三次积分的公式",
          "brief": "把 D_xy 上的二重积分化为二次积分，得 ∭Ω f dxdydz=∫ₐᵇdx∫_{y₁(x)}^{y₂(x)}dy∫_{z₁(x,y)}^{z₂(x,y)} f dz。",
          "body": [
            "把二重积分化为二次积分，便得三重积分的计算公式，其中 $D_{xy}=\\{(x,y)\\mid y_1(x)\\leqslant y\\leqslant y_2(x),\\ a\\leqslant x\\leqslant b\\}$。",
            "这种先对 $z$ 积分、再在 $D_{xy}$ 上计算二重积分的方法，称为投影法或先一后二法。"
          ],
          "formulas": [
            "\\iiint_\\Omega f(x,y,z)dxdydz=\\int_a^b dx\\int_{y_1(x)}^{y_2(x)} dy\\int_{z_1(x,y)}^{z_2(x,y)} f(x,y,z)dz"
          ],
          "exampleIds": [
            "e2-9-18"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 61 页"
        },
        {
          "id": "c2-9-26",
          "sectionId": "dut-9-3",
          "kind": "method",
          "title": "截面法（先二后一法）",
          "brief": "用平行于 xOy 面的平面截 Ω 得截面 D_z，先在 D_z 上作二重积分，再对 z 从 c₁ 到 c₂ 作定积分：∭Ω f dv=∫_{c₁}^{c₂}dz∬_{D_z} f dxdy。",
          "body": [
            "有时候，还可以把三重积分化为先对某两个变量的二重积分、后对第三个变量的定积分。",
            "设区域 $\\Omega$ 恰介于平面 $z=c_1$ 与 $z=c_2$ 之间，对于任意取定的 $z$（$c_1\\leqslant z\\leqslant c_2$），过点 $(0,0,z)$ 且平行于 $xOy$ 面的平面截 $\\Omega$，得到一个平面闭区域 $D_z$，其中的点的竖坐标都同为 $z$，这样 $\\Omega$ 也可以表示为 $\\Omega=\\{(x,y,z)\\mid (x,y)\\in D_z,\\ c_1\\leqslant z\\leqslant c_2\\}$。",
            "这种先计算二重积分、再计算定积分的方法称为截面法或先二后一法。"
          ],
          "formulas": [
            "\\iiint_\\Omega f(x,y,z)dv=\\int_{c_1}^{c_2}\\left[\\iint_{D_z} f(x,y,z)dxdy\\right]dz=\\int_{c_1}^{c_2} dz\\iint_{D_z} f(x,y,z)dxdy"
          ],
          "exampleIds": [
            "e2-9-19",
            "e2-9-20"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 65–66 页"
        },
        {
          "id": "c2-9-27",
          "sectionId": "dut-9-3",
          "kind": "definition",
          "title": "柱面坐标",
          "brief": "点 M 在 xOy 面上投影 P 的极坐标为 (r,θ)，则 r、θ、z 称为点 M 的柱面坐标；r 为常数是圆柱面，θ 为常数是半平面，z 为常数是平面。",
          "body": [
            "设 $M(x,y,z)$ 为空间内一点，并设点 $M$ 在 $xOy$ 面上的投影 $P$ 的极坐标为 $(r,\\theta)$，则这样的三个数 $r,\\theta,z$ 就叫点 $M$ 的柱面坐标。规定 $0\\leqslant r<+\\infty$，$0\\leqslant\\theta\\leqslant2\\pi$，$-\\infty<z<+\\infty$。",
            "三坐标面分别为：$r$ 为常数 $\\Longrightarrow$ 圆柱面；$\\theta$ 为常数 $\\Longrightarrow$ 半平面；$z$ 为常数 $\\Longrightarrow$ 平面。",
            "柱面坐标与直角坐标的关系为 $x=r\\cos\\theta$，$y=r\\sin\\theta$，$z=z$。"
          ],
          "formulas": [
            "x=r\\cos\\theta,\\quad y=r\\sin\\theta,\\quad z=z"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 71–72 页"
        },
        {
          "id": "c2-9-28",
          "sectionId": "dut-9-3",
          "kind": "formula",
          "title": "柱坐标系中的体积元素与三重积分公式",
          "brief": "柱面坐标系中的体积元素 dv=r dr dθ dz，于是 ∭Ω f dxdydz=∭Ω f(r cosθ,r sinθ,z) r dr dθ dz。",
          "body": [
            "柱面坐标系中的体积元素为 $dv=r\\,dr\\,d\\theta\\,dz$，因此 $\\iiint_\\Omega f(x,y,z)dxdydz=\\iiint_\\Omega f(r\\cos\\theta,r\\sin\\theta,z)\\,r\\,dr\\,d\\theta\\,dz$。",
            "计算时先把闭区域 $\\Omega$ 投影到 $xOy$ 面上，用极坐标表示投影范围，再确定 z 的上、下限。"
          ],
          "formulas": [
            "dv=r\\,dr\\,d\\theta\\,dz",
            "\\iiint_\\Omega f(x,y,z)dxdydz=\\iiint_\\Omega f(r\\cos\\theta,r\\sin\\theta,z)\\,r\\,dr\\,d\\theta\\,dz"
          ],
          "exampleIds": [
            "e2-9-22",
            "e2-9-23"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 73 页"
        }
      ],
      "examples": [
        {
          "id": "e2-9-17",
          "sectionId": "dut-9-3",
          "label": "例 1",
          "problem": "计算三重积分 $I=\\iiint_\\Omega (x+y+z)\\,dxdydz$，其中 $\\Omega$ 是柱体 $\\{(x,y,z)\\mid 0\\leqslant z\\leqslant1,\\ x^2+y^2\\leqslant1\\}$。",
          "solution": [
            "$\\Omega$ 在 $xOy$ 面上的投影 $D=\\{(x,y)\\mid x^2+y^2\\leqslant1\\}$，顶面 $z=1$，底面 $z=0$，则",
            "$I=\\iint_D dxdy\\int_0^1 (x+y+z)dz=\\iint_D\\left(x+y+\\frac{1}{2}\\right)dxdy=\\frac{1}{2}\\iint_D dxdy+\\iint_D (x+y)dxdy=\\frac{1}{2}\\pi+\\iint_D (x+y)dxdy$。",
            "在极坐标下 $\\iint_D (x+y)dxdy=\\int_0^{2\\pi} d\\theta\\int_0^1 (r\\cos\\theta+r\\sin\\theta)\\cdot r\\,dr=\\int_0^{2\\pi}(\\cos\\theta+\\sin\\theta)d\\theta\\int_0^1 r^2\\,dr=0$。",
            "则 $I=\\frac{1}{2}\\pi$。"
          ],
          "answer": "$I=\\frac{\\pi}{2}$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 62 页"
        },
        {
          "id": "e2-9-18",
          "sectionId": "dut-9-3",
          "label": "例 2",
          "problem": "计算三重积分 $\\iiint_\\Omega x\\,dxdydz$，其中 $\\Omega$ 为三个坐标面及平面 $x+y+z=1$ 所围成的闭区域。",
          "solution": [
            "将 $\\Omega$ 投影到 $xOy$ 面上，得到投影区域 $D_{xy}$ 为三角形闭区域 $OAB:\\{(x,y)\\mid 0\\leqslant x\\leqslant1,\\ 0\\leqslant y\\leqslant1-x\\}$。",
            "在 $D$ 内任取一点 $(x,y)$，过此点作平行于 $z$ 轴的直线，该直线由平面 $z=0$ 穿入 $\\Omega$，由平面 $z=1-x-y$ 穿出，即有 $0\\leqslant z\\leqslant1-x-y$。",
            "所以 $\\iiint_\\Omega x\\,dxdydz=\\iint_D dxdy\\int_0^{1-x-y} x\\,dz=\\int_0^1 dx\\int_0^{1-x} dy\\int_0^{1-x-y} x\\,dz$",
            "$=\\int_0^1 x\\,dx\\int_0^{1-x}(1-x-y)dy=\\frac{1}{2}\\int_0^1 x(1-x)^2 dx=\\frac{1}{2}\\int_0^1 (x-2x^2+x^3)dx=\\frac{1}{24}$。"
          ],
          "answer": "$\\frac{1}{24}$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 63–64 页"
        },
        {
          "id": "e2-9-19",
          "sectionId": "dut-9-3",
          "label": "例 3",
          "problem": "计算三重积分 $\\iiint_\\Omega z\\,dxdydz$，其中 $\\Omega$ 是由抛物面 $z=\\frac{1}{2}(x^2+y^2)$ 与平面 $z=4$ 所围成的空间区域。",
          "solution": [
            "因被积函数只依赖于 $z$，用平行于 $xOy$ 面的平面，即过点 $(0,0,z)$（$0\\leqslant z\\leqslant4$）且平行于 $xOy$ 面的平面去截 $\\Omega$，得平面区域 $D_z:x^2+y^2\\leqslant2z$，其面积为 $2\\pi z$。",
            "故采用先二后一法可得 $\\iiint_\\Omega z\\,dxdydz=\\int_0^4 dz\\iint_{D_z} z\\,dxdy=\\int_0^4 z\\cdot2\\pi z\\,dz=2\\pi\\int_0^4 z^2\\,dz=\\frac{128}{3}\\pi$。"
          ],
          "answer": "$\\frac{128}{3}\\pi$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 67 页"
        },
        {
          "id": "e2-9-20",
          "sectionId": "dut-9-3",
          "label": "例 4",
          "problem": "计算三重积分 $\\iiint_\\Omega z^2\\,dxdydz$，其中 $\\Omega$ 是由椭球面 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1$ 所围成的空间闭区域。",
          "solution": [
            "$\\Omega=\\left\\{(x,y,z)\\mid -c\\leqslant z\\leqslant c,\\ \\frac{x^2}{a^2}+\\frac{y^2}{b^2}\\leqslant1-\\frac{z^2}{c^2}\\right\\}$，原式 $=\\int_{-c}^{c} z^2\\,dz\\iint_{D_z} dxdy$。",
            "因为 $D_z=\\left\\{(x,y)\\mid \\frac{x^2}{a^2}+\\frac{y^2}{b^2}\\leqslant1-\\frac{z^2}{c^2}\\right\\}$，所以 $\\iint_{D_z} dxdy=\\pi\\sqrt{a^2\\left(1-\\frac{z^2}{c^2}\\right)}\\cdot\\sqrt{b^2\\left(1-\\frac{z^2}{c^2}\\right)}=\\pi ab\\left(1-\\frac{z^2}{c^2}\\right)$。",
            "原式 $=\\int_{-c}^{c}\\pi ab\\left(1-\\frac{z^2}{c^2}\\right)z^2\\,dz=\\frac{4}{15}\\pi abc^3$。"
          ],
          "answer": "$\\frac{4}{15}\\pi abc^3$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 68–69 页"
        },
        {
          "id": "e2-9-21",
          "sectionId": "dut-9-3",
          "label": "例 5",
          "problem": "求由抛物面 $x^2+y^2=6-z$，平面 $y=4z$，$x=1$，$y=2$ 及坐标面 $x=0$，$y=0$ 所围立体的体积 $V$。",
          "solution": [
            "区域 $\\Omega$ 可表示为 $\\Omega=\\left\\{(x,y,z)\\mid \\frac{y}{4}\\leqslant z\\leqslant6-x^2-y^2,\\ 0\\leqslant y\\leqslant2,\\ 0\\leqslant x\\leqslant1\\right\\}$。",
            "则有 $V=\\iiint_\\Omega dxdydz=\\int_0^1 dx\\int_0^2 dy\\int_{\\frac{y}{4}}^{6-x^2-y^2} dz=\\int_0^1 dx\\int_0^2\\left(6-x^2-y^2-\\frac{y}{4}\\right)dy$",
            "$=\\int_0^1\\left(\\frac{53}{6}-2x^2\\right)dx=\\frac{49}{6}$。"
          ],
          "answer": "$V=\\frac{49}{6}$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 76 页"
        },
        {
          "id": "e2-9-22",
          "sectionId": "dut-9-3",
          "label": "例 1",
          "problem": "计算 $I=\\iiint_\\Omega z\\,dxdydz$，其中 $\\Omega$ 是球面 $x^2+y^2+z^2=4$ 与抛物面 $x^2+y^2=3z$ 所围的立体。",
          "solution": [
            "由 $x=r\\cos\\theta$，$y=r\\sin\\theta$，$z=z$，知交线为 $r^2+z^2=4$，$r^2=3z$，$\\Rightarrow z=1$，$r=\\sqrt{3}$。",
            "把闭区域 $\\Omega$ 投影到 $xOy$ 面上，得 $\\Omega:\\frac{r^2}{3}\\leqslant z\\leqslant\\sqrt{4-r^2}$，$0\\leqslant r\\leqslant\\sqrt{3}$，$0\\leqslant\\theta\\leqslant2\\pi$。",
            "$I=\\int_0^{2\\pi} d\\theta\\int_0^{\\sqrt{3}} dr\\int_{\\frac{r^2}{3}}^{\\sqrt{4-r^2}} r\\cdot z\\,dz=\\frac{13}{4}\\pi$。"
          ],
          "answer": "$I=\\frac{13}{4}\\pi$。",
          "editorNote": "课件此页把中间一次积分的微元写作 dρ，与积分限中的变量 r 不一致；此处统一写为 dr，结果不变。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 74–75 页"
        },
        {
          "id": "e2-9-23",
          "sectionId": "dut-9-3",
          "label": "例 2",
          "problem": "求三重积分 $I=\\iiint_\\Omega x^2y^2z\\,dv$，其中 $\\Omega$ 是由曲面 $2z=x^2+y^2$ 及平面 $z=2$ 所围。",
          "solution": [
            "利用柱面坐标 $x=r\\cos\\theta$，$y=r\\sin\\theta$：$I=\\iiint_\\Omega x^2y^2z\\,dxdydz=\\iiint_\\Omega z\\,r^4\\cos^2\\theta\\sin^2\\theta\\cdot r\\,dr\\,d\\theta\\,dz$",
            "$=\\iint_D r^5\\cos^2\\theta\\sin^2\\theta\\,dr\\,d\\theta\\int_{\\frac{r^2}{2}}^{2} z\\,dz=\\iint_D r^5\\cos^2\\theta\\sin^2\\theta\\cdot\\frac{1}{2}\\left(4-\\frac{1}{4}r^4\\right)dr\\,d\\theta$，",
            "$I=\\frac{1}{2}\\int_0^{2\\pi} \\cos^2\\theta\\sin^2\\theta\\,d\\theta\\int_0^2\\left(4-\\frac{1}{4}r^4\\right)r^5\\,dr=2\\int_0^{\\frac{\\pi}{2}}\\cos^2\\theta(1-\\cos^2\\theta)d\\theta\\cdot\\frac{256}{15}$",
            "$=2\\cdot\\frac{\\pi}{4}\\left(1-\\frac{3}{4}\\right)\\cdot\\frac{256}{15}=\\frac{32}{15}\\pi$。"
          ],
          "answer": "$I=\\frac{32}{15}\\pi$。",
          "editorNote": "课件倒数第二行把 $\\frac{256}{15}$ 写在积分号之前，末行又略去该数值而直接给出结果；此处按课件原解顺序整理，各数值均照课件原样录入。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 77 页"
        }
      ]
    },
    {
      "id": "dut-9-4",
      "chapterId": "dut-ch9",
      "number": "9.4",
      "title": "对弧长曲线积分的概念与性质",
      "intro": "从曲线形构件的质量问题出发，用“分割、近似、求和、取极限”引入对弧长的曲线积分（第一类曲线积分），掌握其定义、记号、存在条件以及线性性、可加性、几何度量性、绝对可积性和中值定理等性质。",
      "sources": [
        "高等数学（下）课件-第9章.pptx"
      ],
      "cards": [
        {
          "id": "c2-9-29",
          "sectionId": "dut-9-4",
          "kind": "method",
          "title": "引例：曲线形构件的质量",
          "brief": "线密度 ρ(x,y) 连续变化的曲线弧 AB，分割后每一小段质量近似为 ρ(xᵢ,yᵢ)Δsᵢ，求和取极限得 m=lim Σρ(xᵢ,yᵢ)Δsᵢ。",
          "body": [
            "在设计曲线形构件时，为了合理使用材料，应根据构件各部分受力的情况，把构件上各点处的粗细程度设计得不完全一样，因此可以认为这构件的线密度（单位长度的质量）是变量。",
            "假设在 $xOy$ 平面上有一曲线状构件，设曲线弧 $\\overline{AB}$ 的长为 $l$，线密度为连续函数 $\\rho=\\rho(x,y)$，$(x,y)\\in\\overline{AB}$。若线密度 $\\rho$ 是常数（均匀质体），则构件的质量为 $M=\\rho l$；若线密度 $\\rho=\\rho(x,y)$ 是变量（非均匀质体），则不能用上述方法直接计算它的质量。",
            "可用点 $M_1,M_2,\\cdots,M_{n-1}$ 将曲线弧 $AB$ 分成 $n$ 个小弧段 $\\Delta s_i$（$\\Delta s_i$ 也表示该小弧段的弧长）。由于线密度连续变化，只要小段长度足够短，就可以用这一小段上任一点处的线密度代替这一小段上其他各点处的线密度，即任取 $(x_i,y_i)\\in\\Delta s_i$，得这小段构件质量 $\\Delta m_i$ 的近似值 $\\rho(x_i,y_i)\\Delta s_i$。",
            "从而曲线状构件的质量为 $m=\\sum_{i=1}^{n}\\Delta m_i\\approx\\sum_{i=1}^{n}\\rho(x_i,y_i)\\Delta s_i$。取 $\\lambda=\\max_{1\\leqslant i\\leqslant n}\\{\\Delta s_i\\}$，当分点无限增多且 $\\lambda\\to0$ 时，此和式极限就是该曲线状构件的质量 $m=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}\\rho(x_i,y_i)\\Delta s_i$。"
          ],
          "formulas": [
            "M=\\rho l\\ (\\rho\\text{ 为常数})",
            "m\\approx\\sum_{i=1}^{n}\\rho(x_i,y_i)\\Delta s_i",
            "m=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}\\rho(x_i,y_i)\\Delta s_i"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 80–82 页"
        },
        {
          "id": "c2-9-30",
          "sectionId": "dut-9-4",
          "kind": "definition",
          "title": "对弧长的曲线积分（第一类曲线积分）的定义",
          "brief": "f(x,y) 在光滑曲线弧 L 上有界，若 lim Σf(xᵢ,yᵢ)Δsᵢ 存在，则称此极限为 f 在 L 上对弧长的曲线积分，记作 ∫L f(x,y)ds；闭曲线上记作 ∮。",
          "body": [
            "设 $L$ 为 $xOy$ 平面上一条光滑（或分段光滑）的曲线弧，函数 $f(x,y)$ 在 $L$ 上有界。在 $L$ 上任意取点 $M_1$、$M_2$、$\\cdots$、$M_{n-1}$ 将 $L$ 分成 $n$ 段小弧，记 $\\Delta s_i=\\widehat{M_{i-1}M_i}$（$\\Delta s_i$ 也为该段的弧长），任取 $(x_i,y_i)\\in\\Delta s_i$，$\\lambda=\\max_{1\\leqslant i\\leqslant n}\\{\\Delta s_i\\}$。",
            "若 $\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}f(x_i,y_i)\\Delta s_i$ 存在，则称此极限为函数 $f(x,y)$ 在 $L$ 上对弧长的曲线积分（第一类曲线积分），记作 $\\int_L f(x,y)ds$。",
            "若 $L$ 是封闭曲线，则通常记为 $\\oint_L f(x,y)ds$。可以证明：若 $f(x,y)$ 在曲线弧 $L$ 上连续，则 $\\int_L f(x,y)ds$ 存在；以后总假定 $f(x,y)$ 在曲线弧 $L$ 上连续。",
            "上述定义完全可以推广到空间曲线 $\\Gamma$ 的情形：$\\int_{\\Gamma} f(x,y,z)ds=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}f(x_i,y_i,z_i)\\Delta s_i$。"
          ],
          "formulas": [
            "\\int_L f(x,y)ds=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}f(x_i,y_i)\\Delta s_i",
            "\\int_{\\Gamma} f(x,y,z)ds=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}f(x_i,y_i,z_i)\\Delta s_i"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 83–84 页"
        },
        {
          "id": "c2-9-31",
          "sectionId": "dut-9-4",
          "kind": "formula",
          "title": "性质 1–2：线性性与对弧段的可加性",
          "brief": "常数可以提出，和差可拆；曲线弧 L 由 L₁ 和 L₂ 组成时，积分等于各段积分之和。",
          "body": [
            "对弧长的曲线积分与定积分、重积分有着完全类似的性质。",
            "性质 1（线性性）：设 $\\alpha$、$\\beta$ 是常数，则 $\\int_L[\\alpha f(x,y)+\\beta g(x,y)]ds=\\alpha\\int_L f(x,y)ds+\\beta\\int_L g(x,y)ds$。",
            "性质 2（对区间的可加性）：设曲线弧 $L$ 由 $L_1$ 和 $L_2$ 组成，则 $\\int_L f(x,y)ds=\\int_{L_1}f(x,y)ds+\\int_{L_2}f(x,y)ds$。"
          ],
          "formulas": [
            "\\int_L [\\alpha f(x,y)+\\beta g(x,y)]ds=\\alpha\\int_L f(x,y)ds+\\beta\\int_L g(x,y)ds",
            "\\int_L f(x,y)ds=\\int_{L_1} f(x,y)ds+\\int_{L_2} f(x,y)ds"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 85 页"
        },
        {
          "id": "c2-9-32",
          "sectionId": "dut-9-4",
          "kind": "formula",
          "title": "性质 3–5：几何度量性、绝对可积性与中值定理",
          "brief": "∫L ds 等于 L 的弧长；|∫L f ds|≤∫L|f|ds；f 在 L 上连续时存在 (ξ,η)∈L 使 ∫L f ds=f(ξ,η)s。",
          "body": [
            "性质 3（几何度量性）：$\\int_L ds=L$ 的弧长。",
            "性质 4（绝对可积性）：若 $f(x,y)$ 对弧长 $L$ 的曲线积分存在，则 $|f(x,y)|$ 对弧长 $L$ 的曲线积分存在，且有 $\\left|\\int_L f(x,y)ds\\right|\\leqslant\\int_L|f(x,y)|ds$。",
            "性质 5（积分中值定理）：若 $f(x,y)$ 在 $L$ 上连续，则存在 $(\\xi,\\eta)\\in L$，使得 $\\int_L f(x,y)ds=f(\\xi,\\eta)s$，其中 $s$ 为 $L$ 的弧长。"
          ],
          "formulas": [
            "\\int_L ds=s\\ (L\\text{ 的弧长})",
            "\\left|\\int_L f(x,y)ds\\right|\\leqslant\\int_L |f(x,y)|ds",
            "\\int_L f(x,y)ds=f(\\xi,\\eta)s"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 86 页"
        },
        {
          "id": "c2-9-33",
          "sectionId": "dut-9-4",
          "kind": "theorem",
          "title": "定理 1：参数方程下对弧长曲线积分的计算公式",
          "brief": "L: x=φ(t)、y=ψ(t)（α≤t≤β），φ'²+ψ'²≠0，则 ∫L f ds=∫_α^β f(φ(t),ψ(t))√(φ'²(t)+ψ'²(t)) dt，且 α<β。",
          "body": [
            "设二元函数 $f(x,y)$ 在曲线弧 $L$ 上连续，平面曲线 $L=\\widehat{AB}$ 的参数方程为 $\\begin{cases}x=\\varphi(t)\\\\ y=\\psi(t)\\end{cases}$，$\\alpha\\leqslant t\\leqslant\\beta$，其中 $\\varphi(t)$、$\\psi(t)$ 及 $\\varphi'(t)$、$\\psi'(t)$ 在 $[\\alpha,\\beta]$ 连续，且 $\\varphi'^2(t)+\\psi'^2(t)\\ne0$，则曲线积分可化为定积分（$\\alpha<\\beta$）。定理的证明从略。",
            "注：计算 $\\int_L f(x,y)ds$ 时，只需将 $x,y,ds$ 依次替换为 $\\varphi(t)$，$\\psi(t)$，$\\sqrt{\\varphi'^2(t)+\\psi'^2(t)}\\,dt$，然后从 $\\alpha$ 到 $\\beta$ 作定积分即可。",
            "必须注意的是积分的下限 $\\alpha$ 一定小于积分上限 $\\beta$。"
          ],
          "formulas": [
            "\\int_L f(x,y)ds=\\int_{\\alpha}^{\\beta} f(\\varphi(t),\\psi(t))\\sqrt{\\varphi'^2(t)+\\psi'^2(t)}\\,dt\\qquad(\\alpha<\\beta)"
          ],
          "tips": [
            "对弧长的曲线积分与方向无关，下限一定小于上限。"
          ],
          "exampleIds": [
            "e2-9-25",
            "e2-9-26"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 88–89 页"
        },
        {
          "id": "c2-9-34",
          "sectionId": "dut-9-4",
          "kind": "formula",
          "title": "曲线方程为 y=y(x) 时的计算公式",
          "brief": "L: y=y(x)（a≤x≤b），y(x) 有连续一阶导数，则 ∫L f ds=∫ₐᵇ f(x,y(x))√(1+y'²(x)) dx。",
          "body": [
            "如果平面曲线 $L=\\widehat{AB}$ 的方程为 $y=y(x)$，$a\\leqslant x\\leqslant b$（$a<b$），其中 $y(x)$ 在 $[a,b]$ 上具有一阶连续导数，$f(x,y)$ 在 $L$ 上连续，则把 $y=y(x)$ 看作 $\\begin{cases}x=x\\\\ y=y(x)\\end{cases}$（$a\\leqslant x\\leqslant b$），再利用参数方程下的公式即可。"
          ],
          "formulas": [
            "\\int_L f(x,y)ds=\\int_a^b f(x,y(x))\\sqrt{1+y'^2(x)}\\,dx"
          ],
          "exampleIds": [
            "e2-9-24"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 89–90 页"
        },
        {
          "id": "c2-9-35",
          "sectionId": "dut-9-4",
          "kind": "formula",
          "title": "曲线方程为极坐标方程时的计算公式",
          "brief": "L: r=r(θ)（α≤θ≤β），则 ∫L f ds=∫_α^β f(r cosθ,r sinθ)√(r²(θ)+r'²(θ)) dθ，弧长元素 ds=√(r²+r'²)dθ。",
          "body": [
            "如果平面曲线 $L=\\widehat{AB}$ 的方程用极坐标表示：$r=r(\\theta)$，$\\alpha\\leqslant\\theta\\leqslant\\beta$（$\\alpha<\\beta$），其中 $r(\\theta)$ 在 $[\\alpha,\\beta]$ 上具有一阶连续导数，$f(x,y)$ 在 $L$ 上连续，则曲线积分可化为关于 $\\theta$ 的定积分。",
            "注：可以把极坐标转化为参数方程形式 $\\begin{cases}x=r(\\theta)\\cos\\theta\\\\ y=r(\\theta)\\sin\\theta\\end{cases}$（$\\alpha\\leqslant\\theta\\leqslant\\beta$），再利用参数方程下的公式（1）。",
            "对空间曲线弧 $\\Gamma$ 上的曲线积分 $\\int_{\\Gamma}f(x,y,z)ds$，有着相似的计算结果。"
          ],
          "formulas": [
            "ds=\\sqrt{r^2(\\theta)+r'^2(\\theta)}\\,d\\theta",
            "\\int_L f(x,y)ds=\\int_{\\alpha}^{\\beta} f(r(\\theta)\\cos\\theta,r(\\theta)\\sin\\theta)\\sqrt{r^2(\\theta)+r'^2(\\theta)}\\,d\\theta"
          ],
          "tips": [
            "课件“拓展训练”例 2 中弧长元素一行把 $ds$ 误写为 $d\\theta$，正确写法为 $ds=\\sqrt{r^2+r'^2}\\,d\\theta$，本卡片按正确式书写。"
          ],
          "exampleIds": [
            "e2-9-27",
            "e2-9-31"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 90–91 页"
        },
        {
          "id": "c2-9-36",
          "sectionId": "dut-9-4",
          "kind": "theorem",
          "title": "定理 2：空间曲线上对弧长曲线积分的计算公式",
          "brief": "Γ: x=φ(t)、y=ψ(t)、z=ω(t)（α≤t≤β），φ'²+ψ'²+ω'²≠0，则 ∫Γ f ds=∫_α^β f(φ,ψ,ω)√(φ'²+ψ'²+ω'²) dt（α<β）。",
          "body": [
            "设三元函数 $f(x,y,z)$ 在空间曲线弧 $\\Gamma$ 上连续，空间曲线 $\\Gamma=\\widehat{AB}$ 的参数方程为 $\\begin{cases}x=\\varphi(t)\\\\ y=\\psi(t)\\\\ z=\\omega(t)\\end{cases}$，$\\alpha\\leqslant t\\leqslant\\beta$，其中 $\\varphi(t)$、$\\psi(t)$、$\\omega(t)$ 及 $\\varphi'(t)$、$\\psi'(t)$、$\\omega'(t)$ 在 $[\\alpha,\\beta]$ 上连续，且 $\\varphi'^2(t)+\\psi'^2(t)+\\omega'^2(t)\\ne0$，则曲线积分可化为定积分（$\\alpha<\\beta$）。定理的证明从略。"
          ],
          "formulas": [
            "\\int_{\\Gamma} f(x,y,z)ds=\\int_{\\alpha}^{\\beta} f(\\varphi(t),\\psi(t),\\omega(t))\\sqrt{\\varphi'^2(t)+\\psi'^2(t)+\\omega'^2(t)}\\,dt\\qquad(\\alpha<\\beta)"
          ],
          "exampleIds": [
            "e2-9-28",
            "e2-9-29",
            "e2-9-30"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 95 页"
        }
      ],
      "examples": [
        {
          "id": "e2-9-24",
          "sectionId": "dut-9-4",
          "label": "例 1",
          "problem": "计算曲线积分 $I=\\int_L y^2\\,ds$，其中 $L$ 由 $y=e^x$（$0\\leqslant x\\leqslant1$）所决定。",
          "solution": [
            "$I=\\int_0^1 e^{2x}\\sqrt{1+e^{2x}}\\,dx=\\frac{1}{2}\\int_0^1\\sqrt{1+e^{2x}}\\,d(e^{2x}+1)$",
            "$=\\frac{1}{3}\\sqrt{(1+e^{2x})^3}\\Big|_0^1=\\frac{1}{3}\\sqrt{(1+e^2)^3}-\\frac{2}{3}\\sqrt{2}$。"
          ],
          "answer": "$I=\\frac{1}{3}\\sqrt{(1+e^2)^3}-\\frac{2}{3}\\sqrt{2}$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 92 页"
        },
        {
          "id": "e2-9-25",
          "sectionId": "dut-9-4",
          "label": "例 2",
          "problem": "设 $L$ 的参数方程为 $\\begin{cases}x=R\\cos\\theta\\\\ y=R\\sin\\theta\\end{cases}$（$0\\leqslant\\theta\\leqslant\\pi$，$R>0$），求曲线积分 $I=\\int_L x^2(1+y^2)\\,ds$。",
          "solution": [
            "$ds=\\sqrt{R^2\\sin^2\\theta+R^2\\cos^2\\theta}\\,d\\theta=R\\,d\\theta$。",
            "$I=\\int_0^{\\pi} R^2\\cos^2\\theta(1+R^2\\sin^2\\theta)\\cdot R\\,d\\theta=R^3\\int_0^{\\pi}\\cos^2\\theta\\,d\\theta+R^5\\int_0^{\\pi}\\cos^2\\theta\\sin^2\\theta\\,d\\theta$",
            "$=R^3\\cdot\\frac{\\pi}{2}+R^5\\cdot\\frac{\\pi}{8}$。"
          ],
          "answer": "$I=\\frac{\\pi}{2}R^3+\\frac{\\pi}{8}R^5$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 93 页"
        },
        {
          "id": "e2-9-26",
          "sectionId": "dut-9-4",
          "label": "例 3",
          "problem": "计算曲线积分 $\\oint_L \\sqrt{x^2+y^2}\\,ds$，其中 $L:x^2+y^2=ax$（$a>0$）。",
          "solution": [
            "这道题也可以像例 2 一样用圆的参数方程来做，现在选择极坐标，要注意两种方程的差别。",
            "设 $\\begin{cases}x=r\\cos\\theta\\\\ y=r\\sin\\theta\\end{cases}$，$L:r=a\\cos\\theta$（$-\\frac{\\pi}{2}\\leqslant\\theta\\leqslant\\frac{\\pi}{2}$），即 $\\begin{cases}x=a\\cos^2\\theta\\\\ y=a\\cos\\theta\\sin\\theta\\end{cases}$，$ds=a\\,d\\theta$。",
            "则 $\\oint_L \\sqrt{x^2+y^2}\\,ds=\\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}} a^2\\cos\\theta\\,d\\theta=2a^2$。"
          ],
          "answer": "$2a^2$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 94 页"
        },
        {
          "id": "e2-9-27",
          "sectionId": "dut-9-4",
          "label": "例 4",
          "problem": "求螺旋曲线第一旋 $L:\\begin{cases}x=a\\cos t\\\\ y=a\\sin t\\\\ z=bt\\end{cases}$（$0\\leqslant t\\leqslant2\\pi$）的弧长，其中 $a>0$，$b>0$。",
          "solution": [
            "$ds=\\sqrt{(-a\\sin t)^2+(a\\cos t)^2+b^2}\\,dt=\\sqrt{a^2+b^2}\\,dt$。",
            "$\\int_L 1\\,ds=\\int_0^{2\\pi}\\sqrt{a^2+b^2}\\,dt=2\\pi\\sqrt{a^2+b^2}$。"
          ],
          "answer": "弧长为 $2\\pi\\sqrt{a^2+b^2}$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 96 页"
        },
        {
          "id": "e2-9-28",
          "sectionId": "dut-9-4",
          "label": "例 5",
          "problem": "设 $L$ 的参数方程为 $\\begin{cases}x=t\\\\ y=\\frac{3}{\\sqrt{2}}t^2\\\\ z=t^3\\end{cases}$（$0\\leqslant t\\leqslant1$），试求曲线积分 $I=\\int_L (x+z)\\,ds$。",
          "solution": [
            "$ds=\\sqrt{1+(3\\sqrt{2}t)^2+(3t^2)^2}\\,dt=\\sqrt{1+18t^2+9t^4}\\,dt$。",
            "$I=\\int_0^1 (t+t^3)\\sqrt{1+18t^2+9t^4}\\,dt=\\frac{1}{54}(1+18t^2+9t^4)^{3/2}\\Big|_0^1=\\frac{1}{54}(56\\sqrt{7}-1)$。"
          ],
          "answer": "$I=\\frac{56\\sqrt{7}-1}{54}$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 97 页"
        },
        {
          "id": "e2-9-29",
          "sectionId": "dut-9-4",
          "label": "例 6",
          "problem": "求 $I=\\int_{\\Gamma} x^2\\,ds$，其中 $\\Gamma$ 为球面 $x^2+y^2+z^2=a^2$ 被平面 $x+y+z=0$ 所截得的圆周。",
          "solution": [
            "由对称性，知 $\\int_{\\Gamma} x^2\\,ds=\\int_{\\Gamma} y^2\\,ds=\\int_{\\Gamma} z^2\\,ds$，",
            "所以 $I=\\frac{1}{3}\\int_{\\Gamma}(x^2+y^2+z^2)\\,ds=\\frac{1}{3}\\int_{\\Gamma} a^2\\,ds=\\frac{a^2}{3}\\int_{\\Gamma} ds=\\frac{2\\pi a^3}{3}$，",
            "其中 $\\int_{\\Gamma} ds=2\\pi a$ 为球面的大圆周长。"
          ],
          "answer": "$I=\\frac{2\\pi a^3}{3}$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 98 页"
        },
        {
          "id": "e2-9-30",
          "sectionId": "dut-9-4",
          "label": "例 7",
          "problem": "计算曲线积分 $\\oint_L (x+y)\\,ds$，其中 $L$ 为连接三点 $O(0,0)$、$A(1,0)$、$B(1,1)$ 的封闭折线段 $OABO$。",
          "solution": [
            "$\\oint_L (x+y)ds=\\int_{\\overline{OA}}(x+y)ds+\\int_{\\overline{AB}}(x+y)ds+\\int_{\\overline{BO}}(x+y)ds$。",
            "在 $\\overline{OA}$ 上，$y=0$（$0\\leqslant x\\leqslant1$），$ds=dx$，$\\int_{\\overline{OA}}(x+y)ds=\\int_0^1 x\\,dx=\\frac{1}{2}$；",
            "在 $\\overline{AB}$ 上，$x=1$（$0\\leqslant y\\leqslant1$），$ds=dy$，$\\int_{\\overline{AB}}(x+y)ds=\\int_0^1 (1+y)\\,dy=\\frac{3}{2}$；",
            "在 $\\overline{BO}$ 上，$y=x$（$0\\leqslant x\\leqslant1$），$ds=\\sqrt{1+1^2}\\,dx=\\sqrt{2}\\,dx$，$\\int_{\\overline{BO}}(x+y)ds=\\int_0^1 2x\\sqrt{2}\\,dx=\\sqrt{2}$。",
            "故 $\\oint_L (x+y)ds=\\frac{1}{2}+\\frac{3}{2}+\\sqrt{2}=2+\\sqrt{2}$。"
          ],
          "answer": "$2+\\sqrt{2}$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 99 页"
        },
        {
          "id": "e2-9-31",
          "sectionId": "dut-9-4",
          "label": "例 8",
          "problem": "求 $I=\\int_L y\\,ds$，其中 $L$ 为心形线 $r=a(1+\\cos\\theta)$（$a>0$）的上半部分。",
          "solution": [
            "$\\begin{cases}x=r(\\theta)\\cos\\theta\\\\ y=r(\\theta)\\sin\\theta\\end{cases}$（$0\\leqslant\\theta\\leqslant\\pi$），",
            "$ds=\\sqrt{r^2(\\theta)+[r'(\\theta)]^2}\\,d\\theta=\\sqrt{a^2(1+\\cos\\theta)^2+(-a\\sin\\theta)^2}\\,d\\theta=\\sqrt{2a^2(1+\\cos\\theta)}\\,d\\theta=2a\\cos\\frac{\\theta}{2}\\,d\\theta$，",
            "$I=\\int_L y\\,ds=\\int_0^{\\pi} a(1+\\cos\\theta)\\sin\\theta\\cdot2a\\cos\\frac{\\theta}{2}\\,d\\theta$",
            "$=8a^2\\int_0^{\\pi}\\cos^4\\frac{\\theta}{2}\\sin\\frac{\\theta}{2}\\,d\\theta=8a^2\\left(-\\frac{1}{5}\\cos^5\\frac{\\theta}{2}\\cdot2\\right)\\Big|_0^{\\pi}=\\frac{16}{5}a^2$。"
          ],
          "answer": "$I=\\frac{16}{5}a^2$。",
          "editorNote": "课件弧长元素一行把 $ds=\\sqrt{r^2+r'^2}\\,d\\theta$ 中的 $ds$ 误写为 $d\\theta$，此处按正确写法 $ds=\\sqrt{r^2(\\theta)+[r'(\\theta)]^2}\\,d\\theta$ 录入，其余与课件一致。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 100 页"
        }
      ]
    },
    {
      "id": "dut-9-5",
      "chapterId": "dut-ch9",
      "number": "9.5",
      "title": "对坐标的曲线积分的概念",
      "intro": "从变力沿曲线作功问题引入对坐标的曲线积分（第二类曲线积分），掌握其定义、组合形式与向量形式、向空间曲线的推广以及线性性、可加性和方向性。",
      "sources": [
        "高等数学（下）课件-第9章.pptx"
      ],
      "cards": [
        {
          "id": "c2-9-37",
          "sectionId": "dut-9-5",
          "kind": "method",
          "title": "引例：变力沿曲线作功",
          "brief": "常力沿直线作功 W=F·AB；变力 F(x,y)=P i+Q j 沿曲线 AB 作功，分割小弧段后 Δwᵢ≈P(ξᵢ,ηᵢ)Δxᵢ+Q(ξᵢ,ηᵢ)Δyᵢ，取极限得 W。",
          "body": [
            "在定积分中质点受变力 $F=F(x)$（方向与 $x$ 正向一致）作用沿 $x$ 轴从点 $A$ 运动到点 $B$，所作的功为 $W=\\int_a^b F(x)\\,dx$。",
            "若 $F$ 为常力，质点沿有向线段 $\\overline{AB}$ 从点 $A$ 运动到点 $B$，设 $\\theta$ 为 $F$ 与 $\\overline{AB}$ 的夹角，则 $W=|F|\\cos\\theta\\,|\\overline{AB}|=F\\cdot\\overline{AB}$。",
            "现在考虑质点受变力 $F(x,y)=P(x,y)\\mathbf{i}+Q(x,y)\\mathbf{j}$ 作用沿平面曲线 $L=\\widehat{AB}$ 运动作功问题。将 $\\widehat{AB}$ 任意地分成 $n$ 个小弧段 $\\Delta s_i=\\widehat{M_{i-1}M_i}$，当每个小弧段的长度很小时，以 $F(\\xi_i,\\eta_i)=P(\\xi_i,\\eta_i)\\mathbf{i}+Q(\\xi_i,\\eta_i)\\mathbf{j}$ 近似代替小弧段 $\\widehat{M_{i-1}M_i}$ 上各点处的力。",
            "于是 $\\Delta w_i\\approx\\vec{F}(\\xi_i,\\eta_i)\\cdot\\overrightarrow{M_{i-1}M_i}=(P(\\xi_i,\\eta_i),Q(\\xi_i,\\eta_i))\\cdot(\\Delta x_i,\\Delta y_i)=P(\\xi_i,\\eta_i)\\Delta x_i+Q(\\xi_i,\\eta_i)\\Delta y_i$。",
            "于是 $W\\approx\\sum_{i=1}^{n}[P(\\xi_i,\\eta_i)\\Delta x_i+Q(\\xi_i,\\eta_i)\\Delta y_i]$，令 $\\lambda=\\max_{1\\leqslant i\\leqslant n}\\{\\Delta s_i\\}\\to0$，得 $W=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}[P(\\xi_i,\\eta_i)\\Delta x_i+Q(\\xi_i,\\eta_i)\\Delta y_i]$。"
          ],
          "formulas": [
            "W=\\int_a^b F(x)\\,dx",
            "W=|F|\\cos\\theta\\,|\\overline{AB}|=F\\cdot\\overline{AB}",
            "W=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}[P(\\xi_i,\\eta_i)\\Delta x_i+Q(\\xi_i,\\eta_i)\\Delta y_i]"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 103–106 页"
        },
        {
          "id": "c2-9-38",
          "sectionId": "dut-9-5",
          "kind": "definition",
          "title": "对坐标的曲线积分（第二类曲线积分）的定义",
          "brief": "沿有向曲线 L 插入分点，Δxᵢ=xᵢ−xᵢ₋₁，若 lim ΣP(ξᵢ,ηᵢ)Δxᵢ 存在，称为 P 在 L 上对坐标 x 的曲线积分 ∫L P dx；同理有 ∫L Q dy。",
          "body": [
            "设 $L$ 为 $xOy$ 面内从点 $A$ 到点 $B$ 的一条有向光滑曲线弧，函数 $P(x,y)$、$Q(x,y)$ 在 $L$ 上有界。在 $L$ 上沿 $L$ 的方向任意插入一点列 $M_1(x_1,y_1),M_2(x_2,y_2),\\cdots,M_{n-1}(x_{n-1},y_{n-1})$ 把 $L$ 分成 $n$ 个有向小弧段 $\\Delta s_i=\\widehat{M_{i-1}M_i}$（$i=1,2,\\cdots,n$），其中 $M_0(x_0,y_0)=A$，$M_n(x_n,y_n)=B$。",
            "设 $\\Delta x_i=x_i-x_{i-1}$，$\\Delta y_i=y_i-y_{i-1}$，任取 $(\\xi_i,\\eta_i)\\in\\Delta s_i$。当各小弧段长度的最大值 $\\lambda=\\max_{1\\leqslant i\\leqslant n}\\{\\Delta s_i\\}\\to0$ 时，若 $\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}P(\\xi_i,\\eta_i)\\Delta x_i$ 存在，则称此极限为函数 $P(x,y)$ 在有向曲线弧 $L$ 上对坐标 $x$ 的曲线积分，记作 $\\int_L P(x,y)\\,dx$。",
            "同理，若 $\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}Q(\\xi_i,\\eta_i)\\Delta y_i$ 存在，则称此极限为函数 $Q(x,y)$ 在有向曲线弧 $L$ 上对坐标 $y$ 的曲线积分，记作 $\\int_L Q(x,y)\\,dy$。其中 $P(x,y)$、$Q(x,y)$ 称为被积函数，$L$ 称为有向曲线弧段或有向积分路径。以上两个积分也称为第二类曲线积分。"
          ],
          "formulas": [
            "\\int_L P(x,y)\\,dx=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}P(\\xi_i,\\eta_i)\\Delta x_i",
            "\\int_L Q(x,y)\\,dy=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}Q(\\xi_i,\\eta_i)\\Delta y_i"
          ],
          "tips": [
            "课件第二个定义的文字“对坐标 $x$ 的曲线积分”应为“对坐标 $y$ 的曲线积分”，此处按正确表述书写。"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 107–108 页"
        },
        {
          "id": "c2-9-39",
          "sectionId": "dut-9-5",
          "kind": "formula",
          "title": "存在条件、组合形式与向量形式",
          "brief": "P、Q 在有向曲线弧 L 上连续时积分存在；两个积分常合并写成 ∫L P dx+Q dy，向量形式为 ∫L F·dr，变力作功 W=∫L P dx+Q dy。",
          "body": [
            "如果是分段光滑的有向曲线弧，那么规定函数在 $L$ 上对坐标的曲线积分等于该函数在 $L$ 的各光滑弧上对坐标的曲线积分之和。此后总是假定有向积分曲线弧是光滑的或分段光滑的。",
            "可以证明，若 $P(x,y)$、$Q(x,y)$ 在有向曲线弧 $L$ 上连续，则 $\\int_L P(x,y)\\,dx$、$\\int_L Q(x,y)\\,dy$ 存在，且可记 $\\int_L P(x,y)\\,dx+\\int_L Q(x,y)\\,dy=\\int_L P(x,y)\\,dx+Q(x,y)\\,dy$。",
            "也可以写成向量形式 $\\int_L \\boldsymbol{F}(x,y)\\cdot d\\boldsymbol{r}$，其中 $\\boldsymbol{F}(x,y)=P(x,y)\\boldsymbol{i}+Q(x,y)\\boldsymbol{j}$ 为向量值函数，$d\\boldsymbol{r}=dx\\,\\boldsymbol{i}+dy\\,\\boldsymbol{j}$ 为有向曲线弧元素。",
            "根据定义与存在条件，质点受力场 $F(x,y)=P(x,y)\\boldsymbol{i}+Q(x,y)\\boldsymbol{j}$ 的作用沿平面曲线 $L=\\widehat{AB}$ 从点 $A$ 沿曲线移动到点 $B$ 时所做的功为 $W=\\int_L F\\cdot ds=\\int_{\\widehat{AB}} P(x,y)\\,dx+Q(x,y)\\,dy$，其中 $ds=(dx,dy)$。"
          ],
          "formulas": [
            "\\int_L P(x,y)\\,dx+\\int_L Q(x,y)\\,dy=\\int_L P(x,y)\\,dx+Q(x,y)\\,dy",
            "\\int_L \\boldsymbol{F}(x,y)\\cdot d\\boldsymbol{r}",
            "W=\\int_L F\\cdot ds=\\int_{\\widehat{AB}} P(x,y)\\,dx+Q(x,y)\\,dy"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 109–110 页"
        },
        {
          "id": "c2-9-40",
          "sectionId": "dut-9-5",
          "kind": "definition",
          "title": "空间有向曲线弧上的推广",
          "brief": "定义可推广到空间有向曲线弧 Γ：∫Γ P dx、∫Γ Q dy、∫Γ R dz，常合并写成 ∫Γ P dx+Q dy+R dz 或向量形式 ∫Γ A·dr。",
          "body": [
            "定义可以类似地推广到积分弧段为空间有向曲线弧 $\\Gamma$（总假定 $\\Gamma$ 光滑且具有有限长度）的情形。",
            "积分存在的条件、性质等都可以类似地推广到空间曲线弧的情形。应用中经常出现 $\\int_{\\Gamma} P\\,dx+\\int_{\\Gamma} Q\\,dy+\\int_{\\Gamma} R\\,dz$ 这种合并起来的形式，故也可简便地写成 $\\int_{\\Gamma} P(x,y,z)\\,dx+Q(x,y,z)\\,dy+R(x,y,z)\\,dz$。",
            "或者更简便地写成向量形式 $\\int_{\\Gamma}\\boldsymbol{A}(x,y,z)\\cdot d\\boldsymbol{r}$，其中 $\\boldsymbol{A}(x,y,z)=P\\boldsymbol{i}+Q\\boldsymbol{j}+R\\boldsymbol{k}$，$d\\boldsymbol{r}=dx\\,\\boldsymbol{i}+dy\\,\\boldsymbol{j}+dz\\,\\boldsymbol{k}$。"
          ],
          "formulas": [
            "\\int_{\\Gamma} P(x,y,z)\\,dx=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}P(\\xi_i,\\eta_i,\\zeta_i)\\Delta x_i",
            "\\int_{\\Gamma} Q(x,y,z)\\,dy=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}Q(\\xi_i,\\eta_i,\\zeta_i)\\Delta y_i",
            "\\int_{\\Gamma} R(x,y,z)\\,dz=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}R(\\xi_i,\\eta_i,\\zeta_i)\\Delta z_i",
            "\\int_{\\Gamma} \\boldsymbol{A}(x,y,z)\\cdot d\\boldsymbol{r}"
          ],
          "tips": [
            "课件第三个定义式右端写作 Δyᵢ，按对坐标 z 的积分应为 Δzᵢ，此处按正确式书写。"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 111–112 页"
        },
        {
          "id": "c2-9-41",
          "sectionId": "dut-9-5",
          "kind": "formula",
          "title": "对坐标的曲线积分的性质",
          "brief": "线性性；对弧段的可加性；方向性——沿反向弧 L⁻ 的积分等于沿 L 的积分的相反数。",
          "body": [
            "性质 1（线性）：设 $\\alpha$、$\\beta$ 是常数，则 $\\int_L[\\alpha\\boldsymbol{F}_1(x,y)+\\beta\\boldsymbol{F}_2(x,y)]\\,d\\boldsymbol{r}=\\alpha\\int_L\\boldsymbol{F}_1(x,y)\\,d\\boldsymbol{r}+\\beta\\int_L\\boldsymbol{F}_2(x,y)\\,d\\boldsymbol{r}$。",
            "性质 2（对区间的可加性）：设有向曲线弧 $L$ 由两段有向曲线弧 $L_1$ 和 $L_2$ 组成，则 $\\int_L\\boldsymbol{F}(x,y)\\,d\\boldsymbol{r}=\\int_{L_1}\\boldsymbol{F}(x,y)\\,d\\boldsymbol{r}+\\int_{L_2}\\boldsymbol{F}(x,y)\\,d\\boldsymbol{r}$。",
            "性质 3（方向性）：设 $L$ 是有向曲线弧，$L^-$ 是 $L$ 的反向曲线弧，则有 $\\int_{L^-}\\boldsymbol{F}(x,y)\\,d\\boldsymbol{r}=-\\int_L\\boldsymbol{F}(x,y)\\,d\\boldsymbol{r}$。"
          ],
          "formulas": [
            "\\int_L [\\alpha\\boldsymbol{F}_1+\\beta\\boldsymbol{F}_2]\\,d\\boldsymbol{r}=\\alpha\\int_L\\boldsymbol{F}_1\\,d\\boldsymbol{r}+\\beta\\int_L\\boldsymbol{F}_2\\,d\\boldsymbol{r}",
            "\\int_L\\boldsymbol{F}\\,d\\boldsymbol{r}=\\int_{L_1}\\boldsymbol{F}\\,d\\boldsymbol{r}+\\int_{L_2}\\boldsymbol{F}\\,d\\boldsymbol{r}",
            "\\int_{L^-}\\boldsymbol{F}(x,y)\\,d\\boldsymbol{r}=-\\int_L\\boldsymbol{F}(x,y)\\,d\\boldsymbol{r}"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 113 页"
        },
        {
          "id": "c2-9-42",
          "sectionId": "dut-9-5",
          "kind": "theorem",
          "title": "定理 1：参数方程下对坐标曲线积分的计算公式",
          "brief": "L: x=φ(t)、y=ψ(t)，t 单调地由 α（起点）变到 β（终点），则 ∫L P dx+Q dy=∫_α^β [P(φ,ψ)φ'(t)+Q(φ,ψ)ψ'(t)] dt。",
          "body": [
            "设 $P(x,y)$、$Q(x,y)$ 在有向曲线弧 $L$ 上有定义且连续，$L$ 的参数方程为 $\\begin{cases}x=\\varphi(t)\\\\ y=\\psi(t)\\end{cases}$。当参数 $t$ 单调地由 $\\alpha$ 变到 $\\beta$ 时，点 $M(x,y)$ 从 $L$ 的起点 $A$ 沿 $L$ 运动到终点 $B$，$\\varphi(t)$、$\\psi(t)$ 在以 $\\alpha$ 及 $\\beta$ 为端点的闭区间上具有一阶连续导数，且 $\\varphi'^2(t)+\\psi'^2(t)\\ne0$，则曲线积分 $\\int_L P(x,y)\\,dx+Q(x,y)\\,dy$ 存在，且可化为定积分。定理的证明从略。",
            "上述公式表明，计算 $\\int_L P(x,y)\\,dx+Q(x,y)\\,dy$ 时，只需把 $x,y,dx,dy$ 依次换为 $\\varphi(t)$，$\\psi(t)$，$\\varphi'(t)\\,dt$，$\\psi'(t)\\,dt$，然后从 $L$ 的起点所对应的参数值 $\\alpha$ 到 $L$ 的终点所对应的参数值 $\\beta$ 作定积分即可。"
          ],
          "formulas": [
            "\\int_L P(x,y)\\,dx+Q(x,y)\\,dy=\\int_{\\alpha}^{\\beta}[P(\\varphi(t),\\psi(t))\\varphi'(t)+Q(\\varphi(t),\\psi(t))\\psi'(t)]\\,dt"
          ],
          "tips": [
            "必须注意：积分下限 α 一定对应 L 的起点，积分上限 β 一定对应 L 的终点，α 不一定小于 β。"
          ],
          "exampleIds": [
            "e2-9-32",
            "e2-9-33",
            "e2-9-34",
            "e2-9-35"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 115–116 页"
        },
        {
          "id": "c2-9-43",
          "sectionId": "dut-9-5",
          "kind": "formula",
          "title": "曲线由 y=y(x) 给出时的计算公式",
          "brief": "L: y=y(x)，x 由 a（起点）到 b（终点），则 ∫L P dx+Q dy=∫ₐᵇ [P(x,y(x))+Q(x,y(x))y'(x)] dx。",
          "body": [
            "当平面曲线 $L=\\widehat{AB}$ 由 $y=y(x)$，$x:a\\to b$ 给出，其中 $a$ 对应起始点，$b$ 对应终点，$y(x)$ 在 $[a,b]$ 上具有一阶连续导数，$P(x,y)$、$Q(x,y)$ 在 $L$ 上连续，则把 $x$ 看作参数代入定理 1 即得。"
          ],
          "formulas": [
            "\\int_L P(x,y)\\,dx+Q(x,y)\\,dy=\\int_a^b [P(x,y(x))+Q(x,y(x))y'(x)]\\,dx"
          ],
          "exampleIds": [
            "e2-9-34"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 117 页"
        },
        {
          "id": "c2-9-44",
          "sectionId": "dut-9-5",
          "kind": "theorem",
          "title": "定理 2：空间曲线上对坐标曲线积分的计算公式",
          "brief": "Γ: x=φ(t)、y=ψ(t)、z=ω(t)，t 由 α（起点）到 β（终点），则 ∫Γ P dx+Q dy+R dz=∫_α^β [Pφ'+Qψ'+Rω'] dt。",
          "body": [
            "设空间曲线 $\\Gamma=\\widehat{AB}$ 的参数方程为 $\\begin{cases}x=\\varphi(t)\\\\ y=\\psi(t)\\\\ z=\\omega(t)\\end{cases}$，$t:\\alpha\\to\\beta$，其中 $\\alpha$ 对应起始点，$\\beta$ 对应终点，$\\varphi(t)$、$\\psi(t)$、$\\omega(t)$ 及 $\\varphi'(t)$、$\\psi'(t)$、$\\omega'(t)$ 在 $[\\alpha,\\beta]$ 连续，$P(x,y,z)$、$Q(x,y,z)$、$R(x,y,z)$ 在 $\\Gamma$ 上连续，则曲线积分可化为定积分。"
          ],
          "formulas": [
            "\\int_{\\Gamma} P\\,dx+Q\\,dy+R\\,dz=\\int_{\\alpha}^{\\beta}[P(\\varphi,\\psi,\\omega)\\varphi'(t)+Q(\\varphi,\\psi,\\omega)\\psi'(t)+R(\\varphi,\\psi,\\omega)\\omega'(t)]\\,dt"
          ],
          "tips": [
            "积分下限 α 一定对应于 Γ 的起点，积分上限 β 一定对应 Γ 的终点。"
          ],
          "exampleIds": [
            "e2-9-36"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 118 页"
        },
        {
          "id": "c2-9-45",
          "sectionId": "dut-9-5",
          "kind": "definition",
          "title": "有向曲线弧的切向量与方向余弦",
          "brief": "τ=(φ'(t),ψ'(t)) 是指向与有向曲线弧方向一致的切向量，cosα=φ'/√(φ'²+ψ'²)，cosβ=ψ'/√(φ'²+ψ'²)。",
          "body": [
            "设平面有向曲线弧 $L=\\widehat{AB}$ 的参数方程为 $\\begin{cases}x=\\varphi(t)\\\\ y=\\psi(t)\\end{cases}$，$t:\\alpha\\to\\beta$，其中 $\\alpha$ 对应起点 $A$，$\\beta$ 对应终点 $B$。不妨设 $\\alpha<\\beta$（若 $\\alpha>\\beta$，可令 $s=-t$），$\\varphi(t)$、$\\psi(t)$ 在 $[\\alpha,\\beta]$ 上具有一阶连续导数，且 $\\varphi'^2(t)+\\psi'^2(t)\\ne0$。",
            "$\\tau=(\\varphi'(t),\\psi'(t))$ 是曲线弧 $L$ 在点 $M(\\varphi(t),\\psi(t))$ 处的一个切向量，它的指向与参数 $t$ 的增长方向一致；当 $\\alpha<\\beta$ 时，这个指向就是有向曲线弧 $L=\\widehat{AB}$ 的方向。称这种指向与有向曲线弧的方向一致的切向量为有向曲线弧的切向量。",
            "于是有向曲线弧 $L=\\widehat{AB}$ 的切向量为 $\\tau=(\\varphi'(t),\\psi'(t))$，其方向余弦为 $\\cos\\alpha=\\frac{\\varphi'(t)}{\\sqrt{\\varphi'^2(t)+\\psi'^2(t)}}$，$\\cos\\beta=\\frac{\\psi'(t)}{\\sqrt{\\varphi'^2(t)+\\psi'^2(t)}}$。"
          ],
          "formulas": [
            "\\tau=(\\varphi'(t),\\psi'(t))",
            "\\cos\\alpha=\\frac{\\varphi'(t)}{\\sqrt{\\varphi'^2(t)+\\psi'^2(t)}},\\qquad \\cos\\beta=\\frac{\\psi'(t)}{\\sqrt{\\varphi'^2(t)+\\psi'^2(t)}}"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 126–127 页"
        },
        {
          "id": "c2-9-46",
          "sectionId": "dut-9-5",
          "kind": "theorem",
          "title": "两类曲线积分的关系",
          "brief": "∫L P dx+Q dy=∫L (P cosα+Q cosβ) ds，其中 α(x,y)、β(x,y) 为有向曲线弧 L 在点 (x,y) 处切向量的方向角。",
          "body": [
            "两类积分有着不同的背景及不同的特征，但在一定的条件下它们之间是有联系的。在定理条件下，对坐标的曲线积分 $\\int_L P(x,y)\\,dx+Q(x,y)\\,dy=\\int_{\\alpha}^{\\beta}[P(\\varphi(t),\\psi(t))\\varphi'(t)+Q(\\varphi(t),\\psi(t))\\psi'(t)]\\,dt$。",
            "另一方面，对弧长的曲线积分 $\\int_L (P\\cos\\alpha+Q\\cos\\beta)\\,ds=\\int_{\\alpha}^{\\beta}\\left[P(\\varphi(t),\\psi(t))\\frac{\\varphi'(t)}{\\sqrt{\\varphi'^2(t)+\\psi'^2(t)}}+Q(\\varphi(t),\\psi(t))\\frac{\\psi'(t)}{\\sqrt{\\varphi'^2(t)+\\psi'^2(t)}}\\right]\\sqrt{\\varphi'^2(t)+\\psi'^2(t)}\\,dt$",
            "$=\\int_{\\alpha}^{\\beta}[P(\\varphi(t),\\psi(t))\\varphi'(t)+Q(\\varphi(t),\\psi(t))\\psi'(t)]\\,dt$，两式右端相同，故 $\\int_L P\\,dx+Q\\,dy=\\int_L (P\\cos\\alpha+Q\\cos\\beta)\\,ds$。"
          ],
          "formulas": [
            "\\int_L P(x,y)\\,dx+Q(x,y)\\,dy=\\int_L (P\\cos\\alpha+Q\\cos\\beta)\\,ds",
            "\\int_{\\Gamma} P\\,dx+Q\\,dy+R\\,dz=\\int_{\\Gamma} (P\\cos\\alpha+Q\\cos\\beta+R\\cos\\gamma)\\,ds"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 126–129 页"
        },
        {
          "id": "c2-9-47",
          "sectionId": "dut-9-5",
          "kind": "formula",
          "title": "两类曲线积分关系的向量形式",
          "brief": "∫L A·dr=∫L A·τ ds=∫L A_τ ds，τ=(cosα,cosβ,cosγ) 为单位切向量，dr=τ ds 为有向曲线元，A_τ 为 A 在 τ 上的投影。",
          "body": [
            "两类曲线积分的关系也可用向量的形式表达：$\\int_L\\boldsymbol{A}\\cdot d\\boldsymbol{r}=\\int_L\\boldsymbol{A}\\cdot\\boldsymbol{\\tau}\\,ds$，或 $\\int_L\\boldsymbol{A}\\cdot d\\boldsymbol{r}=\\int_L A_{\\tau}\\,ds$。",
            "其中 $\\boldsymbol{A}=(P,Q,R)$，$\\boldsymbol{\\tau}=(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)$ 为有向曲线弧 $L$ 在点 $(x,y,z)$ 处的单位切向量，$d\\boldsymbol{r}=\\boldsymbol{\\tau}\\,ds=(dx,dy,dz)$ 称为有向曲线元，$A_{\\tau}$ 为向量 $\\boldsymbol{A}$ 在向量 $\\boldsymbol{\\tau}$ 上的投影。",
            "在空间有 $\\int_{\\Gamma} P\\,dx+Q\\,dy+R\\,dz=\\int_{\\Gamma}(P\\cos\\alpha+Q\\cos\\beta+R\\cos\\gamma)\\,ds$，其中 $\\alpha(x,y,z)$、$\\beta(x,y,z)$、$\\gamma(x,y,z)$ 为空间有向曲线弧 $\\Gamma$ 在点 $(x,y,z)$ 处的切向量的方向角。"
          ],
          "formulas": [
            "\\int_L \\boldsymbol{A}\\cdot d\\boldsymbol{r}=\\int_L \\boldsymbol{A}\\cdot\\boldsymbol{\\tau}\\,ds=\\int_L A_{\\tau}\\,ds",
            "d\\boldsymbol{r}=\\boldsymbol{\\tau}\\,ds=(dx,dy,dz)"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 129 页"
        }
      ],
      "examples": [
        {
          "id": "e2-9-32",
          "sectionId": "dut-9-5",
          "label": "例 1",
          "problem": "计算曲线积分 $\\int_L (2a-y)\\,dx+x\\,dy$，其中 $L$ 为摆线 $\\begin{cases}x=a(t-\\sin t)\\\\ y=a(1-\\cos t)\\end{cases}$（$0\\leqslant t\\leqslant2\\pi$）的一拱，$O$ 为起点，$A$ 为终点。",
          "solution": [
            "将曲线积分转化为关于参数 $t$ 的定积分来计算：",
            "$\\int_L (2a-y)\\,dx+x\\,dy=\\int_0^{2\\pi}\\left\\{[2a-a(1-\\cos t)]\\cdot a(1-\\cos t)+a(t-\\sin t)\\cdot a\\sin t\\right\\}dt=\\int_0^{2\\pi} a^2 t\\sin t\\,dt$",
            "$=-a^2(t\\cos t-\\sin t)\\Big|_0^{2\\pi}=-2\\pi a^2$。"
          ],
          "answer": "$-2\\pi a^2$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 119 页"
        },
        {
          "id": "e2-9-33",
          "sectionId": "dut-9-5",
          "label": "例 2",
          "problem": "计算 $I=\\int_L x^2\\,dy$，其中 $L$ 分别为：(1) 有向直线 $\\overline{AB}$；(2) 圆弧 $\\widehat{AB}$（沿顺时针方向）；(3) 有向折线 $\\overline{AOB}$。其中 $A(0,1)$，$B(1,0)$。",
          "solution": [
            "(1) $\\overline{AB}$ 为 $x+y=1$，即 $y=1-x$，$x:0\\to1$，则有 $I=-\\int_0^1 x^2\\,dx=-\\frac{1}{3}$。",
            "(2) $\\widehat{AB}$ 为 $\\begin{cases}x=\\cos\\theta\\\\ y=\\sin\\theta\\end{cases}$，$\\theta:\\frac{\\pi}{2}\\to0$，则有 $I=\\int_{\\frac{\\pi}{2}}^0 \\cos^2\\theta\\,d(\\sin\\theta)=-\\int_0^{\\frac{\\pi}{2}}(1-\\sin^2\\theta)\\,d(\\sin\\theta)=\\left[-\\sin\\theta+\\frac{1}{3}\\sin^3\\theta\\right]_0^{\\frac{\\pi}{2}}=-\\frac{2}{3}$。",
            "(3) $I=\\int_{\\overline{AO}} x^2\\,dy+\\int_{\\overline{OB}} x^2\\,dy=\\int_1^0 0\\,dy+\\int_0^1 x^2\\cdot0\\cdot dx=0$。",
            "注意：此例中三条路径起点与终点相同，路径不一样，曲线积分值不相等。"
          ],
          "answer": "(1) $-\\frac{1}{3}$；(2) $-\\frac{2}{3}$；(3) $0$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 120 页"
        },
        {
          "id": "e2-9-34",
          "sectionId": "dut-9-5",
          "label": "例 3",
          "problem": "计算曲线积分 $\\int_L 2xy\\,dx+x^2\\,dy$，其中 $L=\\widehat{OB}$ 分别为：(1) 从 $O(0,0)$ 沿直线到 $B(1,1)$；(2) 从 $O(0,0)$ 沿曲线 $y=x^3$ 到 $B(1,1)$；(3) 从 $O(0,0)$ 沿 $x$ 轴到 $C(1,0)$ 再沿直线到 $B(1,1)$；(4) 从 $O(0,0)$ 沿 $y$ 轴到 $D(0,1)$ 再沿直线到 $B(1,1)$。",
          "solution": [
            "(1) 直线 $L$ 的方程为 $y=x$，当 $x$ 由 0 变为 1 时，相应的点沿直线 $\\overline{OB}$ 从 $O$ 运动到点 $B$，于是 $\\int_L 2xy\\,dx+x^2\\,dy=\\int_0^1 (2x\\cdot x+x^2)\\,dx=\\int_0^1 3x^2\\,dx=[x^3]_0^1=1$。",
            "(2) 曲线 $L$ 的方程为 $y=x^3$，当 $x$ 由 0 变为 1 时，相应的点沿曲线 $\\overline{OB}$ 从 $O$ 运动到点 $B$，于是 $\\int_L 2xy\\,dx+x^2\\,dy=\\int_0^1 (2x\\cdot x^3+x^2\\cdot3x^2)\\,dx=\\int_0^1 5x^4\\,dx=[x^5]_0^1=1$。",
            "(3) 在直线段 $\\overline{OC}$ 上，$y=0$，$x$ 由 0 变为 1，$\\int_{\\overline{OC}} 2xy\\,dx+x^2\\,dy=\\int_0^1 0\\,dx+0=0$；在直线段 $\\overline{CB}$ 上，$x=1$，$y$ 由 0 变为 1，$\\int_{\\overline{CB}} 2xy\\,dx+x^2\\,dy=\\int_0^1 0+1\\,dy=1$，因此 $\\int_L 2xy\\,dx+x^2\\,dy=0+1=1$。",
            "(4) 在直线段 $\\overline{OD}$ 上，$x=0$，$y$ 由 0 变为 1，$\\int_{\\overline{OD}} 2xy\\,dx+x^2\\,dy=\\int_0^1 0\\,dy=0$；在直线段 $\\overline{DB}$ 上，$y=1$，$x$ 由 0 变为 1，$\\int_{\\overline{DB}} 2xy\\,dx+x^2\\,dy=\\int_0^1 2x\\,dx+0=[x^2]_0^1=1$，因此 $\\int_L 2xy\\,dx+x^2\\,dy=0+1=1$。",
            "注：在本题中被积函数、积分曲线的起点及终点均相同，但积分曲线（路径）不同，积分的结果却相同，其原因将在下节中解释。"
          ],
          "answer": "四条路径上的积分值均为 $1$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 121–124 页"
        },
        {
          "id": "e2-9-35",
          "sectionId": "dut-9-5",
          "label": "例 4",
          "problem": "计算 $I=\\oint_C \\frac{-(x+y)\\,dx+(x-y)\\,dy}{x^2+y^2}$，其中 $C$ 为圆周 $x^2+y^2=a^2$（$a>0$），按逆时针方向。",
          "solution": [
            "$C$ 的参数方程为 $\\begin{cases}x=a\\cos t\\\\ y=a\\sin t\\end{cases}$，$0\\leqslant t\\leqslant2\\pi$。当 $t$ 由 0 增至 $2\\pi$ 时，$C$ 按逆时针方向，所以应取 0 为下限，$2\\pi$ 为上限。",
            "于是 $I=\\int_0^{2\\pi}\\frac{-(a\\cos t+a\\sin t)(-a\\sin t)+(a\\cos t-a\\sin t)(a\\cos t)}{a^2}\\,dt=\\int_0^{2\\pi} dt=2\\pi$。"
          ],
          "answer": "$I=2\\pi$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 130 页"
        },
        {
          "id": "e2-9-36",
          "sectionId": "dut-9-5",
          "label": "例 5",
          "problem": "计算 $\\int_{\\Gamma} x\\,dx+y\\,dy+(x+y-1)\\,dz$，$\\Gamma$ 为点 $A(2,3,4)$ 到点 $B(1,1,1)$ 的空间有向线段。",
          "solution": [
            "直线 $AB$ 的方程为 $\\frac{x-1}{1}=\\frac{y-1}{2}=\\frac{z-1}{3}$，改写为参数方程 $x=t+1$，$y=2t+1$，$z=3t+1$（$0\\leqslant t\\leqslant1$），$t=1$ 对应起点 $A$，$t=0$ 对应终点 $B$。",
            "于是 $\\int_{\\Gamma} x\\,dx+y\\,dy+(x+y-1)\\,dz=\\int_1^0 [(t+1)+2(2t+1)+3(3t+1)]\\,dt=\\int_1^0 (14t+6)\\,dt=-13$。"
          ],
          "answer": "$-13$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 131 页"
        }
      ]
    },
    {
      "id": "dut-9-6",
      "chapterId": "dut-ch9",
      "number": "9.6",
      "title": "格林公式",
      "intro": "从牛顿-莱布尼茨公式的推广引入格林公式：先介绍单连通区域、复连通区域与边界曲线正向的规定，再给出格林公式及其证明思路，学会用格林公式计算闭曲线上的曲线积分、把二重积分化为曲线积分，以及用 ∮ x dy − y dx 求平面区域的面积。",
      "sources": [
        "高等数学（下）课件-第9章.pptx"
      ],
      "cards": [
        {
          "id": "c2-9-48",
          "sectionId": "dut-9-6",
          "kind": "definition",
          "title": "单连通区域、复连通区域与边界曲线的正向",
          "brief": "区域 D 内任一封闭曲线所围的部分都属于 D 时称为单连通区域（没有“洞”），否则称为复连通区域；边界曲线 L 的正向规定为：沿此方向行走时 D 内在近处的部分总在观察者的左边。",
          "body": [
            "在一元微积分中，牛顿-莱布尼茨公式 $\\int_a^b f(x)dx=F(b)-F(a)$（$F'(x)=f(x)$，$x\\in[a,b]$）表明 $F'(x)$ 在区间 $[a,b]$ 上的积分可以通过原函数 $F(x)$ 在区间两个端点的值来表达。随着积分概念的推广，微积分基本定理也相应地获得推广：格林公式建立了平面区域 $D$ 上的二重积分与区域边界上的曲线积分之间的联系；高斯公式建立的是空间立体 $\\Omega$ 上的三重积分与区域边界上的曲面积分之间的联系；斯托克斯公式则是连接曲面 $\\Sigma$ 上的曲面积分和它的边界曲线上的曲线积分的桥梁。",
            "设 $D$ 为平面区域，若区域 $D$ 内任意一条封闭曲线所围的部分均属于区域 $D$，则区域 $D$ 称为单连通区域，否则就称为复连通区域。通俗地讲，单连通区域是没有“洞”的区域。",
            "直观理解，单连通区域是不含有“洞”（包括点“洞”）的区域，复连通区域是含有“洞”（包括点“洞”）的区域。如果在单连通区域内挖去一点或挖去若干个点，或挖去若干个闭区域，那么所剩下的集合就不再是单连通区域。",
            "对平面区域 $D$ 的边界曲线 $L$，规定 $L$ 的正向如下：当观察者沿 $L$ 的这个方向行走时，$D$ 内在近处的那一部分总在他的左边。"
          ],
          "formulas": [
            "\\int_a^b f(x)dx=F(b)-F(a),\\quad F'(x)=f(x)"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 134–138 页"
        },
        {
          "id": "c2-9-49",
          "sectionId": "dut-9-6",
          "kind": "theorem",
          "title": "定理 1：格林公式",
          "brief": "有界闭区域 D 由分段光滑的曲线 L 围成，P、Q 在 D 上具有一阶连续偏导数，则 ∬D(∂Q/∂x−∂P/∂y)dxdy=∮L P dx+Q dy，其中 L 是 D 的正向边界曲线。",
          "body": [
            "二重积分与曲线积分之间的关系及其应用，是微积分基本公式在二重积分情形下的推广，它不仅给计算第二类曲线积分带来一种新的方法，更重要的是它揭示了定向曲线积分与积分路径无关的条件，在积分理论的发展中起了很大的作用。",
            "定理 1：设有界闭区域 $D$ 由分段光滑的曲线 $L$ 围成，函数 $P(x,y)$、$Q(x,y)$ 在 $D$ 上具有一阶连续偏导数，则有 $\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dxdy=\\oint_L P\\,dx+Q\\,dy$，其中 $L$ 是 $D$ 的正向边界曲线。",
            "上式称为格林公式，它告诉我们平面闭区域 $D$ 上的二重积分可以通过沿闭区域 $D$ 的边界曲线 $L$ 的曲线积分来表达。"
          ],
          "formulas": [
            "\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dxdy=\\oint_L P\\,dx+Q\\,dy",
            "\\oint_L P\\,dx+Q\\,dy=\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dxdy"
          ],
          "exampleIds": [
            "e2-9-37",
            "e2-9-38",
            "e2-9-39",
            "e2-9-40"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 136 页、139"
        },
        {
          "id": "c2-9-50",
          "sectionId": "dut-9-6",
          "kind": "method",
          "title": "格林公式的证明思路",
          "brief": "先对既是 X 型又是 Y 型的区域分别证明 ∬D ∂P/∂y dxdy=−∮L P dx 与 ∬D ∂Q/∂x dxdy=∮L Q dy，相加即得；一般区域用辅助线分割，复连通区域用辅助线“割开”成单连通区域。",
          "body": [
            "先假设平行于坐标轴的直线与区域 $D$ 的边界曲线 $L$ 至多交于两点，且区域 $D$ 为 $X$ 型区域，即 $D=\\{(x,y)\\mid\\varphi_1(x)\\leqslant y\\leqslant\\varphi_2(x),\\ a\\leqslant x\\leqslant b\\}$，上、下边界为 $y=\\varphi_2(x)$、$y=\\varphi_1(x)$，左、右边界为直线 $x=a$、$x=b$。",
            "因为 $\\frac{\\partial P}{\\partial y}$ 在 $D$ 上连续，由二重积分的计算法，有 $\\iint_D\\frac{\\partial P}{\\partial y}\\,dxdy=\\int_a^b dx\\int_{\\varphi_1(x)}^{\\varphi_2(x)}\\frac{\\partial P}{\\partial y}\\,dy=\\int_a^b[P(x,\\varphi_2(x))-P(x,\\varphi_1(x))]\\,dx$。",
            "另一方面，由曲线积分的性质与计算法，则有 $\\oint_L P(x,y)\\,dx=\\int_{L_1}P(x,y)\\,dx+\\int_{L_2}P(x,y)\\,dx=\\int_a^b P(x,\\varphi_1(x))\\,dx+0+\\int_b^a P(x,\\varphi_2(x))\\,dx+0=\\int_a^b[P(x,\\varphi_1(x))-P(x,\\varphi_2(x))]\\,dx$（左右两段平行于 $y$ 轴，$dx=0$），可见 $\\iint_D\\frac{\\partial P}{\\partial y}\\,dxdy=-\\oint_L P(x,y)\\,dx$。",
            "又因为区域 $D$ 是 $Y$ 型的，可表示为 $D=\\{(x,y)\\mid\\psi_1(y)\\leqslant x\\leqslant\\psi_2(y),\\ c\\leqslant y\\leqslant d\\}$，它的左、右两侧的边界分别是 $x=\\psi_1(y)$、$x=\\psi_2(y)$，上、下边界分别是直线 $y=d$、$y=c$。因为 $\\frac{\\partial Q}{\\partial x}$ 在 $D$ 上连续，同理有 $\\iint_D\\frac{\\partial Q}{\\partial x}\\,dxdy=\\int_c^d[Q(\\psi_2(y),y)-Q(\\psi_1(y),y)]\\,dy=\\oint_L Q(x,y)\\,dy$。",
            "由于区域 $D$ 既可表示成 $X$ 型，也可表示成 $Y$ 型，上述两式同时成立，两式相减即得 $\\oint_L P\\,dx+Q\\,dy=\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dxdy$。",
            "若穿过 $D$ 且平行于坐标轴的直线与边界曲线的交点超过两点，则可引进辅助曲线，将 $D$ 分成有限个部分区域，使得每个部分区域都是 $X$ 型或是 $Y$ 型。例如用直线 $\\overline{ABC}$ 将区域 $D$ 分成 $D_1$、$D_2$、$D_3$，$L_i$（$i=1,2,3$）分别是 $D_i$ 的边界与 $L$ 相重合的部分，且 $L_1+L_2+L_3=L$，于是 $\\iint_D=\\iint_{D_1}+\\iint_{D_2}+\\iint_{D_3}=\\int_{L_1+\\overline{CBA}}+\\int_{L_2+\\overline{AB}}+\\int_{L_3+\\overline{BC}}=\\oint_{L_1+L_2+L_3}=\\oint_L$，辅助线上的积分一正一负相互抵消。",
            "若区域 $D$ 是复连通的，即 $D$ 由几条闭曲线所围成，可以在 $D$ 内引进一条或几条辅助曲线把 $D$ “割开”成单连通区域（如引进辅助线 $AB$），同样可证格林公式成立。"
          ],
          "formulas": [
            "\\iint_D\\frac{\\partial P}{\\partial y}\\,dxdy=-\\oint_L P(x,y)\\,dx",
            "\\iint_D\\frac{\\partial Q}{\\partial x}\\,dxdy=\\oint_L Q(x,y)\\,dy"
          ],
          "tips": [
            "课件证明中把 $Y$ 型区域写作 $D=\\{(x,y)\\mid\\psi_1(x)\\leqslant y\\leqslant\\psi_2(x),\\ c\\leqslant x\\leqslant d\\}$，自变量应为 $y$；$\\oint_L P\\,dx$ 一行的末式写作 $\\int_a^b[P(x,\\varphi_2(x))-P(x,\\varphi_1(x))]dx$，符号写反；二重积分号下的 $D$ 又写作 $D_1$、$D_2$；称“(2)、(3)两式相加”，实为 (3) 式减去 (2) 式。此处均按正确式书写。"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 140–146 页"
        },
        {
          "id": "c2-9-51",
          "sectionId": "dut-9-6",
          "kind": "formula",
          "title": "用格林公式求平面区域的面积",
          "brief": "在格林公式中取 Q=x、P=−y，得到 A=∬D dxdy=½∮L x dy−y dx，其中 L 为区域 D 的正向边界。",
          "body": [
            "在格林公式 $\\oint_L P\\,dx+Q\\,dy=\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dxdy$ 中取 $Q=x$，$P=-y$，此时 $\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}=2$，则得到计算平面区域面积的公式。",
            "用这一公式时，$L$ 必须取区域 $D$ 的正向边界；若边界曲线便于写成参数方程，面积就化为一个定积分。"
          ],
          "formulas": [
            "A=\\iint_D dxdy=\\frac{1}{2}\\oint_L x\\,dy-y\\,dx"
          ],
          "exampleIds": [
            "e2-9-37"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 147 页"
        },
        {
          "id": "c2-9-52",
          "sectionId": "dut-9-6",
          "kind": "definition",
          "title": "曲线积分与路径无关的定义",
          "brief": "对 D 内以 A 为起点、B 为终点的任意两条曲线 L₁、L₂ 都有 ∫L₁ P dx+Q dy=∫L₂ P dx+Q dy，则称曲线积分在 D 内与路径无关，否则称与路径有关；此时积分可记为 ∫(x₁,y₁)^(x₂,y₂) P dx+Q dy。",
          "body": [
            "在研究平面力场的问题时，我们要考察场力所做的功是否与路径无关，这在数学上就是要考察曲线积分是否与路径无关。",
            "设函数 $P(x,y)$、$Q(x,y)$ 在区域 $D$ 内具有连续偏导数，如果对于 $D$ 内以点 $A$ 为起始点、以点 $B$ 为终点的任意两条曲线 $L_1$、$L_2$，等式 $\\int_{L_1}P\\,dx+Q\\,dy=\\int_{L_2}P\\,dx+Q\\,dy$ 成立，则称曲线积分 $\\int_L P\\,dx+Q\\,dy$ 在 $D$ 内与路径无关，否则称与路径有关。",
            "如果曲线积分 $\\int_L P\\,dx+Q\\,dy$ 在区域内与路径无关，而 $L$ 的起点为 $A(x_1,y_1)$，终点为 $B(x_2,y_2)$，那么曲线积分便可以记为 $\\int_{(x_1,y_1)}^{(x_2,y_2)}P\\,dx+Q\\,dy$。"
          ],
          "formulas": [
            "\\int_{L_1}P\\,dx+Q\\,dy=\\int_{L_2}P\\,dx+Q\\,dy",
            "\\int_{(x_1,y_1)}^{(x_2,y_2)}P\\,dx+Q\\,dy"
          ],
          "tips": [
            "课件定义首句“设函数在区域 D 内”漏写函数名，随后又把区域写作 $G$（“在 $G$ 内与路径无关”），记号不统一；此处补为 $P(x,y)$、$Q(x,y)$ 并统一写作 $D$。"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 152–153 页"
        },
        {
          "id": "c2-9-53",
          "sectionId": "dut-9-6",
          "kind": "theorem",
          "title": "路径无关 ⟺ 沿任意闭曲线的积分为零",
          "brief": "若曲线积分与路径无关，则对 D 内任一有向封闭曲线 L 恒有 ∮L P dx+Q dy=0；反之，若对 D 内任一封闭曲线都有 ∮L P dx+Q dy=0，也可推得曲线积分与路径无关。",
          "body": [
            "若曲线积分 $\\int_L P\\,dx+Q\\,dy$ 与路径无关，则有 $\\int_{L_1}P\\,dx+Q\\,dy=\\int_{L_2}P\\,dx+Q\\,dy$，即 $\\int_{L_1}P\\,dx+Q\\,dy=-\\int_{-L_2}P\\,dx+Q\\,dy$，或 $\\int_{L_1}P\\,dx+Q\\,dy+\\int_{-L_2}P\\,dx+Q\\,dy=0$，从而 $\\oint_{L_1+(-L_2)}P\\,dx+Q\\,dy=0$。",
            "这里 $L_1+(-L_2)$ 为有向闭曲线，由点 $A$、$B$ 及 $L_1$、$L_2$ 的任意性，则得对 $D$ 内的任一有向封闭曲线 $L$，$\\oint_L P\\,dx+Q\\,dy=0$。",
            "反之，若对 $D$ 内的任一封闭曲线有 $\\oint_L P\\,dx+Q\\,dy=0$，也可以推得曲线积分 $\\int_L P\\,dx+Q\\,dy$ 与路径无关。"
          ],
          "formulas": [
            "\\oint_{L_1+(-L_2)}P\\,dx+Q\\,dy=0"
          ],
          "tips": [
            "课件把区域写作 $G$，此处统一为 $D$。"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 154 页"
        },
        {
          "id": "c2-9-54",
          "sectionId": "dut-9-6",
          "kind": "theorem",
          "title": "定理 2：曲线积分与路径无关的等价条件",
          "brief": "D 为单连通区域，P、Q 在 D 上具有一阶连续偏导数，则下列命题等价：积分与路径无关；沿任意闭曲线积分为零；P dx+Q dy 为某函数 u(x,y) 的全微分；在 D 内恒有 ∂Q/∂x=∂P/∂y。",
          "body": [
            "定理 2：设区域 $D$ 为单连通区域，函数 $P(x,y)$、$Q(x,y)$ 在 $D$ 上具有一阶连续偏导数，则以下命题等价：",
            "（1）曲线积分 $\\int_L P\\,dx+Q\\,dy$ 在 $D$ 内与路径无关，只与起点和终点有关；",
            "（2）对 $D$ 内任意一条封闭曲线 $L$，恒有 $\\oint_L P\\,dx+Q\\,dy=0$；",
            "（3）存在函数 $u=u(x,y)$，使 $du=P\\,dx+Q\\,dy$，即 $P\\,dx+Q\\,dy$ 为某函数 $u(x,y)$ 的全微分；",
            "（4）在 $D$ 内恒有 $\\frac{\\partial Q}{\\partial x}=\\frac{\\partial P}{\\partial y}$。"
          ],
          "formulas": [
            "\\oint_L P\\,dx+Q\\,dy=0",
            "du=P\\,dx+Q\\,dy",
            "\\frac{\\partial Q}{\\partial x}=\\frac{\\partial P}{\\partial y}"
          ],
          "exampleIds": [
            "e2-9-41",
            "e2-9-42"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 155 页"
        },
        {
          "id": "c2-9-55",
          "sectionId": "dut-9-6",
          "kind": "method",
          "title": "与路径无关的曲线积分的求法：更换积分路径",
          "brief": "先验证 ∂Q/∂x=∂P/∂y 在所考虑的区域内恒成立，从而积分与路径无关、只与起点终点有关，再换成便于计算的路径——平行于坐标轴的折线或坐标轴上的直线段。",
          "body": [
            "计算时先求 $\\frac{\\partial Q}{\\partial x}$ 与 $\\frac{\\partial P}{\\partial y}$，若二者相等且在全平面（或所考虑的单连通区域）内连续，则积分与路径无关，可换一条便于计算的积分路径。",
            "常用的替换路径：取平行于坐标轴的折线，如例 4 中取折线 $\\overline{AC}$、$\\overline{CB}$（点 $C(1,1)$）；或取连接起点、终点的坐标轴上的直线段，如例 5 中取 $y=0$，$0\\leqslant x\\leqslant2$。",
            "在水平段上 $dy=0$，在竖直段上 $dx=0$，于是每一段上的积分都化为一个定积分，再按起点到终点的方向确定积分上、下限。"
          ],
          "exampleIds": [
            "e2-9-41",
            "e2-9-42"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 156–158 页"
        }
      ],
      "examples": [
        {
          "id": "e2-9-37",
          "sectionId": "dut-9-6",
          "label": "例 1",
          "problem": "求椭圆盘 $D:\\ \\frac{x^2}{a^2}+\\frac{y^2}{b^2}\\leqslant1$ 的面积 $A$。",
          "solution": [
            "由于 $D$ 的边界曲线 $L:\\ \\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ 的参数方程为 $x=a\\cos\\theta$，$y=b\\sin\\theta$，$\\theta:0\\to2\\pi$，",
            "则所求面积 $A=\\frac{1}{2}\\oint_L x\\,dy-y\\,dx=\\frac{1}{2}\\int_0^{2\\pi}(ab\\cos^2\\theta+ab\\sin^2\\theta)\\,d\\theta=\\frac{ab}{2}\\int_0^{2\\pi}d\\theta=\\pi ab$。"
          ],
          "answer": "$A=\\pi ab$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 148 页"
        },
        {
          "id": "e2-9-38",
          "sectionId": "dut-9-6",
          "label": "例 2",
          "problem": "求 $I=\\oint_L y\\,dx+2x\\,dy$，其中 $L$ 为正方形 $ABCD$ 的正向边界（图 9-44），其中 $A=(1,0)$，$B=(0,1)$，$C=(-1,0)$，$D=(0,-1)$。",
          "solution": [
            "取 $P=y$，$Q=2x$，由格林公式 $I=\\oint_L y\\,dx+2x\\,dy=\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dxdy=\\iint_D(2-1)\\,dxdy=2$。"
          ],
          "answer": "$I=2$。",
          "editorNote": "课件最后一步由 $\\iint_D dxdy$ 直接写出 $2$：该正方形两条对角线长均为 $2$，面积为 $\\frac{1}{2}\\times2\\times2=2$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 149 页"
        },
        {
          "id": "e2-9-39",
          "sectionId": "dut-9-6",
          "label": "例 3",
          "problem": "计算二重积分 $\\iint_D e^{-y^2}\\,dxdy$，其中 $D$ 是以 $O(0,0)$、$A(1,1)$、$B(0,1)$ 为顶点的三角形区域（见图 7-88）。",
          "solution": [
            "取 $P=0$，$Q=xe^{-y^2}$，则有 $\\iint_D e^{-y^2}\\,dxdy=\\oint_L xe^{-y^2}\\,dy$。",
            "沿正向边界 $O\\to A\\to B\\to O$ 分段：$\\int_{\\overline{OA}}+\\int_{\\overline{AB}}+\\int_{\\overline{BO}}xe^{-y^2}\\,dy=\\int_0^1 ye^{-y^2}\\,dy+0+0$。",
            "$=\\left[-\\frac{1}{2}e^{-y^2}\\right]_0^1=-\\frac{1}{2}(e^{-1}-1)=\\frac{1}{2}-\\frac{1}{2e}$。"
          ],
          "answer": "$\\iint_D e^{-y^2}\\,dxdy=\\frac{1}{2}-\\frac{1}{2e}$。",
          "editorNote": "课件中两个 $0$ 未说明来源：$\\overline{AB}$ 上 $y=1$，$dy=0$；$\\overline{BO}$ 上 $x=0$，被积表达式为零。$\\overline{OA}$ 上 $y=x$，课件以 $y$ 为积分变量。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 150 页"
        },
        {
          "id": "e2-9-40",
          "sectionId": "dut-9-6",
          "label": "例 4",
          "problem": "已知曲线 $L$ 的方程为 $y=1-|x|$（$x\\in[-1,1]$），$L$ 的起点为 $(-1,0)$，终点为 $(1,0)$（图 9-46），计算曲线积分 $I=\\int_L (xy+e^{y^2})\\,dx+(x^2+2xye^{y^2})\\,dy$。",
          "solution": [
            "由于 $L$ 不是封闭曲线，故不能直接运用格林公式。现补充直线 $L_1:\\ y=0$，$x:1\\to-1$，则 $L+L_1$ 为封闭曲线，$L+L_1$ 所围成的区域记为 $D$ 且 $L+L_1$ 取顺时针方向。",
            "又 $P(x,y)=xy+e^{y^2}$，$Q(x,y)=x^2+2xye^{y^2}$，$\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}=(2x+2ye^{y^2})-(x+2ye^{y^2})=x$，",
            "则由格林公式得 $I=\\oint_{L+L_1}(xy+e^{y^2})\\,dx+(x^2+2xye^{y^2})\\,dy-\\int_{L_1}(xy+e^{y^2})\\,dx+(x^2+2xye^{y^2})\\,dy=-\\iint_D x\\,dxdy-\\int_1^{-1}dx=0+2=2$。"
          ],
          "answer": "$I=2$。",
          "editorNote": "拓展例题：补线后用格林公式，归入本节。$\\iint_D x\\,dxdy=0$ 是因为 $D$ 关于 $y$ 轴对称；$L_1$ 上 $y=0$，$dy=0$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 159 页"
        },
        {
          "id": "e2-9-41",
          "sectionId": "dut-9-6",
          "label": "例 1",
          "problem": "计算曲线积分 $I=\\int_L (6xy^2-y^3)\\,dx+(6x^2y-3xy^2)\\,dy$，其中 $L=\\widehat{AB}$ 为沿曲线 $y=x^2+1$ 从点 $A(0,1)$ 到点 $B(1,2)$ 的一段弧。",
          "solution": [
            "因为 $\\frac{\\partial Q}{\\partial x}=\\frac{\\partial P}{\\partial y}=12xy-3y^2$，故在 $xOy$ 平面上该曲线积分与路径无关。现取折线：$\\overline{AC}$、$\\overline{CB}$（点 $C(1,1)$，见图 7-95）。",
            "$\\int_L (6xy^2-y^3)\\,dx+(6x^2y-3xy^2)\\,dy=\\int_{\\overline{AC}}(6xy^2-y^3)\\,dx+(6x^2y-3xy^2)\\,dy+\\int_{\\overline{CB}}(6xy^2-y^3)\\,dx+(6x^2y-3xy^2)\\,dy$",
            "$=\\int_0^1(6x-1)\\,dx+\\int_1^2(6y-3y^2)\\,dy=[3x^2-x]_0^1+[3y^2-y^3]_1^2=4$。"
          ],
          "answer": "$I=4$。",
          "editorNote": "课件例题编号接续 9.6.1 的例 1–3，本例为“例 4”，此处按节内编号写作例 1。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 156–157 页"
        },
        {
          "id": "e2-9-42",
          "sectionId": "dut-9-6",
          "label": "例 2",
          "problem": "求曲线积分 $\\int_{\\widehat{AO}}(x^2+y)\\,dx+(x+y^2\\sin^3y)\\,dy$，其中 $\\widehat{AO}$ 是上半圆周 $y=\\sqrt{x(2-x)}$（$0\\leqslant x\\leqslant2$），沿逆时针方向（如图 9-45）。",
          "solution": [
            "这里 $P(x,y)=x^2+y$，$Q(x,y)=x+y^2\\sin^3y$。因为 $\\frac{\\partial Q}{\\partial x}=\\frac{\\partial P}{\\partial y}=1$，它们在全平面上连续，所以积分与路径无关，就可换一条便于计算的积分路径。",
            "如可取下列直线段 $AO$ 为积分路径：$y=0$，$0\\leqslant x\\leqslant2$。",
            "于是 $\\int_{\\widehat{AO}}(x^2+y)\\,dx+(x+y^2\\sin^3y)\\,dy=\\int_{AO}(x^2+y)\\,dx+(x+y^2\\sin^3y)\\,dy=\\int_2^0 x^2\\,dx=-\\frac{8}{3}$。"
          ],
          "answer": "曲线积分为 $-\\frac{8}{3}$。",
          "editorNote": "课件中本例为“例 5”（接续 9.6.1 编号），此处按节内编号写作例 2。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 158 页"
        }
      ]
    },
    {
      "id": "dut-9-7",
      "chapterId": "dut-ch9",
      "number": "9.7",
      "title": "对面积的曲面积分的概念与性质",
      "intro": "与曲线积分类似，从曲面状构件的质量问题引出对面积的曲面积分（第一类曲面积分）的定义、记号、分片光滑曲面上的可加性、封闭曲面的记号以及线性性、依曲面可加性、几何度量性三条性质。",
      "sources": [
        "高等数学（下）课件-第9章.pptx"
      ],
      "cards": [
        {
          "id": "c2-9-56",
          "sectionId": "dut-9-7",
          "kind": "definition",
          "title": "曲面状构件的质量：第一类曲面积分的引入",
          "brief": "面密度 ρ(x,y,z) 连续的曲面 Σ，把 Σ 任意分成 n 小块，每小块质量近似为 ρ(ξᵢ,ηᵢ,ζᵢ)ΔSᵢ，求和后取 λ→0 的极限即得曲面状构件的质量。",
          "body": [
            "与曲线积分类似，曲面积分的概念也是由求曲面状构件的质量问题引出的。设曲面 $\\Sigma$ 的面积为 $S$，其面密度为连续函数 $\\rho=\\rho(x,y,z)$，$(x,y,z)\\in\\Sigma$。",
            "若 $\\rho$ 为常量（即构件是均匀的），则质量 $m=\\rho S$；若 $\\rho$ 是变化的（即构件是非均匀的），可把 $\\Sigma$ 任意分成 $n$ 小块 $\\Delta S_i$，令 $\\lambda$ 为各小块直径的最大值，在每个小块 $\\Delta S_i$ 上任取一点 $(\\xi_i,\\eta_i,\\zeta_i)$，则每小块的质量可近似表示为 $\\Delta m_i\\approx\\rho(\\xi_i,\\eta_i,\\zeta_i)\\Delta S_i$，整个曲面的质量可近似表示为 $m=\\sum_{i=1}^{n}\\Delta m_i\\approx\\sum_{i=1}^{n}\\rho(\\xi_i,\\eta_i,\\zeta_i)\\Delta S_i$。",
            "当分点无限加密即 $\\lambda\\to0$ 时，此和式极限就是该曲面状构件的质量，即 $m=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}\\rho(\\xi_i,\\eta_i,\\zeta_i)\\Delta S_i$。同样抽去其具体意义，就得到第一类曲面积分的定义。"
          ],
          "formulas": [
            "\\Delta m_i\\approx\\rho(\\xi_i,\\eta_i,\\zeta_i)\\Delta S_i",
            "m=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}\\rho(\\xi_i,\\eta_i,\\zeta_i)\\Delta S_i"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 162–163 页"
        },
        {
          "id": "c2-9-57",
          "sectionId": "dut-9-7",
          "kind": "definition",
          "title": "对面积的曲面积分的定义",
          "brief": "Σ 为光滑（或分片光滑）曲面，f 在 Σ 上有界，把 Σ 任意分成 n 片小曲面 ΔSᵢ，若 λ→0 时和式 Σf(ξᵢ,ηᵢ,ζᵢ)ΔSᵢ 的极限存在，则称此极限为 f 在 Σ 上第一类曲面积分或对面积的曲面积分，记作 ∬Σ f(x,y,z)dS。",
          "body": [
            "定义：设 $\\Sigma$ 为光滑（或分片光滑）曲面，函数 $f(x,y,z)$ 在 $\\Sigma$ 上有界，将 $\\Sigma$ 任意地分成 $n$ 片小曲面 $\\Delta S_i$（$i=1,2,\\cdots,n$，$\\Delta S_i$ 也表示该小曲面的面积），$\\lambda=\\max_{1\\leqslant i\\leqslant n}\\{\\Delta S_i\\text{ 的直径}\\}$。",
            "任取 $(\\xi_i,\\eta_i,\\zeta_i)\\in\\Delta S_i$（$i=1,2,\\cdots,n$），若 $\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}f(\\xi_i,\\eta_i,\\zeta_i)\\Delta S_i$ 存在，则称此极限为 $f(x,y,z)$ 在曲面 $\\Sigma$ 上第一类曲面积分或对面积的曲面积分，记作 $\\iint_{\\Sigma}f(x,y,z)\\,dS$。",
            "注：若 $\\Sigma$ 为分片光滑曲面，即它由有限片光滑曲面组成，如 $\\Sigma=\\Sigma_1+\\Sigma_2$，则 $f(x,y,z)$ 在 $\\Sigma$ 上的曲面积分等于它在各片光滑曲面上曲面积分之和。以后我们总是假定曲面是光滑或分片光滑的。"
          ],
          "formulas": [
            "\\iint_{\\Sigma}f(x,y,z)\\,dS=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}f(\\xi_i,\\eta_i,\\zeta_i)\\Delta S_i",
            "\\iint_{\\Sigma}f(x,y,z)\\,dS=\\iint_{\\Sigma_1+\\Sigma_2}f(x,y,z)\\,dS=\\iint_{\\Sigma_1}f(x,y,z)\\,dS+\\iint_{\\Sigma_2}f(x,y,z)\\,dS"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 164–165 页"
        },
        {
          "id": "c2-9-58",
          "sectionId": "dut-9-7",
          "kind": "definition",
          "title": "封闭曲面的记号、面积元素与积分的存在性",
          "brief": "Σ 为封闭曲面时记作 ∯Σ f dS；f≡1 时 ∬Σ dS 就是曲面 Σ 的面积，dS 称为面积元素；f 在 Σ 上连续时积分必存在。面密度为 ρ 的曲面状构件质量 M=∬Σ ρ(x,y,z)dS。",
          "body": [
            "若 $\\Sigma$ 是封闭曲面，函数 $f(x,y,z)$ 在 $\\Sigma$ 上的第一类曲面积分记作 $\\oiint_{\\Sigma}f(x,y,z)\\,dS$。",
            "当被积函数 $f(x,y,z)\\equiv1$ 时，$\\iint_{\\Sigma}dS$ 就是曲面 $\\Sigma$ 的面积，此时也称 $dS$ 为积分曲面 $\\Sigma$ 的面积元素。",
            "可以证明，如果 $f(x,y,z)$ 在曲面 $\\Sigma$ 上连续，则曲面积分 $\\iint_{\\Sigma}f(x,y,z)\\,dS$ 必存在，以后总假定 $f(x,y,z)$ 在 $\\Sigma$ 上连续。",
            "根据定义，面密度为连续函数 $\\rho(x,y,z)$ 的曲面状构件的质量 $M$ 可表示为曲面积分 $M=\\iint_{\\Sigma}\\rho(x,y,z)\\,dS$。"
          ],
          "formulas": [
            "\\iint_{\\Sigma}dS=S_{\\Sigma}",
            "M=\\iint_{\\Sigma}\\rho(x,y,z)\\,dS"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 166 页"
        },
        {
          "id": "c2-9-59",
          "sectionId": "dut-9-7",
          "kind": "formula",
          "title": "对面积的曲面积分的性质 1–3",
          "brief": "线性性、依曲面可加性（Σ 由 m 片互不重叠的光滑曲面组成时积分等于各片上积分之和）、几何度量性（∬Σ dS 等于曲面 Σ 的面积）。",
          "body": [
            "性质 1（线性性质）：若 $f(x,y,z)$ 与 $g(x,y,z)$ 在分片光滑曲面 $\\Sigma$ 上可积，则对任意常数 $\\alpha$、$\\beta$，函数 $\\alpha f(x,y,z)+\\beta g(x,y,z)$ 也在曲面 $\\Sigma$ 上可积，且积分满足线性运算。",
            "性质 2（依曲面可加性）：若曲面 $\\Sigma$ 由 $m$ 片互不重叠的光滑曲面 $\\Sigma_i$（$i=1,2,\\cdots,m$）组成，设 $f(x,y,z)$ 在 $\\Sigma$ 及每一片 $\\Sigma_i$ 上可积，则 $\\Sigma$ 上的积分等于各片上积分之和。",
            "性质 3（几何度量性）：$\\iint_{\\Sigma}dS=S_{\\Sigma}$，其中 $S_{\\Sigma}$ 表示曲面 $\\Sigma$ 的面积。"
          ],
          "formulas": [
            "\\iint_{\\Sigma}[\\alpha f(x,y,z)+\\beta g(x,y,z)]\\,dS=\\alpha\\iint_{\\Sigma}f(x,y,z)\\,dS+\\beta\\iint_{\\Sigma}g(x,y,z)\\,dS",
            "\\iint_{\\Sigma}f(x,y,z)\\,dS=\\sum_{i=1}^{m}\\iint_{\\Sigma_i}f(x,y,z)\\,dS",
            "\\iint_{\\Sigma}dS=S_{\\Sigma}"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 167 页"
        },
        {
          "id": "c2-9-60",
          "sectionId": "dut-9-7",
          "kind": "theorem",
          "title": "定理 1：化为二重积分的公式（Σ: z=z(x,y)）",
          "brief": "积分曲面 Σ 由 z=z(x,y) 给出，在 xOy 面上投影为 Dxy，z(x,y) 在 Dxy 上具有一阶连续偏导数，f 在 Σ 上连续，则 ∬Σ f(x,y,z)dS=∬Dxy f(x,y,z(x,y))√(1+z'x²+z'y²)dxdy。",
          "body": [
            "定理 1：设积分曲面 $\\Sigma$ 由方程 $z=z(x,y)$ 给出，$\\Sigma$ 在 $xOy$ 面上的投影区域为 $D_{xy}$（见图 7-59），函数 $z=z(x,y)$ 在 $D_{xy}$ 上具有一阶连续偏导数，被积函数 $f(x,y,z)$ 在 $\\Sigma$ 上连续，则有公式 (1)。定理的证明从略。",
            "公式 (1) 表明，在计算对面积的曲面积分 $\\iint_{\\Sigma}f(x,y,z)\\,dS$ 时，只要把变量 $z$ 换成 $z(x,y)$，积分曲面的面积元素 $dS$ 换成 $\\sqrt{1+z_x^2+z_y^2}\\,dxdy$，积分号下的 $\\Sigma$ 换成它在 $xOy$ 面上的投影区域 $D_{xy}$，于是就把对面积的曲面积分化成了相应的二重积分。",
            "具体步骤：写出曲面方程 $z=z(x,y)$ 并求 $z_x$、$z_y$；确定投影区域 $D_{xy}$；把被积函数中的 $z$ 用 $z(x,y)$ 替换后化为二重积分，常利用极坐标或对称性计算。"
          ],
          "formulas": [
            "\\iint_{\\Sigma}f(x,y,z)\\,dS=\\iint_{D_{xy}}f(x,y,z(x,y))\\sqrt{1+z_x'^2+z_y'^2}\\,dxdy",
            "dS=\\sqrt{1+z_x^2+z_y^2}\\,dxdy"
          ],
          "exampleIds": [
            "e2-9-43",
            "e2-9-44",
            "e2-9-45",
            "e2-9-46"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 169–170 页"
        },
        {
          "id": "c2-9-61",
          "sectionId": "dut-9-7",
          "kind": "formula",
          "title": "曲面由 x=x(y,z) 或 y=y(z,x) 给出时的计算公式",
          "brief": "Σ: x=x(y,z) 时 ∬Σ f dS=∬Dyz f(x(y,z),y,z)√(1+x'y²+x'z²)dydz；Σ: y=y(z,x) 时 ∬Σ f dS=∬Dzx f(x,y(z,x),z)√(1+y'z²+y'x²)dzdx。",
          "body": [
            "类似地，设积分曲面 $\\Sigma$ 由方程 $x=x(y,z)$ 给出，$\\Sigma$ 在 $yOz$ 面上的投影区域为 $D_{yz}$，其中 $x=x(y,z)$ 在 $D_{yz}$ 上具有一阶连续偏导数，则把 $x$ 换成 $x(y,z)$、$dS$ 换成 $\\sqrt{1+x_y'^2+x_z'^2}\\,dydz$、$\\Sigma$ 换成 $D_{yz}$。",
            "设积分曲面 $\\Sigma$ 由方程 $y=y(z,x)$ 给出，$\\Sigma$ 在 $zOx$ 面上的投影区域为 $D_{zx}$，其中 $y=y(z,x)$ 在 $D_{zx}$ 上具有一阶连续偏导数，则把 $y$ 换成 $y(z,x)$、$dS$ 换成 $\\sqrt{1+y_z'^2+y_x'^2}\\,dzdx$、$\\Sigma$ 换成 $D_{zx}$。",
            "当曲面垂直于某坐标面时（如柱面的侧面），应向它不垂直的坐标面投影，选用相应的公式。"
          ],
          "formulas": [
            "\\iint_{\\Sigma}f(x,y,z)\\,dS=\\iint_{D_{yz}}f(x(y,z),y,z)\\sqrt{1+x_y'^2+x_z'^2}\\,dydz",
            "\\iint_{\\Sigma}f(x,y,z)\\,dS=\\iint_{D_{zx}}f(x,y(z,x),z)\\sqrt{1+y_z'^2+y_x'^2}\\,dzdx"
          ],
          "exampleIds": [
            "e2-9-47"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 171 页"
        }
      ],
      "examples": [
        {
          "id": "e2-9-43",
          "sectionId": "dut-9-7",
          "label": "例 1",
          "problem": "设 $\\Sigma=\\{(x,y,z)\\mid x+y+z=1,\\ x\\geqslant0,\\ y\\geqslant0,\\ z\\geqslant0\\}$（图 9-55），计算曲面积分 $\\iint_{\\Sigma}y^2\\,dS$。",
          "solution": [
            "$\\Sigma:\\ z=1-x-y$，$(x,y)\\in D_{xy}$，其中 $D_{xy}$ 为 $\\Sigma$ 在 $xOy$ 面上的投影区域，可表示为 $D_{xy}=\\{(x,y)\\mid0\\leqslant x\\leqslant1,\\ 0\\leqslant y\\leqslant1-x\\}$。又 $z_x'(x,y)=-1$，$z_y'(x,y)=-1$，所以",
            "$\\iint_{\\Sigma}y^2\\,dS=\\iint_{D_{xy}}y^2\\sqrt{1+(-1)^2+(-1)^2}\\,dxdy=\\sqrt{3}\\iint_{D_{xy}}y^2\\,dxdy=\\sqrt{3}\\int_0^1 dx\\int_0^{1-x}y^2\\,dy=\\frac{\\sqrt{3}}{3}\\int_0^1(1-x)^3\\,dx=\\frac{\\sqrt{3}}{12}$。"
          ],
          "answer": "$\\iint_{\\Sigma}y^2\\,dS=\\frac{\\sqrt{3}}{12}$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 172 页"
        },
        {
          "id": "e2-9-44",
          "sectionId": "dut-9-7",
          "label": "例 2",
          "problem": "计算曲面积分 $\\iint_{\\Sigma}\\frac{dS}{z}$，其中 $\\Sigma$ 是球面 $x^2+y^2+z^2=a^2$ 被平面 $z=h$（$0<h<a$）截出的顶部（见图 7-61）。",
          "solution": [
            "$\\Sigma$ 的方程为 $z=\\sqrt{a^2-x^2-y^2}$。$\\Sigma$ 在 $xOy$ 面上的投影区域 $D_{xy}:\\{\\,(x,y)\\mid x^2+y^2\\leqslant a^2-h^2\\,\\}$。",
            "又 $\\sqrt{1+z_x^2+z_y^2}=\\frac{a}{\\sqrt{a^2-x^2-y^2}}$，利用极坐标，故有",
            "$\\iint_{\\Sigma}\\frac{dS}{z}=\\iint_{D_{xy}}\\frac{a\\,dxdy}{a^2-x^2-y^2}=\\iint_{D_{xy}}\\frac{ar\\,drd\\theta}{a^2-r^2}=a\\int_0^{2\\pi}d\\theta\\int_0^{\\sqrt{a^2-h^2}}\\frac{r\\,dr}{a^2-r^2}=2\\pi a\\left[-\\frac{1}{2}\\ln(a^2-r^2)\\right]_0^{\\sqrt{a^2-h^2}}=2\\pi a\\ln\\frac{a}{h}$。"
          ],
          "answer": "$\\iint_{\\Sigma}\\frac{dS}{z}=2\\pi a\\ln\\frac{a}{h}$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 173–174 页"
        },
        {
          "id": "e2-9-45",
          "sectionId": "dut-9-7",
          "label": "例 3",
          "problem": "计算 $\\iint_{\\Sigma}(x+y+z)\\,dS$，其中 $\\Sigma$ 为平面 $y+z=5$ 被柱面 $x^2+y^2=25$ 所截得的部分（见图 9-57）。",
          "solution": [
            "积分曲面 $\\Sigma:\\ z=5-y$，其投影域 $D_{xy}=\\{(x,y)\\mid x^2+y^2\\leqslant25\\}$，又 $dS=\\sqrt{1+z_x^2+z_y^2}\\,dxdy=\\sqrt{1+0+(-1)^2}\\,dxdy=\\sqrt{2}\\,dxdy$，",
            "故 $\\iint_{\\Sigma}(x+y+z)\\,dS=\\sqrt{2}\\iint_{D_{xy}}(x+y+5-y)\\,dxdy=\\sqrt{2}\\iint_{D_{xy}}(5+x)\\,dxdy=\\sqrt{2}\\int_0^{2\\pi}d\\theta\\int_0^5(5+r\\cos\\theta)r\\,dr=125\\sqrt{2}\\pi$。"
          ],
          "answer": "$\\iint_{\\Sigma}(x+y+z)\\,dS=125\\sqrt{2}\\pi$。",
          "editorNote": "课件由 $\\iint_{D_{xy}}(5+x)\\,dxdy$ 化为极坐标直接得出结果：$D_{xy}$ 关于 $y$ 轴对称，$\\iint_{D_{xy}}x\\,dxdy=0$，$\\iint_{D_{xy}}5\\,dxdy=5\\pi\\cdot25=125\\pi$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 175–176 页"
        },
        {
          "id": "e2-9-46",
          "sectionId": "dut-9-7",
          "label": "例 4",
          "problem": "求曲面积分 $I=\\iint_{\\Sigma}x^2y^2\\,dS$，其中 $\\Sigma$ 为上半球面：$z=\\sqrt{R^2-x^2-y^2}$，$x^2+y^2\\leqslant R^2$。",
          "solution": [
            "$\\Sigma$ 在 $xOy$ 平面上的投影区域为 $D:\\ 0\\leqslant x^2+y^2\\leqslant R^2$。又 $z_x=\\frac{-x}{z}$，$z_y=\\frac{-y}{z}$，所以 $\\sqrt{1+z_x^2+z_y^2}=\\frac{R}{\\sqrt{R^2-x^2-y^2}}$，$dS=\\frac{R}{\\sqrt{R^2-x^2-y^2}}\\,d\\sigma$。",
            "于是 $\\iint_{\\Sigma}x^2y^2\\,dS=\\iint_D x^2y^2\\frac{R}{\\sqrt{R^2-x^2-y^2}}\\,d\\sigma=\\int_0^{2\\pi}d\\theta\\int_0^R r^5\\cos^2\\theta\\sin^2\\theta\\frac{R}{\\sqrt{R^2-r^2}}\\,dr=R\\int_0^{2\\pi}\\cos^2\\theta\\sin^2\\theta\\,d\\theta\\int_0^R\\frac{r^5}{\\sqrt{R^2-r^2}}\\,dr$，",
            "其中 $\\int_0^R\\frac{r^5}{\\sqrt{R^2-r^2}}\\,dr\\xrightarrow{\\ r=R\\sin t\\ }\\int_0^{\\pi/2}\\frac{R^5\\sin^5t}{R\\cos t}R\\cos t\\,dt=R^5\\int_0^{\\pi/2}\\sin^5t\\,dt=R^5\\cdot\\frac{4}{5}\\cdot\\frac{2}{3}=\\frac{8}{15}R^5$。",
            "而 $\\int_0^{2\\pi}\\cos^2\\theta\\sin^2\\theta\\,d\\theta=4\\int_0^{\\pi/2}\\cos^2\\theta(1-\\cos^2\\theta)\\,d\\theta=4\\cdot\\left(1-\\frac{3}{4}\\right)\\cdot\\frac{\\pi}{4}=\\frac{\\pi}{4}$。",
            "于是得到 $I=R\\cdot\\frac{\\pi}{4}\\cdot\\frac{8}{15}R^5=\\frac{2}{15}\\pi R^6$。"
          ],
          "answer": "$I=\\frac{2}{15}\\pi R^6$。",
          "editorNote": "拓展例题，归入本节；下一例为柱体边界曲面上的 $\\iint_{\\Sigma}zdS$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 177–178 页"
        },
        {
          "id": "e2-9-47",
          "sectionId": "dut-9-7",
          "label": "例 5",
          "problem": "计算曲面积分 $\\iint_{\\Sigma}z\\,dS$，其中 $\\Sigma$ 为柱体 $x^2+y^2\\leqslant1$，$0\\leqslant z\\leqslant1$ 的边界曲面。",
          "solution": [
            "$\\Sigma$ 由下列三部分曲面组成：$\\Sigma_1:\\ z=0$，$x^2+y^2\\leqslant1$；$\\Sigma_2:\\ z=1$，$x^2+y^2\\leqslant1$；$\\Sigma_3:\\ x^2+y^2=1$，$0\\leqslant z\\leqslant1$。$\\iint_{\\Sigma}z\\,dS=\\iint_{\\Sigma_1}z\\,dS+\\iint_{\\Sigma_2}z\\,dS+\\iint_{\\Sigma_3}z\\,dS$。",
            "$\\iint_{\\Sigma_1}z\\,dS=\\iint_{\\Sigma_1}0\\,dS=0$；$\\iint_{\\Sigma_2}z\\,dS=\\iint_{\\Sigma_2}1\\,dS=S_{\\Sigma_2}=\\pi$。",
            "记 $\\Sigma_3'$ 为 $\\Sigma_3$ 在 $yOz$ 平面的前侧部分曲面，由于 $z$ 关于 $x$ 是偶函数，$\\Sigma_3$ 关于 $yOz$ 面对称，所以 $\\iint_{\\Sigma_3}z\\,dS=2\\iint_{\\Sigma_3'}z\\,dS$。$\\Sigma_3':\\ x=\\sqrt{1-y^2}$，$(y,z)\\in D_{yz}:\\ -1\\leqslant y\\leqslant1$，$0\\leqslant z\\leqslant1$，$\\frac{\\partial x}{\\partial y}=\\frac{-y}{\\sqrt{1-y^2}}$，$\\frac{\\partial x}{\\partial z}=0$。",
            "$\\iint_{\\Sigma_3}z\\,dS=2\\iint_{D_{yz}}z\\sqrt{1+\\left(\\frac{-y}{\\sqrt{1-y^2}}\\right)^2+0^2}\\,dydz=2\\iint_{D_{yz}}z\\frac{1}{\\sqrt{1-y^2}}\\,dydz=2\\int_{-1}^1\\frac{1}{\\sqrt{1-y^2}}\\,dy\\int_0^1z\\,dz=\\pi$。",
            "综上 $\\iint_{\\Sigma}z\\,dS=0+\\pi+\\pi=2\\pi$。"
          ],
          "answer": "$\\iint_{\\Sigma}z\\,dS=2\\pi$。",
          "editorNote": "拓展例题，归入本节；最后一步写作 ∯Σ zdS（封闭曲面）。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 179–180 页"
        }
      ]
    },
    {
      "id": "dut-9-8",
      "chapterId": "dut-ch9",
      "number": "9.8",
      "title": "双侧曲面",
      "intro": "介绍双侧曲面与单侧曲面（莫比乌斯带）的区别，给出双侧曲面、有向曲面的定义，规定有向曲面小块在坐标面上的带号投影 (ΔS)xy，并通过水流过曲面的流量问题引出第二类曲面积分的实际背景。",
      "sources": [
        "高等数学（下）课件-第9章.pptx"
      ],
      "cards": [
        {
          "id": "c2-9-62",
          "sectionId": "dut-9-8",
          "kind": "definition",
          "title": "双侧曲面与单侧曲面",
          "brief": "在曲面一侧涂色后从该点出发在曲面上连续移动（不越过边界）到达不了另一侧，这样的曲面称为双侧曲面；莫比乌斯带只能用一种颜色连续着色，是单侧曲面。",
          "body": [
            "通常遇到的曲面都是双侧的。例如由方程 $z=z(x,y)$ 表示的曲面，有上侧与下侧之分（图 9-59）；又如包围某一空间区域的闭曲面，有外侧与内侧之分（图 9-60）。",
            "若在曲面上取定一点，将曲面的一侧涂上颜色，则从该点出发在曲面上连续移动（不越过曲面的边界），无论如何也到达不了未涂色的一侧，这样的曲面称为双侧曲面。",
            "但并不是所有的曲面都能够通过这种方式区分两侧，一个比较典型的例子就是莫比乌斯带。莫比乌斯带是由一长方形纸条 $ABCD$ 的一端 $AB$ 扭转 $180^\\circ$ 后，与另一端 $CD$ 拼接而成。我们发现，只能用一种颜色为莫比乌斯带连续着色（不会在表面某处突然变色），这种曲面我们称为单侧曲面。"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 183–184 页"
        },
        {
          "id": "c2-9-63",
          "sectionId": "dut-9-8",
          "kind": "definition",
          "title": "定义 1、定义 2：双侧曲面与有向曲面",
          "brief": "动点沿曲面上任意不越过边界的闭合路径回到出发点时单位法向量不变，则曲面为双侧曲面；选定了法向量方向的曲面称为有向曲面，法向量的方向也称为有向曲面的方向。",
          "body": [
            "定义 1：设 $\\Sigma$ 为一光滑曲面。在 $\\Sigma$ 上任取一点 $M$，曲面在 $M$ 处有两个相反的单位法向量，选定其中一个记为 $\\boldsymbol{n}(M)$。若动点 $P$ 自 $M$ 出发，沿 $\\Sigma$ 上任意一条不越过其边界的闭合路径连续运动回到 $M$ 时，$P$ 所对应的单位法向量 $\\boldsymbol{n}(P)$ 仍与出发时一致，则称 $\\Sigma$ 为双侧曲面；否则称 $\\Sigma$ 为单侧曲面。",
            "定义 2：设 $\\Sigma$ 为双侧曲面，如果选定了动点 $M$ 处的一个法向量方向，通过将点 $M$ 在 $\\Sigma$ 上连续地移动就可惟一确定 $\\Sigma$ 上其他点处法向量的方向，称确定了法向量方向的曲面为有向曲面，法向量的方向也称为有向曲面的方向。"
          ],
          "tips": [
            "课件定义 2 中的“动点 $M$”即定义 1 中取定的点 $M$。"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 185 页"
        },
        {
          "id": "c2-9-64",
          "sectionId": "dut-9-8",
          "kind": "definition",
          "title": "有向曲面小块在坐标面上的投影",
          "brief": "ΔS 在 xOy 面上的投影 (ΔS)xy 按 cosγ 的符号取 ±(Δσ)xy 或 0；类似可定义 (ΔS)yz 与 (ΔS)xz，曲面的侧可由单位法向量 en=(cosα,cosβ,cosγ) 表示。",
          "body": [
            "曲面的侧可以通过其单位法向量 $\\boldsymbol{e}_n=(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)$ 表示。设 $\\Sigma$ 是有向曲面，在 $\\Sigma$ 上取一小块曲面 $\\Delta S$，将 $\\Delta S$ 投影到 $xOy$ 面上得一投影区域，其面积记为 $(\\Delta\\sigma)_{xy}$，且假定在 $\\Delta S$ 上各点处的法向量与 $z$ 轴的夹角 $\\gamma$ 的余弦 $\\cos\\gamma$ 有相同的符号，则按规定取 $(\\Delta S)_{xy}$。",
            "当 $\\cos\\gamma>0$（上侧）时投影取正，当 $\\cos\\gamma<0$（下侧）时投影取负，当 $\\cos\\gamma\\equiv0$（即 $(\\Delta\\sigma)_{xy}=0$）时投影为 $0$。",
            "类似地可以定义 $\\Delta S$ 在 $yOz$ 面上的投影 $(\\Delta S)_{yz}$ 及 $\\Delta S$ 在 $xOz$ 面上的投影 $(\\Delta S)_{xz}$。"
          ],
          "formulas": [
            "(\\Delta S)_{xy}=\\begin{cases}(\\Delta\\sigma)_{xy}, & \\cos\\gamma>0,\\\\ -(\\Delta\\sigma)_{xy}, & \\cos\\gamma<0,\\\\ 0, & \\cos\\gamma\\equiv0.\\end{cases}",
            "\\boldsymbol{e}_n=(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 186 页"
        },
        {
          "id": "c2-9-65",
          "sectionId": "dut-9-8",
          "kind": "definition",
          "title": "流向曲面一侧的流量",
          "brief": "流速 v=(P,Q,R) 的水流过有向曲面 S 上小块 ΔSᵢ 的流量约为 v(Mᵢ)·n(Mᵢ)ΔSᵢ，通过整个曲面沿指定一侧的流量为 λ→0 时和式的极限。",
          "body": [
            "设有一河道，并假定河道中每一点的水流速度与时间无关，只与点的位置有关。设在河道中每一点 $(x,y,z)$ 处的水流速度向量为 $\\boldsymbol{v}=(P(x,y,z),Q(x,y,z),R(x,y,z))$。又假定在河道中有一双侧曲面 $S$，并在 $S$ 上选定一侧，求在单位时间内水流沿选定一侧的流量。",
            "在单位时间内穿越 $\\Delta S_i$ 的、沿 $\\boldsymbol{n}(M_i)$ 方向的水流量为 $\\Delta m_i=|\\boldsymbol{v}(M_i)|\\Delta S_i\\cos\\langle\\boldsymbol{v}(M_i),\\boldsymbol{n}(M_i)\\rangle=\\boldsymbol{v}(M_i)\\cdot\\boldsymbol{n}(M_i)\\Delta S_i$。",
            "因而通过整个曲面 $S$、沿 $\\boldsymbol{n}(M)$ 一侧的水流总量为 $m\\approx\\sum_{i=1}^{n}\\boldsymbol{v}(M_i)\\cdot\\boldsymbol{n}(M_i)\\Delta S_i$，对上式取极限，即有 $m=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}\\boldsymbol{v}(M_i)\\cdot\\boldsymbol{n}(M_i)\\Delta S_i$。这一和式极限正是下一节对坐标的曲面积分的实际背景。"
          ],
          "formulas": [
            "\\Delta m_i=|\\boldsymbol{v}(M_i)|\\Delta S_i\\cos\\langle\\boldsymbol{v}(M_i),\\boldsymbol{n}(M_i)\\rangle=\\boldsymbol{v}(M_i)\\cdot\\boldsymbol{n}(M_i)\\Delta S_i",
            "m=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}\\boldsymbol{v}(M_i)\\cdot\\boldsymbol{n}(M_i)\\Delta S_i"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 187–188 页"
        },
        {
          "id": "c2-9-66",
          "sectionId": "dut-9-8",
          "kind": "definition",
          "title": "定义 3：对坐标 x、y 的曲面积分",
          "brief": "Σ 为光滑（或分片光滑）的有向曲面，R 在 Σ 上有界，若 λ→0 时和式 ΣR(ξᵢ,ηᵢ,ζᵢ)(ΔSᵢ)xy 的极限存在，则称此极限为 R 在有向曲面 Σ 上对坐标 x、y 的曲面积分，记作 ∬Σ R(x,y,z)dxdy。",
          "body": [
            "定义 3：设 $\\Sigma$ 为光滑（或分片光滑）的有向曲面，函数 $R(x,y,z)$ 在 $\\Sigma$ 上有界，将 $\\Sigma$ 任意分成 $n$ 片小曲面 $\\Delta S_i$（$i=1,2,\\cdots,n$），$\\lambda$ 为各小曲面直径的最大值，在每片 $\\Delta S_i$ 上任取一点 $(\\xi_i,\\eta_i,\\zeta_i)$，若极限 $\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}R(\\xi_i,\\eta_i,\\zeta_i)(\\Delta S_i)_{xy}$ 存在，则称此极限为函数 $R(x,y,z)$ 在有向曲面 $\\Sigma$ 上对坐标 $x$、$y$ 的曲面积分，记作 $\\iint_{\\Sigma}R(x,y,z)\\,dxdy$。",
            "其中 $R(x,y,z)$ 称为被积函数，$\\Sigma$ 称为有向积分曲面。"
          ],
          "formulas": [
            "\\iint_{\\Sigma}R(x,y,z)\\,dxdy=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}R(\\xi_i,\\eta_i,\\zeta_i)(\\Delta S_i)_{xy}"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 190 页"
        },
        {
          "id": "c2-9-67",
          "sectionId": "dut-9-8",
          "kind": "definition",
          "title": "对坐标 y、z 及 z、x 的曲面积分：第二类曲面积分",
          "brief": "类似地定义 ∬Σ P dydz=lim ΣP(ξᵢ,ηᵢ,ζᵢ)(ΔSᵢ)yz 与 ∬Σ Q dzdx=lim ΣQ(ξᵢ,ηᵢ,ζᵢ)(ΔSᵢ)zx，三个曲面积分统称第二类曲面积分；分片光滑曲面上积分等于各片上积分之和，封闭曲面时 ∬ 改记为 ∯，P、Q、R 连续时积分必存在。",
          "body": [
            "类似地，可以定义函数 $P(x,y,z)$ 在有向曲面 $\\Sigma$ 上对坐标 $y$、$z$ 的曲面积分 $\\iint_{\\Sigma}P(x,y,z)\\,dydz=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}P(\\xi_i,\\eta_i,\\zeta_i)(\\Delta S_i)_{yz}$；定义函数 $Q(x,y,z)$ 在有向曲面 $\\Sigma$ 上对坐标 $z$、$x$ 的曲面积分 $\\iint_{\\Sigma}Q(x,y,z)\\,dzdx=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}Q(\\xi_i,\\eta_i,\\zeta_i)(\\Delta S_i)_{zx}$。以上三个曲面积分也称为第二类曲面积分。",
            "若 $\\Sigma$ 为分片光滑的有向曲面，则 $P(x,y,z)$、$Q(x,y,z)$、$R(x,y,z)$ 在 $\\Sigma$ 上的曲面积分等于在各片光滑曲面上曲面积分的和。",
            "若 $\\Sigma$ 为封闭的有向曲面，则曲面积分记号中的 $\\iint$ 改记为 $\\oiint$。",
            "可以证明，若函数 $P(x,y,z)$、$Q(x,y,z)$、$R(x,y,z)$ 在有向曲面 $\\Sigma$ 上连续，则对坐标的曲面积分 $\\iint_{\\Sigma}P\\,dydz+\\iint_{\\Sigma}Q\\,dzdx+\\iint_{\\Sigma}R\\,dxdy$ 必存在。以后总假定 $P(x,y,z)$、$Q(x,y,z)$、$R(x,y,z)$ 在 $\\Sigma$ 上连续。"
          ],
          "formulas": [
            "\\iint_{\\Sigma}P(x,y,z)\\,dydz=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}P(\\xi_i,\\eta_i,\\zeta_i)(\\Delta S_i)_{yz}",
            "\\iint_{\\Sigma}Q(x,y,z)\\,dzdx=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}Q(\\xi_i,\\eta_i,\\zeta_i)(\\Delta S_i)_{zx}",
            "\\iint_{\\Sigma}P(x,y,z)\\,dydz+\\iint_{\\Sigma}Q(x,y,z)\\,dzdx+\\iint_{\\Sigma}R(x,y,z)\\,dxdy"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 191–192 页"
        },
        {
          "id": "c2-9-68",
          "sectionId": "dut-9-8",
          "kind": "formula",
          "title": "第二类曲面积分的合并形式与向量形式",
          "brief": "应用中常把三个积分合并写成 ∬Σ P dydz+Q dzdx+R dxdy；令 A=P i+Q j+R k，dS=dydz i+dzdx j+dxdy k，则可写成 ∬Σ A·dS，dS 称为有向曲面面积元素。",
          "body": [
            "在应用中出现较多的是 $\\iint_{\\Sigma}P(x,y,z)\\,dydz+\\iint_{\\Sigma}Q(x,y,z)\\,dzdx+\\iint_{\\Sigma}R(x,y,z)\\,dxdy$ 这种合并起来的形式。为简单记，上式记为 $\\iint_{\\Sigma}P(x,y,z)\\,dydz+Q(x,y,z)\\,dzdx+R(x,y,z)\\,dxdy$。",
            "如果令 $\\boldsymbol{A}(x,y,z)=P(x,y,z)\\boldsymbol{i}+Q(x,y,z)\\boldsymbol{j}+R(x,y,z)\\boldsymbol{k}$，$d\\boldsymbol{S}=dydz\\,\\boldsymbol{i}+dzdx\\,\\boldsymbol{j}+dxdy\\,\\boldsymbol{k}$，那么上式就可以写成简便的向量形式 $\\iint_{\\Sigma}\\boldsymbol{A}(x,y,z)\\cdot d\\boldsymbol{S}$，其中 $d\\boldsymbol{S}$ 称为有向曲面面积元素。"
          ],
          "formulas": [
            "\\iint_{\\Sigma}P\\,dydz+Q\\,dzdx+R\\,dxdy",
            "\\boldsymbol{A}(x,y,z)=P\\boldsymbol{i}+Q\\boldsymbol{j}+R\\boldsymbol{k},\\quad d\\boldsymbol{S}=dydz\\,\\boldsymbol{i}+dzdx\\,\\boldsymbol{j}+dxdy\\,\\boldsymbol{k}",
            "\\iint_{\\Sigma}\\boldsymbol{A}(x,y,z)\\cdot d\\boldsymbol{S}"
          ],
          "tips": [
            "课件向量形式中的 $A$ 与 $dS$ 均为向量，此处加粗以示区别。"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 193 页"
        },
        {
          "id": "c2-9-69",
          "sectionId": "dut-9-8",
          "kind": "formula",
          "title": "对坐标的曲面积分的性质 1–3",
          "brief": "性质 1：取相反侧的有向曲面上的积分变号；性质 2：线性性质；性质 3：Σ 分成同侧的 Σ₁ 与 Σ₂ 两部分时，积分等于两部分上积分之和。",
          "body": [
            "性质 1：设 $\\Sigma^-$ 为与 $\\Sigma$ 取相反侧的有向曲面，则 $\\iint_{\\Sigma^-}P\\,dydz+Q\\,dzdx+R\\,dxdy=-\\iint_{\\Sigma}P\\,dydz+Q\\,dzdx+R\\,dxdy$。这是第二类曲面积分区别于第一类曲面积分的重要特征：积分与曲面的侧有关。",
            "性质 2：设 $\\alpha$、$\\beta$、$\\gamma$ 为常数，则积分满足线性运算。",
            "性质 3：如果将 $\\Sigma$ 分为 $\\Sigma_1$ 与 $\\Sigma_2$ 两部分，且 $\\Sigma_1$ 与 $\\Sigma_2$ 和 $\\Sigma$ 具有相同的侧，则 $\\Sigma$ 上的积分等于 $\\Sigma_1$ 与 $\\Sigma_2$ 上积分之和。"
          ],
          "formulas": [
            "\\iint_{\\Sigma^-}P\\,dydz+Q\\,dzdx+R\\,dxdy=-\\iint_{\\Sigma}P\\,dydz+Q\\,dzdx+R\\,dxdy",
            "\\iint_{\\Sigma}\\alpha P\\,dydz+\\beta Q\\,dzdx+\\gamma R\\,dxdy=\\alpha\\iint_{\\Sigma}P\\,dydz+\\beta\\iint_{\\Sigma}Q\\,dzdx+\\gamma\\iint_{\\Sigma}R\\,dxdy",
            "\\iint_{\\Sigma}P\\,dydz+Q\\,dzdx+R\\,dxdy=\\iint_{\\Sigma_1}P\\,dydz+Q\\,dzdx+R\\,dxdy+\\iint_{\\Sigma_2}P\\,dydz+Q\\,dzdx+R\\,dxdy\\ (\\Sigma_1,\\Sigma_2\\text{ 与 }\\Sigma\\text{ 同侧})"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 194–195 页"
        },
        {
          "id": "c2-9-70",
          "sectionId": "dut-9-8",
          "kind": "theorem",
          "title": "定理 1：化为二重积分（Σ: z=z(x,y)）",
          "brief": "光滑有向曲面 Σ 由 z=z(x,y) 给出，在 xOy 面上投影为 Dxy，则 ∬Σ R dxdy=±∬Dxy R(x,y,z(x,y))dxdy，Σ 取上侧时取正号，取下侧时取负号。",
          "body": [
            "定理 1：设光滑有向曲面 $\\Sigma$ 由方程 $z=z(x,y)$ 给出，$\\Sigma$ 在 $xOy$ 面上的投影区域为 $D_{xy}$，函数 $z=z(x,y)$ 在 $D_{xy}$ 上具有连续偏导数，且函数 $R(x,y,z)$ 在 $\\Sigma$ 上连续，则有 $\\iint_{\\Sigma}R(x,y,z)\\,dxdy=\\pm\\iint_{D_{xy}}R(x,y,z(x,y))\\,dxdy$。",
            "其中当 $\\Sigma$ 取上侧时，二重积分前面取正号；当 $\\Sigma$ 取下侧时，二重积分前面取负号。",
            "计算步骤：把 $z$ 换成 $z(x,y)$，把 $\\Sigma$ 换成投影区域 $D_{xy}$，再根据曲面的侧决定正负号；若曲面分片给出（如球面分成上、下两半），则分别计算后相加。"
          ],
          "formulas": [
            "\\iint_{\\Sigma}R(x,y,z)\\,dxdy=\\pm\\iint_{D_{xy}}R(x,y,z(x,y))\\,dxdy"
          ],
          "tips": [
            "符号由曲面的侧决定：上侧取正、下侧取负，与二重积分本身积分值的正负无关。"
          ],
          "exampleIds": [
            "e2-9-48",
            "e2-9-49"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 197 页"
        },
        {
          "id": "c2-9-71",
          "sectionId": "dut-9-8",
          "kind": "formula",
          "title": "Σ: x=x(y,z) 或 y=y(z,x) 时的计算公式",
          "brief": "∬Σ P dydz=±∬Dyz P(x(y,z),y,z)dydz，前侧取正、后侧取负；∬Σ Q dzdx=±∬Dzx Q(x,y(z,x),z)dzdx，右侧取正、左侧取负。",
          "body": [
            "类似地，如果 $\\Sigma$ 由 $x=x(y,z)$（$(y,z)\\in D_{yz}$）给出，则 $\\iint_{\\Sigma}P(x,y,z)\\,dydz=\\pm\\iint_{D_{yz}}P(x(y,z),y,z)\\,dydz$，当 $\\Sigma$ 取前侧时，二重积分前面取正号；当 $\\Sigma$ 取后侧时，二重积分前面取负号。",
            "如果 $\\Sigma$ 由 $y=y(z,x)$（$(z,x)\\in D_{zx}$）给出，则 $\\iint_{\\Sigma}Q(x,y,z)\\,dzdx=\\pm\\iint_{D_{zx}}Q(x,y(z,x),z)\\,dzdx$，当 $\\Sigma$ 取右侧时，二重积分前面取正号；当 $\\Sigma$ 取左侧时，二重积分前面取负号。",
            "三个公式合起来的记忆方法：对哪两个坐标积分，就把曲面投影到相应的坐标面上，并把另一个变量用曲面方程替换，符号由该坐标轴方向上曲面的侧决定。"
          ],
          "formulas": [
            "\\iint_{\\Sigma}P(x,y,z)\\,dydz=\\pm\\iint_{D_{yz}}P(x(y,z),y,z)\\,dydz",
            "\\iint_{\\Sigma}Q(x,y,z)\\,dzdx=\\pm\\iint_{D_{zx}}Q(x,y(z,x),z)\\,dzdx"
          ],
          "exampleIds": [
            "e2-9-50"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 198 页"
        },
        {
          "id": "c2-9-72",
          "sectionId": "dut-9-8",
          "kind": "method",
          "title": "注意：曲面垂直于坐标面时积分为零",
          "brief": "Σ 垂直于 xOy 面时有向投影 dxdy=0，∬Σ R dxdy=0；垂直于 yOz 面时 ∬Σ P dydz=0；垂直于 zOx 面时 ∬Σ Q dzdx=0。",
          "body": [
            "（1）如果 $\\Sigma$ 垂直于 $xOy$ 坐标面，有向投影 $dxdy=0$，则 $\\iint_{\\Sigma}R(x,y,z)\\,dxdy=0$。",
            "（2）如果 $\\Sigma$ 垂直于 $yOz$ 坐标面，有向投影 $dydz=0$，则 $\\iint_{\\Sigma}P(x,y,z)\\,dydz=0$。",
            "（3）如果 $\\Sigma$ 垂直于 $zOx$ 坐标面，有向投影 $dzdx=0$，则 $\\iint_{\\Sigma}Q(x,y,z)\\,dzdx=0$。",
            "例如柱面的侧面垂直于 $xOy$ 面，其上的 $dxdy$ 项积分为零；平面 $z=$ 常数（上、下底面）垂直于 $yOz$ 面与 $zOx$ 面，其上的 $dydz$ 与 $dzdx$ 项积分为零。"
          ],
          "formulas": [
            "\\Sigma\\perp xOy\\ \\Rightarrow\\ \\iint_{\\Sigma}R\\,dxdy=0",
            "\\Sigma\\perp yOz\\ \\Rightarrow\\ \\iint_{\\Sigma}P\\,dydz=0",
            "\\Sigma\\perp zOx\\ \\Rightarrow\\ \\iint_{\\Sigma}Q\\,dzdx=0"
          ],
          "exampleIds": [
            "e2-9-50"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 199 页"
        }
      ],
      "examples": [
        {
          "id": "e2-9-48",
          "sectionId": "dut-9-8",
          "label": "例 1",
          "problem": "计算 $\\iint_{\\Sigma}x^2y^2z\\,dxdy$，其中 $\\Sigma$ 为锥面 $z=\\sqrt{x^2+y^2}$（$0\\leqslant z\\leqslant R$）的下侧。",
          "solution": [
            "锥面在 $xOy$ 面上的投影区域为 $D_{xy}=\\{(x,y)\\mid x^2+y^2\\leqslant R^2\\}$。",
            "$\\Sigma$ 取下侧，故取负号：$\\iint_{\\Sigma}x^2y^2z\\,dxdy=-\\iint_{D_{xy}}x^2y^2\\sqrt{x^2+y^2}\\,dxdy=-\\int_0^{2\\pi}d\\theta\\int_0^R r^6\\cos^2\\theta\\sin^2\\theta\\,dr=-\\frac{\\pi}{28}R^7$。"
          ],
          "answer": "$\\iint_{\\Sigma}x^2y^2z\\,dxdy=-\\frac{\\pi}{28}R^7$。",
          "editorNote": "课件最后一步直接给出结果：$\\int_0^{2\\pi}\\cos^2\\theta\\sin^2\\theta\\,d\\theta=\\frac{\\pi}{4}$，$\\int_0^R r^6\\,dr=\\frac{R^7}{7}$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 200 页"
        },
        {
          "id": "e2-9-49",
          "sectionId": "dut-9-8",
          "label": "例 2",
          "problem": "计算 $\\iint_{\\Sigma}xyz\\,dxdy$，其中 $\\Sigma$ 为球面 $x^2+y^2+z^2=1$ 外侧在 $x\\geqslant0$，$y\\geqslant0$ 的部分。",
          "solution": [
            "把 $\\Sigma$ 分成两部分：$\\Sigma_1:\\ z=-\\sqrt{1-x^2-y^2}$ 取下侧；$\\Sigma_2:\\ z=\\sqrt{1-x^2-y^2}$ 取上侧。$\\Sigma_1$ 与 $\\Sigma_2$ 在 $xOy$ 面上的投影区域均为 $D_{xy}=\\{(x,y)\\mid x^2+y^2\\leqslant1,\\ x\\geqslant0,\\ y\\geqslant0\\}$。",
            "$\\iint_{\\Sigma}xyz\\,dxdy=\\iint_{\\Sigma_1}xyz\\,dxdy+\\iint_{\\Sigma_2}xyz\\,dxdy$，其中 $\\iint_{\\Sigma_1}xyz\\,dxdy=-\\iint_{D_{xy}}xy(-\\sqrt{1-x^2-y^2})\\,dxdy$，$\\iint_{\\Sigma_2}xyz\\,dxdy=\\iint_{D_{xy}}xy\\sqrt{1-x^2-y^2}\\,dxdy$，",
            "所以有 $\\iint_{\\Sigma}xyz\\,dxdy=2\\iint_{D_{xy}}xy\\sqrt{1-x^2-y^2}\\,dxdy=2\\iint_{D_{xy}}\\rho^2\\sin\\theta\\cos\\theta\\sqrt{1-\\rho^2}\\,\\rho\\,d\\rho d\\theta=\\int_0^{\\pi/2}\\sin2\\theta\\,d\\theta\\int_0^1\\rho^3\\sqrt{1-\\rho^2}\\,d\\rho=\\frac{2}{15}$。"
          ],
          "answer": "$\\iint_{\\Sigma}xyz\\,dxdy=\\frac{2}{15}$。",
          "editorNote": "课件最后一步直接给出结果：$\\int_0^{\\pi/2}\\sin2\\theta\\,d\\theta=1$，$\\int_0^1\\rho^3\\sqrt{1-\\rho^2}\\,d\\rho=\\frac{2}{15}$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 201–202 页"
        },
        {
          "id": "e2-9-50",
          "sectionId": "dut-9-8",
          "label": "例 3",
          "problem": "求 $I=\\iint_{S}(y-z)x\\,dydz+(x-y)\\,dxdy$，其中 $S$ 是柱面 $x^2+y^2=1$ 及平面 $z=0$，$z=3$ 所围立体之边界曲面的外侧。",
          "solution": [
            "把边界曲面分成四片：顶面 $\\Sigma_1:\\ z=3$（上侧）、底面 $\\Sigma_2:\\ z=0$（下侧）、柱面的前半 $\\Sigma_3:\\ x=\\sqrt{1-y^2}$（前侧）、后半 $\\Sigma_4:\\ x=-\\sqrt{1-y^2}$（后侧）。$\\Sigma_1$、$\\Sigma_2$ 垂直于 $yOz$ 面，其上 $dydz=0$；$\\Sigma_3$、$\\Sigma_4$ 垂直于 $xOy$ 面，其上 $dxdy=0$。",
            "$\\iint_{\\Sigma_1}(x-y)\\,dxdy=\\iint_{x^2+y^2\\leqslant1}(x-y)\\,dxdy$，$\\iint_{\\Sigma_2}(x-y)\\,dxdy=-\\iint_{x^2+y^2\\leqslant1}(x-y)\\,dxdy$，故 $\\iint_{\\Sigma_1+\\Sigma_2}=0$。",
            "$\\iint_{\\Sigma_3}(y-z)x\\,dydz=\\iint_{D_{yz}}(y-z)\\sqrt{1-y^2}\\,dydz$，$\\iint_{\\Sigma_4}(y-z)x\\,dydz=-\\iint_{D_{yz}}(y-z)\\sqrt{1-y^2}\\,dydz$，",
            "$\\iint_{\\Sigma_3+\\Sigma_4}=2\\iint_{D_{yz}}(y-z)\\sqrt{1-y^2}\\,dydz=2\\int_0^3(-z)\\,dz\\int_{-1}^1\\sqrt{1-y^2}\\,dy=-\\frac{9}{2}\\pi$。",
            "$I=\\sum_{i=1}^{4}\\iint_{S_i}=-\\frac{9}{2}\\pi$。"
          ],
          "answer": "$I=-\\frac{9}{2}\\pi$。",
          "editorNote": "拓展例题，归入本节。各步均省略了被积积分式，只写积分号；$\\iint_{D_{yz}}y\\sqrt{1-y^2}\\,dydz$ 关于 $y$ 为奇函数且 $D_{yz}$ 关于 $y=0$ 对称，故其值为 $0$；$\\int_{-1}^1\\sqrt{1-y^2}\\,dy=\\frac{\\pi}{2}$，$\\int_0^3 z\\,dz=\\frac{9}{2}$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 203 页"
        }
      ]
    },
    {
      "id": "dut-9-9",
      "chapterId": "dut-ch9",
      "number": "9.9",
      "title": "高斯公式",
      "intro": "高斯公式表达空间闭区域上的三重积分与其边界曲面上曲面积分之间的关系。掌握高斯公式及其用两类曲面积分联系的表示形式、证明思路，并学会用高斯公式计算封闭曲面外侧的曲面积分，包括补面后应用高斯公式的情形。",
      "sources": [
        "高等数学（下）课件-第9章.pptx"
      ],
      "cards": [
        {
          "id": "c2-9-73",
          "sectionId": "dut-9-9",
          "kind": "theorem",
          "title": "定理 1：高斯公式",
          "brief": "空间闭区域 Ω 由分片光滑的曲面 Σ 围成，P、Q、R 在 Ω 上具有一阶连续偏导数，则 ∭Ω(Px+Qy+Rz)dv=∯Σ P dydz+Q dzdx+R dxdy=∯Σ(P cosα+Q cosβ+R cosγ)dS，其中 Σ 取外侧。",
          "body": [
            "格林公式表达出平面区域上的二重积分与其边界曲线上的曲线积分之间的关系，而高斯公式表达出空间区域上的三重积分与其边界曲面上的曲面积分的关系。",
            "定理 1：设空间闭区域 $\\Omega$ 由分片光滑的曲面 $\\Sigma$ 围成，函数 $P(x,y,z)$、$Q(x,y,z)$、$R(x,y,z)$ 在 $\\Omega$ 上具有一阶连续偏导数，则有 $\\iiint_{\\Omega}\\left(\\frac{\\partial P}{\\partial x}+\\frac{\\partial Q}{\\partial y}+\\frac{\\partial R}{\\partial z}\\right)dv=\\oiint_{\\Sigma}P\\,dydz+Q\\,dzdx+R\\,dxdy$。",
            "利用两类曲面积分的联系，高斯公式又可写成 $\\iiint_{\\Omega}\\left(\\frac{\\partial P}{\\partial x}+\\frac{\\partial Q}{\\partial y}+\\frac{\\partial R}{\\partial z}\\right)dv=\\oiint_{\\Sigma}(P\\cos\\alpha+Q\\cos\\beta+R\\cos\\gamma)\\,dS$，其中 $\\Sigma$ 取外侧，$\\cos\\alpha$、$\\cos\\beta$、$\\cos\\gamma$ 为 $\\Sigma$ 上点 $(x,y,z)$ 处的法向量 $\\boldsymbol{n}$ 的方向余弦。",
            "使用要点：$\\Sigma$ 必须是封闭曲面且取外侧（取内侧时结果变号）；若曲面不封闭，可补一片辅助曲面使之封闭，再用高斯公式后减去辅助曲面上的积分；被积函数中缺少的项对应的偏导数为零。"
          ],
          "formulas": [
            "\\iiint_{\\Omega}\\left(\\frac{\\partial P}{\\partial x}+\\frac{\\partial Q}{\\partial y}+\\frac{\\partial R}{\\partial z}\\right)dv=\\oiint_{\\Sigma}P\\,dydz+Q\\,dzdx+R\\,dxdy",
            "\\iiint_{\\Omega}\\left(\\frac{\\partial P}{\\partial x}+\\frac{\\partial Q}{\\partial y}+\\frac{\\partial R}{\\partial z}\\right)dv=\\oiint_{\\Sigma}(P\\cos\\alpha+Q\\cos\\beta+R\\cos\\gamma)\\,dS"
          ],
          "exampleIds": [
            "e2-9-51",
            "e2-9-52",
            "e2-9-53"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 206 页"
        },
        {
          "id": "c2-9-74",
          "sectionId": "dut-9-9",
          "kind": "method",
          "title": "高斯公式的证明思路",
          "brief": "对既是 X 型又是 Y 型的区域，分别证明 ∭Ω ∂R/∂z dv=∯Σ R dxdy、∭Ω ∂Q/∂y dv=∯Σ Q dzdx、∭Ω ∂P/∂x dv=∯Σ P dydz，三式相加即得。",
          "body": [
            "设 $\\Sigma_1:\\ z=z_1(x,y)$，$(x,y)\\in D_{xy}$，取下侧；$\\Sigma_2:\\ z=z_2(x,y)$，$(x,y)\\in D_{xy}$，取上侧；$\\Sigma_3$：以 $D_{xy}$ 的边界曲线为准线而母线平行于 $z$ 轴的柱面的一部分，取外侧（如图 7-96）。",
            "一方面，由三重积分计算法，有 $\\iiint_{\\Omega}\\frac{\\partial R}{\\partial z}\\,dv=\\iint_{D_{xy}}dxdy\\int_{z_1(x,y)}^{z_2(x,y)}\\frac{\\partial R}{\\partial z}\\,dz=\\iint_{D_{xy}}[R(x,y,z_2(x,y))-R(x,y,z_1(x,y))]\\,dxdy$。",
            "另一方面，由第二类曲面积分公式，有 $\\oiint_{\\Sigma}R\\,dxdy=\\left(\\iint_{\\Sigma_1}+\\iint_{\\Sigma_2}+\\iint_{\\Sigma_3}\\right)R\\,dxdy=-\\iint_{D_{xy}}R(x,y,z_1(x,y))\\,dxdy+\\iint_{D_{xy}}R(x,y,z_2(x,y))\\,dxdy+0=\\iint_{D_{xy}}[R(x,y,z_2(x,y))-R(x,y,z_1(x,y))]\\,dxdy$，故得到 $\\iiint_{\\Omega}\\frac{\\partial R}{\\partial z}\\,dv=\\oiint_{\\Sigma}R\\,dxdy$。",
            "同理可得 $\\iiint_{\\Omega}\\frac{\\partial Q}{\\partial y}\\,dv=\\oiint_{\\Sigma}Q\\,dzdx$，$\\iiint_{\\Omega}\\frac{\\partial P}{\\partial x}\\,dv=\\oiint_{\\Sigma}P\\,dydz$，因此三式相加即得高斯公式。"
          ],
          "formulas": [
            "\\iiint_{\\Omega}\\frac{\\partial R}{\\partial z}\\,dv=\\oiint_{\\Sigma}R\\,dxdy",
            "\\iiint_{\\Omega}\\frac{\\partial Q}{\\partial y}\\,dv=\\oiint_{\\Sigma}Q\\,dzdx,\\quad \\iiint_{\\Omega}\\frac{\\partial P}{\\partial x}\\,dv=\\oiint_{\\Sigma}P\\,dydz"
          ],
          "tips": [
            "$\\Sigma_3$ 垂直于 $xOy$ 面，$dxdy=0$，故其上的积分为 $0$。"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 207–208 页"
        },
        {
          "id": "c2-9-75",
          "sectionId": "dut-9-9",
          "kind": "theorem",
          "title": "定理 2：斯托克斯公式",
          "brief": "Γ 为分段光滑的空间有向闭曲线，Σ 是以 Γ 为边界的分片光滑有向曲面，二者方向符合右手规则，P、Q、R 在包含 Σ 的区域 Ω 内具有一阶连续偏导数，则 ∬Σ(Ry−Qz)dydz+(Pz−Rx)dzdx+(Qx−Py)dxdy=∮Γ P dx+Q dy+R dz。",
          "body": [
            "定理 2：设 $\\Gamma$ 为分段光滑的空间有向闭曲线，$\\Sigma$ 是以 $\\Gamma$ 为边界的分片光滑的有向曲面，$\\Gamma$ 的方向与 $\\Sigma$ 的方向符合右手规则（当右手四指沿 $\\Gamma$ 的方向弯曲时，拇指所指的方向就是 $\\Sigma$ 的方向），函数 $P(x,y,z)$、$Q(x,y,z)$、$R(x,y,z)$ 在包含曲面 $\\Sigma$ 的一个空间区域 $\\Omega$ 内具有一阶连续偏导数，则有",
            "$\\iint_{\\Sigma}\\left(\\frac{\\partial R}{\\partial y}-\\frac{\\partial Q}{\\partial z}\\right)dydz+\\left(\\frac{\\partial P}{\\partial z}-\\frac{\\partial R}{\\partial x}\\right)dzdx+\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dxdy=\\oint_{\\Gamma}P\\,dx+Q\\,dy+R\\,dz$。",
            "为便于记忆，公式可写成行列式形式：第一行是 $dydz$、$dzdx$、$dxdy$，第二行是 $\\frac{\\partial}{\\partial x}$、$\\frac{\\partial}{\\partial y}$、$\\frac{\\partial}{\\partial z}$，第三行是 $P$、$Q$、$R$，按第一行展开即得左端的三个系数。",
            "利用两类曲面积分的联系 $dydz=\\cos\\alpha\\,dS$，$dzdx=\\cos\\beta\\,dS$，$dxdy=\\cos\\gamma\\,dS$，斯托克斯公式也可写成对面积的曲面积分 $\\iint_{\\Sigma}\\begin{vmatrix}\\cos\\alpha & \\cos\\beta & \\cos\\gamma\\\\ \\frac{\\partial}{\\partial x} & \\frac{\\partial}{\\partial y} & \\frac{\\partial}{\\partial z}\\\\ P & Q & R\\end{vmatrix}dS=\\oint_{\\Gamma}P\\,dx+Q\\,dy+R\\,dz$，其中 $\\cos\\alpha$、$\\cos\\beta$、$\\cos\\gamma$ 为有向曲面 $\\Sigma$ 的法向量的方向余弦。"
          ],
          "formulas": [
            "\\iint_{\\Sigma}\\left(\\frac{\\partial R}{\\partial y}-\\frac{\\partial Q}{\\partial z}\\right)dydz+\\left(\\frac{\\partial P}{\\partial z}-\\frac{\\partial R}{\\partial x}\\right)dzdx+\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dxdy=\\oint_{\\Gamma}P\\,dx+Q\\,dy+R\\,dz",
            "\\iint_{\\Sigma}\\begin{vmatrix}dydz & dzdx & dxdy\\\\ \\frac{\\partial}{\\partial x} & \\frac{\\partial}{\\partial y} & \\frac{\\partial}{\\partial z}\\\\ P & Q & R\\end{vmatrix}=\\iint_{\\Sigma}\\begin{vmatrix}\\cos\\alpha & \\cos\\beta & \\cos\\gamma\\\\ \\frac{\\partial}{\\partial x} & \\frac{\\partial}{\\partial y} & \\frac{\\partial}{\\partial z}\\\\ P & Q & R\\end{vmatrix}dS=\\oint_{\\Gamma}P\\,dx+Q\\,dy+R\\,dz"
          ],
          "tips": [
            "使用前先由 $\\Gamma$ 的方向按右手规则确定 $\\Sigma$ 的侧，侧取反时曲面积分变号。"
          ],
          "exampleIds": [
            "e2-9-54"
          ],
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 212 页"
        }
      ],
      "examples": [
        {
          "id": "e2-9-51",
          "sectionId": "dut-9-9",
          "label": "例 1",
          "problem": "利用高斯公式计算曲面积分 $\\oiint_{\\Sigma}z\\,dxdy$，其中 $\\Sigma$ 为空间区域 $\\Omega:\\ x^2+y^2+z^2\\leqslant1$，$x\\geqslant0$，$y\\geqslant0$，$z\\geqslant0$ 的边界曲面，并取外侧。",
          "solution": [
            "空间区域 $\\Omega$ 由封闭曲面 $\\Sigma$ 所围成，且 $\\Sigma$ 取外侧。由于 $P(x,y,z)=Q(x,y,z)=0$，$R(x,y,z)=z$，故由高斯公式，得",
            "$\\oiint_{\\Sigma}z\\,dxdy=\\iiint_{\\Omega}(0+0+1)\\,dv=\\iiint_{\\Omega}dv=\\frac{1}{8}\\cdot\\frac{4}{3}\\pi=\\frac{\\pi}{6}$。"
          ],
          "answer": "$\\oiint_{\\Sigma}z\\,dxdy=\\frac{\\pi}{6}$。",
          "editorNote": "课件末式写作 $\\frac{1}{4}\\cdot\\frac{4}{3}\\pi=\\frac{1}{3}\\pi$。但按题设 $\\Omega$ 为单位球在第一卦限的部分（课件配图亦为第一卦限），其体积为球体积的 $\\frac{1}{8}$，故此处按正确值 $\\frac{\\pi}{6}$ 书写；若课件原意为 $\\frac{\\pi}{3}$，则题设区域应为半球再截去四分之一（两个卦限）。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 209 页"
        },
        {
          "id": "e2-9-52",
          "sectionId": "dut-9-9",
          "label": "例 2",
          "problem": "计算曲面积分 $\\iint_{\\Sigma}(x-y)\\,dxdy+(y-z)x\\,dydz$，其中 $\\Sigma$ 为柱面 $x^2+y^2=1$ 及平面 $z=0$，$z=3$ 所围成的空间闭区域 $\\Omega$ 的整个边界曲面的外侧。",
          "solution": [
            "$P=(y-z)x$，$Q=0$，$R=x-y$，则 $\\frac{\\partial P}{\\partial x}=y-z$，$\\frac{\\partial Q}{\\partial y}=0$，$\\frac{\\partial R}{\\partial z}=0$。",
            "由高斯公式，可得 $\\oiint_{\\Sigma}(x-y)\\,dxdy+(y-z)x\\,dydz=\\iiint_{\\Omega}(y-z)\\,dxdydz=\\iiint_{\\Omega}(r\\sin\\theta-z)\\,r\\,drd\\theta dz=\\int_0^{2\\pi}d\\theta\\int_0^1r\\,dr\\int_0^3(r\\sin\\theta-z)\\,dz=-\\frac{9\\pi}{2}$。"
          ],
          "answer": "曲面积分为 $-\\frac{9\\pi}{2}$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 210 页"
        },
        {
          "id": "e2-9-53",
          "sectionId": "dut-9-9",
          "label": "例 3",
          "problem": "计算 $I=\\iint_{\\Sigma}(x^2\\cos\\alpha+y^2\\cos\\beta+z^2\\cos\\gamma)\\,dS$，其中 $\\Sigma:\\ z=\\sqrt{x^2+y^2}$（$0\\leqslant z\\leqslant h$）取下侧，$\\cos\\alpha$、$\\cos\\beta$、$\\cos\\gamma$ 为 $\\Sigma$ 上点 $(x,y,z)$ 处的法向量 $\\boldsymbol{n}$ 的方向余弦。",
          "solution": [
            "引入平面 $\\Sigma_1:\\ z=h$（$x^2+y^2\\leqslant h^2$），取上侧。则 $\\Sigma+\\Sigma_1$ 为圆锥体 $\\Omega$ 的边界曲面外侧。",
            "$I=\\iint_{\\Sigma}(x^2\\cos\\alpha+y^2\\cos\\beta+z^2\\cos\\gamma)\\,dS=\\iint_{\\Sigma+\\Sigma_1}(x^2\\cos\\alpha+y^2\\cos\\beta+z^2\\cos\\gamma)\\,dS-\\iint_{\\Sigma_1}(x^2\\cos\\alpha+y^2\\cos\\beta+z^2\\cos\\gamma)\\,dS$",
            "$=2\\iiint_{\\Omega}(x+y+z)\\,dv-\\iint_{D_{xy}}h^2\\,dxdy=-\\frac{\\pi h^4}{2}$。"
          ],
          "answer": "$I=-\\frac{\\pi h^4}{2}$。",
          "editorNote": "本例内容为补面后用高斯公式，归入本节。最后一步直接给出结果：由对称性 $\\iiint_{\\Omega}x\\,dv=\\iiint_{\\Omega}y\\,dv=0$，$\\iiint_{\\Omega}z\\,dv=\\int_0^h z\\cdot\\pi z^2\\,dz=\\frac{\\pi h^4}{4}$；$\\iint_{D_{xy}}h^2\\,dxdy=h^2\\cdot\\pi h^2=\\pi h^4$，故 $I=\\frac{\\pi h^4}{2}-\\pi h^4=-\\frac{\\pi h^4}{2}$。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 214 页"
        },
        {
          "id": "e2-9-54",
          "sectionId": "dut-9-9",
          "label": "例 1",
          "problem": "求 $I=\\int_{L^+}y\\,dx+z\\,dy+x\\,dz$，其中 $L$ 是平面 $x+y+z=1$ 被三个坐标平面所截三角形 $S$ 的边界，从 $x$ 轴正向看去，$L^+$ 为逆时针方向。",
          "solution": [
            "取 $S^+$ 为与 $L^+$ 符合右手规则的一侧。由斯托克斯公式，$P=y$，$Q=z$，$R=x$，",
            "$I=\\iint_{S^+}\\begin{vmatrix}dydz & dzdx & dxdy\\\\ \\frac{\\partial}{\\partial x} & \\frac{\\partial}{\\partial y} & \\frac{\\partial}{\\partial z}\\\\ y & z & x\\end{vmatrix}=\\iint_{S^+}(0-1)\\,dydz+(0-1)\\,dzdx+(0-1)\\,dxdy=-\\iint_{S^+}dydz+dzdx+dxdy$",
            "$=-\\iint_D(1+1+1)\\,dxdy=-3\\iint_D dxdy=-\\frac{3}{2}$。"
          ],
          "answer": "$I=-\\frac{3}{2}$。",
          "editorNote": "课件例题编号接续 9.9.1 的例 1、例 2，本例为“例 3”，此处按节内编号写作例 1。课件第二行直接给出 $(-dydz-dzdx-dxdy)$，此处补出行列式展开；最后一步 $D$ 为三角形 $S$ 在 $xOy$ 面上的投影（顶点 $(1,0,0)$、$(0,1,0)$、$(0,0,1)$，面积 $\\frac{1}{2}$），$S^+$ 的法向量三个方向余弦同为正，三个坐标面上的投影面积相同。",
          "source": "高等数学（下）课件-第9章.pptx",
          "pages": "第 213 页"
        }
      ]
    }
  ]
}
