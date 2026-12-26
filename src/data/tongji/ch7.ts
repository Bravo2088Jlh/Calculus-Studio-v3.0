import type { CourseChapter } from '../types'

export const ch7: CourseChapter = {
  "id": "tj-ch7",
  "number": 7,
  "title": "微分方程",
  "subtitle": "含未知函数导数的方程：从可分离变量到常系数线性方程",
  "sections": [
    {
      "id": "tj-7-1",
      "chapterId": "tj-ch7",
      "number": "7.1",
      "title": "微分方程的基本概念",
      "intro": "微分方程的阶、解、通解、特解、初始条件与初值问题。",
      "sources": [
        "D7_1基本概念.ppt"
      ],
      "cards": [
        {
          "id": "tc-7-1-01",
          "sectionId": "tj-7-1",
          "kind": "definition",
          "title": "微分方程的基本概念",
          "brief": "含未知函数及其导数的方程称微分方程；最高阶导数的阶数称方程的阶；含独立任意常数个数等于阶数的解称通解。",
          "body": [
            "微分方程：表示未知函数、未知函数的导数与自变量之间关系的方程。未知函数是一元函数的称常微分方程。方程中出现的最高阶导数的阶数称为方程的阶。",
            "解：代入方程使之成为恒等式的函数。通解：含独立任意常数且个数等于方程阶数的解；特解：不含任意常数的解。",
            "初始条件：确定通解中任意常数的条件（如 $y(x_0)=y_0$，$y'(x_0)=y_0'$）。求满足初始条件的特解称初值问题（柯西问题）。"
          ],
          "formulas": [
            "n\\text{ 阶方程的通解含 }n\\text{ 个独立任意常数}"
          ],
          "exampleIds": [
            "te-7-1-01"
          ],
          "source": "D7_1基本概念.ppt",
          "pages": "第 1–12 页",
          "tips": [
            "通解含独立任意常数且个数等于阶数。标准 $n$ 阶线性方程在最高阶系数非零、归一化后的系数与非齐次项连续的区间内，以同一点的 $n$ 个标准初值唯一确定特解；一般非线性方程解的适定性需另行讨论。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-7-1-01",
          "sectionId": "tj-7-1",
          "label": "例 1",
          "problem": "验证 $y=C_1\\sin x+C_2\\cos x$ 是方程 $y''+y=0$ 的通解，并求满足 $y(0)=1$、$y'(0)=0$ 的特解。",
          "solution": [
            "$y'=C_1\\cos x-C_2\\sin x$，$y''=-C_1\\sin x-C_2\\cos x=-y$，故 $y''+y=0$，是解；含两个独立任意常数，等于阶数 2，故为通解。",
            "由 $y(0)=C_2=1$；$y'(0)=C_1=0$。",
            "特解为 $y=\\cos x$。"
          ],
          "answer": "特解 $y=\\cos x$。",
          "source": "D7_1基本概念.ppt",
          "pages": "第 8–11 页"
        }
      ]
    },
    {
      "id": "tj-7-2",
      "chapterId": "tj-ch7",
      "number": "7.2",
      "title": "可分离变量的微分方程",
      "intro": "可分离变量方程 $\\frac{dy}{dx}=f(x)g(y)$ 的分离变量解法。",
      "sources": [
        "D7_2可分离.ppt"
      ],
      "cards": [
        {
          "id": "tc-7-2-01",
          "sectionId": "tj-7-2",
          "kind": "method",
          "title": "分离变量法",
          "brief": "把方程化为 $g(y)\\,dy=f(x)\\,dx$，两边积分即得通解。",
          "body": [
            "形如 $\\frac{dy}{dx}=f(x)g(y)$ 的方程称可分离变量方程。",
            "解法：分离变量 $\\frac{dy}{g(y)}=f(x)\\,dx$（$g(y)\\neq 0$），两边积分 $\\int\\frac{dy}{g(y)}=\\int f(x)\\,dx+C$。",
            "注意检查 $g(y)=0$ 对应的常数解是否被分离过程遗漏。"
          ],
          "formulas": [
            "\\frac{dy}{dx}=f(x)g(y)\\ \\Rightarrow\\ \\int\\frac{dy}{g(y)}=\\int f(x)\\,dx+C"
          ],
          "exampleIds": [
            "te-7-2-01"
          ],
          "source": "D7_2可分离.ppt",
          "pages": "第 1–10 页",
          "tips": [
            "能写成 $g(y)\\mathrm{d}y=h(x)\\mathrm{d}x$ 才用分离变量；$\\frac{\\mathrm{d}y}{\\mathrm{d}x}=\\frac{x+y}{x-y}$ 是齐次方程而非可分离变量。"
          ],
          "figure": {
            "src": "/figures/separable.svg",
            "caption": "分离变量法：$\\frac{dy}{dx}=g(x)h(y)$ 化为 $\\frac{dy}{h(y)}=g(x)\\,dx$ 两边积分；方向场展示解曲线走势。"
          }
        }
      ],
      "examples": [
        {
          "id": "te-7-2-01",
          "sectionId": "tj-7-2",
          "label": "例 1",
          "problem": "求方程 $\\frac{dy}{dx}=2xy$ 的通解。",
          "solution": [
            "分离变量：$\\frac{dy}{y}=2x\\,dx$（$y\\neq 0$）。",
            "两边积分：$\\ln|y|=x^2+C_1$。",
            "取指数得 $y=Ce^{x^2}$（$C$ 为任意常数，含 $y=0$）。"
          ],
          "answer": "$y=Ce^{x^2}$。",
          "source": "D7_2可分离.ppt",
          "pages": "第 4–7 页"
        }
      ]
    },
    {
      "id": "tj-7-3",
      "chapterId": "tj-ch7",
      "number": "7.3",
      "title": "齐次方程",
      "intro": "齐次方程 $\\frac{dy}{dx}=\\varphi(\\frac{y}{x})$ 的代换解法、可化为齐次的方程。",
      "sources": [
        "D7_3齐次方程.ppt"
      ],
      "cards": [
        {
          "id": "tc-7-3-01",
          "sectionId": "tj-7-3",
          "kind": "method",
          "title": "齐次方程的代换解法",
          "brief": "令 $u=\\frac{y}{x}$，则 $y=ux$、$y'=u+xu'$，化为可分离变量方程。",
          "body": [
            "形如 $\\frac{dy}{dx}=\\varphi\\left(\\frac{y}{x}\\right)$ 的方程称齐次方程。",
            "令 $u=\\frac{y}{x}$，即 $y=ux$，则 $\\frac{dy}{dx}=u+x\\frac{du}{dx}$，代入得 $u+x\\frac{du}{dx}=\\varphi(u)$，即 $\\frac{du}{\\varphi(u)-u}=\\frac{dx}{x}$，可分离变量。",
            "求出 $u$ 后回代 $u=\\frac{y}{x}$ 得通解。"
          ],
          "formulas": [
            "u=\\frac{y}{x},\\quad \\frac{dy}{dx}=u+x\\frac{du}{dx}"
          ],
          "exampleIds": [
            "te-7-3-01"
          ],
          "source": "D7_3齐次方程.ppt",
          "pages": "第 1–10 页",
          "tips": [
            "齐次方程 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=\\varphi(\\frac{y}{x})$ 令 $u=\\frac{y}{x}$，则 $y'=u+xu'$，化为可分离变量方程。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-7-3-01",
          "sectionId": "tj-7-3",
          "label": "例 1",
          "problem": "求方程 $\\frac{dy}{dx}=\\frac{y}{x}+1$ 的通解。",
          "solution": [
            "令 $u=\\frac{y}{x}$，则 $y'=u+xu'$，方程化为 $u+xu'=u+1$，即 $xu'=1$。",
            "分离变量 $du=\\frac{dx}{x}$，积分得 $u=\\ln|x|+C$。",
            "回代得 $y=x(\\ln|x|+C)$。"
          ],
          "answer": "$y=x(\\ln|x|+C)$。",
          "source": "D7_3齐次方程.ppt",
          "pages": "第 5–8 页"
        }
      ]
    },
    {
      "id": "tj-7-4",
      "chapterId": "tj-ch7",
      "number": "7.4",
      "title": "一阶线性微分方程",
      "intro": "一阶线性方程 $y'+P(x)y=Q(x)$ 的通解公式（常数变易法）、伯努利方程。",
      "sources": [
        "D7_4一阶线性.ppt"
      ],
      "cards": [
        {
          "id": "tc-7-4-01",
          "sectionId": "tj-7-4",
          "kind": "formula",
          "title": "一阶线性方程的通解公式",
          "brief": "$y'+P(x)y=Q(x)$ 的通解 $y=e^{-\\int P\\,dx}\\left(\\int Q\\,e^{\\int P\\,dx}\\,dx+C\\right)$。",
          "body": [
            "一阶线性方程标准形：$\\frac{dy}{dx}+P(x)y=Q(x)$。$Q\\equiv 0$ 为齐次，否则为非齐次。",
            "通解公式（常数变易法导出）：$y=e^{-\\int P(x)\\,dx}\\left[\\int Q(x)e^{\\int P(x)\\,dx}\\,dx+C\\right]$。",
            "结构：非齐次通解 = 对应齐次通解 + 非齐次一个特解。伯努利方程 $y'+Py=Qy^n$ 令 $z=y^{1-n}$ 可化为线性。"
          ],
          "formulas": [
            "y=e^{-\\int P(x)\\,dx}\\left[\\int Q(x)e^{\\int P(x)\\,dx}\\,dx+C\\right]"
          ],
          "exampleIds": [
            "te-7-4-01"
          ],
          "source": "D7_4一阶线性.ppt",
          "pages": "第 1–14 页",
          "tips": [
            "通解公式 $y=e^{-\\int P\\mathrm{d}x}\\left[\\int Qe^{\\int P\\mathrm{d}x}\\mathrm{d}x+C\\right]$ 须牢记；伯努利方程令 $z=y^{1-n}$ 化为一阶线性。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-7-4-01",
          "sectionId": "tj-7-4",
          "label": "例 1",
          "problem": "求方程 $y'+y=e^{-x}$ 的通解。",
          "solution": [
            "$P(x)=1$，$Q(x)=e^{-x}$，$\\int P\\,dx=x$。",
            "代入公式：$y=e^{-x}\\left[\\int e^{-x}\\cdot e^{x}\\,dx+C\\right]=e^{-x}\\left[\\int 1\\,dx+C\\right]$。",
            "$=e^{-x}(x+C)$。"
          ],
          "answer": "$y=e^{-x}(x+C)$。",
          "source": "D7_4一阶线性.ppt",
          "pages": "第 8–11 页"
        }
      ]
    },
    {
      "id": "tj-7-5",
      "chapterId": "tj-ch7",
      "number": "7.5",
      "title": "可降阶的高阶微分方程",
      "intro": "$y^{(n)}=f(x)$ 型、$y''=f(x,y')$ 型（不显含 $y$）、$y''=f(y,y')$ 型（不显含 $x$）的降阶解法。",
      "sources": [
        "D7_5降阶.ppt"
      ],
      "cards": [
        {
          "id": "tc-7-5-01",
          "sectionId": "tj-7-5",
          "kind": "method",
          "title": "三类可降阶方程",
          "brief": "缺 $y$ 令 $p=y'$ 化为一阶；缺 $x$ 令 $p=y'$、$y''=p\\frac{dp}{dy}$；$y^{(n)}=f(x)$ 逐次积分。",
          "body": [
            "$y^{(n)}=f(x)$ 型：连续积分 $n$ 次即得通解。",
            "$y''=f(x,y')$ 型（不显含 $y$）：令 $p=y'$，则 $y''=p'$，化为一阶方程 $p'=f(x,p)$。",
            "$y''=f(y,y')$ 型（不显含 $x$）：令 $p=y'$，则 $y''=p\\frac{dp}{dy}$，化为以 $y$ 为自变量的一阶方程 $p\\frac{dp}{dy}=f(y,p)$。"
          ],
          "formulas": [
            "y''=f(y,y'):\\ \\text{令 }p=y',\\quad y''=p\\frac{dp}{dy}"
          ],
          "exampleIds": [
            "te-7-5-01"
          ],
          "source": "D7_5降阶.ppt",
          "pages": "第 1–14 页",
          "tips": [
            "$y''=f(x,y')$ 令 $p=y'$（不显含 $y$）；$y''=f(y,y')$ 令 $p=y'$ 则 $y''=p\\frac{\\mathrm{d}p}{\\mathrm{d}y}$（不显含 $x$）。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-7-5-01",
          "sectionId": "tj-7-5",
          "label": "例 1",
          "problem": "求方程 $y''=1+y'^2$ 的通解。",
          "solution": [
            "不显含 $y$，令 $p=y'$，则 $p'=1+p^2$。",
            "分离变量 $\\frac{dp}{1+p^2}=dx$，积分得 $\\arctan p=x+C_1$，即 $p=\\tan(x+C_1)$。",
            "再积分 $y=\\int\\tan(x+C_1)\\,dx=-\\ln|\\cos(x+C_1)|+C_2$。"
          ],
          "answer": "$y=-\\ln|\\cos(x+C_1)|+C_2$。",
          "source": "D7_5降阶.ppt",
          "pages": "第 6–9 页"
        }
      ]
    },
    {
      "id": "tj-7-6",
      "chapterId": "tj-ch7",
      "number": "7.6",
      "title": "高阶线性微分方程",
      "intro": "二阶线性方程解的结构、线性相关与无关、齐次通解与非齐次通解的叠加原理。",
      "sources": [
        "D7_6高阶线性.ppt"
      ],
      "cards": [
        {
          "id": "tc-7-6-01",
          "sectionId": "tj-7-6",
          "kind": "theorem",
          "title": "线性微分方程解的结构",
          "brief": "齐次方程两个线性无关解的线性组合是通解；非齐次通解 = 齐次通解 + 非齐次特解。",
          "body": [
            "二阶齐次线性方程 $y''+P(x)y'+Q(x)y=0$：若 $y_1,y_2$ 是两个线性无关解，则通解 $y=C_1y_1+C_2y_2$。",
            "线性无关：$\\frac{y_1}{y_2}$ 不恒为常数。叠加原理：齐次解的线性组合仍是齐次解。",
            "非齐次 $y''+Py'+Qy=f(x)$：通解 = 对应齐次通解 + 非齐次一个特解。若 $f=f_1+f_2$，特解可分别求再相加。"
          ],
          "formulas": [
            "y_{\\text{非齐次通解}}=C_1y_1+C_2y_2+y^*"
          ],
          "source": "D7_6高阶线性.ppt",
          "pages": "第 1–14 页",
          "tips": [
            "非齐次通解 = 对应齐次通解 + 一个非齐次特解；任意两个齐次解的常系数线性组合仍是解（如 $e^x$ 与 $2e^x$ 的和 $3e^x$ 仍是 $y''-y=0$ 的解），在系数连续的区间上两个线性无关解构成基础解系、给出通解。"
          ],
          "exampleIds": [
            "ex-tj-7-6-1"
          ]
        }
      ],
      "examples": [
        {
          "id": "ex-tj-7-6-1",
          "sectionId": "tj-7-6",
          "label": "例 1",
          "problem": "已知 $y_1=e^x$、$y_2=e^{-x}$ 是 $y''-y=0$ 的两个解，写出其通解；并求 $y''-y=x$ 的通解。",
          "solution": [
            "$\\frac{y_1}{y_2}=e^{2x}$ 不恒为常数，故 $y_1,y_2$ 线性无关，齐次通解 $Y=C_1e^x+C_2e^{-x}$。",
            "观察得非齐次特解 $y^*=-x$（因 $(-x)''-(-x)=x$）。非齐次通解 = 齐次通解 + 特解。"
          ],
          "answer": "$y=C_1e^x+C_2e^{-x}-x$。",
          "source": "D7_6高阶线性.ppt"
        }
      ]
    },
    {
      "id": "tj-7-7",
      "chapterId": "tj-ch7",
      "number": "7.7",
      "title": "常系数齐次线性微分方程",
      "intro": "特征方程法：由特征根（实根、重根、共轭复根）写出二阶及高阶常系数齐次方程的通解。",
      "sources": [
        "D7_7常系数齐次.ppt"
      ],
      "cards": [
        {
          "id": "tc-7-7-01",
          "sectionId": "tj-7-7",
          "kind": "method",
          "title": "特征方程法",
          "brief": "$y''+py'+qy=0$ 的特征方程 $r^2+pr+q=0$：两异实根、重根、共轭复根对应三种通解形式。",
          "body": [
            "特征方程：把 $y=e^{rx}$ 代入 $y''+py'+qy=0$ 得 $r^2+pr+q=0$。",
            "两不等实根 $r_1,r_2$：$y=C_1e^{r_1x}+C_2e^{r_2x}$；重根 $r$：$y=(C_1+C_2x)e^{rx}$；共轭复根 $\\alpha\\pm i\\beta$：$y=e^{\\alpha x}(C_1\\cos\\beta x+C_2\\sin\\beta x)$。",
            "高阶常系数齐次方程同理：每个 $k$ 重实根贡献 $e^{rx}$ 乘 $k-1$ 次多项式，每对 $k$ 重复根贡献相应三角多项式。"
          ],
          "formulas": [
            "r^2+pr+q=0;\\quad \\alpha\\pm i\\beta:\\ y=e^{\\alpha x}(C_1\\cos\\beta x+C_2\\sin\\beta x)"
          ],
          "exampleIds": [
            "te-7-7-01"
          ],
          "source": "D7_7常系数齐次.ppt",
          "pages": "第 1–14 页",
          "tips": [
            "先判特征根类型再套公式：不等实根、二重实根 $(C_1+C_2x)e^{rx}$、共轭复根 $e^{\\alpha x}(C_1\\cos\\beta x+C_2\\sin\\beta x)$。"
          ],
          "figure": {
            "src": "/figures/roots.svg",
            "caption": "二阶常系数齐次方程按特征根分类：两不等实根、重根、共轭复根，对应三种通解形态。"
          }
        }
      ],
      "examples": [
        {
          "id": "te-7-7-01",
          "sectionId": "tj-7-7",
          "label": "例 1",
          "problem": "求方程 $y''-2y'-3y=0$ 的通解。",
          "solution": [
            "特征方程 $r^2-2r-3=0$，即 $(r-3)(r+1)=0$。",
            "特征根 $r_1=3$，$r_2=-1$（两不等实根）。",
            "通解 $y=C_1e^{3x}+C_2e^{-x}$。"
          ],
          "answer": "$y=C_1e^{3x}+C_2e^{-x}$。",
          "source": "D7_7常系数齐次.ppt",
          "pages": "第 6–9 页"
        }
      ]
    },
    {
      "id": "tj-7-8",
      "chapterId": "tj-ch7",
      "number": "7.8",
      "title": "常系数非齐次线性微分方程",
      "intro": "待定系数法求特解：$f(x)=e^{\\lambda x}P_m(x)$ 型与 $f(x)=e^{\\lambda x}(P\\cos\\omega x+Q\\sin\\omega x)$ 型。",
      "sources": [
        "D7_8常系数非齐次.ppt"
      ],
      "cards": [
        {
          "id": "tc-7-8-01",
          "sectionId": "tj-7-8",
          "kind": "method",
          "title": "待定系数法求特解",
          "brief": "按右端形式设特解，若 $\\lambda$ 是特征根则乘 $x^k$（$k$ 为重数），代入定系数。",
          "body": [
            "$f(x)=e^{\\lambda x}P_m(x)$ 型：设特解 $y^*=x^k e^{\\lambda x}Q_m(x)$，$Q_m$ 为待定 $m$ 次多项式，$k$ 为 $\\lambda$ 作为特征根的重数（不是根取 0，单根取 1，重根取 2）。",
            "$f(x)=e^{\\lambda x}[P_l\\cos\\omega x+P_n\\sin\\omega x]$ 型：设 $y^*=x^k e^{\\lambda x}[R_m\\cos\\omega x+S_m\\sin\\omega x]$，$m=\\max(l,n)$，$k$ 看 $\\lambda+i\\omega$ 是否为特征根。",
            "求出特解后加上对应齐次通解即得非齐次通解。"
          ],
          "formulas": [
            "y^*=x^k e^{\\lambda x}Q_m(x),\\quad k=\\lambda\\text{ 作为特征根的重数}"
          ],
          "exampleIds": [
            "te-7-8-01"
          ],
          "source": "D7_8常系数非齐次.ppt",
          "pages": "第 1–16 页",
          "tips": [
            "共振：非齐次项的 $\\lambda$ 与特征根重合时，原试探形式无法匹配右端，应乘 $x^k$（$k$ 为重数）后重新代入（如 $y'-y=e^x$ 试 $Ae^x$ 无效，$xe^x$ 却是特解）；非齐次项为多项之和可分别求特解再叠加。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-7-8-01",
          "sectionId": "tj-7-8",
          "label": "例 1",
          "problem": "求方程 $y''-2y'-3y=e^{3x}$ 的通解。",
          "solution": [
            "对应齐次特征根 $r=3,-1$，齐次通解 $C_1e^{3x}+C_2e^{-x}$。",
            "右端 $\\lambda=3$ 是单特征根，设特解 $y^*=Axe^{3x}$。代入：$y^{*\\prime}=A(1+3x)e^{3x}$，$y^{*\\prime\\prime}=A(6+9x)e^{3x}$。",
            "$y^{*\\prime\\prime}-2y^{*\\prime}-3y^*=A(6+9x-2-6x-3x)e^{3x}=4Ae^{3x}=e^{3x}$，得 $A=\\frac{1}{4}$。",
            "通解 $y=C_1e^{3x}+C_2e^{-x}+\\frac{1}{4}xe^{3x}$。"
          ],
          "answer": "$y=C_1e^{3x}+C_2e^{-x}+\\frac{1}{4}xe^{3x}$。",
          "source": "D7_8常系数非齐次.ppt",
          "pages": "第 8–12 页"
        }
      ]
    },
    {
      "id": "tj-7-9",
      "chapterId": "tj-ch7",
      "number": "7.9",
      "title": "欧拉方程",
      "intro": "欧拉方程 $x^n y^{(n)}+\\cdots+a_1xy'+a_0y=f(x)$ 的代换 $x=e^t$ 解法。",
      "sources": [
        "D7_10欧拉方程.ppt"
      ],
      "cards": [
        {
          "id": "tc-7-9-01",
          "sectionId": "tj-7-9",
          "kind": "method",
          "title": "欧拉方程的代换解法",
          "brief": "令 $x=e^t$（$t=\\ln x$），把变系数欧拉方程化为常系数线性方程。",
          "body": [
            "欧拉方程：$x^ny^{(n)}+a_1x^{n-1}y^{(n-1)}+\\cdots+a_{n-1}xy'+a_ny=f(x)$，各项系数是 $x$ 的相应次幂。",
            "令 $x=e^t$（$x>0$），记 $D=\\frac{d}{dt}$，则 $xy'=Dy$，$x^2y''=D(D-1)y$，一般 $x^ky^{(k)}=D(D-1)\\cdots(D-k+1)y$。",
            "代入后化为关于 $t$ 的常系数线性方程，求解后回代 $t=\\ln x$。"
          ],
          "formulas": [
            "x=e^t,\\quad xy'=Dy,\\quad x^2y''=D(D-1)y"
          ],
          "exampleIds": [
            "te-7-9-01"
          ],
          "source": "D7_10欧拉方程.ppt",
          "pages": "第 1–10 页",
          "tips": [
            "欧拉方程 $x^2y''+pxy'+qy=f(x)$ 令 $x=e^t$（即 $t=\\ln x$）化为常系数线性方程。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-7-9-01",
          "sectionId": "tj-7-9",
          "label": "例 1",
          "problem": "求欧拉方程 $x^2y''-xy'+y=0$（$x>0$）的通解。",
          "solution": [
            "令 $x=e^t$，则 $x^2y''=D(D-1)y$，$xy'=Dy$，方程化为 $D(D-1)y-Dy+y=0$，即 $y''_t-2y'_t+y=0$。",
            "特征方程 $r^2-2r+1=0$，重根 $r=1$，故 $y=(C_1+C_2t)e^t$。",
            "回代 $t=\\ln x$、$e^t=x$，得 $y=x(C_1+C_2\\ln x)$。"
          ],
          "answer": "$y=x(C_1+C_2\\ln x)$。",
          "source": "D7_10欧拉方程.ppt",
          "pages": "第 5–8 页"
        }
      ]
    },
    {
      "id": "tj-7-10",
      "chapterId": "tj-ch7",
      "number": "7.10",
      "title": "常系数线性微分方程组解法举例",
      "intro": "含两个未知函数的常系数线性微分方程组的消元解法。",
      "sources": [
        "D7_12方程组.ppt"
      ],
      "cards": [
        {
          "id": "tc-7-10-01",
          "sectionId": "tj-7-10",
          "kind": "method",
          "title": "方程组的消元解法",
          "brief": "通过消元把方程组化为单个高阶方程，求解后再回代确定其余未知函数。",
          "body": [
            "常系数线性方程组：含多个未知函数及其导数、系数为常数的线性方程组。",
            "消元法：从一个方程解出某未知函数（或其导数），代入另一方程，消去一个未知函数得到关于另一个的高阶方程。",
            "求出该高阶方程的通解后回代确定其余未知函数；注意任意常数的个数应与方程组的阶数匹配，避免增解。"
          ],
          "exampleIds": [
            "te-7-10-01"
          ],
          "source": "D7_12方程组.ppt",
          "pages": "第 1–12 页"
        }
      ],
      "examples": [
        {
          "id": "te-7-10-01",
          "sectionId": "tj-7-10",
          "label": "例 1",
          "problem": "求方程组 $\\frac{dx}{dt}=y,\\ \\frac{dy}{dt}=x$ 的通解。",
          "solution": [
            "由第一式 $y=x'$，代入第二式得 $x''=x$，即 $x''-x=0$。",
            "特征根 $r=\\pm 1$，故 $x=C_1e^t+C_2e^{-t}$。",
            "回代 $y=x'=C_1e^t-C_2e^{-t}$。"
          ],
          "answer": "$x=C_1e^t+C_2e^{-t}$，$y=C_1e^t-C_2e^{-t}$。",
          "source": "D7_12方程组.ppt",
          "pages": "第 5–9 页"
        }
      ]
    },
    {
      "id": "tj-7-11",
      "chapterId": "tj-ch7",
      "number": "7.11",
      "title": "微分方程的幂级数解法",
      "optional": true,
      "intro": "选学：当方程无法用初等积分求解时，设解为幂级数 $y=\\sum a_n x^n$，代入比较系数确定各项。",
      "sources": [
        "D7_11幂级数法.ppt"
      ],
      "cards": [
        {
          "id": "tc-7-11-01",
          "sectionId": "tj-7-11",
          "kind": "method",
          "title": "幂级数解法",
          "brief": "设 $y=\\sum_{n=0}^{\\infty}a_nx^n$，逐项求导代入方程，比较同次幂系数递推确定 $a_n$。",
          "body": [
            "对无法用初等方法求解的方程（如 $y''-xy=0$），设解为幂级数 $y=\\sum_{n=0}^{\\infty}a_nx^n$。",
            "逐项求导得 $y',y''$ 的级数，代入方程，令各次幂系数为零，得到 $a_n$ 的递推关系。",
            "由初始条件确定 $a_0,a_1$，递推求出全部系数，即得幂级数形式的解（在收敛区间内有效）。"
          ],
          "formulas": [
            "y=\\sum_{n=0}^{\\infty}a_nx^n"
          ],
          "source": "D7_11幂级数法.ppt",
          "pages": "第 1–10 页",
          "exampleIds": [
            "ex-tj-7-11-1"
          ]
        }
      ],
      "examples": [
        {
          "id": "ex-tj-7-11-1",
          "sectionId": "tj-7-11",
          "label": "例 1",
          "problem": "用幂级数法求 $y''-xy=0$ 满足 $y(0)=a_0,\\ y'(0)=a_1$ 的解的前几项。",
          "solution": [
            "设 $y=\\sum_{n=0}^{\\infty}a_nx^n$，则 $y''=\\sum_{n=2}^{\\infty}n(n-1)a_nx^{n-2}$。代入比较系数得 $a_2=0$，$a_{n+2}=\\frac{a_{n-1}}{(n+2)(n+1)}\\ (n\\ge 1)$。",
            "由 $a_0,a_1$ 递推：$a_3=\\frac{a_0}{6}$，$a_4=\\frac{a_1}{12}$，$a_5=0$，$a_6=\\frac{a_0}{180}$。"
          ],
          "answer": "$y=a_0\\left(1+\\frac{x^3}{6}+\\frac{x^6}{180}+\\cdots\\right)+a_1\\left(x+\\frac{x^4}{12}+\\cdots\\right)$。",
          "source": "D7_11幂级数法.ppt"
        }
      ]
    }
  ]
}
