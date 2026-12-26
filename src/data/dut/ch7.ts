import type { CourseChapter } from '../types'

export const ch7: CourseChapter = {
  "id": "dut-ch7",
  "number": 7,
  "title": "向量与空间解析几何",
  "subtitle": "建立空间直角坐标系，以向量为工具，把空间中的点、线、面与曲线曲面翻译成代数方程",
  "sections": [
    {
      "id": "dut-7-1",
      "chapterId": "dut-ch7",
      "number": "7.1",
      "title": "空间直角坐标系",
      "intro": "建立空间直角坐标系与卦限概念，掌握坐标面上点的坐标特征与空间两点间的距离公式。",
      "sources": [
        "高等数学（下）课件-第7章.pptx"
      ],
      "cards": [
        {
          "id": "c2-7-01",
          "sectionId": "dut-7-1",
          "kind": "definition",
          "title": "空间直角坐标系与卦限",
          "brief": "三条两两垂直且具有相同长度单位的数轴按右手规则构成空间直角坐标系，三个坐标面把空间分成八个卦限。",
          "body": [
            "过空间一个定点 $O$，作三条互相垂直且具有相同长度单位的数轴，分别称为 $x$ 轴（横轴）、$y$ 轴（纵轴）、$z$ 轴（竖轴），统称坐标轴。",
            "三条坐标轴的正方向符合右手规则：以右手握住 $z$ 轴，当右手的四个手指从 $x$ 轴正向以 $\\frac{\\pi}{2}$ 的角度转向 $y$ 轴的正向时，竖起的大拇指的指向就是 $z$ 轴的正方向。",
            "任意两个坐标轴确定一个坐标面，即 $xOy$ 面、$yOz$ 面、$zOx$ 面；三个坐标面把空间分成八个卦限，含三个正半轴的叫第一卦限，在 $xOy$ 面上方按逆时针方向依次为第一至第四卦限，下方对应第五至第八卦限。"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 6–7 页"
        },
        {
          "id": "c2-7-02",
          "sectionId": "dut-7-1",
          "kind": "definition",
          "title": "空间中点的坐标及其特征",
          "brief": "空间点与有序数组一一对应；坐标面上的点有一个坐标为零，坐标轴上的点有两个坐标为零。",
          "body": [
            "空间一点 $M$ 与有序数组 $(x,y,z)$ 一一对应，记作 $M(x,y,z)$，其中 $x$、$y$、$z$ 分别称为横坐标、纵坐标、竖坐标。",
            "坐标面上点的特征：$xOy$ 面上 $(x,y,0)$，$yOz$ 面上 $(0,y,z)$，$zOx$ 面上 $(x,0,z)$；坐标轴上点的特征：$x$ 轴上 $(x,0,0)$，$y$ 轴上 $(0,y,0)$，$z$ 轴上 $(0,0,z)$；原点为 $(0,0,0)$。"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 8–9 页"
        },
        {
          "id": "c2-7-03",
          "sectionId": "dut-7-1",
          "kind": "formula",
          "title": "空间两点间的距离公式",
          "brief": "两点间的距离等于同名坐标差的平方和开方，是平面两点距离公式的推广。",
          "body": [
            "设 $M_1(x_1,y_1,z_1)$、$M_2(x_2,y_2,z_2)$ 为空间两点，以 $M_1M_2$ 为对角线作长方体，由勾股定理可得两点间的距离。",
            "特殊地，点 $M(x,y,z)$ 与原点 $O(0,0,0)$ 的距离为 $\\sqrt{x^2+y^2+z^2}$。"
          ],
          "formulas": [
            "|M_1M_2|=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}"
          ],
          "exampleIds": [
            "e2-7-01"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 10 页"
        },
        {
          "id": "c2-7-04",
          "sectionId": "dut-7-1",
          "kind": "definition",
          "title": "向量及其表示",
          "brief": "向量既有大小又有方向，用有向线段表示；只与大小和方向有关、与起点无关的向量称为自由向量。",
          "body": [
            "既有大小又有方向的量叫作向量，如位移、速度、加速度、力、力矩；常用有向线段表示，线段的长度表示向量的大小，线段的指向表示向量的方向。",
            "向量记作 $\\vec{M_1M_2}$ 或用粗体字母 $\\boldsymbol{a}$、$\\vec{a}$ 表示；以原点为起点、点 $M$ 为终点的向量 $\\vec{OM}$ 称为点 $M$ 的向径，记作 $\\boldsymbol{r}$。",
            "只与大小、方向有关而与起点无关的向量称为自由向量，本书研究的向量都是自由向量。"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 13–14 页"
        },
        {
          "id": "c2-7-05",
          "sectionId": "dut-7-1",
          "kind": "definition",
          "title": "向量的模、单位向量与零向量",
          "brief": "模为 1 的向量叫单位向量，模为 0 的向量叫零向量（方向任意）。",
          "body": [
            "向量的大小（即有向线段的长度）称为向量的模，记作 $|\\boldsymbol{a}|$ 或 $|\\vec{M_1M_2}|$。",
            "模为 $1$ 的向量称为单位向量；与 $\\boldsymbol{a}$ 同方向的单位向量记作 $\\boldsymbol{e}_{\\boldsymbol{a}}=\\frac{\\boldsymbol{a}}{|\\boldsymbol{a}|}$。",
            "模为 $0$ 的向量称为零向量，记作 $\\boldsymbol{0}$ 或 $\\vec{0}$，零向量的方向可以看作是任意的。"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 14 页"
        },
        {
          "id": "c2-7-06",
          "sectionId": "dut-7-1",
          "kind": "definition",
          "title": "向量的相等、平行与共面",
          "brief": "大小相等且方向相同则两向量相等；方向相同或相反则平行（共线）；终点与公共起点共面则共面。",
          "body": [
            "若向量 $\\boldsymbol{a}$ 与 $\\boldsymbol{b}$ 大小相等、方向相同，则称两向量相等，记作 $\\boldsymbol{a}=\\boldsymbol{b}$，即平移后能完全重合。",
            "两个非零向量的方向相同或相反称为平行，记作 $\\boldsymbol{a}\\parallel\\boldsymbol{b}$；零向量与任何向量都平行。两个平行向量又称共线向量。",
            "设有 $k\\ (k\\geqslant 3)$ 个向量，把它们的起点放到同一点时，若 $k$ 个终点和公共起点在同一平面上，则称这 $k$ 个向量共面。"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 15 页"
        },
        {
          "id": "c2-7-07",
          "sectionId": "dut-7-1",
          "kind": "method",
          "title": "向量的加法",
          "brief": "三角形法则：首尾相接；平行四边形法则：公共起点作邻边，对角线即和。",
          "body": [
            "三角形法则：平移 $\\boldsymbol{b}$ 使它的起点与 $\\boldsymbol{a}$ 的终点重合，从 $\\boldsymbol{a}$ 的起点到 $\\boldsymbol{b}$ 的终点的向量就是 $\\boldsymbol{a}+\\boldsymbol{b}$。",
            "平行四边形法则：当 $\\boldsymbol{a}$ 与 $\\boldsymbol{b}$ 不平行时，平移使两者起点重合，以 $\\boldsymbol{a}$、$\\boldsymbol{b}$ 为邻边作平行四边形，从公共起点到对角的向量等于 $\\boldsymbol{a}+\\boldsymbol{b}$。",
            "多边形法则（折线法）：有限多个向量依次首尾相接，从第一个向量的起点到最后一个向量的终点的向量就是它们的和。"
          ],
          "formulas": [
            "\\boldsymbol{c}=\\boldsymbol{a}+\\boldsymbol{b}"
          ],
          "exampleIds": [
            "e2-7-02"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 17–18 页、20"
        },
        {
          "id": "c2-7-08",
          "sectionId": "dut-7-1",
          "kind": "theorem",
          "title": "向量加法的运算律",
          "brief": "交换律、结合律与三角不等式。",
          "body": [
            "交换律：$\\boldsymbol{a}+\\boldsymbol{b}=\\boldsymbol{b}+\\boldsymbol{a}$。",
            "结合律：$(\\boldsymbol{a}+\\boldsymbol{b})+\\boldsymbol{c}=\\boldsymbol{a}+(\\boldsymbol{b}+\\boldsymbol{c})$。",
            "三角不等式：$|\\boldsymbol{a}+\\boldsymbol{b}|\\leqslant|\\boldsymbol{a}|+|\\boldsymbol{b}|$。"
          ],
          "formulas": [
            "\\boldsymbol{a}+\\boldsymbol{b}=\\boldsymbol{b}+\\boldsymbol{a}",
            "(\\boldsymbol{a}+\\boldsymbol{b})+\\boldsymbol{c}=\\boldsymbol{a}+(\\boldsymbol{b}+\\boldsymbol{c})",
            "|\\boldsymbol{a}+\\boldsymbol{b}|\\leqslant|\\boldsymbol{a}|+|\\boldsymbol{b}|"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 19 页"
        },
        {
          "id": "c2-7-09",
          "sectionId": "dut-7-1",
          "kind": "definition",
          "title": "向量的减法",
          "brief": "减去一个向量等于加上它的负向量。",
          "body": [
            "与 $\\boldsymbol{a}$ 模相等而方向相反的向量叫作 $\\boldsymbol{a}$ 的负向量，记为 $-\\boldsymbol{a}$。",
            "规定 $\\boldsymbol{b}-\\boldsymbol{a}=\\boldsymbol{b}+(-\\boldsymbol{a})$；把两向量移到共同起点，以 $\\boldsymbol{a}$ 的终点为起点、$\\boldsymbol{b}$ 的终点为终点的向量就是 $\\boldsymbol{b}-\\boldsymbol{a}$。"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 21 页"
        },
        {
          "id": "c2-7-10",
          "sectionId": "dut-7-1",
          "kind": "definition",
          "title": "向量与数的乘法",
          "brief": "数乘改变模并可能反向；向量除以模得到同向单位向量（单位化）。",
          "body": [
            "设 $\\lambda$ 为实数：$\\lambda>0$ 时 $\\lambda\\boldsymbol{a}$ 与 $\\boldsymbol{a}$ 同向，$\\lambda<0$ 时反向，$\\lambda=0$ 时为零向量；模 $|\\lambda\\boldsymbol{a}|=|\\lambda||\\boldsymbol{a}|$。",
            "运算律：结合律 $\\lambda(\\mu\\boldsymbol{a})=(\\lambda\\mu)\\boldsymbol{a}$；分配律 $(\\lambda+\\mu)\\boldsymbol{a}=\\lambda\\boldsymbol{a}+\\mu\\boldsymbol{a}$，$\\lambda(\\boldsymbol{a}+\\boldsymbol{b})=\\lambda\\boldsymbol{a}+\\lambda\\boldsymbol{b}$。",
            "向量的单位化：若 $\\boldsymbol{a}\\neq\\boldsymbol{0}$，则 $\\frac{\\boldsymbol{a}}{|\\boldsymbol{a}|}$ 是与 $\\boldsymbol{a}$ 同方向的单位向量，且 $\\boldsymbol{a}=|\\boldsymbol{a}|\\cdot\\frac{\\boldsymbol{a}}{|\\boldsymbol{a}|}$。"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 22–23 页"
        },
        {
          "id": "c2-7-11",
          "sectionId": "dut-7-1",
          "kind": "theorem",
          "title": "定理 1：向量平行的充要条件",
          "brief": "b∥a（a≠0）⇔ 存在唯一实数 λ，使 b=λa。",
          "body": [
            "设 $\\boldsymbol{a}\\neq\\boldsymbol{0}$，则向量 $\\boldsymbol{b}$ 平行于 $\\boldsymbol{a}$ 的充分必要条件是：存在唯一的实数 $\\lambda$，使 $\\boldsymbol{b}=\\lambda\\boldsymbol{a}$。",
            "取 $\\lambda=\\pm\\frac{|\\boldsymbol{b}|}{|\\boldsymbol{a}|}$（同向取正、反向取负）可证存在性；两式相减可证唯一性。"
          ],
          "formulas": [
            "\\boldsymbol{b}\\parallel\\boldsymbol{a}\\iff \\boldsymbol{b}=\\lambda\\boldsymbol{a}"
          ],
          "exampleIds": [
            "e2-7-02"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 24–25 页"
        },
        {
          "id": "c2-7-12",
          "sectionId": "dut-7-1",
          "kind": "definition",
          "title": "基本单位向量与向量的坐标",
          "brief": "r=xi+yj+zk；向量、点与有序数组一一对应。",
          "body": [
            "在三个坐标轴上各取单位向量 $\\boldsymbol{i}$、$\\boldsymbol{j}$、$\\boldsymbol{k}$，分别指向三轴正向，称为基本单位向量。",
            "任一向量 $\\boldsymbol{r}$ 平移使起点落在原点 $O$，由分向量分解可得 $\\boldsymbol{r}=x\\boldsymbol{i}+y\\boldsymbol{j}+z\\boldsymbol{k}$。",
            "有序数 $(x,y,z)$ 称为向量 $\\boldsymbol{r}$ 的坐标，记作 $\\boldsymbol{r}=(x,y,z)$；向量 $\\boldsymbol{r}$、点 $M$ 与有序数 $(x,y,z)$ 一一对应。"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 28–30 页"
        },
        {
          "id": "c2-7-13",
          "sectionId": "dut-7-1",
          "kind": "formula",
          "title": "线性运算的坐标表示",
          "brief": "加减与数乘都化为对应坐标的运算。",
          "body": [
            "设 $\\boldsymbol{a}=(a_x,a_y,a_z)$、$\\boldsymbol{b}=(b_x,b_y,b_z)$，$\\lambda$ 为实数，则加、减与数乘都化为对应坐标的运算。"
          ],
          "formulas": [
            "\\boldsymbol{a}\\pm\\boldsymbol{b}=(a_x\\pm b_x,\\,a_y\\pm b_y,\\,a_z\\pm b_z)",
            "\\lambda\\boldsymbol{a}=(\\lambda a_x,\\,\\lambda a_y,\\,\\lambda a_z)"
          ],
          "exampleIds": [
            "e2-7-03"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 31 页"
        },
        {
          "id": "c2-7-14",
          "sectionId": "dut-7-1",
          "kind": "theorem",
          "title": "定理 2：向量平行 ⇔ 坐标成比例",
          "brief": "两向量坐标对应成比例是平行的充要条件；比例式中分母为零时分子也为零。",
          "body": [
            "设 $\\boldsymbol{a}=(a_x,a_y,a_z)$、$\\boldsymbol{b}=(b_x,b_y,b_z)$，则 $\\boldsymbol{b}\\parallel\\boldsymbol{a}$（$\\boldsymbol{a}\\neq\\boldsymbol{0}$）相当于存在唯一实数 $\\lambda$ 使 $\\boldsymbol{b}=\\lambda\\boldsymbol{a}$，即两向量坐标对应成比例。",
            "若比例式中分母为零，则相当于对应的分子也为零。"
          ],
          "formulas": [
            "\\frac{b_x}{a_x}=\\frac{b_y}{a_y}=\\frac{b_z}{a_z}"
          ],
          "exampleIds": [
            "e2-7-03"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 32 页"
        },
        {
          "id": "c2-7-15",
          "sectionId": "dut-7-1",
          "kind": "formula",
          "title": "向量的模",
          "brief": "模等于坐标的平方和开方。",
          "body": [
            "设非零向量 $\\boldsymbol{r}=(x,y,z)$，由模的定义可知 $|\\boldsymbol{r}|=\\sqrt{x^2+y^2+z^2}$。"
          ],
          "formulas": [
            "|\\boldsymbol{r}|=\\sqrt{x^2+y^2+z^2}"
          ],
          "exampleIds": [
            "e2-7-05"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 35 页"
        },
        {
          "id": "c2-7-16",
          "sectionId": "dut-7-1",
          "kind": "definition",
          "title": "向量的夹角",
          "brief": "把两非零向量起点放到同一点，不超过 π 的夹角即两向量的夹角。",
          "body": [
            "把两个非零向量 $\\boldsymbol{a}$、$\\boldsymbol{b}$ 的起点放到同一点，两向量之间不超过 $\\pi$ 的夹角称为向量的夹角，记作 $(\\widehat{\\boldsymbol{a},\\boldsymbol{b}})$ 或 $(\\widehat{\\boldsymbol{b},\\boldsymbol{a}})$。",
            "若向量中有一个是零向量，则规定夹角可在 $0$ 与 $\\pi$ 之间任意取值。"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 36 页"
        },
        {
          "id": "c2-7-17",
          "sectionId": "dut-7-1",
          "kind": "definition",
          "title": "方向角与方向余弦",
          "brief": "方向角唯一确定向量的方向；方向余弦组成的向量是同向单位向量。",
          "body": [
            "非零向量 $\\boldsymbol{r}$ 与三个坐标轴的夹角 $\\alpha$、$\\beta$、$\\gamma$ 称为方向角，规定 $0\\leqslant\\alpha,\\beta,\\gamma\\leqslant\\pi$。",
            "方向角的余弦 $\\cos\\alpha$、$\\cos\\beta$、$\\cos\\gamma$ 称为方向余弦，且 $(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)$ 是与 $\\boldsymbol{r}$ 同方向的单位向量。"
          ],
          "formulas": [
            "\\cos\\alpha=\\frac{x}{|\\boldsymbol{r}|},\\quad \\cos\\beta=\\frac{y}{|\\boldsymbol{r}|},\\quad \\cos\\gamma=\\frac{z}{|\\boldsymbol{r}|}",
            "\\cos^2\\alpha+\\cos^2\\beta+\\cos^2\\gamma=1"
          ],
          "exampleIds": [
            "e2-7-04",
            "e2-7-05",
            "e2-7-06"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 37–38 页"
        },
        {
          "id": "c2-7-18",
          "sectionId": "dut-7-1",
          "kind": "definition",
          "title": "向量在轴上的投影",
          "brief": "起点、终点在轴上的投影构成的有向线段的值。",
          "body": [
            "点 $A$ 在 $u$ 轴上的投影：过 $A$ 作与 $u$ 轴垂直的平面，它与轴的交点 $A'$ 称为 $A$ 在 $u$ 轴上的投影。",
            "向量 $\\vec{AB}$ 的起点、终点在 $u$ 轴上的投影分别为 $A'$、$B'$，则轴上有向线段 $A'B'$ 的值就是 $\\vec{AB}$ 在 $u$ 轴上的投影，$u$ 轴称为投影轴。",
            "值 $A'B'$ 的绝对值等于 $A'B'$ 的长度，符号由方向决定：与 $u$ 轴同向取正、反向取负。"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 41–42 页"
        },
        {
          "id": "c2-7-19",
          "sectionId": "dut-7-1",
          "kind": "theorem",
          "title": "投影的性质",
          "brief": "投影 = 模 × 夹角余弦；和的投影 = 投影的和；数乘可提出。",
          "body": [
            "性质 1：向量 $\\vec{AB}$ 在 $u$ 轴上的投影等于向量的模乘以轴与向量的夹角的余弦：$\\operatorname{Prj}_u\\vec{AB}=|\\vec{AB}|\\cos\\varphi$。",
            "性质 2：两个向量的和在轴上的投影等于两个向量在轴上的投影的和。",
            "性质 3：$\\operatorname{Prj}_u(\\lambda\\boldsymbol{a})=\\lambda\\operatorname{Prj}_u\\boldsymbol{a}$。"
          ],
          "formulas": [
            "\\operatorname{Prj}_u\\vec{AB}=|\\vec{AB}|\\cos\\varphi"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 43 页"
        }
      ],
      "examples": [
        {
          "id": "e2-7-01",
          "sectionId": "dut-7-1",
          "label": "例 1",
          "problem": "证明以点 $A(4,3,1)$、$B(7,1,2)$、$C(5,2,3)$ 为顶点的三角形为等腰三角形。",
          "solution": [
            "由空间两点间的距离公式得 $|AB|=\\sqrt{(7-4)^2+(1-3)^2+(2-1)^2}=\\sqrt{14}$。",
            "$|BC|=\\sqrt{(5-7)^2+(2-1)^2+(3-2)^2}=\\sqrt{6}$。",
            "$|CA|=\\sqrt{(4-5)^2+(3-2)^2+(1-3)^2}=\\sqrt{6}$。",
            "故 $|BC|=|CA|$，所以该三角形是等腰三角形。"
          ],
          "answer": "$|BC|=|CA|=\\sqrt{6}$，该三角形为等腰三角形。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 11 页"
        },
        {
          "id": "e2-7-02",
          "sectionId": "dut-7-1",
          "label": "例 2",
          "problem": "在平行四边形 $ABCD$ 中，设 $\\vec{AB}=\\boldsymbol{a}$、$\\vec{AD}=\\boldsymbol{b}$，$M$ 是平行四边形对角线的交点，试用 $\\boldsymbol{a}$ 和 $\\boldsymbol{b}$ 表示 $\\vec{MA}$、$\\vec{MB}$、$\\vec{MC}$、$\\vec{MD}$。",
          "solution": [
            "$\\boldsymbol{a}+\\boldsymbol{b}=\\vec{AB}+\\vec{AD}=\\vec{AB}+\\vec{BC}=\\vec{AC}=2\\vec{AM}$。",
            "$-(\\boldsymbol{a}+\\boldsymbol{b})=-2\\vec{AM}=2\\vec{MA}$，于是 $\\vec{MA}=-\\frac{1}{2}(\\boldsymbol{a}+\\boldsymbol{b})$；因为 $\\vec{MC}=-\\vec{MA}$，所以 $\\vec{MC}=\\frac{1}{2}(\\boldsymbol{a}+\\boldsymbol{b})$。",
            "又因为 $\\boldsymbol{a}-\\boldsymbol{b}=\\vec{DB}=2\\vec{MB}$，所以 $\\vec{MB}=\\frac{1}{2}(\\boldsymbol{a}-\\boldsymbol{b})$。",
            "$\\vec{MD}=-\\vec{MB}=\\frac{1}{2}(\\boldsymbol{b}-\\boldsymbol{a})$。"
          ],
          "answer": "$\\vec{MA}=-\\frac{1}{2}(\\boldsymbol{a}+\\boldsymbol{b})$，$\\vec{MB}=\\frac{1}{2}(\\boldsymbol{a}-\\boldsymbol{b})$，$\\vec{MC}=\\frac{1}{2}(\\boldsymbol{a}+\\boldsymbol{b})$，$\\vec{MD}=\\frac{1}{2}(\\boldsymbol{b}-\\boldsymbol{a})$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 26 页"
        },
        {
          "id": "e2-7-03",
          "sectionId": "dut-7-1",
          "label": "例 3",
          "problem": "点 $M_1$ 的坐标为 $(x_1,y_1,z_1)$，点 $M_2$ 的坐标为 $(x_2,y_2,z_2)$，求向量 $\\vec{M_1M_2}$ 的坐标表示式。",
          "solution": [
            "$\\vec{M_1M_2}=\\vec{OM_2}-\\vec{OM_1}=(x_2,y_2,z_2)-(x_1,y_1,z_1)$。",
            "$=(x_2-x_1,\\,y_2-y_1,\\,z_2-z_1)$。",
            "即：空间任意两点向量的坐标等于其终点和起点的相应坐标之差。"
          ],
          "answer": "$\\vec{M_1M_2}=(x_2-x_1,\\,y_2-y_1,\\,z_2-z_1)$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 33 页"
        },
        {
          "id": "e2-7-04",
          "sectionId": "dut-7-1",
          "label": "例 4",
          "problem": "求平行于 $\\boldsymbol{a}=6\\boldsymbol{i}+7\\boldsymbol{j}+6\\boldsymbol{k}$ 的单位向量。",
          "solution": [
            "所求向量有两个，一个与 $\\boldsymbol{a}$ 同向，一个与 $\\boldsymbol{a}$ 反向。",
            "由于 $|\\boldsymbol{a}|=\\sqrt{6^2+7^2+6^2}=11$，故",
            "$\\boldsymbol{e}_{\\boldsymbol{a}}=\\frac{\\boldsymbol{a}}{|\\boldsymbol{a}|}=\\left(\\frac{6}{11},\\frac{7}{11},\\frac{6}{11}\\right)$，$\\boldsymbol{e}_{-\\boldsymbol{a}}=\\left(-\\frac{6}{11},-\\frac{7}{11},-\\frac{6}{11}\\right)$。"
          ],
          "answer": "两个：$\\pm\\left(\\frac{6}{11},\\frac{7}{11},\\frac{6}{11}\\right)$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 39 页"
        },
        {
          "id": "e2-7-05",
          "sectionId": "dut-7-1",
          "label": "例 5",
          "problem": "已知点 $M_1(2,2,\\sqrt{2})$ 和 $M_2(1,3,0)$，分别写出向量 $\\vec{M_1M_2}$ 和 $\\vec{M_2M_1}$ 的坐标表示式和向量表示式，计算它们的模、方向余弦、方向角、同向单位向量。",
          "solution": [
            "$\\vec{M_1M_2}=(1-2,\\,3-2,\\,0-\\sqrt{2})=(-1,1,-\\sqrt{2})=-\\boldsymbol{i}+\\boldsymbol{j}-\\sqrt{2}\\boldsymbol{k}$。",
            "$\\vec{M_2M_1}=(2-1,\\,2-3,\\,\\sqrt{2}-0)=(1,-1,\\sqrt{2})=\\boldsymbol{i}-\\boldsymbol{j}+\\sqrt{2}\\boldsymbol{k}$。",
            "模：$|\\vec{M_1M_2}|=|\\vec{M_2M_1}|=\\sqrt{(-1)^2+1^2+(-\\sqrt{2})^2}=2$。",
            "$\\vec{M_2M_1}$ 的方向余弦为 $\\cos\\alpha_2=\\frac{1}{2}$、$\\cos\\beta_2=-\\frac{1}{2}$、$\\cos\\gamma_2=\\frac{\\sqrt{2}}{2}$；对应的方向角为 $\\alpha_2=\\frac{\\pi}{3}$、$\\beta_2=\\frac{2\\pi}{3}$、$\\gamma_2=\\frac{\\pi}{4}$。",
            "与 $\\vec{M_2M_1}$ 同方向的单位向量为 $\\boldsymbol{e}_{\\vec{M_2M_1}}=\\left(\\frac{1}{2},-\\frac{1}{2},\\frac{\\sqrt{2}}{2}\\right)$。"
          ],
          "answer": "$\\vec{M_1M_2}=(-1,1,-\\sqrt{2})$，$\\vec{M_2M_1}=(1,-1,\\sqrt{2})$，模为 $2$；$\\vec{M_2M_1}$ 的方向角为 $\\frac{\\pi}{3}$、$\\frac{2\\pi}{3}$、$\\frac{\\pi}{4}$，同向单位向量为 $\\left(\\frac{1}{2},-\\frac{1}{2},\\frac{\\sqrt{2}}{2}\\right)$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 40 页"
        },
        {
          "id": "e2-7-06",
          "sectionId": "dut-7-1",
          "label": "例 1（提升训练营）",
          "problem": "设一物体运动速度 $\\boldsymbol{v}$ 的大小为 $10$，方向指向 $xOy$ 面的上方，并与 $x$ 轴、$y$ 轴正向的夹角分别为 $\\frac{\\pi}{3}$、$\\frac{\\pi}{4}$，求速度 $\\boldsymbol{v}$ 的坐标表示式。",
          "solution": [
            "已知 $|\\boldsymbol{v}|=10$，$\\alpha=\\frac{\\pi}{3}$，$\\beta=\\frac{\\pi}{4}$。",
            "由公式 $\\cos^2\\alpha+\\cos^2\\beta+\\cos^2\\gamma=1$ 可知 $\\cos^2\\gamma=1-\\frac{1}{4}-\\frac{1}{2}=\\frac{1}{4}$。",
            "由于 $\\boldsymbol{v}$ 指向 $xOy$ 面的上方，所以 $\\boldsymbol{v}$ 与 $z$ 轴的夹角 $0<\\gamma<\\frac{\\pi}{2}$，故 $\\cos\\gamma=\\frac{1}{2}$。",
            "$v_x=|\\boldsymbol{v}|\\cos\\alpha=10\\times\\frac{1}{2}=5$，$v_y=|\\boldsymbol{v}|\\cos\\beta=10\\times\\frac{\\sqrt{2}}{2}=5\\sqrt{2}$，$v_z=|\\boldsymbol{v}|\\cos\\gamma=10\\times\\frac{1}{2}=5$。",
            "速度 $\\boldsymbol{v}$ 的坐标表示式为 $(5,\\,5\\sqrt{2},\\,5)$。"
          ],
          "answer": "$\\boldsymbol{v}=(5,\\,5\\sqrt{2},\\,5)$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 44–45 页"
        }
      ]
    },
    {
      "id": "dut-7-2",
      "chapterId": "dut-ch7",
      "number": "7.2",
      "title": "数量积",
      "intro": "从做功引入数量积，掌握定义、性质、运算律与坐标表达式，用数量积求夹角与投影。",
      "sources": [
        "高等数学（下）课件-第7章.pptx"
      ],
      "cards": [
        {
          "id": "c2-7-20",
          "sectionId": "dut-7-2",
          "kind": "definition",
          "title": "数量积的定义",
          "brief": "a·b=|a||b|cosθ；常力做功即力与位移的数量积。",
          "body": [
            "引例：物体在常力 $\\boldsymbol{F}$ 作用下沿直线移动位移 $\\boldsymbol{s}$，力所做的功 $W=|\\boldsymbol{F}||\\boldsymbol{s}|\\cos\\theta$，其中 $\\theta$ 是力与位移的夹角。",
            "两向量的模与它们夹角的余弦的乘积叫作数量积（点积、内积），记作 $\\boldsymbol{a}\\cdot\\boldsymbol{b}=|\\boldsymbol{a}||\\boldsymbol{b}|\\cos\\theta$。",
            "投影解释：$\\boldsymbol{a}\\cdot\\boldsymbol{b}=|\\boldsymbol{a}|\\operatorname{Prj}_{\\boldsymbol{a}}\\boldsymbol{b}=|\\boldsymbol{b}|\\operatorname{Prj}_{\\boldsymbol{b}}\\boldsymbol{a}$。"
          ],
          "formulas": [
            "\\boldsymbol{a}\\cdot\\boldsymbol{b}=|\\boldsymbol{a}||\\boldsymbol{b}|\\cos(\\widehat{\\boldsymbol{a},\\boldsymbol{b}})"
          ],
          "exampleIds": [
            "e2-7-07"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 48–49 页"
        },
        {
          "id": "c2-7-21",
          "sectionId": "dut-7-2",
          "kind": "theorem",
          "title": "数量积的性质与运算律",
          "brief": "a·a=|a|²；a⊥b⇔a·b=0；交换律、分配律、结合律成立。",
          "body": [
            "$(1)\\ \\boldsymbol{a}\\cdot\\boldsymbol{a}=|\\boldsymbol{a}|^2$。",
            "$(2)$ 两个非零向量垂直的充要条件是它们的数量积为零：$\\boldsymbol{a}\\perp\\boldsymbol{b}\\iff\\boldsymbol{a}\\cdot\\boldsymbol{b}=0$；零向量与任何向量都垂直。",
            "运算律：交换律 $\\boldsymbol{a}\\cdot\\boldsymbol{b}=\\boldsymbol{b}\\cdot\\boldsymbol{a}$；分配律 $\\boldsymbol{a}\\cdot(\\boldsymbol{b}+\\boldsymbol{c})=\\boldsymbol{a}\\cdot\\boldsymbol{b}+\\boldsymbol{a}\\cdot\\boldsymbol{c}$；结合律 $(\\lambda\\boldsymbol{a})\\cdot\\boldsymbol{b}=\\lambda(\\boldsymbol{a}\\cdot\\boldsymbol{b})$。"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 50–51 页"
        },
        {
          "id": "c2-7-22",
          "sectionId": "dut-7-2",
          "kind": "formula",
          "title": "数量积的坐标表达式",
          "brief": "数量积等于对应坐标乘积之和；垂直 ⇔ 坐标乘积之和为零。",
          "body": [
            "设 $\\boldsymbol{a}=a_x\\boldsymbol{i}+a_y\\boldsymbol{j}+a_z\\boldsymbol{k}$、$\\boldsymbol{b}=b_x\\boldsymbol{i}+b_y\\boldsymbol{j}+b_z\\boldsymbol{k}$，利用基本单位向量的数量积 $\\boldsymbol{i}\\cdot\\boldsymbol{i}=\\boldsymbol{j}\\cdot\\boldsymbol{j}=\\boldsymbol{k}\\cdot\\boldsymbol{k}=1$、$\\boldsymbol{i}\\cdot\\boldsymbol{j}=\\boldsymbol{j}\\cdot\\boldsymbol{k}=\\boldsymbol{k}\\cdot\\boldsymbol{i}=0$ 可得坐标表达式。"
          ],
          "formulas": [
            "\\boldsymbol{a}\\cdot\\boldsymbol{b}=a_xb_x+a_yb_y+a_zb_z",
            "\\boldsymbol{a}\\perp\\boldsymbol{b}\\iff a_xb_x+a_yb_y+a_zb_z=0"
          ],
          "exampleIds": [
            "e2-7-07",
            "e2-7-08"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 52–53 页"
        },
        {
          "id": "c2-7-23",
          "sectionId": "dut-7-2",
          "kind": "formula",
          "title": "两向量夹角的余弦公式",
          "brief": "由数量积与模的比得到夹角的余弦。",
          "body": [
            "由 $\\boldsymbol{a}\\cdot\\boldsymbol{b}=|\\boldsymbol{a}||\\boldsymbol{b}|\\cos\\theta$ 得两个非零向量夹角的余弦。"
          ],
          "formulas": [
            "\\cos\\theta=\\frac{a_xb_x+a_yb_y+a_zb_z}{\\sqrt{a_x^2+a_y^2+a_z^2}\\sqrt{b_x^2+b_y^2+b_z^2}}"
          ],
          "exampleIds": [
            "e2-7-07"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 54 页"
        },
        {
          "id": "c2-7-24",
          "sectionId": "dut-7-2",
          "kind": "definition",
          "title": "向量积的定义",
          "brief": "c=a×b 同时垂直于 a、b，方向按右手规则确定，模为 |a||b|sinθ。",
          "body": [
            "引例：力 $\\boldsymbol{F}$ 对支点 $O$ 的力矩 $\\boldsymbol{M}$ 是向量，方向垂直于 $\\vec{OP}$ 与 $\\boldsymbol{F}$ 所在的平面，按右手规则从 $\\vec{OP}$ 转向 $\\boldsymbol{F}$（转角不超过 $\\pi$）时大拇指所指的方向。",
            "定义：由 $\\boldsymbol{a}$、$\\boldsymbol{b}$ 确定的向量 $\\boldsymbol{c}$ 满足：(1) 方向既垂直于 $\\boldsymbol{a}$ 又垂直于 $\\boldsymbol{b}$，指向按右手规则从 $\\boldsymbol{a}$ 转向 $\\boldsymbol{b}$（转角不超过 $\\pi$）；(2) 模 $|\\boldsymbol{c}|=|\\boldsymbol{a}||\\boldsymbol{b}|\\sin\\theta$。则称 $\\boldsymbol{c}$ 为 $\\boldsymbol{a}$ 与 $\\boldsymbol{b}$ 的向量积（外积、叉积），记作 $\\boldsymbol{c}=\\boldsymbol{a}\\times\\boldsymbol{b}$。",
            "向量积的模等于以 $\\boldsymbol{a}$、$\\boldsymbol{b}$ 为邻边的平行四边形的面积。"
          ],
          "formulas": [
            "|\\boldsymbol{a}\\times\\boldsymbol{b}|=|\\boldsymbol{a}||\\boldsymbol{b}|\\sin(\\widehat{\\boldsymbol{a},\\boldsymbol{b}})"
          ],
          "figure": {
            "src": "/figures/cross.svg",
            "caption": "向量积的方向按右手规则确定"
          },
          "exampleIds": [
            "e2-7-09",
            "e2-7-10"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 58–59 页"
        },
        {
          "id": "c2-7-25",
          "sectionId": "dut-7-2",
          "kind": "theorem",
          "title": "向量积的性质与运算律",
          "brief": "a×a=0；a∥b⇔a×b=0；交换律不成立（反交换律）。",
          "body": [
            "$(1)\\ \\boldsymbol{a}\\times\\boldsymbol{a}=\\boldsymbol{0}$。",
            "$(2)$ 两个非零向量平行的充要条件是 $\\boldsymbol{a}\\times\\boldsymbol{b}=\\boldsymbol{0}$。",
            "运算律：反交换律 $\\boldsymbol{a}\\times\\boldsymbol{b}=-(\\boldsymbol{b}\\times\\boldsymbol{a})$（交换律不成立）；分配律 $(\\boldsymbol{a}+\\boldsymbol{b})\\times\\boldsymbol{c}=\\boldsymbol{a}\\times\\boldsymbol{c}+\\boldsymbol{b}\\times\\boldsymbol{c}$；结合律 $(\\lambda\\boldsymbol{a})\\times\\boldsymbol{b}=\\lambda(\\boldsymbol{a}\\times\\boldsymbol{b})$。"
          ],
          "exampleIds": [
            "e2-7-10"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 60–61 页"
        },
        {
          "id": "c2-7-26",
          "sectionId": "dut-7-2",
          "kind": "formula",
          "title": "向量积的坐标表示",
          "brief": "用三阶行列式记忆；平行 ⇔ 坐标成比例。",
          "body": [
            "设 $\\boldsymbol{a}=(a_x,a_y,a_z)$、$\\boldsymbol{b}=(b_x,b_y,b_z)$，利用基本单位向量的向量积可导出坐标表示，为便于记忆写成三阶行列式。",
            "由上式可推出两个非零向量平行的充要条件是坐标对应成比例（分母不能同时为零，但允许两个为零）。"
          ],
          "formulas": [
            "\\boldsymbol{a}\\times\\boldsymbol{b}=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\ a_x&a_y&a_z\\\\ b_x&b_y&b_z\\end{vmatrix}=(a_yb_z-a_zb_y,\\,a_zb_x-a_xb_z,\\,a_xb_y-a_yb_x)",
            "\\boldsymbol{a}\\parallel\\boldsymbol{b}\\iff \\frac{a_x}{b_x}=\\frac{a_y}{b_y}=\\frac{a_z}{b_z}"
          ],
          "exampleIds": [
            "e2-7-09",
            "e2-7-11",
            "e2-7-12"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 62–63 页"
        }
      ],
      "examples": [
        {
          "id": "e2-7-07",
          "sectionId": "dut-7-2",
          "label": "例 1",
          "problem": "已知 $\\boldsymbol{a}=(1,1,4)$、$\\boldsymbol{b}=(1,-2,-2)$，求 (1) $\\boldsymbol{a}\\cdot\\boldsymbol{b}$；(2) $\\boldsymbol{a}$ 与 $\\boldsymbol{b}$ 的夹角；(3) $\\boldsymbol{a}$ 在 $\\boldsymbol{b}$ 上的投影。",
          "solution": [
            "(1) 由数量积的坐标表达式可知 $\\boldsymbol{a}\\cdot\\boldsymbol{b}=1\\times1+1\\times(-2)+4\\times(-2)=-9$。",
            "(2) 因为 $\\cos\\theta=\\frac{\\boldsymbol{a}\\cdot\\boldsymbol{b}}{|\\boldsymbol{a}||\\boldsymbol{b}|}=\\frac{-9}{\\sqrt{18}\\times3}=-\\frac{\\sqrt{2}}{2}$，所以 $\\theta=\\frac{3\\pi}{4}$。",
            "(3) 由 $\\boldsymbol{a}\\cdot\\boldsymbol{b}=|\\boldsymbol{b}|\\operatorname{Prj}_{\\boldsymbol{b}}\\boldsymbol{a}$，所以 $\\operatorname{Prj}_{\\boldsymbol{b}}\\boldsymbol{a}=\\frac{\\boldsymbol{a}\\cdot\\boldsymbol{b}}{|\\boldsymbol{b}|}=\\frac{-9}{3}=-3$。"
          ],
          "answer": "(1) $-9$；(2) $\\frac{3\\pi}{4}$；(3) $-3$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 55 页"
        },
        {
          "id": "e2-7-08",
          "sectionId": "dut-7-2",
          "label": "例 2",
          "problem": "设向量 $\\boldsymbol{b}$ 与向量 $\\boldsymbol{a}=2\\boldsymbol{i}-\\boldsymbol{j}-3\\boldsymbol{k}$ 平行，且满足方程 $\\boldsymbol{a}\\cdot\\boldsymbol{b}=-28$，求向量 $\\boldsymbol{b}$。",
          "solution": [
            "设向量 $\\boldsymbol{b}=(x,y,z)$，由 $\\boldsymbol{b}\\parallel\\boldsymbol{a}$，得 $\\frac{x}{2}=\\frac{y}{-1}=\\frac{z}{-3}$。",
            "由 $\\boldsymbol{a}\\cdot\\boldsymbol{b}=-28$，得 $2x-y-3z=-28$。",
            "令 $\\frac{x}{2}=\\frac{y}{-1}=\\frac{z}{-3}=t$，则 $x=2t$、$y=-t$、$z=-3t$，代入得 $4t+t+9t=14t=-28$，解得 $t=-2$，即 $x=-4$、$y=2$、$z=6$。",
            "所以向量 $\\boldsymbol{b}=-4\\boldsymbol{i}+2\\boldsymbol{j}+6\\boldsymbol{k}$。"
          ],
          "answer": "$\\boldsymbol{b}=(-4,2,6)$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 56 页"
        },
        {
          "id": "e2-7-09",
          "sectionId": "dut-7-2",
          "label": "例 3",
          "problem": "已知 $\\triangle ABC$ 的顶点分别为 $A(1,2,3)$、$B(3,4,5)$、$C(2,4,7)$，求 $\\triangle ABC$ 的面积。",
          "solution": [
            "由于 $\\vec{AB}=(2,2,2)$，$\\vec{AC}=(1,2,4)$，因此",
            "$\\vec{AB}\\times\\vec{AC}=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\ 2&2&2\\\\ 1&2&4\\end{vmatrix}=(4,-6,2)$。",
            "于是 $\\triangle ABC$ 的面积为 $S=\\frac{1}{2}|\\vec{AB}\\times\\vec{AC}|=\\frac{1}{2}\\sqrt{4^2+(-6)^2+2^2}=\\frac{1}{2}\\sqrt{56}=\\sqrt{14}$。"
          ],
          "answer": "$S=\\sqrt{14}$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 64 页"
        },
        {
          "id": "e2-7-10",
          "sectionId": "dut-7-2",
          "label": "例 4",
          "problem": "设向量 $\\boldsymbol{a}$、$\\boldsymbol{b}$、$\\boldsymbol{c}$ 两两垂直，符合右手规则，且 $|\\boldsymbol{a}|=4$、$|\\boldsymbol{b}|=2$、$|\\boldsymbol{c}|=3$，计算 $(\\boldsymbol{a}\\times\\boldsymbol{b})\\cdot\\boldsymbol{c}$。",
          "solution": [
            "$|\\boldsymbol{a}\\times\\boldsymbol{b}|=|\\boldsymbol{a}||\\boldsymbol{b}|\\sin\\frac{\\pi}{2}=4\\times2=8$。",
            "依题意可知 $\\boldsymbol{a}\\times\\boldsymbol{b}$ 与 $\\boldsymbol{c}$ 同向，故",
            "$(\\boldsymbol{a}\\times\\boldsymbol{b})\\cdot\\boldsymbol{c}=|\\boldsymbol{a}\\times\\boldsymbol{b}||\\boldsymbol{c}|\\cos0=8\\times3=24$。"
          ],
          "answer": "$24$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 65 页"
        },
        {
          "id": "e2-7-11",
          "sectionId": "dut-7-2",
          "label": "例 1（提升训练营）",
          "problem": "已知 $\\boldsymbol{a}=\\boldsymbol{i}+2\\boldsymbol{j}+3\\boldsymbol{k}$、$\\boldsymbol{b}=\\boldsymbol{i}-\\boldsymbol{j}+2\\boldsymbol{k}$，求与 $\\boldsymbol{a}$、$\\boldsymbol{b}$ 都垂直，且分别满足下列条件的向量 $\\boldsymbol{c}$：(1) $\\boldsymbol{c}$ 为单位向量；(2) $\\boldsymbol{c}\\cdot\\boldsymbol{d}=6$，其中 $\\boldsymbol{d}=(2,-1,5)$。",
          "solution": [
            "因为 $\\boldsymbol{a}\\times\\boldsymbol{b}=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\ 1&2&3\\\\ 1&-1&2\\end{vmatrix}=7\\boldsymbol{i}+\\boldsymbol{j}-3\\boldsymbol{k}$，所以向量 $\\boldsymbol{c}=k(7,1,-3)$。",
            "(1) 由 $|\\boldsymbol{c}|=1$ 得 $k=\\pm\\frac{1}{\\sqrt{7^2+1^2+3^2}}=\\pm\\frac{1}{\\sqrt{59}}$，故 $\\boldsymbol{c}=\\pm\\frac{1}{\\sqrt{59}}(7,1,-3)$。",
            "(2) $\\boldsymbol{c}\\cdot\\boldsymbol{d}=k(7\\times2+1\\times(-1)+(-3)\\times5)=-2k=6$，可得 $k=-3$，故 $\\boldsymbol{c}=(-21,-3,9)$。"
          ],
          "answer": "(1) $\\pm\\frac{1}{\\sqrt{59}}(7,1,-3)$；(2) $(-21,-3,9)$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 66 页"
        },
        {
          "id": "e2-7-12",
          "sectionId": "dut-7-2",
          "label": "例 2（提升训练营）",
          "problem": "已知 $\\triangle ABC$ 的顶点分别为 $A(2,2,3)$、$B(4,3,5)$、$C(5,2,7)$，(1) 求 $\\triangle ABC$ 的面积；(2) 求点 $B$ 到 $AC$ 的距离。",
          "solution": [
            "(1) 由于 $\\vec{AB}=(2,1,2)$、$\\vec{AC}=(3,0,4)$，因此 $\\vec{AB}\\times\\vec{AC}=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\ 2&1&2\\\\ 3&0&4\\end{vmatrix}=(4,-2,-3)$。",
            "于是 $\\triangle ABC$ 的面积为 $S=\\frac{1}{2}|\\vec{AB}\\times\\vec{AC}|=\\frac{1}{2}\\sqrt{4^2+(-2)^2+(-3)^2}=\\frac{\\sqrt{29}}{2}$。",
            "(2) 由于 $|\\vec{AC}|=\\sqrt{3^2+0^2+4^2}=5$，且 $S=\\frac{1}{2}|\\vec{AC}|\\cdot h$，所以点 $B$ 到 $AC$ 的距离 $h=\\frac{2S}{|\\vec{AC}|}=\\frac{\\sqrt{29}}{5}$。"
          ],
          "answer": "(1) $\\frac{\\sqrt{29}}{2}$；(2) $\\frac{\\sqrt{29}}{5}$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 67–68 页"
        }
      ]
    },
    {
      "id": "dut-7-3",
      "chapterId": "dut-ch7",
      "number": "7.3",
      "title": "平面的点法式方程",
      "intro": "掌握平面的法向量概念与点法式方程，会求过已知点且具有给定法向量（或过三点）的平面方程。",
      "sources": [
        "高等数学（下）课件-第7章.pptx"
      ],
      "cards": [
        {
          "id": "c2-7-27",
          "sectionId": "dut-7-3",
          "kind": "definition",
          "title": "平面的法向量",
          "brief": "垂直于平面的非零向量；一个平面的法向量有无穷多个且互相平行。",
          "body": [
            "过空间一点与已知直线垂直的平面是唯一的，因此已知平面上一点及该平面的一个非零向量就可以确定平面。",
            "垂直于平面的非零向量称为该平面的法向量；一个平面的法向量有无穷多个，它们互相平行，平面上任一向量都与法向量垂直。"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 71 页"
        },
        {
          "id": "c2-7-28",
          "sectionId": "dut-7-3",
          "kind": "formula",
          "title": "平面的点法式方程",
          "brief": "A(x−x₀)+B(y−y₀)+C(z−z₀)=0，由平面上一点与法向量确定。",
          "body": [
            "设 $M_0(x_0,y_0,z_0)$ 是平面上的定点，法向量 $\\boldsymbol{n}=(A,B,C)$，则平面上任一点 $M(x,y,z)$ 满足 $\\vec{M_0M}\\perp\\boldsymbol{n}$，即 $\\vec{M_0M}\\cdot\\boldsymbol{n}=0$。",
            "这是以 $x,y,z$ 为变量的三元一次方程；不在平面上的点不满足该方程。"
          ],
          "formulas": [
            "A(x-x_0)+B(y-y_0)+C(z-z_0)=0"
          ],
          "exampleIds": [
            "e2-7-13",
            "e2-7-14"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 72 页"
        },
        {
          "id": "c2-7-29",
          "sectionId": "dut-7-3",
          "kind": "theorem",
          "title": "平面的一般方程",
          "brief": "任一平面都是三元一次方程的图形；(A,B,C) 就是法向量。",
          "body": [
            "任一平面的方程都是三元一次方程；反之，任一三元一次方程 $Ax+By+Cz+D=0$（$A,B,C$ 不全为零）的图形都是平面。",
            "任取满足方程的一点 $M_0(x_0,y_0,z_0)$，与 $Ax+By+Cz+D=0$ 相减得 $A(x-x_0)+B(y-y_0)+C(z-z_0)=0$，即过 $M_0$ 以 $(A,B,C)$ 为法向量的平面。",
            "系数 $(A,B,C)$ 就是该平面的一个法向量。"
          ],
          "formulas": [
            "Ax+By+Cz+D=0"
          ],
          "exampleIds": [
            "e2-7-15"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 76 页"
        },
        {
          "id": "c2-7-30",
          "sectionId": "dut-7-3",
          "kind": "method",
          "title": "特殊位置的平面",
          "brief": "由 D、A、B、C 是否为零判断平面过原点、平行坐标轴或坐标面。",
          "body": [
            "(1) $D=0$：$Ax+By+Cz=0$，平面经过原点；(2) $A=0$：$By+Cz+D=0$，平面平行于 $x$ 轴（$B=0$、$C=0$ 同理）。",
            "(3) $A=B=0$：$Cz+D=0$，即 $z=-\\frac{D}{C}$，平面平行于 $xOy$ 面；(4) $A=B=D=0$：$z=0$，即 $xOy$ 坐标面。",
            "(5) $A=D=0$：$By+Cz=0$，平面经过 $x$ 轴（同理 $B=D=0$ 经过 $y$ 轴，$C=D=0$ 经过 $z$ 轴）。"
          ],
          "exampleIds": [
            "e2-7-15"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 77 页"
        },
        {
          "id": "c2-7-31",
          "sectionId": "dut-7-3",
          "kind": "formula",
          "title": "平面的截距式方程",
          "brief": "x/a+y/b+z/c=1；a、b、c 分别是平面在三坐标轴上的截距。",
          "body": [
            "设平面与 $x$ 轴、$y$ 轴、$z$ 轴分别交于 $P(a,0,0)$、$Q(0,b,0)$、$R(0,0,c)$，其中 $a,b,c\\neq0$，把三点坐标代入一般方程可求出系数。",
            "$a$、$b$、$c$ 称为该平面的截距；截距式方程对不过原点且不平行坐标轴的平面都适用。"
          ],
          "formulas": [
            "\\frac{x}{a}+\\frac{y}{b}+\\frac{z}{c}=1"
          ],
          "exampleIds": [
            "e2-7-16"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 81 页"
        },
        {
          "id": "c2-7-32",
          "sectionId": "dut-7-3",
          "kind": "formula",
          "title": "两平面的夹角",
          "brief": "法向量所夹的锐角（或直角）即两平面的夹角。",
          "body": [
            "两个平面的法向量所夹的锐角（或直角）称为两平面的夹角。",
            "设平面 $\\Pi_1: A_1x+B_1y+C_1z+D_1=0$，$\\Pi_2: A_2x+B_2y+C_2z+D_2=0$，法向量 $\\boldsymbol{n}_1=(A_1,B_1,C_1)$、$\\boldsymbol{n}_2=(A_2,B_2,C_2)$，则夹角的余弦为"
          ],
          "formulas": [
            "\\cos\\theta=\\frac{|A_1A_2+B_1B_2+C_1C_2|}{\\sqrt{A_1^2+B_1^2+C_1^2}\\sqrt{A_2^2+B_2^2+C_2^2}}"
          ],
          "exampleIds": [
            "e2-7-17"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 83–84 页"
        },
        {
          "id": "c2-7-33",
          "sectionId": "dut-7-3",
          "kind": "theorem",
          "title": "两平面平行与垂直的条件",
          "brief": "垂直 ⇔ 法向量数量积为零；平行 ⇔ 法向量成比例。",
          "body": [
            "平面 $\\Pi_1$ 与 $\\Pi_2$ 互相垂直相当于 $\\boldsymbol{n}_1\\cdot\\boldsymbol{n}_2=0$，即 $A_1A_2+B_1B_2+C_1C_2=0$。",
            "平面 $\\Pi_1$ 与 $\\Pi_2$ 互相平行相当于 $\\frac{A_1}{A_2}=\\frac{B_1}{B_2}=\\frac{C_1}{C_2}$；当常数项也成比例，即 $\\frac{A_1}{A_2}=\\frac{B_1}{B_2}=\\frac{C_1}{C_2}=\\frac{D_1}{D_2}$ 时，两平面重合。"
          ],
          "exampleIds": [
            "e2-7-17"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 85 页"
        },
        {
          "id": "c2-7-34",
          "sectionId": "dut-7-3",
          "kind": "formula",
          "title": "点到平面的距离公式",
          "brief": "距离 = 点代入方程所得值的绝对值除以法向量的模；平行平面距离 = 常数项差的绝对值除以法向量的模。",
          "body": [
            "设 $P_0(x_0,y_0,z_0)$ 是平面 $Ax+By+Cz+D=0$ 外一点，在平面上任取一点 $P_1$，则 $P_0$ 到平面的距离就是 $\\vec{P_1P_0}$ 在法向量上投影的绝对值。",
            "两个平行平面 $Ax+By+Cz+D_1=0$ 与 $Ax+By+Cz+D_2=0$ 之间的距离为 $d=\\frac{|D_2-D_1|}{\\sqrt{A^2+B^2+C^2}}$。"
          ],
          "formulas": [
            "d=\\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}"
          ],
          "exampleIds": [
            "e2-7-18",
            "e2-7-19",
            "e2-7-20"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 88–89 页"
        }
      ],
      "examples": [
        {
          "id": "e2-7-13",
          "sectionId": "dut-7-3",
          "label": "例 1",
          "problem": "求过点 $(1,2,1)$ 且与 $\\boldsymbol{n}=(-1,2,3)$ 垂直的平面方程。",
          "solution": [
            "根据平面的法向量的概念，向量 $\\boldsymbol{n}=(-1,2,3)$ 即为所求平面的一个法向量。",
            "所以由平面的点法式方程可得 $-(x-1)+2(y-2)+3(z-1)=0$。",
            "即 $-x+2y+3z-6=0$ 或 $x-2y-3z+6=0$。"
          ],
          "answer": "$-x+2y+3z-6=0$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 73 页"
        },
        {
          "id": "e2-7-14",
          "sectionId": "dut-7-3",
          "label": "例 2",
          "problem": "求过点 $M_1(1,1,1)$、$M_2(2,3,1)$ 及 $M_3(-3,2,-4)$ 三点的平面的方程。",
          "solution": [
            "先求出平面的法向量。因为法向量 $\\boldsymbol{n}$ 与向量 $\\vec{M_1M_2}$、$\\vec{M_1M_3}$ 都垂直，而 $\\vec{M_1M_2}=(1,2,0)$，$\\vec{M_1M_3}=(-4,1,-5)$，所以可取它们的向量积：",
            "$\\boldsymbol{n}=\\vec{M_1M_2}\\times\\vec{M_1M_3}=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\ 1&2&0\\\\ -4&1&-5\\end{vmatrix}=(-10,5,9)$。",
            "根据平面的点法式方程，所求平面的方程为 $-10(x-1)+5(y-1)+9(z-1)=0$。",
            "即 $10x-5y-9z+4=0$。"
          ],
          "answer": "$10x-5y-9z+4=0$。",
          "editorNote": "课件原页在行列式第三行误印 $(-4,1,5)$，与上方已算出的 $\\vec{M_1M_3}=(-4,1,-5)$ 不符，且所得方程 $10x-5y+9z-4=0$ 不过题设三点；此处按正确向量 $(-4,1,-5)$ 计算，平面方程为 $10x-5y-9z+4=0$（三点均满足）。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 74 页"
        },
        {
          "id": "e2-7-15",
          "sectionId": "dut-7-3",
          "label": "例 3",
          "problem": "求通过 $y$ 轴和点 $(1,3,2)$ 的平面方程。",
          "solution": [
            "解法一：设所求平面的一般方程为 $Ax+By+Cz+D=0$，因为平面通过 $y$ 轴，所以 $B=D=0$，平面方程为 $Ax+Cz=0$。",
            "又因为平面过点 $(1,3,2)$，因此 $A+2C=0$，即 $A=-2C$。",
            "代回平面方程并除以 $C$（$C\\neq0$），便得到所求平面的方程为 $-2x+z=0$。",
            "解法二：因所求平面通过 $y$ 轴，故原点 $O(0,0,0)$ 在平面上，向量 $\\vec{OM}=(1,3,2)$ 在平面上；$y$ 轴的单位向量为 $\\boldsymbol{j}=(0,1,0)$。",
            "于是向量积 $\\vec{OM}\\times\\boldsymbol{j}=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\ 1&3&2\\\\ 0&1&0\\end{vmatrix}=(-2,0,1)$ 与平面垂直，即它是平面的一个法向量。",
            "根据平面的点法式方程，得到所求方程为 $-2x+z=0$。"
          ],
          "answer": "$-2x+z=0$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 78–79 页"
        },
        {
          "id": "e2-7-16",
          "sectionId": "dut-7-3",
          "label": "例 4",
          "problem": "设一平面与 $x$ 轴、$y$ 轴、$z$ 轴分别交于点 $P(a,0,0)$、$Q(0,b,0)$、$R(0,0,c)$（$a,b,c\\neq0$），求这个平面的方程。",
          "solution": [
            "设平面的一般方程为 $Ax+By+Cz+D=0$。",
            "分别将上述三点的坐标代入方程，得 $aA+D=0$，$bB+D=0$，$cC+D=0$，即 $A=-\\frac{D}{a}$，$B=-\\frac{D}{b}$，$C=-\\frac{D}{c}$。",
            "代入到一般方程中得 $-\\frac{D}{a}x-\\frac{D}{b}y-\\frac{D}{c}z+D=0$，即 $\\frac{x}{a}+\\frac{y}{b}+\\frac{z}{c}=1$。",
            "称为平面的截距式方程，$a$、$b$、$c$ 叫作该平面的截距。"
          ],
          "answer": "$\\frac{x}{a}+\\frac{y}{b}+\\frac{z}{c}=1$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 81 页"
        },
        {
          "id": "e2-7-17",
          "sectionId": "dut-7-3",
          "label": "例 5",
          "problem": "求两平面 $x-y+2z+1=0$ 和 $2x+y+z+3=0$ 的夹角。",
          "solution": [
            "两平面的法向量分别为 $\\boldsymbol{n}_1=(1,-1,2)$、$\\boldsymbol{n}_2=(2,1,1)$。",
            "由公式得 $\\cos\\theta=\\frac{|1\\times2+(-1)\\times1+2\\times1|}{\\sqrt{1^2+(-1)^2+2^2}\\times\\sqrt{2^2+1^2+1^2}}=\\frac{3}{\\sqrt{6}\\times\\sqrt{6}}=\\frac{1}{2}$。",
            "因此所求的夹角为 $\\theta=\\frac{\\pi}{3}$。"
          ],
          "answer": "$\\frac{\\pi}{3}$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 86 页"
        },
        {
          "id": "e2-7-18",
          "sectionId": "dut-7-3",
          "label": "例 6",
          "problem": "利用点到平面的距离公式计算点 $(2,1,0)$ 到平面 $3x+4y+5z=0$ 的距离。",
          "solution": [
            "$d=\\frac{|3\\times2+4\\times1+5\\times0|}{\\sqrt{3^2+4^2+5^2}}=\\frac{10}{\\sqrt{50}}=\\sqrt{2}$。"
          ],
          "answer": "$\\sqrt{2}$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 89 页"
        },
        {
          "id": "e2-7-19",
          "sectionId": "dut-7-3",
          "label": "例 1（提升训练营）",
          "problem": "一平面通过两点 $M_0(1,1,1)$、$M_1(0,1,-1)$，且垂直于平面 $x+y+z=0$，求该平面方程。",
          "solution": [
            "该平面垂直于平面 $x+y+z=0$，故其法向量 $\\boldsymbol{n}$ 与后者的法向量 $\\boldsymbol{n}_1=(1,1,1)$ 垂直；又因为该平面通过 $M_0$、$M_1$，故 $\\boldsymbol{n}$ 与 $\\vec{M_0M_1}=(-1,0,-2)$ 也垂直，所以",
            "$\\boldsymbol{n}=\\vec{M_0M_1}\\times\\boldsymbol{n}_1=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\ -1&0&-2\\\\ 1&1&1\\end{vmatrix}=(2,-1,-1)$。",
            "根据平面的点法式方程，所求的平面方程为 $2(x-1)-(y-1)-(z-1)=0$，即 $2x-y-z=0$。"
          ],
          "answer": "$2x-y-z=0$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 90 页"
        },
        {
          "id": "e2-7-20",
          "sectionId": "dut-7-3",
          "label": "例 2（提升训练营）",
          "problem": "求通过点 $(2,0,0)$ 和 $(0,0,1)$ 且与 $xOy$ 面的夹角为 $\\frac{\\pi}{3}$ 的平面的方程。",
          "solution": [
            "设平面的截距式方程为 $\\frac{x}{2}+\\frac{y}{b}+\\frac{z}{1}=1$，即此平面的法向量为 $(b,2,2b)$，又 $xOy$ 面的法向量为 $(0,0,1)$。",
            "由两平面的夹角公式得 $\\cos\\frac{\\pi}{3}=\\frac{|2b|}{\\sqrt{b^2+2^2+(2b)^2}\\times1}=\\frac{1}{2}$。",
            "解得 $b=\\pm\\frac{2}{\\sqrt{11}}$，故所求平面方程为 $x+\\sqrt{11}y+2z-2=0$ 或 $x-\\sqrt{11}y+2z-2=0$。"
          ],
          "answer": "$x\\pm\\sqrt{11}y+2z-2=0$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 91 页"
        }
      ]
    },
    {
      "id": "dut-7-4",
      "chapterId": "dut-ch7",
      "number": "7.4",
      "title": "直线的一般方程",
      "intro": "理解空间直线是两个平面交线的几何意义，掌握直线的一般方程。",
      "sources": [
        "高等数学（下）课件-第7章.pptx"
      ],
      "cards": [
        {
          "id": "c2-7-35",
          "sectionId": "dut-7-4",
          "kind": "definition",
          "title": "空间直线的一般方程",
          "brief": "两相交平面的交线；直线上的点同时满足两个平面方程。",
          "body": [
            "空间直线可看作两个平面的交线。设两相交平面 $\\Pi_1: A_1x+B_1y+C_1z+D_1=0$ 与 $\\Pi_2: A_2x+B_2y+C_2z+D_2=0$，则交线上任一点的坐标同时满足两个方程。",
            "不在直线上的点不可能同时在两个平面上，其坐标不满足方程组，因此方程组就是该空间直线的方程，称为直线的一般方程。"
          ],
          "formulas": [
            "\\begin{cases} A_1x+B_1y+C_1z+D_1=0 \\\\ A_2x+B_2y+C_2z+D_2=0 \\end{cases}"
          ],
          "exampleIds": [
            "e2-7-26"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 94 页"
        },
        {
          "id": "c2-7-36",
          "sectionId": "dut-7-4",
          "kind": "definition",
          "title": "直线的方向向量",
          "brief": "平行于直线的非零向量；一条直线有无穷多个互相平行的方向向量。",
          "body": [
            "过空间一点作平行于已知直线的直线是唯一的，因此知道直线上一点及与该直线平行的某一向量，直线的位置就完全确定。",
            "平行于直线的非零向量叫作直线的方向向量；一条直线的方向向量有无穷多个，它们互相平行。"
          ],
          "exampleIds": [
            "e2-7-21"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 96 页"
        },
        {
          "id": "c2-7-37",
          "sectionId": "dut-7-4",
          "kind": "formula",
          "title": "直线的对称式方程（点向式）",
          "brief": "(x−x₀)/m=(y−y₀)/n=(z−z₀)/p；分母为零理解为分子也为零。",
          "body": [
            "已知直线上一点 $M_0(x_0,y_0,z_0)$ 和方向向量 $\\boldsymbol{s}=(m,n,p)$，直线上任一点 $M(x,y,z)$ 满足 $\\vec{M_0M}\\parallel\\boldsymbol{s}$，即坐标成比例。",
            "方向数 $m,n,p$ 中有一个为零时，理解为相应的分子也为零；如 $m=0$ 时理解为 $x-x_0=0$ 与 $\\frac{y-y_0}{n}=\\frac{z-z_0}{p}$ 联立。",
            "方向向量的坐标叫作这直线的一组方向数，方向向量的方向余弦叫作直线的方向余弦。"
          ],
          "formulas": [
            "\\frac{x-x_0}{m}=\\frac{y-y_0}{n}=\\frac{z-z_0}{p}"
          ],
          "exampleIds": [
            "e2-7-21",
            "e2-7-22"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 97–98 页"
        },
        {
          "id": "c2-7-38",
          "sectionId": "dut-7-4",
          "kind": "formula",
          "title": "直线的参数方程",
          "brief": "令连等式等于 t，即得参数方程。",
          "body": [
            "设 $\\frac{x-x_0}{m}=\\frac{y-y_0}{n}=\\frac{z-z_0}{p}=t$，则得直线的参数方程。"
          ],
          "formulas": [
            "\\begin{cases} x=x_0+mt \\\\ y=y_0+nt \\\\ z=z_0+pt \\end{cases}"
          ],
          "exampleIds": [
            "e2-7-22"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 99 页"
        },
        {
          "id": "c2-7-39",
          "sectionId": "dut-7-4",
          "kind": "formula",
          "title": "两直线的夹角",
          "brief": "方向向量所夹的锐角（或直角）即两直线的夹角。",
          "body": [
            "两直线的方向向量所夹的锐角（或直角）叫作两直线的夹角。",
            "设直线 $L_1$、$L_2$ 的方向向量分别为 $\\boldsymbol{s}_1=(m_1,n_1,p_1)$、$\\boldsymbol{s}_2=(m_2,n_2,p_2)$，则夹角的余弦为"
          ],
          "formulas": [
            "\\cos\\varphi=\\frac{|m_1m_2+n_1n_2+p_1p_2|}{\\sqrt{m_1^2+n_1^2+p_1^2}\\sqrt{m_2^2+n_2^2+p_2^2}}"
          ],
          "exampleIds": [
            "e2-7-23"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 103 页"
        },
        {
          "id": "c2-7-40",
          "sectionId": "dut-7-4",
          "kind": "theorem",
          "title": "两直线垂直与平行的条件",
          "brief": "垂直 ⇔ s₁·s₂=0；平行或重合 ⇔ 方向向量成比例。",
          "body": [
            "两直线互相垂直相当于 $m_1m_2+n_1n_2+p_1p_2=0$。",
            "两直线互相平行或重合相当于 $\\frac{m_1}{m_2}=\\frac{n_1}{n_2}=\\frac{p_1}{p_2}$。"
          ],
          "exampleIds": [
            "e2-7-23"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 104 页"
        },
        {
          "id": "c2-7-41",
          "sectionId": "dut-7-4",
          "kind": "formula",
          "title": "直线与平面的夹角",
          "brief": "sinφ=|s·n|/(|s||n|)；垂直时 sinφ=1，平行时 sinφ=0。",
          "body": [
            "直线 $l$ 和它在平面 $\\Pi$ 上的投影直线所构成的角称为直线与平面的夹角，记为 $\\varphi$（$0\\leqslant\\varphi\\leqslant\\frac{\\pi}{2}$）；当直线与平面垂直时，规定 $\\varphi=\\frac{\\pi}{2}$。",
            "设直线的方向向量为 $\\boldsymbol{s}$、平面的法向量为 $\\boldsymbol{n}$，则 $\\varphi=\\left|\\frac{\\pi}{2}-(\\widehat{\\boldsymbol{s},\\boldsymbol{n}})\\right|$，因此 $\\sin\\varphi=|\\cos(\\widehat{\\boldsymbol{s},\\boldsymbol{n}})|$。",
            "当 $\\sin\\varphi=1$ 时直线与平面垂直；当 $\\sin\\varphi=0$ 时直线与平面平行或直线在平面内。"
          ],
          "formulas": [
            "\\sin\\varphi=\\frac{|\\boldsymbol{s}\\cdot\\boldsymbol{n}|}{|\\boldsymbol{s}||\\boldsymbol{n}|}"
          ],
          "exampleIds": [
            "e2-7-24"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 107–108 页"
        },
        {
          "id": "c2-7-42",
          "sectionId": "dut-7-4",
          "kind": "method",
          "title": "平面束方程",
          "brief": "过定直线的平面的全体；λ 取不同值得到束中不同的平面。",
          "body": [
            "通过定直线的平面的全体称为该直线的平面束，用平面束解题有时非常方便。",
            "设直线 $L: \\begin{cases} A_1x+B_1y+C_1z+D_1=0 \\\\ A_2x+B_2y+C_2z+D_2=0 \\end{cases}$，其中 $A_1,B_1,C_1$ 与 $A_2,B_2,C_2$ 不成比例，则过该直线的平面束方程为",
            "注意：该式不包括平面 $A_2x+B_2y+C_2z+D_2=0$ 本身，解题后需单独检验。"
          ],
          "formulas": [
            "A_1x+B_1y+C_1z+D_1+\\lambda(A_2x+B_2y+C_2z+D_2)=0"
          ],
          "exampleIds": [
            "e2-7-25",
            "e2-7-29"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 111 页"
        }
      ],
      "examples": [
        {
          "id": "e2-7-21",
          "sectionId": "dut-7-4",
          "label": "例 1",
          "problem": "求过点 $A(1,2,3)$ 和 $B(-2,1,5)$ 的直线方程。",
          "solution": [
            "向量 $\\vec{AB}=(-3,-1,2)$ 是所求直线的一个方向向量，因此所求直线的方程为",
            "$\\frac{x-1}{-3}=\\frac{y-2}{-1}=\\frac{z-3}{2}$。"
          ],
          "answer": "$\\frac{x-1}{-3}=\\frac{y-2}{-1}=\\frac{z-3}{2}$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 100 页"
        },
        {
          "id": "e2-7-22",
          "sectionId": "dut-7-4",
          "label": "例 2",
          "problem": "求过点 $A(1,-2,3)$ 且与平面 $2x-y+3z=2$ 垂直的直线的对称式方程和参数方程。",
          "solution": [
            "由于所求直线与平面 $2x-y+3z=2$ 垂直，故可取该平面的法向量作为直线的方向向量，即 $\\boldsymbol{s}=(2,-1,3)$。",
            "可得直线的对称式方程为 $\\frac{x-1}{2}=\\frac{y+2}{-1}=\\frac{z-3}{3}$。",
            "直线的参数方程为 $\\begin{cases} x=1+2t \\\\ y=-2-t \\\\ z=3+3t \\end{cases}$。"
          ],
          "answer": "对称式 $\\frac{x-1}{2}=\\frac{y+2}{-1}=\\frac{z-3}{3}$；参数式 $x=1+2t$，$y=-2-t$，$z=3+3t$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 101 页"
        },
        {
          "id": "e2-7-23",
          "sectionId": "dut-7-4",
          "label": "例 3",
          "problem": "求直线 $L_1:\\ \\frac{x-1}{1}=\\frac{y+2}{-1}=\\frac{z-3}{-4}$ 和直线 $L_2:\\ \\frac{x}{2}=\\frac{y-3}{1}=\\frac{z+2}{-2}$ 的夹角。",
          "solution": [
            "已知直线 $L_1$ 的方向向量 $\\boldsymbol{s}_1=(1,-1,-4)$，直线 $L_2$ 的方向向量 $\\boldsymbol{s}_2=(2,1,-2)$。",
            "则两直线的夹角余弦为 $\\cos\\varphi=\\frac{|1\\times2+(-1)\\times1+(-4)\\times(-2)|}{\\sqrt{1^2+(-1)^2+(-4)^2}\\times\\sqrt{2^2+1^2+(-2)^2}}=\\frac{9}{\\sqrt{18}\\times3}=\\frac{\\sqrt{2}}{2}$。",
            "故两直线的夹角为 $\\frac{\\pi}{4}$。"
          ],
          "answer": "$\\frac{\\pi}{4}$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 105 页"
        },
        {
          "id": "e2-7-24",
          "sectionId": "dut-7-4",
          "label": "例 4",
          "problem": "求直线 $\\frac{x-1}{2}=\\frac{y-3}{-1}=\\frac{z}{2}$ 与平面 $x+2y-3z+4=0$ 的夹角。",
          "solution": [
            "已知直线的方向向量为 $\\boldsymbol{s}=(2,-1,2)$，平面的法向量为 $\\boldsymbol{n}=(1,2,-3)$。",
            "$\\boldsymbol{s}\\cdot\\boldsymbol{n}=2\\times1+(-1)\\times2+2\\times(-3)=-6$。",
            "$|\\boldsymbol{s}|=\\sqrt{2^2+(-1)^2+2^2}=3$，$|\\boldsymbol{n}|=\\sqrt{1^2+2^2+(-3)^2}=\\sqrt{14}$。",
            "$\\sin\\varphi=\\frac{|\\boldsymbol{s}\\cdot\\boldsymbol{n}|}{|\\boldsymbol{s}||\\boldsymbol{n}|}=\\frac{6}{3\\times\\sqrt{14}}=\\frac{2}{\\sqrt{14}}$。",
            "因此夹角为 $\\varphi=\\arcsin\\frac{2}{\\sqrt{14}}$。"
          ],
          "answer": "$\\arcsin\\frac{2}{\\sqrt{14}}$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 109 页"
        },
        {
          "id": "e2-7-25",
          "sectionId": "dut-7-4",
          "label": "例 5",
          "problem": "一平面过直线 $L:\\ \\begin{cases} x+y-z=0 \\\\ x-y+z-2=0 \\end{cases}$ 和点 $(1,3,2)$，求该平面方程。",
          "solution": [
            "设过已知直线的平面束为 $x+y-z+\\lambda(x-y+z-2)=0$。",
            "把点 $(1,3,2)$ 代入平面束方程中，$1+3-2=2$，$1-3+2-2=-2$，得 $2+\\lambda(-2)=0$，解得 $\\lambda=1$。",
            "因此所求平面方程为 $(x+y-z)+(x-y+z-2)=0$，即 $x=1$。"
          ],
          "answer": "$x=1$。",
          "editorNote": "课件原页代入点 $(1,3,2)$ 时误写成 $1+3+2+\\lambda(1-3+2-2)=0$ 并解得 $\\lambda=3$，所得平面 $2x-y+z-3=0$ 不过题设点；正确代入为 $2-2\\lambda=0$，$\\lambda=1$，所求平面为 $x=1$（含直线 $L$ 且过该点）。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 111–112 页"
        },
        {
          "id": "e2-7-26",
          "sectionId": "dut-7-4",
          "label": "例 1（提升训练营）",
          "problem": "求与平面 $x-4z=3$ 和 $2x-y-5z=1$ 的交线平行且过点 $(2,3,-5)$ 的直线方程。",
          "solution": [
            "因为所求直线与两平面的交线平行，也就是直线的方向向量一定同时与两平面的法向量垂直，所以可以取",
            "$\\boldsymbol{s}=\\boldsymbol{n}_1\\times\\boldsymbol{n}_2=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\ 1&0&-4\\\\ 2&-1&-5\\end{vmatrix}=(-4,-3,-1)$。",
            "因此所求直线方程为 $\\frac{x-2}{4}=\\frac{y-3}{3}=\\frac{z+5}{1}$。"
          ],
          "answer": "$\\frac{x-2}{4}=\\frac{y-3}{3}=\\frac{z+5}{1}$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 113–114 页"
        },
        {
          "id": "e2-7-27",
          "sectionId": "dut-7-4",
          "label": "例 2（提升训练营）",
          "problem": "求过点 $M(-2,1,1)$ 且与直线 $\\frac{x-2}{3}=\\frac{y-3}{2}=\\frac{z-1}{-1}$ 垂直相交的直线方程。",
          "solution": [
            "先作一平面过点 $M$ 且垂直于已知直线，那么该平面的方程应为 $3(x+2)+2(y-1)-(z-1)=0$，即 $3x+2y-z+5=0$。",
            "再求已知直线与该平面的交点 $N$。已知直线的参数方程为 $x=2+3t$、$y=3+2t$、$z=1-t$。",
            "把参数方程代入平面方程中，求直线与平面的交点，解得 $3(2+3t)+2(3+2t)-(1-t)+5=16+14t=0$，即 $t=-\\frac{8}{7}$。",
            "交点 $N$ 的坐标为 $x=-\\frac{10}{7}$、$y=\\frac{5}{7}$、$z=\\frac{15}{7}$。",
            "取所求直线的方向向量为 $\\vec{MN}=\\left(\\frac{4}{7},-\\frac{2}{7},\\frac{8}{7}\\right)=\\frac{2}{7}(2,-1,4)$。",
            "故所求直线的方程为 $\\frac{x+2}{2}=\\frac{y-1}{-1}=\\frac{z-1}{4}$。"
          ],
          "answer": "$\\frac{x+2}{2}=\\frac{y-1}{-1}=\\frac{z-1}{4}$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 115–116 页"
        },
        {
          "id": "e2-7-28",
          "sectionId": "dut-7-4",
          "label": "例 3（提升训练营）",
          "problem": "一直线过点 $A(1,2,1)$，又与直线 $l_1:\\ \\frac{x}{2}=y=-z$ 相交，且垂直于直线 $l_2:\\ \\frac{x-1}{3}=\\frac{y}{2}=\\frac{z+1}{1}$，求该直线方程。",
          "solution": [
            "由题意知，过点 $A(1,2,1)$ 作与直线 $l_2$ 垂直的平面方程为 $3(x-1)+2(y-2)+(z-1)=0$，整理得 $3x+2y+z-8=0$。",
            "设 $\\frac{x}{2}=y=-z=t$，求得直线 $l_1$ 的参数方程为 $x=2t$、$y=t$、$z=-t$。",
            "将其代入 $3x+2y+z-8=0$，有 $7t-8=0$，得 $t=\\frac{8}{7}$。",
            "得交点为 $\\left(\\frac{16}{7},\\frac{8}{7},-\\frac{8}{7}\\right)$，故所求直线的方向向量为 $\\left(\\frac{16}{7}-1,\\frac{8}{7}-2,-\\frac{8}{7}-1\\right)=\\frac{3}{7}(3,-2,-5)$，即取 $(-3,2,5)$。",
            "由点向式方程得直线方程为 $\\frac{x-1}{-3}=\\frac{y-2}{2}=\\frac{z-1}{5}$。"
          ],
          "answer": "$\\frac{x-1}{-3}=\\frac{y-2}{2}=\\frac{z-1}{5}$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 117–118 页"
        },
        {
          "id": "e2-7-29",
          "sectionId": "dut-7-4",
          "label": "例 4（提升训练营）",
          "problem": "过直线 $L:\\ \\begin{cases} x+2y-z-5=0 \\\\ x-2y+z+2=0 \\end{cases}$ 作平面 $\\Pi$，使它垂直于平面 $\\Pi_1:\\ x+2y+z-2=0$，求平面 $\\Pi$ 的方程。",
          "solution": [
            "设过直线 $L$ 的平面束方程为 $(x+2y-z-5)+\\lambda(x-2y+z+2)=0$，即 $(1+\\lambda)x+(2-2\\lambda)y+(\\lambda-1)z-5+2\\lambda=0$。",
            "现要在上述平面束中找出一个平面 $\\Pi$，使它垂直于题设平面 $\\Pi_1$，故平面 $\\Pi$ 的法向量为 $\\boldsymbol{n}_{\\lambda}=(1+\\lambda,\\,2-2\\lambda,\\,\\lambda-1)$，垂直于平面 $\\Pi_1$ 的法向量 $\\boldsymbol{n}_1=(1,2,1)$，于是 $\\boldsymbol{n}_{\\lambda}\\cdot\\boldsymbol{n}_1=0$。",
            "即 $(1+\\lambda)+2(2-2\\lambda)+(\\lambda-1)=0$，解得 $\\lambda=2$。",
            "故平面 $\\Pi$ 的方程为 $3x-2y+z-1=0$。",
            "容易验证，平面 $x-2y+z+2=0$ 不是所求平面。"
          ],
          "answer": "$3x-2y+z-1=0$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 119–120 页"
        }
      ]
    },
    {
      "id": "dut-7-5",
      "chapterId": "dut-ch7",
      "number": "7.5",
      "title": "球面",
      "intro": "掌握球面标准方程与一般方程，会用配方法判断三元二次方程是否表示球面。",
      "sources": [
        "高等数学（下）课件-第7章.pptx"
      ],
      "cards": [
        {
          "id": "c2-7-43",
          "sectionId": "dut-7-5",
          "kind": "formula",
          "title": "球面的方程",
          "brief": "到定点距离为常数的点的轨迹；(x−x₀)²+(y−y₀)²+(z−z₀)²=R²。",
          "body": [
            "球面：到定点（球心）的距离等于定长（半径）的点的轨迹。设球心为 $M_0(x_0,y_0,z_0)$、半径为 $R$，球面上任一点 $M(x,y,z)$ 满足 $|\\vec{M_0M}|=R$。",
            "球心在坐标原点时，球面方程为 $x^2+y^2+z^2=R^2$。"
          ],
          "formulas": [
            "(x-x_0)^2+(y-y_0)^2+(z-z_0)^2=R^2"
          ],
          "exampleIds": [
            "e2-7-30"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 123 页"
        },
        {
          "id": "c2-7-44",
          "sectionId": "dut-7-5",
          "kind": "method",
          "title": "一般方程表示球面的条件",
          "brief": "缺 xy、yz、zx 项且平方项系数相同，配方后右边为正即表示球面。",
          "body": [
            "一般地，三元二次方程 $x^2+y^2+z^2+Dx+Ey+Fz+G=0$（缺 $xy,yz,zx$ 各项且平方项系数相同）配方可得",
            "当 $D^2+E^2+F^2-4G>0$ 时表示球面，球心为 $M_0\\left(-\\frac{D}{2},-\\frac{E}{2},-\\frac{F}{2}\\right)$，半径为 $R=\\frac{1}{2}\\sqrt{D^2+E^2+F^2-4G}$。"
          ],
          "formulas": [
            "\\left(x+\\frac{D}{2}\\right)^2+\\left(y+\\frac{E}{2}\\right)^2+\\left(z+\\frac{F}{2}\\right)^2=\\frac{1}{4}(D^2+E^2+F^2-4G)"
          ],
          "exampleIds": [
            "e2-7-31"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 124 页"
        },
        {
          "id": "c2-7-45",
          "sectionId": "dut-7-5",
          "kind": "definition",
          "title": "旋转曲面的定义",
          "brief": "平面曲线绕其平面上一条定直线旋转一周所成的曲面；母线、轴。",
          "body": [
            "一条平面曲线绕其平面上的一条定直线旋转一周所成的曲面叫作旋转曲面，该平面曲线叫作旋转曲面的母线，这条定直线叫作旋转曲面的轴。"
          ],
          "exampleIds": [
            "e2-7-32"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 126 页"
        },
        {
          "id": "c2-7-46",
          "sectionId": "dut-7-5",
          "kind": "formula",
          "title": "旋转曲面的方程",
          "brief": "曲线 f(y,z)=0 绕 z 轴：f(±√(x²+y²),z)=0；把 y 换成 ±√(x²+y²)。",
          "body": [
            "设 $yOz$ 面上曲线 $C: f(y,z)=0$ 绕 $z$ 轴旋转一周：曲面上任一点 $M(x,y,z)$ 与 $C$ 上对应点在同一条纬圆上，$z$ 不变，纬圆半径 $\\sqrt{x^2+y^2}$ 等于 $C$ 上点的 $|y|$。",
            "即把曲线方程中的 $y$ 改成 $\\pm\\sqrt{x^2+y^2}$，得旋转曲面方程；绕 $y$ 轴旋转则把 $z$ 改成 $\\pm\\sqrt{x^2+z^2}$。"
          ],
          "formulas": [
            "f(\\pm\\sqrt{x^2+y^2},\\,z)=0"
          ],
          "exampleIds": [
            "e2-7-32"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 127–128 页"
        },
        {
          "id": "c2-7-47",
          "sectionId": "dut-7-5",
          "kind": "definition",
          "title": "柱面的定义",
          "brief": "平行于定直线并沿定曲线移动的直线生成的曲面；准线与母线。",
          "body": [
            "平行于定直线并沿定曲线 $C$ 移动的直线所生成的曲面称为柱面，定曲线 $C$ 称为柱面的准线，动直线称为柱面的母线。"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 132 页"
        },
        {
          "id": "c2-7-48",
          "sectionId": "dut-7-5",
          "kind": "formula",
          "title": "母线平行于 z 轴的柱面方程",
          "brief": "方程只含 x、y（如 F(x,y)=0）即母线平行于 z 轴的柱面。",
          "body": [
            "设柱面母线平行于 $z$ 轴，准线为 $xOy$ 面上曲线 $C: F(x,y)=0$，柱面上任一点 $(x,y,z)$ 在 $xOy$ 面的垂足必在 $C$ 上，故柱面方程为 $F(x,y)=0$（方程中不含 $z$）。",
            "常见柱面：椭圆柱面 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$、双曲柱面 $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$、抛物柱面 $x^2=2py$。"
          ],
          "formulas": [
            "F(x,y)=0"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 133–134 页"
        },
        {
          "id": "c2-7-49",
          "sectionId": "dut-7-5",
          "kind": "definition",
          "title": "二次曲面总览",
          "brief": "三元二次方程表示的曲面；认识椭球面、椭圆锥面、抛物面与双曲面。",
          "body": [
            "三元二次方程所表示的曲面称为二次曲面，球面、圆锥面都是二次曲面。",
            "椭球面 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1$；$a,b,c$ 中有两个相等时为旋转椭球面，全相等时为球面。",
            "椭圆锥面 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=z^2$；椭圆抛物面 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=z$（$a=b$ 时为旋转抛物面）；单叶双曲面 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=1$；双叶双曲面 $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=1$。"
          ],
          "figure": {
            "src": "/figures/quadric.svg",
            "caption": "常见二次曲面的图形"
          },
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 136–141 页"
        },
        {
          "id": "c2-7-50",
          "sectionId": "dut-7-5",
          "kind": "definition",
          "title": "马鞍面（双曲抛物面）",
          "brief": "z=x²/a²−y²/b²；形状像马鞍。",
          "body": [
            "双曲抛物面 $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=z$；当 $a=b$ 时方程为 $x^2-y^2=z$（也写作 $z=x^2-y^2$）。",
            "由于双曲抛物面的形状与马鞍相似，因此也称双曲抛物面为马鞍面。"
          ],
          "formulas": [
            "z=\\frac{x^2}{a^2}-\\frac{y^2}{b^2}"
          ],
          "figure": {
            "src": "/figures/saddle.svg",
            "caption": "马鞍面 z=x²−y²"
          },
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 139 页"
        },
        {
          "id": "c2-7-51",
          "sectionId": "dut-7-5",
          "kind": "method",
          "title": "截痕法",
          "brief": "用平行于坐标面的平面截曲面，考察截痕形状以了解曲面全貌。",
          "body": [
            "截痕法：用平行于坐标面（包括坐标面）的平面与曲面相截，考察其交线（截痕）的形状，加以综合，从而了解曲面的全貌。",
            "例如椭球面 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1$：用 $z=h$（$|h|<c$）、$x=h$（$|h|<a$）、$y=h$（$|h|<b$）截得的截痕均为椭圆；当 $|h|=c$（或 $a,b$）时截痕退化为一点，当 $|h|>c$（或 $a,b$）时无截痕。",
            "椭圆抛物面 $z=\\frac{x^2}{a^2}+\\frac{y^2}{b^2}$：与 $z=0$ 相截得原点，与 $z=h\\ (h<0)$ 相截无图形（图形在 $xOy$ 面上方），与 $z=h\\ (h>0)$ 相截为椭圆，与 $x=h$ 或 $y=h$ 相截为抛物线。"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 151–152 页"
        }
      ],
      "examples": [
        {
          "id": "e2-7-30",
          "sectionId": "dut-7-5",
          "label": "例 1",
          "problem": "建立球心在点 $M_0(x_0,y_0,z_0)$、半径为 $R$ 的球面的方程。",
          "solution": [
            "设 $M(x,y,z)$ 是球面上的任一点，则有 $|\\vec{M_0M}|=R$。",
            "由于 $\\vec{M_0M}=(x-x_0,\\,y-y_0,\\,z-z_0)$，所以 $\\sqrt{(x-x_0)^2+(y-y_0)^2+(z-z_0)^2}=R$。",
            "即 $(x-x_0)^2+(y-y_0)^2+(z-z_0)^2=R^2$。",
            "这就是球面上任一点的坐标所满足的方程，而不在球面上的点不满足该方程；如果球心在坐标原点，则球面方程为 $x^2+y^2+z^2=R^2$。"
          ],
          "answer": "$(x-x_0)^2+(y-y_0)^2+(z-z_0)^2=R^2$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 123 页"
        },
        {
          "id": "e2-7-31",
          "sectionId": "dut-7-5",
          "label": "例 2",
          "problem": "方程 $x^2+y^2+z^2+2x-4y+8z+5=0$ 表示什么样的曲面？",
          "solution": [
            "原方程配方得 $(x+1)^2+(y-2)^2+(z+4)^2=4^2$。",
            "表示球心在点 $(-1,2,-4)$、半径为 $4$ 的球面。"
          ],
          "answer": "球心 $(-1,2,-4)$、半径为 $4$ 的球面。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 124 页"
        },
        {
          "id": "e2-7-32",
          "sectionId": "dut-7-5",
          "label": "例 3",
          "problem": "直线 $L$ 绕另一条与 $L$ 相交的定直线旋转一周，所得旋转曲面称为圆锥面；两直线的交点称为圆锥面的顶点，两直线的夹角 $\\alpha$（$0<\\alpha<\\frac{\\pi}{2}$）称为圆锥面的半顶角。试建立顶点在坐标原点、旋转轴为 $z$ 轴、半顶角为 $\\alpha$ 的圆锥面的方程。",
          "solution": [
            "在 $yOz$ 坐标面上，直线 $L$ 的方程为 $z=y\\cot\\alpha$。",
            "此时直线 $L$ 可作为圆锥面的母线，将其绕 $z$ 轴旋转一周所得旋转曲面的方程为 $z=\\pm\\sqrt{x^2+y^2}\\cot\\alpha$。",
            "故所求圆锥面的方程为 $z^2=a^2(x^2+y^2)$，其中 $a=\\cot\\alpha$。"
          ],
          "answer": "$z^2=(x^2+y^2)\\cot^2\\alpha$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 129–130 页"
        }
      ]
    },
    {
      "id": "dut-7-6",
      "chapterId": "dut-ch7",
      "number": "7.6",
      "title": "空间曲线方程",
      "intro": "掌握空间曲线的一般方程与参数方程，认识螺旋线。",
      "sources": [
        "高等数学（下）课件-第7章.pptx"
      ],
      "cards": [
        {
          "id": "c2-7-52",
          "sectionId": "dut-7-6",
          "kind": "definition",
          "title": "空间曲线的一般方程",
          "brief": "两曲面的交线；方程组表示曲线。",
          "body": [
            "任一空间曲线可以看成两个空间曲面的交线。设两相交曲面的方程分别为 $F(x,y,z)=0$ 与 $G(x,y,z)=0$，则曲线 $C$ 可用方程组表示，称为空间曲线的一般方程。"
          ],
          "formulas": [
            "\\begin{cases} F(x,y,z)=0 \\\\ G(x,y,z)=0 \\end{cases}"
          ],
          "exampleIds": [
            "e2-7-33",
            "e2-7-34"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 144 页"
        },
        {
          "id": "c2-7-53",
          "sectionId": "dut-7-6",
          "kind": "definition",
          "title": "空间曲线的参数方程与螺旋线",
          "brief": "x=x(t)、y=y(t)、z=z(t)；螺旋线 x=acosωt、y=asinωt、z=vt。",
          "body": [
            "将曲线上动点的坐标分别表示为参数 $t$ 的函数：当 $t$ 取某值时确定曲线上一点，$t$ 变化时动点的轨迹就是曲线。",
            "螺旋线：点 $M$ 在圆柱面 $x^2+y^2=a^2$ 上以角速度 $\\omega$ 绕 $z$ 轴旋转，同时以线速度 $v$ 沿平行于 $z$ 轴的正方向上升，取时间 $t$ 为参数，设 $t=0$ 时动点位于 $A(a,0,0)$。",
            "令 $\\theta=\\omega t$、$b=\\frac{v}{\\omega}$，参数方程也可写成 $x=a\\cos\\theta$、$y=a\\sin\\theta$、$z=b\\theta$；点转过 $2\\pi$ 时上升的高度 $2\\pi b$ 称为螺距。"
          ],
          "formulas": [
            "\\begin{cases} x=a\\cos\\omega t \\\\ y=a\\sin\\omega t \\\\ z=vt \\end{cases}"
          ],
          "exampleIds": [
            "e2-7-35",
            "e2-7-38"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 147–150 页"
        },
        {
          "id": "c2-7-54",
          "sectionId": "dut-7-6",
          "kind": "method",
          "title": "曲线在坐标面上的投影",
          "brief": "消去 z 得投影柱面，与 z=0 联立即得投影曲线。",
          "body": [
            "以空间曲线 $\\Gamma$ 为准线、母线平行于 $z$ 轴的柱面称为 $\\Gamma$ 关于 $xOy$ 面的投影柱面；投影柱面与 $xOy$ 面的交线称为 $\\Gamma$ 在 $xOy$ 面上的投影曲线。",
            "设 $\\Gamma$ 的一般方程，从方程组中消去变量 $z$ 得 $H(x,y)=0$，该方程即投影柱面（母线平行于 $z$ 轴），投影曲线为 $\\begin{cases} H(x,y)=0 \\\\ z=0 \\end{cases}$。",
            "同理可求在 $yOz$ 面（消 $x$，与 $x=0$ 联立）、$zOx$ 面（消 $y$，与 $y=0$ 联立）上的投影曲线。"
          ],
          "exampleIds": [
            "e2-7-36",
            "e2-7-37"
          ],
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 154–155 页"
        }
      ],
      "examples": [
        {
          "id": "e2-7-33",
          "sectionId": "dut-7-6",
          "label": "例 1",
          "problem": "方程组 $\\begin{cases} x^2+y^2=9 \\\\ x+2y+3z=6 \\end{cases}$ 表示怎样的曲线？",
          "solution": [
            "方程组中第一个方程表示母线平行于 $z$ 轴的圆柱面，其中准线是 $xOy$ 面上的圆，圆心在原点 $O$，半径为 $3$。",
            "方程组中第二个方程表示一个平面。",
            "方程组表示平面与圆柱面的交线。"
          ],
          "answer": "平面 $x+2y+3z=6$ 与圆柱面 $x^2+y^2=9$ 的交线。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 145 页"
        },
        {
          "id": "e2-7-34",
          "sectionId": "dut-7-6",
          "label": "例 2",
          "problem": "方程组 $\\begin{cases} z=\\sqrt{4-x^2-y^2} \\\\ (x-1)^2+y^2=1 \\end{cases}$ 表示怎样的曲线？",
          "solution": [
            "方程 $z=\\sqrt{4-x^2-y^2}$ 表示球心在原点、半径为 $2$ 的上半球面。",
            "方程 $(x-1)^2+y^2=1$ 表示母线平行于 $z$ 轴、准线是 $xOy$ 面上圆周的柱面。",
            "方程组表示这两个曲面的交线。"
          ],
          "answer": "上半球面与圆柱面的交线。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 146 页"
        },
        {
          "id": "e2-7-35",
          "sectionId": "dut-7-6",
          "label": "例 3",
          "problem": "如果空间一点 $M$ 在圆柱面 $x^2+y^2=a^2$ 上以角速度 $\\omega$ 绕 $z$ 轴旋转，同时又以线速度 $v$ 沿平行于 $z$ 轴的正方向上升（其中 $\\omega$、$v$ 都是常数），那么点 $M$ 构成的图形叫作螺旋线，试建立其参数方程。",
          "solution": [
            "取时间 $t$ 为参数。设当 $t=0$ 时，动点位于 $x$ 轴上的一点 $A(a,0,0)$ 处，经过时间 $t$，动点从点 $A$ 运动到点 $M(x,y,z)$。",
            "$M$ 在 $xOy$ 面的投影为 $N(x,y,0)$，由题意可知 $\\begin{cases} x=a\\cos\\omega t \\\\ y=a\\sin\\omega t \\\\ z=vt \\end{cases}$。",
            "螺旋线的参数方程还可以写成 $\\begin{cases} x=a\\cos\\theta \\\\ y=a\\sin\\theta \\\\ z=b\\theta \\end{cases}$（$\\theta=\\omega t$，$b=\\frac{v}{\\omega}$）。",
            "螺旋线具有重要性质：上升的高度与转过的角度成正比，当点转过 $2\\pi$ 时上升的高度 $2\\pi b$ 叫作螺距。"
          ],
          "answer": "$x=a\\cos\\omega t$，$y=a\\sin\\omega t$，$z=vt$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 148–150 页"
        },
        {
          "id": "e2-7-36",
          "sectionId": "dut-7-6",
          "label": "例 4",
          "problem": "求曲线 $\\Gamma:\\ \\begin{cases} x^2+y^2+z^2=1 \\\\ x^2=z \\end{cases}$ 分别在三个坐标面上的投影曲线。",
          "solution": [
            "从方程组中消去 $z$，得 $x^2+y^2+x^4=1$。",
            "所以曲线 $\\Gamma$ 在 $xOy$ 坐标面的投影曲线为 $\\begin{cases} x^2+y^2+x^4=1 \\\\ z=0 \\end{cases}$。",
            "曲线 $\\Gamma$ 在 $yOz$ 坐标面的投影曲线为 $\\begin{cases} y^2+z+z^2=1 \\\\ x=0 \\end{cases}$。",
            "曲线 $\\Gamma$ 在 $zOx$ 坐标面的投影曲线为 $\\begin{cases} x^2=z \\\\ y=0 \\end{cases}$（$0\\leqslant z\\leqslant\\frac{\\sqrt{5}-1}{2}$）。"
          ],
          "answer": "$xOy$：$\\begin{cases} x^2+y^2+x^4=1 \\\\ z=0 \\end{cases}$；$yOz$：$\\begin{cases} y^2+z+z^2=1 \\\\ x=0 \\end{cases}$；$zOx$：$\\begin{cases} x^2=z \\\\ y=0 \\end{cases}$（$0\\leqslant z\\leqslant\\frac{\\sqrt{5}-1}{2}$）。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 156 页"
        },
        {
          "id": "e2-7-37",
          "sectionId": "dut-7-6",
          "label": "例 5",
          "problem": "求由两个椭圆抛物面 $z=x^2+2y^2$ 和 $z=12-2x^2-y^2$ 所围成的空间立体在 $xOy$ 面上的投影。",
          "solution": [
            "两曲面的交线为 $\\Gamma:\\ \\begin{cases} z=x^2+2y^2 \\\\ z=12-2x^2-y^2 \\end{cases}$。",
            "方程组消去 $z$，得到 $x^2+2y^2=12-2x^2-y^2$，即 $x^2+y^2=4$。",
            "这是一个母线平行于 $z$ 轴的圆柱面，恰好是交线 $\\Gamma$ 关于 $xOy$ 面的投影柱面，因此交线在 $xOy$ 面上的投影曲线为 $\\begin{cases} x^2+y^2=4 \\\\ z=0 \\end{cases}$。",
            "这是 $xOy$ 面上的一个圆，于是整个立体在 $xOy$ 面上的投影就是该圆在 $xOy$ 面上所围成的部分，即 $x^2+y^2\\leqslant4$。"
          ],
          "answer": "$x^2+y^2\\leqslant4$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 157 页"
        },
        {
          "id": "e2-7-38",
          "sectionId": "dut-7-6",
          "label": "例（提升训练营）",
          "problem": "将下列曲线的一般方程化为参数方程：(1) $\\begin{cases} x^2+y^2+z^2=9 \\\\ y=x \\end{cases}$；(2) $\\begin{cases} (x-1)^2+y^2+(z+1)^2=4 \\\\ z=0 \\end{cases}$。",
          "solution": [
            "(1) 由 $y=x$ 和 $2x^2+z^2=9$，取 $x=y=\\frac{3}{\\sqrt{2}}\\cos t$，$z=3\\sin t$，从而得到曲线的参数方程为 $\\begin{cases} x=\\frac{3}{\\sqrt{2}}\\cos t \\\\ y=\\frac{3}{\\sqrt{2}}\\cos t \\\\ z=3\\sin t \\end{cases}$（$0\\leqslant t\\leqslant2\\pi$）。",
            "(2) 由 $z=0$ 和 $(x-1)^2+y^2=3$，取 $x=1+\\sqrt{3}\\cos t$，$y=\\sqrt{3}\\sin t$，从而得到曲线的参数方程为 $\\begin{cases} x=1+\\sqrt{3}\\cos t \\\\ y=\\sqrt{3}\\sin t \\\\ z=0 \\end{cases}$（$0\\leqslant t\\leqslant2\\pi$）。"
          ],
          "answer": "(1) $x=y=\\frac{3}{\\sqrt{2}}\\cos t$，$z=3\\sin t$；(2) $x=1+\\sqrt{3}\\cos t$，$y=\\sqrt{3}\\sin t$，$z=0$。",
          "source": "高等数学（下）课件-第7章.pptx",
          "pages": "第 158–159 页"
        }
      ]
    }
  ]
}
