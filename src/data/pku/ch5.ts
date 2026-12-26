import type { CourseChapter } from '../types'

export const ch5: CourseChapter = {
  "id": "pk-ch5",
  "number": 5,
  "title": "向量代数与空间解析几何",
  "subtitle": "建立空间直角坐标系，用坐标运算处理向量，进而描述空间中的平面、直线与二次曲面",
  "sections": [
    {
      "id": "pk-5-1",
      "chapterId": "pk-ch5",
      "number": "5.1",
      "title": "向量代数",
      "intro": "向量是既有大小又有方向的量。本节定义向量的加法、数乘，以及两种乘法——内积（点乘，结果为数量）与外积（叉乘，结果为向量），并介绍混合积。",
      "sources": [
        "main_07-1.pdf"
      ],
      "cards": [
        {
          "id": "pc-5-1-01",
          "sectionId": "pk-5-1",
          "kind": "definition",
          "title": "向量加法与标量乘法",
          "brief": "加法按平行四边形（三角形）法则，数乘 $\\lambda\\vec{a}$ 改变模长与方向；满足 8 条公理的集合构成向量空间。",
          "body": [
            "向量加法：以 $\\vec{a},\\vec{b}$ 为邻边作平行四边形，同起点的对角线向量即为和；满足交换律与结合律。零向量与任何向量相加仍为该向量。",
            "标量乘法 $\\lambda\\vec{a}$：模为 $|\\lambda||\\vec{a}|$，$\\lambda>0$ 同向、$\\lambda<0$ 反向。注意只定义 $\\lambda\\vec{a}$，书写顺序不可颠倒。",
            "定义了加法与数乘且满足 8 条公理的集合称为向量空间；$\\mathbb{R}^n$、多项式空间、连续函数空间都是例子。"
          ],
          "source": "main_07-1.pdf",
          "pages": "第 3–4、10 页",
          "exampleIds": [
            "ex-pk-5-1-1"
          ]
        },
        {
          "id": "pc-5-1-02",
          "sectionId": "pk-5-1",
          "kind": "definition",
          "title": "内积（点乘）",
          "brief": "$\\vec{a}\\cdot\\vec{b}=|\\vec{a}||\\vec{b}|\\cos\\langle\\vec{a},\\vec{b}\\rangle$，结果为数量；$\\vec{a}\\cdot\\vec{b}=0$ 当且仅当两向量垂直。",
          "body": [
            "内积满足交换律、与数乘的结合律、分配律。$\\vec{a}\\cdot\\vec{a}=|\\vec{a}|^2$。物理上恒力做功 $W=\\vec{F}\\cdot\\vec{s}$。",
            "由 $\\cos\\langle\\vec{a},\\vec{b}\\rangle=\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|}$ 可求夹角；内积正负对应锐角、直角、钝角。",
            "$\\vec{a}$ 在 $\\vec{b}$ 上的投影分量为 $\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$，投影向量 $\\mathrm{proj}_{\\vec{b}}\\vec{a}=\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\vec{b}$。"
          ],
          "formulas": [
            "\\vec{a}\\cdot\\vec{b}=|\\vec{a}||\\vec{b}|\\cos\\langle\\vec{a},\\vec{b}\\rangle",
            "\\vec{a}\\perp\\vec{b}\\iff\\vec{a}\\cdot\\vec{b}=0"
          ],
          "source": "main_07-1.pdf",
          "pages": "第 5–6 页",
          "exampleIds": [
            "ex-pk-5-1-1"
          ]
        },
        {
          "id": "pc-5-1-03",
          "sectionId": "pk-5-1",
          "kind": "definition",
          "title": "外积（叉乘）",
          "brief": "$\\vec{a}\\times\\vec{b}$ 是新向量，垂直于 $\\vec{a},\\vec{b}$ 所在平面，方向由右手法则确定，模为 $|\\vec{a}||\\vec{b}|\\sin\\langle\\vec{a},\\vec{b}\\rangle$。",
          "body": [
            "叉乘只在三维空间中有意义。$|\\vec{a}\\times\\vec{b}|$ 等于以 $\\vec{a},\\vec{b}$ 为邻边的平行四边形面积。共线时约定 $\\vec{a}\\times\\vec{b}=\\vec{0}$。",
            "满足反交换律 $\\vec{a}\\times\\vec{b}=-\\vec{b}\\times\\vec{a}$、与数乘结合律、分配律；但不满足结合律。",
            "$\\vec{a}\\times\\vec{b}=\\vec{0}$ 当且仅当两向量共线，这为判断共线提供了工具。"
          ],
          "formulas": [
            "|\\vec{a}\\times\\vec{b}|=|\\vec{a}||\\vec{b}|\\sin\\langle\\vec{a},\\vec{b}\\rangle",
            "\\vec{a}\\parallel\\vec{b}\\iff\\vec{a}\\times\\vec{b}=\\vec{0}"
          ],
          "source": "main_07-1.pdf",
          "pages": "第 7–8 页",
          "figure": {
            "src": "/figures/cross.svg",
            "caption": "外积（叉乘）$\\vec a\\times\\vec b$ 垂直于两向量所在平面，模为平行四边形面积，方向由右手法则确定。"
          },
          "exampleIds": [
            "ex-pk-5-1-2"
          ]
        },
        {
          "id": "pc-5-1-04",
          "sectionId": "pk-5-1",
          "kind": "definition",
          "title": "混合积",
          "brief": "$\\vec{a}\\cdot(\\vec{b}\\times\\vec{c})$ 是一个实数，称混合积（三重积）；其绝对值等于以三向量为棱的平行六面体体积。",
          "body": [
            "先叉乘再点乘得数量。三个非零向量不共面时构成平行六面体，混合积绝对值即其体积。",
            "混合积为零当且仅当三向量共面，可用于判断共面。轮换对称：$\\vec{a}\\cdot(\\vec{b}\\times\\vec{c})=\\vec{b}\\cdot(\\vec{c}\\times\\vec{a})=\\vec{c}\\cdot(\\vec{a}\\times\\vec{b})$。"
          ],
          "formulas": [
            "[\\vec{a}\\,\\vec{b}\\,\\vec{c}]=\\vec{a}\\cdot(\\vec{b}\\times\\vec{c})"
          ],
          "source": "main_07-1.pdf",
          "pages": "第 8–9 页",
          "exampleIds": [
            "ex-pk-5-1-3"
          ]
        }
      ],
      "examples": [
        {
          "id": "ex-pk-5-1-1",
          "sectionId": "pk-5-1",
          "label": "例 1",
          "problem": "设 $\\vec{a}=(1,2,2)$，$\\vec{b}=(2,1,-2)$，求 $\\vec{a}\\cdot\\vec{b}$、夹角及 $\\vec{a}$ 在 $\\vec{b}$ 上的投影分量。",
          "solution": [
            "$\\vec{a}\\cdot\\vec{b}=1\\cdot2+2\\cdot1+2\\cdot(-2)=2+2-4=0$。",
            "内积为 $0$，故两向量垂直，夹角为 $\\frac{\\pi}{2}$；投影分量 $\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}=0$。"
          ],
          "answer": "$\\vec{a}\\cdot\\vec{b}=0$，夹角 $\\frac{\\pi}{2}$，投影分量 $0$。",
          "source": "main_07-1.pdf"
        },
        {
          "id": "ex-pk-5-1-2",
          "sectionId": "pk-5-1",
          "label": "例 2",
          "problem": "设 $\\vec{a}=(1,0,0)$，$\\vec{b}=(0,1,0)$，求 $\\vec{a}\\times\\vec{b}$ 及以二者为邻边的平行四边形面积。",
          "solution": [
            "由叉乘坐标公式 $\\vec{a}\\times\\vec{b}=(a_2b_3-a_3b_2,\\ a_3b_1-a_1b_3,\\ a_1b_2-a_2b_1)=(0,0,1)$。",
            "面积 $=|\\vec{a}\\times\\vec{b}|=1$，方向 $(0,0,1)$ 符合右手法则，垂直于 $\\vec{a},\\vec{b}$ 所在平面。"
          ],
          "answer": "$\\vec{a}\\times\\vec{b}=(0,0,1)$，面积 $1$。",
          "source": "main_07-1.pdf"
        },
        {
          "id": "ex-pk-5-1-3",
          "sectionId": "pk-5-1",
          "label": "例 3",
          "problem": "设 $\\vec{a}=(1,0,0)$，$\\vec{b}=(0,1,0)$，$\\vec{c}=(0,0,1)$，求混合积 $\\vec{a}\\cdot(\\vec{b}\\times\\vec{c})$ 并判断三向量是否共面。",
          "solution": [
            "$\\vec{b}\\times\\vec{c}=(1,0,0)$，故 $\\vec{a}\\cdot(\\vec{b}\\times\\vec{c})=1$。",
            "混合积绝对值等于平行六面体体积 $=1\\neq 0$，故三向量不共面。"
          ],
          "answer": "混合积 $=1$，体积 $1$，三向量不共面。",
          "source": "main_07-1.pdf"
        }
      ]
    },
    {
      "id": "pk-5-2",
      "chapterId": "pk-ch5",
      "number": "5.2",
      "title": "向量的空间坐标",
      "intro": "建立空间直角坐标系后，向量与三元有序数组一一对应，向量的各种运算都能用坐标计算，从而摆脱对几何直观的依赖。",
      "sources": [
        "main_07-1.pdf"
      ],
      "cards": [
        {
          "id": "pc-5-2-01",
          "sectionId": "pk-5-2",
          "kind": "definition",
          "title": "空间直角坐标系与向量坐标",
          "brief": "右手系 $Oxyz$ 中，向量平移至原点后终点坐标 $(x,y,z)$ 即向量坐标，分解式 $\\vec{a}=x\\vec{i}+y\\vec{j}+z\\vec{k}$。",
          "body": [
            "三条两两垂直的坐标轴按右手法则确定正向，三个坐标平面把空间分成八个卦限。空间点与 $\\mathbb{R}^3$ 一一对应。",
            "坐标向量 $\\vec{i}=(1,0,0),\\vec{j}=(0,1,0),\\vec{k}=(0,0,1)$。今后把向量与坐标等同：$\\vec{a}=(x,y,z)$。",
            "加法与数乘按坐标分量进行：$\\vec{a}+\\vec{b}=(x_1+x_2,\\,y_1+y_2,\\,z_1+z_2)$，$\\lambda\\vec{a}=(\\lambda x,\\lambda y,\\lambda z)$。"
          ],
          "source": "main_07-1.pdf",
          "pages": "第 13–16 页",
          "exampleIds": [
            "pe-5-2-03"
          ]
        },
        {
          "id": "pc-5-2-02",
          "sectionId": "pk-5-2",
          "kind": "formula",
          "title": "内积与模长的坐标表示",
          "brief": "$\\vec{a}\\cdot\\vec{b}=x_1x_2+y_1y_2+z_1z_2$，$|\\vec{a}|=\\sqrt{x^2+y^2+z^2}$，单位向量 $\\vec{a}_0=\\vec{a}/|\\vec{a}|$。",
          "body": [
            "内积等于对应坐标分量乘积之和。由此得模长公式与两点间距离公式。",
            "夹角余弦 $\\cos\\langle\\vec{a},\\vec{b}\\rangle=\\frac{x_1x_2+y_1y_2+z_1z_2}{\\sqrt{x_1^2+y_1^2+z_1^2}\\sqrt{x_2^2+y_2^2+z_2^2}}$。"
          ],
          "formulas": [
            "\\vec{a}\\cdot\\vec{b}=x_1x_2+y_1y_2+z_1z_2",
            "|\\vec{a}|=\\sqrt{x^2+y^2+z^2}"
          ],
          "exampleIds": [
            "pe-5-2-01",
            "pe-5-2-02"
          ],
          "source": "main_07-1.pdf",
          "pages": "第 16–17 页"
        },
        {
          "id": "pc-5-2-03",
          "sectionId": "pk-5-2",
          "kind": "formula",
          "title": "外积的坐标表示（行列式）",
          "brief": "$\\vec{a}\\times\\vec{b}=\\begin{vmatrix}\\vec{i}&\\vec{j}&\\vec{k}\\\\x_1&y_1&z_1\\\\x_2&y_2&z_2\\end{vmatrix}$，按第一行展开（中间项带负号）。",
          "body": [
            "坐标向量叉乘满足循环规律 $\\vec{i}\\times\\vec{j}=\\vec{k},\\ \\vec{j}\\times\\vec{k}=\\vec{i},\\ \\vec{k}\\times\\vec{i}=\\vec{j}$。",
            "展开得 $\\vec{a}\\times\\vec{b}=(y_1z_2-z_1y_2,\\ z_1x_2-x_1z_2,\\ x_1y_2-y_1x_2)$。行列式的竖杠与绝对值无关，值可正可负。"
          ],
          "formulas": [
            "\\vec{a}\\times\\vec{b}=\\begin{vmatrix}\\vec{i}&\\vec{j}&\\vec{k}\\\\x_1&y_1&z_1\\\\x_2&y_2&z_2\\end{vmatrix}=(y_1z_2-z_1y_2,\\ z_1x_2-x_1z_2,\\ x_1y_2-y_1x_2)"
          ],
          "exampleIds": [
            "pe-5-2-03",
            "pe-5-2-04"
          ],
          "source": "main_07-1.pdf",
          "pages": "第 18–20 页"
        },
        {
          "id": "pc-5-2-04",
          "sectionId": "pk-5-2",
          "kind": "formula",
          "title": "混合积坐标与方向余弦",
          "brief": "混合积等于三阶行列式；方向余弦 $\\cos\\alpha,\\cos\\beta,\\cos\\gamma$ 满足平方和为 1，即单位向量的坐标。",
          "body": [
            "$\\vec{a}\\cdot(\\vec{b}\\times\\vec{c})=\\begin{vmatrix}x_1&y_1&z_1\\\\x_2&y_2&z_2\\\\x_3&y_3&z_3\\end{vmatrix}$，为零则三向量共面。",
            "方向角 $\\alpha,\\beta,\\gamma$ 是向量与三坐标轴正向的夹角，$\\cos\\alpha=\\frac{x}{|\\vec{a}|}$ 等，且 $\\cos^2\\alpha+\\cos^2\\beta+\\cos^2\\gamma=1$。"
          ],
          "formulas": [
            "\\cos\\alpha=\\frac{x}{\\sqrt{x^2+y^2+z^2}},\\quad\\cos\\beta=\\frac{y}{\\sqrt{x^2+y^2+z^2}},\\quad\\cos\\gamma=\\frac{z}{\\sqrt{x^2+y^2+z^2}}",
            "\\cos^2\\alpha+\\cos^2\\beta+\\cos^2\\gamma=1"
          ],
          "exampleIds": [
            "pe-5-2-05"
          ],
          "source": "main_07-1.pdf",
          "pages": "第 22–23 页"
        }
      ],
      "examples": [
        {
          "id": "pe-5-2-01",
          "sectionId": "pk-5-2",
          "label": "例 1",
          "problem": "设 $P_1(x_1,y_1,z_1)$、$P_2(x_2,y_2,z_2)$，证明两点间距离为 $\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$。",
          "solution": [
            "$\\overrightarrow{P_1P_2}=\\overrightarrow{OP_2}-\\overrightarrow{OP_1}$，坐标为 $(x_2-x_1,\\,y_2-y_1,\\,z_2-z_1)$。",
            "其模 $|\\overrightarrow{P_1P_2}|=\\sqrt{\\overrightarrow{P_1P_2}\\cdot\\overrightarrow{P_1P_2}}=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$，即两点距离。"
          ],
          "answer": "$d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$",
          "source": "main_07-1.pdf",
          "pages": "第 17 页"
        },
        {
          "id": "pe-5-2-02",
          "sectionId": "pk-5-2",
          "label": "例 2",
          "problem": "已知 $A(1,0,1)$、$B(0,1,1)$、$C(1,-1,1)$，求 $\\overrightarrow{AB}$ 与 $\\overrightarrow{AC}$ 的夹角。",
          "solution": [
            "$\\overrightarrow{AB}=(-1,1,0)$，$\\overrightarrow{AC}=(0,-1,0)$。",
            "$\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=-1$，$|\\overrightarrow{AB}|=\\sqrt2$，$|\\overrightarrow{AC}|=1$。",
            "$\\cos\\theta=\\frac{-1}{\\sqrt2\\cdot1}=-\\frac{\\sqrt2}{2}$，故 $\\theta=\\frac{3\\pi}{4}$。"
          ],
          "answer": "$\\theta=\\dfrac{3\\pi}{4}$",
          "source": "main_07-1.pdf",
          "pages": "第 17 页"
        },
        {
          "id": "pe-5-2-03",
          "sectionId": "pk-5-2",
          "label": "例 3",
          "problem": "设 $\\vec{a}=(1,0,2)$、$\\vec{b}=(2,-1,1)$，求同时垂直于 $\\vec{a},\\vec{b}$ 且与之构成右手系的单位向量 $\\vec{c}$。",
          "solution": [
            "所求即 $\\vec{a}\\times\\vec{b}$ 方向的单位向量 $\\vec{c}=\\frac{\\vec{a}\\times\\vec{b}}{|\\vec{a}\\times\\vec{b}|}$。",
            "$\\vec{a}\\times\\vec{b}=\\begin{vmatrix}\\vec{i}&\\vec{j}&\\vec{k}\\\\1&0&2\\\\2&-1&1\\end{vmatrix}=2\\vec{i}+3\\vec{j}-\\vec{k}=(2,3,-1)$，$|\\vec{a}\\times\\vec{b}|=\\sqrt{14}$。",
            "故 $\\vec{c}=\\left(\\frac{2}{\\sqrt{14}},\\frac{3}{\\sqrt{14}},-\\frac{1}{\\sqrt{14}}\\right)$。"
          ],
          "answer": "$\\vec{c}=\\left(\\dfrac{2}{\\sqrt{14}},\\dfrac{3}{\\sqrt{14}},-\\dfrac{1}{\\sqrt{14}}\\right)$",
          "source": "main_07-1.pdf",
          "pages": "第 20 页"
        },
        {
          "id": "pe-5-2-04",
          "sectionId": "pk-5-2",
          "label": "例 4",
          "problem": "设 $\\vec{a}=(5,6,0)$、$\\vec{b}=(1,2,3)$，判断 $\\vec{a}$ 与 $\\vec{b}$ 是否共线。",
          "solution": [
            "$\\vec{a}\\times\\vec{b}=\\begin{vmatrix}\\vec{i}&\\vec{j}&\\vec{k}\\\\5&6&0\\\\1&2&3\\end{vmatrix}=18\\vec{i}-15\\vec{j}+4\\vec{k}\\ne\\vec{0}$。",
            "叉乘非零，故 $\\vec{a}$ 与 $\\vec{b}$ 不共线。"
          ],
          "answer": "不共线（$\\vec{a}\\times\\vec{b}=(18,-15,4)\\ne\\vec{0}$）",
          "source": "main_07-1.pdf",
          "pages": "第 20 页"
        },
        {
          "id": "pe-5-2-05",
          "sectionId": "pk-5-2",
          "label": "例 5",
          "problem": "判断 $\\vec{a}=(3,0,5)$、$\\vec{b}=(1,2,3)$、$\\vec{c}=(5,4,11)$ 是否共面。",
          "solution": [
            "计算混合积 $\\vec{a}\\cdot(\\vec{b}\\times\\vec{c})=\\begin{vmatrix}3&0&5\\\\1&2&3\\\\5&4&11\\end{vmatrix}$。",
            "展开得 $3(2\\cdot11-3\\cdot4)-0+5(1\\cdot4-2\\cdot5)=3\\cdot10+5\\cdot(-6)=0$。",
            "混合积为零，故三向量共面。"
          ],
          "answer": "共面（混合积为 $0$）",
          "source": "main_07-1.pdf",
          "pages": "第 22 页"
        }
      ]
    },
    {
      "id": "pk-5-3",
      "chapterId": "pk-ch5",
      "number": "5.3",
      "title": "空间中平面与直线的方程",
      "intro": "平面由一点与法向量确定，直线由一点与方向向量确定。掌握点法式、一般式、三点式与直线的参数式、标准式，并能求距离、夹角与位置关系。",
      "sources": [
        "main_07-2.pdf"
      ],
      "cards": [
        {
          "id": "pc-5-3-01",
          "sectionId": "pk-5-3",
          "kind": "formula",
          "title": "平面的点法式与一般方程",
          "brief": "法向量 $\\vec{n}=(A,B,C)$、过点 $P_0(x_0,y_0,z_0)$：$A(x-x_0)+B(y-y_0)+C(z-z_0)=0$，化简得 $Ax+By+Cz+D=0$。",
          "body": [
            "平面上任一点 $P$ 满足 $\\vec{n}\\cdot\\overrightarrow{P_0P}=0$，即点法式。法向量是任何垂直于平面的非零向量，彼此共线。",
            "平面与三元一次方程 $Ax+By+Cz+D=0$（$A,B,C$ 不全为零）一一对应，系数 $(A,B,C)$ 即法向量。选取不同已知点或共线法向量，化简后方程解集不变。"
          ],
          "formulas": [
            "A(x-x_0)+B(y-y_0)+C(z-z_0)=0",
            "Ax+By+Cz+D=0,\\quad D=-(Ax_0+By_0+Cz_0)"
          ],
          "exampleIds": [
            "pe-5-3-01",
            "pe-5-3-02"
          ],
          "source": "main_07-2.pdf",
          "pages": "第 4–6 页"
        },
        {
          "id": "pc-5-3-02",
          "sectionId": "pk-5-3",
          "kind": "formula",
          "title": "点到平面的距离与三点式",
          "brief": "点 $P_1(x_1,y_1,z_1)$ 到平面 $Ax+By+Cz+D=0$ 的距离 $d=\\frac{|Ax_1+By_1+Cz_1+D|}{\\sqrt{A^2+B^2+C^2}}$。",
          "body": [
            "距离等于 $\\overrightarrow{P_0P_1}$ 在法向量上投影分量的绝对值。",
            "过不共线三点 $P_1,P_2,P_3$ 的平面可用三点式（行列式）：$\\begin{vmatrix}x-x_1&y-y_1&z-z_1\\\\x_2-x_1&y_2-y_1&z_2-z_1\\\\x_3-x_1&y_3-y_1&z_3-z_1\\end{vmatrix}=0$。"
          ],
          "formulas": [
            "d=\\frac{|Ax_1+By_1+Cz_1+D|}{\\sqrt{A^2+B^2+C^2}}"
          ],
          "exampleIds": [
            "pe-5-3-03",
            "pe-5-3-04"
          ],
          "source": "main_07-2.pdf",
          "pages": "第 7–9 页"
        },
        {
          "id": "pc-5-3-03",
          "sectionId": "pk-5-3",
          "kind": "method",
          "title": "两平面的位置关系与夹角",
          "brief": "夹角即法向量夹角（取锐角或直角）；垂直 $\\iff A_1A_2+B_1B_2+C_1C_2=0$；两个不同平面平行 $\\iff$ 法向量成比例而常数项不成比例，全部系数成比例则重合。",
          "body": [
            "$\\cos\\theta=\\frac{|A_1A_2+B_1B_2+C_1C_2|}{\\sqrt{A_1^2+B_1^2+C_1^2}\\sqrt{A_2^2+B_2^2+C_2^2}}$。",
            "重合：全部系数成比例；平行：法向量成比例但常数项不成比例；垂直：法向量点积为零。两平行平面距离即一平面上任一点到另一平面的距离。"
          ],
          "formulas": [
            "\\cos\\theta=\\frac{|\\vec{n}_1\\cdot\\vec{n}_2|}{|\\vec{n}_1||\\vec{n}_2|}"
          ],
          "exampleIds": [
            "pe-5-3-05"
          ],
          "source": "main_07-2.pdf",
          "pages": "第 12–14 页"
        },
        {
          "id": "pc-5-3-04",
          "sectionId": "pk-5-3",
          "kind": "formula",
          "title": "直线的方程",
          "brief": "过点 $P_0$、方向向量 $\\vec{e}=(a,b,c)$：参数式 $x=x_0+at,\\ y=y_0+bt,\\ z=z_0+ct$；标准式 $\\frac{x-x_0}{a}=\\frac{y-y_0}{b}=\\frac{z-z_0}{c}$。",
          "body": [
            "一般式（两面式）：把直线看作两平面的交线，用两个一次方程联立表示，形式不唯一。",
            "标准式是“形式记号”，分母允许为 0：如 $a=0$ 时约定它代表 $x-x_0=0$ 与 $\\frac{y-y_0}{b}=\\frac{z-z_0}{c}$ 联立。消去参数 $t$ 可在标准式与一般式间转化。"
          ],
          "formulas": [
            "\\begin{cases}x=x_0+at\\\\y=y_0+bt\\\\z=z_0+ct\\end{cases}\\quad(t\\in\\mathbb{R})",
            "\\frac{x-x_0}{a}=\\frac{y-y_0}{b}=\\frac{z-z_0}{c}"
          ],
          "source": "main_07-2.pdf",
          "pages": "第 14–17 页",
          "exampleIds": [
            "pe-5-3-05"
          ]
        }
      ],
      "examples": [
        {
          "id": "pe-5-3-01",
          "sectionId": "pk-5-3",
          "label": "例 1",
          "problem": "已知平面法向量 $(2,3,4)$，且过点 $(1,1,1)$，写出平面方程。",
          "solution": [
            "点法式：$2(x-1)+3(y-1)+4(z-1)=0$。",
            "化简得 $2x+3y+4z-9=0$。换用平面上另一点或共线法向量，化简结果不变。"
          ],
          "answer": "$2x+3y+4z-9=0$",
          "source": "main_07-2.pdf",
          "pages": "第 5 页"
        },
        {
          "id": "pe-5-3-02",
          "sectionId": "pk-5-3",
          "label": "例 2",
          "problem": "将平面一般方程 $3x+4y+6z=1$ 化成点法式方程。",
          "solution": [
            "在平面上任取一点，如 $(-3,1,1)$（验证 $3(-3)+4(1)+6(1)=1$）。法向量 $\\vec{n}=(3,4,6)$。",
            "点法式：$3(x+3)+4(y-1)+6(z-1)=0$。"
          ],
          "answer": "$3(x+3)+4(y-1)+6(z-1)=0$",
          "source": "main_07-2.pdf",
          "pages": "第 6–7 页"
        },
        {
          "id": "pe-5-3-03",
          "sectionId": "pk-5-3",
          "label": "例 3",
          "problem": "证明点 $P_1(x_1,y_1,z_1)$ 到平面 $Ax+By+Cz+D=0$ 的距离为 $\\frac{|Ax_1+By_1+Cz_1+D|}{\\sqrt{A^2+B^2+C^2}}$。",
          "solution": [
            "法向量 $\\vec{n}=(A,B,C)$。取平面上一点 $P_0(x_0,y_0,z_0)$，则 $D=-Ax_0-By_0-Cz_0$。",
            "距离等于 $\\overrightarrow{P_0P_1}$ 在 $\\vec{n}$ 上投影分量的绝对值：$\\frac{|\\overrightarrow{P_0P_1}\\cdot\\vec{n}|}{|\\vec{n}|}=\\frac{|A(x_1-x_0)+B(y_1-y_0)+C(z_1-z_0)|}{\\sqrt{A^2+B^2+C^2}}$。",
            "代入 $D$ 即得 $\\frac{|Ax_1+By_1+Cz_1+D|}{\\sqrt{A^2+B^2+C^2}}$。"
          ],
          "answer": "$d=\\dfrac{|Ax_1+By_1+Cz_1+D|}{\\sqrt{A^2+B^2+C^2}}$",
          "source": "main_07-2.pdf",
          "pages": "第 7 页"
        },
        {
          "id": "pe-5-3-04",
          "sectionId": "pk-5-3",
          "label": "例 4",
          "problem": "求过三点 $P_1(0,0,1)$、$P_2(1,1,0)$、$P_3(1,0,1)$ 的平面方程。",
          "solution": [
            "三点式：$\\begin{vmatrix}x&y&z-1\\\\1&1&-1\\\\1&0&0\\end{vmatrix}=0$。",
            "展开 $=x(1\\cdot0-(-1)\\cdot0)-y(1\\cdot0-(-1)\\cdot1)+(z-1)(1\\cdot0-1\\cdot1)=-y-(z-1)$。",
            "即 $y+z-1=0$。"
          ],
          "answer": "$y+z-1=0$",
          "source": "main_07-2.pdf",
          "pages": "第 9 页"
        },
        {
          "id": "pe-5-3-05",
          "sectionId": "pk-5-3",
          "label": "例 5",
          "problem": "确定常数 $l,k$，使平面 $x+ly+kz=1$ 与平面 $x+y-z=8$ 垂直，且过点 $\\left(1,1,-\\frac23\\right)$。",
          "solution": [
            "法向量 $\\vec{n}_1=(1,l,k)$、$\\vec{n}_2=(1,1,-1)$。垂直要求 $\\vec{n}_1\\cdot\\vec{n}_2=0$，即 $1+l-k=0$。",
            "点在平面上：$1+l-\\frac23 k=1$，即 $l-\\frac23 k=0$。",
            "联立解得 $l=2$，$k=3$。"
          ],
          "answer": "$l=2$，$k=3$",
          "source": "main_07-2.pdf",
          "pages": "第 13–14 页"
        }
      ]
    },
    {
      "id": "pk-5-4",
      "chapterId": "pk-ch5",
      "number": "5.4",
      "title": "二次曲面",
      "optional": true,
      "intro": "本节为自学内容：三元二次方程一般表示二次曲面，通过坐标变换可化为 9 种标准方程。重点记住名称、方程与大致图形，建议配合动画理解。",
      "sources": [
        "main_07-3.pdf"
      ],
      "cards": [
        {
          "id": "pc-5-4-01",
          "sectionId": "pk-5-4",
          "kind": "definition",
          "title": "二次曲面与九种标准方程",
          "brief": "三元二次方程 $Ax^2+By^2+Cz^2+Dxy+Eyz+Fzx+Gx+Hy+Iz+J=0$ 一般表示二次曲面，可经坐标变换化为 9 种典型方程之一。",
          "body": [
            "曲面本身与坐标系无关，坐标变换能把复杂方程化简。9 种标准曲面：椭圆锥面、椭球面、单叶双曲面、双叶双曲面、椭圆柱面、双曲柱面、椭圆抛物面、双曲抛物面（马鞍面）、抛物柱面。",
            "记忆要点：含 $z$ 一次项的是抛物面类；缺某个变量的是柱面类（母线平行于该变量轴）；右端为 $0$ 的是锥面，$\\pm1$ 区分单叶/双叶双曲面。"
          ],
          "formulas": [
            "\\text{椭圆锥面：}\\frac{x^2}{a^2}+\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=0",
            "\\text{椭球面：}\\frac{x^2}{a^2}+\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1",
            "\\text{单叶双曲面：}\\frac{x^2}{a^2}+\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=1",
            "\\text{双叶双曲面：}\\frac{x^2}{a^2}+\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=-1",
            "\\text{椭圆柱面：}\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1",
            "\\text{双曲柱面：}\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1",
            "\\text{椭圆抛物面：}\\frac{x^2}{a^2}+\\frac{y^2}{b^2}-z=0",
            "\\text{双曲抛物面：}\\frac{x^2}{a^2}-\\frac{y^2}{b^2}-z=0",
            "\\text{抛物柱面：}\\frac{x^2}{a^2}-y=0"
          ],
          "tips": [
            "椭球面 $a=b=c=R$ 时即球面；双曲抛物面形如马鞍，又称马鞍面。"
          ],
          "source": "main_07-3.pdf",
          "pages": "第 3–6 页",
          "figure": {
            "src": "/figures/quadric.svg",
            "caption": "九种二次曲面标准方程：椭球面、单叶/双叶双曲面、椭圆/双曲抛物面等，截痕法刻画形状。"
          },
          "exampleIds": [
            "ex-pk-5-4-1"
          ]
        },
        {
          "id": "pc-5-4-02",
          "sectionId": "pk-5-4",
          "kind": "definition",
          "title": "柱面",
          "brief": "平行于某给定方向的动直线沿给定曲线移动所得曲面称柱面；动直线称母线，给定曲线称准线。",
          "body": [
            "方程中缺少某个变量时，曲面是母线平行于该变量轴的柱面。如椭圆柱面 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ 缺 $z$，母线平行于 $z$ 轴，准线为 $Oxy$ 面上的椭圆。"
          ],
          "source": "main_07-3.pdf",
          "pages": "第 5–6 页",
          "exampleIds": [
            "ex-pk-5-4-1"
          ]
        }
      ],
      "examples": [
        {
          "id": "ex-pk-5-4-1",
          "sectionId": "pk-5-4",
          "label": "例 1",
          "problem": "指出下列方程表示的曲面：⑴ $\\frac{x^2}{4}+\\frac{y^2}{9}-z=0$；⑵ $\\frac{x^2}{4}+\\frac{y^2}{9}=1$；⑶ $\\frac{x^2}{4}+\\frac{y^2}{9}-\\frac{z^2}{16}=0$。",
          "solution": [
            "⑴ 含 $z$ 一次项、$x^2,y^2$ 同号，为椭圆抛物面。",
            "⑵ 缺变量 $z$，为准线是椭圆的椭圆柱面，母线平行于 $z$ 轴。",
            "⑶ 右端为 $0$、两正一负，为椭圆锥面。"
          ],
          "answer": "⑴ 椭圆抛物面；⑵ 椭圆柱面；⑶ 椭圆锥面。",
          "source": "main_07-3.pdf"
        }
      ]
    },
    {
      "id": "pk-5-5",
      "chapterId": "pk-ch5",
      "number": "5.5",
      "title": "空间曲线的切线与弧长",
      "optional": true,
      "intro": "本节为自学内容：空间曲线用参数方程表示，切向量给出切线与法平面，弧长由切向量模的积分计算，是平面曲线弧长公式的推广。",
      "sources": [
        "main_07-3.pdf"
      ],
      "cards": [
        {
          "id": "pc-5-5-01",
          "sectionId": "pk-5-5",
          "kind": "definition",
          "title": "空间曲线的参数方程与光滑曲线",
          "brief": "空间曲线 $\\vec{r}(t)=(x(t),y(t),z(t))$，$a\\le t\\le b$；导数连续且 $x',y',z'$ 不同时为零时称光滑曲线。",
          "body": [
            "光滑条件保证曲线每点都有切线，且切线随参数连续变动。切线是割线的极限位置，切向量 $\\vec{r}'(t)$ 指向参数增加的方向。"
          ],
          "formulas": [
            "\\vec{r}(t)=(x(t),\\,y(t),\\,z(t)),\\quad a\\le t\\le b"
          ],
          "exampleIds": [
            "pe-5-5-01"
          ],
          "source": "main_07-3.pdf",
          "pages": "第 7–8 页"
        },
        {
          "id": "pc-5-5-02",
          "sectionId": "pk-5-5",
          "kind": "formula",
          "title": "切线与法平面方程",
          "brief": "在 $\\vec{r}(t_0)$ 处切向量为 $\\vec{r}'(t_0)$；切线以它为方向向量，法平面以它为法向量。",
          "body": [
            "切线标准方程：$\\frac{x-x(t_0)}{x'(t_0)}=\\frac{y-y(t_0)}{y'(t_0)}=\\frac{z-z(t_0)}{z'(t_0)}$。",
            "法平面（过该点且垂直于切向量）：$x'(t_0)(x-x(t_0))+y'(t_0)(y-y(t_0))+z'(t_0)(z-z(t_0))=0$。"
          ],
          "formulas": [
            "\\frac{x-x(t_0)}{x'(t_0)}=\\frac{y-y(t_0)}{y'(t_0)}=\\frac{z-z(t_0)}{z'(t_0)}",
            "x'(t_0)(x-x(t_0))+y'(t_0)(y-y(t_0))+z'(t_0)(z-z(t_0))=0"
          ],
          "exampleIds": [
            "pe-5-5-02"
          ],
          "source": "main_07-3.pdf",
          "pages": "第 9 页"
        },
        {
          "id": "pc-5-5-03",
          "sectionId": "pk-5-5",
          "kind": "formula",
          "title": "空间曲线的弧长",
          "brief": "光滑曲线弧长 $s=\\int_a^b|\\vec{r}'(t)|\\,\\mathrm{d}t=\\int_a^b\\sqrt{(x')^2+(y')^2+(z')^2}\\,\\mathrm{d}t$。",
          "body": [
            "用折线逼近曲线取极限得到。弧微分 $\\mathrm{d}s=|\\vec{r}'(t)|\\,\\mathrm{d}t$，是平面曲线弧微分公式的推广。"
          ],
          "formulas": [
            "s=\\int_a^b\\sqrt{(x'(t))^2+(y'(t))^2+(z'(t))^2}\\,\\mathrm{d}t",
            "\\mathrm{d}s=|\\vec{r}'(t)|\\,\\mathrm{d}t"
          ],
          "exampleIds": [
            "pe-5-5-03"
          ],
          "source": "main_07-3.pdf",
          "pages": "第 10 页"
        }
      ],
      "examples": [
        {
          "id": "pe-5-5-01",
          "sectionId": "pk-5-5",
          "label": "例 1",
          "problem": "说明参数方程 $x=R\\cos t,\\ y=R\\sin t,\\ z=bt$（$0\\le t\\le2\\pi$，$R>0$）表示柱面 $x^2+y^2=R^2$ 上的一条曲线。",
          "solution": [
            "由前两式 $x^2+y^2=R^2\\cos^2 t+R^2\\sin^2 t=R^2$，故曲线落在柱面 $x^2+y^2=R^2$ 上。",
            "随着 $t$ 增加，点在柱面上绕轴旋转同时沿 $z$ 轴匀速上升，形成一条螺旋线。"
          ],
          "answer": "柱面 $x^2+y^2=R^2$ 上的螺旋线",
          "source": "main_07-3.pdf",
          "pages": "第 7 页"
        },
        {
          "id": "pe-5-5-02",
          "sectionId": "pk-5-5",
          "label": "例 2",
          "problem": "求曲线 $x=a\\cos t,\\ y=a\\sin t,\\ z=bt$ 在点 $\\left(0,a,\\frac{b\\pi}{2}\\right)$ 处的切线方程与法平面方程。",
          "solution": [
            "该点对应 $t=\\frac\\pi2$。切向量 $\\vec{r}'(t)=(-a\\sin t,\\,a\\cos t,\\,b)$，在 $t=\\frac\\pi2$ 处为 $(-a,0,b)$。",
            "切线（对称式分母为 $0$ 时改写为联立方程）：$y=a$ 且 $\\frac{x}{-a}=\\frac{z-\\frac{b\\pi}{2}}{b}$（参数式 $x=-a\\tau,\\ y=a,\\ z=\\frac{b\\pi}{2}+b\\tau$）。",
            "法平面：$-a(x-0)+0\\cdot(y-a)+b\\left(z-\\frac{b\\pi}{2}\\right)=0$，即 $-ax+b\\left(z-\\frac{b\\pi}{2}\\right)=0$。"
          ],
          "answer": "切线 $y=a,\\ \\frac{x}{-a}=\\frac{z-b\\pi/2}{b}$；法平面 $-ax+b\\left(z-\\frac{b\\pi}{2}\\right)=0$",
          "source": "main_07-3.pdf",
          "pages": "第 9–10 页"
        },
        {
          "id": "pe-5-5-03",
          "sectionId": "pk-5-5",
          "label": "例 3",
          "problem": "求曲线 $x=a\\cos t,\\ y=a\\sin t,\\ z=bt$（$a>0,b>0$，$0\\le t\\le\\pi$）的弧长 $s$。",
          "solution": [
            "$\\vec{r}'(t)=(-a\\sin t,\\,a\\cos t,\\,b)$，$|\\vec{r}'(t)|=\\sqrt{a^2\\sin^2 t+a^2\\cos^2 t+b^2}=\\sqrt{a^2+b^2}$。",
            "$s=\\int_0^\\pi\\sqrt{a^2+b^2}\\,\\mathrm{d}t=\\pi\\sqrt{a^2+b^2}$。"
          ],
          "answer": "$s=\\pi\\sqrt{a^2+b^2}$",
          "source": "main_07-3.pdf",
          "pages": "第 11 页"
        }
      ]
    }
  ]
}
