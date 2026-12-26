import type { CourseChapter } from '../types'

export const ch9: CourseChapter = {
  "id": "pk-ch9",
  "number": 9,
  "title": "常微分方程",
  "subtitle": "从物理模型引入常微分方程的基本概念与初值问题，系统介绍初等积分法（变量分离、可化变量分离的换元、一阶线性与伯努利方程、全微分方程与积分因子、可降阶的二阶方程），再讨论解的存在唯一性定理、高阶线性方程通解的结构、常系数线性方程的解法以及微分方程组",
  "sections": [
    {
      "id": "pk-9-1",
      "chapterId": "pk-ch9",
      "number": "9.1",
      "title": "基本概念",
      "intro": "常微分方程是包含自变量、未知一元函数及其各阶导数的方程，它几乎与微积分同时诞生，是力学与物理问题的重要数学模型。本节从牛顿第二定律与镭衰变两个模型引入 $n$ 阶常微分方程、解与积分曲线的概念，讨论函数组的线性相关性，给出通解、特解与独立任意常数（雅可比行列式）的严格定义，说明通解未必包含一切解（奇解）并介绍通积分，最后定义初值问题（柯西问题）及其化为线性方程组的求解方法，并补充线性 ODE 的分类与解的几何意义。",
      "sources": [
        "chap9-1-and-chap9-2-part1.pdf"
      ],
      "cards": [
        {
          "id": "pc-9-1-01",
          "sectionId": "pk-9-1",
          "kind": "definition",
          "title": "常微分方程的来源：两个物理模型与 ODE / PDE 之别",
          "brief": "常微分方程（ODE）理论几乎与微积分同时产生，是数学联系实际的重要分支。很多问题中不能直接确定未知函数的表达式，却能列出自变量、未知函数及其导数满足的方程：牛顿第二定律给出 $m\\dfrac{d^2s}{dt^2}=F$（二阶），镭衰变给出 $\\dfrac{dR}{dt}=-aR$（一阶）。含偏导数的方程则是偏微分方程（PDE）。",
          "body": [
            "在自然科学及工程技术中，很多问题的数学模型是常微分方程，它是研究科学技术问题、特别是许多力学和物理问题的重要工具。本章介绍常微分方程的基本概念与基本求解方法。",
            "建模特点：往往并不能直接确定未知函数对自变量的依赖关系，但可以列出关于自变量、未知函数及未知函数的导函数之间满足的方程式。",
            "例 1.1：质量为 $m$ 的物体在常力 $F$ 作用下沿力所在方向作直线运动，位置 $s(t)$ 是未知函数，加速度 $a(t)=\\dfrac{d^2s}{dt^2}$，由牛顿第二定律得 $m\\dfrac{d^2s}{dt^2}=F$（(9.1)），是二阶常微分方程。",
            "例 1.2：镭的衰变率与镭的现存量成正比，时刻 $t$ 镭的质量 $R(t)$ 满足 $\\dfrac{dR}{dt}=-aR(t)$（(9.2)，$a>0$ 为常数），是一阶常微分方程。",
            "注意：牛顿第二定律、衰变规律都是不依赖于时间的物理事实，对任何时刻 $t$ 都成立，因此方程隐式地表明对某个时间段 $t\\in(a,b)$ 都成立，这个时间段就是未知函数的定义域。微分方程是一系列依赖于时刻 $t$ 的方程成立的统一表达。",
            "ODE 与 PDE 对比：自变量个数（只有一个，如时间 $t$；至少两个，如空间 $x$ 与时间 $t$）；导数类型（常导数 $\\dfrac{dy}{dt}$；偏导数 $\\dfrac{\\partial u}{\\partial x}$）；函数形式（一元函数 $y(t)$；多元函数 $u(x,t)$）；举例（$\\dfrac{dy}{dt}=-ky$；$\\dfrac{\\partial u}{\\partial t}=\\dfrac{\\partial^2u}{\\partial x^2}$）。拉普拉斯方程 $\\dfrac{\\partial^2u}{\\partial x^2}+\\dfrac{\\partial^2u}{\\partial y^2}+\\dfrac{\\partial^2u}{\\partial z^2}=0$ 是偏微分方程。",
            "ODE 适用于单个变量变化引起的系统演化（如摆钟随时间的运动）；PDE 适用于多维度（空间＋时间）变化（如热量在金属棒中随时间和位置的变化）。"
          ],
          "formulas": [
            "m\\frac{d^2s}{dt^2}=F",
            "\\frac{dR}{dt}=-aR(t)\\quad(a>0)",
            "\\frac{\\partial^2 u}{\\partial x^2}+\\frac{\\partial^2 u}{\\partial y^2}+\\frac{\\partial^2 u}{\\partial z^2}=0"
          ],
          "exampleIds": [
            "pe-9-1-01",
            "pe-9-1-02"
          ],
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 3–4 页"
        },
        {
          "id": "pc-9-1-02",
          "sectionId": "pk-9-1",
          "kind": "definition",
          "title": "定义 1.1：$n$ 阶常微分方程、解与积分曲线",
          "brief": "关于自变量 $x$、未知一元函数 $y=y(x)$ 及其任意阶导数 $y^{(j)}$（$0<j\\le n$，最高阶数为 $n$）的方程 $F(x,y,y',\\cdots,y^{(n)})=0$（(9.3)）称为 $n$ 阶常微分方程。若 $y=y(x)$ 在 $(a,b)$ 上有 $n$ 阶导数且代入后成为关于 $x$ 的恒等式，则称它是方程在 $(a,b)$ 上的一个解；解的图像称为积分曲线。",
          "body": [
            "解的严格含义：$F(x,y(x),y'(x),\\cdots,y^{(n)}(x))\\equiv 0$ 对一切 $x\\in(a,b)$ 成立。",
            "积分曲线名称的由来：求解的过程本质上是通过积分得到的。",
            "一个常微分方程可以有无穷多个解：例如 $y''+y=0$（(9.4)）有解 $\\sin x$、$\\cos x$，以及 $C_1\\sin x+C_2\\cos x$（$C_1,C_2$ 为任意常数）。",
            "验证一个函数是否为解：直接求导代入方程，检查是否成为恒等式（见例 1.3 与例 1.10）。"
          ],
          "formulas": [
            "F(x,y,y',\\cdots,y^{(n)})=0",
            "F(x,y(x),y'(x),\\cdots,y^{(n)}(x))\\equiv 0,\\quad \\forall x\\in(a,b)"
          ],
          "exampleIds": [
            "pe-9-1-03",
            "pe-9-1-10"
          ],
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 4 页"
        },
        {
          "id": "pc-9-1-03",
          "sectionId": "pk-9-1",
          "kind": "definition",
          "title": "函数组的线性独立（线性无关）与线性相关",
          "brief": "设 $y_1(x),\\cdots,y_n(x)$ 是区间 $I$ 上的 $n$ 个函数。若线性组合 $C_1y_1(x)+\\cdots+C_ny_n(x)\\equiv 0$（$\\forall x\\in I$）仅在所有 $C_i=0$ 时才成立，则称它们线性独立（线性无关）；否则线性相关。$n=2$ 时只需看两函数之比是否为常数。",
          "body": [
            "例：$1,\\cos^2x,\\sin^2x$ 在整个数轴上线性相关，因为取 $C_1=1,C_2=C_3=-1$ 就有 $1-\\cos^2x-\\sin^2x\\equiv0$。任何组合 $C_1\\cdot1+C_2\\cos^2x+C_3\\sin^2x=C_1(\\cos^2x+\\sin^2x)+C_2\\cos^2x+C_3\\sin^2x=(C_1+C_2)\\cos^2x+(C_1+C_3)\\sin^2x$ 本质上只有两个参数的自由度，而不是一开始给出的三个。",
            "例：$1,x,x^2$ 在任何区间 $(a,b)$ 内线性无关：若 $C_1,C_2,C_3$ 不全为零，二次三项式 $C_1+C_2x+C_3x^2$ 在区间内至多有两个零点，不可能恒等于零。",
            "例：$y_1=e^x,y_2=2e^x$ 线性相关，因为 $y_2=2y_1$；组合 $C_1e^x+C_2(2e^x)=(C_1+2C_2)e^x$ 本质上只有一个自由参数，与 $Ce^x$（$C$ 为任意常数）表达的意思完全一样。",
            "$n=1$ 时：只要函数 $y$ 不是取值 $0$ 的常数函数，则 $y$ 本身线性独立。",
            "$n=2$ 时：$y_1,y_2$ 线性相关与否只需看它们的比是否为常数——比为常数则线性相关，否则线性无关。",
            "函数的线性独立性对理解常微分方程的通解很有帮助。"
          ],
          "formulas": [
            "C_1y_1(x)+C_2y_2(x)+\\cdots+C_ny_n(x)\\equiv 0,\\quad \\forall x\\in I",
            "1-\\cos^2x-\\sin^2x\\equiv 0",
            "C_1e^x+C_2(2e^x)=(C_1+2C_2)e^x"
          ],
          "editorNote": "讲义原文把组合写成 $C_1(\\cos^2x-\\sin^2x)+C_2\\cos^2x+C_3\\sin^2x=(C_1+C_2)\\sin^2x+(C_1-C_3)\\sin^2x$，符号与函数名均有误；正确应为 $C_1(\\cos^2x+\\sin^2x)+C_2\\cos^2x+C_3\\sin^2x=(C_1+C_2)\\cos^2x+(C_1+C_3)\\sin^2x$（利用 $1=\\cos^2x+\\sin^2x$），已按正确数学写入。",
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 5–6 页"
        },
        {
          "id": "pc-9-1-04",
          "sectionId": "pk-9-1",
          "kind": "definition",
          "title": "定义 1.2：通解与特解；约定 1.1：独立的任意常数",
          "brief": "若 $n$ 阶方程 (9.3) 在 $(a,b)$ 上有解 $y=\\varphi(x;C_1,\\cdots,C_n)$，其中 $C_1,\\cdots,C_n$ 是 $n$ 个独立的任意常数（个数恰为方程的阶数），则称它是方程的一个通解；任何不包含任意常数的解称为特解。独立性由雅可比行列式 $\\dfrac{\\mathrm{D}(\\varphi,\\varphi',\\cdots,\\varphi^{(n-1)})}{\\mathrm{D}(C_1,\\cdots,C_n)}$ 不恒等于零刻画。",
          "body": [
            "引入观察：二阶方程 $y''+y=0$ 的解 $C_1\\sin x+C_2\\cos x$ 含两个任意常数，一阶衰变方程的解 $Ce^{-at}$ 含一个任意常数——希望这一观察有一般性：通解中独立任意常数的个数恰是方程的阶数，且这种含若干常数的解能代表方程的大多数解。",
            "通解的最常见形式是 $n$ 个解函数的线性组合 $y=\\sum_{i=1}^{n}C_iy_i(x)$；此时 $C_1,\\cdots,C_n$ 是 $n$ 个独立的任意常数，等价于 $n$ 个解函数 $y_i(x)$ 在 $(a,b)$ 上线性独立。",
            "独立性的直观含义：每一个常数 $C_i$ 对解的影响是其他常数所不能替代的。",
            "约定 1.1（精确刻画）：称 $\\varphi(x;C_1,\\cdots,C_n)$ 中的 $n$ 个任意常数是独立的，如果 $\\varphi,\\varphi',\\cdots,\\varphi^{(n-1)}$（关于 $x$ 求导得到）关于 $C_1,\\cdots,C_n$ 的雅可比行列式不恒等于零，即存在 $x\\in(a,b)$ 使其不为零；计算时把 $\\varphi^{(j)}$（$j=0,1,\\cdots,n-1$）看作 $C_1,\\cdots,C_n$ 的函数。",
            "注释 1.1：通常忽略讨论具体的定义域 $(a,b)$，默认是全部自然定义域。注释 1.2：以上内容既是定义也是定理，但不讨论它的证明。"
          ],
          "formulas": [
            "y=\\varphi(x;C_1,\\cdots,C_n),\\quad x\\in(a,b)",
            "y=\\sum_{i=1}^{n}C_iy_i(x)",
            "\\frac{\\mathrm{D}(\\varphi,\\varphi',\\cdots,\\varphi^{(n-1)})}{\\mathrm{D}(C_1,C_2,\\cdots,C_n)}\\neq 0,\\quad \\exists x\\in(a,b)"
          ],
          "exampleIds": [
            "pe-9-1-04",
            "pe-9-1-05",
            "pe-9-1-06"
          ],
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 6–8 页"
        },
        {
          "id": "pc-9-1-05",
          "sectionId": "pk-9-1",
          "kind": "definition",
          "title": "通解未必包含一切解：奇解与通积分",
          "brief": "通解不一定包含方程的所有解：如 $y^2+y'^2=1$ 的通解是 $y=\\sin(x+C)$，而特解 $y\\equiv1$ 不能由任何常数 $C$ 得到，这样的解称为奇解。通解仍代表方程的大多数解；求解 ODE 就是求通解并寻找奇解（若有）。通解有时以隐函数形式 $\\Phi(x,y;C_1,\\cdots,C_n)=0$ 给出，称为通积分。",
          "body": [
            "自然的问题：若 $y=\\varphi(x;C_1,\\cdots,C_n)$ 是通解，是否对每个特解 $\\tilde y(x)$ 总能找到一组常数 $(c_1^0,\\cdots,c_n^0)$ 使 $\\varphi(x;c_1^0,\\cdots,c_n^0)=\\tilde y(x)$？答案是否定的。",
            "反例：$y^2(x)+y'^2(x)=1$ 的通解为 $y=\\sin(x+C)$，而 $y(x)\\equiv1$ 是它的一个特解，却不能由通解中 $C$ 取某一特定值得到。",
            "尽管如此，通解仍代表方程的大多数解，不能用通解表示的解是个别的。通常求解一个常微分方程就是求出它的通解，并寻求那些不能用通解表出的奇解（如果有奇解的话）。",
            "通积分（General Integral）：隐函数形式的通解 $\\Phi(x,y;C_1,\\cdots,C_n)=0$。例如对任意常数 $C$，由 $x^2-xy+y^2=C$ 确定的隐函数是方程 $(x-2y)y'=2x-y$ 的解：两边对 $x$ 求导（$y$ 是 $x$ 的函数）得 $2x-y-xy'+2yy'=0$，即 $(x-2y)y'=2x-y$。",
            "几何上（见 1.4 补充）：奇解表示通解曲线族的包络线或公切线，一般在非线性 ODE 中才有出现奇解的可能。"
          ],
          "formulas": [
            "y^2(x)+y'^2(x)=1",
            "\\Phi(x,y;C_1,\\cdots,C_n)=0",
            "x^2-xy+y^2=C"
          ],
          "exampleIds": [
            "pe-9-1-07"
          ],
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 8 页"
        },
        {
          "id": "pc-9-1-06",
          "sectionId": "pk-9-1",
          "kind": "definition",
          "title": "定义 1.3：初值问题（柯西问题）及其求解方法",
          "brief": "求 $n$ 阶方程 $F(x;y,y',\\cdots,y^{(n)})=0$ 满足 $n$ 个初始条件 $y(x_0)=y_0,\\ y'(x_0)=y_1,\\ \\cdots,\\ y^{(n-1)}(x_0)=y_{n-1}$ 的（一个或全部）解，称为初值问题，又叫柯西问题。已知通解时，把初始条件代入 $\\varphi$ 及其直到 $n-1$ 阶导数，得到关于 $C_1,\\cdots,C_n$ 的 $n\\times n$ 线性方程组，解出常数即得特解。",
          "body": [
            "实际问题中往往更关心满足某些条件的特解，最常见的是初值问题。初始条件给出函数在某一点的值及该点从零阶到 $n-1$ 阶的导数信息，提供了足够的信息来唯一确定一个解。",
            "解是否存在？有解时有多少个？这在本章第三节讨论；一般遇到的绝大多数初值问题只有唯一满足初始条件的特解。",
            "求解步骤：在已知通解 $y=\\varphi(x;C_1,\\cdots,C_n)$ 的条件下，将数值条件代入 $\\varphi$（关于 $x$）的所有阶导数：$\\varphi(x_0)=y_0,\\ \\varphi'(x_0)=y_1,\\ \\cdots,\\ \\varphi^{(n-1)}(x_0)=y_{n-1}$，问题归结为求解以 $C_1,\\cdots,C_n$ 为未知量的 $n\\times n$ 线性方程组。",
            "从方程组一般可确定出 $n$ 个常数 $C_1^0,\\cdots,C_n^0$，代入通解表达式即得初值问题的一个特解 $y=\\varphi(x;C_1^0,\\cdots,C_n^0)$。求出通解是求初值问题解的基础（例 1.8）。",
            "二阶情形得到 $2\\times2$ 线性方程组，可用上学期学过的克拉默法则求解（例 1.9）。",
            "从求解线性方程组的视角看，初值问题解的存在性和唯一性都与给定初始条件高度相关，该问题在 §3 详细展开。"
          ],
          "formulas": [
            "y(x_0)=y_0,\\quad y'(x_0)=y_1,\\quad \\cdots,\\quad y^{(n-1)}(x_0)=y_{n-1}",
            "\\varphi(x_0,C_1,\\cdots,C_n)=y_0,\\quad \\varphi'(x_0,C_1,\\cdots,C_n)=y_1,\\quad \\cdots,\\quad \\varphi^{(n-1)}(x_0,C_1,\\cdots,C_n)=y_{n-1}"
          ],
          "exampleIds": [
            "pe-9-1-08",
            "pe-9-1-09"
          ],
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 9–10 页"
        },
        {
          "id": "pc-9-1-07",
          "sectionId": "pk-9-1",
          "kind": "definition",
          "title": "1.4 补充：线性 ODE、解的三大分类与几何意义",
          "brief": "线性 ODE 的一般形式为 $\\sum_{k=0}^{n}a_k(x)y^{(k)}(x)+b(x)=0$，其中 $a_k(x)$ 是与 $y$ 无关的一元函数；否则称为非线性 ODE。设方程为 $y^{(n)}=f(x,y,y',\\cdots,y^{(n-1)})$，其解分三类：通解（独立任意常数个数等于阶数）、特解（通解中给定常数值所得）、奇解（通解无法表示但仍为方程的解）。",
          "body": [
            "例：$\\dfrac{dy}{dx}+yx^2=0$ 是一阶线性 ODE；$\\dfrac{d^2y}{dx^2}+y\\dfrac{dy}{dx}+x^2=0$ 是二阶非线性 ODE（含 $y\\cdot y'$ 项）。",
            "通解（General Solution）：解中任意独立常数个数与 ODE 的阶数相同。",
            "特解（Particular Solution）：由通解中给定任意常数值所得的解。",
            "奇解（Singular Solution）：通解中无法表示、但仍为 ODE 之解。",
            "解的几何意义：通解表示 $Oxy$ 平面的某一个曲线族；特解表示通解曲线族中的某一曲线；奇解表示通解的包络线或公切线（一般在非线性 ODE 中才有出现奇解的可能）。"
          ],
          "formulas": [
            "\\sum_{k=0}^{n}a_k(x)y^{(k)}(x)+b(x)=0",
            "y^{(n)}=f(x,y,y',\\cdots,y^{(n-1)})"
          ],
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 11 页"
        }
      ],
      "examples": [
        {
          "id": "pe-9-1-01",
          "sectionId": "pk-9-1",
          "label": "例 1.1",
          "problem": "设一质量为 $m$ 的物体在常力 $F$ 的作用下沿力所在方向作直线运动，要求物体的运动规律 $s(t)$，试列出 $s(t)$ 满足的微分方程。",
          "solution": [
            "$s(t)$ 表示时刻 $t$ 时物体的位置，是未知函数，其加速度为 $a(t)=\\dfrac{d^2s}{dt^2}$。",
            "由牛顿第二定律得 $m\\dfrac{d^2s}{dt^2}=F$（(9.1)），这就是未知函数 $s(t)$ 的二阶导函数所满足的方程，是二阶常微分方程。",
            "牛顿第二定律对任何时刻 $t$ 都成立，故方程隐式地表明对某个时间段 $t\\in(a,b)$ 都成立，这个时间段就是 $s(t)$ 的定义域。"
          ],
          "answer": "$m\\dfrac{d^2s}{dt^2}=F$（二阶常微分方程）",
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 3 页"
        },
        {
          "id": "pe-9-1-02",
          "sectionId": "pk-9-1",
          "label": "例 1.2",
          "problem": "镭的衰变率与镭的现存量成正比。设 $R(t)$ 是时刻 $t$ 镭的质量，试列出 $R(t)$ 满足的微分方程。",
          "solution": [
            "衰变率即 $\\dfrac{dR}{dt}$，与现存量 $R(t)$ 成正比且不断减少，故 $\\dfrac{dR}{dt}=-aR(t)$（(9.2)），其中 $a>0$ 是常数。",
            "方程中未知函数的导数是一阶的，故这是一阶常微分方程。"
          ],
          "answer": "$\\dfrac{dR}{dt}=-aR(t)$（$a>0$，一阶常微分方程）",
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 3 页"
        },
        {
          "id": "pe-9-1-03",
          "sectionId": "pk-9-1",
          "label": "例 1.3",
          "problem": "证明：$y=\\sin x$、$y=\\cos x$ 以及 $y=C_1\\sin x+C_2\\cos x$（$C_1,C_2$ 为任意常数）都是微分方程 $y''+y=0$（(9.4)）在 $(-\\infty,+\\infty)$ 上的解，从而一个常微分方程可以有无穷多个解。",
          "solution": [
            "很容易证明 $y=\\sin x$ 是 (9.4) 在 $(-\\infty,+\\infty)$ 上的一个解，也很容易看出 $y=\\cos x$ 也是它的解。",
            "设 $y=C_1\\sin x+C_2\\cos x$，计算导数：$y'=C_1\\cos x-C_2\\sin x$，$y''=-C_1\\sin x-C_2\\cos x$。",
            "代入原方程：$y''+y=(-C_1\\sin x-C_2\\cos x)+(C_1\\sin x+C_2\\cos x)=0$，对任意常数 $C_1,C_2$ 都成立。"
          ],
          "answer": "三者均为 (9.4) 的解；常微分方程可以有无穷多个解",
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 4 页"
        },
        {
          "id": "pe-9-1-04",
          "sectionId": "pk-9-1",
          "label": "例 1.4",
          "problem": "验证方程 $y''+y=0$（(9.4)）的解 $y=\\varphi(x;C_1,C_2)=C_1\\sin x+C_2\\cos x$ 是通解（通解是线性组合形式）。",
          "solution": [
            "对 $y$ 求导得 $y'=C_1\\cos x-C_2\\sin x$。",
            "为判断 $C_1,C_2$ 是否独立，构造雅可比行列式（基于 $y,y'$ 对 $C_1,C_2$ 的偏导数）：$\\dfrac{\\mathrm{D}(y,y')}{\\mathrm{D}(C_1,C_2)}=\\begin{vmatrix}\\sin x & \\cos x\\\\ \\cos x & -\\sin x\\end{vmatrix}=-\\sin^2x-\\cos^2x=-1\\neq0$。",
            "所以 $C_1,C_2$ 是两个独立的任意常数，故 $y=C_1\\sin x+C_2\\cos x$ 是方程 (9.4) 的通解。",
            "通解是线性组合形式是遇到最多的类型；此时 $C_1,\\cdots,C_n$ 独立等价于 $n$ 个解函数 $y_i(x)$ 线性独立。"
          ],
          "answer": "雅可比行列式恒为 $-1\\neq0$，故为通解",
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 7 页"
        },
        {
          "id": "pe-9-1-05",
          "sectionId": "pk-9-1",
          "label": "例 1.5",
          "problem": "考虑常微分方程 $yy''-(y')^2=0$，验证 $y=\\varphi(x;C_1,C_2)=C_1e^{C_2x}$ 是它的解，并讨论 $C_1,C_2$ 是否独立（通解不是线性组合形式）。",
          "solution": [
            "可以验证 $y=C_1e^{C_2x}$ 是方程的解，其中 $C_1,C_2$ 是任意常数；特别注意此时自由常数不是以线性组合形式出现的。",
            "计算导数：$\\varphi'(x)=C_1C_2e^{C_2x}$。",
            "计算关于 $C_1,C_2$ 的雅可比行列式：$\\dfrac{\\mathrm{D}(\\varphi,\\varphi')}{\\mathrm{D}(C_1,C_2)}=\\begin{vmatrix}e^{C_2x} & C_1xe^{C_2x}\\\\ C_2e^{C_2x} & C_1e^{C_2x}(1+C_2x)\\end{vmatrix}=C_1e^{2C_2x}$。",
            "行列式在 $C_1\\neq0$ 时不为零，因此只要限定 $C_1$ 不能取零，则 $C_1,C_2$ 是独立的；当 $C_1=0$ 时 $C_2$ 没有存在的必要性，两者不独立。"
          ],
          "answer": "是解；限定 $C_1\\neq0$ 时 $C_1,C_2$ 独立（雅可比行列式 $=C_1e^{2C_2x}$）",
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 7 页"
        },
        {
          "id": "pe-9-1-06",
          "sectionId": "pk-9-1",
          "label": "例 1.6",
          "problem": "考虑解函数 $y=C_1C_2x$，验证 $C_1,C_2$ 是否是独立的任意常数。",
          "solution": [
            "对 $x$ 求导得 $y'=C_1C_2$。",
            "关于 $C_1,C_2$ 的雅可比行列式：$\\dfrac{\\mathrm{D}(y,y')}{\\mathrm{D}(C_1,C_2)}=\\begin{vmatrix}C_2x & C_1x\\\\ C_2 & C_1\\end{vmatrix}=C_1C_2x-C_1C_2x=0$。",
            "因此 $C_1,C_2$ 是相关的而非独立的，解函数 $y=C_1C_2x$ 可以用 $y=Cx$ 替代。"
          ],
          "answer": "不独立（雅可比行列式恒为 $0$），可用 $y=Cx$ 替代",
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 7–8 页"
        },
        {
          "id": "pe-9-1-07",
          "sectionId": "pk-9-1",
          "label": "例 1.7",
          "problem": "考虑微分方程 $y^2(x)+y'^2(x)=1$，验证 $y=\\varphi(x;C)=\\sin(x+C)$（$x\\in(-\\infty,+\\infty)$，$C$ 为任意常数）是其通解，并讨论通解是否包含一切特解。",
          "solution": [
            "$y'=\\cos(x+C)$，故 $y^2+y'^2=\\sin^2(x+C)+\\cos^2(x+C)=1$，是方程的解且含一个任意常数。",
            "此时雅可比矩阵退化成实数 $\\dfrac{\\partial y}{\\partial C}=\\cos(x+C)$，不存在任何区间 $(a,b)$ 使其值恒为零。一般而言，通解 $y=\\varphi(x;C)$ 中只有一个自由常数时它一定是独立的：若不独立，则 $\\dfrac{dy}{dC}=0$ 在某区间上成立，$y$ 一定是常函数，这是非常平凡的情形。",
            "但 $y(x)\\equiv1$ 也是方程的一个特解，它不能由通解中的任意常数 $C$ 取某一特定值得到——通解不一定包含所有解，这样的解是奇解。"
          ],
          "answer": "$y=\\sin(x+C)$ 是通解；$y\\equiv1$ 是不含于通解的奇解",
          "editorNote": "讲义原文写「雅可比矩阵退化成实数 ∂y/∂C=sin(x+C)」，对 $\\sin(x+C)$ 关于 $C$ 求导应为 $\\cos(x+C)$，已更正。",
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 8 页"
        },
        {
          "id": "pe-9-1-08",
          "sectionId": "pk-9-1",
          "label": "例 1.8",
          "problem": "已知镭在 $t=0$ 时质量为 $R_0$，求初值问题 $\\begin{cases}\\dfrac{dR}{dt}=-aR(t),\\\\ R(0)=R_0\\end{cases}$ 的解。",
          "solution": [
            "方程 $\\dfrac{dR}{dt}=-aR(t)$ 的通解为 $R(t)=Ce^{-at}$（$t\\in(-\\infty,+\\infty)$，$C$ 为任意常数）。",
            "将 $t=0$ 代入上式两端并注意 $R(0)=R_0$，得到 $1\\times1$ 的线性方程组 $R_0=Ce^{-a\\cdot0}=C$，马上确定出 $C=R_0$。",
            "因此 $R(t)=R_0e^{-at}$ 是初值问题的解。由此可见，求出通解是求初值问题解的基础。"
          ],
          "answer": "$R(t)=R_0e^{-at}$",
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 9 页"
        },
        {
          "id": "pe-9-1-09",
          "sectionId": "pk-9-1",
          "label": "例 1.9",
          "problem": "求二阶常微分方程初值问题 $\\begin{cases}\\dfrac{d^2y}{dt^2}=y+t^3,\\\\ y(0)=1,\\ y'(0)=-6\\end{cases}$ 的解。",
          "solution": [
            "可以直接验证 $y=C_1e^t+C_2e^{-t}-t^3-6t$ 是方程 $y''=y+t^3$ 的解（具体如何求出通解是下一节以后的任务）。",
            "因为 $\\dfrac{\\mathrm{D}(y,y')}{\\mathrm{D}(C_1,C_2)}=\\begin{vmatrix}e^t & e^{-t}\\\\ e^t & -e^{-t}\\end{vmatrix}=-2\\neq0$，可见这个解是通解。",
            "将初值条件代入通解：$y(0)=C_1+C_2=1$，$y'(0)=C_1-C_2-6=-6$，这是一个 $2\\times2$ 的线性方程组（可用克拉默法则求解）。",
            "解出 $C_1=C_2=\\dfrac12$，故初值问题的一个解为 $y(t)=\\dfrac12(e^t+e^{-t})-t^3-6t$。"
          ],
          "answer": "$y(t)=\\dfrac12\\left(e^t+e^{-t}\\right)-t^3-6t$",
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 9–10 页"
        },
        {
          "id": "pe-9-1-10",
          "sectionId": "pk-9-1",
          "label": "例 1.10",
          "problem": "验证下列函数是相应微分方程的解，并判断是特解还是通解：(1) $y=\\dfrac{e^x+Ce^{-x}}{2x}$，$xy'+(1+x)y=e^x$；(2) $x^2-xy+y^2=C$，$(x-2y)y'=2x-y$；(3) $y=3\\sin x+4\\cos x$，$y''+y=0$。",
          "solution": [
            "(1) $y=\\dfrac{e^x+Ce^{-x}}{2x}$ 可转化成 $xye^x=\\dfrac{e^{2x}+C}{2}$，关于 $x$ 求导（$y$ 是 $x$ 的函数）得 $ye^x+xy'e^x+xye^x=e^{2x}$，两边除以 $e^x$ 即得 $xy'+(1+x)y=e^x$。故它是一阶方程的解，又含一个任意常数 $C$，因而是通解。",
            "(2) 方程 $x^2-xy+y^2=C$ 关于 $x$ 求导（$y$ 是 $x$ 的函数）得 $2x-y-xy'+2yy'=0$，即 $(x-2y)y'=2x-y$。故由它确定的隐函数是一阶方程的解，又含一个任意常数 $C$，因而是通解（通积分形式）。",
            "(3) $y=3\\sin x+4\\cos x$ 求导得 $y'=3\\cos x-4\\sin x$，$y''=-3\\sin x-4\\cos x$，容易验证 $y''+y=0$。它不含任意常数，是微分方程的一个特解。"
          ],
          "answer": "(1) 通解；(2) 通解（通积分）；(3) 特解",
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 10–11 页"
        }
      ]
    },
    {
      "id": "pk-9-2",
      "chapterId": "pk-ch9",
      "number": "9.2",
      "title": "初等积分法",
      "intro": "并非所有微分方程都能用初等积分法求解（刘维尔证明 $y'=x^2+y^2$ 不可能用初等函数或其积分表示解），但若干特殊类型可以。本节依次介绍：变量分离方程 $y'=f(x)g(y)$ 的分离变量法；经换元可化为变量分离的三类方程（$y'=f(ax+by+c)$、齐次方程 $y'=h(y/x)$、分式线性系数型）；一阶线性方程 $y'+P(x)y=Q(x)$ 的齐次通解、常数变易法与积分因子法，以及可线性化的伯努利方程；全微分方程的判别与原函数求法、积分因子（两类易求情形与观察法）；最后讨论两类可降阶的二阶方程，并附双曲三角函数选学内容。",
      "sources": [
        "chap9-1-and-chap9-2-part1.pdf",
        "chap9-2-part2-and-chap9-3-chap9-4.pdf"
      ],
      "cards": [
        {
          "id": "pc-9-2-01",
          "sectionId": "pk-9-2",
          "kind": "theorem",
          "title": "初等积分法引论：并非所有方程都能初等求解",
          "brief": "求解微分方程是微分方程研究的中心问题之一，但并不是所有微分方程都能用初等积分法求解：莱布尼茨 1686 年提出方程 $\\dfrac{dy}{dx}=x^2+y^2$，经 150 多年探索，刘维尔（Liouville）于 1838 年证明它不可能用初等函数或它们的积分来表示解。本节介绍可用初等积分法求解的特殊类型。",
          "body": [
            "人们已经知道许多求解微分方程的办法，但不能奢望用初等积分法求出所有微分方程的解；对某些特殊类型的微分方程，却可以用初等积分法求解，本节主要内容就是介绍这些初等解法。",
            "注释 2.1：本章以后内容还是以多做练习题为主，并没有太多概念性东西。"
          ],
          "formulas": [
            "\\frac{dy}{dx}=x^2+y^2"
          ],
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 12 页"
        },
        {
          "id": "pc-9-2-02",
          "sectionId": "pk-9-2",
          "kind": "method",
          "title": "2.1 变量分离的方程 $y'=f(x)g(y)$：分离变量法",
          "brief": "形如 $\\dfrac{dy}{dx}=f(x)g(y)$（(9.5)）的方程称为变量分离的方程。当 $g(y)\\neq0$ 时分离变量得 $\\dfrac{dy}{g(y)}=f(x)dx$，两边积分得通积分 $G(y)=F(x)+C$；若能解出 $y=\\varphi(x,C)$ 即得显式通解。若 $g(y_0)=0$，则常数函数 $y\\equiv y_0$ 也是解，有时是不含于通解的奇解。",
          "body": [
            "特点：方程右端可表示成 $x$ 的函数 $f(x)$ 与 $y$ 的函数 $g(y)$ 的乘积。例如 $y'=y\\cos x$、$y'=-\\dfrac{x}{1+y^2}$、$y'=e^{x+y}$、$\\dfrac{dy}{dx}=\\dfrac{y^2+1}{x^2+1}$ 都是变量分离的方程；而 $\\dfrac{dy}{dx}=x^5\\cos y+y\\sin x$ 不是。",
            "两种常见的特殊情况：$\\dfrac{dy}{dx}=f(x)$ 与 $\\dfrac{dy}{dx}=g(y)$。",
            "步骤 1：当 $g(y)\\neq0$ 时分离变量，使一端只含 $y$ 及其微分、另一端只含 $x$ 及其微分：$\\dfrac{dy}{g(y)}=f(x)dx$；两边积分 $\\int\\dfrac{dy}{g(y)}=\\int f(x)dx$。设原函数为 $G(y)+C_1$ 与 $F(x)+C_2$，则通积分为 $G(y)=F(x)+C$（$C$ 为任意常数）。到这一步其实已经解出微分方程；对容易获得显式函数关系的通积分，通常进一步解出 $y=\\varphi(x,C)$，一般地说它是通解。",
            "步骤 2：若 $g(y)=0$ 有根 $y_0$，可直接验证常数函数 $y(x)\\equiv y_0$ 也是方程的解；某些情况下它并不包含于通解之中（有时也包含其中），此时称之为奇解（见例 2.3）。",
            "注意：一切微分方程解出来之后，都要代入方程中验证对不对，这是考试的好习惯。",
            "注释 2.2：本章出现的很多物理应用题，不要求了解相关物理背景，只需从列出方程那一步开始学习如何计算即可。"
          ],
          "formulas": [
            "\\frac{dy}{dx}=f(x)\\cdot g(y)",
            "\\frac{dy}{g(y)}=f(x)\\,dx\\quad(g(y)\\neq0)",
            "G(y)=F(x)+C"
          ],
          "exampleIds": [
            "pe-9-2-01",
            "pe-9-2-02",
            "pe-9-2-03",
            "pe-9-2-04"
          ],
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 12–15 页"
        },
        {
          "id": "pc-9-2-03",
          "sectionId": "pk-9-2",
          "kind": "method",
          "title": "2.2 类型 1：$y'=f(ax+by+c)$",
          "brief": "形如 $\\dfrac{dy}{dx}=f(ax+by+c)$（$a,b,c$ 为常数）的方程：作变量替换 $z=ax+by+c$（$z$ 为新的关于 $x$ 的未知函数），则 $\\dfrac{dz}{dx}=a+b\\dfrac{dy}{dx}=a+bf(z)=:F(z)$，是关于新未知函数 $z$ 的变量分离方程。",
          "body": [
            "有些方程本身不是变量分离的方程，但通过适当的变量替换可化为变量分离的方程，从而用分离变量法求解；下面讨论三种最典型的类型。",
            "类型 1 的关键一步就是令 $z=ax+by+c$，其余结果通过换元公式自然推导出来，无需记忆。"
          ],
          "formulas": [
            "\\frac{dy}{dx}=f(ax+by+c)",
            "\\frac{dz}{dx}=a+b\\frac{dy}{dx}=a+bf(z)"
          ],
          "exampleIds": [
            "pe-9-2-05"
          ],
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 15–16 页"
        },
        {
          "id": "pc-9-2-04",
          "sectionId": "pk-9-2",
          "kind": "method",
          "title": "2.2 类型 2：齐次方程 $y'=h(y/x)$",
          "brief": "若对任意 $t\\neq0$ 有 $f(tx,ty)\\equiv f(x,y)$，称 $f(x,y)$ 为齐次函数；齐次函数必可写成 $h(y/x)$，反之亦然。对齐次方程 $y'=h(y/x)$（$x\\neq0$），令 $u=y/x$（即 $y=xu$，$y'=u+xu'$），方程化为 $\\dfrac{du}{dx}=\\dfrac{h(u)-u}{x}$，是关于 $u$ 的变量分离方程。",
          "body": [
            "证明 $f(x,y)=h(y/x)$：当 $x\\neq0$ 时取 $t=\\dfrac1x$，则 $f(x,y)=f\\left(x\\cdot\\dfrac1x,y\\cdot\\dfrac1x\\right)=f\\left(1,\\dfrac yx\\right)$；定义 $h(u)=f(1,u)$（$u=y/x$）即得。反方向的证明是平凡的。",
            "例如 $y'=\\dfrac{x+2y}{2x-y}=\\dfrac{1+2(y/x)}{2-(y/x)}$，$y'=\\dfrac{x^2+y^2\\sin(y/x)}{x^2+2y^2}=\\dfrac{1+(y/x)^2\\sin(y/x)}{1+2(y/x)^2}$（$x\\neq0$）都是齐次方程。",
            "换元 $u=y/x$ 后 $y'=u+xu'$，代入 $y'=h(y/x)$ 得 $u+xu'=h(u)$，即 $\\dfrac{du}{dx}=\\dfrac{h(u)-u}{x}$。",
            "换元法的老问题：最终写答案时记得把 $u$ 换回原来的变量 $y/x$。"
          ],
          "formulas": [
            "f(tx,ty)\\equiv f(x,y)\\quad(\\forall t\\neq0)",
            "y'=h\\left(\\frac{y}{x}\\right)\\quad(x\\neq0)",
            "y'=u+xu'",
            "\\frac{du}{dx}=\\frac{h(u)-u}{x}"
          ],
          "exampleIds": [
            "pe-9-2-06",
            "pe-9-2-07"
          ],
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 16–18 页"
        },
        {
          "id": "pc-9-2-05",
          "sectionId": "pk-9-2",
          "kind": "method",
          "title": "2.2 类型 3：$y'=f\\left(\\dfrac{a_1x+b_1y+c_1}{a_2x+b_2y+c_2}\\right)$",
          "brief": "$c_1=c_2=0$ 时右端是齐次函数，回到类型 2。否则记 $\\Delta=\\begin{vmatrix}a_1&b_1\\\\a_2&b_2\\end{vmatrix}$：$\\Delta\\neq0$ 时解出两直线交点 $(x_0,y_0)$，平移 $u=x-x_0,v=y-y_0$ 化为齐次方程；$\\Delta=0$ 时若 $a_1b_1\\neq0$，令 $z=a_1x+b_1y$ 化为变量分离方程，其余情形直接分离变量或退化为类型 1。",
          "body": [
            "(a) $\\Delta\\neq0$：联立方程 $a_1x+b_1y+c_1=0,\\ a_2x+b_2y+c_2=0$ 有唯一解 $(x_0,y_0)$，即 $c_i=-(a_ix_0+b_iy_0)$，于是分子分母分别变为 $a_1(x-x_0)+b_1(y-y_0)$ 与 $a_2(x-x_0)+b_2(y-y_0)$。作替换 $u=x-x_0,\\ v=y-y_0$（$u$ 为新自变量、$v$ 为新未知函数，$du=dx,\\ dv=dy$——这次连自变量也变更了），方程化为 $\\dfrac{dv}{du}=f\\left(\\dfrac{a_1u+b_1v}{a_2u+b_2v}\\right)$，是关于 $u,v$ 的齐次方程，回到类型 2。",
            "(b) $\\Delta=0$，对 $a_1,b_1$ 分情况：i. $a_1b_1\\neq0$ 时，$\\Delta=0$ 等价于存在常数 $k$ 使 $(a_2,b_2)=k(a_1,b_1)$；令 $z=a_1x+b_1y$，则 $\\dfrac{dz}{dx}=a_1+b_1f\\left(\\dfrac{z+c_1}{kz+c_2}\\right)=:F(z)$，是变量分离方程。",
            "ii. $a_1\\neq0,b_1=0$ 时，由 $\\Delta=0$ 推出 $b_2=0$，方程为 $y'=f\\left(\\dfrac{a_1x+c_1}{a_2x+c_2}\\right)=:F(x)$，直接是变量分离方程；$a_1=0,b_1\\neq0$ 的情形类似讨论。",
            "iii. $a_1=b_1=0$ 时，原方程为 $y'=f\\left(\\dfrac{c_1}{a_2x+b_2y+c_2}\\right)$，即类型 1 的 $y'=f(ax+by+c)$ 形方程。",
            "注释 2.3：只需记住什么时候用什么换元，其他结果都通过换元公式自然推导，无需记忆。以例 2.8 为例的思考逻辑：① 发现是类型 3；② 发现 $\\Delta=0$ 且 $a_1,b_1$ 都非零；③ 令 $z=$ 分子表达式去掉常数项（最关键一步）；④ 对新变量 $z$ 关于 $x$ 求导，自然推导。识别问题类型、记住最关键技巧、套用然后自然推演，是本章学习的重要技巧。"
          ],
          "formulas": [
            "\\frac{dy}{dx}=f\\left(\\frac{a_1x+b_1y+c_1}{a_2x+b_2y+c_2}\\right)",
            "\\Delta=\\begin{vmatrix}a_1 & b_1\\\\ a_2 & b_2\\end{vmatrix}",
            "\\frac{dv}{du}=f\\left(\\frac{a_1u+b_1v}{a_2u+b_2v}\\right)",
            "\\frac{dz}{dx}=a_1+b_1f\\left(\\frac{z+c_1}{kz+c_2}\\right)"
          ],
          "exampleIds": [
            "pe-9-2-08"
          ],
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 19–20 页"
        },
        {
          "id": "pc-9-2-06",
          "sectionId": "pk-9-2",
          "kind": "theorem",
          "title": "2.3 一阶线性方程：齐次情形与命题 2.1",
          "brief": "形如 $y'+P(x)y=Q(x)$（(9.16)，$P,Q$ 在 $(a,b)$ 上连续）的方程称为一阶线性方程（关于 $y$ 与 $y'$ 都是线性的）。$Q\\equiv0$ 时为线性齐次方程，分离变量得通解 $y=Ce^{-\\int_{x_0}^{x}P(t)dt}$（(9.18)）。命题 2.1：该通解包含齐次方程的一切解；故齐次方程的解或恒等于零（$C=0$），或恒不等于零（$C\\neq0$）。",
          "body": [
            "线性方程的例子：$y'=x+2y$、$y'=y\\sin^2x$、$\\dfrac{dx}{dt}=t^2+x\\cos t$；非线性方程的例子：$y'=e^x+y^2$、$\\dfrac{dx}{dt}=e^{x+t}$、$\\dfrac{dy}{dx}=\\sqrt y$。",
            "注意：这里的「齐次」不是齐次函数的齐次，而是模拟线性代数中的用法。",
            "$\\int_{x_0}^{x}P(t)dt$ 只是用来表示 $P(x)$ 的一个原函数，$x_0$ 为 $(a,b)$ 中任意取定的一点，也可以用任何别的记号。例如 $y'+ky=0$（$k$ 为常数）的通解为 $y=Ce^{-kx}$。",
            "命题 2.1 的证明：设 $y^*(x)$ 是齐次方程任一取定的解，方程两端乘以 $e^{\\int_{x_0}^{x}P(t)dt}$，由导数乘法法则得 $\\dfrac{d}{dx}\\left(y^*e^{\\int_{x_0}^{x}P(t)dt}\\right)\\equiv0$，故 $y^*e^{\\int_{x_0}^{x}P(t)dt}\\equiv C_0$（某一常数），即 $y^*(x)=C_0e^{-\\int_{x_0}^{x}P(t)dt}$，包含在函数族 (9.18) 中。",
            "一般地，对于线性微分方程，通解就是所有解；这一结果可推广到任意阶线性（无论齐次/非齐次）微分方程，是线性微分方程理论的重要特点，与非线性方程中可能存在的奇解或孤立解形成对比。"
          ],
          "formulas": [
            "\\frac{dy}{dx}+P(x)y=Q(x)",
            "\\frac{dy}{dx}+P(x)y=0",
            "y=Ce^{-\\int_{x_0}^{x}P(t)dt},\\quad x\\in(a,b)",
            "\\frac{d}{dx}\\left(y^*e^{\\int_{x_0}^{x}P(t)dt}\\right)\\equiv0"
          ],
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 20–21 页"
        },
        {
          "id": "pc-9-2-07",
          "sectionId": "pk-9-2",
          "kind": "method",
          "title": "2.3.2 非齐次方程：常数变易法",
          "brief": "把对应齐次方程通解中的任意常数 $C$ 换成新的未知函数 $u(x)$，令 $y=u(x)e^{-\\int_{x_0}^{x}P(t)dt}$（(9.19)），代入 $y'+P(x)y=Q(x)$ 化简得 $u'(x)=Q(x)e^{\\int_{x_0}^{x}P(t)dt}$，积分求出 $u$ 即得通解 $y=\\left(\\int_{x_0}^{x}Q(t)e^{\\int_{x_0}^{t}P(s)ds}dt+C\\right)e^{-\\int_{x_0}^{x}P(t)dt}$。",
          "body": [
            "求导（乘法法则）：$y'=u'e^{-\\int P}-uP e^{-\\int P}$，代入原方程后 $-uPe^{-\\int P}$ 与 $+Pue^{-\\int P}$ 相消，得 $u'(x)e^{-\\int_{x_0}^{x}P(t)dt}=Q(x)$，即 $u'(x)=Q(x)e^{\\int_{x_0}^{x}P(t)dt}=:F(x)$，成了变量分离的方程。",
            "积分得 $u(x)=\\int_{x_0}^{x}F(t)dt+C=\\int_{x_0}^{x}Q(t)e^{\\int_{x_0}^{t}P(s)ds}dt+C$，代回 (9.19) 即得通解。",
            "结构结论：通解右端第一项 $\\int_{x_0}^{x}F(t)dt\\cdot e^{-\\int_{x_0}^{x}P(t)dt}$ 是非齐次方程的一个特解，第二项 $Ce^{-\\int_{x_0}^{x}P(t)dt}$ 是齐次方程的通解——非齐次方程的通解由非齐次方程的一个特解加上对应齐次方程的通解构成；这一性质对任意阶线性微分方程都成立。",
            "读者不必死记通解公式，但应掌握上述求解方法；求解具体方程时按步骤进行即可，每次做题都是重新推演的过程。可自行验证第一项确实是特解。"
          ],
          "formulas": [
            "y(x)=u(x)e^{-\\int_{x_0}^{x}P(t)dt}",
            "u'(x)=Q(x)e^{\\int_{x_0}^{x}P(t)dt}",
            "y(x)=\\left(\\int_{x_0}^{x}Q(t)e^{\\int_{x_0}^{t}P(s)ds}dt+C\\right)e^{-\\int_{x_0}^{x}P(t)dt}"
          ],
          "exampleIds": [
            "pe-9-2-09",
            "pe-9-2-10"
          ],
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 22–25 页"
        },
        {
          "id": "pc-9-2-08",
          "sectionId": "pk-9-2",
          "kind": "method",
          "title": "积分因子法解一阶线性方程",
          "brief": "对标准形式 $y'+P(x)y=Q(x)$，取 $k(x)$ 使 $k'(x)=P(x)$，两边同乘积分因子 $\\mu(x)=e^{k(x)}$，左端恰为 $e^{k(x)}y$ 的导数：$\\dfrac{d(e^{k(x)}y)}{dx}=Q(x)e^{k(x)}$，于是 $e^{k(x)}y=\\int Q(x)e^{k(x)}dx$，通解为 $y=e^{-k(x)}\\int Q(x)e^{k(x)}dx$。",
          "body": [
            "关键观察：因为 $k'=P$，所以 $e^{k}y'+P e^{k}y=(e^{k}y)'$，方程左端凑成全导数。",
            "一阶线性微分方程是积分因子法适用的特殊类型之一（本节后一部分将系统介绍积分因子）。",
            "例 2.9 给出常数变易法与积分因子法两种解法，两种方法的异同留给读者思考。"
          ],
          "formulas": [
            "\\mu(x)=e^{k(x)},\\quad k'(x)=P(x)",
            "\\frac{d\\left(e^{k(x)}y\\right)}{dx}=Q(x)e^{k(x)}",
            "y=e^{-k(x)}\\int Q(x)e^{k(x)}dx"
          ],
          "exampleIds": [
            "pe-9-2-09"
          ],
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 23–24 页"
        },
        {
          "id": "pc-9-2-09",
          "sectionId": "pk-9-2",
          "kind": "method",
          "title": "伯努利方程：可化为线性方程的非线性方程",
          "brief": "伯努利方程 $y'+P(x)y=Q(x)y^{\\alpha}$（$\\alpha\\neq0,1$ 为常数）：当 $y\\neq0$ 时两端除以 $y^{\\alpha}$，注意 $y^{-\\alpha}y'=\\dfrac{1}{1-\\alpha}\\dfrac{d}{dx}(y^{1-\\alpha})$，令 $z=y^{1-\\alpha}$ 得线性方程 $z'+(1-\\alpha)P(x)z=(1-\\alpha)Q(x)$；先求出 $z(x)$，再由 $y=z^{\\frac{1}{1-\\alpha}}$ 求 $y(x)$。",
          "body": [
            "有些微分方程可通过变量替换化为线性方程，这种情况比较少见；伯努利方程是许多非线性方程中最基本、最容易变换成线性形式的例子。",
            "推导：除以 $y^{\\alpha}$ 得 $y^{-\\alpha}\\dfrac{dy}{dx}+P\\cdot y^{1-\\alpha}=Q(x)$，令 $z=y^{1-\\alpha}$ 即 $\\dfrac{1}{1-\\alpha}\\dfrac{dz}{dx}+P(x)z=Q(x)$，整理为关于 $z(x)$ 的一阶线性方程。"
          ],
          "formulas": [
            "\\frac{dy}{dx}+P(x)y=Q(x)y^{\\alpha}\\quad(\\alpha\\neq0,1)",
            "z=y^{1-\\alpha}",
            "\\frac{dz}{dx}+(1-\\alpha)P(x)z=(1-\\alpha)Q(x)"
          ],
          "exampleIds": [
            "pe-9-2-11"
          ],
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 25 页"
        },
        {
          "id": "pc-9-2-10",
          "sectionId": "pk-9-2",
          "kind": "definition",
          "title": "全微分方程（恰当方程）与命题 1.1",
          "brief": "对称形式 $P(x,y)dx+Q(x,y)dy=0$（(9.23)，$P,Q$ 在区域 $D$ 中光滑）：若存在可微函数 $u(x,y)$ 使 $du=Pdx+Qdy$（(9.24)），则称为全微分方程（恰当方程）。命题 1.1：$u(x,y)=C$（$C$ 为任意常数）就是方程的通积分，且包含它的一切解。",
          "body": [
            "来源：讨论形如 $\\dfrac{dy}{dx}=\\dfrac{-P(x,y)}{Q(x,y)}$ 的方程，它可写成 $Pdx+Qdy=0$，而左端恰好是某个二元函数的全微分，或者乘以适当函数后恰好如此。",
            "命题 1.1 证明（通积分）：任取常数 $C$，设 $y=\\varphi(x;C)$ 是 $u(x,y)=C$ 确定的隐函数，即 $u(x,\\varphi(x;C))\\equiv C$，于是 $du\\equiv0$，即 $P(x,\\varphi)dx+Q(x,\\varphi)d\\varphi\\equiv0$，说明 $\\varphi(x;C)$ 是方程的解。",
            "命题 1.1 证明（包含一切解）：设 $y(x)$ 是任一特解，则 $P(x,y(x))dx+Q(x,y(x))dy(x)\\equiv0$，即 $du(x,y(x))\\equiv0$，故 $u(x,y(x))\\equiv C_0$（某一常数），说明 $y(x)$ 由 $u(x,y)=C_0$ 确定，包含在函数族 $u=C$ 中。",
            "因此只要求出满足 (9.24) 的原函数 $u(x,y)$，全微分方程的通积分就能写出。"
          ],
          "formulas": [
            "P(x,y)dx+Q(x,y)dy=0",
            "du(x,y)=P(x,y)dx+Q(x,y)dy",
            "u(x,y)=C"
          ],
          "exampleIds": [
            "pe-9-2-12"
          ],
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 3–4 页"
        },
        {
          "id": "pc-9-2-11",
          "sectionId": "pk-9-2",
          "kind": "theorem",
          "title": "全微分方程的判别与原函数求法",
          "brief": "当 $P,Q$ 在单连通区域 $D$ 上连续且有一阶连续偏导数时，$\\dfrac{\\partial Q}{\\partial x}\\equiv\\dfrac{\\partial P}{\\partial y}$（(9.26)）成立的充要条件是存在 $u(x,y)$ 使 $du=Pdx+Qdy$。可用 (9.26) 判别全微分方程；成立时至少有三种方法求原函数（第八章 §3 与路径无关的内容），如偏积分法。",
          "body": [
            "对一般的 $Pdx+Qdy=0$ 需要思考两个问题：如何判别它是否是全微分方程（有没有原函数）；是时如何求出原函数 $u(x,y)$。",
            "回顾第八章 §3 平面第二型曲线积分与路径无关的结论，即得判别条件 (9.26)，并可用之前讲过的方法求原函数。",
            "偏积分法（例 1.2）：由 $\\dfrac{\\partial u}{\\partial x}=P(x,y)$ 对 $x$ 积分得 $u=\\int Pdx+\\varphi(y)$（$\\varphi(y)$ 待定），再对 $y$ 求偏导并与 $Q(x,y)$ 比较，定出 $\\varphi'(y)$ 后积分；可省略积分常数，不影响通积分的表达式。",
            "求全微分方程通积分的过程和求原函数的过程完全一样。"
          ],
          "formulas": [
            "\\frac{\\partial Q}{\\partial x}\\equiv\\frac{\\partial P}{\\partial y},\\quad(x,y)\\in D"
          ],
          "exampleIds": [
            "pe-9-2-13"
          ],
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 4–5 页"
        },
        {
          "id": "pc-9-2-12",
          "sectionId": "pk-9-2",
          "kind": "definition",
          "title": "定义 1.1：积分因子；观察法",
          "brief": "若 $M(x,y)dx+N(x,y)dy=0$（(9.32)）不是全微分方程，而存在 $\\mu(x,y)\\neq0$ 使 $\\mu Mdx+\\mu Ndy=0$（(9.33)）是全微分方程，则称 $\\mu$ 为方程的积分因子。两方程等价，找到积分因子即解决求解问题。$\\mu$ 须满足偏微分方程 $N\\dfrac{\\partial\\mu}{\\partial x}-M\\dfrac{\\partial\\mu}{\\partial y}=\\mu\\left(\\dfrac{\\partial M}{\\partial y}-\\dfrac{\\partial N}{\\partial x}\\right)$（(9.34)），一般不易求解；有时可用观察法。",
          "body": [
            "注意：并非所有非全微分方程都能乘上非零因子变成全微分方程，这里只讨论一些特殊情况。",
            "(9.34) 的推导：积分因子必须满足 $\\dfrac{\\partial(\\mu M)}{\\partial y}=\\dfrac{\\partial(\\mu N)}{\\partial x}$，展开得 $M\\dfrac{\\partial\\mu}{\\partial y}+\\mu\\dfrac{\\partial M}{\\partial y}=N\\dfrac{\\partial\\mu}{\\partial x}+\\mu\\dfrac{\\partial N}{\\partial x}$，移项即得——这是一个新的（偏）微分方程，求解它以找出 $\\mu$ 并非易事。",
            "例 1.3：方程两边乘 $\\dfrac{1}{\\sqrt{1+x^2}}$ 后成为全微分方程；新方程与原方程只相差一个非零乘子，解不变，故所得通积分也是原方程的通积分。",
            "观察法（例 1.5）：把左端重组为 $(xdx+ydy)-(ydx-xdy)=\\dfrac12d(x^2+y^2)-(x^2+y^2)d\\arctan\\dfrac xy$，容易看出 $\\mu=\\dfrac{1}{x^2+y^2}$（$(x,y)\\neq(0,0)$）是积分因子。"
          ],
          "formulas": [
            "\\mu Mdx+\\mu Ndy=0",
            "N\\frac{\\partial\\mu}{\\partial x}-M\\frac{\\partial\\mu}{\\partial y}=\\mu\\left(\\frac{\\partial M}{\\partial y}-\\frac{\\partial N}{\\partial x}\\right)"
          ],
          "exampleIds": [
            "pe-9-2-14",
            "pe-9-2-16"
          ],
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 5–8 页"
        },
        {
          "id": "pc-9-2-13",
          "sectionId": "pk-9-2",
          "kind": "theorem",
          "title": "命题 1.2：容易找出积分因子的两种情况",
          "brief": "设 $Mdx+Ndy=0$ 不是全微分方程（$\\dfrac{\\partial M}{\\partial y}-\\dfrac{\\partial N}{\\partial x}\\not\\equiv0$）。(1) 若 $\\dfrac{\\partial M/\\partial y-\\partial N/\\partial x}{N(x,y)}=:F(x)$ 只依赖于 $x$，则 $\\mu(x)=e^{\\int_{x_0}^{x}F(t)dt}$ 是积分因子；(2) 若 $-\\dfrac{\\partial M/\\partial y-\\partial N/\\partial x}{M(x,y)}=:G(y)$ 只依赖于 $y$，则 $\\mu(y)=e^{\\int_{y_0}^{y}G(t)dt}$ 是积分因子。两者满足其一即可。",
          "body": [
            "证明（只证情形 1）：任何合法的积分因子当且仅当满足 (9.34)。设存在只依赖 $x$ 的积分因子 $\\mu(x)$，则 $\\dfrac{\\partial\\mu}{\\partial y}=0$，(9.34) 化为 $\\dfrac{1}{\\mu(x)}\\dfrac{d\\mu}{dx}=\\dfrac{\\partial M/\\partial y-\\partial N/\\partial x}{N(x,y)}$（(9.35)）；左端只是 $x$ 的函数，故右端也应与 $y$ 无关。反之若右端只是 $x$ 的函数 $F(x)$，则 $\\dfrac{d\\mu}{\\mu}=F(x)dx$ 的一个解 $\\mu(x)=e^{\\int_{x_0}^{x}F(t)dt}$ 就是积分因子。",
            "注释 1.1：若方程本来就是全微分方程，则 $F(x),G(y)$ 成了零函数，$\\mu$ 是一个常数，没必要考虑积分因子。",
            "使用提示（例 1.4 脚注）：若一个商算出来还含另一个变量，就尝试另一个商；如果两条路都走不通，目前没有更好的办法。",
            "$\\mu(x)=\\exp(F(x)$ 的任意原函数$)$，$\\mu(y)=\\exp(G(y)$ 的任意原函数$)$。"
          ],
          "formulas": [
            "\\frac{\\frac{\\partial M}{\\partial y}-\\frac{\\partial N}{\\partial x}}{N(x,y)}=F(x)\\ \\Rightarrow\\ \\mu(x)=e^{\\int_{x_0}^{x}F(t)dt}",
            "-\\frac{\\frac{\\partial M}{\\partial y}-\\frac{\\partial N}{\\partial x}}{M(x,y)}=G(y)\\ \\Rightarrow\\ \\mu(y)=e^{\\int_{y_0}^{y}G(t)dt}"
          ],
          "exampleIds": [
            "pe-9-2-15"
          ],
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 6–7 页"
        },
        {
          "id": "pc-9-2-14",
          "sectionId": "pk-9-2",
          "kind": "method",
          "title": "1.2 可降阶的二阶方程（一）：不显含 $y$，$F(x,y',y'')=0$",
          "brief": "对不显含未知函数 $y$ 的二阶方程 $F(x,y',y'')=0$，令 $z=y'$，方程降为关于 $z=z(x)$ 的一阶方程 $F(x,z,z')=0$；求出其通积分 $\\Phi(x,z,C_1)=0$ 后，再求解一阶方程 $\\Phi(x,y',C_1)=0$ 即可。",
          "body": [
            "着眼点：通过适当的变量替换把二阶方程化成一阶常微分方程；不属于这些类型的二阶方程，很难说有什么一般规律。",
            "例 1.6 用到基本积分公式 $\\int\\dfrac{dx}{\\sqrt{x^2+a^2}}=\\ln(x+\\sqrt{x^2+a^2})+C$，结果用双曲函数表示：$\\operatorname{sh}$ 就是 $\\sinh$，$\\operatorname{ch}$ 就是 $\\cosh$（不同教材的简写习惯，见附录卡片）。"
          ],
          "formulas": [
            "F(x,y',y'')=0",
            "z=y'\\ \\Rightarrow\\ F(x,z,z')=0",
            "\\int\\frac{dx}{\\sqrt{x^2+a^2}}=\\ln\\left(x+\\sqrt{x^2+a^2}\\right)+C"
          ],
          "exampleIds": [
            "pe-9-2-17"
          ],
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 8–9 页"
        },
        {
          "id": "pc-9-2-15",
          "sectionId": "pk-9-2",
          "kind": "method",
          "title": "1.2 可降阶的二阶方程（二）：不显含 $x$，$F(y,y',y'')=0$",
          "brief": "对不显含自变量 $x$ 的二阶方程 $F(y,y',y'')=0$，令 $p=y'$ 并把 $y$ 看作自变量，则 $y''=\\dfrac{dp}{dx}=\\dfrac{dp}{dy}\\cdot\\dfrac{dy}{dx}=p\\dfrac{dp}{dy}$，方程降为 $F\\left(y,p,p\\dfrac{dp}{dy}\\right)=0$；求出通积分 $G(p,y,C_1)=0$ 后，再解一阶方程 $G\\left(\\dfrac{dy}{dx},y,C_1\\right)=0$。",
          "body": [
            "关键公式：$y''=p\\dfrac{dp}{dy}$，其中 $y$ 为自变量、$p=p(y)$ 为未知函数。",
            "例 1.7 是初值问题：每次积分后利用初值条件确定常数，并注意选取正确的符号分支（由 $y'(1)=-1<0$ 取 $p=-\\sqrt{2y-1}$）。"
          ],
          "formulas": [
            "F(y,y',y'')=0",
            "y''=\\frac{dp}{dx}=\\frac{dp}{dy}\\cdot\\frac{dy}{dx}=p\\frac{dp}{dy}",
            "F\\left(y,p,p\\frac{dp}{dy}\\right)=0"
          ],
          "exampleIds": [
            "pe-9-2-18"
          ],
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 9–10 页"
        },
        {
          "id": "pc-9-2-16",
          "sectionId": "pk-9-2",
          "kind": "formula",
          "title": "（附录·选学）双曲三角函数基本内容",
          "brief": "双曲函数是与三角函数类似的一类函数：$\\sinh x=\\dfrac{e^x-e^{-x}}{2}$（指数函数的奇部），$\\cosh x=\\dfrac{e^x+e^{-x}}{2}$（偶部），$\\tanh x=\\dfrac{\\sinh x}{\\cosh x}$ 等。基本恒等式 $\\cosh^2x-\\sinh^2x=1$；$(\\sinh x)'=\\cosh x$，$(\\cosh x)'=\\sinh x$；反双曲函数 $\\operatorname{arsinh}x=\\ln(x+\\sqrt{x^2+1})$。讲义中 $\\operatorname{sh},\\operatorname{ch}$ 即 $\\sinh,\\cosh$ 的简写。",
          "body": [
            "六个函数的指数定义：$\\sinh x=\\dfrac{e^x-e^{-x}}{2}$，$\\cosh x=\\dfrac{e^x+e^{-x}}{2}$，$\\tanh x=\\dfrac{e^x-e^{-x}}{e^x+e^{-x}}$，$\\coth x=\\dfrac{e^x+e^{-x}}{e^x-e^{-x}}$（$x\\neq0$），$\\operatorname{sech}x=\\dfrac{1}{\\cosh x}=\\dfrac{2}{e^x+e^{-x}}$，$\\operatorname{csch}x=\\dfrac{1}{\\sinh x}=\\dfrac{2}{e^x-e^{-x}}$（$x\\neq0$）。",
            "奇偶性：$\\cosh x$ 与 $\\operatorname{sech}x$ 是偶函数，其余（$\\sinh,\\tanh,\\coth,\\operatorname{csch}$）是奇函数。",
            "复数三角定义：$\\sinh x=-i\\sin(ix)$，$\\cosh x=\\cos(ix)$，$\\tanh x=-i\\tan(ix)$，$\\coth x=i\\cot(ix)$，$\\operatorname{sech}x=\\sec(ix)$，$\\operatorname{csch}x=i\\csc(ix)$（$i^2=-1$）。",
            "常用恒等式：$\\cosh x+\\sinh x=e^x$，$\\cosh x-\\sinh x=e^{-x}$（类比欧拉公式）；$\\cosh^2x-\\sinh^2x=1$（类比勾股恒等式）；$\\operatorname{sech}^2x=1-\\tanh^2x$，$\\operatorname{csch}^2x=\\coth^2x-1$。",
            "导数表：$(\\sinh x)'=\\cosh x$，$(\\cosh x)'=\\sinh x$，$(\\tanh x)'=\\operatorname{sech}^2x$，$(\\coth x)'=-\\operatorname{csch}^2x$，$(\\operatorname{sech}x)'=-\\tanh x\\operatorname{sech}x$，$(\\operatorname{csch}x)'=-\\coth x\\operatorname{csch}x$；$(\\operatorname{arsinh}x)'=\\dfrac{1}{\\sqrt{x^2+1}}$，$(\\operatorname{arcosh}x)'=\\dfrac{1}{\\sqrt{x^2-1}}$（$x>1$），$(\\operatorname{artanh}x)'=\\dfrac{1}{1-x^2}$（$|x|<1$）。",
            "积分表：$\\int\\sinh x\\,dx=\\cosh x+C$，$\\int\\cosh x\\,dx=\\sinh x+C$，$\\int\\tanh x\\,dx=\\ln(\\cosh x)+C$。",
            "反双曲函数的对数表示：$\\operatorname{arsinh}x=\\ln(x+\\sqrt{x^2+1})$；$\\operatorname{arcosh}x=\\ln(x+\\sqrt{x^2-1})$（$x\\ge1$）；$\\operatorname{artanh}x=\\dfrac12\\ln\\dfrac{1+x}{1-x}$；$\\operatorname{arcoth}x=\\dfrac12\\ln\\dfrac{x+1}{x-1}$（$|x|>1$）。",
            "图 1（文字概述）：英文 Wikipedia 截图，列出 hyperbolic sine（sinh）、cosine（cosh）、tangent（tanh）、cotangent（coth）、secant（sech）、cosecant（csch/cosech）各名称及其 IPA 音标发音。内容摘自 Wikipedia「Hyperbolic functions」。双曲函数的公式遇到一个记一个就行，不用全背。"
          ],
          "formulas": [
            "\\sinh x=\\frac{e^x-e^{-x}}{2},\\qquad \\cosh x=\\frac{e^x+e^{-x}}{2}",
            "\\cosh^2x-\\sinh^2x=1",
            "\\frac{d}{dx}\\sinh x=\\cosh x,\\qquad \\frac{d}{dx}\\cosh x=\\sinh x",
            "\\operatorname{arsinh}x=\\ln\\left(x+\\sqrt{x^2+1}\\right)"
          ],
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 10–13 页"
        }
      ],
      "examples": [
        {
          "id": "pe-9-2-01",
          "sectionId": "pk-9-2",
          "label": "例 2.1",
          "problem": "求解微分方程 $y'=-ky$，其中常数 $k>0$。",
          "solution": [
            "当 $y\\neq0$ 时，分离变量得 $\\dfrac{dy}{y}=-k\\,dx$，两边积分得 $\\ln|y|=-kx+C_1$（$C_1$ 为任意常数），即 $|y|=e^{C_1}\\cdot e^{-kx}$。",
            "去绝对值得 $y=\\pm e^{C_1}\\cdot e^{-kx}$。当 $C_1\\in(-\\infty,+\\infty)$ 时，$\\pm e^{C_1}\\in(-\\infty,+\\infty)\\setminus\\{0\\}$，故令 $C_2=\\pm e^{C_1}$，可写成 $y(x)=C_2e^{-kx}$（$C_2\\neq0$）。",
            "另一方面 $y\\equiv0$ 显然也是方程的解，它可表示成 $y=C_2e^{-kx}$（$C_2=0$）。将此解与上式合并，得通解 $y(x)=Ce^{-kx}$（$C$ 为任意常数）。"
          ],
          "answer": "$y=Ce^{-kx}$（$C$ 为任意常数）",
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 13 页"
        },
        {
          "id": "pe-9-2-02",
          "sectionId": "pk-9-2",
          "label": "例 2.2",
          "problem": "求解微分方程 $y'=4xy$。",
          "solution": [
            "当 $y\\neq0$ 时，分离变量得 $\\dfrac{dy}{y}=4x\\,dx$，两边积分 $\\int\\dfrac{dy}{y}=\\int4x\\,dx$。",
            "得 $\\ln|y|=2x^2+C_1$，即 $|y|=e^{C_1}\\cdot e^{2x^2}$（$C_1$ 为任意常数）。",
            "与上一例同理，最后所求通解为 $y=Ce^{2x^2}$（$C$ 为任意常数），这包含了 $y\\equiv0$ 的情况。"
          ],
          "answer": "$y=Ce^{2x^2}$（$C$ 为任意常数）",
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 13–14 页"
        },
        {
          "id": "pe-9-2-03",
          "sectionId": "pk-9-2",
          "label": "例 2.3",
          "problem": "求 $\\dfrac{dy}{dx}=\\sqrt[4]{y^3}$（$0\\le y<+\\infty$）的全部解，并作积分曲线的图形。",
          "solution": [
            "当 $y\\neq0$ 时，分离变量得 $\\dfrac{dy}{\\sqrt[4]{y^3}}=dx$，两边积分得 $4\\sqrt[4]{y}=x+C$。",
            "在 $y>0$ 的区间上，令 $c=-C$，解为 $y=(x-c)^4/256$，且 $x>c$。由于 $y'=y^{3/4}\\ge0$，解单调不减。一旦在 $c$ 处从零开始变为正值，其左侧只能恒为零。",
            "对任意 $c\\in\\mathbb R$，令 $y=0$（$x\\le c$），$y=(x-c)^4/256$（$x>c$）。拼接处两边导数均为零，因此拼接解在全实轴满足方程。另有恒零解。",
            "图形由横轴及一族沿横轴保持为零、随后以水平切线向上离开的曲线组成。对任意初值点 $(x_0,0)$，可选任意 $c\\ge x_0$ 作为离开零轴的时刻。",
            "由此看出：过上半平面内任一点，局部范围内有且只有一条积分曲线通过，即满足 $y(x_0)=y_0$（$y_0>0$）的解局部唯一；而过 $x$ 轴上任一点，满足 $y(x_1)=0$ 的解不局部唯一。这一现象将在本章 §3 中做一般性讨论。"
          ],
          "answer": "全实轴解为 $y\\equiv0$ 与 $y=(\\max\\{x-c,0\\})^4/256$（$c\\in\\mathbb R$）；任意区间上的解为这些函数在相应区间的限制。",
          "editorNote": "讲义原文「又 y=0 时 √y=0」中的根式有误，方程右端为 $\\sqrt[4]{y^3}$，应为「$y=0$ 时 $\\sqrt[4]{y^3}=0$」，已更正。",
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 14–15 页"
        },
        {
          "id": "pe-9-2-04",
          "sectionId": "pk-9-2",
          "label": "例 2.4",
          "problem": "有一圆柱形油罐，高 20 m，直径 20 m，装满汽油。油罐底部有一直径为 10 cm 的出口，问打开出口阀后需多少时间，罐内的油全部流完。",
          "solution": [
            "设 $t$ 时刻罐内油面高度为 $h(t)$（cm），油的体积 $V(t)=\\pi(1000)^2h(t)$（cm³）。考虑 $t$ 到 $t+dt$ 内的等量关系：油体积的改变量 = 自出口处流出的量，其中 $dV(t)=\\pi(1000)^2h'(t)dt$。",
            "由水力学定律，液体从距自由面深度为 $h$ 的孔流出时流速为 $v=c\\sqrt{2gh}$（$c=0.6$），故流出的量近似为 $\\pi\\cdot5^2\\cdot0.6\\sqrt{2gh}\\,dt\\approx664\\pi\\sqrt h\\,dt$。",
            "注意 $h(t)$ 递减（$h'(t)<0$），得微分方程 $-\\pi(1000)^2h'(t)=664\\pi\\sqrt h$。",
            "分离变量得 $\\dfrac{dh}{\\sqrt h}=-\\dfrac{664}{(1000)^2}dt$，积分得 $2\\sqrt{h(t)}=-\\dfrac{664}{(1000)^2}t+C$。",
            "由 $h(0)=2000$ 代入求得 $C=2\\sqrt{2000}\\approx89.4$，所以 $\\sqrt{h(t)}=-\\dfrac{332}{(1000)^2}t+44.7$。",
            "油流完时 $h(t)=0$，代入得 $t=\\dfrac{(1000)^2}{332}\\times44.7=134639$（s）$\\approx37.4$（h），即经过将近 37.4 小时油全部流完。"
          ],
          "answer": "$t\\approx134639\\ \\mathrm{s}\\approx37.4\\ \\mathrm{h}$",
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 14–15 页"
        },
        {
          "id": "pe-9-2-05",
          "sectionId": "pk-9-2",
          "label": "例 2.5",
          "problem": "求 $y'=\\sin(x+y+1)$ 的全部解。",
          "solution": [
            "令 $z=x+y+1$（类型 1 换元），则 $z'=1+y'=1+\\sin z$。",
            "当 $\\sin z\\neq-1$ 即 $z\\neq2k\\pi+\\dfrac{3\\pi}{2}$（$k=0,\\pm1,\\pm2,\\cdots$）时，分离变量并积分得 $\\int\\dfrac{dz}{1+\\sin z}=\\int dx$，即 $-\\tan\\left(\\dfrac{\\pi}{4}-\\dfrac z2\\right)=x+C$。",
            "将 $z$ 用 $x,y$ 表示，得原方程的通积分 $x+C+\\tan\\left(\\dfrac{\\pi}{4}-\\dfrac{x+y+1}{2}\\right)=0$（$C$ 为任意常数）。",
            "又可看出 $z\\equiv\\dfrac{3\\pi}{2}+2k\\pi$ 也是原方程的解，故还有特解 $x+y+1\\equiv\\dfrac{3\\pi}{2}+2k\\pi$（$k=0,\\pm1,\\pm2,\\cdots$），这些特解不在上述通解当中。"
          ],
          "answer": "通积分 $x+C+\\tan\\left(\\dfrac{\\pi}{4}-\\dfrac{x+y+1}{2}\\right)=0$；特解 $x+y+1\\equiv\\dfrac{3\\pi}{2}+2k\\pi$",
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 16 页"
        },
        {
          "id": "pe-9-2-06",
          "sectionId": "pk-9-2",
          "label": "例 2.6",
          "problem": "求解方程 $xy'=y+xe^{\\frac yx}$（$x>0$）。",
          "solution": [
            "首先将方程写作 $y'=\\dfrac yx+e^{\\frac yx}$（$x>0$），是齐次方程。",
            "令 $u=y/x$，则 $y=xu$，$y'=u+xu'$，方程化为 $u+xu'=u+e^u$，即 $xu'=e^u$（$x>0$）。",
            "这是变量分离方程：$\\dfrac{du}{e^u}=\\dfrac{dx}{x}$，两端积分得 $-e^{-u}=\\ln x+C$（$C$ 为任意常数）。",
            "换回原变量，得原方程的通积分 $\\ln x+e^{-\\frac yx}=C$（最后不容易找出显函数表达式就不用找了）。"
          ],
          "answer": "通积分 $\\ln x+e^{-\\frac yx}=C$（$x>0$）",
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 17–18 页"
        },
        {
          "id": "pe-9-2-07",
          "sectionId": "pk-9-2",
          "label": "例 2.7",
          "problem": "求解方程 $xy'=\\sqrt{x^2-y^2}+y$（$x>0$）。",
          "solution": [
            "方程可改写为 $y'=\\sqrt{1-\\left(\\dfrac yx\\right)^2}+\\dfrac yx$，是齐次方程。",
            "令 $u=y/x$，则 $y=xu$，$y'=u+xu'$，方程化为 $u+xu'=\\sqrt{1-u^2}+u$，即 $\\dfrac{du}{dx}=\\dfrac{\\sqrt{1-u^2}}{x}$。",
            "当 $u\\neq\\pm1$ 时，分离变量再积分：$\\int\\dfrac{du}{\\sqrt{1-u^2}}=\\int\\dfrac{dx}{x}$，得 $\\arcsin u+C_1=\\ln x$，即 $x=e^{C_1}\\cdot e^{\\arcsin u}=Ce^{\\arcsin u}$（$C>0$）。",
            "又 $u\\equiv\\pm1$（$x>0$）也是方程的解。",
            "最终将 $u$ 换成 $y/x$（换元法的老问题：写答案时记得换回原变量），得原方程的解为 $x=Ce^{\\arcsin(y/x)}$（$x>0,C>0$）及 $y=\\pm x$（$x>0$）。"
          ],
          "answer": "$x=Ce^{\\arcsin(y/x)}$（$x>0,\\ C>0$）及 $y=\\pm x$（$x>0$）",
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 18 页"
        },
        {
          "id": "pe-9-2-08",
          "sectionId": "pk-9-2",
          "label": "例 2.8",
          "problem": "求解方程 $y'=\\dfrac{2x+y+1}{4x+2y-3}$。",
          "solution": [
            "这是类型 3 方程，分子分母中 $x,y$ 项的系数成比例（$\\Delta=0$ 且 $a_1,b_1$ 都非零），故令 $z=2x+y$（分子去掉常数项，最关键一步）。",
            "则 $z'=2+y'=2+\\dfrac{z+1}{2z-3}=\\dfrac{5(z-1)}{2z-3}$。",
            "分离变量并积分：$\\int\\dfrac{2z-3}{z-1}dz=\\int5\\,dx$，即 $2z-\\ln|z-1|=5x+C_1$，由此可求出通积分 $z-1=Ce^{2z-5x}$。",
            "再用 $x,y$ 表示 $z$（$2z-5x=2y-x$），得原方程的通积分 $2x+y-1=Ce^{2y-x}$（$C$ 为任意常数）。"
          ],
          "answer": "通积分 $2x+y-1=Ce^{2y-x}$（$C$ 为任意常数）",
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 20 页"
        },
        {
          "id": "pe-9-2-09",
          "sectionId": "pk-9-2",
          "label": "例 2.9",
          "problem": "求解微分方程 $\\dfrac{dy}{dx}+xy=x$（分别用常数变易法与积分因子法）。",
          "solution": [
            "方法一（常数变易法）：先解对应的齐次方程 $\\dfrac{dy}{dx}+xy=0$，分离变量得 $\\dfrac{dy}{y}=-x\\,dx$，积分得 $\\ln|y|=-\\dfrac12x^2+C_1$，即齐次通解 $y=Ce^{-\\frac12x^2}$。",
            "令 $y(x)=u(x)e^{-\\frac12x^2}$，求导得 $y'=u'e^{-\\frac12x^2}-xu\\,e^{-\\frac12x^2}$，代入原方程：$u'e^{-\\frac12x^2}-xu\\,e^{-\\frac12x^2}+xu\\,e^{-\\frac12x^2}=x$，整理得 $u'(x)=xe^{\\frac12x^2}$。",
            "解得 $u(x)=e^{\\frac12x^2}+C$，于是原方程的通解 $y=\\left(e^{\\frac12x^2}+C\\right)e^{-\\frac12x^2}=1+Ce^{-\\frac12x^2}$。",
            "方法二（积分因子法）：标准形式中 $P(x)=x,\\ Q(x)=x$，取 $k(x)=\\dfrac12x^2$（$k'=P$），两边同乘积分因子 $\\mu(x)=e^{\\frac12x^2}$：$e^{\\frac12x^2}y'+e^{\\frac12x^2}\\cdot xy=e^{\\frac12x^2}\\cdot x$，左端恰为 $\\left(e^{\\frac12x^2}y\\right)'=xe^{\\frac12x^2}$。",
            "积分得 $e^{\\frac12x^2}y=\\int xe^{\\frac12x^2}dx=e^{\\frac12x^2}+C$，故通解为 $y=1+Ce^{-\\frac12x^2}$（$C$ 为任意常数）。",
            "问题：两种方法有什么不同点？请读者思考。"
          ],
          "answer": "$y=1+Ce^{-\\frac12x^2}$（$C$ 为任意常数）",
          "editorNote": "讲义方法二最后一步原文写「方程通解为 y=1+Ce^{x²/2}」，指数漏了负号；由 $e^{x^2/2}y=e^{x^2/2}+C$ 两边除以 $e^{x^2/2}$ 应得 $y=1+Ce^{-x^2/2}$（与方法一结果一致），已更正。",
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 22–24 页"
        },
        {
          "id": "pe-9-2-10",
          "sectionId": "pk-9-2",
          "label": "例 2.10",
          "problem": "设有一 RL 串联电路（图 9.2，文字概述：电源 $E$、开关 K、电感 $L$（线圈符号）与电阻 $R$（矩形符号）构成单回路，回路电流为 $I(t)$），其中电阻 $R$、电感 $L$ 及电源电压降 $E$ 都是正的常数。求开关 K 合上后电路中的电流 $I$ 随时间 $t$ 的变化规律 $I(t)$。",
          "solution": [
            "由基尔霍夫定律可得方程 $L\\dfrac{dI}{dt}+RI=E$（(9.20)），这是一阶线性非齐次方程。",
            "其对应的齐次方程 $L\\dfrac{dI}{dt}+RI=0$ 的通解为 $I(t)=Ce^{-\\frac RLt}$（$C$ 为任意常数）。",
            "令 $I(t)=u(t)e^{-\\frac RLt}$（$u(t)$ 为新的未知函数），则 $I'(t)=\\left[u'(t)-\\dfrac RLu\\right]e^{-\\frac RLt}$，代入 (9.20) 化简得 $u'(t)=\\dfrac EL e^{\\frac RLt}$。",
            "积分得 $u(t)=\\dfrac ER e^{\\frac RLt}+C$，代回得 $I(t)=\\dfrac ER+Ce^{-\\frac RLt}$（$C$ 为任意常数）。",
            "再由初值条件 $I(0)=0$ 推出 $C=-\\dfrac ER$，故 $I(t)=\\dfrac ER\\left(1-e^{-\\frac RLt}\\right)$。可见当 $t\\to+\\infty$ 时，$I(t)\\to E/R$。"
          ],
          "answer": "$I(t)=\\dfrac ER\\left(1-e^{-\\frac RLt}\\right)$；$t\\to+\\infty$ 时 $I(t)\\to E/R$",
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 24–25 页"
        },
        {
          "id": "pe-9-2-11",
          "sectionId": "pk-9-2",
          "label": "例 2.11",
          "problem": "求解伯努利方程 $\\dfrac{dy}{dx}+P(x)y=Q(x)y^{\\alpha}$（$\\alpha\\neq0,1$，$\\alpha$ 为常数），其中 $P(x),Q(x)$ 在区间 $(a,b)$ 上连续。",
          "solution": [
            "当 $y\\neq0$ 时用 $y^{\\alpha}$ 除方程两端，得 $y^{-\\alpha}\\dfrac{dy}{dx}+P\\cdot y^{1-\\alpha}=Q(x)$。",
            "注意 $y^{-\\alpha}\\dfrac{dy}{dx}=\\dfrac{1}{1-\\alpha}\\cdot\\dfrac{d}{dx}\\left(y^{1-\\alpha}\\right)$，令 $z=y^{1-\\alpha}$，上式为 $\\dfrac{1}{1-\\alpha}\\dfrac{dz}{dx}+P(x)z=Q(x)$。",
            "即 $\\dfrac{dz}{dx}+(1-\\alpha)P(x)z=(1-\\alpha)Q(x)$，这是关于函数 $z(x)$ 的线性微分方程。",
            "先（用常数变易法或积分因子法）求出 $z(x)$，再由 $y=z^{\\frac{1}{1-\\alpha}}$ 求 $y(x)$。"
          ],
          "answer": "令 $z=y^{1-\\alpha}$ 化为线性方程 $z'+(1-\\alpha)P(x)z=(1-\\alpha)Q(x)$，求出 $z$ 后 $y=z^{\\frac{1}{1-\\alpha}}$",
          "source": "chap9-1-and-chap9-2-part1.pdf",
          "pages": "第 25 页"
        },
        {
          "id": "pe-9-2-12",
          "sectionId": "pk-9-2",
          "label": "例 1.1（全微分方程）",
          "problem": "求解微分方程 $2xy^4\\,dx+4x^2y^3\\,dy=0$。",
          "solution": [
            "容易看出方程左端为函数 $u(x,y)=x^2y^4$ 的全微分，因而有 $d(x^2y^4)=0$。",
            "故其通积分为 $x^2y^4=C$（$C$ 为任意常数）。"
          ],
          "answer": "$x^2y^4=C$（$C$ 为任意常数）",
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 4 页"
        },
        {
          "id": "pe-9-2-13",
          "sectionId": "pk-9-2",
          "label": "例 1.2（全微分方程）",
          "problem": "求解微分方程 $(x\\cos y+2xy^2)dx+\\left(-\\dfrac12x^2\\sin y+2x^2y+y^2\\right)dy=0$。",
          "solution": [
            "因为 $\\dfrac{\\partial P}{\\partial y}=-x\\sin y+4xy=\\dfrac{\\partial Q}{\\partial x}$（$(x,y)\\in\\mathbf R^2$），且它们在全平面上连续，所以此方程为全微分方程。",
            "求原函数：由 $\\dfrac{\\partial u}{\\partial x}=P(x,y)=x\\cos y+2xy^2$ 对 $x$ 积分得 $u(x,y)=\\dfrac12x^2\\cos y+x^2y^2+\\varphi(y)$（$\\varphi(y)$ 为待定可微函数）。",
            "上式对 $y$ 求偏导：$\\dfrac{\\partial u}{\\partial y}=-\\dfrac12x^2\\sin y+2x^2y+\\varphi'(y)$；另一方面 $\\dfrac{\\partial u}{\\partial y}=Q(x,y)=-\\dfrac12x^2\\sin y+2x^2y+y^2$。",
            "比较两式得 $\\varphi'(y)=y^2$，因而 $\\varphi(y)=\\dfrac13y^3$（省略积分常数不影响通积分的表示式），故 $u(x,y)=\\dfrac12x^2\\cos y+x^2y^2+\\dfrac13y^3$。",
            "原方程的通积分为 $\\dfrac12x^2\\cos y+x^2y^2+\\dfrac13y^3=C$（$C$ 为任意常数）。求全微分方程通积分的过程和求原函数的过程完全一样。"
          ],
          "answer": "$\\dfrac12x^2\\cos y+x^2y^2+\\dfrac13y^3=C$（$C$ 为任意常数）",
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 4–5 页"
        },
        {
          "id": "pe-9-2-14",
          "sectionId": "pk-9-2",
          "label": "例 1.3（积分因子）",
          "problem": "考虑微分方程 $\\left(x-y\\sqrt{1+x^2}\\right)dx-x\\sqrt{1+x^2}\\,dy=0$，试用积分因子法求解。",
          "solution": [
            "由于 $\\dfrac{\\partial P}{\\partial y}\\neq\\dfrac{\\partial Q}{\\partial x}$，该方程不是全微分方程。",
            "但在方程两边乘 $\\dfrac{1}{\\sqrt{1+x^2}}$，得 $\\left(\\dfrac{x}{\\sqrt{1+x^2}}-y\\right)dx-x\\,dy=0$，此时方程就是一个全微分方程。",
            "不难看出其通积分为 $\\sqrt{1+x^2}-xy=C$。",
            "更重要的是，它也是原方程的通积分：新方程和原方程只相差一个非零乘子，所以它们的解不变，这一点和一般方程是类似的。"
          ],
          "answer": "$\\sqrt{1+x^2}-xy=C$（积分因子 $\\mu=\\dfrac{1}{\\sqrt{1+x^2}}$）",
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 5 页"
        },
        {
          "id": "pe-9-2-15",
          "sectionId": "pk-9-2",
          "label": "例 1.4（积分因子）",
          "problem": "求解方程 $(2xy^2-y)dx+(x+3y^3)dy=0$。",
          "solution": [
            "首先直接验证是否是全微分方程：$\\dfrac{\\partial N}{\\partial x}-\\dfrac{\\partial M}{\\partial y}=1-(4xy-1)=2(1-2xy)\\neq0$，因而方程不是全微分方程。",
            "但 $\\dfrac{\\partial N/\\partial x-\\partial M/\\partial y}{M}=\\dfrac{2(1-2xy)}{2xy^2-y}=-\\dfrac2y$ 只依赖于 $y$，故方程有只依赖于 $y$ 的积分因子 $\\mu(y)=e^{\\int_1^y-\\frac2t dt}=e^{-2\\ln|y|}=\\dfrac{1}{y^2}$（$y\\neq0$）。",
            "以 $\\mu(y)=\\dfrac{1}{y^2}$ 乘原方程两边，得全微分方程 $\\left(2x-\\dfrac1y\\right)dx+\\left(\\dfrac{x}{y^2}+3y\\right)dy=0$，即 $2x\\,dx+3y\\,dy+\\dfrac{x\\,dy-y\\,dx}{y^2}=0$。",
            "容易观察出通积分为 $x^2+\\dfrac32y^2-\\dfrac xy=C$（$C$ 为任意常数）。",
            "脚注：命题 1.2 只能适用于此种情况；若算出的商还出现 $x$，就尝试另一个商 $\\dfrac{\\partial M/\\partial y-\\partial N/\\partial x}{N}$ 是否只依赖 $x$；两条路都走不通则目前没有更好的办法。"
          ],
          "answer": "$x^2+\\dfrac32y^2-\\dfrac xy=C$（积分因子 $\\mu=\\dfrac{1}{y^2}$）",
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 7 页"
        },
        {
          "id": "pe-9-2-16",
          "sectionId": "pk-9-2",
          "label": "例 1.5（观察法求积分因子）",
          "problem": "求解 $(x-y)dx+(x+y)dy=0$。",
          "solution": [
            "重组左端：$(x-y)dx+(x+y)dy=(x\\,dx+y\\,dy)-(y\\,dx-x\\,dy)=\\dfrac12d(x^2+y^2)-(x^2+y^2)d\\arctan\\dfrac xy$。",
            "容易看出 $\\mu(x,y)=\\dfrac{1}{x^2+y^2}$（$(x,y)\\neq(0,0)$）是一个积分因子。用它乘方程两边：$\\dfrac12\\cdot\\dfrac{d(x^2+y^2)}{x^2+y^2}-d\\arctan\\dfrac xy=d\\left(\\ln\\sqrt{x^2+y^2}-\\arctan\\dfrac xy\\right)=0$。",
            "由此得原方程的隐式解 $\\sqrt{x^2+y^2}=Ce^{\\arctan\\frac xy}$（$y\\neq0$，常数 $C>0$）。"
          ],
          "answer": "$\\sqrt{x^2+y^2}=Ce^{\\arctan\\frac xy}$（$y\\neq0$，$C>0$）",
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 8 页"
        },
        {
          "id": "pe-9-2-17",
          "sectionId": "pk-9-2",
          "label": "例 1.6（可降阶）",
          "problem": "求解方程 $y''=\\sqrt{1+(y')^2}$。",
          "solution": [
            "方程不显含未知函数 $y$，令 $z=y'$，则方程降为一阶方程 $z'=\\sqrt{1+z^2}$。",
            "用分离变量法（基本积分表：$\\int\\dfrac{dx}{\\sqrt{x^2+a^2}}=\\ln(x+\\sqrt{x^2+a^2})+C$）求出通积分 $\\ln\\left(z+\\sqrt{1+z^2}\\right)=x+C_1$（$C_1$ 为任意常数）。",
            "亦即 $z=\\operatorname{sh}(x+C_1)$（参考双曲函数附录：$\\operatorname{sh}$ 就是 $\\sinh$，$\\operatorname{ch}$ 就是 $\\cosh$）。",
            "注意 $z=y'$，于是 $\\dfrac{dy}{dx}=\\operatorname{sh}(x+C_1)$，两端积分得原方程的通解 $y(x)=\\operatorname{ch}(x+C_1)+C_2$（$C_1,C_2$ 为任意常数）。"
          ],
          "answer": "$y=\\operatorname{ch}(x+C_1)+C_2$（$C_1,C_2$ 为任意常数）",
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 9 页"
        },
        {
          "id": "pe-9-2-18",
          "sectionId": "pk-9-2",
          "label": "例 1.7（可降阶初值问题）",
          "problem": "求初值问题 $\\begin{cases}1+y'^2=2yy'',\\\\ y(1)=1,\\ y'(1)=-1\\end{cases}$ 的解。",
          "solution": [
            "方程中不显含自变量 $x$，令 $p=y'$ 并将 $y$ 看作自变量，有 $y''=p\\dfrac{dp}{dy}$，代入方程得关于 $p$ 的一阶方程 $1+p^2=2yp\\dfrac{dp}{dy}$。",
            "这是变量分离方程：$\\dfrac{2p}{1+p^2}dp=\\dfrac1y dy$。左边积分得 $\\ln|1+p^2|$，右边积分得 $\\ln|y|+C$，合并得 $\\ln|1+p^2|=\\ln|y|+C$。",
            "两边取指数得 $1+p^2=C_1y$（$C_1=e^C>0$；讲义说明右边可吸收常数正负号后简记 $C_1$ 为任意常数），这就是该微分方程的通积分。",
            "由初值条件 $y=1$ 时 $p=-1$，定出 $C_1=2$，因而 $p^2=2y-1$；注意初值条件 $p=-1<0$，取 $p=-\\sqrt{2y-1}$。",
            "于是 $y(x)$ 满足一阶方程 $\\dfrac{dy}{dx}=-\\sqrt{2y-1}$，再次用分离变量法得 $\\sqrt{2y-1}=-x+C_2$（$C_2$ 为任意常数）。",
            "利用初值条件 $y(1)=1$ 得 $C_2=2$，故所求特解为 $\\sqrt{2y-1}=2-x$，即 $y=\\dfrac12(x^2-4x+5)$。"
          ],
          "answer": "$y=\\dfrac12\\left(x^2-4x+5\\right)$",
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 10 页"
        }
      ]
    },
    {
      "id": "pk-9-3",
      "chapterId": "pk-ch9",
      "number": "9.3",
      "title": "微分方程解的存在和唯一性定理",
      "intro": "大多数微分方程不能用初等积分法求解，自然要问：初值问题（柯西问题）$y'=f(x,y)$，$y(x_0)=y_0$ 的解是否存在？有解时有多少个？本节为简版讲义，先引入利普希茨（Lipschitz）条件，给出初值问题存在局部唯一解的充分条件（定理 2.1，证明从略），再说明初值问题与积分方程的等价性，重点总结皮卡（Picard）逐次逼近序列的构造方法：在连续与利普希茨条件下皮卡序列一致收敛于唯一解，这同时给出了一种迭代求近似解的数值方法。",
      "sources": [
        "chap9-2-part2-and-chap9-3-chap9-4.pdf"
      ],
      "cards": [
        {
          "id": "pc-9-3-01",
          "sectionId": "pk-9-3",
          "kind": "definition",
          "title": "问题的提出与利普希茨（Lipschitz）条件",
          "brief": "前面介绍的初等积分法只能求解几类特殊的一阶方程，大多数微分方程不能用初等积分法求解。于是问：初值问题（柯西问题）$\\begin{cases}y'=f(x,y),\\\\ y(x_0)=y_0\\end{cases}$（(9.47)）的解是否存在？有解时有多少个？若理论上肯定有唯一解，即使不能初等求解，也可设法求近似解。关键概念是利普希茨条件：$|f(x,y_1)-f(x,y_2)|\\le L|y_1-y_2|$。",
          "body": [
            "动机：那些不能用初等积分法求解的微分方程，到底有没有解？人们尤其关心满足初值条件的解。若能在理论上肯定初值问题有唯一的解，那么尽管不能用初等积分法求解，仍可设法用其他方法求它的近似解。本节着重介绍解的存在和唯一性定理的利普希茨充分条件，以及皮卡逐次逼近法。",
            "注意：(9.47) 并不能代表所有的一阶常微分方程，一阶方程的一般形式是 $F(x,y,y')=0$。",
            "利普希茨条件的定义：若函数 $f(x,y)$ 在区域 $D$ 内满足 $|f(x,y_1)-f(x,y_2)|\\le L|y_1-y_2|$（$(x,y_i)\\in D$，$i=1,2$），其中 $L$ 为常数，则称 $f(x,y)$ 在区域 $D$ 内对 $y$ 满足利普希茨（Lipschitz）条件，$L$ 称为利普希茨常数。",
            "历史注记：19 世纪 20 年代，柯西第一个给出了初值问题 (9.47) 存在唯一解的充分条件（为此后人把初值问题也称为柯西问题）；1876 年，利普希茨给出了比柯西条件更弱的充分条件；1893 年，皮卡（Picard）在利普希茨条件下用逐次逼近法对存在唯一性定理给出了新的证明。皮卡逐次逼近法在证明定理的同时也给出了求解的一种方法，因此无论在理论上或应用上均受重视。",
            "简版讲义说明：本节只整理一些重要内容，不够全面，遇不清楚的内容请自行看书学习；有关存在唯一性定理的证明不作为教学基本要求，但皮卡序列的构造应当知道，重点在于如何构造皮卡序列。"
          ],
          "formulas": [
            "\\begin{cases}y'=f(x,y),\\\\ y(x_0)=y_0\\end{cases}\\tag{9.47}",
            "|f(x,y_1)-f(x,y_2)|\\le L|y_1-y_2|,\\quad (x,y_i)\\in D,\\ i=1,2"
          ],
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 14 页"
        },
        {
          "id": "pc-9-3-02",
          "sectionId": "pk-9-3",
          "kind": "theorem",
          "title": "定理 2.1：微分方程解的存在和唯一性定理（皮卡定理）",
          "brief": "设初值问题 (9.47) 中的 $f(x,y)$ 在闭矩形域 $R=\\{(x,y)\\mid |x-x_0|\\le a,\\ |y-y_0|\\le b\\}$ 上连续，且对 $y$ 满足利普希茨条件，则初值问题 (9.47) 在区间 $[x_0-h,x_0+h]$ 上有且只有一个解，其中 $h=\\min(a,b/M)$，$M=\\max\\{|f(x,y)|\\mid (x,y)\\in R\\}$。",
          "body": [
            "条件的含义：$f$ 在闭矩形 $R$ 上连续保证 $M=\\max_R|f|$ 存在（有界性），利普希茨条件控制 $f$ 关于 $y$ 的变化速度，二者合起来保证局部存在性与唯一性。",
            "区间半径 $h=\\min(a,b/M)$：既要留在矩形横向范围 $|x-x_0|\\le a$ 内，又要保证解曲线不超出纵向范围 $|y-y_0|\\le b$（因为 $|y(x)-y_0|\\le M|x-x_0|$）。",
            "这是一个局部定理：只断言在以 $x_0$ 为中心、半径为 $h$ 的闭区间上存在唯一解。",
            "证明从略（简版讲义）：定理的证明不作为教学基本要求，其证明思想即下一卡的皮卡逐次逼近法——构造皮卡序列并证明它一致收敛到积分方程的唯一解。"
          ],
          "formulas": [
            "R=\\{(x,y)\\mid |x-x_0|\\le a,\\ |y-y_0|\\le b\\}",
            "h=\\min(a,b/M),\\quad M=\\max\\{|f(x,y)|\\mid (x,y)\\in R\\}",
            "y=\\varphi(x),\\quad x\\in[x_0-h,x_0+h]\\ \\text{（存在且唯一）}"
          ],
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 14 页"
        },
        {
          "id": "pc-9-3-03",
          "sectionId": "pk-9-3",
          "kind": "method",
          "title": "初值问题与积分方程的等价性",
          "brief": "初值问题 $y'=f(x,y)$，$y(x_0)=y_0$ 可写成等价的（解集一致的）积分方程 $y(x)=y_0+\\displaystyle\\int_{x_0}^{x}f(t,y(t))\\,dt$。等价性由微积分基本定理双向验证：解方程两边积分即得积分方程；积分方程对 $x$ 求导即得微分方程，且令 $x=x_0$ 自动满足初值条件。",
          "body": [
            "正向：若 $y(x)$ 满足 $y'(x)=f(x,y(x))$，$y(x_0)=y_0$，则由微积分基本定理 $y(x)-y(x_0)=\\displaystyle\\int_{x_0}^{x}y'(t)\\,dt=\\int_{x_0}^{x}f(t,y(t))\\,dt$，即得积分方程。",
            "反向：若 $y(x)=y_0+\\displaystyle\\int_{x_0}^{x}f(t,y(t))\\,dt$，对 $x$ 求导，由微积分基本定理得 $y'(x)=f(x,y(x))$；且令 $x=x_0$ 时积分为零，显然 $y(x_0)=y_0$。综上二者等价。",
            "积分方程的概念：这是本课程第一次接触积分方程——与微分方程类似，它用积分运算建立未知函数 $y$ 的等式关系，目的仍是求出满足条件的函数 $y(x)$。",
            "意义：把初值问题化为积分方程后，未知函数同时出现在等式两边，便于用逐次逼近（迭代）的方式构造解，这正是皮卡方法的出发点。"
          ],
          "formulas": [
            "y(x)=y_0+\\int_{x_0}^{x}f(t,y(t))\\,dt",
            "y(x)-y(x_0)=\\int_{x_0}^{x}y'(t)\\,dt=\\int_{x_0}^{x}f(t,y(t))\\,dt"
          ],
          "exampleIds": [
            "pe-9-3-01"
          ],
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 15 页"
        },
        {
          "id": "pc-9-3-04",
          "sectionId": "pk-9-3",
          "kind": "method",
          "title": "结论 2.1：皮卡序列构造方法的总结",
          "brief": "对初值问题 $y'=f(x,y)$，$y(x_0)=y_0$：① 写成等价积分方程 $y(x)=y_0+\\int_{x_0}^{x}f(t,y(t))\\,dt$；② 取初始迭代函数为常数函数 $y_0(x)\\equiv y_0$（$x\\in I$，通常 $I=[x_0-h,x_0+h]$）；③ 递归构造 $y_{n+1}(x)=y_0+\\int_{x_0}^{x}f(t,y_n(t))\\,dt$；④ 在 $f$ 连续且对 $y$ 满足利普希茨条件下，皮卡序列在 $I$ 上一致收敛，极限 $\\varphi(x)=\\lim\\limits_{n\\to\\infty}y_n(x)$ 就是初值问题的唯一解。",
          "body": [
            "第一步（等价积分方程）：将微分方程写成积分方程 $y(x)=y_0+\\displaystyle\\int_{x_0}^{x}f(t,y(t))\\,dt$。",
            "第二步（初始函数设定）：取初始迭代函数为常数函数 $y_0(x)\\equiv y_0$，$x\\in I$，其中 $I$ 是以 $x_0$ 为中心的适当闭区间（通常取 $I=[x_0-h,x_0+h]$）。",
            "第三步（递归构造）：对 $n\\ge 0$，定义皮卡迭代序列 $y_{n+1}(x)=y_0+\\displaystyle\\int_{x_0}^{x}f(t,y_n(t))\\,dt$，$x\\in I$，依次构造出 $y_1(x),y_2(x),\\cdots$。",
            "第四步（收敛性与解的存在性）：在 $f(x,y)$ 连续且满足关于 $y$ 的利普希茨条件下，可以证明皮卡序列在 $I$ 上一致收敛，其极限函数 $\\varphi(x)=\\lim\\limits_{n\\to\\infty}y_n(x)$ 就是积分方程（从而也是初值问题）的唯一解。",
            "这一构造方法不仅在理论上证明了初值问题解的存在与唯一性，同时也为实际问题提供了一种迭代求近似解的数值方法。讲义附注：感兴趣的同学可以运行代码 Picard Iteration.ipynb（高等数学 B2 2025 年春学期-07 班资料共享，码云 Gitee）。"
          ],
          "formulas": [
            "y_0(x)\\equiv y_0,\\quad x\\in I=[x_0-h,x_0+h]",
            "y_{n+1}(x)=y_0+\\int_{x_0}^{x}f(t,y_n(t))\\,dt,\\quad n\\ge 0",
            "\\varphi(x)=\\lim_{n\\to\\infty}y_n(x)"
          ],
          "exampleIds": [
            "pe-9-3-02"
          ],
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 16 页"
        }
      ],
      "examples": [
        {
          "id": "pe-9-3-01",
          "sectionId": "pk-9-3",
          "label": "例 2.1",
          "problem": "考虑初值问题 $\\begin{cases}y'(x)=y(x),\\\\ y(0)=1,\\end{cases}$ 写出其等价的积分方程，并验证解 $y(x)=e^x$ 满足该积分方程。",
          "solution": [
            "显然，初值问题的最终解为 $y(x)=e^x$。",
            "其等价的积分方程写作 $y(x)=1+\\displaystyle\\int_{0}^{x}y(t)\\,dt$。这是一个非常简单的积分方程，其中未知函数 $y$ 同时出现在等式两边。",
            "将 $y(x)=e^x$ 代入原积分方程：$1+\\displaystyle\\int_{0}^{x}e^t\\,dt=1+(e^x-1)=e^x$，验证成立。"
          ],
          "answer": "等价积分方程 $y(x)=1+\\displaystyle\\int_{0}^{x}y(t)\\,dt$；解 $y(x)=e^x$ 代入验证成立",
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 15 页"
        },
        {
          "id": "pe-9-3-02",
          "sectionId": "pk-9-3",
          "label": "例 2.2",
          "problem": "对初值问题 $\\begin{cases}y'=x^2+y^2,\\\\ y(0)=0,\\end{cases}$ 用皮卡迭代法构造序列的前三项 $y_1(x),y_2(x),y_3(x)$。",
          "solution": [
            "第一迭代：取初始近似 $y_0(x)\\equiv 0$，则 $y_1(x)=0+\\displaystyle\\int_{0}^{x}\\left[t^2+(0)^2\\right]dt=\\int_{0}^{x}t^2\\,dt=\\dfrac{x^3}{3}$。",
            "第二迭代：利用 $y_1(x)=\\dfrac{x^3}{3}$，则 $y_1(t)^2=\\left(\\dfrac{t^3}{3}\\right)^2=\\dfrac{t^6}{9}$，因此 $y_2(x)=0+\\displaystyle\\int_{0}^{x}\\left[t^2+\\dfrac{t^6}{9}\\right]dt=\\int_{0}^{x}t^2\\,dt+\\dfrac{1}{9}\\int_{0}^{x}t^6\\,dt$，得到 $y_2(x)=\\dfrac{x^3}{3}+\\dfrac{x^7}{63}$。",
            "第三迭代：利用 $y_2(t)=\\dfrac{t^3}{3}+\\dfrac{t^7}{63}$，计算其平方 $y_2(t)^2=\\left(\\dfrac{t^3}{3}+\\dfrac{t^7}{63}\\right)^2=\\dfrac{t^6}{9}+2\\cdot\\dfrac{t^3}{3}\\cdot\\dfrac{t^7}{63}+\\dfrac{t^{14}}{3969}=\\dfrac{t^6}{9}+\\dfrac{2t^{10}}{189}+\\dfrac{t^{14}}{3969}$。",
            "因此 $y_3(x)=\\displaystyle\\int_{0}^{x}\\left[t^2+\\dfrac{t^6}{9}+\\dfrac{2t^{10}}{189}+\\dfrac{t^{14}}{3969}\\right]dt$。分项积分：$\\displaystyle\\int_{0}^{x}t^2\\,dt=\\dfrac{x^3}{3}$，$\\int_{0}^{x}t^6\\,dt=\\dfrac{x^7}{7}$，$\\int_{0}^{x}t^{10}\\,dt=\\dfrac{x^{11}}{11}$，$\\int_{0}^{x}t^{14}\\,dt=\\dfrac{x^{15}}{15}$。",
            "于是 $y_3(x)=\\dfrac{x^3}{3}+\\dfrac{1}{9}\\cdot\\dfrac{x^7}{7}+\\dfrac{2}{189}\\cdot\\dfrac{x^{11}}{11}+\\dfrac{1}{3969}\\cdot\\dfrac{x^{15}}{15}=\\dfrac{x^3}{3}+\\dfrac{x^7}{63}+\\dfrac{2x^{11}}{2079}+\\dfrac{x^{15}}{59535}$。"
          ],
          "answer": "$y_1(x)=\\dfrac{x^3}{3}$，$y_2(x)=\\dfrac{x^3}{3}+\\dfrac{x^7}{63}$，$y_3(x)=\\dfrac{x^3}{3}+\\dfrac{x^7}{63}+\\dfrac{2x^{11}}{2079}+\\dfrac{x^{15}}{59535}$",
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 16–17 页"
        }
      ]
    },
    {
      "id": "pk-9-4",
      "chapterId": "pk-ch9",
      "number": "9.4",
      "title": "高阶线性微分方程：通解的结构",
      "intro": "实际应用中有许多高阶微分方程，本节讨论一类特殊的高阶方程——高阶线性方程，为简明起见着重讨论二阶情形，其结论都可自然推广到任意高阶。一般不能用初等积分法求高阶线性方程的通解，本节重点是通解的结构：先给出 $n$ 阶线性方程的定义与线性初值问题解的存在唯一性定理，再引进函数组线性相关与线性无关的概念和朗斯基（Wronskian）行列式判别法，然后证明齐次方程解的叠加原理、解组线性相关性与朗斯基行列式的充要关系，得到二阶及 $n$ 阶线性齐次方程通解的结构定理（通解包含一切解），最后讨论非齐次方程：两解之差是齐次解、非齐次通解 = 齐次通解 + 一个特解，以及非齐次项的叠加原理。具体解法见下一节。",
      "sources": [
        "chap9-2-part2-and-chap9-3-chap9-4.pdf"
      ],
      "cards": [
        {
          "id": "pc-9-4-01",
          "sectionId": "pk-9-4",
          "kind": "definition",
          "title": "定义 3.1：$n$ 阶线性微分方程；齐次与非齐次",
          "brief": "$n$ 阶线性微分方程是形如 $y^{(n)}+p_1(x)y^{(n-1)}+\\cdots+p_{n-1}(x)y'+p_n(x)y=f(x)$（(9.58)）的方程，其中 $p_i(x)$ 在区间 $(a,b)$ 上连续。特别地，二阶线性方程为 $y''+p(x)y'+q(x)y=f(x)$（(9.59)）。$f(x)\\not\\equiv 0$ 时称非齐次方程；$f(x)\\equiv 0$ 时称相应于 (9.59) 的齐次方程。",
          "body": [
            "线性方程的特点：未知函数 $y$ 及其各阶导数都以一次幂出现，且最高阶导数 $y^{(n)}$ 的系数为 1（已规范化）。",
            "二阶情形：$y''(x)+p(x)y'(x)+q(x)y(x)=f(x)$（(9.59)），其中 $p(x),q(x)$ 在 $(a,b)$ 上连续。$f(x)\\not\\equiv 0$ 时 (9.59) 称为非齐次方程；$f(x)\\equiv 0$ 时，方程 $y''(x)+p(x)y'(x)+q(x)y(x)=0$ 称为相应于 (9.59) 的齐次方程。$n$ 阶线性方程的齐次与非齐次概念完全一样。",
            "注释 3.1：一般来说，不能用初等积分法求高阶线性微分方程的通解。本节的重点是讨论高阶线性微分方程通解的结构，下一节将介绍其具体的解法。",
            "本节为简明起见着重讨论二阶线性微分方程，其一切有关结论都可以自然推广到任意高阶线性微分方程。"
          ],
          "formulas": [
            "y^{(n)}(x)+p_1(x)y^{(n-1)}(x)+\\cdots+p_{n-1}(x)y'(x)+p_n(x)y(x)=f(x)\\tag{9.58}",
            "y''(x)+p(x)y'(x)+q(x)y(x)=f(x)\\tag{9.59}",
            "y''(x)+p(x)y'(x)+q(x)y(x)=0\\quad\\text{（相应于 (9.59) 的齐次方程）}"
          ],
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 17–18 页"
        },
        {
          "id": "pc-9-4-02",
          "sectionId": "pk-9-4",
          "kind": "theorem",
          "title": "定理 3.1：线性微分方程初值问题解的存在和唯一性定理",
          "brief": "设 $p(x),q(x),f(x)$ 在区间 $[a,b]$ 上连续，则二阶线性方程的初值问题 $y''+p(x)y'+q(x)y=f(x)$，$y(x_0)=y_0$，$y'(x_0)=y_1$（$x_0\\in(a,b)$）在 $[a,b]$ 内存在唯一的解 $y(x)$。证明从略。定理可推广到一般 $n$ 阶线性方程，初值条件为 $y(x_0)=y_0,y'(x_0)=y_1,\\cdots,y^{(n-1)}(x_0)=y_{n-1}$。",
          "body": [
            "解的含义：可以找到一个在 $[a,b]$ 上连续且二阶可导的函数 $y(x)$，它满足方程和初值条件，且这样的函数只有一个。",
            "与 §3 皮卡定理的对比：线性方程只需系数 $p,q$ 与非齐次项 $f$ 连续（无需另加利普希茨条件），且存在唯一性是在整个区间 $[a,b]$ 上的整体结论，而不只是局部小区间。",
            "$n$ 阶推广：初值条件共 $n$ 个：$y(x_0)=y_0,\\ y'(x_0)=y_1,\\ \\cdots,\\ y^{(n-1)}(x_0)=y_{n-1}$（$x_0\\in(a,b)$）。",
            "这个定理是后面证明通解结构定理（定理 3.4、3.6）的关键工具：用「满足同一初值条件的解唯一」来断定两个函数恒等。"
          ],
          "formulas": [
            "\\begin{cases}y''+p(x)y'+q(x)y=f(x),\\\\ y(x_0)=y_0,\\ y'(x_0)=y_1\\end{cases}\\quad (x_0\\in(a,b))",
            "y(x_0)=y_0,\\ y'(x_0)=y_1,\\ \\cdots,\\ y^{(n-1)}(x_0)=y_{n-1}"
          ],
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 18 页"
        },
        {
          "id": "pc-9-4-03",
          "sectionId": "pk-9-4",
          "kind": "definition",
          "title": "定义 3.2：函数组的线性相关与线性无关",
          "brief": "设 $m$ 个函数 $\\varphi_1(x),\\cdots,\\varphi_m(x)$ 在 $[a,b]$ 上有定义。若存在不全为零的常数 $k_1,\\cdots,k_m$ 使 $k_1\\varphi_1(x)+\\cdots+k_m\\varphi_m(x)\\equiv 0$（$\\forall x\\in[a,b]$），则称函数组在 $[a,b]$ 上线性相关；否则称线性无关。这部分内容与本章 §1 讲过的完全一样。",
          "body": [
            "例 3.1：函数组 $1,\\cos^2x,\\sin^2x$ 在 $(-\\infty,+\\infty)$ 上线性相关（$1-\\cos^2x-\\sin^2x\\equiv 0$）；而函数组 $1,\\cos x,\\sin x$ 在 $(-\\infty,+\\infty)$ 上线性无关：设 $k_1+k_2\\cos x+k_3\\sin x\\equiv 0$，分别令 $x=0,\\pi/2,\\pi$ 得 $k_1+k_2=0$，$k_1+k_3=0$，$k_1-k_2=0$，只有 $k_1=k_2=k_3=0$ 时三式才能同时成立。",
            "常见函数组（线性无关性请牢记于心，后面经常用到）：① $1,x,x^2$ 在 $(-\\infty,+\\infty)$ 上线性无关——若 $k_1+k_2x+k_3x^2\\equiv 0$，这是关于 $x$ 的二次多项式恒等于零，充要条件是各项系数均为零，即 $k_3=k_2=k_1=0$。",
            "② $e^{\\alpha x},e^{\\beta x}$（$\\alpha\\neq\\beta$）在 $(-\\infty,+\\infty)$ 上线性无关——设 $k_1e^{\\alpha x}+k_2e^{\\beta x}\\equiv 0$，令 $x=0$ 得 $k_1+k_2=0$；对原等式求导得 $k_1\\alpha e^{\\alpha x}+k_2\\beta e^{\\beta x}\\equiv 0$，再令 $x=0$ 得 $k_1\\alpha+k_2\\beta=0$；代入 $k_2=-k_1$ 得 $k_1(\\alpha-\\beta)=0$，由 $\\alpha\\neq\\beta$ 必有 $k_1=0$，从而 $k_2=0$。",
            "扩张结论：函数组 $1,x,x^2,\\cdots,x^n$ 在整个实数轴上线性无关；对任意 $n$ 个互不相等的实数 $\\alpha_1,\\alpha_2,\\cdots,\\alpha_n$，函数组 $e^{\\alpha_1x},e^{\\alpha_2x},\\cdots,e^{\\alpha_nx}$ 在 $(-\\infty,+\\infty)$ 上线性无关。"
          ],
          "formulas": [
            "k_1\\varphi_1(x)+k_2\\varphi_2(x)+\\cdots+k_m\\varphi_m(x)\\equiv 0,\\quad \\forall x\\in[a,b]",
            "k_1+k_2\\cos x+k_3\\sin x\\equiv 0\\ \\Rightarrow\\ k_1=k_2=k_3=0",
            "k_1e^{\\alpha x}+k_2e^{\\beta x}\\equiv 0,\\ \\alpha\\neq\\beta\\ \\Rightarrow\\ k_1=k_2=0"
          ],
          "exampleIds": [
            "pe-9-4-01"
          ],
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 18–20 页"
        },
        {
          "id": "pc-9-4-04",
          "sectionId": "pk-9-4",
          "kind": "theorem",
          "title": "定理 3.2：朗斯基行列式与线性无关",
          "brief": "$n$ 个 $n-1$ 次连续可微函数 $f_1,\\cdots,f_n$ 的朗斯基（Wronskian）行列式 $W(x)=\\det\\begin{bmatrix}f_1&\\cdots&f_n\\\\ f_1'&\\cdots&f_n'\\\\ \\vdots&&\\vdots\\\\ f_1^{(n-1)}&\\cdots&f_n^{(n-1)}\\end{bmatrix}$。若函数组在 $[a,b]$ 上线性相关，则 $W(x)\\equiv 0$；取逆否命题：若存在 $x\\in[a,b]$ 使 $W(x)\\neq 0$，则函数组线性无关。注意这不是充要条件。",
          "body": [
            "朗斯基行列式可以用来确定一组函数在给定区间上的线性相关性：第 $i$ 行是各函数的 $i-1$ 阶导数。",
            "命题一：$f_1,\\cdots,f_n$ 在 $[a,b]$ 上线性相关 $\\Rightarrow$ $W(x)\\equiv 0$（$\\forall x\\in[a,b]$）。",
            "命题二（前者的逆否命题）：存在 $x\\in[a,b]$ 使 $W(x)\\neq 0$（也记作 $W(x)\\not\\equiv 0$）$\\Rightarrow$ $f_1,\\cdots,f_n$ 在 $[a,b]$ 上线性无关。",
            "注意：以上关系不是充要条件。一般而言，若 $W(f_1,\\cdots,f_n)$ 在 $[a,b]$ 上恒等于零，函数组不一定线性相关。下一节将证明：如果 $f_1,\\cdots,f_n$ 是某个线性齐次微分方程的解，则以上命题变成充要条件（见命题 3.1）。",
            "证明（只证 $n=2$ 的情形）：由 $f_1,f_2$ 线性相关，存在不全为零的常数 $k_1,k_2$ 使 $k_1f_1(x)+k_2f_2(x)\\equiv 0$；两边求导得 $k_1f_1'(x)+k_2f_2'(x)\\equiv 0$。这两个恒等式表明，对任意取定的 $x$，关于未知变量 $\\alpha,\\beta$ 的线性方程组 $f_1(x)\\alpha+f_2(x)\\beta=0$，$f_1'(x)\\alpha+f_2'(x)\\beta=0$ 总有非零解 $\\alpha=k_1,\\beta=k_2$，故其系数行列式必为零，即 $W(x)=\\begin{vmatrix}f_1(x)&f_2(x)\\\\ f_1'(x)&f_2'(x)\\end{vmatrix}=0$。由 $x$ 的任意性得 $W(x)\\equiv 0$。",
            "讲义所举「$W\\equiv 0$ 但未必线性相关」的例子为 $1,x^2,2x^2+3$：其朗斯基行列式 $W(x)=\\begin{vmatrix}1&x^2&2x^2+3\\\\ 0&2x&4x\\\\ 0&2&4\\end{vmatrix}=8x-8x=0$。但这三个函数事实上是线性相关的（$3\\cdot 1+2x^2-(2x^2+3)\\equiv 0$），并不能说明「$W\\equiv 0$ 未必线性相关」；真正的反例可取 $x^2$ 与 $x|x|$ 在 $(-1,1)$ 上：$W\\equiv 0$ 却线性无关。详见 editorNote。"
          ],
          "formulas": [
            "W(x)=\\det\\begin{bmatrix}f_1(x)&f_2(x)&\\cdots&f_n(x)\\\\ f_1'(x)&f_2'(x)&\\cdots&f_n'(x)\\\\ \\vdots&\\vdots&\\ddots&\\vdots\\\\ f_1^{(n-1)}(x)&f_2^{(n-1)}(x)&\\cdots&f_n^{(n-1)}(x)\\end{bmatrix}",
            "\\text{线性相关}\\ \\Rightarrow\\ W(x)\\equiv 0;\\qquad \\exists x,\\ W(x)\\neq 0\\ \\Rightarrow\\ \\text{线性无关}",
            "W(x)=\\begin{vmatrix}f_1(x)&f_2(x)\\\\ f_1'(x)&f_2'(x)\\end{vmatrix}"
          ],
          "editorNote": "讲义在说明「$W\\equiv 0$ 时函数组不一定线性相关」后所举例子 $1,x^2,2x^2+3$ 有误：该函数组满足 $3\\cdot 1+2\\cdot x^2-(2x^2+3)\\equiv 0$，事实上是线性相关的（讲义自己也写道「事实上三者线性相关」），故不能作为所述论断的反例。论断本身正确，标准反例为 $f_1=x^2,\\ f_2=x|x|$ 在 $(-1,1)$ 上：$W(x)\\equiv 0$ 但二者线性无关。正文已按正确数学补充说明。",
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 20–21 页"
        },
        {
          "id": "pc-9-4-05",
          "sectionId": "pk-9-4",
          "kind": "theorem",
          "title": "定理 3.3：齐次方程解的线性组合还是解（叠加原理）",
          "brief": "若 $y_1(x),y_2(x)$ 是线性齐次方程 (9.61) $y''+p(x)y'+q(x)y=0$ 的两个解，则任意线性组合 $C_1y_1(x)+C_2y_2(x)$（$C_1,C_2$ 为任意常数）也是 (9.61) 的解，不论 $y_1,y_2$ 是否线性相关。一般地，任意阶线性齐次方程的任意个特解的任意线性组合还是该齐次方程的解。",
          "body": [
            "证明的关键是求导（无论几阶导）的线性性：$(C_1y_1+C_2y_2)''+p(x)(C_1y_1+C_2y_2)'+q(x)(C_1y_1+C_2y_2)=C_1(y_1''+p(x)y_1'+q(x)y_1)+C_2(y_2''+p(x)y_2'+q(x)y_2)=C_1\\cdot 0+C_2\\cdot 0=0$。",
            "定理 3.3 说明 (9.61) 的任意两个解的线性组合仍是 (9.61) 的解；但为了求出 (9.61) 的通解，还须引用下一卡的事实（命题 3.1）：两个解线性无关时组合中的常数才是独立的。",
            "对比：对于非齐次方程，解的线性组合一般不再是解；非齐次方程的解的和有另外的规律（见定理 3.7 叠加原理）。"
          ],
          "formulas": [
            "y''(x)+p(x)y'(x)+q(x)y(x)=0\\tag{9.61}",
            "C_1y_1(x)+C_2y_2(x)\\ \\text{仍是 (9.61) 的解}",
            "(C_1y_1+C_2y_2)''+p(C_1y_1+C_2y_2)'+q(C_1y_1+C_2y_2)=C_1\\cdot 0+C_2\\cdot 0=0"
          ],
          "editorNote": "讲义证明中把 $q(x)$ 误写为 $g(x)$，且第二组括号内把 $y_2''$ 误写为 $y_2'$（原文为 $C_2(y_2'+p(x)y_2'+q(x)y_2)$），均已按正确数学更正为 $q(x)$ 与 $y_2''$。",
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 22 页"
        },
        {
          "id": "pc-9-4-06",
          "sectionId": "pk-9-4",
          "kind": "theorem",
          "title": "命题 3.1：齐次方程的解组——朗斯基行列式与线性无关的充要条件",
          "brief": "设 $\\varphi_1(x),\\varphi_2(x)$ 是线性齐次方程 (9.61) 的两个解，则它们在 $(a,b)$ 上线性相关的充要条件是 $W(x)=\\begin{vmatrix}\\varphi_1&\\varphi_2\\\\ \\varphi_1'&\\varphi_2'\\end{vmatrix}\\equiv 0$；线性无关的充要条件是存在 $x\\in(a,b)$ 使 $W(x)\\neq 0$。对解组而言，定理 3.2 的单向结论升级为充要条件。",
          "body": [
            "必要性直接来自定理 3.2（线性相关 $\\Rightarrow$ $W\\equiv 0$）。",
            "充分性：设 $W(x)\\equiv 0$。任取 $x_0\\in(a,b)$，有 $W(x_0)=0$，于是关于未知量 $k_1,k_2$ 的方程组 $\\varphi_1(x_0)k_1+\\varphi_2(x_0)k_2=0$，$\\varphi_1'(x_0)k_1+\\varphi_2'(x_0)k_2=0$（(9.65)）有非零解 $k_1=C_1,k_2=C_2$。",
            "令 $y(x)=C_1\\varphi_1(x)+C_2\\varphi_2(x)$，由定理 3.3 知 $y(x)$ 也是 (9.61) 的解，且由 (9.65) 知 $y(x_0)=0$，$y'(x_0)=0$。另一方面零函数 $u(x)\\equiv 0$ 也是 (9.61) 的解且满足同样的初值条件。由解的存在唯一性定理 3.1 推出 $y(x)\\equiv u(x)\\equiv 0$，即 $C_1\\varphi_1(x)+C_2\\varphi_2(x)\\equiv 0$ 而 $C_1,C_2$ 不全为零——这说明 $\\varphi_1,\\varphi_2$ 线性相关。",
            "脚注：进一步可以证明，当 $\\varphi_1,\\varphi_2$ 是某个线性齐次方程的解时，对应的 $W(x)$ 要么在区间上恒等于零，要么处处不为零（没有零点），证明略。于是条件「$W(x)\\neq 0,\\ \\exists x\\in(a,b)$」可以改写成「$W(x)\\neq 0,\\ \\forall x\\in(a,b)$」。",
            "$n$ 阶推广：若 $\\varphi_1,\\cdots,\\varphi_n$ 是 $n$ 阶线性齐次方程的 $n$ 个解，它们线性相关的充要条件是它们的朗斯基行列式 $W(x)\\equiv 0$。"
          ],
          "formulas": [
            "W(x)=\\begin{vmatrix}\\varphi_1(x)&\\varphi_2(x)\\\\ \\varphi_1'(x)&\\varphi_2'(x)\\end{vmatrix}",
            "\\varphi_1,\\varphi_2\\ \\text{线性相关}\\iff W(x)\\equiv 0,\\quad \\forall x\\in(a,b)",
            "\\varphi_1,\\varphi_2\\ \\text{线性无关}\\iff \\exists x\\in(a,b),\\ W(x)\\neq 0"
          ],
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 22–23 页"
        },
        {
          "id": "pc-9-4-07",
          "sectionId": "pk-9-4",
          "kind": "theorem",
          "title": "定理 3.4：二阶线性齐次方程通解的结构",
          "brief": "若 $\\varphi_1(x),\\varphi_2(x)$（$x\\in(a,b)$）是二阶线性齐次方程 (9.61) 的两个线性无关的解，则 $y=C_1\\varphi_1(x)+C_2\\varphi_2(x)$（$C_1,C_2$ 为任意常数）就是 (9.61) 的通解，且此通解包含了 (9.61) 的所有解。",
          "body": [
            "证明第一步（是通解）：根据通解的定义，只要证 $y=C_1\\varphi_1+C_2\\varphi_2$ 中两个任意常数 $C_1,C_2$ 是独立的，即证雅可比行列式 $\\dfrac{\\mathrm{D}(y,y')}{\\mathrm{D}(C_1,C_2)}\\neq 0$（$\\exists x\\in(a,b)$）。而 $\\dfrac{\\mathrm{D}(y,y')}{\\mathrm{D}(C_1,C_2)}=\\begin{vmatrix}\\varphi_1(x)&\\varphi_2(x)\\\\ \\varphi_1'(x)&\\varphi_2'(x)\\end{vmatrix}=W(x)$，由命题 3.1，$\\varphi_1,\\varphi_2$ 线性无关时 $W(x)\\neq 0$（$\\exists x\\in(a,b)$），故常数独立。",
            "证明第二步（包含所有解）：由线性无关性，存在 $x_0\\in(a,b)$ 使 $W(x_0)=\\begin{vmatrix}\\varphi_1(x_0)&\\varphi_2(x_0)\\\\ \\varphi_1'(x_0)&\\varphi_2'(x_0)\\end{vmatrix}\\neq 0$。设 $y=\\varphi(x)$ 是 (9.61) 的任意一个解，考虑初值问题 $y''+p(x)y'+q(x)y=0$，$y(x_0)=\\varphi(x_0)$，$y'(x_0)=\\varphi'(x_0)$，显然 $y=\\varphi(x)$ 是它的解。",
            "$W(x_0)\\neq 0$ 表明关于未知量 $C_1,C_2$ 的方程组 $C_1\\varphi_1(x_0)+C_2\\varphi_2(x_0)=\\varphi(x_0)$，$C_1\\varphi_1'(x_0)+C_2\\varphi_2'(x_0)=\\varphi'(x_0)$ 必定有解，记为 $(C_1^0,C_2^0)$。则线性组合 $y=C_1^0\\varphi_1(x)+C_2^0\\varphi_2(x)$ 也是上述初值问题的解。由初值问题解的唯一性（定理 3.1）即推出 $\\varphi(x)=C_1^0\\varphi_1(x)+C_2^0\\varphi_2(x)$，即任一解都可表示成 $\\varphi_1,\\varphi_2$ 的线性组合。",
            "重要对比：一般说来，通解并不意味着包含一切解（可能有奇解）；但具体到二阶线性齐次方程，上述定理说明通解 $y=C_1\\varphi_1(x)+C_2\\varphi_2(x)$ 包含了一切解。这一结论对一般 $n$ 阶线性齐次方程同样成立（定理 3.5）。",
            "实用意义：只要求出齐次方程的两个线性无关解（基本解组），通解立即写出；判别线性无关只需验算朗斯基行列式在某一点不为零。"
          ],
          "formulas": [
            "y=C_1\\varphi_1(x)+C_2\\varphi_2(x),\\quad x\\in(a,b)",
            "\\frac{\\mathrm{D}(y,y')}{\\mathrm{D}(C_1,C_2)}=\\begin{vmatrix}\\varphi_1(x)&\\varphi_2(x)\\\\ \\varphi_1'(x)&\\varphi_2'(x)\\end{vmatrix}=W(x)",
            "\\begin{cases}C_1\\varphi_1(x_0)+C_2\\varphi_2(x_0)=\\varphi(x_0),\\\\ C_1\\varphi_1'(x_0)+C_2\\varphi_2'(x_0)=\\varphi'(x_0)\\end{cases}"
          ],
          "editorNote": "讲义证明第二步中 $W(x_0)$ 的行列式第二行误排为 $\\varphi_2'(x_0),\\varphi_2'(x_0)$，应为 $\\varphi_1'(x_0),\\varphi_2'(x_0)$；第一步「由定理 3.3 知 $W(x)\\neq 0$」的引用应为命题 3.1（定理 3.3 是叠加原理）。均已按正确数学写入。",
          "exampleIds": [
            "pe-9-4-03",
            "pe-9-4-04"
          ],
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 23–24 页"
        },
        {
          "id": "pc-9-4-08",
          "sectionId": "pk-9-4",
          "kind": "theorem",
          "title": "定理 3.5：$n$ 阶线性齐次方程通解的结构",
          "brief": "若 $\\varphi_1(x),\\varphi_2(x),\\cdots,\\varphi_n(x)$ 是 $n$ 阶线性齐次方程 $y^{(n)}+p_1(x)y^{(n-1)}+\\cdots+p_{n-1}(x)y'+p_n(x)y=0$（(9.67)）的 $n$ 个线性无关的解，则 $y=C_1\\varphi_1(x)+C_2\\varphi_2(x)+\\cdots+C_n\\varphi_n(x)$（(9.68)，$C_1,\\cdots,C_n$ 为任意常数）是 (9.67) 的通解，且此通解包含了 (9.67) 的所有解。",
          "body": [
            "这是定理 3.4 向 $n$ 阶的自然推广：$n$ 个线性无关解构成基本解组，其任意线性组合即通解。",
            "线性无关的判别仍用朗斯基行列式：$n$ 个解线性相关 $\\iff$ $W(x)\\equiv 0$（命题 3.1 的 $n$ 阶推广）。",
            "与一般微分方程不同，线性齐次方程的通解包含了一切解，不存在通解之外的奇解。"
          ],
          "formulas": [
            "y^{(n)}+p_1(x)y^{(n-1)}+\\cdots+p_{n-1}(x)y'+p_n(x)y=0\\tag{9.67}",
            "y=C_1\\varphi_1(x)+C_2\\varphi_2(x)+\\cdots+C_n\\varphi_n(x)\\tag{9.68}"
          ],
          "editorNote": "讲义 (9.68) 首项误排为 $C_1\\varphi_2(x)$（原文 $C_1\\varphi_2(x)+C_2\\varphi_2(x)+\\cdots$），应为 $C_1\\varphi_1(x)$；定理末句「包含了 $n$ 阶线性齐次方程 (9.61) 的所有解」中的编号应为 (9.67)（(9.61) 是二阶方程）。均已更正。",
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 24 页"
        },
        {
          "id": "pc-9-4-09",
          "sectionId": "pk-9-4",
          "kind": "theorem",
          "title": "命题 3.2：非齐次方程任意两解之差是对应齐次方程的解",
          "brief": "线性非齐次方程的任意两个解的差，是其对应的齐次方程的解。用线性微分算子 $L[y]=y^{(n)}+p_1(x)y^{(n-1)}+\\cdots+p_n(x)y$ 表述：若 $L[y_1]=f$，$L[y_2]=f$，则 $L[y_1-y_2]=f-f=0$。",
          "body": [
            "证明：设 $y_1(x),y_2(x)$ 是非齐次方程 $L[y]=f(x)$ 的两个特解，即 $L[y_1(x)]=f(x)$ 且 $L[y_2(x)]=f(x)$。考虑差 $u(x)=y_1(x)-y_2(x)$。",
            "由于微分算子 $L$ 是线性的，有 $L[u(x)]=L[y_1(x)]-L[y_2(x)]=f(x)-f(x)=0$，因此 $u(x)$ 是齐次方程 $L[y]=0$ 的一个解。",
            "用途：这是非齐次通解结构定理（定理 3.6）的关键引理，也提供了「已知非齐次方程的几个特解，构造齐次方程的解」的解题手段（见例 3.5）。"
          ],
          "formulas": [
            "L[y]:=y^{(n)}+p_1(x)y^{(n-1)}+\\cdots+p_n(x)y",
            "L[y_1]=f,\\ L[y_2]=f\\ \\Rightarrow\\ L[y_1-y_2]=0"
          ],
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 25 页"
        },
        {
          "id": "pc-9-4-10",
          "sectionId": "pk-9-4",
          "kind": "theorem",
          "title": "定理 3.6：二阶线性非齐次方程通解的结构",
          "brief": "若 $y^*(x)$ 是非齐次方程 (9.59) 的一个特解，$C_1\\varphi_1(x)+C_2\\varphi_2(x)$ 是对应齐次方程 (9.61) 的通解，则 $y(x)=C_1\\varphi_1(x)+C_2\\varphi_2(x)+y^*(x)$（(9.69)）是非齐次方程 (9.59) 的通解，且包含 (9.59) 的所有解。即：非齐次通解 = 对应齐次通解 + 非齐次一个特解。",
          "body": [
            "证明第一步（(9.69) 是解）：代入方程，$y''+p(x)y'+q(x)y=[(C_1\\varphi_1+C_2\\varphi_2)''+p(x)(C_1\\varphi_1+C_2\\varphi_2)'+q(x)(C_1\\varphi_1+C_2\\varphi_2)]+y^{*\\prime\\prime}+p(x)y^{*\\prime}+q(x)y^*=0+f(x)=f(x)$。又 (9.69) 中两个任意常数是独立的（其雅可比行列式仍为 $W(x)$），因而是 (9.59) 的通解。",
            "证明第二步（包含所有解，直接就一般 $n$ 阶证明）：设 $y^*$ 是 $L[y]=f(x)$ 的一个特解，$y(x)$ 是任一解，则 $L[y]=f$ 且 $L[y^*]=f$。由命题 3.2，令 $u(x)=y(x)-y^*(x)$，则 $L[u]=0$。",
            "由齐次方程的理论（定理 3.5），任意齐次解 $u(x)$ 都可表示为基本解组的线性组合 $u(x)=C_1\\varphi_1(x)+\\cdots+C_n\\varphi_n(x)$，于是 $y(x)=y^*(x)+u(x)=y^*(x)+C_1\\varphi_1(x)+\\cdots+C_n\\varphi_n(x)$，说明非齐次通解包含了所有非齐次解。",
            "定理 3.6 说明：只要找出非齐次方程的一个特解以及对应齐次方程的两个线性无关解，就能写出非齐次方程的通解。但对一般线性方程而言，做到这两点也并非易事——下一节将对常系数（$p,q$ 为常数）线性齐次方程给出求通解的一般方法，并对几类带特殊非齐次项的方程给出求特解的方法。"
          ],
          "formulas": [
            "y(x)=C_1\\varphi_1(x)+C_2\\varphi_2(x)+y^*(x)\\tag{9.69}",
            "y(x)=y^*(x)+C_1\\varphi_1(x)+C_2\\varphi_2(x)+\\cdots+C_n\\varphi_n(x)\\quad(n\\ \\text{阶情形})"
          ],
          "exampleIds": [
            "pe-9-4-05"
          ],
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 26 页"
        },
        {
          "id": "pc-9-4-11",
          "sectionId": "pk-9-4",
          "kind": "theorem",
          "title": "定理 3.7：非齐次项的叠加原理",
          "brief": "设 $y_1(x),y_2(x)$ 分别是 $y''+py'+qy=f_1(x)$ 与 $y''+py'+qy=f_2(x)$ 的解，则 $y=y_1(x)+y_2(x)$ 是 $y''+py'+qy=f_1(x)+f_2(x)$ 的解。一般地，若 $L[y_i]=f_i$（$i=1,\\cdots,k$），则 $L\\left[\\sum y_i\\right]=\\sum f_i$。",
          "body": [
            "背景：定理 3.3 告诉我们对齐次方程解的线性组合还是解，但对非齐次方程并不成立；非齐次方程的解的和则有如下明显规律。",
            "证明：$(y_1+y_2)''+p(y_1+y_2)'+q(y_1+y_2)=(y_1''+py_1'+qy_1)+(y_2''+py_2'+qy_2)=f_1(x)+f_2(x)$。",
            "$n$ 阶推广：设 $L[y]=y^{(n)}+p_1(x)y^{(n-1)}+\\cdots+p_n(x)y$ 为 $n$ 阶线性微分算子，若 $L[y_i]=f_i(x)$（$i=1,2,\\cdots,k$），则由 $L$ 的线性性 $L\\left[\\sum_{i=1}^{k}y_i(x)\\right]=\\sum_{i=1}^{k}L[y_i(x)]=\\sum_{i=1}^{k}f_i(x)$，即 $y=y_1+\\cdots+y_k$ 是非齐次项为 $f_1+\\cdots+f_k$ 的方程的解。",
            "应用：求方程 $y''+3y'+5y=e^x+\\sin x$ 的一个特解，可化归为分别求 $y''+3y'+5y=e^x$ 与 $y''+3y'+5y=\\sin x$ 的特解再相加，后面两个方程可能比原方程容易求解（见本章 §5）。",
            "讲义脚注提问：当 $f_1,f_2=0$ 时会发生什么？——此时回到齐次方程的叠加原理（定理 3.3）。"
          ],
          "formulas": [
            "L[y_1]=f_1,\\ L[y_2]=f_2\\ \\Rightarrow\\ L[y_1+y_2]=f_1+f_2",
            "L\\left[\\sum_{i=1}^{k}y_i(x)\\right]=\\sum_{i=1}^{k}L[y_i(x)]=\\sum_{i=1}^{k}f_i(x)"
          ],
          "editorNote": "讲义证明中第二个括号误排为 $(y_1''+py_2+qy_2)$，应为 $(y_2''+py_2'+qy_2)$，已更正。",
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 27–28 页"
        }
      ],
      "examples": [
        {
          "id": "pe-9-4-01",
          "sectionId": "pk-9-4",
          "label": "例 3.1",
          "problem": "讨论函数组的线性相关性：① $1,\\cos^2x,\\sin^2x$ 与 $1,\\cos x,\\sin x$ 在 $(-\\infty,+\\infty)$ 上；② 证明常见函数组 $1,x,x^2$ 与 $e^{\\alpha x},e^{\\beta x}$（$\\alpha\\neq\\beta$）在 $(-\\infty,+\\infty)$ 上线性无关。",
          "solution": [
            "① 函数组 $1,\\cos^2x,\\sin^2x$ 在 $(-\\infty,+\\infty)$ 上线性相关，因为 $1-\\cos^2x-\\sin^2x\\equiv 0$（系数 $1,-1,-1$ 不全为零）。",
            "函数组 $1,\\cos x,\\sin x$ 在 $(-\\infty,+\\infty)$ 上线性无关：设常数 $k_1,k_2,k_3$ 使 $k_1+k_2\\cos x+k_3\\sin x\\equiv 0$，分别令 $x=0,\\pi/2,\\pi$，得三个方程 $k_1+k_2=0$，$k_1+k_3=0$，$k_1-k_2=0$。不难看出只有 $k_1=k_2=k_3=0$ 时三式才能同时成立，故线性无关。",
            "② 对 $1,x,x^2$：假设存在常数 $k_1,k_2,k_3$ 使 $k_1+k_2x+k_3x^2\\equiv 0$ 对所有 $x\\in\\mathbb{R}$ 成立。这是一个关于 $x$ 的二次多项式恒等于零，其充要条件是各项系数均为零，即 $k_3=0,k_2=0,k_1=0$，故 $1,x,x^2$ 在整个实数轴上线性无关。",
            "对 $e^{\\alpha x},e^{\\beta x}$（$\\alpha\\neq\\beta$）：假设 $k_1e^{\\alpha x}+k_2e^{\\beta x}\\equiv 0$（$\\forall x\\in\\mathbb{R}$）。令 $x=0$ 得 $k_1+k_2=0$；对原等式求导得 $k_1\\alpha e^{\\alpha x}+k_2\\beta e^{\\beta x}\\equiv 0$，再令 $x=0$ 得 $k_1\\alpha+k_2\\beta=0$。将 $k_2=-k_1$ 代入得 $k_1(\\alpha-\\beta)=0$，由 $\\alpha\\neq\\beta$ 知 $\\alpha-\\beta\\neq 0$，故必有 $k_1=0$，从而 $k_2=0$。所以 $e^{\\alpha x}$ 与 $e^{\\beta x}$ 在整个实数轴上线性无关。",
            "扩张：$1,x,x^2,\\cdots,x^n$ 在 $(-\\infty,+\\infty)$ 上线性无关；对任意 $n$ 个互不相等的实数 $\\alpha_1,\\cdots,\\alpha_n$，函数组 $e^{\\alpha_1x},\\cdots,e^{\\alpha_nx}$ 在 $(-\\infty,+\\infty)$ 上线性无关。这些常见函数组的线性无关性请牢记于心，后面经常用到。"
          ],
          "answer": "$1,\\cos^2x,\\sin^2x$ 线性相关；$1,\\cos x,\\sin x$、$1,x,x^2$、$e^{\\alpha x},e^{\\beta x}$（$\\alpha\\neq\\beta$）均线性无关",
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 18–20 页"
        },
        {
          "id": "pe-9-4-02",
          "sectionId": "pk-9-4",
          "label": "例 3.2",
          "problem": "用朗斯基行列式证明下列函数组线性无关：① $e^{\\lambda x},xe^{\\lambda x}$；② $\\cos\\beta x,\\sin\\beta x$（$\\beta\\neq 0$）；③ $e^{\\alpha x}\\cos\\beta x,e^{\\alpha x}\\sin\\beta x$（$\\beta\\neq 0$）。",
          "solution": [
            "① 计算朗斯基行列式 $W(x)=\\begin{vmatrix}e^{\\lambda x}&xe^{\\lambda x}\\\\ \\lambda e^{\\lambda x}&e^{\\lambda x}+\\lambda xe^{\\lambda x}\\end{vmatrix}$。展开：$W(x)=e^{\\lambda x}(e^{\\lambda x}+\\lambda xe^{\\lambda x})-xe^{\\lambda x}\\cdot\\lambda e^{\\lambda x}=e^{2\\lambda x}(1+\\lambda x)-\\lambda xe^{2\\lambda x}=e^{2\\lambda x}$。所以 $W(x)=e^{2\\lambda x}\\neq 0$（$\\forall x\\in\\mathbb{R}$），因此这两个函数线性无关。",
            "② $W(x)=\\begin{vmatrix}\\cos\\beta x&\\sin\\beta x\\\\ -\\beta\\sin\\beta x&\\beta\\cos\\beta x\\end{vmatrix}=\\cos\\beta x\\cdot\\beta\\cos\\beta x-\\sin\\beta x\\cdot(-\\beta\\sin\\beta x)=\\beta(\\cos^2\\beta x+\\sin^2\\beta x)=\\beta$。若 $\\beta\\neq 0$，则 $W(x)=\\beta\\neq 0$，所以函数组线性无关。",
            "③ $W(x)=\\begin{vmatrix}e^{\\alpha x}\\cos\\beta x&e^{\\alpha x}\\sin\\beta x\\\\ \\alpha e^{\\alpha x}\\cos\\beta x-\\beta e^{\\alpha x}\\sin\\beta x&\\alpha e^{\\alpha x}\\sin\\beta x+\\beta e^{\\alpha x}\\cos\\beta x\\end{vmatrix}$。展开：$W(x)=e^{\\alpha x}\\cos\\beta x(\\alpha e^{\\alpha x}\\sin\\beta x+\\beta e^{\\alpha x}\\cos\\beta x)-e^{\\alpha x}\\sin\\beta x(\\alpha e^{\\alpha x}\\cos\\beta x-\\beta e^{\\alpha x}\\sin\\beta x)$。",
            "整理得 $W(x)=e^{2\\alpha x}[\\alpha\\cos\\beta x\\sin\\beta x+\\beta\\cos^2\\beta x-\\alpha\\sin\\beta x\\cos\\beta x+\\beta\\sin^2\\beta x]$，中间两项 $\\alpha\\cos\\beta x\\sin\\beta x-\\alpha\\sin\\beta x\\cos\\beta x=0$，其余为 $W(x)=e^{2\\alpha x}\\beta(\\cos^2\\beta x+\\sin^2\\beta x)=\\beta e^{2\\alpha x}$。只要 $\\beta\\neq 0$，这个值恒不为零，因此函数组线性无关。"
          ],
          "answer": "① $W(x)=e^{2\\lambda x}\\neq 0$；② $W(x)=\\beta\\neq 0$；③ $W(x)=\\beta e^{2\\alpha x}\\neq 0$，故三组函数均线性无关",
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 21 页"
        },
        {
          "id": "pe-9-4-03",
          "sectionId": "pk-9-4",
          "label": "例 3.3",
          "problem": "设 $\\varphi_1(x)=e^x$，$\\varphi_2(x)=e^{3x}$ 是某二阶线性齐次方程的两个解，试确定此方程的表示式，并求出通解。",
          "solution": [
            "二阶线性齐次方程的形式为 (9.61)，即 $y''(x)+p(x)y'(x)+q(x)y(x)=0$。",
            "分别将 $\\varphi_1(x),\\varphi_2(x)$ 代入上式得到 $\\begin{cases}e^x+p(x)e^x+q(x)e^x=0,\\\\ 9e^{3x}+3p(x)e^{3x}+q(x)e^{3x}=0.\\end{cases}$",
            "约去正的指数因子得 $1+p+q=0$ 与 $9+3p+q=0$，解得 $p(x)=-4$，$q(x)=3$。",
            "以 $\\varphi_1,\\varphi_2$ 为解的二阶线性齐次方程的表示式是 $y''(x)-4y'(x)+3y(x)=0$。又 $e^x,e^{3x}$ 线性无关（指数不同），由定理 3.4，它的通解是 $y=C_1e^x+C_2e^{3x}$（$C_1,C_2$ 为任意常数）。"
          ],
          "answer": "方程为 $y''-4y'+3y=0$；通解 $y=C_1e^x+C_2e^{3x}$",
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 24–25 页"
        },
        {
          "id": "pe-9-4-04",
          "sectionId": "pk-9-4",
          "label": "例 3.4",
          "problem": "设 $\\varphi_1(x)=1$，$\\varphi_2(x)=x$ 是某二阶线性齐次微分方程的两个解，求此方程满足初值条件 $\\left.y\\right|_{x=1}=1$，$\\left.y'\\right|_{x=1}=2$ 的特解。",
          "solution": [
            "$1$ 与 $x$ 线性无关，由定理 3.4，方程的通解为 $y=C_1+C_2x$。求导得 $y'=C_2$。",
            "将初值条件代入得到 $\\begin{cases}C_1+C_2=1,\\\\ C_2=2,\\end{cases}$ 解得 $C_1=-1$，$C_2=2$。",
            "所求特解为 $y=2x-1$。"
          ],
          "answer": "$y=2x-1$",
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 25 页"
        },
        {
          "id": "pe-9-4-05",
          "sectionId": "pk-9-4",
          "label": "例 3.5",
          "problem": "设某二阶线性非齐次微分方程有三个特解 $y_1(x)=e^x+3e^{-x}$，$y_2(x)=e^x+2e^{\\frac{x}{2}}$，$y_3(x)=e^x$，求此方程的通解。",
          "solution": [
            "记 $\\varphi_1(x)=\\dfrac{1}{3}(y_1(x)-y_3(x))=e^{-x}$，$\\varphi_2(x)=\\dfrac{1}{2}(y_2(x)-y_3(x))=e^{\\frac{x}{2}}$。",
            "由命题 3.2（非齐次方程两解之差是对应齐次方程的解，齐次解的常数倍仍是齐次解），$\\varphi_1(x),\\varphi_2(x)$ 是对应齐次方程的解。",
            "又 $\\varphi_1(x)=e^{-x}$ 与 $\\varphi_2(x)=e^{\\frac{x}{2}}$ 线性无关（指数 $-1\\neq\\frac12$，见例 3.1 的常见函数组），构成基本解组。",
            "根据定理 3.6，所求方程的通解是 $y=C_1\\varphi_1(x)+C_2\\varphi_2(x)+y_3(x)=C_1e^{-x}+C_2e^{\\frac{x}{2}}+e^x$（$C_1,C_2$ 为任意常数）。"
          ],
          "answer": "$y=C_1e^{-x}+C_2e^{\\frac{x}{2}}+e^x$（$C_1,C_2$ 为任意常数）",
          "source": "chap9-2-part2-and-chap9-3-chap9-4.pdf",
          "pages": "第 28 页"
        }
      ]
    },
    {
      "id": "pk-9-5",
      "chapterId": "pk-ch9",
      "number": "9.5",
      "title": "二阶线性常系数微分方程",
      "intro": "上节讨论了线性微分方程通解的结构，本节对二阶常系数线性方程给出求通解的具体方法（只考虑常系数，非常系数情形下一节讨论）。齐次方程 $y''+py'+qy=0$ 归结为特征方程 $\\lambda^2+p\\lambda+q=0$：按两相异实根、二重实根、共轭复根三种情况写出两个线性无关特解即得通解，并推广到 $n$ 阶常系数齐次方程（重根乘 $x$ 的幂、复根成对取实值解）。非齐次方程的通解 = 齐次通解 + 一个特解；当非齐次项为多项式、指数函数 $ae^{\\alpha x}$、三角函数 $a\\cos\\beta x+b\\sin\\beta x$ 及其乘积组合时，用待定系数法设特解：非齐次项中的指数（或复指数）不是特征根时照原样设，是单特征根乘 $x$，是重特征根乘 $x^2$，并给出特解形式总表；非齐次项为和式时用叠加原理分别求特解再相加。",
      "sources": [
        "chap9-5.pdf"
      ],
      "cards": [
        {
          "id": "pc-9-5-01",
          "sectionId": "pk-9-5",
          "kind": "definition",
          "title": "定义 1.1：特征方程与特征根",
          "brief": "考虑二阶线性常系数齐次方程 $y''+py'+qy=0$（(9.70)，$p,q$ 为给定常数）。一元二次方程 $\\lambda^2+p\\lambda+q=0$（(9.71)）称为它的特征方程，其根 $\\lambda_{1,2}=\\dfrac12\\left(-p\\pm\\sqrt{p^2-4q}\\right)$ 称为特征根（允许复数根）。寻求形如 $y=e^{\\lambda x}$ 的解，代入得 $(\\lambda^2+p\\lambda+q)e^{\\lambda x}\\equiv0$，由 $e^{\\lambda x}\\neq0$ 知 $\\lambda$ 必满足特征方程——求解微分方程归结为求解代数方程。",
          "body": [
            "上节讨论了线性微分方程的通解结构，现在对二阶常系数线性方程给出求通解的方法，先讨论齐次方程。注意：本节只考虑常系数！非常系数的情况下一节将会讨论。",
            "特征方程的起源：考虑方程 (9.70) 的形如 $y=e^{\\lambda x}$ 的解，其中 $\\lambda$ 是待定常数。先计算导数：$y'=\\lambda e^{\\lambda x}$，$y''=\\lambda^2 e^{\\lambda x}$。",
            "代入原方程：$\\lambda^2 e^{\\lambda x}+p\\lambda e^{\\lambda x}+q e^{\\lambda x}=0$，整理得 $(\\lambda^2+p\\lambda+q)e^{\\lambda x}\\equiv0$。",
            "由于 $e^{\\lambda x}\\neq0$，由上式推出 $\\lambda$ 满足 $\\lambda^2+p\\lambda+q=0$。这样，求解微分方程的问题就归结为求解代数方程的问题。",
            "讲义脚注：本节的总体思路不是自然推理，而是属于「马后炮」形式——先告诉你正确答案是什么，然后揭示为什么这是正确答案。其实很多数学问题都是这样：先猜出结果，然后证明猜测是对的；至于为什么能猜出这种结果，这或许就是天才存在的意义吧。"
          ],
          "formulas": [
            "y''+py'+qy=0\\tag{9.70}",
            "\\lambda^2+p\\lambda+q=0\\tag{9.71}",
            "\\lambda_{1,2}=\\frac{1}{2}\\left(-p\\pm\\sqrt{p^2-4q}\\right)",
            "(\\lambda^2+p\\lambda+q)\\,e^{\\lambda x}\\equiv 0"
          ],
          "editorNote": "讲义把特征方程编号为 (9.72)，但按 (9.70) 之后的顺序编号应为 (9.71)（后文方程继续编号为 (9.73)、(9.74)），已更正为 (9.71)。",
          "source": "chap9-5.pdf",
          "pages": "第 3 页"
        },
        {
          "id": "pc-9-5-02",
          "sectionId": "pk-9-5",
          "kind": "theorem",
          "title": "命题 1.1 与特征根情况 1、2：两相异实根与二重实根",
          "brief": "命题 1.1：$y=e^{\\lambda x}$ 是 (9.70) 的解当且仅当 $\\lambda$ 是特征根，故求出特征根就能求出解。情况 1（两相异实根 $\\lambda_1\\neq\\lambda_2$）：$e^{\\lambda_1x},e^{\\lambda_2x}$ 线性无关，通解 $y=C_1e^{\\lambda_1x}+C_2e^{\\lambda_2x}$。情况 2（二重根 $\\lambda_1$）：$e^{\\lambda_1x}$ 与 $xe^{\\lambda_1x}$ 是两个线性无关解，通解 $y=(C_1+C_2x)e^{\\lambda_1x}$。",
          "body": [
            "命题 1.1：若函数 $y=e^{\\lambda x}$（$\\lambda$ 为取定的常数）是微分方程 (9.70) 的一个解，则常数 $\\lambda$ 必是其特征根；反之，当 $\\lambda$ 是特征根时，函数 $e^{\\lambda x}$ 必是 (9.70) 的解。因此只要求出特征根，就能求出方程的解。下面根据特征根的三种情况分别讨论。",
            "情况 1：特征根为两个相异的实根 $\\lambda_1,\\lambda_2$ 时，$y_1(x)=e^{\\lambda_1x}$ 与 $y_2(x)=e^{\\lambda_2x}$ 都是 (9.70) 的解，且它们线性无关（上一节例 3.1 已证：指数不同的指数函数线性无关）。由上一节二阶线性齐次方程通解的结构定理（定理 3.4），通解为 $y(x)=C_1e^{\\lambda_1x}+C_2e^{\\lambda_2x}$（$C_1,C_2$ 为任意常数）。这种情况很简单。",
            "情况 2：特征根为二重根 $\\lambda_1$ 时，首先可得一个解 $y_1(x)=e^{\\lambda_1x}$；其次可验证 $y_2(x)=xe^{\\lambda_1x}$ 也是解（讲义脚注坦言：就是靠猜的，以后都不用好奇为什么是它而不是别的）。",
            "验证：$y_2'=e^{\\lambda_1x}+\\lambda_1xe^{\\lambda_1x}=(1+\\lambda_1x)e^{\\lambda_1x}$，$y_2''=\\lambda_1e^{\\lambda_1x}+\\lambda_1(1+\\lambda_1x)e^{\\lambda_1x}=(2\\lambda_1+\\lambda_1^2x)e^{\\lambda_1x}$。代入方程得 $y_2''+py_2'+qy_2=e^{\\lambda_1x}\\left[(2\\lambda_1+p)+(\\lambda_1^2+p\\lambda_1+q)x\\right]$。",
            "由于 $\\lambda_1$ 是特征方程的二重根，$\\lambda^2+p\\lambda+q=(\\lambda-\\lambda_1)^2=\\lambda^2-2\\lambda_1\\lambda+\\lambda_1^2$，比较系数得 $p=-2\\lambda_1$，即 $2\\lambda_1+p=0$；又 $\\lambda_1^2+p\\lambda_1+q=0$，故方括号内的值恒等于零，即 $y_2''+py_2'+qy_2\\equiv0$，$y_2$ 是 (9.70) 的解。",
            "此外 $e^{\\lambda_1x}$ 与 $xe^{\\lambda_1x}$ 线性无关（上一节例 3.2 已用朗斯基行列式证明），因而通解为 $y(x)=C_1e^{\\lambda_1x}+C_2xe^{\\lambda_1x}$（$C_1,C_2$ 为任意常数）。"
          ],
          "formulas": [
            "y(x)=C_1e^{\\lambda_1x}+C_2e^{\\lambda_2x}\\quad(\\lambda_1\\neq\\lambda_2)",
            "y_2''+py_2'+qy_2=e^{\\lambda_1x}\\left[(2\\lambda_1+p)+(\\lambda_1^2+p\\lambda_1+q)x\\right]\\equiv 0",
            "y(x)=C_1e^{\\lambda_1x}+C_2xe^{\\lambda_1x}=(C_1+C_2x)e^{\\lambda_1x}\\quad(\\lambda_1\\ \\text{为二重根})"
          ],
          "source": "chap9-5.pdf",
          "pages": "第 4 页"
        },
        {
          "id": "pc-9-5-03",
          "sectionId": "pk-9-5",
          "kind": "method",
          "title": "特征根情况 3：共轭复根；三种情况通解总表",
          "brief": "特征根为共轭复根 $\\lambda_{1,2}=\\alpha\\pm\\mathrm{i}\\beta$（$\\beta\\neq0$）时，由欧拉公式得复值解 $e^{\\alpha x}(\\cos\\beta x\\pm\\mathrm{i}\\sin\\beta x)$；取线性组合 $y_1=\\frac12(y_1^*+y_2^*)=e^{\\alpha x}\\cos\\beta x$，$y_2=\\frac{1}{2\\mathrm{i}}(y_1^*-y_2^*)=e^{\\alpha x}\\sin\\beta x$ 得两个线性无关的实值解，通解 $y=e^{\\alpha x}(C_1\\cos\\beta x+C_2\\sin\\beta x)$。纯虚根 $\\pm\\mathrm{i}\\beta$ 是 $\\alpha=0$ 的特殊情况，特解为 $\\cos\\beta x,\\sin\\beta x$。",
          "body": [
            "由命题 1.1，$y_1^*(x)=e^{(\\alpha+\\mathrm{i}\\beta)x}=e^{\\alpha x}(\\cos\\beta x+\\mathrm{i}\\sin\\beta x)$ 与 $y_2^*(x)=e^{(\\alpha-\\mathrm{i}\\beta)x}=e^{\\alpha x}(\\cos\\beta x-\\mathrm{i}\\sin\\beta x)$ 都是 (9.70) 的解。这里用了复指数函数的性质 $e^{(\\alpha+\\mathrm{i}\\beta)x}=e^{\\alpha x}\\cdot e^{\\mathrm{i}\\beta x}$ 与欧拉公式 $e^{\\mathrm{i}\\theta}=\\cos\\theta+\\mathrm{i}\\sin\\theta$。",
            "它们都是复值解。微分方程的解可以是复值函数，但这超出本教材内容，我们暂时只关心实数到实数的函数的解。为求实值解，取它们的线性组合：$y_1=\\frac12(y_1^*+y_2^*)=e^{\\alpha x}\\cos\\beta x$，$y_2=\\frac{1}{2\\mathrm{i}}(y_1^*-y_2^*)=e^{\\alpha x}\\sin\\beta x$。",
            "由上一节，线性齐次微分方程的解的线性组合还是解，且组合系数可以是复数（例如 $y''+y=0$ 的解 $e^{\\mathrm{i}x},e^{-\\mathrm{i}x}$ 的任意复系数组合 $c_1e^{\\mathrm{i}x}+c_2e^{-\\mathrm{i}x}$ 仍是解，请读者自己验证）。于是 $y_1,y_2$ 也是 (9.70) 的解，且线性无关（上一节例 3.2 已证），故通解为 $y(x)=C_1e^{\\alpha x}\\cos\\beta x+C_2e^{\\alpha x}\\sin\\beta x$。",
            "三种情况通解总表（特征根 → 对应的 2 个线性无关特解）：两相异实根 $\\lambda_1,\\lambda_2$ → $e^{\\lambda_1x},e^{\\lambda_2x}$；二重实根 $\\lambda_1$ → $e^{\\lambda_1x},xe^{\\lambda_1x}$；共轭复根 $\\alpha\\pm\\mathrm{i}\\beta$（$\\beta\\neq0$）→ $e^{\\alpha x}\\cos\\beta x,e^{\\alpha x}\\sin\\beta x$；（前者的特殊情况）共轭纯虚根 $\\pm\\mathrm{i}\\beta$（$\\beta\\neq0$）→ $\\cos\\beta x,\\sin\\beta x$。",
            "注释 1.1：求二阶线性齐次方程的通解，等价于求任意 2 个线性无关的特解。相比强调「通解」这一概念，读者更应该清楚的是「2 个特解 + 线性无关」。上述列表只是举出了各种非常典型的线性无关特解，人们习惯用它们作为通解的基函数，但理论上这不是强制的。"
          ],
          "formulas": [
            "e^{(\\alpha+\\mathrm{i}\\beta)x}=e^{\\alpha x}(\\cos\\beta x+\\mathrm{i}\\sin\\beta x)",
            "y_1=\\frac{1}{2}(y_1^*+y_2^*)=e^{\\alpha x}\\cos\\beta x,\\qquad y_2=\\frac{1}{2\\mathrm{i}}(y_1^*-y_2^*)=e^{\\alpha x}\\sin\\beta x",
            "y(x)=C_1e^{\\alpha x}\\cos\\beta x+C_2e^{\\alpha x}\\sin\\beta x",
            "e^{\\mathrm{i}\\theta}=\\cos\\theta+\\mathrm{i}\\sin\\theta"
          ],
          "exampleIds": [
            "pe-9-5-01",
            "pe-9-5-02"
          ],
          "source": "chap9-5.pdf",
          "pages": "第 5–6 页"
        },
        {
          "id": "pc-9-5-04",
          "sectionId": "pk-9-5",
          "kind": "method",
          "title": "$n$ 阶常系数线性齐次方程的推广",
          "brief": "$n$ 阶方程 $y^{(n)}+a_1y^{(n-1)}+a_2y^{(n-2)}+\\cdots+a_{n-1}y'+a_ny=0$（(9.73)，系数为常数）的特征方程为 $\\lambda^n+a_1\\lambda^{n-1}+\\cdots+a_{n-1}\\lambda+a_n=0$，由代数基本定理计重数恰有 $n$ 个根。单实根 $\\lambda$ 对应 $e^{\\lambda x}$；$k$ 重实根对应 $e^{\\lambda x},xe^{\\lambda x},\\cdots,x^{k-1}e^{\\lambda x}$；单重复根 $\\alpha\\pm\\mathrm{i}\\beta$ 对应 $e^{\\alpha x}\\cos\\beta x,e^{\\alpha x}\\sin\\beta x$；$m$ 重复根再乘 $x,\\cdots,x^{m-1}$。合计得 $n$ 个线性无关特解，线性组合即通解。",
          "body": [
            "对于高阶常系数线性齐次方程，也可用类似的方法求出其通解：先求特征方程的 $n$ 个特征根 $\\lambda_1,\\lambda_2,\\cdots,\\lambda_n$（考虑到复数根和重根情况，一定有 $n$ 个根，这是代数基本定理；根中可有相同者）。",
            "根与特解对应表：单重的实根 $\\lambda$ → $e^{\\lambda x}$；$k$ 重的实根 $\\lambda$（$k>1$）→ $e^{\\lambda x},xe^{\\lambda x},\\cdots,x^{k-1}e^{\\lambda x}$（共 $k$ 个）。",
            "单重的一对共轭复根 $\\lambda_{1,2}=\\alpha\\pm\\mathrm{i}\\beta$ → $e^{\\alpha x}\\cos\\beta x,e^{\\alpha x}\\sin\\beta x$；$m$ 重的一对共轭复根（$m>1$）→ $e^{\\alpha x}\\cos\\beta x,e^{\\alpha x}\\sin\\beta x,xe^{\\alpha x}\\cos\\beta x,xe^{\\alpha x}\\sin\\beta x,\\cdots,x^{m-1}e^{\\alpha x}\\cos\\beta x,x^{m-1}e^{\\alpha x}\\sin\\beta x$（共 $2m$ 个）。",
            "由上表可求出方程 (9.73) 的 $n$ 个线性无关的特解，然后作它们的线性组合，即得 (9.73) 的通解。",
            "讲义脚注：建议读者先复习上学期讲义的多项式基本知识（§3.3.1）与多项式除法——求高阶特征方程的根常用试根 + 多项式除法降次。"
          ],
          "formulas": [
            "y^{(n)}+a_1y^{(n-1)}+a_2y^{(n-2)}+\\cdots+a_{n-1}y'+a_ny=0\\tag{9.73}",
            "\\lambda^n+a_1\\lambda^{n-1}+a_2\\lambda^{n-2}+\\cdots+a_{n-1}\\lambda+a_n=0",
            "k\\ \\text{重实根}\\ \\lambda:\\ e^{\\lambda x},xe^{\\lambda x},\\cdots,x^{k-1}e^{\\lambda x}"
          ],
          "exampleIds": [
            "pe-9-5-03",
            "pe-9-5-04"
          ],
          "source": "chap9-5.pdf",
          "pages": "第 6–7 页"
        },
        {
          "id": "pc-9-5-05",
          "sectionId": "pk-9-5",
          "kind": "method",
          "title": "1.2 非齐次方程的特解：待定系数法引论",
          "brief": "考虑 $y''+py'+qy=f(x)$（(9.74)，$p,q$ 为常数，$f(x)\\not\\equiv0$）。由上节，非齐次通解 = 对应齐次通解 + 非齐次一个特解，齐次通解的求法已解决，现在只需求一个特解。也可用常数变易法求特解，但一般比较麻烦；当 $f(x)$ 属于应用上最重要的几类函数（多项式、指数、三角及其乘积组合）时，可用待定系数法：设想与 $f$ 同类型的特解形式，代入方程比较系数定出待定常数。",
          "body": [
            "由上节的讨论知，非齐次方程的通解由其对应齐次方程的通解加上非齐次方程的一个特解组成。前面已讨论过齐次方程通解的求法，现在只要能求出 (9.74) 的一个特解，便可得到 (9.74) 的通解。",
            "与一阶线性非齐次方程类似，也可用常数变易法来求 (9.74) 的特解，但一般来说这比较麻烦；而当非齐次项 $f(x)$ 属于下列几类函数时（这些也是应用上最重要的几类函数），可以不必用常数变易法，而用待定系数法求特解。",
            "注意：常系数齐次方程无论任何样式我们都可以解出其通解；但对常系数非齐次方程，没有简单的一般性方法，要根据非齐次项 $f(x)$ 的情况具体问题具体分析（此时仍是常系数方程）。",
            "下面依次讨论三种基本情况：$f(x)=P_n(x)$（多项式）、$f(x)=ae^{\\alpha x}$（指数）、$f(x)=a\\cos\\beta x+b\\sin\\beta x$（三角），最后给出乘积型等其他情况的特解形式总表。"
          ],
          "formulas": [
            "y''+py'+qy=f(x)\\tag{9.74}",
            "y=\\text{齐次通解}+y^*\\quad(y^*\\ \\text{为非齐次一个特解})"
          ],
          "source": "chap9-5.pdf",
          "pages": "第 8 页"
        },
        {
          "id": "pc-9-5-06",
          "sectionId": "pk-9-5",
          "kind": "method",
          "title": "情况 1：$f(x)=P_n(x)$ 的特解设法推导",
          "brief": "设 $P_n(x)=a_0x^n+a_1x^{n-1}+\\cdots+a_n$（$a_0\\neq0$），设想 $n$ 次多项式特解 $Q_n(x)=b_0x^n+\\cdots+b_n$（(9.75)），代入得 $Q_n''+pQ_n'+qQ_n=P_n$（(9.76)）。$q\\neq0$ 时两端都是 $n$ 次多项式，比较系数可定出 $n+1$ 个常数；$q=0,p\\neq0$ 时改设 $y=xQ_n(x)$（(9.77)）；$p=q=0$ 时再改设 $y=x^2Q_n(x)$。",
          "body": [
            "注意：这里的 $n$ 是 $x$ 的最高次数，不是方程的阶数——即使是二阶微分方程，右端非齐次项的次数也可以任意大。$Q_n'(x)$ 是 $n-1$ 次多项式，$Q_n''(x)$ 是 $n-2$ 次多项式。",
            "① 当 $q\\neq0$ 时，(9.76) 两端都是 $n$ 次多项式（非零项 $qQ_n(x)$ 的存在保证左端达到 $n$ 次，而 $Q_n''+pQ_n'$ 最多只有 $n-1$ 次），比较两端同次幂的系数可得 $n+1$ 个联立方程，从而定出 $b_0,b_1,\\cdots,b_n$，代回 (9.75) 所得 $Q_n(x)$ 就是 (9.74) 的解。",
            "② 当 $q=0$ 时，$qQ_n(x)=0$，(9.76) 左端次数不超过 $n-1$ 而右端是 $n$ 次，故 $Q_n(x)$ 不可能是解。改设 $y=Q(x)=xQ_n(x)$（(9.77)），求导 $y'=Q_n+xQ_n'$，$y''=2Q_n'+xQ_n''$，代入（此时 $q=0$）整理得 $x(Q_n''+pQ_n')+2Q_n'+pQ_n=P_n(x)$（(9.78)）。",
            "(a) 当 $p\\neq0$ 时，(9.78) 两端都是 $n$ 次多项式（非零项 $pQ_n(x)$ 使左端达到 $n$ 次），同理可定出 $n+1$ 个常数，代入 (9.77) 所得 $Q(x)$ 即为解。",
            "(b) 当 $p=0$ 时，(9.78) 左端是 $n-1$ 次多项式，$xQ_n(x)$ 也不可能是解。再设 $y=R(x)=x^2Q_n(x)$，求导 $y'=2xQ_n+x^2Q_n'$，$y''=2Q_n+4xQ_n'+x^2Q_n''$。此时 $p=q=0$，方程即 $y''=f(x)$，代入得 $x^2Q_n''+4xQ_n'+2Q_n=P_n$，两端都是 $n$ 次多项式，可定出 $n+1$ 个常数，代入 $y=x^2Q_n(x)$ 所得 $R(x)$ 即为解。",
            "规律：某形式不是解时，乘上一个 $x$ 再试。"
          ],
          "formulas": [
            "Q_n(x)=b_0x^n+b_1x^{n-1}+\\cdots+b_{n-1}x+b_n\\tag{9.75}",
            "Q_n''(x)+pQ_n'(x)+qQ_n(x)=P_n(x)\\tag{9.76}",
            "y=xQ_n(x)\\tag{9.77}",
            "x(Q_n''+pQ_n')+2Q_n'+pQ_n=P_n(x)\\tag{9.78}",
            "x^2Q_n''+4xQ_n'+2Q_n=P_n\\quad(p=q=0)"
          ],
          "editorNote": "讲义情况 1 末步写「将它们代入 (9.79) 式」，但正文并无编号 (9.79) 的公式，实指把定出的系数代入设法 $y=R(x)=x^2Q_n(x)$（该式在讲义中未编号），已按实际内容改写。",
          "source": "chap9-5.pdf",
          "pages": "第 8–9 页"
        },
        {
          "id": "pc-9-5-07",
          "sectionId": "pk-9-5",
          "kind": "theorem",
          "title": "结论 1.1：$f(x)=P_n(x)$ 时的特解设法",
          "brief": "方程 $y''+py'+qy=P_n(x)$（$P_n$ 为 $n$ 次多项式），特征方程 $\\lambda^2+p\\lambda+q=0$：① $0$ 不是特征根 $\\iff q\\neq0$，有特解 $y=Q_n(x)$；② $0$ 是单特征根 $\\iff q=0$ 且 $p\\neq0$，有特解 $y=xQ_n(x)$；③ $0$ 是重特征根 $\\iff p=q=0$，有特解 $y=x^2Q_n(x)$。其中 $Q_n(x)$ 为与 $P_n$ 同次数的多项式，系数待定（$n=0$ 时非齐次项为非零常数）。",
          "body": [
            "证明 1：若 $q\\neq0$，代入 $\\lambda=0$ 得 $0^2+p\\cdot0+q=q\\neq0$，故 0 不是根；反之，若特征根中不含 0，则必有 $q\\neq0$（否则 $\\lambda=0$ 会使特征方程成立）。",
            "证明 2：若 $q=0$ 且 $p\\neq0$，特征方程化为 $\\lambda^2+p\\lambda=\\lambda(\\lambda+p)=0$，根为 $\\lambda=0$ 和 $\\lambda=-p\\neq0$，故 0 为单根。反之，若 0 为单根，方程因式分解为 $\\lambda(\\lambda-\\lambda_2)=\\lambda^2-\\lambda_2\\lambda$，比较常数项得 $q=0$，比较一次项得 $p=-\\lambda_2\\neq0$。",
            "证明 3：若 $p=q=0$，特征方程为 $\\lambda^2=0$，故 0 为重根；反之，若 0 为重根，方程必可写为 $\\lambda^2=0$，即 $p=q=0$。",
            "记忆要点：$P_n(x)$ 是几次的，$Q_n(x)$ 就是几次的；看 0 是特征根的重数 $k$（$k=0,1,2$），特解就设 $x^kQ_n(x)$。"
          ],
          "formulas": [
            "q\\neq0:\\ y^*=Q_n(x);\\qquad q=0,p\\neq0:\\ y^*=xQ_n(x);\\qquad p=q=0:\\ y^*=x^2Q_n(x)",
            "\\lambda^2+p\\lambda=\\lambda(\\lambda+p)=0"
          ],
          "exampleIds": [
            "pe-9-5-05",
            "pe-9-5-06"
          ],
          "source": "chap9-5.pdf",
          "pages": "第 10 页"
        },
        {
          "id": "pc-9-5-08",
          "sectionId": "pk-9-5",
          "kind": "method",
          "title": "情况 2：$f(x)=ae^{\\alpha x}$ 的特解设法推导",
          "brief": "设 $a\\neq0$（否则 $f\\equiv0$）。设想 $y=Ae^{\\alpha x}$，代入得 $A(\\alpha^2+p\\alpha+q)e^{\\alpha x}=ae^{\\alpha x}$：$\\alpha$ 不是特征根时可唯一确定 $A$；$\\alpha$ 是特征根时出现矛盾 $0=ae^{\\alpha x}\\neq0$，改设 $y=Axe^{\\alpha x}$，代入得 $A(2\\alpha+p)e^{\\alpha x}=ae^{\\alpha x}$；$\\alpha$ 不是重特征根（$2\\alpha+p\\neq0$）时可定出 $A$；$\\alpha$ 是重特征根时再改设 $y=Ax^2e^{\\alpha x}$，代入得 $2Ae^{\\alpha x}=ae^{\\alpha x}$，$A=a/2$。",
          "body": [
            "设 $y=Ae^{\\alpha x}$（$A$ 待定），则 $y'=A\\alpha e^{\\alpha x}$，$y''=A\\alpha^2e^{\\alpha x}$，代入得 $y''+py'+qy=Ae^{\\alpha x}(\\alpha^2+p\\alpha+q)$，故方程化为 $A(\\alpha^2+p\\alpha+q)e^{\\alpha x}=ae^{\\alpha x}$。",
            "① 当 $\\alpha^2+p\\alpha+q\\neq0$（即 $\\alpha$ 不是特征根）时，能唯一确定 $A$ 的值（记作 $A^*$），$A^*e^{\\alpha x}$ 就是一个特解。",
            "② 当 $\\alpha^2+p\\alpha+q=0$ 时，上式变成矛盾的 $0=ae^{\\alpha x}\\neq0$，故 $Ae^{\\alpha x}$ 不是特解。改设 $y=Axe^{\\alpha x}$：$y'=Ae^{\\alpha x}(1+\\alpha x)$，$y''=Ae^{\\alpha x}(2\\alpha+\\alpha^2x)$，代入得 $y''+py'+qy=Ae^{\\alpha x}\\left[(\\alpha^2+p\\alpha+q)x+(2\\alpha+p)\\right]$，考虑 $\\alpha^2+p\\alpha+q=0$，方程化为 $A(2\\alpha+p)e^{\\alpha x}=ae^{\\alpha x}$。",
            "(a) 当 $2\\alpha+p\\neq0$（即 $\\alpha$ 不是重特征根）时，可确定 $A^*$，$A^*xe^{\\alpha x}$ 就是特解。",
            "(b) 当 $2\\alpha+p=0$（即 $\\alpha$ 是重特征根）时，进一步设 $y=Ax^2e^{\\alpha x}$，代入整理得（请读者自行代入验证）$Ae^{\\alpha x}\\left[(\\alpha^2+p\\alpha+q)x^2+2(2\\alpha+p)x+2\\right]=ae^{\\alpha x}$，即 $2Ae^{\\alpha x}=ae^{\\alpha x}$，确定的 $A^*=a/2$ 给出特解 $A^*x^2e^{\\alpha x}$。",
            "讲义脚注（本节一大规律）：某形式不是解时，乘上一个 $x$。",
            "重根判别（讲义脚注 14）：设实数 $\\alpha$ 已是特征方程的根，则 $\\alpha$ 为重根的充要条件是 $p=-2\\alpha$。证明：若 $\\alpha$ 是重根，则 $\\lambda^2+p\\lambda+q=(\\lambda-\\alpha)^2=\\lambda^2-2\\alpha\\lambda+\\alpha^2$，比较系数得 $p=-2\\alpha,q=\\alpha^2$；反之设 $p=-2\\alpha$，由 $\\alpha^2+p\\alpha+q=0$ 得 $q=\\alpha^2$，方程变为 $(\\lambda-\\alpha)^2=0$，$\\alpha$ 为重根。"
          ],
          "formulas": [
            "A(\\alpha^2+p\\alpha+q)e^{\\alpha x}=ae^{\\alpha x}",
            "Ae^{\\alpha x}\\left[(\\alpha^2+p\\alpha+q)x+(2\\alpha+p)\\right]=ae^{\\alpha x}",
            "Ae^{\\alpha x}\\left[(\\alpha^2+p\\alpha+q)x^2+2(2\\alpha+p)x+2\\right]=ae^{\\alpha x}",
            "\\alpha\\ \\text{为特征根时：}\\alpha\\ \\text{是重根}\\iff p=-2\\alpha"
          ],
          "source": "chap9-5.pdf",
          "pages": "第 12–13 页"
        },
        {
          "id": "pc-9-5-09",
          "sectionId": "pk-9-5",
          "kind": "theorem",
          "title": "结论 1.2：$f(x)=ae^{\\alpha x}$ 时的特解设法",
          "brief": "方程 $y''+py'+qy=ae^{\\alpha x}$（$a,\\alpha$ 为实常数，$a\\neq0$）：① $\\alpha$ 不是特征根时，有特解 $Ae^{\\alpha x}$；② $\\alpha$ 是单特征根时，有特解 $Axe^{\\alpha x}$；③ $\\alpha$ 是重特征根时，有特解 $Ax^2e^{\\alpha x}$；其中 $A$ 为待定常数。$\\alpha=0$ 时非齐次项为非零常数 $a$，结论与结论 1.1 一致。",
          "body": [
            "三条结论即上一卡推导的归纳：看 $\\alpha$ 是特征根的重数 $k$（$k=0,1,2$），特解设 $Ax^ke^{\\alpha x}$。",
            "当 $\\alpha=0$ 时，非齐次项变为非零常数 $a$：若 0 不是特征根（即 $q\\neq0$），可取特解 $y=A$；若 0 为单特征根（即 $q=0,p\\neq0$），可取特解 $y=Ax$；若 0 为重特征根（即 $p=q=0$），可取特解 $y=Ax^2$。这一结果与前面的结论 1.1 是一样的。"
          ],
          "formulas": [
            "\\alpha\\ \\text{不是特征根}:\\ y^*=Ae^{\\alpha x};\\quad \\text{单特征根}:\\ y^*=Axe^{\\alpha x};\\quad \\text{重特征根}:\\ y^*=Ax^2e^{\\alpha x}"
          ],
          "exampleIds": [
            "pe-9-5-07"
          ],
          "source": "chap9-5.pdf",
          "pages": "第 13 页"
        },
        {
          "id": "pc-9-5-10",
          "sectionId": "pk-9-5",
          "kind": "method",
          "title": "情况 3：$f(x)=a\\cos\\beta x+b\\sin\\beta x$ 的特解设法推导",
          "brief": "设 $a,b$ 不全为 0 且 $\\beta\\neq0$（否则 $f$ 为常数）。设想 $y=A\\cos\\beta x+B\\sin\\beta x$，代入比较系数得方程组 $(q-\\beta^2)A+p\\beta B=a$，$-p\\beta A+(q-\\beta^2)B=b$（(9.82)），系数行列式 $\\Delta=(q-\\beta^2)^2+p^2\\beta^2$。$\\beta\\mathrm{i}$ 不是特征根时 $\\Delta\\neq0$，有唯一解；$\\beta\\mathrm{i}$ 是特征根（即 $q-\\beta^2=0$ 且 $p\\beta=0$）时改设 $y=x(A\\cos\\beta x+B\\sin\\beta x)$，方程化为 $pA+2\\beta B=a$，$-2\\beta A+pB=b$，$\\Delta=p^2+4\\beta^2>0$，仍有唯一解。",
          "body": [
            "设 $y=A\\cos\\beta x+B\\sin\\beta x$，则 $y'=-A\\beta\\sin\\beta x+B\\beta\\cos\\beta x$，$y''=-A\\beta^2\\cos\\beta x-B\\beta^2\\sin\\beta x$。代入 $y''+py'+qy$ 并合并同类项得 $\\left[A(q-\\beta^2)+pB\\beta\\right]\\cos\\beta x+\\left[B(q-\\beta^2)-pA\\beta\\right]\\sin\\beta x$。",
            "由于函数组 $\\cos\\beta x,\\sin\\beta x$ 线性无关，两端系数应相等，得关于未知数 $A,B$ 的方程组 (9.82)。由线性代数理论，方程组有唯一解的充要条件是系数行列式 $\\Delta=(q-\\beta^2)^2+p^2\\beta^2\\neq0$。",
            "① 当 $q-\\beta^2$ 与 $p\\beta$ 不同时为零（等价于 $\\beta\\mathrm{i}$ 不是特征根）时 $\\Delta\\neq0$，(9.82) 有唯一解 $A^*,B^*$，特解为 $A^*\\cos\\beta x+B^*\\sin\\beta x$。",
            "判别（讲义脚注 15）：令 $\\lambda=\\beta\\mathrm{i}$ 代入特征方程得 $(\\beta\\mathrm{i})^2+p\\beta\\mathrm{i}+q=(q-\\beta^2)+p\\beta\\mathrm{i}=0$，成立的充要条件是实部虚部分别为零，即 $q-\\beta^2=0$ 与 $p\\beta=0$。故二者同时为零当且仅当 $\\beta\\mathrm{i}$ 是特征根；实系数方程复根成对，此时 $\\pm\\beta\\mathrm{i}$ 是一对特征根（由 $\\beta\\neq0$ 知 $p=0,q=\\beta^2$）。",
            "② 当 $q-\\beta^2=0$ 且 $p\\beta=0$ 时，(9.82) 无法确定 $A,B$。改设（再乘上 $x$）$y=x(A\\cos\\beta x+B\\sin\\beta x)$。记 $Y(x)=A\\cos\\beta x+B\\sin\\beta x$，则 $y=xY$，$y'=Y+xY'$，$y''=2Y'+xY''$，代入得 $y''+py'+qy=\\left[pY+2Y'\\right]+x\\left[Y''+pY'+qY\\right]$。",
            "注意 $Y''+pY'+qY=A[(q-\\beta^2)\\cos\\beta x-p\\beta\\sin\\beta x]+B[(q-\\beta^2)\\sin\\beta x+p\\beta\\cos\\beta x]$，当 $q-\\beta^2=0$ 且 $p\\beta=0$ 时该项消失，于是 $y''+py'+qy=pY+2Y'=(Ap+2\\beta B)\\cos\\beta x+(Bp-2\\beta A)\\sin\\beta x$。",
            "与右端比较系数得 $pA+2\\beta B=a$，$-2\\beta A+pB=b$，其系数行列式 $\\Delta=p^2+4\\beta^2>0$（注意 $\\beta\\neq0$），故有唯一解 $A^*,B^*$，$y=x(A^*\\cos\\beta x+B^*\\sin\\beta x)$ 就是特解。对二阶方程，$\\pm\\beta\\mathrm{i}$ 至多是单特征根，故乘一次 $x$ 即可。"
          ],
          "formulas": [
            "\\begin{cases}(q-\\beta^2)A+p\\beta B=a,\\\\ -p\\beta A+(q-\\beta^2)B=b\\end{cases}\\tag{9.82}",
            "\\Delta=(q-\\beta^2)^2+p^2\\beta^2",
            "\\beta\\mathrm{i}\\ \\text{是特征根}\\iff q-\\beta^2=0\\ \\text{且}\\ p\\beta=0",
            "\\begin{cases}pA+2\\beta B=a,\\\\ -2\\beta A+pB=b\\end{cases}\\quad \\Delta=p^2+4\\beta^2>0"
          ],
          "source": "chap9-5.pdf",
          "pages": "第 14–15 页"
        },
        {
          "id": "pc-9-5-11",
          "sectionId": "pk-9-5",
          "kind": "theorem",
          "title": "结论 1.3：$f(x)=a\\cos\\beta x+b\\sin\\beta x$ 时的特解设法",
          "brief": "方程 $y''+py'+qy=a\\cos\\beta x+b\\sin\\beta x$（$a,b$ 不全为 0，$\\beta\\neq0$）：① 当 $\\pm\\beta\\mathrm{i}$ 不是特征根时，有特解 $A\\cos\\beta x+B\\sin\\beta x$；② 当 $\\pm\\beta\\mathrm{i}$ 是特征根时，有特解 $x(A\\cos\\beta x+B\\sin\\beta x)$。其中 $A,B$ 为待定常数。",
          "body": [
            "两条结论即情况 3 推导的归纳：看 $\\beta\\mathrm{i}$ 是否为特征根，是则乘 $x$。",
            "注意：即使非齐次项只含 $\\cos\\beta x$（或只含 $\\sin\\beta x$），特解设法也必须同时含 $\\cos\\beta x$ 与 $\\sin\\beta x$ 两项——因为求导会使正弦余弦互相转化，比较系数时二者缺一不可（见例 1.8）。"
          ],
          "formulas": [
            "\\pm\\beta\\mathrm{i}\\ \\text{不是特征根}:\\ y^*=A\\cos\\beta x+B\\sin\\beta x",
            "\\pm\\beta\\mathrm{i}\\ \\text{是特征根}:\\ y^*=x(A\\cos\\beta x+B\\sin\\beta x)"
          ],
          "editorNote": "讲义结论 1.3 第 2 条原文写「当 ±βi 不是特征根时」，与第 1 条重复，系笔误；按 1.2.3 的推导及后文特解形式总表，应为「当 ±βi 是特征根时」，已按正确数学写入。",
          "exampleIds": [
            "pe-9-5-08"
          ],
          "source": "chap9-5.pdf",
          "pages": "第 16 页"
        },
        {
          "id": "pc-9-5-12",
          "sectionId": "pk-9-5",
          "kind": "formula",
          "title": "1.2.4 其他情况与特解形式总表",
          "brief": "对 $f(x)=P_n(x)e^{\\alpha x}$（$\\alpha=0$ 即情况 1，$P_n\\equiv$ 常数即情况 2）或 $f(x)=P_n(x)e^{\\alpha x}(a\\cos\\beta x+b\\sin\\beta x)$（$P_n\\equiv$ 常数且 $\\alpha=0$ 即情况 3），可作类似讨论得类似结论。总表（$Q_n,R_n$ 为 $n$ 次多项式，系数待定）：非齐次项中的指数 $\\alpha$（或复指数 $\\alpha\\pm\\mathrm{i}\\beta$）不是特征根时照类型设特解，是单特征根乘 $x$，是重特征根乘 $x^2$（三角乘积型对二阶方程只有乘 $x$ 的情形）。",
          "body": [
            "总表第 1 类 $f=P_n(x)$：0 不是特征根 → $Q_n(x)$；0 是单特征根 → $xQ_n(x)$；0 是重特征根 → $x^2Q_n(x)$。",
            "总表第 2 类 $f=ae^{\\alpha x}$：$\\alpha$ 不是特征根 → $Ae^{\\alpha x}$；$\\alpha$ 是单特征根 → $xAe^{\\alpha x}$；$\\alpha$ 是重特征根 → $x^2Ae^{\\alpha x}$。",
            "总表第 3 类 $f=a\\cos\\beta x+b\\sin\\beta x$：$\\pm\\mathrm{i}\\beta$ 不是特征根 → $A\\cos\\beta x+B\\sin\\beta x$；$\\pm\\mathrm{i}\\beta$ 是特征根 → $x(A\\cos\\beta x+B\\sin\\beta x)$。",
            "总表第 4 类 $f=P_n(x)e^{\\alpha x}$：$\\alpha$ 不是特征根 → $Q_n(x)e^{\\alpha x}$；$\\alpha$ 是单特征根 → $xQ_n(x)e^{\\alpha x}$；$\\alpha$ 是重特征根 → $x^2Q_n(x)e^{\\alpha x}$。",
            "总表第 5 类 $f=P_n(x)e^{\\alpha x}(a\\cos\\beta x+b\\sin\\beta x)$（$\\beta\\neq0$）：$\\alpha\\pm\\mathrm{i}\\beta$ 不是特征根 → $e^{\\alpha x}\\left[Q_n(x)\\cos\\beta x+R_n(x)\\sin\\beta x\\right]$；$\\alpha\\pm\\mathrm{i}\\beta$ 是特征根 → $xe^{\\alpha x}\\left[Q_n(x)\\cos\\beta x+R_n(x)\\sin\\beta x\\right]$。",
            "表 1 说明：第 1、2 类是第 4 类的特殊情况（分别取 $\\alpha=0$、$P_n\\equiv$ 常数）；第 3 类是第 5 类的特殊情况（$P_n\\equiv$ 常数、$\\alpha=0$）。第 1、2、3 类正是前面讨论过的三种情况。",
            "非齐次项为几项之和时（如 $x\\cos2x+\\sin x$，两项角度不同不属于表中同一类型），用本章 §4 的叠加原理（定理 3.7）分别求各方程的特解再相加（例 1.11）。待定系数法对高阶常系数非齐次方程同样适用（例 1.12 三阶、例 1.13 四阶）。"
          ],
          "formulas": [
            "f(x)=P_n(x)e^{\\alpha x}\\ \\Rightarrow\\ y^*=x^kQ_n(x)e^{\\alpha x}\\quad(k=\\alpha\\ \\text{作为特征根的重数})",
            "f(x)=P_n(x)e^{\\alpha x}(a\\cos\\beta x+b\\sin\\beta x)\\ \\Rightarrow\\ y^*=x^ke^{\\alpha x}\\left[Q_n(x)\\cos\\beta x+R_n(x)\\sin\\beta x\\right]"
          ],
          "exampleIds": [
            "pe-9-5-09",
            "pe-9-5-10",
            "pe-9-5-11",
            "pe-9-5-12",
            "pe-9-5-13"
          ],
          "source": "chap9-5.pdf",
          "pages": "第 16–17 页"
        }
      ],
      "examples": [
        {
          "id": "pe-9-5-01",
          "sectionId": "pk-9-5",
          "label": "例 1.1",
          "problem": "求微分方程 $4y''-12y'+9y=0$ 的通解。",
          "solution": [
            "方程的特征方程为 $4\\lambda^2-12\\lambda+9=0$，即 $(2\\lambda-3)^2=0$。",
            "特征根为 $\\lambda=\\dfrac32$（二重根）。",
            "由二重实根情形的通解公式，方程的通解为 $y(x)=(C_1+C_2x)e^{(3/2)x}$，其中 $C_1,C_2$ 为任意常数。"
          ],
          "answer": "$y(x)=(C_1+C_2x)e^{\\frac32x}$（$C_1,C_2$ 为任意常数）",
          "source": "chap9-5.pdf",
          "pages": "第 6 页"
        },
        {
          "id": "pe-9-5-02",
          "sectionId": "pk-9-5",
          "label": "例 1.2",
          "problem": "求下列微分方程的通解：(1) $y''+a^2y=0$（$a>0$）；(2) $y''-a^2y=0$（$a>0$）。",
          "solution": [
            "(1) 特征方程为 $\\lambda^2+a^2=0$，两特征根为 $\\lambda_{1,2}=\\pm a\\mathrm{i}$（共轭纯虚根）。",
            "因而方程有两个线性无关的特解 $\\cos ax$ 与 $\\sin ax$，通解为 $y(x)=C_1\\cos ax+C_2\\sin ax$（$C_1,C_2$ 为任意常数）。",
            "(2) 特征方程为 $\\lambda^2-a^2=0$，两特征根为 $\\lambda_{1,2}=\\pm a$（两相异实根）。",
            "因而方程有两个线性无关的特解 $e^{ax}$ 与 $e^{-ax}$，通解为 $y(x)=C_1e^{ax}+C_2e^{-ax}$（$C_1,C_2$ 为任意常数）。"
          ],
          "answer": "(1) $y=C_1\\cos ax+C_2\\sin ax$；(2) $y=C_1e^{ax}+C_2e^{-ax}$",
          "source": "chap9-5.pdf",
          "pages": "第 6 页"
        },
        {
          "id": "pe-9-5-03",
          "sectionId": "pk-9-5",
          "label": "例 1.3",
          "problem": "列举实系数多项式可能出现的根的组合情况（每种组合都体现代数基本定理以及复共轭成对出现的性质），并写出对应常系数齐次方程的通解。",
          "solution": [
            "① 所有根都是不同的实数（无重根、无复根）：如 $n=3$，根为 $\\lambda_1=-2,\\lambda_2=0,\\lambda_3=3$，通解为 $y(x)=C_1e^{-2x}+C_2+C_3e^{3x}$（根 0 对应 $e^{0x}=1$）。",
            "② 所有根都是实数但存在重根：如 $n=4$，根为 $1,1,-2,3$（1 是二重根），通解为 $y(x)=(C_1+C_2x)e^x+C_3e^{-2x}+C_4e^{3x}$。",
            "③ 一个实根 + 一对共轭复根：如 $n=3$，根为 $2,1+\\mathrm{i},1-\\mathrm{i}$，通解为 $y(x)=C_1e^{2x}+C_2e^x\\cos x+C_3e^x\\sin x$。",
            "④ 两对共轭复根（无实根）：如 $n=4$，根为 $\\mathrm{i},-\\mathrm{i},2+\\mathrm{i},2-\\mathrm{i}$，通解为 $y(x)=C_1\\cos x+C_2\\sin x+C_3e^{2x}\\cos x+C_4e^{2x}\\sin x$。",
            "⑤ 一个实重根 + 一对共轭复根：如 $n=4$，根为 $3,3,-1+2\\mathrm{i},-1-2\\mathrm{i}$，通解为 $y(x)=(C_1+C_2x)e^{3x}+C_3e^{-x}\\cos2x+C_4e^{-x}\\sin2x$。",
            "⑥ 一个实根 + 两对共轭复根：如 $n=5$，根为 $0,\\mathrm{i},-\\mathrm{i},1+\\mathrm{i},1-\\mathrm{i}$，通解为 $y(x)=C_1+C_2\\cos x+C_3\\sin x+C_4e^x\\cos x+C_5e^x\\sin x$。"
          ],
          "answer": "六种组合的通解见解答：实根按重数配 $x^k e^{\\lambda x}$，复根成对配 $e^{\\alpha x}\\cos\\beta x,e^{\\alpha x}\\sin\\beta x$",
          "source": "chap9-5.pdf",
          "pages": "第 7 页"
        },
        {
          "id": "pe-9-5-04",
          "sectionId": "pk-9-5",
          "label": "例 1.4",
          "problem": "求 $y^{(4)}+4y'+3y=0$ 的通解。",
          "solution": [
            "特征方程为 $\\lambda^4+4\\lambda+3=0$。",
            "不难看出 $\\lambda=-1$ 是一个特征根，于是利用多项式除法可得 $\\lambda^4+4\\lambda+3=(\\lambda+1)(\\lambda^3-\\lambda^2+\\lambda+3)=(\\lambda+1)^2(\\lambda^2-2\\lambda+3)$。",
            "由此求得四个特征根：$\\lambda_{1,2}=-1$（二重实根），$\\lambda_{3,4}=1\\pm\\sqrt2\\,\\mathrm{i}$（一对共轭复根）。",
            "二重根 $-1$ 对应 $e^{-x},xe^{-x}$；复根 $1\\pm\\sqrt2\\,\\mathrm{i}$ 对应 $e^x\\cos\\sqrt2x,e^x\\sin\\sqrt2x$。所求通解为 $y(x)=(C_1+C_2x)e^{-x}+e^x\\left(C_3\\cos\\sqrt2x+C_4\\sin\\sqrt2x\\right)$，其中 $C_1,C_2,C_3,C_4$ 为任意常数。"
          ],
          "answer": "$y(x)=(C_1+C_2x)e^{-x}+e^x\\left(C_3\\cos\\sqrt2x+C_4\\sin\\sqrt2x\\right)$",
          "source": "chap9-5.pdf",
          "pages": "第 7–8 页"
        },
        {
          "id": "pe-9-5-05",
          "sectionId": "pk-9-5",
          "label": "例 1.5",
          "problem": "求方程 $y''+y=x^2+x$ 的通解。",
          "solution": [
            "对应齐次方程的特征方程为 $\\lambda^2+1=0$，特征根为 $\\lambda_{1,2}=\\pm\\mathrm{i}$，齐次方程的通解为 $C_1\\cos x+C_2\\sin x$。",
            "非齐次项是一个二次多项式（注意：非齐次项的次数不是微分方程的阶数，二阶方程右端多项式次数可以任意大），且 0 不是特征根，故设特解 $Q_2(x)=b_0x^2+b_1x+b_2$（$b_0,b_1,b_2$ 待定）。",
            "代入原方程（$Q_2''=2b_0$）得 $2b_0+b_0x^2+b_1x+b_2=x^2+x$。",
            "比较同次项系数得 $b_0=1$，$b_1=1$，$2b_0+b_2=0$，解得 $b_0=1,b_1=1,b_2=-2$，得特解 $Q_2(x)=x^2+x-2$。",
            "因而通解为 $y(x)=C_1\\cos x+C_2\\sin x+x^2+x-2$。"
          ],
          "answer": "$y(x)=C_1\\cos x+C_2\\sin x+x^2+x-2$",
          "source": "chap9-5.pdf",
          "pages": "第 10–11 页"
        },
        {
          "id": "pe-9-5-06",
          "sectionId": "pk-9-5",
          "label": "例 1.6",
          "problem": "求方程 $y''+2y'=5$ 的通解（右端是非零常数，所以不是齐次方程）。",
          "solution": [
            "非齐次项 5 为常数。齐次方程为 $y''+2y'=0$，其特征方程为 $\\lambda^2+2\\lambda=\\lambda(\\lambda+2)=0$，特征根为 $\\lambda=0$ 和 $\\lambda=-2$。",
            "因而齐次方程的通解为 $C_1+C_2e^{-2x}$。",
            "非齐次项为常数，即 $n=0$ 次多项式，取 $Q_0(x)=A$；且 0 为单特征根，根据结论 1.1，特解形式取 $y=xA$（$A$ 待定）。",
            "计算 $y'=A$，$y''=0$，代入原方程得 $0+2A=5$，解得 $A=\\dfrac52$，特解为 $y=\\dfrac52x$。",
            "原方程的通解为齐次通解与特解之和：$y(x)=C_1+C_2e^{-2x}+\\dfrac52x$。"
          ],
          "answer": "$y(x)=C_1+C_2e^{-2x}+\\dfrac52x$",
          "source": "chap9-5.pdf",
          "pages": "第 11 页"
        },
        {
          "id": "pe-9-5-07",
          "sectionId": "pk-9-5",
          "label": "例 1.7",
          "problem": "求 $y''+9y=e^{5x}$ 的通解。",
          "solution": [
            "对应齐次方程的特征方程为 $\\lambda^2+9=0$，特征根为 $\\pm3\\mathrm{i}$，齐次通解为 $C_1\\cos3x+C_2\\sin3x$。",
            "$\\alpha=5$ 不是特征根，所以设方程有特解 $y=Ae^{5x}$。",
            "代入微分方程得 $A(25+9)e^{5x}=e^{5x}$，由此得 $A=\\dfrac{1}{34}$，故特解 $y^*=\\dfrac{1}{34}e^{5x}$。",
            "于是微分方程的通解为 $y(x)=C_1\\cos3x+C_2\\sin3x+\\dfrac{1}{34}e^{5x}$。"
          ],
          "answer": "$y(x)=C_1\\cos3x+C_2\\sin3x+\\dfrac{1}{34}e^{5x}$",
          "source": "chap9-5.pdf",
          "pages": "第 13–14 页"
        },
        {
          "id": "pe-9-5-08",
          "sectionId": "pk-9-5",
          "label": "例 1.8",
          "problem": "求方程 $y''+2y'+2y=7\\cos x+\\sin x$ 的一个特解。",
          "solution": [
            "对应齐次方程的特征方程为 $\\lambda^2+2\\lambda+2=0$，特征根为 $-1\\pm\\mathrm{i}$，$\\mathrm{i}$ 不是特征根，所以设一特解为 $y(x)=A\\cos x+B\\sin x$。",
            "代入方程：$y''=-A\\cos x-B\\sin x$，$2y'=-2A\\sin x+2B\\cos x$，$2y=2A\\cos x+2B\\sin x$，合并得 $(A+2B)\\cos x+(B-2A)\\sin x=7\\cos x+\\sin x$。",
            "比较系数得 $A+2B=7$，$B-2A=1$，解得 $A=1,B=3$。",
            "故方程的一个特解为 $y^*=\\cos x+3\\sin x$。"
          ],
          "answer": "$y^*=\\cos x+3\\sin x$",
          "editorNote": "讲义写「对应的齐次方程的特征根为 1±i」，但 $\\lambda^2+2\\lambda+2=0$ 的根为 $-1\\pm\\mathrm{i}$（实部 $-p/2=-1$），已更正；不影响后续「i 不是特征根」的判断与解答。",
          "source": "chap9-5.pdf",
          "pages": "第 16 页"
        },
        {
          "id": "pe-9-5-09",
          "sectionId": "pk-9-5",
          "label": "例 1.9",
          "problem": "求微分方程 $y''+y'=3x^2+2x$ 的一个特解。",
          "solution": [
            "对应齐次方程的特征方程为 $\\lambda^2+\\lambda=0$，特征根为 $\\lambda_1=-1,\\lambda_2=0$。",
            "非齐次项是一个二次多项式，由于 0 是单特征根，故设方程有特解 $y=x(b_0x^2+b_1x+b_2)$（$b_0,b_1,b_2$ 待定）。",
            "求导：$y'=3b_0x^2+2b_1x+b_2$，$y''=6b_0x+2b_1$，代入原方程有 $(6b_0x+2b_1)+(3b_0x^2+2b_1x+b_2)=3x^2+2x$。",
            "整理得 $3b_0x^2+(2b_1+6b_0)x+2b_1+b_2=3x^2+2x$，比较两端同次项系数得 $3b_0=3$，$2b_1+6b_0=2$，$2b_1+b_2=0$。",
            "解得 $b_0=1,b_1=-2,b_2=4$，故方程有特解 $y^*(x)=x(x^2-2x+4)$。"
          ],
          "answer": "$y^*(x)=x(x^2-2x+4)$",
          "source": "chap9-5.pdf",
          "pages": "第 16–17 页"
        },
        {
          "id": "pe-9-5-10",
          "sectionId": "pk-9-5",
          "label": "例 1.10",
          "problem": "求微分方程 $y''-6y'+9y=e^{3x}$ 的一个特解。",
          "solution": [
            "对应齐次方程的特征方程为 $\\lambda^2-6\\lambda+9=0$，特征根是 $\\lambda_1=\\lambda_2=3$。",
            "3 是二重特征根，故设方程特解为 $y=Ax^2e^{3x}$（$A$ 待定）。",
            "求导：$y'=Ae^{3x}(3x^2+2x)$，$y''=Ae^{3x}(9x^2+12x+2)$，代入原方程有 $Ae^{3x}(9x^2+12x+2)-6Ae^{3x}(3x^2+2x)+9Ax^2e^{3x}=e^{3x}$。",
            "整理得 $2Ae^{3x}=e^{3x}$，由此得 $A=\\dfrac12$。",
            "故方程的一个特解为 $y^*(x)=\\dfrac12x^2e^{3x}$。"
          ],
          "answer": "$y^*(x)=\\dfrac12x^2e^{3x}$",
          "source": "chap9-5.pdf",
          "pages": "第 17–18 页"
        },
        {
          "id": "pe-9-5-11",
          "sectionId": "pk-9-5",
          "label": "例 1.11",
          "problem": "求微分方程 $y''+y=x\\cos2x+\\sin x$（(9.83)）的一个特解。",
          "solution": [
            "方程的非齐次项由两项组成，且余弦函数与正弦函数中的角度不等，因而不属于总表所列的几种类型。根据本章 §4 的叠加原理（定理 3.7），可先分别求出 $y''+y=x\\cos2x$（(9.84)）与 $y''+y=\\sin x$（(9.85)）的特解，再将两特解相加即得 (9.83) 的特解。",
            "先考虑 (9.84)（对应总表第 5 类）：齐次方程特征根为 $\\pm\\mathrm{i}$，$2\\mathrm{i}$ 不是特征根，右端是 $P_1(x)(a\\cos2x+b\\sin2x)$ 的形式，故设特解 $y=(Ax+B)\\cos2x+(Cx+D)\\sin2x$。",
            "代入 (9.84) 得 $(-3Ax-3B+4C)\\cos2x+(-3Cx-3D-4A)\\sin2x=x\\cos2x$，比较系数得 $-3A=1$，$-3B+4C=0$，$-3C=0$，$-3D-4A=0$。",
            "解得 $A=-\\dfrac13$，$B=C=0$，$D=\\dfrac49$，所以 (9.84) 有特解 $y_1(x)=-\\dfrac13x\\cos2x+\\dfrac49\\sin2x$。",
            "再考虑 (9.85)（总表第 3 类）：右端是 $a\\cos x+b\\sin x$ 的形式，且 $\\pm\\mathrm{i}$ 正好是齐次方程的特征根，所以设特解 $y=x(M\\cos x+N\\sin x)$。",
            "代入 (9.85) 得 $2N\\cos x-2M\\sin x=\\sin x$，由此推出 $N=0,M=-\\dfrac12$，因而 (9.85) 有特解 $y_2(x)=-\\dfrac12x\\cos x$。",
            "两特解之和即为 (9.83) 的特解：$y^*(x)=y_1(x)+y_2(x)=-\\dfrac13x\\cos2x+\\dfrac49\\sin2x-\\dfrac12x\\cos x$。"
          ],
          "answer": "$y^*(x)=-\\dfrac13x\\cos2x+\\dfrac49\\sin2x-\\dfrac12x\\cos x$",
          "editorNote": "讲义引用「本章 §4 中的定理 6」，本章 §4 中非齐次项叠加原理的编号为定理 3.7，已按正确编号引用；比较系数方程组讲义写作 $3C=0,\\ 3D+4A=0$，与 $-3C=0,\\ -3D-4A=0$ 等价，按代入直接结果写入。",
          "source": "chap9-5.pdf",
          "pages": "第 18–19 页"
        },
        {
          "id": "pe-9-5-12",
          "sectionId": "pk-9-5",
          "label": "例 1.12",
          "problem": "求解方程 $y'''-2y''-y'+2y=e^x$（三阶常系数非齐次方程，说明待定系数法对高阶方程同样适用）。",
          "solution": [
            "第一步（求齐次通解）：特征方程为 $r^3-2r^2-r+2=0$。试代 $r=1$ 得 $1-2-1+2=0$，所以 $r=1$ 是一个根。提出因子分解：$r^3-2r^2-r+2=(r-1)(r^2-r-2)=(r-1)(r-2)(r+1)$，所有特征根为 $r=1,2,-1$。",
            "因此齐次方程的通解为 $y_h=C_1e^x+C_2e^{2x}+C_3e^{-x}$（$C_1,C_2,C_3$ 为任意常数）。",
            "第二步（求特解）：非齐次项为 $e^x$，而 $r=1$ 为单特征根，按总表「$ae^{\\alpha x}$，$\\alpha$ 是单特征根」一行，令特解形式为 $y^*=xAe^x$（$A$ 待定）。",
            "求导：$y^{*\\prime}=A(1+x)e^x$，$y^{*\\prime\\prime}=A(2+x)e^x$，$y^{*\\prime\\prime\\prime}=A(3+x)e^x$，代入原方程：$[3Ae^x+Axe^x]-2[2Ae^x+Axe^x]-[Ae^x+Axe^x]+2[Axe^x]=-2Ae^x$。",
            "方程化为 $-2Ae^x=e^x$，得 $A=-\\dfrac12$，所以特解为 $y^*=-\\dfrac12xe^x$。",
            "第三步（写出通解）：齐次通解与特解相加，得 $y=y_h+y^*=C_1e^x+C_2e^{2x}+C_3e^{-x}-\\dfrac12xe^x$。",
            "本例说明：当非齐次项 $e^x$ 对应的 $r=1$ 是单特征根时，乘以 $x$ 得到正确的特解形式；类似方法适用于总表所列其它形式的 $f(x)$，只需根据特征根的重数作相应调整。"
          ],
          "answer": "$y=C_1e^x+C_2e^{2x}+C_3e^{-x}-\\dfrac12xe^x$",
          "editorNote": "讲义末步写「$y=y_h+y$」，特解与通解混用同一符号 $y$，已改写为 $y=y_h+y^*$；讲义引用总表行写作「$a\\,e^{ax}$」，指数应为 $\\alpha$（即 $ae^{\\alpha x}$），已按总表正确记号引用。",
          "source": "chap9-5.pdf",
          "pages": "第 19–20 页"
        },
        {
          "id": "pe-9-5-13",
          "sectionId": "pk-9-5",
          "label": "例 1.13",
          "problem": "求方程 $y^{(4)}-4y'''+10y''-12y'+5y=e^x\\sin2x$ 的一个特解。",
          "solution": [
            "对应齐次方程的特征方程为 $\\lambda^4-4\\lambda^3+10\\lambda^2-12\\lambda+5=(\\lambda^2-2\\lambda+5)(\\lambda^2-2\\lambda+1)=0$。",
            "由 $\\lambda^2-2\\lambda+5=0$ 得 $\\lambda=1\\pm2\\mathrm{i}$；由 $\\lambda^2-2\\lambda+1=(\\lambda-1)^2=0$ 得二重根 $\\lambda=1$。",
            "非齐次项 $e^x\\sin2x$ 属总表第 5 类（$P_0\\equiv$ 常数，$\\alpha=1,\\beta=2$），这里 $\\alpha\\pm\\mathrm{i}\\beta=1\\pm2\\mathrm{i}$ 是（单）特征根，所以特解的形式为 $y^*(x)=xe^x(A\\cos2x+B\\sin2x)$。",
            "代入原方程可定出 $A,B$（讲义留作练习，请读者自己完成）。"
          ],
          "answer": "特解形式 $y^*(x)=xe^x(A\\cos2x+B\\sin2x)$，代入原方程定出 $A,B$（读者练习）",
          "source": "chap9-5.pdf",
          "pages": "第 20 页"
        }
      ]
    },
    {
      "id": "pk-9-6",
      "chapterId": "pk-ch9",
      "number": "9.6",
      "title": "常数变易法与欧拉方程",
      "intro": "当二阶线性非齐次方程的非齐次项不属于 §5 待定系数法适用的几类函数，或方程的系数不是常数时，待定系数法不再适用。本节介绍常数变易法：把齐次通解中的两个任意常数换成待定函数 $C_1(x),C_2(x)$，人为附加条件 $C_1'\\varphi_1+C_2'\\varphi_2=0$ 后，导出以 $C_1'(x),C_2'(x)$ 为未知量的线性方程组（其系数行列式是朗斯基行列式，处处不为零），解出并积分即得非齐次方程的特解乃至通解；再讨论一类重要的变系数齐次线性方程——欧拉方程，通过自变量替换 $x=e^t$（即 $t=\\ln x$）把它化为常系数线性方程求解。",
      "sources": [
        "chap9-6-and-9-7.pdf"
      ],
      "cards": [
        {
          "id": "pc-9-6-01",
          "sectionId": "pk-9-6",
          "kind": "method",
          "title": "常数变易法的基本想法与公式推导",
          "brief": "设已求出齐次方程 $y''+p(x)y'+q(x)y=0$（(9.90)）的两个线性无关特解 $\\varphi_1(x),\\varphi_2(x)$，齐次通解为 $C_1\\varphi_1+C_2\\varphi_2$。关键步骤：把两个任意常数换成待定函数，设 $y=C_1(x)\\varphi_1(x)+C_2(x)\\varphi_2(x)$（(9.91)）是非齐次方程 (9.92) 的解。求导后人为附加条件 $C_1'\\varphi_1+C_2'\\varphi_2=0$（(9.93)），代入方程并利用 $\\varphi_1,\\varphi_2$ 是齐次解，得 $C_1'\\varphi_1'+C_2'\\varphi_2'=f(x)$（(9.96)）。联立 (9.93)(9.96) 解出 $C_1',C_2'$（系数行列式为朗斯基行列式 $W(x)\\neq 0$），积分后代回 (9.91) 即得非齐次方程的解。",
          "body": [
            "动机：由本章 §5，非齐次项属于几类特殊函数时可用待定系数法求特解。但 ① 当非齐次项不属于上述几类函数（→ 常数变易法），② 或当二阶线性方程的系数不是常数时（→ 只讨论欧拉方程），可用常数变易法和换元法来求非齐次方程的特解。",
            "现欲求非齐次方程 $y''+p(x)y'+q(x)y=f(x)$（(9.92)）。设已求出对应齐次方程 (9.90) 的两个线性无关特解 $\\varphi_1(x)$ 与 $\\varphi_2(x)$，于是齐次通解为 $y(x)=C_1\\varphi_1(x)+C_2\\varphi_2(x)$。",
            "关键步骤（「常数变易」名称的来由）：将齐次通解中的两个任意常数 $C_1,C_2$ 分别换成两个待定函数 $C_1(x),C_2(x)$，并设 $y(x)=C_1(x)\\varphi_1(x)+C_2(x)\\varphi_2(x)$（(9.91)）是非齐次方程 (9.92) 的解。",
            "对 (9.91) 求导：$y'=C_1(x)\\varphi_1'(x)+C_2(x)\\varphi_2'(x)+C_1'(x)\\varphi_1(x)+C_2'(x)\\varphi_2(x)$。为避免在 $y''$ 中出现待定函数 $C_1(x),C_2(x)$ 的二阶导数，额外人为地（故意地）引入条件 $C_1'(x)\\varphi_1(x)+C_2'(x)\\varphi_2(x)=0$（(9.93)）。",
            "这样便有 $y'(x)=C_1(x)\\varphi_1'(x)+C_2(x)\\varphi_2'(x)$；再求导得 $y''=C_1(x)\\varphi_1''(x)+C_2(x)\\varphi_2''(x)+C_1'(x)\\varphi_1'(x)+C_2'(x)\\varphi_2'(x)$。",
            "将 $y,y',y''$ 代入原非齐次方程并按 $C_1(x),C_2(x)$ 分组：$C_1'\\varphi_1'+C_2'\\varphi_2'+C_1(x)[\\varphi_1''+p(x)\\varphi_1'+q(x)\\varphi_1]+C_2(x)[\\varphi_2''+p(x)\\varphi_2'+q(x)\\varphi_2]=f(x)$。由于 $\\varphi_1,\\varphi_2$ 分别是齐次方程的解，两个方括号都为零，含 $C_1(x),C_2(x)$ 的部分消去，仅剩下 $C_1'(x)\\varphi_1'(x)+C_2'(x)\\varphi_2'(x)=f(x)$（(9.96)）。",
            "联合 (9.93) 与 (9.96)，得到以 $C_1'(x),C_2'(x)$ 为未知函数的方程组，其系数行列式正好是 $\\varphi_1,\\varphi_2$ 的朗斯基行列式 $W(x)\\neq 0$（因为 $\\varphi_1,\\varphi_2$ 线性无关；注意此时 $W(x)\\neq 0$ 对任意 $x$ 都成立——齐次方程解组的朗斯基行列式要么恒为零要么处处不为零）。因而方程组能确定唯一的函数组 $C_1'(x),C_2'(x)$，积分便得 $C_1(x),C_2(x)$，代入 (9.91) 便得非齐次方程的解。",
            "讲义脚注：我们已经学会求解任意形式的常系数线性齐次微分方程的通解；但当 $p(x),q(x)$ 不是常数时，尚不清楚一般齐次方程的解法，暂时不会遇到这种情况。"
          ],
          "formulas": [
            "y''+p(x)y'+q(x)y=f(x)\\tag{9.92}",
            "y''+p(x)y'+q(x)y=0\\tag{9.90}",
            "y(x)=C_1(x)\\varphi_1(x)+C_2(x)\\varphi_2(x)\\tag{9.91}",
            "C_1'(x)\\varphi_1(x)+C_2'(x)\\varphi_2(x)=0\\tag{9.93}",
            "C_1'(x)\\varphi_1'(x)+C_2'(x)\\varphi_2'(x)=f(x)\\tag{9.96}",
            "\\begin{cases}C_1'(x)\\varphi_1(x)+C_2'(x)\\varphi_2(x)=0,\\\\ C_1'(x)\\varphi_1'(x)+C_2'(x)\\varphi_2'(x)=f(x)\\end{cases}"
          ],
          "editorNote": "讲义本节公式编号与出现次序不一致：非齐次方程先编号为 (9.92)，随后齐次方程、变易设法才编号 (9.90)、(9.91)，且 (9.94)、(9.95) 缺号（中间推导式未编号）。此为讲义原貌而非数学错误，现保留原编号不作改动。",
          "source": "chap9-6-and-9-7.pdf",
          "pages": "第 3–4 页"
        },
        {
          "id": "pc-9-6-02",
          "sectionId": "pk-9-6",
          "kind": "theorem",
          "title": "结论 1.1：常数变易法的步骤",
          "brief": "求常系数非齐次方程 $y''+py'+qy=f(x)$（(9.92)，$f(x)$ 最好不属于 §5 所述几类）：① 找到齐次方程的通解 $C_1\\varphi_1(x)+C_2\\varphi_2(x)$；② 设非齐次方程的解为 $y(x)=C_1(x)\\varphi_1(x)+C_2(x)\\varphi_2(x)$，其中 $C_1(x),C_2(x)$ 满足方程组 $C_1'\\varphi_1+C_2'\\varphi_2=0$，$C_1'\\varphi_1'+C_2'\\varphi_2'=f(x)$；③ 解出 $C_1'(x),C_2'(x)$；④ 积分并代回 $y(x)=C_1(x)\\varphi_1(x)+C_2(x)\\varphi_2(x)$，即得非齐次方程的一个特解。",
          "body": [
            "步骤 1：找到齐次方程的通解 $C_1\\varphi_1(x)+C_2\\varphi_2(x)$（常系数齐次方程的通解总会求，见 §5）。",
            "步骤 2：设非齐次方程的解为 $y(x)=C_1(x)\\varphi_1(x)+C_2(x)\\varphi_2(x)$，其中 $C_1(x)$ 与 $C_2(x)$ 满足方程组 $\\begin{cases}C_1'(x)\\varphi_1(x)+C_2'(x)\\varphi_2(x)=0,\\\\ C_1'(x)\\varphi_1'(x)+C_2'(x)\\varphi_2'(x)=f(x).\\end{cases}$",
            "步骤 3：解出 $C_1'(x)$ 和 $C_2'(x)$（系数行列式 $W(x)\\neq 0$，必有唯一解）。",
            "步骤 4：积分 $C_1'(x)$ 和 $C_2'(x)$，并代回到 $y(x)=C_1(x)\\varphi_1(x)+C_2(x)\\varphi_2(x)$，即是非齐次方程的一个特解。",
            "讲义脚注 a：其实 $f(x)$ 就算属于 §5 那几种类型，也可以用常数变易法解出来，只是会麻烦一些（见例 1.2 的两种解法对比）。",
            "讲义脚注 b：积分时的自由变量（任意常数）可以直接带上，它们将会是最终通解的自由变量，于是可以直接得到通解（见例 1.1）。",
            "说明：推导对变系数 $p(x),q(x)$ 同样成立，只要能事先知道齐次方程的两个线性无关解；结论表述为常系数情形，是因为常系数齐次方程的通解我们一定会求。"
          ],
          "formulas": [
            "y''+py'+qy=f(x)\\tag{9.92}",
            "\\begin{cases}C_1'(x)\\varphi_1(x)+C_2'(x)\\varphi_2(x)=0,\\\\ C_1'(x)\\varphi_1'(x)+C_2'(x)\\varphi_2'(x)=f(x)\\end{cases}",
            "y(x)=C_1(x)\\varphi_1(x)+C_2(x)\\varphi_2(x)"
          ],
          "exampleIds": [
            "pe-9-6-01",
            "pe-9-6-02",
            "pe-9-6-03"
          ],
          "source": "chap9-6-and-9-7.pdf",
          "pages": "第 4 页"
        },
        {
          "id": "pc-9-6-03",
          "sectionId": "pk-9-6",
          "kind": "method",
          "title": "1.2 欧拉方程：定义与化常系数方程的换元",
          "brief": "形如 $a_0x^ny^{(n)}+a_1x^{n-1}y^{(n-1)}+\\cdots+a_{n-1}xy'+a_ny=0$（(9.100)，$a_i$ 为常数）的方程称为欧拉方程。它不是常系数线性方程；在 $x>0$ 或 $x<0$ 的区间上统一令 $t=\\ln|x|$，则 $xy'_x=y'_t$，$x^2y''_{xx}=y''_{tt}-y'_t$，一般 $x^ky^{(k)}_x=P_k(D_t)y$；代入原方程即化为常系数线性方程。",
          "body": [
            "定义：$a_0x^ny^{(n)}+a_1x^{n-1}y^{(n-1)}+\\cdots+a_{n-1}xy'+a_ny=0$（(9.100)），其中 $a_i$（$i=0,1,\\cdots,n$）为常数。例如 $\\dfrac32xy'-y=0$，$x^2y''-3xy'+4y=0$。特点：$k$ 阶导数项的系数是 $x^k$ 的常数倍。",
            "欧拉方程不是常系数的线性方程，但做适当的自变量替换后可化为常系数方程。在 $x>0$ 或 $x<0$ 的区间上分别讨论，统一令 $t=\\ln|x|$，即 $|x|=e^t$，$x=\\operatorname{sgn}(x)e^t$。由 $\\dfrac{\\mathrm{d}t}{\\mathrm{d}x}=\\dfrac1x$，得 $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}\\dfrac1x$；若写成 $e^{-t}$，则 $x>0$ 时为 $\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}e^{-t}$，$x<0$ 时为 $-\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}e^{-t}$。",
            "一阶导数（链式法则）：$\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}\\cdot\\dfrac{\\mathrm{d}t}{\\mathrm{d}x}=\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}\\cdot\\dfrac1x$，即 $x\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}$；符号在两个半轴上统一。",
            "二阶导数：$\\dfrac{\\mathrm{d}^2y}{\\mathrm{d}x^2}=\\dfrac{\\mathrm{d}}{\\mathrm{d}x}\\left(\\dfrac1x\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}\\right)=\\dfrac1x\\dfrac{\\mathrm{d}}{\\mathrm{d}t}\\left(\\dfrac1x\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}\\right)=\\dfrac1x\\left(-\\dfrac1x\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}+\\dfrac1x\\dfrac{\\mathrm{d}^2y}{\\mathrm{d}t^2}\\right)=\\left(\\dfrac{\\mathrm{d}^2y}{\\mathrm{d}t^2}-\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}\\right)e^{-2t}$，故 $x^2\\dfrac{\\mathrm{d}^2y}{\\mathrm{d}x^2}=\\dfrac{\\mathrm{d}^2y}{\\mathrm{d}t^2}-\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}$。",
            "三阶导数：$x^3\\dfrac{\\mathrm{d}^3y}{\\mathrm{d}x^3}=\\dfrac{\\mathrm{d}^3y}{\\mathrm{d}t^3}-3\\dfrac{\\mathrm{d}^2y}{\\mathrm{d}t^2}+2\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}$。讲义脚注：虽然不太可能出现三阶方程的情况，请读者自行推导该表达式；$\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}$、$\\dfrac{\\mathrm{d}^2y}{\\mathrm{d}x^2}$ 的结果建议直接背住。",
            "一般地（$k=1,2,\\cdots,n$）：$x^k\\dfrac{\\mathrm{d}^ky}{\\mathrm{d}x^k}=P_k(D_t)y$，其中 $P_1(\\lambda)=\\lambda$，$P_{k+1}(\\lambda)=(\\lambda-k)P_k(\\lambda)$，$D_t=\\dfrac{\\mathrm{d}}{\\mathrm{d}t}$；$P_k$ 是常系数多项式，不再含 $x$ 的符号。",
            "将以上各式代入 (9.100)，各阶导数前的 $x^k$ 被 $P_k(D_t)$ 整体替换，方程即整理为常系数线性方程 $b_0\\dfrac{\\mathrm{d}^ny}{\\mathrm{d}t^n}+b_1\\dfrac{\\mathrm{d}^{n-1}y}{\\mathrm{d}t^{n-1}}+\\cdots+b_{n-1}\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}+b_ny=0$（$b_i$ 为某些常数）。两个半轴得到同一个方程；按 §5 方法求出 $y(t)$ 后，把 $t=\\ln|x|$ 代回即得原方程的解。"
          ],
          "formulas": [
            "a_0x^ny^{(n)}+a_1x^{n-1}y^{(n-1)}+\\cdots+a_{n-1}xy'+a_ny=0\\tag{9.100}",
            "t=\\ln|x|,\\qquad x=\\operatorname{sgn}(x)e^t,\\qquad \\frac{\\mathrm{d}t}{\\mathrm{d}x}=\\frac1x",
            "xy'_x=y'_t,\\qquad x^2y''_{xx}=y''_{tt}-y'_t,\\qquad x^ky^{(k)}_x=P_k(D_t)y",
            "b_0\\frac{\\mathrm{d}^ny}{\\mathrm{d}t^n}+b_1\\frac{\\mathrm{d}^{n-1}y}{\\mathrm{d}t^{n-1}}+\\cdots+b_{n-1}\\frac{\\mathrm{d}y}{\\mathrm{d}t}+b_ny=0"
          ],
          "editorNote": "讲义欧拉方程举例第二式误排为 $\\mathrm{d}x^2y''-3xy'+4y=0$（$x^2$ 前多出微分记号 $\\mathrm{d}$），按欧拉方程 (9.100) 的标准形式应为 $x^2y''-3xy'+4y=0$，已更正。",
          "exampleIds": [
            "pe-9-6-04"
          ],
          "source": "chap9-6-and-9-7.pdf",
          "pages": "第 7 页"
        }
      ],
      "examples": [
        {
          "id": "pe-9-6-01",
          "sectionId": "pk-9-6",
          "label": "例 1.1",
          "problem": "求微分方程 $y''-2y'+y=\\dfrac{e^x}{x}$ 的通解。",
          "solution": [
            "对应的齐次方程的特征根为 $\\lambda_{1,2}=1$（二重根），所以齐次通解为 $C_1e^x+C_2xe^x$。",
            "现设 $y(x)=C_1(x)e^x+C_2(x)xe^x$ 为非齐次方程的解，列出方程组 $\\begin{cases}C_1'(x)e^x+C_2'(x)xe^x=0,\\\\ C_1'(x)e^x+C_2'(x)(1+x)e^x=\\dfrac{e^x}{x}.\\end{cases}$",
            "可确定 $C_1'(x)=-1$，$C_2'(x)=\\dfrac1x$（两式约去 $e^x$ 后相减即得 $C_2'=1/x$，代回得 $C_1'=-1$）。积分得 $C_1(x)=-x+C_1$，$C_2(x)=\\ln|x|+C_2$。",
            "把上述结果代回到 $y(x)=C_1(x)e^x+C_2(x)xe^x$ 中，便得非齐次方程的通解 $y(x)=(-x+C_1)e^x+(\\ln|x|+C_2)xe^x=C_1e^x+C_2xe^x-xe^x+xe^x\\ln|x|$。",
            "从结果可以知道，$-xe^x+xe^x\\ln|x|$ 就是非齐次方程的一个特解。讲义说明：如果积分时不带自由变量，即令 $C_1(x)=-x$，$C_2(x)=\\ln|x|$，代回得到的就是一个特解 $-xe^x+xe^x\\ln|x|$，此时还需要把齐次的通解加上去。"
          ],
          "answer": "$y=C_1e^x+C_2xe^x-xe^x+xe^x\\ln|x|$（$C_1,C_2$ 为任意常数）",
          "source": "chap9-6-and-9-7.pdf",
          "pages": "第 4–5 页"
        },
        {
          "id": "pe-9-6-02",
          "sectionId": "pk-9-6",
          "label": "例 1.2",
          "problem": "分别利用上一节的待定系数法和本节的常数变易法求解 $y''-2y'+y=e^x$。",
          "solution": [
            "对应齐次方程 $y''-2y'+y=0$ 的特征方程为 $\\lambda^2-2\\lambda+1=0\\implies(\\lambda-1)^2=0$，重根 $\\lambda=1$，齐次通解为 $y(x)=C_1e^x+C_2xe^x$。",
            "法一（待定系数法）：$1$ 是二重特征根，设非齐次的一个特解为 $y=Ax^2e^x$，代入后整理可得 $A=\\dfrac12$，于是得到特解 $y(x)=\\dfrac12x^2e^x$，最终的通解是 $y(x)=C_1e^x+C_2xe^x+\\dfrac12x^2e^x$。",
            "法二（常数变易法）：设非齐次方程的解为 $y(x)=C_1(x)e^x+C_2(x)xe^x$，得方程组 $\\begin{cases}C_1'(x)e^x+C_2'(x)xe^x=0,\\\\ C_1'(x)e^x+C_2'(x)(1+x)e^x=e^x,\\end{cases}$ 即 $\\begin{cases}C_1'(x)+C_2'(x)x=0,\\\\ C_1'(x)+C_2'(x)(1+x)=1.\\end{cases}$",
            "两式相减，消去 $C_1'(x)$：$(1+x-x)C_2'(x)=1\\implies C_2'(x)=1$，积分得 $C_2(x)=x+C_2$。",
            "再由 $C_1'(x)=-xC_2'(x)=-x$，积分得 $C_1(x)=-\\dfrac{x^2}{2}+C_1$。",
            "将 $C_1(x)$ 与 $C_2(x)$ 代回得 $y(x)=\\left(-\\dfrac{x^2}{2}+C_1\\right)e^x+(x+C_2)xe^x=C_1e^x+C_2xe^x+\\dfrac12x^2e^x$，这就是非齐次问题的通解，与待定系数法结果一致。",
            "本例说明：非齐次项属于 §5 所述几类函数时，常数变易法同样可用，只是比待定系数法麻烦一些（结论 1.1 脚注 a）。"
          ],
          "answer": "$y=C_1e^x+C_2xe^x+\\dfrac12x^2e^x$",
          "source": "chap9-6-and-9-7.pdf",
          "pages": "第 5–6 页"
        },
        {
          "id": "pe-9-6-03",
          "sectionId": "pk-9-6",
          "label": "例 1.3",
          "problem": "求微分方程 $y''+y=\\cot x$ 的通解。",
          "solution": [
            "对应的齐次方程的特征根为 $\\lambda_1=\\mathrm{i}$，$\\lambda_2=-\\mathrm{i}$，所以齐次通解为 $y=C_1\\cos x+C_2\\sin x$。",
            "设非齐次方程 $y''+y=\\cot x$ 的解为 $y(x)=C_1(x)\\cos x+C_2(x)\\sin x$，由方程组 $\\begin{cases}C_1'(x)\\cos x+C_2'(x)\\sin x=0,\\\\ -C_1'(x)\\sin x+C_2'(x)\\cos x=\\cot x,\\end{cases}$",
            "可确定 $C_1'(x)=-\\cos x$，$C_2'(x)=\\cot x\\cdot\\cos x=\\dfrac{1}{\\sin x}-\\sin x$（系数行列式 $W=\\cos^2x+\\sin^2x=1$）。",
            "积分后得到 $C_1(x)=-\\sin x+C_1$，$C_2(x)=-\\ln|\\csc x+\\cot x|+\\cos x+C_2$（这里用到 $\\displaystyle\\int\\frac{\\mathrm{d}x}{\\sin x}=-\\ln|\\csc x+\\cot x|$ 与 $\\displaystyle\\int\\sin x\\,\\mathrm{d}x=-\\cos x$）。",
            "于是得到非齐次方程的通解 $y=(-\\sin x+C_1)\\cos x+(-\\ln|\\csc x+\\cot x|+\\cos x+C_2)\\sin x=C_1\\cos x+C_2\\sin x-\\sin x\\ln|\\csc x+\\cot x|$（其中 $-\\sin x\\cos x$ 与 $+\\cos x\\sin x$ 相消）。"
          ],
          "answer": "$y=C_1\\cos x+C_2\\sin x-\\sin x\\ln|\\csc x+\\cot x|$",
          "source": "chap9-6-and-9-7.pdf",
          "pages": "第 6–7 页"
        },
        {
          "id": "pe-9-6-04",
          "sectionId": "pk-9-6",
          "label": "例 1.4",
          "problem": "求欧拉方程 $x^2y''+\\dfrac52xy'-y=0$ 的通解。",
          "solution": [
            "令 $x=e^t$，则 $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}e^{-t}$，$\\dfrac{\\mathrm{d}^2y}{\\mathrm{d}x^2}=\\left(\\dfrac{\\mathrm{d}^2y}{\\mathrm{d}t^2}-\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}\\right)e^{-2t}$。注意到 $x=e^t$ 有 $x^2=e^{2t}$。",
            "各项计算如下：$x^2y''=e^{2t}\\cdot\\left(\\dfrac{\\mathrm{d}^2y}{\\mathrm{d}t^2}-\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}\\right)e^{-2t}=\\dfrac{\\mathrm{d}^2y}{\\mathrm{d}t^2}-\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}$；$\\dfrac52xy'=\\dfrac52e^t\\cdot\\left(\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}e^{-t}\\right)=\\dfrac52\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}$。",
            "代入原方程得到 $\\left(\\dfrac{\\mathrm{d}^2y}{\\mathrm{d}t^2}-\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}\\right)+\\dfrac52\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}-y=0$，化简得 $\\dfrac{\\mathrm{d}^2y}{\\mathrm{d}t^2}+\\dfrac32\\cdot\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}-y=0$。",
            "这是常系数方程，特征方程 $\\lambda^2+\\dfrac32\\lambda-1=0$ 的根为 $\\lambda=-2$ 与 $\\lambda=\\dfrac12$，易得通解 $y(t)=C_1e^{-2t}+C_2e^{\\frac12t}$。",
            "将 $t=\\ln x$ 代入上式，得原方程的通解为 $y(x)=C_1x^{-2}+C_2x^{\\frac12}$。"
          ],
          "answer": "$y(x)=C_1x^{-2}+C_2x^{\\frac12}$（$C_1,C_2$ 为任意常数）",
          "source": "chap9-6-and-9-7.pdf",
          "pages": "第 7–8 页"
        }
      ]
    },
    {
      "id": "pk-9-7",
      "chapterId": "pk-ch9",
      "number": "9.7",
      "title": "常系数线性微分方程组",
      "intro": "未知函数不止一个、联系未知函数的方程也不止一个时，就出现微分方程组。本节只讨论一阶常系数线性方程组：给出一般形式 (9.101)、齐次与非齐次的概念，以及特解、通解与独立任意常数（雅可比行列式判别）的定义；介绍向量函数记法、非齐次通解结构定理（定理 2.1：非齐次通解 = 齐次通解 + 一个特解）与解的存在唯一性定理（定理 2.2）。求解上介绍最初等的消元法：用微分法消去若干未知函数，得到关于被保留未知函数的高阶常系数方程，先解出它再回代求其余未知函数；对三个未知函数的方程组，按二阶行列式是否为零分两种情况讨论消元程序。未知函数多于三个时一般需用矩阵法，本讲义因缺少矩阵知识不作介绍。",
      "sources": [
        "chap9-6-and-9-7.pdf"
      ],
      "cards": [
        {
          "id": "pc-9-7-01",
          "sectionId": "pk-9-7",
          "kind": "definition",
          "title": "一阶常系数线性微分方程组的一般形式",
          "brief": "前面讨论了只含一个未知函数的微分方程；未知函数与方程都不止一个时就出现微分方程组。本节只讨论一阶常系数线性方程组，一般形式 (9.101)：$y_i'=a_{i1}y_1+\\cdots+a_{in}y_n+f_i(x)$（$i=1,\\cdots,n$），其中 $a_{ij}$ 为常数，$f_i(x)$ 在区间 $(a,b)$ 上连续。$f_i(x)\\equiv 0$（$\\forall i$）时称线性齐次方程组，否则称非齐次方程组。$n=1$ 时退化为普通的一阶常系数微分方程。",
          "body": [
            "引入（例 2.1）：比如微分方程组 $\\begin{cases}\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}=-x(t)-5y(t),\\\\ \\dfrac{\\mathrm{d}y}{\\mathrm{d}t}=x(t)+y(t),\\end{cases}$ 要同时找到两个一元函数 $x=x(t),y=y(t)$，使它们同时满足两个微分方程。满足方程组的一个解可以是 $x(t)=2\\cos2t-\\sin2t$，$y(t)=\\sin2t$；同时满足方程组的函数组可能不止一个，所以还想找出其通解。",
            "一般形式 (9.101)：$\\begin{cases}y_1'=a_{11}y_1+\\cdots+a_{1n}y_n+f_1(x),\\\\ y_2'=a_{21}y_1+\\cdots+a_{2n}y_n+f_2(x),\\\\ \\cdots\\cdots\\\\ y_n'=a_{n1}y_1+\\cdots+a_{nn}y_n+f_n(x),\\end{cases}$ 其中 $y_1,\\cdots,y_n$ 为未知函数，$a_{ij}$ 为常数（$i,j=1,2,\\cdots,n$），$f_i(x)$（$i=1,2,\\cdots,n$）为区间 $(a,b)$ 上的连续函数。",
            "当 $f_i(x)\\equiv 0$（$x\\in(a,b)$，$\\forall i=1,2,\\cdots,n$）时，称方程组 (9.101) 为线性齐次方程组，否则称为非齐次方程组。",
            "目前讨论的问题类型的主要特点：① 方程组有几个微分方程，就有几个未知函数——未知函数的个数需要和联立方程的个数保持一致；② 每一个方程，其等号右侧由所有未知函数的线性组合以及一个非齐次项 $f(x)$ 构成；③ 每一个方程都是一阶的，其左侧都是单个未知函数的一阶导数。我们目前只讨论满足以上特点的一阶常系数线性方程组。",
            "讲义脚注：当 $n=1$ 时，(9.101) 退化成普通的一阶常系数微分方程。"
          ],
          "formulas": [
            "\\begin{cases}y_1'=a_{11}y_1+\\cdots+a_{1n}y_n+f_1(x),\\\\ y_2'=a_{21}y_1+\\cdots+a_{2n}y_n+f_2(x),\\\\ \\cdots\\cdots\\\\ y_n'=a_{n1}y_1+\\cdots+a_{nn}y_n+f_n(x)\\end{cases}\\tag{9.101}",
            "\\begin{cases}\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}=-x(t)-5y(t),\\\\ \\dfrac{\\mathrm{d}y}{\\mathrm{d}t}=x(t)+y(t)\\end{cases}"
          ],
          "exampleIds": [
            "pe-9-7-01"
          ],
          "source": "chap9-6-and-9-7.pdf",
          "pages": "第 8–9 页"
        },
        {
          "id": "pc-9-7-02",
          "sectionId": "pk-9-7",
          "kind": "definition",
          "title": "方程组的特解、通解与独立任意常数",
          "brief": "方程组 (9.101) 的解是一个函数组：若 $y_1=\\varphi_1(x),\\cdots,y_n=\\varphi_n(x)$（(9.102)）在 $(a,b)$ 上可微，且代入后使 (9.101) 中每一个方程都成为恒等式，则称函数组 (9.102) 是 (9.101) 的一组特解。含 $n$ 个任意常数的函数组 (9.103) 中的常数 $C_1,\\cdots,C_n$ 称为独立的，若雅可比行列式 $\\dfrac{\\mathrm{D}(\\varphi_1,\\cdots,\\varphi_n)}{\\mathrm{D}(C_1,\\cdots,C_n)}\\neq 0$；带有 $n$ 个独立任意常数、在 $(a,b)$ 上可微且满足 (9.101) 的函数组 (9.103) 称为 (9.101) 的通解。",
          "body": [
            "特解：显然，方程组 (9.101) 的一个解应是一个函数组。若函数组 $y_1=\\varphi_1(x),\\cdots,y_n=\\varphi_n(x)$（(9.102)）在区间 $(a,b)$ 上可微，且代入后使方程组 (9.101) 中的每一个方程都成为一个恒等式，则称函数组 (9.102) 是方程组 (9.101) 的一组特解。",
            "通解的候选形式 (9.103)：$\\begin{cases}y_1=\\varphi_1(x;C_1,\\cdots,C_n),\\\\ y_2=\\varphi_2(x;C_1,\\cdots,C_n),\\\\ \\cdots\\\\ y_n=\\varphi_n(x;C_1,\\cdots,C_n).\\end{cases}$",
            "独立任意常数：(9.103) 中的任意常数 $C_1,C_2,\\cdots,C_n$ 称为独立的，若雅可比行列式 $\\dfrac{\\mathrm{D}(\\varphi_1,\\cdots,\\varphi_n)}{\\mathrm{D}(C_1,\\cdots,C_n)}\\neq 0$（与本章 §1 单个方程通解的定义完全类似）。",
            "通解：带有 $n$ 个独立的任意常数 $C_1,\\cdots,C_n$ 的函数组 (9.103)，若在 $(a,b)$ 上可微且满足方程组 (9.101)，则称之为方程组 (9.101) 的通解。",
            "例 2.2 对开头例 2.1 的函数组计算雅可比行列式得 $\\det J=-2\\neq 0$，从而验证 $C_1,C_2$ 独立、该函数组确是通解。"
          ],
          "formulas": [
            "y_1=\\varphi_1(x),\\ \\cdots,\\ y_n=\\varphi_n(x)\\tag{9.102}",
            "\\begin{cases}y_1=\\varphi_1(x;C_1,\\cdots,C_n),\\\\ y_2=\\varphi_2(x;C_1,\\cdots,C_n),\\\\ \\cdots\\\\ y_n=\\varphi_n(x;C_1,\\cdots,C_n)\\end{cases}\\tag{9.103}",
            "\\frac{\\mathrm{D}(\\varphi_1,\\cdots,\\varphi_n)}{\\mathrm{D}(C_1,\\cdots,C_n)}\\neq 0"
          ],
          "exampleIds": [
            "pe-9-7-02"
          ],
          "source": "chap9-6-and-9-7.pdf",
          "pages": "第 9 页"
        },
        {
          "id": "pc-9-7-03",
          "sectionId": "pk-9-7",
          "kind": "theorem",
          "title": "向量函数记法与定理 2.1：线性微分方程组的通解结构",
          "brief": "为方便起见，用向量函数表示方程组的解：若 $y_1(x),\\cdots,y_n(x)$ 是 (9.101) 的一组解，则称 $\\boldsymbol{y}(x)=(y_1(x),\\cdots,y_n(x))\\in\\mathbb{R}^n$ 是 (9.101) 的一个（特）解。定理 2.1：设 $\\boldsymbol{\\varphi}^*(x)\\in\\mathbb{R}^n$ 是非齐次方程组 (9.101) 的一个特解，$C_1\\boldsymbol{\\varphi}_1(x)+\\cdots+C_n\\boldsymbol{\\varphi}_n(x)$ 是对应齐次方程组的通解（$\\boldsymbol{\\varphi}_i(x)\\in\\mathbb{R}^n$），则 $\\boldsymbol{y}(x)=C_1\\boldsymbol{\\varphi}_1(x)+\\cdots+C_n\\boldsymbol{\\varphi}_n(x)+\\boldsymbol{\\varphi}^*(x)$ 是非齐次方程组 (9.101) 的通解。",
          "body": [
            "向量函数记法：若 $y_1(x),\\cdots,y_n(x)$ 是微分方程组 (9.101) 的一组解，则称向量函数 $\\boldsymbol{y}(x)=(y_1(x),\\cdots,y_n(x))\\in\\mathbb{R}^n$ 是方程组 (9.101) 的一个（特）解。",
            "与单个的线性微分方程式类似，有下列结论——定理 2.1（线性微分方程组的通解结构）：设 $\\boldsymbol{\\varphi}^*(x)\\in\\mathbb{R}^n$ 是非齐次方程组 (9.101) 的一个特解，又 $C_1\\boldsymbol{\\varphi}_1(x)+\\cdots+C_n\\boldsymbol{\\varphi}_n(x)$ 是 (9.101) 对应的齐次方程组的通解，其中 $\\forall i,\\boldsymbol{\\varphi}_i(x)\\in\\mathbb{R}^n$，则 $\\boldsymbol{y}(x)=C_1\\boldsymbol{\\varphi}_1(x)+\\cdots+C_n\\boldsymbol{\\varphi}_n(x)+\\boldsymbol{\\varphi}^*(x)$ 是非齐次方程组 (9.101) 的通解。",
            "即与单个线性方程完全一样：非齐次通解 = 对应齐次通解 + 非齐次一个特解（对照本章 §4 定理 3.6）。",
            "例 2.3 把开头例 2.1 的通解写成向量函数形式：通解中 $C_1,C_2$ 的系数列就是齐次方程组的两个线性无关解 $\\boldsymbol{\\varphi}_1(t),\\boldsymbol{\\varphi}_2(t)$。"
          ],
          "formulas": [
            "\\boldsymbol{y}(x)=(y_1(x),\\cdots,y_n(x))\\in\\mathbb{R}^n",
            "\\boldsymbol{y}(x)=C_1\\boldsymbol{\\varphi}_1(x)+\\cdots+C_n\\boldsymbol{\\varphi}_n(x)+\\boldsymbol{\\varphi}^*(x)"
          ],
          "exampleIds": [
            "pe-9-7-03"
          ],
          "source": "chap9-6-and-9-7.pdf",
          "pages": "第 10 页"
        },
        {
          "id": "pc-9-7-04",
          "sectionId": "pk-9-7",
          "kind": "theorem",
          "title": "定理 2.2：线性微分方程组解的存在和唯一性定理",
          "brief": "设线性微分方程组 (9.101) 中的函数 $f_i(x)$（$i=1,2,\\cdots,n$）在区间 $(a,b)$ 上连续，又设 $x_0\\in(a,b)$，则对任意给定的初值 $y_1(x_0)=y_1^0,y_2(x_0)=y_2^0,\\cdots,y_n(x_0)=y_n^0$（(9.104)），方程组 (9.101) 在区间 $(a,b)$ 上存在唯一的一组解 $y_1=y_1(x),\\cdots,y_n=y_n(x)$ 满足初值条件 (9.104)。",
          "body": [
            "定理 2.2（线性微分方程组的解的存在和唯一性定理）：设线性微分方程组 (9.101) 中的函数 $f_i(x)$（$i=1,2,\\cdots,n$）在区间 $(a,b)$ 上连续，又设 $x_0\\in(a,b)$，则对任意给定的初值 $y_1(x_0)=y_1^0,y_2(x_0)=y_2^0,\\cdots,y_n(x_0)=y_n^0$（(9.104)），方程组 (9.101) 在区间 $(a,b)$ 上存在唯一的一组解 $y_1=y_1(x),y_2=y_2(x),\\cdots,y_n=y_n(x)$，满足初值条件 (9.104)。",
            "与单个线性方程的存在唯一性定理（本章 §4 定理 3.1）类似：线性方程组只需非齐次项连续，存在唯一性即在整个区间 $(a,b)$ 上成立；初值条件共 $n$ 个，每个未知函数各给一个。"
          ],
          "formulas": [
            "y_1(x_0)=y_1^0,\\ y_2(x_0)=y_2^0,\\ \\cdots,\\ y_n(x_0)=y_n^0\\tag{9.104}"
          ],
          "source": "chap9-6-and-9-7.pdf",
          "pages": "第 11 页"
        },
        {
          "id": "pc-9-7-05",
          "sectionId": "pk-9-7",
          "kind": "method",
          "title": "2.2 简单问题的消元法",
          "brief": "消元法：用微分法消去若干个未知函数而只保留一个，得到关于被保留未知函数的高阶常系数微分方程；先求出它，再根据消去过程中的关系式求其余未知函数。未知函数较少时较简便。三个未知函数时：对 (3) 求导并代入 (3)(4)(5) 得 $\\ddot{x}=A_1x+A_2y+A_3z+F_1(t)$（(6)），再求导得 $\\dddot{x}=B_1x+B_2y+B_3z+F_2(t)$（(7)）。若 $\\begin{vmatrix}a_2&a_3\\\\ A_2&A_3\\end{vmatrix}\\neq 0$，由 (3)(6) 解出 $y,z$ 代入 (7) 得三阶方程；若行列式 $=0$，$(a_2,a_3)$ 与 $(A_2,A_3)$ 成比例，由 (3)(6) 消去 $a_2y+a_3z$ 得二阶方程，解出 $x$ 后代入 (4)(5) 化为二元方程组再解。",
          "body": [
            "基本思想：求解常系数线性微分方程组的最初等的方法是消元法——用微分法消去若干个未知函数，而只保留一个未知函数，并得到一个关于被保留的未知函数的高阶常系数微分方程式。由此先求出这个被保留的未知函数，再根据消去过程中的关系式，求出其余的未知函数。对于未知函数的个数较少的方程组，用消元法是比较简便的（两个未知函数的情形见例 2.4）。",
            "三个未知函数的一般讨论：设 $\\begin{cases}\\dot{x}=a_1x+a_2y+a_3z+f_1(t),&(3)\\\\ \\dot{y}=b_1x+b_2y+b_3z+f_2(t),&(4)\\\\ \\dot{z}=c_1x+c_2y+c_3z+f_3(t),&(5)\\end{cases}$（$x,y,z$ 都是 $t$ 的函数，$\dot{x}$ 表示 $x$ 对 $t$ 求导）。若要保留 $x$，就要消去 $y,z$。",
            "对 (3) 求导，再利用 (3)(4)(5)：$\\ddot{x}=a_1\\dot{x}+a_2\\dot{y}+a_3\\dot{z}+f_1'(t)=a_1(a_1x+a_2y+a_3z+f_1)+a_2(b_1x+b_2y+b_3z+f_2)+a_3(c_1x+c_2y+c_3z+f_3)+f_1'(t)$，最终整理得 $\\ddot{x}=A_1x+A_2y+A_3z+F_1(t)$（(6)，$A_i$ 为确定的常数，$F_1$ 为确定的函数）。再对 (6) 求导，经类似合并整理得 $\\dddot{x}=B_1x+B_2y+B_3z+F_2(t)$（(7)）。",
            "情况 1：$\\begin{vmatrix}a_2&a_3\\\\ A_2&A_3\\end{vmatrix}\\neq 0$。将 (3)(6) 联立：$a_2y+a_3z=\\dot{x}-a_1x-f_1(t)$，$A_2y+A_3z=\\ddot{x}-F_1(t)-A_1x$，由线性代数知识可解出 $y=y(x,\\dot{x},\\ddot{x},t)$，$z=z(x,\\dot{x},\\ddot{x},t)$（(9.106)）。代入 (7) 便得关于 $x$ 的三阶线性方程；先求出 $x(t)$，再由 (9.106) 求出 $y(t),z(t)$。",
            "情况 2：$\\begin{vmatrix}a_2&a_3\\\\ A_2&A_3\\end{vmatrix}=0$。这时 $(a_2,a_3)$ 与 $(A_2,A_3)$ 成比例，于是由 (3)(6) 可消去 $a_2y+a_3z$ 而得到关于 $x$ 的二阶线性方程式，由此解出 $x=\\varphi(t,C_1,C_2)$。将其代入 (4)(5)，便得到以 $y,z$ 为两个未知函数的方程组，再用两个未知函数的方法（例 2.4）就可求出 $y(t),z(t)$。",
            "注释 2.1：以上的讨论比较抽象，请读者多做几道练习题多多感受。",
            "对于未知函数多于三个的方程组，用消元法较麻烦，这时一般需用矩阵法求解。由于缺少矩阵知识，本讲义此处无法介绍矩阵法。"
          ],
          "formulas": [
            "\\begin{cases}\\dot{x}=a_1x+a_2y+a_3z+f_1(t),&(3)\\\\ \\dot{y}=b_1x+b_2y+b_3z+f_2(t),&(4)\\\\ \\dot{z}=c_1x+c_2y+c_3z+f_3(t),&(5)\\end{cases}",
            "\\ddot{x}=A_1x+A_2y+A_3z+F_1(t)\\quad(6)",
            "\\dddot{x}=B_1x+B_2y+B_3z+F_2(t)\\quad(7)",
            "y=y(x,\\dot{x},\\ddot{x},t),\\quad z=z(x,\\dot{x},\\ddot{x},t)\\tag{9.106}",
            "\\begin{vmatrix}a_2&a_3\\\\ A_2&A_3\\end{vmatrix}\\neq 0\\ \\text{（情况 1）};\\qquad \\begin{vmatrix}a_2&a_3\\\\ A_2&A_3\\end{vmatrix}=0\\ \\text{（情况 2）}"
          ],
          "exampleIds": [
            "pe-9-7-04",
            "pe-9-7-05"
          ],
          "source": "chap9-6-and-9-7.pdf",
          "pages": "第 11–13 页"
        }
      ],
      "examples": [
        {
          "id": "pe-9-7-01",
          "sectionId": "pk-9-7",
          "label": "例 2.1",
          "problem": "考察微分方程组 $\\begin{cases}\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}=-x(t)-5y(t),\\\\ \\dfrac{\\mathrm{d}y}{\\mathrm{d}t}=x(t)+y(t),\\end{cases}$ 给出它的一个解与通解，体会方程组的解是函数组。",
          "solution": [
            "此时，我们要同时找到两个一元函数 $x=x(t),y=y(t)$，使得它们同时满足两个微分方程。",
            "比如，满足上述方程组的一个解可以是 $x(t)=2\\cos2t-\\sin2t$，$y(t)=\\sin2t$（可直接求导代入验证：$y'=2\\cos2t=x+y$；$x'=-4\\sin2t-2\\cos2t=-x-5y$）。",
            "当然，同时满足这个方程组的函数组 $(x(t),y(t))$ 也可能不止一个，所以我们还想找出其通解。比如，满足上述方程组的通解是 $x(t)=(2C_2-C_1)\\cos2t-(2C_1+C_2)\\sin2t$，$y(t)=C_1\\cos2t+C_2\\sin2t$。",
            "其中 $C_1,C_2$ 的独立性（从而该函数组确为通解）在例 2.2 中用雅可比行列式验证。"
          ],
          "answer": "一个解 $x=2\\cos2t-\\sin2t,\\ y=\\sin2t$；通解 $x=(2C_2-C_1)\\cos2t-(2C_1+C_2)\\sin2t,\\ y=C_1\\cos2t+C_2\\sin2t$",
          "source": "chap9-6-and-9-7.pdf",
          "pages": "第 8 页"
        },
        {
          "id": "pe-9-7-02",
          "sectionId": "pk-9-7",
          "label": "例 2.2",
          "problem": "验证本节开头（例 2.1）给出的函数组 $\\begin{cases}x(t)=(2C_2-C_1)\\cos2t-(2C_1+C_2)\\sin2t,\\\\ y(t)=C_1\\cos2t+C_2\\sin2t\\end{cases}$ 是否为通解（即验证 $C_1,C_2$ 独立）。",
          "solution": [
            "计算雅可比矩阵：$J=\\dfrac{\\partial(x,y)}{\\partial(C_1,C_2)}=\\begin{pmatrix}-\\cos2t-2\\sin2t&2\\cos2t-\\sin2t\\\\ \\cos2t&\\sin2t\\end{pmatrix}$。",
            "求行列式：$\\det(J)=(-\\cos2t-2\\sin2t)(\\sin2t)-(2\\cos2t-\\sin2t)(\\cos2t)=-\\cos2t\\sin2t-2\\sin^22t-2\\cos^22t+\\cos2t\\sin2t=-2(\\sin^22t+\\cos^22t)=-2\\neq 0$。",
            "故 $C_1,C_2$ 独立，该函数组是通解。"
          ],
          "answer": "$\\det J=-2\\neq 0$，$C_1,C_2$ 独立，该函数组是通解",
          "source": "chap9-6-and-9-7.pdf",
          "pages": "第 9–10 页"
        },
        {
          "id": "pe-9-7-03",
          "sectionId": "pk-9-7",
          "label": "例 2.3",
          "problem": "把上一道例题（例 2.1 方程组）的通解写成向量函数形式。",
          "solution": [
            "根据之前的结果，齐次方程组的两个线性无关解可写为（即通解中 $C_1,C_2$ 的系数列）：$\\boldsymbol{\\varphi}_1(t)=\\begin{pmatrix}-\\cos2t-2\\sin2t\\\\ \\cos2t\\end{pmatrix}$，$\\boldsymbol{\\varphi}_2(t)=\\begin{pmatrix}2\\cos2t-\\sin2t\\\\ \\sin2t\\end{pmatrix}$。",
            "于是通解写成向量形式为 $\\boldsymbol{y}(t)=C_1\\boldsymbol{\\varphi}_1(t)+C_2\\boldsymbol{\\varphi}_2(t)$，即 $\\boldsymbol{y}(t)=C_1\\begin{pmatrix}-\\cos2t-2\\sin2t\\\\ \\cos2t\\end{pmatrix}+C_2\\begin{pmatrix}2\\cos2t-\\sin2t\\\\ \\sin2t\\end{pmatrix}$。",
            "也可以展开为显式表达式：$\\boldsymbol{y}(t)=\\begin{pmatrix}(2C_2-C_1)\\cos2t-(2C_1+C_2)\\sin2t\\\\ C_1\\cos2t+C_2\\sin2t\\end{pmatrix}$。"
          ],
          "answer": "$\\boldsymbol{y}(t)=C_1\\begin{pmatrix}-\\cos2t-2\\sin2t\\\\ \\cos2t\\end{pmatrix}+C_2\\begin{pmatrix}2\\cos2t-\\sin2t\\\\ \\sin2t\\end{pmatrix}$",
          "source": "chap9-6-and-9-7.pdf",
          "pages": "第 10 页"
        },
        {
          "id": "pe-9-7-04",
          "sectionId": "pk-9-7",
          "label": "例 2.4",
          "problem": "求解线性方程组 $\\begin{cases}\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}=x+y,&(1)\\\\ \\dfrac{\\mathrm{d}y}{\\mathrm{d}t}=3y-2x.&(2)\\end{cases}$",
          "solution": [
            "我们打算保留 $x$ 而消去 $y$，这就要设法将 $y$ 用 $x$ 或 $\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}$ 表示。由 (1) 得 $y=\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}-x$（(9.105)）。",
            "将上式代入 (2) 又得 $\\dfrac{\\mathrm{d}}{\\mathrm{d}t}\\left(\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}-x\\right)=3\\left(\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}-x\\right)-2x$，经整理就得到一个二阶方程 $\\dfrac{\\mathrm{d}^2x}{\\mathrm{d}t^2}-4\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}+5x=0$。",
            "特征方程 $\\lambda^2-4\\lambda+5=0$ 的根为 $2\\pm\\mathrm{i}$，由此解出 $x(t)=e^{2t}(C_1\\cos t+C_2\\sin t)$。",
            "代入 (9.105) 式，化简得 $y(t)=e^{2t}[(C_1+C_2)\\cos t+(C_2-C_1)\\sin t]$。",
            "于是得原方程组的通解为 $\\begin{cases}x(t)=e^{2t}(C_1\\cos t+C_2\\sin t),\\\\ y(t)=e^{2t}[(C_1+C_2)\\cos t+(C_2-C_1)\\sin t],\\end{cases}$ 其中 $C_1,C_2$ 为任意常数。以上方法对非齐次方程组也适用。",
            "讲义脚注（消元法与普通线性方程组消元法的区别）：若习惯地把 (1) 两边乘 $-3$ 得 $-3\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}=-3x-3y$，再加到 (2) 上，得 $\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}-3\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}=-5x$——尽管消去了 $y$，但还有 $\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}$，这个方程还是解不出来。所以必须用微分法（求导）消元。"
          ],
          "answer": "$x=e^{2t}(C_1\\cos t+C_2\\sin t),\\quad y=e^{2t}[(C_1+C_2)\\cos t+(C_2-C_1)\\sin t]$",
          "source": "chap9-6-and-9-7.pdf",
          "pages": "第 11 页"
        },
        {
          "id": "pe-9-7-05",
          "sectionId": "pk-9-7",
          "label": "例 2.5",
          "problem": "求解方程组 $\\begin{cases}\\dot{x}=x+y+z,&(8)\\\\ \\dot{y}=2x+y-z,&(9)\\\\ \\dot{z}=-8x-5y-3z.&(10)\\end{cases}$",
          "solution": [
            "将 (8) 式求导得 $\\ddot{x}=\\dot{x}+\\dot{y}+\\dot{z}=-5x-3y-3z$（(11)）。",
            "由 (8) 式得 $y+z=\\dot{x}-x$，代入 (11) 消去 $y+z$：$\\ddot{x}=-5x-3(\\dot{x}-x)$，即 $\\ddot{x}+3\\dot{x}+2x=0$。此即一般讨论中 $\\begin{vmatrix}a_2&a_3\\\\ A_2&A_3\\end{vmatrix}=0$ 的第二种情况（这里 $a_2=a_3=1$，$A_2=A_3=-3$），已得二阶方程，不必再求三阶导数。",
            "特征方程 $\\lambda^2+3\\lambda+2=0$ 的根为 $-1,-2$，由此解出 $x$ 的通解：$x(t)=C_1e^{-t}+C_2e^{-2t}$（(9.107)）。",
            "为了求得关于 $y$ 的方程，由 (8) 式与 (9) 式消去 $z$ 得 $\\dot{x}+\\dot{y}=3x+2y$。这样由 (9.107) 式便有 $\\dot{y}-2y=3x-\\dot{x}=4C_1e^{-t}+5C_2e^{-2t}$。",
            "由此解出（这里把 $4C_1e^{-t}+5C_2e^{-2t}$ 中的 $C_1,C_2$ 看做固定的，然后使用本章第 2 节一阶线性微分方程 $y'+P(x)y=Q(x)$ 所使用的常数变易法即可）：$y(t)=-\\dfrac43C_1e^{-t}-\\dfrac54C_2e^{-2t}+C_3e^{2t}$（(9.108)）。",
            "再由 (8) 式得 $z(t)=\\dot{x}-x-y=-\\dfrac23C_1e^{-t}-\\dfrac74C_2e^{-2t}-C_3e^{2t}$（(9.109)）。",
            "函数组 (9.107)、(9.108)、(9.109) 便是原方程组的通解（含三个任意常数 $C_1,C_2,C_3$）。"
          ],
          "answer": "$x=C_1e^{-t}+C_2e^{-2t},\\quad y=-\\dfrac43C_1e^{-t}-\\dfrac54C_2e^{-2t}+C_3e^{2t},\\quad z=-\\dfrac23C_1e^{-t}-\\dfrac74C_2e^{-2t}-C_3e^{2t}$",
          "editorNote": "讲义脚注 5 写「所以一旦出现第二种情况就必要再求 $\\dddot{x}$ 了」，漏一「不」字：第二种情况（行列式为零）由 (3)(6) 已消得二阶方程，应为「就不必要再求三阶导数」；正文「常数易变法」应为「常数变易法」。均已按正确文意写入。",
          "source": "chap9-6-and-9-7.pdf",
          "pages": "第 13 页"
        }
      ]
    }
  ]
}