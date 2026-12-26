import type { CourseChapter } from '../types'

export const ch2: CourseChapter = {
  "id": "dut-ch2",
  "number": 2,
  "title": "一元函数微分学及其应用",
  "subtitle": "变化率的数学：从割线极限到泰勒展开",
  "sections": [
    {
      "id": "dut-2-1",
      "chapterId": "dut-ch2",
      "number": "2.1",
      "title": "导数的概念",
      "intro": "从瞬时速度与切线斜率两个引例抽象出导数：差商的极限、几何意义、左右导数与可导的充要条件、连续性与可导性的关系。",
      "sources": [
        "第2.1节-导数的概念.pdf",
        "高等数学上册课件2.ppt",
        "导数的概念.pdf"
      ],
      "cards": [
        {
          "id": "c2-2-01",
          "kind": "method",
          "title": "两个引例：瞬时速度与切线斜率",
          "brief": "物理与几何背景不同，数量本质相同：增量比的极限。",
          "body": [
            "变速直线运动：路程 $s=s(t)$，$[t_0,t_0+\\Delta t]$ 上的平均速度 $\\bar v=\\frac{s(t_0+\\Delta t)-s(t_0)}{\\Delta t}$；令 $\\Delta t\\to 0$ 取极限得瞬时速度 $v(t_0)$。",
            "切线斜率：割线 $MN$ 的斜率 $\\tan\\varphi=\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$；$N$ 沿曲线趋于 $M$ 时割线趋于切线，倾角 $\\varphi\\to\\alpha$，得 $k=\\tan\\alpha=\\lim_{\\Delta x\\to 0}\\frac{\\Delta y}{\\Delta x}$。",
            "抛开实际意义，两例的共同本质是：函数增量与自变量增量之比，在自变量增量趋于零时的极限——这就是导数。"
          ],
          "source": "高等数学上册课件2.ppt",
          "pages": "第 3–6 页",
          "sectionId": "dut-2-1",
          "exampleIds": [
            "e2-2-01"
          ]
        },
        {
          "id": "c-2-1-01",
          "sectionId": "dut-2-1",
          "kind": "definition",
          "title": "导数的定义",
          "brief": "导数 = 函数增量与自变量增量之比的极限，即「平均变化率」在增量趋于零时的极限值。",
          "body": [
            "两个引入模型：① 变速直线运动 $s=f(t)$，$t_0$ 时刻的瞬时速度 $v(t_0)=\\lim_{t\\to t_0}\\frac{f(t)-f(t_0)}{t-t_0}$；② 曲线 $y=f(x)$ 在 $M$ 点的切线是割线 $MN$ 的极限位置，切线斜率 $k(x_0)=\\lim_{x\\to x_0}\\frac{f(x)-f(x_0)}{x-x_0}$。",
            "共性：都是「函数增量除以自变量增量」的极限，即函数在一点处的变化率。",
            "定义：设 $y=f(x)$ 在 $x_0$ 的某邻域内有定义，若极限 $\\lim_{\\Delta x\\to 0}\\frac{\\Delta y}{\\Delta x}=\\lim_{\\Delta x\\to 0}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$ 存在，则称 $f$ 在 $x_0$ 处可导，该极限称为 $f$ 在 $x_0$ 处的导数。",
            "记作 $y'\\big|_{x=x_0}$、$f'(x_0)$、$\\frac{dy}{dx}\\big|_{x=x_0}$ 或 $\\frac{d f(x)}{dx}\\big|_{x=x_0}$。若极限不存在，则称 $f$ 在 $x_0$ 处不可导。"
          ],
          "formulas": [
            "f'(x_0)=\\lim_{\\Delta x\\to 0}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}=\\lim_{x\\to x_0}\\frac{f(x)-f(x_0)}{x-x_0}",
            "f'(x_0)=\\lim_{h\\to 0}\\frac{f(x_0+h)-f(x_0)}{h}"
          ],
          "tips": [
            "定义式有三种等价写法：增量形式 $\\Delta x\\to 0$、动点形式 $x\\to x_0$、$h$ 形式 $h\\to 0$，做题时按题目给的条件选用。",
            "可导描述的是「一点」的性质：极限存在才算可导，极限不存在就是不可导。",
            "导数概念的两个引例（瞬时速度、切线斜率）实际意义不同，但数量本质相同：增量比 $\\frac{\\Delta y}{\\Delta x}$ 当 $\\Delta x\\to 0$ 时的极限。"
          ],
          "source": "第2.1节-导数的概念.pdf",
          "pages": "9",
          "exampleIds": [
            "e2-2-01"
          ]
        },
        {
          "id": "c-2-1-02",
          "sectionId": "dut-2-1",
          "kind": "definition",
          "title": "导函数与左、右导数",
          "brief": "每点都可导时，导数值随点变动构成新函数——导函数；单侧极限给出左、右导数，两者存在且相等才是可导。",
          "body": [
            "若 $f$ 在开区间 $I$ 内每点都可导，则称 $f$ 在 $I$ 内可导；各点导数值构成的新函数称为导函数，记作 $y'$、$f'(x)$、$\\frac{dy}{dx}$、$\\frac{df(x)}{dx}$，且 $f'(x_0)=f'(x)\\big|_{x=x_0}$。",
            "若 $f$ 在 $x_0$ 不可导，但 $\\Delta x\\to 0$ 时 $\\frac{\\Delta y}{\\Delta x}\\to\\infty$，则称 $f$ 在 $x_0$ 处的导数为无穷大，记为 $f'(x_0)=\\infty$（此时曲线在该点有垂直切线）。",
            "右导数 $f'_+(x_0)=\\lim_{\\Delta x\\to 0^+}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$；左导数 $f'_-(x_0)=\\lim_{\\Delta x\\to 0^-}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$。",
            "可导的充要条件：$f'_+(x_0)$ 与 $f'_-(x_0)$ 都存在且相等，此时 $f'(x_0)=f'_+(x_0)=f'_-(x_0)$。",
            "闭区间可导：若 $f$ 在 $(a,b)$ 内可导，且 $f'_+(a)$ 与 $f'_-(b)$ 都存在，则称 $f$ 在 $[a,b]$ 上可导。"
          ],
          "formulas": [
            "f'_+(x_0)=\\lim_{\\Delta x\\to 0^+}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x},\\qquad f'_-(x_0)=\\lim_{\\Delta x\\to 0^-}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}"
          ],
          "tips": [
            "分段函数在分界点处是否可导，必须用左、右导数定义分别计算，不能直接套求导公式。",
            "导函数是「函数」，$f'(x_0)$ 是「数值」：先求导函数再代入，与直接用定义求一点导数，结果一致。"
          ],
          "source": "第2.1节-导数的概念.pdf",
          "pages": "10、21",
          "exampleIds": [
            "e2-2-03"
          ]
        },
        {
          "id": "c2-2-05",
          "kind": "method",
          "title": "用定义求导的三步法",
          "brief": "取增量、作比值、求极限。",
          "body": [
            "第一步：给自变量增量 $\\Delta x$，求函数增量 $\\Delta y=f(x_0+\\Delta x)-f(x_0)$。",
            "第二步：作比值 $\\frac{\\Delta y}{\\Delta x}$ 并化简（约去 $\\Delta x$ 因子）。",
            "第三步：求极限 $f'(x_0)=\\lim_{\\Delta x\\to 0}\\frac{\\Delta y}{\\Delta x}$；极限不存在则不可导。"
          ],
          "tips": [
            "课件用三步法推出基本导数公式：$(C)'=0$；$(\\sin x)'=\\cos x$（和差化积 + 重要极限 $\\frac{\\sin t}{t}\\to1$）；$(x^n)'=nx^{n-1}$（二项式展开）。",
            "一般幂函数 $(x^\\mu)'=\\mu x^{\\mu-1}$（$\\mu\\in\\mathbb R$）用等价无穷小 $(1+t)^\\mu-1\\sim\\mu t$；特例 $(\\sqrt x)'=\\frac{1}{2\\sqrt x}$，$(\\frac1x)'=-\\frac{1}{x^2}$。",
            "指数与对数：$(a^x)'=a^x\\ln a$（用 $a^t-1\\sim t\\ln a$），特例 $(e^x)'=e^x$；$(\\log_a x)'=\\frac{1}{x\\ln a}$（用 $\\log_a(1+t)\\sim\\frac{t}{\\ln a}$），特例 $(\\ln x)'=\\frac1x$。"
          ],
          "exampleIds": [
            "e2-2-01",
            "e-2-1-04",
            "e-2-1-05"
          ],
          "source": "第2.1节-导数的概念.pdf",
          "pages": "11-16",
          "sectionId": "dut-2-1"
        },
        {
          "id": "c-2-1-03",
          "sectionId": "dut-2-1",
          "kind": "formula",
          "title": "导数的几何意义：切线与法线方程",
          "brief": "$f'(x_0)$ 就是曲线在点 $(x_0,f(x_0))$ 处切线的斜率；由此立即写出切线与法线方程。",
          "body": [
            "几何意义：导数 $f'(x_0)$ 是曲线 $y=f(x)$ 在点 $(x_0,f(x_0))$ 处的切线斜率。",
            "切线方程：$y-y_0=f'(x_0)(x-x_0)$，其中 $y_0=f(x_0)$。",
            "法线是过切点且与切线垂直的直线：当 $f'(x_0)\\neq 0$ 时，法线方程为 $y-y_0=-\\frac{1}{f'(x_0)}(x-x_0)$；当 $f'(x_0)=0$ 时，切线水平，法线为竖直线 $x=x_0$。",
            "两种特殊情形：若 $f'(x_0)=0$，切线与 $x$ 轴平行，$x_0$ 称为驻点；若 $f'(x_0)=\\infty$，切线与 $x$ 轴垂直（垂直切线 $x=x_0$）。"
          ],
          "formulas": [
            "y-y_0=f'(x_0)(x-x_0)",
            "y-y_0=-\\frac{1}{f'(x_0)}(x-x_0)\\quad(f'(x_0)\\neq 0);\\qquad x=x_0\\quad(f'(x_0)=0)"
          ],
          "tips": [
            "「导数 = 斜率」把分析量翻译成几何量：导数为正曲线上升、为负下降、为零切线水平。",
            "法线斜率是切线斜率的负倒数，别忘了 $f'(x_0)=0$ 的特殊情形。"
          ],
          "source": "第2.1节-导数的概念.pdf",
          "pages": "18-19",
          "figure": {
            "src": "/figures/tangent.svg",
            "caption": "$\\Delta x\\to0$ 时割线趋于切线：割线斜率的极限即导数 $f'(x_0)$，切线方程 $y-f(x_0)=f'(x_0)(x-x_0)$。"
          },
          "exampleIds": [
            "e2-2-01",
            "e-2-1-06"
          ]
        },
        {
          "id": "c2-2-02",
          "kind": "theorem",
          "title": "左、右导数与可导的充要条件",
          "brief": "可导 ⇔ 左、右导数都存在且相等。",
          "body": [
            "左导数 $f'_-(x_0)=\\lim_{\\Delta x\\to 0^-}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$，右导数 $f'_+(x_0)=\\lim_{\\Delta x\\to 0^+}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$。",
            "定理：$f(x)$ 在 $x_0$ 可导的充分必要条件是左、右导数均存在且相等。",
            "该定理常用于判定分段函数在分段点处的可导性：分别求两侧导数再比较。分段函数在分段点处求导必须用定义计算。"
          ],
          "formulas": [
            "f'(x_0)\\text{ 存在} \\iff f'_-(x_0)=f'_+(x_0)"
          ],
          "tips": [
            "对分段函数 $f(x)=\\begin{cases}g(x),&x<0\\\\h(x),&x\\ge0\\end{cases}$，一般 $f'_-(0)\\ne g'(0)$：左导数要用 $f(0)=h(0)$ 计算，即 $f'_-(0)=\\lim_{\\Delta x\\to0^-}\\frac{g(\\Delta x)-h(0)}{\\Delta x}$；只有当 $g(0)=h(0)$（$f$ 在 $0$ 连续）时才等于 $g'(0)$。"
          ],
          "exampleIds": [
            "e2-2-02",
            "e-2-1-07"
          ],
          "source": "第2.1节-导数的概念.pdf",
          "pages": "21-24",
          "sectionId": "dut-2-1"
        },
        {
          "id": "c2-2-03",
          "kind": "theorem",
          "title": "可导必连续",
          "brief": "可导是连续的充分条件；证明用极限与无穷小的关系。",
          "body": [
            "定理：若 $y=f(x)$ 在 $x_0$ 可导，则 $f(x)$ 在 $x_0$ 连续。",
            "逆命题不成立：连续未必可导（见「尖点不可导」卡片）。因此「可导 ⇒ 连续，连续 ⇏ 可导」。"
          ],
          "derivation": [
            "因 $f$ 在 $x_0$ 可导，$\\lim_{\\Delta x\\to 0}\\frac{\\Delta y}{\\Delta x}=f'(x_0)$。",
            "由极限与无穷小的关系，$\\frac{\\Delta y}{\\Delta x}=f'(x_0)+\\alpha$，其中 $\\alpha\\to 0$（$\\Delta x\\to 0$）。",
            "于是 $\\Delta y=f'(x_0)\\Delta x+\\alpha\\Delta x$，令 $\\Delta x\\to 0$ 得 $\\lim\\Delta y=0$，故 $f$ 在 $x_0$ 连续。"
          ],
          "source": "高等数学上册课件2.ppt",
          "pages": "第 20 页",
          "sectionId": "dut-2-1",
          "exampleIds": [
            "e2-2-03"
          ]
        },
        {
          "id": "c2-2-04",
          "kind": "method",
          "title": "连续未必可导：尖点不可导",
          "brief": "图形出现尖点处切线斜率不确定，故不可导。",
          "body": [
            "若曲线 $y=f(x)$ 在 $x_0$ 处出现「尖点」，则该点不可导：左右两侧割线趋于不同方向的切线，斜率不确定。",
            "典型反例 $f(x)=|x|$ 在 $x=0$：连续，但 $f'_-(0)=-1\\neq 1=f'_+(0)$，故不可导。",
            "反之，若 $f$ 在区间内可导，则图形是一条连续的光滑曲线，不会出现尖点或间断。"
          ],
          "exampleIds": [
            "e2-2-03",
            "e-2-1-08"
          ],
          "source": "第2.1节-导数的概念.pdf",
          "pages": "22、30",
          "sectionId": "dut-2-1"
        }
      ],
      "examples": [
        {
          "id": "e2-2-01",
          "label": "例 1",
          "problem": "求函数 $y=x^3$ 在 $x=1$ 处的导数 $f'(1)$。",
          "solution": [
            "取自变量增量 $\\Delta x$，函数增量 $\\Delta y=(1+\\Delta x)^3-1=3\\Delta x+3(\\Delta x)^2+(\\Delta x)^3$。",
            "作比值 $\\frac{\\Delta y}{\\Delta x}=3+3\\Delta x+(\\Delta x)^2$。",
            "求极限 $f'(1)=\\lim_{\\Delta x\\to 0}\\left(3+3\\Delta x+(\\Delta x)^2\\right)=3$。"
          ],
          "answer": "$f'(1)=3$。",
          "source": "高等数学上册课件2.ppt",
          "pages": "第 12 页",
          "sectionId": "dut-2-1"
        },
        {
          "id": "e2-2-02",
          "label": "例 2",
          "problem": "求函数 $f(x)=\\sin x$ 在 $x=0$ 处的导数。",
          "solution": [
            "当 $\\Delta x<0$ 时 $\\frac{f(0+\\Delta x)-f(0)}{\\Delta x}=\\frac{\\sin\\Delta x}{\\Delta x}$，故 $f'_-(0)=\\lim_{\\Delta x\\to 0^-}\\frac{\\sin\\Delta x}{\\Delta x}=1$。",
            "当 $\\Delta x>0$ 时同理 $f'_+(0)=\\lim_{\\Delta x\\to 0^+}\\frac{\\sin\\Delta x}{\\Delta x}=1$。",
            "由 $f'_-(0)=f'_+(0)=1$ 得 $f'(0)=1$。"
          ],
          "answer": "$f'(0)=1$。",
          "source": "高等数学上册课件2.ppt",
          "pages": "第 14 页",
          "sectionId": "dut-2-1"
        },
        {
          "id": "e2-2-03",
          "label": "例 3",
          "problem": "讨论函数 $f(x)=|x|$ 在 $x=0$ 处的连续性与可导性。",
          "solution": [
            "连续性：$\\lim_{x\\to 0^-}f(x)=\\lim_{x\\to 0^-}(-x)=0$，$\\lim_{x\\to 0^+}f(x)=\\lim_{x\\to 0^+}x=0$，且 $f(0)=0$，故 $f$ 在 $x=0$ 连续。",
            "可导性：$\\frac{f(0+\\Delta x)-f(0)}{\\Delta x}=\\frac{|\\Delta x|}{\\Delta x}$，于是 $f'_-(0)=\\lim_{\\Delta x\\to 0^-}\\frac{|\\Delta x|}{\\Delta x}=-1$，$f'_+(0)=\\lim_{\\Delta x\\to 0^+}\\frac{|\\Delta x|}{\\Delta x}=1$。",
            "左右导数不相等，故 $f$ 在 $x=0$ 不可导。结论：连续是可导的必要条件而非充分条件。"
          ],
          "answer": "在 $x=0$ 连续但不可导。",
          "source": "高等数学上册课件2.ppt",
          "pages": "第 21–22 页",
          "sectionId": "dut-2-1"
        },
        {
          "id": "e-2-1-04",
          "label": "例 4",
          "problem": "（课件例 2）用定义求 $f(x)=\\sin x$ 的导数。",
          "solution": [
            "$(\\sin x)'=\\lim_{\\Delta x\\to 0}\\frac{\\sin(x+\\Delta x)-\\sin x}{\\Delta x}$。",
            "和差化积：$\\sin(x+\\Delta x)-\\sin x=2\\cos\\left(x+\\frac{\\Delta x}{2}\\right)\\sin\\frac{\\Delta x}{2}$。",
            "于是 $(\\sin x)'=\\lim_{\\Delta x\\to 0}\\cos\\left(x+\\frac{\\Delta x}{2}\\right)\\cdot\\frac{\\sin\\frac{\\Delta x}{2}}{\\frac{\\Delta x}{2}}=\\cos x\\cdot 1=\\cos x$。类似可得 $(\\cos x)'=-\\sin x$。"
          ],
          "answer": "$(\\sin x)'=\\cos x$，$(\\cos x)'=-\\sin x$。",
          "source": "第2.1节-导数的概念.pdf",
          "pages": "12（例 2）",
          "sectionId": "dut-2-1"
        },
        {
          "id": "e-2-1-05",
          "label": "例 5",
          "problem": "（课件例 4、例 5）用定义求 $f(x)=a^x$（$a>0,a\\ne1$）与 $f(x)=\\log_a x$ 的导数。",
          "solution": [
            "$(a^x)'=\\lim_{\\Delta x\\to 0}\\frac{a^{x+\\Delta x}-a^x}{\\Delta x}=a^x\\lim_{\\Delta x\\to 0}\\frac{a^{\\Delta x}-1}{\\Delta x}$。由 $a^t-1\\sim t\\ln a$（$t\\to0$），极限为 $\\ln a$，故 $(a^x)'=a^x\\ln a$；特例 $(e^x)'=e^x$。",
            "$(\\log_a x)'=\\lim_{\\Delta x\\to 0}\\frac{\\log_a(x+\\Delta x)-\\log_a x}{\\Delta x}=\\lim_{\\Delta x\\to 0}\\frac{\\log_a\\left(1+\\frac{\\Delta x}{x}\\right)}{\\Delta x}$。由 $\\log_a(1+t)\\sim\\frac{t}{\\ln a}$，得 $\\lim_{\\Delta x\\to 0}\\frac{1}{\\ln a}\\cdot\\frac{\\Delta x/x}{\\Delta x}=\\frac{1}{x\\ln a}$；特例 $(\\ln x)'=\\frac1x$。"
          ],
          "answer": "$(a^x)'=a^x\\ln a$，$(\\log_a x)'=\\dfrac{1}{x\\ln a}$。",
          "source": "第2.1节-导数的概念.pdf",
          "pages": "15-16（例 4、例 5）",
          "sectionId": "dut-2-1"
        },
        {
          "id": "e-2-1-06",
          "label": "例 6",
          "problem": "（课件例 6）问曲线 $y=\\sqrt[3]{x}$ 哪一点有垂直切线？哪一点处的切线与直线 $y=\\frac13 x-1$ 平行？写出其切线方程。",
          "solution": [
            "$y'=\\frac13 x^{-2/3}=\\frac{1}{3\\sqrt[3]{x^2}}$。在 $x=0$ 处 $y'\\big|_{x=0}=\\infty$，故原点 $(0,0)$ 有垂直切线 $x=0$。",
            "令 $\\frac{1}{3\\sqrt[3]{x^2}}=\\frac13$，得 $x=\\pm1$，对应 $y=\\pm1$。",
            "在 $(1,1)$ 与 $(-1,-1)$ 处与直线平行的切线方程分别为 $y-1=\\frac13(x-1)$ 与 $y+1=\\frac13(x+1)$。"
          ],
          "answer": "原点有垂直切线 $x=0$；$(\\pm1,\\pm1)$ 处切线平行于已知直线。",
          "source": "第2.1节-导数的概念.pdf",
          "pages": "19（例 6）",
          "sectionId": "dut-2-1"
        },
        {
          "id": "e-2-1-07",
          "label": "例 7",
          "problem": "（课件练习）设 $f(x)=\\begin{cases}x^2,&x<0,\\\\x+1,&x\\ge0,\\end{cases}$ 求 $f'(x)$。",
          "solution": [
            "当 $x<0$ 时 $f(x)=x^2$，$f'(x)=2x$；当 $x>0$ 时 $f(x)=x+1$，$f'(x)=1$。",
            "在 $x=0$ 处用定义：$f'_-(0)=\\lim_{\\Delta x\\to 0^-}\\frac{(\\Delta x)^2-1}{\\Delta x}=+\\infty$（左导数不存在）；$f'_+(0)=\\lim_{\\Delta x\\to 0^+}\\frac{\\Delta x+1-1}{\\Delta x}=1$。",
            "$f'_-(0)\\ne f'_+(0)$，故 $f$ 在 $x=0$ 不可导。注意此处 $f'_-(0)\\ne (x^2)'\\big|_{x=0}=0$：分段点左导数必须用 $f(0)=1$ 按定义计算，不能直接套左侧公式。"
          ],
          "answer": "$f'(x)=\\begin{cases}2x,&x<0,\\\\1,&x>0,\\end{cases}$ 在 $x=0$ 不可导。",
          "source": "第2.1节-导数的概念.pdf",
          "pages": "23（练习）",
          "sectionId": "dut-2-1"
        },
        {
          "id": "e-2-1-08",
          "label": "例 8",
          "problem": "（课件练习）设 $f(x)=\\begin{cases}x^n\\sin\\frac1x,&x\\ne0,\\\\0,&x=0,\\end{cases}$ 其中 $n$ 为整数，讨论 $f$ 在 $x=0$ 的连续性与可导性。",
          "solution": [
            "连续性：$\\lim_{x\\to 0}x^n\\sin\\frac1x=\\begin{cases}0,&n>0,\\\\\\text{不存在},&n\\le0,\\end{cases}$ 故 $n>0$ 时连续（等于 $f(0)=0$），$n\\le0$ 时不连续。",
            "可导性：$f'(0)=\\lim_{\\Delta x\\to 0}\\frac{(\\Delta x)^n\\sin\\frac{1}{\\Delta x}-0}{\\Delta x}=\\lim_{\\Delta x\\to 0}(\\Delta x)^{n-1}\\sin\\frac{1}{\\Delta x}=\\begin{cases}0,&n>1,\\\\\\text{不存在},&n\\le1.\\end{cases}$",
            "结论：$n>1$ 时在 $x=0$ 连续且可导（$f'(0)=0$）；$0<n\\le1$ 时连续但不可导；$n\\le0$ 时既不连续也不可导。"
          ],
          "answer": "$n>1$ 连续且可导；$0<n\\le1$ 连续不可导；$n\\le0$ 既不连续也不可导。",
          "source": "第2.1节-导数的概念.pdf",
          "pages": "30（练习 1）",
          "sectionId": "dut-2-1"
        }
      ]
    },
    {
      "id": "dut-2-2",
      "chapterId": "dut-ch2",
      "number": "2.2",
      "title": "求导法则",
      "intro": "四则运算法则、反函数求导法则、复合函数链式法则与基本初等函数导数公式表——一切求导运算的原子件。",
      "sources": [
        "第2.2节-求导法则(1).pdf",
        "第2.2-2.3节-求导法则.pdf",
        "求导法则.pdf",
        "高等数学上册课件2.ppt"
      ],
      "cards": [
        {
          "id": "c-2-2-01",
          "sectionId": "dut-2-2",
          "kind": "theorem",
          "title": "法则 1：导数的四则运算",
          "brief": "和差直接拆；积是「前导后不导 + 前不导后导」；商是「子导母不导 − 子不导母导，除以母的平方」。",
          "body": [
            "若 $u=u(x)$、$v=v(x)$ 都在点 $x$ 处可导，则它们的和、差、积、商（除分母为零的点外）在 $x$ 处都可导。",
            "⑴ $(u\\pm v)'=u'\\pm v'$；⑵ $(uv)'=u'v+uv'$；⑶ $\\left(\\frac{u}{v}\\right)'=\\frac{u'v-uv'}{v^2}\\ (v\\neq 0)$。",
            "三条法则都由导数定义（增量之比的极限）直接证明：和差拆成两个极限；积通过「加一项减一项」$u(x)v(x+\\Delta x)$ 凑出两个差商；商通分后凑出差商，并利用可导必连续保证 $v(x+\\Delta x)\\to v(x)$。"
          ],
          "formulas": [
            "(u\\pm v)'=u'\\pm v'",
            "(uv)'=u'v+uv'",
            "\\left(\\frac{u}{v}\\right)'=\\frac{u'v-uv'}{v^2}\\quad(v\\neq 0)"
          ],
          "tips": [
            "积的法则不是「导数乘导数」；商的分子次序是「子导母不导」在前，写反就差一个负号。",
            "证明积法则时插入的中间项 $u(x)v(x+\\Delta x)$ 是分析中的经典技巧：加一项、减一项，凑出已知极限。"
          ],
          "derivation": [
            "和差：设 $f(x)=u(x)\\pm v(x)$，则 $f'(x)=\\lim_{\\Delta x\\to 0}\\frac{[u(x+\\Delta x)\\pm v(x+\\Delta x)]-[u(x)\\pm v(x)]}{\\Delta x}=\\lim_{\\Delta x\\to 0}\\frac{u(x+\\Delta x)-u(x)}{\\Delta x}\\pm\\lim_{\\Delta x\\to 0}\\frac{v(x+\\Delta x)-v(x)}{\\Delta x}=u'(x)\\pm v'(x)$。",
            "积：设 $f(x)=u(x)v(x)$，则 $f'(x)=\\lim_{\\Delta x\\to 0}\\frac{u(x+\\Delta x)v(x+\\Delta x)-u(x)v(x)}{\\Delta x}=\\lim_{\\Delta x\\to 0}\\left[\\frac{u(x+\\Delta x)-u(x)}{\\Delta x}v(x+\\Delta x)+u(x)\\frac{v(x+\\Delta x)-v(x)}{\\Delta x}\\right]=u'(x)v(x)+u(x)v'(x)$。",
            "商：设 $f(x)=\\frac{u(x)}{v(x)}$，则 $f'(x)=\\lim_{\\Delta x\\to 0}\\frac{\\frac{u(x+\\Delta x)}{v(x+\\Delta x)}-\\frac{u(x)}{v(x)}}{\\Delta x}=\\lim_{\\Delta x\\to 0}\\frac{\\frac{u(x+\\Delta x)-u(x)}{\\Delta x}v(x)-u(x)\\frac{v(x+\\Delta x)-v(x)}{\\Delta x}}{v(x+\\Delta x)v(x)}=\\frac{u'(x)v(x)-u(x)v'(x)}{v^2(x)}$。"
          ],
          "source": "第2.2节-求导法则(1).pdf",
          "pages": "4-11",
          "exampleIds": [
            "ex-dut-2-2-1",
            "ex-dut-2-2-4"
          ]
        },
        {
          "id": "c-2-2-02",
          "sectionId": "dut-2-2",
          "kind": "corollary",
          "title": "四则运算法则的推论",
          "brief": "常数因子可以提出来；有限个函数的和、积求导时「逐项轮流求导」；倒数求导带负号。",
          "body": [
            "$(cu)'=cu'$（$c$ 为常数）。",
            "有限和：$(u_1\\pm u_2\\pm\\cdots\\pm u_n)'=u_1'\\pm u_2'\\pm\\cdots\\pm u_n'$。",
            "有限积：$(u_1u_2\\cdots u_n)'=u_1'u_2\\cdots u_n+u_1u_2'\\cdots u_n+\\cdots+u_1u_2\\cdots u_n'$，即每次只对其中一个因子求导，再求和。",
            "特别地 $\\left(\\frac{1}{v}\\right)'=-\\frac{v'}{v^2}$。"
          ],
          "formulas": [
            "(cu)'=cu'",
            "(u_1u_2\\cdots u_n)'=\\sum_{i=1}^{n}u_1\\cdots u_i'\\cdots u_n",
            "\\left(\\frac{1}{v}\\right)'=-\\frac{v'}{v^2}"
          ],
          "tips": [
            "常数项（如 $\\cos\\frac{\\pi}{3}$、$\\ln 2$）求导为 $0$——课件例 2 中 $\\cos\\frac{\\pi}{3}$ 是常数而非函数，切勿误用链式法则。"
          ],
          "source": "第2.2节-求导法则(1).pdf",
          "pages": "5-8",
          "exampleIds": [
            "ex-dut-2-2-1",
            "ex-dut-2-2-5"
          ]
        },
        {
          "id": "c-2-2-04",
          "sectionId": "dut-2-2",
          "kind": "theorem",
          "title": "法则 3：反函数的求导法则",
          "brief": "反函数的导数等于原函数导数的倒数——「倒过来看」变化率自然互为倒数。",
          "body": [
            "若 $x=f(y)$ 在区间 $I_y$ 内单调、可导且 $f'(y)\\neq 0$，则其反函数 $y=f^{-1}(x)$ 在对应区间 $I_x=\\{x\\mid x=f(y),y\\in I_y\\}$ 内也可导。",
            "结论：$[f^{-1}(x)]'=\\frac{1}{f'(y)}$，即 $\\frac{dy}{dx}=\\frac{1}{\\frac{dx}{dy}}$。",
            "用途：由 $(\\sin y)'=\\cos y$ 得 $(\\arcsin x)'=\\frac{1}{\\cos y}=\\frac{1}{\\sqrt{1-x^2}}$；由 $(a^y)'=a^y\\ln a$ 得 $(\\log_a x)'=\\frac{1}{x\\ln a}$。反三角与对数函数的导数公式都由此而来。"
          ],
          "formulas": [
            "[f^{-1}(x)]'=\\frac{1}{f'(y)},\\qquad \\frac{dy}{dx}=\\frac{1}{\\dfrac{dx}{dy}}"
          ],
          "derivation": [
            "在 $x$ 处给增量 $\\Delta x\\neq 0$，由反函数的单调性知 $\\Delta y=f^{-1}(x+\\Delta x)-f^{-1}(x)\\neq 0$，故 $\\frac{\\Delta y}{\\Delta x}=\\frac{1}{\\frac{\\Delta x}{\\Delta y}}$。",
            "由反函数的连续性，$\\Delta x\\to 0$ 时必有 $\\Delta y\\to 0$。",
            "因此 $[f^{-1}(x)]'=\\lim_{\\Delta x\\to 0}\\frac{\\Delta y}{\\Delta x}=\\lim_{\\Delta y\\to 0}\\frac{1}{\\frac{\\Delta x}{\\Delta y}}=\\frac{1}{f'(y)}$。"
          ],
          "tips": [
            "几何解释：$y=f(x)$ 与 $x=\\varphi(y)$ 在同一坐标系中是同一条曲线，切线与 $x$ 轴、$y$ 轴的夹角互余（$\\alpha+\\beta=\\frac{\\pi}{2}$），故两方向的变化率互为倒数。",
            "课件例 9 用反函数法则证 $(a^x)'=a^x\\ln a$：$y=a^x$ 的反函数是 $x=\\log_a y$，$(a^x)'=\\frac{1}{(\\log_a y)'}=\\frac{1}{\\frac{1}{y\\ln a}}=a^x\\ln a$。"
          ],
          "source": "第2.2-2.3节-求导法则.pdf",
          "pages": "5-9",
          "exampleIds": [
            "ex-dut-2-2-3",
            "ex-dut-2-2-6"
          ]
        },
        {
          "id": "c-2-2-03",
          "sectionId": "dut-2-2",
          "kind": "theorem",
          "title": "法则 2：复合函数求导（链式法则）",
          "brief": "复合函数的导数 = 外层导数 × 内层导数，像链条一样一环扣一环；多层复合就逐层相乘。",
          "body": [
            "若 $u=g(x)$ 在点 $x$ 可导，$y=f(u)$ 在对应点 $u=g(x)$ 可导，则复合函数 $y=f[g(x)]$ 在 $x$ 可导，且 $\\frac{dy}{dx}=f'(u)g'(x)$，即 $\\frac{dy}{dx}=\\frac{dy}{du}\\cdot\\frac{du}{dx}$。",
            "可推广到有限次复合：$y=f(u),u=g(v),v=h(x)$ 均可导时，$\\frac{dy}{dx}=\\frac{dy}{du}\\cdot\\frac{du}{dv}\\cdot\\frac{dv}{dx}=f'(u)g'(v)h'(x)$。",
            "操作口诀：弄清复合结构，由外向内逐层求导，每层求导时把内层整体当作变量，最后把各层导数相乘。"
          ],
          "formulas": [
            "\\frac{dy}{dx}=\\frac{dy}{du}\\cdot\\frac{du}{dx}=f'(u)g'(x)",
            "\\frac{dy}{dx}=\\frac{dy}{du}\\cdot\\frac{du}{dv}\\cdot\\frac{dv}{dx}"
          ],
          "tips": [
            "链式法则最容易漏掉「内层导数」这一因子，例如 $(\\sin 2x)'=2\\cos 2x$ 而不是 $\\cos 2x$。",
            "证明的关键是把 $\\Delta y$ 写成 $f'(u)\\Delta u+\\alpha\\Delta u$（$\\alpha$ 为 $\\Delta u\\to 0$ 时的无穷小），从而允许 $\\Delta u=0$ 的情形。",
            "复合函数求导俗称「扒皮法」：先分清复合层次，再由外向内逐层求导，做到不重、不漏；熟练后中间变量可省略不写，但要看在眼里、记在心上。",
            "课件例 10：$x<0$ 时 $(\\ln(-x))'=\\frac{1}{-x}\\cdot(-1)=\\frac{1}{x}$，与 $x>0$ 情形合并得 $(\\ln|x|)'=\\frac{1}{x}$。",
            "幂指函数 $y=x^x$ 可写成 $e^{x\\ln x}$ 用链式法则：$y'=x^x(\\ln x+1)$（课件另给对数求导法，见 2.6 节）。"
          ],
          "derivation": [
            "由 $y=f(u)$ 在 $u$ 可导，$\\lim_{\\Delta u\\to 0}\\frac{\\Delta y}{\\Delta u}=f'(u)$，从而 $\\Delta y=f'(u)\\Delta u+\\alpha\\Delta u$，其中 $\\alpha$ 是 $\\Delta u\\to 0$ 时的无穷小。",
            "于是 $\\frac{\\Delta y}{\\Delta x}=f'(u)\\frac{\\Delta u}{\\Delta x}+\\alpha\\frac{\\Delta u}{\\Delta x}\\ (\\Delta x\\neq 0)$。",
            "因 $u=g(x)$ 可导必连续，$\\Delta x\\to 0$ 时 $\\Delta u\\to 0$，故 $\\lim_{\\Delta x\\to 0}\\alpha=\\lim_{\\Delta u\\to 0}\\alpha=0$，且 $\\lim_{\\Delta x\\to 0}\\frac{\\Delta u}{\\Delta x}=g'(x)$。",
            "因此 $\\frac{dy}{dx}=\\lim_{\\Delta x\\to 0}\\frac{\\Delta y}{\\Delta x}=\\lim_{\\Delta x\\to 0}\\left[f'(u)\\frac{\\Delta u}{\\Delta x}+\\alpha\\frac{\\Delta u}{\\Delta x}\\right]=f'(u)g'(x)$。"
          ],
          "source": "第2.2-2.3节-求导法则.pdf",
          "pages": "10-19",
          "exampleIds": [
            "ex-dut-2-2-2",
            "ex-dut-2-2-7",
            "ex-dut-2-2-8",
            "ex-dut-2-2-9",
            "ex-dut-2-2-10"
          ]
        },
        {
          "id": "c-2-2-05",
          "sectionId": "dut-2-2",
          "kind": "formula",
          "title": "基本初等函数的导数公式表",
          "brief": "16 个公式是求导的「原子操作」：幂、指、对、三角、反三角，全部熟记后才能谈法则。",
          "body": [
            "常数与幂：$(c)'=0$；$(x^\\mu)'=\\mu x^{\\mu-1}$。",
            "指数与对数：$(a^x)'=a^x\\ln a$；$(e^x)'=e^x$；$(\\log_a x)'=\\frac{1}{x\\ln a}$；$(\\ln x)'=\\frac{1}{x}$。",
            "三角：$(\\sin x)'=\\cos x$；$(\\cos x)'=-\\sin x$；$(\\tan x)'=\\sec^2 x$；$(\\cot x)'=-\\csc^2 x$；$(\\sec x)'=\\sec x\\tan x$；$(\\csc x)'=-\\csc x\\cot x$。",
            "反三角：$(\\arcsin x)'=\\frac{1}{\\sqrt{1-x^2}}$；$(\\arccos x)'=-\\frac{1}{\\sqrt{1-x^2}}$；$(\\arctan x)'=\\frac{1}{1+x^2}$；$(\\operatorname{arccot} x)'=-\\frac{1}{1+x^2}$。"
          ],
          "formulas": [
            "(x^\\mu)'=\\mu x^{\\mu-1},\\quad (e^x)'=e^x,\\quad (\\ln x)'=\\frac{1}{x}",
            "(\\sin x)'=\\cos x,\\quad (\\cos x)'=-\\sin x,\\quad (\\tan x)'=\\sec^2 x",
            "(\\arcsin x)'=\\frac{1}{\\sqrt{1-x^2}},\\quad (\\arctan x)'=\\frac{1}{1+x^2}"
          ],
          "tips": [
            "带「余」字的函数（cos、cot、csc、arccos、arccot）求导都带负号，可成对记忆。",
            "$(\\tan x)'=\\sec^2 x=1+\\tan^2 x$，$(\\cot x)'=-\\csc^2 x=-(1+\\cot^2 x)$，两种写法随时互换。"
          ],
          "source": "第2.2-2.3节-求导法则.pdf",
          "pages": "3、21（教材 P83）",
          "exampleIds": [
            "ex-dut-2-2-1"
          ]
        }
      ],
      "examples": [
        {
          "id": "ex-dut-2-2-1",
          "sectionId": "dut-2-2",
          "label": "例 1",
          "problem": "求函数 $y=x^2\\sin x$ 的导数。",
          "solution": [
            "这是 $u=x^2$ 与 $v=\\sin x$ 的乘积，用积的法则 $(uv)'=u'v+uv'$。",
            "$u'=2x$，$v'=\\cos x$，代入得 $y'=2x\\sin x+x^2\\cos x$。"
          ],
          "answer": "$y'=2x\\sin x+x^2\\cos x$。",
          "source": "求导法则.pdf"
        },
        {
          "id": "ex-dut-2-2-2",
          "sectionId": "dut-2-2",
          "label": "例 2",
          "problem": "求函数 $y=\\ln(\\sin x)$ 的导数。",
          "solution": [
            "设 $u=\\sin x$，则 $y=\\ln u$，由链式法则 $y'=\\frac{1}{u}\\cdot u'$。",
            "$u'=\\cos x$，故 $y'=\\frac{\\cos x}{\\sin x}=\\cot x$。"
          ],
          "answer": "$y'=\\cot x$。",
          "source": "求导法则.pdf"
        },
        {
          "id": "ex-dut-2-2-3",
          "sectionId": "dut-2-2",
          "label": "例 3",
          "problem": "利用反函数求导法则，由 $(\\sin y)'=\\cos y$ 推导 $(\\arcsin x)'$。",
          "solution": [
            "设 $y=\\arcsin x$，则 $x=\\sin y$，$y\\in(-\\frac{\\pi}{2},\\frac{\\pi}{2})$，$\\frac{dx}{dy}=\\cos y>0$。",
            "由反函数法则 $\\frac{dy}{dx}=\\frac{1}{\\frac{dx}{dy}}=\\frac{1}{\\cos y}=\\frac{1}{\\sqrt{1-\\sin^2 y}}=\\frac{1}{\\sqrt{1-x^2}}$。"
          ],
          "answer": "$(\\arcsin x)'=\\frac{1}{\\sqrt{1-x^2}}$。",
          "source": "第2.2-2.3节-求导法则.pdf·例7"
        },
        {
          "id": "ex-dut-2-2-4",
          "sectionId": "dut-2-2",
          "label": "例 4",
          "problem": "求 $y=\\tan x$ 与 $y=\\sec x$ 的导数（课件例 5、6）。",
          "solution": [
            "$\\tan x=\\frac{\\sin x}{\\cos x}$，用商的法则：$(\\tan x)'=\\frac{(\\sin x)'\\cos x-\\sin x(\\cos x)'}{\\cos^2 x}=\\frac{\\cos^2 x+\\sin^2 x}{\\cos^2 x}=\\frac{1}{\\cos^2 x}=\\sec^2 x$。",
            "$\\sec x=\\frac{1}{\\cos x}$，用倒数推论：$(\\sec x)'=-\\frac{(\\cos x)'}{\\cos^2 x}=\\frac{\\sin x}{\\cos^2 x}=\\sec x\\tan x$。",
            "同理可得 $(\\cot x)'=-\\csc^2 x$，$(\\csc x)'=-\\csc x\\cot x$。"
          ],
          "answer": "$(\\tan x)'=\\sec^2 x$；$(\\sec x)'=\\sec x\\tan x$。",
          "source": "第2.2节-求导法则(1).pdf·例5、6"
        },
        {
          "id": "ex-dut-2-2-5",
          "sectionId": "dut-2-2",
          "label": "例 5",
          "problem": "求 $y=2x-\\sqrt[3]{x}+3\\sin x-\\cos\\frac{\\pi}{3}$ 的导数（课件例 2）。",
          "solution": [
            "逐项求导：$(2x)'=2$；$(\\sqrt[3]{x})'=(x^{1/3})'=\\frac{1}{3}x^{-2/3}$；$(3\\sin x)'=3\\cos x$。",
            "注意 $\\cos\\frac{\\pi}{3}=\\frac{1}{2}$ 是常数，导数为 $0$，不能当作复合函数求导。",
            "故 $y'=2-\\frac{1}{3}x^{-2/3}+3\\cos x$。"
          ],
          "answer": "$y'=2-\\frac{1}{3}x^{-2/3}+3\\cos x$。",
          "source": "第2.2节-求导法则(1).pdf·例2"
        },
        {
          "id": "ex-dut-2-2-6",
          "sectionId": "dut-2-2",
          "label": "例 6",
          "problem": "利用反函数求导法则推导 $(\\arctan x)'$（课件例 8）。",
          "solution": [
            "$x=\\tan y$ 在 $I_y=(-\\frac{\\pi}{2},\\frac{\\pi}{2})$ 内单调、可导，且 $(\\tan y)'=\\sec^2 y>0$。",
            "故在 $I_x=(-\\infty,+\\infty)$ 内 $(\\arctan x)'=\\frac{1}{(\\tan y)'}=\\frac{1}{\\sec^2 y}=\\frac{1}{1+\\tan^2 y}=\\frac{1}{1+x^2}$。",
            "同理 $(\\operatorname{arccot} x)'=-\\frac{1}{1+x^2}$。"
          ],
          "answer": "$(\\arctan x)'=\\frac{1}{1+x^2}$。",
          "source": "第2.2-2.3节-求导法则.pdf·例8"
        },
        {
          "id": "ex-dut-2-2-7",
          "sectionId": "dut-2-2",
          "label": "例 7",
          "problem": "求 $y=\\ln(-x)$（$x<0$）的导数，并由此说明 $(\\ln|x|)'=\\frac{1}{x}$（课件例 10）。",
          "solution": [
            "设 $y=\\ln u$，$u=-x$，由链式法则 $\\frac{dy}{dx}=\\frac{1}{u}\\cdot(-1)=\\frac{-1}{-x}=\\frac{1}{x}$。",
            "$x>0$ 时 $(\\ln x)'=\\frac{1}{x}$ 已知；两段合并即得 $(\\ln|x|)'=\\frac{1}{x}$（$x\\neq 0$）。"
          ],
          "answer": "$y'=\\frac{1}{x}$；$(\\ln|x|)'=\\frac{1}{x}$。",
          "source": "第2.2-2.3节-求导法则.pdf·例10"
        },
        {
          "id": "ex-dut-2-2-8",
          "sectionId": "dut-2-2",
          "label": "例 8",
          "problem": "求 $y=\\ln\\cos e^x$ 的导数（课件例 13，三层复合）。",
          "solution": [
            "分解：$y=\\ln u$，$u=\\cos v$，$v=e^x$。",
            "$\\frac{dy}{dx}=\\frac{dy}{du}\\cdot\\frac{du}{dv}\\cdot\\frac{dv}{dx}=\\frac{1}{u}\\cdot(-\\sin v)\\cdot e^x=\\frac{1}{\\cos e^x}\\cdot(-\\sin e^x)\\cdot e^x$。",
            "化简得 $y'=-e^x\\tan e^x$。"
          ],
          "answer": "$y'=-e^x\\tan e^x$。",
          "source": "第2.2-2.3节-求导法则.pdf·例13"
        },
        {
          "id": "ex-dut-2-2-9",
          "sectionId": "dut-2-2",
          "label": "例 9",
          "problem": "求 $y=\\sin nx\\cdot\\sin^n x$ 的导数（课件例 15）。",
          "solution": [
            "积的法则：$y'=(\\sin nx)'\\sin^n x+\\sin nx\\cdot(\\sin^n x)'$。",
            "$(\\sin nx)'=n\\cos nx$；$(\\sin^n x)'=n\\sin^{n-1}x\\cos x$。",
            "$y'=n\\cos nx\\sin^n x+n\\sin nx\\sin^{n-1}x\\cos x=n\\sin^{n-1}x(\\cos nx\\sin x+\\sin nx\\cos x)$。",
            "括号内是和角公式：$\\cos nx\\sin x+\\sin nx\\cos x=\\sin(n+1)x$，故 $y'=n\\sin^{n-1}x\\sin(n+1)x$。"
          ],
          "answer": "$y'=n\\sin^{n-1}x\\sin(n+1)x$。",
          "source": "第2.2-2.3节-求导法则.pdf·例15"
        },
        {
          "id": "ex-dut-2-2-10",
          "sectionId": "dut-2-2",
          "label": "例 10",
          "problem": "求 $y=x^x$（$x>0$）的导数（课件补充例，两种解法）。",
          "solution": [
            "解法 1（对数求导法）：两边取对数 $\\ln y=x\\ln x$，对 $x$ 求导得 $\\frac{y'}{y}=\\ln x+1$，故 $y'=x^x(\\ln x+1)$。",
            "解法 2（化指数复合）：$y=x^x=e^{x\\ln x}$，看作 $y=e^u$ 与 $u=x\\ln x$ 的复合，$y'=e^{x\\ln x}\\cdot(x\\ln x)'=x^x(\\ln x+1)$。",
            "幂指函数既非幂函数也非指数函数，两种基本公式都不能直接套用。"
          ],
          "answer": "$y'=x^x(\\ln x+1)$。",
          "source": "第2.2-2.3节-求导法则.pdf·补充例"
        }
      ]
    },
    {
      "id": "dut-2-3",
      "chapterId": "dut-ch2",
      "number": "2.3",
      "title": "相关变化率",
      "optional": true,
      "intro": "选学小节。多个变量随时间变化且相互约束时，对约束方程两端求导，建立变化率之间的关系。",
      "sources": [
        "第2.2-2.3节-求导法则.pdf",
        "求导法则.pdf"
      ],
      "cards": [
        {
          "id": "c-2-2-09",
          "sectionId": "dut-2-3",
          "kind": "method",
          "title": "相关变化率",
          "brief": "两个随时间变化的量若有方程联系，则它们的变化率也有联系：对方程两边对 $t$ 求导即可互推。",
          "body": [
            "设 $x=x(t),y=y(t)$ 可导且 $x,y$ 之间有联系，则 $\\frac{dx}{dt}$ 与 $\\frac{dy}{dt}$ 之间也有联系，称为相关变化率。",
            "解法三步：① 找出相关变量的关系式；② 关系式两边对 $t$ 求导，得相关变化率之间的关系式；③ 代入已知量，求出未知的变化率。",
            "典型场景：气球膨胀时半径与体积的增长率、梯子滑动时两端速度、水深与水面半径的变化等。"
          ],
          "tips": [
            "对 $t$ 求导时每个变量都是 $t$ 的函数，链式法则不可少：如 $(x^2)'_t=2x\\frac{dx}{dt}$。",
            "「代入数值」一定要放在求导之后，先代常数会把变化率信息抹掉。"
          ],
          "source": "第2.2-2.3节-求导法则.pdf",
          "pages": "23",
          "exampleIds": [
            "ex-dut-2-3-1",
            "ex-dut-2-3-2",
            "ex-dut-2-3-3"
          ]
        }
      ],
      "examples": [
        {
          "id": "ex-dut-2-3-1",
          "sectionId": "dut-2-3",
          "label": "例 1",
          "problem": "一球形气球以 $100\\ \\mathrm{cm^3/s}$ 的速率充气，求半径 $r=10\\ \\mathrm{cm}$ 时半径的增长率。",
          "solution": [
            "球体积 $V=\\frac{4}{3}\\pi r^3$，两边对时间 $t$ 求导：$\\frac{dV}{dt}=4\\pi r^2\\frac{dr}{dt}$。",
            "代入 $\\frac{dV}{dt}=100$、$r=10$：$100=4\\pi\\cdot 100\\cdot\\frac{dr}{dt}$，得 $\\frac{dr}{dt}=\\frac{1}{4\\pi}\\ \\mathrm{cm/s}$。"
          ],
          "answer": "$\\frac{dr}{dt}=\\frac{1}{4\\pi}\\ \\mathrm{cm/s}$。",
          "source": "求导法则.pdf"
        },
        {
          "id": "ex-dut-2-3-2",
          "sectionId": "dut-2-3",
          "label": "例 2",
          "problem": "一汽球从离开观察员 $500\\ \\mathrm{m}$ 处的地面铅直上升，速率为 $140\\ \\mathrm{m/min}$。当气球高度为 $500\\ \\mathrm{m}$ 时，观察员视线的仰角增加率是多少？（课件例 1）",
          "solution": [
            "设上升 $t\\ \\mathrm{min}$ 后高度为 $h$，仰角为 $\\alpha$，则 $\\tan\\alpha=\\frac{h}{500}$。",
            "两边对 $t$ 求导：$\\sec^2\\alpha\\cdot\\frac{d\\alpha}{dt}=\\frac{1}{500}\\cdot\\frac{dh}{dt}$。",
            "当 $h=500$ 时 $\\tan\\alpha=1$，$\\sec^2\\alpha=1+\\tan^2\\alpha=2$；又 $\\frac{dh}{dt}=140$。",
            "代入得 $\\frac{d\\alpha}{dt}=\\frac{140}{500\\times 2}=0.14\\ \\mathrm{rad/min}$。"
          ],
          "answer": "$\\frac{d\\alpha}{dt}=0.14\\ \\mathrm{rad/min}$。",
          "source": "第2.2-2.3节-求导法则.pdf·例1"
        },
        {
          "id": "ex-dut-2-3-3",
          "sectionId": "dut-2-3",
          "label": "例 3",
          "problem": "甲飞机以 $3\\ \\mathrm{km/min}$ 向东飞行，乙飞机在低于甲 $4\\ \\mathrm{km}$ 的高度以 $2\\ \\mathrm{km/min}$ 向南飞行。某时刻乙恰在甲正下方，问 $1\\ \\mathrm{min}$ 后两机相离的速率。（课件例 2）",
          "solution": [
            "设甲的水平位移 $x$、乙的水平位移 $y$、两机距离 $z$，则 $z=\\sqrt{x^2+y^2+4^2}$。",
            "两边对 $t$ 求导：$\\frac{dz}{dt}=\\frac{x\\frac{dx}{dt}+y\\frac{dy}{dt}}{\\sqrt{x^2+y^2+16}}$。",
            "$t=1$ 时 $x=3$，$y=2$，$\\frac{dx}{dt}=3$，$\\frac{dy}{dt}=2$。",
            "代入得 $\\frac{dz}{dt}=\\frac{3\\times 3+2\\times 2}{\\sqrt{9+4+16}}=\\frac{13}{\\sqrt{29}}\\approx 2.414\\ \\mathrm{km/min}$。"
          ],
          "answer": "$\\frac{dz}{dt}=\\frac{13}{\\sqrt{29}}\\approx 2.414\\ \\mathrm{km/min}$。",
          "source": "第2.2-2.3节-求导法则.pdf·例2"
        }
      ]
    },
    {
      "id": "dut-2-4",
      "chapterId": "dut-ch2",
      "number": "2.4",
      "title": "函数的微分",
      "intro": "微分是增量的线性主部：概念与几何意义、运算法则与一阶微分形式不变性、近似计算与误差估计中的应用。",
      "sources": [
        "第2.4节-函数的微分.pdf",
        "函数的微分.pdf",
        "高等数学上册课件2.ppt"
      ],
      "cards": [
        {
          "id": "c-2-4-01",
          "sectionId": "dut-2-4",
          "kind": "definition",
          "title": "微分的定义",
          "brief": "若增量能写成 $\\Delta y=A\\Delta x+o(\\Delta x)$（$A$ 与 $\\Delta x$ 无关），则函数可微，线性主部 $A\\Delta x$ 就是微分 $dy$。",
          "body": [
            "引例：正方形金属薄片边长由 $x_0$ 变到 $x_0+\\Delta x$，面积增量 $\\Delta A=2x_0\\Delta x+(\\Delta x)^2$：第一部分关于 $\\Delta x$ 是线性的（线性主部），第二部分是比 $\\Delta x$ 高阶的无穷小。",
            "定义：若 $y=f(x)$ 在点 $x_0$ 的增量可表示为 $\\Delta y=A\\Delta x+o(\\Delta x)$，其中 $A$ 是不依赖于 $\\Delta x$ 的常数，则称 $f$ 在 $x_0$ 可微，$A\\Delta x$ 称为 $f$ 在 $x_0$ 的微分，记作 $dy=A\\Delta x$。",
            "微分是增量的「线性近似部分」：$\\Delta y\\approx dy$，误差是 $o(\\Delta x)$。"
          ],
          "formulas": [
            "\\Delta y=A\\Delta x+o(\\Delta x),\\qquad dy=A\\Delta x"
          ],
          "tips": [
            "「可微」的本质是局部线性化：放大曲线的一点附近，它看起来越来越像一条直线。",
            "引例：正方形薄片边长由 $x_0$ 变到 $x_0+\\Delta x$，面积增量 $\\Delta A=2x_0\\Delta x+(\\Delta x)^2$；第一部分线性、第二部分为高阶无穷小，忽略后者即得 $\\Delta A\\approx 2x_0\\Delta x$。",
            "课件说明：$\\Delta y-dy=o(\\Delta x)$；当 $A\\neq 0$ 时 $dy$ 与 $\\Delta y$ 是等价无穷小（$\\frac{\\Delta y}{dy}=1+\\frac{o(\\Delta x)}{A\\Delta x}\\to 1$）；$A$ 与 $\\Delta x$ 无关，但与 $f$ 和 $x_0$ 有关。"
          ],
          "source": "第2.4节-函数的微分.pdf",
          "pages": "4-6",
          "exampleIds": [
            "e-2-4-01"
          ]
        },
        {
          "id": "c-2-4-02",
          "sectionId": "dut-2-4",
          "kind": "theorem",
          "title": "可微与可导等价",
          "brief": "一元函数中「可微 ⇔ 可导」，且 $dy=f'(x_0)\\Delta x$；导数因此又叫「微商」$\\frac{dy}{dx}$。",
          "body": [
            "定理：$y=f(x)$ 在点 $x_0$ 可微的充要条件是它在 $x_0$ 可导，且 $dy=f'(x_0)\\Delta x$。",
            "必要性：可微则 $\\frac{\\Delta y}{\\Delta x}=A+\\frac{o(\\Delta x)}{\\Delta x}$，取极限得 $f'(x_0)=A$。",
            "充分性：可导则 $\\frac{\\Delta y}{\\Delta x}=f'(x_0)+\\alpha$（$\\alpha\\to 0$），故 $\\Delta y=f'(x_0)\\Delta x+\\alpha\\Delta x$，而 $\\alpha\\Delta x=o(\\Delta x)$，即得可微且 $A=f'(x_0)$。",
            "通常把自变量增量 $\\Delta x$ 记作 $dx$，于是 $dy=f'(x)dx$，$\\frac{dy}{dx}=f'(x)$：导数是两个微分之商。"
          ],
          "formulas": [
            "dy=f'(x_0)\\Delta x=f'(x_0)\\,dx"
          ],
          "derivation": [
            "必要性：已知 $\\Delta y=A\\Delta x+o(\\Delta x)$，则 $\\lim_{\\Delta x\\to 0}\\frac{\\Delta y}{\\Delta x}=\\lim_{\\Delta x\\to 0}\\left(A+\\frac{o(\\Delta x)}{\\Delta x}\\right)=A$，故 $f$ 在 $x_0$ 可导且 $f'(x_0)=A$。",
            "充分性：已知 $\\lim_{\\Delta x\\to 0}\\frac{\\Delta y}{\\Delta x}=f'(x_0)$，由极限与无穷小的关系 $\\frac{\\Delta y}{\\Delta x}=f'(x_0)+\\alpha$，其中 $\\lim_{\\Delta x\\to 0}\\alpha=0$。",
            "故 $\\Delta y=f'(x_0)\\Delta x+\\alpha\\Delta x$；因 $f'(x_0)$ 不依赖于 $\\Delta x$，且 $\\alpha\\Delta x=o(\\Delta x)$，记 $A=f'(x_0)$ 即得可微，$dy=f'(x_0)\\Delta x$。"
          ],
          "source": "第2.4节-函数的微分.pdf",
          "pages": "7、9",
          "exampleIds": [
            "e-2-4-01"
          ]
        },
        {
          "id": "c-2-4-03",
          "sectionId": "dut-2-4",
          "kind": "formula",
          "title": "微分的几何意义",
          "brief": "$dy$ 是切线纵坐标的增量：曲线增量 $\\Delta y=QN$，切线增量 $dy=QP$，两者之差随 $\\Delta x\\to 0$ 是高阶无穷小。",
          "body": [
            "设 $M(x_0,y_0)$ 是曲线上定点，自变量取增量 $\\Delta x$ 得另一点 $N(x_0+\\Delta x,y_0+\\Delta y)$；过 $M$ 作切线 $MT$，倾角 $\\alpha$。",
            "则 $MQ=\\Delta x$，$QN=\\Delta y$，而 $QP=\\tan\\alpha\\cdot MQ=f'(x_0)\\Delta x=dy$。",
            "即：$\\Delta y$ 是曲线上的升高，$dy$ 是切线上的升高；「以直代曲」的误差 $\\Delta y-dy$ 是 $\\Delta x$ 的高阶无穷小。",
            "局部线性化：$L(x)=f(x_0)+f'(x_0)(x-x_0)$ 是 $f$ 在 $x_0$ 处的一次近似；例如 $\\sqrt{1+x}$ 在 $x=0$ 处 $L(x)=1+\\frac x2$，在 $x=3$ 处 $L(x)=2+\\frac14(x-3)$。"
          ],
          "formulas": [
            "dy=QP=f'(x_0)\\Delta x,\\qquad \\Delta y-dy=o(\\Delta x)"
          ],
          "figure": {
            "src": "/figures/differential.svg",
            "caption": "$\\Delta y=QN$ 是曲线的升高，$dy=QP$ 是切线的升高；「以直代曲」的误差 $\\Delta y-dy$ 随 $\\Delta x\\to0$ 是 $\\Delta x$ 的高阶无穷小。"
          },
          "source": "第2.4节-函数的微分.pdf",
          "pages": "11",
          "exampleIds": [
            "e-2-4-01"
          ]
        },
        {
          "id": "c-2-4-04",
          "sectionId": "dut-2-4",
          "kind": "formula",
          "title": "微分公式与微分运算法则",
          "exampleIds": [
            "e-2-4-02",
            "e-2-4-07"
          ],
          "brief": "导数公式两边同乘 $dx$ 即得微分公式；四则运算法则相应化为 $d(u\\pm v)=du\\pm dv$、$d(uv)=v\\,du+u\\,dv$、$d\\left(\\frac uv\\right)=\\frac{v\\,du-u\\,dv}{v^2}$。",
          "body": [
            "基本微分公式：$dC=0$；$d(x^\\mu)=\\mu x^{\\mu-1}dx$；$d(\\sin x)=\\cos x\\,dx$；$d(\\cos x)=-\\sin x\\,dx$；$d(\\tan x)=\\sec^2 x\\,dx$；$d(\\cot x)=-\\csc^2 x\\,dx$；$d(\\sec x)=\\sec x\\tan x\\,dx$；$d(\\csc x)=-\\csc x\\cot x\\,dx$。",
            "$d(a^x)=a^x\\ln a\\,dx$；$d(e^x)=e^x dx$；$d(\\log_a x)=\\frac{dx}{x\\ln a}$；$d(\\ln x)=\\frac{dx}{x}$；$d(\\arcsin x)=\\frac{dx}{\\sqrt{1-x^2}}$；$d(\\arccos x)=-\\frac{dx}{\\sqrt{1-x^2}}$；$d(\\arctan x)=\\frac{dx}{1+x^2}$；$d(\\operatorname{arccot} x)=-\\frac{dx}{1+x^2}$。",
            "运算法则（$u,v$ 均可微）：$d(u\\pm v)=du\\pm dv$；$d(cu)=c\\,du$；$d(uv)=v\\,du+u\\,dv$；$d\\left(\\frac{u}{v}\\right)=\\frac{v\\,du-u\\,dv}{v^2}\\ (v\\neq 0)$。"
          ],
          "formulas": [
            "d(uv)=v\\,du+u\\,dv",
            "d\\left(\\frac{u}{v}\\right)=\\frac{v\\,du-u\\,dv}{v^2}"
          ],
          "derivation": [
            "以积为例：$d(uv)=(uv)'dx=(u'v+uv')dx=(u'dx)v+u(v'dx)=v\\,du+u\\,dv$。"
          ],
          "source": "第2.4节-函数的微分.pdf",
          "pages": "13-15"
        },
        {
          "id": "c-2-4-05",
          "sectionId": "dut-2-4",
          "kind": "theorem",
          "title": "一阶微分形式不变性",
          "brief": "无论 $u$ 是自变量还是中间变量，都有 $dy=f'(u)du$——微分公式的形式不因复合而改变。",
          "body": [
            "设 $y=f(u)$、$u=g(x)$ 均可导，则复合函数 $y=f[g(x)]$ 的微分为 $dy=f'(u)g'(x)dx$。",
            "而 $du=g'(x)dx$，故上式可写成 $dy=f'(u)du$：与 $u$ 为自变量时的形式完全相同。",
            "这一性质叫一阶微分形式不变性。利用它求隐函数的导数有时更方便：对方程两边直接求微分，再解出 $\\frac{dy}{dx}$。"
          ],
          "formulas": [
            "dy=f'(u)\\,du\\quad(u\\text{ 为自变量或中间变量均成立})"
          ],
          "derivation": [
            "由链式法则 $dy=f'(u)g'(x)dx$；又 $du=g'(x)dx$，代入即得 $dy=f'(u)du$。"
          ],
          "exampleIds": [
            "e-2-4-03",
            "e-2-4-06"
          ],
          "source": "第2.4节-函数的微分.pdf",
          "pages": "15-16"
        },
        {
          "id": "c-2-4-06",
          "sectionId": "dut-2-4",
          "kind": "method",
          "title": "微分在近似计算中的应用",
          "brief": "$\\Delta y\\approx dy$ 翻译过来就是 $f(x_0+\\Delta x)\\approx f(x_0)+f'(x_0)\\Delta x$：用切线值代替曲线值。",
          "body": [
            "由 $\\Delta y\\approx f'(x_0)\\Delta x$ 与 $\\Delta y=f(x_0+\\Delta x)-f(x_0)$，得 $f(x_0+\\Delta x)\\approx f(x_0)+f'(x_0)\\Delta x$。",
            "令 $x=x_0+\\Delta x$，得近似公式 $f(x)\\approx f(x_0)+f'(x_0)(x-x_0)$。",
            "使用要点：选 $x_0$ 使 $f(x_0)$ 与 $f'(x_0)$ 都易算，且 $|x-x_0|$ 尽量小；角度必须先化弧度。"
          ],
          "formulas": [
            "f(x_0+\\Delta x)\\approx f(x_0)+f'(x_0)\\Delta x",
            "f(x)\\approx f(x_0)+f'(x_0)(x-x_0)"
          ],
          "tips": [
            "常用近似（$|x|$ 很小）：$(1+x)^\\alpha\\approx 1+\\alpha x$、$\\sin x\\approx x$、$\\tan x\\approx x$、$e^x\\approx 1+x$、$\\ln(1+x)\\approx x$、$\\arctan x\\approx x$，都是 $f(x)\\approx f(0)+f'(0)x$ 的特例（课件六公式）。",
            "使用原则：① $f(x_0)$、$f'(x_0)$ 好算；② $x$ 与 $x_0$ 靠近。角度必须先化弧度。"
          ],
          "exampleIds": [
            "e-2-4-01",
            "e-2-4-04",
            "e2-2-04",
            "e2-2-05"
          ],
          "source": "第2.4节-函数的微分.pdf",
          "pages": "20-22"
        },
        {
          "id": "c-2-4-07",
          "sectionId": "dut-2-4",
          "kind": "method",
          "title": "微分在误差估计中的应用",
          "brief": "由 $|\\Delta y|\\approx|dy|=|f'(x)|\\,|\\Delta x|$，测量误差限 $\\delta_x$ 经公式 $y=f(x)$ 传播为 $\\delta_y\\approx|f'(x)|\\delta_x$。",
          "body": [
            "设某量精确值为 $A$、近似值为 $a$：$|A-a|$ 称为绝对误差，$\\frac{|A-a|}{|a|}$ 称为相对误差。",
            "若 $|A-a|\\le\\delta_A$，则 $\\delta_A$ 称为绝对误差限，$\\frac{\\delta_A}{|a|}$ 称为相对误差限。",
            "直接测量得 $x$（误差限 $\\delta_x$），按 $y=f(x)$ 计算 $y$：$|\\Delta y|\\approx|dy|=|f'(x)|\\,|\\Delta x|\\le|f'(x)|\\delta_x$。",
            "故 $y$ 的绝对误差限约为 $\\delta_y\\approx|f'(x)|\\delta_x$，相对误差限约为 $\\frac{\\delta_y}{|y|}\\approx\\left|\\frac{f'(x)}{f(x)}\\right|\\delta_x$。"
          ],
          "formulas": [
            "\\delta_y\\approx|f'(x)|\\,\\delta_x,\\qquad \\frac{\\delta_y}{|y|}\\approx\\left|\\frac{f'(x)}{f(x)}\\right|\\delta_x"
          ],
          "tips": [
            "相对误差限即「对数导数」$\\left|\\frac{f'}{f}\\right|\\delta_x$：如 $S=\\frac{\\pi}{4}D^2$ 的相对误差限为 $2\\frac{\\delta_D}{D}$，平方使相对误差翻倍。"
          ],
          "exampleIds": [
            "e-2-4-05"
          ],
          "source": "第2.4节-函数的微分.pdf",
          "pages": "23-25"
        }
      ],
      "examples": [
        {
          "id": "e-2-4-01",
          "sectionId": "dut-2-4",
          "label": "例 1",
          "problem": "求函数 $y=x^3$ 当 $x$ 由 $1$ 改变到 $1.01$ 时的微分。",
          "solution": [
            "因为 $dy=3x^2dx$，由题设条件知 $x=1$，$dx=\\Delta x=1.01-1=0.01$。",
            "所以 $dy=3\\times 1^2\\times 0.01=0.03$。"
          ],
          "answer": "$dy=0.03$",
          "source": "函数的微分.pdf",
          "pages": "7"
        },
        {
          "id": "e-2-4-02",
          "sectionId": "dut-2-4",
          "label": "例 2",
          "problem": "设 $y=\\dfrac{e^{2x}}{x^2}$，求其微分 $dy$。",
          "solution": [
            "$dy=d\\left(\\frac{e^{2x}}{x^2}\\right)=\\frac{x^2 d(e^{2x})-e^{2x}d(x^2)}{x^4}=\\frac{x^2\\cdot 2e^{2x}dx-e^{2x}\\cdot 2x\\,dx}{x^4}$。",
            "化简得 $dy=\\frac{2(x-1)e^{2x}}{x^3}dx$。"
          ],
          "answer": "$dy=\\dfrac{2(x-1)e^{2x}}{x^3}\\,dx$",
          "source": "函数的微分.pdf",
          "pages": "10"
        },
        {
          "id": "e-2-4-03",
          "sectionId": "dut-2-4",
          "label": "例 3",
          "problem": "设 $y\\sin x=\\cos(x-y)$，求 $\\dfrac{dy}{dx}$。",
          "solution": [
            "利用一阶微分形式不变性，方程两边求微分：$d(y\\sin x)-d(\\cos(x-y))=0$。",
            "展开：$\\sin x\\,dy+y\\,d(\\sin x)+\\sin(x-y)(dx-dy)=0$，即 $\\sin x\\,dy+y\\cos x\\,dx+\\sin(x-y)(dx-dy)=0$。",
            "解出 $\\frac{dy}{dx}=\\frac{y\\cos x+\\sin(x-y)}{\\sin(x-y)-\\sin x}$。"
          ],
          "answer": "$\\dfrac{dy}{dx}=\\dfrac{y\\cos x+\\sin(x-y)}{\\sin(x-y)-\\sin x}$",
          "source": "函数的微分.pdf",
          "pages": "12"
        },
        {
          "id": "e-2-4-04",
          "sectionId": "dut-2-4",
          "label": "例 4",
          "problem": "利用微分计算 $\\sin 46^\\circ$ 的近似值。",
          "solution": [
            "化为弧度：$46^\\circ=\\frac{\\pi}{4}+\\frac{\\pi}{180}$；取 $f(x)=\\sin x$，$x_0=\\frac{\\pi}{4}$，$\\Delta x=\\frac{\\pi}{180}$。",
            "由公式 $\\sin 46^\\circ=\\sin\\left(\\frac{\\pi}{4}+\\frac{\\pi}{180}\\right)\\approx \\sin\\frac{\\pi}{4}+\\cos\\frac{\\pi}{4}\\cdot\\frac{\\pi}{180}$。",
            "$=\\frac{\\sqrt{2}}{2}+\\frac{\\sqrt{2}}{2}\\cdot\\frac{\\pi}{180}\\approx 0.7071+0.7071\\times 0.0175\\approx 0.7194$。"
          ],
          "answer": "$\\sin 46^\\circ\\approx 0.7194$",
          "source": "函数的微分.pdf",
          "pages": "13"
        },
        {
          "id": "e2-2-04",
          "label": "例 5",
          "problem": "计算 $\\cos 30^\\circ 30'$ 的近似值。",
          "solution": [
            "设 $f(x)=\\cos x$，则 $f'(x)=-\\sin x$。取 $x_0=30^\\circ=\\frac{\\pi}{6}$，$\\Delta x=30'=\\frac{\\pi}{360}$。",
            "由线性近似 $\\cos\\left(\\frac{\\pi}{6}+\\frac{\\pi}{360}\\right)\\approx \\cos\\frac{\\pi}{6}-\\sin\\frac{\\pi}{6}\\cdot\\frac{\\pi}{360}=\\frac{\\sqrt3}{2}-\\frac12\\times 0.0087$。",
            "代入 $\\frac{\\sqrt3}{2}\\approx 0.8660$，得 $\\approx 0.8660-0.0044=0.8616$。"
          ],
          "answer": "$\\cos 30^\\circ 30'\\approx 0.8616$。",
          "editorNote": "课件此页将 $\\cos\\frac{\\pi}{6}$ 误印为 $\\frac{\\sqrt2}{2}$，并据此得 $0.7028$，与真值不符。现按 $\\cos\\frac{\\pi}{6}=\\frac{\\sqrt3}{2}$ 订正，近似值 $0.8616$；方法（一次近似）照录课件。",
          "source": "高等数学上册课件2.ppt",
          "pages": "第 69 页",
          "sectionId": "dut-2-4"
        },
        {
          "id": "e2-2-05",
          "label": "例 6",
          "problem": "充满气的气球半径为 $4\\ \\text{m}$，升空后半径增加了 $10\\ \\text{cm}$，问气球体积近似增加了多少？",
          "solution": [
            "球体积 $V=\\frac43\\pi r^3$，故 $dV=4\\pi r^2\\,dr$。",
            "以 $r=4$、$dr=\\Delta r=0.1$ 代入，$\\Delta V\\approx dV=4\\pi\\times 4^2\\times 0.1=6.4\\pi$。",
            "取 $\\pi\\approx 3.14$ 得 $\\Delta V\\approx 20.096\\ \\text{m}^3$。"
          ],
          "answer": "约 $20.096\\ \\text{m}^3$。",
          "editorNote": "课件末行单位印为 $\\text{m}^2$，体积单位应为 $\\text{m}^3$，其余照录。",
          "source": "高等数学上册课件2.ppt",
          "pages": "第 69 页",
          "sectionId": "dut-2-4"
        },
        {
          "id": "e-2-4-05",
          "sectionId": "dut-2-4",
          "label": "例 7",
          "problem": "测得圆钢截面直径 $D=60.03\\ \\mathrm{mm}$，测量 $D$ 的绝对误差限 $\\delta_D=0.05\\ \\mathrm{mm}$。利用 $S=\\frac{\\pi}{4}D^2$ 计算截面积，试估计面积的误差（课件例 8）。",
          "solution": [
            "$S$ 的绝对误差限：$\\delta_S\\approx|S'(D)|\\delta_D=\\frac{\\pi}{2}D\\,\\delta_D=\\frac{\\pi}{2}\\times 60.03\\times 0.05\\approx 4.715\\ \\mathrm{mm^2}$。",
            "$S$ 的相对误差限：$\\frac{\\delta_S}{|S|}\\approx\\frac{\\frac{\\pi}{2}D\\,\\delta_D}{\\frac{\\pi}{4}D^2}=2\\frac{\\delta_D}{D}=\\frac{2\\times 0.05}{60.03}\\approx 0.17\\%$。"
          ],
          "answer": "$\\delta_S\\approx 4.715\\ \\mathrm{mm^2}$，相对误差限约 $0.17\\%$。",
          "source": "第2.4节-函数的微分.pdf·例8",
          "pages": "25"
        },
        {
          "id": "e-2-4-06",
          "sectionId": "dut-2-4",
          "label": "例 8",
          "problem": "设 $y=\\sin(2x+1)$，求 $dy$（课件例 3，两种解法）。",
          "solution": [
            "解法一：先求导 $y'=2\\cos(2x+1)$，故 $dy=2\\cos(2x+1)\\,dx$。",
            "解法二（形式不变性）：设 $y=\\sin u$，$u=2x+1$，则 $dy=\\cos u\\,du=\\cos(2x+1)\\,d(2x+1)=2\\cos(2x+1)\\,dx$。",
            "两法结果一致：不论 $u$ 是自变量还是中间变量，$dy=f'(u)du$ 形式相同。"
          ],
          "answer": "$dy=2\\cos(2x+1)\\,dx$。",
          "source": "第2.4节-函数的微分.pdf·例3",
          "pages": "16"
        },
        {
          "id": "e-2-4-07",
          "sectionId": "dut-2-4",
          "label": "例 9",
          "problem": "在括号中填入适当的函数使等式成立（课件例 6）：⑴ $d(\\quad)=\\cos\\omega t\\,dt$；⑵ $d(\\sin x^2)=(\\quad)\\,d(\\sqrt{x})$。",
          "solution": [
            "⑴ 因 $d(\\sin\\omega t)=\\omega\\cos\\omega t\\,dt$，故 $\\cos\\omega t\\,dt=d\\left(\\frac{1}{\\omega}\\sin\\omega t\\right)$，填 $\\frac{1}{\\omega}\\sin\\omega t+C$（$C$ 为任意常数）。",
            "⑵ $\\frac{d(\\sin x^2)}{d(\\sqrt{x})}=\\frac{2x\\cos x^2\\,dx}{\\frac{1}{2\\sqrt{x}}\\,dx}=4x\\sqrt{x}\\cos x^2$，故填 $4x\\sqrt{x}\\cos x^2$。"
          ],
          "answer": "⑴ $\\frac{1}{\\omega}\\sin\\omega t+C$；⑵ $4x\\sqrt{x}\\cos x^2$。",
          "source": "第2.4节-函数的微分.pdf·例6",
          "pages": "18"
        }
      ]
    },
    {
      "id": "dut-2-5",
      "chapterId": "dut-ch2",
      "number": "2.5",
      "title": "高阶导数与高阶微分",
      "intro": "高阶导数是导数的导数：常见函数的 n 阶导数公式、Leibniz 公式与高阶微分。",
      "sources": [
        "第2.5节-高阶导数与高阶微分.pdf",
        "高等数学-高阶导数高阶微分1.pdf"
      ],
      "cards": [
        {
          "id": "c-2-3-01",
          "sectionId": "dut-2-5",
          "kind": "definition",
          "title": "高阶导数的定义",
          "brief": "导数的导数：二阶导数记 $y''$ 或 $\\frac{d^2y}{dx^2}$，依此类推得 $n$ 阶导数 $y^{(n)}$；二阶及以上统称高阶导数。",
          "body": [
            "$y'=f'(x)$ 的导数称为 $y=f(x)$ 的二阶导数，记作 $y''$ 或 $\\frac{d^2y}{dx^2}$，即 $y''=(y')'$，$\\frac{d^2y}{dx^2}=\\frac{d}{dx}\\left(\\frac{dy}{dx}\\right)$；原来的导数称为一阶导数。",
            "二阶导数的导数叫三阶导数，记 $y'''$ 或 $\\frac{d^3y}{dx^3}$；$(n-1)$ 阶导数的导数叫 $n$ 阶导数，记 $y^{(n)}$ 或 $\\frac{d^ny}{dx^n}$。",
            "二阶及以上的导数称为高阶导数。四阶起不再用撇号，改用括号上标 $(n)$，以免与幂次混淆。"
          ],
          "formulas": [
            "y^{(n)}=\\left(y^{(n-1)}\\right)',\\qquad \\frac{d^ny}{dx^n}=\\frac{d}{dx}\\left(\\frac{d^{n-1}y}{dx^{n-1}}\\right)"
          ],
          "tips": [
            "物理意义：位移的一阶导是速度、二阶导是加速度——高阶导数刻画「变化率的变化率」。"
          ],
          "source": "第2.5节-高阶导数与高阶微分.pdf",
          "pages": "4-5",
          "exampleIds": [
            "ex-dut-2-5-1"
          ]
        },
        {
          "id": "c-2-3-03",
          "sectionId": "dut-2-5",
          "kind": "formula",
          "title": "常见函数的 n 阶导数",
          "brief": "指数函数求导「形状不变」，正弦余弦「每求导一次相位加 $\\frac{\\pi}{2}$」，幂函数「逐次降幂」，对数「阶乘带交错号」。",
          "body": [
            "$(a^x)^{(n)}=a^x\\ln^n a\\ (a>0,a\\neq 1)$；$(e^x)^{(n)}=e^x$。",
            "$[\\ln(1+x)]^{(n)}=(-1)^{n-1}\\frac{(n-1)!}{(1+x)^n}$。",
            "$(\\sin x)^{(n)}=\\sin\\left(x+n\\cdot\\frac{\\pi}{2}\\right)$；$(\\cos x)^{(n)}=\\cos\\left(x+n\\cdot\\frac{\\pi}{2}\\right)$。",
            "$(x^\\mu)^{(n)}=\\mu(\\mu-1)(\\mu-2)\\cdots(\\mu-n+1)x^{\\mu-n}$；特别地 $(x^n)^{(n)}=n!$，$(x^n)^{(n+1)}=0$。",
            "$\\left(\\frac{1}{a+x}\\right)^{(n)}=\\frac{(-1)^n n!}{(a+x)^{n+1}}$；$\\left(\\frac{1}{1-x}\\right)^{(n)}=\\frac{n!}{(1-x)^{n+1}}$；$[\\ln(1-x)]^{(n)}=-\\frac{(n-1)!}{(1-x)^n}$（课件例 3、4）。"
          ],
          "formulas": [
            "(e^x)^{(n)}=e^x,\\qquad (\\sin x)^{(n)}=\\sin\\left(x+\\frac{n\\pi}{2}\\right)",
            "[\\ln(1+x)]^{(n)}=(-1)^{n-1}\\frac{(n-1)!}{(1+x)^n}",
            "(x^\\mu)^{(n)}=\\mu(\\mu-1)\\cdots(\\mu-n+1)x^{\\mu-n}"
          ],
          "tips": [
            "这五个公式是泰勒公式系数与莱布尼兹公式计算的直接原料，建议与基本导数表一起熟记。",
            "正弦的 $n$ 阶导可用「求导四次一循环」验证：$\\sin\\to\\cos\\to-\\sin\\to-\\cos\\to\\sin$。"
          ],
          "source": "第2.5节-高阶导数与高阶微分.pdf",
          "pages": "6-13",
          "exampleIds": [
            "ex-dut-2-5-1",
            "ex-dut-2-5-3",
            "ex-dut-2-5-4",
            "ex-dut-2-5-6"
          ]
        },
        {
          "id": "c-2-3-04",
          "sectionId": "dut-2-5",
          "kind": "formula",
          "title": "莱布尼兹公式：乘积的 n 阶导数",
          "brief": "$(uv)^{(n)}$ 的展开与二项式定理同构：系数是组合数 $C_n^k$，两个因子「分担」$n$ 次求导。",
          "body": [
            "若 $u,v$ 均具有 $n$ 阶导数，则 $(u\\pm v)^{(n)}=u^{(n)}\\pm v^{(n)}$，$(cu)^{(n)}=cu^{(n)}$。",
            "莱布尼兹公式：$(uv)^{(n)}=u^{(n)}v+nu^{(n-1)}v'+\\frac{n(n-1)}{2!}u^{(n-2)}v''+\\cdots+\\frac{n(n-1)\\cdots(n-k+1)}{k!}u^{(n-k)}v^{(k)}+\\cdots+uv^{(n)}=\\sum_{k=0}^{n}C_n^k u^{(n-k)}v^{(k)}$。",
            "使用时把「求导后变简单」的因子（如多项式）放在 $v$ 的位置：它求导若干次后为零，级数只剩前几项。"
          ],
          "formulas": [
            "(uv)^{(n)}=\\sum_{k=0}^{n}C_n^k\\,u^{(n-k)}v^{(k)}"
          ],
          "tips": [
            "与二项式 $(a+b)^n=\\sum C_n^k a^{n-k}b^k$ 对照记忆：把「幂次」换成「求导次数」。"
          ],
          "source": "第2.5节-高阶导数与高阶微分.pdf",
          "pages": "17-18",
          "exampleIds": [
            "ex-dut-2-5-2",
            "ex-dut-2-5-5"
          ]
        },
        {
          "id": "c-2-3-05",
          "sectionId": "dut-2-5",
          "kind": "definition",
          "title": "高阶微分",
          "brief": "微分的微分：$d^2y=d(dy)=f''(x)dx^2$；一般地 $d^ny=f^{(n)}(x)dx^n$（$x$ 为自变量时）。",
          "body": [
            "一阶微分 $dy=f'(x)dx$；对 $dy$ 再求微分（$dx$ 视为常量）：$d(dy)=d(f'(x)dx)=f''(x)(dx)^2$，称为二阶微分，记作 $d^2y$，$(dx)^2$ 记作 $dx^2$。",
            "类似地，$(n-1)$ 阶微分 $d^{n-1}y=f^{(n-1)}(x)dx^{n-1}$ 的微分 $d^ny=f^{(n)}(x)dx^n$ 称为 $n$ 阶微分；二阶及以上称为高阶微分。",
            "由此 $\\frac{d^ny}{dx^n}=f^{(n)}(x)$：导数记号之所以写成「商」的形式，正因为高阶微分与 $dx^n$ 相除即得高阶导数（$x$ 为自变量时）。"
          ],
          "formulas": [
            "d^ny=f^{(n)}(x)\\,dx^n"
          ],
          "tips": [
            "注意 $dx^2$ 表示 $(dx)^2$，而 $d(x^2)$ 表示 $x^2$ 的微分，两者完全不同。",
            "课件符号辨析：$dy^2=(dy)^2$ 是一阶微分的平方；$d^2y$ 是二阶微分；$d(y^2)=2y\\,dy$ 是 $y^2$ 的一阶微分。如 $y=x^2$：$d^2y=2dx^2$，$dy^2=4x^2dx^2$，$d(y^2)=4x^3dx$。",
            "高阶微分形式不变性不成立：$u$ 为中间变量时 $d^2y=f''(u)du^2+f'(u)d^2u$，多出一项（课件例 13：$y=\\sin u$ 与 $y=\\sin x^2$ 的二阶微分不同）。"
          ],
          "source": "第2.5节-高阶导数与高阶微分.pdf",
          "pages": "23-27",
          "exampleIds": [
            "ex-dut-2-5-1",
            "ex-dut-2-5-7"
          ]
        }
      ],
      "examples": [
        {
          "id": "ex-dut-2-5-1",
          "sectionId": "dut-2-5",
          "label": "例 1",
          "problem": "求 $y=\\sin x$ 的 $n$ 阶导数，并写出 $y=e^x$ 的 $n$ 阶微分。",
          "solution": [
            "每求导一次相位加 $\\frac{\\pi}{2}$：$(\\sin x)^{(n)}=\\sin\\left(x+\\frac{n\\pi}{2}\\right)$。",
            "$(e^x)^{(n)}=e^x$，故 $n$ 阶微分 $d^ny=(e^x)^{(n)}dx^n=e^x\\,dx^n$。"
          ],
          "answer": "$(\\sin x)^{(n)}=\\sin\\left(x+\\frac{n\\pi}{2}\\right)$；$d^n(e^x)=e^x\\,dx^n$。",
          "source": "高等数学-高阶导数高阶微分1.pdf"
        },
        {
          "id": "ex-dut-2-5-2",
          "sectionId": "dut-2-5",
          "label": "例 2",
          "problem": "用莱布尼兹公式求 $y=x^2 e^x$ 的 $n$ 阶导数（$n\\ge 2$）。",
          "solution": [
            "取 $u=e^x$，$v=x^2$，则 $v'=2x$，$v''=2$，$v^{(k)}=0\\ (k\\ge 3)$，级数只剩前三项。",
            "$(uv)^{(n)}=u^{(n)}v+nu^{(n-1)}v'+\\frac{n(n-1)}{2}u^{(n-2)}v''=e^x x^2+2nxe^x+n(n-1)e^x$。"
          ],
          "answer": "$y^{(n)}=e^x\\left[x^2+2nx+n(n-1)\\right]$。",
          "source": "高等数学-高阶导数高阶微分1.pdf"
        },
        {
          "id": "ex-dut-2-5-3",
          "sectionId": "dut-2-5",
          "label": "例 3",
          "problem": "设 $y=\\dfrac{1}{x^2+2x-3}$，求 $y^{(n)}$（课件例 6）。",
          "solution": [
            "先部分分式：$x^2+2x-3=(x-1)(x+3)$，$y=\\frac{1}{4}\\left(\\frac{1}{x-1}-\\frac{1}{x+3}\\right)$。",
            "用公式 $\\left(\\frac{1}{a+x}\\right)^{(n)}=\\frac{(-1)^n n!}{(a+x)^{n+1}}$。",
            "$y^{(n)}=\\frac{(-1)^n n!}{4}\\left[\\frac{1}{(x-1)^{n+1}}-\\frac{1}{(x+3)^{n+1}}\\right]$。"
          ],
          "answer": "$y^{(n)}=\\dfrac{(-1)^n n!}{4}\\left[\\dfrac{1}{(x-1)^{n+1}}-\\dfrac{1}{(x+3)^{n+1}}\\right]$。",
          "source": "第2.5节-高阶导数与高阶微分.pdf·例6"
        },
        {
          "id": "ex-dut-2-5-4",
          "sectionId": "dut-2-5",
          "label": "例 4",
          "problem": "设 $y=\\ln\\dfrac{x}{x^2-4}$，求 $y^{(n)}$（课件例 7）。",
          "solution": [
            "先拆对数：$y=\\ln x-\\ln(x-2)-\\ln(x+2)$。",
            "用公式 $[\\ln(1+x)]^{(n)}=(-1)^{n-1}\\frac{(n-1)!}{(1+x)^n}$，平移后 $[\\ln(x-a)]^{(n)}=(-1)^{n-1}\\frac{(n-1)!}{(x-a)^n}$。",
            "$y^{(n)}=(-1)^{n-1}(n-1)!\\left[\\frac{1}{x^n}-\\frac{1}{(x-2)^n}-\\frac{1}{(x+2)^n}\\right]$。"
          ],
          "answer": "$y^{(n)}=(-1)^{n-1}(n-1)!\\left[\\dfrac{1}{x^n}-\\dfrac{1}{(x-2)^n}-\\dfrac{1}{(x+2)^n}\\right]$。",
          "source": "第2.5节-高阶导数与高阶微分.pdf·例7"
        },
        {
          "id": "ex-dut-2-5-5",
          "sectionId": "dut-2-5",
          "label": "例 5",
          "problem": "设 $y=x^2 e^{2x}$，求 $y^{(20)}$（课件例 9）。",
          "solution": [
            "取 $u=e^{2x}$，$v=x^2$（多项式作 $v$）：$u^{(k)}=2^k e^{2x}$；$v'=2x$，$v''=2$，$v^{(k)}=0\\ (k\\ge 3)$。",
            "莱布尼兹公式只剩前三项：$y^{(20)}=C_{20}^0 u^{(20)}v+C_{20}^1 u^{(19)}v'+C_{20}^2 u^{(18)}v''$。",
            "$=2^{20}e^{2x}x^2+20\\cdot 2^{19}e^{2x}\\cdot 2x+\\frac{20\\times 19}{2}\\cdot 2^{18}e^{2x}\\cdot 2=2^{20}e^{2x}(x^2+20x+95)$。"
          ],
          "answer": "$y^{(20)}=2^{20}e^{2x}(x^2+20x+95)$。",
          "source": "第2.5节-高阶导数与高阶微分.pdf·例9"
        },
        {
          "id": "ex-dut-2-5-6",
          "sectionId": "dut-2-5",
          "label": "例 6",
          "problem": "设 $y=\\sin^6 x+\\cos^6 x$，求 $y^{(n)}$（课件练习）。",
          "solution": [
            "先化简：$y=(\\sin^2 x+\\cos^2 x)^3-3\\sin^2 x\\cos^2 x(\\sin^2 x+\\cos^2 x)=1-3\\sin^2 x\\cos^2 x$。",
            "$=1-\\frac{3}{4}\\sin^2 2x=1-\\frac{3}{4}\\cdot\\frac{1-\\cos 4x}{2}=\\frac{5}{8}+\\frac{3}{8}\\cos 4x$。",
            "常数项求导为零，$(\\cos 4x)^{(n)}=4^n\\cos\\left(4x+\\frac{n\\pi}{2}\\right)$，故 $y^{(n)}=\\frac{3}{8}\\cdot 4^n\\cos\\left(4x+\\frac{n\\pi}{2}\\right)$。"
          ],
          "answer": "$y^{(n)}=\\dfrac{3}{8}\\cdot 4^n\\cos\\left(4x+\\dfrac{n\\pi}{2}\\right)$。",
          "source": "第2.5节-高阶导数与高阶微分.pdf·练习"
        },
        {
          "id": "ex-dut-2-5-7",
          "sectionId": "dut-2-5",
          "label": "例 7",
          "problem": "⑴ 设 $y=\\sin u$，求 $d^2y$（分 $u$ 为自变量与中间变量两种情形）；⑵ 设 $y=\\sin x^2$，求 $d^2y$（课件例 13）。",
          "solution": [
            "⑴ $u$ 为自变量：$d^2y=y''_{uu}\\,du^2=-\\sin u\\,du^2$。",
            "$u$ 为中间变量（$u=\\varphi(x)$）：$d^2y=f''(u)du^2+f'(u)d^2u=-\\sin u\\,du^2+\\cos u\\,d^2u$，多出一项——高阶微分不具有形式不变性。",
            "⑵ $y'=2x\\cos x^2$，$y''=2\\cos x^2-4x^2\\sin x^2$，故 $d^2y=(2\\cos x^2-4x^2\\sin x^2)\\,dx^2$。"
          ],
          "answer": "⑴ 自变量：$-\\sin u\\,du^2$；中间变量：$-\\sin u\\,du^2+\\cos u\\,d^2u$。⑵ $d^2y=(2\\cos x^2-4x^2\\sin x^2)dx^2$。",
          "source": "第2.5节-高阶导数与高阶微分.pdf·例13"
        }
      ]
    },
    {
      "id": "dut-2-6",
      "chapterId": "dut-ch2",
      "number": "2.6",
      "title": "隐函数及由参数方程所确定的函数的求导法则",
      "intro": "方程两端求导解出 y′、对数求导法；参数式求导与二阶导数；极坐标方程化参数式求导。",
      "sources": [
        "求导法则.pdf",
        "高等数学-高阶导数高阶微分1.pdf",
        "第2.6节-隐函数与参数方程求导(1).pdf",
        "第2.6节-参数方程求导(2).pdf"
      ],
      "cards": [
        {
          "id": "c-2-2-06",
          "sectionId": "dut-2-6",
          "kind": "method",
          "title": "隐函数的求导法则",
          "brief": "方程 $F(x,y)=0$ 确定的函数不必解出 $y$：两边同时对 $x$ 求导，把 $y$ 看作 $x$ 的函数（遇 $y$ 就乘 $y'$），再解出 $y'$。",
          "body": [
            "若由方程 $F(x,y)=0$ 可确定 $y$ 是 $x$ 的函数，则称此函数为隐函数；能解出 $y=f(x)$ 的称为显函数。",
            "隐函数的显化：如 $x^2+y^2-1=0$ 可解出 $y=\\pm\\sqrt{1-x^2}$；但 $e^y+xy-e=0$ 等不易或不能显化，此时直接对方程求导。",
            "方法：方程两边对 $x$ 求导，得到含 $y'$ 的方程 $\\frac{d}{dx}F(x,y)=0$，再从中解出 $y'$。",
            "关键意识：$y$ 是 $x$ 的函数，故对含 $y$ 的项求导时必须用链式法则，例如 $(y^2)'=2y\\cdot y'$、$(e^y)'=e^y y'$。"
          ],
          "tips": [
            "隐函数求导的结果中通常同时含 $x$ 与 $y$，这是正常的，不必（也往往不能）把 $y$ 消掉。",
            "求二阶导时，对已含 $y'$ 的方程再求导一次，并把一阶导结果代入。",
            "求某点导数值时，先由原方程定出该点的 $y$，再代入 $y'$ 表达式。"
          ],
          "source": "第2.6节-隐函数与参数方程求导(1).pdf",
          "pages": "3-9",
          "exampleIds": [
            "e-2-3-01",
            "ex-dut-2-6-1",
            "ex-dut-2-6-2",
            "ex-dut-2-6-3"
          ]
        },
        {
          "id": "c-2-2-07",
          "sectionId": "dut-2-6",
          "kind": "method",
          "title": "对数求导法",
          "brief": "先取对数把「乘除、乘方」化成「加减、乘法」，再按隐函数求导；特别适合幂指函数与多因子乘积。",
          "body": [
            "方法：在给定函数两边取自然对数，然后按隐函数求导法则求出 $y'$（左边出现 $\\frac{y'}{y}$）。",
            "幂指函数 $y=u(x)^{v(x)}$：取对数得 $\\ln y=v(x)\\ln u(x)$，求导得 $\\frac{y'}{y}=v'\\ln u+\\frac{u'v}{u}$，故 $y'=u^v\\left(v'\\ln u+\\frac{u'v}{u}\\right)$。",
            "多个因子相乘、相除或带根式的函数，取对数后各项拆成加减，求导大幅简化。"
          ],
          "formulas": [
            "y=u^v\\ \\Rightarrow\\ y'=u^v\\left(v'\\ln u+\\frac{u'v}{u}\\right)"
          ],
          "tips": [
            "幂指函数既不是幂函数也不是指数函数，两个基本公式都不能直接套，必须取对数或写成 $e^{v\\ln u}$。",
            "取对数默认 $y>0$；对一般情形可先取 $\\ln|y|$，结论形式不变。"
          ],
          "exampleIds": [
            "e-2-2-01",
            "ex-dut-2-6-4"
          ],
          "source": "第2.6节-隐函数与参数方程求导(1).pdf",
          "pages": "11"
        },
        {
          "id": "c-2-3-02",
          "sectionId": "dut-2-6",
          "kind": "formula",
          "title": "隐函数与参数式函数的高阶导数",
          "brief": "隐函数：对含 $y'$ 的方程再求导一次；参数式：对 $\\frac{\\psi'(t)}{\\varphi'(t)}$ 再套一次参数求导，分母出现 $\\varphi'^3$。",
          "body": [
            "隐函数：先两边对 $x$ 求导解出 $y'$，再对所得方程两边对 $x$ 求导（注意 $y,y'$ 都是 $x$ 的函数），解出 $y''$；求某点值时先由原方程定出该点的 $y$ 与 $y'$。",
            "参数式：对 $\\frac{dy}{dx}=\\frac{\\psi'(t)}{\\varphi'(t)}$ 用链式法则再对 $x$ 求导：$\\frac{d^2y}{dx^2}=\\frac{\\frac{d}{dt}\\left(\\frac{\\psi'(t)}{\\varphi'(t)}\\right)}{\\frac{dx}{dt}}=\\frac{\\varphi'(t)\\psi''(t)-\\psi'(t)\\varphi''(t)}{\\varphi'^3(t)}$。"
          ],
          "formulas": [
            "\\frac{d^2y}{dx^2}=\\frac{\\varphi'\\psi''-\\psi'\\varphi''}{\\varphi'^3}"
          ],
          "tips": [
            "参数式二阶导最常见的错误是写成 $\\frac{\\psi''(t)}{\\varphi''(t)}$——分子分母分别求二阶导是错的，必须对「一阶导整体」再求导并除以 $\\varphi'(t)$。"
          ],
          "exampleIds": [
            "e-2-3-01",
            "ex-dut-2-6-2",
            "ex-dut-2-6-3",
            "ex-dut-2-6-7",
            "ex-dut-2-6-8"
          ],
          "source": "第2.6节-隐函数与参数方程求导(1).pdf；第2.6节-参数方程求导(2).pdf",
          "pages": "7-9；9-12"
        },
        {
          "id": "c-2-2-08",
          "sectionId": "dut-2-6",
          "kind": "formula",
          "title": "参数式函数与极坐标的求导公式",
          "brief": "参数方程求导 = 「$y$ 对 $t$ 的导数」除以「$x$ 对 $t$ 的导数」；极坐标先化成参数方程再套同一公式。",
          "body": [
            "参数方程 $x=\\varphi(t),\\ y=\\psi(t)$ 确定 $y=y(x)$，若 $\\varphi,\\psi$ 可导且 $\\varphi'(t)\\neq 0$（$x=\\varphi(t)$ 有单调反函数 $t=\\varphi^{-1}(x)$），则 $\\frac{dy}{dx}=\\frac{\\frac{dy}{dt}}{\\frac{dx}{dt}}=\\frac{\\psi'(t)}{\\varphi'(t)}$。",
            "推导：把 $y=\\psi[\\varphi^{-1}(x)]$ 看成复合函数，由复合函数与反函数求导法则 $\\frac{dy}{dx}=\\frac{dy}{dt}\\cdot\\frac{dt}{dx}=\\frac{dy}{dt}\\Big/\\frac{dx}{dt}$。",
            "极坐标系：取定点 $O$（极点）与射线 $Ox$（极轴），点 $M$ 由极径 $r=|OM|$ 和极角 $\\theta$ 确定；与直角坐标的关系为 $x=r\\cos\\theta,\\ y=r\\sin\\theta\\ \\Leftrightarrow\\ r=\\sqrt{x^2+y^2},\\ \\theta=\\arctan\\frac{y}{x}$。",
            "极坐标方程 $r=r(\\theta)$ 化为参数方程 $x=r(\\theta)\\cos\\theta,\\ y=r(\\theta)\\sin\\theta$（以 $\\theta$ 为参数），代入得 $\\frac{dy}{dx}=\\frac{r'\\sin\\theta+r\\cos\\theta}{r'\\cos\\theta-r\\sin\\theta}$。"
          ],
          "formulas": [
            "\\frac{dy}{dx}=\\frac{\\psi'(t)}{\\varphi'(t)}",
            "\\frac{dy}{dx}=\\frac{r'\\sin\\theta+r\\cos\\theta}{r'\\cos\\theta-r\\sin\\theta}"
          ],
          "tips": [
            "参数式求导后结果仍是 $t$ 的函数；若题目要求用 $x$ 表示，需回代参数关系。",
            "极坐标公式的分子分母就是乘积求导法则展开的结果，不必死记。",
            "常见极坐标曲线：阿基米德螺线 $r=a\\theta$、心形线 $r=a(1+\\cos\\theta)$ 或 $r=a(1-\\sin\\theta)$、双扭线 $r^2=a^2\\cos 2\\theta$、三叶玫瑰线 $r=a\\sin 3\\theta$。"
          ],
          "source": "第2.6节-参数方程求导(2).pdf",
          "pages": "4-16",
          "exampleIds": [
            "ex-dut-2-6-5",
            "ex-dut-2-6-6",
            "ex-dut-2-6-8",
            "ex-dut-2-6-9"
          ]
        }
      ],
      "examples": [
        {
          "id": "e-2-2-01",
          "sectionId": "dut-2-6",
          "label": "例 1",
          "problem": "用对数求导法求幂指函数 $y=u(x)^{v(x)}$ 的导数。",
          "solution": [
            "两边取自然对数：$\\ln y(x)=v(x)\\ln u(x)$。",
            "两边对 $x$ 求导：$\\frac{1}{y}y'=v'\\ln u+\\frac{u'v}{u}$。",
            "解出 $y'=u^v\\left(v'\\ln u+\\frac{u'v}{u}\\right)$。"
          ],
          "answer": "$y'=u(x)^{v(x)}\\left(v'(x)\\ln u(x)+\\frac{u'(x)v(x)}{u(x)}\\right)$",
          "source": "求导法则.pdf",
          "pages": "12"
        },
        {
          "id": "e-2-3-01",
          "sectionId": "dut-2-6",
          "label": "例 2",
          "problem": "方程 $e^x-e^y=xy$ 确定了 $y$ 是 $x$ 的函数，求 $\\frac{d^2y}{dx^2}\\Big|_{x=0}$。",
          "solution": [
            "方程两边对 $x$ 求导：$e^x-e^y\\cdot y'=y+xy'$，解得 $y'=\\frac{e^x-y}{e^y+x}$。",
            "两边再对 $x$ 求导：$y''=\\frac{(e^x-y')(e^y+x)-(e^x-y)(e^y y'+1)}{(e^y+x)^2}$。",
            "当 $x=0$ 时，由原方程知 $y=0$，从而 $\\frac{dy}{dx}\\Big|_{x=0}=1$；代入上式得 $\\frac{d^2y}{dx^2}\\Big|_{x=0}=-2$。"
          ],
          "answer": "$\\dfrac{d^2y}{dx^2}\\Big|_{x=0}=-2$",
          "source": "高等数学-高阶导数高阶微分1.pdf",
          "pages": "4"
        },
        {
          "id": "ex-dut-2-6-1",
          "sectionId": "dut-2-6",
          "label": "例 3",
          "problem": "求由方程 $e^y+xy-e=0$ 所确定的隐函数 $y=f(x)$ 的导数 $\\frac{dy}{dx}$，并求 $\\frac{dy}{dx}\\Big|_{x=0}$。",
          "solution": [
            "方程两边对 $x$ 求导（$y$ 看作 $x$ 的函数）：$e^y\\cdot y'+y+x\\cdot y'=0$。",
            "解出 $y'=\\frac{-y}{x+e^y}$。",
            "由原方程，当 $x=0$ 时 $e^y-e=0$，得 $y=1$；代入得 $\\frac{dy}{dx}\\Big|_{x=0}=\\frac{-1}{0+e}=-\\frac{1}{e}$。"
          ],
          "answer": "$y'=-\\dfrac{y}{x+e^y}$，$\\dfrac{dy}{dx}\\Big|_{x=0}=-\\dfrac{1}{e}$",
          "source": "第2.6节-隐函数与参数方程求导(1).pdf",
          "pages": "5"
        },
        {
          "id": "ex-dut-2-6-2",
          "sectionId": "dut-2-6",
          "label": "例 4",
          "problem": "求由方程 $x-y+\\frac{1}{2}\\sin y=0$ 所确定的隐函数 $y=f(x)$ 的二阶导数 $\\frac{d^2y}{dx^2}$。",
          "solution": [
            "方程两边对 $x$ 求导：$1-y'+\\frac{1}{2}\\cos y\\cdot y'=0$，解得 $y'=\\frac{2}{2-\\cos y}$。",
            "再对 $x$ 求导：$y''=\\frac{-2(2-\\cos y)'}{(2-\\cos y)^2}=\\frac{-2\\sin y\\cdot y'}{(2-\\cos y)^2}$。",
            "代入 $y'=\\frac{2}{2-\\cos y}$，得 $y''=\\frac{-2\\sin y}{(2-\\cos y)^2}\\cdot\\frac{2}{2-\\cos y}=\\frac{-4\\sin y}{(2-\\cos y)^3}$。"
          ],
          "answer": "$\\dfrac{d^2y}{dx^2}=-\\dfrac{4\\sin y}{(2-\\cos y)^3}$",
          "source": "第2.6节-隐函数与参数方程求导(1).pdf",
          "pages": "8"
        },
        {
          "id": "ex-dut-2-6-3",
          "sectionId": "dut-2-6",
          "label": "例 5",
          "problem": "设 $x^4-xy+y^4=1$，求 $y''$ 在点 $(0,1)$ 处的值。",
          "solution": [
            "方程两边对 $x$ 求导：$4x^3-y-xy'+4y^3y'=0$。代入 $x=0,y=1$：$-1+4y'=0$，得 $y'(0)=\\frac{1}{4}$。",
            "上式两边再对 $x$ 求导：$12x^2-2y'-xy''+12y^2(y')^2+4y^3y''=0$。",
            "代入 $x=0,y=1,y'=\\frac{1}{4}$：$-\\frac{1}{2}+12\\cdot\\frac{1}{16}+4y''=0$，即 $\\frac{1}{4}+4y''=0$，得 $y''(0)=-\\frac{1}{16}$。"
          ],
          "answer": "$y''\\big|_{(0,1)}=-\\dfrac{1}{16}$",
          "source": "第2.6节-隐函数与参数方程求导(1).pdf",
          "pages": "10"
        },
        {
          "id": "ex-dut-2-6-4",
          "sectionId": "dut-2-6",
          "label": "例 6",
          "problem": "设 $x^y=y^x$（$x>0,x\\neq 1,y>0,y\\neq 1$），用对数求导法求 $y'$。",
          "solution": [
            "两边取对数：$y\\ln x=x\\ln y$。",
            "两边对 $x$ 求导：$y'\\ln x+\\frac{y}{x}=\\ln y+\\frac{x y'}{y}$。",
            "整理：$y'\\left(\\ln x-\\frac{x}{y}\\right)=\\ln y-\\frac{y}{x}$，解得 $y'=\\frac{\\ln y-\\frac{y}{x}}{\\ln x-\\frac{x}{y}}=\\frac{xy\\ln y-y^2}{xy\\ln x-x^2}$。"
          ],
          "answer": "$y'=\\dfrac{xy\\ln y-y^2}{xy\\ln x-x^2}$",
          "source": "第2.6节-隐函数与参数方程求导(1).pdf",
          "pages": "11"
        },
        {
          "id": "ex-dut-2-6-5",
          "sectionId": "dut-2-6",
          "label": "例 7",
          "problem": "已知椭圆参数方程 $x=a\\cos\\theta,\\ y=b\\sin\\theta$，求椭圆在 $\\theta=\\frac{\\pi}{4}$ 相应点处的切线方程。",
          "solution": [
            "$\\theta=\\frac{\\pi}{4}$ 时，切点 $M_0\\left(\\frac{\\sqrt{2}}{2}a,\\frac{\\sqrt{2}}{2}b\\right)$。",
            "切线斜率 $\\frac{dy}{dx}=\\frac{dy/d\\theta}{dx/d\\theta}=\\frac{b\\cos\\theta}{-a\\sin\\theta}\\Big|_{\\theta=\\pi/4}=-\\frac{b}{a}$。",
            "点斜式：$y-\\frac{\\sqrt{2}}{2}b=-\\frac{b}{a}\\left(x-\\frac{\\sqrt{2}}{2}a\\right)$，化简得 $bx+ay-\\sqrt{2}ab=0$。"
          ],
          "answer": "$bx+ay-\\sqrt{2}\\,ab=0$",
          "source": "第2.6节-参数方程求导(2).pdf",
          "pages": "7"
        },
        {
          "id": "ex-dut-2-6-6",
          "sectionId": "dut-2-6",
          "label": "例 8",
          "problem": "求摆线 $x=a(\\theta-\\sin\\theta),\\ y=a(1-\\cos\\theta)$ 在 $\\theta=\\frac{\\pi}{2}$ 处的切线方程。",
          "solution": [
            "$\\theta=\\frac{\\pi}{2}$ 时，$x=a\\left(\\frac{\\pi}{2}-1\\right)$，$y=a$。",
            "$\\frac{dy}{dx}=\\frac{a\\sin\\theta}{a(1-\\cos\\theta)}=\\frac{\\sin\\theta}{1-\\cos\\theta}\\Big|_{\\theta=\\pi/2}=1$。",
            "切线：$y-a=x-a\\left(\\frac{\\pi}{2}-1\\right)$，即 $y=x+a\\left(2-\\frac{\\pi}{2}\\right)$。"
          ],
          "answer": "$y=x+a\\left(2-\\dfrac{\\pi}{2}\\right)$",
          "source": "第2.6节-参数方程求导(2).pdf",
          "pages": "8"
        },
        {
          "id": "ex-dut-2-6-7",
          "sectionId": "dut-2-6",
          "label": "例 9",
          "problem": "求摆线 $x=a(\\theta-\\sin\\theta),\\ y=a(1-\\cos\\theta)$ 所确定函数的二阶导数 $\\frac{d^2y}{dx^2}$。",
          "solution": [
            "一阶导：$\\frac{dy}{dx}=\\frac{\\sin\\theta}{1-\\cos\\theta}$。",
            "$\\frac{d^2y}{dx^2}=\\frac{\\frac{d}{d\\theta}\\left(\\frac{\\sin\\theta}{1-\\cos\\theta}\\right)}{\\frac{dx}{d\\theta}}=\\frac{\\cos\\theta(1-\\cos\\theta)-\\sin^2\\theta}{(1-\\cos\\theta)^2}\\cdot\\frac{1}{a(1-\\cos\\theta)}$。",
            "分子 $\\cos\\theta-\\cos^2\\theta-\\sin^2\\theta=\\cos\\theta-1=-(1-\\cos\\theta)$，约分得 $\\frac{d^2y}{dx^2}=\\frac{-1}{a(1-\\cos\\theta)^2}$。"
          ],
          "answer": "$\\dfrac{d^2y}{dx^2}=-\\dfrac{1}{a(1-\\cos\\theta)^2}$",
          "source": "第2.6节-参数方程求导(2).pdf",
          "pages": "10"
        },
        {
          "id": "ex-dut-2-6-8",
          "sectionId": "dut-2-6",
          "label": "例 10",
          "problem": "已知星形线 $x=a\\cos^3 t,\\ y=a\\sin^3 t$（$a>0$）。(1) 证明其上任一点处的切线被坐标轴所截的线段为定长；(2) 求 $\\frac{d^2y}{dx^2}$。",
          "solution": [
            "$\\frac{dy}{dx}=\\frac{3a\\sin^2 t\\cos t}{-3a\\cos^2 t\\sin t}=-\\tan t$；切线 $y-a\\sin^3 t=-\\tan t(x-a\\cos^3 t)$，即 $y+x\\tan t-a\\sin t=0$。",
            "(1) 令 $y=0$ 得 $x$ 轴交点 $(a\\cos t,0)$；令 $x=0$ 得 $y$ 轴交点 $(0,a\\sin t)$。截线段长 $\\sqrt{(a\\cos t)^2+(a\\sin t)^2}=a$（常数）。",
            "(2) $\\frac{d^2y}{dx^2}=\\frac{(-\\tan t)'}{(a\\cos^3 t)'}=\\frac{-\\sec^2 t}{-3a\\cos^2 t\\sin t}=\\frac{\\sec^4 t}{3a\\sin t}$。"
          ],
          "answer": "(1) 截线段长恒为 $a$；(2) $\\dfrac{d^2y}{dx^2}=\\dfrac{\\sec^4 t}{3a\\sin t}$",
          "source": "第2.6节-参数方程求导(2).pdf",
          "pages": "11-12"
        },
        {
          "id": "ex-dut-2-6-9",
          "sectionId": "dut-2-6",
          "label": "例 11",
          "problem": "求三叶玫瑰线 $r=a\\sin 3\\theta$ 在 $\\theta=\\frac{\\pi}{4}$ 处的切线方程。",
          "solution": [
            "化为参数方程：$x=r\\cos\\theta=a\\sin 3\\theta\\cos\\theta$，$y=r\\sin\\theta=a\\sin 3\\theta\\sin\\theta$。",
            "$\\frac{dy}{dx}=\\frac{3a\\cos 3\\theta\\sin\\theta+a\\sin 3\\theta\\cos\\theta}{3a\\cos 3\\theta\\cos\\theta-a\\sin 3\\theta\\sin\\theta}\\Big|_{\\theta=\\pi/4}=\\frac{1}{2}$；此时 $x=\\frac{a}{2},\\ y=\\frac{a}{2}$。",
            "切线：$y-\\frac{a}{2}=\\frac{1}{2}\\left(x-\\frac{a}{2}\\right)$，即 $x-2y+\\frac{a}{2}=0$。"
          ],
          "answer": "$x-2y+\\dfrac{a}{2}=0$",
          "source": "第2.6节-参数方程求导(2).pdf",
          "pages": "16"
        }
      ]
    },
    {
      "id": "dut-2-7",
      "chapterId": "dut-ch2",
      "number": "2.7",
      "title": "微分中值定理",
      "intro": "费马引理是几何起点；Rolle、Lagrange、Cauchy 三大中值定理及其证明应用。",
      "sources": [
        "中值定理.pdf",
        "第2.7节-微分中值定理(1).pdf",
        "第2.7节-微分中值定理（2）.pdf"
      ],
      "cards": [
        {
          "id": "c-2-6-01",
          "sectionId": "dut-2-7",
          "kind": "theorem",
          "title": "费马引理",
          "brief": "可导的极值点处导数必为 0：极大值点左侧差商非负、右侧差商非正，夹出导数为零。",
          "body": [
            "若 (1) $f(x)$ 在 $x_0$ 点取得极值；(2) $f(x)$ 在 $x_0$ 可导，则 $f'(x_0)=0$。",
            "几何意义：可导函数极值点处的切线平行于 $x$ 轴。它给出极值的必要条件：极值点处导数为 0。",
            "证明思路：不妨设 $x_0$ 为极大值点，则邻域内 $f(x)\\le f(x_0)$；左差商 $\\ge 0$ 取极限得 $f'_-(x_0)\\ge 0$，右差商 $\\le 0$ 取极限得 $f'_+(x_0)\\le 0$；可导使两者相等，故只能为 0。"
          ],
          "formulas": [
            "f'(x_0)=0"
          ],
          "derivation": [
            "不妨设 $f(x_0)$ 为极大值，即 $\\forall x\\in U(x_0,\\delta)$ 恒有 $f(x)\\le f(x_0)$。",
            "于是 $f'_-(x_0)=\\lim_{x\\to x_0^-}\\frac{f(x)-f(x_0)}{x-x_0}\\ge 0$（分子 $\\le 0$、分母 $<0$）。",
            "$f'_+(x_0)=\\lim_{x\\to x_0^+}\\frac{f(x)-f(x_0)}{x-x_0}\\le 0$（分子 $\\le 0$、分母 $>0$）。",
            "由可导条件 $f'(x_0)=f'_-(x_0)=f'_+(x_0)$，故 $f'(x_0)=0$。"
          ],
          "source": "中值定理.pdf",
          "pages": "3-5",
          "exampleIds": [
            "e-2-6-01"
          ]
        },
        {
          "id": "c-2-6-02",
          "sectionId": "dut-2-7",
          "kind": "definition",
          "title": "驻点",
          "brief": "导数为 0 的点叫驻点；它是「可能的极值点」，但未必是极值点。",
          "body": [
            "定义：称导数为 0 的点为驻点，即满足 $f'(x_0)=0$ 的点 $x_0$。",
            "由费马引理，可导函数的极值点一定是驻点；反之不真，如 $y=x^3$ 在 $x=0$ 处 $f'(0)=0$ 但不是极值点。",
            "不可导点也可能是极值点，如 $y=|x|$ 在 $x=0$ 不可导却取极小值。故「极值疑似点」= 驻点 + 不可导点。"
          ],
          "formulas": [
            "f'(x_0)=0\\ \\Rightarrow\\ x_0\\text{ 为驻点}"
          ],
          "source": "中值定理.pdf",
          "pages": "4",
          "exampleIds": [
            "e-2-6-01"
          ]
        },
        {
          "id": "c-2-6-03",
          "sectionId": "dut-2-7",
          "kind": "theorem",
          "title": "罗尔定理",
          "brief": "闭区间连续、开区间可导、两端等高，则内部至少有一点切线水平。",
          "body": [
            "若 $f$ 满足：(1) $f\\in C[a,b]$；(2) $f$ 在 $(a,b)$ 内可导；(3) $f(a)=f(b)$，则至少存在一点 $\\xi\\in(a,b)$ 使 $f'(\\xi)=0$。",
            "几何意义：光滑曲线上纵坐标相等的两点之间，至少有一点处的切线平行于 $x$ 轴。物理意义：变速直线运动在折返点处瞬时速度为零（如垂直上抛小球到达最高点）。",
            "证明思路：连续函数在 $[a,b]$ 上取最大值 $M$ 与最小值 $m$。若 $M=m$ 则 $f$ 为常数，任一点皆可作 $\\xi$；若 $M>m$，则 $M,m$ 中至少一个不等于端点值，该最值在内部取得，由费马引理导数为 0。",
            "注意：三个条件缺一不可（不连续、不可导、端点不等高都可能使结论失效）；但条件是充分的而非必要的。"
          ],
          "formulas": [
            "f(a)=f(b)\\ \\Rightarrow\\ \\exists\\,\\xi\\in(a,b):\\ f'(\\xi)=0"
          ],
          "derivation": [
            "因 $f\\in C[a,b]$，故存在 $x_1,x_2\\in[a,b]$ 使 $f(x_1)=\\max_{x\\in[a,b]}f(x)=M$，$f(x_2)=\\min_{x\\in[a,b]}f(x)=m$。",
            "若 $M=m$，则 $f(x)\\equiv C$（常数），$f'(x)=0$，于是每个 $x\\in(a,b)$ 都可作为结论中的 $\\xi$。",
            "否则 $M>m$，因而 $M,m$ 中至少有一个不等于 $f(a)$；不妨设 $M\\neq f(a)$，又 $f(b)=f(a)\\neq M$，故存在 $x_1\\in(a,b)$ 使 $f(x_1)=M$。",
            "由费马引理 $f'(x_1)=0$，$x_1$ 即为结论中的 $\\xi$。"
          ],
          "exampleIds": [
            "e-2-6-01",
            "e-2-6-02",
            "ex-dut-2-7-1",
            "ex-dut-2-7-2",
            "ex-dut-2-7-3"
          ],
          "figure": {
            "src": "/figures/rolle.svg",
            "caption": "两端等高 $f(a)=f(b)$ 的光滑曲线，内部至少有一点 $\\xi$ 处切线水平（图中两处最值点皆满足 $f'(\\xi)=0$）。"
          },
          "source": "中值定理.pdf；第2.7节-微分中值定理(1).pdf",
          "pages": "6-14"
        },
        {
          "id": "c-2-6-04",
          "sectionId": "dut-2-7",
          "kind": "theorem",
          "title": "拉格朗日中值定理",
          "brief": "去掉「两端等高」：内部至少有一点的切线平行于两端点连线（弦）。",
          "body": [
            "若 $f$ 满足：(1) $f\\in C[a,b]$；(2) $f$ 在 $(a,b)$ 内可导，则至少存在一点 $\\xi\\in(a,b)$，使 $f'(\\xi)=\\frac{f(b)-f(a)}{b-a}$，即 $f(b)-f(a)=f'(\\xi)(b-a)$。",
            "几何意义：满足条件的曲线在 $(a,b)$ 内至少有一点 $(c,f(c))$，该点切线平行于弦 $AB$。",
            "证明思路：作弦的直线 $g(x)=f(a)+\\frac{f(b)-f(a)}{b-a}(x-a)$，令 $h(x)=f(x)-g(x)$（曲线与弦的竖直差），则 $h(a)=h(b)=0$，对 $h$ 用罗尔定理。",
            "罗尔定理是它 $f(a)=f(b)$ 的特例；它是用导数研究函数性态（单调性、不等式、误差估计）的基本工具。"
          ],
          "formulas": [
            "f(b)-f(a)=f'(\\xi)(b-a),\\quad \\xi\\in(a,b)"
          ],
          "derivation": [
            "取辅助函数 $g(x)=f(a)+\\frac{f(b)-f(a)}{b-a}(x-a)$（弦 $AB$ 的方程），令 $h(x)=f(x)-g(x)=f(x)-f(a)-\\frac{f(b)-f(a)}{b-a}(x-a)$。",
            "$h(x)$ 满足罗尔定理的三个条件，特别地容易验证 $h(a)=h(b)=0$。",
            "故存在 $\\xi\\in(a,b)$ 使 $0=h'(\\xi)=f'(\\xi)-\\frac{f(b)-f(a)}{b-a}$，即 $\\frac{f(b)-f(a)}{b-a}=f'(\\xi)$。"
          ],
          "source": "中值定理.pdf；第2.7节-微分中值定理（2）.pdf",
          "pages": "15-18",
          "figure": {
            "src": "/figures/lagrange.svg",
            "caption": "至少存在一点 $\\xi\\in(a,b)$，使该点切线平行于弦 $AB$：$f'(\\xi)=\\frac{f(b)-f(a)}{b-a}$。"
          },
          "exampleIds": [
            "e-2-6-02",
            "ex-dut-2-7-6",
            "ex-dut-2-7-7"
          ]
        },
        {
          "id": "c-2-6-05",
          "sectionId": "dut-2-7",
          "kind": "corollary",
          "title": "拉格朗日公式的等价形式与有限增量公式",
          "brief": "把区间换成动点或增量形式，得到 $\\Delta y=f'(x+\\theta\\Delta x)\\Delta x\\ (0<\\theta<1)$——「有限增量公式」。",
          "body": [
            "等价写法：$f(b)-f(a)=f'(\\xi)(b-a)$；$f'(\\xi)=\\frac{f(b)-f(a)}{b-a}$。",
            "动点形式：$f(x)-f(a)=f'(\\eta)(x-a)$，对任意 $x\\in(a,b]$ 成立（$\\eta$ 介于 $a$ 与 $x$ 之间）。",
            "增量形式：$f(x+\\Delta x)-f(x)=f'(x+\\theta\\Delta x)\\Delta x$，即 $\\Delta y=f'(x+\\theta\\Delta x)\\Delta x\\ (0<\\theta<1)$，称为有限增量公式。",
            "与微分近似 $\\Delta y\\approx f'(x)\\Delta x$ 对比：有限增量公式是精确等式，代价是导数取值点未知（只知在区间内）。"
          ],
          "formulas": [
            "\\Delta y=f'(x+\\theta\\Delta x)\\,\\Delta x,\\quad 0<\\theta<1"
          ],
          "source": "中值定理.pdf",
          "pages": "19",
          "exampleIds": [
            "e-2-6-01"
          ]
        },
        {
          "id": "c-2-6-06",
          "sectionId": "dut-2-7",
          "kind": "theorem",
          "title": "柯西中值定理",
          "brief": "两个函数之比：$\\frac{f(b)-f(a)}{F(b)-F(a)}=\\frac{f'(\\xi)}{F'(\\xi)}$；参数曲线版本的中值定理。",
          "body": [
            "若 $f,F$ 满足：(1) $f,F\\in C[a,b]$；(2) $f,F$ 在 $(a,b)$ 内可导；(3) 对任意 $x\\in(a,b)$，$F'(x)\\neq 0$，则至少存在一点 $\\xi\\in(a,b)$ 使 $\\frac{f(b)-f(a)}{F(b)-F(a)}=\\frac{f'(\\xi)}{F'(\\xi)}$。",
            "证明思路：取 $\\varphi(x)=f(x)-\\frac{f(b)-f(a)}{F(b)-F(a)}F(x)$，验证 $\\varphi(a)=\\varphi(b)$ 后用罗尔定理。",
            "注意：柯西定理不能由拉格朗日定理分别作用于 $f,F$ 推得——两次得到的中值点 $\\xi,\\eta$ 未必相同；反之，取 $F(x)=x$ 即由柯西回到拉格朗日。",
            "几何意义：参数曲线 $X=F(x),Y=f(x)$ 的弧 $AB$ 上至少有一点 $(F(\\xi),f(\\xi))$，该点切线平行于弦 $AB$。"
          ],
          "formulas": [
            "\\frac{f(b)-f(a)}{F(b)-F(a)}=\\frac{f'(\\xi)}{F'(\\xi)},\\quad \\xi\\in(a,b)"
          ],
          "derivation": [
            "取 $\\varphi(x)=f(x)-\\frac{f(b)-f(a)}{F(b)-F(a)}\\cdot F(x)$。",
            "容易验证 $\\varphi$ 满足罗尔定理的三个条件：$\\varphi\\in C[a,b]$，在 $(a,b)$ 内可导，且 $\\varphi(a)=\\varphi(b)$。",
            "于是存在 $\\xi\\in(a,b)$ 使 $\\varphi'(\\xi)=f'(\\xi)-\\frac{f(b)-f(a)}{F(b)-F(a)}F'(\\xi)=0$，即得结论。"
          ],
          "tips": [
            "条件 (3) 保证 $F(b)\\neq F(a)$（否则对 $F$ 用罗尔定理会有 $F'=0$ 的点），分母才有意义。",
            "柯西中值定理是洛必达法则与泰勒公式（拉格朗日余项）证明的核心工具。"
          ],
          "source": "中值定理.pdf；第2.7节-微分中值定理（2）.pdf",
          "pages": "20-24",
          "exampleIds": [
            "e-2-6-02",
            "ex-dut-2-7-8"
          ]
        },
        {
          "id": "c-2-6-07",
          "sectionId": "dut-2-7",
          "kind": "method",
          "title": "罗尔定理的应用：构造辅助函数",
          "brief": "证明中值等式的关键是「凑导数」：把待证等式看成某个 $F(x)$ 的导数为零，再对 $F$ 用罗尔定理。",
          "body": [
            "讨论方程根：若 $f$ 连续且能找到异号点，优先用零点定理；否则构造 $F$ 使 $F'=f$，对 $F$ 用罗尔定理。",
            "证明中值等式：把结论中的 $\\xi$ 换成 $x$，移项使一端为 0，再「凑」出它是某函数的导数，该函数即辅助函数 $F$，最后验证 $F(a)=F(b)$。",
            "常见凑导数模式：$f'g+fg'=0\\Rightarrow F=fg$；$f'g-fg'=0\\Rightarrow F=\\frac{f}{g}$；$xf'+f=0\\Rightarrow F=xf$。",
            "含积分因子的模式：$f+f'=0\\Rightarrow F=e^x f$；$\\lambda f+f'=0\\Rightarrow F=e^{\\lambda x}f$；$nf+xf'=0\\Rightarrow F=x^n f$。"
          ],
          "tips": [
            "确定区间与构造辅助函数是两大重点；端点值相等（或同为 0）才能用罗尔定理。",
            "若结论含 $f'$ 与 $f$ 的线性组合，优先考虑乘 $e^{\\lambda x}$ 型积分因子。"
          ],
          "source": "第2.7节-微分中值定理（2）.pdf",
          "pages": "1-4",
          "exampleIds": [
            "ex-dut-2-7-4"
          ]
        },
        {
          "id": "c-2-6-08",
          "sectionId": "dut-2-7",
          "kind": "corollary",
          "title": "拉格朗日中值定理的两个推论",
          "brief": "导数恒零则函数为常数；导数处处相等则两函数只差一个常数。",
          "body": [
            "推论 1：若 $f(x)$ 在区间 $I$ 上的导数恒为 0，则 $f(x)$ 在 $I$ 上是一个常数。",
            "证明：任取 $x_1<x_2\\in I$，由拉格朗日定理 $f(x_2)-f(x_1)=f'(\\xi)(x_2-x_1)=0$，故任意两点函数值相等。",
            "推论 2：若 $f(x),g(x)$ 在 $(a,b)$ 内满足 $f'(x)=g'(x)$，则 $f(x)=g(x)+C$（对 $f-g$ 用推论 1）。"
          ],
          "formulas": [
            "f'(x)\\equiv 0\\ \\text{on}\\ I\\ \\Rightarrow\\ f(x)\\equiv C",
            "f'(x)=g'(x)\\ \\Rightarrow\\ f(x)=g(x)+C"
          ],
          "tips": [
            "证明恒等式（如 $\\arctan x+\\operatorname{arccot} x=\\frac{\\pi}{2}$）的套路：先证导数为 0 得常数，再代一个特殊点定出常数值。"
          ],
          "source": "第2.7节-微分中值定理（2）.pdf",
          "pages": "9-10",
          "exampleIds": [
            "ex-dut-2-7-5"
          ]
        }
      ],
      "examples": [
        {
          "id": "e-2-6-01",
          "sectionId": "dut-2-7",
          "label": "例 1",
          "problem": "举例说明罗尔定理的三个条件中任一条不满足时，结论都可能不成立。",
          "solution": [
            "① 不满足条件 (1)（闭区间连续）：$f(x)=\\begin{cases}\\frac{1}{x},&x\\in(0,1]\\\\ 1,&x=0\\end{cases}$ 在 $[0,1]$ 上不连续（$x=0$ 处间断），尽管 $f(0)=f(1)=1$，$(0,1)$ 内 $f'(x)=-\\frac{1}{x^2}\\neq 0$。",
            "② 不满足条件 (2)（开区间可导）：$f(x)=|x|,\\ x\\in[-1,1]$，在 $(-1,1)$ 内 $x=0$ 处不可导；$f(-1)=f(1)=1$，但 $(-1,1)$ 内导数只取 $\\pm 1$，无零点。",
            "③ 不满足条件 (3)（端点值相等）：$f(x)=\\ln x,\\ x\\in[1,e]$，连续且可导，但 $f(1)=0\\neq 1=f(e)$；$f'(x)=\\frac{1}{x}$ 在 $(1,e)$ 内恒正，无零点。"
          ],
          "answer": "三个条件各自失效时均可使 $f'(\\xi)=0$ 无解，故条件缺一不可。",
          "source": "中值定理.pdf",
          "pages": "10-12"
        },
        {
          "id": "e-2-6-02",
          "sectionId": "dut-2-7",
          "label": "例 2",
          "problem": "说明罗尔定理的条件是充分的、非必要的：给出一个不满足全部条件但结论仍成立的函数。",
          "solution": [
            "取 $f(x)=\\begin{cases}\\frac{1}{x}+x,&x\\in[-2,0)\\cup(0,2]\\\\ 0,&x=0\\end{cases}$。",
            "它在 $x=0$ 处间断且不可导，不满足条件 (1)(2)；又 $f(-2)=-\\frac{5}{2}\\neq\\frac{5}{2}=f(2)$，条件 (3) 也不满足。",
            "但 $f'(x)=1-\\frac{1}{x^2}=0$ 给出 $x=\\pm 1$：$x=1$ 为极小点、$x=-1$ 为极大点，这两点处切线斜率均为 0，即结论中的 $\\xi$ 依然存在。"
          ],
          "answer": "三个条件都不满足，结论却仍成立，故罗尔定理的条件充分而非必要。",
          "source": "中值定理.pdf",
          "pages": "13-14"
        },
        {
          "id": "ex-dut-2-7-1",
          "sectionId": "dut-2-7",
          "label": "例 3",
          "problem": "证明方程 $x^5-5x+1=0$ 有且仅有一个小于 1 的正实根。",
          "solution": [
            "设 $f(x)=x^5-5x+1$，在 $[0,1]$ 上连续，$f(0)=1>0$，$f(1)=-3<0$。由零点定理，$\\exists x_0\\in(0,1)$ 使 $f(x_0)=0$（存在性）。",
            "反设另有 $x_1\\in(0,1)$，$x_1\\neq x_0$，使 $f(x_1)=0$。则 $f$ 在以 $x_0,x_1$ 为端点的区间上满足罗尔定理，$\\exists\\xi$ 使 $f'(\\xi)=0$。",
            "但 $f'(x)=5(x^4-1)<0$ 对 $x\\in(0,1)$ 恒成立，矛盾。故小于 1 的正实根唯一。"
          ],
          "answer": "方程在 $(0,1)$ 内有且仅有一个实根。",
          "source": "第2.7节-微分中值定理(1).pdf",
          "pages": "10"
        },
        {
          "id": "ex-dut-2-7-2",
          "sectionId": "dut-2-7",
          "label": "例 4",
          "problem": "设 $f(x)=(x-1)(x-2)(x-3)$，不用求导数，说明 $f'(x)=0$ 有几个实根，$f''(x)=0$ 呢？",
          "solution": [
            "$f(1)=f(2)=f(3)=0$，且 $f$ 处处连续可导。由罗尔定理，$\\exists\\xi_1\\in(1,2),\\ \\xi_2\\in(2,3)$ 使 $f'(\\xi_1)=f'(\\xi_2)=0$。",
            "$f'(x)$ 是二次多项式，至多 2 个实根，故 $f'(x)=0$ 有且仅有 2 个实根。",
            "再对 $f'$ 在 $[\\xi_1,\\xi_2]$ 上用罗尔定理，$\\exists\\eta$ 使 $f''(\\eta)=0$；$f''(x)$ 是一次多项式，故 $f''(x)=0$ 有且仅有 1 个实根。"
          ],
          "answer": "$f'(x)=0$ 有 2 个实根，$f''(x)=0$ 有 1 个实根。",
          "source": "第2.7节-微分中值定理(1).pdf",
          "pages": "11"
        },
        {
          "id": "ex-dut-2-7-3",
          "sectionId": "dut-2-7",
          "label": "例 5",
          "problem": "证明方程 $2^x-x^2=1$ 有且仅有 3 个实根。",
          "solution": [
            "设 $f(x)=2^x-x^2-1$。易验证 $f(0)=0,\\ f(1)=0$，即 $x=0,1$ 是两个实根。",
            "又 $f(2)=-1<0$，$\\lim_{x\\to+\\infty}f(x)=+\\infty$，故 $\\exists x_0>2$ 使 $f(x_0)>0$；由零点定理 $\\exists x_3\\in(2,x_0)$ 使 $f(x_3)=0$。于是至少有 3 个实根。",
            "反设有 4 个实根，反复用罗尔定理：$f'$ 至少 3 个零点，$f''$ 至少 2 个零点，$f'''$ 至少 1 个零点。但 $f'''(x)=2^x(\\ln 2)^3>0$ 恒成立，矛盾。故恰有 3 个实根。"
          ],
          "answer": "方程 $2^x-x^2=1$ 有且仅有 3 个实根。",
          "source": "第2.7节-微分中值定理(1).pdf",
          "pages": "12"
        },
        {
          "id": "ex-dut-2-7-4",
          "sectionId": "dut-2-7",
          "label": "例 6",
          "problem": "设 $f(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，且 $f(a)=f(b)=0$。证明：至少存在一点 $\\xi\\in(a,b)$，使 $f(\\xi)+f'(\\xi)=0$。",
          "solution": [
            "构造辅助函数 $F(x)=e^x f(x)$，则 $F$ 在 $[a,b]$ 连续、$(a,b)$ 可导，且 $F(a)=F(b)=0$。",
            "由罗尔定理，$\\exists\\xi\\in(a,b)$ 使 $F'(\\xi)=0$。",
            "而 $F'(x)=e^x\\big(f(x)+f'(x)\\big)$，$e^{\\xi}\\neq 0$，故 $f(\\xi)+f'(\\xi)=0$。"
          ],
          "answer": "取 $F(x)=e^x f(x)$，由罗尔定理即得 $f(\\xi)+f'(\\xi)=0$。",
          "source": "第2.7节-微分中值定理（2）.pdf",
          "pages": "3"
        },
        {
          "id": "ex-dut-2-7-5",
          "sectionId": "dut-2-7",
          "label": "例 7",
          "problem": "证明恒等式 $\\arctan x+\\operatorname{arccot} x=\\frac{\\pi}{2}$。",
          "solution": [
            "设 $f(x)=\\arctan x+\\operatorname{arccot} x$，在 $(-\\infty,+\\infty)$ 可导，$f'(x)=\\frac{1}{1+x^2}-\\frac{1}{1+x^2}=0$。",
            "由推论 1，$f(x)\\equiv C$。取 $x=1$：$f(1)=\\frac{\\pi}{4}+\\frac{\\pi}{4}=\\frac{\\pi}{2}$，故 $C=\\frac{\\pi}{2}$。",
            "所以 $\\arctan x+\\operatorname{arccot} x=\\frac{\\pi}{2}$。"
          ],
          "answer": "$\\arctan x+\\operatorname{arccot} x=\\dfrac{\\pi}{2}$",
          "source": "第2.7节-微分中值定理（2）.pdf",
          "pages": "10"
        },
        {
          "id": "ex-dut-2-7-6",
          "sectionId": "dut-2-7",
          "label": "例 8",
          "problem": "证明：当 $x>0$ 时，$\\frac{x}{1+x}<\\ln(1+x)<x$。",
          "solution": [
            "设 $f(t)=\\ln(1+t)$，在 $[0,x]$ 上满足拉格朗日定理条件，故 $\\ln(1+x)-0=f'(\\xi)\\cdot x=\\frac{x}{1+\\xi}$，其中 $0<\\xi<x$。",
            "由 $0<\\xi<x$ 得 $1<1+\\xi<1+x$，从而 $\\frac{x}{1+x}<\\frac{x}{1+\\xi}<x$。",
            "即 $\\frac{x}{1+x}<\\ln(1+x)<x$。"
          ],
          "answer": "$\\dfrac{x}{1+x}<\\ln(1+x)<x\\quad(x>0)$",
          "source": "第2.7节-微分中值定理（2）.pdf",
          "pages": "11"
        },
        {
          "id": "ex-dut-2-7-7",
          "sectionId": "dut-2-7",
          "label": "例 9",
          "problem": "设 $f(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，且 $f(x)>0$。证明：$\\exists\\xi\\in(a,b)$，使 $\\ln\\frac{f(b)}{f(a)}=\\frac{f'(\\xi)}{f(\\xi)}(b-a)$。",
          "solution": [
            "令 $F(x)=\\ln f(x)$，则 $F$ 在 $[a,b]$ 连续、$(a,b)$ 可导，且 $F'(x)=\\frac{f'(x)}{f(x)}$。",
            "由拉格朗日中值定理，$\\exists\\xi\\in(a,b)$ 使 $F(b)-F(a)=F'(\\xi)(b-a)$。",
            "即 $\\ln f(b)-\\ln f(a)=\\frac{f'(\\xi)}{f(\\xi)}(b-a)$，也就是 $\\ln\\frac{f(b)}{f(a)}=\\frac{f'(\\xi)}{f(\\xi)}(b-a)$。"
          ],
          "answer": "$\\ln\\dfrac{f(b)}{f(a)}=\\dfrac{f'(\\xi)}{f(\\xi)}(b-a)$",
          "source": "第2.7节-微分中值定理（2）.pdf",
          "pages": "13"
        },
        {
          "id": "ex-dut-2-7-8",
          "sectionId": "dut-2-7",
          "label": "例 10",
          "problem": "设 $f(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，$0<a<b$。证明：方程 $f(b)-f(a)=\\ln\\frac{b}{a}\\cdot x\\cdot f'(x)$ 在 $(a,b)$ 内至少有一个根。",
          "solution": [
            "取 $g(x)=\\ln x$，则 $f,g$ 在 $[a,b]$ 连续、$(a,b)$ 可导，且 $g'(x)=\\frac{1}{x}\\neq 0$。",
            "由柯西中值定理，$\\exists\\xi\\in(a,b)$ 使 $\\frac{f'(\\xi)}{g'(\\xi)}=\\frac{f(b)-f(a)}{g(b)-g(a)}$，即 $\\frac{f'(\\xi)}{1/\\xi}=\\frac{f(b)-f(a)}{\\ln b-\\ln a}$。",
            "整理得 $f(b)-f(a)=\\ln\\frac{b}{a}\\cdot\\xi\\cdot f'(\\xi)$，故 $x=\\xi$ 即为方程在 $(a,b)$ 内的一个根。"
          ],
          "answer": "取 $g(x)=\\ln x$ 用柯西中值定理，$x=\\xi$ 即为所求根。",
          "source": "第2.7节-微分中值定理（2）.pdf",
          "pages": "19"
        }
      ]
    },
    {
      "id": "dut-2-8",
      "chapterId": "dut-ch2",
      "number": "2.8",
      "title": "利用导数求极限——L’Hospital（洛必达）法则",
      "intro": "未定式七型；洛必达法则把未定式化为导数之比的极限，其余类型先转化为 0/0 或 ∞/∞ 再用。",
      "sources": [
        "洛必达法则.pdf",
        "第2.8节-洛必达法则.pdf"
      ],
      "cards": [
        {
          "id": "c-2-5-01",
          "sectionId": "dut-2-8",
          "kind": "definition",
          "title": "未定式（不定型）的概念",
          "brief": "分子分母同趋于 $0$ 称 $\\frac{0}{0}$ 型，同趋于 $\\infty$ 称 $\\frac{\\infty}{\\infty}$ 型；极限可能存在也可能不存在，故称「未定」。",
          "body": [
            "若 $\\lim_{x\\to x_0}f(x)=0$ 且 $\\lim_{x\\to x_0}g(x)=0$，称极限 $\\lim_{x\\to x_0}\\frac{f(x)}{g(x)}$ 为 $\\frac{0}{0}$ 型未定式。",
            "若 $\\lim_{x\\to x_0}f(x)=\\infty$ 且 $\\lim_{x\\to x_0}g(x)=\\infty$，称该极限为 $\\frac{\\infty}{\\infty}$ 型未定式。",
            "其余常见未定式：$0\\cdot\\infty$、$\\infty-\\infty$、$1^\\infty$、$0^0$、$\\infty^0$，都可转化为前两种基本型。"
          ],
          "tips": [
            "未定式不是「没有极限」，而是「不能直接判断」：例如 $\\frac{x}{x}$、$\\frac{x^2}{x}$、$\\frac{x}{x^2}$ 在 $x\\to 0$ 时都是 $\\frac{0}{0}$ 型，极限却分别为 $1,0,\\infty$。"
          ],
          "source": "洛必达法则.pdf；第2.8节-洛必达法则.pdf",
          "pages": "3",
          "exampleIds": [
            "e-2-5-02"
          ]
        },
        {
          "id": "c-2-5-02",
          "sectionId": "dut-2-8",
          "kind": "theorem",
          "title": "零比零型未定式的洛必达法则",
          "brief": "满足三个条件时，函数之比的极限等于导数之比的极限：$\\lim\\frac{f}{g}=\\lim\\frac{f'}{g'}$。",
          "body": [
            "设 (1) $\\lim_{x\\to x_0}f(x)=\\lim_{x\\to x_0}g(x)=0$；(2) $f,g$ 在 $x_0$ 的某去心邻域内可导且 $g'(x)\\neq 0$；(3) $\\lim_{x\\to x_0}\\frac{f'(x)}{g'(x)}$ 存在（或为无穷大）。",
            "则 $\\lim_{x\\to x_0}\\frac{f(x)}{g(x)}=\\lim_{x\\to x_0}\\frac{f'(x)}{g'(x)}$。",
            "注：$x\\to x_0$ 可替换为 $x\\to x_0^+$、$x\\to x_0^-$、$x\\to\\infty$、$x\\to+\\infty$、$x\\to-\\infty$ 等过程，法则形式不变。"
          ],
          "formulas": [
            "\\lim_{x\\to x_0}\\frac{f(x)}{g(x)}=\\lim_{x\\to x_0}\\frac{f'(x)}{g'(x)}"
          ],
          "tips": [
            "每次使用前都要重新验证是否仍为未定式；已不是未定式还继续用法则就会出错。",
            "若 $\\lim\\frac{f'}{g'}$ 不存在（且非无穷大），只说明法则失效，不能断言原极限不存在。",
            "用法则前先化简：约去公因子、提出非零极限因子、配合等价无穷小代换，可大幅减少求导次数。"
          ],
          "exampleIds": [
            "e-2-5-01",
            "ex-dut-2-8-1",
            "ex-dut-2-8-2",
            "ex-dut-2-8-3"
          ],
          "source": "洛必达法则.pdf；第2.8节-洛必达法则.pdf",
          "pages": "4-5"
        },
        {
          "id": "c-2-5-03",
          "sectionId": "dut-2-8",
          "kind": "theorem",
          "title": "无穷比无穷型未定式的洛必达法则",
          "brief": "条件与结论和 $\\frac{0}{0}$ 型完全平行，只是把「同趋于 0」换成「同趋于 ∞」。",
          "body": [
            "设 (1) $\\lim_{x\\to x_0}f(x)=\\lim_{x\\to x_0}g(x)=\\infty$；(2) $f,g$ 在 $x_0$ 的某去心邻域内可导且 $g'(x)\\neq 0$；(3) $\\lim_{x\\to x_0}\\frac{f'(x)}{g'(x)}$ 存在（或为无穷大）。",
            "则 $\\lim_{x\\to x_0}\\frac{f(x)}{g(x)}=\\lim_{x\\to x_0}\\frac{f'(x)}{g'(x)}$。",
            "同样适用于 $x\\to\\infty$ 等各种极限过程。",
            "重要结论（增长速度）：当 $x\\to+\\infty$ 时，$\\ln x$、$x^n$（$n>0$）、$e^{\\lambda x}$（$\\lambda>0$）都趋于 $+\\infty$，但速度 $\\ln x<x^n<e^{\\lambda x}$，故 $\\lim_{x\\to+\\infty}\\frac{\\ln x}{x^n}=0$、$\\lim_{x\\to+\\infty}\\frac{x^n}{e^{\\lambda x}}=0$。"
          ],
          "formulas": [
            "\\lim\\frac{f(x)}{g(x)}=\\lim\\frac{f'(x)}{g'(x)}\\quad\\left(\\tfrac{\\infty}{\\infty}\\text{ 型}\\right)",
            "\\lim_{x\\to+\\infty}\\frac{\\ln x}{x^n}=0,\\qquad \\lim_{x\\to+\\infty}\\frac{x^n}{e^{\\lambda x}}=0\\quad(n>0,\\lambda>0)"
          ],
          "tips": [
            "反复使用洛必达法则时，$\\frac{x^n}{e^{\\lambda x}}$ 每求导一次分子降一次幂，$n$ 次后分子变为常数 $n!$，分母仍含 $e^{\\lambda x}$，故极限为 0。"
          ],
          "source": "洛必达法则.pdf；第2.8节-洛必达法则.pdf",
          "pages": "6",
          "exampleIds": [
            "e-2-5-01",
            "ex-dut-2-8-4"
          ]
        },
        {
          "id": "c-2-5-04",
          "sectionId": "dut-2-8",
          "kind": "method",
          "title": "其他类型未定式的转化",
          "brief": "$0\\cdot\\infty$ 取倒数化商；$\\infty-\\infty$ 通分化商；$1^\\infty,0^0,\\infty^0$ 取对数化 $0\\cdot\\infty$，再化商。",
          "body": [
            "$0\\cdot\\infty$ 型：把其中一个因子取倒数放到分母，化为 $\\frac{0}{0}$ 或 $\\frac{\\infty}{\\infty}$；通常把对数、反三角留在分子，把幂函数放到分母求导更简单。",
            "$\\infty-\\infty$ 型：通分（或有理化）化为商型。",
            "$1^\\infty$、$0^0$、$\\infty^0$ 型：利用 $y=e^{\\ln y}$，先求指数部分 $\\ln y$ 的极限（属 $0\\cdot\\infty$ 型），再取指数还原。"
          ],
          "formulas": [
            "0\\cdot\\infty:\\ f g=\\frac{f}{\\frac1g};\\qquad \\infty-\\infty:\\ \\text{通分};\\qquad 1^\\infty,0^0,\\infty^0:\\ y=e^{\\ln y}"
          ],
          "tips": [
            "转化方向不唯一：$0\\cdot\\infty$ 既可化 $\\frac{0}{0}$ 也可化 $\\frac{\\infty}{\\infty}$，选求导后更简单的那一种。",
            "幂指型极限最后别忘了「取回指数」：算出 $\\lim\\ln y=A$ 后答案是 $e^A$。",
            "数列极限（如 $\\lim_{n\\to\\infty}f(n)$）可先把 $n$ 换成连续变量 $x$ 求函数极限，再由海涅定理还原到数列。"
          ],
          "exampleIds": [
            "e-2-5-02",
            "e-2-5-03",
            "ex-dut-2-8-5",
            "ex-dut-2-8-6",
            "ex-dut-2-8-7"
          ],
          "source": "洛必达法则.pdf；第2.8节-洛必达法则.pdf",
          "pages": "7-9"
        }
      ],
      "examples": [
        {
          "id": "e-2-5-01",
          "sectionId": "dut-2-8",
          "label": "例 1",
          "problem": "求 $\\lim_{x\\to 0}\\dfrac{x-\\sin x}{x^3}$（$\\frac{0}{0}$ 型）。",
          "solution": [
            "$\\lim_{x\\to 0}\\frac{x-\\sin x}{x^3}=\\lim_{x\\to 0}\\frac{1-\\cos x}{3x^2}$（洛必达法则）。",
            "$=\\frac{1}{6}$（再由 $1-\\cos x\\sim \\frac{x^2}{2}$，或继续用法则 $\\lim\\frac{\\sin x}{6x}=\\frac16$）。"
          ],
          "answer": "$\\dfrac{1}{6}$",
          "source": "洛必达法则.pdf",
          "pages": "5"
        },
        {
          "id": "e-2-5-02",
          "sectionId": "dut-2-8",
          "label": "例 2",
          "problem": "求 $\\lim_{x\\to 0}\\left(\\dfrac{1}{x}-\\dfrac{1}{\\sin x}\\right)$（$\\infty-\\infty$ 型）。",
          "solution": [
            "通分：$\\lim_{x\\to 0}\\left(\\frac{1}{x}-\\frac{1}{\\sin x}\\right)=\\lim_{x\\to 0}\\frac{\\sin x-x}{x\\sin x}$（化为 $\\frac{0}{0}$ 型）。",
            "分母用等价无穷小 $\\sin x\\sim x$：$=\\lim_{x\\to 0}\\frac{\\sin x-x}{x^2}$。",
            "洛必达：$=\\lim_{x\\to 0}\\frac{\\cos x-1}{2x}=\\lim_{x\\to 0}\\frac{-\\sin x}{2}=0$。"
          ],
          "answer": "$0$",
          "source": "洛必达法则.pdf",
          "pages": "7"
        },
        {
          "id": "e-2-5-03",
          "sectionId": "dut-2-8",
          "label": "例 3",
          "problem": "求 $\\lim_{x\\to 0}(\\cos x+x\\sin x)^{\\frac{1}{x^2}}$（$1^\\infty$ 型）。",
          "solution": [
            "取指数：$\\lim_{x\\to 0}(\\cos x+x\\sin x)^{\\frac{1}{x^2}}=e^{\\lim_{x\\to 0}\\frac{\\ln(\\cos x+x\\sin x)}{x^2}}$。",
            "指数部分用洛必达：$\\lim_{x\\to 0}\\frac{\\ln(\\cos x+x\\sin x)}{x^2}=\\lim_{x\\to 0}\\frac{-\\sin x+\\sin x+x\\cos x}{2x(\\cos x+x\\sin x)}$。",
            "$=\\lim_{x\\to 0}\\frac{\\cos x}{2(\\cos x+x\\sin x)}=\\frac{1}{2}$。",
            "故原极限 $=e^{\\frac{1}{2}}$。"
          ],
          "answer": "$e^{\\frac12}$",
          "source": "洛必达法则.pdf",
          "pages": "8"
        },
        {
          "id": "ex-dut-2-8-1",
          "sectionId": "dut-2-8",
          "label": "例 4",
          "problem": "求 $\\lim_{x\\to 1}\\dfrac{x^3-3x+2}{x^3-x^2-x+1}$（$\\frac{0}{0}$ 型，需两次使用洛必达法则）。",
          "solution": [
            "$x\\to 1$ 时分子、分母都趋于 $0$，是 $\\frac{0}{0}$ 型。第一次用洛必达法则：",
            "原式 $=\\lim_{x\\to 1}\\dfrac{3x^2-3}{3x^2-2x-1}$，在 $x=1$ 处仍为 $\\frac{0}{0}$ 型，条件依旧满足，可再用一次：",
            "$=\\lim_{x\\to 1}\\dfrac{6x}{6x-2}=\\dfrac{6}{4}=\\dfrac{3}{2}$。",
            "【说明】洛必达法则可以反复使用，但每次使用前都必须重新验证仍是未定式且满足法则条件。"
          ],
          "answer": "$\\dfrac{3}{2}$",
          "source": "第2.8节-洛必达法则.pdf",
          "pages": "7"
        },
        {
          "id": "ex-dut-2-8-2",
          "sectionId": "dut-2-8",
          "label": "例 5",
          "problem": "求 $\\lim_{x\\to 0}\\dfrac{e^x-\\cos x}{\\sin^3 x}$，并说明为什么不能连续使用洛必达法则到底。",
          "solution": [
            "$x\\to 0$ 时为 $\\frac{0}{0}$ 型。先用等价无穷小 $\\sin^3 x\\sim x^3$ 简化分母：原式 $=\\lim_{x\\to 0}\\dfrac{e^x-\\cos x}{x^3}$。",
            "用一次洛必达法则：$=\\lim_{x\\to 0}\\dfrac{e^x+\\sin x}{3x^2}$。此时分子 $\\to 1\\ne 0$，分母 $\\to 0^+$，**已经不是未定式**，必须停止使用法则，直接得极限为 $+\\infty$。",
            "【错解警示】若不验证条件、继续求导两次：$\\dfrac{e^x+\\cos x}{6x}\\to\\dfrac{e^x-\\sin x}{6}\\to\\dfrac{1}{6}$，得到错误答案 $\\dfrac16$。",
            "【说明】每次使用洛必达法则必须验证条件；当（正确使用的）极限为 $\\infty$ 时，法则仍然成立。"
          ],
          "answer": "$+\\infty$",
          "source": "第2.8节-洛必达法则.pdf",
          "pages": "11"
        },
        {
          "id": "ex-dut-2-8-3",
          "sectionId": "dut-2-8",
          "label": "例 6",
          "problem": "求 $\\lim_{x\\to 0}\\dfrac{x^2\\sin\\frac{1}{x}}{\\sin x}$。若直接用洛必达法则会遇到什么问题？",
          "solution": [
            "这是 $\\frac{0}{0}$ 型，但求导后 $\\lim_{x\\to 0}\\dfrac{2x\\sin\\frac1x-\\cos\\frac1x}{\\cos x}$ 中 $\\cos\\frac1x$ 振荡，导数比的极限**不存在**——洛必达法则失效。",
            "【关键】法则失效只说明「不能用这个工具」，**不能说明原极限不存在**。应改用其他方法：",
            "原式 $=\\lim_{x\\to 0}\\dfrac{x}{\\sin x}\\cdot\\lim_{x\\to 0}x\\sin\\dfrac1x$。前一因子极限为 $1$；后一因子是无穷小 $\\times$ 有界量（$|\\sin\\frac1x|\\le 1$），由夹逼定理极限为 $0$。",
            "故原式 $=1\\cdot 0=0$。"
          ],
          "answer": "$0$",
          "source": "第2.8节-洛必达法则.pdf",
          "pages": "13"
        },
        {
          "id": "ex-dut-2-8-4",
          "sectionId": "dut-2-8",
          "label": "例 7",
          "problem": "求 $\\lim_{x\\to+\\infty}\\dfrac{x^n}{e^{\\lambda x}}$（$\\lambda>0$，$n$ 为正整数），并总结三类函数趋于无穷的速度。",
          "solution": [
            "$\\frac{\\infty}{\\infty}$ 型。每用一次洛必达法则，分子次数降 $1$、分母多出因子 $\\lambda$：",
            "原式 $=\\lim_{x\\to+\\infty}\\dfrac{nx^{n-1}}{\\lambda e^{\\lambda x}}=\\lim_{x\\to+\\infty}\\dfrac{n(n-1)x^{n-2}}{\\lambda^2 e^{\\lambda x}}=\\cdots=\\lim_{x\\to+\\infty}\\dfrac{n!}{\\lambda^n e^{\\lambda x}}=0$。",
            "同理 $\\lim_{x\\to+\\infty}\\dfrac{\\ln x}{x^n}=\\lim_{x\\to+\\infty}\\dfrac{1/x}{nx^{n-1}}=\\lim_{x\\to+\\infty}\\dfrac{1}{nx^n}=0$。",
            "【结论】当 $x\\to+\\infty$ 时 $\\ln x,\\ x^n,\\ e^{\\lambda x}$ 都是无穷大，但趋于无穷的速度 $\\ln x<x^n<e^{\\lambda x}$：对数最慢、幂函数居中、指数最快。"
          ],
          "answer": "$0$",
          "source": "第2.8节-洛必达法则.pdf",
          "pages": "16"
        },
        {
          "id": "ex-dut-2-8-5",
          "sectionId": "dut-2-8",
          "label": "例 8",
          "problem": "求 $\\lim_{x\\to 1}\\left(\\dfrac{x}{x-1}-\\dfrac{1}{\\ln x}\\right)$（$\\infty-\\infty$ 型）。",
          "solution": [
            "$\\infty-\\infty$ 型先通分化为 $\\frac{0}{0}$ 型：原式 $=\\lim_{x\\to 1}\\dfrac{x\\ln x-(x-1)}{(x-1)\\ln x}$。",
            "第一次洛必达：$=\\lim_{x\\to 1}\\dfrac{\\ln x+x\\cdot\\frac1x-1}{\\ln x+(x-1)\\cdot\\frac1x}=\\lim_{x\\to 1}\\dfrac{x\\ln x}{x\\ln x+x-1}$（分子分母同乘 $x$ 化简），仍为 $\\frac{0}{0}$ 型。",
            "第二次洛必达：$=\\lim_{x\\to 1}\\dfrac{\\ln x+1}{\\ln x+1+1}=\\dfrac{1}{2}$。"
          ],
          "answer": "$\\dfrac{1}{2}$",
          "source": "第2.8节-洛必达法则.pdf",
          "pages": "20"
        },
        {
          "id": "ex-dut-2-8-6",
          "sectionId": "dut-2-8",
          "label": "例 9",
          "problem": "求 $\\lim_{x\\to+\\infty}x^{\\frac{1}{x}}$（$\\infty^0$ 型）。",
          "solution": [
            "【解法一】取对数：设 $y=x^{1/x}$，则 $\\ln y=\\dfrac{\\ln x}{x}$。",
            "$\\lim_{x\\to+\\infty}\\dfrac{\\ln x}{x}=\\lim_{x\\to+\\infty}\\dfrac{1/x}{1}=0$（$\\frac{\\infty}{\\infty}$ 型用洛必达），故原式 $=e^0=1$。",
            "【解法二】直接改写：原式 $=\\lim_{x\\to+\\infty}e^{\\frac{\\ln x}{x}}=e^{\\lim_{x\\to+\\infty}\\frac{\\ln x}{x}}=e^0=1$。",
            "【要点】$0^0,\\ 1^\\infty,\\ \\infty^0$ 型都通过「取对数」或「改写为 $e^{v\\ln u}$」化为 $0\\cdot\\infty$，再化为商。"
          ],
          "answer": "$1$",
          "source": "第2.8节-洛必达法则.pdf",
          "pages": "22"
        },
        {
          "id": "ex-dut-2-8-7",
          "sectionId": "dut-2-8",
          "label": "例 10",
          "problem": "求数列极限 $\\lim_{n\\to\\infty}\\tan^n\\left(\\dfrac{\\pi}{4}+\\dfrac{1}{n}\\right)$（$1^\\infty$ 型）。",
          "solution": [
            "数列不能直接求导，先把 $\\frac1n$ 换成连续变量：设 $f(x)=\\tan^{\\frac1x}\\left(\\dfrac{\\pi}{4}+x\\right)$，求 $\\lim_{x\\to 0^+}f(x)$。",
            "取对数：$\\ln f(x)=\\dfrac{\\ln\\tan\\left(\\frac{\\pi}{4}+x\\right)}{x}$，为 $\\frac{0}{0}$ 型。",
            "洛必达：$\\lim_{x\\to 0^+}\\dfrac{\\sec^2\\left(\\frac{\\pi}{4}+x\\right)}{\\tan\\left(\\frac{\\pi}{4}+x\\right)}=\\dfrac{\\sec^2\\frac{\\pi}{4}}{\\tan\\frac{\\pi}{4}}=\\dfrac{2}{1}=2$，故 $\\lim_{x\\to 0^+}f(x)=e^2$。",
            "由海涅定理（取 $x=\\frac1n\\to 0^+$），原数列极限 $=e^2$。",
            "【说明】数列极限可先换成函数极限求出值，再用海涅定理还原。"
          ],
          "answer": "$e^2$",
          "source": "第2.8节-洛必达法则.pdf",
          "pages": "25"
        }
      ]
    },
    {
      "id": "dut-2-9",
      "chapterId": "dut-ch2",
      "number": "2.9",
      "title": "Taylor 公式——用多项式逼近函数",
      "intro": "Taylor 多项式与皮亚诺、拉格朗日两种余项；Maclaurin 公式与常用展开式；应用：间接展开、近似计算与误差估计、求极限。",
      "sources": [
        "泰勒公式1.pdf",
        "泰勒公式2.pdf",
        "泰勒公式3.pdf",
        "高等数学上册课件3.ppt",
        "第2.9节-Taylor公式-1106.pdf",
        "第2.9节-Taylor公式(2).pdf"
      ],
      "cards": [
        {
          "id": "c-2-7-01",
          "sectionId": "dut-2-9",
          "kind": "method",
          "title": "泰勒多项式的思想：从一阶近似出发",
          "brief": "幂函数计算简单（如 $3.4^5$ 只需乘法），故希望用多项式局部代替 $f(x)$；一阶近似就是微分近似，误差 $o(x-x_0)$。",
          "body": [
            "问题：对某个 $f(x)$，如何在局部范围内用 $x$ 的简单函数（多项式）近似代替它？比较 $e^{3.4}$ 与 $3.4^5=454.35424$ 可见幂函数计算的优越性。",
            "若 $f'(x_0)$ 存在，则 $f(x)=f(x_0)+f'(x_0)(x-x_0)+o(x-x_0)$；记 $P_1(x)=f(x_0)+f'(x_0)(x-x_0)$，则 $P_1(x_0)=f(x_0)$、$P_1'(x_0)=f'(x_0)$，余项 $R_1(x)=o(x-x_0)$。",
            "例如在 $x=0$ 附近：$\\ln(1+x)\\approx x$，$e^x\\approx 1+x$。",
            "提高精度的思路：让多项式与函数在 $x_0$ 处直到 $n$ 阶导数都相同——相交、同切线、同弯曲方向……相同导数阶数越高，局部近似程度越高（如同位置、同速度、同加速度的两个质点运动彼此贴近）。"
          ],
          "formulas": [
            "f(x)=f(x_0)+f'(x_0)(x-x_0)+o(x-x_0)"
          ],
          "source": "泰勒公式1.pdf",
          "pages": "3-9",
          "figure": {
            "src": "/figures/taylor.svg",
            "caption": "在 $x=0$ 附近，次数越高的泰勒多项式越贴近 $\\sin x$：一次、三次、五次近似依次改进。"
          },
          "exampleIds": [
            "e2-2-07"
          ]
        },
        {
          "id": "c-2-7-02",
          "sectionId": "dut-2-9",
          "kind": "formula",
          "title": "n 阶泰勒多项式及其系数",
          "brief": "要求 $P_n^{(k)}(x_0)=f^{(k)}(x_0)$，逐次求导代入即定出系数 $a_k=\\frac{f^{(k)}(x_0)}{k!}$。",
          "body": [
            "令 $P_n(x)=a_0+a_1(x-x_0)+a_2(x-x_0)^2+\\cdots+a_n(x-x_0)^n$，要求 $P_n(x_0)=f(x_0),P_n'(x_0)=f'(x_0),\\cdots,P_n^{(n)}(x_0)=f^{(n)}(x_0)$。",
            "逐次求导：$P_n'(x)=a_1+2a_2(x-x_0)+\\cdots$，$P_n''(x)=2!a_2+\\cdots$，……，$P_n^{(n)}(x)=n!a_n$；代入 $x=x_0$ 得 $a_0=f(x_0)$，$a_1=f'(x_0)$，$a_2=\\frac{f''(x_0)}{2!}$，……，$a_n=\\frac{f^{(n)}(x_0)}{n!}$。",
            "故 $P_n(x)=f(x_0)+f'(x_0)(x-x_0)+\\frac{f''(x_0)}{2!}(x-x_0)^2+\\cdots+\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n$，称为 $f$ 在 $x_0$ 的 $n$ 阶泰勒多项式。",
            "二次情形的验证：$P_2(x)=f(x_0)+f'(x_0)(x-x_0)+\\frac{f''(x_0)}{2}(x-x_0)^2$ 满足 $f(x)=P_2(x)+o((x-x_0)^2)$（证明见推导）。"
          ],
          "formulas": [
            "P_n(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k"
          ],
          "derivation": [
            "证 $f(x)=P_2(x)+o((x-x_0)^2)$：考察 $\\frac{0}{0}$ 型极限 $\\lim_{x\\to x_0}\\frac{f(x)-\\left[f(x_0)+f'(x_0)(x-x_0)+\\frac{f''(x_0)}{2}(x-x_0)^2\\right]}{(x-x_0)^2}$。",
            "用一次洛必达：$=\\lim_{x\\to x_0}\\frac{f'(x)-[f'(x_0)+f''(x_0)(x-x_0)]}{2(x-x_0)}$。",
            "注意 $f''(x)$ 不一定存在，不能再用洛必达；改拆为 $=\\frac{1}{2}\\lim_{x\\to x_0}\\left[\\frac{f'(x)-f'(x_0)}{x-x_0}-f''(x_0)\\right]=\\frac{1}{2}[f''(x_0)-f''(x_0)]=0$。",
            "故余项是 $(x-x_0)^2$ 的高阶无穷小，结论成立。"
          ],
          "source": "泰勒公式1.pdf",
          "pages": "6-10",
          "exampleIds": [
            "e2-2-07"
          ]
        },
        {
          "id": "c-2-7-03",
          "sectionId": "dut-2-9",
          "kind": "theorem",
          "title": "具有皮亚诺余项的泰勒定理",
          "brief": "只要 $f^{(n)}(x_0)$ 存在，就有 $f(x)=P_n(x)+o((x-x_0)^n)$：余项是「定性」的高阶无穷小。",
          "body": [
            "设 $f^{(n)}(x_0)$ 存在，则 $f(x)$ 在 $x_0$ 点可展为 $n$ 阶泰勒公式：$f(x)=f(x_0)+f'(x_0)(x-x_0)+\\frac{f''(x_0)}{2!}(x-x_0)^2+\\cdots+\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n+o((x-x_0)^n)\\ (x\\to x_0)$。",
            "余项 $R_n(x)=o((x-x_0)^n)$ 称为皮亚诺（Peano）余项。",
            "适用场景：求极限、判断无穷小阶数等「局部定性」问题；它只要求 $n$ 阶导数在一点存在。",
            "证明思路：对 $\\lim_{x\\to x_0}\\frac{f(x)-P_n(x)}{(x-x_0)^n}$ 连续使用 $n-1$ 次洛必达法则，最后一步改用 $n$ 阶导数的定义，得极限为 $0$。"
          ],
          "formulas": [
            "f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+o((x-x_0)^n)"
          ],
          "tips": [
            "皮亚诺余项不能给出误差的具体大小，只能保证「比 $(x-x_0)^n$ 更高阶」；要定量估计误差需拉格朗日余项。"
          ],
          "source": "泰勒公式1.pdf；第2.9节-Taylor公式-1106.pdf",
          "pages": "11",
          "exampleIds": [
            "e2-2-08",
            "ex-dut-2-9-4"
          ]
        },
        {
          "id": "c-2-7-04",
          "sectionId": "dut-2-9",
          "kind": "theorem",
          "title": "泰勒多项式的唯一性定理",
          "brief": "任何满足 $f(x)-Q_n(x)=o((x-x_0)^n)$ 的 $n$ 次多项式 $Q_n$，其系数必为泰勒系数——泰勒多项式是唯一的。",
          "body": [
            "设 $f$ 在 $x_0$ 处具有 $n$ 阶导数。若多项式 $a_0+a_1(x-x_0)+\\cdots+a_n(x-x_0)^n$ 满足 $f(x)-[a_0+a_1(x-x_0)+\\cdots+a_n(x-x_0)^n]=o((x-x_0)^n)$，则必有 $a_0=f(x_0),a_1=f'(x_0),a_2=\\frac{f''(x_0)}{2!},\\cdots,a_n=\\frac{f^{(n)}(x_0)}{n!}$。",
            "意义：用「间接法」（代换、加减、乘除已知展开式）凑出的展开式，只要余项阶数达标，就一定是泰勒展开式，不必逐阶求导验证。"
          ],
          "formulas": [
            "f(x)-Q_n(x)=o((x-x_0)^n)\\ \\Rightarrow\\ a_k=\\frac{f^{(k)}(x_0)}{k!}"
          ],
          "exampleIds": [
            "e-2-7-01",
            "ex-dut-2-9-1"
          ],
          "source": "泰勒公式1.pdf；第2.9节-Taylor公式(2).pdf",
          "pages": "12"
        },
        {
          "id": "c-2-7-05",
          "sectionId": "dut-2-9",
          "kind": "theorem",
          "title": "泰勒中值定理：拉格朗日余项与误差估计",
          "brief": "若 $f$ 在区间内 $n+1$ 阶可导，则余项可写成 $R_n(x)=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-x_0)^{n+1}$，误差由此可估。",
          "body": [
            "设 $f$ 在包含 $x_0$ 的开区间 $(a,b)$ 内具有 $n+1$ 阶导数，则对区间内任意 $x$：$f(x)=P_n(x)+R_n(x)$，其中 $R_n(x)=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-x_0)^{n+1}$，$\\xi$ 在 $x_0$ 与 $x$ 之间（拉格朗日余项）。",
            "证明思路：$R_n$ 与 $F(x)=(x-x_0)^{n+1}$ 在 $x_0$ 处直到 $n$ 阶导数都为 0，反复使用柯西中值定理 $n+1$ 次，把比值 $\\frac{R_n(x)}{(x-x_0)^{n+1}}$ 逐层化为 $\\frac{R_n^{(n+1)}(\\xi)}{(n+1)!}=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}$。",
            "误差估计：若 $|f^{(n+1)}(x)|\\le M$ 在 $(a,b)$ 内成立，则 $|R_n(x)|\\le \\frac{M}{(n+1)!}|x-x_0|^{n+1}$。",
            "特例 $n=0$：$f(x)=f(x_0)+f'(\\xi)(x-x_0)$，即拉格朗日中值定理——泰勒公式是它的推广。",
            "特例 $n=1$（皮亚诺型）：$f(x)=f(x_0)+f'(x_0)(x-x_0)+o(x-x_0)$，即微分近似公式。",
            "当 $x\\to x_0$ 时拉格朗日余项自动退化为皮亚诺余项：$\\frac{R_n(x)}{(x-x_0)^n}=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-x_0)\\to 0$。",
            "误差可控的两条途径：固定 $n$，让 $x$ 充分接近 $x_0$；或固定 $x$，让 $n$ 充分大，都可使 $|R_n(x)|$ 小于预先给定的误差界。"
          ],
          "formulas": [
            "R_n(x)=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-x_0)^{n+1}",
            "|R_n(x)|\\le \\frac{M}{(n+1)!}|x-x_0|^{n+1}"
          ],
          "derivation": [
            "余项满足 $R_n(x_0)=R_n'(x_0)=\\cdots=R_n^{(n)}(x_0)=0$；令 $F(x)=(x-x_0)^{n+1}$，则 $F(x_0)=F'(x_0)=\\cdots=F^{(n)}(x_0)=0$，$F^{(n+1)}(x)=(n+1)!$。",
            "$\\frac{R_n(x)}{(x-x_0)^{n+1}}=\\frac{R_n(x)-R_n(x_0)}{F(x)-F(x_0)}=\\frac{R_n'(\\xi_1)}{F'(\\xi_1)}$（$\\xi_1$ 在 $x_0$ 与 $x$ 之间）。",
            "$=\\frac{R_n'(\\xi_1)-R_n'(x_0)}{F'(\\xi_1)-F'(x_0)}=\\frac{R_n''(\\xi_2)}{F''(\\xi_2)}$（$\\xi_2$ 在 $x_0$ 与 $\\xi_1$ 之间）；反复用柯西中值定理。",
            "$=\\frac{R_n^{(n)}(\\xi_n)-R_n^{(n)}(x_0)}{F^{(n)}(\\xi_n)-F^{(n)}(x_0)}=\\frac{R_n^{(n+1)}(\\xi)}{(n+1)!}$（$\\xi$ 在 $x_0$ 与 $x$ 之间）。",
            "因 $P_n^{(n+1)}(x)=0$，故 $R_n^{(n+1)}(x)=f^{(n+1)}(x)$，得 $R_n(x)=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-x_0)^{n+1}$。"
          ],
          "source": "泰勒公式2.pdf；第2.9节-Taylor公式-1106.pdf",
          "pages": "4-6",
          "exampleIds": [
            "e2-2-07",
            "ex-dut-2-9-10"
          ]
        },
        {
          "id": "c-2-7-06",
          "sectionId": "dut-2-9",
          "kind": "formula",
          "title": "麦克劳林公式",
          "brief": "取 $x_0=0$ 的泰勒公式；拉格朗日余项中 $\\xi=\\theta x\\ (0<\\theta<1)$。",
          "body": [
            "在泰勒公式中取 $x_0=0$，称为麦克劳林（Maclaurin）公式：$f(x)=f(0)+f'(0)x+\\frac{f''(0)}{2!}x^2+\\cdots+\\frac{f^{(n)}(0)}{n!}x^n+R_n(x)$。",
            "拉格朗日余项中 $\\xi$ 在 $0$ 与 $x$ 之间，可令 $\\xi=\\theta x\\ (0<\\theta<1)$，即 $R_n(x)=\\frac{f^{(n+1)}(\\theta x)}{(n+1)!}x^{n+1}$。",
            "皮亚诺形式：$f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(0)}{k!}x^k+o(x^n)$，是求极限时最常用的展开工具。"
          ],
          "formulas": [
            "f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(0)}{k!}x^k+\\frac{f^{(n+1)}(\\theta x)}{(n+1)!}x^{n+1},\\quad 0<\\theta<1"
          ],
          "source": "泰勒公式3.pdf",
          "pages": "4",
          "exampleIds": [
            "e2-2-07"
          ]
        },
        {
          "id": "c-2-7-07",
          "sectionId": "dut-2-9",
          "kind": "formula",
          "title": "常用函数的麦克劳林公式",
          "brief": "五个必须熟记的展开：$e^x$、$\\sin x$、$\\cos x$、$(1+x)^\\alpha$、$\\ln(1+x)$；系数由各函数的高阶导数公式直接代入。",
          "body": [
            "$e^x=1+x+\\frac{x^2}{2!}+\\frac{x^3}{3!}+\\cdots+\\frac{x^n}{n!}+R_n(x)$，其中 $R_n(x)=\\frac{e^{\\theta x}}{(n+1)!}x^{n+1}$（因 $(e^x)^{(k)}=e^x$，$f^{(k)}(0)=1$）。",
            "$\\sin x=x-\\frac{x^3}{3!}+\\frac{x^5}{5!}-\\cdots+(-1)^{m-1}\\frac{x^{2m-1}}{(2m-1)!}+R_{2m}(x)$，$R_{2m}(x)=\\frac{\\sin\\left(\\theta x+\\frac{2m+1}{2}\\pi\\right)}{(2m+1)!}x^{2m+1}$；也可写到 $2m+1$ 次项配 $R_{2m+2}$。",
            "$\\cos x=1-\\frac{x^2}{2!}+\\frac{x^4}{4!}-\\cdots+(-1)^m\\frac{x^{2m}}{(2m)!}+R_{2m+1}(x)$，$R_{2m+1}(x)=\\frac{\\cos(\\theta x+(m+1)\\pi)}{(2m+2)!}x^{2m+2}$。",
            "$(1+x)^\\alpha=1+\\alpha x+\\frac{\\alpha(\\alpha-1)}{2!}x^2+\\cdots+\\frac{\\alpha(\\alpha-1)\\cdots(\\alpha-n+1)}{n!}x^n+R_n(x)$，$R_n(x)=\\frac{\\alpha(\\alpha-1)\\cdots(\\alpha-n)}{(n+1)!}(1+\\theta x)^{\\alpha-n-1}x^{n+1}$。当 $\\alpha$ 为正整数 $n$ 时 $R_n(x)=0$，即牛顿二项式展开 $(1+x)^n=1+C_n^1x+C_n^2x^2+\\cdots+C_n^nx^n$。",
            "$\\ln(1+x)=x-\\frac{x^2}{2}+\\frac{x^3}{3}-\\cdots+(-1)^{n-1}\\frac{x^n}{n}+R_n(x)$，$R_n(x)=\\frac{(-1)^n}{(n+1)(1+\\theta x)^{n+1}}x^{n+1}$。",
            "补充展开（皮亚诺型）：$\\frac{1}{1-x}=1+x+x^2+\\cdots+x^n+o(x^n)$；$\\frac{1}{1+x}=1-x+x^2-\\cdots+(-1)^nx^n+o(x^n)$；$\\arctan x=x-\\frac{x^3}{3}+\\frac{x^5}{5}-\\cdots+(-1)^m\\frac{x^{2m+1}}{2m+1}+o(x^{2m+2})$。",
            "低阶常用：$\\tan x=x+\\frac{x^3}{3}+o(x^3)$，$\\arcsin x=x+\\frac{x^3}{6}+o(x^3)$，$\\arctan x=x-\\frac{x^3}{3}+o(x^3)$。",
            "两条运算性质：复合——若 $f(x)=P_n(x)+o(x^n)$，则 $f(\\varphi(x))=P_n(\\varphi(x))+o(\\varphi^n(x))$（$\\varphi(x)\\to 0$）；逐项求导——当 $P_n$ 是 $f$ 在 $0$ 点的 Taylor 多项式（$f$ 在 $0$ 点 $n$ 阶可导）时，$f'(x)=P_n'(x)+o(x^{n-1})$（注意：对一般的 $o(x^n)$ 展开不能无条件求导）。"
          ],
          "formulas": [
            "e^x=1+x+\\frac{x^2}{2!}+\\cdots+\\frac{x^n}{n!}+o(x^n)",
            "\\sin x=x-\\frac{x^3}{3!}+\\frac{x^5}{5!}-\\cdots+(-1)^{m-1}\\frac{x^{2m-1}}{(2m-1)!}+o(x^{2m})",
            "\\cos x=1-\\frac{x^2}{2!}+\\frac{x^4}{4!}-\\cdots+(-1)^m\\frac{x^{2m}}{(2m)!}+o(x^{2m+1})",
            "(1+x)^\\alpha=1+\\alpha x+\\frac{\\alpha(\\alpha-1)}{2!}x^2+\\cdots+\\frac{\\alpha(\\alpha-1)\\cdots(\\alpha-n+1)}{n!}x^n+o(x^n)",
            "\\ln(1+x)=x-\\frac{x^2}{2}+\\frac{x^3}{3}-\\cdots+(-1)^{n-1}\\frac{x^n}{n}+o(x^n)"
          ],
          "tips": [
            "正弦只含奇次项、余弦只含偶次项（奇偶函数展开的奇偶性），可用来检查记忆。",
            "间接展开：把 $x$ 换成 $-x$、$x^2$、$-\\frac{x^2}{2}$ 等仍合法（唯一性定理保证），例如 $e^{-\\frac{x^2}{2}}$ 的展开见本节例题。"
          ],
          "exampleIds": [
            "e-2-7-01",
            "e2-2-08",
            "ex-dut-2-9-2",
            "ex-dut-2-9-3",
            "ex-dut-2-9-5"
          ],
          "source": "泰勒公式3.pdf；第2.9节-Taylor公式-1106.pdf；第2.9节-Taylor公式(2).pdf",
          "pages": "5-10"
        },
        {
          "id": "c2-2-08",
          "kind": "method",
          "title": "泰勒公式的近似计算与误差估计",
          "brief": "拉格朗日余项给出可计算的误差上界；常用展开支撑间接展开法。",
          "body": [
            "若 $|f^{(n+1)}(x)|\\le M$ 在区间上成立，则 $|R_n(x)|\\le \\frac{M}{(n+1)!}|x-x_0|^{n+1}$，误差可具体估算。",
            "取 $x_0=0$ 得近似公式 $f(x)\\approx f(0)+f'(0)x+\\frac{f''(0)}{2!}x^2+\\cdots+\\frac{f^{(n)}(0)}{n!}x^n$，误差 $|R_n(x)|\\le\\frac{M}{(n+1)!}|x|^{n+1}$。",
            "常用展开（皮亚诺余项）：$e^x$、$\\sin x$、$\\cos x$、$\\ln(1+x)$、$(1+x)^m$、$\\frac1{1-x}$；间接展开法用它们组合出更复杂函数的展开式，也可求极限。",
            "求极限的展开原则：$\\frac{A}{B}$ 型分子分母展开到同阶；$A-B$ 型分别展开到系数首次不相等的最低幂次。",
            "高阶无穷小运算：$o(x^n)+o(x^m)=o(x^{\\min(n,m)})$，$o(x^n)\\cdot o(x^m)=o(x^{n+m})$，$x^m\\cdot o(x^n)=o(x^{n+m})$，$o(kx^n)=o(x^n)\\ (k\\ne 0)$。"
          ],
          "formulas": [
            "|R_n(x)|\\le \\frac{M}{(n+1)!}\\,|x-x_0|^{n+1}",
            "\\frac{1}{1-x}=1+x+x^2+\\cdots+x^n+o(x^n)"
          ],
          "exampleIds": [
            "e2-2-07",
            "e2-2-08",
            "ex-dut-2-9-7",
            "ex-dut-2-9-8",
            "ex-dut-2-9-9"
          ],
          "source": "高等数学上册课件3.ppt；第2.9节-Taylor公式(2).pdf",
          "pages": "第 75–77 页、81–82",
          "sectionId": "dut-2-9"
        },
        {
          "id": "c-2-7-08",
          "sectionId": "dut-2-9",
          "kind": "method",
          "title": "泰勒公式四大应用与余项选择",
          "brief": "证等式/不等式用拉格朗日余项；求高阶导数、求极限用皮亚诺余项；近似计算用拉格朗日余项估误差。",
          "body": [
            "应用1 证明等式或不等式（拉格朗日型余项）：难点是四选——构造函数、选展开点 $x_0$（常选已知导数信息的点，如极值点处 $f'(c)=0$）、选代入的 $x$（常选区间端点）、定阶数 $n$（常比结论中出现的导数阶数低一阶）。",
            "应用2 求高阶导数（皮亚诺型余项＋唯一性）：把 $f$ 展开成 $a_0+a_1x+\\cdots+a_nx^n+o(x^n)$，比较系数即得 $f^{(k)}(0)=k!\\,a_k$，不必逐阶求导。",
            "应用3 求极限与无穷小阶数（皮亚诺型余项）：比洛必达法则更简洁，尤其适合需要多次求导的题。",
            "应用4 近似计算（拉格朗日型余项）：用 $|R_n(x)|\\le\\frac{M}{(n+1)!}|x-x_0|^{n+1}$ 控制误差，反解满足精度所需的 $n$。"
          ],
          "tips": [
            "结论含 $f^{(n+1)}(\\xi)$ 或需要具体数值估计时选拉格朗日余项；只关心 $x\\to x_0$ 的局部行为时选皮亚诺余项。"
          ],
          "exampleIds": [
            "ex-dut-2-9-6",
            "ex-dut-2-9-11",
            "ex-dut-2-9-12"
          ],
          "source": "第2.9节-Taylor公式(2).pdf",
          "pages": "14-28"
        }
      ],
      "examples": [
        {
          "id": "e-2-7-01",
          "sectionId": "dut-2-9",
          "label": "例 1",
          "problem": "求 $y=e^{-\\frac{x^2}{2}}$ 的 $2n$ 阶麦克劳林公式。",
          "solution": [
            "已知 $e^x=1+x+\\frac{x^2}{2!}+\\frac{x^3}{3!}+\\cdots+\\frac{x^n}{n!}+o(x^n)$。",
            "上式中 $x$ 是任意的，于是把 $x$ 换成 $-\\frac{x^2}{2}$：$e^{-\\frac{x^2}{2}}=1+\\left(-\\frac{x^2}{2}\\right)+\\frac{1}{2!}\\left(-\\frac{x^2}{2}\\right)^2+\\frac{1}{3!}\\left(-\\frac{x^2}{2}\\right)^3+\\cdots+\\frac{1}{n!}\\left(-\\frac{x^2}{2}\\right)^n+o\\left(\\left(-\\frac{x^2}{2}\\right)^n\\right)$。",
            "整理得 $e^{-\\frac{x^2}{2}}=1-\\frac{x^2}{2}+\\frac{x^4}{2!\\,2^2}-\\frac{x^6}{3!\\,2^3}+\\cdots+\\frac{(-1)^n x^{2n}}{n!\\,2^n}+o(x^{2n})$。"
          ],
          "answer": "$e^{-\\frac{x^2}{2}}=\\sum_{k=0}^{n}\\frac{(-1)^k x^{2k}}{k!\\,2^k}+o(x^{2n})$",
          "source": "泰勒公式3.pdf",
          "pages": "11"
        },
        {
          "id": "e2-2-07",
          "label": "例 2",
          "problem": "求 $f(x)=e^x$ 的 $n$ 阶麦克劳林公式，并给出 $e$ 的近似表达式与误差。",
          "solution": [
            "因 $f'(x)=f''(x)=\\cdots=f^{(n)}(x)=e^x$，故 $f(0)=f'(0)=\\cdots=f^{(n)}(0)=1$。",
            "注意 $f^{(n+1)}(\\theta x)=e^{\\theta x}$，代入泰勒公式得 $e^x=1+x+\\frac{x^2}{2!}+\\cdots+\\frac{x^n}{n!}+\\frac{e^{\\theta x}}{(n+1)!}x^{n+1}\\ (0<\\theta<1)$。",
            "于是 $e^x\\approx 1+x+\\frac{x^2}{2!}+\\cdots+\\frac{x^n}{n!}$，误差 $|R_n(x)|=\\left|\\frac{e^{\\theta x}}{(n+1)!}x^{n+1}\\right|\\le\\frac{e^{|x|}}{(n+1)!}|x|^{n+1}$（$x=0$ 时余项为 $0$，取等号）。",
            "取 $x=1$ 得 $e\\approx 1+1+\\frac1{2!}+\\cdots+\\frac1{n!}$，误差 $|R_n|<\\frac{e}{(n+1)!}<\\frac{3}{(n+1)!}$。"
          ],
          "answer": "$e^x=\\sum_{k=0}^{n}\\frac{x^k}{k!}+\\frac{e^{\\theta x}}{(n+1)!}x^{n+1}$；$e\\approx\\sum_{k=0}^{n}\\frac1{k!}$。",
          "source": "高等数学上册课件3.ppt",
          "pages": "第 78–79 页",
          "sectionId": "dut-2-9"
        },
        {
          "id": "e2-2-08",
          "label": "例 3",
          "problem": "求 $y=\\frac1{3-x}$ 在 $x=1$ 处的泰勒展开式（带皮亚诺余项）。",
          "solution": [
            "变形 $y=\\frac1{3-x}=\\frac1{2-(x-1)}=\\frac12\\cdot\\frac1{1-\\frac{x-1}{2}}$。",
            "利用 $\\frac1{1-u}=1+u+u^2+\\cdots+u^n+o(u^n)$，取 $u=\\frac{x-1}{2}$。",
            "得 $y=\\frac12+\\frac{x-1}{2^2}+\\frac{(x-1)^2}{2^3}+\\cdots+\\frac{(x-1)^n}{2^{n+1}}+o\\big((x-1)^n\\big)$。"
          ],
          "answer": "$\\frac1{3-x}=\\sum_{k=0}^{n}\\frac{(x-1)^k}{2^{k+1}}+o\\big((x-1)^n\\big)$。",
          "source": "高等数学上册课件3.ppt",
          "pages": "第 82 页",
          "sectionId": "dut-2-9"
        },
        {
          "id": "ex-dut-2-9-1",
          "sectionId": "dut-2-9",
          "label": "例 4",
          "problem": "设 $f$ 在 $0$ 的某邻域内三阶可导，且 $f(x)=x-\\dfrac{x^2}{2}+\\dfrac{x^3}{3}+o(x^3)$（$x\\to 0$），求 $f(0),f'(0),f''(0),f'''(0)$。",
          "solution": [
            "因 $f$ 在 $0$ 附近三阶可导，由带佩亚诺余项的泰勒展开的唯一性，把已知展开式与标准形式 $f(0)+f'(0)x+\\frac{f''(0)}{2!}x^2+\\frac{f'''(0)}{3!}x^3+o(x^3)$ 逐项比较系数。",
            "$f(0)=0$，$f'(0)=1$，$\\frac{f''(0)}{2!}=-\\frac12\\Rightarrow f''(0)=-1$，$\\frac{f'''(0)}{3!}=\\frac13\\Rightarrow f'''(0)=2$。",
            "【要点】不必知道 $f$ 的具体表达式，展开式系数直接携带各阶导数信息：$f^{(k)}(0)=k!\\,a_k$。"
          ],
          "answer": "$f(0)=0,\\ f'(0)=1,\\ f''(0)=-1,\\ f'''(0)=2$",
          "source": "第2.9节-Taylor公式(2).pdf",
          "pages": "8"
        },
        {
          "id": "ex-dut-2-9-2",
          "sectionId": "dut-2-9",
          "label": "例 5",
          "problem": "求 $f(x)=\\dfrac{1}{1-x}$ 的 $n$ 阶带皮亚诺型余项的麦克劳林公式（两种方法）。",
          "solution": [
            "【解法一】直接求导：$f^{(k)}(x)=\\frac{k!}{(1-x)^{k+1}}$，故 $f^{(k)}(0)=k!$，系数 $\\frac{f^{(k)}(0)}{k!}=1$。",
            "得 $\\frac{1}{1-x}=1+x+x^2+\\cdots+x^n+o(x^n)$。",
            "【解法二】间接代换：已知 $\\frac{1}{1+x}=1-x+x^2-\\cdots+(-1)^nx^n+o(x^n)$，把 $x$ 换成 $-x$：",
            "$\\frac{1}{1-x}=1-(-x)+(-x)^2-\\cdots+(-1)^n(-x)^n+o((-x)^n)=1+x+x^2+\\cdots+x^n+o(x^n)$。"
          ],
          "answer": "$\\dfrac{1}{1-x}=1+x+x^2+\\cdots+x^n+o(x^n)$",
          "source": "第2.9节-Taylor公式-1106.pdf",
          "pages": "24"
        },
        {
          "id": "ex-dut-2-9-3",
          "sectionId": "dut-2-9",
          "label": "例 6",
          "problem": "求 $f(x)=\\arctan x$ 的 $n$ 阶带皮亚诺型余项的麦克劳林公式。",
          "solution": [
            "【解法一】利用莱布尼兹公式：由 $(1+x^2)f'(x)=1$ 两边取 $n$ 阶导数得 $(1+x^2)f^{(n+1)}(x)+2nxf^{(n)}(x)+n(n-1)f^{(n-1)}(x)=0$；令 $x=0$ 得递推 $f^{(n+1)}(0)=-n(n-1)f^{(n-1)}(0)$。",
            "结合 $f(0)=0,f'(0)=1$ 解得：$n=2m+1$ 时 $f^{(n)}(0)=(-1)^m(2m)!$；$n=2m$ 时 $f^{(n)}(0)=0$。",
            "【解法二】先展开导数再比较系数：$f'(x)=\\frac{1}{1+x^2}=1-x^2+x^4-\\cdots+(-1)^nx^{2n}+o(x^{2n})$；另一方面 $f'(x)=f'(0)+f''(0)x+\\cdots+\\frac{f^{(n)}(0)}{(n-1)!}x^{n-1}+o(x^{n-1})$。",
            "比较 $x^{n-1}$ 系数：$\\frac{f^{(n)}(0)}{(n-1)!}=(-1)^m$（$n=2m+1$）或 $0$（$n=2m$），故 $\\frac{f^{(n)}(0)}{n!}=\\frac{(-1)^m}{2m+1}$（奇数阶）或 $0$（偶数阶）。",
            "所以 $\\arctan x=x-\\frac{x^3}{3}+\\frac{x^5}{5}-\\cdots+(-1)^m\\frac{x^{2m+1}}{2m+1}+o(x^{2m+2})$。",
            "特例：取 $x=1$ 得 $\\pi=4\\arctan 1\\approx 4\\left(1-\\frac13+\\frac15-\\cdots+\\frac{(-1)^m}{2m+1}\\right)$。"
          ],
          "answer": "$\\arctan x=x-\\dfrac{x^3}{3}+\\dfrac{x^5}{5}-\\cdots+(-1)^m\\dfrac{x^{2m+1}}{2m+1}+o(x^{2m+2})$",
          "source": "第2.9节-Taylor公式-1106.pdf",
          "pages": "25-27"
        },
        {
          "id": "ex-dut-2-9-4",
          "sectionId": "dut-2-9",
          "label": "例 7",
          "problem": "将 $f(x)=\\sin x$ 在 $x=\\dfrac{\\pi}{4}$ 处展开为 $2$ 阶泰勒公式（两种余项各写一种）。",
          "solution": [
            "【法一】直接求导：$f(\\frac{\\pi}{4})=\\frac{\\sqrt2}{2}$，$f'(\\frac{\\pi}{4})=\\cos\\frac{\\pi}{4}=\\frac{\\sqrt2}{2}$，$f''(\\frac{\\pi}{4})=-\\sin\\frac{\\pi}{4}=-\\frac{\\sqrt2}{2}$。",
            "拉格朗日型余项：$\\sin x=\\frac{\\sqrt2}{2}+\\frac{\\sqrt2}{2}\\left(x-\\frac{\\pi}{4}\\right)-\\frac{\\sqrt2}{4}\\left(x-\\frac{\\pi}{4}\\right)^2-\\frac{\\cos\\xi}{6}\\left(x-\\frac{\\pi}{4}\\right)^3$（$\\xi$ 介于 $x$ 与 $\\frac{\\pi}{4}$ 之间）。",
            "【法二】加法公式＋已知展开：$\\sin x=\\sin\\left[\\left(x-\\frac{\\pi}{4}\\right)+\\frac{\\pi}{4}\\right]=\\frac{\\sqrt2}{2}\\left[\\sin\\left(x-\\frac{\\pi}{4}\\right)+\\cos\\left(x-\\frac{\\pi}{4}\\right)\\right]$。",
            "记 $u=x-\\frac{\\pi}{4}$，代入 $\\sin u=u+o(u^2)$、$\\cos u=1-\\frac{u^2}{2}+o(u^2)$，得皮亚诺型：$\\sin x=\\frac{\\sqrt2}{2}+\\frac{\\sqrt2}{2}\\left(x-\\frac{\\pi}{4}\\right)-\\frac{\\sqrt2}{4}\\left(x-\\frac{\\pi}{4}\\right)^2+o\\left(\\left(x-\\frac{\\pi}{4}\\right)^2\\right)$。"
          ],
          "answer": "$\\sin x=\\dfrac{\\sqrt2}{2}+\\dfrac{\\sqrt2}{2}\\left(x-\\dfrac{\\pi}{4}\\right)-\\dfrac{\\sqrt2}{4}\\left(x-\\dfrac{\\pi}{4}\\right)^2+o\\left(\\left(x-\\dfrac{\\pi}{4}\\right)^2\\right)$",
          "source": "第2.9节-Taylor公式(2).pdf",
          "pages": "11-12"
        },
        {
          "id": "ex-dut-2-9-5",
          "sectionId": "dut-2-9",
          "label": "例 8",
          "problem": "将 $f(x)=e^x\\cos x$ 展开为 $4$ 阶带皮亚诺型余项的麦克劳林公式。",
          "solution": [
            "分别展开到 $4$ 阶：$e^x=1+x+\\frac{x^2}{2}+\\frac{x^3}{6}+\\frac{x^4}{24}+o(x^4)$，$\\cos x=1-\\frac{x^2}{2}+\\frac{x^4}{24}+o(x^4)$。",
            "相乘并按幂次收集（高于 $4$ 次的项并入 $o(x^4)$）：常数项 $1$；$x$ 项 $1$；$x^2$ 项 $\\frac12-\\frac12=0$；$x^3$ 项 $\\frac16-\\frac12=-\\frac13$；$x^4$ 项 $\\frac1{24}+\\frac1{24}-\\frac12\\cdot\\frac12=-\\frac16$。",
            "故 $e^x\\cos x=1+x-\\frac{x^3}{3}-\\frac{x^4}{6}+o(x^4)$。",
            "【要点】乘积展开只需各因子展开到目标阶数，交叉项中次数超标的直接舍入余项。"
          ],
          "answer": "$e^x\\cos x=1+x-\\dfrac{x^3}{3}-\\dfrac{x^4}{6}+o(x^4)$",
          "source": "第2.9节-Taylor公式(2).pdf",
          "pages": "13"
        },
        {
          "id": "ex-dut-2-9-6",
          "sectionId": "dut-2-9",
          "label": "例 9",
          "problem": "设 $f(x)=x^2\\ln(1+x^2)$，求 $f^{(100)}(0)$。",
          "solution": [
            "逐阶求导 $100$ 次不现实，改用展开式比较系数。由 $\\ln(1+t)=t-\\frac{t^2}{2}+\\frac{t^3}{3}-\\cdots+(-1)^{n-1}\\frac{t^n}{n}+o(t^n)$，取 $t=x^2$：",
            "$\\ln(1+x^2)=x^2-\\frac{x^4}{2}+\\frac{x^6}{3}-\\cdots+(-1)^{n-1}\\frac{x^{2n}}{n}+o(x^{2n})$。",
            "乘以 $x^2$：$f(x)=x^4-\\frac{x^6}{2}+\\frac{x^8}{3}-\\cdots+(-1)^{n-1}\\frac{x^{2n+2}}{n}+o(x^{2n+2})$。",
            "$x^{100}$ 项对应 $2n+2=100$ 即 $n=49$，系数为 $\\frac{(-1)^{48}}{49}=\\frac{1}{49}$。",
            "由唯一性 $\\frac{f^{(100)}(0)}{100!}=\\frac{1}{49}$，故 $f^{(100)}(0)=\\frac{100!}{49}$。"
          ],
          "answer": "$f^{(100)}(0)=\\dfrac{100!}{49}$",
          "source": "第2.9节-Taylor公式(2).pdf",
          "pages": "20"
        },
        {
          "id": "ex-dut-2-9-7",
          "sectionId": "dut-2-9",
          "label": "例 10",
          "problem": "求 $\\lim_{x\\to\\infty}\\left[x-x^2\\ln\\left(1+\\dfrac{1}{x}\\right)\\right]$。",
          "solution": [
            "令 $t=\\frac1x$，则 $x\\to\\infty$ 时 $t\\to 0$，原式 $=\\lim_{t\\to 0}\\left[\\frac1t-\\frac{\\ln(1+t)}{t^2}\\right]=\\lim_{t\\to 0}\\frac{t-\\ln(1+t)}{t^2}$。",
            "用展开 $\\ln(1+t)=t-\\frac{t^2}{2}+o(t^2)$：分子 $=t-\\left(t-\\frac{t^2}{2}+o(t^2)\\right)=\\frac{t^2}{2}+o(t^2)$。",
            "故原式 $=\\lim_{t\\to 0}\\frac{\\frac{t^2}{2}+o(t^2)}{t^2}=\\frac12$。",
            "【要点】$A-B$ 型相消：展开到系数首次不相等的最低幂次（这里是 $t^2$）即可。"
          ],
          "answer": "$\\dfrac{1}{2}$",
          "source": "第2.9节-Taylor公式(2).pdf",
          "pages": "21"
        },
        {
          "id": "ex-dut-2-9-8",
          "sectionId": "dut-2-9",
          "label": "例 11",
          "problem": "求 $\\lim_{x\\to 0}\\dfrac{e^{x^2}+2\\cos x-3}{x^4}$。",
          "solution": [
            "分母是 $x^4$，分子各函数都展开到 $4$ 阶：$e^{x^2}=1+x^2+\\frac{x^4}{2}+o(x^4)$，$\\cos x=1-\\frac{x^2}{2}+\\frac{x^4}{24}+o(x^4)$。",
            "分子 $=\\left(1+x^2+\\frac{x^4}{2}\\right)+2\\left(1-\\frac{x^2}{2}+\\frac{x^4}{24}\\right)-3+o(x^4)=\\left(\\frac12+\\frac{2}{24}\\right)x^4+o(x^4)=\\frac{7}{12}x^4+o(x^4)$。",
            "故原式 $=\\frac{7}{12}$。（低次项 $1+2-3=0$、$x^2-x^2=0$ 全部相消，这正是需要展开到 $4$ 阶的原因。）"
          ],
          "answer": "$\\dfrac{7}{12}$",
          "source": "第2.9节-Taylor公式(2).pdf",
          "pages": "24"
        },
        {
          "id": "ex-dut-2-9-9",
          "sectionId": "dut-2-9",
          "label": "例 12",
          "problem": "确定常数 $a,b$，使 $x\\to 0$ 时 $f(x)=e^x-\\dfrac{1+ax}{1+bx}$ 是 $x$ 的 $3$ 阶无穷小。",
          "solution": [
            "展开：$\\frac{1}{1+bx}=1-bx+b^2x^2-b^3x^3+o(x^3)$，故 $(1+ax)\\cdot\\frac{1}{1+bx}=1+(a-b)x+(b^2-ab)x^2+(ab^2-b^3)x^3+o(x^3)$。",
            "又 $e^x=1+x+\\frac{x^2}{2}+\\frac{x^3}{6}+o(x^3)$，相减得 $f(x)=(1-a+b)x+\\left(\\frac12+ab-b^2\\right)x^2+\\left(\\frac16-ab^2+b^3\\right)x^3+o(x^3)$。",
            "$3$ 阶无穷小要求 $x,x^2$ 系数为 $0$ 而 $x^3$ 系数非 $0$：$1-a+b=0$ 且 $\\frac12+ab-b^2=0$。",
            "由第一式 $a=1+b$，代入第二式：$\\frac12+(1+b)b-b^2=\\frac12+b=0\\Rightarrow b=-\\frac12,\\ a=\\frac12$。",
            "验证 $x^3$ 系数：$\\frac16-ab^2+b^3=\\frac16-\\frac18-\\frac18=-\\frac{1}{12}\\ne 0$，确为 $3$ 阶。"
          ],
          "answer": "$a=\\dfrac{1}{2},\\ b=-\\dfrac{1}{2}$",
          "source": "第2.9节-Taylor公式(2).pdf",
          "pages": "26"
        },
        {
          "id": "ex-dut-2-9-10",
          "sectionId": "dut-2-9",
          "label": "例 13",
          "problem": "用麦克劳林公式求 $e$ 的近似值，使误差小于 $10^{-5}$。",
          "solution": [
            "在 $e^x=1+x+\\frac{x^2}{2!}+\\cdots+\\frac{x^n}{n!}+\\frac{e^{\\theta x}}{(n+1)!}x^{n+1}$ 中取 $x=1$：$e=1+1+\\frac{1}{2!}+\\cdots+\\frac{1}{n!}+\\frac{e^\\theta}{(n+1)!}$（$0<\\theta<1$）。",
            "误差 $|R_n(1)|=\\frac{e^\\theta}{(n+1)!}<\\frac{3}{(n+1)!}$，要 $\\frac{3}{(n+1)!}<10^{-5}$ 即 $(n+1)!>3\\times 10^5$。",
            "$8!=40320$ 不够，$9!=362880>300000$，故取 $n+1=9$ 即 $n=8$。",
            "$e\\approx 1+1+\\frac{1}{2!}+\\cdots+\\frac{1}{8!}\\approx 2.71828$。"
          ],
          "answer": "$e\\approx 2.71828$（取 $n=8$）",
          "source": "第2.9节-Taylor公式(2).pdf",
          "pages": "28"
        },
        {
          "id": "ex-dut-2-9-11",
          "sectionId": "dut-2-9",
          "label": "例 14",
          "problem": "设 $f(x)$ 在 $[-1,1]$ 上具有三阶连续导数，$f(-1)=0,f(1)=1,f'(0)=0$。证明：存在 $\\xi\\in(-1,1)$ 使 $f'''(\\xi)=3$。",
          "solution": [
            "在 $x_0=0$ 处展开到二阶（拉格朗日余项含三阶导数）：$f(x)=f(0)+f'(0)x+\\frac{f''(0)}{2}x^2+\\frac{f'''(\\xi)}{6}x^3$。由 $f'(0)=0$，线性项消失。",
            "取 $x=1$：$1=f(0)+\\frac{f''(0)}{2}+\\frac{f'''(\\xi_1)}{6}$（$0<\\xi_1<1$）；取 $x=-1$：$0=f(0)+\\frac{f''(0)}{2}-\\frac{f'''(\\xi_2)}{6}$（$-1<\\xi_2<0$）。",
            "两式相减得 $f'''(\\xi_1)+f'''(\\xi_2)=6$，即平均值 $\\frac{f'''(\\xi_1)+f'''(\\xi_2)}{2}=3$。",
            "$f'''$ 在 $[\\xi_2,\\xi_1]$ 上连续，设其最小值 $m$、最大值 $M$，则 $m\\le 3\\le M$；由介值定理，存在 $\\xi\\in(\\xi_2,\\xi_1)\\subset(-1,1)$ 使 $f'''(\\xi)=3$。",
            "【要点】展开点选导数信息最多的 $x_0=0$；代入点选端点 $\\pm1$；阶数选比结论导数低一阶的 $n=2$。"
          ],
          "answer": "证毕：$\\exists\\,\\xi\\in(-1,1),\\ f'''(\\xi)=3$",
          "source": "第2.9节-Taylor公式(2).pdf",
          "pages": "15-16"
        },
        {
          "id": "ex-dut-2-9-12",
          "sectionId": "dut-2-9",
          "label": "例 15",
          "problem": "设 $f(x)$ 二阶可导，$f(0)=f(1)=0$，且 $\\max_{x\\in[0,1]}f(x)=2$。证明：存在 $\\xi\\in(0,1)$，使 $f''(\\xi)\\le -16$。",
          "solution": [
            "最大值 $2$ 不在端点（端点值为 $0$），故存在 $c\\in(0,1)$ 使 $f(c)=2$；由费马引理 $f'(c)=0$。",
            "在 $x_0=c$ 处展开到一阶：$f(x)=f(c)+f'(c)(x-c)+\\frac{f''(\\xi)}{2}(x-c)^2=2+\\frac{f''(\\xi)}{2}(x-c)^2$（$\\xi$ 介于 $x$ 与 $c$ 之间）。",
            "若 $c\\le\\frac12$，取 $x=0$：$0=2+\\frac{f''(\\xi_1)}{2}c^2\\Rightarrow f''(\\xi_1)=-\\frac{4}{c^2}\\le-16$。",
            "若 $c>\\frac12$，取 $x=1$：$0=2+\\frac{f''(\\xi_2)}{2}(1-c)^2\\Rightarrow f''(\\xi_2)=-\\frac{4}{(1-c)^2}<-16$。",
            "两种情形都有某点二阶导数 $\\le-16$，即存在 $\\xi\\in(0,1)$ 使 $f''(\\xi)\\le-16$。",
            "【要点】在极值点展开可利用 $f'(c)=0$ 消去线性项；代入端点把函数值信息转化为二阶导数估计。"
          ],
          "answer": "证毕：$\\exists\\,\\xi\\in(0,1),\\ f''(\\xi)\\le-16$",
          "source": "第2.9节-Taylor公式(2).pdf",
          "pages": "17-18"
        }
      ]
    },
    {
      "id": "dut-2-10",
      "chapterId": "dut-ch2",
      "number": "2.10",
      "title": "利用导数研究函数的性态",
      "intro": "单调性、极值与最值、凹凸性与拐点、渐近线与函数图形描绘——性态分析的完整流程。",
      "sources": [
        "单调性与极值.pdf",
        "第2-8（2）章-最值与凸凹性.pdf",
        "高等数学上册课件3.ppt",
        "第2.10节-利用导数研究函数的性态(1).pdf",
        "第2.10节-利用导数研究函数的性态(2).pdf"
      ],
      "cards": [
        {
          "id": "c-2-8-01",
          "sectionId": "dut-2-10",
          "kind": "definition",
          "title": "函数单调性的定义",
          "brief": "区间上任意两点「自变量大则函数值大」为单调增加，反之为单调减少；图形沿 $x$ 轴正向上升或下降。",
          "body": [
            "设 $f$ 的定义域为 $D$，区间 $I\\subset D$。若对 $I$ 上任意两点 $x_1,x_2$，当 $x_1<x_2$ 时恒有 $f(x_1)<f(x_2)$（或 $f(x_1)>f(x_2)$），则称 $f$ 在 $I$ 上单调增加（减少）。",
            "单调增加与单调减少的函数统称单调函数；单调增加函数的图形沿 $x$ 轴正向呈上升状，单调减少呈下降状。"
          ],
          "source": "单调性与极值.pdf",
          "pages": "2",
          "exampleIds": [
            "e-2-8-01"
          ]
        },
        {
          "id": "c-2-8-02",
          "sectionId": "dut-2-10",
          "kind": "theorem",
          "title": "单调性的判别法（定理 1）",
          "brief": "区间内 $f'>0$ 则递增，$f'<0$ 则递减；证明只需在子区间上用拉格朗日中值定理。",
          "body": [
            "设 $f$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可导。若对任意 $x\\in(a,b)$ 有 $f'(x)>0$，则 $f$ 在 $[a,b]$ 上递增；若 $f'(x)<0$，则递减。",
            "直观：上升曲线各点切线斜率除个别点可能为零外均为正，即 $f'(x)\\ge 0$；判别法把「个别点为零」的情形也包含在内（只要不恒为零于任何子区间）。",
            "操作：求 $f'$，解 $f'=0$ 得驻点，连同不可导点把定义域分成若干子区间，在每个子区间上定 $f'$ 的符号。",
            "反向结论：若 $f$ 在 $(a,b)$ 内单调递增（递减）且可导，则 $f'(x)\\ge 0$（$\\le 0$）——注意只能推出非严格不等号，如 $y=x^3$ 递增但 $f'(0)=0$。",
            "放宽条件：若 $f'(x)\\ge 0$（$\\le 0$）且在任意有限子区间上 $f'(x)=0$ 的点只有有限个（孤立零点），则 $f$ 仍单调递增（递减）。例如 $f(x)=x-\\sin x$，$f'=1-\\cos x\\ge 0$，零点 $x=2k\\pi$ 孤立，故在 $(-\\infty,+\\infty)$ 上单调递增。"
          ],
          "formulas": [
            "f'(x)>0\\ \\Rightarrow\\ f\\nearrow;\\qquad f'(x)<0\\ \\Rightarrow\\ f\\searrow"
          ],
          "derivation": [
            "对任意 $x_1,x_2\\in[a,b]$，设 $x_1<x_2$；$f$ 在 $[x_1,x_2]$ 上满足拉格朗日中值定理条件。",
            "故 $f(x_2)-f(x_1)=f'(\\xi)(x_2-x_1)$，$\\xi\\in(x_1,x_2)\\subset(a,b)$。",
            "因 $f'(\\xi)>0$ 且 $x_2-x_1>0$，得 $f(x_2)-f(x_1)>0$，故 $f$ 在 $[a,b]$ 上递增。递减情形同理。"
          ],
          "tips": [
            "单调区间的分界点除驻点外，也可能是导数不存在的点，例如 $y=\\sqrt[3]{x^2}$ 在 $x=0$ 不可导，但 $x=0$ 仍是减区间与增区间的分界。",
            "若函数在某驻点两边导数同号，单调性不变：如 $y=x^3$，$y'=3x^2\\ge 0$，$x=0$ 是驻点但两侧同增，不是单调区间的分界点。"
          ],
          "exampleIds": [
            "e-2-8-01",
            "e-2-8-02",
            "e-2-8-03",
            "ex-dut-2-10-1",
            "ex-dut-2-10-2"
          ],
          "source": "单调性与极值.pdf；第2.10节-利用导数研究函数的性态(1).pdf",
          "pages": "3-8；课件(1) p4-9"
        },
        {
          "id": "c-2-8-03",
          "sectionId": "dut-2-10",
          "kind": "definition",
          "title": "极值与极值点的定义",
          "brief": "极值是「邻域内的冠军」：某邻域内其余点的函数值都比它小（大），则为极大（小）值；是局部概念，不是全局最值。",
          "body": [
            "设 $f$ 在 $(a,b)$ 内有定义，$x_0\\in(a,b)$。若存在 $x_0$ 的一个邻域，在其中当 $x\\neq x_0$ 时恒有 $f(x)<f(x_0)$，则称 $x_0$ 为极大值点，$f(x_0)$ 为极大值。",
            "若恒有 $f(x)>f(x_0)$，则称 $x_0$ 为极小值点，$f(x_0)$ 为极小值。极大值点与极小值点统称极值点。",
            "例如图形中 $f(x)=2x^3-9x^2+12x-3$ 在 $x=1$ 附近满足 $f(x)<f(1)$、在 $x=2$ 附近满足 $f(x)>f(2)$，这两点就是极值点。"
          ],
          "tips": [
            "极大值未必大于极小值：极值只比较「附近」，不比较全区间。",
            "极值点必须是区间内点，端点不谈极值。"
          ],
          "source": "单调性与极值.pdf",
          "pages": "9-10",
          "exampleIds": [
            "e-2-8-05"
          ]
        },
        {
          "id": "c-2-8-04",
          "sectionId": "dut-2-10",
          "kind": "theorem",
          "title": "极值的必要条件",
          "brief": "可导的极值点必是驻点（费马引理）；但驻点未必是极值点，不可导点也可能是极值点。",
          "body": [
            "设 $f$ 在 $x_0$ 处可导且取得极值，则 $f'(x_0)=0$。",
            "反例 1：$y=x^3$，$f'(x)=3x^2$，$f'(0)=0$，$x=0$ 是驻点但不是极值点。",
            "反例 2：$f(x)=|x|$ 在 $x=0$ 不可导，却取得极小值。",
            "结论：极值疑似点 = 驻点 + 不可导点；是否真是极值点还需充分条件判别。"
          ],
          "formulas": [
            "f\\text{ 在 }x_0\\text{ 可导且取极值}\\ \\Rightarrow\\ f'(x_0)=0"
          ],
          "source": "单调性与极值.pdf",
          "pages": "11",
          "exampleIds": [
            "e-2-8-04"
          ]
        },
        {
          "id": "c-2-8-05",
          "sectionId": "dut-2-10",
          "kind": "theorem",
          "title": "极值的第一充分条件（定理 2-8）",
          "brief": "看 $f'$ 穿过 $x_0$ 时的变号：左正右负→极大，左负右正→极小，不变号→非极值。允许 $x_0$ 处不可导。",
          "body": [
            "设 $f$ 在 $x_0$ 的某邻域内连续，在空心邻域内可导。当 $x$ 由小到大通过 $x_0$ 时：",
            "(1) $f'(x)$「左正右负」，则 $f$ 在 $x_0$ 取极大值；(2) $f'(x)$「左负右正」，则 $f$ 在 $x_0$ 取极小值；(3) $f'(x)$ 左右不变号，则 $x_0$ 不是极值点。",
            "这是列表判别法的依据：把疑似点两侧 $f'$ 的符号与 $f$ 的升降画成表，极值一目了然。",
            "求极值三步法：① 计算导数 $f'(x)$；② 求出可疑极值点——驻点（$f'=0$）和不可导点；③ 考察每个可疑点两侧 $f'$ 的符号，按上述规则判定。"
          ],
          "tips": [
            "第一充分条件不要求 $f'(x_0)$ 存在，因此能处理 $|x|$、$\\sqrt[3]{x^2}$ 这类尖点极值。"
          ],
          "exampleIds": [
            "e-2-8-04"
          ],
          "source": "单调性与极值.pdf；第2.10节-利用导数研究函数的性态(1).pdf",
          "pages": "12-13；课件(1) p13-14"
        },
        {
          "id": "c-2-8-06",
          "sectionId": "dut-2-10",
          "kind": "theorem",
          "title": "极值的第二充分条件（定理 2-9）",
          "brief": "驻点处看二阶导：$f''(x_0)<0$ 极大，$f''(x_0)>0$ 极小；$f''(x_0)=0$ 时失效，退回第一充分条件。",
          "body": [
            "设 $f$ 在 $x_0$ 处具有二阶导数，且 $f'(x_0)=0$，$f''(x_0)\\neq 0$。",
            "若 $f''(x_0)<0$，则 $f$ 在 $x_0$ 取极大值；若 $f''(x_0)>0$，则取极小值。",
            "直观：$f''(x_0)<0$ 说明 $f'$ 在 $x_0$ 附近递减，穿过零时「左正右负」，故极大。",
            "当 $f''(x_0)=0$ 时第二充分条件无法判定（如 $(x^2-1)^3+1$ 在 $x=\\pm 1$），须改用第一充分条件。"
          ],
          "formulas": [
            "f'(x_0)=0,\\ f''(x_0)<0\\ \\Rightarrow\\ \\text{极大};\\qquad f'(x_0)=0,\\ f''(x_0)>0\\ \\Rightarrow\\ \\text{极小}"
          ],
          "derivation": [
            "由二阶导数定义与 $f'(x_0)=0$：$f''(x_0)=\\lim\\limits_{x\\to x_0}\\dfrac{f'(x)-f'(x_0)}{x-x_0}=\\lim\\limits_{x\\to x_0}\\dfrac{f'(x)}{x-x_0}$。",
            "若 $f''(x_0)<0$，由极限的保号性，存在 $\\delta>0$，当 $0<|x-x_0|<\\delta$ 时 $\\dfrac{f'(x)}{x-x_0}<0$。",
            "于是 $x_0-\\delta<x<x_0$ 时 $f'(x)>0$，$x_0<x<x_0+\\delta$ 时 $f'(x)<0$，由第一充分条件知 $f$ 在 $x_0$ 取极大值。$f''(x_0)>0$ 情形类似。"
          ],
          "exampleIds": [
            "e-2-8-05",
            "ex-dut-2-10-3",
            "ex-dut-2-10-4"
          ],
          "source": "单调性与极值.pdf；第2.10节-利用导数研究函数的性态(1).pdf",
          "pages": "14-15；课件(1) p16-19"
        },
        {
          "id": "c-2-8-07",
          "sectionId": "dut-2-10",
          "kind": "theorem",
          "title": "极值的高阶导数判别法（推论）",
          "brief": "前 $n-1$ 阶导数全为零、第 $n$ 阶不为零：$n$ 为偶数时是极值（正小负大），$n$ 为奇数时不是极值。",
          "body": [
            "设 $f$ 在 $x_0$ 处有直到 $n$ 阶的导数，且 $f'(x_0)=f''(x_0)=\\cdots=f^{(n-1)}(x_0)=0$，$f^{(n)}(x_0)\\neq 0$。",
            "(1) 当 $n$ 为偶数时，$x_0$ 是极值点：$f^{(n)}(x_0)>0$ 时为极小值点，$f^{(n)}(x_0)<0$ 时为极大值点。",
            "(2) 当 $n$ 为奇数时，$x_0$ 不是极值点。",
            "这是第二充分条件的推广：$n=2$ 即通常的二阶判别法；二阶失效（$f''(x_0)=0$）时继续往上找第一个非零高阶导数。"
          ],
          "formulas": [
            "f(x)-f(x_0)=\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n+o\\big((x-x_0)^n\\big)"
          ],
          "derivation": [
            "由带佩亚诺余项的泰勒公式，条件使得 $f(x)-f(x_0)=\\dfrac{f^{(n)}(x_0)}{n!}(x-x_0)^n+o((x-x_0)^n)$。",
            "当 $x$ 充分接近 $x_0$ 时，右端符号由第一项 $\\dfrac{f^{(n)}(x_0)}{n!}(x-x_0)^n$ 决定。",
            "$n$ 为偶数时 $(x-x_0)^n>0$ 恒成立，差的符号不变，故为极值；$n$ 为奇数时 $(x-x_0)^n$ 在 $x_0$ 两侧变号，故不是极值。"
          ],
          "tips": [
            "三个判别法（一阶、二阶、高阶）都只是充分条件：条件不满足不等于极值不存在。",
            "反例：$f(x)=2-x^2\\left(2+\\sin\\dfrac1x\\right)$（$x\\neq 0$），$f(0)=2$。因 $x\\neq 0$ 时 $f(x)\\le 2-x^2<2$，$f(0)=2$ 是极大值；但 $f'$ 在 $x=0$ 附近无限次变号、$f''(0)$ 不存在，任何判别法的条件都不满足。"
          ],
          "exampleIds": [
            "ex-dut-2-10-5"
          ],
          "source": "第2.10节-利用导数研究函数的性态(1).pdf",
          "pages": "20-21"
        },
        {
          "id": "c-2-9-01",
          "sectionId": "dut-2-10",
          "kind": "method",
          "title": "闭区间上最值的求法",
          "brief": "最值只可能在极值疑似点或端点达到：把所有疑似点函数值与两端点值放在一起比大小。",
          "body": [
            "设 $f$ 在 $[a,b]$ 上连续，除有限个点外可导，且只有有限个嫌疑点（驻点或导数不存在的点）。闭区间连续函数必有最值；若最值点在区间内部，则必为嫌疑点。",
            "步骤：(1) 求出 $f$ 在 $(a,b)$ 内的极值疑似点；(2) 计算疑似点函数值与 $f(a),f(b)$，最大值 $M=\\max\\{f(a),f(b),f(\\text{疑似点})\\}$，最小值 $m=\\min\\{\\cdots\\}$。",
            "特殊情形：若 $f$ 在 $[a,b]$ 内只有一个疑似极值点，且在该点取极大（小）值，则它也是最大（小）值。",
            "若 $f$ 在 $[a,b]$ 上单调，则最值必在端点处达到。",
            "应用问题中，有时可根据实际意义直接判别求出的疑似点是否为最大值点或最小值点。"
          ],
          "tips": [
            "「唯一疑似极值点即最值」是应用题（运费、面积、体积最优）的常用捷径，省去端点比较；开区间上的唯一极小值点同理给出最小值。"
          ],
          "exampleIds": [
            "e-2-9-01",
            "e-2-9-02",
            "e-2-9-03",
            "ex-dut-2-10-6",
            "ex-dut-2-10-7"
          ],
          "source": "第2-8（2）章-最值与凸凹性.pdf；第2.10节-利用导数研究函数的性态(1).pdf",
          "pages": "3-7；课件(1) p23-26"
        },
        {
          "id": "c-2-9-02",
          "sectionId": "dut-2-10",
          "kind": "definition",
          "title": "函数凹凸性的定义（定义 2.6）",
          "brief": "大工约定：弦在弧上方为凹、弦在弧下方为凸；用加权平均不等式严格刻画「弯曲方向」。",
          "body": [
            "设 $f$ 在区间 $I$ 上连续。若对 $I$ 上任意两点 $x_1,x_2$ 及任意 $\\lambda\\in(0,1)$，恒有 $f(\\lambda x_1+(1-\\lambda)x_2)<\\lambda f(x_1)+(1-\\lambda)f(x_2)$，则称 $f$ 在 $I$ 上的图形是（向上）凹的（凹弧）。不等式左边是曲线上的点、右边是弦上的点，即「弦在弧上方」（图 2-16(a)）。",
            "若恒有 $f(\\lambda x_1+(1-\\lambda)x_2)>\\lambda f(x_1)+(1-\\lambda)f(x_2)$，则称图形是（向上）凸的（凸弧），即「弦在弧下方」（图 2-16(b)）。",
            "几何背景：同为单调上升的曲线，弯曲方向可以明显不同——凹凸性就是刻画这种弯曲方向。",
            "约定提醒：本教材（大工）以凹 = 开口向上、凸 = 开口向下；与部分教材（如同济「凸 = 开口向上」）相反，阅读其它书时先核对定义的不等号方向。"
          ],
          "formulas": [
            "f(\\lambda x_1+(1-\\lambda)x_2)<\\lambda f(x_1)+(1-\\lambda)f(x_2)\\ \\Rightarrow\\ \\text{凹（弦在弧上方）}"
          ],
          "tips": [
            "大工约定：凹 = 开口向上 = $f''>0$；凸 = 开口向下 = $f''<0$。",
            "例：$y=x^2$ 是凹的（$y''=2>0$）；$y=\\ln x$ 是凸的（$y''=-1/x^2<0$）。"
          ],
          "source": "第2-8（2）章-最值与凸凹性.pdf；第2.10节-利用导数研究函数的性态(2).pdf",
          "pages": "8-9；课件(2) p4-5",
          "figure": {
            "src": "/figures/convex.svg",
            "caption": "凹弧（大工约定）：弦在弧上方，中点函数值小于弦中点，即 $f\\left(\\frac{x_1+x_2}{2}\\right)<\\frac{f(x_1)+f(x_2)}{2}$，对应 $f''>0$。"
          },
          "exampleIds": [
            "e-2-9-04",
            "ex-dut-2-10-8"
          ]
        },
        {
          "id": "c-2-9-03",
          "sectionId": "dut-2-10",
          "kind": "theorem",
          "title": "凹凸性的判定（定理 2.14）",
          "brief": "二阶导定弯曲（大工约定）：$f''>0$ 为凹，$f''<0$ 为凸；$f''$ 的符号就是切线斜率 $f'$ 的增减。",
          "body": [
            "设 $f$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内具有一阶和二阶导数。若在 $(a,b)$ 内 $f''(x)>0$，则 $f$ 在 $[a,b]$ 上的图形是凹的；若 $f''(x)<0$，则图形是凸的。",
            "几何解释：凹弧上切线斜率随 $x$ 增大而增大（$f'$ 单调增、$f''>0$）；凸弧上切线斜率逐渐减小（$f'$ 单调减、$f''<0$）。",
            "证明思路：记 $x_0=\\lambda x_1+(1-\\lambda)x_2$，对 $f(x_1),f(x_2)$ 在 $x_0$ 处作一阶泰勒展开（拉格朗日余项），加权相加；由 $f''>0$ 得余项为正，从而 $f(x_0)<\\lambda f(x_1)+(1-\\lambda)f(x_2)$，即凹。凸的情形同理。",
            "定理中的区间换成无限区间，结论仍成立。若函数在某区间上是凹的（或凸的），称此区间为凹（或凸）区间。",
            "$f''(x)=0$ 的点和 $f''(x)$ 不存在的点，可能是凹凸区间的分界点。"
          ],
          "formulas": [
            "f''(x)>0\\ \\Rightarrow\\ \\text{凹};\\qquad f''(x)<0\\ \\Rightarrow\\ \\text{凸}"
          ],
          "exampleIds": [
            "e-2-9-04",
            "e-2-9-05",
            "ex-dut-2-10-9"
          ],
          "source": "第2-8（2）章-最值与凸凹性.pdf；第2.10节-利用导数研究函数的性态(2).pdf",
          "pages": "10-11；课件(2) p6-9"
        },
        {
          "id": "c-2-9-04",
          "sectionId": "dut-2-10",
          "kind": "definition",
          "title": "拐点的定义（定义 2.7）",
          "brief": "曲线经过该点时凹凸性发生改变，该点（曲线上的点，含坐标）就是拐点。",
          "body": [
            "设 $y=f(x)$ 在区间 $I$ 上连续，$x_0$ 是 $I$ 的内点。若曲线在经过点 $(x_0,f(x_0))$ 时凹凸性改变，则称 $(x_0,f(x_0))$ 为曲线的拐点。",
            "例：$y=x^3$，$y''=6x$：$x<0$ 时 $y''<0$ 为凸，$x>0$ 时 $y''>0$ 为凹，凹凸在 $x=0$ 改变，故 $(0,0)$ 是拐点。",
            "拐点是曲线上的点，要写成坐标 $(x_0,f(x_0))$，而不是只写 $x_0$。"
          ],
          "source": "第2-8（2）章-最值与凸凹性.pdf",
          "pages": "12",
          "exampleIds": [
            "e-2-9-05",
            "e-2-9-06"
          ]
        },
        {
          "id": "c-2-9-05",
          "sectionId": "dut-2-10",
          "kind": "method",
          "title": "求拐点的步骤",
          "brief": "求 $f''$；解 $f''=0$ 并找 $f''$ 不存在的点；逐点检查两侧 $f''$ 是否异号——异号才是拐点。",
          "body": [
            "① 求 $f''(x)$。",
            "② 令 $f''(x)=0$，解出方程在区间 $I$ 内的实根，并求出 $I$ 内 $f''(x)$ 不存在的点。",
            "③ 对②中每个点 $x_0$，检查 $f''(x)$ 在 $x_0$ 左、右两侧邻近的符号：两侧符号相反时 $(x_0,f(x_0))$ 是拐点；符号相同时不是拐点。",
            "与极值判别完全同构：把「$f'$ 变号」换成「$f''$ 变号」。"
          ],
          "tips": [
            "$f''(x_0)=0$ 的点不一定是拐点：$y=x^4$ 有 $y''=12x^2$，$y''(0)=0$，但 $x=0$ 两侧 $y''>0$ 同为凹，$(0,0)$ 不是拐点，$y=x^4$ 在整个定义域内是凹的。"
          ],
          "exampleIds": [
            "e-2-9-06",
            "e-2-9-07",
            "ex-dut-2-10-9"
          ],
          "source": "第2-8（2）章-最值与凸凹性.pdf；第2.10节-利用导数研究函数的性态(2).pdf",
          "pages": "13；课件(2) p10-11"
        },
        {
          "id": "c2-2-06",
          "kind": "definition",
          "title": "三类渐近线",
          "brief": "水平看 x→∞ 的极限，垂直看无穷大点，斜看 f(x)−(ax+b)→0。",
          "body": [
            "渐近线：曲线上动点沿曲线移向无穷远时，若它到某直线 $L$ 的距离趋于零，则 $L$ 为曲线的一条渐近线。",
            "水平：若 $\\lim_{x\\to\\infty}f(x)=C$（或仅单侧），则 $y=C$ 为水平渐近线。如 $y=\\arctan x$ 有 $y=\\frac{\\pi}{2}$ 与 $y=-\\frac{\\pi}{2}$ 两条。",
            "垂直：若 $\\lim_{x\\to x_0}f(x)=\\infty$（或仅单侧），则 $x=x_0$ 为垂直渐近线。如 $y=\\ln(x-1)$ 有 $x=1$。",
            "斜：若 $\\lim_{x\\to\\infty}[f(x)-(ax+b)]=0$（$a\\neq 0$），则 $y=ax+b$ 为斜渐近线，其中 $a=\\lim_{x\\to\\infty}\\frac{f(x)}{x}$，$b=\\lim_{x\\to\\infty}[f(x)-ax]$；两极限都存在才有斜渐近线。若 $a=0$ 则退化为水平渐近线 $y=b$。",
            "趋向可单侧：水平/斜中的 $x\\to\\infty$ 可换为 $x\\to+\\infty$ 或 $x\\to-\\infty$，铅直中的 $x\\to x_0$ 可换为单侧极限。同一曲线不同趋向的渐近线可能不同，如 $y=x+\\frac1x$ 只有铅直 $x=0$ 与斜 $y=x$，无水平。"
          ],
          "formulas": [
            "a=\\lim_{x\\to\\infty}\\frac{f(x)}{x},\\qquad b=\\lim_{x\\to\\infty}\\big[f(x)-ax\\big]"
          ],
          "source": "大工教材 §2.10.5；高等数学上册课件3.ppt；第2.10节-利用导数研究函数的性态(2).pdf",
          "pages": "第 52–53 页；课件(2) p13-15",
          "sectionId": "dut-2-10",
          "exampleIds": [
            "e2-2-06",
            "e2-2-14",
            "ex-dut-2-10-10"
          ]
        },
        {
          "id": "c2-2-07",
          "kind": "method",
          "title": "函数图形描绘的步骤",
          "brief": "定义域与对称性 → 分区间列表 → 渐近线 → 补点连线。",
          "body": [
            "(1) 确定定义域，讨论奇偶性、周期性等对称性；(2) 求 $f'(x)$、$f''(x)$，解 $f'=0$、$f''=0$，并找出不可导点与间断点，用这些点把定义域分成若干部分区间。",
            "(3) 列表考察各部分区间内 $f'$、$f''$ 的符号，确定升降、极值、凹凸性与拐点；(4) 求渐近线（水平、铅直、斜）。",
            "(5) 补充若干关键点（与坐标轴交点、便于描图的点）；(6) 用平滑曲线连接成图。机器作图时代仍需这些性态分析来识别误差、选择作图范围。"
          ],
          "exampleIds": [
            "e2-2-14",
            "ex-dut-2-10-11"
          ],
          "source": "高等数学上册课件3.ppt；第2.10节-利用导数研究函数的性态(2).pdf",
          "pages": "第 54–56 页；课件(2) p16-20",
          "sectionId": "dut-2-10"
        }
      ],
      "examples": [
        {
          "id": "e-2-8-01",
          "sectionId": "dut-2-10",
          "label": "例 1",
          "problem": "判断 $f(x)=x^2$ 的单调性。",
          "solution": [
            "$f'(x)=2x$。",
            "$x<0$ 时 $f'(x)=2x<0$，$f(x)$ 在 $(-\\infty,0)$ 上单调减少；$x=0$ 时 $f'(x)=0$。",
            "$x>0$ 时 $f'(x)=2x>0$，$f(x)$ 在 $(0,+\\infty)$ 上单调增加。"
          ],
          "answer": "减区间 $(-\\infty,0)$，增区间 $(0,+\\infty)$。",
          "source": "单调性与极值.pdf",
          "pages": "5"
        },
        {
          "id": "e-2-8-02",
          "sectionId": "dut-2-10",
          "label": "例 2",
          "problem": "确定函数 $f(x)=2x^3-9x^2+12x-3$ 的单调区间。",
          "solution": [
            "为确定 $f'(x)$ 的正负，先求使 $f'(x)=0$ 的点，用这些点分割定义域。$f'(x)=6x^2-18x+12=6(x-1)(x-2)$。",
            "令 $f'(x)=0$，得驻点 $x_1=1,x_2=2$。",
            "列表：$(-\\infty,1)$ 上 $f'>0$；$(1,2)$ 上 $f'<0$；$(2,+\\infty)$ 上 $f'>0$（对应 $f(1)=2$ 为极大、$f(2)=1$ 为极小）。",
            "故单调增区间为 $(-\\infty,1),(2,+\\infty)$，单调减区间为 $(1,2)$。"
          ],
          "answer": "增区间 $(-\\infty,1)$ 与 $(2,+\\infty)$；减区间 $(1,2)$。",
          "source": "单调性与极值.pdf",
          "pages": "6"
        },
        {
          "id": "e-2-8-03",
          "sectionId": "dut-2-10",
          "label": "例 3",
          "problem": "试证：当 $x>1$ 时，$2\\sqrt{x}>3-\\dfrac{1}{x}$。",
          "solution": [
            "设 $f(x)=2\\sqrt{x}-3+\\frac{1}{x}$，则 $f'(x)=\\frac{1}{\\sqrt{x}}-\\frac{1}{x^2}=\\frac{1}{x^2}\\left(x^{\\frac{3}{2}}-1\\right)$。",
            "$f(x)$ 在 $[1,+\\infty)$ 上连续，又对任意 $x\\in(1,+\\infty)$ 有 $f'(x)>0$，故 $f$ 在 $[1,+\\infty)$ 上递增。",
            "则对任意 $x>1$ 有 $f(x)>f(1)$，即 $f(x)=2\\sqrt{x}-3+\\frac{1}{x}>f(1)=0$。",
            "移项即得 $2\\sqrt{x}>3-\\frac{1}{x}$。"
          ],
          "answer": "不等式成立（构造辅助函数并利用单调性）。",
          "source": "单调性与极值.pdf",
          "pages": "8"
        },
        {
          "id": "e-2-8-04",
          "sectionId": "dut-2-10",
          "label": "例 4",
          "problem": "求函数 $f(x)=(x-1)x^{\\frac{2}{3}}$ 的极值。",
          "solution": [
            "1) 求导数：$f'(x)=x^{\\frac{2}{3}}+(x-1)\\cdot\\frac{2}{3}x^{-\\frac{1}{3}}=\\frac{5}{3}\\cdot\\frac{x-\\frac{2}{5}}{\\sqrt[3]{x}}$。",
            "2) 求极值疑似点：令 $f'(x)=0$ 得 $x_1=\\frac{2}{5}$；而 $x=0$ 是 $f(x)$ 的不可导点。",
            "3) 列表判别：$(-\\infty,0)$ 上 $f'>0$；$x=0$ 处 $f'$ 不存在（$\\infty$）；$(0,\\frac{2}{5})$ 上 $f'<0$；$x=\\frac{2}{5}$ 处 $f'=0$；$(\\frac{2}{5},+\\infty)$ 上 $f'>0$。",
            "所以 $x=0$ 是极大值点，极大值 $f(0)=0$；$x=\\frac{2}{5}$ 是极小值点，极小值 $f\\left(\\frac{2}{5}\\right)=-0.33$。"
          ],
          "answer": "极大值 $f(0)=0$；极小值 $f\\left(\\frac25\\right)\\approx -0.33$。",
          "source": "单调性与极值.pdf",
          "pages": "13"
        },
        {
          "id": "e-2-8-05",
          "sectionId": "dut-2-10",
          "label": "例 5",
          "problem": "求函数 $f(x)=(x^2-1)^3+1$ 的极值。",
          "solution": [
            "1) 求导数：$f'(x)=6x(x^2-1)^2$，$f''(x)=6(x^2-1)(5x^2-1)$。",
            "2) 求驻点：令 $f'(x)=0$，得 $x_1=-1,x_2=0,x_3=1$。",
            "3) 判别：因 $f''(0)=6>0$，故 $f(0)=0$ 为极小值。",
            "又 $f''(-1)=f''(1)=0$，因此不能用二阶充分条件判定 $x=\\pm 1$ 是否为极值点；由一阶充分条件（$f'$ 在 $\\pm 1$ 两侧不变号）知 $f(\\pm 1)$ 不是极值。"
          ],
          "answer": "极小值 $f(0)=0$；$x=\\pm 1$ 处无极值。",
          "source": "单调性与极值.pdf",
          "pages": "15"
        },
        {
          "id": "e-2-9-01",
          "sectionId": "dut-2-10",
          "label": "例 6",
          "problem": "求函数 $y=2x^3+3x^2-12x+14$ 在 $[-3,4]$ 上的最大值与最小值。",
          "solution": [
            "$f'(x)=6x^2+6x-12=6(x+2)(x-1)$；令 $f'(x)=0$ 得 $x_1=-2,x_2=1$。",
            "计算：$f(-3)=23$，$f(-2)=34$，$f(1)=7$，$f(4)=142$。",
            "比较得：最大值 $f(4)=142$，最小值 $f(1)=7$。"
          ],
          "answer": "最大值 $142$（$x=4$），最小值 $7$（$x=1$）。",
          "source": "第2-8（2）章-最值与凸凹性.pdf",
          "pages": "5"
        },
        {
          "id": "e-2-9-02",
          "sectionId": "dut-2-10",
          "label": "例 7",
          "problem": "证明：$x^\\alpha-\\alpha x\\le 1-\\alpha\\quad(x\\ge 0,\\ 0<\\alpha<1)$。",
          "solution": [
            "设 $f(x)=x^\\alpha-\\alpha x+\\alpha-1$，则 $f'(x)=\\alpha x^{\\alpha-1}-\\alpha=\\alpha(x^{\\alpha-1}-1)$；令 $f'(x)=0$ 解得 $x=1$。",
            "又 $f''(x)=\\alpha(\\alpha-1)x^{\\alpha-2}$，$f''(1)=\\alpha(\\alpha-1)<0$，所以 $f$ 在 $x=1$ 处取极大值。",
            "因 $f$ 在 $(0,+\\infty)$ 内可导且极值点 $x=1$ 是唯一驻点，故极大值也是 $f$ 在 $(0,+\\infty)$ 内的最大值；又 $f(0)=\\alpha-1<0$，因此在 $[0,+\\infty)$ 上 $f(x)\\le f(1)=0$。",
            "即 $x^\\alpha-\\alpha x\\le 1-\\alpha$。"
          ],
          "answer": "不等式成立（唯一驻点处的极大值即最大值 $f(1)=0$）。",
          "source": "第2-8（2）章-最值与凸凹性.pdf",
          "pages": "6"
        },
        {
          "id": "e-2-9-03",
          "sectionId": "dut-2-10",
          "label": "例 8",
          "problem": "铁路 $AB$ 段距离为 $100$ km，工厂 $C$ 距 $A$ 处 $20$ km，$AC\\perp AB$。要在 $AB$ 线上选一点 $D$ 向工厂修公路，铁路与公路每公里货运价之比为 $3:5$。为使货物从 $B$ 运到工厂 $C$ 运费最省，$D$ 应如何选取？",
          "solution": [
            "设 $AD=x$ (km)，则 $CD=\\sqrt{400+x^2}$，$DB=100-x$；设铁路每公里运价为 $3k$、公路为 $5k$，总运费 $y=3k(100-x)+5k\\sqrt{400+x^2}$。",
            "求导：$y'=k\\left(\\frac{5x}{\\sqrt{400+x^2}}-3\\right)$；令 $y'=0$ 得 $x=15$。",
            "又 $y''=5k\\cdot\\frac{400}{(400+x^2)^{\\frac32}}>0$，所以 $x=15$ 为唯一极小点，从而为最小点。",
            "故 $AD=15$ km 时运费最省。"
          ],
          "answer": "$AD=15$ km。",
          "source": "第2-8（2）章-最值与凸凹性.pdf",
          "pages": "7"
        },
        {
          "id": "e-2-9-04",
          "sectionId": "dut-2-10",
          "label": "例 9",
          "problem": "判断曲线 $y=x^2$ 与 $y=\\ln x$ 的凹凸性。",
          "solution": [
            "$y=x^2$：$y'=2x$，$y''=2>0$。由定理 2.14，图形在 $(-\\infty,+\\infty)$ 内是凹的（例 2.10.15）。",
            "$y=\\ln x$：$y'=\\dfrac1x$，$y''=-\\dfrac{1}{x^2}<0$。故图形在定义域 $(0,+\\infty)$ 内是凸的（例 2.10.16）。"
          ],
          "answer": "$y=x^2$ 凹；$y=\\ln x$ 凸。",
          "source": "大工教材 §2.10 例2.10.15–16",
          "pages": "146"
        },
        {
          "id": "e-2-9-05",
          "sectionId": "dut-2-10",
          "label": "例 10",
          "problem": "判断曲线 $y=x^3$ 的凹凸性并求拐点。",
          "solution": [
            "$y'=3x^2$，$y''=6x$。",
            "$x<0$ 时 $y''<0$，曲线在 $(-\\infty,0]$ 上是凸的；$x>0$ 时 $y''>0$，曲线在 $[0,+\\infty)$ 上是凹的。",
            "$x=0$ 两侧凹凸性改变，故 $(0,0)$ 是曲线的拐点（例 2.10.17）。"
          ],
          "answer": "凸区间 $(-\\infty,0]$，凹区间 $[0,+\\infty)$；拐点 $(0,0)$。",
          "source": "大工教材 §2.10 例2.10.17",
          "pages": "146"
        },
        {
          "id": "e-2-9-06",
          "sectionId": "dut-2-10",
          "label": "例 11",
          "problem": "求曲线 $y=2x^3+3x^2-12x+14$ 的拐点。",
          "solution": [
            "$y'=6x^2+6x-12$，$y''=12x+6=12\\left(x+\\dfrac12\\right)$。",
            "令 $y''=0$ 得 $x=-\\dfrac12$。当 $x<-\\dfrac12$ 时 $y''<0$（凸）；当 $x>-\\dfrac12$ 时 $y''>0$（凹）。",
            "又 $y\\left(-\\dfrac12\\right)=\\dfrac{41}{2}$，故拐点为 $\\left(-\\dfrac12,\\dfrac{41}{2}\\right)$（例 2.10.18）。"
          ],
          "answer": "拐点 $\\left(-\\dfrac12,\\dfrac{41}{2}\\right)$。",
          "source": "大工教材 §2.10 例2.10.18",
          "pages": "147"
        },
        {
          "id": "e-2-9-07",
          "sectionId": "dut-2-10",
          "label": "例 12",
          "problem": "求曲线 $y=(x-1)\\sqrt[3]{x^2}$ 的凹凸区间与拐点。",
          "solution": [
            "$y=x^{5/3}-x^{2/3}$；$y'=\\dfrac53 x^{2/3}-\\dfrac23 x^{-1/3}$；$y''=\\dfrac{10}{9}x^{-1/3}+\\dfrac29 x^{-4/3}=\\dfrac{2(5x+1)}{9\\sqrt[3]{x^4}}$。",
            "令 $y''=0$ 得 $x=-\\dfrac15$；$x=0$ 处 $y''$ 不存在。这两点把 $(-\\infty,+\\infty)$ 分成三个部分区间。",
            "$(-\\infty,-\\dfrac15)$ 上 $y''<0$，凸；$(-\\dfrac15,0)$ 与 $(0,+\\infty)$ 上 $y''>0$，凹。",
            "$x=-\\dfrac15$ 两侧 $y''$ 变号，拐点 $\\left(-\\dfrac15,-\\dfrac{6}{5\\sqrt[3]{25}}\\right)$；$x=0$ 两侧同为凹，故 $(0,0)$ 不是拐点（例 2.10.19，表 2-3）。"
          ],
          "answer": "凸区间 $(-\\infty,-\\dfrac15)$；凹区间 $(-\\dfrac15,0)$、$(0,+\\infty)$；拐点 $\\left(-\\dfrac15,-\\dfrac{6}{5\\sqrt[3]{25}}\\right)$，$(0,0)$ 非拐点。",
          "source": "大工教材 §2.10 例2.10.19",
          "pages": "148"
        },
        {
          "id": "e2-2-06",
          "label": "例 13",
          "problem": "求曲线 $y=x+\\dfrac1x$ 的渐近线。",
          "solution": [
            "铅直：$\\lim\\limits_{x\\to0}\\left(x+\\dfrac1x\\right)=\\infty$，故 $x=0$ 为铅直渐近线。",
            "水平：$\\lim\\limits_{x\\to\\infty}\\left(x+\\dfrac1x\\right)=\\infty$，故无水平渐近线。",
            "斜：$a=\\lim\\limits_{x\\to\\infty}\\dfrac{f(x)}{x}=\\lim\\limits_{x\\to\\infty}\\left(1+\\dfrac{1}{x^2}\\right)=1$；$b=\\lim\\limits_{x\\to\\infty}[f(x)-x]=\\lim\\limits_{x\\to\\infty}\\dfrac1x=0$。故 $y=x$ 为斜渐近线（例 2.10.20，图 2-21）。"
          ],
          "answer": "铅直渐近线 $x=0$；斜渐近线 $y=x$；无水平渐近线。",
          "source": "大工教材 §2.10 例2.10.20",
          "pages": "149",
          "sectionId": "dut-2-10"
        },
        {
          "id": "e2-2-14",
          "label": "例 14",
          "problem": "描绘函数 $y=\\dfrac{4(x+1)}{x^2}-2$ 的图形。",
          "solution": [
            "定义域 $x\\neq0$，非奇非偶。$y'=-\\dfrac{4(x+2)}{x^3}$，$y''=\\dfrac{8(x+3)}{x^4}$。",
            "驻点 $x=-2$；令 $y''=0$ 得 $x=-3$；间断点 $x=0$。用 $-3,-2,0$ 把定义域分成四个部分区间。",
            "列表：$(-\\infty,-3)$ 减、凸；$x=-3$ 拐点 $\\left(-3,-\\dfrac{26}{9}\\right)$；$(-3,-2)$ 减、凹；$x=-2$ 极小值 $y=-3$；$(-2,0)$ 增、凹；$(0,+\\infty)$ 减、凹。",
            "渐近线：$\\lim\\limits_{x\\to\\infty}y=-2$，水平 $y=-2$；$\\lim\\limits_{x\\to0}y=\\infty$，铅直 $x=0$；$\\lim\\limits_{x\\to\\infty}\\dfrac{y}{x}=0$，故无斜渐近线。",
            "补点 $C(1-\\sqrt3,0)$、$D(1+\\sqrt3,0)$、$E(-1,-2)$、$F(1,6)$、$G(2,1)$，用平滑曲线连线成图（例 2.10.21，表 2-4、图 2-22）。"
          ],
          "answer": "极小值 $y(-2)=-3$；拐点 $\\left(-3,-\\dfrac{26}{9}\\right)$；水平渐近线 $y=-2$、铅直渐近线 $x=0$、无斜渐近线。",
          "source": "大工教材 §2.10 例2.10.21",
          "pages": "150-151",
          "sectionId": "dut-2-10"
        },
        {
          "id": "ex-dut-2-10-1",
          "sectionId": "dut-2-10",
          "label": "例 15",
          "problem": "证明 $f(x)=x-\\sin x$ 在 $(-\\infty,+\\infty)$ 上单调递增。",
          "solution": [
            "$f'(x)=1-\\cos x\\ge 0$。",
            "若 $f'(x)=0$，则 $x=2k\\pi$（$k\\in\\mathbb{Z}$），这些零点是孤立的，在任何有限区间上只有有限个。",
            "由单调性判别法的放宽条件（$f'\\ge 0$ 且零点孤立），$f(x)$ 在 $(-\\infty,+\\infty)$ 上单调递增。"
          ],
          "answer": "$f'\\ge 0$ 且仅在孤立点 $x=2k\\pi$ 处为零，故单调递增。",
          "source": "第2.10节-利用导数研究函数的性态(1).pdf",
          "pages": "6"
        },
        {
          "id": "ex-dut-2-10-2",
          "sectionId": "dut-2-10",
          "label": "例 16",
          "problem": "证明：当 $0<x\\le\\dfrac{\\pi}{2}$ 时，$\\dfrac{\\sin x}{x}\\ge\\dfrac{2}{\\pi}$。",
          "solution": [
            "令 $f(x)=\\dfrac{\\sin x}{x}-\\dfrac{2}{\\pi}$，则 $f$ 在 $(0,\\frac{\\pi}{2}]$ 上连续，在 $(0,\\frac{\\pi}{2})$ 内可导，且 $f'(x)=\\dfrac{x\\cos x-\\sin x}{x^2}=\\dfrac{\\cos x}{x^2}(x-\\tan x)$。",
            "先证 $x-\\tan x<0$：令 $\\varphi(x)=x-\\tan x$，则 $\\varphi'(x)=1-\\sec^2 x=-\\tan^2 x<0$（$0<x<\\frac{\\pi}{2}$），故 $\\varphi$ 在 $[0,\\frac{\\pi}{2})$ 上递减，$\\varphi(x)<\\varphi(0)=0$。",
            "又在 $(0,\\frac{\\pi}{2})$ 内 $\\cos x>0$，所以 $f'(x)<0$，$f$ 在 $(0,\\frac{\\pi}{2})$ 内单调递减。",
            "由 $f$ 在 $x=\\frac{\\pi}{2}$ 处左连续，得 $f(x)\\ge f\\left(\\frac{\\pi}{2}\\right)=\\dfrac{1}{\\pi/2}-\\dfrac{2}{\\pi}=0$，即 $\\dfrac{\\sin x}{x}\\ge\\dfrac{2}{\\pi}$。"
          ],
          "answer": "构造 $f=\\frac{\\sin x}{x}-\\frac2\\pi$，证其递减且右端点值为 $0$。",
          "source": "第2.10节-利用导数研究函数的性态(1).pdf",
          "pages": "9"
        },
        {
          "id": "ex-dut-2-10-3",
          "sectionId": "dut-2-10",
          "label": "例 17",
          "problem": "求由方程 $x^3+y^3-3axy=0$（$a>0$）所确定的函数 $y=y(x)$ 在 $x>0$ 范围的极值点。",
          "solution": [
            "方程两边对 $x$ 求导：$3x^2+3y^2 y'-3ay-3axy'=0$，解得 $\\dfrac{dy}{dx}=\\dfrac{ay-x^2}{y^2-ax}$。",
            "令 $y'=0$ 得 $y=\\dfrac{x^2}{a}$，代入原方程：$x^3+\\dfrac{x^6}{a^3}-3x^3=0$，即 $x^3=2a^3$，得驻点 $x=\\sqrt[3]{2}\\,a$，对应 $y=\\sqrt[3]{4}\\,a$。",
            "再求导：$y''=\\dfrac{(ay'-2x)(y^2-ax)-(ay-x^2)(2yy'-a)}{(y^2-ax)^2}$。在驻点处 $y'=0$、$ay-x^2=0$，故 $y''=\\dfrac{-2x}{y^2-ax}$。",
            "此时 $y^2-ax=a^2\\sqrt[3]{16}-a^2\\sqrt[3]{2}=a^2\\sqrt[3]{2}$，所以 $y''=-\\dfrac{2a\\sqrt[3]{2}}{a^2\\sqrt[3]{2}}=-\\dfrac{2}{a}<0$。",
            "故 $x=\\sqrt[3]{2}\\,a$ 是所确定函数的极大值点。"
          ],
          "answer": "极大值点 $x=\\sqrt[3]{2}\\,a$（此时 $y=\\sqrt[3]{4}\\,a$，$y''=-\\frac2a<0$）。",
          "source": "第2.10节-利用导数研究函数的性态(1).pdf",
          "pages": "18"
        },
        {
          "id": "ex-dut-2-10-4",
          "sectionId": "dut-2-10",
          "label": "例 18",
          "problem": "求参数方程 $x=\\dfrac{(t+1)^2}{4}$，$y=\\dfrac{(t-1)^2}{4}$ 所确定的函数 $y=y(x)$ 的极值。",
          "solution": [
            "$\\dfrac{dy}{dx}=\\dfrac{dy/dt}{dx/dt}=\\dfrac{(t-1)/2}{(t+1)/2}=\\dfrac{t-1}{t+1}$。",
            "令 $\\dfrac{dy}{dx}=0$ 得 $t=1$，代入参数方程得驻点 $x=1$，$y=0$。",
            "$\\dfrac{d^2y}{dx^2}=\\dfrac{\\frac{d}{dt}\\left(\\frac{t-1}{t+1}\\right)}{dx/dt}=\\dfrac{2/(t+1)^2}{(t+1)/2}=\\dfrac{4}{(t+1)^3}$，在 $t=1$ 处为 $\\dfrac12>0$。",
            "故 $x=1$ 是极小值点，极小值 $y=0$。"
          ],
          "answer": "极小值点 $x=1$，极小值 $y=0$。",
          "source": "第2.10节-利用导数研究函数的性态(1).pdf",
          "pages": "19"
        },
        {
          "id": "ex-dut-2-10-5",
          "sectionId": "dut-2-10",
          "label": "例 19",
          "problem": "用高阶导数判别法判断 $f(x)=(x^2-1)^3+1$ 在 $x=\\pm 1$ 处是否有极值。",
          "solution": [
            "$f'(x)=6x(x^2-1)^2$，$f''(x)=6(x^2-1)(5x^2-1)$，$f'''(x)=24x(5x^2-3)$。",
            "$f'(-1)=f'(1)=0$，$f''(-1)=f''(1)=0$，二阶充分条件失效。",
            "而 $f'''(-1)=-48\\neq 0$，$f'''(1)=48\\neq 0$：第一个非零导数的阶数 $n=3$ 为奇数。",
            "由高阶判别法推论，$x=\\pm 1$ 都不是极值点。"
          ],
          "answer": "$f'''(\\pm 1)\\neq 0$，$n=3$ 为奇数，故 $x=\\pm 1$ 均非极值点。",
          "source": "第2.10节-利用导数研究函数的性态(1).pdf",
          "pages": "21"
        },
        {
          "id": "ex-dut-2-10-6",
          "sectionId": "dut-2-10",
          "label": "例 20",
          "problem": "求函数 $f(x)=\\sqrt[3]{x^2}-\\sqrt[3]{x^2-1}$ 在 $[-2,2]$ 上的最值。",
          "solution": [
            "$f'(x)=\\dfrac{2}{3}x^{-\\frac13}-\\dfrac{2}{3}x(x^2-1)^{-\\frac23}$。令 $f'(x)=0$，得 $(x^2-1)^2=x^4$，即 $x^2=\\dfrac12$，驻点 $x=\\pm\\dfrac{\\sqrt2}{2}$。",
            "不可导点：$x=0$，$x=\\pm 1$；端点：$x=\\pm 2$。",
            "计算：$f\\left(\\pm\\dfrac{\\sqrt2}{2}\\right)=\\sqrt[3]{\\dfrac12}-\\sqrt[3]{-\\dfrac12}=\\sqrt[3]{4}$；$f(0)=f(\\pm 1)=1$；$f(\\pm 2)=\\sqrt[3]{4}-\\sqrt[3]{3}$。",
            "比较得：最大值 $\\sqrt[3]{4}$，最大值点 $x=\\pm\\dfrac{\\sqrt2}{2}$；最小值 $\\sqrt[3]{4}-\\sqrt[3]{3}$，最小值点 $x=\\pm 2$。"
          ],
          "answer": "最大值 $\\sqrt[3]{4}$（$x=\\pm\\frac{\\sqrt2}{2}$）；最小值 $\\sqrt[3]{4}-\\sqrt[3]{3}$（$x=\\pm 2$）。",
          "source": "第2.10节-利用导数研究函数的性态(1).pdf",
          "pages": "25"
        },
        {
          "id": "ex-dut-2-10-7",
          "sectionId": "dut-2-10",
          "label": "例 21",
          "problem": "求函数 $f(x)=\\dfrac{1}{1-x^2}$ 在 $(-1,1)$ 上的最值。",
          "solution": [
            "$f'(x)=\\dfrac{2x}{(1-x^2)^2}$，令 $f'(x)=0$ 得 $x=0$。",
            "当 $x<0$ 时 $f'(x)<0$，当 $x>0$ 时 $f'(x)>0$，所以 $x=0$ 是唯一的极小值点。",
            "唯一极小值即最小值：$f(0)=1$ 是最小值。又 $x\\to\\pm 1$ 时 $f(x)\\to+\\infty$，故无最大值。"
          ],
          "answer": "最小值 $f(0)=1$；无最大值。",
          "source": "第2.10节-利用导数研究函数的性态(1).pdf",
          "pages": "26"
        },
        {
          "id": "ex-dut-2-10-8",
          "sectionId": "dut-2-10",
          "label": "例 22",
          "problem": "用凹凸性的定义考察函数 $f(x)=x^2$ 的凹凸性。",
          "solution": [
            "对任意不同的点 $x_1,x_2$ 及任意 $\\lambda\\in(0,1)$，考察弦值与弧值之差：",
            "$\\lambda f(x_1)+(1-\\lambda)f(x_2)-f(\\lambda x_1+(1-\\lambda)x_2)=\\lambda x_1^2+(1-\\lambda)x_2^2-(\\lambda x_1+(1-\\lambda)x_2)^2=\\lambda(1-\\lambda)(x_1-x_2)^2>0$。",
            "即 $f(\\lambda x_1+(1-\\lambda)x_2)<\\lambda f(x_1)+(1-\\lambda)f(x_2)$，弧在弦下方。",
            "故 $f(x)=x^2$ 在 $(-\\infty,+\\infty)$ 内是凹的。"
          ],
          "answer": "差式 $=\\lambda(1-\\lambda)(x_1-x_2)^2>0$，故 $x^2$ 在 $\\mathbb{R}$ 上是凹的。",
          "source": "第2.10节-利用导数研究函数的性态(2).pdf",
          "pages": "5"
        },
        {
          "id": "ex-dut-2-10-9",
          "sectionId": "dut-2-10",
          "label": "例 23",
          "problem": "求曲线 $y=3x^4-4x^3+1$ 的拐点及凹凸区间。",
          "solution": [
            "定义域 $D=(-\\infty,+\\infty)$。$y'=12x^3-12x^2$，$y''=36x^2-24x=36x\\left(x-\\dfrac23\\right)$。",
            "令 $y''=0$，得 $x_1=0$，$x_2=\\dfrac23$。",
            "列表：$(-\\infty,0)$ 上 $y''>0$，凹；$(0,\\frac23)$ 上 $y''<0$，凸；$(\\frac23,+\\infty)$ 上 $y''>0$，凹。",
            "$y(0)=1$，$y\\left(\\dfrac23\\right)=3\\cdot\\dfrac{16}{81}-4\\cdot\\dfrac{8}{27}+1=\\dfrac{11}{27}$，两点两侧凹凸性均改变。",
            "故拐点为 $(0,1)$ 与 $\\left(\\dfrac23,\\dfrac{11}{27}\\right)$。"
          ],
          "answer": "凹区间 $(-\\infty,0)$、$(\\frac23,+\\infty)$，凸区间 $(0,\\frac23)$；拐点 $(0,1)$、$\\left(\\frac23,\\frac{11}{27}\\right)$。",
          "source": "第2.10节-利用导数研究函数的性态(2).pdf",
          "pages": "11"
        },
        {
          "id": "ex-dut-2-10-10",
          "sectionId": "dut-2-10",
          "label": "例 24",
          "problem": "求曲线 $y=\\dfrac{1}{(x+2)(x-3)}$ 的渐近线。",
          "solution": [
            "铅直：$\\lim\\limits_{x\\to -2}y=\\infty$，$\\lim\\limits_{x\\to 3}y=\\infty$，故有两条铅直渐近线 $x=-2$ 与 $x=3$。",
            "水平：$\\lim\\limits_{x\\to\\infty}y=0$，故 $y=0$ 是水平渐近线。",
            "斜：已有水平渐近线（$\\lim\\limits_{x\\to\\infty}\\frac{y}{x}=0$），无斜渐近线。"
          ],
          "answer": "铅直渐近线 $x=-2$、$x=3$；水平渐近线 $y=0$。",
          "source": "第2.10节-利用导数研究函数的性态(2).pdf",
          "pages": "14"
        },
        {
          "id": "ex-dut-2-10-11",
          "sectionId": "dut-2-10",
          "label": "例 25",
          "problem": "描绘函数 $f(x)=x^3-x^2-x+1$ 的图形。",
          "solution": [
            "定义域 $D=(-\\infty,+\\infty)$，无奇偶性及周期性。$f'(x)=3x^2-2x-1=(3x+1)(x-1)$，$f''(x)=6x-2=2(3x-1)$。",
            "令 $f'=0$ 得驻点 $x=-\\dfrac13$，$x=1$；令 $f''=0$ 得 $x=\\dfrac13$。",
            "列表：$(-\\infty,-\\frac13)$ 上 $f'>0,f''<0$，增、凸；$x=-\\frac13$ 极大值 $f(-\\frac13)=\\dfrac{32}{27}$；$(-\\frac13,\\frac13)$ 上 $f'<0,f''<0$，减、凸；$x=\\frac13$ 拐点 $\\left(\\frac13,\\frac{16}{27}\\right)$；$(\\frac13,1)$ 上 $f'<0,f''>0$，减、凹；$x=1$ 极小值 $f(1)=0$；$(1,+\\infty)$ 上 $f'>0,f''>0$，增、凹。",
            "多项式函数无渐近线。",
            "补充点 $A(-1,0)$、$B(0,1)$、$C\\left(\\dfrac32,\\dfrac58\\right)$，综合以上性态用平滑曲线连线成图。"
          ],
          "answer": "极大值 $\\frac{32}{27}$（$x=-\\frac13$），极小值 $0$（$x=1$），拐点 $\\left(\\frac13,\\frac{16}{27}\\right)$，无渐近线。",
          "source": "第2.10节-利用导数研究函数的性态(2).pdf",
          "pages": "19-20"
        }
      ]
    },
    {
      "id": "dut-2-11",
      "chapterId": "dut-ch2",
      "number": "2.11",
      "title": "平面曲线的曲率",
      "intro": "弧微分公式与曲率：切线转角对弧长的变化率；曲率圆与曲率半径 ρ=1/K。",
      "sources": [
        "曲率.pdf",
        "第2.11节-平面曲线的曲率.pdf",
        "第2.11节-平面曲线的曲率(2).pdf"
      ],
      "cards": [
        {
          "id": "c-2-10-01",
          "sectionId": "dut-2-11",
          "kind": "formula",
          "title": "弧微分",
          "brief": "弧长对 $x$ 的导数是 $\\sqrt{1+y'^2}$，故 $ds=\\sqrt{1+y'^2}\\,dx=\\sqrt{(dx)^2+(dy)^2}$——「弧长勾股定理」。",
          "body": [
            "平面曲线 $L:y=f(x)$，$f(x)$ 在区间内具有连续导数。取基点 $M_0(x_0,y_0)$，规定依 $x$ 增大的方向为曲线正向；有向弧段 $\\overset{\\frown}{M_0M}$ 的值 $s$ 满足：$|s|$ 为弧长，方向与正向一致时 $s>0$，相反时 $s<0$。于是 $s=s(x)$ 是单调增函数。",
            "推导：$\\frac{ds}{dx}=\\lim_{\\Delta x\\to 0}\\frac{\\Delta s}{\\Delta x}=\\lim\\frac{\\Delta s}{MM'}\\cdot\\frac{MM'}{\\Delta x}$；弧与弦之比趋于 1，而 $\\frac{MM'}{\\Delta x}=\\sqrt{1+\\left(\\frac{\\Delta y}{\\Delta x}\\right)^2}\\to\\sqrt{1+y'^2}$；因 $s(x)$ 递增取正号。",
            "弧微分公式：$ds=\\sqrt{1+y'^2}\\,dx$，即 $ds^2=(dx)^2+(dy)^2$。",
            "几何意义：$|ds|$ 等于曲线在点 $M$ 处对应于 $\\Delta x$ 的切线段长（切线上的「弧长勾股定理」）。",
            "参数方程 $x=\\varphi(t),y=\\psi(t)$：$ds=\\sqrt{\\varphi'^2(t)+\\psi'^2(t)}\\,dt$；极坐标 $r=r(\\theta)$：$ds=\\sqrt{r'^2(\\theta)+r^2(\\theta)}\\,d\\theta$。"
          ],
          "formulas": [
            "ds=\\sqrt{1+y'^2}\\,dx",
            "ds=\\sqrt{\\varphi'^2+\\psi'^2}\\,dt,\\qquad ds=\\sqrt{r'^2+r^2}\\,d\\theta"
          ],
          "derivation": [
            "$\\lim_{\\Delta x\\to 0}\\frac{\\Delta s}{\\Delta x}=\\lim_{\\Delta x\\to 0}\\frac{\\Delta s}{MM'}\\cdot\\frac{MM'}{\\Delta x}$，其中 $\\lim\\frac{\\Delta s}{MM'}=\\lim\\frac{MM'}{MM'}\\cdot\\frac{\\Delta s}{MM'}=1$（弧弦等价）。",
            "$\\frac{MM'}{\\Delta x}=\\frac{\\sqrt{(\\Delta x)^2+(\\Delta y)^2}}{\\Delta x}=\\sqrt{1+\\left(\\frac{\\Delta y}{\\Delta x}\\right)^2}$，取极限得 $\\sqrt{1+\\left(\\frac{dy}{dx}\\right)^2}$。",
            "故 $\\frac{ds}{dx}=\\sqrt{1+y'^2}$，即 $ds=\\sqrt{1+y'^2}\\,dx$。"
          ],
          "source": "曲率.pdf；第2.11节-平面曲线的曲率.pdf",
          "pages": "3-4；课件 p4-6",
          "exampleIds": [
            "e-2-10-01"
          ]
        },
        {
          "id": "c-2-10-02",
          "sectionId": "dut-2-11",
          "kind": "definition",
          "title": "曲率的定义",
          "brief": "平均曲率 = 转角除以弧长 $\\bar K=\\frac{|\\Delta\\alpha|}{\\Delta s}$；令 $\\Delta s\\to 0$ 得点曲率 $K=\\left|\\frac{d\\alpha}{ds}\\right|$。",
          "body": [
            "从点 $M(x,y)$ 到 $M'(x+\\Delta x,y+\\Delta y)$，弧长 $\\Delta s$，切线转动角 $|\\Delta\\alpha|$；弧段 $MM'$ 上的平均曲率 $\\bar K=\\frac{|\\Delta\\alpha|}{\\Delta s}$，刻画弧段的平均弯曲程度。",
            "令 $\\Delta s\\to 0$（即 $M'\\to M$），得曲线在 $M$ 点处的曲率 $K=\\lim_{\\Delta s\\to 0}\\frac{|\\Delta\\alpha|}{\\Delta s}=\\left|\\frac{d\\alpha}{ds}\\right|$：曲线倾角对弧长的变化率。",
            "曲率越大弯曲越厉害；直线转角恒为 0，故曲率为 0。",
            "为什么用「转角/弧长」：弧长相同时，弧段越弯曲切线转动角越大（正比）；转动角相同时，弧长越短弯曲越厉害（反比）。故平均弯曲程度用 $\\frac{|\\Delta\\alpha|}{\\Delta s}$ 刻画，再取极限得点曲率——与「平均速度→瞬时速度」同一极限思想。",
            "说明：(1) 直线的曲率处处为零；(2) 圆上各点的曲率等于半径的倒数 $K=\\frac1R$，且半径越小曲率越大。"
          ],
          "formulas": [
            "K=\\lim_{\\Delta s\\to 0}\\frac{|\\Delta\\alpha|}{\\Delta s}=\\left|\\frac{d\\alpha}{ds}\\right|"
          ],
          "source": "曲率.pdf；第2.11节-平面曲线的曲率.pdf",
          "pages": "5；课件 p8-12",
          "exampleIds": [
            "e-2-10-02"
          ]
        },
        {
          "id": "c-2-10-03",
          "sectionId": "dut-2-11",
          "kind": "formula",
          "title": "曲率的计算公式",
          "brief": "$K=\\frac{|y''|}{(1+y'^2)^{\\frac32}}$：由 $\\tan\\alpha=y'$ 求微分得 $d\\alpha$，再除以 $ds$。参数式有对应公式。",
          "body": [
            "设 $y=f(x)$ 有二阶导数。在任一点 $\\tan\\alpha=y'$，两边求微分：$\\sec^2\\alpha\\,d\\alpha=y''dx$，故 $d\\alpha=\\frac{y''}{1+\\tan^2\\alpha}dx=\\frac{y''}{1+y'^2}dx$。",
            "又 $ds=\\sqrt{1+y'^2}\\,dx$，相除得曲率计算公式 $K=\\frac{|d\\alpha|}{ds}=\\frac{|y''|}{(1+y'^2)^{\\frac32}}$。",
            "参数方程 $x=\\varphi(t),y=\\psi(t)$：用参数求导法求出 $y'_x$ 及 $y''_x$ 代入，得 $K=\\frac{|\\varphi'(t)\\psi''(t)-\\varphi''(t)\\psi'(t)|}{\\left[\\varphi'^2(t)+\\psi'^2(t)\\right]^{\\frac32}}$。",
            "极坐标 $r=r(\\theta)$：先化为参数方程 $x=r(\\theta)\\cos\\theta$，$y=r(\\theta)\\sin\\theta$，再代入参数式曲率公式。"
          ],
          "formulas": [
            "K=\\frac{|y''|}{(1+y'^2)^{\\frac32}}",
            "K=\\frac{|\\varphi'\\psi''-\\varphi''\\psi'|}{(\\varphi'^2+\\psi'^2)^{\\frac32}}"
          ],
          "derivation": [
            "由 $\\tan\\alpha=y'$ 两边求微分：$\\sec^2\\alpha\\,d\\alpha=y''dx$。",
            "从而 $d\\alpha=\\frac{y''}{\\sec^2\\alpha}dx=\\frac{y''}{1+\\tan^2\\alpha}dx=\\frac{y''}{1+y'^2}dx$。",
            "因 $ds=\\sqrt{1+y'^2}\\,dx$，故 $K=\\frac{|d\\alpha|}{ds}=\\frac{|y''|}{(1+y'^2)^{\\frac32}}$。"
          ],
          "exampleIds": [
            "e-2-10-01",
            "e-2-10-02",
            "ex-dut-2-11-1",
            "ex-dut-2-11-2"
          ],
          "source": "曲率.pdf；第2.11节-平面曲线的曲率.pdf；第2.11节-平面曲线的曲率(2).pdf",
          "pages": "6-7；课件 p13；课件(2) p1-3"
        },
        {
          "id": "c-2-10-04",
          "sectionId": "dut-2-11",
          "kind": "definition",
          "title": "曲率圆与曲率半径",
          "brief": "曲率半径 $\\rho=\\frac{1}{K}$；在曲线凹侧以 $\\rho$ 为半径作圆，与曲线在该点共切线、同凹向、同曲率——曲率圆。",
          "body": [
            "设曲线在某点处曲率为 $K$（$K\\neq 0$），则曲线在该点的弯曲程度与以 $\\rho=\\frac{1}{K}$ 为半径的圆相同；$\\rho$ 称为曲率半径。",
            "在点 $M$ 处曲线凹侧的法线上取圆心 $C$（$MC=\\rho$）作圆，称为曲率圆。它与曲线的关系：(1) 有公切线；(2) 凹向一致；(3) 曲率相同。",
            "用途：把曲线在一点附近近似为圆，是工程近似（如砂轮磨削、轨道设计）的基础。",
            "曲率半径越大，曲线在该点越平坦（曲率越小）；曲率半径越小，曲线越弯曲（曲率越大）。"
          ],
          "formulas": [
            "\\rho=\\frac{1}{K}=\\frac{(1+y'^2)^{\\frac32}}{|y''|}"
          ],
          "figure": {
            "src": "/figures/curvature.svg",
            "caption": "在 $M$ 的凹侧法线上取圆心 $C$，$MC=\\rho=\\frac1K$；曲率圆与曲线在 $M$ 处共切线、同凹向、同曲率。"
          },
          "source": "曲率.pdf；第2.11节-平面曲线的曲率(2).pdf",
          "pages": "8-9；课件(2) p4-8",
          "exampleIds": [
            "e-2-10-02",
            "ex-dut-2-11-2",
            "ex-dut-2-11-3"
          ]
        }
      ],
      "examples": [
        {
          "id": "e-2-10-01",
          "sectionId": "dut-2-11",
          "label": "例 1",
          "problem": "求直线 $ax+by+c=0$ 的曲率。",
          "solution": [
            "直线的二阶导数 $y''=0$。",
            "代入曲率公式得 $K=0$：直线没有弯曲。"
          ],
          "answer": "$K=0$。",
          "source": "曲率.pdf",
          "pages": "7"
        },
        {
          "id": "e-2-10-02",
          "sectionId": "dut-2-11",
          "label": "例 2",
          "problem": "求圆 $x=R\\cos t,\\ y=R\\sin t$ 的曲率。",
          "solution": [
            "代入参数式曲率公式：$\\varphi'=-R\\sin t,\\ \\varphi''=-R\\cos t,\\ \\psi'=R\\cos t,\\ \\psi''=-R\\sin t$。",
            "分子 $|\\varphi'\\psi''-\\varphi''\\psi'|=R^2\\sin^2 t+R^2\\cos^2 t=R^2$；分母 $(R^2)^{\\frac32}=R^3$。",
            "定义法（课件）：圆上弧长增量 $\\Delta s=R\\,\\Delta\\alpha$，故 $K=\\lim\\limits_{\\Delta\\alpha\\to 0}\\dfrac{\\Delta\\alpha}{R\\,\\Delta\\alpha}=\\dfrac1R$。",
            "得 $K=\\frac{1}{R}$：圆周上每一点弯曲程度一样，曲率与半径成反比。"
          ],
          "answer": "$K=\\dfrac{1}{R}$。",
          "source": "曲率.pdf；第2.11节-平面曲线的曲率(2).pdf",
          "pages": "7；课件(2) p2"
        },
        {
          "id": "ex-dut-2-11-1",
          "sectionId": "dut-2-11",
          "label": "例 3",
          "problem": "抛物线 $y=ax^2+bx+c$（$a\\neq 0$）上哪一点的曲率最大？",
          "solution": [
            "$y'=2ax+b$，$y''=2a$。",
            "代入曲率公式：$K=\\dfrac{|2a|}{\\left[1+(2ax+b)^2\\right]^{\\frac32}}$。",
            "分子为常数，分母在 $2ax+b=0$ 即 $x=-\\dfrac{b}{2a}$ 时最小，故该点曲率最大，最大曲率 $K=|2a|$。",
            "而 $\\left(-\\dfrac{b}{2a},\\ \\dfrac{4ac-b^2}{4a}\\right)$ 正是抛物线的顶点，所以抛物线在顶点处的曲率最大。"
          ],
          "answer": "顶点 $x=-\\dfrac{b}{2a}$ 处曲率最大，$K_{\\max}=|2a|$。",
          "source": "第2.11节-平面曲线的曲率(2).pdf",
          "pages": "3"
        },
        {
          "id": "ex-dut-2-11-2",
          "sectionId": "dut-2-11",
          "label": "例 4",
          "problem": "设工件内表面的截线为抛物线 $y=0.4x^2$，现要用砂轮磨削其内表面，问用直径多大的砂轮比较合适？",
          "solution": [
            "砂轮半径太大无法打磨细节，太小效率低；砂轮半径不得超过截线各点处曲率半径的最小值。",
            "抛物线在顶点处曲率最大，故顶点处曲率半径最小。",
            "$y'=0.8x$，$y'|_{x=0}=0$；$y''=0.8$。顶点处 $K=\\dfrac{0.8}{(1+0)^{\\frac32}}=0.8$。",
            "最小曲率半径 $\\rho=\\dfrac1K=\\dfrac{1}{0.8}=1.25$。",
            "故选用直径不超过 $2\\times 1.25=2.5$ 单位的砂轮比较合适。"
          ],
          "answer": "顶点处 $\\rho_{\\min}=1.25$，选用直径 $2.5$ 单位的砂轮。",
          "source": "第2.11节-平面曲线的曲率(2).pdf",
          "pages": "6-7"
        },
        {
          "id": "ex-dut-2-11-3",
          "sectionId": "dut-2-11",
          "label": "例 5",
          "problem": "已知抛物线 $y=ax^2+bx+c$ 在 $M(1,2)$ 处的曲率圆方程为 $\\left(x-\\dfrac12\\right)^2+\\left(y-\\dfrac52\\right)^2=\\dfrac12$，求 $a,b,c$。",
          "solution": [
            "抛物线：$y'=2ax+b$，$y'|_{x=1}=2a+b$；$y''=2a$。",
            "曲率圆两边对 $x$ 求导：$2\\left(x-\\dfrac12\\right)+2\\left(y-\\dfrac52\\right)y'=0$，得 $y'=-\\dfrac{x-1/2}{y-5/2}$，在 $M(1,2)$ 处 $y'=1$。",
            "再求导：$2+2(y')^2+2\\left(y-\\dfrac52\\right)y''=0$，在 $M$ 处 $y''=-\\dfrac{2+2}{2\\cdot(-1/2)}=4$。",
            "由公切线：$2a+b=1$；由曲率相同：$\\dfrac{|2a|}{(1+1^2)^{\\frac32}}=\\dfrac{1}{\\rho}=\\sqrt2$，得 $|2a|=4$；由 $M$ 在抛物线上：$a+b+c=2$。",
            "曲率圆在 $M$ 处 $y''=4>0$（凹），凹凸性一致要求 $2a>0$，故 $a=2$，进而 $b=-3$，$c=3$。"
          ],
          "answer": "$a=2$，$b=-3$，$c=3$。",
          "source": "第2.11节-平面曲线的曲率(2).pdf",
          "pages": "8"
        }
      ]
    }
  ]
}
