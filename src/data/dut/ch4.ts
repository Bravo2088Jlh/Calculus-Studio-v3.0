import type { CourseChapter } from '../types'
import { linearSystems } from './ch4Systems'
import { numericalEquations } from './ch4Numerical'
import { firstOrderModelCards, firstOrderModelExamples } from './ch4Models'

export const ch4: CourseChapter = {
  "id": "dut-ch4",
  "number": 4,
  "title": "微分方程",
  "subtitle": "从可分离变量到特征方程与待定系数：把求解化为积分与代数",
  "sections": [
    {
      "id": "dut-4-1",
      "chapterId": "dut-ch4",
      "number": "4.1",
      "title": "微分方程的基本概念",
      "intro": "微分方程及其阶、解、通解、特解、初始条件与初值问题；把几何与物理规律翻译为含导数的方程。",
      "sources": [
        "高等数学上册课件6.ppt"
      ],
      "cards": [
        {
          "id": "c2-4-01",
          "kind": "definition",
          "title": "微分方程及其阶",
          "brief": "含未知函数导数的方程；最高阶导数的阶数即方程的阶。",
          "body": [
            "表示未知函数、未知函数的导数与自变量之间关系的方程叫作微分方程；未知函数为一元函数的是常微分方程，多元的是偏微分方程。本章只讨论常微分方程。",
            "方程中出现的最高阶导数的阶数叫作微分方程的阶。如 $y'=3x^2$ 是一阶，$x''(t)=-0.4$ 是二阶。",
            "$n$ 阶方程的一般形式 $F(x,y,y',\\dots,y^{(n)})=0$，其中 $y^{(n)}$ 必须出现，其余变量可以不出现；能解出最高阶导数时写成 $y^{(n)}=f(x,y,\\dots,y^{(n-1)})$。"
          ],
          "formulas": [
            "F(x,y,y',\\dots,y^{(n)})=0"
          ],
          "exampleIds": [
            "e2-4-03"
          ],
          "source": "高等数学上册课件6.ppt",
          "pages": "第 5–7 页",
          "sectionId": "dut-4-1"
        },
        {
          "id": "c2-4-04",
          "kind": "definition",
          "title": "解、通解、特解与初始条件",
          "brief": "通解含与阶数同个数的独立任意常数；初始条件定出特解。",
          "body": [
            "代入方程使之成为恒等式的函数叫作方程的解。",
            "解中含有相互独立的任意常数、且个数与方程阶数相等，这样的解称为通解；任意常数取遍实数即得（至多除个别例外）全部解。",
            "用来确定任意常数的附加条件称为初始条件（定解条件）：一阶常用 $y|_{x=x_0}=y_0$，二阶再加 $y'|_{x=x_0}=y'_0$。定出常数后的解称为特解。"
          ],
          "exampleIds": [
            "e2-4-04"
          ],
          "source": "高等数学上册课件6.ppt",
          "pages": "第 8–9 页、11–12",
          "sectionId": "dut-4-1"
        },
        {
          "id": "c2-4-05",
          "kind": "definition",
          "title": "初值问题与积分曲线",
          "brief": "初值问题 = 方程 + 初始条件；几何上过指定点（及指定斜率）的积分曲线。",
          "body": [
            "求方程 $y'=f(x,y)$ 满足 $y|_{x=x_0}=y_0$ 的特解的问题称为一阶微分方程的初值问题。",
            "微分方程的解的图形叫作积分曲线；一阶初值问题的几何意义是求过点 $(x_0,y_0)$ 的那条积分曲线。",
            "二阶初值问题还指定该点切线斜率 $y'_0$，即求过 $(x_0,y_0)$ 且在该点斜率为 $y'_0$ 的积分曲线。"
          ],
          "formulas": [
            "\\begin{cases} y'=f(x,y) \\\\ y|_{x=x_0}=y_0 \\end{cases}"
          ],
          "source": "高等数学上册课件6.ppt",
          "pages": "第 10 页",
          "sectionId": "dut-4-1",
          "exampleIds": [
            "e2-4-01"
          ]
        },
        {
          "id": "c2-4-06",
          "kind": "method",
          "title": "作为数学模型的微分方程",
          "brief": "几何与物理规律直接翻译成含导数的方程。",
          "body": [
            "几何建模：曲线在任一点切线斜率为 $3x^2$ 且过 $(1,1)$，翻译为 $y'=3x^2$ 加条件 $y|_{x=1}=1$。",
            "物理建模：列车以 $20\\ \\text{m/s}$ 行驶、制动加速度 $-0.4\\ \\text{m/s}^2$，翻译为 $x''(t)=-0.4$ 加 $x(0)=0$、$x'(0)=20$。",
            "建模三步：设未知函数 → 把变化规律写成导数关系 → 把初始状态写成初始条件；求解后即得实际问题的答案。"
          ],
          "exampleIds": [
            "e2-4-01",
            "e2-4-02"
          ],
          "source": "高等数学上册课件6.ppt",
          "pages": "第 3–5 页",
          "sectionId": "dut-4-1"
        }
      ],
      "examples": [
        {
          "id": "e2-4-03",
          "label": "例 1",
          "problem": "指出下列方程是什么方程并指出阶数：(1) $y'=x^3+y$；(2) $x\\left(\\frac{dy}{dx}\\right)^2-2\\frac{dy}{dx}+4x=0$；(3) $x\\frac{d^2y}{dx^2}+2\\left(\\frac{dy}{dx}\\right)^4+5xy=0$；(4) $\\cos(y'')+\\ln y=x+1$。",
          "solution": [
            "(1) 最高阶导数为一阶，且 $y'$ 与 $y$ 都是一次，故为一阶线性微分方程。",
            "(2) 最高阶导数为一阶，但含 $\\frac{dy}{dx}$ 的平方项，故为一阶非线性微分方程。",
            "(3) 最高阶导数为二阶，且含 $\\frac{dy}{dx}$ 的四次方项，故为二阶非线性微分方程。",
            "(4) 最高阶导数为二阶，且含非线性函数 $\\cos(y'')$ 与 $\\ln y$，故为二阶非线性微分方程。"
          ],
          "answer": "(1) 一阶线性；(2) 一阶非线性；(3) 二阶非线性；(4) 二阶非线性。",
          "source": "高等数学上册课件6.ppt",
          "pages": "第 7 页",
          "sectionId": "dut-4-1"
        },
        {
          "id": "e2-4-04",
          "label": "例 2",
          "problem": "验证 $y=(x^2+C)\\sin x$（$C$ 为任意常数）是方程 $\\frac{dy}{dx}-y\\cot x-2x\\sin x=0$ 的通解，并求满足 $y|_{x=\\frac{\\pi}{2}}=0$ 的特解。",
          "solution": [
            "求导：$\\frac{dy}{dx}=2x\\sin x+(x^2+C)\\cos x$。",
            "代入方程左边：$2x\\sin x+(x^2+C)\\cos x-(x^2+C)\\sin x\\cot x-2x\\sin x\\equiv 0$，恒等成立。",
            "且 $y$ 中含一个独立任意常数，与方程阶数（一阶）相同，故为通解。",
            "代入初始条件：$0=\\frac{\\pi^2}{4}+C$，得 $C=-\\frac{\\pi^2}{4}$，特解为 $y=\\left(x^2-\\frac{\\pi^2}{4}\\right)\\sin x$。"
          ],
          "answer": "特解 $y=\\left(x^2-\\frac{\\pi^2}{4}\\right)\\sin x$。",
          "source": "高等数学上册课件6.ppt",
          "pages": "第 11–12 页",
          "sectionId": "dut-4-1"
        },
        {
          "id": "e2-4-01",
          "label": "例 3",
          "problem": "一条曲线通过点 $(1,1)$，且在其上任一点 $M(x,y)$ 处切线斜率为 $3x^2$，求这条曲线的方程。",
          "solution": [
            "设曲线 $y=y(x)$，由导数几何意义得 $y'=3x^2$，且满足条件 $y|_{x=1}=1$。",
            "两端积分：$y=\\int 3x^2 dx=x^3+C$。",
            "代入条件 $1=1^3+C$ 得 $C=0$，故所求曲线为 $y=x^3$。"
          ],
          "answer": "$y=x^3$。",
          "source": "高等数学上册课件6.ppt",
          "pages": "第 3 页",
          "sectionId": "dut-4-1"
        },
        {
          "id": "e2-4-02",
          "label": "例 4",
          "problem": "列车以 $20\\ \\text{m/s}$ 的速度行驶，制动时获得加速度 $-0.4\\ \\text{m/s}^2$。问开始制动后多长时间停住、这段时间行驶了多少路程？",
          "solution": [
            "设制动后 $t$ 秒行驶 $x(t)$ 米，则 $x''(t)=-0.4$，且 $x(0)=0$、$x'(0)=20$。",
            "积分一次：$x'(t)=-0.4t+C_1$；再积分：$x(t)=-0.2t^2+C_1 t+C_2$。",
            "代入初始条件得 $C_1=20$、$C_2=0$，即 $x'(t)=-0.4t+20$，$x(t)=-0.2t^2+20t$。",
            "令 $x'(t)=0$ 得 $t=50\\ \\text{s}$；代入 $x(50)=-0.2\\times 50^2+20\\times 50=500\\ \\text{m}$。"
          ],
          "answer": "制动 $50\\ \\text{s}$ 后停住，行驶 $500\\ \\text{m}$。",
          "source": "高等数学上册课件6.ppt",
          "pages": "第 4–5 页",
          "sectionId": "dut-4-1"
        }
      ]
    },
    {
      "id": "dut-4-2",
      "chapterId": "dut-ch4",
      "number": "4.2",
      "title": "微分方程的初等积分法",
      "intro": "可分离变量、一阶线性（常数变易）、齐次与伯努利等变量代换、三型可降阶高阶方程。",
      "sources": [
        "第一讲某些简单微分方程的初等积分法.pdf",
        "第二讲利用变量代换求解微分方程.pdf",
        "第三讲某些可降阶的高阶微分方程.pdf"
      ],
      "cards": [
        {
          "id": "c-4-1-01",
          "sectionId": "dut-4-2",
          "kind": "method",
          "title": "可分离变量方程：分开、积分、整理",
          "brief": "形如 $\\frac{dy}{dx}=f(x)g(y)$ 的方程，把含 y 的因子除到左边、含 x 的留在右边，两边各自积分即得通解。",
          "body": [
            "方程类型：$\\dfrac{dy}{dx}=f(x)g(y)$，即右端能拆成「只含 $x$ 的因子」乘「只含 $y$ 的因子」。",
            "(i) 分离变量：$\\dfrac{1}{g(y)}dy=f(x)dx$（这一步要求 $g(y)\\neq 0$）；",
            "(ii) 两边积分：$\\int\\dfrac{1}{g(y)}dy=\\int f(x)dx$；",
            "(iii) 记 $G(y)$、$F(x)$ 分别为 $\\dfrac{1}{g(y)}$、$f(x)$ 的原函数，即得通解 $G(y)=F(x)+C$。"
          ],
          "formulas": [
            "\\frac{dy}{dx}=f(x)g(y)",
            "\\int\\frac{1}{g(y)}\\,dy=\\int f(x)\\,dx",
            "G(y)=F(x)+C"
          ],
          "tips": [
            "分离变量时除以 $g(y)$，可能丢掉 $g(y)=0$ 对应的常数解：求出通解后应回头检查这些常数是否也是解。",
            "通解常以隐式 $G(y)=F(x)+C$ 给出，不必强行解出 $y$。"
          ],
          "derivation": [
            "(i) 分离变量：$\\dfrac{1}{g(y)}dy=f(x)dx$；",
            "(ii) 积分：$\\int\\dfrac{1}{g(y)}dy=\\int f(x)dx$；",
            "(iii) 通解：$G(y)=F(x)+C$。"
          ],
          "figure": {
            "src": "/figures/separable.svg",
            "caption": "例 $\\frac{dy}{dx}=-\\frac{x}{y}$：分离变量得 $y\\,dy=-x\\,dx$，积分得 $x^2+y^2=C$。方向场的短线段与积分曲线（同心圆族）处处相切。"
          },
          "source": "第一讲某些简单微分方程的初等积分法.pdf",
          "pages": "3",
          "exampleIds": [
            "e-4-3-02"
          ]
        },
        {
          "id": "c-4-1-02",
          "sectionId": "dut-4-2",
          "kind": "definition",
          "title": "一阶线性微分方程的标准形式",
          "brief": "未知函数 y 及其导数 y′ 都只以一次幂出现：y′+p(x)y=q(x)；q≡0 时齐次，否则非齐次。",
          "body": [
            "标准形式：$\\dfrac{dy}{dx}+p(x)y=q(x)$ (1)。课件用方框标出两个识别点：$\\dfrac{dy}{dx}$ 与 $y$ 均为「一次幂」，$q(x)$ 是「自由项」。",
            "当 $q(x)$ 不恒为零时，称方程 (1) 为一阶非齐次线性微分方程；",
            "当 $q(x)\\equiv 0$ 时，方程 (1) 变为 $\\dfrac{dy}{dx}+p(x)y=0$ (2)，称方程 (2) 为方程 (1) 所对应的齐次方程。",
            "「线性」是对未知函数 $y$ 及其导数而言的：它们只以一次幂出现且不相乘；系数 $p(x),q(x)$ 则可以是 $x$ 的任意函数。"
          ],
          "formulas": [
            "\\frac{dy}{dx}+p(x)y=q(x)",
            "\\frac{dy}{dx}+p(x)y=0"
          ],
          "tips": [
            "判断线性只看 $y,y'$ 的次数与组合方式：出现 $y^2$、$yy'$、$\\sin y$ 等都不是线性方程。",
            "使用通解公式前必须先把方程化成标准形式（$y'$ 的系数为 1），再认读 $p(x)$ 与 $q(x)$。"
          ],
          "source": "第一讲某些简单微分方程的初等积分法.pdf",
          "pages": "4",
          "exampleIds": [
            "e-4-3-01"
          ]
        },
        {
          "id": "c-4-1-03",
          "sectionId": "dut-4-2",
          "kind": "method",
          "title": "对应齐次方程：分离变量即得通解",
          "brief": "齐次方程 y′+p(x)y=0 本身就是可分离变量方程，积分一次得到 y=ce^{−∫p(x)dx}。",
          "body": [
            "(i) 方程形式：$\\dfrac{dy}{dx}+p(x)y=0$，即 $\\dfrac{dy}{dx}=-p(x)y$；",
            "(ii) 分离变量：$\\dfrac{1}{y}dy=-p(x)dx$；",
            "(iii) 两边积分：$\\int\\dfrac{1}{y}dy=-\\int p(x)dx$，得 $\\ln|y|=-\\int p(x)dx+c_1$；",
            "(iv) 去掉对数，对应齐次方程的通解为 $y=ce^{-\\int p(x)dx}$ (3)。"
          ],
          "formulas": [
            "y=ce^{-\\int p(x)\\,dx}"
          ],
          "tips": [
            "积分 $\\int\\dfrac{1}{y}dy=\\ln|y|$ 带来的绝对值与 $\\pm$ 号最终都被吸收到任意常数 $c$ 中；$c=0$ 恰好对应解 $y=0$。"
          ],
          "derivation": [
            "$\\dfrac{dy}{dx}=-p(x)y$；",
            "分离变量：$\\dfrac{1}{y}dy=-p(x)dx$；",
            "两边积分：$\\ln|y|=-\\int p(x)dx+c_1$；",
            "通解：$y=ce^{-\\int p(x)dx}$ (3)。"
          ],
          "source": "第一讲某些简单微分方程的初等积分法.pdf",
          "pages": "5",
          "exampleIds": [
            "e-4-2-01"
          ]
        },
        {
          "id": "c-4-1-04",
          "sectionId": "dut-4-2",
          "kind": "method",
          "title": "常数变易法：把常数换成函数",
          "brief": "非齐次方程的解设想为 y=u(x)e^{−∫p dx}：齐次通解里的常数 c 变易为待定函数 u(x)，代回方程定出 u。",
          "body": [
            "动机：把 (1) 写成 $\\dfrac{dy}{dx}=q(x)-p(x)y$ 后「形式地分离变量」得 $\\dfrac{dy}{y}=\\left[\\dfrac{q(x)}{y}-p(x)\\right]dx$；两边积分去掉对数后，解呈 $y=\\left(\\pm e^{\\int\\frac{q(x)}{y}dx}\\right)e^{-\\int p(x)dx}$ 的形状。",
            "括号部分依赖 $y$、不是常数，但它提示了解的结构：$y=u(x)e^{-\\int p(x)dx}$ (4)——即把齐次通解 (3) 中的常数 $c$ 变易为待定函数 $u(x)$。",
            "将 (4) 代入 (1)：$\\left[\\dfrac{du}{dx}e^{-\\int p dx}+u e^{-\\int p dx}(-p)\\right]+p\\,u e^{-\\int p dx}=q$，含 $u$ 的两项相消，得 $\\dfrac{du}{dx}=q(x)e^{\\int p(x)dx}$；",
            "积分即得 $u=\\int q(x)e^{\\int p(x)dx}dx+c$ (5)。"
          ],
          "formulas": [
            "y=u(x)e^{-\\int p(x)\\,dx}",
            "\\frac{du}{dx}=q(x)e^{\\int p(x)\\,dx}",
            "u=\\int q(x)e^{\\int p(x)\\,dx}dx+c"
          ],
          "tips": [
            "「常数变易」是设法而非证明：先猜结构 (4)，代回方程验证并定出 $u$；含 $u$ 的项必然相消，这正是齐次解所起的作用。"
          ],
          "derivation": [
            "齐次通解 $y=ce^{-\\int p(x)dx}$ (3)；",
            "常数变易：设 $y=u(x)e^{-\\int p(x)dx}$ (4)；",
            "代入 (1)：$\\left[\\dfrac{du}{dx}e^{-\\int p dx}+u e^{-\\int p dx}(-p)\\right]+p\\,u e^{-\\int p dx}=q(x)$；",
            "相消后 $\\dfrac{du}{dx}=q(x)e^{\\int p(x)dx}$；",
            "积分：$u=\\int q(x)e^{\\int p(x)dx}dx+c$ (5)。"
          ],
          "source": "第一讲某些简单微分方程的初等积分法.pdf",
          "pages": "6-7",
          "exampleIds": [
            "e-4-3-01"
          ]
        },
        {
          "id": "c-4-1-05",
          "sectionId": "dut-4-2",
          "kind": "formula",
          "title": "一阶线性通解公式与两条使用注意",
          "brief": "y=e^{−∫p dx}(∫q e^{∫p dx}dx+c)；用前先化标准式，公式中两个积分都取不含任意常数的一个原函数。",
          "body": [
            "把 (5) 代回 (4)，得方程 (1) 的通解：$y=e^{-\\int p(x)dx}\\left(\\int q(x)e^{\\int p(x)dx}dx+c\\right)$ (6)。",
            "注意 (i)：若所给微分方程不是标准式，首先要将其化为标准式，再写出函数 $p(x)$ 和 $q(x)$，然后再利用通解公式 (6) 求解。",
            "注意 (ii)：通解 (6) 中的两个积分 $\\int p(x)dx$ 与 $\\int q(x)e^{\\int p(x)dx}dx$，分别理解为不含任意常数的某一个原函数。"
          ],
          "formulas": [
            "y=e^{-\\int p(x)\\,dx}\\left(\\int q(x)e^{\\int p(x)\\,dx}\\,dx+c\\right)"
          ],
          "tips": [
            "任意常数只保留括号外的 $c$：指数上与括号内的积分若再各加常数，会被 $c$ 吸收或造成重复。",
            "公式可拆读为「齐次通解 $ce^{-\\int p dx}$ + 一个特解 $e^{-\\int p dx}\\int q e^{\\int p dx}dx$」，见下一张卡片。"
          ],
          "source": "第一讲某些简单微分方程的初等积分法.pdf",
          "pages": "8",
          "exampleIds": [
            "e-4-3-01"
          ]
        },
        {
          "id": "c-4-1-06",
          "sectionId": "dut-4-2",
          "kind": "theorem",
          "title": "通解结构：齐次通解 + 一个特解",
          "brief": "非齐次通解 (6) 拆开即 (7)：y=ȳ+y*，其中 ȳ 是对应齐次方程的通解、y* 是原非齐次方程的一个特解。",
          "body": [
            "齐次方程 $y'+p(x)y=0$ 的通解：$y=ce^{-\\int p(x)dx}$ (3)；",
            "非齐次方程 $y'+p(x)y=q(x)$ 的通解 (6) 展开：$y=ce^{-\\int p(x)dx}+e^{-\\int p(x)dx}\\int q(x)e^{\\int p(x)dx}dx=\\bar{y}+y^{*}$ (7)。",
            "结论：非齐次线性微分方程的通解 $y$ ＝ 对应齐次线性方程的通解 $\\bar{y}$ ＋ 原非齐次方程的一个特解 $y^{*}$。"
          ],
          "formulas": [
            "y=ce^{-\\int p(x)dx}+e^{-\\int p(x)dx}\\int q(x)e^{\\int p(x)dx}dx=\\bar{y}+y^{*}"
          ],
          "tips": [
            "这一结构在高阶线性方程中同样成立（见 4.4、4.5）：求非齐次通解 = 求齐次通解 + 求一个特解，两件事可以分开做。"
          ],
          "derivation": [
            "齐次通解 $\\bar{y}=ce^{-\\int p(x)dx}$ (3)；",
            "非齐次通解 (6) 拆成两项：$y=ce^{-\\int p(x)dx}+e^{-\\int p(x)dx}\\int q(x)e^{\\int p(x)dx}dx$；",
            "记第二项为 $y^{*}$，即 $y=\\bar{y}+y^{*}$ (7)。"
          ],
          "source": "第一讲某些简单微分方程的初等积分法.pdf",
          "pages": "9",
          "exampleIds": [
            "e-4-3-01"
          ]
        },
        {
          "id": "c-4-2-01",
          "sectionId": "dut-4-2",
          "kind": "method",
          "title": "齐次方程：比值代换化为可分离变量",
          "brief": "右端只依赖比值 $\\frac yx$ 的方程 $\\frac{dy}{dx}=f\\left(\\frac yx\\right)$，令 $u=\\frac yx$ 后必可分离变量。",
          "body": [
            "标准形式：$\\dfrac{dy}{dx}=f\\left(\\dfrac{y}{x}\\right)$。",
            "(i) 令 $u=\\dfrac{y}{x}$，则 $y=xu$，$\\dfrac{dy}{dx}=u+x\\dfrac{du}{dx}=f(u)$；",
            "(ii) 移项、分离变量：$\\dfrac{du}{f(u)-u}=\\dfrac{dx}{x}$；",
            "(iii) 两边积分：$\\int\\dfrac{du}{f(u)-u}=\\int\\dfrac{dx}{x}$，得 $F(u)=\\ln|x|+c$；",
            "(iv) 回代 $u=\\dfrac{y}{x}$，通解为 $F\\left(\\dfrac{y}{x}\\right)=\\ln|x|+c$。"
          ],
          "formulas": [
            "\\frac{dy}{dx}=f\\left(\\frac{y}{x}\\right)",
            "\\frac{du}{f(u)-u}=\\frac{dx}{x}",
            "F\\left(\\frac{y}{x}\\right)=\\ln|x|+c"
          ],
          "tips": [
            "若 $f(u)-u=0$ 有根 $u_0$，则 $y=u_0x$ 也是解（分离变量时除以了 $f(u)-u$），不要遗漏。",
            "解出后必须回代 $u=\\frac yx$，答案应是 $x,y$ 的关系式。"
          ],
          "derivation": [
            "令 $u=\\dfrac{y}{x}$，则 $y=xu$，$\\dfrac{dy}{dx}=u+x\\dfrac{du}{dx}=f(u)$；",
            "移项分离变量：$\\dfrac{du}{f(u)-u}=\\dfrac{dx}{x}$；",
            "两边积分：$F(u)=\\ln|x|+c$；",
            "通解：$F\\left(\\dfrac{y}{x}\\right)=\\ln|x|+c$。"
          ],
          "source": "第二讲利用变量代换求解微分方程.pdf",
          "pages": "3",
          "exampleIds": [
            "e-4-2-01"
          ]
        },
        {
          "id": "c-4-2-02",
          "sectionId": "dut-4-2",
          "kind": "method",
          "title": "分式线性方程：情形一与情形二（平移化齐次）",
          "brief": "$\\frac{dy}{dx}=\\frac{a_1x+b_1y+c_1}{a_2x+b_2y+c_2}$：常数项全零时已是齐次；两直线相交时把原点平移到交点即化齐次。",
          "body": [
            "标准形式：$\\dfrac{dy}{dx}=\\dfrac{a_1x+b_1y+c_1}{a_2x+b_2y+c_2}$。",
            "情形一：$c_1=c_2=0$。分子分母同除 $x$，得 $\\dfrac{dy}{dx}=\\dfrac{a_1+b_1\\frac{y}{x}}{a_2+b_2\\frac{y}{x}}=f\\left(\\dfrac{y}{x}\\right)$，已是齐次方程。",
            "情形二：$c_1^2+c_2^2\\neq 0$ 且系数行列式 $\\begin{vmatrix}a_1&b_1\\\\a_2&b_2\\end{vmatrix}\\neq 0$。此时方程组 $a_1x+b_1y+c_1=0,\\ a_2x+b_2y+c_2=0$ 有唯一解 $(x^{*},y^{*})$。",
            "令 $X=x-x^{*},\\ Y=y-y^{*}$。由 $a_1x^{*}+b_1y^{*}+c_1=0$ 等关系，常数项被消去：$\\dfrac{dY}{dX}=\\dfrac{dy}{dx}=\\dfrac{a_1X+b_1Y}{a_2X+b_2Y}$，化为齐次方程后再令 $u=\\frac YX$ 求解。"
          ],
          "formulas": [
            "\\frac{dy}{dx}=\\frac{a_1x+b_1y+c_1}{a_2x+b_2y+c_2}",
            "\\frac{dY}{dX}=\\frac{a_1X+b_1Y}{a_2X+b_2Y}"
          ],
          "tips": [
            "几何意义：分子分母是两条直线；它们交于一点时，把原点平移到交点，两个常数项同时消失。",
            "平移不改变导数：$\\frac{dY}{dX}=\\frac{dy}{dx}$，所以方程形状不变、只是常数项没了。"
          ],
          "derivation": [
            "情形一：$c_1=c_2=0$，$\\dfrac{dy}{dx}=\\dfrac{a_1+b_1\\frac{y}{x}}{a_2+b_2\\frac{y}{x}}=f\\left(\\dfrac{y}{x}\\right)$（齐次方程）；",
            "情形二：行列式 $\\neq 0$，方程组有唯一解 $x=x^{*},\\ y=y^{*}$；",
            "令 $X=x-x^{*},\\ Y=y-y^{*}$，利用 $a_1x^{*}+b_1y^{*}+c_1=0,\\ a_2x^{*}+b_2y^{*}+c_2=0$ 消去常数项；",
            "$\\dfrac{dY}{dX}=\\dfrac{dy}{dx}=\\dfrac{a_1X+b_1Y}{a_2X+b_2Y}$（齐次方程）。"
          ],
          "source": "第二讲利用变量代换求解微分方程.pdf",
          "pages": "4-5",
          "exampleIds": [
            "e-4-2-01"
          ]
        },
        {
          "id": "c-4-2-03",
          "sectionId": "dut-4-2",
          "kind": "method",
          "title": "情形三：行列式为零时令 u=a₂x+b₂y+c₂",
          "brief": "两直线平行（无交点）时平移失效；但分子是分母的 λ 倍加常数，令 u=a₂x+b₂y+c₂ 即化可分离变量。",
          "body": [
            "情形三：$c_1^2+c_2^2\\neq 0$ 且 $\\begin{vmatrix}a_1&b_1\\\\a_2&b_2\\end{vmatrix}=0$。令 $\\dfrac{a_1}{a_2}=\\dfrac{b_1}{b_2}=\\lambda$，则 $a_1x+b_1y=\\lambda(a_2x+b_2y)$。",
            "于是分子 $=\\lambda(a_2x+b_2y+c_2)+(c_1-\\lambda c_2)$，原方程化为 $\\dfrac{dy}{dx}=\\dfrac{\\lambda(a_2x+b_2y+c_2)+(c_1-\\lambda c_2)}{a_2x+b_2y+c_2}=\\lambda+\\dfrac{c_3}{a_2x+b_2y+c_2}$，其中 $c_3=c_1-\\lambda c_2$。",
            "再令 $u=a_2x+b_2y+c_2$，则 $\\dfrac{du}{dx}=a_2+b_2\\dfrac{dy}{dx}=a_2+b_2\\left(\\lambda+\\dfrac{c_3}{u}\\right)$——右端只含 $u$，是可分离变量方程。"
          ],
          "formulas": [
            "\\frac{dy}{dx}=\\frac{\\lambda(a_2x+b_2y+c_2)+(c_1-\\lambda c_2)}{a_2x+b_2y+c_2}",
            "\\frac{du}{dx}=a_2+b_2\\left(\\lambda+\\frac{c_3}{u}\\right),\\quad c_3=c_1-\\lambda c_2"
          ],
          "tips": [
            "课件此页分子常数项印为 $(c_1-c_2)$、末行 $c_3$ 未加说明：按 $a_1=\\lambda a_2,\\ b_1=\\lambda b_2$ 展开，常数项应为 $c_1-\\lambda c_2$，即 $c_3=c_1-\\lambda c_2$。",
            "几何意义：两直线平行时无交点可平移，但组合式 $a_2x+b_2y$ 沿解的变化率只依赖它自身，故仍可分离。"
          ],
          "derivation": [
            "行列式 $=0$，令 $\\dfrac{a_1}{a_2}=\\dfrac{b_1}{b_2}=\\lambda$，原方程化为 $\\dfrac{dy}{dx}=\\dfrac{\\lambda(a_2x+b_2y+c_2)+(c_1-c_2)}{a_2x+b_2y+c_2}$（课件原文）；",
            "再令 $u=a_2x+b_2y+c_2$，则 $\\dfrac{du}{dx}=a_2+b_2\\dfrac{dy}{dx}=a_2+b_2\\left(\\lambda+\\dfrac{c_3}{u}\\right)$（可分离变量）。"
          ],
          "source": "第二讲利用变量代换求解微分方程.pdf",
          "pages": "6",
          "exampleIds": [
            "e-4-2-01"
          ]
        },
        {
          "id": "c-4-2-04",
          "sectionId": "dut-4-2",
          "kind": "method",
          "title": "伯努利方程：除以 yⁿ 再令 u=y^{1−n}",
          "brief": "y′+P(x)y=Q(x)yⁿ（n≠0,1）看似非线性，除以 yⁿ 后恰是 y^{1−n} 的导数结构，换元即化一阶线性。",
          "body": [
            "方程形式：$\\dfrac{dy}{dx}+P(x)y=Q(x)y^n$（$n\\neq 0,1$）。",
            "两边除以 $y^n$：$y^{-n}\\dfrac{dy}{dx}+P(x)y^{1-n}=Q(x)$；",
            "注意 $\\dfrac{d}{dx}y^{1-n}=(1-n)y^{-n}\\dfrac{dy}{dx}$，故上式即 $\\dfrac{1}{1-n}\\cdot\\dfrac{dy^{1-n}}{dx}+P(x)y^{1-n}=Q(x)$；",
            "令 $u=y^{1-n}$，得 $\\dfrac{du}{dx}+(1-n)P(x)u=(1-n)Q(x)$——关于 $u$ 的一阶线性微分方程，用通解公式求解后回代。"
          ],
          "formulas": [
            "\\frac{dy}{dx}+P(x)y=Q(x)y^n\\quad(n\\neq 0,1)",
            "\\frac{du}{dx}+(1-n)P(x)u=(1-n)Q(x)"
          ],
          "tips": [
            "$n=0$ 时本就是一阶线性、$n=1$ 时是可分离变量，故排除这两种情形。",
            "换元后系数是 $(1-n)P$ 与 $(1-n)Q$，两边都要乘 $(1-n)$，不要漏。"
          ],
          "derivation": [
            "两边除以 $y^n$：$y^{-n}\\dfrac{dy}{dx}+P(x)y^{1-n}=Q(x)$；",
            "凑导数：$\\dfrac{1}{1-n}\\cdot\\dfrac{dy^{1-n}}{dx}+P(x)y^{1-n}=Q(x)$；",
            "令 $u=y^{1-n}$：$\\dfrac{du}{dx}+(1-n)P(x)u=(1-n)Q(x)$（一阶线性微分方程）。"
          ],
          "source": "第二讲利用变量代换求解微分方程.pdf",
          "pages": "7",
          "exampleIds": [
            "e-4-2-01"
          ]
        },
        {
          "id": "c-4-2-05",
          "sectionId": "dut-4-2",
          "kind": "method",
          "title": "组合式代换与角色互换",
          "brief": "右端只依赖组合式 ax+by 时令 u=ax+by；或把 x 看作 y 的函数，方程可能立刻关于 x 线性。",
          "body": [
            "课件以 $\\dfrac{dy}{dx}=\\dfrac{1}{2x+3y}$ 为例展示两条路线（完整过程见「课堂例题」）。",
            "方法一（组合式代换）：令 $u=2x+3y$，则 $\\dfrac{du}{dx}=2+3\\dfrac{dy}{dx}=2+\\dfrac{3}{u}$，化为可分离变量方程。",
            "方法二（角色互换）：把 $x$ 看作 $y$ 的函数，取倒数得 $\\dfrac{dx}{dy}=2x+3y$，即 $\\dfrac{dx}{dy}-2x=3y$——关于 $x(y)$ 的一阶线性方程。",
            "一般地，$\\dfrac{dy}{dx}=f(ax+by+c)$ 型方程都可令 $u=ax+by+c$；而右端关于 $x,y$ 是「一次式之比」且对 $x$ 线性时，反解 $x(y)$ 往往更直接。"
          ],
          "exampleIds": [
            "e-4-2-01"
          ],
          "tips": [
            "同一方程可以有多种化法：代换的目标是「变成已会解的类型」，不必拘泥一条路线。",
            "角色互换的依据是 $\\dfrac{dx}{dy}=\\frac{1}{\\dfrac{dy}{dx}}$（导数非零处）。"
          ],
          "derivation": [
            "方法一：令 $u=2x+3y$，则 $\\dfrac{du}{dx}=2+3\\dfrac{dy}{dx}=2+\\dfrac{3}{u}$（可分离变量方程）；",
            "方法二：$\\dfrac{dx}{dy}-2x=3y$（关于 $x(y)$ 的一阶线性方程）。"
          ],
          "source": "第二讲利用变量代换求解微分方程.pdf",
          "pages": "8"
        },
        {
          "id": "c-4-3-01",
          "sectionId": "dut-4-2",
          "kind": "method",
          "title": "y⁽ⁿ⁾=f(x)：逐次积分 n 次",
          "brief": "右端只含 x 的 n 阶方程，积分一次降一阶，逐次积分 n 次即得含 n 个任意常数的通解。",
          "body": [
            "方程形式：$y^{(n)}=f(x)$。",
            "两边同时积分：$y^{(n-1)}=\\int f(x)dx+c_1$，原方程就降了一阶；",
            "再逐次积分，每积分一次引入一个任意常数，最后就可求出原方程的通解。"
          ],
          "formulas": [
            "y^{(n-1)}=\\int f(x)\\,dx+c_1"
          ],
          "tips": [
            "$n$ 次积分后恰有 $n$ 个独立任意常数，与 $n$ 阶方程通解应有的常数个数一致。"
          ],
          "derivation": [
            "$y^{(n)}=f(x)$ 两边积分：$y^{(n-1)}=\\int f(x)dx+c_1$（降一阶）；",
            "逐次积分直至求出 $y$，共引入 $n$ 个任意常数。"
          ],
          "source": "第三讲某些可降阶的高阶微分方程.pdf",
          "pages": "3",
          "exampleIds": [
            "e-4-3-01"
          ]
        },
        {
          "id": "c-4-3-02",
          "sectionId": "dut-4-2",
          "kind": "method",
          "title": "不显含 y：令 y′=u(x) 降为一阶",
          "brief": "方程 F(x,y′,y″)=0 中缺 y，把 y′ 整体当作新未知函数 u(x)，方程立刻降为关于 u 的一阶方程。",
          "body": [
            "方程形式：$F(x,y',y'')=0$（不显含 $y$）。",
            "作变换 $y'=u$，则 $y''=\\dfrac{du}{dx}$，原方程化为 $F\\left(x,u,\\dfrac{du}{dx}\\right)=0$——$u(x)$ 的一阶方程；",
            "设其解为 $\\dfrac{dy}{dx}=u=v(x,c_1)$；",
            "再积分一次：通解 $y=\\int v(x,c_1)dx+c_2$。"
          ],
          "formulas": [
            "y'=u,\\quad y''=\\frac{du}{dx}",
            "y=\\int v(x,c_1)\\,dx+c_2"
          ],
          "tips": [
            "方程缺 $y$ 时，$y$ 只以导数形式出现，故可把 $y'$ 整体当作新未知函数；解出 $u$ 后别忘了再积分一次还原 $y$。"
          ],
          "derivation": [
            "作变换 $y'=u$，原方程化为 $F\\left(x,u,\\dfrac{du}{dx}\\right)=0$（$u(x)$ 的一阶方程）；",
            "解出 $\\dfrac{dy}{dx}=u=v(x,c_1)$；",
            "通解：$y=\\int v(x,c_1)dx+c_2$。"
          ],
          "exampleIds": [
            "e-4-3-01"
          ],
          "source": "第三讲某些可降阶的高阶微分方程.pdf",
          "pages": "5"
        },
        {
          "id": "c-4-3-03",
          "sectionId": "dut-4-2",
          "kind": "method",
          "title": "不显含 x：令 y′=u(y)，链式法则换自变量",
          "brief": "方程 $F(y,y',y'')=0$ 中缺 $x$，令 $y'=u(y)$，则 $y''=u\\frac{du}{dy}$，方程化为以 $y$ 为自变量的一阶方程。",
          "body": [
            "方程形式：$F(y,y',y'')=0$（不显含 $x$）。",
            "作变换 $y'=u(y)$，把 $u$ 看作 $y$ 的函数；由链式法则 $y''=\\dfrac{du}{dx}=\\dfrac{du}{dy}\\cdot\\dfrac{dy}{dx}=u\\dfrac{du}{dy}$；",
            "原方程化为 $F\\left(y,u,u\\dfrac{du}{dy}\\right)=0$——以 $y$ 为自变量、$u$ 为未知函数的一阶方程；",
            "解出 $u(y)$ 后，再解可分离变量方程 $\\dfrac{dy}{dx}=u(y)$ 即得 $y(x)$。"
          ],
          "formulas": [
            "y''=\\frac{du}{dx}=\\frac{du}{dy}\\cdot\\frac{dy}{dx}=u\\frac{du}{dy}"
          ],
          "tips": [
            "关键是把二阶导数表成 $u\\,\\frac{du}{dy}$：自变量从 $x$ 换成 $y$；方程缺 $x$ 才保证换得干净。",
            "与「不显含 y」情形的区别：那里 $u$ 是 $x$ 的函数，这里 $u$ 是 $y$ 的函数，$y''$ 的表达式因此不同。"
          ],
          "derivation": [
            "作变换 $y'=u(y)$；",
            "$y''=\\dfrac{du}{dx}=\\dfrac{du}{dy}\\times\\dfrac{dy}{dx}=u\\dfrac{du}{dy}$；",
            "原方程化为 $F\\left(y,u,u\\dfrac{du}{dy}\\right)=0$（以 $y$ 为自变量、$u$ 为未知函数的一阶方程）。"
          ],
          "exampleIds": [
            "e-4-3-02"
          ],
          "source": "第三讲某些可降阶的高阶微分方程.pdf",
          "pages": "7"
        },
        {
          "id": "c-4-3-04",
          "sectionId": "dut-4-2",
          "kind": "method",
          "title": "首次积分法：凑成全导数直接降阶",
          "brief": "若方程左端恰是某个 Φ(x,y,y′) 的全导数，则 Φ(x,y,y′)=c 就是一个首次积分，二阶方程立即降为一阶。",
          "body": [
            "若 $F(x,y,y',y'')=\\dfrac{d}{dx}\\Phi(x,y,y')$，则称 $\\Phi(x,y,y')=c$ 为方程 $F(x,y,y',y'')=0$ 的首次积分（课件原文行文至「为方程 $F=0$」，意即其首次积分）。",
            "易知，首次积分可将原来的二阶方程降为一阶方程：全导数为零意味着 $\\Phi$ 沿解保持常数。",
            "常见凑法：$\\left(\\dfrac{y'}{y}\\right)'=\\dfrac{yy''-y'^2}{y^2}$，$(yy')'=y'^2+yy''$ 等；认出全导数就免费降一阶。"
          ],
          "formulas": [
            "F(x,y,y',y'')=\\frac{d}{dx}\\Phi(x,y,y')\\ \\Rightarrow\\ \\Phi(x,y,y')=c"
          ],
          "tips": [
            "首次积分不必解出 $y''$：只要左端能整体认成某个一阶表达式的全导数即可。",
            "降阶后的一阶方程可能仍需其它方法（分离变量、线性公式等）继续求解。"
          ],
          "derivation": [
            "设 $F(x,y,y',y'')=\\dfrac{d}{dx}\\Phi(x,y,y')$；",
            "方程 $F=0$ 即 $\\dfrac{d}{dx}\\Phi(x,y,y')=0$；",
            "积分一次得首次积分 $\\Phi(x,y,y')=c$（二阶降为一阶）。"
          ],
          "exampleIds": [
            "e-4-3-03"
          ],
          "source": "第三讲某些可降阶的高阶微分方程.pdf",
          "pages": "9"
        }
      ],
      "examples": [
        {
          "id": "e-4-2-01",
          "sectionId": "dut-4-2",
          "label": "例 1",
          "problem": "求解 $\\dfrac{dy}{dx}=\\dfrac{1}{2x+3y}$（课件给出两种化法）。",
          "solution": [
            "方法一：令 $u=2x+3y$，则 $\\dfrac{du}{dx}=2+3\\dfrac{dy}{dx}=2+\\dfrac{3}{u}$，化为可分离变量方程；",
            "方法二：把 $x$ 看作 $y$ 的函数，原方程即 $\\dfrac{dx}{dy}-2x=3y$，是关于 $x(y)$ 的一阶线性方程。"
          ],
          "source": "第二讲利用变量代换求解微分方程.pdf",
          "pages": "8"
        },
        {
          "id": "e-4-3-01",
          "sectionId": "dut-4-2",
          "label": "例 2",
          "problem": "求 $xy''+y'=x^2$ 的通解。",
          "solution": [
            "作变换 $y'=u$，则 $x\\dfrac{du}{dx}+u=x^2$，即 $\\dfrac{du}{dx}+\\dfrac{1}{x}u=x$；",
            "由一阶线性微分方程的通解公式：$\\dfrac{dy}{dx}=u=e^{-\\int\\frac{1}{x}dx}\\left[\\int x e^{\\int\\frac{1}{x}dx}dx+c_1\\right]=\\dfrac{x^2}{3}+\\dfrac{c_1}{x}$；",
            "再积分一次，得原方程的通解。"
          ],
          "answer": "$y=\\dfrac{x^3}{9}+c_1\\ln|x|+c_2$",
          "source": "第三讲某些可降阶的高阶微分方程.pdf",
          "pages": "6"
        },
        {
          "id": "e-4-3-02",
          "sectionId": "dut-4-2",
          "label": "例 3",
          "problem": "求 $y''+\\dfrac{y'^2}{1+y}=0$ 的通解。",
          "solution": [
            "作变换 $y'=u(y)$，原方程化为 $u\\dfrac{du}{dy}+\\dfrac{u^2}{1+y}=0$；",
            "分离变量：$\\dfrac{du}{u}=-\\dfrac{dy}{1+y}$；",
            "积分、整理得 $\\dfrac{dy}{dx}=u=\\dfrac{c}{1+y}$，即 $(1+y)dy=c\\,dx$；",
            "再积分，得原方程的通解。"
          ],
          "answer": "$y+\\dfrac{y^2}{2}+c_1x+c_2=0$",
          "source": "第三讲某些可降阶的高阶微分方程.pdf",
          "pages": "8"
        },
        {
          "id": "e-4-3-03",
          "sectionId": "dut-4-2",
          "label": "例 4",
          "problem": "求 $\\dfrac{yy''-y'^2}{y^2}=0$ 的通解。",
          "solution": [
            "认出全导数：$\\dfrac{yy''-y'^2}{y^2}=\\left(\\dfrac{y'}{y}\\right)'=0$；",
            "首次积分：$\\dfrac{y'}{y}=c_1$，即 $\\dfrac{dy}{y}=c_1dx$；",
            "两边积分：$\\ln|y|=c_1x+c$；",
            "去掉对数，得原方程的通解。"
          ],
          "answer": "$y=c_2e^{c_1x}\\quad(c_2\\neq 0)$",
          "source": "第三讲某些可降阶的高阶微分方程.pdf",
          "pages": "10"
        }
      ]
    },
    {
      "id": "dut-4-3",
      "chapterId": "dut-ch4",
      "number": "4.3",
      "title": "微分方程建模与方程类型识别",
      "intro": "先识别线性/非线性微分方程（判定标准与常见非线性来源），再用一阶微分方程建模解决实际问题：人口增长、牛顿冷却、溶液混合与逻辑斯蒂增长等。",
      "sources": [
        "高等数学上册课件6.ppt"
      ],
      "cards": [
        {
          "id": "c2-4-02",
          "kind": "definition",
          "title": "线性微分方程的标准形式",
          "brief": "未知函数及其各阶导数都是一次，且无乘积项。",
          "body": [
            "形如 $y^{(n)}+a_1(x)y^{(n-1)}+\\cdots+a_{n-1}(x)y'+a_n(x)y=g(x)$ 的方程称为 $n$ 阶线性微分方程，系数与右端均为自变量的已知函数。",
            "「线性」指对未知函数 $y$ 及其各阶导数而言是一次的：不允许 $y^2$、$(y')^4$、$yy'$、$\\sin y$ 等项。",
            "例：$y'+p(x)y=q(x)$ 是一阶线性；$y''+\\omega^2 y=0$ 是二阶线性。"
          ],
          "formulas": [
            "y^{(n)}+a_1(x)y^{(n-1)}+\\cdots+a_n(x)y=g(x)"
          ],
          "source": "高等数学上册课件6.ppt",
          "pages": "第 6 页",
          "sectionId": "dut-4-3",
          "exampleIds": [
            "ex-dut-4-3-1"
          ]
        },
        {
          "id": "c2-4-03",
          "kind": "definition",
          "title": "非线性微分方程的识别",
          "brief": "不能写成线性标准形式的方程统称非线性。",
          "body": [
            "不能表示为线性标准形式的微分方程统称为非线性微分方程。",
            "常见非线性来源：未知函数或其导数的高次幂（如 $(y')^2$、$(y')^4$）、非线性函数作用于未知函数或导数（如 $\\cos(y'')$、$\\ln y$）。",
            "判别练习：$y'+y^2=0$ 一阶非线性；$x(y')^2-2y'+4x=0$ 一阶非线性；$xy''+2(y')^4+5xy=0$ 二阶非线性。"
          ],
          "source": "高等数学上册课件6.ppt",
          "pages": "第 6–7 页",
          "sectionId": "dut-4-3",
          "exampleIds": [
            "ex-dut-4-3-1"
          ]
        },
        ...firstOrderModelCards
      ],
      "examples": [
        {
          "id": "ex-dut-4-3-1",
          "sectionId": "dut-4-3",
          "label": "例 1",
          "problem": "判断下列方程的线性与阶数：⑴ $y'+y^2=0$；⑵ $y''+\\omega^2 y=0$；⑶ $x(y')^2-2y'+4x=0$。",
          "solution": [
            "⑴ 含 $y^2$（未知函数二次），一阶非线性。",
            "⑵ 对 $y,y''$ 均为一次，二阶线性。",
            "⑶ 含 $(y')^2$（导数二次），一阶非线性。"
          ],
          "answer": "⑴ 一阶非线性；⑵ 二阶线性；⑶ 一阶非线性。",
          "source": "高等数学上册课件6.ppt"
        },
        ...firstOrderModelExamples
      ]
    },
    {
      "id": "dut-4-4",
      "chapterId": "dut-ch4",
      "number": "4.4",
      "title": "高阶线性微分方程",
      "intro": "线性方程通解的结构；常系数齐次的特征根配项法；非齐次的待定系数法与常数变易法；变系数方程降阶。",
      "sources": [
        "1高阶非齐次线性微分方程1.1修改.pdf",
        "6二阶非齐次线性微分方程 0301].pdf",
        "3高阶非齐次线性微分方程 1.pdf",
        "4高阶非齐次线性微分方程的副本.pdf",
        "5二阶非齐次线性微分方程2.pdf",
        "7二阶非齐线性微分方程通解的解法.pdf",
        "2高阶非齐次线性微分方程 1.2修改.pdf"
      ],
      "cards": [
        {
          "id": "c-4-4-01",
          "sectionId": "dut-4-4",
          "kind": "definition",
          "title": "二阶线性微分方程：齐次、非齐次与常系数",
          "brief": "y″+p(x)y′+q(x)y=0 为二阶齐次线性方程；右端换成 f(x) 即非齐次；p,q 为常数时称常系数，可用特征方程法。",
          "body": [
            "二阶齐次线性微分方程：$y''+p(x)y'+q(x)y=0$ (1.1)，其中 $p(x),q(x)$ 是函数（变系数情形）。",
            "右端不为零时 $y''+p(x)y'+q(x)y=f(x)$ 为二阶非齐次线性微分方程（其通解结构见 4.5）。",
            "当 $p(x)=p,\\ q(x)=q$ 为常数时，$y''+py'+qy=0$ (1.6) 称为二阶常系数齐次线性微分方程——本节特征方程法的适用对象。",
            "「线性」指未知函数 $y$ 及其导数 $y',y''$ 均以一次幂出现；系数是否为常数决定能否用特征方程。"
          ],
          "formulas": [
            "y''+p(x)y'+q(x)y=0",
            "y''+py'+qy=0"
          ],
          "tips": [
            "变系数方程一般没有统一解法（可用降阶法，见下）；常系数方程则完全化为代数问题。"
          ],
          "source": "1高阶非齐次线性微分方程1.1修改.pdf",
          "pages": "2-3",
          "exampleIds": [
            "e-4-5-03"
          ]
        },
        {
          "id": "c-4-4-02",
          "sectionId": "dut-4-4",
          "kind": "theorem",
          "title": "定理 1.1（叠加原理）与「两个解未必够」",
          "brief": "齐次线性方程任意两个解的线性组合仍是解；但若两解之比为常数，组合只含一个有效常数，不是通解。",
          "body": [
            "定理 1.1：若 $y_1(x),y_2(x)$ 是方程 (1.1) 的两个解，则 $y(x)=C_1y_1(x)+C_2y_2(x)$ (1.2) 也是 (1.1) 的解，其中 $C_1,C_2$ 为任意常数。",
            "证明思路：把组合代入左端，按导数的线性展开、重新分组，得 $C_1[y_1''+py_1'+qy_1]+C_2[y_2''+py_2'+qy_2]=0$。",
            "陷阱：若 $y_2=2y_1$，则 $C_1y_1+C_2y_2=(C_1+2C_2)y_1=Cy_1$，两个常数合并成一个，(1.2) 不是通解。",
            "判别（设 $y_1(x)$ 在所论区间上无零点）：$\\dfrac{y_2(x)}{y_1(x)}=D$（常数）时 (1.2) 不是通解；$\\dfrac{y_2(x)}{y_1(x)}\\neq D$（常数）时 (1.2) 是通解。"
          ],
          "formulas": [
            "y(x)=C_1y_1(x)+C_2y_2(x)"
          ],
          "tips": [
            "叠加原理只保证「是解」，不保证「是通解」；后者还需要线性无关（下一张卡片）。",
            "一阶情形作对照：$y'+p(x)y=0$ 的通解 $Y=Ce^{-\\int p dx}=Cy^{*}$ 只有一个常数；$y''=0$ 的通解 $C_1+C_2x$ 有两个。"
          ],
          "derivation": [
            "左端 $=(C_1y_1+C_2y_2)''+p(x)(C_1y_1+C_2y_2)'+q(x)(C_1y_1+C_2y_2)$；",
            "$=(C_1y_1''+C_2y_2'')+p(x)(C_1y_1'+C_2y_2')+q(x)(C_1y_1+C_2y_2)$；",
            "$=C_1[y_1''+p(x)y_1'+q(x)y_1]+C_2[y_2''+p(x)y_2'+q(x)y_2]=0$；",
            "反例：$y_2=2y_1$ 时 $C_1y_1+C_2y_2=(C_1+2C_2)y_1=Cy_1$，不是通解。"
          ],
          "source": "1高阶非齐次线性微分方程1.1修改.pdf",
          "pages": "4-5",
          "exampleIds": [
            "e-4-5-03"
          ]
        },
        {
          "id": "c-4-4-03",
          "sectionId": "dut-4-4",
          "kind": "definition",
          "title": "定理 1.2：线性相关与线性无关",
          "brief": "存在不全为零的常数使 k₁y₁+⋯+kₙyₙ≡0，则函数组线性相关；否则线性无关。两个函数时看比值是否为常数。",
          "body": [
            "定义：设 $y_1(x),\\cdots,y_n(x)$ 定义在区间 I 上。若存在不全为零的常数 $k_1,\\cdots,k_n$，使 $x\\in I$ 时恒有 $k_1y_1(x)+k_2y_2(x)+\\cdots+k_ny_n(x)\\equiv 0$，则称这 n 个函数在 I 上线性相关；否则称为线性无关。",
            "例：$1,\\sin^2x,\\cos^2x$ 在 $(-\\infty,+\\infty)$ 上线性相关：由 $\\sin^2x+\\cos^2x\\equiv 1$ 得 $1\\cdot 1+(-1)\\sin^2x+(-1)\\cos^2x\\equiv 0$，取 $k_1=1,k_2=-1,k_3=-1$ 即可。",
            "例：$1,x,x^2$ 在任何区间 $(a,b)$ 内线性无关（多项式恒为零只能所有系数为零）。",
            "两个函数的简便判别：比是常数 ⇒ 线性相关；比不是常数 ⇒ 线性无关。"
          ],
          "formulas": [
            "k_1y_1(x)+k_2y_2(x)+\\cdots+k_ny_n(x)\\equiv 0"
          ],
          "tips": [
            "恒等式要求在整个区间 I 上成立，个别点成立不算。",
            "「比为常数」判别法只适用于两个函数；三个及以上须回到定义（或借助朗斯基行列式）。"
          ],
          "source": "1高阶非齐次线性微分方程1.1修改.pdf",
          "pages": "6",
          "exampleIds": [
            "e-4-5-03"
          ]
        },
        {
          "id": "c-4-4-04",
          "sectionId": "dut-4-4",
          "kind": "theorem",
          "title": "定理 1.3 与推论 1.4：通解的结构",
          "brief": "两个线性无关解的线性组合就是二阶齐次方程的通解；n 阶方程同理，需要 n 个线性无关解。",
          "body": [
            "定理 1.3：若 $y_1(x),y_2(x)$ 是 (1.1) 的两个线性无关的解，则 $y(x)=C_1y_1(x)+C_2y_2(x)$ 是 (1.1) 的通解，$C_1,C_2$ 为任意常数。",
            "例：$y''+y=0$ 有解 $\\cos x$ 与 $\\sin x$，$\\dfrac{\\sin x}{\\cos x}=\\tan x\\neq C$，故通解为 $y=C_1\\cos x+C_2\\sin x$。",
            "推论 1.4：若 $y_1(x),\\cdots,y_n(x)$ 是 n 阶齐次线性微分方程 $y^{(n)}+a_1(x)y^{(n-1)}+\\cdots+a_{n-1}(x)y'+a_n(x)y=0$ 的 n 个线性无关的解，则 $y=C_1y_1+C_2y_2+\\cdots+C_ny_n$ 是此方程的通解。"
          ],
          "formulas": [
            "y^{(n)}+a_1(x)y^{(n-1)}+\\cdots+a_{n-1}(x)y'+a_n(x)y=0",
            "y=C_1y_1+C_2y_2+\\cdots+C_ny_n"
          ],
          "tips": [
            "n 阶齐次线性方程的通解恰含 n 个独立任意常数：找齐 n 个线性无关解，就找齐了通解。",
            "于是求解任务变成「找解 + 验无关」；常系数情形找解靠特征方程（见下）。"
          ],
          "source": "1高阶非齐次线性微分方程1.1修改.pdf",
          "pages": "7-8",
          "exampleIds": [
            "e-4-5-03"
          ]
        },
        {
          "id": "c-4-5-01",
          "sectionId": "dut-4-4",
          "kind": "theorem",
          "title": "定理 1：非齐次通解 = 齐次通解 + 特解",
          "brief": "y=Y+y*：对应齐次方程的通解加上非齐次的一个特解，就是非齐次方程的通解；结论可推广到 n 阶。",
          "body": [
            "方程：$y''+p(x)y'+q(x)y=f(x)$ (1)。",
            "定理 1：若 $y^{*}(x)$ 是 (1) 的一个特解，而 $Y(x)$ 是 (1) 对应的齐次方程的通解，则 $y(x)=Y(x)+y^{*}(x)$ (2) 是 (1) 的通解。",
            "证明：代入左端展开分组，$[Y''+pY'+qY]=0$（齐次通解），$[y^{*''}+py^{*'}+qy^{*}]=f(x)$（特解），合计 $=f(x)$；又 $Y=C_1y_1+C_2y_2$ 含两个任意常数，故 (2) 是通解。",
            "推广：n 阶非齐次线性方程 $y^{(n)}+a_1(x)y^{(n-1)}+\\cdots+a_n(x)y=f(x)$ 的通解也等于对应齐次方程的通解与其一个特解之和（与一阶情形 (7) 一致）。"
          ],
          "formulas": [
            "y(x)=Y(x)+y^{*}(x)",
            "Y(x)=C_1y_1(x)+C_2y_2(x)"
          ],
          "tips": [
            "求特解只需「一个」，不必带任意常数；任意常数全部由齐次通解提供。",
            "于是非齐次求解拆成两件事：齐次通解（4.4 已解决）+ 一个特解（本节待定系数法 / 常数变易法）。"
          ],
          "derivation": [
            "左端 $=(Y+y^{*})''+p(x)(Y+y^{*})'+q(x)(Y+y^{*})$；",
            "$=[Y''+p(x)Y'+q(x)Y]+[y^{*''}+p(x)y^{*'}+q(x)y^{*}]$；",
            "第一组 $=0$，第二组 $=f(x)$，故左端 $=f(x)$；",
            "又 $Y=C_1y_1+C_2y_2$，所以 $y=Y+y^{*}$ 是通解。"
          ],
          "exampleIds": [
            "e-4-5-01"
          ],
          "source": "6二阶非齐次线性微分方程 0301].pdf",
          "pages": "3-5"
        },
        {
          "id": "c-4-5-02",
          "sectionId": "dut-4-4",
          "kind": "theorem",
          "title": "定理 2（叠加原理）：右端分项、特解相加",
          "brief": "右端 f=f₁+f₂ 时，分别求右端为 f₁、f₂ 的特解再相加，就是原方程的特解；可推广到多项之和与 n 阶。",
          "body": [
            "定理 2（叠加原理）：设 $y''+p(x)y'+q(x)y=f_1(x)+f_2(x)$ (3)，而 $y_1^{*}(x),y_2^{*}(x)$ 分别是右端为 $f_1(x)$、$f_2(x)$ 的方程的特解，则 $y_1^{*}(x)+y_2^{*}(x)$ 是 (3) 的特解。",
            "证明：代入左端按两组展开，分别等于 $f_1(x)$ 与 $f_2(x)$，合计 $=f_1(x)+f_2(x)$。",
            "注：结论对右端为多个函数之和的情形、以及 n 阶非齐次线性方程同样成立。",
            "实用流程：把 $f(x)$ 拆成若干标准型之和（如 $x+\\cos x$），逐项设特解、逐项判断是否乘 $x^k$，最后相加。"
          ],
          "formulas": [
            "y^{*}=y_1^{*}+y_2^{*}"
          ],
          "tips": [
            "叠加只对「右端拆分」有效；左端的齐次部分保持不变。",
            "与定理 1 配合：先叠加求特解，再加齐次通解即得通解（见例题 $y''+y=x+\\cos x$）。"
          ],
          "derivation": [
            "左端 $=(y_1^{*}+y_2^{*})''+p(x)(y_1^{*}+y_2^{*})'+q(x)(y_1^{*}+y_2^{*})$；",
            "$=[y_1^{*''}+p(x)y_1^{*'}+q(x)y_1^{*}]+[y_2^{*''}+p(x)y_2^{*'}+q(x)y_2^{*}]$；",
            "$=f_1(x)+f_2(x)$。"
          ],
          "exampleIds": [
            "e-4-5-02"
          ],
          "source": "6二阶非齐次线性微分方程 0301].pdf",
          "pages": "7-8"
        },
        {
          "id": "c-4-5-03",
          "sectionId": "dut-4-4",
          "kind": "theorem",
          "title": "定理 3：两个非齐次解之差是齐次解",
          "brief": "非齐次方程任意两个解相减，右端 f(x) 消去，差满足对应齐次方程——可由已知解反推齐次解。",
          "body": [
            "定理 3：如果 $y_1$ 与 $y_2$ 分别是 $y''+p(x)y'+q(x)y=f(x)$ 的两个解，则 $y_1-y_2$ 是对应齐次方程 $y''+p(x)y'+q(x)y=0$ 的解。",
            "证明：两式 $y_1''+py_1'+qy_1=f(x)$ 与 $y_2''+py_2'+qy_2=f(x)$ 相减即得。",
            "反向用法：已知非齐次的两个解，其差给出齐次解；凑齐两个线性无关的齐次解、再加任一非齐次特解，即得通解（见例题）。"
          ],
          "formulas": [
            "(y_1-y_2)''+p(x)(y_1-y_2)'+q(x)(y_1-y_2)=0"
          ],
          "tips": [
            "差是齐次解，但「和」一般不是非齐次解（右端会变成 $2f$）——不要与叠加原理混淆。"
          ],
          "derivation": [
            "$y_1''+p(x)y_1'+q(x)y_1=f(x)$；",
            "$y_2''+p(x)y_2'+q(x)y_2=f(x)$；",
            "两式相减：$(y_1-y_2)''+p(x)(y_1-y_2)'+q(x)(y_1-y_2)=0$。"
          ],
          "exampleIds": [
            "e-4-5-03"
          ],
          "source": "6二阶非齐次线性微分方程 0301].pdf",
          "pages": "10"
        },
        {
          "id": "c-4-4-06",
          "sectionId": "dut-4-4",
          "kind": "method",
          "title": "特征方程法（I）：指数试探与互异实根",
          "brief": "试 y=e^{λx} 代入常系数方程，得特征方程 λ²+pλ+q=0；两个互异实根给出两个无关指数解。",
          "body": [
            "对 (1.6) 设 $y=e^{\\lambda x}$，则 $y'=\\lambda e^{\\lambda x},\\ y''=\\lambda^2e^{\\lambda x}$，代入得 $e^{\\lambda x}(\\lambda^2+p\\lambda+q)=0$。",
            "因 $e^{\\lambda x}\\neq 0$，故 $\\lambda$ 须满足特征方程 $\\lambda^2+p\\lambda+q=0$ (1.7)。",
            "情形 (I)：(1.7) 有两个互异实根 $\\lambda_1,\\lambda_2$。得解 $y_1=e^{\\lambda_1x},\\ y_2=e^{\\lambda_2x}$；由于 $\\dfrac{y_1}{y_2}=e^{(\\lambda_1-\\lambda_2)x}\\neq C$（常数），二者线性无关。",
            "通解：$y=C_1e^{\\lambda_1x}+C_2e^{\\lambda_2x}$。"
          ],
          "formulas": [
            "\\lambda^2+p\\lambda+q=0",
            "y=C_1e^{\\lambda_1x}+C_2e^{\\lambda_2x}"
          ],
          "tips": [
            "特征方程就是把 $y'',y',y$ 分别换成 $\\lambda^2,\\lambda,1$ 得到的代数方程。",
            "指数试探的动机：指数函数求导后形状不变，最有可能让常系数线性组合恒为零。"
          ],
          "derivation": [
            "设 $y=e^{\\lambda x}$，$y'=\\lambda e^{\\lambda x}$，$y''=\\lambda^2e^{\\lambda x}$；",
            "代入 (1.6)：$e^{\\lambda x}(\\lambda^2+p\\lambda+q)=0$；",
            "特征方程 $\\lambda^2+p\\lambda+q=0$ (1.7)；",
            "(I) 互异实根 $\\lambda_1,\\lambda_2$：$y_1=e^{\\lambda_1x},y_2=e^{\\lambda_2x}$，$\\dfrac{y_1}{y_2}=e^{(\\lambda_1-\\lambda_2)x}\\neq C$；",
            "通解 $y=C_1e^{\\lambda_1x}+C_2e^{\\lambda_2x}$。"
          ],
          "exampleIds": [
            "e-4-4-02"
          ],
          "source": "3高阶非齐次线性微分方程 1.pdf",
          "pages": "3"
        },
        {
          "id": "c-4-4-07",
          "sectionId": "dut-4-4",
          "kind": "method",
          "title": "特征方程法（II）：共轭复根取实部虚部",
          "brief": "复根 α±iβ 给出复值解 e^{αx}(cos βx±i sin βx)；取其和与差（除以 2、2i）得两个无关实解。",
          "body": [
            "情形 (II)：(1.7) 有一对共轭复根 $\\alpha\\pm i\\beta$。复值解 $\\bar{y}_1=e^{(\\alpha+i\\beta)x}=e^{\\alpha x}(\\cos\\beta x+i\\sin\\beta x)$，$\\bar{y}_2=e^{(\\alpha-i\\beta)x}=e^{\\alpha x}(\\cos\\beta x-i\\sin\\beta x)$。",
            "由叠加原理取实解：$y_1=\\tfrac{1}{2}(\\bar{y}_1+\\bar{y}_2)=e^{\\alpha x}\\cos\\beta x$，$y_2=\\tfrac{1}{2i}(\\bar{y}_1-\\bar{y}_2)=e^{\\alpha x}\\sin\\beta x$。",
            "二者之比 $\\cot\\beta x$ 非常数，线性无关，故通解 $y=C_1e^{\\alpha x}\\cos\\beta x+C_2e^{\\alpha x}\\sin\\beta x=e^{\\alpha x}(C_1\\cos\\beta x+C_2\\sin\\beta x)$。"
          ],
          "formulas": [
            "y=e^{\\alpha x}(C_1\\cos\\beta x+C_2\\sin\\beta x)"
          ],
          "tips": [
            "复值解的实部与虚部仍是实解（系数为实数 + 叠加原理）；取组合只是为了把复解换成实解。",
            "$\\alpha=0$ 时通解即 $C_1\\cos\\beta x+C_2\\sin\\beta x$（如 $y''+y=0$）。"
          ],
          "derivation": [
            "$\\bar{y}_1=e^{(\\alpha+i\\beta)x}=e^{\\alpha x}(\\cos\\beta x+i\\sin\\beta x)$；",
            "$\\bar{y}_2=e^{(\\alpha-i\\beta)x}=e^{\\alpha x}(\\cos\\beta x-i\\sin\\beta x)$；",
            "$y_1=\\tfrac{1}{2}(\\bar{y}_1+\\bar{y}_2)=e^{\\alpha x}\\cos\\beta x$；",
            "$y_2=\\tfrac{1}{2i}(\\bar{y}_1-\\bar{y}_2)=e^{\\alpha x}\\sin\\beta x$；",
            "通解 $y=e^{\\alpha x}(C_1\\cos\\beta x+C_2\\sin\\beta x)$。"
          ],
          "exampleIds": [
            "e-4-4-03"
          ],
          "source": "3高阶非齐次线性微分方程 1.pdf",
          "pages": "4"
        },
        {
          "id": "c-4-4-08",
          "sectionId": "dut-4-4",
          "kind": "method",
          "title": "特征方程法（III）：二重根补一个 x 因子",
          "brief": "二重根只给一个指数解；设 y₂=u(x)e^{λx} 代入，两个系数同时为零迫使 u″=0，取 u=x 得第二个解 xe^{λx}。",
          "body": [
            "情形 (III)：(1.7) 有二重根 $\\lambda_1=\\lambda_2=\\lambda$。已有 $y_1=e^{\\lambda x}$；设 $y_2=u(x)e^{\\lambda x}$。",
            "求导代入 (1.6)：$e^{\\lambda x}[u''+(2\\lambda+p)u'+(\\lambda^2+p\\lambda+q)u]=0$，即 $u''+(2\\lambda+p)u'+(\\lambda^2+p\\lambda+q)u=0$。",
            "二重根意味着 $\\lambda^2+p\\lambda+q=0$ 且 $2\\lambda+p=0$，两个系数同时为零，于是 $u''=0$；取最简单的非常数解 $u=x$。",
            "得 $y_2=xe^{\\lambda x}$（与 $y_1$ 之比为 $x$，无关），通解 $y=C_1e^{\\lambda x}+C_2xe^{\\lambda x}=(C_1+C_2x)e^{\\lambda x}$。"
          ],
          "formulas": [
            "y=(C_1+C_2x)e^{\\lambda x}"
          ],
          "tips": [
            "课件此页 $y_2'$ 印为 $(u'+u)e^{\\lambda x}$，漏了 $\\lambda$：按乘积求导应为 $(u'+\\lambda u)e^{\\lambda x}$；不影响后续 $u''=0$ 的结论。",
            "「补 x 因子」的规律在高阶重根情形继续成立：k 重根配 $1,x,\\cdots,x^{k-1}$（见 n 阶一览表）。"
          ],
          "derivation": [
            "$y_1=e^{\\lambda x}$，设 $y_2=u(x)e^{\\lambda x}$；",
            "$y_2'=(u'(x)+u(x))e^{\\lambda x}$（课件原文，漏 $\\lambda$），$y_2''=(u''+2\\lambda u'+\\lambda^2u)e^{\\lambda x}$；",
            "代入：$e^{\\lambda x}[u''+(2\\lambda+p)u'+(\\lambda^2+p\\lambda+q)u]=0$；",
            "二重根使 $2\\lambda+p=0$、$\\lambda^2+p\\lambda+q=0$，故 $u''=0$，取 $u=x$；",
            "$y_2=xe^{\\lambda x}$，通解 $y=(C_1+C_2x)e^{\\lambda x}$。"
          ],
          "exampleIds": [
            "e-4-4-04"
          ],
          "source": "3高阶非齐次线性微分方程 1.pdf",
          "pages": "5"
        },
        {
          "id": "c-4-4-09",
          "sectionId": "dut-4-4",
          "kind": "formula",
          "title": "二阶常系数齐次通解一览表",
          "brief": "先求特征根再对表写通解：互异实根给两个指数；二重根给 (C₁+C₂x)e^{λx}；共轭复根给 e^{αx}(C₁cos βx+C₂sin βx)。",
          "body": [
            "两个不等实根 $\\lambda_1\\neq\\lambda_2$：通解 $C_1e^{\\lambda_1x}+C_2e^{\\lambda_2x}$；",
            "二重根 $\\lambda$：通解 $(C_1+C_2x)e^{\\lambda x}$；",
            "一对共轭复根 $\\alpha\\pm i\\beta$：通解 $e^{\\alpha x}(C_1\\cos\\beta x+C_2\\sin\\beta x)$。"
          ],
          "formulas": [
            "C_1e^{\\lambda_1x}+C_2e^{\\lambda_2x}",
            "(C_1+C_2x)e^{\\lambda x}",
            "e^{\\alpha x}(C_1\\cos\\beta x+C_2\\sin\\beta x)"
          ],
          "tips": [
            "根的类型决定函数形状：指数 / 指数乘一次多项式 / 指数乘三角函数。",
            "写完后自检：通解应含两个独立任意常数，且每个函数代入方程都成立。"
          ],
          "exampleIds": [
            "e-4-4-02",
            "e-4-4-03",
            "e-4-4-04"
          ],
          "source": "3高阶非齐次线性微分方程 1.pdf",
          "pages": "6",
          "figure": {
            "src": "/figures/roots.svg",
            "caption": "特征根的三种类型对应三种解形态：指数组合、指数乘一次多项式、指数乘三角函数（振荡衰减）。"
          }
        },
        {
          "id": "c-4-4-10",
          "sectionId": "dut-4-4",
          "kind": "formula",
          "title": "n 阶常系数齐次：按根的重数配项",
          "brief": "单实根配一项 Ce^{λx}；k 重实根配 k 项 (C₁+⋯+C_k x^{k−1})e^{λx}；k 重复根对配 2k 项（cos、sin 各乘一个 k−1 次多项式）。",
          "body": [
            "单实根 $\\lambda$：对应一项 $Ce^{\\lambda x}$；",
            "一个 k 重实根 $\\lambda$：对应 k 项 $(C_1+C_2x+\\cdots+C_kx^{k-1})e^{\\lambda x}$；",
            "k 重共轭复根 $\\alpha\\pm i\\beta$：对应 2k 项 $e^{\\alpha x}[(C_1+C_2x+\\cdots+C_kx^{k-1})\\cos\\beta x+(D_1+D_2x+\\cdots+D_kx^{k-1})\\sin\\beta x]$。",
            "把特征方程的全部根按上表配项相加，即得 n 阶常系数齐次方程的通解。"
          ],
          "formulas": [
            "(C_1+C_2x+\\cdots+C_kx^{k-1})e^{\\lambda x}",
            "e^{\\alpha x}[(C_1+\\cdots+C_kx^{k-1})\\cos\\beta x+(D_1+\\cdots+D_kx^{k-1})\\sin\\beta x]"
          ],
          "tips": [
            "数常数个数自检：单根 1 个、k 重实根 k 个、k 重复根对 2k 个，全部加起来应等于阶数 n。",
            "重根补 x 幂的规律与二阶情形 (III) 一脉相承。"
          ],
          "exampleIds": [
            "e-4-4-05",
            "e-4-4-06"
          ],
          "source": "3高阶非齐次线性微分方程 1.pdf",
          "pages": "11"
        },
        {
          "id": "c-4-5-04",
          "sectionId": "dut-4-4",
          "kind": "method",
          "title": "待定系数法 I 型：f=P_m(x)e^{λx}",
          "brief": "设 y*=Q(x)e^{λx} 代入得关于 Q 的方程 (11)；按 λ 不是根 / 单根 / 二重根，Q 分别取 Q_m、xQ_m、x²Q_m，即 y*=x^k Q_m e^{λx}。",
          "body": [
            "对象：$y''+py'+qy=P_m(x)e^{\\lambda x}$（$P_m$ 为 m 次多项式）。设特解 $y^{*}(x)=Q(x)e^{\\lambda x}$，$Q$ 为待定多项式。",
            "求导代入：$y^{*'}=e^{\\lambda x}[\\lambda Q+Q']$，$y^{*''}=e^{\\lambda x}[\\lambda^2Q+2\\lambda Q'+Q'']$，约去 $e^{\\lambda x}$ 得 $Q''+(2\\lambda+p)Q'+(\\lambda^2+p\\lambda+q)Q=P_m(x)$ (11)。",
            "(I) $\\lambda$ 不是特征方程 $r^2+pr+q=0$ 的根：$\\lambda^2+p\\lambda+q\\neq 0$，取 $Q=Q_m(x)=b_0x^m+b_1x^{m-1}+\\cdots+b_m$，特解 $y^{*}=Q_m(x)e^{\\lambda x}$；",
            "(II) $\\lambda$ 是单根：$\\lambda^2+p\\lambda+q=0$ 但 $p+2\\lambda\\neq 0$，(11) 迫使 $Q'$ 为 m 次多项式，取 $Q=xQ_m(x)$，特解 $y^{*}=xQ_m(x)e^{\\lambda x}$；",
            "(III) $\\lambda$ 是二重根：$\\lambda^2+p\\lambda+q=0$ 且 $p+2\\lambda=0$，取 $Q=x^2Q_m(x)$，特解 $y^{*}=x^2Q_m(x)e^{\\lambda x}$。",
            "综上：$y^{*}(x)=x^kQ_m(x)e^{\\lambda x}$，$k$ 按 $\\lambda$ 不是根、是单根、是二重根依次取 0,1,2。"
          ],
          "formulas": [
            "Q''+(2\\lambda+p)Q'+(\\lambda^2+p\\lambda+q)Q=P_m(x)",
            "y^{*}(x)=x^kQ_m(x)e^{\\lambda x},\\quad k=0,1,2"
          ],
          "tips": [
            "课件 p3 情形 (III) 中 $Q_m$ 的常数项印为 $b_0$，应为 $b_m$（与情形 (I)(II) 一致）。",
            "$Q_m$ 是与 $P_m$ 同次的完整多项式：即使 $P_m$ 缺项，也要设全所有系数再比较。",
            "$k$ 只看 $\\lambda$ 与特征根的关系，与 $P_m$ 的次数无关。"
          ],
          "derivation": [
            "设 $y^{*}=Q(x)e^{\\lambda x}$，求导代入并约去 $e^{\\lambda x}$：$Q''+(2\\lambda+p)Q'+(\\lambda^2+p\\lambda+q)Q=P_m(x)$ (11)；",
            "(I) $\\lambda$ 不是根：$Q=Q_m(x)$，$y^{*}=Q_m(x)e^{\\lambda x}$；",
            "(II) $\\lambda$ 是单根：$Q'$ 必为 m 次多项式，$Q=xQ_m(x)$，$y^{*}=xQ_m(x)e^{\\lambda x}$；",
            "(III) $\\lambda$ 是二重根：$Q=x^2Q_m(x)=x^2(b_0x^m+b_1x^{m-1}+\\cdots+b_{m-1}x+b_0)$（课件原文），$y^{*}=x^2Q_m(x)e^{\\lambda x}$；",
            "结论：$y^{*}(x)=x^kQ_m(x)e^{\\lambda x}$，$k=0,1,2$。"
          ],
          "exampleIds": [
            "e-4-5-04",
            "e-4-5-05"
          ],
          "source": "4高阶非齐次线性微分方程的副本.pdf",
          "pages": "1-3"
        },
        {
          "id": "c-4-5-05",
          "sectionId": "dut-4-4",
          "kind": "method",
          "title": "待定系数法 II 型：f=e^{λx}[P_l cos ωx+P_n sin ωx]",
          "brief": "用 Euler 公式把三角拆成复指数 f₁+f₂，按 I 型求复特解再取共轭相加，合并回实形式 (13)；k 按 λ+iω 是否为特征根取 0 或 1。",
          "body": [
            "对象：$y''+py'+qy=e^{\\lambda x}[P_l(x)\\cos\\omega x+P_n(x)\\sin\\omega x]$。由 Euler 公式 $\\cos\\omega x=\\dfrac{e^{i\\omega x}+e^{-i\\omega x}}{2}$，$\\sin\\omega x=\\dfrac{e^{i\\omega x}-e^{-i\\omega x}}{2i}$，",
            "右端化为 $f_1(x)+f_2(x)=P_m(x)e^{(\\lambda+i\\omega)x}+\\bar{P}_m(x)e^{(\\lambda-i\\omega)x}$，其中 $P_m=\\dfrac{P_l}{2}-\\dfrac{iP_n}{2}$，$\\bar{P}_m$ 为其共轭，$m=\\max\\{l,n\\}$。",
            "对 $f_1$ 按 I 型设 $y_1^{*}=x^kQ_m(x)e^{(\\lambda+i\\omega)x}$ (2)，$k$ 按 $\\lambda+i\\omega$ 不是特征根、是特征根依次取 0,1；",
            "因 $f_2=\\bar{f}_1$，取共轭得 $y_2^{*}=x^k\\bar{Q}_m(x)e^{(\\lambda-i\\omega)x}$ (3) 是右端为 $f_2$ 的特解；",
            "相加并用 Euler 公式合并：$y^{*}=y_1^{*}+y_2^{*}=x^ke^{\\lambda x}[(Q_m+\\bar{Q}_m)\\cos\\omega x+i(Q_m-\\bar{Q}_m)\\sin\\omega x]$。",
            "令 $Q_m^{(1)}=Q_m+\\bar{Q}_m$，$Q_m^{(2)}=i(Q_m-\\bar{Q}_m)$（均为实系数 m 次多项式），得结论 (13)：$y^{*}(x)=x^ke^{\\lambda x}[Q_m^{(1)}(x)\\cos\\omega x+Q_m^{(2)}(x)\\sin\\omega x]$，$m=\\max\\{l,n\\}$，$k$ 按 $\\lambda+i\\omega$ 不是特征根、是特征根取 0,1。"
          ],
          "formulas": [
            "y^{*}(x)=x^ke^{\\lambda x}[Q_m^{(1)}(x)\\cos\\omega x+Q_m^{(2)}(x)\\sin\\omega x]",
            "m=\\max\\{l,n\\},\\quad k=\\begin{cases}0,&\\lambda+i\\omega\\ \\text{不是特征根}\\\\1,&\\lambda+i\\omega\\ \\text{是特征根}\\end{cases}"
          ],
          "tips": [
            "课件 p2 的 Euler 公式中 $e^{-i\\omega x}$ 印为 $e^{-i\\omega w}$；p4 展开第三行第二个括号印为 $(\\cos\\omega x+i\\sin\\omega x)$，应为 $(\\cos\\omega x-i\\sin\\omega x)$，否则得不到末行。",
            "即使 $f$ 只含 cos（或只含 sin），特解也必须 cos、sin 两项都设。",
            "实系数二次方程的复根成单对出现，故这里 $k$ 只取 0 或 1。"
          ],
          "derivation": [
            "Euler 公式：$\\cos\\omega x=\\dfrac{e^{i\\omega x}+e^{-i\\omega w}}{2}$，$\\sin\\omega x=\\dfrac{e^{i\\omega x}-e^{-i\\omega x}}{2i}$（课件原文）；",
            "$f(x)=P_m(x)e^{(\\lambda+i\\omega)x}+\\bar{P}_m(x)e^{(\\lambda-i\\omega)x}=f_1(x)+f_2(x)$，$m=\\max\\{l,n\\}$；",
            "$y_1^{*}=x^kQ_m(x)e^{(\\lambda+i\\omega)x}$ (2)，$k=0,1$；",
            "$f_2=\\bar{f}_1$，共轭特解 $y_2^{*}=x^k\\bar{Q}_m(x)e^{(\\lambda-i\\omega)x}$ (3)；",
            "$y^{*}=y_1^{*}+y_2^{*}=x^ke^{\\lambda x}[Q_m(x)e^{i\\omega x}+\\bar{Q}_m(x)e^{-i\\omega x}]$；",
            "$=x^ke^{\\lambda x}[Q_m(x)(\\cos\\omega x+i\\sin\\omega x)+\\bar{Q}_m(x)(\\cos\\omega x+i\\sin\\omega x)]$（课件原文）；",
            "$=x^ke^{\\lambda x}[(Q_m+\\bar{Q}_m)\\cos\\omega x+i(Q_m-\\bar{Q}_m)\\sin\\omega x]$；",
            "令 $Q_m^{(1)}=Q_m+\\bar{Q}_m$，$Q_m^{(2)}=i(Q_m-\\bar{Q}_m)$，得 (13)。"
          ],
          "exampleIds": [
            "e-4-5-06"
          ],
          "source": "5二阶非齐次线性微分方程2.pdf",
          "pages": "2-5"
        },
        {
          "id": "c-4-5-06",
          "sectionId": "dut-4-4",
          "kind": "method",
          "title": "常数变易法：把 C₁,C₂ 变易为函数",
          "brief": "齐次通解 C₁y₁+C₂y₂ 中的常数换成函数；附加条件 C₁′y₁+C₂′y₂=0 后联立解出 C₁′,C₂′（含朗斯基行列式 W），积分即得通解。",
          "body": [
            "回顾一阶：$y'+p(x)y=q(x)$ 由 $y=Ce^{-\\int p dx}$ 变易为 $y=C(x)e^{-\\int p dx}$ 求得通解。",
            "二阶：设齐次方程通解为 $C_1y_1(x)+C_2y_2(x)$；对非齐次方程设 $y=C_1(x)y_1(x)+C_2(x)y_2(x)$ (1)，$C_1(x),C_2(x)$ 待定。",
            "求导：$y'=C_1y_1'+C_2y_2'+[C_1'y_1+C_2'y_2]$；再求导并代入方程，利用 $y_1,y_2$ 是齐次解化简。",
            "两个待定函数只须满足一个方程，故可附加一个条件：选 $C_1'(x)y_1(x)+C_2'(x)y_2(x)=0$ (4)，使 $y'$ 中不出现 $C_i'$；代入后方程化为 $C_1'y_1'+C_2'y_2'=f(x)$ (5)。",
            "联立 (4)(5) 得方程组 (6)；其系数行列式 $W(x)=\\begin{vmatrix}y_1&y_2\\\\y_1'&y_2'\\end{vmatrix}\\neq 0$（$y_1,y_2$ 线性无关），解出 $C_1'(x)=-\\dfrac{y_2(x)f(x)}{W(x)}$，$C_2'(x)=\\dfrac{y_1(x)f(x)}{W(x)}$ (7)。",
            "积分：$C_1(x)=C_1-\\int\\dfrac{y_2f}{W}dx$，$C_2(x)=C_2+\\int\\dfrac{y_1f}{W}dx$，代回 (1) 得通解 $y=C_1y_1+C_2y_2-y_1\\int\\dfrac{y_2f}{W}dx+y_2\\int\\dfrac{y_1f}{W}dx$。"
          ],
          "formulas": [
            "\\begin{cases}C_1'(x)y_1(x)+C_2'(x)y_2(x)=0\\\\C_1'(x)y_1'(x)+C_2'(x)y_2'(x)=f(x)\\end{cases}",
            "C_1'(x)=-\\frac{y_2(x)f(x)}{W(x)},\\quad C_2'(x)=\\frac{y_1(x)f(x)}{W(x)}",
            "y=C_1y_1+C_2y_2-y_1\\int\\frac{y_2(x)f(x)}{W(x)}dx+y_2\\int\\frac{y_1(x)f(x)}{W(x)}dx"
          ],
          "tips": [
            "课件 p4 的 (2)(3) 末项印为 $[C_1'y_1+C_2'y_2]'p(x)$：按求导法则应为 $(C_1'y_1+C_2'y_2)'$ 且另有一项 $C_1'y_1'+C_2'y_2'$；施加条件 (4) 后这些附加项均为零，故 (4)(5) 与结论不受影响。",
            "条件 (4) 是人为附加的约束：目的是让计算最简，不是方程本身的要求。",
            "常数变易法对任意 $f(x)$ 都适用（如 $\\sec x$），代价是要算积分；待定系数法只适用于标准型右端但无需积分。"
          ],
          "derivation": [
            "设 $y=C_1(x)y_1(x)+C_2(x)y_2(x)$ (1)；",
            "$y'=C_1y_1'+C_2y_2'+C_1'y_1+C_2'y_2$；",
            "$y''=C_1y_1''+C_2y_2''+2[C_1'y_1'+C_2'y_2']+C_1''y_1+C_2''y_2$；",
            "代入方程，含 $C_1,C_2$ 的两组括号为零（齐次解），余下项整理为 (2)(3)（课件原文末项为 $+[C_1'y_1+C_2'y_2]'p(x)$）；",
            "附加条件 (4)：$C_1'y_1+C_2'y_2=0$，则 (3) 化为 (5)：$C_1'y_1'+C_2'y_2'=f(x)$；",
            "联立 (6)，$W(x)\\neq 0$，解出 (7)；",
            "积分代回 (1)：$y=C_1y_1+C_2y_2-y_1\\int\\dfrac{y_2f}{W}dx+y_2\\int\\dfrac{y_1f}{W}dx$。"
          ],
          "exampleIds": [
            "e-4-5-07"
          ],
          "source": "7二阶非齐线性微分方程通解的解法.pdf",
          "pages": "2-6"
        },
        {
          "id": "c-4-4-05",
          "sectionId": "dut-4-4",
          "kind": "method",
          "title": "降阶法：已知一个非零解 y₁，设 y₂=u(x)y₁",
          "brief": "变系数方程已知一个解时，设第二个解为 u(x)y₁(x)，代入后 u 本身消失，得到关于 u′ 的一阶方程。",
          "body": [
            "设 $y_1(x)$ 是 (1.1) 的一个非零解，令 $y_2(x)=u(x)y_1(x)$。",
            "代入 (1.1) 并按 $u,u',u''$ 分组：$[y_1''+p y_1'+q y_1]u+[2y_1'+p y_1]u'+y_1u''=0$；第一组括号为零（$y_1$ 是解），得 $y_1u''+[2y_1'+p(x)y_1]u'=0$ (1.3)。",
            "令 $u'=v$，则 $v$ 满足一阶方程 $y_1v'+[2y_1'+p(x)y_1]v=0$ (1.4)（可分离变量）。",
            "求出 $v$ 后积分得 $u$，再得 $y_2=u y_1$；通解 $y=C_1y_1+C_2y_2$。"
          ],
          "formulas": [
            "y_1u''+[2y_1'+p(x)y_1]u'=0",
            "y_1v'+[2y_1'+p(x)y_1]v=0"
          ],
          "tips": [
            "(1.3) 中不含 $u$ 本身（只含 $u',u''$）：$y_1$ 是解把 $u$ 的系数消为零——这正是降阶成功的原因。",
            "此法对变系数方程尤其有用：常系数方程直接用特征方程更快捷。"
          ],
          "derivation": [
            "设 $y_2=u(x)y_1(x)$，求导代入 (1.1)；",
            "左端 $=[y_1''+p(x)y_1'+q(x)y_1]u+[2y_1'+p(x)y_1]u'+y_1u''$；",
            "由 $y_1$ 是解，第一组为零：$y_1u''+[2y_1'+p(x)y_1]u'=0$ (1.3)；",
            "令 $u'=v$：$y_1v'+[2y_1'+p(x)y_1]v=0$ (1.4)；",
            "解出 $v\\Rightarrow u'=v\\Rightarrow y_2=u y_1$，通解 $y=C_1y_1+C_2y_2$。"
          ],
          "exampleIds": [
            "e-4-4-01"
          ],
          "source": "2高阶非齐次线性微分方程 1.2修改.pdf",
          "pages": "2-3"
        }
      ],
      "examples": [
        {
          "id": "e-4-5-01",
          "sectionId": "dut-4-4",
          "label": "例 1",
          "problem": "求微分方程 $y''+y=x$ 的通解。",
          "solution": [
            "容易验证 $\\cos x,\\sin x$ 是齐次方程 $y''+y=0$ 的两个解，且线性无关，因此 $Y=C_1\\cos x+C_2\\sin x$ 是其通解；",
            "容易验证 $y^{*}=x$ 是 $y''+y=x$ 的一个特解；",
            "由定理 1，$y=Y+y^{*}$ 即为所求通解。"
          ],
          "answer": "$y=C_1\\cos x+C_2\\sin x+x$",
          "source": "6二阶非齐次线性微分方程 0301].pdf",
          "pages": "6"
        },
        {
          "id": "e-4-5-03",
          "sectionId": "dut-4-4",
          "label": "例 2",
          "problem": "若二阶非齐次线性微分方程的两个解为 $e^{-x}$ 和 $e^{-x}+x^2$，而对应齐次微分方程的一个解为 $x$，试写出该二阶非齐次线性微分方程的通解。",
          "solution": [
            "令 $y_1^{*}=e^{-x},\\ y_2^{*}=e^{-x}+x^2$；由定理 3，$y_1=y_2^{*}-y_1^{*}=x^2$ 是对应齐次微分方程的一个解；",
            "又 $y_2=x$ 也是对应齐次微分方程的一个解，且 $\\frac{x^2}{x}=x$ 非常数，二者线性无关；",
            "所以 $Y=C_1x^2+C_2x$ 是对应齐次微分方程的通解；",
            "由定理 1，加特解 $e^{-x}$ 即得非齐次通解。"
          ],
          "answer": "$y=C_1x^2+C_2x+e^{-x}$",
          "source": "6二阶非齐次线性微分方程 0301].pdf",
          "pages": "11"
        },
        {
          "id": "e-4-4-02",
          "sectionId": "dut-4-4",
          "label": "例 3",
          "problem": "求方程 $y''+y'-6y=0$ 的通解。",
          "solution": [
            "特征方程为 $\\lambda^2+\\lambda-6=0$；",
            "相应的特征根为 $\\lambda_1=-3,\\ \\lambda_2=2$；",
            "由互异实根情形写出通解。"
          ],
          "answer": "$y=C_1e^{-3x}+C_2e^{2x}$",
          "source": "3高阶非齐次线性微分方程 1.pdf",
          "pages": "7"
        },
        {
          "id": "e-4-4-03",
          "sectionId": "dut-4-4",
          "label": "例 4",
          "problem": "求方程 $y''-4y'+13y=0$ 的通解。",
          "solution": [
            "特征方程为 $\\lambda^2-4\\lambda+13=0$；",
            "相应的特征根为 $\\lambda_1=2+3i,\\ \\lambda_2=2-3i$，即 $\\alpha=2,\\ \\beta=3$；",
            "由共轭复根情形写出通解。"
          ],
          "answer": "$y=e^{2x}(C_1\\cos 3x+C_2\\sin 3x)$",
          "source": "3高阶非齐次线性微分方程 1.pdf",
          "pages": "8"
        },
        {
          "id": "e-4-4-04",
          "sectionId": "dut-4-4",
          "label": "例 5",
          "problem": "求方程 $y''+2y'+y=0$ 满足 $y|_{x=0}=4,\\ y'|_{x=0}=-2$ 的特解。",
          "solution": [
            "特征方程为 $\\lambda^2+2\\lambda+1=0$，特征根 $\\lambda_1=\\lambda_2=-1$（二重），通解 $y=e^{-x}(C_1+C_2x)$；",
            "由 $y|_{x=0}=C_1=4$；",
            "$y'=(e^{-x}(C_1+C_2x))'=(C_2-(C_1+C_2x))e^{-x}=(C_2-4-C_2x)e^{-x}$；",
            "由 $y'|_{x=0}=C_2-4=-2$，得 $C_2=2$。"
          ],
          "answer": "$y=e^{-x}(4+2x)$",
          "source": "3高阶非齐次线性微分方程 1.pdf",
          "pages": "9"
        },
        {
          "id": "e-4-4-05",
          "sectionId": "dut-4-4",
          "label": "例 6",
          "problem": "求方程 $y^{(5)}+2y'''+y'=0$ 的通解。",
          "solution": [
            "特征方程为 $\\lambda^5+2\\lambda^3+\\lambda=0$，分解得 $\\lambda(\\lambda^2+1)^2=0$；",
            "特征根为 $\\lambda_1=0$，$\\lambda_{2,3}=i$，$\\lambda_{4,5}=-i$：$\\pm i$ 是二重共轭复根（$k=2$），$\\alpha=0,\\ \\beta=1$；",
            "单根 0 对应常数项 $C_1$；二重复根对对应 $(C_2+C_3x)\\cos x+(D_2+D_3x)\\sin x$。"
          ],
          "answer": "$y=C_1+(C_2+C_3x)\\cos x+(D_2+D_3x)\\sin x$",
          "editorNote": "课件题面把 $2y'''$ 印为 $2y''$；按解析中的特征方程 $\\lambda^5+2\\lambda^3+\\lambda=\\lambda(\\lambda^2+1)^2$，题面已订正为 $y^{(5)}+2y'''+y'=0$。",
          "source": "3高阶非齐次线性微分方程 1.pdf",
          "pages": "12"
        },
        {
          "id": "e-4-4-06",
          "sectionId": "dut-4-4",
          "label": "例 7",
          "problem": "求初值问题 $9y'''-3y''-5y'-y=0$，$y(0)=1,\\ y'(0)=y''(0)=0$ 的特解。",
          "solution": [
            "特征方程为 $9\\lambda^3-3\\lambda^3-5\\lambda-1=0$（课件原文）；",
            "分解：$(\\lambda-1)(9\\lambda^2+6\\lambda+1)=(\\lambda-1)(3\\lambda+1)^2=0$；",
            "特征根 $\\lambda_1=1$，$\\lambda_{2,3}=-\\dfrac{1}{3}$（二重，$k=2$），通解 $y=C_1e^x+e^{-\\frac{1}{3}x}(C_2+C_3x)$；",
            "代入 $y(0)=1$：$C_1+C_2=1$；",
            "代入 $y'(0)=0$：$C_1-\\dfrac{1}{3}C_2+C_3=0$；",
            "代入 $y''(0)=0$：$C_1+\\dfrac{1}{9}C_2-\\dfrac{2}{3}C_3=0$；",
            "联立解得 $C_1=\\dfrac{1}{16},\\ C_2=\\dfrac{15}{16},\\ C_3=\\dfrac{1}{4}$（课件把 $C_3$ 误印为 $C_1$）。",
            "【原文勘误】课件末行把特解印为 $y=\\dfrac{1}{16}e^x+e^{-\\frac{1}{3}x}\\left(\\dfrac{5}{16}+\\dfrac{1}{4}x\\right)$：代入 $x=0$ 得 $\\dfrac{1}{16}+\\dfrac{5}{16}=\\dfrac{3}{8}\\ne 1$，与初值 $y(0)=1$ 矛盾；正确特解为 $y=\\dfrac{1}{16}e^x+e^{-\\frac{x}{3}}\\left(\\dfrac{15}{16}+\\dfrac{x}{4}\\right)$，验算 $y(0)=\\dfrac{1}{16}+\\dfrac{15}{16}=1$。"
          ],
          "answer": "$y=\\dfrac{1}{16}e^x+e^{-\\frac{x}{3}}\\left(\\dfrac{15}{16}+\\dfrac{x}{4}\\right)$",
          "editorNote": "课件有三处笔误：① 特征方程第二项印为 $3\\lambda^3$，按原方程与因式分解应为 $3\\lambda^2$；② 解出的第三个常数印为 $C_1=\\frac{1}{4}$，应为 $C_3=\\frac{1}{4}$；③ 末行特解中印为 $\\frac{5}{16}$，与 $C_2=\\frac{15}{16}$ 及初值 $y(0)=1$（$\\frac{1}{16}+\\frac{15}{16}=1$）矛盾，应为 $\\frac{15}{16}$。正确特解为 $y=\\frac{1}{16}e^x+e^{-\\frac{x}{3}}\\left(\\frac{15}{16}+\\frac{x}{4}\\right)$。",
          "source": "3高阶非齐次线性微分方程 1.pdf",
          "pages": "13-14"
        },
        {
          "id": "e-4-5-02",
          "sectionId": "dut-4-4",
          "label": "例 8",
          "problem": "求微分方程 $y''+y=x+\\cos x$ 的通解。",
          "solution": [
            "（1）齐次方程 $y''+y=0$：特征方程 $r^2+1=0$，特征根 $r_{1,2}=\\pm i$，通解 $C_1\\cos x+C_2\\sin x$；",
            "（2）拆分 $f_1(x)=x$，$f_2(x)=\\cos x$，分别求特解 $y_1^{*},y_2^{*}$，则 $y^{*}=y_1^{*}+y_2^{*}$；",
            "$f_1=x=e^{0x}x$：$\\lambda=0,m=1$，0 不是特征根，设 $y_1^{*}=ax+b$；$y_1^{*'}=a,\\ y_1^{*''}=0$，代入 $y''+y=x$ 得 $a=1,b=0$，即 $y_1^{*}=x$；",
            "$f_2=\\cos x$：$\\lambda=0,\\omega=1,m=0$；$\\lambda+i\\omega=i$ 是特征根，$k=1$，设 $y_2^{*}=x(a\\cos x+b\\sin x)$；",
            "$y_2^{*''}=2(b\\cos x-a\\sin x)-x(a\\cos x+b\\sin x)$，故 $y_2^{*''}+y_2^{*}=2(b\\cos x-a\\sin x)=\\cos x$，得 $a=0,\\ b=\\dfrac{1}{2}$，即 $y_2^{*}=\\dfrac{1}{2}x\\sin x$；",
            "叠加：$y^{*}=y_1^{*}+y_2^{*}=x+\\dfrac{1}{2}x\\sin x$，再加齐次通解。"
          ],
          "answer": "$y=C_1\\cos x+C_2\\sin x+x+\\dfrac{1}{2}x\\sin x$",
          "source": "5二阶非齐次线性微分方程2.pdf",
          "pages": "7-8"
        },
        {
          "id": "e-4-5-04",
          "sectionId": "dut-4-4",
          "label": "例 9",
          "problem": "求方程 $2y''+y'+5y=x^2+3x+2$ 的一个特解。",
          "solution": [
            "$f(x)=x^2+3x+2=e^{0x}(x^2+3x+2)$：$\\lambda=0$，$P_m(x)=x^2+3x+2$，$m=2$；",
            "齐次方程 $2y''+y'+5y=0$ 的特征方程 $2r^2+r+5=0$，显然 $\\lambda=0$ 不是特征根，$k=0$；",
            "设 $y^{*}=ax^2+bx+c$，则 $y^{*'}=2ax+b$，$y^{*''}=2a$；",
            "代入得 $5ax^2+(2a+5b)x+(4a+b+5c)=x^2+3x+2$；",
            "比较系数：$5a=1,\\ 2a+5b=3,\\ 4a+b+5c=2$，解得 $a=\\dfrac{1}{5},\\ b=\\dfrac{13}{25},\\ c=\\dfrac{17}{125}$。"
          ],
          "answer": "$y^{*}=\\dfrac{1}{5}x^2+\\dfrac{13}{25}x+\\dfrac{17}{125}$",
          "source": "4高阶非齐次线性微分方程的副本.pdf",
          "pages": "4"
        },
        {
          "id": "e-4-5-05",
          "sectionId": "dut-4-4",
          "label": "例 10",
          "problem": "求方程 $y''-3y'+2y=xe^x$ 的通解。",
          "solution": [
            "相应齐次方程 $y''-3y'+2y=0$ 的特征方程 $r^2-3r+2=0$，特征根 $r=1,2$，齐次通解 $Y=C_1e^x+C_2e^{2x}$；",
            "$\\lambda=1$ 是特征方程的单根，故 $k=1$；$P_m(x)=x$，$m=1$；设特解 $y^{*}=x(ax+b)e^x$；",
            "代入方程得 $-2ax+2a-b=x$，即 $-2a=1,\\ 2a-b=0$，解得 $a=-\\dfrac{1}{2},\\ b=-1$；",
            "特解 $y^{*}=-\\left(\\dfrac{x^2}{2}+x\\right)e^x$；通解 $y=Y+y^{*}$。"
          ],
          "answer": "$y=C_1e^x+C_2e^{2x}-\\left(\\dfrac{x^2}{2}+x\\right)e^x$",
          "source": "4高阶非齐次线性微分方程的副本.pdf",
          "pages": "5"
        },
        {
          "id": "e-4-5-06",
          "sectionId": "dut-4-4",
          "label": "例 11",
          "problem": "方程 $y''-2y'+2y=e^x(x\\cos x+2\\sin x)$ 具有什么样形式的特解？",
          "solution": [
            "$f(x)=e^{\\lambda x}(P_l^{(1)}(x)\\cos\\omega x+P_n^{(2)}(x)\\sin\\omega x)$：$\\lambda=1,\\ \\omega=1$，$P_l^{(1)}(x)=x,\\ P_n^{(2)}(x)=2$，故 $l=1,n=0,m=\\max\\{l,n\\}=1$，$\\lambda+i\\omega=1+i$；",
            "齐次方程 $y''-2y'+2y=0$ 的特征方程 $r^2-2r+2=0$，特征根 $r_{1,2}=1\\pm i$；",
            "$\\lambda+i\\omega=1+i$ 是特征根，故 $k=1$；",
            "按 (13) 写出特解形式。"
          ],
          "answer": "$y^{*}=xe^x(Q_1^{(1)}(x)\\cos x+Q_1^{(2)}(x)\\sin x)$，其中 $Q_1^{(1)},Q_1^{(2)}$ 为待定一次多项式",
          "source": "5二阶非齐次线性微分方程2.pdf",
          "pages": "6"
        },
        {
          "id": "e-4-5-07",
          "sectionId": "dut-4-4",
          "label": "例 12",
          "problem": "求非齐次线性微分方程 $y''+y=\\sec x$ 的通解。",
          "solution": [
            "对应齐次方程 $y''+y=0$：特征方程 $\\lambda^2+1=0$，特征根 $\\lambda_{1,2}=\\pm i$，齐次通解 $Y=C_1\\cos x+C_2\\sin x$；",
            "设通解为 $y=C_1(x)\\cos x+C_2(x)\\sin x$；这里 $y_1=\\cos x,\\ y_2=\\sin x,\\ f=\\sec x$，$W(x)=\\begin{vmatrix}\\cos x&\\sin x\\\\-\\sin x&\\cos x\\end{vmatrix}=1$；",
            "$C_1'(x)=-\\dfrac{y_2f}{W}=-\\sin x\\sec x=-\\tan x$，积分得 $C_1(x)=\\ln|\\cos x|+C_1$；",
            "$C_2'(x)=\\dfrac{y_1f}{W}=\\cos x\\sec x=1$，积分得 $C_2(x)=x+C_2$；",
            "代回即得通解。"
          ],
          "answer": "$y=C_1\\cos x+C_2\\sin x+\\cos x\\ln|\\cos x|+x\\sin x$",
          "source": "7二阶非齐线性微分方程通解的解法.pdf",
          "pages": "7-8"
        },
        {
          "id": "e-4-4-01",
          "sectionId": "dut-4-4",
          "label": "例 13",
          "problem": "已知 $y_1(x)=e^x$ 是齐次线性微分方程 $(2x-1)y''-(2x+1)y'+2y=0$ (1.5) 的一个解，求此方程的通解。",
          "solution": [
            "设 $y_2(x)=u(x)e^x$，则 $y_2'=(u'+u)e^x$，$y_2''=(u''+2u'+u)e^x$；",
            "代入 (1.5) 整理得 $(2x-1)u''+(2x-3)u'=0$；令 $u'=v$，则 $(2x-1)v'+(2x-3)v=0$；",
            "分离变量：$\\dfrac{dv}{v}=-\\dfrac{2x-3}{2x-1}dx$，积分得 $\\ln|v|=-x+\\ln|2x-1|+C_0$（$C_0$ 是任意常数）；",
            "故 $|v|=e^{C_0}|2x-1|e^{-x}$，即 $v=C(2x-1)e^{-x}$；",
            "再由 $u'=v$ 分部积分：$u=-C\\int(2x-1)de^{-x}=-C(2x-1)e^{-x}+C\\int e^{-x}d(2x-1)=-C(2x-1)e^{-x}-2Ce^{-x}+C_2=C_1(2x+1)e^{-x}+C_2$（$C_1=-C$）；",
            "所以 $y_2(x)=u(x)e^x=C_1(2x+1)+C_2e^x$，于是方程的通解为 $y=C_1(2x+1)+C_2e^x$。",
            "【原文勘误】课件末行把通解印为 $y=C_1(2x+1)e^{-x}+C_2e^x$，比上一行多乘了 $e^{-x}$；验算 $y=2x+1$：$y'=2,\\ y''=0$，代入 $(2x-1)\\cdot 0-(2x+1)\\cdot 2+2(2x+1)=0$ 成立。"
          ],
          "answer": "$y=C_1(2x+1)+C_2e^x$（等价地 $y=C_1e^x+C_2(2x+1)$）",
          "editorNote": "课件末行通解印为 $y=C_1(2x+1)e^{-x}+C_2e^x$，与上一行 $y_2=u e^x=C_1(2x+1)+C_2e^x$ 自相矛盾：$e^{-x}$ 为衍印。验证 $y=2x+1$：$y'=2,\\ y''=0$，代入 $(2x-1)\\cdot 0-(2x+1)\\cdot 2+2(2x+1)=0$ 成立，故正确通解为 $y=C_1(2x+1)+C_2e^x$。",
          "source": "2高阶非齐次线性微分方程 1.2修改.pdf",
          "pages": "4-5"
        }
      ]
    },
    linearSystems,
    numericalEquations
  ]
}
