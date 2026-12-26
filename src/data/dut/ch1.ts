import type { CourseChapter } from '../types'
import { realNumbers } from './ch1RealNumbers'

export const ch1: CourseChapter = {
  "id": "dut-ch1",
  "number": 1,
  "title": "函数、极限与连续",
  "subtitle": "映射、函数、极限与连续 —— 微积分的语言与地基",
  "sections": [
    {
      "id": "dut-1-1",
      "chapterId": "dut-ch1",
      "number": "1.1",
      "title": "集合与函数",
      "intro": "集合的语言与函数概念：集合及其运算、实数集与确界、映射与函数、函数的初等性质与运算、逆映射与反函数、初等函数与重要的非初等函数。",
      "sources": [
        "高等数学上册课件1.ppt",
        "一元函数的概念.pdf",
        "映射的概念.pdf"
      ],
      "cards": [
        {
          "id": "c2-1-01",
          "kind": "definition",
          "title": "集合的概念与表示",
          "brief": "研究对象的整体称为集合；元素具有确定性、互异性、无序性。",
          "body": [
            "把研究对象统称为元素，一些元素组成的总体叫作集合。集合具有确定性、互异性与无序性：「身材较高的人」不能构成集合，因为它的元素不是确定的。",
            "有限集可用列举法表示，如 $A=\\{a_1,a_2,\\dots,a_n\\}$；无限集用描述法写出元素满足的条件，如 $M=\\{(x,y)\\mid x^2+y^2=1\\}$。不含任何元素的集合称为空集，记作 $\\varnothing$。",
            "常用数集：自然数集 $\\mathbb{N}$、正整数集 $\\mathbb{N}_+$、整数集 $\\mathbb{Z}$、有理数集 $\\mathbb{Q}$、实数集 $\\mathbb{R}$，且 $\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}$。本书用到的集合主要是数集，若无特别声明，提到的数都是实数。"
          ],
          "tips": [
            "「$a\\in A$」描述元素与集合的关系，「$A\\subset B$」描述集合与集合的关系，两者不要混用。"
          ],
          "source": "高等数学上册课件1.ppt",
          "pages": "第 3–4 页",
          "sectionId": "dut-1-1",
          "exampleIds": [
            "ex-dut-1-1-2"
          ]
        },
        {
          "id": "c2-1-02",
          "kind": "definition",
          "title": "子集、集合相等与集合运算",
          "brief": "子集与相等由元素归属刻画；并、交、差、补是集合的基本运算。",
          "body": [
            "若 $x\\in A$ 必有 $x\\in B$，则 $A$ 是 $B$ 的子集，记作 $A\\subseteq B$；若 $A\\subseteq B$ 且 $B\\subseteq A$，则称 $A$ 与 $B$ 相等，记作 $A=B$。子集且不相等称为真子集。恒有 $A\\subseteq A$、$\\varnothing\\subseteq A$；包含关系有传递性。",
            "并集 $A\\cup B=\\{x\\mid x\\in A \\text{ 或 } x\\in B\\}$，交集 $A\\cap B=\\{x\\mid x\\in A \\text{ 且 } x\\in B\\}$，差集 $A\\setminus B=\\{x\\mid x\\in A \\text{ 且 } x\\notin B\\}$；在全集 $X$ 中 $A$ 的补集为 $\\complement_X A=X\\setminus A$，且 $(\\complement_X A)^{c}=A$。笛卡儿积 $A\\times B=\\{(x,y)\\mid x\\in A,\\ y\\in B\\}$；特例 $\\mathbb{R}\\times\\mathbb{R}=\\mathbb{R}^2$ 为二维实平面全体点集。",
            "运算法则：交换律、结合律、分配律 $A\\cup(B\\cap C)=(A\\cup B)\\cap(A\\cup C)$、幂等律 $A\\cup A=A$、吸收律 $A\\cup\\varnothing=A$、$A\\cap\\varnothing=\\varnothing$，以及 $A\\cup B=A\\iff B\\subseteq A\\iff A\\cap B=B$。",
            "对偶律（De Morgan）：$(A\\cup B)^{c}=A^{c}\\cap B^{c}$，$(A\\cap B)^{c}=A^{c}\\cup B^{c}$。",
            "实数与数轴上的点一一对应，因此数集也称为点集；区间就是按几何特征命名的一类数集。"
          ],
          "tips": [
            "证明两集合相等的标准路线是双向包含：先证 $A\\subseteq B$，再证 $B\\subseteq A$。"
          ],
          "source": "1.1集合与函数.pdf",
          "pages": "9–11",
          "sectionId": "dut-1-1",
          "exampleIds": [
            "ex-dut-1-1-2"
          ]
        },
        {
          "id": "c-1-1-05",
          "sectionId": "dut-1-1",
          "kind": "definition",
          "title": "区间：实数集的基本连通子集",
          "brief": "区间是「一段连续的实数」，按端点取不取到分为开、闭、半开半闭，按有无界分为有限与无限。",
          "body": [
            "有界区间：$(a,b)=\\{x\\in\\mathbb{R}:a<x<b\\}$，$[a,b]=\\{x\\in\\mathbb{R}:a\\le x\\le b\\}$，以及左闭右开 $[a,b)$、左开右闭 $(a,b]$。",
            "无界区间：$(a,+\\infty)$，$[a,+\\infty)$，$(-\\infty,a)$，$(-\\infty,a]$；全实数集记为 $(-\\infty,+\\infty)$。"
          ],
          "formulas": [
            "(a,b)=\\{x\\in\\mathbb{R}:a<x<b\\},\\qquad [a,b]=\\{x\\in\\mathbb{R}:a\\le x\\le b\\}"
          ],
          "tips": [
            "无穷大一侧永远用圆括号：$\\infty$ 不是实数，不能「取到」。"
          ],
          "source": "一元函数的概念.pdf",
          "pages": "3",
          "exampleIds": [
            "ex-dut-1-1-2"
          ]
        },
        {
          "id": "c2-1-03",
          "kind": "definition",
          "title": "邻域与去心邻域",
          "brief": "邻域是以 a 为中心、δ 为半径的开区间；去掉中心即去心邻域。",
          "body": [
            "设 $a$ 与 $\\delta$ 是实数且 $\\delta>0$，集合 $\\{x\\mid |x-a|<\\delta\\}$ 称为点 $a$ 的 $\\delta$ 邻域，记作 $U(a,\\delta)$，即开区间 $(a-\\delta,a+\\delta)$：中心为 $a$、半径为 $\\delta$、长度 $2\\delta$。",
            "去掉中心后 $\\mathring{U}(a,\\delta)=\\{x\\mid 0<|x-a|<\\delta\\}$ 称为去心 $\\delta$ 邻域；条件 $0<|x-a|$ 就表示 $x\\neq a$。",
            "几何上 $|x-a|$ 是点 $x$ 与点 $a$ 的距离，邻域即数轴上与 $a$ 距离小于 $\\delta$ 的点的全体。极限定义中的「$x\\to x_0$」正是在去心邻域内讨论。"
          ],
          "formulas": [
            "U(a,\\delta)=\\{x\\mid |x-a|<\\delta\\}=(a-\\delta,\\,a+\\delta)",
            "\\mathring{U}(a,\\delta)=\\{x\\mid 0<|x-a|<\\delta\\}"
          ],
          "source": "高等数学上册课件1.ppt",
          "pages": "第 8–9 页",
          "sectionId": "dut-1-1",
          "exampleIds": [
            "ex-dut-1-1-2"
          ]
        },
        {
          "id": "c-1-1-14",
          "sectionId": "dut-1-1",
          "kind": "definition",
          "title": "实数集的重要性质",
          "brief": "封闭性、有序性、稠密性、完备性——实数集区别于有理数集的根本在于完备性。",
          "body": [
            "有理运算封闭性：两个有理数的四则运算仍是有理数；实数运算封闭性：两个实数的四则运算仍是实数。",
            "有序性：任意两个实数 $a,b$，$a<b$、$a=b$、$a>b$ 有且只有一个成立。",
            "稠密性：任意两实数之间必存在无穷多个有理数与无理数。",
            "完备性（连续性）：实数与数轴上的点一一对应。有理数集虽稠密却「有洞」，实数集才填满数轴——这是确界存在定理与极限理论的基础。"
          ],
          "source": "1.1集合与函数.pdf",
          "pages": "13",
          "exampleIds": [
            "ex-dut-1-1-5"
          ]
        },
        {
          "id": "c-1-1-15",
          "sectionId": "dut-1-1",
          "kind": "definition",
          "title": "数集的有界性与确界（定义 1.1、1.2）",
          "brief": "上界/下界管一侧，有界要两侧；确界是「最小上界/最大下界」，用 ε 语言刻画「最小/最大」。",
          "body": [
            "若 $\\exists M\\in\\mathbb{R}$ 使 $\\forall x\\in A$ 有 $x\\le M$，称 $A$ 有上界，$M$ 为一个上界；下界同理。既有上界又有下界称有界，否则无界。",
            "有界的等价定义：$\\exists M>0$ 使 $\\forall x\\in A$ 有 $|x|\\le M$；无界的等价定义：$\\forall M>0$，$\\exists x\\in A$ 使 $|x|\\ge M$。",
            "确界：若 $A$ 有上界，称 $A$ 的最小上界为上确界，记 $\\sup A$；若 $A$ 有下界，称最大下界为下确界，记 $\\inf A$。",
            "$\\xi=\\sup A\\iff$ (1) $\\forall x\\in A,\\ x\\le\\xi$；(2) $\\forall\\varepsilon>0,\\ \\exists x\\in A$ 使 $x>\\xi-\\varepsilon$。下确界同理：$\\eta=\\inf A\\iff$ (1) $\\forall x\\in A,\\ x\\ge\\eta$；(2) $\\forall\\varepsilon>0,\\ \\exists x\\in A$ 使 $x<\\eta+\\varepsilon$。",
            "例：$[0,2)$ 的上确界是 $2$、下确界是 $0$。"
          ],
          "formulas": [
            "\\xi=\\sup A\\iff \\big(\\forall x\\in A,\\ x\\le\\xi\\big)\\ \\wedge\\ \\big(\\forall\\varepsilon>0,\\ \\exists x\\in A,\\ x>\\xi-\\varepsilon\\big)"
          ],
          "tips": [
            "确界可能在集合中，也可能不在：$[0,2)$ 的 $\\sup=2$ 不在集合中，$\\inf=0$ 在集合中。",
            "若 $A$ 有最大值，则最大值就是上确界；反之有上确界未必有最大值。若 $\\sup A\\in A$，则 $\\sup A$ 是最大值。"
          ],
          "source": "1.1集合与函数.pdf",
          "pages": "15–22",
          "exampleIds": [
            "ex-dut-1-1-5"
          ]
        },
        {
          "id": "c-1-1-16",
          "sectionId": "dut-1-1",
          "kind": "theorem",
          "title": "确界存在定理",
          "brief": "有上（下）界的非空实数集必有上（下）确界——实数完备性的第一种表述。",
          "body": [
            "确界存在定理：有上界的非空实数集必有上确界；有下界的非空实数集必有下确界。",
            "该定理不能在有理数集内成立（如 $\\{x\\in\\mathbb{Q}:x^2<2\\}$ 在有理数内无上确界），它正是实数完备性（连续性）的体现。",
            "它是后续单调有界原理、区间套定理、致密性定理与 Cauchy 收敛原理的共同基础。"
          ],
          "source": "1.1集合与函数.pdf",
          "pages": "22",
          "exampleIds": [
            "ex-dut-1-1-5"
          ]
        },
        {
          "id": "c-1-1-01",
          "sectionId": "dut-1-1",
          "kind": "definition",
          "title": "映射的定义",
          "brief": "映射就是「按规则点名」：X 中每个元素都必须被点到，且只能点一次；Y 中元素可以没人对应。",
          "body": [
            "设 $X,Y$ 是两个非空集合。若存在对应关系 $f$，使对 $X$ 中每个元素 $x$，在 $Y$ 中都有唯一的元素 $y$ 与之对应，则称三元组 $(f,X,Y)$ 是一个映射，记作 $f:X\\to Y$。",
            "$X$ 称为定义域，$Y$ 称为陪域（目标集）；$f(X)=\\{y=f(x):x\\in X\\}$ 称为值域（像集），它是 $Y$ 的子集，未必等于 $Y$。",
            "给定 $x$，$y=f(x)$ 叫 $x$ 的像，$x$ 叫 $y$ 的一个原像；给定 $y$，集合 $f^{-1}(y)=\\{x\\in X:f(x)=y\\}$ 叫 $y$ 的原像集，它可以是空集。"
          ],
          "formulas": [
            "f:X\\to Y,\\qquad f(X)=\\{f(x):x\\in X\\}\\subseteq Y"
          ],
          "tips": [
            "「X 中元素必有像，Y 中元素未必有原像」——课件用「来上课的同学都能点到名，但点到名的未必来上课」帮助记忆。",
            "判断映射抓住两条：存在性（人人有像）与唯一性（一人只有一像）。"
          ],
          "exampleIds": [
            "e-1-1-01"
          ],
          "source": "映射的概念.pdf",
          "pages": "5"
        },
        {
          "id": "c-1-1-02",
          "sectionId": "dut-1-1",
          "kind": "definition",
          "title": "满射、单射与双射",
          "brief": "满射看「Y 是否被盖满」，单射看「原像是否至多一个」，双射是两者兼有。",
          "body": [
            "满射：$f(X)=Y$，即 $Y$ 中每个元素都有原像。",
            "单射：对任意 $y\\in Y$，原像集 $f^{-1}(y)$ 为空集或单点集，即不同的 $x$ 对应不同的像。",
            "双射：既满又单。此时每个 $y$ 恰好对应一个 $x$，故可定义逆映射 $f^{-1}:Y\\to X$，因此双射也叫可逆映射或 1-1 对应。",
            "恒同映射 $I_X:X\\to X$，$I_X(x)=x$，把每个元素映到自身。"
          ],
          "tips": [
            "课件例：某班学生 ↔ 学号是双射；学生 → 成绩是满射（未必单）；成绩 → 0 到 100 的实数是单射（未必满）。"
          ],
          "exampleIds": [
            "e-1-1-01"
          ],
          "source": "映射的概念.pdf",
          "pages": "6"
        },
        {
          "id": "c-1-1-04",
          "sectionId": "dut-1-1",
          "kind": "definition",
          "title": "一元函数的定义与函数相等",
          "brief": "函数是实数集到实数集的映射；两个函数相等要求定义域与对应规则都相同。",
          "body": [
            "设 $X\\subseteq \\mathbb{R}$，映射 $f:X\\to\\mathbb{R}$ 称为一元函数，记为 $y=f(x),\\ x\\in X$；$x$ 叫自变量，$y$ 叫因变量。",
            "函数 $(X_1,f_1)$ 与 $(X_2,f_2)$ 相等，当且仅当 $X_1=X_2$ 且 $f_1=f_2$。",
            "使表达式有意义的所有实数构成自然定义域 $D(f)$，它包含给定的定义域 $X$；只给出表达式时，默认定义域为自然定义域。"
          ],
          "tips": [
            "「定义域 + 对应规则」是函数的两要素，缺一不可；比较函数先看定义域。"
          ],
          "source": "一元函数的概念.pdf",
          "pages": "2",
          "exampleIds": [
            "ex-dut-1-1-3"
          ]
        },
        {
          "id": "c-1-1-09",
          "sectionId": "dut-1-1",
          "kind": "definition",
          "title": "函数的图像",
          "brief": "图像是把所有「(自变量, 函数值)」点对画在平面上得到的集合。",
          "body": [
            "给定 $f(x),x\\in X$，平面点集 $G(f)=\\{(x,y):y=f(x),\\ x\\in X\\}$ 称为函数的图像，$y=f(x)$ 叫做 $G(f)$ 的方程。",
            "除图像外还有表格表示、面积表示、动图表示等；几何直观便于探讨函数性态。"
          ],
          "formulas": [
            "G(f)=\\{(x,y):y=f(x),\\ x\\in X\\}"
          ],
          "source": "一元函数的概念.pdf",
          "pages": "7",
          "exampleIds": [
            "ex-dut-1-1-3"
          ]
        },
        {
          "id": "c-1-1-07",
          "sectionId": "dut-1-1",
          "kind": "definition",
          "title": "函数的四则运算、复合与反函数",
          "brief": "函数可以加减乘除、可以套娃（复合）、单射时可以反解（反函数）。",
          "body": [
            "和差积商：$(f\\pm g)(x)=f(x)\\pm g(x)$，$(f\\cdot g)(x)=f(x)g(x)$，$\\left(\\frac{f}{g}\\right)(x)=\\frac{f(x)}{g(x)}$（分母不为零处）。",
            "复合：$y=f(u)$，$u=g(x)$，且 $g$ 的值域含于 $f$ 的定义域，则 $y=(f\\circ g)(x)=f(g(x))$。",
            "反函数：若 $f$ 是单射，则值域 $Y=f(X)$ 到 $X$ 有函数 $x=f^{-1}(y)$；习惯上把自变量仍写成 $x$，记为 $y=f^{-1}(x),\\ x\\in Y$。"
          ],
          "tips": [
            "复合的前提是「内层的值域落进外层的定义域」（$g(D)\\subset D_f$），否则套不起来。",
            "反函数改写 $y=f^{-1}(x)$ 后，定义域变成原函数的值域——两者图像关于 $y=x$ 对称；而 $y=f(x)$ 与 $x=f^{-1}(y)$ 在同一坐标系表示同一条曲线。",
            "单调函数 $f$ 的反函数 $f^{-1}$ 存在，且与 $f$ 具有相同的单调性。"
          ],
          "source": "一元函数的概念.pdf",
          "pages": "5",
          "exampleIds": [
            "ex-dut-1-1-3"
          ]
        },
        {
          "id": "c-1-1-10",
          "sectionId": "dut-1-1",
          "kind": "definition",
          "title": "有界性",
          "brief": "有界就是函数值被「夹在两层地板天花板之间」；上、下有界各管一侧。",
          "body": [
            "若 $\\exists M>0$ 使 $\\forall x\\in D$ 有 $|f(x)|\\le M$，称 $f$ 在 $D$ 上有界；若 $\\forall M>0$，$\\exists x_0\\in D$ 使 $|f(x_0)|>M$，称 $f$ 在 $D$ 上无界。也可单独定义有上界、有下界。",
            "既上有界又下有界称为有界函数；否则称为无界函数。",
            "有界性与区间有关（例 1.1.14）：$f(x)=\\dfrac1x$ 在 $(0,+\\infty)$ 上有下界、无上界，而在 $[1,+\\infty)$ 上有界。"
          ],
          "formulas": [
            "\\exists M>0,\\ \\forall x\\in X:\\ |f(x)|\\le M \\iff f \\text{ 有界}"
          ],
          "source": "1.1集合与函数.pdf",
          "pages": "30",
          "exampleIds": [
            "ex-dut-1-1-3"
          ]
        },
        {
          "id": "c-1-1-11",
          "sectionId": "dut-1-1",
          "kind": "definition",
          "title": "单调性（定义 1.5）",
          "brief": "大工约定：单调递增/递减指严格单调（不等号严格成立）；符号函数是非单调函数。",
          "body": [
            "设区间 $I\\subset D(f)$。若 $\\forall x_1,x_2\\in I$，当 $x_1<x_2$ 时恒有 $f(x_1)<f(x_2)$，称 $f$ 在 $I$ 上单调递增；恒有 $f(x_1)>f(x_2)$ 称单调递减。课件注明「这里是指严格单调」。",
            "其它教材有时把 $f(x_1)\\le f(x_2)$ 称为单调递增（不减）、把严格不等号称为严格单调递增；阅读时先看清约定。",
            "符号函数 $y=\\mathrm{sgn}\\,x$（$x>0$ 取 $1$、$x=0$ 取 $0$、$x<0$ 取 $-1$）为非单调函数。使函数单调的区间称为单调区间。"
          ],
          "tips": [
            "严格单调函数必是单射，从而有反函数。",
            "单调性是对区间而言：不能把两个分离的单调区间并起来说「在整个并集上单调」。"
          ],
          "source": "1.1集合与函数.pdf",
          "pages": "27",
          "exampleIds": [
            "ex-dut-1-1-3"
          ]
        },
        {
          "id": "c-1-1-12",
          "sectionId": "dut-1-1",
          "kind": "definition",
          "title": "奇偶性",
          "brief": "奇偶性是图像关于原点或 y 轴的对称性，前提是定义域关于原点对称。",
          "body": [
            "设定义域 $D(f)$ 关于原点对称（即 $\\forall x\\in D$ 有 $-x\\in D$）。若 $f(-x)=f(x)$，称偶函数（图像关于 $y$ 轴对称）；若 $f(-x)=-f(x)$，称奇函数（图像关于原点对称）。",
            "注：奇函数若在 $x=0$ 有定义，则 $f(0)=0$；Dirichlet 函数 $D(x)=\\begin{cases}1,&x\\text{ 为有理数}\\\\0,&x\\text{ 为无理数}\\end{cases}$ 为偶函数。"
          ],
          "formulas": [
            "f(-x)=f(x)\\ (\\text{偶}),\\qquad f(-x)=-f(x)\\ (\\text{奇})"
          ],
          "tips": [
            "定义域不对称时谈奇偶性没有意义，如 $f(x)=x^2$ 在 $[0,1]$ 上非奇非偶。"
          ],
          "source": "1.1集合与函数.pdf",
          "pages": "28",
          "exampleIds": [
            "ex-dut-1-1-3"
          ]
        },
        {
          "id": "c-1-1-13",
          "sectionId": "dut-1-1",
          "kind": "definition",
          "title": "周期性",
          "brief": "周期函数是「平移 T 后图像重合」的函数；通常说的周期指最小正周期。",
          "body": [
            "若存在 $T>0$，使对任意 $x\\in X$ 有 $x\\pm T\\in X$ 且 $f(x\\pm T)=f(x)$，称 $f$ 为周期函数，$T$ 为正周期；正周期中的最小者 $T_0$ 叫最小正周期。",
            "若存在最小正周期，则所有周期都是它的整数倍；Dirichlet 函数没有最小正周期（任何正有理数都是它的周期）。"
          ],
          "source": "一元函数的概念.pdf",
          "pages": "9",
          "exampleIds": [
            "ex-dut-1-1-4"
          ]
        },
        {
          "id": "c-1-1-03",
          "sectionId": "dut-1-1",
          "kind": "theorem",
          "title": "逆映射与复合映射的结合律",
          "brief": "复合映射是「接力对应」，接力顺序可以加括号任意组合（结合律）；可逆映射与逆映射互为抵消。",
          "body": [
            "给定 $f:X\\to Y$，$g:Y\\to Z$，定义复合映射 $g\\circ f:X\\to Z$，$(g\\circ f)(x)=g(f(x))$。注意次序：先 $f$ 后 $g$。",
            "结合律：对 $f:X\\to Y$，$g:Y\\to Z$，$h:Z\\to W$，有 $(h\\circ g)\\circ f=h\\circ(g\\circ f)$。",
            "对可逆映射 $f$，有 $f^{-1}\\circ f=I_X$，$f\\circ f^{-1}=I_Y$。"
          ],
          "formulas": [
            "(g\\circ f)(x)=g(f(x)),\\qquad (h\\circ g)\\circ f=h\\circ(g\\circ f)"
          ],
          "source": "映射的概念.pdf",
          "pages": "7",
          "exampleIds": [
            "e-1-1-01"
          ]
        },
        {
          "id": "c-1-1-06",
          "sectionId": "dut-1-1",
          "kind": "definition",
          "title": "基本初等函数",
          "brief": "五类基本构件：幂、指数、对数、三角、反三角。一切初等函数都由它们搭成。",
          "body": [
            "幂函数 $y=x^a$（$a\\in\\mathbb{R},a\\ne 0$）；指数函数 $y=a^x$（$a>0,a\\ne 1$）；对数函数 $y=\\log_a x$（$a>0,a\\ne 1$）。",
            "正弦 $y=\\sin x$、余弦 $y=\\cos x$；反正弦 $y=\\arcsin x$、反余弦 $y=\\arccos x$ 等反三角函数。"
          ],
          "formulas": [
            "y=x^a,\\quad y=a^x,\\quad y=\\log_a x,\\quad y=\\sin x,\\quad y=\\cos x,\\quad y=\\arcsin x"
          ],
          "source": "一元函数的概念.pdf",
          "pages": "4",
          "exampleIds": [
            "ex-dut-1-1-4"
          ]
        },
        {
          "id": "c-1-1-08",
          "sectionId": "dut-1-1",
          "kind": "definition",
          "title": "初等函数与非初等函数",
          "brief": "基本初等函数经有限次四则运算与有限次复合得到的函数叫初等函数；其余都是非初等函数。",
          "body": [
            "初等函数（定义 1.11）：由基本初等函数经过有限次的四则运算与复合运算得到的函数。每个初等函数都有一个自然定义域。",
            "双曲函数与反双曲函数都是初等函数（教材 P13–14）。",
            "非初等函数举例：符号函数 $\\mathrm{sgn}\\,x$、取整函数 $y=[x]$（不超过 $x$ 的最大整数）、由二元方程 $F(x,y)=0$ 确定的隐函数、参数方程确定的函数（如摆线 $x=a(t-\\sin t),\\ y=a(1-\\cos t)$）。",
            "有的隐函数可改写成显函数（隐函数的显化），有的则不能；分段函数一般不是初等函数，但可能是连续函数（见 1.6 节）。"
          ],
          "source": "1.1集合与函数.pdf",
          "pages": "38–45",
          "exampleIds": [
            "ex-dut-1-1-4"
          ]
        }
      ],
      "examples": [
        {
          "id": "e-1-1-01",
          "sectionId": "dut-1-1",
          "label": "例 1",
          "problem": "设 $A=\\{$某班学生$\\}$，$B=\\{$某班学号$\\}$，$C=\\{$某科成绩$\\}$，$D=\\{0$ 到 $100$ 的实数$\\}$。试讨论这些集合之间的映射关系。",
          "solution": [
            "学生与学号一一对应：$A$ 和 $B$ 有双射关系；",
            "每个学生都有成绩，但不同学生可能同分：$A$ 到 $C$ 有满射关系；",
            "每个成绩都是 0 到 100 的实数，但实数未必被取到：$C$ 到 $D$ 有单射关系。"
          ],
          "source": "映射的概念.pdf",
          "pages": "6"
        },
        {
          "id": "ex-dut-1-1-2",
          "sectionId": "dut-1-1",
          "label": "例 2",
          "problem": "设 $A=\\{x\\in\\mathbb{R}:|x-2|<1\\}$，$B=\\{x\\in\\mathbb{R}:x\\ge 2\\}$，求 $A\\cap B$ 与 $A\\cup B$，并用区间表示。",
          "solution": [
            "解 $|x-2|<1$ 得 $1<x<3$，即 $A=(1,3)$（点 $2$ 的 $1$ 邻域）；$B=[2,+\\infty)$。",
            "$A\\cap B=[2,3)$，$A\\cup B=(1,+\\infty)$。"
          ],
          "answer": "$A\\cap B=[2,3)$，$A\\cup B=(1,+\\infty)$。",
          "source": "一元函数的概念.pdf"
        },
        {
          "id": "ex-dut-1-1-3",
          "sectionId": "dut-1-1",
          "label": "例 3",
          "problem": "讨论函数 $f(x)=x^3$ 的奇偶性、单调性与有界性。",
          "solution": [
            "$f(-x)=(-x)^3=-x^3=-f(x)$，故为奇函数，图像关于原点对称。",
            "对 $x_1<x_2$ 有 $x_1^3<x_2^3$，故在 $\\mathbb{R}$ 上单调增；当 $x\\to+\\infty$ 时 $f(x)\\to+\\infty$，故无界。"
          ],
          "answer": "奇函数；在 $\\mathbb{R}$ 上单调增；无界。",
          "source": "一元函数的概念.pdf"
        },
        {
          "id": "ex-dut-1-1-4",
          "sectionId": "dut-1-1",
          "label": "例 4",
          "problem": "指出函数 $y=\\sin x$ 的最小正周期，并说明它属于哪一类基本初等函数。",
          "solution": [
            "$\\sin(x+2\\pi)=\\sin x$，且 $2\\pi$ 是满足周期的最小正数，故最小正周期为 $2\\pi$。",
            "$\\sin x$ 是三角函数，属于基本初等函数；由它经四则运算与复合得到的函数仍是初等函数。"
          ],
          "answer": "最小正周期 $2\\pi$；三角函数（基本初等函数）。",
          "source": "一元函数的概念.pdf"
        },
        {
          "id": "ex-dut-1-1-5",
          "sectionId": "dut-1-1",
          "label": "例 5",
          "problem": "求数集 $A=\\left\\{1-\\dfrac1n:\\ n\\in\\mathbb{N}_+\\right\\}$ 的上确界与下确界，并判断它们是否为 $A$ 的最值。",
          "solution": [
            "$A=\\left\\{0,\\dfrac12,\\dfrac23,\\dots,1-\\dfrac1n,\\dots\\right\\}$。对一切 $n$ 有 $1-\\dfrac1n<1$，故 $1$ 是上界。",
            "对任意 $\\varepsilon>0$，取 $n>\\dfrac1\\varepsilon$，则 $1-\\dfrac1n>1-\\varepsilon$，故比 $1$ 小的数都不是上界，从而 $\\sup A=1$。但 $1\\notin A$，故 $A$ 无最大值。",
            "又 $1-\\dfrac1n\\ge 0$ 且 $n=1$ 时取 $0$，故 $\\inf A=0$，且 $0\\in A$，即 $\\min A=0$。"
          ],
          "answer": "$\\sup A=1$（非最大值，$A$ 无最大值）；$\\inf A=0$（即最小值）。",
          "source": "1.1集合与函数.pdf",
          "pages": "19–22"
        }
      ]
    },
    {
      "id": "dut-1-2",
      "chapterId": "dut-ch1",
      "number": "1.2",
      "title": "数列极限",
      "intro": "数列极限的 ε-N 定义把「无限接近」翻译成不等式；收敛数列的性质、夹逼定理与单调有界收敛定理是判别与求值的基本工具。",
      "sources": [
        "1.2数列极限.pdf",
        "1.2数列极限（2）.pdf",
        "高等数学-数列与函数的极限.pdf",
        "高等数学上册课件1.ppt",
        "1夹逼法则与第一个重要极限.pdf",
        "2单调有界原理与第二个重要极限.pdf"
      ],
      "cards": [
        {
          "id": "c-1-2-01",
          "sectionId": "dut-1-2",
          "kind": "definition",
          "title": "数列的概念",
          "brief": "数列是按自然数编号排成的一列数，本质是定义在自然数集上的「整标函数」。",
          "body": [
            "按 $1,2,3,\\dots$ 编号依次排列的一列数 $x_1,x_2,\\dots,x_n,\\dots$ 称为无穷数列，简称数列，记为 $\\{x_n\\}$，$x_n$ 称为通项（一般项）。",
            "数列可看作自变量为正整数 $n$ 的整标函数 $x_n=f(n)$，定义域为正整数集 $\\mathbb{Z}_+$；几何上是数轴上依次取点的一列离散点，而不是连续曲线。"
          ],
          "formulas": [
            "\\{x_n\\}:\\quad x_1,x_2,\\cdots,x_n,\\cdots"
          ],
          "exampleIds": [
            "e-1-2-01"
          ],
          "source": "高等数学-数列与函数的极限.pdf",
          "pages": "3-4",
          "tips": [
            "历史引例（刘徽割圆术）：圆内接正 $6\\times 2^{n-1}$ 边形面积 $A_1,A_2,\\dots$ 构成数列，$n$ 越大越接近圆面积，其极限精确表达圆面积——「无限接近」由此抽象为极限。"
          ]
        },
        {
          "id": "c-1-2-02",
          "sectionId": "dut-1-2",
          "kind": "definition",
          "title": "数列极限的 ε-N 定义",
          "brief": "「无限接近」的严格说法：任你给多小的误差 ε，总存在时刻 N，其后所有项与 a 的距离都小于 ε。",
          "body": [
            "定义 1.13：若对任意给定的正数 $\\varepsilon$（不论多么小），总存在正整数 $N$，使得当 $n>N$ 时一切 $x_n$ 都满足 $|x_n-a|<\\varepsilon$，则称常数 $a$ 是数列 $\\{x_n\\}$ 的极限，或称数列收敛于 $a$，记为 $\\lim_{n\\to\\infty}x_n=a$。没有极限的数列称为发散。",
            "几何解释：当 $n>N$ 时所有点 $x_n$ 都落在 $(a-\\varepsilon,a+\\varepsilon)$ 内，落在外面的至多 $N$ 个（有限个）。"
          ],
          "formulas": [
            "\\lim_{n\\to\\infty}x_n=a \\iff \\forall\\varepsilon>0,\\ \\exists N\\in\\mathbb{N}^{+},\\ \\forall n>N:\\ |x_n-a|<\\varepsilon"
          ],
          "tips": [
            "ε 的任意性刻画「要多小有多小」，只需考虑较小的正数 ε；N 依赖于 ε 且取法不唯一；「当 n>N 时总有」指 N 之后的所有项都满足。",
            "用定义证极限关键是找 N（逆向思维）：由 $|x_n-a|<\\varepsilon$ 解出 $n>\\beta$，取 $N=[\\beta]+1$；或借助间接估计式 $|x_n-a|\\le f(n)<\\varepsilon$。",
            "极限的否定（证不收敛于 a 的工具）：$\\lim x_n\\ne a \\iff \\exists\\varepsilon_0>0,\\ \\forall N\\in\\mathbb{N}^{+},\\ \\exists n>N$ 使得 $|x_n-a|\\ge\\varepsilon_0$。",
            "课件以 $x_n=1+\\frac{(-1)^{n-1}}{n}$ 演示：$|x_n-1|=\\frac1n$，要使 $|x_n-1|<\\varepsilon$ 只要 $n>\\frac1\\varepsilon$，故取 $N=\\left[\\frac1\\varepsilon\\right]$。"
          ],
          "exampleIds": [
            "e-1-2-01",
            "e-1-2-02"
          ],
          "figure": {
            "src": "/figures/epsn.svg",
            "caption": "以 $x_n=1+\\frac{(-1)^{n-1}}{n}$ 为例：取 $\\varepsilon=0.3$，$N=\\left[\\frac1\\varepsilon\\right]=3$，则 $n>N$ 的点全部落在 $(a-\\varepsilon,a+\\varepsilon)$ 内，带外只有有限个点。"
          },
          "source": "1.2数列极限.pdf",
          "pages": "7-9"
        },
        {
          "id": "c-1-2-03",
          "sectionId": "dut-1-2",
          "kind": "theorem",
          "title": "收敛数列的有界性",
          "brief": "收敛数列一定被关在某个有限区间里；逆否命题：无界数列必发散。",
          "body": [
            "性质 4（有界性）：收敛的数列必定有界。即若 $\\lim x_n=a$，则存在 $M>0$，对一切正整数 $n$ 恒有 $|x_n|\\le M$。",
            "推论：无界数列必定发散。"
          ],
          "tips": [
            "有界只是收敛的必要条件：$\\{(-1)^{n-1}\\}$ 有界但发散。"
          ],
          "exampleIds": [
            "e-1-2-02"
          ],
          "derivation": [
            "设 $\\lim_{n\\to\\infty}x_n=a$，取 $\\varepsilon=1$，则 $\\exists N$，使得当 $n>N$ 时恒有 $|x_n-a|<1$，即 $a-1<x_n<a+1$，从而 $|x_n|<|a|+1$。",
            "记 $M=\\max\\{|x_1|,\\dots,|x_N|,|a|+1\\}$，则对一切正整数 $n$，皆有 $|x_n|\\le M$，故 $\\{x_n\\}$ 有界。"
          ],
          "source": "1.2数列极限（2）.pdf",
          "pages": "21"
        },
        {
          "id": "c-1-2-04",
          "sectionId": "dut-1-2",
          "kind": "theorem",
          "title": "收敛数列极限的唯一性",
          "brief": "一个数列不可能同时收敛到两个不同的数。",
          "body": [
            "性质 1（唯一性）：收敛数列的极限必唯一，即一个数列不可能同时收敛到两个不同的数。"
          ],
          "derivation": [
            "设 $\\lim x_n=a$，又 $\\lim x_n=b$。由定义，$\\forall\\varepsilon>0$，$\\exists N_1,N_2$，使 $n>N_1$ 时 $|x_n-a|<\\varepsilon$，$n>N_2$ 时 $|x_n-b|<\\varepsilon$。",
            "取 $N=\\max\\{N_1,N_2\\}$，则当 $n>N$ 时 $|a-b|=|(x_n-b)-(x_n-a)|\\le|x_n-b|+|x_n-a|<2\\varepsilon$。",
            "上式对任意 $\\varepsilon$ 成立，仅当 $a=b$ 才可能，故极限唯一。（课件用反证法：设 $a<b$，取 $\\varepsilon=\\frac{b-a}{2}$，则 $n$ 充分大时 $x_n<\\frac{a+b}{2}$ 与 $x_n>\\frac{a+b}{2}$ 同时成立，矛盾。）"
          ],
          "source": "1.2数列极限（2）.pdf",
          "pages": "17",
          "exampleIds": [
            "e-1-2-02"
          ]
        },
        {
          "id": "c-1-2-05",
          "sectionId": "dut-1-2",
          "kind": "theorem",
          "title": "收敛数列与子数列的关系",
          "brief": "数列收敛于 a，则它的任何子数列也收敛于 a；反之，找到两个极限不同的子数列即证发散。",
          "body": [
            "定义 1.14（子数列）：设 $\\{x_n\\}$ 是一个数列，$n_1<n_2<\\cdots<n_k<\\cdots$ 是一列严格递增的正整数，则 $\\{x_{n_k}\\}$ 称为 $\\{x_n\\}$ 的子数列（子列）。",
            "性质 3：数列 $\\{x_n\\}$ 收敛于 $a$ 当且仅当它的任意子列都收敛于 $a$。特别地，$\\lim x_n=a \\iff \\lim x_{2k-1}=a$ 且 $\\lim x_{2k}=a$（奇、偶子列）。"
          ],
          "tips": [
            "这是证明发散的利器：若数列有两个子列收敛于不同的极限，则原数列一定发散。如 $\\{(-1)^{n}\\}$ 的奇子列趋于 −1、偶子列趋于 1（课件例 1.2.7）。",
            "课件练习：$x_n=\\left(1+\\frac1n\\right)\\sin\\frac{n\\pi}{2}$，子列 $x_{2k}\\to 0$ 而 $x_{4k+1}\\to 1$，故极限不存在。"
          ],
          "source": "1.2数列极限（2）.pdf",
          "pages": "18-20",
          "exampleIds": [
            "e-1-2-10"
          ]
        },
        {
          "id": "c-1-2-09",
          "sectionId": "dut-1-2",
          "kind": "theorem",
          "title": "有限项改动性质（性质 2）",
          "brief": "收敛性与极限值只取决于数列的「尾部」：添加、删除或改变有限项都不影响。",
          "body": [
            "性质 2：在收敛数列中任意添加、删除有限项，或任意改变有限项的值，不改变该数列的收敛性和极限值。"
          ],
          "formulas": [
            "\\lim_{n\\to\\infty}x_n=a \\iff \\lim_{n\\to\\infty}x_{n+l}=a\\quad(l\\ \\text{为确定的正整数})"
          ],
          "tips": [
            "ε-N 定义中「当 n>N 时」只约束尾部，前有限项无论怎样改动都能被更大的 N 覆盖。",
            "对发散数列同理：改动有限项不改变发散性。"
          ],
          "exampleIds": [
            "e-1-2-09"
          ],
          "source": "1.2数列极限（2）.pdf",
          "pages": "18"
        },
        {
          "id": "c-1-2-10",
          "sectionId": "dut-1-2",
          "kind": "theorem",
          "title": "保号性（性质 5）",
          "brief": "极限的不等关系能「传递」到充分靠后的项；项的不等关系取极限后只能保留非严格不等号。",
          "body": [
            "设 $\\lim a_n=A$，$\\lim b_n=B$。",
            "(1) 若 $A>B$，则 $\\exists N\\in\\mathbb{N}^{+}$，使得当 $n>N$ 时，有 $a_n>b_n$；",
            "(2) 若 $\\exists N\\in\\mathbb{N}^{+}$，当 $n>N$ 时 $a_n>b_n$（或 $a_n\\ge b_n$），则 $A\\ge B$。"
          ],
          "formulas": [
            "A>B \\Rightarrow \\exists N,\\ \\forall n>N:\\ a_n>b_n;\\qquad a_n\\ge b_n\\ (n>N) \\Rightarrow A\\ge B"
          ],
          "tips": [
            "常用特例：若 $\\lim a_n=A>0$，则从某项起恒有 $a_n>0$（取 $b_n\\equiv 0$）。",
            "(2) 是 (1) 的逆否命题；即使逐项严格 $a_n>b_n$，极限也只能得 $A\\ge B$，如 $a_n=\\frac1n>0=b_n$ 但极限相等。",
            "(1) 的证明：取 $\\varepsilon=\\frac{A-B}{2}$，则 $n$ 充分大时 $a_n>A-\\varepsilon=\\frac{A+B}{2}>B+\\varepsilon>b_n$。"
          ],
          "exampleIds": [
            "e-1-2-07"
          ],
          "source": "1.2数列极限（2）.pdf",
          "pages": "22"
        },
        {
          "id": "c-1-2-11",
          "sectionId": "dut-1-2",
          "kind": "theorem",
          "title": "极限的四则运算法则（定理 1.2）",
          "brief": "两个收敛数列的和、差、积、商（分母极限非零）仍收敛，极限相应运算；只能用于有限项。",
          "body": [
            "定理 1.2：若 $\\lim_{n\\to\\infty}a_n=A$，$\\lim_{n\\to\\infty}b_n=B$，则",
            "(1) $\\lim(ca_n)=cA$（$c$ 为常数）；(2) $\\lim(a_n\\pm b_n)=A\\pm B$；(3) $\\lim(a_n b_n)=AB$；(4) 当 $b_n\\ne 0$ 且 $B\\ne 0$ 时，$\\lim\\dfrac{a_n}{b_n}=\\dfrac{A}{B}$。"
          ],
          "formulas": [
            "\\lim(a_n\\pm b_n)=A\\pm B,\\quad \\lim(a_n b_n)=AB,\\quad \\lim\\frac{a_n}{b_n}=\\frac{A}{B}\\ (B\\ne 0)"
          ],
          "tips": [
            "使用前提：各数列的极限都存在（收敛），且作除法时分母极限不为零。",
            "法则只能应用于有限项的和与积，不可应用于无穷项！如 $\\lim\\left(\\frac{n}{n^2+1}+\\cdots+\\frac{n}{n^2+n}\\right)$ 逐项取极限得 0 是错误解法（正确值为 1，用夹逼定理）。",
            "有理分式求极限「抓大头」：分子分母同除以最高次幂，如 $\\frac{n^2-n+1}{2n^2+3n-2}\\to\\frac12$。"
          ],
          "exampleIds": [
            "e-1-2-06"
          ],
          "source": "1.2数列极限（2）.pdf",
          "pages": "23-25"
        },
        {
          "id": "c-1-4-01",
          "sectionId": "dut-1-2",
          "kind": "theorem",
          "title": "夹逼定理（定理 1.3）",
          "brief": "若 aₙ≤bₙ≤cₙ 且 aₙ、cₙ 趋于同一极限 A，则 bₙ 也被「夹」到 A。",
          "body": [
            "定理 1.3（夹逼定理）：如果数列 $\\{a_n\\}$，$\\{b_n\\}$，$\\{c_n\\}$ 满足 (1) $a_n\\le b_n\\le c_n$（$n=1,2,3,\\dots$）；(2) $\\lim_{n\\to\\infty}a_n=\\lim_{n\\to\\infty}c_n=A$，则数列 $\\{b_n\\}$ 的极限存在，且 $\\lim_{n\\to\\infty}b_n=A$。",
            "函数极限情形同理（见 1.4 节）：在 $x_0$ 的某去心邻域内 $g(x)\\le f(x)\\le h(x)$ 且 $\\lim g=\\lim h=A$，则 $\\lim f=A$。"
          ],
          "formulas": [
            "a_n\\le b_n\\le c_n,\\quad \\lim a_n=\\lim c_n=A \\ \\Rightarrow\\ \\lim b_n=A"
          ],
          "exampleIds": [
            "e-1-4-01"
          ],
          "derivation": [
            "因为 $\\lim a_n=\\lim c_n=A$，则 $\\forall\\varepsilon>0$，$\\exists N_1$，当 $n>N_1$ 时 $|a_n-A|<\\varepsilon$，即 $A-\\varepsilon<a_n$；",
            "$\\exists N_2$，当 $n>N_2$ 时 $|c_n-A|<\\varepsilon$，即 $c_n<A+\\varepsilon$。",
            "取 $N=\\max\\{N_1,N_2\\}$，当 $n>N$ 时两式同时成立，则 $A-\\varepsilon<a_n\\le b_n\\le c_n<A+\\varepsilon$，即 $|b_n-A|<\\varepsilon$。",
            "所以 $\\lim_{n\\to\\infty}b_n=A$。"
          ],
          "tips": [
            "关键是构造两端数列 $a_n,c_n$：把难算的通项放大、缩小为两个好算且同极限的式子。",
            "无穷项之和不可逐项取极限（四则运算法则只对有限项成立），这类题正是夹逼定理的用武之地。"
          ],
          "source": "1.2数列极限（2）.pdf",
          "pages": "30-34"
        },
        {
          "id": "c-1-5-01",
          "sectionId": "dut-1-2",
          "kind": "definition",
          "title": "单调数列与有界数列（定义 1.15）",
          "brief": "逐项不减为单调递增，逐项不增为单调递减；存在统一界 M 控制所有项则为有界数列。",
          "body": [
            "定义 1.15：若 $x_1\\le x_2\\le\\cdots\\le x_n\\le x_{n+1}\\le\\cdots$，称 $\\{x_n\\}$ 单调递增；若 $x_1\\ge x_2\\ge\\cdots\\ge x_n\\ge x_{n+1}\\ge\\cdots$，称单调递减，统称单调数列。",
            "若 $\\exists M>0$，使得 $\\forall n\\in\\mathbb{N}^{+}$ 都有 $|x_n|\\le M$，则称 $\\{x_n\\}$ 是有界数列，否则称为无界数列。"
          ],
          "tips": [
            "数列的单调性允许相邻项相等（非严格），与 1.1 节函数单调性采用严格不等号的约定不同。"
          ],
          "source": "1.2数列极限（2）.pdf",
          "pages": "35",
          "exampleIds": [
            "e-1-5-01"
          ]
        },
        {
          "id": "c-1-5-02",
          "sectionId": "dut-1-2",
          "kind": "theorem",
          "title": "单调有界收敛定理（定理 1.4）",
          "brief": "单调递增有上界（或单调递减有下界）的数列必收敛，且极限就是上（下）确界——先证存在，再求值。",
          "body": [
            "定理 1.4（单调有界收敛定理）：(1) 单调递增有上界的数列必收敛，且极限为数列的上确界；(2) 单调递减有下界的数列必收敛，且极限为数列的下确界。",
            "典型用法：对递推数列先用数学归纳法证单调与有界，再在递推式两端令 $n\\to\\infty$ 解出极限。"
          ],
          "exampleIds": [
            "e-1-5-01",
            "e-1-2-07",
            "e-1-2-08"
          ],
          "derivation": [
            "设 $\\{a_n\\}$ 单调递增且有上界，由确界存在定理，存在上确界 $A=\\sup\\{a_n\\}$。",
            "由确界概念：$\\forall n$，$a_n\\le A$；且 $\\forall\\varepsilon>0$，$\\exists N$，使得 $A-\\varepsilon<a_N$。",
            "由单调递增，当 $n>N$ 时恒有 $A-\\varepsilon<a_N\\le a_n\\le A<A+\\varepsilon$，即 $|a_n-A|<\\varepsilon$，所以 $\\lim a_n=A$。"
          ],
          "tips": [
            "本定理主要用于判断极限存在，通常需用其他方法（如递推式两端取极限）求极限值。",
            "理论根基是实数集的确界存在定理（完备性）；课件例 1.2.14 由此定义 $e=\\lim\\left(1+\\frac1n\\right)^n$。"
          ],
          "source": "1.2数列极限（2）.pdf",
          "pages": "36-44"
        }
      ],
      "examples": [
        {
          "id": "e-1-2-01",
          "sectionId": "dut-1-2",
          "label": "例 1",
          "problem": "证明 $\\lim_{n\\to\\infty}\\frac{n+(-1)^{n-1}}{n}=1$。",
          "solution": [
            "$|x_n-1|=\\left|\\frac{n+(-1)^{n-1}}{n}-1\\right|=\\frac1n$。",
            "任给 $\\varepsilon>0$，要 $|x_n-1|<\\varepsilon$，只要 $\\frac1n<\\varepsilon$，即 $n>\\frac1\\varepsilon$。",
            "取 $N=\\left[\\frac1\\varepsilon\\right]$，就有 $\\left|\\frac{n+(-1)^{n-1}}{n}-1\\right|<\\varepsilon$，即 $\\lim_{n\\to\\infty}\\frac{n+(-1)^{n-1}}{n}=1$。"
          ],
          "source": "高等数学-数列与函数的极限.pdf",
          "pages": "10"
        },
        {
          "id": "e-1-2-02",
          "sectionId": "dut-1-2",
          "label": "例 2",
          "problem": "设 $x_n\\equiv C$（$C$ 是常数），证明 $\\lim_{n\\to\\infty}x_n=C$。",
          "solution": [
            "任给 $\\varepsilon>0$，对于一切自然数 $n$，$|x_n-C|=|C-C|=0<\\varepsilon$ 成立。",
            "所以 $\\lim_{n\\to\\infty}x_n=C$。说明：常数列的极限等于同一常数。"
          ],
          "answer": "常数列的极限等于同一常数。",
          "source": "高等数学-数列与函数的极限.pdf",
          "pages": "11"
        },
        {
          "id": "e-1-4-01",
          "sectionId": "dut-1-2",
          "label": "例 3",
          "problem": "求 $\\lim_{n\\to\\infty}\\left(\\frac1{n^2+1}+\\frac1{n^2+2}+\\cdots+\\frac1{n^2+n}\\right)$。",
          "solution": [
            "因为 $\\frac{n}{n^2+n}\\le\\frac1{n^2+1}+\\frac1{n^2+2}+\\cdots+\\frac1{n^2+n}\\le\\frac{n}{n^2+1}$。",
            "而 $\\lim_{n\\to\\infty}\\frac{n}{n^2+n}=\\lim_{n\\to\\infty}\\frac{n}{n^2+1}=0$。",
            "由夹逼法则知 $\\lim_{n\\to\\infty}\\left(\\frac1{n^2+1}+\\frac1{n^2+2}+\\cdots+\\frac1{n^2+n}\\right)=0$。"
          ],
          "answer": "$0$。",
          "source": "1夹逼法则与第一个重要极限.pdf",
          "pages": "6"
        },
        {
          "id": "e-1-5-01",
          "sectionId": "dut-1-2",
          "label": "例 4",
          "problem": "设 $x_1=\\sqrt2$，$x_{n+1}=\\sqrt{2+x_n}$（$n=1,2,\\dots$），求 $\\lim_{n\\to\\infty}x_n$。",
          "solution": [
            "因为 $x_2=\\sqrt{2+\\sqrt2}>\\sqrt2=x_1$，假设 $x_n>x_{n-1}$，则 $x_{n+1}=\\sqrt{2+x_n}>\\sqrt{2+x_{n-1}}=x_n$，由数学归纳法知 $\\{x_n\\}$ 单调增加。",
            "因为 $x_1=\\sqrt2<2$，假设 $x_n<2$，则 $x_{n+1}=\\sqrt{2+x_n}<\\sqrt{2+2}=2$，即 $\\{x_n\\}$ 有上界。",
            "根据单调有界原理，数列 $\\{x_n\\}$ 的极限存在。令 $\\lim x_n=a$，在等式 $x_{n+1}=\\sqrt{2+x_n}$ 两端取极限，得 $a=\\sqrt{2+a}$。",
            "解得 $a=2$（舍去负根），于是 $\\lim_{n\\to\\infty}x_n=2$。"
          ],
          "answer": "$2$。",
          "source": "2单调有界原理与第二个重要极限.pdf",
          "pages": "4-6"
        },
        {
          "id": "e-1-2-06",
          "sectionId": "dut-1-2",
          "label": "例 5",
          "problem": "求 $\\lim_{n\\to\\infty}\\dfrac{n^2-n+1}{2n^2+3n-2}$。",
          "solution": [
            "分子分母同除以 $n^2$（「抓大头」）：$\\dfrac{n^2-n+1}{2n^2+3n-2}=\\dfrac{1-\\frac1n+\\frac{1}{n^2}}{2+\\frac3n-\\frac{2}{n^2}}$。",
            "因为 $\\lim_{n\\to\\infty}\\frac1n=0$，$\\lim_{n\\to\\infty}\\frac{1}{n^2}=0$，由四则运算法则（定理 1.2），原式 $=\\dfrac{1-0+0}{2+0-0}=\\dfrac12$。"
          ],
          "answer": "$\\dfrac12$。",
          "source": "1.2数列极限（2）.pdf 例 1.2.9",
          "pages": "24"
        },
        {
          "id": "e-1-2-09",
          "sectionId": "dut-1-2",
          "label": "例 6",
          "problem": "设数列 $\\{x_n\\}$ 的前 $1000$ 项为任意实数，当 $n>1000$ 时 $x_n=\\dfrac{n+1}{n}$。判断 $\\{x_n\\}$ 是否收敛，若收敛求其极限。",
          "solution": [
            "由性质 2，改变数列的有限项不改变其收敛性和极限值，故只需考察尾部 $n>1000$ 的部分。",
            "当 $n>1000$ 时 $x_n=1+\\frac1n\\to 1$，所以 $\\{x_n\\}$ 收敛，且 $\\lim_{n\\to\\infty}x_n=1$。"
          ],
          "answer": "收敛，极限为 $1$。",
          "source": "大工课件 1.2 性质 2 应用",
          "pages": "18"
        },
        {
          "id": "e-1-2-10",
          "sectionId": "dut-1-2",
          "label": "例 7",
          "problem": "证明：数列 $x_n=(-1)^n$（$n=1,2,\\dots$）发散。",
          "solution": [
            "奇子列：$x_{2k-1}=-1$，故 $\\lim_{k\\to\\infty}x_{2k-1}=-1$。",
            "偶子列：$x_{2k}=1$，故 $\\lim_{k\\to\\infty}x_{2k}=1$。",
            "数列有两个子列收敛于不同的极限，由性质 3（收敛数列的任一子列必收敛于同一极限）知 $\\{x_n\\}$ 一定发散。"
          ],
          "answer": "发散。",
          "source": "1.2数列极限（2）.pdf 例 1.2.7",
          "pages": "20"
        },
        {
          "id": "e-1-2-07",
          "sectionId": "dut-1-2",
          "label": "例 8",
          "problem": "设常数 $a>1$，证明：$\\lim_{n\\to\\infty}\\dfrac{n}{a^n}=0$。",
          "solution": [
            "记 $x_n=\\dfrac{n}{a^n}>0$，则 $\\dfrac{x_{n+1}}{x_n}=\\dfrac{n+1}{na}$，且 $\\lim_{n\\to\\infty}\\dfrac{x_{n+1}}{x_n}=\\lim_{n\\to\\infty}\\dfrac1a\\cdot\\dfrac{n+1}{n}=\\dfrac1a<1$。",
            "由极限的保号性，$\\exists N$，当 $n>N$ 时 $\\dfrac{x_{n+1}}{x_n}<1$，即 $x_{n+1}<x_n$：$\\{x_n\\}$ 从第 $N$ 项起单调递减，又有下界 $0$。",
            "由单调有界收敛定理，$\\lim_{n\\to\\infty}x_n=A$ 存在；由保号性 $A\\ge 0$。",
            "在等式 $x_{n+1}=\\dfrac{n+1}{na}\\,x_n$ 两边令 $n\\to\\infty$，得 $A=\\dfrac{A}{a}$。因 $a>1$，解得 $A=0$，即 $\\lim_{n\\to\\infty}\\dfrac{n}{a^n}=0$。"
          ],
          "answer": "$0$。",
          "source": "1.2数列极限（2）.pdf 例 1.2.16",
          "pages": "42"
        },
        {
          "id": "e-1-2-08",
          "sectionId": "dut-1-2",
          "label": "例 9",
          "problem": "证明数列 $a_n=\\left(1+\\dfrac1n\\right)^n$ 单调递增且有上界，从而极限存在（该极限定义为 $e$）。",
          "solution": [
            "由二项式定理：$a_n=1+1+\\dfrac{1}{2!}\\left(1-\\dfrac1n\\right)+\\dfrac{1}{3!}\\left(1-\\dfrac1n\\right)\\left(1-\\dfrac2n\\right)+\\cdots+\\dfrac{1}{n!}\\left(1-\\dfrac1n\\right)\\cdots\\left(1-\\dfrac{n-1}{n}\\right)$。",
            "与 $a_{n+1}$ 的展开式逐项比较：每个因子 $1-\\dfrac{k}{n+1}>1-\\dfrac{k}{n}$，且 $a_{n+1}$ 还多出正项 $\\dfrac{1}{(n+1)!}\\left(1-\\dfrac{1}{n+1}\\right)\\cdots\\left(1-\\dfrac{n}{n+1}\\right)$，故 $a_{n+1}>a_n$，即 $\\{a_n\\}$ 单调递增。",
            "又 $a_n<1+1+\\dfrac{1}{2!}+\\cdots+\\dfrac{1}{n!}<1+1+\\dfrac{1}{1\\cdot2}+\\cdots+\\dfrac{1}{(n-1)n}=1+1+\\left(1-\\dfrac1n\\right)=3-\\dfrac1n<3$，故 $\\{a_n\\}$ 有上界。",
            "由单调有界收敛定理，$\\lim_{n\\to\\infty}a_n$ 存在，用 $e$ 表示其极限值，即 $e:=\\lim_{n\\to\\infty}\\left(1+\\dfrac1n\\right)^n$。",
            "注意：把极限拆成 $n$ 个因子分别取极限得 $1\\cdot1\\cdots1=1$ 是错误解法——乘法运算法则只能针对有限项相乘，而这里因子个数 $n\\to\\infty$。"
          ],
          "answer": "$e=\\lim_{n\\to\\infty}\\left(1+\\dfrac1n\\right)^n$（$2<e<3$）。",
          "source": "1.2数列极限（2）.pdf 例 1.2.14",
          "pages": "37-39"
        }
      ]
    },
    realNumbers,
    {
      "id": "dut-1-4",
      "chapterId": "dut-ch1",
      "number": "1.4",
      "title": "函数极限",
      "intro": "函数极限的 ε-δ 定义与单侧极限、极限的性质与四则运算法则、存在准则与两个重要极限——求极限的完整基础。",
      "sources": [
        "1.4函数极限（1）.pdf",
        "1.4函数极限（2）.pdf",
        "1.4函数极限（3）.pdf",
        "高等数学-数列与函数的极限.pdf",
        "高等数学-函数极限的性质与运算法则.pdf",
        "1夹逼法则与第一个重要极限.pdf",
        "2单调有界原理与第二个重要极限.pdf"
      ],
      "cards": [
        {
          "id": "c-1-2-06",
          "sectionId": "dut-1-4",
          "kind": "definition",
          "title": "x→∞ 时函数的极限（ε-X 定义）",
          "brief": "自变量「绝对值充分大」以后函数值与 A 任意接近；两个方向都成立才是 x→∞ 的极限。",
          "body": [
            "若 $\\forall\\varepsilon>0$，$\\exists X>0$，使当 $|x|>X$ 时恒有 $|f(x)-A|<\\varepsilon$，则称 $A$ 为 $f(x)$ 当 $x\\to\\infty$ 时的极限，记为 $\\lim_{x\\to\\infty}f(x)=A$。",
            "单方向情形：$x\\to+\\infty$ 要求 $x>X$；$x\\to-\\infty$ 要求 $x<-X$。定理：$\\lim_{x\\to\\infty}f(x)=A \\iff \\lim_{x\\to+\\infty}f(x)=A$ 且 $\\lim_{x\\to-\\infty}f(x)=A$。",
            "几何解释：当 $x<-X$ 或 $x>X$ 时，图形完全落在以 $y=A$ 为中心线、宽 $2\\varepsilon$ 的带形区域内。",
            "若 $\\lim_{x\\to\\infty}f(x)=c$，则直线 $y=c$ 是图形的水平渐近线。"
          ],
          "formulas": [
            "\\lim_{x\\to\\infty}f(x)=A \\iff \\forall\\varepsilon>0,\\ \\exists X>0,\\ \\forall |x|>X:\\ |f(x)-A|<\\varepsilon"
          ],
          "exampleIds": [
            "e-1-2-03"
          ],
          "source": "高等数学-数列与函数的极限.pdf",
          "pages": "16-20"
        },
        {
          "id": "c-1-2-07",
          "sectionId": "dut-1-4",
          "kind": "definition",
          "title": "x→x₀ 时函数的极限（ε-δ 定义）",
          "brief": "在 x₀ 的「去心 δ 邻域」内函数值与 A 任意接近；极限与 f 在 x₀ 是否有定义无关。",
          "body": [
            "若 $\\forall\\varepsilon>0$，$\\exists\\delta>0$，使当 $0<|x-x_0|<\\delta$ 时恒有 $|f(x)-A|<\\varepsilon$，则称 $A$ 为 $f(x)$ 当 $x\\to x_0$ 时的极限，记为 $\\lim_{x\\to x_0}f(x)=A$。",
            "注意：函数极限与 $f(x)$ 在 $x_0$ 是否有定义无关；δ 与任意给定的 ε 有关，找到一个 δ 后越小越好。"
          ],
          "formulas": [
            "\\lim_{x\\to x_0}f(x)=A \\iff \\forall\\varepsilon>0,\\ \\exists\\delta>0,\\ \\forall\\,0<|x-x_0|<\\delta:\\ |f(x)-A|<\\varepsilon"
          ],
          "exampleIds": [
            "e-1-2-04"
          ],
          "source": "高等数学-数列与函数的极限.pdf",
          "pages": "21-24"
        },
        {
          "id": "c-1-2-08",
          "sectionId": "dut-1-4",
          "kind": "theorem",
          "title": "单侧极限与极限存在的充要条件",
          "brief": "左极限管「从左边靠近」，右极限管「从右边靠近」；两者存在且相等才有极限。",
          "body": [
            "左极限：$\\forall\\varepsilon>0$，$\\exists\\delta>0$，当 $x_0-\\delta<x<x_0$ 时恒有 $|f(x)-A|<\\varepsilon$，记为 $\\lim_{x\\to x_0^-}f(x)=A$ 或 $f(x_0-0)=A$。",
            "右极限：当 $x_0<x<x_0+\\delta$ 时同理，记为 $f(x_0+0)=A$。",
            "定理：$\\lim_{x\\to x_0}f(x)=A \\iff f(x_0-0)=f(x_0+0)=A$。"
          ],
          "formulas": [
            "\\lim_{x\\to x_0}f(x)=A \\iff f(x_0-0)=f(x_0+0)=A"
          ],
          "tips": [
            "分段函数在分界点处的极限必须用左右极限讨论。"
          ],
          "exampleIds": [
            "e-1-2-05"
          ],
          "source": "高等数学-数列与函数的极限.pdf",
          "pages": "25-27"
        },
        {
          "id": "c-1-3-04",
          "sectionId": "dut-1-4",
          "kind": "method",
          "title": "函数极限的统一定义",
          "exampleIds": [
            "e-1-3-01"
          ],
          "brief": "七种极限过程共用一句话：任给 ε>0，存在「时刻」，从此时刻以后恒有 |f−A|<ε。",
          "body": [
            "$\\lim f=A \\iff \\forall\\varepsilon>0$，存在时刻，从此时刻之后恒有 $|f-A|<\\varepsilon$。",
            "「时刻」的具体含义：$n\\to\\infty$ 为 $n>N$；$x\\to\\infty$ 为 $|x|>N$；$x\\to+\\infty$ 为 $x>N$；$x\\to-\\infty$ 为 $x<-N$；$x\\to x_0$ 为 $0<|x-x_0|<\\delta$；左右极限分别为 $-\\delta<x-x_0<0$（左极限）与 $0<x-x_0<\\delta$（右极限）。"
          ],
          "source": "高等数学-函数极限的性质与运算法则.pdf",
          "pages": "7-8"
        },
        {
          "id": "c-1-3-01",
          "sectionId": "dut-1-4",
          "kind": "theorem",
          "title": "函数极限的局部有界性与唯一性",
          "brief": "有极限则「某个时刻之后」函数值有界；极限若存在必唯一。",
          "body": [
            "有界性：若在某个过程下 $f(x)$ 有极限，则存在过程的一个时刻，在此时刻以后 $f(x)$ 有界。",
            "唯一性：若 $\\lim f(x)$ 存在，则极限唯一。"
          ],
          "tips": [
            "注意是「局部/最终有界」，不是整个过程有界。"
          ],
          "source": "高等数学-函数极限的性质与运算法则.pdf",
          "pages": "3",
          "exampleIds": [
            "e-1-3-01"
          ]
        },
        {
          "id": "c-1-3-02",
          "sectionId": "dut-1-4",
          "kind": "theorem",
          "title": "保序性及其推论",
          "brief": "去心邻域内 f≤g，则极限保持 ≤（严格不等号取极限后可能变等号）；反过来极限严格不等，则邻域内函数值严格不等。",
          "body": [
            "保序性：设 $\\lim_{x\\to x_0}f(x)=A$，$\\lim_{x\\to x_0}g(x)=B$。若 $\\exists\\delta_0>0$，$\\forall x\\in U^\\circ(x_0,\\delta_0)$ 有 $f(x)\\le g(x)$，则 $A\\le B$。",
            "推论：若 $A<B$，则 $\\exists\\delta_0>0$，$\\forall x\\in U^\\circ(x_0,\\delta_0)$ 有 $f(x)<g(x)$。"
          ],
          "tips": [
            "「函数值严格 <，极限只能 ≤」是常考细节，如 $f(x)=0<g(x)=x^2$ 在 $x\\to0$ 时极限相等；课件反例：$f(x)=x^2\\ge g(x)=-x^2$，但 $\\lim f=\\lim g=0$，结论不能改为 $a>b$。"
          ],
          "source": "1.4函数极限（2）.pdf",
          "pages": "8",
          "exampleIds": [
            "e-1-3-01"
          ]
        },
        {
          "id": "c-1-3-03",
          "sectionId": "dut-1-4",
          "kind": "theorem",
          "title": "保号性及其推论",
          "brief": "极限为正，则附近函数值为正；附近函数值非负，则极限非负。",
          "body": [
            "性质 3（局部保号性）：设 $\\lim_{x\\to x_0}f(x)=A$ 且 $A>0$（或 $A<0$），则 $\\exists\\delta_0>0$，$\\forall x\\in U^\\circ(x_0,\\delta_0)$ 有 $f(x)>0$（或 $f(x)<0$）。",
            "推论 1：若在某去心邻域内 $f(x)\\ge0$（或 $\\le0$）且极限为 $A$，则 $A\\ge0$（或 $A\\le0$）。",
            "推论 2：若 $\\lim_{x\\to x_0}f(x)=A\\ne0$，则存在去心邻域 $U^\\circ(x_0,\\delta)$，使当 $x\\in U^\\circ(x_0,\\delta)$ 时 $|f(x)|>\\dfrac{|A|}{2}$（取 $\\varepsilon=\\dfrac{|A|}{2}$ 即得）。"
          ],
          "tips": [
            "上述性质的极限过程 $x\\to x_0$ 可以换成其他五种极限过程。",
            "推论 2 常用于证明「极限非零的函数局部远离零」，如商的运算法则与洛必达法则的论证。"
          ],
          "source": "1.4函数极限（2）.pdf",
          "pages": "5-8",
          "exampleIds": [
            "e-1-3-01"
          ]
        },
        {
          "id": "c-1-3-05",
          "sectionId": "dut-1-4",
          "kind": "theorem",
          "title": "极限的四则运算法则",
          "brief": "极限存在的函数，和差积商的极限等于极限的和差积商（商要求分母极限非零）。",
          "body": [
            "设 $\\lim f(x)=A$，$\\lim g(x)=B$，则 $\\lim[f\\pm g]=A\\pm B$；$\\lim[f\\cdot g]=A\\cdot B$；$\\lim\\frac{f}{g}=\\frac{A}{B}$（$B\\ne0$）。",
            "推论 1：常数因子可提到极限号外，$\\lim[cf]=c\\lim f$。推论 2：$\\lim[f^n]=[\\lim f]^n$。",
            "由此：多项式 $f(x)$ 在 $x\\to x_0$ 时极限为 $f(x_0)$（代入法）；有理分式 $\\frac{P}{Q}$ 在 $Q(x_0)\\ne0$ 时极限为 $\\frac{P(x_0)}{Q(x_0)}$；若 $Q(x_0)=0$ 则商法则不能用，需另行处理。"
          ],
          "formulas": [
            "\\lim\\frac{f(x)}{g(x)}=\\frac{A}{B}\\quad(B\\ne0)",
            "\\lim_{x\\to\\infty}\\frac{a_0x^m+\\cdots+a_m}{b_0x^n+\\cdots+b_n}=\\begin{cases}\\frac{a_0}{b_0}, & m=n\\\\ 0, & m<n\\\\ \\infty\\ (\\text{发散，符号随系数而定}), & m>n\\end{cases}"
          ],
          "exampleIds": [
            "e-1-3-02",
            "e-1-3-03",
            "e-1-3-04",
            "e-1-3-05"
          ],
          "source": "高等数学-函数极限的性质与运算法则.pdf",
          "pages": "9-16"
        },
        {
          "id": "c-1-3-08",
          "sectionId": "dut-1-4",
          "kind": "theorem",
          "title": "夹逼定理（定理 1.11）",
          "brief": "去心邻域内 f≤g≤h 且两端同趋于 A，则中间的 g 也趋于 A；六种极限过程均适用。",
          "body": [
            "定理 1.11（夹逼定理）：若当 $x\\in U^\\circ(x_0,\\delta)$ 时 $f(x)\\le g(x)\\le h(x)$，且 $\\lim_{x\\to x_0}f(x)=\\lim_{x\\to x_0}h(x)=A$，则 $\\lim_{x\\to x_0}g(x)=A$。",
            "极限过程 $x\\to x_0$ 可以换成其他五种极限过程（$x\\to x_0^\\pm$，$x\\to\\infty$，$x\\to\\pm\\infty$）。数列情形即 1.2 节定理 1.3。"
          ],
          "formulas": [
            "f(x)\\le g(x)\\le h(x),\\quad \\lim f=\\lim h=A \\ \\Rightarrow\\ \\lim g=A"
          ],
          "tips": [
            "第一个重要极限 $\\lim_{x\\to0}\\frac{\\sin x}{x}=1$ 正是由 $\\cos x<\\frac{\\sin x}{x}<1$ 夹逼得到。",
            "典型放缩：$\\left|\\frac{\\sin x}{x}\\right|\\le\\frac1{|x|}\\to0$（$x\\to\\infty$），即「有界量乘无穷小」。"
          ],
          "exampleIds": [
            "e-1-2-03"
          ],
          "source": "1.4函数极限（2）.pdf",
          "pages": "16"
        },
        {
          "id": "c-1-3-06",
          "sectionId": "dut-1-4",
          "kind": "theorem",
          "title": "极限的复合运算法则",
          "brief": "外层极限存在、内层趋于 a 且在去心邻域内不取 a，则复合函数的极限等于外层极限——变量代换求极限的依据。",
          "body": [
            "设 $\\lim_{x\\to x_0}\\varphi(x)=a$，且 $0<|x-x_0|<\\delta_1$ 时 $\\varphi(x)\\ne a$；又 $\\lim_{u\\to a}f(u)=A$，则 $\\lim_{x\\to x_0}f[\\varphi(x)]=\\lim_{u\\to a}f(u)=A$。",
            "说明：若 $\\lim_{x\\to x_0}\\varphi(x)=\\infty$，类似可得 $\\lim_{x\\to x_0}f(\\varphi(x))=\\lim_{u\\to\\infty}f(u)=A$。",
            "定理 1.13：若 $\\lim_{x\\to x_0}\\varphi(x)=u_0$ 且 $\\lim_{u\\to u_0}f(u)=f(u_0)$（即 $f$ 在 $u_0$ 连续），则 $\\lim_{x\\to x_0}f(\\varphi(x))=f(u_0)$——此时条件「$\\varphi(x)\\ne u_0$」可以去掉，极限号可移入连续函数号内。"
          ],
          "derivation": [
            "$\\lim_{u\\to a}f(u)=A \\Rightarrow \\forall\\varepsilon>0,\\ \\exists\\eta>0$，当 $0<|u-a|<\\eta$ 时 $|f(u)-A|<\\varepsilon$。",
            "$\\lim_{x\\to x_0}\\varphi(x)=a \\Rightarrow$ 对上述 $\\eta>0$，$\\exists\\delta_2>0$，当 $0<|x-x_0|<\\delta_2$ 时 $|\\varphi(x)-a|<\\eta$。",
            "取 $\\delta=\\min\\{\\delta_1,\\delta_2\\}$，则当 $0<|x-x_0|<\\delta$ 时 $0<|\\varphi(x)-a|=|u-a|<\\eta$，故 $|f[\\varphi(x)]-A|=|f(u)-A|<\\varepsilon$，因此结论成立。"
          ],
          "exampleIds": [
            "e-1-3-06"
          ],
          "source": "高等数学-函数极限的性质与运算法则.pdf",
          "pages": "17-18"
        },
        {
          "id": "c-1-3-07",
          "sectionId": "dut-1-4",
          "kind": "method",
          "title": "求极限的常用方法清单",
          "brief": "代入法、消零因子、无穷小分出、左右极限讨论——先判型，再选法。",
          "body": [
            "多项式与分式函数代入法求极限（分母极限非零时）。",
            "消去零因子法：$\\frac{0}{0}$ 型先约去不为零的无穷小因子（如 $x-1$）再求极限。",
            "无穷小因子分出法：$\\frac{\\infty}{\\infty}$ 型以分母中自变量的最高次幂除分子分母，分出无穷小后再求极限。",
            "利用无穷小运算性质求极限；利用左右极限求分段函数极限。"
          ],
          "exampleIds": [
            "e-1-3-04",
            "e-1-3-05"
          ],
          "source": "高等数学-函数极限的性质与运算法则.pdf",
          "pages": "13-16"
        },
        {
          "id": "c-1-3-09",
          "sectionId": "dut-1-4",
          "kind": "theorem",
          "title": "海涅定理（定理 1.14，归结原则）",
          "brief": "函数极限存在 ⇔ 任何趋于 x₀ 的点列（xₙ≠x₀）对应的函数值数列都收敛于同一极限——把函数极限归结为数列极限。",
          "body": [
            "定理 1.14（海涅定理）：$\\lim_{x\\to x_0}f(x)=A \\iff$ 在 $x_0$ 的去心邻域内，任意一个收敛于 $x_0$ 的点列 $\\{x_n\\}$（$x_n\\ne x_0$），均有 $\\lim_{n\\to\\infty}f(x_n)=A$。",
            "定理中的 $x\\to x_0$，$x_n\\to x_0$ 可替换为 $x\\to\\infty$，$x_n\\to\\infty$。"
          ],
          "formulas": [
            "\\lim_{x\\to x_0}f(x)=A \\iff \\forall\\{x_n\\}:x_n\\ne x_0,\\ x_n\\to x_0 \\Rightarrow \\lim_{n\\to\\infty}f(x_n)=A"
          ],
          "tips": [
            "常用于判断函数极限不存在。法 1：找一个点列 $x_n\\to x_0$（$x_n\\ne x_0$）使 $\\lim f(x_n)$ 不存在；法 2：找两个趋于 $x_0$ 的点列使函数值数列的极限不同。",
            "课件例 1.4.16：$x_n=\\frac1{2n\\pi}$ 与 $x_n'=\\frac1{2n\\pi+\\pi/2}$ 都趋于 0，但 $\\sin\\frac1{x_n}\\to0$、$\\sin\\frac1{x_n'}\\to1$，故 $\\lim_{x\\to0}\\sin\\frac1x$ 不存在。",
            "课件例 1.4.17：Dirichlet 函数在任意点 $x_0$，取有理点列得极限 1、无理点列得极限 0，故处处无极限。",
            "正向应用（例 1.4.18–1.4.19）：由数列情形 $\\lim e^{x_n}=e^{x_0}$、$\\lim\\ln x_n=\\ln x_0$ 经海涅定理得函数情形 $\\lim_{x\\to x_0}e^x=e^{x_0}$、$\\lim_{x\\to x_0}\\ln x=\\ln x_0$（$x_0>0$）。"
          ],
          "exampleIds": [
            "e-1-3-01",
            "e-1-3-07"
          ],
          "source": "1.4函数极限（3）.pdf",
          "pages": "2-8"
        },
        {
          "id": "c-1-3-10",
          "sectionId": "dut-1-4",
          "kind": "theorem",
          "title": "Cauchy 收敛定理（定理 1.15）",
          "brief": "函数极限存在 ⇔ 充分靠近 x₀ 的任意两点，函数值之差可以任意小——不必预先知道极限值。",
          "body": [
            "定理 1.15（Cauchy 收敛定理）：$\\lim_{x\\to x_0}f(x)$ 存在 $\\iff \\forall\\varepsilon>0$，$\\exists\\delta>0$，当任意 $x',x''\\in U^\\circ(x_0,\\delta)$ 时，有 $|f(x')-f(x'')|<\\varepsilon$。",
            "极限过程可以是六种极限过程的任一种。"
          ],
          "formulas": [
            "\\lim_{x\\to x_0}f(x)\\ \\text{存在} \\iff \\forall\\varepsilon>0,\\ \\exists\\delta>0,\\ \\forall x',x''\\in U^\\circ(x_0,\\delta):\\ |f(x')-f(x'')|<\\varepsilon"
          ],
          "derivation": [
            "必要性：设极限为 $A$，对 $\\forall\\varepsilon>0$，$\\exists\\delta>0$，当 $0<|x-x_0|<\\delta$ 时 $|f(x)-A|<\\frac\\varepsilon2$；于是 $|f(x')-f(x'')|\\le|f(x')-A|+|f(x'')-A|<\\varepsilon$。",
            "充分性思路：证任意以 $x_0$ 为极限的点列 $\\{x_n\\}$，$\\{f(x_n)\\}$ 都是 Cauchy 列，从而极限存在；再证极限值不依赖点列的选取；最后由海涅定理得函数极限存在。"
          ],
          "tips": [
            "与数列的 Cauchy 收敛原理一脉相承，根基都是实数集的完备性。",
            "否定形式可证极限不存在：找 $\\varepsilon_0>0$，无论 $\\delta$ 多小总有两点使 $|f(x')-f(x'')|\\ge\\varepsilon_0$。"
          ],
          "exampleIds": [
            "e-1-3-08"
          ],
          "source": "1.4函数极限（3）.pdf",
          "pages": "17"
        },
        {
          "id": "c-1-3-11",
          "sectionId": "dut-1-4",
          "kind": "method",
          "title": "幂指函数极限与熟记结论（例 1.4.20–1.4.25）",
          "brief": "u^v 型化为 e^{v ln u}；课件要求熟记的一批常用极限结论汇总。",
          "body": [
            "幂指函数：若 $\\lim u(x)=a>0$，$\\lim v(x)=b$，则 $\\lim u(x)^{v(x)}=a^b$。证法：$u^v=e^{v\\ln u}$，由 $\\ln u\\to\\ln a$、四则运算与 $e^x$ 的极限即得。",
            "$1^\\infty$ 型：向第二个重要极限靠拢，如 $\\left(\\frac{x+a}{x-a}\\right)^x=\\left(1+\\frac{2a}{x-a}\\right)^x\\to e^{2a}$；$(\\cos x)^{1/x^2}\\to e^{-1/2}$。"
          ],
          "formulas": [
            "\\lim u(x)^{v(x)}=a^b\\quad(a>0);\\qquad \\lim_{x\\to\\infty}\\left(\\frac{x+a}{x-a}\\right)^x=e^{2a}",
            "\\lim_{x\\to0}\\frac{a^x-1}{x}=\\ln a\\ (a>0,\\ a\\ne1);\\qquad \\lim_{x\\to0}\\frac{(1+x)^\\alpha-1}{x}=\\alpha;\\qquad \\lim_{x\\to0}\\frac{\\log_a(1+x)}{x}=\\frac1{\\ln a}\\ (a>0,\\ a\\ne1)",
            "\\lim_{x\\to0}\\frac{\\tan x}{x}=1;\\qquad \\lim_{x\\to0}\\frac{\\arcsin x}{x}=1;\\qquad \\lim_{x\\to0}\\frac{1-\\cos x}{x^2}=\\frac12"
          ],
          "tips": [
            "课件「需要熟记的结论」还包括：$\\lim_{x\\to x_0}\\sin x=\\sin x_0$，$\\lim_{x\\to x_0}\\cos x=\\cos x_0$；$x_0\\ne k\\pi+\\frac\\pi2$ 时 $\\tan x\\to\\tan x_0$、$\\sec x\\to\\sec x_0$；$x_0\\ne k\\pi$ 时 $\\cot x\\to\\cot x_0$、$\\csc x\\to\\csc x_0$。",
            "$\\lim u(x)=a \\Rightarrow \\lim e^{u(x)}=e^a$；$\\lim u(x)=a>0 \\Rightarrow \\lim\\ln u(x)=\\ln a$（极限号可移入连续函数号内）。",
            "$\\frac{a^x-1}{x}\\to\\ln a$ 的证法：令 $t=a^x-1$，则 $x=\\log_a(t+1)$，化为 $\\frac{\\ln a}{\\ln(1+t)/t}\\to\\ln a$；$\\frac{(1+x)^\\alpha-1}{x}\\to\\alpha$ 令 $t=\\alpha\\ln(1+x)$ 同理。"
          ],
          "exampleIds": [
            "e-1-3-09"
          ],
          "source": "1.4函数极限（3）.pdf",
          "pages": "9-16"
        },
        {
          "id": "c-1-4-02",
          "sectionId": "dut-1-4",
          "kind": "theorem",
          "title": "第一个重要极限",
          "brief": "x→0 时 sinx 与 x 是等价无穷小：$\\frac{\\sin x}{x}\\to1$。几何来源是单位圆中「三角形面积 < 扇形面积 < 大三角形面积」。",
          "body": [
            "$\\lim_{x\\to0}\\frac{\\sin x}{x}=1$。这一结果在极限计算中经常用到，因而常被称作第一个重要极限。",
            "推导中还包含 $\\lim_{x\\to0}(1-\\cos x)=0$，从而 $\\lim_{x\\to0}\\cos x=1$。"
          ],
          "formulas": [
            "\\lim_{x\\to0}\\frac{\\sin x}{x}=1"
          ],
          "exampleIds": [
            "e-1-4-02"
          ],
          "derivation": [
            "证：如图所示单位圆中，设圆心角 $\\angle AOB=x$（$0<x<\\frac\\pi2$），则 $CB=\\sin x$，弧 $AB=x$，$AD=\\tan x$。",
            "因为 $\\triangle AOB$ 的面积 $<$ 圆扇形 $AOB$ 的面积 $<$ $\\triangle AOD$ 的面积，所以 $\\frac12\\sin x<\\frac12 x<\\frac12\\tan x$，即 $\\sin x<x<\\tan x$。",
            "用 $\\sin x$ 除以上述不等式并取倒数，得 $\\cos x<\\frac{\\sin x}{x}<1$。",
            "从而 $0<1-\\frac{\\sin x}{x}<1-\\cos x=2\\sin^2\\frac x2<2\\left(\\frac x2\\right)^2=\\frac{x^2}{2}$。",
            "注意到 $0<1-\\frac{\\sin x}{x}<1-\\cos x$ 中各项均为偶函数，故上述不等式对 $x\\in(-\\frac\\pi2,0)$ 也成立，当 $x\\to0$ 时由夹逼法则可得 $\\lim_{x\\to0}\\frac{\\sin x}{x}=1$。"
          ],
          "source": "1夹逼法则与第一个重要极限.pdf",
          "pages": "7-10",
          "figure": {
            "src": "/figures/important1.svg",
            "caption": "单位圆中的面积不等式：$S_{\\triangle OAB}<S_{\\text{扇形}OAB}<S_{\\triangle OAT}$，即 $\\sin x<x<\\tan x$，夹逼得 $\\lim_{x\\to0}\\frac{\\sin x}{x}=1$。"
          }
        },
        {
          "id": "c-1-4-03",
          "sectionId": "dut-1-4",
          "kind": "corollary",
          "title": "余弦函数在 0 处的极限",
          "brief": "由第一个重要极限的推导顺带得到 cosx→1（x→0），即余弦在 0 处连续。",
          "body": [
            "上面的推导过程中包含了 $\\lim_{x\\to0}(1-\\cos x)=0$，从而有 $\\lim_{x\\to0}\\cos x=1$。"
          ],
          "formulas": [
            "\\lim_{x\\to0}\\cos x=1"
          ],
          "source": "1夹逼法则与第一个重要极限.pdf",
          "pages": "10",
          "exampleIds": [
            "e-1-2-04"
          ]
        },
        {
          "id": "c-1-5-03",
          "sectionId": "dut-1-4",
          "kind": "theorem",
          "title": "第二个重要极限",
          "brief": "$\\left(1+\\frac1x\\right)^x\\to e$（$x\\to\\infty$）；等价形式 $\\left(1+z\\right)^{\\frac1z}\\to e$（$z\\to0$）。凡「1 的无穷次方」型都向它靠拢。",
          "body": [
            "$\\lim_{x\\to\\infty}\\left(1+\\frac1x\\right)^x=e$；利用代换 $z=\\frac1x$ 得另一形式 $\\lim_{z\\to0}\\left(1+z\\right)^{\\frac1z}=e$。",
            "课件先对正整数 $n$ 用二项式展开证明 $x_n=\\left(1+\\frac1n\\right)^n$ 单调增加且有上界 3，由单调有界原理得极限存在并记为 $e$；再用夹逼法则推广到 $x\\to+\\infty$，最后代换 $x=-(t+1)$ 处理 $x\\to-\\infty$。"
          ],
          "formulas": [
            "\\lim_{x\\to\\infty}\\left(1+\\frac1x\\right)^x=e,\\qquad \\lim_{z\\to0}\\left(1+z\\right)^{\\frac1z}=e"
          ],
          "exampleIds": [
            "e-1-5-02",
            "e-1-5-03"
          ],
          "derivation": [
            "设 $x_n=\\left(1+\\frac1n\\right)^n$，由牛顿二项式公式：$x_n=1+1+\\frac1{2!}\\left(1-\\frac1n\\right)+\\cdots+\\frac1{n!}\\left(1-\\frac1n\\right)\\cdots\\left(1-\\frac{n-1}n\\right)$。",
            "比较 $x_n,x_{n+1}$ 的展开式：除前两项外 $x_n$ 的每一项都小于 $x_{n+1}$ 的对应项，且 $x_{n+1}$ 还多最后一个正数项，故 $x_n<x_{n+1}$，即单调增加。",
            "又 $x_n<1+1+\\frac1{2!}+\\cdots+\\frac1{n!}<1+1+\\frac12+\\cdots+\\frac1{2^{n-1}}=3-\\frac1{2^{n-1}}<3$，即有上界。",
            "由单调有界原理极限存在，记为 $e$。对 $x>1$ 设 $n=[x]$，则 $\\left(1+\\frac1{n+1}\\right)^n<\\left(1+\\frac1x\\right)^x<\\left(1+\\frac1n\\right)^{n+1}$，两侧极限均为 $e$，由夹逼法则 $\\lim_{x\\to+\\infty}\\left(1+\\frac1x\\right)^x=e$。",
            "$x\\to-\\infty$ 时令 $x=-(t+1)$：$\\lim_{x\\to-\\infty}\\left(1+\\frac1x\\right)^x=\\lim_{t\\to+\\infty}\\left(\\frac{t+1}t\\right)^{t+1}=\\lim_{t\\to+\\infty}\\left(1+\\frac1t\\right)^t\\left(1+\\frac1t\\right)=e$。综合得 $\\lim_{x\\to\\infty}\\left(1+\\frac1x\\right)^x=e$。"
          ],
          "source": "2单调有界原理与第二个重要极限.pdf",
          "pages": "7-13",
          "figure": {
            "src": "/figures/important2.svg",
            "caption": "数列 $x_n=\\left(1+\\frac1n\\right)^n$ 单调增加且有上界，趋于水平渐近线 $e\\approx2.71828$。"
          }
        }
      ],
      "examples": [
        {
          "id": "e-1-2-03",
          "sectionId": "dut-1-4",
          "label": "例 1",
          "problem": "证明 $\\lim_{x\\to\\infty}\\frac{\\sin x}{x}=0$。",
          "solution": [
            "因为 $\\left|\\frac{\\sin x}{x}-0\\right|=\\frac{|\\sin x|}{|x|}\\le\\frac1{|x|}$。",
            "$\\forall\\varepsilon>0$，取 $X=\\frac1\\varepsilon$，则当 $|x|>X$ 时恒有 $\\left|\\frac{\\sin x}{x}-0\\right|<\\varepsilon$。",
            "故 $\\lim_{x\\to\\infty}\\frac{\\sin x}{x}=0$。"
          ],
          "source": "高等数学-数列与函数的极限.pdf",
          "pages": "20"
        },
        {
          "id": "e-1-2-04",
          "sectionId": "dut-1-4",
          "label": "例 2",
          "problem": "证明 $\\lim_{x\\to 1}\\frac{x^2-1}{x-1}=2$。",
          "solution": [
            "函数在点 $x=1$ 处没有定义，但 $|f(x)-A|=\\left|\\frac{x^2-1}{x-1}-2\\right|=|x-1|$（$x\\ne1$ 时约分）。",
            "$\\forall\\varepsilon>0$，要使 $|f(x)-A|<\\varepsilon$，只要取 $\\delta=\\varepsilon$。",
            "当 $0<|x-1|<\\delta$ 时，就有 $\\left|\\frac{x^2-1}{x-1}-2\\right|<\\varepsilon$，所以 $\\lim_{x\\to1}\\frac{x^2-1}{x-1}=2$。"
          ],
          "source": "高等数学-数列与函数的极限.pdf",
          "pages": "24"
        },
        {
          "id": "e-1-2-05",
          "sectionId": "dut-1-4",
          "label": "例 3",
          "problem": "设 $f(x)=\\begin{cases}1-x, & x<0\\\\ x^2+1, & x\\ge 0\\end{cases}$，证明 $\\lim_{x\\to0}f(x)=1$。",
          "solution": [
            "分 $x>0$，$x<0$ 两种情况讨论。",
            "$x$ 从左侧无限趋近 0：$\\lim_{x\\to0^-}f(x)=\\lim_{x\\to0^-}(1-x)=1$。",
            "$x$ 从右侧无限趋近 0：$\\lim_{x\\to0^+}f(x)=\\lim_{x\\to0^+}(x^2+1)=1$。",
            "左右极限存在且相等，故 $\\lim_{x\\to0}f(x)=1$。"
          ],
          "source": "高等数学-数列与函数的极限.pdf",
          "pages": "25-27"
        },
        {
          "id": "e-1-3-02",
          "sectionId": "dut-1-4",
          "label": "例 4",
          "problem": "求 $\\lim_{x\\to2}\\frac{x^3-1}{x^2-3x+5}$。",
          "solution": [
            "因为 $\\lim_{x\\to2}(x^2-3x+5)=(\\lim x)^2-3\\lim x+5=2^2-3\\cdot2+5=3\\ne0$。",
            "所以 $\\lim_{x\\to2}\\frac{x^3-1}{x^2-3x+5}=\\frac{\\lim x^3-\\lim1}{3}=\\frac{2^3-1}{3}=\\frac73$。"
          ],
          "answer": "$\\frac73$。",
          "source": "高等数学-函数极限的性质与运算法则.pdf",
          "pages": "10"
        },
        {
          "id": "e-1-3-03",
          "sectionId": "dut-1-4",
          "label": "例 5",
          "problem": "求 $\\lim_{x\\to1}\\frac{4x-1}{x^2+2x-3}$。",
          "solution": [
            "因为 $\\lim_{x\\to1}(x^2+2x-3)=0$，商的法则不能用；又 $\\lim_{x\\to1}(4x-1)=3\\ne0$。",
            "所以 $\\lim_{x\\to1}\\frac{x^2+2x-3}{4x-1}=\\frac03=0$。",
            "由无穷小与无穷大的关系，得 $\\lim_{x\\to1}\\frac{4x-1}{x^2+2x-3}=\\infty$。"
          ],
          "answer": "$\\infty$。",
          "source": "高等数学-函数极限的性质与运算法则.pdf",
          "pages": "12"
        },
        {
          "id": "e-1-3-04",
          "sectionId": "dut-1-4",
          "label": "例 6",
          "problem": "求 $\\lim_{x\\to1}\\frac{x^2-1}{x^2+2x-3}$。",
          "solution": [
            "$x\\to1$ 时分子、分母的极限都是零（$\\frac{0}{0}$ 型）。先约去不为零的无穷小因子 $x-1$ 后再求极限。",
            "$\\lim_{x\\to1}\\frac{x^2-1}{x^2+2x-3}=\\lim_{x\\to1}\\frac{(x+1)(x-1)}{(x+3)(x-1)}=\\lim_{x\\to1}\\frac{x+1}{x+3}=\\frac12$。（消去零因子法）"
          ],
          "answer": "$\\frac12$。",
          "source": "高等数学-函数极限的性质与运算法则.pdf",
          "pages": "13"
        },
        {
          "id": "e-1-3-05",
          "sectionId": "dut-1-4",
          "label": "例 7",
          "problem": "求 $\\lim_{x\\to\\infty}\\frac{2x^3+3x^2+5}{7x^3+4x^2-1}$。",
          "solution": [
            "$x\\to\\infty$ 时分子、分母的极限都是无穷大（$\\frac{\\infty}{\\infty}$ 型）。先用 $x^3$ 去除分子分母，分出无穷小，后再求极限。",
            "$\\lim_{x\\to\\infty}\\frac{2x^3+3x^2+5}{7x^3+4x^2-1}=\\lim_{x\\to\\infty}\\frac{2+\\frac3x+\\frac5{x^3}}{7+\\frac4x-\\frac1{x^3}}=\\frac27$。（无穷小因子分出法）"
          ],
          "answer": "$\\frac27$。",
          "source": "高等数学-函数极限的性质与运算法则.pdf",
          "pages": "14"
        },
        {
          "id": "e-1-3-06",
          "sectionId": "dut-1-4",
          "label": "例 8",
          "problem": "求 $\\lim_{x\\to1}\\frac{x-1}{\\sqrt{x}-1}$。",
          "solution": [
            "方法 1：令 $u=\\sqrt{x}$，则 $\\lim_{x\\to1}u=1$，$\\lim_{x\\to1}\\frac{x-1}{\\sqrt{x}-1}=\\lim_{u\\to1}\\frac{u^2-1}{u-1}=\\lim_{u\\to1}(u+1)=2$。",
            "方法 2：$\\lim_{x\\to1}\\frac{x-1}{\\sqrt{x}-1}=\\lim_{x\\to1}\\frac{(\\sqrt{x}-1)(\\sqrt{x}+1)}{\\sqrt{x}-1}=\\lim_{x\\to1}(\\sqrt{x}+1)=2$。"
          ],
          "answer": "$2$。",
          "source": "高等数学-函数极限的性质与运算法则.pdf",
          "pages": "19"
        },
        {
          "id": "e-1-3-01",
          "sectionId": "dut-1-4",
          "label": "例 9",
          "problem": "证明 $\\lim_{x\\to0}\\sin\\frac1x$ 不存在。",
          "solution": [
            "取 $\\{x_n\\}=\\{\\frac1{n\\pi}\\}$，$\\lim x_n=0$ 且 $x_n\\ne0$；而 $\\lim_{n\\to\\infty}\\sin\\frac1{x_n}=\\lim_{n\\to\\infty}\\sin n\\pi=0$。",
            "取 $\\{x_n'\\}=\\{\\frac1{2n\\pi+\\frac{\\pi}{2}}\\}$（课件取 $\\frac{2}{(4n+1)\\pi}$ 型点列），$\\lim x_n'=0$ 且 $x_n'\\ne0$；而 $\\lim_{n\\to\\infty}\\sin\\frac1{x_n'}=1$。",
            "沿两个趋于 0 的点列函数值趋于不同的数，二者不相等，故 $\\lim_{x\\to0}\\sin\\frac1x$ 不存在。"
          ],
          "source": "高等数学-函数极限的性质与运算法则.pdf",
          "pages": "6"
        },
        {
          "id": "e-1-4-02",
          "sectionId": "dut-1-4",
          "label": "例 10",
          "problem": "求 $\\lim_{x\\to0}\\frac{\\tan x}{x}$。",
          "solution": [
            "$\\lim_{x\\to0}\\frac{\\tan x}{x}=\\lim_{x\\to0}\\left(\\frac{\\sin x}{x}\\cdot\\frac1{\\cos x}\\right)$",
            "$=\\lim_{x\\to0}\\frac{\\sin x}{x}\\cdot\\lim_{x\\to0}\\frac1{\\cos x}=1$。"
          ],
          "answer": "$1$。",
          "source": "1夹逼法则与第一个重要极限.pdf",
          "pages": "10-11"
        },
        {
          "id": "e-1-5-02",
          "sectionId": "dut-1-4",
          "label": "例 11",
          "problem": "求极限 $\\lim_{x\\to\\infty}\\left(\\frac{x}{1+x}\\right)^x$。",
          "solution": [
            "$\\lim_{x\\to\\infty}\\left(\\frac{x}{1+x}\\right)^x=\\lim_{x\\to\\infty}\\frac1{\\left(1+\\frac1x\\right)^x}=\\frac1e$。"
          ],
          "answer": "$\\frac1e$。",
          "source": "2单调有界原理与第二个重要极限.pdf",
          "pages": "13"
        },
        {
          "id": "e-1-5-03",
          "sectionId": "dut-1-4",
          "label": "例 12",
          "problem": "求 $\\lim_{x\\to\\infty}\\left(1-\\frac2x\\right)^{3x}$。",
          "solution": [
            "令 $t=-\\frac2x$，则当 $x\\to\\infty$ 时 $t\\to0$，于是",
            "$\\lim_{x\\to\\infty}\\left(1-\\frac2x\\right)^{3x}=\\lim_{t\\to0}(1+t)^{-\\frac6t}=\\lim_{t\\to0}\\left[(1+t)^{\\frac1t}\\right]^{-6}=e^{-6}$。"
          ],
          "answer": "$e^{-6}$。",
          "editorNote": "课件第 14 页例 3 印刷题面为 $\\lim_{x\\to\\infty}\\left(\\frac{x}{x+1}\\right)^x$，与例 2 重复，且与所附解答（令 $t=-\\frac2x$）不符。现按解答订正题面为 $\\lim_{x\\to\\infty}\\left(1-\\frac2x\\right)^{3x}$，答案 $e^{-6}$，解答按课件展示的换元思路整理重写。",
          "source": "2单调有界原理与第二个重要极限.pdf",
          "pages": "14"
        },
        {
          "id": "e-1-3-07",
          "sectionId": "dut-1-4",
          "label": "例 13",
          "problem": "证明 Dirichlet 函数 $D(x)=\\begin{cases}1,&x\\in\\mathbb{Q}\\\\0,&x\\notin\\mathbb{Q}\\end{cases}$ 在任意点 $x_0$ 处极限 $\\lim_{x\\to x_0}D(x)$ 不存在。",
          "solution": [
            "取两个趋于 $x_0$ 的数列：有理数数列 $\\{x_n\\}$ 及无理数数列 $\\{y_n\\}$（由有理数与无理数的稠密性，这样的数列总存在）。",
            "有 $\\lim_{n\\to\\infty}D(x_n)=\\lim_{n\\to\\infty}1=1$，而 $\\lim_{n\\to\\infty}D(y_n)=\\lim_{n\\to\\infty}0=0$。",
            "两个点列的函数值极限不相等，由海涅定理知 $\\lim_{x\\to x_0}D(x)$ 不存在。"
          ],
          "answer": "极限不存在（海涅定理，两列极限分别为 1 与 0）。",
          "source": "1.4函数极限（3）.pdf",
          "pages": "6（例 1.4.17）"
        },
        {
          "id": "e-1-3-08",
          "sectionId": "dut-1-4",
          "label": "例 14",
          "problem": "用 Cauchy 收敛准则证明 $\\lim_{x\\to+\\infty}\\sin x$ 不存在。",
          "solution": [
            "取 $\\varepsilon_0=\\frac12$。对任意 $X>0$，取正整数 $n$ 充分大使 $x'=2n\\pi>X$，$x''=2n\\pi+\\frac\\pi2>X$。",
            "则 $|\\sin x'-\\sin x''|=|0-1|=1\\ge\\varepsilon_0$。",
            "即无论 $X$ 多大，总存在 $x',x''>X$ 使函数值之差不小于 $\\varepsilon_0$，Cauchy 条件不成立，故 $\\lim_{x\\to+\\infty}\\sin x$ 不存在。"
          ],
          "answer": "极限不存在。",
          "source": "1.4函数极限（3）.pdf",
          "pages": "17（定理 1.15 应用）"
        },
        {
          "id": "e-1-3-09",
          "sectionId": "dut-1-4",
          "label": "例 15",
          "problem": "设常数 $a\\ne0$，求 $\\lim_{x\\to\\infty}\\left(\\frac{x+a}{x-a}\\right)^x$。",
          "solution": [
            "$\\left(\\frac{x+a}{x-a}\\right)^x=\\left(1+\\frac{2a}{x-a}\\right)^x$，属 $1^\\infty$ 型，向重要极限 $\\lim_{x\\to\\infty}\\left(1+\\frac1x\\right)^x=e$ 靠拢。",
            "$\\left(1+\\frac{2a}{x-a}\\right)^x=\\left[\\left(1+\\frac{2a}{x-a}\\right)^{\\frac{x-a}{2a}}\\right]^{\\frac{2a}{x-a}\\cdot x}$。",
            "当 $x\\to\\infty$ 时方括号内趋于 $e$，指数 $\\frac{2ax}{x-a}\\to2a$，故原式 $=e^{2a}$。"
          ],
          "answer": "$e^{2a}$。",
          "source": "1.4函数极限（3）.pdf",
          "pages": "11（例 1.4.22）"
        }
      ]
    },
    {
      "id": "dut-1-5",
      "chapterId": "dut-ch1",
      "number": "1.5",
      "title": "无穷小量与无穷大量",
      "intro": "无穷小是以零为极限的变量：与极限的关系定理、运算性质、阶的比较与等价替换；无穷大描述绝对值无限增大的趋势，与无穷小互为倒数。",
      "sources": [
        "高等数学上册课件1.ppt",
        "3无穷小的比较与利用等价无穷小代换求极限.pdf",
        "1.5 无穷小量与无穷大量.pdf"
      ],
      "cards": [
        {
          "id": "c2-1-05",
          "kind": "definition",
          "title": "无穷小的定义（定义 1.21）",
          "brief": "无穷小是以零为极限的变量，不是「很小的数」；记作 f(x)=o(1)。",
          "body": [
            "定义 1.21：若 $\\lim_{x\\to x_0}f(x)=0$，则称 $f(x)$ 为 $x\\to x_0$ 时的无穷小量，记作 $f(x)=o(1)\\ (x\\to x_0)$。",
            "注意一：除常数零外任何常数都不是无穷小，即使绝对值只有千万分之一；无穷小描述的是变化趋势而非大小。",
            "注意二：无穷小依赖变化过程。课件例：$x-1$ 是 $x\\to1$ 时的无穷小；$\\frac1x$ 是 $x\\to\\infty$ 时的无穷小；$e^x$ 是 $x\\to-\\infty$ 时的无穷小。"
          ],
          "formulas": [
            "\\lim \\alpha(x)=0 \\iff \\alpha(x)=o(1)\\ \\text{（该过程中）}"
          ],
          "source": "1.5 无穷小量与无穷大量.pdf",
          "pages": "4",
          "sectionId": "dut-1-5",
          "exampleIds": [
            "e-1-6-01"
          ]
        },
        {
          "id": "c2-1-06",
          "kind": "theorem",
          "title": "函数极限与无穷小的关系（定理 1.16）",
          "brief": "f(x)→A 等价于 f(x)=A+o(1)，其中 o(1) 为无穷小。",
          "body": [
            "定理 1.16：在自变量同一变化过程中，$\\lim_{x\\to x_0}f(x)=A \\iff f(x)=A+o(1)\\ (x\\to x_0)$，即 $f(x)=A+\\alpha(x)$，其中 $\\alpha(x)$ 是该过程中的无穷小。",
            "意义：把函数极限的运算问题转化为常数与无穷小的代数运算问题，是后续证明（四则运算法则、可导必连续等）的通用工具。"
          ],
          "formulas": [
            "\\lim_{x\\to x_0} f(x)=A \\iff f(x)=A+\\alpha(x),\\quad \\lim\\alpha(x)=0"
          ],
          "derivation": [
            "必要性：设 $\\lim_{x\\to x_0}f(x)=A$，由定义 $\\forall\\varepsilon>0$，$\\exists\\delta>0$，当 $0<|x-x_0|<\\delta$ 时 $|f(x)-A|<\\varepsilon$，即 $\\lim_{x\\to x_0}(f(x)-A)=0$，故 $f(x)-A=o(1)$。",
            "充分性：设 $f(x)=A+\\alpha(x)$ 且 $\\lim\\alpha(x)=0$，则 $\\lim f(x)=A+\\lim\\alpha(x)=A$。"
          ],
          "source": "1.5 无穷小量与无穷大量.pdf",
          "pages": "5",
          "sectionId": "dut-1-5",
          "exampleIds": [
            "e-1-6-01"
          ]
        },
        {
          "id": "c2-1-07",
          "kind": "theorem",
          "title": "无穷小的运算性质（定理 1.17 及推论）",
          "brief": "o(1)±o(1)=o(1)，o(1)·o(1)=o(1)；有限个无穷小的和、积仍无穷小；有界量乘无穷小仍无穷小。",
          "body": [
            "定理 1.17：在同一过程中，(1) $o(1)+o(1)=o(1)$；(2) $o(1)-o(1)=o(1)$；(3) $o(1)\\cdot o(1)=o(1)$。可直接用函数极限的四则运算证明。",
            "推论 1：常量与无穷小之积是无穷小；推论 2：有限个无穷小之和是无穷小；推论 3：有限个无穷小之积是无穷小；推论 4：有界函数与无穷小之积是无穷小。",
            "「有限个」不可去掉：$n\\to\\infty$ 时每项 $\\frac1n$ 是无穷小，而 $n$ 个 $\\frac1n$ 之和恒为 $1$。",
            "典型用法：$\\lim_{x\\to 0} x\\sin\\frac1x=0$，因为 $\\sin\\frac1x$ 有界而 $x$ 是无穷小。"
          ],
          "formulas": [
            "o(1)\\pm o(1)=o(1),\\quad o(1)\\cdot o(1)=o(1);\\qquad \\text{有界量}\\times\\text{无穷小}=\\text{无穷小}"
          ],
          "derivation": [
            "推论 4 的证明：设 $|g(x)|\\le M$（$0<|x-x_0|<\\delta_1$），$f$ 为无穷小，对 $\\forall\\varepsilon>0$，$\\exists\\delta_2>0$ 使 $|f(x)|<\\frac\\varepsilon M$；取 $\\delta=\\min\\{\\delta_1,\\delta_2\\}$，则 $|f(x)g(x)|<M\\cdot\\frac\\varepsilon M=\\varepsilon$。"
          ],
          "source": "1.5 无穷小量与无穷大量.pdf",
          "pages": "6-7",
          "sectionId": "dut-1-5",
          "exampleIds": [
            "e-1-6-01"
          ]
        },
        {
          "id": "c-1-6-01",
          "sectionId": "dut-1-5",
          "kind": "definition",
          "title": "无穷小的阶（定义 1.22）",
          "brief": "比值的极限决定阶：0 为高阶，非零常数为同阶，1 为等价，除以 α^k 得非零常数为 k 阶。",
          "body": [
            "定义 1.22：设 $\\alpha(x),\\beta(x)$ 是同一变化过程中的两个无穷小。",
            "若 $\\lim\\frac{\\beta}{\\alpha}=0$，称 $\\beta$ 是比 $\\alpha$ 高阶的无穷小，记作 $\\beta=o(\\alpha)$，也称 $\\alpha$ 是比 $\\beta$ 低阶的无穷小；",
            "若 $\\lim\\frac{\\beta}{\\alpha}=c\\ne0$，称同阶无穷小；若 $\\lim\\frac{\\beta}{\\alpha}=1$，称等价无穷小，记作 $\\alpha\\sim\\beta$；",
            "若 $\\lim\\frac{\\beta}{\\alpha^k}=c\\ne0$（$k>0$），称 $\\beta$ 是 $\\alpha$ 的 $k$ 阶无穷小。",
            "定义中的 $x\\to x_0$ 可替换为其他五种极限过程。"
          ],
          "formulas": [
            "\\lim\\frac{\\beta}{\\alpha}=0\\Rightarrow\\beta=o(\\alpha);\\quad \\lim\\frac{\\beta}{\\alpha}=1\\Rightarrow\\alpha\\sim\\beta"
          ],
          "tips": [
            "引例：$x\\to0$ 时 $x,3x,x^2,\\sin x$ 都是无穷小，但 $\\frac{x^2}{3x}\\to0$、$\\frac{\\sin x}{3x}\\to\\frac13$——趋于 0 的速度不同。",
            "例：$x\\to0$ 时 $3x^2=o(x)$；$x\\to2$ 时 $x^2-4$ 与 $x-2$ 同阶；$x\\to0$ 时 $1-\\cos x$ 是 $x$ 的 2 阶无穷小。",
            "比较必须在同一变化过程中进行。"
          ],
          "source": "1.5 无穷小量与无穷大量.pdf",
          "pages": "9-10",
          "exampleIds": [
            "e-1-6-01"
          ]
        },
        {
          "id": "c-1-6-02",
          "sectionId": "dut-1-5",
          "kind": "formula",
          "title": "常用等价无穷小（x→0，需要熟记）",
          "brief": "sinx、tanx、arcsinx、arctanx、ln(1+x)、e^x−1 都等价于 x；1−cosx~x²/2；(1+x)^α−1~αx；a^x−1~x ln a。",
          "body": [
            "当 $x\\to0$ 时：$\\sin x\\sim x$，$\\tan x\\sim x$，$\\arcsin x\\sim x$，$\\arctan x\\sim x$，$\\ln(1+x)\\sim x$，$e^x-1\\sim x$，$1-\\cos x\\sim\\frac12x^2$。",
            "含参数形式：$(1+x)^\\alpha-1\\sim\\alpha x$；$a^x-1\\sim x\\ln a$（$a>0,\\ a\\ne1$）；$\\log_a(1+x)\\sim\\frac{x}{\\ln a}$（$a>0,\\ a\\ne1$）。"
          ],
          "formulas": [
            "\\sin x\\sim x,\\ \\tan x\\sim x,\\ \\arcsin x\\sim x,\\ \\arctan x\\sim x,\\ \\ln(1+x)\\sim x,\\ e^x-1\\sim x",
            "1-\\cos x\\sim\\tfrac12x^2,\\quad (1+x)^\\alpha-1\\sim\\alpha x,\\quad a^x-1\\sim x\\ln a\\ (a>0,\\ a\\ne1),\\quad \\log_a(1+x)\\sim\\tfrac{x}{\\ln a}\\ (a>0,\\ a\\ne1)"
          ],
          "figure": {
            "src": "/figures/equiv.svg",
            "caption": "$x\\to0$ 时 $\\sin x$、$\\tan x$ 的图像与直线 $y=x$ 几乎重合，$1-\\cos x$ 的图像与 $\\frac{x^2}{2}$ 几乎重合——等价无穷小的几何直观。"
          },
          "source": "1.5 无穷小量与无穷大量.pdf",
          "pages": "11",
          "exampleIds": [
            "e-1-6-01",
            "e-1-6-05"
          ]
        },
        {
          "id": "c-1-6-03",
          "sectionId": "dut-1-5",
          "kind": "theorem",
          "title": "等价关系的性质与充要条件",
          "brief": "等价满足自反、对称、传递；α~β 的充要条件是 α=β+o(β)，即 β 是 α 的主要部分。",
          "body": [
            "性质 2：自反性 $\\alpha\\sim\\alpha$；对称性：若 $\\alpha\\sim\\beta$ 则 $\\beta\\sim\\alpha$；传递性：若 $\\alpha\\sim\\beta,\\beta\\sim\\gamma$ 则 $\\alpha\\sim\\gamma$。",
            "性质 1：$\\alpha$ 与 $\\beta$ 等价的充分必要条件是 $\\alpha=\\beta+o(\\beta)$。此时称 $\\beta$ 是 $\\alpha$ 的主要部分。",
            "例：$\\sin x=x+o(x)$，$\\tan x=x+o(x)$，$1-\\cos x=\\frac12x^2+o(x^2)$。"
          ],
          "derivation": [
            "必要性：设 $\\alpha\\sim\\beta$，则 $\\lim\\frac{\\alpha-\\beta}{\\beta}=\\lim\\left(\\frac\\alpha\\beta-1\\right)=1-1=0$，因此 $\\alpha-\\beta=o(\\beta)$，于是 $\\alpha=\\beta+o(\\beta)$。",
            "充分性：设 $\\alpha=\\beta+o(\\beta)$，则 $\\lim\\frac\\alpha\\beta=\\lim\\frac{\\beta+o(\\beta)}\\beta=\\lim\\left(1+\\frac{o(\\beta)}\\beta\\right)=1$，因此 $\\alpha\\sim\\beta$。"
          ],
          "tips": [
            "性质 3（$o$ 的运算）：$o(x^n)+o(x^m)=o(x^m)$（$x\\to0$，$n>m>0$，和取低阶）；$o(x^n)\\cdot o(x^m)=o(x^{n+m})$（$x\\to0$，$n,m>0$）。"
          ],
          "exampleIds": [
            "e-1-6-01",
            "e-1-6-02"
          ],
          "source": "1.5 无穷小量与无穷大量.pdf",
          "pages": "12-13"
        },
        {
          "id": "c-1-6-04",
          "sectionId": "dut-1-5",
          "kind": "theorem",
          "title": "等价无穷小代换定理（定理 1.18）",
          "brief": "乘除因子可以换成等价无穷小，极限不变；加减项一般不能直接换。",
          "body": [
            "定理 1.18：设 $x\\to x_0$ 时 $f(x)\\sim f_1(x)$，$g(x)\\sim g_1(x)$，且在 $x_0$ 的去心邻域内 $f_1(x)\\ne0$，$g_1(x)\\ne0$，$\\lim\\frac{f_1(x)}{g_1(x)}$ 存在或为无穷，则 $\\lim\\frac{f(x)}{g(x)}=\\lim\\frac{f_1(x)}{g_1(x)}$。"
          ],
          "formulas": [
            "\\lim\\frac{f(x)}{g(x)}=\\lim\\frac{f_1(x)}{g_1(x)}"
          ],
          "tips": [
            "代换只针对「整个乘除因子」；和差中的项直接代换可能出错（如 $\\tan x-\\sin x$ 不能换成 $x-x=0$）。",
            "被代换的量须在极限点的去心邻域内不等于 0，否则无法做除法。反例：$\\lim_{x\\to0}\\frac{\\sin(x^2\\sin\\frac1x)}{x}$ 不能把 $\\sin(x^2\\sin\\frac1x)$ 换成 $x^2\\sin\\frac1x$，因为后者在 0 的去心邻域内可能为 0。"
          ],
          "exampleIds": [
            "e-1-6-03",
            "e-1-6-04"
          ],
          "derivation": [
            "证：$\\lim\\frac fg=\\lim\\left(\\frac f{f_1}\\cdot\\frac{f_1}{g_1}\\cdot\\frac{g_1}g\\right)=\\lim\\frac f{f_1}\\cdot\\lim\\frac{f_1}{g_1}\\cdot\\lim\\frac{g_1}g=\\lim\\frac{f_1}{g_1}$。"
          ],
          "source": "1.5 无穷小量与无穷大量.pdf",
          "pages": "14-16"
        },
        {
          "id": "c-1-6-05",
          "sectionId": "dut-1-5",
          "kind": "method",
          "title": "等价代换的三条补充规则（课件 p16–18）",
          "brief": "因式代替、和差代替（比值极限≠1）、和差取大——加减场合何时能换、何时不能换。",
          "body": [
            "因式代替规则：若 $f(x)\\sim f_1(x)$，且 $\\varphi(x)$ 极限存在或有界，则 $\\lim f(x)\\varphi(x)=\\lim f_1(x)\\varphi(x)$。例：$\\lim_{x\\to0}\\arcsin x^2\\sin\\frac1x=\\lim_{x\\to0}x^2\\sin\\frac1x=0$。",
            "和差代替规则：若 $f\\sim f_1$，$g\\sim g_1$，且 $\\lim\\frac{f_1}{g_1}$ 存在且不为 1，则 $f(x)-g(x)\\sim f_1(x)-g_1(x)$。例：$\\lim_{x\\to0}\\frac{\\tan 2x-\\sin x}{\\sqrt{1+x}-1}=\\lim_{x\\to0}\\frac{2x-x}{\\frac12x}=2$。",
            "和差取大规则：若 $\\beta=o(\\alpha)$，则 $\\alpha\\pm\\beta\\sim\\alpha$。例：$x\\to0$ 时 $x^2+3x\\sim3x$，故 $\\lim_{x\\to0}\\frac{\\sin x}{x^2+3x}=\\lim_{x\\to0}\\frac{\\sin x}{3x}=\\frac13$。"
          ],
          "formulas": [
            "\\lim\\frac{f_1}{g_1}=A\\ne1 \\implies f-g\\sim f_1-g_1;\\qquad \\beta=o(\\alpha)\\implies \\alpha\\pm\\beta\\sim\\alpha"
          ],
          "tips": [
            "和差代替的条件 $A\\ne1$ 不可少：$\\lim_{x\\to0}\\frac{\\tan x-\\sin x}{x^3}$ 若把 $\\tan x,\\sin x$ 都换成 $x$ 得 0，是错的；正确做法 $\\tan x-\\sin x=\\tan x(1-\\cos x)\\sim x\\cdot\\frac12x^2$，极限为 $\\frac12$。",
            "加减项代换的安全策略：先因式分解化为乘积，或用和差取大规则，或泰勒展开保留足够阶数。"
          ],
          "exampleIds": [
            "e-1-6-06"
          ],
          "source": "1.5 无穷小量与无穷大量.pdf",
          "pages": "16-18"
        },
        {
          "id": "c2-1-08",
          "kind": "definition",
          "title": "无穷大的定义（定义 1.23）与铅直渐近线",
          "brief": "绝对值无限增大的变量（M-δ / M-X 语言）；记号 lim f=∞ 不表示极限存在；lim f=∞ 给出铅直渐近线。",
          "body": [
            "定义 1.23(1)：若 $\\forall M>0$，$\\exists\\delta>0$，使当 $0<|x-x_0|<\\delta$ 时总有 $|f(x)|>M$，则称 $f(x)$ 当 $x\\to x_0$ 时为无穷大量，记作 $\\lim_{x\\to x_0}f(x)=\\infty$。把 $|f(x)|>M$ 改为 $f(x)>M$（或 $f(x)<-M$）则记作 $+\\infty$（或 $-\\infty$）。",
            "定义 1.23(2)：若 $\\forall M>0$，$\\exists X>0$，使当 $|x|>X$ 时总有 $|f(x)|>M$，则称 $f(x)$ 当 $x\\to\\infty$ 时为无穷大量。",
            "无穷大不是很大的数，它描述函数的一种状态，一定要指明极限过程。课件例：$\\ln x$ 是 $x\\to0^+$ 时的负无穷大、$x\\to+\\infty$ 时的正无穷大、$x\\to1$ 时的无穷小；$e^x$ 是 $x\\to+\\infty$ 时的正无穷大、$x\\to-\\infty$ 时的无穷小；$\\frac1x$ 是 $x\\to\\infty$ 时的无穷小、$x\\to0^+$ 时的正无穷大、$x\\to0^-$ 时的负无穷大。",
            "无穷大必无界，但无界未必无穷大：课件反例 $f(x)=x\\cos x$，$f(2n\\pi)=2n\\pi\\to\\infty$ 说明无界，但 $f(\\frac\\pi2+n\\pi)=0$，故 $x\\to\\infty$ 时不是无穷大。",
            "渐近线：若 $\\lim_{x\\to x_0}f(x)=\\infty$，则直线 $x=x_0$ 为曲线 $y=f(x)$ 的铅直渐近线。"
          ],
          "formulas": [
            "\\lim_{x\\to x_0}f(x)=\\infty \\iff \\forall M>0,\\ \\exists\\delta>0,\\ 0<|x-x_0|<\\delta \\Rightarrow |f(x)|>M"
          ],
          "source": "1.5 无穷小量与无穷大量.pdf",
          "pages": "20-24",
          "sectionId": "dut-1-5",
          "exampleIds": [
            "e-1-6-01",
            "e-1-6-07"
          ]
        },
        {
          "id": "c2-1-09",
          "kind": "theorem",
          "title": "无穷小与无穷大的倒数关系（定理 1.19）",
          "brief": "同一过程中无穷大的倒数是无穷小，非零无穷小的倒数是无穷大。",
          "body": [
            "定理 1.19：在自变量同一变化过程中，若 $f(x)$ 为无穷大，则 $\\frac1{f(x)}$ 为无穷小；若 $g(x)$ 为无穷小且 $g(x)\\neq 0$，则 $\\frac1{g(x)}$ 为无穷大。",
            "意义：关于无穷大的讨论可归结为关于无穷小的讨论；例如 $\\lim_{x\\to\\infty}\\frac1x=0$ 与 $\\lim_{x\\to 0^+}\\frac1x=+\\infty$ 互为倒数表述。"
          ],
          "formulas": [
            "\\lim f(x)=\\infty \\implies \\lim \\frac{1}{f(x)}=0",
            "\\lim g(x)=0,\\ g(x)\\neq 0 \\implies \\lim \\frac{1}{g(x)}=\\infty"
          ],
          "derivation": [
            "设 $\\lim_{x\\to x_0}f(x)=\\infty$。$\\forall\\varepsilon>0$，对 $M=\\frac1\\varepsilon$，$\\exists\\delta>0$，当 $0<|x-x_0|<\\delta$ 时 $|f(x)|>\\frac1\\varepsilon$，即 $\\left|\\frac1{f(x)}-0\\right|<\\varepsilon$，故 $\\lim\\frac1{f(x)}=0$。反向同理取 $\\varepsilon=\\frac1M$。"
          ],
          "source": "1.5 无穷小量与无穷大量.pdf",
          "pages": "23",
          "sectionId": "dut-1-5",
          "exampleIds": [
            "e-1-6-01"
          ]
        }
      ],
      "examples": [
        {
          "id": "e-1-6-01",
          "sectionId": "dut-1-5",
          "label": "例 1",
          "problem": "证明：当 $x\\to0$ 时，$(1+x)^{\\frac1n}-1\\sim\\frac xn$。",
          "solution": [
            "利用分子有理化：$\\lim_{x\\to0}\\frac{(1+x)^{\\frac1n}-1}{\\frac xn}=\\lim_{x\\to0}\\frac{(1+x)-1}{\\frac xn\\left[(1+x)^{\\frac{n-1}{n}}+(1+x)^{\\frac{n-2}{n}}+\\cdots+1\\right]}$",
            "$=\\lim_{x\\to0}\\frac{n}{(1+x)^{\\frac{n-1}{n}}+(1+x)^{\\frac{n-2}{n}}+\\cdots+1}=1$。",
            "所以 $(1+x)^{\\frac1n}-1\\sim\\frac xn$（$x\\to0$）。"
          ],
          "source": "3无穷小的比较与利用等价无穷小代换求极限.pdf",
          "pages": "7"
        },
        {
          "id": "e-1-6-02",
          "sectionId": "dut-1-5",
          "label": "例 2",
          "problem": "说明当 $x\\to0$ 时，$x$ 是 $\\sin x$、$\\arctan x$ 的主要部分，$\\frac12x^2$ 是 $1-\\cos x$ 的主要部分。",
          "solution": [
            "由于当 $x\\to0$ 时 $\\sin x\\sim x$，$\\arctan x\\sim x$，$1-\\cos x\\sim\\frac12x^2$。",
            "所以 $\\sin x=x+o(x)$，$\\arctan x=x+o(x)$，$1-\\cos x=\\frac12x^2+o(x^2)$。",
            "因而 $x$ 是 $\\sin x,\\arctan x$ 的主要部分，$\\frac12x^2$ 是 $1-\\cos x$ 的主要部分。"
          ],
          "source": "3无穷小的比较与利用等价无穷小代换求极限.pdf",
          "pages": "9-10"
        },
        {
          "id": "e-1-6-03",
          "sectionId": "dut-1-5",
          "label": "例 3",
          "problem": "求 $\\lim_{x\\to0}\\frac{\\tan 2x}{\\sin 5x}$。",
          "solution": [
            "因为当 $x\\to0$ 时 $\\tan 2x\\sim 2x$，$\\sin 5x\\sim 5x$，所以",
            "$\\lim_{x\\to0}\\frac{\\tan 2x}{\\sin 5x}=\\lim_{x\\to0}\\frac{2x}{5x}=\\frac25$。"
          ],
          "answer": "$\\frac25$。",
          "source": "3无穷小的比较与利用等价无穷小代换求极限.pdf",
          "pages": "11-12"
        },
        {
          "id": "e-1-6-04",
          "sectionId": "dut-1-5",
          "label": "例 4",
          "problem": "求 $\\lim_{x\\to0}\\frac{(1+x^2)^{\\frac13}-1}{\\cos x-1}$。",
          "solution": [
            "因为当 $x\\to0$ 时 $(1+x^2)^{\\frac13}-1\\sim\\frac13x^2$，$\\cos x-1\\sim-\\frac12x^2$，所以",
            "$\\lim_{x\\to0}\\frac{(1+x^2)^{\\frac13}-1}{\\cos x-1}=\\lim_{x\\to0}\\frac{\\frac13x^2}{-\\frac12x^2}=-\\frac23$。"
          ],
          "answer": "$-\\frac23$。",
          "source": "3无穷小的比较与利用等价无穷小代换求极限.pdf",
          "pages": "12"
        },
        {
          "id": "e-1-6-05",
          "sectionId": "dut-1-5",
          "label": "例 5",
          "problem": "求极限：(1) $\\lim_{x\\to0}\\frac{\\sin 3x}{\\arctan 5x}$；(2) $\\lim_{x\\to0}\\frac{\\sqrt{1+2x^2}-1}{1-\\cos x}$；(3) $\\lim_{x\\to0}\\frac{1-\\cos(1-\\cos x)}{(e^{x^2}-1)\\ln(1+x^2)}$。",
          "solution": [
            "(1) $x\\to0$ 时 $\\sin 3x\\sim3x$，$\\arctan 5x\\sim5x$，故原式 $=\\lim_{x\\to0}\\frac{3x}{5x}=\\frac35$。",
            "(2) $\\sqrt{1+2x^2}-1=(1+2x^2)^{\\frac12}-1\\sim\\frac12\\cdot2x^2=x^2$，$1-\\cos x\\sim\\frac12x^2$，故原式 $=\\lim_{x\\to0}\\frac{x^2}{\\frac12x^2}=2$。",
            "(3) $1-\\cos(1-\\cos x)\\sim\\frac12(1-\\cos x)^2\\sim\\frac12\\left(\\frac12x^2\\right)^2=\\frac18x^4$；分母 $(e^{x^2}-1)\\ln(1+x^2)\\sim x^2\\cdot x^2=x^4$，故原式 $=\\frac18$。"
          ],
          "answer": "(1) $\\frac35$；(2) $2$；(3) $\\frac18$。",
          "source": "1.5 无穷小量与无穷大量.pdf",
          "pages": "15（例 1.5.2）"
        },
        {
          "id": "e-1-6-06",
          "sectionId": "dut-1-5",
          "label": "例 6",
          "problem": "求 $\\lim_{x\\to0}\\frac{\\tan x-\\sin x}{x^3}$，并指出 $x\\to0$ 时 $\\tan x-\\sin x$ 是 $x$ 的几阶无穷小。",
          "solution": [
            "不能把 $\\tan x$、$\\sin x$ 分别换成 $x$（和差代替要求比值极限不为 1，这里恰为 1）。",
            "先化乘积：$\\tan x-\\sin x=\\tan x(1-\\cos x)$。",
            "$x\\to0$ 时 $\\tan x\\sim x$，$1-\\cos x\\sim\\frac12x^2$，故 $\\lim_{x\\to0}\\frac{\\tan x(1-\\cos x)}{x^3}=\\lim_{x\\to0}\\frac{x\\cdot\\frac12x^2}{x^3}=\\frac12$。",
            "极限为非零常数 $\\frac12$，故 $\\tan x-\\sin x$ 是 $x$ 的 3 阶无穷小。"
          ],
          "answer": "$\\frac12$；3 阶无穷小。",
          "source": "1.5 无穷小量与无穷大量.pdf",
          "pages": "17、25（练习 3(1)）"
        },
        {
          "id": "e-1-6-07",
          "sectionId": "dut-1-5",
          "label": "例 7",
          "problem": "证明 $\\lim_{x\\to1}\\frac1{x-1}=\\infty$，并指出曲线 $y=\\frac1{x-1}$ 的铅直渐近线。",
          "solution": [
            "任给正数 $M$，要使 $\\left|\\frac1{x-1}\\right|>M$，即 $|x-1|<\\frac1M$。",
            "取 $\\delta=\\frac1M$，则对满足 $0<|x-1|<\\delta$ 的一切 $x$，有 $\\left|\\frac1{x-1}\\right|>M$。",
            "所以 $\\lim_{x\\to1}\\frac1{x-1}=\\infty$，直线 $x=1$ 为曲线 $y=\\frac1{x-1}$ 的铅直渐近线。"
          ],
          "answer": "铅直渐近线 $x=1$。",
          "source": "1.5 无穷小量与无穷大量.pdf",
          "pages": "24（练习 1）"
        }
      ]
    },
    {
      "id": "dut-1-6",
      "chapterId": "dut-ch1",
      "number": "1.6",
      "title": "函数的连续性",
      "intro": "连续与间断、初等函数的连续性、闭区间上连续函数的四大性质；一致连续性为选学内容（定义 1.29、数列判别法与 Cantor 定理）。",
      "sources": [
        "1.6 函数的连续性（1）.pdf",
        "1.6 函数的连续性 (2).pdf",
        "4函数的连续与间断.pdf",
        "5初等函数的连续性.pdf",
        "6闭区间上连续函数的性质.pdf"
      ],
      "cards": [
        {
          "id": "c-1-7-01",
          "sectionId": "dut-1-6",
          "kind": "definition",
          "title": "函数在一点连续（定义 1.24，三个等价形式）",
          "brief": "增量形式：Δx→0 时 Δy→0；极限形式：lim f(x) = f(x₀)；ε-δ 形式。",
          "body": [
            "定义 1.24（增量形式）：设 $y=f(x)$ 在 $x_0$ 的某邻域内有定义，$\\Delta x=x-x_0$ 为自变量增量，$\\Delta y=f(x)-f(x_0)$ 为函数值增量。若 $\\lim_{\\Delta x\\to0}\\Delta y=0$，则称 $f$ 在 $x_0$ 连续。",
            "等价定义（极限形式）：$f$ 在 $x_0$ 连续当且仅当 $\\lim_{x\\to x_0}f(x)=f(x_0)$。",
            "等价定义（ε-δ 语言）：$\\forall\\varepsilon>0$，$\\exists\\delta>0$，当 $|x-x_0|<\\delta$ 时，有 $|f(x)-f(x_0)|<\\varepsilon$。"
          ],
          "formulas": [
            "\\lim_{\\Delta x\\to0}\\Delta y=0 \\iff \\lim_{x\\to x_0}f(x)=f(x_0)"
          ],
          "exampleIds": [
            "e-1-7-01"
          ],
          "source": "1.6 函数的连续性（1）.pdf",
          "pages": "5"
        },
        {
          "id": "c-1-7-02",
          "sectionId": "dut-1-6",
          "kind": "definition",
          "title": "单侧连续与区间连续（定义 1.25、1.26，定理 1.20）",
          "brief": "左极限等于函数值为左连续，右极限等于函数值为右连续；连续 ⇔ 既左连续又右连续。",
          "body": [
            "定义 1.25：若 $\\lim_{x\\to x_0^-}f(x)=f(x_0)$，称左连续；若 $\\lim_{x\\to x_0^+}f(x)=f(x_0)$，称右连续。",
            "定理 1.20：$f$ 在 $x_0$ 连续当且仅当既左连续又右连续。分段函数在分段点处是否连续需讨论左、右连续性。",
            "定义 1.26：$f$ 在 $(a,b)$ 内每点连续，称在 $(a,b)$ 内连续；若在 $(a,b)$ 内连续且在 $a$ 右连续、$b$ 左连续，称在 $[a,b]$ 上连续。连续函数全体记为 $C(a,b)$（或 $C[a,b]$）。"
          ],
          "source": "1.6 函数的连续性（1）.pdf",
          "pages": "7-8",
          "exampleIds": [
            "e-1-9-01",
            "e-1-7-06"
          ]
        },
        {
          "id": "c-1-7-03",
          "sectionId": "dut-1-6",
          "kind": "definition",
          "title": "间断点与连续的三要素（定义 1.27）",
          "brief": "连续要同时满足「有定义、极限存在、极限等于函数值」；缺一条就是间断点。",
          "body": [
            "定义 1.27：若 $f$ 在 $x_0$ 的某去心邻域内有定义，且在 $x_0$ 处不连续，则称 $f$ 在 $x_0$ 处间断。",
            "连续须同时满足：(1) $f$ 在 $x_0$ 有定义；(2) $\\lim_{x\\to x_0}f(x)$ 存在；(3) 极限值等于 $f(x_0)$。三条中有一条不满足即为间断点。"
          ],
          "source": "1.6 函数的连续性（1）.pdf",
          "pages": "10",
          "exampleIds": [
            "e-1-7-03"
          ]
        },
        {
          "id": "c-1-7-04",
          "sectionId": "dut-1-6",
          "kind": "definition",
          "title": "间断点的分类（定义 1.28）",
          "brief": "左右极限都存在 → 第一类（可去 / 跳跃）；至少一个不存在 → 第二类（无穷 / 振荡等）。",
          "body": [
            "第一类：左右极限都存在。其中左右极限相等但不等于函数值（或函数无定义）为可去间断点；左右极限不等为跳跃间断点。",
            "第二类：左右极限至少有一个不存在。其中有一个为 $\\infty$ 称无穷间断点（如 $\\tan x$ 于 $\\frac\\pi2$、$e^{1/x}$ 于 0）；有一个为振荡称振荡间断点（如 $\\sin\\frac1x$ 于 0）。"
          ],
          "tips": [
            "例 1.6.7：区间上的单调函数若有间断点，则一定是第一类间断点（单调函数在间断点处左右极限均存在）。",
            "课件练习：$f$ 在 $x_0$ 连续 $\\Rightarrow |f|$、$f^2$ 在 $x_0$ 连续；反之不成立，反例 $f(x)=1$（$x$ 有理）/$-1$（$x$ 无理）处处间断，但 $|f|$、$f^2$ 处处连续。"
          ],
          "exampleIds": [
            "e-1-7-02",
            "e-1-7-03",
            "e-1-7-04",
            "e-1-7-05",
            "e-1-7-07"
          ],
          "figure": {
            "src": "/figures/discontinuity.svg",
            "caption": "第一类：左右极限都存在（可去、跳跃）；第二类：至少一侧极限不存在（无穷、振荡）。空心点表示该处极限值或无定义，实心点表示函数值。"
          },
          "source": "1.6 函数的连续性（1）.pdf",
          "pages": "10-12"
        },
        {
          "id": "c-1-8-01",
          "sectionId": "dut-1-6",
          "kind": "theorem",
          "title": "连续函数的四则运算（定理 1.21）",
          "brief": "连续函数的和差积商（分母不为零）仍连续；由此三角函数在定义域内连续。",
          "body": [
            "定理 1.21：若 $f,g$ 都在 $x_0$ 连续，则 $c\\cdot f(x)$（$c$ 为常数）、$f(x)\\pm g(x)$、$f(x)g(x)$ 在 $x_0$ 连续；若 $g(x_0)\\ne0$，则 $\\frac{f(x)}{g(x)}$ 在 $x_0$ 连续（分母零点为间断点）。证明利用极限的四则运算法则。",
            "由 $\\sin x,\\cos x$ 在 $\\mathbb{R}$ 上连续，得 $\\tan x=\\frac{\\sin x}{\\cos x}$，$\\cot x$，$\\sec x$，$\\csc x$ 在各自定义域内连续。"
          ],
          "source": "1.6 函数的连续性（1）.pdf",
          "pages": "15",
          "exampleIds": [
            "e-1-7-03"
          ]
        },
        {
          "id": "c-1-8-02",
          "sectionId": "dut-1-6",
          "kind": "theorem",
          "title": "反函数的连续性（定理 1.25）",
          "brief": "区间上单调且连续的函数，其反函数在值域区间上连续；反三角函数与对数函数由此连续。",
          "body": [
            "定理 1.25：设 $f(x)$ 在区间上单调、连续，值域为 $J$，则反函数 $x=f^{-1}(y)$ 在 $J$ 上连续。",
            "证明依托两个引理：引理 1.1——闭区间上连续函数的值域构成一个区间（由介值定理）；引理 1.2——区间上单调且值域为区间的函数必连续（反证：单调函数间断点为第一类，跳跃会造成值域「缺口」，与值域是区间矛盾）。",
            "因此 $\\arcsin x,\\arccos x,\\arctan x,\\mathrm{arccot}\\,x$ 在各自定义域内连续（例 1.6.11）；$y=a^x$ 单调连续，其反函数 $y=\\log_a x$ 在 $(0,+\\infty)$ 内单调连续。"
          ],
          "tips": [
            "引理 1.1 的逆命题不成立：值域是区间推不出函数连续。"
          ],
          "source": "1.6 函数的连续性 (2).pdf",
          "pages": "9-11",
          "exampleIds": [
            "e-1-9-04"
          ]
        },
        {
          "id": "c-1-8-03",
          "sectionId": "dut-1-6",
          "kind": "theorem",
          "title": "复合函数的连续性与极限号交换（定理 1.22）",
          "brief": "内层连续、外层在对应点连续，则复合连续；进而 lim f(φ(x)) = f(lim φ(x))，外层只要求极限点处连续。",
          "body": [
            "定理 1.22：若 $u=g(x)$ 在 $x_0$ 连续，$f(u)$ 在 $u_0=g(x_0)$ 连续，则复合函数 $f(g(x))$ 在 $x_0$ 连续，即 $\\lim_{x\\to x_0}f(g(x))=f\\left(\\lim_{x\\to x_0}g(x)\\right)=f(g(x_0))$。",
            "进一步：若 $\\lim_{x\\to x_0}\\varphi(x)=u_0$（不要求 $\\varphi$ 在 $x_0$ 连续），而 $f$ 在 $u_0$ 连续，则 $\\lim_{x\\to x_0}f(\\varphi(x))=f(\\lim_{x\\to x_0}\\varphi(x))$——极限符号与函数符号可以交换次序。",
            "应用：$x^\\mu=e^{\\mu\\ln x}$（$x>0$）由连续函数复合而成，故幂函数在 $(0,+\\infty)$ 内连续。"
          ],
          "formulas": [
            "\\lim_{x\\to x_0}f(\\varphi(x))=f\\left(\\lim_{x\\to x_0}\\varphi(x)\\right)"
          ],
          "exampleIds": [
            "e-1-8-01",
            "e-1-8-02",
            "e-1-8-03"
          ],
          "source": "1.6 函数的连续性（1）.pdf",
          "pages": "16"
        },
        {
          "id": "c-1-8-04",
          "sectionId": "dut-1-6",
          "kind": "theorem",
          "title": "一切初等函数在其定义区间内连续（定理 1.26）",
          "brief": "基本初等函数在定义域内连续 + 四则运算与复合保持连续 ⇒ 初等函数在定义区间内连续；求极限可直接代入。",
          "body": [
            "幂函数、指数函数、对数函数、三角函数、反三角函数在各自定义域内都连续，即基本初等函数在定义域内连续。",
            "定理 1.26：一切初等函数（基本初等函数经有限次四则运算与复合得到）在其定义区间内连续。所谓定义区间，就是包含在定义域内的区间。"
          ],
          "tips": [
            "「定义区间」而非「定义域」：定义域可能含孤立点，孤立点上谈不上区间连续。课件例：$y=\\sqrt{\\cos x-1}$ 的定义域为 $\\{2n\\pi\\}$，无连续点。",
            "课件例：$y=\\sqrt{1-x^2}$ 的连续区间为 $[-1,1]$（端点单侧连续）；$y=\\ln\\sin x$ 的连续区间为 $(2n\\pi,(2n+1)\\pi)$，$n\\in\\mathbb{Z}$。",
            "初等函数在定义区间内求极限 = 代入求函数值。",
            "课件练习 4：$f,g$ 连续 $\\Rightarrow \\max\\{f,g\\}=\\frac{|f-g|+f+g}2$、$\\min\\{f,g\\}=\\frac{f+g-|f-g|}2$ 也连续。"
          ],
          "source": "1.6 函数的连续性（1）.pdf",
          "pages": "17-18",
          "exampleIds": [
            "e-1-7-03"
          ]
        },
        {
          "id": "c-1-9-01",
          "sectionId": "dut-1-6",
          "kind": "theorem",
          "title": "有界性定理与最值定理（定理 1.27、1.28）",
          "brief": "闭区间上的连续函数一定有界（定理 1.27），且一定取得最大值与最小值（定理 1.28）。",
          "body": [
            "定理 1.27（有界性定理）：设 $f\\in C[a,b]$，则 $\\exists M>0$，对一切 $x\\in[a,b]$ 有 $|f(x)|\\le M$。",
            "定理 1.28（最大值最小值定理）：设 $f\\in C[a,b]$，则 $\\exists\\xi,\\eta\\in[a,b]$，使 $f(\\xi)=\\min_{a\\le x\\le b}f(x)\\le f(x)\\le f(\\eta)=\\max_{a\\le x\\le b}f(x)$。",
            "两个条件缺一不可：开区间上连续函数可以无界（如 $\\frac1x$ 于 $(0,1)$）；$y=x$ 在 $(0,1)$ 上无最大最小值；闭区间内有间断点时结论也可能不成立。"
          ],
          "formulas": [
            "f(\\xi)=\\min_{x\\in[a,b]}f(x),\\qquad f(\\eta)=\\max_{x\\in[a,b]}f(x)"
          ],
          "derivation": [
            "有界性（反证）：若无界，则 $\\forall n$，$\\exists x_n\\in[a,b]$ 使 $|f(x_n)|>n$。由致密性定理，$\\{x_n\\}$ 有收敛子列 $x_{n_k}\\to\\xi\\in[a,b]$；一方面 $|f(x_{n_k})|\\to\\infty$，另一方面由连续性与海涅定理 $f(x_{n_k})\\to f(\\xi)$，矛盾。",
            "最大值存在性：由有界性与确界存在定理，$M=\\sup\\{f(x)\\}$ 存在；取 $x_n$ 使 $M-\\frac1n\\le f(x_n)\\le M$，则 $f(x_n)\\to M$；致密性取子列 $x_{n_k}\\to\\eta$，由连续性 $f(\\eta)=M$——上确界取到即为最大值。"
          ],
          "exampleIds": [
            "e-1-9-01",
            "e-1-9-02"
          ],
          "source": "1.6 函数的连续性 (2).pdf",
          "pages": "12-14"
        },
        {
          "id": "c-1-9-02",
          "sectionId": "dut-1-6",
          "kind": "theorem",
          "title": "零点存在定理（定理 1.23）",
          "brief": "闭区间上连续且两端异号，则区间内部至少有一个零点——方程实根存在性的标准工具。",
          "body": [
            "定理 1.23：设 $f\\in C[a,b]$，$f(a)f(b)<0$，则 $\\exists\\xi\\in(a,b)$，使 $f(\\xi)=0$。"
          ],
          "derivation": [
            "课件证明（二分法）：不妨设 $f(a)<0<f(b)$。取中点 $x_1=\\frac{a+b}2$，若 $f(x_1)=0$ 即得；否则按 $f(x_1)$ 的符号保留端点异号的半区间 $[a_1,b_1]$，如此继续。",
            "若有限步取到零点则得证；否则得闭区间套 $[a_n,b_n]$：嵌套、长度趋于 0、$f(a_n)<0<f(b_n)$。由闭区间套定理存在唯一 $\\xi$ 为公共点。",
            "由连续性与海涅定理，$f(a_n)\\to f(\\xi)$、$f(b_n)\\to f(\\xi)$；由数列极限保号性得 $f(\\xi)\\le0$ 且 $f(\\xi)\\ge0$，故 $f(\\xi)=0$。"
          ],
          "tips": [
            "二分法还可求近似根：课件练习 6 对 $x^3-4x^2+1=0$，$f(0)=1>0$，$f(1)=-2<0$，$f(\\frac12)=\\frac18>0$，$f(\\frac34)<0$，根在 $(\\frac12,\\frac34)$ 内，逐步缩小区间。"
          ],
          "exampleIds": [
            "e-1-9-03",
            "e-1-9-05",
            "e-1-9-06"
          ],
          "source": "1.6 函数的连续性 (2).pdf",
          "pages": "3-4、6-7"
        },
        {
          "id": "c-1-9-03",
          "sectionId": "dut-1-6",
          "kind": "theorem",
          "title": "介值定理（定理 1.24）",
          "brief": "闭区间上连续函数能取到两端函数值之间的任何值；几何上连续曲线与水平线 y=μ 至少一个交点。",
          "body": [
            "定理 1.24：设 $f\\in C[a,b]$ 且 $f(a)\\ne f(b)$，则对介于 $f(a)$ 与 $f(b)$ 之间的任一实数 $C$，$\\exists\\xi\\in(a,b)$，使 $f(\\xi)=C$。"
          ],
          "derivation": [
            "证明：作辅助函数 $F(x)=f(x)-C$，则 $F\\in C[a,b]$，且 $F(a)F(b)=[f(a)-C][f(b)-C]<0$。",
            "由零点存在定理，$\\exists\\xi\\in(a,b)$ 使 $F(\\xi)=0$，即 $f(\\xi)=C$。"
          ],
          "tips": [
            "取 $C=0$ 即得零点存在定理，故零点存在定理与介值定理等价。"
          ],
          "source": "1.6 函数的连续性 (2).pdf",
          "pages": "5",
          "exampleIds": [
            "e-1-9-04"
          ]
        },
        {
          "id": "c-1-9-04",
          "sectionId": "dut-1-6",
          "kind": "corollary",
          "title": "介值定理的推论",
          "brief": "闭区间上连续函数必取到最大值与最小值之间的一切值。",
          "body": [
            "推论：闭区间上的连续函数必能取到它的最大值与最小值之间的一切值。"
          ],
          "exampleIds": [
            "e-1-9-04"
          ],
          "source": "1.6 函数的连续性 (2).pdf",
          "pages": "14-15"
        },
        {
          "id": "c-1-9-05",
          "sectionId": "dut-1-6",
          "kind": "definition",
          "title": "一致连续（定义 1.29，选学*）",
          "brief": "δ 只依赖 ε、不依赖点的位置，对整个区间一致成立；与区间有关，同一函数换区间可能不再一致连续。",
          "body": [
            "定义 1.29：设 $f$ 在区间 $I$ 上有定义。若 $\\forall\\varepsilon>0$，$\\exists\\delta(\\varepsilon)>0$，使 $\\forall x,y\\in I$，只要 $|x-y|<\\delta$，就有 $|f(x)-f(y)|<\\varepsilon$，则称 $f$ 在 $I$ 上一致连续。",
            "与普通连续的区别：普通连续中 $\\delta$ 依赖 $x_0$ 与 $\\varepsilon$，一般 $\\inf_{x_0\\in I}\\delta(x_0,\\varepsilon)=0$，找不到公共的 $\\delta$；一致连续把量词次序改为「先 $\\forall\\varepsilon$、$\\exists\\delta$，再 $\\forall x,y$」。",
            "一致连续性与区间有关：$f(x)=x^2$ 在任意有界区间上一致连续（$|x^2-y^2|\\le2\\max\\{|a|,|b|\\}|x-y|$），但在 $(-\\infty,+\\infty)$ 上非一致连续。"
          ],
          "formulas": [
            "\\forall\\varepsilon>0,\\ \\exists\\delta>0,\\ \\forall x,y\\in I:\\ |x-y|<\\delta \\Rightarrow |f(x)-f(y)|<\\varepsilon"
          ],
          "exampleIds": [
            "e-1-9-07"
          ],
          "source": "1.6 函数的连续性 (2).pdf",
          "pages": "18-20、24"
        },
        {
          "id": "c-1-9-06",
          "sectionId": "dut-1-6",
          "kind": "theorem",
          "title": "一致连续判别法与 Cantor 定理（定理 1.29、1.30，选学*）",
          "brief": "数列判别法：xₙ−yₙ→0 必有 f(xₙ)−f(yₙ)→0；Cantor 定理：闭区间上连续必一致连续。",
          "body": [
            "定理 1.29（充要条件）：$f$ 在区间 $I$ 上一致连续 $\\iff$ 对任意两个数列 $\\{x_n\\},\\{y_n\\}\\subseteq I$，当 $\\lim_{n\\to\\infty}(x_n-y_n)=0$ 时，均有 $\\lim_{n\\to\\infty}[f(x_n)-f(y_n)]=0$。",
            "定理 1.30（Cantor 定理）：若 $f$ 在 $[a,b]$ 上连续，则 $f$ 在 $[a,b]$ 上一致连续。证明用反证法 + 致密性定理 + 归结原则。",
            "例 1.6.15：$f\\in C[a,+\\infty)$ 且 $\\lim_{x\\to+\\infty}f(x)$ 存在，则 $f$ 在 $[a,+\\infty)$ 上一致连续（远端用 Cauchy 收敛原理，近端用 Cantor 定理，分段拼接）。"
          ],
          "formulas": [
            "f\\ \\text{在}\\ [a,b]\\ \\text{连续} \\implies f\\ \\text{在}\\ [a,b]\\ \\text{一致连续}"
          ],
          "tips": [
            "证「非一致连续」的标准做法：构造 $x_n-y_n\\to0$ 但 $f(x_n)-f(y_n)\\not\\to0$。如 $\\frac1x$ 于 $(0,+\\infty)$：$x_n=\\frac1n$，$y_n=\\frac2n$，差 $\\frac n2\\to\\infty$。"
          ],
          "exampleIds": [
            "e-1-9-08"
          ],
          "source": "1.6 函数的连续性 (2).pdf",
          "pages": "21-26"
        }
      ],
      "examples": [
        {
          "id": "e-1-7-01",
          "sectionId": "dut-1-6",
          "label": "例 1",
          "problem": "证明函数 $y=\\sin x$ 在 $(-\\infty,+\\infty)$ 内处处连续。",
          "solution": [
            "任取 $x_0\\in(-\\infty,+\\infty)$，因为 $|\\Delta y|=|\\sin(x_0+\\Delta x)-\\sin x_0|=\\left|2\\cos\\left(x_0+\\frac{\\Delta x}2\\right)\\sin\\frac{\\Delta x}2\\right|\\le2\\frac{|\\Delta x|}2=|\\Delta x|$。",
            "因此当 $\\Delta x\\to0$ 时有 $\\Delta y\\to0$，从而 $\\lim_{\\Delta x\\to0}\\Delta y=0$，即 $y=\\sin x$ 在 $x_0$ 处连续。",
            "由 $x_0$ 的任意性，$y=\\sin x$ 在 $(-\\infty,+\\infty)$ 内处处连续。"
          ],
          "source": "4函数的连续与间断.pdf",
          "pages": "4-5"
        },
        {
          "id": "e-1-7-02",
          "sectionId": "dut-1-6",
          "label": "例 2",
          "problem": "讨论函数 $f(x)=\\frac1{x^2}$ 的间断点。",
          "solution": [
            "因为函数在 $x=0$ 处没有定义，且 $\\lim_{x\\to0}\\frac1{x^2}=+\\infty$。",
            "故称 $x=0$ 是 $f(x)=\\frac1{x^2}$ 的无穷间断点，它属于第二类间断点。"
          ],
          "source": "4函数的连续与间断.pdf",
          "pages": "9"
        },
        {
          "id": "e-1-7-03",
          "sectionId": "dut-1-6",
          "label": "例 3",
          "problem": "讨论函数 $f(x)=\\begin{cases}x+1, & x\\le-1\\\\ x^2, & x>-1\\end{cases}$ 的间断点。",
          "solution": [
            "函数在 $x=-1$ 处有定义，但在该点的左、右极限分别为 $\\lim_{x\\to-1^-}f(x)=\\lim_{x\\to-1^-}(x+1)=0$，$\\lim_{x\\to-1^+}f(x)=\\lim_{x\\to-1^+}x^2=1$。",
            "可见 $\\lim_{x\\to-1}f(x)$ 不存在，因此 $x=-1$ 是函数的第一类间断点，称它为跳跃间断点。"
          ],
          "source": "4函数的连续与间断.pdf",
          "pages": "10"
        },
        {
          "id": "e-1-7-04",
          "sectionId": "dut-1-6",
          "label": "例 4",
          "problem": "讨论函数 $f(x)=\\sin\\frac1x$ 的间断点。",
          "solution": [
            "因为函数在 $x=0$ 处无定义，当 $x\\to0$ 时函数值在 $-1$ 与 $+1$ 之间无限次地振荡，极限 $\\lim_{x\\to0}\\sin\\frac1x$ 不存在。",
            "称这样的间断点为振荡间断点，它属于第二类间断点。"
          ],
          "source": "4函数的连续与间断.pdf",
          "pages": "11"
        },
        {
          "id": "e-1-7-05",
          "sectionId": "dut-1-6",
          "label": "例 5",
          "problem": "讨论函数 $f(x)=\\begin{cases}\\frac{\\sin x}x, & x\\ne0\\\\ 2, & x=0\\end{cases}$ 和 $g(x)=\\frac{\\sin x}x$ 的间断点。",
          "solution": [
            "因为 $\\lim_{x\\to0}f(x)=\\lim_{x\\to0}\\frac{\\sin x}x=1\\ne2=f(0)$。",
            "而 $g(x)$ 在 $x=0$ 处无定义，但是极限 $\\lim_{x\\to0}g(x)=\\lim_{x\\to0}\\frac{\\sin x}x=1$。",
            "这样极限存在的间断点称为可去间断点，它属于第一类间断点。（补充定义 $f(0)=1$ 即「去掉」间断。）"
          ],
          "source": "4函数的连续与间断.pdf",
          "pages": "12"
        },
        {
          "id": "e-1-8-01",
          "sectionId": "dut-1-6",
          "label": "例 6",
          "problem": "求 $\\lim_{x\\to0}\\frac{\\log_a(1+x)}x$（$a>0,a\\ne1$）。",
          "solution": [
            "函数 $\\frac{\\log_a(1+x)}x=\\log_a(1+x)^{\\frac1x}$ 在 $x=0$ 处无定义，但 $\\lim_{x\\to0}(1+x)^{\\frac1x}=e$。",
            "令 $u=(1+x)^{\\frac1x}$，而 $\\log_a u$ 在 $u=e$ 处连续，于是 $\\lim_{x\\to0}\\frac{\\log_a(1+x)}x=\\lim_{u\\to e}\\log_a u=\\frac1{\\ln a}$。",
            "特别地，当 $a=e$ 时，$\\lim_{x\\to0}\\frac{\\ln(1+x)}x=1$。"
          ],
          "answer": "$\\frac1{\\ln a}$；$a=e$ 时为 1。",
          "source": "5初等函数的连续性.pdf",
          "pages": "9-10"
        },
        {
          "id": "e-1-8-02",
          "sectionId": "dut-1-6",
          "label": "例 7",
          "problem": "证明 $\\lim_{x\\to0}\\frac{a^x-1}x=\\ln a$（$a>0,a\\ne1$）。",
          "solution": [
            "令 $t=a^x-1$，则 $x=\\log_a(1+t)$，由例 1 可得",
            "$\\lim_{x\\to0}\\frac{a^x-1}x=\\lim_{t\\to0}\\frac{t}{\\log_a(1+t)}=\\ln a$。",
            "特别地，当 $a=e$ 时，$\\lim_{x\\to0}\\frac{e^x-1}x=1$。由例 1、例 2：当 $x\\to0$ 时 $\\ln(1+x)\\sim x$，$e^x-1\\sim x$。"
          ],
          "source": "5初等函数的连续性.pdf",
          "pages": "10-11"
        },
        {
          "id": "e-1-8-03",
          "sectionId": "dut-1-6",
          "label": "例 8",
          "problem": "求 $\\lim_{x\\to0}\\frac{(1+x)^a-1}x$（$a\\ne0$）。",
          "solution": [
            "令 $(1+x)^a-1=u$，当 $x\\to0$ 时 $u\\to0$；再由 $(1+x)^a=1+u$ 得 $a\\ln(1+x)=\\ln(1+u)$。",
            "注意到 $x\\to0$ 时 $x\\sim\\ln(1+x)$，$u\\to0$ 时 $u\\sim\\ln(1+u)$。",
            "$\\lim_{x\\to0}\\frac{(1+x)^a-1}x=\\lim_{x\\to0}\\frac{(1+x)^a-1}{\\ln(1+x)}\\cdot\\frac{\\ln(1+x)}x=\\lim_{u\\to0}\\frac{u}{\\frac1a\\ln(1+u)}=a$。",
            "由本例可得，当 $x\\to0$ 时 $(1+x)^a-1\\sim ax$。"
          ],
          "answer": "$a$。",
          "source": "5初等函数的连续性.pdf",
          "pages": "12-13"
        },
        {
          "id": "e-1-9-01",
          "sectionId": "dut-1-6",
          "label": "例 9",
          "problem": "说明 $f(x)=\\frac1x$ 在 $(0,1)$ 上连续，但无界且取不到最大值与最小值。",
          "solution": [
            "$f(x)=\\frac1x$ 在 $(0,1)$ 上连续，但此函数在 $(0,1)$ 内是无界的，并且取不到最大值与最小值。",
            "说明「闭区间」条件不可去掉：区间不闭时最值定理失效。"
          ],
          "source": "6闭区间上连续函数的性质.pdf",
          "pages": "5"
        },
        {
          "id": "e-1-9-02",
          "sectionId": "dut-1-6",
          "label": "例 10",
          "problem": "说明 $f(x)=\\begin{cases}x+1, & -1\\le x<0\\\\ 0, & x=0\\\\ x-1, & 0<x\\le1\\end{cases}$ 在 $[-1,1]$ 上既取不到最大值也取不到最小值。",
          "solution": [
            "此函数在 $[-1,1]$ 上有间断点 $x=0$，它在 $[-1,1]$ 上既取不到最大值，也取不到最小值。",
            "说明「连续」条件不可去掉：上确界 1 与下确界 −1 都取不到。"
          ],
          "source": "6闭区间上连续函数的性质.pdf",
          "pages": "6"
        },
        {
          "id": "e-1-9-03",
          "sectionId": "dut-1-6",
          "label": "例 11",
          "problem": "证明方程 $e^x=3x$ 在 $(0,1)$ 内至少有一个实根。",
          "solution": [
            "设 $f(x)=e^x-3x$，则 $f(x)$ 在 $[0,1]$ 上连续，且 $f(0)=1>0$，$f(1)=e-3<0$。",
            "由零点定理知，在 $(0,1)$ 内至少存在一点 $\\xi$，使得 $f(\\xi)=e^\\xi-3\\xi=0$，即 $e^\\xi=3\\xi$，$\\xi$ 就是所给方程的根。"
          ],
          "source": "6闭区间上连续函数的性质.pdf",
          "pages": "7-8"
        },
        {
          "id": "e-1-9-04",
          "sectionId": "dut-1-6",
          "label": "例 12",
          "problem": "设不恒为常数的函数 $f(x)$ 在 $(a,b)$ 内连续，且 $a<x_1<x_2<\\cdots<x_n<b$，证明在 $(a,b)$ 内至少有一点 $\\xi$，使得 $f(\\xi)=\\frac{f(x_1)+f(x_2)+\\cdots+f(x_n)}n$。",
          "solution": [
            "因为 $f(x)$ 在闭区间 $[x_1,x_n]$ 上连续，由最大值与最小值定理知 $f$ 在 $[x_1,x_n]$ 上有最大值 $M$ 与最小值 $m$，使 $m\\le f(x_i)\\le M$（$i=1,2,\\dots,n$）。",
            "从而 $m=\\frac{nm}n\\le\\frac{f(x_1)+\\cdots+f(x_n)}n\\le\\frac{nM}n=M$。",
            "由介值定理的推论知，在 $[x_1,x_n]$ 上至少有一点 $\\xi$ 使 $f(\\xi)=\\frac{f(x_1)+\\cdots+f(x_n)}n$，其中 $\\xi\\in[x_1,x_n]\\subset(a,b)$。"
          ],
          "source": "6闭区间上连续函数的性质.pdf",
          "pages": "11-12"
        },
        {
          "id": "e-1-7-06",
          "sectionId": "dut-1-6",
          "label": "例 13",
          "problem": "（课件例 1.6.3）讨论函数 $f(x)=\\begin{cases}\\dfrac{\\sin x}x,&x>0,\\\\1,&x=0,\\\\(1+x)^{1/x},&x<0\\end{cases}$ 在 $x=0$ 处的左、右连续性。",
          "solution": [
            "右极限：$\\lim_{x\\to0^+}\\dfrac{\\sin x}x=1=f(0)$，故 $f$ 在 $x=0$ 处右连续。",
            "左极限：$\\lim_{x\\to0^-}(1+x)^{1/x}=e\\ne1=f(0)$，故 $f$ 在 $x=0$ 处不左连续。",
            "结论：$f$ 在 $x=0$ 处右连续而非左连续，从而 $x=0$ 是跳跃间断点；在 $x\\ne0$ 的各点处 $f$ 均连续。分段函数在分段点处必须分别讨论左、右连续性。"
          ],
          "source": "1.6 函数的连续性（1）.pdf",
          "pages": "7（例 1.6.3）"
        },
        {
          "id": "e-1-7-07",
          "sectionId": "dut-1-6",
          "label": "例 14",
          "problem": "（课件例 1.6.6、例 1.6.8）判断 $x=0$ 分别是函数 $f(x)=\\arctan\\dfrac1x$ 与 $g(x)=e^{1/x}$ 的哪类间断点。",
          "solution": [
            "对 $f(x)=\\arctan\\frac1x$：$\\lim_{x\\to0^-}\\arctan\\frac1x=-\\frac\\pi2$，$\\lim_{x\\to0^+}\\arctan\\frac1x=\\frac\\pi2$。左右极限都存在但不相等，故 $x=0$ 是第一类跳跃间断点。",
            "对 $g(x)=e^{1/x}$：$\\lim_{x\\to0^+}e^{1/x}=+\\infty$，$\\lim_{x\\to0^-}e^{1/x}=0$。右极限不存在（为无穷），故 $x=0$ 是第二类无穷间断点。"
          ],
          "source": "1.6 函数的连续性（1）.pdf",
          "pages": "12（例 1.6.6、例 1.6.8）"
        },
        {
          "id": "e-1-9-05",
          "sectionId": "dut-1-6",
          "label": "例 15",
          "problem": "（课件例 1.6.9）设 $m$ 为正奇数，$a_1,a_2,\\dots,a_m$ 为实数，证明多项式 $f(x)=x^m+a_1x^{m-1}+\\cdots+a_{m-1}x+a_m$ 至少有一个零点。",
          "solution": [
            "由 $f(x)=x^m\\left(1+\\dfrac{a_1}x+\\cdots+\\dfrac{a_m}{x^m}\\right)$，括号内当 $x\\to\\pm\\infty$ 时趋于 1，而 $m$ 为奇数，故 $\\lim_{x\\to-\\infty}f(x)=-\\infty$，$\\lim_{x\\to+\\infty}f(x)=+\\infty$。",
            "于是 $\\exists M>0$，使 $f(-M)<0$，$f(M)>0$。",
            "多项式在 $[-M,M]$ 上连续，由零点存在定理，$\\exists\\xi\\in(-M,M)$ 使 $f(\\xi)=0$，即奇数次实系数多项式至少有一个实零点。"
          ],
          "source": "1.6 函数的连续性 (2).pdf",
          "pages": "6（例 1.6.9）"
        },
        {
          "id": "e-1-9-06",
          "sectionId": "dut-1-6",
          "label": "例 16",
          "problem": "（课件例 1.6.10，不动点定理）设 $f\\in C[a,b]$，值域 $R(f)\\subseteq[a,b]$，证明存在 $\\xi\\in[a,b]$，使 $f(\\xi)=\\xi$。",
          "solution": [
            "令辅助函数 $F(x)=f(x)-x$，则 $F\\in C[a,b]$。",
            "由 $R(f)\\subseteq[a,b]$ 知 $a\\le f(a)$ 且 $f(b)\\le b$，故 $F(a)=f(a)-a\\ge0$，$F(b)=f(b)-b\\le0$，从而 $F(a)F(b)\\le0$。",
            "若 $F(a)=0$ 或 $F(b)=0$，端点即为不动点；否则 $F(a)F(b)<0$，由零点存在定理 $\\exists\\xi\\in(a,b)$ 使 $F(\\xi)=0$，即 $f(\\xi)=\\xi$。"
          ],
          "source": "1.6 函数的连续性 (2).pdf",
          "pages": "6（例 1.6.10）"
        },
        {
          "id": "e-1-9-07",
          "sectionId": "dut-1-6",
          "label": "例 17",
          "problem": "（选学*）证明 $f(x)=\\cos x$ 在 $(-\\infty,+\\infty)$ 上一致连续；证明 $g(x)=\\dfrac1x$ 在 $(0,+\\infty)$ 上非一致连续。",
          "solution": [
            "对 $\\cos x$：由和差化积，$|\\cos x-\\cos y|=2\\left|\\sin\\frac{x+y}2\\sin\\frac{x-y}2\\right|\\le2\\left|\\sin\\frac{x-y}2\\right|\\le|x-y|$。故 $\\forall\\varepsilon>0$，取 $\\delta=\\varepsilon$，只要 $|x-y|<\\delta$ 就有 $|\\cos x-\\cos y|<\\varepsilon$，一致连续。",
            "对 $\\frac1x$：取 $x_n=\\frac1n$，$y_n=\\frac2n$，则 $\\lim_{n\\to\\infty}(x_n-y_n)=0$，但 $|g(x_n)-g(y_n)|=\\left|n-\\frac n2\\right|=\\frac n2\\to\\infty\\ne0$。由定理 1.29，$\\frac1x$ 在 $(0,+\\infty)$ 上非一致连续。"
          ],
          "source": "1.6 函数的连续性 (2).pdf",
          "pages": "20、23"
        },
        {
          "id": "e-1-9-08",
          "sectionId": "dut-1-6",
          "label": "例 18",
          "problem": "（课件例 1.6.14，选学*）证明 $f(x)=\\sin\\dfrac1x$ 在 $(0,1)$ 上非一致连续；并证明 $x^2$ 在 $(-\\infty,+\\infty)$ 上非一致连续。",
          "solution": [
            "对 $\\sin\\frac1x$：取 $x_n=\\dfrac1{2n\\pi+\\frac\\pi2}$，$y_n=\\dfrac1{2n\\pi}$，则 $x_n,y_n\\in(0,1)$ 且 $\\lim_{n\\to\\infty}(x_n-y_n)=0$，但 $|f(x_n)-f(y_n)|=|1-0|=1\\not\\to0$，故非一致连续。",
            "对 $x^2$：取 $x_n=n+\\frac1n$，$y_n=n$，则 $x_n-y_n=\\frac1n\\to0$，但 $|x_n^2-y_n^2|=2+\\frac1{n^2}\\to2\\ne0$，故在 $(-\\infty,+\\infty)$ 上非一致连续（在任意有界区间上则一致连续）。"
          ],
          "source": "1.6 函数的连续性 (2).pdf",
          "pages": "23-24"
        }
      ]
    }
  ]
}

// 1.1 入门小节一次性呈现 16 张卡片：按「先具体（区间/邻域/函数定义与代入/性质/初等函数），
// 后抽象（集合/映射/确界）」重排，降低入门认知负荷。仅调整呈现顺序，不改动卡片内容。
const ORDER_1_1 = [
  'c-1-1-05', 'c2-1-03', 'c-1-1-04', 'c-1-1-09', 'c-1-1-07',
  'c-1-1-10', 'c-1-1-11', 'c-1-1-12', 'c-1-1-13', 'c-1-1-06', 'c-1-1-08',
  'c2-1-01', 'c2-1-02', 'c-1-1-01', 'c-1-1-02', 'c-1-1-03',
]
{
  const sec = ch1.sections.find((s) => s.id === 'dut-1-1')
  if (sec) {
    const rank = (id: string) => {
      const i = ORDER_1_1.indexOf(id)
      return i === -1 ? ORDER_1_1.length : i
    }
    sec.cards = [...sec.cards].sort((a, b) => rank(a.id) - rank(b.id))
  }
}
