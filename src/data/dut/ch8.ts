import type { CourseChapter } from '../types'

export const ch8: CourseChapter = {
  "id": "dut-ch8",
  "number": 8,
  "title": "多元函数微分学",
  "subtitle": "在平面点集与二元函数极限、连续的基础上建立偏导数、高阶偏导数与全微分及其应用，并进一步研究复合函数与隐函数求导、方向导数与梯度、多元函数的极值和微分学的几何应用",
  "sections": [
    {
      "id": "dut-8-1",
      "chapterId": "dut-ch8",
      "number": "8.1",
      "title": "平面上的集合",
      "intro": "引入二维空间 R² 与平面点集的概念，借助邻域描述点与点集之间的关系（内点、外点、边界点、聚点、孤立点），并定义开集、闭集、连通集、区域、闭区域、有界集与无界集。",
      "sources": [
        "高等数学（下）课件-第8章.pptx"
      ],
      "cards": [
        {
          "id": "c2-8-01",
          "sectionId": "dut-8-1",
          "kind": "definition",
          "title": "二维空间与平面点集",
          "brief": "坐标平面（有序实数对全体）R×R 称为二维空间 R²；坐标平面上具有某种性质 P 的点的集合称为平面点集。",
          "body": [
            "设 $xOy$ 面上所有点组成的集合（有序实数对全体），即 $R\\times R=\\{(x,y)\\mid x,y\\in R\\}$ 表示坐标平面，称为二维空间，记作 $R^2$。",
            "坐标平面上具有某种性质 $P$ 的点的集合，称为平面点集，记作 $E=\\{(x,y)\\mid (x,y)\\text{ 具有性质 }P\\}$。例如，平面上以原点 $O$ 为中心、$r$ 为半径的圆内所有点的集合可表示为 $E=\\{(x,y)\\mid x^2+y^2<r^2\\}$。"
          ],
          "formulas": [
            "R^2=R\\times R=\\{(x,y)\\mid x,y\\in R\\}",
            "E=\\{(x,y)\\mid x^2+y^2<r^2\\}"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 5 页"
        },
        {
          "id": "c2-8-02",
          "sectionId": "dut-8-1",
          "kind": "definition",
          "title": "邻域与去心邻域",
          "brief": "与点 P₀ 的距离小于 δ 的点的全体称为 P₀ 的 δ 邻域 U(P₀,δ)；去掉点 P₀ 本身后称为去心邻域 Ů(P₀,δ)。",
          "body": [
            "设 $xOy$ 面上有一点 $P_0(x_0,y_0)$，$\\delta$ 是某一正数，与点 $P_0$ 的距离小于 $\\delta$ 的点 $P(x,y)$ 的全体，称为点 $P_0$ 的 $\\delta$ 邻域，记作 $U(P_0,\\delta)$。",
            "点 $P_0$ 的去心 $\\delta$ 邻域记作 $\\mathring{U}(P_0,\\delta)$。在几何上，$U(P_0,\\delta)$ 表示平面上以点 $P_0$ 为中心、$\\delta$ 为半径的圆内部所有点的集合。",
            "若不强调邻域的半径 $\\delta$，则用 $U(P_0)$ 表示点 $P_0$ 的某个邻域，$\\mathring{U}(P_0)$ 表示点 $P_0$ 的去心邻域。下面利用邻域来描述点和点集之间的关系。"
          ],
          "formulas": [
            "U(P_0,\\delta)=\\{P\\mid |P_0P|<\\delta\\}=\\{(x,y)\\mid \\sqrt{(x-x_0)^2+(y-y_0)^2}<\\delta\\}",
            "\\mathring{U}(P_0,\\delta)=\\{(x,y)\\mid 0<\\sqrt{(x-x_0)^2+(y-y_0)^2}<\\delta\\}"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 6–7 页"
        },
        {
          "id": "c2-8-03",
          "sectionId": "dut-8-1",
          "kind": "definition",
          "title": "内点、外点、边界点",
          "brief": "存在邻域含于 E 的点为内点；存在邻域与 E 无公共点的点为外点；任一邻域既含 E 的点又含不属于 E 的点的为边界点。",
          "body": [
            "对任意一个点 $P\\in R^2$ 和任意一个点集 $E\\subset R^2$，它们之间的关系有以下几种（如图 8-1）：",
            "(1) 内点：如果存在点 $P$ 的某个邻域 $U(P)$ 使得 $U(P)\\subset E$，则称 $P$ 为 $E$ 的内点（如图 8-1 中的点 $P_1$）；",
            "(2) 外点：如果存在点 $P$ 的某个邻域 $U(P)$，使得 $U(P)\\cap E=\\varnothing$，则称 $P$ 为 $E$ 的外点（如图 8-1 中的点 $P_2$）；",
            "(3) 边界点：如果点 $P$ 的任一邻域 $U(P)$，既含有属于 $E$ 的点，也含有不属于 $E$ 的点，则称 $P$ 为 $E$ 的边界点（如图 8-1 中的点 $P_3$）。"
          ],
          "formulas": [
            "U(P)\\subset E",
            "U(P)\\cap E=\\varnothing"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 8–9 页"
        },
        {
          "id": "c2-8-04",
          "sectionId": "dut-8-1",
          "kind": "definition",
          "title": "聚点与孤立点",
          "brief": "对任意 δ>0，去心邻域 Ů(P,δ) 总含有 E 中的点，则 P 为 E 的聚点；存在邻域与 E 只有点 P 这一个交点，则 P 为孤立点。",
          "body": [
            "(4) 聚点：如果对任意给定的 $\\delta>0$，点 $P$ 的去心邻域 $\\mathring{U}(P,\\delta)$ 总有 $E$ 中的点，则称 $P$ 为 $E$ 的聚点；",
            "(5) 孤立点：如果存在点 $P$ 的某个邻域 $U(P)$，使得 $U(P)$ 与 $E$ 只有点 $P$ 这一个交点，则称 $P$ 为 $E$ 的孤立点。"
          ],
          "formulas": [
            "\\mathring{U}(P,\\delta)\\cap E\\neq\\varnothing\\quad(\\forall\\delta>0)"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 9 页"
        },
        {
          "id": "c2-8-05",
          "sectionId": "dut-8-1",
          "kind": "method",
          "title": "点与点集关系的注意事项",
          "brief": "E 的内点必属于 E，外点必不属于 E；边界点与聚点可能属于也可能不属于 E。边界点的全体称为 E 的边界，记作 ∂E。",
          "body": [
            "(1) $E$ 的内点必属于 $E$；",
            "(2) $E$ 的外点必不属于 $E$；",
            "(3) $E$ 的边界点可能属于 $E$ 也可能不属于 $E$，边界点的全体称为 $E$ 的边界，记作 $\\partial E$；",
            "(4) $E$ 的聚点本身可以属于 $E$，也可以不属于 $E$。"
          ],
          "formulas": [
            "\\partial E=\\{P\\mid P\\text{ 为 }E\\text{ 的边界点}\\}"
          ],
          "exampleIds": [
            "e2-8-01"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 10 页"
        },
        {
          "id": "c2-8-06",
          "sectionId": "dut-8-1",
          "kind": "definition",
          "title": "开集与闭集",
          "brief": "点集 E 的点都是 E 的内点，则称 E 为开集；点集 E 的边界 ∂E⊂E，则称 E 为闭集。",
          "body": [
            "开集：点集 $E$ 的点都是 $E$ 的内点，则称 $E$ 为开集。",
            "闭集：点集 $E$ 的边界 $\\partial E\\subset E$，则称 $E$ 为闭集。",
            "例如，集合 $E=\\{(x,y)\\mid 1<x^2+y^2<2\\}$ 是开集；集合 $E=\\{(x,y)\\mid 1\\le x^2+y^2\\le 2\\}$ 是闭集；集合 $E=\\{(x,y)\\mid 1<x^2+y^2\\le 2\\}$ 既不是开集也不是闭集。"
          ],
          "formulas": [
            "\\partial E\\subset E"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 12 页"
        },
        {
          "id": "c2-8-07",
          "sectionId": "dut-8-1",
          "kind": "definition",
          "title": "连通集、区域与闭区域",
          "brief": "E 内任何两点都可用折线联结且折线上的点都属于 E，则称 E 为连通集；连通的开集称为区域（开区域）；开区域连同其边界称为闭区域。",
          "body": [
            "连通集：点集 $E$ 内任何两点，都可以用折线联结起来，且该折线上的点都属于 $E$，则称 $E$ 为连通集。",
            "区域（或开区域）：连通的开集称为区域或开区域。",
            "闭区域：开区域连同其边界一起所构成的点集称为闭区域。",
            "例如，集合 $E=\\{(x,y)\\mid 1<x^2+y^2<2\\}$ 是开区域；集合 $E=\\{(x,y)\\mid 1\\le x^2+y^2\\le 2\\}$ 是闭区域。"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 13 页"
        },
        {
          "id": "c2-8-08",
          "sectionId": "dut-8-1",
          "kind": "definition",
          "title": "有界集与无界集",
          "brief": "若存在某一正数 r 使 E⊂U(O,r)（O 为坐标原点），则称 E 为有界集；否则称为无界集。",
          "body": [
            "有界集：对于平面点集 $E$，如果存在某一正数 $r$，使得 $E\\subset U(O,r)$，其中 $O$ 为坐标原点，则称 $E$ 为有界集。",
            "无界集：一个集合如果不是有界集，就称这个集合为无界集。",
            "例如，$E=\\{(x,y)\\mid 1\\le x^2+y^2\\le 2\\}$ 是有界闭区域（如图 8-3）；$E=\\{(x,y)\\mid x+y>0\\}$ 是无界开区域（如图 8-4）。"
          ],
          "formulas": [
            "E\\subset U(O,r)"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 14 页"
        },
        {
          "id": "c2-8-09",
          "sectionId": "dut-8-1",
          "kind": "definition",
          "title": "二元函数的定义",
          "brief": "设 D 为非空点集，若 (x,y)∈D 按对应法则 f 总有唯一确定的实数 z 与之对应，则称 z=f(x,y) 是定义在 D 上的二元函数。",
          "body": [
            "在实际问题中经常遇到多变量问题：圆柱体的体积 $V=\\pi r^2h$，当 $r$ 和 $h$ 在集合 $\\{(r,h)\\mid r>0,h>0\\}$ 内取定一对值时，体积 $V$ 就随之确定；一定量的理想气体 $P=\\frac{RT}{V}$（$R$ 为常数），当 $V$ 和 $T$ 在集合 $\\{(V,T)\\mid V>0,T>T_0\\}$ 内取定一对值时，压强 $P$ 就随之确定。",
            "定义 1 设有三个变量 $x$、$y$、$z$，$D$ 为平面上一个非空点集，如果 $(x,y)$ 在 $D$ 中任取一点时，按照某种对应法则 $f$，总有唯一确定的实数 $z$ 与之对应，则称 $z$ 是 $x$ 和 $y$ 的函数，或称 $f$ 是定义在 $D$ 上的二元函数，记为 $z=f(x,y)$。",
            "点集 $D$ 称为该二元函数的定义域，$x$ 和 $y$ 称为自变量，$z$ 称为因变量，函数值的集合 $\\{z\\mid z=f(x,y),(x,y)\\in D\\}$ 称为二元函数的值域，记作 $f(D)$。"
          ],
          "formulas": [
            "z=f(x,y)",
            "V=\\pi r^2h",
            "P=\\frac{RT}{V}"
          ],
          "exampleIds": [
            "e2-8-02",
            "e2-8-03",
            "e2-8-04",
            "e2-8-05",
            "e2-8-06"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 16–18 页"
        },
        {
          "id": "c2-8-10",
          "sectionId": "dut-8-1",
          "kind": "method",
          "title": "二元函数定义域的约定",
          "brief": "对于用代数式表示的二元函数 z=f(x,y)，其定义域是使该式子有意义的自变量 x、y 的取值范围所确定的点的集合。",
          "body": [
            "和一元函数类似，二元函数的定义域通常可以约定。对于用代数式表示的二元函数 $z=f(x,y)$，其定义域是使该式子有意义的自变量 $x$ 和 $y$ 的取值范围所确定的点的集合。",
            "例如，函数 $z=\\ln(x+y)$ 的定义域为 $\\{(x,y)\\mid x+y>0\\}$（如图 8-5），是无界开区域；函数 $z=\\arcsin(x^2+y^2)$ 的定义域为 $\\{(x,y)\\mid x^2+y^2\\le 1\\}$（如图 8-6），是有界闭区域。"
          ],
          "formulas": [
            "z=\\ln(x+y):\\ D=\\{(x,y)\\mid x+y>0\\}",
            "z=\\arcsin(x^2+y^2):\\ D=\\{(x,y)\\mid x^2+y^2\\le 1\\}"
          ],
          "exampleIds": [
            "e2-8-02",
            "e2-8-03"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 18–19 页"
        },
        {
          "id": "c2-8-11",
          "sectionId": "dut-8-1",
          "kind": "definition",
          "title": "二元函数的图形与多元函数",
          "brief": "点集 {(x,y,z)|z=f(x,y),(x,y)∈D} 称为二元函数的图形，它是一张曲面；n≥2 时的 n 元函数统称为多元函数。",
          "body": [
            "设函数 $z=f(x,y)$ 的定义域为 $D$，对于任意取定的 $P(x,y)\\in D$，对应的函数值为 $z=f(x,y)$，以 $x$ 为横坐标、$y$ 为纵坐标、$z=f(x,y)$ 为竖坐标在空间就确定一点 $M=(x,y,z)$。当 $(x,y)$ 取遍 $D$ 上一切点时，得到一个空间点集 $\\{(x,y,z)\\mid z=f(x,y),(x,y)\\in D\\}$，这个点集称为二元函数的图形。二元函数的图形是一张曲面。",
            "例如，二元函数 $z=\\sqrt{1-x^2-y^2}$，其图形为中心在原点的上半球面（如图 8-7）。",
            "类似地，可定义三元及三元以上函数。当 $n\\ge 2$ 时，$n$ 元函数统称为多元函数。"
          ],
          "formulas": [
            "\\{(x,y,z)\\mid z=f(x,y),(x,y)\\in D\\}"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 20–21 页"
        },
        {
          "id": "c2-8-12",
          "sectionId": "dut-8-1",
          "kind": "definition",
          "title": "二重极限的定义",
          "brief": "对任意 ε>0，总存在 δ>0，当 0<|PP₀|<δ 时恒有 |f(x,y)−A|<ε，则称 A 为 f 当 (x,y)→(x₀,y₀) 时的极限。",
          "body": [
            "与一元函数类似，二元函数的极限就是研究当自变量 $(x,y)\\to(x_0,y_0)$，即 $P(x,y)\\to P_0(x_0,y_0)$ 时，函数 $z=f(x,y)$ 的变化趋势。如果点 $P(x,y)$ 无限接近于 $P_0(x_0,y_0)$ 时，对应的函数值 $f(x,y)$ 无限接近于一个确定的常数 $A$，则称 $A$ 为函数 $f(x,y)$ 当 $P(x,y)\\to P_0(x_0,y_0)$ 时的极限。",
            "定义 2 设二元函数 $z=f(x,y)$ 的定义域为 $D$，在点 $P_0(x_0,y_0)$ 的某个去心邻域 $\\mathring{U}(P_0)$ 内有定义。若存在常数 $A$，对任意 $\\varepsilon>0$，总存在 $\\delta>0$，使得当 $0<\\sqrt{(x-x_0)^2+(y-y_0)^2}<\\delta$ 时，恒有 $|f(x,y)-A|<\\varepsilon$ 成立，则称常数 $A$ 为函数 $f(x,y)$ 当 $(x,y)\\to(x_0,y_0)$ 时的极限。",
            "为了区别于一元函数的极限，我们把二元函数的极限叫做二重极限。以上关于二元函数的极限概念，可以相应地推广到多元函数上去。"
          ],
          "formulas": [
            "\\lim_{(x,y)\\to(x_0,y_0)}f(x,y)=A",
            "\\lim_{P\\to P_0}f(P)=A"
          ],
          "exampleIds": [
            "e2-8-08",
            "e2-8-09"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 26–28 页"
        },
        {
          "id": "c2-8-13",
          "sectionId": "dut-8-1",
          "kind": "method",
          "title": "极限存在的方式要求与判定不存在的方法",
          "brief": "P 以任何方式趋近 P₀ 时 f 都以 A 为极限才能断定极限存在；沿特殊路径趋近时趋于某常数不能断定极限存在；以不同方式趋近时函数值趋于不同值则可判定极限不存在。",
          "body": [
            "所谓二元函数极限存在，是指点 $P(x,y)$ 以任何方式趋近于点 $P_0(x_0,y_0)$ 时，$f(x,y)$ 都以常数 $A$ 为极限。",
            "因此，如果点 $P(x,y)$ 以某种特殊方式趋近于点 $P_0(x_0,y_0)$，例如沿着一条特定的直线或定曲线趋于点 $P_0(x_0,y_0)$，即使 $f(x,y)$ 无限接近于某一常数，我们也不能断定函数的极限存在。",
            "但是，当点 $P(x,y)$ 以不同方式趋近于点 $P_0(x_0,y_0)$ 时，函数值趋于不同的值，那么就可以判定该函数当 $P(x,y)\\to P_0(x_0,y_0)$ 时极限不存在。"
          ],
          "exampleIds": [
            "e2-8-07",
            "e2-8-10"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 28 页"
        },
        {
          "id": "c2-8-14",
          "sectionId": "dut-8-1",
          "kind": "theorem",
          "title": "二元函数极限的性质",
          "brief": "二元函数极限具有一元函数极限的唯一性、局部有界性、局部保号性、夹逼准则以及极限的四则运算法则等性质。",
          "body": [
            "由于二元函数极限与一元函数极限的定义在形式上相似，因此二元函数极限具有一元函数极限的某些性质，如一元函数极限的唯一性、局部有界性、局部保号性、夹逼准则以及极限的四则运算法则等。"
          ],
          "exampleIds": [
            "e2-8-08",
            "e2-8-09"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 31 页"
        },
        {
          "id": "c2-8-15",
          "sectionId": "dut-8-1",
          "kind": "definition",
          "title": "二元函数连续的定义",
          "brief": "若当 P(x,y) 沿定义域上的点趋近 P₀ 时 lim f(x,y)=f(x₀,y₀)，则称 f 在点 P₀ 处连续，P₀ 称为连续点。",
          "body": [
            "定义 3 设二元函数 $z=f(x,y)$ 在点 $P_0(x_0,y_0)$ 的某个邻域 $U(P_0)$ 内有定义，若当 $P(x,y)$ 沿函数定义域上的点趋近 $P_0(x_0,y_0)$ 时，$\\lim_{(x,y)\\to(x_0,y_0)}f(x,y)=f(x_0,y_0)$，则称二元函数 $f(x,y)$ 在点 $P_0(x_0,y_0)$ 处连续，点 $P_0(x_0,y_0)$ 称为二元函数 $f(x,y)$ 的连续点。"
          ],
          "formulas": [
            "\\lim_{(x,y)\\to(x_0,y_0)}f(x,y)=f(x_0,y_0)"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 35 页"
        },
        {
          "id": "c2-8-16",
          "sectionId": "dut-8-1",
          "kind": "method",
          "title": "连续的三个条件与间断点",
          "brief": "连续须满足：在 P₀ 的某邻域内有定义、极限存在、极限等于函数值；三条中有一条不满足，P₀ 即为间断点。",
          "body": [
            "根据定义 3，二元函数 $z=f(x,y)$ 在点 $P_0(x_0,y_0)$ 处连续必须满足三个条件：",
            "(1) $f(x,y)$ 在点 $P_0(x_0,y_0)$ 的某个邻域内有定义；",
            "(2) $\\lim_{(x,y)\\to(x_0,y_0)}f(x,y)$ 存在；",
            "(3) $\\lim_{(x,y)\\to(x_0,y_0)}f(x,y)=f(x_0,y_0)$。",
            "如果三条中有一条不满足，则称函数 $f(x,y)$ 在点 $P_0(x_0,y_0)$ 不连续，$P_0(x_0,y_0)$ 为函数的间断点。"
          ],
          "exampleIds": [
            "e2-8-11",
            "e2-8-14"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 36 页"
        },
        {
          "id": "c2-8-17",
          "sectionId": "dut-8-1",
          "kind": "theorem",
          "title": "连续函数的运算与多元初等函数",
          "brief": "二元连续函数的和、差、积、商（分母不为零）仍为连续函数，复合函数也是连续函数；由常数及一元基本初等函数经有限次四则运算和复合运算得到的多元函数称为多元初等函数。",
          "body": [
            "与一元函数的性质相仿，利用二元函数的极限运算法则及连续性的定义可以证明：(1) 二元连续函数的和、差、积、商（分母不为零）仍为连续函数；(2) 二元连续函数的复合函数也是连续函数。",
            "由常数及具有不同自变量的一元基本初等函数经过有限次的四则运算和复合运算所得到的且能用一个式子表示的多元函数称为多元初等函数。例如，$\\frac{x+y}{xy}$、$\\sin(y+e^x)$、$\\frac{\\sin x+\\cos y}{x+y}$ 等都是多元初等函数。"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 39 页"
        },
        {
          "id": "c2-8-18",
          "sectionId": "dut-8-1",
          "kind": "theorem",
          "title": "二元初等函数的连续性",
          "brief": "一切二元初等函数在其定义区域（包含在定义域内的区域）内连续；若 (x₀,y₀) 是定义域的内点，则极限值等于函数值 f(x₀,y₀)。",
          "body": [
            "运用连续函数运算的两个结论来考察二元初等函数的连续性，有下列结论：",
            "(1) 一切二元初等函数在其定义区域（指包含在其定义域内的区域）内是连续的。",
            "(2) 二元初等函数 $f(x,y)$，点 $(x_0,y_0)$ 为其定义域的内点，则有 $\\lim_{(x,y)\\to(x_0,y_0)}f(x,y)=f(x_0,y_0)$。",
            "以上关于二元函数的连续性相关概念，可以相应地推广到多元函数上去。"
          ],
          "formulas": [
            "\\lim_{(x,y)\\to(x_0,y_0)}f(x,y)=f(x_0,y_0)"
          ],
          "exampleIds": [
            "e2-8-12",
            "e2-8-13",
            "e2-8-14"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 40 页"
        },
        {
          "id": "c2-8-19",
          "sectionId": "dut-8-1",
          "kind": "theorem",
          "title": "有界闭区域上连续函数的性质",
          "brief": "在有界闭区域 D 上连续的函数在 D 上必有界且能取得最大值和最小值（性质 1），并必取得介于最大值和最小值之间的任何值（介值定理）。",
          "body": [
            "一元连续函数在有界闭区域上的一些性质，可以推广到二元连续函数上去。",
            "性质 1（有界性与最大值最小值定理）若函数 $f(x,y)$ 在有界闭区域 $D$ 上连续，则 $f(x,y)$ 在 $D$ 上必有界，且能取得最大值和最小值。",
            "性质 2（介值定理）若函数 $f(x,y)$ 在有界闭区域 $D$ 上连续，则 $f(x,y)$ 必取得介于最大值和最小值之间的任何值。"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 44 页"
        }
      ],
      "examples": [
        {
          "id": "e2-8-01",
          "sectionId": "dut-8-1",
          "label": "例 1",
          "problem": "如图 8-2，设平面点集 $E=\\{(x,y)\\mid 1<x^2+y^2\\le 2\\}\\cup\\{(2,0)\\}$，指出 $E$ 的内点、边界点、聚点和孤立点。",
          "solution": [
            "$E$ 的内点：$1<x^2+y^2<2$。",
            "$E$ 的边界点：$x^2+y^2=1$ 及 $x^2+y^2=2$，即 $\\partial E=\\{(x,y)\\mid x^2+y^2=1\\}\\cup\\{(x,y)\\mid x^2+y^2=2\\}$。",
            "$E$ 的聚点：内点与边界点，即 $1\\le x^2+y^2\\le 2$。",
            "$E$ 的孤立点：点 $(2,0)$。"
          ],
          "answer": "内点为 $1<x^2+y^2<2$，边界为 $x^2+y^2=1$ 与 $x^2+y^2=2$，聚点为 $1\\le x^2+y^2\\le 2$，孤立点为 $(2,0)$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 11 页"
        },
        {
          "id": "e2-8-02",
          "sectionId": "dut-8-1",
          "label": "例 1",
          "problem": "求二元函数 $f(x,y)=\\sqrt{5-x^2-y^2}$ 的定义域。",
          "solution": [
            "由函数表达式知，要使得该表达式有意义，应有 $5-x^2-y^2\\ge 0$。",
            "故该函数的定义域为 $D=\\{(x,y)\\mid x^2+y^2\\le 5\\}$，这是平面上圆心在原点、半径为 $\\sqrt{5}$ 的圆域。"
          ],
          "answer": "$D=\\{(x,y)\\mid x^2+y^2\\le 5\\}$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 22 页"
        },
        {
          "id": "e2-8-03",
          "sectionId": "dut-8-1",
          "label": "例 2",
          "problem": "求函数 $z=\\ln(y-x)+\\frac{\\sqrt{x}}{\\sqrt{1-x^2-y^2}}$ 的定义域。",
          "solution": [
            "由函数表达式知，要使得该表达式有意义，应有 $y-x>0$，$x\\ge 0$，$1-x^2-y^2>0$。",
            "故该函数的定义域为 $D=\\{(x,y)\\mid y>x\\ge 0,\\ x^2+y^2<1\\}$。"
          ],
          "answer": "$D=\\{(x,y)\\mid y>x\\ge 0,\\ x^2+y^2<1\\}$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 23 页"
        },
        {
          "id": "e2-8-04",
          "sectionId": "dut-8-1",
          "label": "例 3",
          "problem": "已知 $f(x,y)=\\frac{2xy}{x^2+y^2}$，求 $f\\left(1,\\frac{y}{x}\\right)$。",
          "solution": [
            "$f\\left(1,\\frac{y}{x}\\right)=\\frac{2\\times 1\\times \\frac{y}{x}}{1^2+\\left(\\frac{y}{x}\\right)^2}=\\frac{2xy}{x^2+y^2}$。"
          ],
          "answer": "$f\\left(1,\\frac{y}{x}\\right)=\\frac{2xy}{x^2+y^2}$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 24 页"
        },
        {
          "id": "e2-8-05",
          "sectionId": "dut-8-1",
          "label": "提升训练营 例 1",
          "problem": "求函数 $z=\\arcsin 2x+\\frac{\\sqrt{4x-y^2}}{\\ln(1-x^2-y^2)}$ 的定义域。",
          "solution": [
            "由函数表达式知，要使得该表达式有意义，必须满足 $|2x|\\le 1$，$4x-y^2\\ge 0$，$1-x^2-y^2>0$ 且 $1-x^2-y^2\\ne 1$。",
            "解上述不等式，求得该函数的定义域为 $D=\\left\\{(x,y)\\mid -\\frac{1}{2}\\le x\\le \\frac{1}{2},\\ y^2\\le 4x,\\ 0<x^2+y^2<1\\right\\}$。"
          ],
          "answer": "$D=\\left\\{(x,y)\\mid -\\frac{1}{2}\\le x\\le \\frac{1}{2},\\ y^2\\le 4x,\\ 0<x^2+y^2<1\\right\\}$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 45 页"
        },
        {
          "id": "e2-8-06",
          "sectionId": "dut-8-1",
          "label": "提升训练营 例 2",
          "problem": "设 $f\\left(x+y,\\frac{y}{x}\\right)=x^2-y^2$，求 $f(x,y)$。",
          "solution": [
            "因为 $f\\left(x+y,\\frac{y}{x}\\right)=x^2-y^2$，令 $u=x+y$，$v=\\frac{y}{x}$，则有 $x=\\frac{u}{1+v}$，$y=\\frac{uv}{1+v}$。",
            "所以 $f(u,v)=\\left(\\frac{u}{1+v}\\right)^2-\\left(\\frac{uv}{1+v}\\right)^2=\\frac{u^2(1-v)}{1+v}$。",
            "即 $f(x,y)=\\frac{x^2(1-y)}{1+y}$（$y\\ne -1$）。"
          ],
          "answer": "$f(x,y)=\\frac{x^2(1-y)}{1+y}$（$y\\ne -1$）。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 46 页"
        },
        {
          "id": "e2-8-07",
          "sectionId": "dut-8-1",
          "label": "例 1",
          "problem": "设 $f(x,y)=\\begin{cases}\\dfrac{xy}{x^2+y^2}, & x^2+y^2\\ne 0,\\\\[6pt] 0, & x^2+y^2=0\\end{cases}$，证明 $\\lim_{(x,y)\\to(0,0)}f(x,y)$ 不存在。",
          "solution": [
            "取 $P(x,y)$ 沿 $x$ 轴趋于点 $(0,0)$ 时，$\\lim_{\\substack{(x,y)\\to(0,0)\\\\ y=0}}f(x,y)=\\lim_{x\\to 0}f(x,0)=\\lim_{x\\to 0}0=0$；",
            "又当点 $P(x,y)$ 沿 $y$ 轴趋于点 $(0,0)$ 时，$\\lim_{\\substack{(x,y)\\to(0,0)\\\\ x=0}}f(x,y)=\\lim_{y\\to 0}f(0,y)=\\lim_{y\\to 0}0=0$。",
            "虽然点 $P(x,y)$ 以上述两种特殊方式趋于原点时函数的极限存在并且相等，但是 $\\lim_{(x,y)\\to(0,0)}f(x,y)$ 并不存在，这是因为当点 $P(x,y)$ 沿着直线 $y=kx$ 趋于点 $(0,0)$ 时，有 $\\lim_{\\substack{(x,y)\\to(0,0)\\\\ y=kx}}\\frac{xy}{x^2+y^2}=\\lim_{x\\to 0}\\frac{kx^2}{x^2+k^2x^2}=\\frac{k}{1+k^2}$。",
            "显然极限值是随着 $k$ 值的不同而改变的，因此 $\\lim_{(x,y)\\to(0,0)}f(x,y)$ 不存在。"
          ],
          "answer": "$\\lim_{(x,y)\\to(0,0)}f(x,y)$ 不存在。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 29–30 页"
        },
        {
          "id": "e2-8-08",
          "sectionId": "dut-8-1",
          "label": "例 2",
          "problem": "求极限 $\\lim_{(x,y)\\to(0,0)}\\frac{\\sin xy}{xy}$。",
          "solution": [
            "函数 $\\frac{\\sin xy}{xy}$ 的定义域 $D=\\{(x,y)\\mid xy\\ne 0\\}$，令 $u=xy$，当 $(x,y)\\to(0,0)$ 时，$u\\to 0$，所以",
            "$\\lim_{(x,y)\\to(0,0)}\\frac{\\sin xy}{xy}=\\lim_{u\\to 0}\\frac{\\sin u}{u}=1$。"
          ],
          "answer": "$1$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 32 页"
        },
        {
          "id": "e2-8-09",
          "sectionId": "dut-8-1",
          "label": "例 3",
          "problem": "求极限 $\\lim_{(x,y)\\to(0,0)}\\frac{1-\\cos(x^2+y^2)}{(x^2+y^2)^2}$。",
          "solution": [
            "$\\lim_{(x,y)\\to(0,0)}\\frac{1-\\cos(x^2+y^2)}{(x^2+y^2)^2}=\\lim_{(x,y)\\to(0,0)}\\frac{\\frac{1}{2}(x^2+y^2)^2}{(x^2+y^2)^2}=\\frac{1}{2}$。"
          ],
          "answer": "$\\frac{1}{2}$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 33 页"
        },
        {
          "id": "e2-8-10",
          "sectionId": "dut-8-1",
          "label": "提升训练营 例 3",
          "problem": "设 $f(x,y)=\\frac{x^2y}{x^4+y^2}$，证明 $\\lim_{(x,y)\\to(0,0)}f(x,y)$ 不存在。",
          "solution": [
            "考虑对任意的实数 $k$（$k\\ne 0$），$(x,y)$ 沿抛物线 $y=kx^2$ 趋于 $(0,0)$ 时，$\\lim_{(x,y)\\to(0,0),\\ y=kx^2}f(x,y)=\\lim_{x\\to 0}f(x,kx^2)=\\lim_{x\\to 0}\\frac{kx^4}{x^4+k^2x^4}=\\frac{k}{1+k^2}$。",
            "可见极限值与 $k$ 的取值有关，故函数 $f(x,y)=\\frac{x^2y}{x^4+y^2}$ 在点 $(0,0)$ 处极限不存在。"
          ],
          "answer": "$\\lim_{(x,y)\\to(0,0)}f(x,y)$ 不存在。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 47 页"
        },
        {
          "id": "e2-8-11",
          "sectionId": "dut-8-1",
          "label": "例 1",
          "problem": "讨论函数 $f(x,y)=\\begin{cases}\\dfrac{xy}{x^2+y^2}, & x^2+y^2\\ne 0,\\\\[6pt] 0, & x^2+y^2=0\\end{cases}$ 在点 $(0,0)$ 处的连续性。",
          "solution": [
            "由 8.1.3 节的例题可知，当 $(x,y)\\to(0,0)$ 时，$f(x,y)$ 的极限不存在，不满足连续条件的 (2)，故 $f(x,y)$ 在 $(0,0)$ 处不连续，$(0,0)$ 是 $f(x,y)$ 的间断点。"
          ],
          "answer": "$f(x,y)$ 在 $(0,0)$ 处不连续，$(0,0)$ 是间断点。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 37 页"
        },
        {
          "id": "e2-8-12",
          "sectionId": "dut-8-1",
          "label": "例 2",
          "problem": "求 $\\lim_{(x,y)\\to(1,2)}\\frac{x+y}{xy}$。",
          "solution": [
            "因二元初等函数 $f(x,y)=\\frac{x+y}{xy}$ 在 $(1,2)$ 处连续，故 $\\lim_{(x,y)\\to(1,2)}\\frac{x+y}{xy}=f(1,2)=\\frac{3}{2}$。"
          ],
          "answer": "$\\frac{3}{2}$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 41 页"
        },
        {
          "id": "e2-8-13",
          "sectionId": "dut-8-1",
          "label": "例 3",
          "problem": "求 $\\lim_{(x,y)\\to(0,0)}\\frac{\\sqrt{xy+1}-1}{xy}$。",
          "solution": [
            "$\\lim_{(x,y)\\to(0,0)}\\frac{\\sqrt{xy+1}-1}{xy}=\\lim_{(x,y)\\to(0,0)}\\frac{xy+1-1}{xy(\\sqrt{xy+1}+1)}=\\lim_{(x,y)\\to(0,0)}\\frac{1}{\\sqrt{xy+1}+1}=\\frac{1}{2}$。"
          ],
          "answer": "$\\frac{1}{2}$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 42 页"
        },
        {
          "id": "e2-8-14",
          "sectionId": "dut-8-1",
          "label": "例 4",
          "problem": "指出二元函数 $f(x,y)=\\frac{1}{x+y}$ 的间断点。",
          "solution": [
            "$f(x,y)=\\frac{1}{x+y}$ 是二元初等函数，它在直线 $y=-x$ 上是没有定义的，所以 $f(x,y)$ 的间断点是平面上的点集 $\\{(x,y)\\mid x+y=0\\}$。"
          ],
          "answer": "间断点是点集 $\\{(x,y)\\mid x+y=0\\}$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 43 页"
        }
      ]
    },
    {
      "id": "dut-8-2",
      "chapterId": "dut-ch8",
      "number": "8.2",
      "title": "偏导数的定义",
      "intro": "从多元函数关于其中一个自变量的变化率出发，理解偏增量与偏导数的定义，掌握偏导数的多种记号及偏导函数的概念，并把偏导数的定义推广到三元及以上的多元函数。",
      "sources": [
        "高等数学（下）课件-第8章.pptx"
      ],
      "cards": [
        {
          "id": "c2-8-20",
          "sectionId": "dut-8-2",
          "kind": "definition",
          "title": "偏增量与对 x 的偏导数",
          "brief": "Δₓz=f(x₀+Δx,y₀)−f(x₀,y₀) 称为关于 x 的偏增量；Δₓz/Δx 当 Δx→0 时的极限称为 z=f(x,y) 在 P₀ 处对 x 的偏导数 f_x(x₀,y₀)。",
          "body": [
            "一元函数的导数刻画了一元函数随自变量变化的变化率，对于多元函数同样需要研究变化率问题。以函数 $z=f(x,y)$ 为例，当自变量 $y$ 保持在某 $y_0$ 处不变时，$z=f(x,y_0)$ 为 $x$ 的一元函数，函数对 $x$ 的导数就称为二元函数对 $x$ 的偏导数。",
            "定义 1 设函数 $z=f(x,y)$ 在点 $P_0(x_0,y_0)$ 的某邻域 $U(P_0)$ 内有定义，当 $y$ 固定在 $y_0$，而 $x$ 在 $x_0$ 处取得增量 $\\Delta x$ 时，且 $(x_0+\\Delta x,y_0)\\in U(P_0)$，相应的函数有增量 $\\Delta_x z=f(x_0+\\Delta x,y_0)-f(x_0,y_0)$，称为 $z=f(x,y)$ 在点 $P_0(x_0,y_0)$ 处关于 $x$ 的偏增量。",
            "如果 $\\lim_{\\Delta x\\to 0}\\frac{\\Delta_x z}{\\Delta x}$ 存在，则称此极限为 $z=f(x,y)$ 在点 $P_0(x_0,y_0)$ 处对 $x$ 的偏导数，记为 $\\left.\\frac{\\partial z}{\\partial x}\\right|_{y=y_0}^{x=x_0}$、$\\left.\\frac{\\partial f}{\\partial x}\\right|_{y=y_0}^{x=x_0}$、$\\left.z_x\\right|_{y=y_0}^{x=x_0}$ 或 $f_x(x_0,y_0)$。"
          ],
          "formulas": [
            "\\Delta_x z=f(x_0+\\Delta x,y_0)-f(x_0,y_0)",
            "f_x(x_0,y_0)=\\lim_{\\Delta x\\to 0}\\frac{f(x_0+\\Delta x,y_0)-f(x_0,y_0)}{\\Delta x}"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 50–52 页"
        },
        {
          "id": "c2-8-21",
          "sectionId": "dut-8-2",
          "kind": "definition",
          "title": "对 y 的偏导数",
          "brief": "Δᵧz=f(x₀,y₀+Δy)−f(x₀,y₀) 称为关于 y 的偏增量；Δᵧz/Δy 当 Δy→0 时的极限称为在 P₀ 处对 y 的偏导数 f_y(x₀,y₀)。",
          "body": [
            "类似地，当自变量 $x$ 保持在某 $x_0$ 处不变时，$z=f(x_0,y)$ 为 $y$ 的一元函数，函数对 $y$ 的导数就称为二元函数对 $y$ 的偏导数。",
            "可以定义函数 $z=f(x,y)$ 在点 $(x_0,y_0)$ 处关于 $y$ 的偏增量 $\\Delta_y z=f(x_0,y_0+\\Delta y)-f(x_0,y_0)$，对 $y$ 的偏导数为极限 $\\lim_{\\Delta y\\to 0}\\frac{\\Delta_y z}{\\Delta y}$（若存在），记为 $\\left.\\frac{\\partial z}{\\partial y}\\right|_{y=y_0}^{x=x_0}$、$\\left.\\frac{\\partial f}{\\partial y}\\right|_{y=y_0}^{x=x_0}$、$\\left.z_y\\right|_{y=y_0}^{x=x_0}$ 或 $f_y(x_0,y_0)$。"
          ],
          "formulas": [
            "\\Delta_y z=f(x_0,y_0+\\Delta y)-f(x_0,y_0)",
            "f_y(x_0,y_0)=\\lim_{\\Delta y\\to 0}\\frac{f(x_0,y_0+\\Delta y)-f(x_0,y_0)}{\\Delta y}"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 53–54 页"
        },
        {
          "id": "c2-8-22",
          "sectionId": "dut-8-2",
          "kind": "definition",
          "title": "偏导函数",
          "brief": "若在区域 D 内每一点处对 x 的偏导数都存在，则该偏导数是 x、y 的函数，称为对 x 的偏导函数，简称偏导数，记作 ∂z/∂x、∂f/∂x、z_x 或 f_x(x,y)。",
          "body": [
            "如果函数 $z=f(x,y)$ 在区域 $D$ 内每一点处对 $x$ 的偏导数都存在，那么这个偏导数是 $x$、$y$ 的函数，称为函数 $z=f(x,y)$ 对自变量 $x$ 的偏导函数，简称为偏导数，记作 $\\frac{\\partial z}{\\partial x}$、$\\frac{\\partial f}{\\partial x}$、$z_x$ 或 $f_x(x,y)$。",
            "同样，可以定义函数 $z=f(x,y)$ 对自变量 $y$ 的偏导函数，记作 $\\frac{\\partial z}{\\partial y}$、$\\frac{\\partial f}{\\partial y}$、$z_y$ 或 $f_y(x,y)$。"
          ],
          "formulas": [
            "\\frac{\\partial z}{\\partial x}=f_x(x,y),\\qquad \\frac{\\partial z}{\\partial y}=f_y(x,y)"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 55 页"
        },
        {
          "id": "c2-8-23",
          "sectionId": "dut-8-2",
          "kind": "definition",
          "title": "多元函数的偏导数",
          "brief": "二元函数偏导数的定义可以类推到多元函数，如三元函数 u=f(x,y,z) 在点 P₀ 处关于 x、y、z 的偏导数分别由相应的极限定义。",
          "body": [
            "二元函数偏导数的定义可以类推到多元函数上去。例如，对三元函数 $u=f(x,y,z)$，$u$ 在点 $P_0(x_0,y_0,z_0)$ 处关于 $x$、$y$、$z$ 的偏导数分别为相应的一元极限。"
          ],
          "formulas": [
            "f_x(x_0,y_0,z_0)=\\lim_{\\Delta x\\to 0}\\frac{f(x_0+\\Delta x,y_0,z_0)-f(x_0,y_0,z_0)}{\\Delta x}",
            "f_y(x_0,y_0,z_0)=\\lim_{\\Delta y\\to 0}\\frac{f(x_0,y_0+\\Delta y,z_0)-f(x_0,y_0,z_0)}{\\Delta y}",
            "f_z(x_0,y_0,z_0)=\\lim_{\\Delta z\\to 0}\\frac{f(x_0,y_0,z_0+\\Delta z)-f(x_0,y_0,z_0)}{\\Delta z}"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 56 页"
        },
        {
          "id": "c2-8-24",
          "sectionId": "dut-8-2",
          "kind": "method",
          "title": "偏导数的计算方法",
          "brief": "求 ∂f/∂x 时只要将 y 视为常量对 x 求导数；求 ∂f/∂y 时只要将 x 视为常量对 y 求导数，一元函数的求导公式与法则仍然适用。",
          "body": [
            "由偏导数的定义可知，求多元函数的偏导数并不需要新的方法，掌握一元函数的求导方法即可，因此一元函数的求导公式与求导法则在求多元函数偏导数时仍然适用。",
            "求二元函数 $z=f(x,y)$ 关于 $x$ 的偏导数 $\\frac{\\partial f}{\\partial x}$ 时，只要将 $y$ 视为常量对 $x$ 求导数；而求偏导数 $\\frac{\\partial f}{\\partial y}$ 时，只要将 $x$ 视为常量对 $y$ 求导数。",
            "若函数关于自变量具有对称性（如 $r=\\sqrt{x^2+y^2+z^2}$），可由一个偏导数直接写出其余偏导数。"
          ],
          "exampleIds": [
            "e2-8-15",
            "e2-8-16",
            "e2-8-17",
            "e2-8-18",
            "e2-8-19"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 58 页"
        },
        {
          "id": "c2-8-25",
          "sectionId": "dut-8-2",
          "kind": "method",
          "title": "偏导数记号与连续性的注意",
          "brief": "∂z/∂x、∂z/∂y 是一个整体记号，不能看作分子与分母之商；多元函数可偏导与多元函数连续之间并无直接联系。",
          "body": [
            "在一元函数中，导数记号 $\\frac{dy}{dx}$ 可看作 $dy$ 与 $dx$ 之商，但对多元函数来说，$\\frac{\\partial z}{\\partial x}$ 与 $\\frac{\\partial z}{\\partial y}$ 是一个整体记号，不能将其看作分子与分母之商。",
            "另外，多元函数可偏导与多元函数连续之间并无直接联系。例如，二元函数 $f(x,y)=\\begin{cases}\\dfrac{xy}{x^2+y^2}, & x^2+y^2\\ne 0,\\\\[6pt] 0, & x^2+y^2=0\\end{cases}$ 在点 $(0,0)$ 处的两个偏导数都存在（均为 0），但在 8.1 节中已经知道这个函数在点 $(0,0)$ 并不连续。"
          ],
          "exampleIds": [
            "e2-8-20"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 64–65 页"
        },
        {
          "id": "c2-8-26",
          "sectionId": "dut-8-2",
          "kind": "definition",
          "title": "偏导数的几何意义",
          "brief": "f_x(x₀,y₀) 表示曲面 z=f(x,y) 与平面 y=y₀ 的交线在点 M₀ 处的切线 T_x 关于 x 轴的斜率；f_y(x₀,y₀) 表示曲面与平面 x=x₀ 的交线在 M₀ 处的切线 T_y 关于 y 轴的斜率。",
          "body": [
            "设曲面 $z=f(x,y)$ 上对应于 $M_0(x_0,y_0,f(x_0,y_0))$，偏导数定义为 $\\frac{\\partial z}{\\partial x}=\\lim_{\\Delta x\\to 0}\\frac{f(x+\\Delta x,y)-f(x,y)}{\\Delta x}$，$\\frac{\\partial z}{\\partial y}=\\lim_{\\Delta y\\to 0}\\frac{f(x,y+\\Delta y)-f(x,y)}{\\Delta y}$。",
            "$f_x(x_0,y_0)$ 在几何上表示曲面 $z=f(x,y)$ 与平面 $y=y_0$ 的交线 $\\begin{cases}z=f(x,y_0),\\\\ y=y_0\\end{cases}$ 在点 $M_0$ 处的切线 $T_x$ 关于 $x$ 轴的斜率。",
            "同理，$f_y(x_0,y_0)$ 在几何上表示曲面 $z=f(x,y)$ 与平面 $x=x_0$ 的交线 $\\begin{cases}z=f(x,y),\\\\ x=x_0\\end{cases}$，即 $\\begin{cases}z=f(x_0,y),\\\\ x=x_0\\end{cases}$，在点 $M_0(x_0,y_0,f(x_0,y_0))$ 处的切线 $T_y$ 关于 $y$ 轴的斜率。"
          ],
          "formulas": [
            "\\frac{\\partial z}{\\partial x}=\\lim_{\\Delta x\\to 0}\\frac{f(x+\\Delta x,y)-f(x,y)}{\\Delta x}",
            "\\frac{\\partial z}{\\partial y}=\\lim_{\\Delta y\\to 0}\\frac{f(x,y+\\Delta y)-f(x,y)}{\\Delta y}",
            "\\begin{cases}z=f(x,y_0),\\\\ y=y_0\\end{cases}\\quad\\begin{cases}z=f(x_0,y),\\\\ x=x_0\\end{cases}"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 67–68 页"
        },
        {
          "id": "c2-8-27",
          "sectionId": "dut-8-2",
          "kind": "definition",
          "title": "二阶偏导数与高阶偏导数",
          "brief": "对一阶偏导数再求偏导得到四个二阶偏导数 f_xx、f_xy、f_yx、f_yy，其中 f_xy、f_yx 称为混合偏导数；二阶及二阶以上的偏导数统称高阶偏导数。",
          "body": [
            "设函数 $z=f(x,y)$ 在区域 $D$ 内具有偏导数 $\\frac{\\partial z}{\\partial x}=f_x(x,y)$、$\\frac{\\partial z}{\\partial y}=f_y(x,y)$，则在 $D$ 内 $f_x(x,y)$ 和 $f_y(x,y)$ 都是 $x$、$y$ 的函数。如果这两个函数的偏导数也存在，则称它们是函数 $z=f(x,y)$ 的二阶偏导数。",
            "按照对变量求导次序的不同，共有下列四个二阶偏导数，其中第二、三两个偏导数称为混合偏导数。",
            "类似地，可得到三阶、四阶……以及 $n$ 阶偏导数。我们把二阶及二阶以上的偏导数统称为高阶偏导数。"
          ],
          "formulas": [
            "\\frac{\\partial}{\\partial x}\\left(\\frac{\\partial z}{\\partial x}\\right)=\\frac{\\partial^2 z}{\\partial x^2}=f_{xx}(x,y),\\qquad \\frac{\\partial}{\\partial y}\\left(\\frac{\\partial z}{\\partial x}\\right)=\\frac{\\partial^2 z}{\\partial x\\,\\partial y}=f_{xy}(x,y)",
            "\\frac{\\partial}{\\partial x}\\left(\\frac{\\partial z}{\\partial y}\\right)=\\frac{\\partial^2 z}{\\partial y\\,\\partial x}=f_{yx}(x,y),\\qquad \\frac{\\partial}{\\partial y}\\left(\\frac{\\partial z}{\\partial y}\\right)=\\frac{\\partial^2 z}{\\partial y^2}=f_{yy}(x,y)"
          ],
          "exampleIds": [
            "e2-8-21"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 70–71 页"
        },
        {
          "id": "c2-8-28",
          "sectionId": "dut-8-2",
          "kind": "theorem",
          "title": "混合偏导数相等的条件",
          "brief": "定理 1：若两个二阶混合偏导数 ∂²z/∂x∂y、∂²z/∂y∂x 在区域 D 内连续，则在该区域内它们必相等。",
          "body": [
            "如果函数 $z=f(x,y)$ 的两个二阶混合偏导数 $\\frac{\\partial^2 z}{\\partial x\\partial y}$、$\\frac{\\partial^2 z}{\\partial y\\partial x}$ 在区域 $D$ 内连续，则在该区域内的两个二阶混合偏导数必相等。",
            "注意：二阶混合偏导数在连续的条件下与求导的顺序无关。对于二元函数以上的函数，也可以类似地定义高阶偏导数，而且高阶混合偏导数在偏导数连续的条件下也与求导的顺序无关。"
          ],
          "formulas": [
            "\\frac{\\partial^2 z}{\\partial x\\partial y}=\\frac{\\partial^2 z}{\\partial y\\partial x}"
          ],
          "exampleIds": [
            "e2-8-21"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 73 页"
        }
      ],
      "examples": [
        {
          "id": "e2-8-15",
          "sectionId": "dut-8-2",
          "label": "例 1",
          "problem": "设函数 $z=x^2+3xy+x-1$，求 $\\frac{\\partial z}{\\partial x}$、$\\frac{\\partial z}{\\partial y}$ 和 $\\left.\\frac{\\partial z}{\\partial y}\\right|_{x=1}^{y=2}$。",
          "solution": [
            "求函数关于 $x$ 的偏导数时，将 $y$ 看作常量，得 $\\frac{\\partial z}{\\partial x}=2x+3y+1$。",
            "求函数关于 $y$ 的偏导数时，将 $x$ 看作常量，得 $\\frac{\\partial z}{\\partial y}=3x$。",
            "从而 $\\left.\\frac{\\partial z}{\\partial y}\\right|_{x=1}^{y=2}=\\left.3x\\right|_{x=1}^{y=2}=3\\times 1=3$。"
          ],
          "answer": "$\\frac{\\partial z}{\\partial x}=2x+3y+1$，$\\frac{\\partial z}{\\partial y}=3x$，$\\left.\\frac{\\partial z}{\\partial y}\\right|_{x=1}^{y=2}=3$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 59 页"
        },
        {
          "id": "e2-8-16",
          "sectionId": "dut-8-2",
          "label": "例 2",
          "problem": "求 $z=y^2\\sin 2x$ 的偏导数。",
          "solution": [
            "$\\frac{\\partial z}{\\partial x}=2y^2\\cos 2x$，$\\frac{\\partial z}{\\partial y}=2y\\sin 2x$。"
          ],
          "answer": "$\\frac{\\partial z}{\\partial x}=2y^2\\cos 2x$，$\\frac{\\partial z}{\\partial y}=2y\\sin 2x$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 60 页"
        },
        {
          "id": "e2-8-17",
          "sectionId": "dut-8-2",
          "label": "例 3",
          "problem": "设 $f(x,y)=(x-1)g(y)+(y-1)h(x)$，求 $f_x(1,1)$。",
          "solution": [
            "由偏导数的定义可知，$f_x(1,1)=\\lim_{x\\to 1}\\frac{f(x,1)-f(1,1)}{x-1}=\\lim_{x\\to 1}\\frac{(x-1)g(1)}{x-1}=g(1)$。",
            "注意：本题也可采用先代入再求导的方法处理。先写出 $f(x,1)=(x-1)g(1)+(1-1)h(x)=(x-1)g(1)$，再利用一元函数求导公式，函数对 $x$ 求导，得 $f_x(x,1)=g(1)$，最后代入 $x=1$ 得 $f_x(1,1)=g(1)$。"
          ],
          "answer": "$f_x(1,1)=g(1)$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 61 页"
        },
        {
          "id": "e2-8-18",
          "sectionId": "dut-8-2",
          "label": "例 4",
          "problem": "求 $r=\\sqrt{x^2+y^2+z^2}$ 的偏导数。",
          "solution": [
            "把 $y$ 和 $z$ 都看做常量，得 $\\frac{\\partial r}{\\partial x}=\\frac{x}{\\sqrt{x^2+y^2+z^2}}=\\frac{x}{r}$。",
            "由于所给函数关于自变量的对称性，所以 $\\frac{\\partial r}{\\partial y}=\\frac{y}{r}$，$\\frac{\\partial r}{\\partial z}=\\frac{z}{r}$。"
          ],
          "answer": "$\\frac{\\partial r}{\\partial x}=\\frac{x}{r}$，$\\frac{\\partial r}{\\partial y}=\\frac{y}{r}$，$\\frac{\\partial r}{\\partial z}=\\frac{z}{r}$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 62 页"
        },
        {
          "id": "e2-8-19",
          "sectionId": "dut-8-2",
          "label": "例 5",
          "problem": "已知一定量的理想气体的状态方程 $PV=RT$（$R$ 为常数），证明 $\\frac{\\partial P}{\\partial V}\\cdot\\frac{\\partial V}{\\partial T}\\cdot\\frac{\\partial T}{\\partial P}=-1$。",
          "solution": [
            "因为 $PV=RT$ 可得 $P=\\frac{RT}{V}$，$\\frac{\\partial P}{\\partial V}=-\\frac{RT}{V^2}$；",
            "$V=\\frac{RT}{P}$，$\\frac{\\partial V}{\\partial T}=\\frac{R}{P}$；",
            "$T=\\frac{PV}{R}$，$\\frac{\\partial T}{\\partial P}=\\frac{V}{R}$；",
            "所以 $\\frac{\\partial P}{\\partial V}\\cdot\\frac{\\partial V}{\\partial T}\\cdot\\frac{\\partial T}{\\partial P}=-\\frac{RT}{V^2}\\cdot\\frac{R}{P}\\cdot\\frac{V}{R}=-\\frac{RT}{PV}=-1$。"
          ],
          "answer": "$\\frac{\\partial P}{\\partial V}\\cdot\\frac{\\partial V}{\\partial T}\\cdot\\frac{\\partial T}{\\partial P}=-1$，偏导数记号不能看作分子与分母之商。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 63 页"
        },
        {
          "id": "e2-8-20",
          "sectionId": "dut-8-2",
          "label": "例 6",
          "problem": "讨论二元函数 $f(x,y)=\\begin{cases}\\dfrac{xy}{x^2+y^2}, & x^2+y^2\\ne 0,\\\\[6pt] 0, & x^2+y^2=0\\end{cases}$ 在点 $(0,0)$ 处的偏导数与连续性。",
          "solution": [
            "对 $x$ 的偏导数为 $f_x(0,0)=\\lim_{\\Delta x\\to 0}\\frac{f(0+\\Delta x,0)-f(0,0)}{\\Delta x}=\\lim_{\\Delta x\\to 0}0=0$。",
            "同样有，对 $y$ 的偏导数为 $f_y(0,0)=\\lim_{\\Delta y\\to 0}\\frac{f(0,0+\\Delta y)-f(0,0)}{\\Delta y}=\\lim_{\\Delta y\\to 0}0=0$。",
            "但是在 8.1 节中已经知道这函数在点 $(0,0)$ 并不连续。"
          ],
          "answer": "$f_x(0,0)=f_y(0,0)=0$，但 $f(x,y)$ 在 $(0,0)$ 处不连续，即可偏导与连续之间并无直接联系。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 65 页"
        },
        {
          "id": "e2-8-21",
          "sectionId": "dut-8-2",
          "label": "例 1",
          "problem": "设 $z=x^3y^3-3x^2y+xy^2+3$，求 $\\frac{\\partial^2 z}{\\partial x^2}$、$\\frac{\\partial^2 z}{\\partial y^2}$、$\\frac{\\partial^2 z}{\\partial x\\partial y}$、$\\frac{\\partial^2 z}{\\partial y\\partial x}$、$\\frac{\\partial^3 z}{\\partial x^3}$ 和 $\\frac{\\partial^3 z}{\\partial y^3}$。",
          "solution": [
            "因为 $\\frac{\\partial z}{\\partial x}=3x^2y^3-6xy+y^2$，$\\frac{\\partial z}{\\partial y}=3x^3y^2-3x^2+2xy$，",
            "所以 $\\frac{\\partial^2 z}{\\partial x^2}=6xy^3-6y$，$\\frac{\\partial^2 z}{\\partial y^2}=6x^3y+2x$，",
            "$\\frac{\\partial^2 z}{\\partial x\\partial y}=9x^2y^2-6x+2y$，$\\frac{\\partial^2 z}{\\partial y\\partial x}=9x^2y^2-6x+2y$，",
            "$\\frac{\\partial^3 z}{\\partial x^3}=6y^3$，$\\frac{\\partial^3 z}{\\partial y^3}=6x^3$。"
          ],
          "answer": "$\\frac{\\partial^2 z}{\\partial x^2}=6xy^3-6y$，$\\frac{\\partial^2 z}{\\partial y^2}=6x^3y+2x$，$\\frac{\\partial^2 z}{\\partial x\\partial y}=\\frac{\\partial^2 z}{\\partial y\\partial x}=9x^2y^2-6x+2y$，$\\frac{\\partial^3 z}{\\partial x^3}=6y^3$，$\\frac{\\partial^3 z}{\\partial y^3}=6x^3$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 72 页"
        },
        {
          "id": "e2-8-22",
          "sectionId": "dut-8-2",
          "label": "例 2",
          "problem": "验证函数 $z=\\ln\\sqrt{x^2+y^2}$ 满足方程 $\\frac{\\partial^2 z}{\\partial x^2}+\\frac{\\partial^2 z}{\\partial y^2}=0$。",
          "solution": [
            "因为 $z=\\ln\\sqrt{x^2+y^2}=\\frac{1}{2}\\ln(x^2+y^2)$，所以 $\\frac{\\partial z}{\\partial x}=\\frac{x}{x^2+y^2}$，$\\frac{\\partial z}{\\partial y}=\\frac{y}{x^2+y^2}$。",
            "$\\frac{\\partial^2 z}{\\partial x^2}=\\frac{(x^2+y^2)-x\\cdot 2x}{(x^2+y^2)^2}=\\frac{y^2-x^2}{(x^2+y^2)^2}$，",
            "$\\frac{\\partial^2 z}{\\partial y^2}=\\frac{(x^2+y^2)-y\\cdot 2y}{(x^2+y^2)^2}=\\frac{x^2-y^2}{(x^2+y^2)^2}$，",
            "因此 $\\frac{\\partial^2 z}{\\partial x^2}+\\frac{\\partial^2 z}{\\partial y^2}=\\frac{y^2-x^2}{(x^2+y^2)^2}+\\frac{x^2-y^2}{(x^2+y^2)^2}=0$。"
          ],
          "answer": "$\\frac{\\partial^2 z}{\\partial x^2}+\\frac{\\partial^2 z}{\\partial y^2}=0$，即 $z=\\ln\\sqrt{x^2+y^2}$ 满足该方程。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 74–75 页"
        },
        {
          "id": "e2-8-23",
          "sectionId": "dut-8-2",
          "label": "提升训练营 例 1",
          "problem": "证明函数 $u=\\frac{1}{r}$ 满足方程 $\\frac{\\partial^2 u}{\\partial x^2}+\\frac{\\partial^2 u}{\\partial y^2}+\\frac{\\partial^2 u}{\\partial z^2}=0$，其中 $r=\\sqrt{x^2+y^2+z^2}$。",
          "solution": [
            "$\\frac{\\partial u}{\\partial x}=-\\frac{1}{r^2}\\frac{\\partial r}{\\partial x}=-\\frac{1}{r^2}\\cdot\\frac{x}{r}=-\\frac{x}{r^3}$，",
            "$\\frac{\\partial^2 u}{\\partial x^2}=-\\frac{1}{r^3}+\\frac{3x}{r^4}\\frac{\\partial r}{\\partial x}=-\\frac{1}{r^3}+\\frac{3x^2}{r^5}$，",
            "因为函数关于自变量的对称性，所以 $\\frac{\\partial^2 u}{\\partial y^2}=-\\frac{1}{r^3}+\\frac{3y^2}{r^5}$，$\\frac{\\partial^2 u}{\\partial z^2}=-\\frac{1}{r^3}+\\frac{3z^2}{r^5}$，",
            "故 $\\frac{\\partial^2 u}{\\partial x^2}+\\frac{\\partial^2 u}{\\partial y^2}+\\frac{\\partial^2 u}{\\partial z^2}=-\\frac{3}{r^3}+\\frac{3(x^2+y^2+z^2)}{r^5}=-\\frac{3}{r^3}+\\frac{3r^2}{r^5}=0$。"
          ],
          "answer": "$u=\\frac{1}{r}$ 满足 $\\frac{\\partial^2 u}{\\partial x^2}+\\frac{\\partial^2 u}{\\partial y^2}+\\frac{\\partial^2 u}{\\partial z^2}=0$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 76 页"
        }
      ]
    },
    {
      "id": "dut-8-3",
      "chapterId": "dut-ch8",
      "number": "8.3",
      "title": "全微分的定义",
      "intro": "从偏增量与偏微分出发引入全增量，理解用 Δx、Δy 的线性函数近似代替全增量的思想，掌握函数在一点可微与全微分的定义。",
      "sources": [
        "高等数学（下）课件-第8章.pptx"
      ],
      "cards": [
        {
          "id": "c2-8-29",
          "sectionId": "dut-8-3",
          "kind": "definition",
          "title": "偏增量与偏微分",
          "brief": "f(x₀+Δx,y₀)−f(x₀,y₀)≈f_x(x₀,y₀)Δx：左端称为关于 x 的偏增量，右端称为关于 x 的偏微分；对 y 同理。",
          "body": [
            "设二元函数 $z=f(x,y)$ 在点 $P_0(x_0,y_0)$ 的某邻域 $U(P_0)$ 内有定义，自变量 $x$ 和 $y$ 在 $x_0$ 和 $y_0$ 的改变量分别为 $\\Delta x$ 和 $\\Delta y$，则由偏导数定义及一元函数微分学中增量与微分的关系，可得两个近似等式。",
            "上式的左端分别称作二元函数 $z=f(x,y)$ 关于变量 $x_0$ 和 $y_0$ 的偏增量，而右端分别称作二元函数 $z=f(x,y)$ 关于变量 $x_0$ 和 $y_0$ 的偏微分。"
          ],
          "formulas": [
            "f(x_0+\\Delta x,y_0)-f(x_0,y_0)\\approx f_x(x_0,y_0)\\Delta x",
            "f(x_0,y_0+\\Delta y)-f(x_0,y_0)\\approx f_y(x_0,y_0)\\Delta y"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 78 页"
        },
        {
          "id": "c2-8-30",
          "sectionId": "dut-8-3",
          "kind": "definition",
          "title": "全增量",
          "brief": "各自变量同时取得增量时，Δz=f(x₀+Δx,y₀+Δy)−f(x₀,y₀) 称为函数的全增量；它一般是 Δx、Δy 的比较复杂的函数。",
          "body": [
            "在实际问题中，有时需要研究多元函数中各个自变量都取得增量时因变量所获得的增量，以二元函数 $z=f(x,y)$ 为例，称 $\\Delta z=f(x_0+\\Delta x,y_0+\\Delta y)-f(x_0,y_0)$ 为函数 $z=f(x,y)$ 的全增量。",
            "一般来说，函数的全增量 $\\Delta z$ 是自变量的增量 $\\Delta x$ 和 $\\Delta y$ 的比较复杂的函数，我们希望用 $\\Delta x$ 与 $\\Delta y$ 的线性函数近似地代替函数的全增量 $\\Delta z$，从而引入全微分的定义。"
          ],
          "formulas": [
            "\\Delta z=f(x_0+\\Delta x,y_0+\\Delta y)-f(x_0,y_0)"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 79 页"
        },
        {
          "id": "c2-8-31",
          "sectionId": "dut-8-3",
          "kind": "definition",
          "title": "全微分的定义",
          "brief": "若全增量可表示为 Δz=AΔx+BΔy+o(ρ)（A、B 仅与 x₀、y₀ 有关，ρ=√(Δx²+Δy²)），则称 f 在 P₀ 处可微，AΔx+BΔy 称为全微分 dz|₍ₓ₀,ᵧ₀₎。",
          "body": [
            "定义 1 设二元函数 $z=f(x,y)$ 在点 $P_0(x_0,y_0)$ 的某邻域 $U(P_0)$ 内有定义，自变量 $x$ 和 $y$ 分别取得增量 $\\Delta x$ 和 $\\Delta y$ 时，函数相应的全增量为 $\\Delta z=f(x_0+\\Delta x,y_0+\\Delta y)-f(x_0,y_0)$。",
            "如果全增量 $\\Delta z$ 可以表示为 $\\Delta z=A\\Delta x+B\\Delta y+o(\\rho)$，其中 $A$ 和 $B$ 不依赖于 $\\Delta x$、$\\Delta y$ 而仅与 $x_0$、$y_0$ 有关，$\\rho=\\sqrt{(\\Delta x)^2+(\\Delta y)^2}$，$o(\\rho)$ 是当 $\\rho\\to 0$ 时比 $\\rho$ 高阶的无穷小，则称函数 $z=f(x,y)$ 在点 $P_0(x_0,y_0)$ 处可微，并把 $A\\Delta x+B\\Delta y$ 称为函数 $z=f(x,y)$ 在点 $P_0(x_0,y_0)$ 处的全微分，记为 $\\mathrm{d}z|_{(x_0,y_0)}$。",
            "若二元函数 $z=f(x,y)$ 在区域 $D$ 内各点处都可微，则称这二元函数 $z=f(x,y)$ 在 $D$ 内可微，并称 $f(x,y)$ 为 $D$ 内的可微函数，二元函数 $z=f(x,y)$ 的全微分记为 $\\mathrm{d}z$。"
          ],
          "formulas": [
            "\\Delta z=A\\Delta x+B\\Delta y+o(\\rho),\\qquad \\rho=\\sqrt{(\\Delta x)^2+(\\Delta y)^2}",
            "\\mathrm{d}z|_{(x_0,y_0)}=A\\Delta x+B\\Delta y"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 81–82 页"
        },
        {
          "id": "c2-8-32",
          "sectionId": "dut-8-3",
          "kind": "theorem",
          "title": "可微的必要条件",
          "brief": "定理 1：若 z=f(x,y) 在 P₀ 处可微，则 f 在 P₀ 处连续，且偏导数存在，全微分为 dz|₍ₓ₀,ᵧ₀₎=∂z/∂x|Δx+∂z/∂y|Δy。",
          "body": [
            "对一元函数而言，可微与可导是等价的；但对多元函数的可微与可偏导并不等价，它们之间的关系可用下面的定理说明。",
            "定理 1（可微的必要条件）如果函数 $z=f(x,y)$ 在点 $P_0(x_0,y_0)$ 处可微，则 (1) 函数 $z=f(x,y)$ 在点 $P_0(x_0,y_0)$ 处连续；(2) 函数 $z=f(x,y)$ 在点 $P_0(x_0,y_0)$ 处偏导数 $\\frac{\\partial z}{\\partial x}$ 和 $\\frac{\\partial z}{\\partial y}$ 必存在，且全微分为 $\\mathrm{d}z|_{(x_0,y_0)}=\\left.\\frac{\\partial z}{\\partial x}\\right|_{(x_0,y_0)}\\Delta x+\\left.\\frac{\\partial z}{\\partial y}\\right|_{(x_0,y_0)}\\Delta y$。",
            "证 (1) 因为函数在 $P_0$ 处可微，则 $\\Delta z=A\\Delta x+B\\Delta y+o(\\rho)$，可得 $\\lim_{\\rho\\to 0}\\Delta z=0$，从而 $\\lim_{(\\Delta x,\\Delta y)\\to(0,0)}f(x_0+\\Delta x,y_0+\\Delta y)=\\lim_{\\rho\\to 0}[f(x_0,y_0)+\\Delta z]=f(x_0,y_0)$，因此函数在 $P_0$ 处连续。",
            "证 (2) 根据定义有 $f(x_0+\\Delta x,y_0+\\Delta y)-f(x_0,y_0)=A\\Delta x+B\\Delta y+o(\\rho)$。令 $\\Delta y=0$，得 $f(x_0+\\Delta x,y_0)-f(x_0,y_0)=A\\Delta x+o(|\\Delta x|)$，两边同除以 $\\Delta x$，再令 $\\Delta x\\to 0$ 取极限，得 $\\lim_{\\Delta x\\to 0}\\frac{f(x_0+\\Delta x,y_0)-f(x_0,y_0)}{\\Delta x}=A+\\lim_{\\Delta x\\to 0}\\frac{o(|\\Delta x|)}{\\Delta x}=A$，所以 $\\frac{\\partial z}{\\partial x}$ 存在且等于 $A$。同理可证 $\\frac{\\partial z}{\\partial y}$ 存在且等于 $B$。"
          ],
          "formulas": [
            "\\mathrm{d}z|_{(x_0,y_0)}=\\left.\\frac{\\partial z}{\\partial x}\\right|_{(x_0,y_0)}\\Delta x+\\left.\\frac{\\partial z}{\\partial y}\\right|_{(x_0,y_0)}\\Delta y",
            "\\lim_{\\Delta x\\to 0}\\frac{f(x_0+\\Delta x,y_0)-f(x_0,y_0)}{\\Delta x}=A,\\qquad \\lim_{\\Delta y\\to 0}\\frac{f(x_0,y_0+\\Delta y)-f(x_0,y_0)}{\\Delta y}=B"
          ],
          "exampleIds": [
            "e2-8-24"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 84–86 页"
        },
        {
          "id": "c2-8-33",
          "sectionId": "dut-8-3",
          "kind": "theorem",
          "title": "可微的充分条件",
          "brief": "定理 2：若偏导数 ∂z/∂x 与 ∂z/∂y 在点 (x₀,y₀) 存在且连续，则函数在该点处可微。偏导数存在仅是可微的必要条件而非充分条件。",
          "body": [
            "由定理 1 可知，如果二元函数可微，则该函数的两个偏导数 $\\frac{\\partial z}{\\partial x}$ 和 $\\frac{\\partial z}{\\partial y}$ 必存在。反之，即使两个偏导数都存在，函数也不一定可微（见例 1：$f(x,y)=\\sqrt{|xy|}$ 在原点处偏导数都存在，但在原点不可微）。",
            "由此可见，偏导数存在是可微分的必要条件而不是充分条件。但是，如果再假定函数的各个偏导数连续，那么可以证明函数是可微分的。",
            "定理 2（可微的充分条件）如果函数 $z=f(x,y)$ 的偏导数 $\\frac{\\partial z}{\\partial x}$ 与 $\\frac{\\partial z}{\\partial y}$ 在点 $(x_0,y_0)$ 存在且连续，则函数在该点处可微。",
            "以上关于二元函数全微分的定义及函数可微的条件，可以完全类似地推广到多元函数上去。"
          ],
          "exampleIds": [
            "e2-8-24"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 87–90 页"
        },
        {
          "id": "c2-8-34",
          "sectionId": "dut-8-3",
          "kind": "formula",
          "title": "全微分的计算公式",
          "brief": "习惯上把自变量的增量 Δx、Δy 记作 dx、dy 并称为自变量的微分，则全微分为 dz=(∂z/∂x)dx+(∂z/∂y)dy。",
          "body": [
            "习惯上，常将自变量的增量 $\\Delta x$ 与 $\\Delta y$ 分别记为 $dx$ 与 $dy$，并分别称为自变量的微分。这样，函数 $z=f(x,y)$ 的全微分就表示为 $\\mathrm{d}z=\\frac{\\partial z}{\\partial x}\\mathrm{d}x+\\frac{\\partial z}{\\partial y}\\mathrm{d}y$；对多元函数，全微分为各偏导数与相应自变量微分乘积之和。"
          ],
          "formulas": [
            "\\mathrm{d}z=\\frac{\\partial z}{\\partial x}\\mathrm{d}x+\\frac{\\partial z}{\\partial y}\\mathrm{d}y"
          ],
          "exampleIds": [
            "e2-8-25",
            "e2-8-26",
            "e2-8-27"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 92 页"
        },
        {
          "id": "c2-8-35",
          "sectionId": "dut-8-3",
          "kind": "formula",
          "title": "全微分近似计算公式",
          "brief": "偏导数连续且 |Δx|、|Δy| 很小时 Δz≈dz=f_xΔx+f_yΔy，从而 f(x+Δx,y+Δy)≈f(x,y)+f_xΔx+f_yΔy。",
          "body": [
            "设二元函数 $z=f(x,y)$ 的偏导数 $f_x(x,y)$、$f_y(x,y)$ 连续，当 $|\\Delta x|$、$|\\Delta y|$ 都很小时，$\\Delta z\\approx \\mathrm{d}z$，即 $\\Delta z\\approx f_x(x,y)\\Delta x+f_y(x,y)\\Delta y$。",
            "由 $\\Delta z=f(x+\\Delta x,y+\\Delta y)-f(x,y)$ 即可得到二元函数的全微分近似计算公式 $f(x+\\Delta x,y+\\Delta y)\\approx f(x,y)+f_x(x,y)\\Delta x+f_y(x,y)\\Delta y$。"
          ],
          "formulas": [
            "\\Delta z\\approx \\mathrm{d}z=f_x(x,y)\\Delta x+f_y(x,y)\\Delta y",
            "f(x+\\Delta x,y+\\Delta y)\\approx f(x,y)+f_x(x,y)\\Delta x+f_y(x,y)\\Delta y"
          ],
          "exampleIds": [
            "e2-8-28",
            "e2-8-29",
            "e2-8-30"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 97 页"
        }
      ],
      "examples": [
        {
          "id": "e2-8-24",
          "sectionId": "dut-8-3",
          "label": "例 1",
          "problem": "证明函数 $f(x,y)=\\sqrt{|xy|}$ 在原点 $(0,0)$ 处的两个偏导数都存在，但它在原点 $(0,0)$ 不可微。",
          "solution": [
            "$f_x(0,0)=\\lim_{\\Delta x\\to 0}\\frac{f(\\Delta x,0)-f(0,0)}{\\Delta x}=\\lim_{\\Delta x\\to 0}\\frac{0}{\\Delta x}=0$，$f_y(0,0)=\\lim_{\\Delta y\\to 0}\\frac{f(0,\\Delta y)-f(0,0)}{\\Delta y}=\\lim_{\\Delta y\\to 0}\\frac{0}{\\Delta y}=0$。",
            "假设它在原点 $(0,0)$ 可微，有全微分 $\\mathrm{d}f=f_x(0,0)\\Delta x+f_y(0,0)\\Delta y=0$，全增量 $\\Delta f=f(0+\\Delta x,0+\\Delta y)-f(0,0)=\\sqrt{|\\Delta x\\cdot\\Delta y|}$，由可微定义 $\\rho=\\sqrt{(\\Delta x)^2+(\\Delta y)^2}$。",
            "特别地，取 $\\Delta x=\\Delta y$，有 $\\Delta f=\\sqrt{|\\Delta x\\cdot\\Delta y|}=\\sqrt{|\\Delta x|^2}=|\\Delta x|$，$\\rho=\\sqrt{(\\Delta x)^2+(\\Delta y)^2}=\\sqrt{2(\\Delta x)^2}=\\sqrt{2}|\\Delta x|$。",
            "于是 $\\lim_{\\rho\\to 0}\\frac{\\Delta f-\\mathrm{d}f}{\\rho}=\\lim_{\\Delta x\\to 0}\\frac{|\\Delta x|}{\\sqrt{2}|\\Delta x|}=\\frac{1}{\\sqrt{2}}\\ne 0$，即 $\\Delta f-\\mathrm{d}f$ 不是较 $\\rho$ 的高阶无穷小（$\\rho\\to 0$），与可微定义矛盾。"
          ],
          "answer": "$f_x(0,0)=f_y(0,0)=0$，但 $f(x,y)=\\sqrt{|xy|}$ 在原点 $(0,0)$ 不可微；偏导数存在是可微的必要条件而不是充分条件。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 87–89 页"
        },
        {
          "id": "e2-8-25",
          "sectionId": "dut-8-3",
          "label": "例 1",
          "problem": "二元函数 $z=x^2y+y^2$，求函数在点 $(1,1)$ 处的全微分，并求当 $\\Delta x=0.1$、$\\Delta y=0.1$ 时的全增量和全微分。",
          "solution": [
            "因为 $\\frac{\\partial z}{\\partial x}=2xy$，$\\frac{\\partial z}{\\partial y}=x^2+2y$，所以 $\\mathrm{d}z=2xy\\,\\mathrm{d}x+(x^2+2y)\\mathrm{d}y$。",
            "在点 $(1,1)$ 处的全微分为 $\\mathrm{d}z|_{(1,1)}=2\\mathrm{d}x+3\\mathrm{d}y$。",
            "当 $\\Delta x=0.1$、$\\Delta y=0.1$ 时的全微分为 $\\mathrm{d}z|_{(1,1)}=2\\times 0.1+3\\times 0.1=0.5$。",
            "全增量为 $\\Delta z=f(1.1,1.1)-f(1,1)=0.541$。"
          ],
          "answer": "$\\mathrm{d}z|_{(1,1)}=2\\mathrm{d}x+3\\mathrm{d}y$；当 $\\Delta x=\\Delta y=0.1$ 时 $\\mathrm{d}z=0.5$，$\\Delta z=0.541$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 93 页"
        },
        {
          "id": "e2-8-26",
          "sectionId": "dut-8-3",
          "label": "例 2",
          "problem": "计算函数 $z=x^y$ 的全微分。",
          "solution": [
            "因为 $\\frac{\\partial z}{\\partial x}=yx^{y-1}$，$\\frac{\\partial z}{\\partial y}=x^y\\ln x$，所以 $\\mathrm{d}z=yx^{y-1}\\mathrm{d}x+x^y\\ln x\\,\\mathrm{d}y$。"
          ],
          "answer": "$\\mathrm{d}z=yx^{y-1}\\mathrm{d}x+x^y\\ln x\\,\\mathrm{d}y$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 94 页"
        },
        {
          "id": "e2-8-27",
          "sectionId": "dut-8-3",
          "label": "例 3",
          "problem": "计算函数 $u=x+\\sin\\frac{y}{2}+e^{yz}$ 的全微分。",
          "solution": [
            "因为 $\\frac{\\partial u}{\\partial x}=1$，$\\frac{\\partial u}{\\partial y}=\\frac{1}{2}\\cos\\frac{y}{2}+ze^{yz}$，$\\frac{\\partial u}{\\partial z}=ye^{yz}$，",
            "所以 $\\mathrm{d}u=\\mathrm{d}x+\\left(\\frac{1}{2}\\cos\\frac{y}{2}+ze^{yz}\\right)\\mathrm{d}y+ye^{yz}\\mathrm{d}z$。"
          ],
          "answer": "$\\mathrm{d}u=\\mathrm{d}x+\\left(\\frac{1}{2}\\cos\\frac{y}{2}+ze^{yz}\\right)\\mathrm{d}y+ye^{yz}\\mathrm{d}z$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 95 页"
        },
        {
          "id": "e2-8-28",
          "sectionId": "dut-8-3",
          "label": "例 1",
          "problem": "计算 $(1.04)^{2.02}$ 的近似值。",
          "solution": [
            "设 $f(x,y)=x^y$，要计算的数值就是函数在 $x=1.04$、$y=2.02$ 时的函数值 $f(1.04,2.02)$。",
            "取 $x=1$，$y=2$，$\\Delta x=0.04$，$\\Delta y=0.02$，则 $f_x(x,y)=yx^{y-1}$，$f_y(x,y)=x^y\\ln x$，$f(1,2)=1$，$f_x(1,2)=2$，$f_y(1,2)=0$。",
            "应用公式便有 $(1.04)^{2.02}\\approx 1+2\\times 0.04+0\\times 0.02=1.08$。"
          ],
          "answer": "$(1.04)^{2.02}\\approx 1.08$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 98 页"
        },
        {
          "id": "e2-8-29",
          "sectionId": "dut-8-3",
          "label": "例 2",
          "problem": "有一圆柱体受压后发生形变，它的半径由 20 cm 增大到 20.05 cm，高度由 100 cm 减少到 99 cm。求此圆柱体体积变化的近似值。",
          "solution": [
            "设半径、高和体积分别为 $r$、$h$ 和 $V$，则 $V=\\pi r^2h$，增量分别记为 $\\Delta r$、$\\Delta h$ 和 $\\Delta V$，由微分公式 $\\Delta V\\approx \\mathrm{d}V=V_r\\Delta r+V_h\\Delta h=2\\pi rh\\Delta r+\\pi r^2\\Delta h$。",
            "将 $r=20$，$h=100$，$\\Delta r=0.05$，$\\Delta h=-1$ 代入得 $\\Delta V\\approx 2\\pi\\times 20\\times 100\\times 0.05+\\pi\\times 20^2\\times(-1)=-200\\pi\\ \\text{cm}^3$。",
            "即此圆柱体在受压后体积约减少了 $200\\pi\\ \\text{cm}^3$。"
          ],
          "answer": "体积约减少了 $200\\pi\\ \\text{cm}^3$（$\\Delta V\\approx -200\\pi\\ \\text{cm}^3$）。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 99 页"
        },
        {
          "id": "e2-8-30",
          "sectionId": "dut-8-3",
          "label": "提升训练营 例 1",
          "problem": "设连续函数 $z=f(x,y)$ 满足 $\\lim_{(x,y)\\to(0,1)}\\frac{f(x,y)-2x+y-2}{\\sqrt{x^2+(y-1)^2}}=0$，求 $\\mathrm{d}z|_{(0,1)}$。",
          "solution": [
            "因为 $\\lim_{(x,y)\\to(0,1)}\\frac{f(x,y)-2x+y-2}{\\sqrt{x^2+(y-1)^2}}=0$，所以 $\\lim_{(x,y)\\to(0,1)}[f(x,y)-2x+y-2]=0$。",
            "又因为 $f(x,y)$ 连续，所以 $f(0,1)-0+1-2=0$，即 $f(0,1)=1$。于是 $\\lim_{(x,y)\\to(0,1)}\\frac{f(x,y)-f(0,1)-2x+(y-1)}{\\sqrt{x^2+(y-1)^2}}=0$，",
            "即 $f(x,y)-f(0,1)=2x-(y-1)+o(\\rho)$，其中 $\\rho=\\sqrt{x^2+(y-1)^2}$。由全微分的定义可知 $\\mathrm{d}z|_{(0,1)}=2\\mathrm{d}x-\\mathrm{d}y$。"
          ],
          "answer": "$\\mathrm{d}z|_{(0,1)}=2\\mathrm{d}x-\\mathrm{d}y$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 100 页"
        }
      ]
    },
    {
      "id": "dut-8-4",
      "chapterId": "dut-ch8",
      "number": "8.4",
      "title": "复合函数的中间变量为一元函数的情形",
      "intro": "讨论 z=f(u,v) 而 u=u(t)、v=v(t) 均为 t 的一元函数的情形，给出全导数公式（定理 1）及其向多个中间变量的推广，并通过例题说明全导数 dz/dt 与复合前函数对 t 的偏导数 ∂z/∂t 的区别。",
      "sources": [
        "高等数学（下）课件-第8章.pptx"
      ],
      "cards": [
        {
          "id": "c2-8-36",
          "sectionId": "dut-8-4",
          "kind": "definition",
          "title": "中间变量为一元函数的复合函数",
          "brief": "z=f(u,v) 而 u=u(t)、v=v(t) 时，复合函数 z=f[u(t),v(t)] 是关于 t 的一元函数，变量间的依赖关系可用图 8-9 表示。",
          "body": [
            "设函数 $z=f(u,v)$，$u=u(t)$，$v=v(t)$ 构成复合函数 $z=f[u(t),v(t)]$，变量间的相互依赖关系可用图 8-9 表示（$z$ 分别通过中间变量 $u$、$v$ 依赖于自变量 $t$）。",
            "实质上，函数 $z=f(u,v)$ 是以 $u=u(t)$、$v=v(t)$ 为中间变量的复合函数，它是关于 $t$ 的一元函数。利用链式法则求 $\\frac{dz}{dt}$，我们有以下定理。"
          ],
          "formulas": [
            "z=f[u(t),v(t)]"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 102–103 页"
        },
        {
          "id": "c2-8-37",
          "sectionId": "dut-8-4",
          "kind": "theorem",
          "title": "全导数公式（定理 1）",
          "brief": "u=u(t)、v=v(t) 在 t 处可导，z=f(u,v) 在对应点 (u,v) 处有连续偏导数，则复合函数 z=f[u(t),v(t)] 在 t 处可导，且 dz/dt=(∂z/∂u)(du/dt)+(∂z/∂v)(dv/dt)。",
          "body": [
            "定理 1 设函数 $u=u(t)$，$v=v(t)$ 均在 $t$ 处可导，函数 $z=f(u,v)$ 在对应点 $(u,v)$ 处有连续的偏导数，则构成的复合函数 $z=f[u(t),v(t)]$ 在 $t$ 处可导，且有导数公式",
            "公式中的导数 $\\frac{dz}{dt}$ 称为全导数。"
          ],
          "formulas": [
            "\\frac{dz}{dt}=\\frac{\\partial z}{\\partial u}\\cdot\\frac{du}{dt}+\\frac{\\partial z}{\\partial v}\\cdot\\frac{dv}{dt}"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 104 页"
        },
        {
          "id": "c2-8-38",
          "sectionId": "dut-8-4",
          "kind": "formula",
          "title": "推广到中间变量多于两个的情形",
          "brief": "z=f(u,v,w)，u=u(t)、v=v(t)、w=w(t) 时，在类似条件下 dz/dt=(∂z/∂u)(du/dt)+(∂z/∂v)(dv/dt)+(∂z/∂w)(dw/dt)。",
          "body": [
            "定理 1 中的结论可以推广到中间变量多于两个的情形。例如，设 $z=f(u,v,w)$，$u=u(t)$，$v=v(t)$，$w=w(t)$，构成复合函数 $z=f[u(t),v(t),w(t)]$，变量间的相互依赖关系可用图 8-10 表示，则在满足与定理 1 相类似的条件下，有",
            "记忆方法：有几个中间变量，全导数就是几项之和，每一项都是外函数对该中间变量的偏导数乘以该中间变量对 $t$ 的导数。"
          ],
          "formulas": [
            "\\frac{dz}{dt}=\\frac{\\partial z}{\\partial u}\\cdot\\frac{du}{dt}+\\frac{\\partial z}{\\partial v}\\cdot\\frac{dv}{dt}+\\frac{\\partial z}{\\partial w}\\cdot\\frac{dw}{dt}"
          ],
          "exampleIds": [
            "e2-8-31",
            "e2-8-32"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 105 页"
        },
        {
          "id": "c2-8-39",
          "sectionId": "dut-8-4",
          "kind": "method",
          "title": "全导数 dz/dt 与偏导数 ∂z/∂t 的区别",
          "brief": "复合函数中某变量既是中间变量又是自变量时（如 z=uv+sin t），dz/dt 是复合后一元函数对 t 的全导数，∂z/∂t 是复合前函数对 t 的偏导数，求导时该项也要加上。",
          "body": [
            "若 $z=uv+\\sin t$，而 $u=e^t$，$v=\\cos t$，函数的结构图为：$z$ 通过 $u$、$v$ 依赖于 $t$，同时 $z$ 又直接依赖于 $t$（图 8-11）。求全导数时三条路径都要考虑：",
            "注意：本题中 $\\frac{dz}{dt}$ 表示复合以后的一元函数对 $t$ 的全导数，而 $\\frac{\\partial z}{\\partial t}$ 表示复合前的三元函数 $z=uv+\\sin t$ 对第三个自变量 $t$ 的偏导数。",
            "一般地，画出函数的结构图后，“分线相加，连线相乘”：从 $z$ 到 $t$ 有几条路径，全导数就有几项，每条路径上各段导数相乘。"
          ],
          "formulas": [
            "\\frac{dz}{dt}=\\frac{\\partial z}{\\partial u}\\cdot\\frac{du}{dt}+\\frac{\\partial z}{\\partial v}\\cdot\\frac{dv}{dt}+\\frac{\\partial z}{\\partial t}\\cdot\\frac{dt}{dt}"
          ],
          "exampleIds": [
            "e2-8-33"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 108 页",
          "editorNote": "课件此页“注意”中把复合以后的一元函数写作 $z=f[u(t),v(t),w(t)]$，与本例（$z=uv+\\sin t$，$u=e^t$，$v=\\cos t$）不符；此处按本例笼统写为“复合以后的一元函数”，公式与结论与课件一致。"
        },
        {
          "id": "c2-8-40",
          "sectionId": "dut-8-4",
          "kind": "definition",
          "title": "中间变量为多元函数的复合函数",
          "brief": "z=f(u,v)，u=u(x,y)，v=v(x,y) 构成复合函数 z=f[u(x,y),v(x,y)]，它是关于 x、y 的二元函数，依赖关系见图 8-12。",
          "body": [
            "定理 1 可以推广到中间变量是多元函数的情形。例如，中间变量为二元函数的情形：设函数 $z=f(u,v)$，$u=u(x,y)$，$v=v(x,y)$ 构成复合函数 $z=f[u(x,y),v(x,y)]$，变量间的相互依赖关系可用图 8-12 表示。",
            "实质上，函数 $z=f(u,v)$ 是以 $u=u(x,y)$、$v=v(x,y)$ 为中间变量的复合函数，它是关于 $x$、$y$ 的二元函数。利用链式法则求 $\\frac{\\partial z}{\\partial x}$ 与 $\\frac{\\partial z}{\\partial y}$，我们有以下定理。"
          ],
          "formulas": [
            "z=f[u(x,y),v(x,y)]"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 109–110 页"
        },
        {
          "id": "c2-8-41",
          "sectionId": "dut-8-4",
          "kind": "theorem",
          "title": "链式法则（定理 2）",
          "brief": "u=u(x,y)、v=v(x,y) 在点 (x,y) 处有偏导数，z=f(u,v) 在对应点有连续偏导数，则 ∂z/∂x=(∂z/∂u)(∂u/∂x)+(∂z/∂v)(∂v/∂x)，∂z/∂y 类似。",
          "body": [
            "定理 2 设函数 $u=u(x,y)$，$v=v(x,y)$ 在点 $(x,y)$ 处有偏导数 $\\frac{\\partial u}{\\partial x}$，$\\frac{\\partial u}{\\partial y}$，$\\frac{\\partial v}{\\partial x}$，$\\frac{\\partial v}{\\partial y}$；函数 $z=f(u,v)$ 在对应点 $(u,v)$ 处有连续的偏导数 $\\frac{\\partial z}{\\partial u}$，$\\frac{\\partial z}{\\partial v}$，则复合函数 $z=f[u(x,y),v(x,y)]$ 在点 $(x,y)$ 处的偏导数存在，且",
            "规律：$\\frac{\\partial z}{\\partial x}$ 的项数等于 $z$ 到 $x$ 的路径数（中间变量的个数），每条路径上的导数相乘，不同路径相加。"
          ],
          "formulas": [
            "\\frac{\\partial z}{\\partial x}=\\frac{\\partial z}{\\partial u}\\cdot\\frac{\\partial u}{\\partial x}+\\frac{\\partial z}{\\partial v}\\cdot\\frac{\\partial v}{\\partial x}",
            "\\frac{\\partial z}{\\partial y}=\\frac{\\partial z}{\\partial u}\\cdot\\frac{\\partial u}{\\partial y}+\\frac{\\partial z}{\\partial v}\\cdot\\frac{\\partial v}{\\partial y}"
          ],
          "exampleIds": [
            "e2-8-34"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 111 页"
        },
        {
          "id": "c2-8-42",
          "sectionId": "dut-8-4",
          "kind": "formula",
          "title": "推广到中间变量多于两个的情形",
          "brief": "z=f(u,v,w)，u、v、w 均为 x、y 的二元函数时，∂z/∂x 与 ∂z/∂y 各为三项之和。",
          "body": [
            "定理 2 的结论可推广到中间变量多于两个的情形。例如，设 $z=f(u,v,w)$，$u=u(x,y)$，$v=v(x,y)$，$w=w(x,y)$，构成复合函数 $z=f[u(x,y),v(x,y),w(x,y)]$，变量间的相互依赖关系可用图 8-13 表示，则在满足与定理 2 相类似的条件下，有下列公式。"
          ],
          "formulas": [
            "\\frac{\\partial z}{\\partial x}=\\frac{\\partial z}{\\partial u}\\cdot\\frac{\\partial u}{\\partial x}+\\frac{\\partial z}{\\partial v}\\cdot\\frac{\\partial v}{\\partial x}+\\frac{\\partial z}{\\partial w}\\cdot\\frac{\\partial w}{\\partial x}",
            "\\frac{\\partial z}{\\partial y}=\\frac{\\partial z}{\\partial u}\\cdot\\frac{\\partial u}{\\partial y}+\\frac{\\partial z}{\\partial v}\\cdot\\frac{\\partial v}{\\partial y}+\\frac{\\partial z}{\\partial w}\\cdot\\frac{\\partial w}{\\partial y}"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 112 页"
        },
        {
          "id": "c2-8-43",
          "sectionId": "dut-8-4",
          "kind": "theorem",
          "title": "中间变量既有一元也有多元函数（定理 3）",
          "brief": "z=f[u(x,y),v(y)]：∂z/∂x=(∂z/∂u)(∂u/∂x)，∂z/∂y=(∂z/∂u)(∂u/∂y)+(∂z/∂v)(dv/dy)。它是定理 2 的特例：v 与 x 无关，∂v/∂x=0。",
          "body": [
            "定理 3 设函数 $u=u(x,y)$ 在点 $(x,y)$ 具有对 $x$ 及对 $y$ 的偏导数，函数 $v=v(y)$ 在点 $y$ 可导，函数 $z=f(u,v)$ 在对应点 $(u,v)$ 具有连续偏导数，则复合函数 $z=f[u(x,y),v(y)]$（如图 8-14）在对应点 $(x,y)$ 的两个偏导数存在，且有",
            "这类情形实际上是第二种情形的一种特例，即变量 $v$ 与 $x$ 无关，从而 $\\frac{\\partial v}{\\partial x}=0$；又因 $v$ 是 $y$ 的一元函数，所以 $\\frac{\\partial v}{\\partial y}$ 换成 $\\frac{dv}{dy}$，从而有上述结果。"
          ],
          "formulas": [
            "\\frac{\\partial z}{\\partial x}=\\frac{\\partial z}{\\partial u}\\cdot\\frac{\\partial u}{\\partial x}",
            "\\frac{\\partial z}{\\partial y}=\\frac{\\partial z}{\\partial u}\\cdot\\frac{\\partial u}{\\partial y}+\\frac{\\partial z}{\\partial v}\\cdot\\frac{dv}{dy}"
          ],
          "exampleIds": [
            "e2-8-35",
            "e2-8-39"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 115 页"
        },
        {
          "id": "c2-8-44",
          "sectionId": "dut-8-4",
          "kind": "formula",
          "title": "某些中间变量本身又是自变量的情形",
          "brief": "z=f(u,x,y)，u=u(x,y) 时 ∂z/∂x=(∂f/∂u)(∂u/∂x)+∂f/∂x，∂z/∂y=(∂f/∂u)(∂u/∂y)+∂f/∂y；∂z/∂x 与 ∂f/∂x 含义不同。",
          "body": [
            "第三种情形中还会遇到这样的情形：复合函数的某些中间变量本身又是复合函数的自变量。例如，设 $z=f(u,x,y)$，而 $u=u(x,y)$，则构成复合函数 $z=f[u(x,y),x,y]$，此时有",
            "注意 $\\frac{\\partial z}{\\partial x}$ 是把 $y$ 看作常量而对复合函数 $z=f[u(x,y),x,y]$ 关于 $x$ 求偏导数，而 $\\frac{\\partial f}{\\partial x}$ 是把 $u$、$y$ 看作常量而对函数 $f(u,x,y)$ 关于 $x$ 求偏导数，两者不同。$\\frac{\\partial z}{\\partial y}$ 与 $\\frac{\\partial f}{\\partial y}$ 也有类似区别。"
          ],
          "formulas": [
            "z=f[u(x,y),x,y]",
            "\\frac{\\partial z}{\\partial x}=\\frac{\\partial f}{\\partial u}\\cdot\\frac{\\partial u}{\\partial x}+\\frac{\\partial f}{\\partial x}",
            "\\frac{\\partial z}{\\partial y}=\\frac{\\partial f}{\\partial u}\\cdot\\frac{\\partial u}{\\partial y}+\\frac{\\partial f}{\\partial y}"
          ],
          "exampleIds": [
            "e2-8-36"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 117 页"
        },
        {
          "id": "c2-8-45",
          "sectionId": "dut-8-4",
          "kind": "method",
          "title": "复合求导的常用记号 f₁、f₂、f₁₂",
          "brief": "f₁ 表示 f 对第一个变量求偏导，f₂ 表示对第二个变量求偏导，f₁₂ 表示先对第一再对第二个变量求二阶偏导；求高阶偏导数时 f₁、f₂ 仍是复合函数。",
          "body": [
            "注意 在多元函数的复合求导中，为了简便起见，常采用以下记号：$f_1=\\frac{\\partial f(x,y)}{\\partial x}$，$f_2=\\frac{\\partial f(x,y)}{\\partial y}$，$f_{12}=\\frac{\\partial^2 f(x,y)}{\\partial x\\partial y}$，等等。",
            "这里下标 1 表示对第一个变量 $x$ 求偏导数，下标 2 表示对第二个变量 $y$ 求偏导数，同理有 $f_{11}$、$f_{22}$ 等。",
            "求二阶偏导数时，应注意 $f_1$、$f_2$ 仍是复合函数，对它们再求导时仍需使用链式法则。"
          ],
          "formulas": [
            "f_1=\\frac{\\partial f(x,y)}{\\partial x},\\quad f_2=\\frac{\\partial f(x,y)}{\\partial y},\\quad f_{12}=\\frac{\\partial^2 f(x,y)}{\\partial x\\,\\partial y}"
          ],
          "exampleIds": [
            "e2-8-37"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 119 页"
        },
        {
          "id": "c2-8-46",
          "sectionId": "dut-8-4",
          "kind": "method",
          "title": "链式法则的反复应用",
          "brief": "利用链式法则可以把同一函数在不同坐标系下的偏导数联系起来（如极坐标变换下的恒等式），也可以对复合函数逐次求高阶偏导数。",
          "body": [
            "链式法则不仅可以用来求一阶偏导数，还可以用来建立同一函数在不同坐标系下偏导数之间的关系：把 $u=u(x,y)$ 视为极坐标 $r$、$\\theta$ 的复合函数 $u=u(r\\cos\\theta,r\\sin\\theta)$，分别对 $r$、$\\theta$ 求偏导数并平方相加，即可得到下面的恒等式（见例 4）。",
            "对含有抽象函数（如 $w=f(x+y+z,xyz)$）的复合函数求高阶偏导数时，借助 $f_1$、$f_2$ 记号并注意它们仍是复合函数，可逐次应用链式法则（见例 3）。"
          ],
          "formulas": [
            "\\left(\\frac{\\partial u}{\\partial x}\\right)^2+\\left(\\frac{\\partial u}{\\partial y}\\right)^2=\\left(\\frac{\\partial u}{\\partial r}\\right)^2+\\frac{1}{r^2}\\left(\\frac{\\partial u}{\\partial\\theta}\\right)^2"
          ],
          "exampleIds": [
            "e2-8-38"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 122–123 页"
        },
        {
          "id": "c2-8-47",
          "sectionId": "dut-8-4",
          "kind": "theorem",
          "title": "全微分形式的不变性",
          "brief": "z=f(u,v)，u=u(x,y)，v=v(x,y) 均可微时，dz=(∂z/∂x)dx+(∂z/∂y)dy=(∂z/∂u)du+(∂z/∂v)dv，与 u、v 是自变量时的表达式形式完全一致。",
          "body": [
            "根据复合函数求导的链式法则，可得到重要的全微分形式不变性。以二元函数为例，设 $z=f(u,v)$，$u=u(x,y)$，$v=v(x,y)$ 是可微函数，则由全微分定义和链式法则，有",
            "由此可见，尽管现在的 $u$、$v$ 是中间变量，但全微分 $dz$ 与 $x$、$y$ 是自变量时的表达式在形式上完全一致。这个性质称为全微分形式不变性。",
            "在解题时适当应用这个性质，会有很好的效果：先求出 $dz$ 并按 $dx$、$dy$ 合并，$dx$、$dy$ 前的系数就分别是 $\\frac{\\partial z}{\\partial x}$、$\\frac{\\partial z}{\\partial y}$。"
          ],
          "formulas": [
            "dz=\\frac{\\partial z}{\\partial x}dx+\\frac{\\partial z}{\\partial y}dy=\\left(\\frac{\\partial z}{\\partial u}\\cdot\\frac{\\partial u}{\\partial x}+\\frac{\\partial z}{\\partial v}\\cdot\\frac{\\partial v}{\\partial x}\\right)dx+\\left(\\frac{\\partial z}{\\partial u}\\cdot\\frac{\\partial u}{\\partial y}+\\frac{\\partial z}{\\partial v}\\cdot\\frac{\\partial v}{\\partial y}\\right)dy",
            "dz=\\frac{\\partial z}{\\partial u}\\left(\\frac{\\partial u}{\\partial x}dx+\\frac{\\partial u}{\\partial y}dy\\right)+\\frac{\\partial z}{\\partial v}\\left(\\frac{\\partial v}{\\partial x}dx+\\frac{\\partial v}{\\partial y}dy\\right)=\\frac{\\partial z}{\\partial u}du+\\frac{\\partial z}{\\partial v}dv"
          ],
          "exampleIds": [
            "e2-8-40"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 125–126 页"
        }
      ],
      "examples": [
        {
          "id": "e2-8-31",
          "sectionId": "dut-8-4",
          "label": "例 1",
          "problem": "设 $z=u^2+uv+v^2$，而 $u=t^2$，$v=2t+1$，求 $\\frac{dz}{dt}$。",
          "solution": [
            "$\\frac{dz}{dt}=\\frac{\\partial z}{\\partial u}\\cdot\\frac{du}{dt}+\\frac{\\partial z}{\\partial v}\\cdot\\frac{dv}{dt}$",
            "$=(2u+v)\\cdot 2t+(u+2v)\\cdot 2$",
            "$=(2t^2+2t+1)\\cdot 2t+(t^2+4t+2)\\cdot 2$",
            "$=4t^3+6t^2+10t+4$。"
          ],
          "answer": "$\\frac{dz}{dt}=4t^3+6t^2+10t+4$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 106 页"
        },
        {
          "id": "e2-8-32",
          "sectionId": "dut-8-4",
          "label": "例 2",
          "problem": "设 $z=xy$，而 $x=e^t+1$，$y=2e^t-1$，求 $\\frac{dz}{dt}$。",
          "solution": [
            "$\\frac{dz}{dt}=\\frac{\\partial z}{\\partial x}\\cdot\\frac{dx}{dt}+\\frac{\\partial z}{\\partial y}\\cdot\\frac{dy}{dt}$",
            "$=y\\cdot e^t+x\\cdot 2e^t$",
            "$=(4e^t+1)e^t$。"
          ],
          "answer": "$\\frac{dz}{dt}=(4e^t+1)e^t$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 107 页"
        },
        {
          "id": "e2-8-33",
          "sectionId": "dut-8-4",
          "label": "例 3",
          "problem": "设 $z=uv+\\sin t$，而 $u=e^t$，$v=\\cos t$，求 $\\frac{dz}{dt}$。",
          "solution": [
            "函数的结构图为：$z$ 通过 $u$、$v$ 依赖于 $t$，同时 $z$ 直接依赖于 $t$（图 8-11）。",
            "$\\frac{dz}{dt}=\\frac{\\partial z}{\\partial u}\\cdot\\frac{du}{dt}+\\frac{\\partial z}{\\partial v}\\cdot\\frac{dv}{dt}+\\frac{\\partial z}{\\partial t}\\cdot\\frac{dt}{dt}$",
            "$=ve^t-u\\sin t+\\cos t=e^t\\cos t-e^t\\sin t+\\cos t$",
            "$=e^t(\\cos t-\\sin t)+\\cos t$。"
          ],
          "answer": "$\\frac{dz}{dt}=e^t(\\cos t-\\sin t)+\\cos t$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 108 页"
        },
        {
          "id": "e2-8-34",
          "sectionId": "dut-8-4",
          "label": "例 1",
          "problem": "设 $z=ue^v$，而 $u=x^2+y^2$，$v=xy$，求 $\\frac{\\partial z}{\\partial x}$ 和 $\\frac{\\partial z}{\\partial y}$。",
          "solution": [
            "$\\frac{\\partial z}{\\partial x}=\\frac{\\partial z}{\\partial u}\\cdot\\frac{\\partial u}{\\partial x}+\\frac{\\partial z}{\\partial v}\\cdot\\frac{\\partial v}{\\partial x}=e^v\\cdot 2x+ue^v\\cdot y=e^{xy}(2x+x^2y+y^3)$，",
            "$\\frac{\\partial z}{\\partial y}=\\frac{\\partial z}{\\partial u}\\cdot\\frac{\\partial u}{\\partial y}+\\frac{\\partial z}{\\partial v}\\cdot\\frac{\\partial v}{\\partial y}=e^v\\cdot 2y+ue^v\\cdot x=e^{xy}(2y+xy^2+x^3)$。"
          ],
          "answer": "$\\frac{\\partial z}{\\partial x}=e^{xy}(2x+x^2y+y^3)$，$\\frac{\\partial z}{\\partial y}=e^{xy}(2y+xy^2+x^3)$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 113 页"
        },
        {
          "id": "e2-8-35",
          "sectionId": "dut-8-4",
          "label": "例 1",
          "problem": "设函数 $z=e^{u^2+v^2}$，而 $u=x^2\\sin y$，$v=\\cos y$，求 $\\frac{\\partial z}{\\partial x}$ 和 $\\frac{\\partial z}{\\partial y}$。",
          "solution": [
            "$\\frac{\\partial z}{\\partial x}=\\frac{\\partial z}{\\partial u}\\cdot\\frac{\\partial u}{\\partial x}=e^{u^2+v^2}\\cdot 2u\\cdot 2x\\sin y=4x^3\\sin^2 y\\,e^{x^4\\sin^2 y+\\cos^2 y}$；",
            "$\\frac{\\partial z}{\\partial y}=\\frac{\\partial z}{\\partial u}\\cdot\\frac{\\partial u}{\\partial y}+\\frac{\\partial z}{\\partial v}\\cdot\\frac{dv}{dy}=e^{u^2+v^2}\\cdot 2u\\cdot x^2\\cos y+e^{u^2+v^2}\\cdot 2v\\cdot(-\\sin y)$",
            "$=e^{x^4\\sin^2 y+\\cos^2 y}(x^4-1)\\sin 2y$。"
          ],
          "answer": "$\\frac{\\partial z}{\\partial x}=4x^3\\sin^2 y\\,e^{x^4\\sin^2 y+\\cos^2 y}$，$\\frac{\\partial z}{\\partial y}=e^{x^4\\sin^2 y+\\cos^2 y}(x^4-1)\\sin 2y$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 116 页"
        },
        {
          "id": "e2-8-36",
          "sectionId": "dut-8-4",
          "label": "例 2",
          "problem": "设 $u=xy+z$，$z=f(x,y)$，求 $\\frac{\\partial u}{\\partial x}$，$\\frac{\\partial^2 u}{\\partial x^2}$，$\\frac{\\partial^2 u}{\\partial x\\partial y}$。",
          "solution": [
            "$\\frac{\\partial u}{\\partial x}=y+\\frac{\\partial z}{\\partial x}=y+f_x(x,y)$，",
            "$\\frac{\\partial^2 u}{\\partial x^2}=\\frac{\\partial}{\\partial x}\\left(\\frac{\\partial u}{\\partial x}\\right)=\\frac{\\partial}{\\partial x}\\left(y+\\frac{\\partial z}{\\partial x}\\right)=\\frac{\\partial^2 z}{\\partial x^2}=f_{xx}(x,y)$，",
            "$\\frac{\\partial^2 u}{\\partial x\\partial y}=\\frac{\\partial}{\\partial y}\\left(\\frac{\\partial u}{\\partial x}\\right)=\\frac{\\partial}{\\partial y}\\left(y+\\frac{\\partial z}{\\partial x}\\right)=1+\\frac{\\partial^2 z}{\\partial x\\partial y}=1+f_{xy}(x,y)$。"
          ],
          "answer": "$\\frac{\\partial u}{\\partial x}=y+f_x(x,y)$，$\\frac{\\partial^2 u}{\\partial x^2}=f_{xx}(x,y)$，$\\frac{\\partial^2 u}{\\partial x\\partial y}=1+f_{xy}(x,y)$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 118 页"
        },
        {
          "id": "e2-8-37",
          "sectionId": "dut-8-4",
          "label": "例 3",
          "problem": "设 $w=f(x+y+z,xyz)$，其中函数 $f$ 有二阶连续偏导数，求 $\\frac{\\partial w}{\\partial x}$ 和 $\\frac{\\partial^2 w}{\\partial x\\partial z}$。",
          "solution": [
            "设 $u=x+y+z$，$v=xyz$，则函数 $w=f(x+y+z,xyz)$ 由函数 $w=f(u,v)$，$u=x+y+z$，$v=xyz$ 复合而成。由函数的结构图（图 8-15），有",
            "$\\frac{\\partial w}{\\partial x}=\\frac{\\partial f}{\\partial u}\\cdot\\frac{\\partial u}{\\partial x}+\\frac{\\partial f}{\\partial v}\\cdot\\frac{\\partial v}{\\partial x}=f_1'+yzf_2'$，",
            "$\\frac{\\partial^2 w}{\\partial x\\partial z}=\\frac{\\partial}{\\partial z}(f_1'+yzf_2')=\\frac{\\partial f_1'}{\\partial z}+yf_2'+yz\\frac{\\partial f_2'}{\\partial z}$。",
            "求 $\\frac{\\partial f_1'}{\\partial z}$、$\\frac{\\partial f_2'}{\\partial z}$ 时，应注意 $f_1'$ 和 $f_2'$ 仍是复合函数，故有",
            "$\\frac{\\partial f_1'}{\\partial z}=\\frac{\\partial f_1'}{\\partial u}\\cdot\\frac{\\partial u}{\\partial z}+\\frac{\\partial f_1'}{\\partial v}\\cdot\\frac{\\partial v}{\\partial z}=f_{11}+xyf_{12}$，",
            "$\\frac{\\partial f_2'}{\\partial z}=\\frac{\\partial f_2'}{\\partial u}\\cdot\\frac{\\partial u}{\\partial z}+\\frac{\\partial f_2'}{\\partial v}\\cdot\\frac{\\partial v}{\\partial z}=f_{21}+xyf_{22}$。",
            "因为函数 $f$ 有二阶连续偏导数，所以 $f_{12}=f_{21}$，于是",
            "$\\frac{\\partial^2 w}{\\partial x\\partial z}=f_{11}+xyf_{12}+yf_2'+yz(f_{21}+xyf_{22})=f_{11}+y(x+z)f_{12}+xy^2zf_{22}+yf_2'$。"
          ],
          "answer": "$\\frac{\\partial w}{\\partial x}=f_1'+yzf_2'$；$\\frac{\\partial^2 w}{\\partial x\\partial z}=f_{11}+y(x+z)f_{12}+xy^2zf_{22}+yf_2'$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 120–121 页"
        },
        {
          "id": "e2-8-38",
          "sectionId": "dut-8-4",
          "label": "例 4",
          "problem": "设函数 $u=u(x,y)$ 可微，在极坐标变换 $x=r\\cos\\theta$，$y=r\\sin\\theta$ 下，证明 $\\left(\\frac{\\partial u}{\\partial x}\\right)^2+\\left(\\frac{\\partial u}{\\partial y}\\right)^2=\\left(\\frac{\\partial u}{\\partial r}\\right)^2+\\frac{1}{r^2}\\left(\\frac{\\partial u}{\\partial\\theta}\\right)^2$。",
          "solution": [
            "为方便起见，我们从欲证等式的右端出发来证明。把函数 $u$ 视为 $r$、$\\theta$ 的复合函数，即 $u=u(r\\cos\\theta,r\\sin\\theta)$，则",
            "$\\frac{\\partial u}{\\partial r}=\\frac{\\partial u}{\\partial x}\\cdot\\frac{\\partial x}{\\partial r}+\\frac{\\partial u}{\\partial y}\\cdot\\frac{\\partial y}{\\partial r}=\\frac{\\partial u}{\\partial x}\\cos\\theta+\\frac{\\partial u}{\\partial y}\\sin\\theta$，",
            "$\\frac{\\partial u}{\\partial\\theta}=\\frac{\\partial u}{\\partial x}\\cdot\\frac{\\partial x}{\\partial\\theta}+\\frac{\\partial u}{\\partial y}\\cdot\\frac{\\partial y}{\\partial\\theta}=\\frac{\\partial u}{\\partial x}(-r\\sin\\theta)+\\frac{\\partial u}{\\partial y}r\\cos\\theta$。",
            "所以",
            "$\\left(\\frac{\\partial u}{\\partial r}\\right)^2+\\frac{1}{r^2}\\left(\\frac{\\partial u}{\\partial\\theta}\\right)^2=\\left(\\frac{\\partial u}{\\partial x}\\cos\\theta+\\frac{\\partial u}{\\partial y}\\sin\\theta\\right)^2+\\frac{1}{r^2}\\left(\\frac{\\partial u}{\\partial x}(-r\\sin\\theta)+\\frac{\\partial u}{\\partial y}r\\cos\\theta\\right)^2$",
            "$=\\left(\\frac{\\partial u}{\\partial x}\\right)^2+\\left(\\frac{\\partial u}{\\partial y}\\right)^2$，得证。"
          ],
          "answer": "等式 $\\left(\\frac{\\partial u}{\\partial x}\\right)^2+\\left(\\frac{\\partial u}{\\partial y}\\right)^2=\\left(\\frac{\\partial u}{\\partial r}\\right)^2+\\frac{1}{r^2}\\left(\\frac{\\partial u}{\\partial\\theta}\\right)^2$ 成立。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 122–123 页",
          "editorNote": "课件第 122 页把 $\\frac{\\partial u}{\\partial r}=\\frac{\\partial u}{\\partial x}\\cos\\theta+\\frac{\\partial u}{\\partial v}\\sin\\theta$ 的第二项分母误写为 $v$，与本式其余各项及下一页代入结果（$\\frac{\\partial u}{\\partial y}\\sin\\theta$）不符，此处按正确记号 $\\frac{\\partial u}{\\partial y}$ 书写。"
        },
        {
          "id": "e2-8-39",
          "sectionId": "dut-8-4",
          "label": "提升训练营 例 1",
          "problem": "设 $z=y\\varphi(x^2-y^2)$，其中 $\\varphi$ 为可导函数，验证：$y\\frac{\\partial z}{\\partial x}+x\\frac{\\partial z}{\\partial y}=\\frac{x}{y}z$。",
          "solution": [
            "计算偏导数：$\\frac{\\partial z}{\\partial x}=y\\cdot\\varphi'(x^2-y^2)\\cdot 2x=2xy\\varphi'(x^2-y^2)$，",
            "$\\frac{\\partial z}{\\partial y}=\\varphi(x^2-y^2)+y\\cdot\\varphi'(x^2-y^2)\\cdot(-2y)=\\varphi(x^2-y^2)-2y^2\\varphi'(x^2-y^2)$。",
            "上式代入 $y\\frac{\\partial z}{\\partial x}+x\\frac{\\partial z}{\\partial y}$ 得：$y\\cdot 2xy\\varphi'(x^2-y^2)+x[\\varphi(x^2-y^2)-2y^2\\varphi'(x^2-y^2)]=x\\varphi(x^2-y^2)$，",
            "而 $\\frac{x}{y}z=\\frac{x}{y}\\cdot y\\varphi(x^2-y^2)=x\\varphi(x^2-y^2)$，故等式成立。"
          ],
          "answer": "等式 $y\\frac{\\partial z}{\\partial x}+x\\frac{\\partial z}{\\partial y}=\\frac{x}{y}z$ 成立。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 129 页"
        },
        {
          "id": "e2-8-40",
          "sectionId": "dut-8-4",
          "label": "例 1",
          "problem": "设 $z=e^u\\sin v$，$u=xy$，$v=x+y$，利用全微分形式的不变性求 $\\frac{\\partial z}{\\partial x}$ 和 $\\frac{\\partial z}{\\partial y}$。",
          "solution": [
            "$dz=d(e^u\\sin v)=e^u\\sin v\\,du+e^u\\cos v\\,dv$。",
            "因 $du=d(xy)=y\\,dx+x\\,dy$，$dv=d(x+y)=dx+dy$，代入并合并含 $dx$ 和 $dy$ 的项，得",
            "$dz=e^u(y\\sin v+\\cos v)dx+e^u(x\\sin v+\\cos v)dy$，",
            "即 $\\frac{\\partial z}{\\partial x}dx+\\frac{\\partial z}{\\partial y}dy=e^{xy}[y\\sin(x+y)+\\cos(x+y)]dx+e^{xy}[x\\sin(x+y)+\\cos(x+y)]dy$，",
            "所以 $\\frac{\\partial z}{\\partial x}=e^{xy}[y\\sin(x+y)+\\cos(x+y)]$，$\\frac{\\partial z}{\\partial y}=e^{xy}[x\\sin(x+y)+\\cos(x+y)]$。"
          ],
          "answer": "$\\frac{\\partial z}{\\partial x}=e^{xy}[y\\sin(x+y)+\\cos(x+y)]$，$\\frac{\\partial z}{\\partial y}=e^{xy}[x\\sin(x+y)+\\cos(x+y)]$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 127–128 页"
        }
      ]
    },
    {
      "id": "dut-8-5",
      "chapterId": "dut-ch8",
      "number": "8.5",
      "title": "一个方程所确定的隐函数及其求导",
      "intro": "给出二元方程 F(x,y)=0 与三元方程 F(x,y,z)=0 所确定的隐函数存在定理（定理 1、定理 2），推导 dy/dx=−F_x/F_y、∂z/∂x=−F_x/F_z、∂z/∂y=−F_y/F_z 以及隐函数的二阶导数公式，并说明用复合函数求导法和微分法求隐函数偏导数的做法。",
      "sources": [
        "高等数学（下）课件-第8章.pptx"
      ],
      "cards": [
        {
          "id": "c2-8-48",
          "sectionId": "dut-8-5",
          "kind": "theorem",
          "title": "二元方程的隐函数存在定理（定理 1）",
          "brief": "F(x,y) 在 P₀ 邻域内有连续偏导数，F(x₀,y₀)=0，F_y(x₀,y₀)≠0，则 F(x,y)=0 在该邻域内唯一确定连续且可导的 y=f(x)（y₀=f(x₀)），且 dy/dx=−F_x/F_y。",
          "body": [
            "定理 1 设函数 $F(x,y)$ 在点 $P_0(x_0,y_0)$ 的某一邻域 $U(P_0)$ 内具有连续的偏导数，且 $F_y(x_0,y_0)\\neq 0$，$F(x_0,y_0)=0$，则方程 $F(x,y)=0$ 在点 $(x_0,y_0)$ 的某一邻域内恒能唯一确定一个连续且具有连续导数的函数 $y=f(x)$，它满足 $y_0=f(x_0)$，并有导数公式。",
            "这个定理不做严格证明，下面仅对上式给出推导：将方程 $F(x,y)=0$ 所确定的函数 $y=f(x)$ 代入该方程，得 $F[x,f(x)]=0$，利用复合函数求导法则在上述方程两端对 $x$ 求导，得 $\\frac{\\partial F}{\\partial x}+\\frac{\\partial F}{\\partial y}\\cdot\\frac{dy}{dx}=0$。",
            "由于 $F_y$ 连续，且 $F_y(x_0,y_0)\\neq 0$，故存在 $(x_0,y_0)$ 的一个邻域，在这个邻域内 $F_y\\neq 0$，于是得 $\\frac{dy}{dx}=-\\frac{F_x}{F_y}$。"
          ],
          "formulas": [
            "\\frac{dy}{dx}=-\\frac{F_x}{F_y}",
            "\\frac{\\partial F}{\\partial x}+\\frac{\\partial F}{\\partial y}\\cdot\\frac{dy}{dx}=0"
          ],
          "exampleIds": [
            "e2-8-41",
            "e2-8-42"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 132–133 页"
        },
        {
          "id": "c2-8-49",
          "sectionId": "dut-8-5",
          "kind": "formula",
          "title": "隐函数的二阶导数公式",
          "brief": "对 −F_x/F_y 继续用复合求导法则，得 d²y/dx²=−(F_xx F_y²−2F_xy F_x F_y+F_yy F_x²)/F_y³。",
          "body": [
            "将 $\\frac{dy}{dx}=-\\frac{F_x}{F_y}$ 两端视为 $x$ 的函数，继续利用复合求导法则在上式两边求导，可求得隐函数的二阶导数：",
            "其中第一步是把 $-\\frac{F_x}{F_y}$ 看作 $x$、$y$ 的函数，而 $y$ 又是 $x$ 的函数，故对 $x$ 的全导数等于对 $x$ 的偏导数加上对 $y$ 的偏导数乘以 $\\frac{dy}{dx}$；第二步利用 $F_{xy}=F_{yx}$（偏导数连续），并把 $\\frac{dy}{dx}=-\\frac{F_x}{F_y}$ 代入化简。"
          ],
          "formulas": [
            "\\frac{d^2y}{dx^2}=\\frac{\\partial}{\\partial x}\\left(-\\frac{F_x}{F_y}\\right)+\\frac{\\partial}{\\partial y}\\left(-\\frac{F_x}{F_y}\\right)\\cdot\\frac{dy}{dx}",
            "\\frac{d^2y}{dx^2}=-\\frac{F_{xx}F_y-F_{yx}F_x}{F_y^2}-\\frac{F_{xy}F_y-F_{yy}F_x}{F_y^2}\\cdot\\left(-\\frac{F_x}{F_y}\\right)=-\\frac{F_{xx}F_y^2-2F_{xy}F_xF_y+F_{yy}F_x^2}{F_y^3}"
          ],
          "exampleIds": [
            "e2-8-41"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 134 页"
        },
        {
          "id": "c2-8-50",
          "sectionId": "dut-8-5",
          "kind": "theorem",
          "title": "三元方程的隐函数存在定理（定理 2）",
          "brief": "F(x,y,z) 在 (x₀,y₀,z₀) 邻域内有连续偏导数，F(x₀,y₀,z₀)=0，F_z(x₀,y₀,z₀)≠0，则 F(x,y,z)=0 唯一确定具有连续偏导数的 z=f(x,y)，且 ∂z/∂x=−F_x/F_z，∂z/∂y=−F_y/F_z。",
          "body": [
            "既然一个二元方程 $F(x,y)=0$ 可以确定一个一元隐函数，那么一个三元方程 $F(x,y,z)=0$ 就有可能确定一个二元隐函数，此时我们有下面的定理。",
            "定理 2 设函数 $F(x,y,z)$ 在点 $(x_0,y_0,z_0)$ 的某一邻域内有连续的偏导数，$F(x_0,y_0,z_0)=0$，$F_z(x_0,y_0,z_0)\\neq 0$，则方程 $F(x,y,z)=0$ 在点 $(x_0,y_0,z_0)$ 的某一邻域内恒能唯一确定一个连续且具有连续偏导数的函数 $z=f(x,y)$，它满足条件 $z_0=f(x_0,y_0)$，并有求导公式。",
            "推导：将方程 $F(x,y,z)=0$ 所确定的函数 $z=f(x,y)$ 代入，得 $F(x,y,f(x,y))=0$，利用复合求导法则在方程两边分别对 $x$、$y$ 求导，得 $F_x+F_z\\cdot\\frac{\\partial z}{\\partial x}=0$，$F_y+F_z\\cdot\\frac{\\partial z}{\\partial y}=0$。由于 $F_z$ 连续，且 $F_z(x_0,y_0,z_0)\\neq 0$，故存在点 $(x_0,y_0,z_0)$ 的一个邻域，在这个邻域内 $F_z\\neq 0$，于是解出偏导数公式。"
          ],
          "formulas": [
            "\\frac{\\partial z}{\\partial x}=-\\frac{F_x}{F_z},\\qquad \\frac{\\partial z}{\\partial y}=-\\frac{F_y}{F_z}",
            "F_x+F_z\\cdot\\frac{\\partial z}{\\partial x}=0,\\qquad F_y+F_z\\cdot\\frac{\\partial z}{\\partial y}=0"
          ],
          "exampleIds": [
            "e2-8-43"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 138–139 页"
        },
        {
          "id": "c2-8-51",
          "sectionId": "dut-8-5",
          "kind": "method",
          "title": "隐函数求导的复合求导法与微分法",
          "brief": "除套用公式外，也可把 z 视为 x、y 的函数，在方程两端直接对 x（或 y）求导（注意 z 的偏导数项），或对方程两端取微分后整理出 dz，从而得到偏导数。",
          "body": [
            "注意 隐函数的求导也可以利用复合函数求导法和微分法求得两个一阶偏导数。",
            "复合函数求导法：把方程中的 $z$ 看作 $x$、$y$ 的函数，方程两端分别对 $x$、$y$ 求导，整理即得 $\\frac{\\partial z}{\\partial x}$、$\\frac{\\partial z}{\\partial y}$（见例 3）。",
            "微分法：方程两端取微分，整理成 $dz=A\\,dx+B\\,dy$ 的形式，则 $\\frac{\\partial z}{\\partial x}=A$，$\\frac{\\partial z}{\\partial y}=B$。"
          ],
          "exampleIds": [
            "e2-8-43"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 140–141 页"
        },
        {
          "id": "c2-8-52",
          "sectionId": "dut-8-5",
          "kind": "method",
          "title": "方程组所确定的隐函数组的求导推导",
          "brief": "把 u=u(x,y)、v=v(x,y) 代入方程组得恒等式，两边对 x 求导得关于 ∂u/∂x、∂v/∂x 的线性方程组，解之即得偏导数。",
          "body": [
            "下面我们将隐函数存在定理进一步推广到方程组的情形。设方程组 $F(x,y,u,v)=0$，$G(x,y,u,v)=0$ 确定了隐函数组 $u=u(x,y)$，$v=v(x,y)$，我们来推导求函数 $u$、$v$ 的偏导数的公式。",
            "将方程组所确定的隐函数组 $u=u(x,y)$，$v=v(x,y)$ 代入方程组，得恒等式 $F(x,y,u(x,y),v(x,y))\\equiv 0$，$G(x,y,u(x,y),v(x,y))\\equiv 0$。",
            "将恒等式两边对 $x$ 求导，应用复合函数求导法则得关于 $\\frac{\\partial u}{\\partial x}$、$\\frac{\\partial v}{\\partial x}$ 的二元一次方程组，解此方程组，即得偏导数公式（用行列式表示如下，其中分母为雅可比行列式 $J$）。"
          ],
          "formulas": [
            "\\begin{cases} F(x,y,u,v)=0,\\\\ G(x,y,u,v)=0,\\end{cases}\\quad\\text{确定}\\quad u=u(x,y),\\ v=v(x,y)",
            "\\begin{cases} F_x+F_u\\frac{\\partial u}{\\partial x}+F_v\\frac{\\partial v}{\\partial x}=0,\\\\ G_x+G_u\\frac{\\partial u}{\\partial x}+G_v\\frac{\\partial v}{\\partial x}=0,\\end{cases}",
            "\\frac{\\partial u}{\\partial x}=-\\frac{\\begin{vmatrix}F_x & F_v\\\\ G_x & G_v\\end{vmatrix}}{\\begin{vmatrix}F_u & F_v\\\\ G_u & G_v\\end{vmatrix}},\\qquad \\frac{\\partial v}{\\partial x}=-\\frac{\\begin{vmatrix}F_u & F_x\\\\ G_u & G_x\\end{vmatrix}}{\\begin{vmatrix}F_u & F_v\\\\ G_u & G_v\\end{vmatrix}}"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 143–144 页",
          "editorNote": "课件第 144 页 $\\frac{\\partial u}{\\partial x}$ 表达式中分母行列式的左下元素被印为 $G_{[?]}$，结合下一页的雅可比行列式 $J=\\begin{vmatrix}F_u & F_v\\\\ G_u & G_v\\end{vmatrix}$ 可知应为 $G_u$，此处按正确记号书写。"
        },
        {
          "id": "c2-8-53",
          "sectionId": "dut-8-5",
          "kind": "definition",
          "title": "雅可比行列式",
          "brief": "行列式 |F_u F_v; G_u G_v| 称为函数 F、G 的雅可比行列式，记作 J=∂(F,G)/∂(u,v)，公式中要求 J≠0。",
          "body": [
            "其中行列式 $\\begin{vmatrix}F_u & F_v\\\\ G_u & G_v\\end{vmatrix}$ 称为函数 $F$、$G$ 的雅可比行列式，记为 $J=\\frac{\\partial(F,G)}{\\partial(u,v)}$。",
            "利用这种记法，上述求得的 $\\frac{\\partial u}{\\partial x}$、$\\frac{\\partial v}{\\partial x}$ 可写成",
            "同理可得 $\\frac{\\partial u}{\\partial y}=-\\frac{1}{J}\\frac{\\partial(F,G)}{\\partial(y,v)}$，$\\frac{\\partial v}{\\partial y}=-\\frac{1}{J}\\frac{\\partial(F,G)}{\\partial(u,y)}$。"
          ],
          "formulas": [
            "J=\\frac{\\partial(F,G)}{\\partial(u,v)}=\\begin{vmatrix}F_u & F_v\\\\ G_u & G_v\\end{vmatrix}\\neq 0",
            "\\frac{\\partial u}{\\partial x}=-\\frac{\\dfrac{\\partial(F,G)}{\\partial(x,v)}}{\\dfrac{\\partial(F,G)}{\\partial(u,v)}}=-\\frac{1}{J}\\frac{\\partial(F,G)}{\\partial(x,v)},\\qquad \\frac{\\partial v}{\\partial x}=-\\frac{\\dfrac{\\partial(F,G)}{\\partial(u,x)}}{\\dfrac{\\partial(F,G)}{\\partial(u,v)}}=-\\frac{1}{J}\\frac{\\partial(F,G)}{\\partial(u,x)}"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 145–146 页"
        },
        {
          "id": "c2-8-54",
          "sectionId": "dut-8-5",
          "kind": "formula",
          "title": "隐函数组的偏导数公式及记忆规律",
          "brief": "四个偏导数都是前面冠以负号的分数，分母总是 J=∂(F,G)/∂(u,v)；求某个函数对某个变量的偏导数，只需把 J 中该函数换为该变量。",
          "body": [
            "虽然这些公式比较复杂，但有规律可循。事实上，每一个偏导数的表达式都是一个前面冠以负号的分数，其分母总是函数 $F$、$G$ 的雅可比行列式 $\\frac{\\partial(F,G)}{\\partial(u,v)}$。",
            "而 $\\frac{\\partial u}{\\partial x}$ 的分子只要把 $\\frac{\\partial(F,G)}{\\partial(u,v)}$ 中的 $u$ 换成 $x$，$\\frac{\\partial v}{\\partial x}$ 的分子只要把 $\\frac{\\partial(F,G)}{\\partial(u,v)}$ 中的 $v$ 换成 $x$，$\\frac{\\partial u}{\\partial y}$ 及 $\\frac{\\partial v}{\\partial y}$ 的分子可类似得到。"
          ],
          "formulas": [
            "\\frac{\\partial u}{\\partial x}=-\\frac{1}{J}\\frac{\\partial(F,G)}{\\partial(x,v)},\\qquad \\frac{\\partial v}{\\partial x}=-\\frac{1}{J}\\frac{\\partial(F,G)}{\\partial(u,x)}",
            "\\frac{\\partial u}{\\partial y}=-\\frac{1}{J}\\frac{\\partial(F,G)}{\\partial(y,v)},\\qquad \\frac{\\partial v}{\\partial y}=-\\frac{1}{J}\\frac{\\partial(F,G)}{\\partial(u,y)}"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 146–148 页"
        },
        {
          "id": "c2-8-55",
          "sectionId": "dut-8-5",
          "kind": "theorem",
          "title": "方程组的隐函数存在定理（定理 3）",
          "brief": "F、G 在 P₀ 邻域内有连续偏导数，F(P₀)=G(P₀)=0，且 J=∂(F,G)/∂(u,v) 在 P₀ 处不为零，则方程组在 P₀ 邻域内唯一确定连续函数组 u=u(x,y)，v=v(x,y)。",
          "body": [
            "定理 3 设函数 $F(x,y,u,v)$，$G(x,y,u,v)$ 在点 $P_0(x_0,y_0,u_0,v_0)$ 的某一邻域内具有对各变量的连续偏导数，又 $F(x_0,y_0,u_0,v_0)=0$，$G(x_0,y_0,u_0,v_0)=0$，且雅可比行列式 $J=\\frac{\\partial(F,G)}{\\partial(u,v)}$ 在点 $P_0(x_0,y_0,u_0,v_0)$ 处不等于零，",
            "则方程组在点 $P_0$ 的某一邻域内能唯一确定一组连续函数 $u=u(x,y)$，$v=v(x,y)$，满足 $u_0=u(x_0,y_0)$，$v_0=v(x_0,y_0)$，其偏导数由前面的公式给出。",
            "在实际计算中，可以不必直接套用公式，关键是要掌握求隐函数方程组求偏导数的方法：对方程组两边求导，解线性方程组。"
          ],
          "formulas": [
            "\\begin{cases}F(x,y,u,v)=0,\\\\ G(x,y,u,v)=0\\end{cases}\\Rightarrow u=u(x,y),\\ v=v(x,y),\\qquad J=\\frac{\\partial(F,G)}{\\partial(u,v)}\\neq 0"
          ],
          "exampleIds": [
            "e2-8-44",
            "e2-8-45"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 147–148 页"
        }
      ],
      "examples": [
        {
          "id": "e2-8-41",
          "sectionId": "dut-8-5",
          "label": "例 1",
          "problem": "验证方程 $x^2+y^2-1=0$ 在点 $(0,1)$ 的某邻域内能唯一确定一个有连续导数，且当 $x=0$、$y=1$ 时的隐函数 $y=f(x)$，求该函数的一阶和二阶导数在 $x=0$ 处的值。",
          "solution": [
            "令 $F(x,y)=x^2+y^2-1$，则 $F_x=2x$，$F_y=2y$，$F_x(0,1)=0$，$F_y(0,1)=2\\neq 0$。",
            "根据定理 1 知，方程 $x^2+y^2-1=0$ 在点 $(0,1)$ 的某邻域内能唯一确定一个有连续导数且当 $x=0$、$y=1$ 时的隐函数 $y=f(x)$，则有",
            "$\\frac{dy}{dx}=-\\frac{F_x}{F_y}=-\\frac{x}{y}$，$\\left.\\frac{dy}{dx}\\right|_{\\substack{x=0\\\\y=1}}=0$；",
            "$\\frac{d^2y}{dx^2}=-\\frac{y-xy'}{y^2}=-\\frac{y-x\\left(-\\frac{x}{y}\\right)}{y^2}=-\\frac{y^2+x^2}{y^3}=-\\frac{1}{y^3}$，$\\left.\\frac{d^2y}{dx^2}\\right|_{\\substack{x=0\\\\y=1}}=-1$。"
          ],
          "answer": "$\\left.\\frac{dy}{dx}\\right|_{x=0}=0$，$\\left.\\frac{d^2y}{dx^2}\\right|_{x=0}=-1$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 135–136 页"
        },
        {
          "id": "e2-8-42",
          "sectionId": "dut-8-5",
          "label": "例 2",
          "problem": "设 $y=y(x)$ 是由方程 $x^2-y+1=e^y$ 所确定的隐函数，求 $\\frac{dy}{dx}$。",
          "solution": [
            "令 $F(x,y)=x^2-y+1-e^y$，则 $F_x=2x$，$F_y=-1-e^y$，",
            "利用公式得 $\\frac{dy}{dx}=-\\frac{F_x}{F_y}=-\\frac{2x}{-1-e^y}$。"
          ],
          "answer": "$\\frac{dy}{dx}=-\\frac{2x}{-1-e^y}=\\frac{2x}{1+e^y}$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 137 页"
        },
        {
          "id": "e2-8-43",
          "sectionId": "dut-8-5",
          "label": "例 3",
          "problem": "设 $x^2+y^2+z^2-4z=0$，求 $\\frac{\\partial z}{\\partial x}$，$\\frac{\\partial z}{\\partial y}$，$\\frac{\\partial^2 z}{\\partial x^2}$。",
          "solution": [
            "令 $F(x,y,z)=x^2+y^2+z^2-4z$，则 $F_x=2x$，$F_y=2y$，$F_z=2z-4$。",
            "利用公式得 $\\frac{\\partial z}{\\partial x}=-\\frac{F_x}{F_z}=\\frac{x}{2-z}$，$\\frac{\\partial z}{\\partial y}=-\\frac{F_y}{F_z}=\\frac{y}{2-z}$，",
            "$\\frac{\\partial^2 z}{\\partial x^2}=\\frac{(2-z)+x\\frac{\\partial z}{\\partial x}}{(2-z)^2}=\\frac{(2-z)+x\\cdot\\frac{x}{2-z}}{(2-z)^2}=\\frac{(2-z)^2+x^2}{(2-z)^3}$。",
            "另解（复合函数求导法）：$x^2+y^2+z^2-4z=0$ 两端对 $x$ 求导，得 $2x+2z\\frac{\\partial z}{\\partial x}-4\\frac{\\partial z}{\\partial x}=0$，整理得 $\\frac{\\partial z}{\\partial x}=\\frac{x}{2-z}$；同理，两端对 $y$ 求导，得 $2y+2z\\frac{\\partial z}{\\partial y}-4\\frac{\\partial z}{\\partial y}=0$，整理得 $\\frac{\\partial z}{\\partial y}=\\frac{y}{2-z}$。",
            "另解（微分法）：$x^2+y^2+z^2-4z=0$ 两端微分，得 $2x\\,dx+2y\\,dy+(2z-4)\\,dz=0$，整理得 $dz=\\frac{x}{2-z}dx+\\frac{y}{2-z}dy$，故 $\\frac{\\partial z}{\\partial x}=\\frac{x}{2-z}$，$\\frac{\\partial z}{\\partial y}=\\frac{y}{2-z}$。"
          ],
          "answer": "$\\frac{\\partial z}{\\partial x}=\\frac{x}{2-z}$，$\\frac{\\partial z}{\\partial y}=\\frac{y}{2-z}$，$\\frac{\\partial^2 z}{\\partial x^2}=\\frac{(2-z)^2+x^2}{(2-z)^3}$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 140–141 页"
        },
        {
          "id": "e2-8-44",
          "sectionId": "dut-8-5",
          "label": "例 1",
          "problem": "设 $xu-yv=0$，$yu+xv=1$，求 $\\frac{\\partial u}{\\partial x}$，$\\frac{\\partial u}{\\partial y}$，$\\frac{\\partial v}{\\partial x}$，$\\frac{\\partial v}{\\partial y}$。",
          "solution": [
            "利用定理 3 推导公式的方法来求解，将所给方程的两边对 $x$ 求导并移项，得",
            "$\\begin{cases}x\\frac{\\partial u}{\\partial x}-y\\frac{\\partial v}{\\partial x}=-u,\\\\ y\\frac{\\partial u}{\\partial x}+x\\frac{\\partial v}{\\partial x}=-v,\\end{cases}$",
            "在 $J=\\begin{vmatrix}x & -y\\\\ y & x\\end{vmatrix}=x^2+y^2\\neq 0$ 的条件下，",
            "$\\frac{\\partial u}{\\partial x}=\\frac{\\begin{vmatrix}-u & -y\\\\ -v & x\\end{vmatrix}}{\\begin{vmatrix}x & -y\\\\ y & x\\end{vmatrix}}=-\\frac{xu+yv}{x^2+y^2}$，$\\frac{\\partial v}{\\partial x}=\\frac{\\begin{vmatrix}x & -u\\\\ y & -v\\end{vmatrix}}{\\begin{vmatrix}x & -y\\\\ y & x\\end{vmatrix}}=\\frac{yu-xv}{x^2+y^2}$。",
            "将所给方程的两边对 $y$ 求导，用同样方法在 $J=x^2+y^2\\neq 0$ 的条件下可得",
            "$\\frac{\\partial u}{\\partial y}=\\frac{xv-yu}{x^2+y^2}$，$\\frac{\\partial v}{\\partial y}=-\\frac{xu+yv}{x^2+y^2}$。"
          ],
          "answer": "$\\frac{\\partial u}{\\partial x}=-\\frac{xu+yv}{x^2+y^2}$，$\\frac{\\partial u}{\\partial y}=\\frac{xv-yu}{x^2+y^2}$，$\\frac{\\partial v}{\\partial x}=\\frac{yu-xv}{x^2+y^2}$，$\\frac{\\partial v}{\\partial y}=-\\frac{xu+yv}{x^2+y^2}$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 149–150 页"
        },
        {
          "id": "e2-8-45",
          "sectionId": "dut-8-5",
          "label": "提升训练营 例 1",
          "problem": "设 $u=f\\left(x-y,\\frac{yz}{x}\\right)$，其中 $z=z(x,y)$ 是由方程 $F(x,y,z)=0$ 确定的隐函数，求 $\\frac{\\partial u}{\\partial x}$，$\\frac{\\partial u}{\\partial y}$，其中函数 $f$、$F$ 均有一阶连续偏导数，$F_z\\neq 0$。",
          "solution": [
            "由多元函数求导的链式法则得",
            "$\\frac{\\partial u}{\\partial x}=f_1+f_2\\left(-\\frac{yz}{x^2}+\\frac{y}{x}\\frac{\\partial z}{\\partial x}\\right)$，$\\frac{\\partial u}{\\partial y}=-f_1+f_2\\left(\\frac{z}{x}+\\frac{y}{x}\\frac{\\partial z}{\\partial y}\\right)$。",
            "而由隐函数求导公式，$\\frac{\\partial z}{\\partial x}=-\\frac{F_x}{F_z}$，$\\frac{\\partial z}{\\partial y}=-\\frac{F_y}{F_z}$，代入上式，得",
            "$\\frac{\\partial u}{\\partial x}=f_1-\\frac{yz}{x^2}f_2-\\frac{yF_x}{xF_z}f_2$，$\\frac{\\partial u}{\\partial y}=-f_1+\\frac{z}{x}f_2-\\frac{yF_y}{xF_z}f_2$。"
          ],
          "answer": "$\\frac{\\partial u}{\\partial x}=f_1-\\frac{yz}{x^2}f_2-\\frac{yF_x}{xF_z}f_2$，$\\frac{\\partial u}{\\partial y}=-f_1+\\frac{z}{x}f_2-\\frac{yF_y}{xF_z}f_2$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 151 页",
          "editorNote": "推导末行把 $\\frac{\\partial u}{\\partial y}$ 的最后一项写作 $+\\frac{yF_y}{xF_z}f_2$，但由上一行 $\\frac{y}{x}\\frac{\\partial z}{\\partial y}=\\frac{y}{x}\\cdot\\left(-\\frac{F_y}{F_z}\\right)$ 可知该项应为负号，此处按正确符号书写。"
        }
      ]
    },
    {
      "id": "dut-8-6",
      "chapterId": "dut-ch8",
      "number": "8.6",
      "title": "方向导数",
      "intro": "为描述函数在一点沿任一方向的变化率，引入方向导数的定义，说明它与偏导数的关系（偏导数是沿坐标轴方向的方向导数，但方向导数是单侧极限），证明可微时方向导数存在且 ∂z/∂l=f_x cos α+f_y sin α，并推广到三元函数。",
      "sources": [
        "高等数学（下）课件-第8章.pptx"
      ],
      "cards": [
        {
          "id": "c2-8-56",
          "sectionId": "dut-8-6",
          "kind": "definition",
          "title": "方向导数的定义",
          "brief": "设 l 是从 P₀ 出发、与 x 轴正向夹角为 α 的射线，若 lim_{ρ→0⁺}[f(x₀+ρcos α,y₀+ρsin α)−f(x₀,y₀)]/ρ 存在，则称其为函数在 P₀ 沿方向 l 的方向导数。",
          "body": [
            "函数 $z=f(x,y)$ 的两个偏导数 $f_x$ 与 $f_y$ 能表达函数沿 $x$ 轴与 $y$ 轴的变化率，但仅知道这一点在实际应用中是不够的，我们需要进一步了解函数在一点处沿任一方向的变化率问题。例如，气象学中要确定大气温度、气压沿着某些方向的变化率。这类沿某些方向的变化率，就是我们将要介绍的方向导数。",
            "定义 1 设函数 $z=f(x,y)$ 在点 $P_0(x_0,y_0)$ 的某邻域 $U(P_0)$ 内有定义，$l$ 为从 $P_0$ 出发的射线，其方向与 $x$ 轴正向的夹角为 $\\alpha$，$P(x,y)$ 为 $l$ 上另一点，且 $|PP_0|=\\rho$，则 $x=x_0+\\rho\\cos\\alpha$，$y=y_0+\\rho\\sin\\alpha$（如图 8-17）。",
            "如果极限 $\\lim_{\\rho\\to 0^+}\\frac{\\Delta z}{\\rho}$ 存在，则称此极限为函数在点 $P_0$ 沿方向 $l$ 的方向导数，记为 $\\left.\\frac{\\partial z}{\\partial l}\\right|_{P_0}$。按定义，它表示该函数在点 $P_0$ 处沿方向 $l$ 的变化率。"
          ],
          "formulas": [
            "x=x_0+\\rho\\cos\\alpha,\\qquad y=y_0+\\rho\\sin\\alpha",
            "\\left.\\frac{\\partial z}{\\partial l}\\right|_{P_0}=\\lim_{\\rho\\to 0^+}\\frac{\\Delta z}{\\rho}=\\lim_{\\rho\\to 0^+}\\frac{f(x_0+\\rho\\cos\\alpha,y_0+\\rho\\sin\\alpha)-f(x_0,y_0)}{\\rho}"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 154–156 页"
        },
        {
          "id": "c2-8-57",
          "sectionId": "dut-8-6",
          "kind": "method",
          "title": "方向导数与偏导数的关系",
          "brief": "沿 x 轴、y 轴正向的方向导数（若存在）就是 f_x、f_y；但方向导数是单侧极限，方向导数存在推不出偏导数存在（如 z=√(x²+y²) 在原点）。",
          "body": [
            "偏导数只是沿与 $x$ 轴、$y$ 轴平行的方向的变化率。例如，取 $e_l=i=(1,0)$，若 $\\left.\\frac{\\partial z}{\\partial l}\\right|_{P_0}$ 存在，则它等于 $f_x(x_0,y_0)$；又 $e_l=j=(0,1)$，则它等于 $f_y(x_0,y_0)$。",
            "但偏导数存在并不能保证其他方向的方向导数存在；反过来，方向导数存在也不能得到偏导数存在，因为方向导数是单侧极限（$\\rho\\geq 0$），而 $\\frac{\\partial f}{\\partial x}$ 的定义中要求 $x$ 无论从 $x_0$ 的左侧还是右侧趋于 $x_0$ 时极限存在且相等。",
            "例如，$z=\\sqrt{x^2+y^2}$ 在点 $(0,0)$ 处沿方向 $e_l=i=(1,0)$ 的方向导数为 $\\lim_{\\rho\\to 0^+}\\frac{f(\\rho,0)-f(0,0)}{\\rho}=\\lim_{\\rho\\to 0^+}\\frac{\\sqrt{\\rho^2}}{\\rho}=1$，而 $\\left.\\frac{\\partial z}{\\partial x}\\right|_{(0,0)}$ 不存在。同理 $\\left.\\frac{\\partial z}{\\partial y}\\right|_{(0,0)}$ 不存在。"
          ],
          "formulas": [
            "\\left.\\frac{\\partial z}{\\partial l}\\right|_{P_0}=\\lim_{\\rho\\to 0^+}\\frac{f(x_0+\\rho,y_0)-f(x_0,y_0)}{\\rho}=f_x(x_0,y_0)\\quad(e_l=i)",
            "\\left.\\frac{\\partial z}{\\partial l}\\right|_{(0,0)}=\\lim_{\\rho\\to 0^+}\\frac{f(\\rho,0)-f(0,0)}{\\rho}=\\lim_{\\rho\\to 0^+}\\frac{\\sqrt{0^2+\\rho^2}}{\\rho}=1"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 156–157 页",
          "editorNote": "课件第 157 页的例子沿方向 $e_l=i=(1,0)$ 时把 $P$ 的坐标写作 $f(0,\\rho)$，与方向 $i$ 不符，应为 $f(\\rho,0)$，此处按正确坐标书写，结论不变。"
        },
        {
          "id": "c2-8-58",
          "sectionId": "dut-8-6",
          "kind": "theorem",
          "title": "方向导数的存在性与计算（定理 1）",
          "brief": "z=f(x,y) 在 P₀ 处可微，则在该点沿任一方向 l 的方向导数都存在，且 ∂z/∂l=f_x cos α+f_y sin α，其中 (cos α,sin α) 是 l 的方向余弦。",
          "body": [
            "定理 1 设函数 $z=f(x,y)$ 在点 $P_0(x_0,y_0)$ 处可微，则函数在该点处沿任一方向 $l$ 的方向导数都存在，且等于 $\\frac{\\partial z}{\\partial x}\\cos\\alpha+\\frac{\\partial z}{\\partial y}\\sin\\alpha$，其中 $\\alpha$ 为方向与 $x$ 轴正向的夹角，$\\cos\\alpha$ 和 $\\sin\\alpha$ 即为方向 $l$ 的方向余弦，即 $e_l=(\\cos\\alpha,\\sin\\alpha)$。",
            "证 因为 $z=f(x,y)$ 在点 $P_0(x_0,y_0)$ 处可微，故 $f(x_0+\\Delta x,y_0+\\Delta y)-f(x_0,y_0)=f_x(x_0,y_0)\\Delta x+f_y(x_0,y_0)\\Delta y+o(\\sqrt{(\\Delta x)^2+(\\Delta y)^2})$。",
            "当点沿射线 $l$ 变化时，有 $\\Delta x=\\rho\\cos\\alpha$，$\\Delta y=\\rho\\sin\\alpha$，$\\sqrt{(\\Delta x)^2+(\\Delta y)^2}=\\rho$，两边除以 $\\rho$ 并令 $\\rho\\to 0^+$，即得所求极限为 $f_x(x_0,y_0)\\cos\\alpha+f_y(x_0,y_0)\\sin\\alpha$。",
            "注意 由定理 1 的条件可知，函数可微分则其方向导数存在，但是方向导数存在，函数未必一定可微。"
          ],
          "formulas": [
            "\\frac{\\partial z}{\\partial l}=\\frac{\\partial z}{\\partial x}\\cos\\alpha+\\frac{\\partial z}{\\partial y}\\sin\\alpha,\\qquad e_l=(\\cos\\alpha,\\sin\\alpha)",
            "\\left.\\frac{\\partial z}{\\partial l}\\right|_{(x_0,y_0)}=f_x(x_0,y_0)\\cos\\alpha+f_y(x_0,y_0)\\sin\\alpha"
          ],
          "exampleIds": [
            "e2-8-46",
            "e2-8-47"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 158–160 页"
        },
        {
          "id": "c2-8-59",
          "sectionId": "dut-8-6",
          "kind": "formula",
          "title": "三元函数的方向导数",
          "brief": "u=f(x,y,z) 在 P₀ 处沿方向 e_l=(cos α,cos β,cos γ) 的方向导数为 ∂u/∂l=u_x cos α+u_y cos β+u_z cos γ。",
          "body": [
            "类似地，可以定义三元函数 $u=f(x,y,z)$ 在点 $P_0(x_0,y_0,z_0)$ 处沿方向 $e_l=(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)$ 的方向导数，当函数可微时有计算公式：",
            "解题步骤：先求出偏导数在给定点的值，再把方向向量化为单位向量得到方向余弦，最后代入公式。"
          ],
          "formulas": [
            "\\left.\\frac{\\partial u}{\\partial l}\\right|_{(x_0,y_0,z_0)}=\\frac{\\partial u}{\\partial x}\\cos\\alpha+\\frac{\\partial u}{\\partial y}\\cos\\beta+\\frac{\\partial u}{\\partial z}\\cos\\gamma,\\qquad e_l=(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)"
          ],
          "exampleIds": [
            "e2-8-48"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 163 页"
        },
        {
          "id": "c2-8-60",
          "sectionId": "dut-8-6",
          "kind": "definition",
          "title": "梯度的定义",
          "brief": "z=f(x,y) 在区域 D 内有一阶连续偏导数，则向量 (z_x,z_y)=z_x i+z_y j 称为 z 在点 (x,y) 处的梯度，记作 grad z=∇z。",
          "body": [
            "多元函数在一点处沿不同方向的方向导数一般是不同的，即沿不同方向的变化率是有差异的。在很多实际问题中，我们经常需要研究函数在一点处沿哪个方向变化时，其变化率最大、变化率最小。例如，在热传导问题中，经常需要研究沿哪个方向的热传导速度最快，这就需要引入梯度的概念。",
            "定义 2 设函数 $z=f(x,y)$ 在平面区域 $D$ 内具有一阶连续偏导数，则对于每一点 $(x,y)\\in D$，都可以定义一个向量 $\\frac{\\partial z}{\\partial x}\\boldsymbol{i}+\\frac{\\partial z}{\\partial y}\\boldsymbol{j}$，称它为函数 $z=f(x,y)$ 在点 $(x,y)$ 处的梯度，记为 $\\mathrm{grad}\\,z$。",
            "若记 $\\nabla=\\left(\\frac{\\partial}{\\partial x},\\frac{\\partial}{\\partial y}\\right)$，则 $\\mathrm{grad}\\,z=\\nabla z$。梯度是一个向量，其分量是函数的偏导数。"
          ],
          "formulas": [
            "\\mathrm{grad}\\,z=\\frac{\\partial z}{\\partial x}\\boldsymbol{i}+\\frac{\\partial z}{\\partial y}\\boldsymbol{j}",
            "\\mathrm{grad}\\,z=\\nabla z,\\qquad \\nabla=\\left(\\frac{\\partial}{\\partial x},\\frac{\\partial}{\\partial y}\\right)"
          ],
          "exampleIds": [
            "e2-8-49"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 168–170 页"
        },
        {
          "id": "c2-8-61",
          "sectionId": "dut-8-6",
          "kind": "theorem",
          "title": "梯度与方向导数的关系",
          "brief": "∂z/∂l=grad z·e_l=|grad z|cos θ。梯度非零时，θ=0 方向导数最大，θ=π 最小，θ=π/2 为零；梯度为零时，所有方向的方向导数都为零。",
          "body": [
            "由方向导数的公式，若 $z=f(x,y)$ 具有一阶连续偏导数，则方向导数可写成梯度与单位方向向量的数量积，其中 $e_l=(\\cos\\alpha,\\sin\\alpha)$，$\\theta$ 为梯度 $\\mathrm{grad}\\,z$ 与 $e_l$ 的夹角。",
            "这一关系式表明了函数在一点的梯度与函数在这点的方向导数间的关系。特别地：",
            "(1) 当 $\\theta=0$，即方向 $e_l$ 与梯度 $\\mathrm{grad}\\,z$ 的方向相同时，函数 $f(x,y)$ 增加最快。此时，函数在这个方向的方向导数达到最大值，这个最大值就是 $|\\mathrm{grad}\\,z|$。这也表明：函数在一点的梯度的方向是函数在这点的方向导数取得最大值的方向，它的模就等于方向导数的最大值。",
            "(2) 当 $\\theta=\\pi$，即方向 $e_l$ 与梯度的方向相反时，函数 $f(x,y)$ 减少最快，函数在这个方向的方向导数达到最小值 $-|\\mathrm{grad}\\,z|$。",
            "(3) 当 $\\theta=\\frac{\\pi}{2}$，即方向 $e_l$ 与梯度的方向正交时，函数的变化率为零，即 $\\frac{\\partial z}{\\partial l}=|\\mathrm{grad}\\,z|\\cos\\theta=0$。",
            "以上三条默认 $\\mathrm{grad}\\,z\\neq0$。当 $\\mathrm{grad}\\,z=0$ 时，$|\\mathrm{grad}\\,z|=0$，对任意单位方向 $e_l$ 都有 $\\frac{\\partial z}{\\partial l}=0$；此时所有方向的方向导数都为零，不存在唯一的“增长最快”方向，“最大/最小”退化为同一个值 $0$。例如 $f(x,y)=x^2+y^2$ 在 $(0,0)$ 处梯度为零，沿任何方向的方向导数都是 $0$。"
          ],
          "formulas": [
            "\\frac{\\partial z}{\\partial l}=\\frac{\\partial z}{\\partial x}\\cos\\alpha+\\frac{\\partial z}{\\partial y}\\sin\\alpha=\\left(\\frac{\\partial z}{\\partial x},\\frac{\\partial z}{\\partial y}\\right)\\cdot(\\cos\\alpha,\\sin\\alpha)=\\mathrm{grad}\\,z\\cdot e_l=|\\mathrm{grad}\\,z|\\cos\\theta",
            "\\mathrm{grad}\\,z\\neq0:\\quad \\theta=0:\\ \\frac{\\partial z}{\\partial l}=|\\mathrm{grad}\\,z|;\\qquad \\theta=\\pi:\\ \\frac{\\partial z}{\\partial l}=-|\\mathrm{grad}\\,z|;\\qquad \\theta=\\frac{\\pi}{2}:\\ \\frac{\\partial z}{\\partial l}=0",
            "\\mathrm{grad}\\,z=0:\\quad \\frac{\\partial z}{\\partial l}=0\\ \\text{对任意单位方向 }e_l"
          ],
          "exampleIds": [
            "e2-8-50",
            "e2-8-52"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 170–172 页"
        },
        {
          "id": "c2-8-62",
          "sectionId": "dut-8-6",
          "kind": "formula",
          "title": "三元函数的梯度",
          "brief": "u=f(x,y,z) 在点 (x,y,z) 处的梯度 grad f=f_x i+f_y j+f_z k，其方向与取得最大方向导数的方向一致，其模为方向导数的最大值。",
          "body": [
            "类似于二元函数，设三元函数 $u=f(x,y,z)$ 在空间区域 $G$ 内具有一阶连续偏导数，我们可以类似地定义 $u=f(x,y,z)$ 在 $G$ 内点 $(x,y,z)$ 处的梯度为",
            "其方向与取得最大方向导数的方向一致，其模为方向导数的最大值。"
          ],
          "formulas": [
            "\\mathrm{grad}\\,f(x,y,z)=\\frac{\\partial f}{\\partial x}\\boldsymbol{i}+\\frac{\\partial f}{\\partial y}\\boldsymbol{j}+\\frac{\\partial f}{\\partial z}\\boldsymbol{k}"
          ],
          "exampleIds": [
            "e2-8-51"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 175 页"
        }
      ],
      "examples": [
        {
          "id": "e2-8-46",
          "sectionId": "dut-8-6",
          "label": "例 1",
          "problem": "求函数 $z=x^2+2xy+y^3$ 在点 $P_0(-1,1)$ 处沿 $\\boldsymbol{a}=3\\boldsymbol{i}+4\\boldsymbol{j}$ 的方向导数。",
          "solution": [
            "这里 $l$ 为 $\\boldsymbol{a}=3\\boldsymbol{i}+4\\boldsymbol{j}$ 的方向，故与 $l$ 同方向的单位向量 $e_l=\\frac{3}{5}\\boldsymbol{i}+\\frac{4}{5}\\boldsymbol{j}$，所以 $\\cos\\alpha=\\frac{3}{5}$，$\\sin\\alpha=\\frac{4}{5}$。",
            "$\\left.\\frac{\\partial z}{\\partial x}\\right|_{(-1,1)}=(2x+2y)|_{(-1,1)}=0$，$\\left.\\frac{\\partial z}{\\partial y}\\right|_{(-1,1)}=(2x+3y^2)|_{(-1,1)}=1$。",
            "故所求方向导数为 $\\left.\\frac{\\partial z}{\\partial l}\\right|_{(-1,1)}=0\\cdot\\frac{3}{5}+1\\cdot\\frac{4}{5}=\\frac{4}{5}$。"
          ],
          "answer": "$\\left.\\frac{\\partial z}{\\partial l}\\right|_{(-1,1)}=\\frac{4}{5}$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 161 页"
        },
        {
          "id": "e2-8-47",
          "sectionId": "dut-8-6",
          "label": "例 2",
          "problem": "求函数 $z=xe^{2y}$ 在点 $P(1,0)$ 处沿从点 $P(1,0)$ 到点 $Q(2,-1)$ 的方向的方向导数。",
          "solution": [
            "这里 $l$ 为 $\\overrightarrow{PQ}=(1,-1)$ 的方向，故与 $l$ 同方向的单位向量 $e_l=\\frac{1}{\\sqrt{2}}\\boldsymbol{i}-\\frac{1}{\\sqrt{2}}\\boldsymbol{j}$，所以 $\\cos\\alpha=\\frac{1}{\\sqrt{2}}$，$\\sin\\alpha=-\\frac{1}{\\sqrt{2}}$。",
            "$\\left.\\frac{\\partial z}{\\partial x}\\right|_{(1,0)}=e^{2y}|_{(1,0)}=1$，$\\left.\\frac{\\partial z}{\\partial y}\\right|_{(1,0)}=2xe^{2y}|_{(1,0)}=2$。",
            "故所求方向导数为 $\\frac{\\partial z}{\\partial l}=1\\cdot\\frac{1}{\\sqrt{2}}+2\\cdot\\left(-\\frac{1}{\\sqrt{2}}\\right)=-\\frac{\\sqrt{2}}{2}$。"
          ],
          "answer": "$\\frac{\\partial z}{\\partial l}=-\\frac{\\sqrt{2}}{2}$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 162 页"
        },
        {
          "id": "e2-8-48",
          "sectionId": "dut-8-6",
          "label": "例 3",
          "problem": "求函数 $u=\\ln\\left(x+\\sqrt{y^2+z^2}\\right)$ 在点 $A(1,0,1)$ 处沿点 $A$ 指向点 $B(3,-2,2)$ 的方向的方向导数。",
          "solution": [
            "$\\vec{l}=\\overrightarrow{AB}=(2,-2,1)$，$e_l=\\frac{2}{3}\\boldsymbol{i}-\\frac{2}{3}\\boldsymbol{j}+\\frac{1}{3}\\boldsymbol{k}$，即 $\\cos\\alpha=\\frac{2}{3}$，$\\cos\\beta=-\\frac{2}{3}$，$\\cos\\gamma=\\frac{1}{3}$。",
            "$\\left.\\frac{\\partial u}{\\partial x}\\right|_{(1,0,1)}=\\left.\\frac{1}{x+\\sqrt{y^2+z^2}}\\right|_{(1,0,1)}=\\frac{1}{2}$，",
            "$\\left.\\frac{\\partial u}{\\partial y}\\right|_{(1,0,1)}=\\left.\\frac{1}{x+\\sqrt{y^2+z^2}}\\cdot\\frac{y}{\\sqrt{y^2+z^2}}\\right|_{(1,0,1)}=0$，",
            "$\\left.\\frac{\\partial u}{\\partial z}\\right|_{(1,0,1)}=\\left.\\frac{1}{x+\\sqrt{y^2+z^2}}\\cdot\\frac{z}{\\sqrt{y^2+z^2}}\\right|_{(1,0,1)}=\\frac{1}{2}$。",
            "故所求方向导数为 $\\left.\\frac{\\partial u}{\\partial l}\\right|_{(1,0,1)}=\\frac{1}{2}\\times\\frac{2}{3}+0\\times\\left(-\\frac{2}{3}\\right)+\\frac{1}{2}\\times\\frac{1}{3}=\\frac{1}{2}$。"
          ],
          "answer": "$\\left.\\frac{\\partial u}{\\partial l}\\right|_{(1,0,1)}=\\frac{1}{2}$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 164–165 页"
        },
        {
          "id": "e2-8-49",
          "sectionId": "dut-8-6",
          "label": "例 1",
          "problem": "求 $\\mathrm{grad}\\,\\frac{1}{x^2+y^2}$。",
          "solution": [
            "这里 $f(x,y)=\\frac{1}{x^2+y^2}$。因为 $\\frac{\\partial f}{\\partial x}=-\\frac{2x}{(x^2+y^2)^2}$，$\\frac{\\partial f}{\\partial y}=-\\frac{2y}{(x^2+y^2)^2}$，",
            "所以 $\\mathrm{grad}\\,\\frac{1}{x^2+y^2}=-\\frac{2x}{(x^2+y^2)^2}\\boldsymbol{i}-\\frac{2y}{(x^2+y^2)^2}\\boldsymbol{j}$。"
          ],
          "answer": "$\\mathrm{grad}\\,\\frac{1}{x^2+y^2}=-\\frac{2x}{(x^2+y^2)^2}\\boldsymbol{i}-\\frac{2y}{(x^2+y^2)^2}\\boldsymbol{j}$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 173 页"
        },
        {
          "id": "e2-8-50",
          "sectionId": "dut-8-6",
          "label": "例 2",
          "problem": "设 $f(x,y)=x^2y+x\\sin y$，问 $f(x,y)$ 在点 $P(1,0)$ 处沿哪个方向的方向导数最大，最大值是多少。",
          "solution": [
            "$\\frac{\\partial f}{\\partial x}=2xy+\\sin y$，$\\frac{\\partial f}{\\partial y}=x^2+x\\cos y$，$\\left.\\frac{\\partial f}{\\partial x}\\right|_P=0$，$\\left.\\frac{\\partial f}{\\partial y}\\right|_P=2$。",
            "从而 $\\mathrm{grad}\\,f(1,0)=(0,2)$，$|\\mathrm{grad}\\,f(1,0)|=\\sqrt{0+4}=2$。",
            "于是 $f(x,y)$ 在点 $P(1,0)$ 处沿方向 $(0,2)$ 的方向导数最大，且最大值为 2。"
          ],
          "answer": "沿梯度方向 $(0,2)$ 的方向导数最大，最大值为 2。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 174 页"
        },
        {
          "id": "e2-8-51",
          "sectionId": "dut-8-6",
          "label": "例 3",
          "problem": "函数 $u=xy^2+z^3-xyz$ 在点 $P_0(1,1,1)$ 处沿哪个方向的方向导数最大？最大值是多少？",
          "solution": [
            "因为 $\\frac{\\partial u}{\\partial x}=y^2-yz$，$\\frac{\\partial u}{\\partial y}=2xy-xz$，$\\frac{\\partial u}{\\partial z}=3z^2-xy$，所以 $\\left.\\frac{\\partial u}{\\partial x}\\right|_{P_0}=0$，$\\left.\\frac{\\partial u}{\\partial y}\\right|_{P_0}=1$，$\\left.\\frac{\\partial u}{\\partial z}\\right|_{P_0}=2$。",
            "从而 $\\mathrm{grad}\\,u(P_0)=(0,1,2)$，$|\\mathrm{grad}\\,u(P_0)|=\\sqrt{0+1+4}=\\sqrt{5}$。",
            "于是，$u$ 在点 $P_0(1,1,1)$ 处沿方向 $(0,1,2)$ 的方向导数最大，最大值为 $\\sqrt{5}$。"
          ],
          "answer": "沿方向 $(0,1,2)$ 的方向导数最大，最大值为 $\\sqrt{5}$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 176 页"
        },
        {
          "id": "e2-8-52",
          "sectionId": "dut-8-6",
          "label": "提升训练营 例 1",
          "problem": "设有一座小山，其底部所占区域为 $xOy$ 坐标面上的区域 $D=\\{(x,y)\\mid x^2+y^2-xy\\leq 75\\}$，小山的高度函数为 $h(x,y)=75-x^2-y^2+xy$，问在区域 $D$ 内点 $(2,4)$ 处，$h(x,y)$ 沿 $xOy$ 坐标面上什么方向的方向导数最大？最大的方向导数为多少？",
          "solution": [
            "由梯度的性质可知，$h(x,y)$ 在点 $(2,4)$ 处沿梯度 $\\mathrm{grad}\\,h(2,4)=(y-2x,x-2y)|_{(2,4)}=(0,-6)$ 的方向，即 $y$ 轴负向的方向导数最大，",
            "并且最大的方向导数为 $|\\mathrm{grad}\\,h(2,4)|=\\sqrt{0^2+6^2}=6$。"
          ],
          "answer": "沿 $y$ 轴负向（梯度方向 $(0,-6)$）的方向导数最大，最大的方向导数为 6。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 177 页"
        }
      ]
    },
    {
      "id": "dut-8-7",
      "chapterId": "dut-ch8",
      "number": "8.7",
      "title": "二元函数的极值",
      "intro": "给出二元函数极大值、极小值与极值点的定义，讨论极值的必要条件（驻点）与充分条件（AC−B² 判别法），总结求极值的三步步骤，并提醒偏导数不存在的点也可能是极值点。",
      "sources": [
        "高等数学（下）课件-第8章.pptx"
      ],
      "cards": [
        {
          "id": "c2-8-63",
          "sectionId": "dut-8-7",
          "kind": "definition",
          "title": "二元函数的极值",
          "brief": "在 P₀ 的某邻域内异于 P₀ 的任何点恒有 f(x,y)<f(x₀,y₀)，则 f(x₀,y₀) 为极大值；恒有 f(x,y)>f(x₀,y₀)，则为极小值；极大值、极小值统称极值。",
          "body": [
            "定义 设函数 $z=f(x,y)$ 在点 $P_0(x_0,y_0)$ 的某邻域 $U(P_0)$ 内有定义，若对于该邻域异于 $P_0$ 的任何点 $(x,y)$，恒有 $f(x,y)<f(x_0,y_0)$，则称函数 $f(x,y)$ 在点 $(x_0,y_0)$ 处有极大值 $f(x_0,y_0)$，点 $(x_0,y_0)$ 为函数 $f(x,y)$ 的极大值点；",
            "若该邻域内异于 $P_0$ 的任何点 $(x,y)$，恒有 $f(x,y)>f(x_0,y_0)$，则称函数 $f(x,y)$ 在点 $(x_0,y_0)$ 处有极小值 $f(x_0,y_0)$，点 $(x_0,y_0)$ 称为函数 $f(x,y)$ 的极小值点。",
            "极大值、极小值统称为极值，使得函数取得极值的点称为极值点。以上关于二元函数的极值概念，可推广到多元函数上去。"
          ],
          "formulas": [
            "f(x,y)<f(x_0,y_0)\\ \\ ((x,y)\\in U(P_0),\\ (x,y)\\neq P_0)\\ \\Rightarrow\\ f(x_0,y_0)\\text{ 为极大值}",
            "f(x,y)>f(x_0,y_0)\\ \\ ((x,y)\\in U(P_0),\\ (x,y)\\neq P_0)\\ \\Rightarrow\\ f(x_0,y_0)\\text{ 为极小值}"
          ],
          "exampleIds": [
            "e2-8-53",
            "e2-8-54",
            "e2-8-55"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 180–182 页"
        },
        {
          "id": "c2-8-64",
          "sectionId": "dut-8-7",
          "kind": "theorem",
          "title": "极值的必要条件（定理 1）与驻点",
          "brief": "z=f(x,y) 在 (x₀,y₀) 具有偏导数且取得极值，则 f_x(x₀,y₀)=0，f_y(x₀,y₀)=0。使两偏导数同时为零的点称为驻点；驻点不一定是极值点。",
          "body": [
            "二元函数的极值问题，一般可以利用偏导数来解决。定理 1（必要条件）设函数 $z=f(x,y)$ 在点 $(x_0,y_0)$ 具有偏导数且在点 $(x_0,y_0)$ 处有极值，则有 $f_x(x_0,y_0)=0$，$f_y(x_0,y_0)=0$。",
            "类似地可推得，如果三元函数 $u=f(x,y,z)$ 在点 $(x_0,y_0,z_0)$ 具有偏导数，则它在点 $(x_0,y_0,z_0)$ 具有极值的必要条件为 $f_x=f_y=f_z=0$（在该点）。",
            "注意 使 $f_x(x,y)=0$、$f_y(x,y)=0$ 同时成立的点 $(x_0,y_0)$ 称为函数 $z=f(x,y)$ 的驻点。从定理 1 可知，具有偏导数的函数的极值点必定是驻点，但函数的驻点不一定是极值点。例如，函数 $z=xy$ 在点 $(0,0)$ 处有 $f_x(0,0)=0$，$f_y(0,0)=0$，即点 $(0,0)$ 是驻点，但它不是极值点。"
          ],
          "formulas": [
            "f_x(x_0,y_0)=0,\\qquad f_y(x_0,y_0)=0",
            "f_x(x_0,y_0,z_0)=0,\\qquad f_y(x_0,y_0,z_0)=0,\\qquad f_z(x_0,y_0,z_0)=0"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 183–184 页"
        },
        {
          "id": "c2-8-65",
          "sectionId": "dut-8-7",
          "kind": "theorem",
          "title": "极值的充分条件（定理 2）",
          "brief": "记 A=f_xx(x₀,y₀)，B=f_xy(x₀,y₀)，C=f_yy(x₀,y₀)：AC−B²>0 时有极值（A<0 极大，A>0 极小）；AC−B²<0 时无极值；AC−B²=0 时不能判定。",
          "body": [
            "定理 2（充分条件）设函数 $z=f(x,y)$ 在点 $(x_0,y_0)$ 的某邻域内连续且具有一阶及二阶连续偏导数，且 $f_x(x_0,y_0)=0$，$f_y(x_0,y_0)=0$，记 $f_{xx}(x_0,y_0)=A$，$f_{xy}(x_0,y_0)=B$，$f_{yy}(x_0,y_0)=C$，则 $z=f(x,y)$ 在 $(x_0,y_0)$ 处是否取得极值的条件如下：",
            "(1) $AC-B^2>0$ 时具有极值，且当 $A<0$ 时有极大值，当 $A>0$ 时有极小值；",
            "(2) $AC-B^2<0$ 时没有极值；",
            "(3) $AC-B^2=0$ 时可能有极值，也可能没有极值，还需另作讨论。"
          ],
          "formulas": [
            "A=f_{xx}(x_0,y_0),\\qquad B=f_{xy}(x_0,y_0),\\qquad C=f_{yy}(x_0,y_0)",
            "AC-B^2>0:\\ A<0\\text{ 极大值},\\ A>0\\text{ 极小值};\\qquad AC-B^2<0:\\text{ 无极值};\\qquad AC-B^2=0:\\text{ 不能判定}"
          ],
          "exampleIds": [
            "e2-8-56",
            "e2-8-57"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 185 页"
        },
        {
          "id": "c2-8-66",
          "sectionId": "dut-8-7",
          "kind": "method",
          "title": "求二元函数极值的步骤",
          "brief": "① 解 f_x=0、f_y=0 求出全部驻点；② 对每个驻点求 A、B、C；③ 由 AC−B² 的符号按定理 2 判定。偏导数不存在的点也可能是极值点，也要考虑。",
          "body": [
            "利用定理 1、2 给我们提供了一种如何寻求具有二阶连续偏导数的函数 $z=f(x,y)$ 的极值的求法，其求解过程如下：",
            "第一步 解方程组 $f_x(x,y)=0$，$f_y(x,y)=0$，求得一切实数解，即求得一切驻点；",
            "第二步 对每一个驻点 $(x_0,y_0)$，求出二阶偏导数的值 $A$、$B$ 和 $C$；",
            "第三步 给出 $AC-B^2$ 的符号，按定理 2 的结论判定 $f(x_0,y_0)$ 是否是极值，是极大值还是极小值。",
            "讨论函数的极值问题时，如果函数在所讨论的区域内具有偏导数，则极值只可能在驻点处取得。然而，如果函数在个别点处的偏导数不存在，这些点当然不是驻点，但也可能是极值点。例如，函数 $z=-\\sqrt{x^2+y^2}$ 在点 $(0,0)$ 处的偏导数不存在，但该函数在点 $(0,0)$ 处却具有极大值。因此，在考虑函数的极值问题时，除了考虑函数的驻点外，有偏导数不存在的点也应当考虑。"
          ],
          "exampleIds": [
            "e2-8-56",
            "e2-8-57"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 186 页, 191"
        },
        {
          "id": "c2-8-67",
          "sectionId": "dut-8-7",
          "kind": "method",
          "title": "有界闭区域上最值的求法",
          "brief": "f 在有界闭区域 D 上连续则必取得最大值与最小值。① 求 D 内所有驻点处的函数值；② 求边界上的最大、最小值；③ 比较即得。实际问题中若 D 内只有唯一驻点，则该点即为最值点。",
          "body": [
            "与一元函数相类似，我们可以利用函数的极值来求函数的最大值与最小值。如果 $f(x,y)$ 在有界闭区域 $D$ 上连续，则 $f(x,y)$ 在 $D$ 上必定能取得最大值与最小值，且函数取得最大值与最小值的点或者是函数的极值点，或在 $D$ 的边界上。",
            "我们假定，函数 $f(x,y)$ 在 $D$ 上连续、偏导数存在且只有有限个驻点，则求函数最大值和最小值的一般方法是：",
            "第一步 求函数 $f(x,y)$ 在 $D$ 内的所有驻点处的函数值；",
            "第二步 求函数 $f(x,y)$ 在 $D$ 的边界上的最大值和最小值；",
            "第三步 将前两步所得到的所有函数值进行比较，其中最大者即为最大值，最小者即为最小值。",
            "在通常遇到的实际问题中，会根据问题的性质，知道函数 $f(x,y)$ 的最值一定在 $D$ 的内部取得，而函数在 $D$ 内只有一个驻点，那么可以肯定该驻点处的函数值就是函数 $f(x,y)$ 在 $D$ 上的最值。"
          ],
          "exampleIds": [
            "e2-8-58",
            "e2-8-59"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 193–194 页"
        },
        {
          "id": "c2-8-68",
          "sectionId": "dut-8-7",
          "kind": "definition",
          "title": "条件极值",
          "brief": "对自变量除定义域外还有附加条件的极值问题称为条件极值（如表面积为 a² 而体积最大的长方体）。有时可由附加条件解出一个变量化为无条件极值。",
          "body": [
            "上面所讨论的极值问题，对于函数的自变量除了限制在函数的定义域内以外，并无其他条件，可称为无条件极值。但在实际问题中，有时会遇到对函数的自变量还有附加条件的极值问题，这样的函数极值问题称为条件极值。",
            "例如，求表面积为 $a^2$ 而体积为最大的长方体的体积问题。设长方体的三棱分别为 $x$、$y$、$z$，则体积 $V=xyz$，又因假定表面积为 $a^2$，所以自变量 $x$、$y$、$z$ 还必须满足附加条件 $2(xy+yz+xz)=a^2$。像这种对自变量有附加条件的极值称为条件极值。",
            "对于有些实际问题，可以把条件极值化为无条件极值，然后利用极值的方法加以解决。例如上述问题，可由条件 $2(xy+yz+xz)=a^2$ 将 $z$ 表成 $x$、$y$ 的函数 $z=\\frac{a^2-2xy}{2x+2y}$，再把它代入 $V=xyz$ 中，于是问题就化为求 $V=\\frac{xy}{2}\\left(\\frac{a^2-2xy}{x+y}\\right)$ 的无条件极值。",
            "但在很多情形下，从附加条件中解出某些变量并不容易，将条件极值化为无条件极值并非易事。因此我们需要寻求一种无须解附加条件方程，而直接从附加条件出发求解目标函数条件极值的方法，这就是下面要介绍的拉格朗日乘数法。"
          ],
          "formulas": [
            "V=xyz,\\qquad 2(xy+yz+xz)=a^2",
            "z=\\frac{a^2-2xy}{2x+2y},\\qquad V=\\frac{xy}{2}\\left(\\frac{a^2-2xy}{x+y}\\right)"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 198–199 页",
          "editorNote": "按全章 8.7.1–8.7.3 的顺序，本节编号按 8.7.3 书写。"
        },
        {
          "id": "c2-8-69",
          "sectionId": "dut-8-7",
          "kind": "theorem",
          "title": "条件极值的必要条件",
          "brief": "设 φ_y(x₀,y₀)≠0，则 z=f(x,y) 在条件 φ(x,y)=0 下于 (x₀,y₀) 取得极值的必要条件为 φ(x₀,y₀)=0 且 f_x(x₀,y₀)−f_y(x₀,y₀)φ_x(x₀,y₀)/φ_y(x₀,y₀)=0。",
          "body": [
            "现在我们来寻求函数 $z=f(x,y)$ 在条件 $\\varphi(x,y)=0$ 下取得极值的必要条件。如果函数 $z=f(x,y)$ 在 $(x_0,y_0)$ 取得所求的极值，那么有 $\\varphi(x_0,y_0)=0$。",
            "我们假定在 $(x_0,y_0)$ 的某一邻域内 $f(x,y)$ 与 $\\varphi(x,y)$ 均有连续的一阶偏导数且 $\\varphi_y(x_0,y_0)\\neq 0$，由隐函数存在定理可知，方程 $\\varphi(x,y)=0$ 确定一个连续且具连续导数的函数 $y=\\psi(x)$，将其代入 $z=f(x,y)$ 中，得到一个变量 $x$ 的函数 $z=f[x,\\psi(x)]$。",
            "于是函数 $z=f(x,y)$ 在 $(x_0,y_0)$ 取得所求的极值，也就是相当于函数 $z=f[x,\\psi(x)]$ 在 $x=x_0$ 取得极值。由一元可导函数取得极值的必要条件可得全导数为零；而由 $\\varphi(x,y)=0$，用隐函数求导公式有 $\\frac{dy}{dx}=-\\frac{\\varphi_x}{\\varphi_y}$（在 $(x_0,y_0)$ 处），代入上式即得必要条件。"
          ],
          "formulas": [
            "\\left.\\frac{dz}{dx}\\right|_{x=x_0}=f_x(x_0,y_0)+f_y(x_0,y_0)\\left.\\frac{dy}{dx}\\right|_{x=x_0}=0,\\qquad \\left.\\frac{dy}{dx}\\right|_{x=x_0}=-\\frac{\\varphi_x(x_0,y_0)}{\\varphi_y(x_0,y_0)}",
            "\\varphi(x_0,y_0)=0,\\qquad f_x(x_0,y_0)-f_y(x_0,y_0)\\frac{\\varphi_x(x_0,y_0)}{\\varphi_y(x_0,y_0)}=0"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 200–201 页"
        },
        {
          "id": "c2-8-70",
          "sectionId": "dut-8-7",
          "kind": "method",
          "title": "拉格朗日乘数法",
          "brief": "拉格朗日乘数法要求约束正则（∇φ≠0）：作 L=f+λφ，令 L_x=L_y=L_λ=0 解得可能极值点；∇φ=0 的奇点需单独检查；是否为极值点由实际问题或二阶条件判定。",
          "body": [
            "设 $\\frac{f_y(x_0,y_0)}{\\varphi_y(x_0,y_0)}=-\\lambda$，上述必要条件就变成 $f_x(x_0,y_0)+\\lambda\\varphi_x(x_0,y_0)=0$，$f_y(x_0,y_0)+\\lambda\\varphi_y(x_0,y_0)=0$，$\\varphi(x_0,y_0)=0$。若引入辅助函数 $L(x,y,\\lambda)=f(x,y)+\\lambda\\varphi(x,y)$，则不难得到 $L_x(x_0,y_0)=0$，$L_y(x_0,y_0)=0$，$L_\\lambda(x_0,y_0)=0$。函数 $L(x,y,\\lambda)$ 称为拉格朗日函数，参数 $\\lambda$ 称为拉格朗日乘子。",
            "拉格朗日乘数法 要找函数 $z=f(x,y)$ 在附加条件 $\\varphi(x,y)=0$ 下的可能极值点，可以先作拉格朗日函数 $L(x,y,\\lambda)=f(x,y)+\\lambda\\varphi(x,y)$，其中 $\\lambda$ 为参数。求其对 $x$、$y$ 与 $\\lambda$ 的一阶偏导数，得到方程组，解此方程组得到驻点 $(x_0,y_0,\\lambda_0)$，则点 $(x_0,y_0)$ 就是函数 $z=f(x,y)$ 在附加条件 $\\varphi(x,y)=0$ 下的可能极值点。",
            "需要强调正则性条件：上述推导假定 $\\nabla\\varphi(x_0,y_0)\\neq0$（等价于 $\\varphi_x,\\varphi_y$ 不全为零），这样约束才在讨论点附近是光滑曲线，乘子才存在。若 $\\nabla\\varphi(x_0,y_0)=0$，该点是约束的奇点，拉格朗日乘数法不适用，不能把 $L_x=L_y=L_\\lambda=0$ 当作必要条件；应单独检查该点是否在约束曲线上，再与其它候选点比较函数值。",
            "这方法还可以推广到自变量多于两个而条件多于一个的情形：设约束为 $\\varphi_i(x)=0$，要求各约束梯度 $\\nabla\\varphi_i$ 线性无关（雅可比矩阵满秩），否则仍需单独讨论奇异点。至于如何确定所求得的点是否极值点，在实际问题中往往可根据问题本身的性质来判定。"
          ],
          "formulas": [
            "L(x,y,\\lambda)=f(x,y)+\\lambda\\varphi(x,y)",
            "\\begin{cases}f_x(x,y)+\\lambda\\varphi_x(x,y)=0,\\\\ f_y(x,y)+\\lambda\\varphi_y(x,y)=0,\\\\ \\varphi(x,y)=0\\end{cases}\\ \\Rightarrow\\ (x_0,y_0,\\lambda_0)"
          ],
          "exampleIds": [
            "e2-8-60",
            "e2-8-61"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 202–204 页"
        }
      ],
      "examples": [
        {
          "id": "e2-8-53",
          "sectionId": "dut-8-7",
          "label": "例 1",
          "problem": "函数 $z=\\frac{1}{5}(x^2+y^2)$ 在点 $(0,0)$ 处是否取得极值？",
          "solution": [
            "函数 $z=\\frac{1}{5}(x^2+y^2)$ 在点 $(0,0)$ 处有极小值。因为点 $(0,0)$ 的任一邻域内异于 $(0,0)$ 的点处的函数值均为正，而在点 $(0,0)$ 处的函数值为零。",
            "从几何上看，点 $(0,0,0)$ 是开口朝上的椭圆抛物面 $z=\\frac{1}{5}(x^2+y^2)$ 的顶点。"
          ],
          "answer": "$z=\\frac{1}{5}(x^2+y^2)$ 在点 $(0,0)$ 处有极小值 0。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 181 页"
        },
        {
          "id": "e2-8-54",
          "sectionId": "dut-8-7",
          "label": "例 2",
          "problem": "函数 $z=-\\sqrt{x^2+y^2}$ 在点 $(0,0)$ 处是否取得极值？",
          "solution": [
            "函数 $z=-\\sqrt{x^2+y^2}$ 在点 $(0,0)$ 处有极大值。因为点 $(0,0)$ 的任一邻域内异于 $(0,0)$ 的点处的函数值均为负，而在点 $(0,0)$ 处的函数值为零。",
            "从几何上看，点 $(0,0,0)$ 是位于 $xOy$ 平面下方的圆锥面 $z=-\\sqrt{x^2+y^2}$ 的顶点。"
          ],
          "answer": "$z=-\\sqrt{x^2+y^2}$ 在点 $(0,0)$ 处有极大值 0。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 181 页"
        },
        {
          "id": "e2-8-55",
          "sectionId": "dut-8-7",
          "label": "例 3",
          "problem": "函数 $z=xy$ 在点 $(0,0)$ 处是否取得极值？",
          "solution": [
            "函数 $z=xy$ 在点 $(0,0)$ 处既不取极大值也不取极小值。因为在点 $(0,0)$ 处的函数值为零，而在点 $(0,0)$ 的任一邻域内，总有使函数值为正的点也有使函数值为负的点。"
          ],
          "answer": "$z=xy$ 在点 $(0,0)$ 处不取得极值。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 182 页"
        },
        {
          "id": "e2-8-56",
          "sectionId": "dut-8-7",
          "label": "例 4",
          "problem": "求函数 $f(x,y)=e^{2x}(x+y^2+2y)$ 的极值。",
          "solution": [
            "先解方程组 $\\begin{cases}f_x=e^{2x}(2x+2y^2+4y+1)=0,\\\\ f_y=2e^{2x}(y+1)=0,\\end{cases}$ 得驻点为 $\\left(\\frac{1}{2},-1\\right)$。",
            "再求出二阶偏导数 $A=f_{xx}=4e^{2x}(x+y^2+2y+1)$，$B=f_{xy}=4e^{2x}(y+1)$，$C=f_{yy}=2e^{2x}$。",
            "在点 $\\left(\\frac{1}{2},-1\\right)$ 处，$AC-B^2=4e^2>0$，又 $A>0$，所以函数在点 $\\left(\\frac{1}{2},-1\\right)$ 处有极小值，极小值为 $f\\left(\\frac{1}{2},-1\\right)=-\\frac{e}{2}$。"
          ],
          "answer": "极小值 $f\\left(\\frac{1}{2},-1\\right)=-\\frac{e}{2}$，无极大值。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 188 页"
        },
        {
          "id": "e2-8-57",
          "sectionId": "dut-8-7",
          "label": "例 5",
          "problem": "求函数 $f(x,y)=x^3-y^3+3x^2+3y^2-9x$ 的极值。",
          "solution": [
            "先解方程组 $\\begin{cases}f_x(x,y)=3x^2+6x-9=0,\\\\ f_y(x,y)=-3y^2+6y=0,\\end{cases}$ 求得驻点为 $(1,0)$、$(1,2)$、$(-3,2)$、$(-3,0)$。",
            "再求出二阶偏导数 $A=f_{xx}(x,y)=6x+6$，$B=f_{xy}(x,y)=0$，$C=f_{yy}(x,y)=-6y+6$。",
            "在点 $(1,0)$ 处，$AC-B^2=72>0$，又 $A>0$，所以函数在 $(1,0)$ 处有极小值 $f(1,0)=-5$；",
            "在点 $(1,2)$ 处，$AC-B^2=-72<0$，所以 $f(1,2)$ 不是极值；",
            "在点 $(-3,2)$ 处，$AC-B^2=72>0$，又 $A<0$，所以函数在 $(-3,2)$ 处有极大值 $f(-3,2)=31$；",
            "在点 $(-3,0)$ 处，$AC-B^2=-72<0$，所以 $f(-3,0)$ 不是极值。"
          ],
          "answer": "极大值 $f(-3,2)=31$，极小值 $f(1,0)=-5$；$(1,2)$、$(-3,0)$ 不是极值点。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 189–190 页"
        },
        {
          "id": "e2-8-58",
          "sectionId": "dut-8-7",
          "label": "例 1",
          "problem": "某厂要用铁板做成一个体积为 $2\\text{m}^3$ 的有盖长方体水箱，问当长、宽、高各取怎样的尺寸时，才能使用料最省。",
          "solution": [
            "设水箱的长为 $x\\text{m}$，宽为 $y\\text{m}$，则其高应为 $\\frac{2}{xy}\\text{m}$。此水箱所用材料的面积为 $A=2\\left(xy+y\\cdot\\frac{2}{xy}+x\\cdot\\frac{2}{xy}\\right)$，即 $A=2\\left(xy+\\frac{2}{x}+\\frac{2}{y}\\right)$（$x>0$，$y>0$）。",
            "可见材料面积 $A$ 是 $x$ 和 $y$ 的二元函数，下面求使这函数取得最小值的点 $(x,y)$。令 $A_x=2\\left(y-\\frac{2}{x^2}\\right)=0$，$A_y=2\\left(x-\\frac{2}{y^2}\\right)=0$，解这方程组，得 $x=\\sqrt[3]{2}$，$y=\\sqrt[3]{2}$。",
            "根据题意可知，水箱所用材料面积的最小值一定存在，并在开区域 $D=\\{(x,y)\\mid x>0,y>0\\}$ 内取得。又因函数在 $D$ 内只有唯一的驻点 $(\\sqrt[3]{2},\\sqrt[3]{2})$，可断定当 $x=\\sqrt[3]{2}$，$y=\\sqrt[3]{2}$ 时，$A$ 取得最小值。",
            "就是说，当水箱的长为 $\\sqrt[3]{2}\\text{m}$、宽为 $\\sqrt[3]{2}\\text{m}$、高为 $\\sqrt[3]{2}\\text{m}$ 时，水箱所用的材料最省。"
          ],
          "answer": "当长、宽、高均为 $\\sqrt[3]{2}\\text{m}$ 时，水箱所用的材料最省。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 195–197 页"
        },
        {
          "id": "e2-8-59",
          "sectionId": "dut-8-7",
          "label": "提升训练营 例 1",
          "problem": "求函数 $f(x,y)=e^{-xy}$ 在 $D=\\{(x,y)\\mid x^2+4y^2\\leq 1\\}$ 上的最大值与最小值。",
          "solution": [
            "令 $\\begin{cases}f_x(x,y)=-ye^{-xy}=0,\\\\ f_y(x,y)=-xe^{-xy}=0,\\end{cases}$ 在 $D$ 内有驻点 $(0,0)$，且 $f(0,0)=1$。",
            "区域边界为 $x^2+4y^2=1$，构造拉格朗日函数 $L(x,y,\\lambda)=e^{-xy}+\\lambda(x^2+4y^2-1)$，令",
            "$\\begin{cases}L_x(x,y,\\lambda)=-ye^{-xy}+2\\lambda x=0,\\\\ L_y(x,y,\\lambda)=-xe^{-xy}+8\\lambda y=0,\\\\ L_\\lambda(x,y,\\lambda)=x^2+4y^2-1=0,\\end{cases}$",
            "解得可能的条件极值点 $\\left(\\frac{\\sqrt{2}}{2},\\frac{\\sqrt{2}}{4}\\right)$，$\\left(\\frac{\\sqrt{2}}{2},-\\frac{\\sqrt{2}}{4}\\right)$，$\\left(-\\frac{\\sqrt{2}}{2},\\frac{\\sqrt{2}}{4}\\right)$，$\\left(-\\frac{\\sqrt{2}}{2},-\\frac{\\sqrt{2}}{4}\\right)$，且",
            "$f\\left(\\frac{\\sqrt{2}}{2},\\frac{\\sqrt{2}}{4}\\right)=f\\left(-\\frac{\\sqrt{2}}{2},-\\frac{\\sqrt{2}}{4}\\right)=e^{-\\frac{1}{4}}$，$f\\left(-\\frac{\\sqrt{2}}{2},\\frac{\\sqrt{2}}{4}\\right)=f\\left(\\frac{\\sqrt{2}}{2},-\\frac{\\sqrt{2}}{4}\\right)=e^{\\frac{1}{4}}$。",
            "与 $f(0,0)=1$ 比较，可得最小值 $e^{-\\frac{1}{4}}$，最大值 $e^{\\frac{1}{4}}$。"
          ],
          "answer": "最大值 $e^{\\frac{1}{4}}$（在点 $\\left(-\\frac{\\sqrt{2}}{2},\\frac{\\sqrt{2}}{4}\\right)$ 与 $\\left(\\frac{\\sqrt{2}}{2},-\\frac{\\sqrt{2}}{4}\\right)$ 处），最小值 $e^{-\\frac{1}{4}}$（在点 $\\left(\\frac{\\sqrt{2}}{2},\\frac{\\sqrt{2}}{4}\\right)$ 与 $\\left(-\\frac{\\sqrt{2}}{2},-\\frac{\\sqrt{2}}{4}\\right)$ 处）。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 211–212 页"
        },
        {
          "id": "e2-8-60",
          "sectionId": "dut-8-7",
          "label": "例 1",
          "problem": "求函数 $z=x^2+y^2$ 在约束条件 $\\frac{x}{2}+\\frac{y}{3}=1$ 下的极值。",
          "solution": [
            "作拉格朗日函数 $F(x,y,\\lambda)=x^2+y^2+\\lambda\\left(\\frac{x}{2}+\\frac{y}{3}-1\\right)$，求其对 $x$、$y$、$\\lambda$ 的偏导数，并使之为零，得到",
            "$\\begin{cases}2x+\\dfrac{\\lambda}{2}=0,\\\\ 2y+\\dfrac{\\lambda}{3}=0,\\\\ \\dfrac{x}{2}+\\dfrac{y}{3}-1=0,\\end{cases}$",
            "解得 $x=\\frac{18}{13}$，$y=\\frac{12}{13}$，$\\lambda=-\\frac{72}{13}$。点 $\\left(\\frac{18}{13},\\frac{12}{13}\\right)$ 是唯一可能的极值点，由实际问题可知，存在极小值点，故 $f\\left(\\frac{18}{13},\\frac{12}{13}\\right)=\\frac{36}{13}$ 是函数在约束条件 $\\frac{x}{2}+\\frac{y}{3}=1$ 下的极小值。"
          ],
          "answer": "极小值 $z=\\frac{36}{13}$，在点 $\\left(\\frac{18}{13},\\frac{12}{13}\\right)$ 处取得。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 206–207 页"
        },
        {
          "id": "e2-8-61",
          "sectionId": "dut-8-7",
          "label": "例 2",
          "problem": "求表面积为 $a^2$ 而体积为最大的长方体的体积。",
          "solution": [
            "设长方体的三棱长为 $x$、$y$、$z$，问题是在条件 $\\varphi(x,y,z)=2xy+2yz+2xz-a^2=0$ 下，求函数 $V=xyz$（$x>0$，$y>0$，$z>0$）的最大值。",
            "作拉格朗日函数 $L(x,y,z,\\lambda)=xyz+\\lambda(2xy+2yz+2xz-a^2)$，求其对 $x$、$y$、$z$、$\\lambda$ 的偏导数，并使之为零，得到",
            "$\\begin{cases}yz+2\\lambda(y+z)=0,\\\\ xz+2\\lambda(x+z)=0,\\\\ xy+2\\lambda(y+x)=0,\\\\ 2xy+2yz+2xz-a^2=0.\\end{cases}$",
            "因 $x$、$y$、$z$ 都不等于零，所以由上式可得 $\\frac{x}{y}=\\frac{x+z}{y+z}$，$\\frac{y}{z}=\\frac{x+y}{x+z}$，由以上两式解得 $x=y=z$，即 $x=y=z=\\frac{\\sqrt{6}}{6}a$，$\\lambda=-\\frac{\\sqrt{6}}{24}a$。",
            "这是唯一可能的极值点。由问题本身可知最大值一定存在，所以最大值就在这个可能的极值点处取得。也就是说，表面积为 $a^2$ 的长方体中，以棱长为 $\\frac{\\sqrt{6}}{6}a$ 的正方体的体积为最大，最大体积 $V=\\frac{\\sqrt{6}}{36}a^3$。"
          ],
          "answer": "最大体积 $V=\\frac{\\sqrt{6}}{36}a^3$，此时 $x=y=z=\\frac{\\sqrt{6}}{6}a$（正方体）。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 208–209 页",
          "editorNote": "课件第 208 页约束条件中把 $2xz$ 误印为 $2xx$，与同行拉格朗日函数中的 $2xz$ 不符，此处按正确式 $2xy+2yz+2xz-a^2=0$ 书写。"
        }
      ]
    },
    {
      "id": "dut-8-8",
      "chapterId": "dut-ch8",
      "number": "8.8",
      "title": "空间曲线的切线与法平面",
      "intro": "以割线的极限定义空间曲线在一点的切线，给出参数方程情形下切线方程、切向量 τ=(x′(t₀),y′(t₀),z′(t₀)) 与法平面方程，再讨论曲线以 y=ψ(x)、z=ω(x) 及 F=G=0 给出时的切向量和切线、法平面方程。",
      "sources": [
        "高等数学（下）课件-第8章.pptx"
      ],
      "cards": [
        {
          "id": "c2-8-71",
          "sectionId": "dut-8-8",
          "kind": "definition",
          "title": "参数方程情形：切线与切向量",
          "brief": "曲线 Γ: x=φ(t), y=ψ(t), z=ω(t)，割线 M₀M 当 M→M₀ 时的极限位置 M₀T 称为切线，其方程为 (x−x₀)/φ′(t₀)=(y−y₀)/ψ′(t₀)=(z−z₀)/ω′(t₀)；切线的方向向量 τ=(x′(t₀),y′(t₀),z′(t₀)) 称为切向量。",
          "body": [
            "设空间曲线 $\\Gamma$ 的参数方程为 $x=\\varphi(t)$，$y=\\psi(t)$，$z=\\omega(t)$（$\\alpha\\leq t\\leq\\beta$），式中的三个函数都可导，且导数不全为零。",
            "在曲线 $\\Gamma$ 上取对应于参数 $t=t_0$ 的一点 $M_0(x_0,y_0,z_0)$ 及对应于参数 $t=t_0+\\Delta t$ 的邻近一点 $M(x_0+\\Delta x,y_0+\\Delta y,z_0+\\Delta z)$（图 8-18）。由解析几何知识，曲线的割线 $M_0M$ 的方程是 $\\frac{x-x_0}{\\Delta x}=\\frac{y-y_0}{\\Delta y}=\\frac{z-z_0}{\\Delta z}$。",
            "当点 $M$ 沿着曲线 $\\Gamma$ 趋于点 $M_0$ 时，割线 $M_0M$ 的极限位置 $M_0T$ 就是曲线在点 $M_0$ 处的切线。上式中 $\\Delta x$、$\\Delta y$、$\\Delta z$ 同时除以 $\\Delta t$，得 $\\frac{x-x_0}{\\frac{\\Delta x}{\\Delta t}}=\\frac{y-y_0}{\\frac{\\Delta y}{\\Delta t}}=\\frac{z-z_0}{\\frac{\\Delta z}{\\Delta t}}$，令 $M\\to M_0$（此时 $\\Delta t\\to 0$），对上式取极限得到曲线 $\\Gamma$ 在点 $M_0$ 处的切线方程。",
            "曲线在某点处切线的方向向量称为曲线的切向量，向量 $\\boldsymbol{\\tau}=(x'(t_0),y'(t_0),z'(t_0))$ 就是曲线 $\\Gamma$ 在点 $M_0$ 处的一个切向量。"
          ],
          "formulas": [
            "\\frac{x-x_0}{\\varphi'(t_0)}=\\frac{y-y_0}{\\psi'(t_0)}=\\frac{z-z_0}{\\omega'(t_0)}",
            "\\boldsymbol{\\tau}=(x'(t_0),y'(t_0),z'(t_0))"
          ],
          "exampleIds": [
            "e2-8-62"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 215–216 页"
        },
        {
          "id": "c2-8-72",
          "sectionId": "dut-8-8",
          "kind": "definition",
          "title": "法平面",
          "brief": "过点 M₀ 且与切线垂直的平面称为曲线在 M₀ 处的法平面，切向量就是法平面的法向量：φ′(t₀)(x−x₀)+ψ′(t₀)(y−y₀)+ω′(t₀)(z−z₀)=0。",
          "body": [
            "过点 $M_0$ 且与切线垂直的平面称为曲线 $\\Gamma$ 在点 $M_0$ 处的法平面。此时在点 $M_0$ 处的切线的切向量就是法平面的法向量，因此法平面的方程为",
            "注意 求空间曲线的切线与法平面方程的关键在于求出切向量。"
          ],
          "formulas": [
            "\\varphi'(t_0)(x-x_0)+\\psi'(t_0)(y-y_0)+\\omega'(t_0)(z-z_0)=0"
          ],
          "exampleIds": [
            "e2-8-62"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 217 页"
        },
        {
          "id": "c2-8-73",
          "sectionId": "dut-8-8",
          "kind": "formula",
          "title": "曲线以 y=ψ(x)，z=ω(x) 给出的情形",
          "brief": "取 x 为参数，切向量 τ=(1,ψ′(x₀),ω′(x₀))，切线 (x−x₀)/1=(y−y₀)/ψ′(x₀)=(z−z₀)/ω′(x₀)，法平面 (x−x₀)+ψ′(x₀)(y−y₀)+ω′(x₀)(z−z₀)=0。",
          "body": [
            "现在我们再来讨论空间曲线 $\\Gamma$ 的方程以另外两种形式给出的情形。若空间曲线 $\\Gamma$ 的方程为 $\\begin{cases}y=\\psi(x),\\\\ z=\\omega(x),\\end{cases}$ 则曲线可写成以 $x$ 为参数的方程 $\\begin{cases}x=x,\\\\ y=\\psi(x),\\\\ z=\\omega(x).\\end{cases}$",
            "若 $\\psi(x)$、$\\omega(x)$ 都在 $x=x_0$ 处可导，则根据上面的讨论可知 $\\boldsymbol{\\tau}=(1,\\psi'(x_0),\\omega'(x_0))$，因此曲线 $\\Gamma$ 在点 $M_0(x_0,y_0,z_0)$ 处的切线方程与法平面方程分别为如下公式。"
          ],
          "formulas": [
            "\\boldsymbol{\\tau}=(1,\\psi'(x_0),\\omega'(x_0))",
            "\\frac{x-x_0}{1}=\\frac{y-y_0}{\\psi'(x_0)}=\\frac{z-z_0}{\\omega'(x_0)}",
            "(x-x_0)+\\psi'(x_0)(y-y_0)+\\omega'(x_0)(z-z_0)=0"
          ],
          "exampleIds": [
            "e2-8-63"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 219–220 页",
          "editorNote": "课件第 220 页把切向量写作 $\\boldsymbol{\\tau}=(1,\\varphi'(x_0),\\psi'(x_0))$，与同一页切线、法平面方程中使用的 $\\psi'(x_0)$、$\\omega'(x_0)$ 不一致，此处按 $\\boldsymbol{\\tau}=(1,\\psi'(x_0),\\omega'(x_0))$ 书写。"
        },
        {
          "id": "c2-8-74",
          "sectionId": "dut-8-8",
          "kind": "formula",
          "title": "曲线以 F(x,y,z)=0，G(x,y,z)=0 给出的情形",
          "brief": "设 ∂(F,G)/∂(y,z) 在 M₀ 处不为零，由隐函数求导得 ψ′(x₀)、ω′(x₀)，切向量 τ=(|F_y F_z; G_y G_z|, |F_z F_x; G_z G_x|, |F_x F_y; G_x G_y|)（各行列式在 M₀ 处取值）。",
          "body": [
            "若空间曲线 $\\Gamma$ 的方程为 $\\begin{cases}F(x,y,z)=0,\\\\ G(x,y,z)=0,\\end{cases}$ $M_0(x_0,y_0,z_0)$ 是曲线 $\\Gamma$ 上的一个点。设函数 $F$ 和 $G$ 有对各个变量的连续偏导数，且 $\\left.\\frac{\\partial(F,G)}{\\partial(y,z)}\\right|_{(x_0,y_0,z_0)}\\neq 0$。这时方程组在点 $M_0$ 的某一邻域内确定了一组函数 $y=\\psi(x)$，$z=\\omega(x)$。",
            "求曲线 $\\Gamma$ 在点 $M_0$ 处的切线方程和法平面方程，只要求出 $\\psi'(x_0)$、$\\omega'(x_0)$ 即可。为此，我们在恒等式 $F[x,\\psi(x),\\omega(x)]\\equiv 0$，$G[x,\\psi(x),\\omega(x)]\\equiv 0$ 两边分别对 $x$ 求全导数，得 $\\begin{cases}\\frac{\\partial F}{\\partial x}+\\frac{\\partial F}{\\partial y}\\frac{dy}{dx}+\\frac{\\partial F}{\\partial z}\\frac{dz}{dx}=0,\\\\ \\frac{\\partial G}{\\partial x}+\\frac{\\partial G}{\\partial y}\\frac{dy}{dx}+\\frac{\\partial G}{\\partial z}\\frac{dz}{dx}=0.\\end{cases}$",
            "由假设可知，在点 $M_0$ 的某个邻域内 $J=\\frac{\\partial(F,G)}{\\partial(y,z)}\\neq 0$，故可解得 $\\frac{dy}{dx}=\\psi'(x)$、$\\frac{dz}{dx}=\\omega'(x)$（如下式）。",
            "于是 $\\boldsymbol{\\tau}=(1,\\psi'(x_0),\\omega'(x_0))$ 是曲线 $\\Gamma$ 在点 $M_0$ 处的一个切向量。分子分母中带下标 $M_0$ 的行列式表示行列式在点 $M_0(x_0,y_0,z_0)$ 的值。把上面的切向量 $\\boldsymbol{\\tau}$ 乘 $\\begin{vmatrix}F_y & F_z\\\\ G_y & G_z\\end{vmatrix}_{M_0}$，即得如下形式的切向量，它是曲线 $\\Gamma$ 在点 $M_0$ 处的一个切向量，代入点向式方程即可写出切线方程与法平面方程。"
          ],
          "formulas": [
            "\\frac{dy}{dx}=\\psi'(x)=\\frac{\\begin{vmatrix}F_z & F_x\\\\ G_z & G_x\\end{vmatrix}}{\\begin{vmatrix}F_y & F_z\\\\ G_y & G_z\\end{vmatrix}},\\qquad \\frac{dz}{dx}=\\omega'(x)=\\frac{\\begin{vmatrix}F_x & F_y\\\\ G_x & G_y\\end{vmatrix}}{\\begin{vmatrix}F_y & F_z\\\\ G_y & G_z\\end{vmatrix}}",
            "\\boldsymbol{\\tau}=\\left(\\begin{vmatrix}F_y & F_z\\\\ G_y & G_z\\end{vmatrix}_{M_0},\\ \\begin{vmatrix}F_z & F_x\\\\ G_z & G_x\\end{vmatrix}_{M_0},\\ \\begin{vmatrix}F_x & F_y\\\\ G_x & G_y\\end{vmatrix}_{M_0}\\right)",
            "\\frac{x-x_0}{\\begin{vmatrix}F_y & F_z\\\\ G_y & G_z\\end{vmatrix}_{M_0}}=\\frac{y-y_0}{\\begin{vmatrix}F_z & F_x\\\\ G_z & G_x\\end{vmatrix}_{M_0}}=\\frac{z-z_0}{\\begin{vmatrix}F_x & F_y\\\\ G_x & G_y\\end{vmatrix}_{M_0}}",
            "\\begin{vmatrix}F_y & F_z\\\\ G_y & G_z\\end{vmatrix}_{M_0}(x-x_0)+\\begin{vmatrix}F_z & F_x\\\\ G_z & G_x\\end{vmatrix}_{M_0}(y-y_0)+\\begin{vmatrix}F_x & F_y\\\\ G_x & G_y\\end{vmatrix}_{M_0}(z-z_0)=0"
          ],
          "exampleIds": [
            "e2-8-64"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 222–225 页"
        },
        {
          "id": "c2-8-75",
          "sectionId": "dut-8-8",
          "kind": "theorem",
          "title": "隐式方程 F(x,y,z)=0 的情形：切平面",
          "brief": "曲面 Σ 上过 M₀ 的任何曲线在 M₀ 处的切线都与向量 n=(F_x,F_y,F_z)|_{M₀} 垂直，从而都在同一平面上，这个平面称为切平面：F_x(x−x₀)+F_y(y−y₀)+F_z(z−z₀)=0。",
          "body": [
            "设曲面 $\\Sigma$ 由方程 $F(x,y,z)=0$ 给出，$M_0(x_0,y_0,z_0)$ 是曲面 $\\Sigma$ 上的一点，并设函数 $F(x,y,z)$ 的偏导数在该点连续且不同时为零。在曲面 $\\Sigma$ 上，通过点 $M_0$ 任意引一条曲线 $\\Gamma$（如图 8-19），假定曲线 $\\Gamma$ 的参数方程为 $x=\\varphi(t)$，$y=\\psi(t)$，$z=\\omega(t)$（$\\alpha\\leq t\\leq\\beta$），参数 $t=t_0$ 对应于点 $M_0(x_0,y_0,z_0)$ 且 $\\varphi'(t_0)$、$\\psi'(t_0)$、$\\omega'(t_0)$ 不全为零，曲线 $\\Gamma$ 在点 $M_0$ 处的切向量为 $\\boldsymbol{\\tau}=(x'(t_0),y'(t_0),z'(t_0))$。",
            "我们现在要证明，在曲面 $\\Sigma$ 上通过点 $M_0$ 且在点 $M_0$ 处具有切线的任何曲线，它们的切线都在同一个平面上。因为曲线 $\\Gamma$ 完全在曲面 $\\Sigma$ 上，所以有恒等式 $F[\\varphi(t),\\psi(t),\\omega(t)]\\equiv 0$，又因为 $F(x,y,z)$ 在点 $(x_0,y_0,z_0)$ 处有连续偏导数，且 $\\varphi'(t_0)$、$\\psi'(t_0)$、$\\omega'(t_0)$ 存在，所以这恒等式左边的复合函数在 $t=t_0$ 时有全导数，且这全导数等于零，即有",
            "引入向量 $\\boldsymbol{n}=(F_x(x_0,y_0,z_0),F_y(x_0,y_0,z_0),F_z(x_0,y_0,z_0))$，则上式可改写为 $\\boldsymbol{n}\\cdot\\boldsymbol{\\tau}=0$，即向量 $\\boldsymbol{n}$ 与向量 $\\boldsymbol{\\tau}$ 垂直。因为曲线 $\\Gamma$ 是曲面 $\\Sigma$ 上通过点 $M_0$ 的任意曲线，所以曲面 $\\Sigma$ 上通过点 $M_0$ 的一切曲线在点 $M_0$ 处的切线都与向量 $\\boldsymbol{n}$ 垂直，从而它们都在同一个平面上，这个平面称为曲面 $\\Sigma$ 在点 $M_0$ 处的切平面。这切平面的方程如下式。"
          ],
          "formulas": [
            "\\left.\\frac{\\mathrm{d}}{\\mathrm{d}t}F[\\varphi(t),\\psi(t),\\omega(t)]\\right|_{t=t_0}=F_x(x_0,y_0,z_0)\\varphi'(t_0)+F_y(x_0,y_0,z_0)\\psi'(t_0)+F_z(x_0,y_0,z_0)\\omega'(t_0)=0",
            "F_x(x_0,y_0,z_0)(x-x_0)+F_y(x_0,y_0,z_0)(y-y_0)+F_z(x_0,y_0,z_0)(z-z_0)=0"
          ],
          "exampleIds": [
            "e2-8-65"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 229–231 页"
        },
        {
          "id": "c2-8-76",
          "sectionId": "dut-8-8",
          "kind": "definition",
          "title": "法线与法向量",
          "brief": "过 M₀ 且垂直于切平面的直线称为曲面在该点的法线：(x−x₀)/F_x=(y−y₀)/F_y=(z−z₀)/F_z（各偏导数在 M₀ 取值）；n=(F_x,F_y,F_z)|_{M₀} 是曲面在 M₀ 处的一个法向量。",
          "body": [
            "通过点 $M_0(x_0,y_0,z_0)$ 且垂直于切平面的直线称为曲面在该点的法线。法线方程是",
            "垂直于曲面上切平面的向量称为曲面的法向量。向量 $\\boldsymbol{n}=(F_x(x_0,y_0,z_0),F_y(x_0,y_0,z_0),F_z(x_0,y_0,z_0))$ 就是曲面 $\\Sigma$ 在点 $M_0$ 处的一个法向量。"
          ],
          "formulas": [
            "\\frac{x-x_0}{F_x(x_0,y_0,z_0)}=\\frac{y-y_0}{F_y(x_0,y_0,z_0)}=\\frac{z-z_0}{F_z(x_0,y_0,z_0)}",
            "\\boldsymbol{n}=(F_x(x_0,y_0,z_0),F_y(x_0,y_0,z_0),F_z(x_0,y_0,z_0))"
          ],
          "exampleIds": [
            "e2-8-65"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 232 页"
        },
        {
          "id": "c2-8-77",
          "sectionId": "dut-8-8",
          "kind": "formula",
          "title": "显式方程 z=f(x,y) 的情形",
          "brief": "令 F=z−f(x,y)，则 F_x=−f_x，F_y=−f_y，F_z=1，法向量 n=(−f_x(x₀,y₀),−f_y(x₀,y₀),1)，切平面 f_x(x₀,y₀)(x−x₀)+f_y(x₀,y₀)(y−y₀)−(z−z₀)=0，法线 (x−x₀)/f_x(x₀,y₀)=(y−y₀)/f_y(x₀,y₀)=(z−z₀)/(−1)。",
          "body": [
            "设曲面 $\\Sigma$ 的方程为 $z=f(x,y)$，且 $f$ 有连续偏导数。令 $F(x,y,z)=z-f(x,y)$，则 $F_x=-f_x$，$F_y=-f_y$，$F_z=1$。",
            "于是曲面 $\\Sigma$ 在点 $M_0(x_0,y_0,z_0)$ 处的法向量为 $\\boldsymbol{n}=(-f_x(x_0,y_0),-f_y(x_0,y_0),1)$，切平面方程与法线方程分别为如下公式（其中 $f_x(x_0,y_0)$、$f_y(x_0,y_0)$ 表示偏导数在点 $(x_0,y_0)$ 处的值）。",
            "两平面夹角等于它们法向量之间的夹角，因此曲面与坐标面的夹角可通过法向量与坐标面法向量的夹角（取余弦的绝对值）求得。"
          ],
          "formulas": [
            "\\boldsymbol{n}=(-f_x(x_0,y_0),-f_y(x_0,y_0),1)",
            "f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0)-(z-z_0)=0",
            "\\frac{x-x_0}{f_x(x_0,y_0)}=\\frac{y-y_0}{f_y(x_0,y_0)}=\\frac{z-z_0}{-1}"
          ],
          "exampleIds": [
            "e2-8-66",
            "e2-8-67"
          ],
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 234 页"
        }
      ],
      "examples": [
        {
          "id": "e2-8-62",
          "sectionId": "dut-8-8",
          "label": "例 1",
          "problem": "求曲线 $x=t-1$，$y=t+1$，$z=3t^2$ 在点 $(0,2,3)$ 处的切线与法平面方程。",
          "solution": [
            "点 $(0,2,3)$ 对应的参数 $t=1$，此时 $x'(t)|_{t=1}=1$，$y'(t)|_{t=1}=1$，$z'(t)|_{t=1}=6t|_{t=1}=6$。",
            "所以切线的方向向量为 $\\boldsymbol{\\tau}=(1,1,6)$，于是切线方程为 $\\frac{x}{1}=\\frac{y-2}{1}=\\frac{z-3}{6}$，",
            "法平面方程为 $1\\cdot x+1\\cdot(y-2)+6\\cdot(z-3)=0$，化简得 $x+y+6z-20=0$。"
          ],
          "answer": "切线方程 $\\frac{x}{1}=\\frac{y-2}{1}=\\frac{z-3}{6}$；法平面方程 $x+y+6z-20=0$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 218 页"
        },
        {
          "id": "e2-8-63",
          "sectionId": "dut-8-8",
          "label": "例 2",
          "problem": "求曲线 $\\Gamma$：$\\begin{cases}y=2x^3,\\\\ z=x+3\\end{cases}$ 在点 $M(1,2,4)$ 处的切线及法平面方程。",
          "solution": [
            "将曲线写成以 $x$ 为参数方程的形式 $\\begin{cases}x=x,\\\\ y=2x^3,\\\\ z=x+3,\\end{cases}$ 曲线在点 $M(1,2,4)$ 的切线的切向量为 $\\boldsymbol{\\tau}|_{x=1}=(1,6,1)$，",
            "因此所求切线方程为 $\\frac{x-1}{1}=\\frac{y-2}{6}=\\frac{z-4}{1}$，",
            "法平面方程为 $1\\cdot(x-1)+6\\cdot(y-2)+1\\cdot(z-4)=0$，即 $x+6y+z-17=0$。"
          ],
          "answer": "切线方程 $\\frac{x-1}{1}=\\frac{y-2}{6}=\\frac{z-4}{1}$；法平面方程 $x+6y+z-17=0$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 221 页"
        },
        {
          "id": "e2-8-64",
          "sectionId": "dut-8-8",
          "label": "例 3",
          "problem": "求曲线 $\\begin{cases}x^2+y^2+z^2=4,\\\\ x+y+z=0\\end{cases}$ 在点 $(1,-2,1)$ 处的切线及法平面方程。",
          "solution": [
            "方程组两边同时关于 $x$ 求导，得",
            "$\\begin{cases}2x+2y\\frac{dy}{dx}+2z\\frac{dz}{dx}=0,\\\\ 1+\\frac{dy}{dx}+\\frac{dz}{dx}=0,\\end{cases}$",
            "解方程组得 $\\frac{dy}{dx}=\\frac{z-x}{y-z}$，$\\frac{dz}{dx}=\\frac{x-y}{y-z}$。",
            "将点 $(1,-2,1)$ 代入，得 $\\left.\\frac{dy}{dx}\\right|_{(1,-2,1)}=\\left.\\frac{z-x}{y-z}\\right|_{(1,-2,1)}=0$，$\\left.\\frac{dz}{dx}\\right|_{(1,-2,1)}=\\left.\\frac{x-y}{y-z}\\right|_{(1,-2,1)}=-1$，",
            "故曲线在点 $(1,-2,1)$ 处的切向量为 $\\boldsymbol{\\tau}=(1,0,-1)$，所以切线方程为 $\\frac{x-1}{1}=\\frac{y+2}{0}=\\frac{z-1}{-1}$，",
            "法平面方程为 $1\\cdot(x-1)+0\\cdot(y+2)+(-1)\\cdot(z-1)=0$，即 $x-z=0$。"
          ],
          "answer": "切线方程 $\\frac{x-1}{1}=\\frac{y+2}{0}=\\frac{z-1}{-1}$；法平面方程 $x-z=0$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 226–227 页"
        },
        {
          "id": "e2-8-65",
          "sectionId": "dut-8-8",
          "label": "例 1",
          "problem": "求曲面 $f(x,y,z)=x^2+y^2+z-9=0$ 在点 $M(1,2,4)$ 处的切平面和法线。",
          "solution": [
            "$f_x(1,2,4)=2x|_{(1,2,4)}=2$，$f_y(1,2,4)=2y|_{(1,2,4)}=4$，$f_z(1,2,4)=1|_{(1,2,4)}=1$，",
            "故法向量 $\\boldsymbol{n}=(2,4,1)$。切平面方程为 $2\\cdot(x-1)+4\\cdot(y-2)+1\\cdot(z-4)=0$，即 $2x+4y+z=14$。",
            "法线方程为 $\\frac{x-1}{2}=\\frac{y-2}{4}=\\frac{z-4}{1}$。"
          ],
          "answer": "切平面方程 $2x+4y+z=14$；法线方程 $\\frac{x-1}{2}=\\frac{y-2}{4}=\\frac{z-4}{1}$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 233 页"
        },
        {
          "id": "e2-8-66",
          "sectionId": "dut-8-8",
          "label": "例 2",
          "problem": "求旋转抛物面 $z=x^2+y^2-1$ 在点 $(2,1,4)$ 处的切平面及法线方程。",
          "solution": [
            "这里 $F(x,y,z)=x^2+y^2-z-1$，于是 $\\boldsymbol{n}=(f_x,f_y,-1)=(2x,2y,-1)$，",
            "所以切平面在点 $(2,1,4)$ 的法向量为 $\\boldsymbol{n}|_{(2,1,4)}=(4,2,-1)$，",
            "故切平面方程为 $4(x-2)+2(y-1)-(z-4)=0$，即 $4x+2y-z-6=0$，",
            "法线方程为 $\\frac{x-2}{4}=\\frac{y-1}{2}=\\frac{z-4}{-1}$。"
          ],
          "answer": "切平面方程 $4x+2y-z-6=0$；法线方程 $\\frac{x-2}{4}=\\frac{y-1}{2}=\\frac{z-4}{-1}$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 235 页"
        },
        {
          "id": "e2-8-67",
          "sectionId": "dut-8-8",
          "label": "提升训练营 例 1",
          "problem": "求旋转椭球面 $3x^2+y^2+z^2=16$ 上点 $(-1,-2,3)$ 处的切平面与 $xOy$ 面的夹角的余弦。",
          "solution": [
            "令 $F(x,y,z)=3x^2+y^2+z^2-16$，曲面的法向量为 $\\boldsymbol{n}=(F_x,F_y,F_z)=(6x,2y,2z)$，",
            "曲面在 $(-1,-2,3)$ 处的法向量为 $\\boldsymbol{n}_1=\\boldsymbol{n}|_{(-1,-2,3)}=(-6,-4,6)$，",
            "$xOy$ 面的法向量为 $\\boldsymbol{n}_2=(0,0,1)$，记 $\\boldsymbol{n}_1$ 与 $\\boldsymbol{n}_2$ 的夹角为 $\\theta$，则所求的余弦值为",
            "$\\cos\\theta=\\frac{|\\boldsymbol{n}_1\\cdot\\boldsymbol{n}_2|}{|\\boldsymbol{n}_1|\\cdot|\\boldsymbol{n}_2|}=\\frac{6}{\\sqrt{6^2+4^2+6^2}}=\\frac{3}{\\sqrt{22}}$。"
          ],
          "answer": "切平面与 $xOy$ 面夹角的余弦为 $\\frac{3}{\\sqrt{22}}$。",
          "source": "高等数学（下）课件-第8章.pptx",
          "pages": "第 236 页"
        }
      ]
    }
  ]
}
