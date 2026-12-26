import type { CourseChapter } from '../types'
import { fourierExamples } from './ch12Examples'

export const ch12: CourseChapter = {
  "id": "pk-ch12",
  "number": 12,
  "title": "傅里叶级数",
  "subtitle": "12.1 在 $[-\\pi,\\pi]$ 上的函数空间中建立三角函数系的正交性与傅里叶级数，12.2 给出收敛定理刻画傅里叶级数收敛于函数的条件，并讨论奇偶函数、任意周期与有穷区间上函数（周期、偶、奇延拓）的展开，12.3 用贝塞尔不等式与帕塞瓦尔等式揭示傅里叶系数平方和与信号能量之间的联系，并提供求数项级数和与谱分析的工具",
  "sections": [
    {
      "id": "pk-12-1",
      "chapterId": "pk-ch12",
      "number": "12.1",
      "title": "三角函数系的正交性与傅里叶级数",
      "intro": "本节把 $[-\\pi,\\pi]$ 上有界可积的函数按几乎处处相等归类，得到带内积的向量空间，由此引入范数、距离与正交的概念；证明基本三角函数系 $1,\\cos x,\\sin x,\\cdots,\\cos nx,\\sin nx,\\cdots$ 在 $[-\\pi,\\pi]$ 上是正交系，把常数项换成 $\\frac{1}{\\sqrt2}$ 后成为单位正交系。再假设 $2\\pi$ 周期函数可展成一致收敛的三角级数，用正交性逐项积分定出系数，得到傅里叶系数公式 (12.1) 与傅里叶级数的定义，并说明记号“$\\sim$”只表示一种对应关系：级数不一定收敛，即使收敛也未必收敛到 $f(x)$ 本身。",
      "sources": [
        "chap12-1-2.pdf"
      ],
      "cards": [
        {
          "id": "pc-12-1-01",
          "sectionId": "pk-12-1",
          "kind": "definition",
          "title": "周期函数的三角级数展开",
          "brief": "矩形波、锯齿波等周期函数在间断点或尖点处不可导，不能用幂级数表示，于是考虑用三角函数系 $1,\\cos x,\\sin x,\\cdots$ 的线性组合——三角级数 $\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}(a_n\\cos nx+b_n\\sin nx)$ 来表示以 $2\\pi$ 为周期的函数。",
          "body": [
            "第十章把函数展开为幂级数，要求函数在区间上无穷多次可导。实用中遇到的很多函数并非如此，如无线电技术中的矩形波、锯齿波，它们在间断点或尖点处不可导，不能用一个幂级数来表示；但这类函数具有周期性，于是自然考虑用无穷多个周期函数之和来表示它们。",
            "注释 1.1：正弦、余弦函数是常见而简单的周期函数。例如描述简谐振动的 $y=A\\sin(\\omega t+\\varphi)$ 就是以 $T:=\\dfrac{2\\pi}{\\omega}$ 为周期的正弦函数，其中 $y$ 表示动点位置，$t$ 表示时间，$A$ 为振幅，$\\omega$ 为角频率，$\\varphi$ 为初相。",
            "基本问题：$\\cos nx$ 与 $\\sin nx$（$n$ 为自然数）都以 $2\\pi$ 为周期。给定以 $2\\pi$ 为周期的函数 $f(x)$，能否用 $1,\\cos x,\\sin x,\\cos 2x,\\sin 2x,\\dots,\\cos nx,\\sin nx,\\dots$ 的线性组合表示，即是否存在常数 $a_n$ 与 $b_n$ 使 $f(x)=\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}(a_n\\cos nx+b_n\\sin nx)$。这个由三角函数组成的级数称为三角级数；常数项记作 $\\frac{a_0}{2}$ 而不记作 $a_0$，只是为了今后的某种方便，不是本质问题。",
            "当 $f(x)$ 以 $T$ 为周期时，改用三角函数系 $1,\\cos\\omega x,\\sin\\omega x,\\cos2\\omega x,\\sin2\\omega x,\\cdots$，其中 $\\omega=\\dfrac{2\\pi}{T}$。以 $2\\pi$ 为周期的函数研究清楚了，一般周期的函数也就容易推广，因此称 $1,\\cos x,\\sin x,\\cdots,\\cos nx,\\sin nx,\\cdots$ 为基本三角函数系（把第一个“$1$”替换成其他非零常数本质上无所谓）。将周期函数表示成三角函数系的线性组合，物理上有关波动的合成与分解已为此提供了许多例证；三角级数理论至今仍是现代数学的重要分支之一，也是许多工程计算的基础与工具。"
          ],
          "formulas": [
            "f(x)=\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}(a_n\\cos nx+b_n\\sin nx)",
            "1,\\ \\cos x,\\ \\sin x,\\ \\cos 2x,\\ \\sin 2x,\\ \\dots,\\ \\cos nx,\\ \\sin nx,\\ \\dots",
            "T:=\\frac{2\\pi}{\\omega}"
          ],
          "tips": [
            "讲义图 1 列出方波、时移方波、脉冲串、三角波、锯齿波、全波整流与半波整流正弦等典型周期波形的傅里叶级数展开式，可对照体会“周期函数 = 常数项 + 各次谐波之和”。"
          ],
          "source": "chap12-1-2.pdf",
          "pages": "第 3–4 页"
        },
        {
          "id": "pc-12-1-02",
          "sectionId": "pk-12-1",
          "kind": "definition",
          "title": "$[-\\pi,\\pi]$ 上的函数空间",
          "brief": "把 $[-\\pi,\\pi]$ 上有界黎曼可积的实值函数按几乎处处相等归类，所得空间记作 $V$，类比 $\\mathbf{R}^n$ 引入加法与数乘、内积 $\\langle f,g\\rangle=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)g(x)\\,dx$、范数 $\\|f\\|=\\sqrt{\\langle f,f\\rangle}$、距离 $\\|f-g\\|$ 与正交等概念。",
          "body": [
            "把 $[-\\pi,\\pi]$ 上有界黎曼可积的实值函数按几乎处处相等归类，所得空间记作 $V$（在零测集上取值不同的函数代表同一元素），将它类比于 $\\mathbf{R}^n$ 来考察。1. 向量加法与数乘：对 $f,g\\in V$，定义 $(f+g)(x)=f(x)+g(x)$；对常数 $\\lambda$，定义 $(\\lambda f)(x)=\\lambda f(x)$，其中零向量就是恒等于零的函数。",
            "2. 内积（点积）：定义 $\\langle f,g\\rangle:=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)g(x)\\,dx$。3. 范数（长度）：定义 $\\|f\\|:=\\sqrt{\\langle f,f\\rangle}=\\sqrt{\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f^2(x)\\,dx}$，它类似于三维空间中向量的长度。4. 距离：定义两个函数 $f,g$ 之间的距离为 $\\|f-g\\|$。5. 正交：若 $\\langle f,g\\rangle=0$，则称 $f$ 与 $g$ 正交；显然零函数与任意函数都正交。",
            "注 1：内积满足如下公理：(a) 对称性 $\\langle f,g\\rangle=\\langle g,f\\rangle$；(b) 线性 $\\langle\\lambda f+\\mu g,h\\rangle=\\lambda\\langle f,h\\rangle+\\mu\\langle g,h\\rangle$；(c) 正定性 $\\langle f,f\\rangle\\geqslant0$，且 $\\langle f,f\\rangle=0$ 当且仅当 $f=0$ 几乎处处，即 $f$ 属于零函数的等价类。",
            "注释 1.2：由上面引入的内积与范数，$V$ 是一个（无限维的）向量空间，它远比 $\\mathbf{R}^n$ 复杂。"
          ],
          "formulas": [
            "\\langle f,g\\rangle:=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)g(x)\\,dx",
            "\\|f\\|:=\\sqrt{\\langle f,f\\rangle}=\\sqrt{\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f^2(x)\\,dx}",
            "\\langle\\lambda f+\\mu g,h\\rangle=\\lambda\\langle f,h\\rangle+\\mu\\langle g,h\\rangle"
          ],
          "source": "chap12-1-2.pdf",
          "pages": "第 5 页"
        },
        {
          "id": "pc-12-1-03",
          "sectionId": "pk-12-1",
          "kind": "theorem",
          "title": "结论 1.1·基本三角函数系是正交系",
          "brief": "基本三角函数系 $1,\\cos x,\\sin x,\\cdots$ 在 $[-\\pi,\\pi]$ 上是正交系：任意两个不同元素的乘积在 $[-\\pi,\\pi]$ 上的积分都等于 $0$；证明用积化和差公式直接计算定积分。",
          "body": [
            "结论 1.1（正交系）：基本三角函数系 $1,\\cos x,\\sin x,\\cos2x,\\sin2x,\\cdots,\\cos nx,\\sin nx,\\cdots$ 在区间 $[-\\pi,\\pi]$ 上是正交系，即其中任意两个不同元素的乘积在 $[-\\pi,\\pi]$ 上的积分都等于 $0$（见 formulas 中的五个等式）。",
            "证明要点：这些等式都可通过计算定积分来验证。例如利用积化和差公式 $\\cos kx\\cos nx=\\frac12[\\cos(k+n)x+\\cos(k-n)x]$，有 $\\int_{-\\pi}^{\\pi}\\cos kx\\cos nx\\,dx=\\frac12\\left[\\frac{\\sin(k+n)x}{k+n}+\\frac{\\sin(k-n)x}{k-n}\\right]_{-\\pi}^{\\pi}=0$（$k\\ne n$）。其他的积分证明类似。",
            "若把常数项“$1$”替换成其他非零常数，本质上并无区别；在把三角函数系改造成单位正交基底之后，常数项取 $1/\\sqrt2$ 更为自然。"
          ],
          "formulas": [
            "\\langle1,\\cos nx\\rangle=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}\\cos nx\\,dx=0,\\qquad\\langle1,\\sin nx\\rangle=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}\\sin nx\\,dx=0",
            "\\langle\\cos mx,\\cos nx\\rangle=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}\\cos mx\\cos nx\\,dx=0\\quad(m\\ne n)",
            "\\langle\\sin mx,\\sin nx\\rangle=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}\\sin mx\\sin nx\\,dx=0\\quad(m\\ne n)",
            "\\langle\\sin mx,\\cos nx\\rangle=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}\\sin mx\\cos nx\\,dx=0",
            "\\cos kx\\cos nx=\\frac12\\bigl[\\cos(k+n)x+\\cos(k-n)x\\bigr]"
          ],
          "tips": [
            "$\\sin mx\\cos nx$ 是奇函数，在对称区间 $[-\\pi,\\pi]$ 上积分为 $0$，无需计算；$\\sin$ 与 $\\cos$ 系各自两两正交则靠积化和差。"
          ],
          "source": "chap12-1-2.pdf",
          "pages": "第 6 页"
        },
        {
          "id": "pc-12-1-04",
          "sectionId": "pk-12-1",
          "kind": "theorem",
          "title": "结论 1.2·基本三角函数系是单位正交系",
          "brief": "把常数项换成 $\\frac{1}{\\sqrt2}$ 后，$\\frac{1}{\\sqrt2},\\cos x,\\sin x,\\cdots$ 在 $[-\\pi,\\pi]$ 上两两正交且每个元素的范数为 $1$；证明用倍角公式算出 $\\int_{-\\pi}^{\\pi}\\sin^2nx\\,dx=\\int_{-\\pi}^{\\pi}\\cos^2nx\\,dx=\\pi$。",
          "body": [
            "结论 1.2（单位正交系）：$\\frac{1}{\\sqrt2},\\cos x,\\sin x,\\cos2x,\\sin2x,\\cdots,\\cos nx,\\sin nx,\\cdots$ 在区间 $[-\\pi,\\pi]$ 上是单位正交系：不仅两两彼此正交，而且每个元素的范数（长度）为 $1$，即 $\\left\\|\\frac{1}{\\sqrt2}\\right\\|=\\sqrt{\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}\\frac12\\,dx}=1$，$\\|\\cos nx\\|=\\sqrt{\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}\\cos^2nx\\,dx}=1$，$\\|\\sin nx\\|=\\sqrt{\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}\\sin^2nx\\,dx}=1$（$n=1,2,3,\\cdots$）。",
            "证明要点：利用倍角公式 $\\sin^2nx=\\frac{1-\\cos2nx}{2}$，$\\cos^2nx=\\frac{1+\\cos2nx}{2}$，于是 $\\int_{-\\pi}^{\\pi}\\sin^2nx\\,dx=\\frac12\\left[x-\\frac{\\sin2nx}{2n}\\right]_{-\\pi}^{\\pi}=\\pi$，$\\int_{-\\pi}^{\\pi}\\cos^2nx\\,dx=\\frac12\\left[x+\\frac{\\sin2nx}{2n}\\right]_{-\\pi}^{\\pi}=\\pi$。因此对任意自然数 $n$，$\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}\\sin^2nx\\,dx=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}\\cos^2nx\\,dx=1$，并且显然 $\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}\\frac12\\,dx=1$。"
          ],
          "formulas": [
            "\\frac{1}{\\sqrt2},\\ \\cos x,\\ \\sin x,\\ \\cos 2x,\\ \\sin 2x,\\ \\cdots",
            "\\|\\cos nx\\|=\\sqrt{\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}\\cos^2nx\\,dx}=1,\\qquad\\|\\sin nx\\|=\\sqrt{\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}\\sin^2nx\\,dx}=1",
            "\\sin^2nx=\\frac{1-\\cos2nx}{2},\\qquad\\cos^2nx=\\frac{1+\\cos2nx}{2}",
            "\\int_{-\\pi}^{\\pi}\\sin^2nx\\,dx=\\int_{-\\pi}^{\\pi}\\cos^2nx\\,dx=\\pi"
          ],
          "source": "chap12-1-2.pdf",
          "pages": "第 7 页"
        },
        {
          "id": "pc-12-1-05",
          "sectionId": "pk-12-1",
          "kind": "method",
          "title": "傅里叶系数的推导·用正交性定系数",
          "brief": "假设 $f(x)$ 可展成一致收敛的三角级数，两边乘 $\\sin kx$（或 $\\cos kx$）后逐项积分，由正交性右边除 $b_k$（或 $a_k$）项外积分全为 $0$，从而解出 $a_n$、$b_n$。",
          "body": [
            "为了研究以 $2\\pi$ 为周期的函数 $f(x)$ 能否展成三角级数 $\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}(a_n\\cos nx+b_n\\sin nx)$，假设 $f(x)$ 在 $(-\\infty,+\\infty)$ 上可展成收敛的三角级数，讨论如何确定系数 $a_0,a_n,b_n$。",
            "用 $\\sin kx$ 乘等式两边，再逐项积分（设级数一致收敛，可以逐项积分）。根据三角函数系的正交性，右边除 $b_k$ 项外其余各项积分均为 $0$：$\\int_{-\\pi}^{\\pi}f(x)\\sin kx\\,dx=\\frac{a_0}{2}\\int_{-\\pi}^{\\pi}\\sin kx\\,dx+\\sum_{n=1}^{\\infty}\\left[a_n\\int_{-\\pi}^{\\pi}\\cos nx\\sin kx\\,dx+b_n\\int_{-\\pi}^{\\pi}\\sin nx\\sin kx\\,dx\\right]=b_k\\pi$。于是 $b_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,dx$，$n=1,2,\\cdots$。",
            "同理，用 $\\cos kx$ 乘等式两边再逐项积分，可得 $a_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,dx$，$n=0,1,2,\\cdots$。这正是把三角级数的常数项记作 $\\frac{a_0}{2}$ 而不记作 $a_0$ 的原因：这样 $a_k$ 的表达式对 $k=0$ 与 $k\\geqslant1$ 有统一的形式。"
          ],
          "formulas": [
            "\\int_{-\\pi}^{\\pi}f(x)\\sin kx\\,dx=\\frac{a_0}{2}\\int_{-\\pi}^{\\pi}\\sin kx\\,dx+\\sum_{n=1}^{\\infty}\\left[a_n\\int_{-\\pi}^{\\pi}\\cos nx\\sin kx\\,dx+b_n\\int_{-\\pi}^{\\pi}\\sin nx\\sin kx\\,dx\\right]=b_k\\pi",
            "b_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,dx,\\quad n=1,2,\\cdots",
            "a_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,dx,\\quad n=0,1,2,\\cdots"
          ],
          "tips": [
            "逐项积分的合法性依赖“级数一致收敛”这一假设，推导本身是形式性的；无论 $f$ 能否展开，只要积分存在就可用这组公式定义傅里叶系数（见定理 2.1）。"
          ],
          "source": "chap12-1-2.pdf",
          "pages": "第 7–8 页"
        },
        {
          "id": "pc-12-1-06",
          "sectionId": "pk-12-1",
          "kind": "definition",
          "title": "定理 2.1·傅里叶系数与傅里叶级数",
          "brief": "按公式 (12.1) 算出的 $a_n,b_n$ 称为 $f(x)$ 的傅里叶系数，以它们为系数的三角级数称为 $f(x)$ 的傅里叶级数，记作 $f(x)\\sim\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}(a_n\\cos nx+b_n\\sin nx)$；级数不一定收敛，即使收敛也未必收敛到 $f(x)$。",
          "body": [
            "定理 2.1（傅里叶系数、傅里叶级数）：设函数 $f(x)$ 以 $2\\pi$ 为周期。若下列积分存在：$a_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,dx$（$n=0,1,2,\\cdots$），$b_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,dx$（$n=1,2,\\cdots$）(12.1)，则称 $a_n,b_n$ 为 $f(x)$ 的傅里叶系数，并称以它们为系数的三角级数 $\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}(a_n\\cos nx+b_n\\sin nx)$ 为 $f(x)$ 的傅里叶级数，记作 $f(x)\\sim\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}(a_n\\cos nx+b_n\\sin nx)$。",
            "注：由于被积函数的周期性，(12.1) 中的积分区间可以换成任意一个长度为 $2\\pi$ 的区间。",
            "只要 $f(x)$ 在 $[-\\pi,\\pi]$ 上可积，就可以计算出它的傅里叶系数。但是：1. $f(x)$ 的傅里叶级数在 $[-\\pi,\\pi]$ 上不一定收敛；2. 即使它收敛，也不一定收敛到 $f(x)$，例如在 $f(x)$ 的间断点处，级数的和就可能不等于 $f(x)$。因此用记号“$\\sim$”表示 $f(x)$ 与其傅里叶级数的这种“对应”关系。"
          ],
          "formulas": [
            "a_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,dx,\\quad n=0,1,2,\\cdots\\qquad(12.1)",
            "b_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,dx,\\quad n=1,2,\\cdots",
            "f(x)\\sim\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}(a_n\\cos nx+b_n\\sin nx)"
          ],
          "tips": [
            "“$\\sim$”不是等号：在什么条件下级数收敛、和函数是什么，见 12.2 节的狄利克雷定理（定理 2.2、2.3）。"
          ],
          "exampleIds": ["ex-pk-12-1-projection", "ex-pk-12-1-odd", "ex-pk-12-1-even"],
          "source": "chap12-1-2.pdf",
          "pages": "第 9 页"
        }
      ],
      "examples": fourierExamples
    },
    {
      "id": "pk-12-2",
      "chapterId": "pk-ch12",
      "number": "12.2",
      "title": "傅里叶级数的收敛性与函数的傅里叶展开",
      "intro": "本节回答两个问题：在什么条件下 $f(x)$ 的傅里叶级数收敛？收敛时其和函数是什么？先引入第一类间断点、分段连续、分段单调、广义单侧导数与分段可微等概念，再给出狄利克雷定理（定理 2.2）与分段可微情形的定理 2.3：级数在任意一点收敛，和函数在连续点等于 $f(x)$、在间断点等于左右极限的平均值，端点 $\\pm\\pi$ 处取 $f(-\\pi^+)$ 与 $f(\\pi^-)$ 的平均。随后讨论奇偶函数的余弦级数与正弦级数、以 $2l$ 为周期的函数的傅里叶级数（定理 2.4），以及定义在有穷区间上的函数经周期延拓、偶延拓、奇延拓、平移周期延拓后的展开，并配讲义例 2.1–2.9。",
      "sources": [
        "chap12-1-2.pdf"
      ],
      "cards": [
        {
          "id": "pc-12-2-01",
          "sectionId": "pk-12-2",
          "kind": "definition",
          "title": "第一类间断点·分段连续与分段单调",
          "brief": "第一类间断点指左、右极限都存在且有限但不连续的点（可去或跳跃）；$f$ 在 $[a,b]$ 上分段连续指只有有限个第一类间断点，分段单调指只有有限个单调区间（至多有限个极值点）。",
          "body": [
            "所谓第一类间断点是指：1. 左、右极限都存在且为有限值 $L^-=\\lim_{x\\to x_0^-}f(x)$，$L^+=\\lim_{x\\to x_0^+}f(x)$；2. 但在该点函数并不连续，这包括 (1) 若 $L^-=L^+\\ne f(x_0)$（或 $f(x_0)$ 未定义），称为可去间断点；(2) 若 $L^-\\ne L^+$，称为跳跃间断点。凡左、右极限至少有一个不存在或为无穷的间断点，称为第二类间断点，例如无穷间断点（极限为 $\\pm\\infty$）与振荡间断点等。",
            "定义 2.1：我们称函数 $f(x)$ 在 $[a,b]$ 上 1. 分段连续，如果 $f(x)$ 在 $[a,b]$ 上连续，或只有有限个第一类间断点（即除去有限个第一类间断点外处处连续，不能出现第二类间断点）；2. 分段单调，如果 $f(x)$ 在 $[a,b]$ 上只有有限个单调区间，即在 $[a,b]$ 上至多只有有限个极值点。",
            "例如：图 12.1 中的函数在 $[-\\pi,\\pi]$ 上分段连续且分段单调；函数 $x\\sin\\frac{1}{x}$ 在 $[-\\pi,\\pi]$ 上分段连续，但不是分段单调的（它在 $0$ 附近有无穷多次振荡）；函数 $\\frac{1}{|x|}$ 在 $[-\\pi,\\pi]$ 上分段单调，但不是分段连续的（$x=0$ 是它的第二类间断点，因为在该点极限为 $+\\infty$）。"
          ],
          "formulas": [
            "L^-=\\lim_{x\\to x_0^-}f(x),\\qquad L^+=\\lim_{x\\to x_0^+}f(x)"
          ],
          "source": "chap12-1-2.pdf",
          "pages": "第 9–10 页"
        },
        {
          "id": "pc-12-2-02",
          "sectionId": "pk-12-2",
          "kind": "definition",
          "title": "广义单侧导数与分段可微",
          "brief": "以单侧极限 $f(x_0^\\mp)$ 为基准的差商极限称为广义左、右导数 $f'(x_0^\\mp)$；$f$ 在 $[a,b]$ 上分段可微指分段连续、除有限个点外可导且在这些点处广义左、右导数存在。",
          "body": [
            "为了讨论分段可微，把导数的概念推广到第一类间断点 $x_0$ 处：若极限 $f'(x_0^-):=\\lim_{h\\to0^-}\\frac{f(x_0+h)-f(x_0^-)}{h}$ 存在，则称 $f(x)$ 在 $x_0$ 处广义左可导，记作 $f'(x_0^-)$，称为广义左导数；同理若 $f'(x_0^+):=\\lim_{h\\to0^+}\\frac{f(x_0+h)-f(x_0^+)}{h}$ 存在，则称为广义右导数。",
            "注意：普通的左、右导数是以 $f(x_0)$ 为“基准”的：$\\lim_{h\\to0^-}\\frac{f(x_0+h)-f(x_0)}{h}$ 与 $\\lim_{h\\to0^+}\\frac{f(x_0+h)-f(x_0)}{h}$；而广义左、右导数则是以单侧极限为基准的，其中 $f(x_0^-)=\\lim_{x\\to x_0^-}f(x)$，$f(x_0^+)=\\lim_{x\\to x_0^+}f(x)$。",
            "定义 2.2：我们称函数 $f(x)$ 在 $[a,b]$ 上分段可微，如果 $f(x)$ 在 $[a,b]$ 上分段连续，并且除有限个点外可导，而在这些点处广义左、右导数存在（在端点处只要求相应的单侧导数存在）。",
            "分段可微还要求断点处相应的广义单侧导数有限。以 $2\\pi$ 为周期延拓 $f(x)=\\sqrt{|x|}$（$-\\pi\\leqslant x\\leqslant\\pi$）可得连续函数，但其在 $0$ 的广义左、右差商无界，因此它不满足本卡的分段可微条件。"
          ],
          "formulas": [
            "f'(x_0^-):=\\lim_{h\\to0^-}\\frac{f(x_0+h)-f(x_0^-)}{h},\\qquad f'(x_0^+):=\\lim_{h\\to0^+}\\frac{f(x_0+h)-f(x_0^+)}{h}",
            "\\lim_{h\\to0^-}\\frac{f(x_0+h)-f(x_0)}{h},\\qquad \\lim_{h\\to0^+}\\frac{f(x_0+h)-f(x_0)}{h}"
          ],
          "source": "chap12-1-2.pdf",
          "pages": "第 10–11 页"
        },
        {
          "id": "pc-12-2-03",
          "sectionId": "pk-12-2",
          "kind": "theorem",
          "title": "定理 2.2·狄利克雷定理",
          "brief": "以 $2\\pi$ 为周期的 $f$ 若在 $[-\\pi,\\pi]$ 上分段连续且分段单调（狄利克雷条件），则其傅里叶级数在任意一点 $x\\in\\mathbb{R}$ 处均收敛，和函数在连续点为 $f(x)$，在间断点为 $\\frac12[f(x^+)+f(x^-)]$；端点 $\\pm\\pi$ 处取 $\\frac12[f(-\\pi^+)+f(\\pi^-)]$。",
          "body": [
            "定理 2.2（狄利克雷定理）：设函数 $f(x)$ 以 $2\\pi$ 为周期，在区间 $[-\\pi,\\pi]$ 上满足狄利克雷条件，即 $f(x)$ 在 $[-\\pi,\\pi]$ 上分段连续且分段单调，则 $f(x)$ 的傅里叶级数在任意一点 $x\\in\\mathbb{R}$ 处均收敛，且其和函数为 $S(x)=\\begin{cases}f(x),&x\\text{ 为 }f(x)\\text{ 的连续点}\\\\\\dfrac12[f(x^+)+f(x^-)],&x\\text{ 为 }f(x)\\text{ 的间断点}\\end{cases}$。因为在连续点处有 $f(x^+)=f(x^-)=f(x)$，所以也可以仅写作 $S(x)=\\frac12[f(x^+)+f(x^-)]$，$-\\infty<x<+\\infty$。满足分段连续要求不出现任何第二类间断点，即若存在间断点则都是第一类间断点。证明从略。",
            "由定理 2.2，除有限个第一类间断点外，在其余点处傅里叶级数都收敛于 $f(x)$。记 $C=\\left\\{x\\,\\middle|\\,f(x)=\\frac12[f(x^+)+f(x^-)]\\right\\}$，则在 $C$ 上就成立 $f(x)$ 的傅里叶级数展开式 $f(x)=\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}(a_n\\cos nx+b_n\\sin nx)$，$x\\in C$。",
            "区间端点的处理：由于 $f(x)$ 以 $2\\pi$ 为周期，端点 $x=\\pm\\pi$ 处的和应为 $S(\\pi)=\\frac12[f(\\pi^+)+f(\\pi^-)]$；再注意到周期性，可推出 $f(\\pi^+)=f((-\\pi)^+)$（不产生歧义的情况下写作 $f(-\\pi^+)$），于是 $S(\\pi)=\\frac12[f(-\\pi^+)+f(\\pi^-)]$，同理 $S(-\\pi)=\\frac12[f(-\\pi^+)+f(\\pi^-)]$。总之，在定理 2.2 的条件下，傅里叶级数在 $\\pm\\pi$ 处的值都等于函数在 $-\\pi$ 处的右极限与在 $\\pi$ 处的左极限的平均值。一般地，对于定义在整个实数轴上以 $2\\pi$ 为周期的 $f(x)$，其左右极限也满足周期性：$f(x_0^\\pm)=f((x_0+2k\\pi)^\\pm)$。"
          ],
          "formulas": [
            "S(x)=\\begin{cases}f(x),&x\\text{ 为 }f(x)\\text{ 的连续点}\\\\\\dfrac12[f(x^+)+f(x^-)],&x\\text{ 为 }f(x)\\text{ 的间断点}\\end{cases}",
            "S(x)=\\frac{1}{2}[f(x^+)+f(x^-)],\\quad -\\infty<x<+\\infty",
            "S(\\pi)=S(-\\pi)=\\frac{1}{2}[f(-\\pi^+)+f(\\pi^-)]"
          ],
          "tips": [
            "画图后先找间断点，再逐个算 $\\frac12[f(x^+)+f(x^-)]$；$x=\\pm\\pi$ 处要借助周期性把 $f(\\pi^+)$ 换成 $f(-\\pi^+)$。"
          ],
          "exampleIds": [
            "pe-12-2-01",
            "pe-12-2-02",
            "pe-12-2-03"
          ],
          "source": "chap12-1-2.pdf",
          "pages": "第 12–13 页"
        },
        {
          "id": "pc-12-2-04",
          "sectionId": "pk-12-2",
          "kind": "theorem",
          "title": "定理 2.3·分段可微条件与考察要点",
          "brief": "以 $2\\pi$ 为周期且在 $[-\\pi,\\pi]$ 上分段可微的 $f$，其傅里叶级数也在任意一点收敛且 $S(x)=\\frac12[f(x^+)+f(x^-)]$；两个充分条件不等价，但常见函数都同时满足，画出图像即可判断。",
          "body": [
            "定理 2.3：设函数 $f(x)$ 以 $2\\pi$ 为周期，且在区间 $[-\\pi,\\pi]$ 上分段可微，则 $f(x)$ 的傅里叶级数在任意一点 $x\\in\\mathbb{R}$ 处均收敛，且其和函数为 $S(x)=\\frac12[f(x^+)+f(x^-)]$，$-\\infty<x<+\\infty$。证明从略。",
            "定理 2.3 的结论与定理 2.2 的结论完全一样，只是充分条件不同：一个要求 $f(x)$ 在 $[-\\pi,\\pi]$ 上分段连续且分段单调（狄利克雷条件），另一个要求 $f(x)$ 在 $[-\\pi,\\pi]$ 上分段可微。事实上两者不是等价的条件：存在仅满足前者但不满足后者的周期函数，反之亦然。就我们遇到的绝大多数情况（特别是本节所有例题中的周期函数），$f(x)$ 既满足狄利克雷条件也是分段可微的，只需把 $f(x)$ 在 $[-\\pi,\\pi]$ 上的图像画出来，一眼便能观察出它们满足这两个充分条件。",
            "考察要点是：傅里叶系数的计算；收敛的和函数与原函数 $f(x)$ 在哪些连续区间上是相等的，以及最重要的是在间断点上的讨论。",
            "注意：设 $f(x)$ 以 $2\\pi$ 为周期，我们一般只给出它在 $[-\\pi,\\pi)$ 或 $(-\\pi,\\pi]$ 上的表达式，其他区间上由周期性复制即可。如果给出的是 $[-\\pi,\\pi]$ 上的表达式，要检查左右两个端点的值是否相等，如果不等则无法定义周期函数；如果仅知道 $(-\\pi,\\pi)$ 上的表达式，则尚不能确定最终的函数。"
          ],
          "formulas": [
            "S(x)=\\frac{1}{2}[f(x^+)+f(x^-)],\\quad -\\infty<x<+\\infty"
          ],
          "source": "chap12-1-2.pdf",
          "pages": "第 13 页"
        },
        {
          "id": "pc-12-2-05",
          "sectionId": "pk-12-2",
          "kind": "formula",
          "title": "奇、偶周期函数的傅里叶级数",
          "brief": "偶函数：$b_n=0$，$a_n=\\frac{2}{\\pi}\\int_0^{\\pi}f(x)\\cos nx\\,dx$，得余弦级数；奇函数：$a_n=0$，$b_n=\\frac{2}{\\pi}\\int_0^{\\pi}f(x)\\sin nx\\,dx$，得正弦级数。",
          "body": [
            "以下设函数 $f(x)$ 以 $2\\pi$ 为周期，在 $[-\\pi,\\pi]$ 上有界可积。$f(x)$ 为偶函数时，$f(x)\\cos nx$ 为偶函数、$f(x)\\sin nx$ 为奇函数；$f(x)$ 为奇函数时，$f(x)\\cos nx$ 为奇函数、$f(x)\\sin nx$ 为偶函数。",
            "1. 当 $f(x)$ 是偶函数时，其傅里叶系数为 $a_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,dx=\\frac{2}{\\pi}\\int_0^{\\pi}f(x)\\cos nx\\,dx$（$n=0,1,2,\\cdots$），$b_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,dx=0$（$n=1,2,\\cdots$）。所以这时 $f(x)$ 的傅里叶级数中只含常数项及余弦函数的项 $\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}a_n\\cos nx$，称为傅里叶余弦级数，简称为余弦级数。",
            "2. 当 $f(x)$ 为奇函数时，其傅里叶系数为 $a_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,dx=0$（$n=0,1,2,\\cdots$），$b_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,dx=\\frac{2}{\\pi}\\int_0^{\\pi}f(x)\\sin nx\\,dx$（$n=1,2,\\cdots$）。这时 $f(x)$ 的傅里叶级数中只含正弦函数的项 $\\sum_{n=1}^{\\infty}b_n\\sin nx$，称为傅里叶正弦级数，简称为正弦级数。",
            "总结：如果 $f(x)$ 是偶函数，则傅里叶级数中的奇函数部分（$\\sin nx$ 项）消失；如果 $f(x)$ 是奇函数，则偶函数部分（$\\cos nx$ 项和常数项）消失。这方便了计算：可以直接跳过计算 $a_n$ 或 $b_n$，且剩余的非零系数可进一步利用偶函数的性质从 $[-\\pi,\\pi]$ 上的积分化为 $[0,\\pi]$ 上的积分。",
            "脚注：不仅傅里叶系数的积分区间可以平移，而且狄利克雷定理条件中的 $2\\pi$ 长度的区间也可以平移，其结果不变。"
          ],
          "formulas": [
            "f\\text{ 偶}:\\quad a_n=\\frac{2}{\\pi}\\int_0^{\\pi}f(x)\\cos nx\\,dx\\ (n=0,1,2,\\cdots),\\quad b_n=0",
            "\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}a_n\\cos nx\\quad(\\text{余弦级数})",
            "f\\text{ 奇}:\\quad a_n=0,\\quad b_n=\\frac{2}{\\pi}\\int_0^{\\pi}f(x)\\sin nx\\,dx\\ (n=1,2,\\cdots)",
            "\\sum_{n=1}^{\\infty}b_n\\sin nx\\quad(\\text{正弦级数})"
          ],
          "exampleIds": [
            "pe-12-2-04"
          ],
          "source": "chap12-1-2.pdf",
          "pages": "第 16–17 页"
        },
        {
          "id": "pc-12-2-06",
          "sectionId": "pk-12-2",
          "kind": "theorem",
          "title": "定理 2.4·以 $2l$ 为周期的函数的傅里叶级数",
          "brief": "作替换 $x=\\frac{l}{\\pi}t$ 化为 $2\\pi$ 周期：$a_n=\\frac{1}{l}\\int_{-l}^{l}f(x)\\cos\\frac{n\\pi}{l}x\\,dx$，$b_n=\\frac{1}{l}\\int_{-l}^{l}f(x)\\sin\\frac{n\\pi}{l}x\\,dx$，级数为 $\\frac{a_0}{2}+\\sum(a_n\\cos\\frac{n\\pi}{l}x+b_n\\sin\\frac{n\\pi}{l}x)$；收敛定理与奇偶简化照样成立。",
          "body": [
            "假定讨论的周期函数的周期为 $T=2l$。这时考虑的三角函数系也应以 $2l$ 为周期，即 $1,\\cos\\frac{\\pi}{l}x,\\sin\\frac{\\pi}{l}x,\\cos\\frac{2\\pi}{l}x,\\sin\\frac{2\\pi}{l}x,\\cdots,\\cos\\frac{n\\pi}{l}x,\\sin\\frac{n\\pi}{l}x,\\cdots$，为方便写成 $1,\\cos\\omega x,\\sin\\omega x,\\cdots$，其中 $\\omega=\\pi/l$。",
            "设 $y=f(x)$ 在 $(-\\infty,+\\infty)$ 上有定义，以 $T=2l$ 为周期，并假定 $f$ 在 $[-l,l]$ 上有界可积。做变量替换 $x=\\frac{l}{\\pi}t$，即 $t=\\frac{\\pi}{l}x$，得到函数 $g(t)=f\\left(\\frac{l}{\\pi}t\\right)$。这时 $g(t)$ 就是以 $2\\pi$ 为周期的函数，因为 $g(t+2\\pi)=f\\left(\\frac{l}{\\pi}(t+2\\pi)\\right)=f\\left(\\frac{l}{\\pi}t+2l\\right)=f\\left(\\frac{l}{\\pi}t\\right)=g(t)$。",
            "设 $g(t)\\sim\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}(a_n\\cos nt+b_n\\sin nt)$，其中 $a_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}g(t)\\cos nt\\,dt$，$b_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}g(t)\\sin nt\\,dt$。在上述积分中令 $t=\\frac{\\pi}{l}x$，则 $a_n,b_n$ 可由 $f(x)$ 表示（见 formulas）。",
            "定理 2.4（傅里叶系数、傅里叶级数）：设 $f(x)$ 是一个以 $2l$ 为周期的函数，且在 $[-l,l]$ 上有界可积，我们称数组 $a_n=\\frac{1}{l}\\int_{-l}^{l}f(x)\\cos\\frac{n\\pi}{l}x\\,dx$（$n=0,1,2,\\cdots$），$b_n=\\frac{1}{l}\\int_{-l}^{l}f(x)\\sin\\frac{n\\pi}{l}x\\,dx$（$n=1,2,\\cdots$）为函数 $f(x)$ 的傅里叶系数，三角级数 $\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}\\left(a_n\\cos\\frac{n\\pi}{l}x+b_n\\sin\\frac{n\\pi}{l}x\\right)$ 称为函数 $f(x)$ 的傅里叶级数。由于被积函数整体还是以 $2l$ 为周期的函数，积分区间只要是长度为 $2l$ 的区间，则该定积分得到的系数不变。",
            "前面关于以 $2\\pi$ 为周期的函数的傅里叶级数收敛性的定理（定理 2.2 与定理 2.3）很自然地可以推广到以 $2l$ 为周期的函数上，而且关于奇偶函数的傅里叶级数展开也有类似的简化结果。"
          ],
          "formulas": [
            "g(t)=f\\left(\\frac{l}{\\pi}t\\right),\\qquad g(t+2\\pi)=g(t)",
            "a_n=\\frac{1}{l}\\int_{-l}^{l}f(x)\\cos\\frac{n\\pi}{l}x\\,dx,\\quad n=0,1,2,\\cdots",
            "b_n=\\frac{1}{l}\\int_{-l}^{l}f(x)\\sin\\frac{n\\pi}{l}x\\,dx,\\quad n=1,2,\\cdots",
            "\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}\\left(a_n\\cos\\frac{n\\pi}{l}x+b_n\\sin\\frac{n\\pi}{l}x\\right)"
          ],
          "exampleIds": [
            "pe-12-2-05"
          ],
          "source": "chap12-1-2.pdf",
          "pages": "第 20–21 页"
        },
        {
          "id": "pc-12-2-07",
          "sectionId": "pk-12-2",
          "kind": "method",
          "title": "定义在有穷区间上的函数·周期延拓",
          "brief": "对 $[-\\pi,\\pi)$、$(-\\pi,\\pi]$ 或 $[-\\pi,\\pi]$ 上给定的 $f$，作周期延拓 $F(x)=f(x-2k\\pi)$ 后按公式算系数；改变个别点的值不影响积分，故端点值不等时同样可以展开。对 $[-l,l)$ 上的函数同理得以 $2l$ 为周期的级数。",
          "body": [
            "傅里叶级数不仅可以用来研究周期函数，而且可以用来研究任意有穷区间上的函数，只要将其周期延拓到整个数轴上就成了。",
            "2.5.1 给定 $y=f(x)$ 在 $[-\\pi,\\pi)$ 上有定义：考虑分段定义的函数 $F(x)=f(x-2k\\pi)$，当 $2k\\pi-\\pi\\leqslant x<2k\\pi+\\pi$，其中 $k=0,\\pm1,\\pm2,\\dots$。当 $k=0$ 即 $x\\in[-\\pi,\\pi)$ 时 $F(x)=f(x)$，对于其他 $k$，$F(x)$ 的图形恰好是 $f(x)$ 的图形的平移（见图 12.8）。$F(x)$ 是以 $2\\pi$ 为周期的函数，且在 $[-\\pi,\\pi)$ 上恰好等于 $f(x)$，称为 $f(x)$ 的周期延拓函数。设 $F(x)\\sim\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}(a_n\\cos nx+b_n\\sin nx)$，则 $a_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,dx$（$n=0,1,2,\\cdots$），$b_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,dx$（$n=1,2,\\cdots$）。系数只依赖于 $f(x)$ 在 $[-\\pi,\\pi)$ 上的值，因此不必写出周期延拓函数 $F(x)$ 的表达式而可直接算出系数。",
            "其他类似情况：1. 假定 $f(x)$ 在 $(-\\pi,\\pi]$ 上有定义，这时完全类似地可以将它延拓成以 $2\\pi$ 为周期的函数，其系数可由 $f(x)$ 算出。2. 假若 $f(x)$ 在 $[-\\pi,\\pi]$ 上有定义且 $f(-\\pi)=f(\\pi)$，这时 $f(x)$ 仍旧可以延拓成以 $2\\pi$ 为周期的函数。3. 假若 $f(x)$ 在 $[-\\pi,\\pi]$ 上有定义但 $f(-\\pi)\\ne f(\\pi)$，这时 $f(x)$ 不可能正常地延拓成以 $2\\pi$ 为周期的函数；可以按 $[-\\pi,\\pi)$ 上或 $(-\\pi,\\pi]$ 上的定义延拓（但一定抛弃某一个端点处的函数值）。无论哪种延拓，其傅里叶级数中的系数 $a_n$ 与 $b_n$ 都是一样的，因为积分 $a_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,dx$，$b_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,dx$ 不因改变 $f(x)$ 在 $[-\\pi,\\pi]$ 中个别点的值而改变。因此端点处函数值不相等时同样可以考虑其傅里叶级数。",
            "2.5.2 给定 $y=f(x)$ 在 $[-l,l)$ 上有定义：仿照前面的办法将其延拓为以 $2l$ 为周期的周期函数，便得到 $f(x)$ 对应的傅里叶级数 $\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}\\left(a_n\\cos\\frac{n\\pi}{l}x+b_n\\sin\\frac{n\\pi}{l}x\\right)$，其中 $a_n=\\frac{1}{l}\\int_{-l}^{l}f(x)\\cos\\frac{n\\pi}{l}x\\,dx$（$n=0,1,2,\\cdots$），$b_n=\\frac{1}{l}\\int_{-l}^{l}f(x)\\sin\\frac{n\\pi}{l}x\\,dx$（$n=1,2,\\cdots$）。函数给定在 $(-l,l]$ 或 $[-l,l]$ 上时，依旧按上述公式确定其傅里叶级数，而收敛性及其收敛的值应按推广了的定理 2.2 与定理 2.3 决定。"
          ],
          "formulas": [
            "F(x)=f(x-2k\\pi),\\quad 2k\\pi-\\pi\\leqslant x<2k\\pi+\\pi,\\quad k=0,\\pm1,\\pm2,\\dots",
            "a_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,dx,\\quad b_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,dx",
            "a_n=\\frac{1}{l}\\int_{-l}^{l}f(x)\\cos\\frac{n\\pi}{l}x\\,dx,\\quad b_n=\\frac{1}{l}\\int_{-l}^{l}f(x)\\sin\\frac{n\\pi}{l}x\\,dx"
          ],
          "exampleIds": [
            "pe-12-2-06"
          ],
          "source": "chap12-1-2.pdf",
          "pages": "第 22–24 页"
        },
        {
          "id": "pc-12-2-08",
          "sectionId": "pk-12-2",
          "kind": "method",
          "title": "$[0,l]$ 上函数的偶延拓与奇延拓·余弦级数与正弦级数",
          "brief": "$f$ 给定在 $[0,l]$ 上时，偶延拓 $F_1$ 得余弦级数 $\\frac{a_0}{2}+\\sum a_n\\cos\\frac{n\\pi}{l}x$，奇延拓 $F_2$ 得正弦级数 $\\sum b_n\\sin\\frac{n\\pi}{l}x$，系数均为 $\\frac{2}{l}\\int_0^{l}$ 型；两者在 $(0,l)$ 内都等于 $f$，在区间外可能不同。",
          "body": [
            "2.5.3 给定函数 $y=f(x)$ 在 $[0,l]$ 上有定义：首先应把定义域延拓到 $[-l,l]$，这有很大的任意性，通常有两种常用办法：1. 偶延拓，即定义 $F_1(x)=\\begin{cases}f(x),&0\\leqslant x\\leqslant l\\\\f(-x),&-l\\leqslant x<0\\end{cases}$；2. 奇延拓，即定义 $F_2(x)=\\begin{cases}f(x),&0<x\\leqslant l\\\\0,&x=0\\\\-f(-x),&-l\\leqslant x<0\\end{cases}$。$F_1(x)$ 是偶函数（见图 12.9），$F_2(x)$ 是奇函数（见图 12.10），然后根据延拓后的函数求得它们的傅里叶级数。",
            "1. 偶延拓：由于 $F_1(x)$ 是偶函数，其傅里叶级数为余弦级数 $F_1(x)\\sim\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}a_n\\cos\\frac{n\\pi}{l}x$，其中 $a_0=\\frac{2}{l}\\int_0^{l}f(x)\\,dx$，$a_n=\\frac{2}{l}\\int_0^{l}f(x)\\cos\\frac{n\\pi}{l}x\\,dx$（$n=1,2,\\cdots$）。当 $0\\leqslant x\\leqslant l$ 时 $F_1(x)=f(x)$，这时 $F_1(x)$ 的傅里叶级数也就是 $f(x)$ 的傅里叶级数，即 $f(x)\\sim\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}a_n\\cos\\frac{n\\pi}{l}x$，$0\\leqslant x\\leqslant l$。",
            "2. 奇延拓：由于 $F_2(x)$ 是奇函数，故其傅里叶级数为正弦级数 $F_2(x)\\sim\\sum_{n=1}^{\\infty}b_n\\sin\\frac{n\\pi}{l}x$，其中 $b_n=\\frac{2}{l}\\int_0^{l}f(x)\\sin\\frac{n\\pi}{l}x\\,dx$（$n=1,2,\\cdots$）。在区间 $(0,l)$ 上，上式也是 $f(x)$ 的傅里叶级数，即 $f(x)\\sim\\sum_{n=1}^{\\infty}b_n\\sin\\frac{n\\pi}{l}x$，$0<x<l$。",
            "当 $f(x)$ 在区间 $[0,l]$ 内连续时（其傅里叶级数在 $(0,l)$ 内点点收敛于 $f(x)$），在 $(0,l)$ 内 $f(x)$ 既可展开为余弦级数，也可展开为正弦级数。这两个级数在 $(0,l)$ 内都等于 $f(x)$，而在区间 $(0,l)$ 之外，它们就可能不相同了（见图 12.9 及图 12.10）。"
          ],
          "formulas": [
            "F_1(x)=\\begin{cases}f(x),&0\\leqslant x\\leqslant l\\\\f(-x),&-l\\leqslant x<0\\end{cases}\\quad\\text{（偶延拓）},\\qquad F_2(x)=\\begin{cases}f(x),&0<x\\leqslant l\\\\0,&x=0\\\\-f(-x),&-l\\leqslant x<0\\end{cases}\\quad\\text{（奇延拓）}",
            "f(x)\\sim\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}a_n\\cos\\frac{n\\pi}{l}x,\\quad a_n=\\frac{2}{l}\\int_0^{l}f(x)\\cos\\frac{n\\pi}{l}x\\,dx\\ (n=0,1,2,\\cdots)",
            "f(x)\\sim\\sum_{n=1}^{\\infty}b_n\\sin\\frac{n\\pi}{l}x,\\quad b_n=\\frac{2}{l}\\int_0^{l}f(x)\\sin\\frac{n\\pi}{l}x\\,dx\\ (n=1,2,\\cdots)"
          ],
          "exampleIds": [
            "pe-12-2-07",
            "pe-12-2-09"
          ],
          "source": "chap12-1-2.pdf",
          "pages": "第 25–26 页"
        },
        {
          "id": "pc-12-2-09",
          "sectionId": "pk-12-2",
          "kind": "method",
          "title": "平移周期延拓与不同延拓方式的比较",
          "brief": "令 $F(x)=f(x-kl)$（$kl\\leqslant x<(k+1)l$）得最小正周期为 $l$ 的延拓，对应 $\\omega=\\frac{2\\pi}{l}$ 的完全级数，$a_n=\\frac{2}{l}\\int_0^{l}f\\cos n\\omega x\\,dx$，$b_n=\\frac{2}{l}\\int_0^{l}f\\sin n\\omega x\\,dx$；不同延拓方式对应不同的傅里叶级数。",
          "body": [
            "对于 $y=f(x)$（$x\\in[0,l]$），除偶延拓和奇延拓之外，还有另外一种延拓方法（见图 12.13）。平移周期延拓：令 $F(x)=f(x-kl)$，$kl\\leqslant x<(k+1)l$，其中 $k=0,\\pm1,\\pm2,\\cdots$。从直观上看，$F(x)$ 的图形恰好是 $f(x)$ 的图形的平移，$F(x)$ 是 $f(x)$ 的周期延拓函数，最小正周期就是 $l$。",
            "类似于前面讨论过的以 $2l$ 为周期的周期函数（且在 $[-l,l]$ 上有界可积）的傅里叶级数，这里是以 $l$ 为周期的周期函数（且在 $[-l/2,l/2]$ 上有界可积）。将周期从 $2l$ 换成现在的 $l$，则 $f(x)$ 对应的傅里叶级数为 $f(x)\\sim\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}(a_n\\cos n\\omega x+b_n\\sin n\\omega x)$，其中 $\\omega=\\frac{\\pi}{l/2}=\\frac{2\\pi}{l}$，系数 $a_n=\\frac{2}{l}\\int_0^{l}f(x)\\cos n\\omega x\\,dx$（$n=0,1,2,\\cdots$），$b_n=\\frac{2}{l}\\int_0^{l}f(x)\\sin n\\omega x\\,dx$（$n=1,2,\\cdots$）。",
            "定义在有穷区间上的函数的不同延拓方式，所对应的傅里叶级数也会不同。以 $f(x)=x$（$x\\in[0,\\pi]$）为例（讲义表 1）：偶延拓（$2\\pi$ 周期）得偶函数、纯余弦级数 $x\\sim\\frac{\\pi}{2}-\\sum_{k=0}^{\\infty}\\frac{4}{\\pi(2k+1)^2}\\cos((2k+1)x)$；奇延拓（$2\\pi$ 周期）得奇函数、纯正弦级数 $x\\sim2\\sum_{n=1}^{\\infty}\\frac{(-1)^{n+1}}{n}\\sin nx$；平移周期延拓（$\\pi$ 周期）无偶/奇对称，得余弦加正弦的完全级数 $x\\sim\\frac{\\pi}{2}-\\sum_{n=1}^{\\infty}\\frac{\\sin2nx}{n}$。"
          ],
          "formulas": [
            "F(x)=f(x-kl),\\quad kl\\leqslant x<(k+1)l,\\quad k=0,\\pm1,\\pm2,\\cdots",
            "f(x)\\sim\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}(a_n\\cos n\\omega x+b_n\\sin n\\omega x),\\quad \\omega=\\frac{2\\pi}{l}",
            "a_n=\\frac{2}{l}\\int_0^{l}f(x)\\cos n\\omega x\\,dx\\ (n=0,1,2,\\cdots),\\quad b_n=\\frac{2}{l}\\int_0^{l}f(x)\\sin n\\omega x\\,dx\\ (n=1,2,\\cdots)"
          ],
          "exampleIds": [
            "pe-12-2-08",
            "pe-12-2-09"
          ],
          "source": "chap12-1-2.pdf",
          "pages": "第 27–30 页"
        }
      ],
      "examples": [
        {
          "id": "pe-12-2-01",
          "sectionId": "pk-12-2",
          "label": "例 1",
          "problem": "设函数 $f(x)$ 以 $2\\pi$ 为周期，它在 $[-\\pi,\\pi)$ 上的表达式为 $f(x)=\\begin{cases}-\\pi,&-\\pi\\leqslant x<0\\\\x,&0\\leqslant x<\\pi\\end{cases}$（见图 12.2），求 $f(x)$ 的傅里叶级数及其和函数。",
          "solution": [
            "先计算傅里叶系数：$a_0=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\,dx=\\frac{1}{\\pi}\\left(\\int_{-\\pi}^{0}-\\pi\\,dx+\\int_0^{\\pi}x\\,dx\\right)=-\\frac{\\pi}{2}$。",
            "$a_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,dx=\\frac{1}{\\pi}\\left(\\int_{-\\pi}^{0}-\\pi\\cos nx\\,dx+\\int_0^{\\pi}x\\cos nx\\,dx\\right)=\\frac{1}{n^2\\pi}[(-1)^n-1]$，$n=1,2,\\cdots$；$b_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,dx=\\frac{1}{\\pi}\\left(\\int_{-\\pi}^{0}-\\pi\\sin nx\\,dx+\\int_0^{\\pi}x\\sin nx\\,dx\\right)=\\frac{1}{n}[1-2(-1)^n]$，$n=1,2,\\cdots$。",
            "故有 $f(x)\\sim-\\frac{\\pi}{4}+\\sum_{n=1}^{\\infty}\\left\\{\\frac{1}{n^2\\pi}[(-1)^n-1]\\cos nx+\\frac{1}{n}[1-2(-1)^n]\\sin nx\\right\\}$。",
            "因为 $f(x)$ 在 $[-\\pi,\\pi]$ 上分段连续且分段单调，故其傅里叶级数在 $(-\\infty,+\\infty)$ 上点点收敛，在 $f(x)$ 的连续点处收敛到 $f(x)$，在间断点处收敛到左右极限之平均值。于是该傅里叶级数的和函数为 $S(x)=\\begin{cases}-\\pi,&(2k-1)\\pi<x<2k\\pi\\\\x,&2k\\pi<x<(2k+1)\\pi\\\\0,&x=(2k+1)\\pi\\\\-\\pi/2,&x=2k\\pi\\end{cases}$，$k=0,\\pm1,\\pm2,\\cdots$。",
            "更偷懒省事的写法就是 $S(x)=\\begin{cases}f(x),&(k-1)\\pi<x<k\\pi\\\\0,&x=(2k+1)\\pi\\\\-\\pi/2,&x=2k\\pi\\end{cases}$，$k=0,\\pm1,\\pm2,\\cdots$。要特别关心间断点的情况！"
          ],
          "answer": "$f(x)\\sim-\\dfrac{\\pi}{4}+\\sum_{n=1}^{\\infty}\\left\\{\\dfrac{[(-1)^n-1]}{n^2\\pi}\\cos nx+\\dfrac{1-2(-1)^n}{n}\\sin nx\\right\\}$，和函数在连续点为 $f(x)$，在 $x=(2k+1)\\pi$ 处为 $0$，在 $x=2k\\pi$ 处为 $-\\dfrac{\\pi}{2}$",
          "editorNote": "讲义脚注：以下例题中的定积分都是比较好求的，读者要自己推一推！对于 $\\int x\\cos nx\\,dx$ 这类被积函数，用分部积分法就可以解出来，即把 $\\cos nx\\,dx$ 变成 $d(\\sin nx)$。",
          "source": "chap12-1-2.pdf",
          "pages": "第 14 页"
        },
        {
          "id": "pe-12-2-02",
          "sectionId": "pk-12-2",
          "label": "例 2",
          "problem": "设函数 $f(x)$ 以 $2\\pi$ 为周期，它在 $[-\\pi,\\pi)$ 上的表达式为 $f(x)=\\begin{cases}0,&-\\pi\\leqslant x<0\\\\1,&0\\leqslant x<\\pi\\end{cases}$（见图 12.3），求 $f(x)$ 的傅里叶级数及其和函数。",
          "solution": [
            "先计算傅里叶系数：$a_0=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\,dx=\\frac{1}{\\pi}\\left(\\int_{-\\pi}^{0}0\\,dx+\\int_0^{\\pi}1\\,dx\\right)=1$；",
            "$a_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,dx=\\frac{1}{\\pi}\\int_0^{\\pi}\\cos nx\\,dx=\\frac{1}{n\\pi}\\sin nx\\Big|_0^{\\pi}=0$，$n=1,2,\\cdots$；",
            "$b_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,dx=\\frac{1}{\\pi}\\int_0^{\\pi}\\sin nx\\,dx=-\\frac{1}{n\\pi}\\cos nx\\Big|_0^{\\pi}=\\frac{1-(-1)^n}{n\\pi}=\\begin{cases}0,&n=2m\\\\\\dfrac{2}{(2m-1)\\pi},&n=2m-1\\end{cases}$，$m=1,2,\\cdots$。",
            "故有 $f(x)\\sim\\frac{1}{2}+\\frac{2}{\\pi}\\sum_{m=1}^{\\infty}\\frac{\\sin(2m-1)x}{2m-1}$。（注意上式中的指标 $m$ 最终生成的只是奇数列，这种紧凑表达是书写傅里叶级数的常用技巧。）",
            "因为 $f(x)$ 在 $[-\\pi,\\pi]$ 上分段连续且分段单调，所以其傅里叶级数在 $(-\\infty,+\\infty)$ 上点点收敛。于是该傅里叶级数的和函数为 $S(x)=\\begin{cases}0,&2k\\pi-\\pi<x<2k\\pi\\\\1,&2k\\pi<x<2k\\pi+\\pi\\\\\\dfrac{1}{2},&x=k\\pi\\end{cases}$，$k=0,\\pm1,\\pm2,\\cdots$。更偷懒省事的写法就是 $S(x)=\\begin{cases}f(x),&x\\ne k\\pi\\\\\\dfrac{1}{2},&x=k\\pi\\end{cases}$。"
          ],
          "answer": "$f(x)\\sim\\dfrac{1}{2}+\\dfrac{2}{\\pi}\\sum_{m=1}^{\\infty}\\dfrac{\\sin(2m-1)x}{2m-1}$，和函数在 $x\\ne k\\pi$ 处为 $f(x)$，在 $x=k\\pi$ 处为 $\\dfrac{1}{2}$",
          "source": "chap12-1-2.pdf",
          "pages": "第 14–15 页"
        },
        {
          "id": "pe-12-2-03",
          "sectionId": "pk-12-2",
          "label": "例 3",
          "problem": "设函数 $f(x)$ 以 $2\\pi$ 为周期，它在 $[0,2\\pi)$ 上的表达式为 $f(x)=x$（见图 12.4），求 $f(x)$ 的傅里叶级数及其和函数。",
          "solution": [
            "按照公式 (12.1)，$a_0=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\,dx$。因为 $f(x)$ 是以 $2\\pi$ 为周期，利用周期函数的定积分性质，则有 $a_0=\\frac{1}{\\pi}\\int_0^{2\\pi}f(x)\\,dx=\\frac{1}{\\pi}\\int_0^{2\\pi}x\\,dx=2\\pi$。",
            "同理，$a_n=\\frac{1}{\\pi}\\int_0^{2\\pi}x\\cos nx\\,dx=\\frac{1}{\\pi}\\left[\\frac{x\\sin nx}{n}+\\frac{\\cos nx}{n^2}\\right]_0^{2\\pi}=0$，$n=1,2,\\cdots$；",
            "$b_n=\\frac{1}{\\pi}\\int_0^{2\\pi}x\\sin nx\\,dx=\\frac{1}{\\pi}\\left[-\\frac{x\\cos nx}{n}+\\frac{\\sin nx}{n^2}\\right]_0^{2\\pi}=-\\frac{2}{n}$，$n=1,2,\\cdots$。",
            "故有 $f(x)\\sim\\pi-2\\sum_{n=1}^{\\infty}\\frac{\\sin nx}{n}$。",
            "因为 $f(x)$ 在 $(0,2\\pi)$ 上连续且单调，$x=0$ 和 $x=2\\pi$ 都是第一类间断点，所以其傅里叶级数在 $(-\\infty,+\\infty)$ 上点点收敛，且有 $\\pi-2\\sum_{n=1}^{\\infty}\\frac{\\sin nx}{n}=\\begin{cases}f(x),&2k\\pi<x<2k\\pi+2\\pi\\\\\\pi,&x=2k\\pi\\end{cases}$，$k=0,\\pm1,\\pm2,\\cdots$。"
          ],
          "answer": "$f(x)\\sim\\pi-2\\sum_{n=1}^{\\infty}\\dfrac{\\sin nx}{n}$，和函数在 $2k\\pi<x<2k\\pi+2\\pi$ 上为 $f(x)$，在 $x=2k\\pi$ 处为 $\\pi$",
          "editorNote": "积分区间换成 $[0,2\\pi]$ 是因为被积函数以 $2\\pi$ 为周期，在任一长度为 $2\\pi$ 的区间上积分相同。",
          "source": "chap12-1-2.pdf",
          "pages": "第 15–16 页"
        },
        {
          "id": "pe-12-2-04",
          "sectionId": "pk-12-2",
          "label": "例 4",
          "problem": "（方形波）设函数 $f(x)$ 以 $2\\pi$ 为周期，它在 $[-\\pi,\\pi]$ 上的表达式为 $f(x)=\\begin{cases}1,&0<x<\\pi\\\\0,&x=0,\\pm\\pi\\\\-1,&-\\pi<x<0\\end{cases}$（见图 12.5）。求 $f(x)$ 的傅里叶级数及其和函数。",
          "solution": [
            "因为 $f(x)$ 为奇函数，所以 $a_n=0$，$n=0,1,2,\\cdots$；$b_n=\\frac{2}{\\pi}\\int_0^{\\pi}f(x)\\sin nx\\,dx=\\frac{2}{\\pi}\\int_0^{\\pi}\\sin nx\\,dx=\\frac{2}{\\pi}\\left[-\\frac{\\cos nx}{n}\\right]_0^{\\pi}=\\frac{2(1-\\cos n\\pi)}{n\\pi}=\\begin{cases}0,&n=2k\\\\\\dfrac{4}{(2k-1)\\pi},&n=2k-1\\end{cases}$，$k=1,2,\\cdots$。",
            "于是 $f(x)\\sim\\frac{4}{\\pi}\\sum_{k=1}^{\\infty}\\frac{1}{2k-1}\\sin(2k-1)x=\\frac{4}{\\pi}\\left(\\sin x+\\frac{1}{3}\\sin3x+\\frac{1}{5}\\sin5x+\\cdots\\right)$。",
            "由于 $f(x)$ 在 $[-\\pi,\\pi]$ 上分段连续且分段单调，故其傅里叶级数在 $(-\\infty,+\\infty)$ 上点点收敛，记其和函数为 $S(x)$。不难看出，当 $x\\in(-\\pi,0)\\cup(0,\\pi)$（即 $f(x)$ 的连续点集合）时，$S(x)=f(x)$。在间断点 $x=-\\pi$ 处，$S(-\\pi)=\\frac{1}{2}[f(-\\pi^+)+f(-\\pi^-)]=\\frac{1}{2}[(-1)+1]=0$；同理，在另两个间断点 $x=\\pi$ 及 $x=0$ 处，也可算出 $S(\\pi)=0$，$S(0)=0$。",
            "于是在整个区间 $[-\\pi,\\pi]$ 上 $S(x)\\equiv f(x)$，再由周期性知，在 $(-\\infty,+\\infty)$ 上 $S(x)\\equiv f(x)$。亦即 $f(x)$ 在整个数轴上可展开为傅里叶级数：$f(x)=\\frac{4}{\\pi}\\left(\\sin x+\\frac{1}{3}\\sin3x+\\frac{1}{5}\\sin5x+\\cdots\\right)$。",
            "图 12.6 显示了在 $[-\\pi,\\pi]$ 上这个傅里叶级数的部分和逐步逼近 $f(x)$ 的情况，其中 $S_1(x)=\\frac{4}{\\pi}\\sin x$，$S_2(x)=\\frac{4}{\\pi}\\left(\\sin x+\\frac{1}{3}\\sin3x\\right)$，$S_3(x)=\\frac{4}{\\pi}\\left(\\sin x+\\frac{1}{3}\\sin3x+\\frac{1}{5}\\sin5x\\right)$，$S_4(x)=\\frac{4}{\\pi}\\left(\\sin x+\\frac{1}{3}\\sin3x+\\frac{1}{5}\\sin5x+\\frac{1}{7}\\sin7x\\right)$。"
          ],
          "answer": "$f(x)=\\dfrac{4}{\\pi}\\left(\\sin x+\\dfrac{1}{3}\\sin3x+\\dfrac{1}{5}\\sin5x+\\cdots\\right)$，在整个数轴上处处成立（间断点 $x=0,\\pm\\pi$ 处和为 $0$，恰与 $f$ 在这些点的取值一致）",
          "source": "chap12-1-2.pdf",
          "pages": "第 18–19 页"
        },
        {
          "id": "pe-12-2-05",
          "sectionId": "pk-12-2",
          "label": "例 5",
          "problem": "设函数 $f(t)$ 以 $T$ 为周期，它在 $\\left[-\\frac{T}{2},\\frac{T}{2}\\right]$ 上的表达式为 $f(t)=\\begin{cases}A\\sin\\omega t,&0\\leqslant t<\\dfrac{T}{2}\\\\-A\\sin\\omega t,&-\\dfrac{T}{2}\\leqslant t<0\\end{cases}$，其中 $\\omega:=\\frac{2\\pi}{T}$（见图 12.7）。求 $f(t)$ 的傅里叶展开式。",
          "solution": [
            "本题中 $l=\\frac{T}{2}$，又 $f(t)$ 为偶函数，所以 $b_n=0$，$n=1,2,\\cdots$。另外 $a_0=\\frac{1}{l}\\int_{-l}^{l}f(t)\\,dt=\\frac{2}{l}\\int_0^{l}f(t)\\,dt=\\frac{4}{T}\\int_0^{\\frac{T}{2}}A\\sin\\omega t\\,dt=\\frac{8A}{\\omega T}=\\frac{4A}{\\pi}$。",
            "再注意 $\\frac{\\pi}{l}=\\frac{2\\pi}{T}=\\omega$，于是 $a_n=\\frac{2}{l}\\int_0^{l}f(t)\\cos\\frac{n\\pi t}{l}\\,dt=\\frac{4}{T}\\int_0^{\\frac{T}{2}}A\\sin\\omega t\\cos n\\omega t\\,dt$，$n=1,2,\\cdots$。",
            "1. 当 $n=1$ 时，$a_1=\\frac{4A}{T}\\int_0^{\\frac{T}{2}}\\sin\\omega t\\cos\\omega t\\,dt=\\frac{4A}{T}\\cdot\\frac{\\sin^2\\omega t}{2\\omega}\\Big|_0^{\\frac{T}{2}}=\\frac{2A}{\\omega T}\\sin^2\\frac{\\omega T}{2}=0$。",
            "2. 当 $n\\ne1$ 时：$a_n=\\frac{4A}{T}\\int_0^{\\frac{T}{2}}\\sin\\omega t\\cos n\\omega t\\,dt=\\frac{2A}{T}\\int_0^{\\frac{T}{2}}[\\sin(n+1)\\omega t-\\sin(n-1)\\omega t]\\,dt=\\frac{2A}{T}\\left[-\\frac{\\cos(n+1)\\omega t}{(n+1)\\omega}+\\frac{\\cos(n-1)\\omega t}{(n-1)\\omega}\\right]_0^{\\frac{T}{2}}=\\frac{-4A}{(n^2-1)\\omega T}[(-1)^n+1]$。",
            "考虑到 $a_1=0$，得到统一的表达式 $a_n=\\begin{cases}0,&n=2k+1\\\\\\dfrac{-4A}{(4k^2-1)\\pi},&n=2k\\end{cases}$，$k=0,1,2,\\cdots$。所以 $f(t)\\sim\\frac{2A}{\\pi}-\\frac{4A}{\\pi}\\sum_{k=1}^{\\infty}\\frac{\\cos2k\\omega t}{4k^2-1}$。",
            "根据定义，$f(t)$ 在 $\\left[-\\frac{T}{2},\\frac{T}{2}\\right]$ 上连续：由周期性知 $f\\left(-\\frac{T}{2}\\right)=0$，又 $f\\left(\\frac{T}{2}\\right)=0$，故 $f(t)$ 在 $\\left[-\\frac{T}{2},\\frac{T}{2}\\right]$ 上连续；再由周期性即推出它在整个数轴 $(-\\infty,+\\infty)$ 上连续，故其傅里叶级数处处收敛，并收敛于 $f(t)$，也即 $f(t)=\\frac{2A}{\\pi}-\\frac{4A}{\\pi}\\sum_{k=1}^{\\infty}\\frac{\\cos2k\\omega t}{4k^2-1}$，$-\\infty<t<+\\infty$。"
          ],
          "answer": "$f(t)=\\dfrac{2A}{\\pi}-\\dfrac{4A}{\\pi}\\sum_{k=1}^{\\infty}\\dfrac{\\cos2k\\omega t}{4k^2-1}$，$-\\infty<t<+\\infty$（全波整流正弦波）；令 $t=0$ 得 $\\sum_{k=1}^{\\infty}\\dfrac{1}{4k^2-1}=\\dfrac{1}{2}$",
          "editorNote": "讲义脚注：在上式中令 $t=0$，移项得级数 $\\sum_{k=1}^{\\infty}\\frac{1}{4k^2-1}=\\frac{1}{2}$。",
          "source": "chap12-1-2.pdf",
          "pages": "第 21–22 页"
        },
        {
          "id": "pe-12-2-06",
          "sectionId": "pk-12-2",
          "label": "例 6",
          "problem": "求函数 $f(x)=\\pi^2-x^2$（$-\\pi\\leqslant x\\leqslant\\pi$）在 $[-\\pi,\\pi]$ 上的傅里叶展开式。",
          "solution": [
            "由于 $f(x)$ 为偶函数，所以 $b_n=0$，$n=1,2,\\cdots$。另外，我们有 $a_0=\\frac{2}{\\pi}\\int_0^{\\pi}(\\pi^2-x^2)\\,dx=\\frac{4}{3}\\pi^2$，$a_n=\\frac{2}{\\pi}\\int_0^{\\pi}(\\pi^2-x^2)\\cos nx\\,dx=(-1)^{n-1}\\frac{4}{n^2}$，$n=1,2,\\cdots$。",
            "因此，我们得到 $f(x)\\sim\\frac{2}{3}\\pi^2+4\\sum_{n=1}^{\\infty}(-1)^{n-1}\\frac{1}{n^2}\\cos nx$。",
            "现在讨论该傅里叶级数的收敛性。由于 $f(x)$ 在 $[-\\pi,\\pi]$ 上连续，而且 $f(-\\pi)=f(\\pi)$，因此 $f(x)$ 的周期延拓函数在整个数轴上都连续；此外，$f(x)$ 在 $[-\\pi,\\pi]$ 上分段单调。因此，下式处处成立：$\\pi^2-x^2=\\frac{2}{3}\\pi^2+4\\sum_{n=1}^{\\infty}(-1)^{n-1}\\frac{1}{n^2}\\cos nx$，$-\\pi\\leqslant x\\leqslant\\pi$。"
          ],
          "answer": "$\\pi^2-x^2=\\dfrac{2}{3}\\pi^2+4\\sum_{n=1}^{\\infty}(-1)^{n-1}\\dfrac{1}{n^2}\\cos nx$，$-\\pi\\leqslant x\\leqslant\\pi$（周期延拓后处处成立）",
          "editorNote": "讲义脚注：在上述等式中令 $x=0$，即得 $\\frac{\\pi^2}{12}=1-\\frac{1}{2^2}+\\frac{1}{3^2}-\\cdots+(-1)^{n-1}\\frac{1}{n^2}+\\cdots$；若令 $x=\\pi$，又得 $\\frac{\\pi^2}{6}=1+\\frac{1}{4}+\\frac{1}{9}+\\cdots+\\frac{1}{n^2}+\\cdots$。",
          "source": "chap12-1-2.pdf",
          "pages": "第 24–25 页"
        },
        {
          "id": "pe-12-2-07",
          "sectionId": "pk-12-2",
          "label": "例 7",
          "problem": "将函数 $f(x)=\\frac{x}{2}$ 在区间 $[0,2]$ 上展开成：1. 余弦级数；2. 正弦级数。",
          "solution": [
            "1. 这时需将 $f(x)$ 偶延拓至区间 $[-2,2]$（见图 12.11）。余弦级数的系数可按前面的公式计算：$a_0=\\frac{2}{2}\\int_0^{2}\\frac{x}{2}\\,dx=1$；$a_n=\\frac{2}{2}\\int_0^{2}\\frac{x}{2}\\cos\\frac{n\\pi x}{2}\\,dx=\\frac{1}{2}\\int_0^{2}x\\cos\\frac{n\\pi x}{2}\\,dx=\\begin{cases}0,&n=2k\\\\\\dfrac{-4}{(2k-1)^2\\pi^2},&n=2k-1\\end{cases}$，$k=1,2,\\cdots$。",
            "由于偶延拓后的函数在区间 $[-2,2]$ 上连续，且分段单调并在两端点 $x=-2$ 与 $x=2$ 处的函数值相等，因而在整个区间 $[-2,2]$ 上，余弦级数收敛于 $f(x)$，因而有 $\\frac{x}{2}=\\frac{1}{2}-\\frac{4}{\\pi^2}\\sum_{k=1}^{\\infty}\\frac{1}{(2k-1)^2}\\cos\\frac{(2k-1)\\pi x}{2}$，$0\\leqslant x\\leqslant2$。",
            "2. 这时需将 $f(x)$ 奇延拓至 $[-2,2]$（见图 12.12）。系数 $b_n=\\frac{2}{2}\\int_0^{2}\\frac{x}{2}\\sin\\frac{n\\pi x}{2}\\,dx=\\frac{1}{2}\\int_0^{2}x\\sin\\frac{n\\pi x}{2}\\,dx=(-1)^{n+1}\\frac{2}{n\\pi}$，$n=1,2,\\cdots$。",
            "由于延拓后的函数在区间 $(-2,2)$ 上单调且连续，因而我们有 $\\frac{x}{2}=\\frac{2}{\\pi}\\sum_{n=1}^{\\infty}(-1)^{n+1}\\frac{1}{n}\\sin\\frac{n\\pi x}{2}$，$-2<x<2$。特别地，上式当 $0<x<2$ 时成立。",
            "显然，当 $x=\\pm2$ 时级数 $\\sum_{n=1}^{\\infty}(-1)^{n+1}\\frac{2}{n\\pi}\\sin\\frac{n\\pi x}{2}$ 的值为 $0$，它不等于函数 $f(x)=\\frac{x}{2}$ 在 $x=\\pm2$ 的值。这并不奇怪：根据狄利克雷定理，该傅里叶级数在 $x=\\pm2$ 的值应该是 $f(x)=\\frac{x}{2}$ 在 $x=2$ 的左极限和在 $x=-2$ 的右极限的平均值，而这个平均值显然是零。"
          ],
          "answer": "余弦级数：$\\dfrac{x}{2}=\\dfrac{1}{2}-\\dfrac{4}{\\pi^2}\\sum_{k=1}^{\\infty}\\dfrac{1}{(2k-1)^2}\\cos\\dfrac{(2k-1)\\pi x}{2}$，$0\\leqslant x\\leqslant2$；正弦级数：$\\dfrac{x}{2}=\\dfrac{2}{\\pi}\\sum_{n=1}^{\\infty}(-1)^{n+1}\\dfrac{1}{n}\\sin\\dfrac{n\\pi x}{2}$，$-2<x<2$（端点 $x=\\pm2$ 处级数收敛于 $0$）",
          "source": "chap12-1-2.pdf",
          "pages": "第 26–27 页"
        },
        {
          "id": "pe-12-2-08",
          "sectionId": "pk-12-2",
          "label": "例 8",
          "problem": "设 $f(x)=x$（$x\\in[0,\\pi)$）。按照平移周期延拓方式将 $f(x)$ 延拓成以 $\\pi$ 为周期的周期函数（见图 12.13），求 $f(x)$ 的傅里叶级数。",
          "solution": [
            "这时 $l=\\pi$，$\\omega=\\frac{2\\pi}{\\pi}=2$，则 $a_0=\\frac{2}{\\pi}\\int_0^{\\pi}x\\,dx=\\pi$；",
            "$a_n=\\frac{2}{\\pi}\\int_0^{\\pi}x\\cos2nx\\,dx=\\frac{2}{\\pi}\\left[\\frac{x\\sin2nx}{2n}+\\frac{\\cos2nx}{4n^2}\\right]_0^{\\pi}=0$，$n=1,2,\\cdots$；",
            "$b_n=\\frac{2}{\\pi}\\int_0^{\\pi}x\\sin2nx\\,dx=\\frac{2}{\\pi}\\left[-\\frac{x\\cos2nx}{2n}+\\frac{\\sin2nx}{4n^2}\\right]_0^{\\pi}=-\\frac{1}{n}$，$n=1,2,\\cdots$。",
            "由于延拓后的函数在区间 $(0,\\pi)$ 上连续且单调，$x=0$ 和 $x=\\pi$ 都是第一类间断点，因此我们有 $x=\\frac{\\pi}{2}-\\sum_{n=1}^{\\infty}\\frac{\\sin2nx}{n}$，$0<x<\\pi$。当 $x=0$ 或 $\\pi$ 时级数也收敛，收敛于 $\\frac{\\pi}{2}$。"
          ],
          "answer": "$x=\\dfrac{\\pi}{2}-\\sum_{n=1}^{\\infty}\\dfrac{\\sin2nx}{n}$，$0<x<\\pi$；在 $x=0,\\pi$ 处级数收敛于 $\\dfrac{\\pi}{2}$",
          "source": "chap12-1-2.pdf",
          "pages": "第 27–28 页"
        },
        {
          "id": "pe-12-2-09",
          "sectionId": "pk-12-2",
          "label": "例 9",
          "problem": "在区间 $[0,\\pi]$ 上取 $f(x)=x$，做 $2\\pi$ 周期延拓后：1. 偶延拓，得余弦级数；2. 奇延拓，得正弦级数。",
          "solution": [
            "1. 偶延拓 $\\to$ 余弦级数。令 $F_1(x)=\\begin{cases}x,&0\\leqslant x\\leqslant\\pi\\\\-x,&-\\pi\\leqslant x<0\\end{cases}$，则 $a_0=\\frac{2}{\\pi}\\int_0^{\\pi}x\\,dx=\\frac{2}{\\pi}\\cdot\\frac{\\pi^2}{2}=\\pi$；$a_n=\\frac{2}{\\pi}\\int_0^{\\pi}x\\cos nx\\,dx=\\frac{2}{\\pi}\\cdot\\frac{(-1)^n-1}{n^2}=\\begin{cases}-\\dfrac{4}{\\pi n^2},&n\\text{ 奇}\\\\0,&n\\text{ 偶}\\end{cases}$，$n=1,2,\\cdots$。",
            "于是在 $[-\\pi,\\pi]$ 上 $F_1(x)\\sim\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}a_n\\cos nx=\\frac{\\pi}{2}-\\sum_{k=0}^{\\infty}\\frac{4}{\\pi(2k+1)^2}\\cos((2k+1)x)$；在原区间 $[0,\\pi]$ 上即 $x\\sim\\frac{\\pi}{2}-\\sum_{k=0}^{\\infty}\\frac{4}{\\pi(2k+1)^2}\\cos((2k+1)x)$。",
            "2. 奇延拓 $\\to$ 正弦级数。令 $F_2(x)=\\begin{cases}x,&0<x\\leqslant\\pi\\\\0,&x=0\\\\-(-x),&-\\pi\\leqslant x<0\\end{cases}$，即 $F_2(x)=\\begin{cases}x,&0<x\\leqslant\\pi\\\\0,&x=0\\\\x,&-\\pi\\leqslant x<0\\end{cases}$，则 $b_n=\\frac{2}{\\pi}\\int_0^{\\pi}x\\sin nx\\,dx=\\frac{2}{\\pi}\\left[-\\frac{x\\cos nx}{n}\\right]_0^{\\pi}=\\frac{2}{\\pi}\\left[-\\frac{\\pi(-1)^n}{n}\\right]=2\\frac{(-1)^{n+1}}{n}$，$n=1,2,\\cdots$。",
            "于是在 $[-\\pi,\\pi]$ 上 $F_2(x)\\sim\\sum_{n=1}^{\\infty}b_n\\sin nx=2\\sum_{n=1}^{\\infty}\\frac{(-1)^{n+1}}{n}\\sin nx$；在原区间 $(0,\\pi)$ 上即 $x\\sim2\\sum_{n=1}^{\\infty}\\frac{(-1)^{n+1}}{n}\\sin nx$。",
            "讲义表 1 对比（以 $f(x)=x$，$x\\in[0,\\pi]$ 为例）：偶延拓（$2\\pi$ 周期）为偶函数，纯余弦级数；奇延拓（$2\\pi$ 周期）为奇函数，纯正弦级数；平移周期延拓（$\\pi$ 周期）无偶/奇对称，为余弦加正弦的完全级数 $x\\sim\\frac{\\pi}{2}-\\sum_{n=1}^{\\infty}\\frac{\\sin2nx}{n}$。"
          ],
          "answer": "余弦级数：$x\\sim\\dfrac{\\pi}{2}-\\sum_{k=0}^{\\infty}\\dfrac{4}{\\pi(2k+1)^2}\\cos((2k+1)x)$，$0\\leqslant x\\leqslant\\pi$；正弦级数：$x\\sim2\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n+1}}{n}\\sin nx$，$0<x<\\pi$",
          "source": "chap12-1-2.pdf",
          "pages": "第 28–30 页"
        }
      ]
    },
    {
      "id": "pk-12-3",
      "chapterId": "pk-ch12",
      "number": "12.3",
      "title": "贝塞尔不等式与帕塞瓦尔等式",
      "intro": "贝塞尔不等式给出傅里叶系数平方和的界；帕塞瓦尔等式（封闭性公式）说明傅里叶级数在均方意义下收敛于函数本身，信号的平均能量等于各次谐波平均能量之和。本节用它求数项级数的和（如 $\\sum_{n=1}^{\\infty}\\frac{1}{n^4}=\\frac{\\pi^4}{90}$），并给出两者在内积空间中的几何解释；附录“傅里叶积分与傅里叶变换”（讲义标注“不考”）作为选学内容一并收录。",
      "sources": [
        "chap12-3-app.pdf"
      ],
      "cards": [
        {
          "id": "pc-12-3-01",
          "sectionId": "pk-12-3",
          "kind": "theorem",
          "title": "三角多项式逼近定理",
          "brief": "对 $[-\\pi,\\pi]$ 上平方可积的 $f$，在全部 $n$ 次三角多项式 $T_n$ 中，使平均平方误差 $\\delta_n^2$ 最小的是 $f$ 的傅里叶级数部分和 $S_n$。",
          "body": [
            "衡量逼近好坏有两种方式：最大偏差 $\\sup_{-\\pi\\le x\\le\\pi}|\\Delta_n(x)|$（有界时） 与平均平方误差 $\\delta_n^2=\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}[\\Delta_n(x)]^2\\,dx$，其中 $\\Delta_n(x)=f(x)-T_n(x)$，$T_n(x)=\\alpha_0+\\sum_{k=1}^{n}(\\alpha_k\\cos kx+\\beta_k\\sin kx)$。",
            "定理 1.1：$\\delta_n^2$ 是 $2n+1$ 个待定系数 $\\alpha_0,\\alpha_1,\\dots,\\alpha_n,\\beta_1,\\dots,\\beta_n$ 的函数。展开 $\\Delta_n^2$，利用三角系的正交性逐项积分（交叉项 $h_n(x)$ 的积分为 $0$），再对含 $\\alpha,\\beta$ 的部分配方平方，得 $\\delta_n^2=\\underbrace{C-\\frac{a_0^2}{4}-\\frac12\\sum_{k=1}^{n}(a_k^2+b_k^2)}_{\\text{常数}}+\\left(\\alpha_0-\\frac{a_0}{2}\\right)^2+\\frac12\\sum_{k=1}^{n}\\left[(\\alpha_k-a_k)^2+(\\beta_k-b_k)^2\\right]$，其中 $a_0,a_k,b_k$ 是 $f$ 的傅里叶系数，$C=\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}f^2(x)\\,dx$ 与 $\\alpha,\\beta$ 无关。",
            "故当 $\\alpha_0=\\frac{a_0}{2}$、$\\alpha_k=a_k$、$\\beta_k=b_k$（$k=1,\\dots,n$），即 $T_n$ 取为傅里叶级数部分和 $S_n(x)=\\frac{a_0}{2}+\\sum_{k=1}^{n}(a_k\\cos kx+b_k\\sin kx)$ 时，$\\delta_n^2$ 达到最小。"
          ],
          "formulas": [
            "T_n(x)=\\alpha_0+\\sum_{k=1}^{n}(\\alpha_k\\cos kx+\\beta_k\\sin kx)",
            "\\delta_n^2=\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}[f(x)-T_n(x)]^2\\,dx",
            "\\delta_n^2=C-\\frac{a_0^2}{4}-\\frac12\\sum_{k=1}^{n}(a_k^2+b_k^2)+\\left(\\alpha_0-\\frac{a_0}{2}\\right)^2+\\frac12\\sum_{k=1}^{n}\\left[(\\alpha_k-a_k)^2+(\\beta_k-b_k)^2\\right]"
          ],
          "tips": [
            "证明关键：交叉项的积分为 $0$ 源于三角系的正交性；配方时 $\\alpha_0$ 对应常数项 $\\left(\\alpha_0-\\frac{a_0}{2}\\right)^2$，注意系数是 $\\frac{a_0}{2}$ 而非 $a_0$。"
          ],
          "source": "chap12-3-app.pdf",
          "pages": "第 3–6 页"
        },
        {
          "id": "pc-12-3-02",
          "sectionId": "pk-12-3",
          "kind": "theorem",
          "title": "贝塞尔不等式",
          "brief": "平方可积函数的傅里叶系数平方和不超过 $\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f^2(x)\\,dx$：$\\frac{a_0^2}{2}+\\sum_{k=1}^{\\infty}(a_k^2+b_k^2)\\le\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f^2(x)\\,dx$，并由此推出傅里叶系数趋于零。",
          "body": [
            "推论 1.1（贝塞尔不等式）：设 $f(x)$ 在 $[-\\pi,\\pi]$ 上平方可积，$a_0,a_k,b_k$ 为其傅里叶系数，则 $\\frac{a_0^2}{2}+\\sum_{k=1}^{\\infty}(a_k^2+b_k^2)\\le\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f^2(x)\\,dx$。",
            "证明：由定理 1.1 的配方公式，$\\delta_n^2\\ge0$ 即 $\\frac{a_0^2}{2}+\\sum_{k=1}^{n}(a_k^2+b_k^2)\\le\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f^2(x)\\,dx$ 对任意 $n$ 成立，令 $n\\to\\infty$ 即得。",
            "推论 1.2：傅里叶系数趋于零，$\\lim_{n\\to\\infty}a_n=0$，$\\lim_{n\\to\\infty}b_n=0$。证明：由贝塞尔不等式，级数 $\\sum_{n=1}^{\\infty}(a_n^2+b_n^2)$ 收敛，故 $a_n^2+b_n^2\\to0$，从而 $a_n\\to0$，$b_n\\to0$。",
            "注释 1.1（谱分析）：无线电技术中称 $a_n\\cos nx+b_n\\sin nx$ 为 $f(x)$ 的 $n$ 次谐波，$A_n=\\sqrt{a_n^2+b_n^2}$ 为该谐波的振幅。由推论 1.2，当 $n$ 很大时，高次谐波可以忽略不计。"
          ],
          "formulas": [
            "\\frac{a_0^2}{2}+\\sum_{k=1}^{\\infty}(a_k^2+b_k^2)\\le\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f^2(x)\\,dx",
            "\\lim_{n\\to\\infty}a_n=0,\\quad \\lim_{n\\to\\infty}b_n=0",
            "A_n=\\sqrt{a_n^2+b_n^2}"
          ],
          "source": "chap12-3-app.pdf",
          "pages": "第 7 页"
        },
        {
          "id": "pc-12-3-03",
          "sectionId": "pk-12-3",
          "kind": "theorem",
          "title": "帕塞瓦尔等式（封闭性公式）",
          "brief": "当 $f$ 平方可积时，傅里叶级数部分和 $S_n$ 与 $f$ 的平均平方误差 $\\sigma_n^2\\to0$（均方收敛），由此贝塞尔不等式取等号，得帕塞瓦尔等式 $\\frac{a_0^2}{2}+\\sum_{k=1}^{\\infty}(a_k^2+b_k^2)=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f^2(x)\\,dx$。",
          "body": [
            "定理 1.2（平均收敛）：设 $f(x)$ 在 $[-\\pi,\\pi]$ 上平方可积，$S_n(x)=\\frac{a_0}{2}+\\sum_{k=1}^{n}(a_k\\cos kx+b_k\\sin kx)$，则平均平方误差 $\\sigma_n^2:=\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}[f(x)-S_n(x)]^2\\,dx$ 满足 $\\lim_{n\\to\\infty}\\sigma_n^2=0$。",
            "推论 1.3（帕塞瓦尔等式）：$\\frac{a_0^2}{2}+\\sum_{k=1}^{\\infty}(a_k^2+b_k^2)=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f^2(x)\\,dx$。证明：在配方公式中取 $\\alpha_0=\\frac{a_0}{2}$、$\\alpha_k=a_k$、$\\beta_k=b_k$，得 $\\sigma_n^2=\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}f^2(x)\\,dx-\\frac12\\left[\\frac{a_0^2}{2}+\\sum_{k=1}^{n}(a_k^2+b_k^2)\\right]$；由定理 1.2，$\\sigma_n^2\\to0$，令 $n\\to\\infty$ 即得。等号成立的实质是均方意义下傅里叶级数收敛于 $f$。",
            "帕塞瓦尔等式也称为封闭性公式，它的物理意义是：信号的平均能量等于各次谐波的平均能量之和。"
          ],
          "formulas": [
            "\\sigma_n^2:=\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}[f(x)-S_n(x)]^2\\,dx,\\quad \\lim_{n\\to\\infty}\\sigma_n^2=0",
            "\\frac{a_0^2}{2}+\\sum_{k=1}^{\\infty}(a_k^2+b_k^2)=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f^2(x)\\,dx"
          ],
          "exampleIds": [
            "pe-12-3-01",
            "pe-12-3-02"
          ],
          "source": "chap12-3-app.pdf",
          "pages": "第 8 页"
        },
        {
          "id": "pc-12-3-04",
          "sectionId": "pk-12-3",
          "kind": "method",
          "title": "利用帕塞瓦尔等式求数项级数的和",
          "brief": "取傅里叶展开式已知的函数 $f$，把 $\\sum_k a_k^2$ 形式的级数和化为定积分 $\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f^2(x)\\,dx$ 的计算，如 $\\sum_{n=1}^{\\infty}\\frac{1}{n^4}=\\frac{\\pi^4}{90}$。",
          "body": [
            "一般思路：选一个傅里叶展开式已知的函数 $f$（常取偶函数，使 $b_n=0$），读出傅里叶系数，代入帕塞瓦尔等式，即可把系数平方和的级数化为 $\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f^2(x)\\,dx$ 这一初等积分。",
            "例 1.1 取 $f(x)=\\pi^2-x^2$，其展开式 $f(x)\\sim\\frac23\\pi^2+4\\sum_{n=1}^{\\infty}(-1)^{n-1}\\frac{1}{n^2}\\cos nx$，由帕塞瓦尔等式得 $\\sum_{n=1}^{\\infty}\\frac{1}{n^4}=\\frac{\\pi^4}{90}$。",
            "例 1.2 取方波 $f(x)=1\\ (|x|<\\varphi)$、$f(x)=0\\ (\\varphi\\le|x|<\\pi)$，得 $\\sum_{n=1}^{\\infty}\\frac{\\sin^2n\\varphi}{n^2}=\\frac{\\varphi}{2}(\\pi-\\varphi)$；再利用 $\\cos^2n\\varphi=1-\\sin^2n\\varphi$ 与收敛级数的性质，得 $\\sum_{n=1}^{\\infty}\\frac{\\cos^2n\\varphi}{n^2}=\\frac{\\pi^2-3\\pi\\varphi+3\\varphi^2}{6}$。"
          ],
          "exampleIds": [
            "pe-12-3-01",
            "pe-12-3-02"
          ],
          "source": "chap12-3-app.pdf",
          "pages": "第 8–9 页"
        },
        {
          "id": "pc-12-3-05",
          "sectionId": "pk-12-3",
          "kind": "definition",
          "title": "贝塞尔不等式与帕塞瓦尔等式的几何解释",
          "brief": "把 $[-\\pi,\\pi]$ 上平方可积的函数按几乎处处相等归类后看作“向量”，三角系 $\\frac{1}{\\sqrt2},\\cos x,\\sin x,\\cos2x,\\sin2x,\\dots$ 是单位正交系，傅里叶系数就是内积坐标：帕塞瓦尔等式即 $\\|f\\|^2$ 等于各坐标平方之和，贝塞尔不等式即部分坐标平方和不大于 $\\|f\\|^2$。",
          "body": [
            "定义内积 $\\langle f,g\\rangle=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)g(x)\\,dx$，则三角系 $\\frac{1}{\\sqrt2},\\cos x,\\sin x,\\cos2x,\\sin2x,\\dots$ 是 $[-\\pi,\\pi]$ 上的单位正交系。傅里叶系数正是内积：$\\frac{a_0}{\\sqrt2}=\\langle f,\\frac{1}{\\sqrt2}\\rangle$，$a_n=\\langle f,\\cos nx\\rangle$，$b_n=\\langle f,\\sin nx\\rangle$，即除 $a_0$ 外，傅里叶系数就是 $f$ 与三角系中相应元素的内积。",
            "类比 $\\mathbf{R}^3$：$\\mathbf{r}=x\\mathbf{i}+y\\mathbf{j}+z\\mathbf{k}$ 中坐标由内积给出，且 $|\\mathbf{r}|^2=x^2+y^2+z^2$。对函数 $f$，数列 $\\frac{a_0}{\\sqrt2},a_1,b_1,a_2,b_2,\\dots$ 就是 $f$ 的坐标表示，帕塞瓦尔等式即 $\\frac{a_0^2}{2}+\\sum_{k=1}^{\\infty}(a_k^2+b_k^2)=\\|f\\|^2=\\langle f,f\\rangle=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f^2(x)\\,dx$。",
            "贝塞尔不等式的几何意义：只取部分坐标时 $x^2+y^2\\le|\\mathbf{r}|^2$，对应 $\\frac{a_0^2}{2}+\\sum_{k=1}^{n}(a_k^2+b_k^2)\\le\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f^2(x)\\,dx=\\|f\\|^2$。与有限维的 $\\mathbf{R}^3$ 不同，平方可积函数空间中有无穷多个两两垂直的单位向量作为坐标向量，可看作无穷维空间。"
          ],
          "formulas": [
            "\\langle f,g\\rangle=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)g(x)\\,dx",
            "\\frac{a_0^2}{2}+\\sum_{k=1}^{\\infty}(a_k^2+b_k^2)=\\|f\\|^2=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f^2(x)\\,dx"
          ],
          "source": "chap12-3-app.pdf",
          "pages": "第 9–10 页"
        },
        {
          "id": "pc-12-3-06",
          "sectionId": "pk-12-3",
          "kind": "definition",
          "title": "附录·傅里叶积分",
          "brief": "把周期 $2l$ 的傅里叶级数令 $l\\to+\\infty$ 取极限，和式化为积分，得傅里叶积分 $f(x)=\\frac{1}{\\pi}\\int_0^{+\\infty}d\\omega\\int_{-\\infty}^{+\\infty}f(t)\\cos\\omega(t-x)\\,dt$ 及其复数形式。",
          "body": [
            "设 $f(x)$ 在任意有限区间上连续且分段单调，并在 $(-\\infty,+\\infty)$ 上绝对可积 $\\int_{-\\infty}^{+\\infty}|f(x)|\\,dx=A<\\infty$。在 $(-l,l)$ 上展开傅里叶级数，代入 $a_n,b_n$ 并用恒等式 $\\cos A\\cos B+\\sin A\\sin B=\\cos(A-B)$，得 (12.3)：$f(x)=\\frac{1}{2l}\\int_{-l}^{l}f(t)\\,dt+\\frac{1}{l}\\sum_{n=1}^{\\infty}\\int_{-l}^{l}f(t)\\cos\\frac{n\\pi(t-x)}{l}\\,dt$。",
            "令 $l\\to+\\infty$：第一项满足 $\\left|\\frac{1}{2l}\\int_{-l}^{l}f(t)\\,dt\\right|\\le\\frac{A}{2l}\\to0$；第二项取分点 $\\omega_n=\\frac{n\\pi}{l}$、步长 $\\Delta\\omega_n=\\frac{\\pi}{l}$，改写为 $\\frac{1}{\\pi}\\sum_{n=1}^{\\infty}\\left(\\int_{-l}^{l}f(t)\\cos\\omega_n(t-x)\\,dt\\right)\\Delta\\omega_n$，它像积分和，当 $l\\to+\\infty$ 时趋于 $\\frac{1}{\\pi}\\int_0^{+\\infty}d\\omega\\int_{-\\infty}^{+\\infty}f(t)\\cos\\omega(t-x)\\,dt$。故 $f(x)=\\frac{1}{\\pi}\\int_0^{+\\infty}d\\omega\\int_{-\\infty}^{+\\infty}f(t)\\cos\\omega(t-x)\\,dt$，右端称为 $f$ 的傅里叶积分（上述推导是不严格的）。",
            "复数形式：由欧拉公式 $e^{i\\omega(t-x)}=\\cos\\omega(t-x)+i\\sin\\omega(t-x)$，被积函数中 $\\cos$ 项关于 $\\omega$ 为偶函数、$\\sin$ 项为奇函数，故 $f(x)=\\frac{1}{2\\pi}\\int_{-\\infty}^{+\\infty}d\\omega\\int_{-\\infty}^{+\\infty}f(t)e^{i\\omega(t-x)}\\,dt$。定理 2.1（傅里叶定理）：$f$ 满足狄利克雷条件且绝对可积时，傅里叶积分 $S(x)$ 收敛，且 $S(x)=\\frac12\\bigl(f(x^+)+f(x^-)\\bigr)$。"
          ],
          "formulas": [
            "f(x)=\\frac{1}{\\pi}\\int_{0}^{+\\infty}d\\omega\\int_{-\\infty}^{+\\infty}f(t)\\cos\\omega(t-x)\\,dt",
            "f(x)=\\frac{1}{2\\pi}\\int_{-\\infty}^{+\\infty}d\\omega\\int_{-\\infty}^{+\\infty}f(t)e^{i\\omega(t-x)}\\,dt",
            "S(x)=\\frac{1}{2}\\bigl(f(x^+)+f(x^-)\\bigr)"
          ],
          "tips": [
            "本附录在讲义中标注“不考”，属选学内容。"
          ],
          "source": "chap12-3-app.pdf",
          "pages": "第 11–13 页"
        },
        {
          "id": "pc-12-3-07",
          "sectionId": "pk-12-3",
          "kind": "definition",
          "title": "附录·傅里叶变换与傅里叶逆变换",
          "brief": "由傅里叶积分的复数形式定义傅里叶变换 $F(\\omega)=\\int_{-\\infty}^{+\\infty}f(x)e^{i\\omega x}\\,dx$ 与傅里叶逆变换 $f(x)=\\frac{1}{2\\pi}\\int_{-\\infty}^{+\\infty}F(\\omega)e^{-i\\omega x}\\,d\\omega$。",
          "body": [
            "定义 2.1：称 $F(\\omega):=\\int_{-\\infty}^{+\\infty}f(x)e^{i\\omega x}\\,dx$ 为 $f(x)$ 的傅里叶变换，记为 $F(\\omega)=\\mathscr{F}(f(x))$；称 $f(x):=\\frac{1}{2\\pi}\\int_{-\\infty}^{+\\infty}F(\\omega)e^{-i\\omega x}\\,d\\omega$ 为 $F(\\omega)$ 的傅里叶逆变换。",
            "令 $F_+(\\omega)=\\int_{-\\infty}^{+\\infty}f(x)e^{i\\omega x}\\,dx$，$F_-(\\omega)=\\int_{-\\infty}^{+\\infty}f(x)e^{-i\\omega x}\\,dx$，若 $f(x)$ 为实值函数，则 $F_+(\\omega)=\\overline{F_-(\\omega)}$。由定理 2.1，傅里叶积分等于 $\\frac12\\bigl[f(x^+)+f(x^-)\\bigr]$。",
            "傅里叶变换在工程计算和频谱理论中有广泛的应用。"
          ],
          "formulas": [
            "F(\\omega):=\\int_{-\\infty}^{+\\infty}f(x)e^{i\\omega x}\\,dx,\\quad F(\\omega)=\\mathscr{F}(f(x))",
            "f(x):=\\frac{1}{2\\pi}\\int_{-\\infty}^{+\\infty}F(\\omega)e^{-i\\omega x}\\,d\\omega"
          ],
          "exampleIds": [
            "pe-12-3-03"
          ],
          "source": "chap12-3-app.pdf",
          "pages": "第 14–15 页"
        },
        {
          "id": "pc-12-3-08",
          "sectionId": "pk-12-3",
          "kind": "formula",
          "title": "附录·傅里叶余弦变换与正弦变换",
          "brief": "偶函数的傅里叶变换化为余弦变换 $F_c(\\omega)=2\\int_0^{+\\infty}f(x)\\cos\\omega x\\,dx$，奇函数化为正弦变换 $F_s(\\omega)=2\\int_0^{+\\infty}f(x)\\sin\\omega x\\,dx$，并各配一条傅里叶积分公式。",
          "body": [
            "$f(x)$ 为偶函数时，$F(\\omega)=\\int_{-\\infty}^{+\\infty}f(x)e^{i\\omega x}\\,dx=2\\int_0^{+\\infty}f(x)\\cos\\omega x\\,dx$，称 $F_c(\\omega):=2\\int_0^{+\\infty}f(x)\\cos\\omega x\\,dx$ 为 $f(x)$ 的傅里叶余弦变换；相应的傅里叶积分公式为 $f(x)=\\frac{1}{\\pi}\\int_0^{+\\infty}F_c(\\omega)\\cos\\omega x\\,d\\omega$。",
            "$f(x)$ 为奇函数时，$F(\\omega)=\\int_{-\\infty}^{+\\infty}f(x)e^{i\\omega x}\\,dx=-2i\\int_0^{+\\infty}f(x)\\sin\\omega x\\,dx$，称 $F_s(\\omega):=2\\int_0^{+\\infty}f(x)\\sin\\omega x\\,dx$ 为 $f(x)$ 的傅里叶正弦变换；相应的傅里叶积分公式为 $f(x)=\\frac{1}{\\pi}\\int_0^{+\\infty}F_s(\\omega)\\sin\\omega x\\,d\\omega$。"
          ],
          "formulas": [
            "F_c(\\omega):=2\\int_{0}^{+\\infty}f(x)\\cos\\omega x\\,dx,\\quad f(x)=\\frac{1}{\\pi}\\int_{0}^{+\\infty}F_c(\\omega)\\cos\\omega x\\,d\\omega",
            "F_s(\\omega):=2\\int_{0}^{+\\infty}f(x)\\sin\\omega x\\,dx,\\quad f(x)=\\frac{1}{\\pi}\\int_{0}^{+\\infty}F_s(\\omega)\\sin\\omega x\\,d\\omega"
          ],
          "exampleIds": [
            "pe-12-3-04"
          ],
          "source": "chap12-3-app.pdf",
          "pages": "第 15–16 页"
        },
        {
          "id": "pc-12-3-09",
          "sectionId": "pk-12-3",
          "kind": "formula",
          "title": "附录·傅里叶变换的性质",
          "brief": "有界性、线性、时延、频移、微商、积分与卷积定理七条性质：傅里叶变换把卷积化为乘积，把求导化为乘以 $(-i\\omega)$。",
          "body": [
            "设 $f(x),g(x)$ 满足狄利克雷条件，$F(\\omega)=\\mathscr{F}(f(x))$，$G(\\omega)=\\mathscr{F}(g(x))$。",
            "1. 有界性：$F(\\omega)$ 连续，且 $\\lim_{\\omega\\to\\pm\\infty}F(\\omega)=0$；2. 线性性质：$\\mathscr{F}(k_1f(x)+k_2g(x))=k_1F(\\omega)+k_2G(\\omega)$；3. 时延性质：$\\mathscr{F}(f(x-x_0))=e^{ix_0\\omega}F(\\omega)$；4. 频移性质：$\\mathscr{F}(f(x)e^{i\\omega_0x})=F(\\omega+\\omega_0)$。",
            "5. 微商性质：$\\mathscr{F}(f^{(n)}(x))=(-i\\omega)^nF(\\omega)$；6. 积分性质：$\\mathscr{F}\\!\\left(\\int_{-\\infty}^{x}f(t)\\,dt\\right)=-\\frac{1}{i\\omega}F(\\omega)$；7. 卷积定理：定义卷积 $(f*g)(x):=\\int_{-\\infty}^{+\\infty}f(t)g(x-t)\\,dt$，则 $\\mathscr{F}((f*g)(x))=F(\\omega)\\,G(\\omega)$。"
          ],
          "formulas": [
            "\\mathscr{F}(k_1f+k_2g)=k_1F(\\omega)+k_2G(\\omega),\\quad \\mathscr{F}(f(x-x_0))=e^{ix_0\\omega}F(\\omega)",
            "\\mathscr{F}(f(x)e^{i\\omega_0x})=F(\\omega+\\omega_0),\\quad \\mathscr{F}(f^{(n)}(x))=(-i\\omega)^nF(\\omega)",
            "\\mathscr{F}\\!\\left(\\int_{-\\infty}^{x}f(t)\\,dt\\right)=-\\frac{1}{i\\omega}F(\\omega),\\quad \\mathscr{F}((f*g)(x))=F(\\omega)\\,G(\\omega)"
          ],
          "source": "chap12-3-app.pdf",
          "pages": "第 17 页"
        }
      ],
      "examples": [
        {
          "id": "pe-12-3-01",
          "sectionId": "pk-12-3",
          "label": "例 1",
          "problem": "利用封闭性公式（帕塞瓦尔等式）求级数 $\\sum_{n=1}^{\\infty}\\dfrac{1}{n^4}$ 的和。",
          "solution": [
            "取 $f(x)=\\pi^2-x^2$（$x\\in[-\\pi,\\pi]$），其傅里叶展开式为 $f(x)\\sim\\dfrac23\\pi^2+4\\sum_{n=1}^{\\infty}(-1)^{n-1}\\dfrac{1}{n^2}\\cos nx$，即 $a_0=\\dfrac43\\pi^2$，$a_n=(-1)^{n-1}\\dfrac{4}{n^2}$，$b_n=0$。",
            "由帕塞瓦尔等式：$\\dfrac12\\left(\\dfrac43\\pi^2\\right)^2+\\sum_{k=1}^{\\infty}\\left[(-1)^{k-1}\\dfrac{4}{k^2}\\right]^2=\\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi}(\\pi^2-x^2)^2\\,dx$。",
            "即 $\\dfrac12\\cdot\\dfrac{16}{9}\\pi^4+16\\sum_{k=1}^{\\infty}\\dfrac{1}{k^4}=\\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi}(\\pi^4-2\\pi^2x^2+x^4)\\,dx=\\dfrac{16}{15}\\pi^4$。",
            "移项整理得 $\\sum_{k=1}^{\\infty}\\dfrac{1}{k^4}=\\dfrac{\\pi^4}{90}$。"
          ],
          "answer": "$\\sum_{n=1}^{\\infty}\\dfrac{1}{n^4}=\\dfrac{\\pi^4}{90}$",
          "source": "chap12-3-app.pdf",
          "pages": "第 8–9 页"
        },
        {
          "id": "pe-12-3-02",
          "sectionId": "pk-12-3",
          "label": "例 2",
          "problem": "设 $f(x)=\\begin{cases}1,&|x|<\\varphi\\\\0,&\\varphi\\le|x|<\\pi\\end{cases}$（$0<\\varphi<\\pi$），求其傅里叶系数，并利用帕塞瓦尔等式求级数 $\\sum_{n=1}^{\\infty}\\dfrac{\\sin^2n\\varphi}{n^2}$ 与 $\\sum_{n=1}^{\\infty}\\dfrac{\\cos^2n\\varphi}{n^2}$ 的和。",
          "solution": [
            "因 $f(x)$ 为偶函数，故 $b_n=0$（$n=1,2,\\cdots$）；$a_0=\\dfrac{2}{\\pi}\\int_0^{\\varphi}1\\,dx=\\dfrac{2\\varphi}{\\pi}$，$a_n=\\dfrac{2}{\\pi}\\int_0^{\\varphi}\\cos nx\\,dx=\\dfrac{2\\sin n\\varphi}{n\\pi}$。",
            "又 $\\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi}f^2(x)\\,dx=\\dfrac{2}{\\pi}\\int_0^{\\varphi}1\\,dx=\\dfrac{2\\varphi}{\\pi}$。由帕塞瓦尔等式，$\\dfrac12\\left(\\dfrac{2\\varphi}{\\pi}\\right)^2+\\sum_{n=1}^{\\infty}\\dfrac{4\\sin^2n\\varphi}{n^2\\pi^2}=\\dfrac{2\\varphi}{\\pi}$。",
            "移项整理得 $\\sum_{n=1}^{\\infty}\\dfrac{\\sin^2n\\varphi}{n^2}=\\dfrac{\\varphi}{2}(\\pi-\\varphi)$（$0\\le\\varphi\\le\\pi$）。",
            "再注意 $\\cos^2n\\varphi=1-\\sin^2n\\varphi$，利用收敛级数的性质，可得 $\\sum_{n=1}^{\\infty}\\dfrac{\\cos^2n\\varphi}{n^2}=\\dfrac{\\pi^2-3\\pi\\varphi+3\\varphi^2}{6}$（$0\\le\\varphi\\le\\pi$）。"
          ],
          "answer": "$\\sum_{n=1}^{\\infty}\\dfrac{\\sin^2n\\varphi}{n^2}=\\dfrac{\\varphi}{2}(\\pi-\\varphi)$，$\\sum_{n=1}^{\\infty}\\dfrac{\\cos^2n\\varphi}{n^2}=\\dfrac{\\pi^2-3\\pi\\varphi+3\\varphi^2}{6}$",
          "source": "chap12-3-app.pdf",
          "pages": "第 9 页"
        },
        {
          "id": "pe-12-3-03",
          "sectionId": "pk-12-3",
          "label": "例 3",
          "problem": "求 $f(x)=\\begin{cases}e^{-\\beta x},&x\\ge0\\\\0,&x<0\\end{cases}$（$\\beta>0$）的傅里叶变换与傅里叶积分，并求积分 $\\int_0^{+\\infty}\\dfrac{\\beta\\cos\\omega+\\omega\\sin\\omega}{\\beta^2+\\omega^2}\\,d\\omega$ 的值。",
          "solution": [
            "傅里叶变换：$F(\\omega)=\\int_{-\\infty}^{+\\infty}f(x)e^{i\\omega x}\\,dx=\\int_0^{+\\infty}e^{-\\beta x}e^{i\\omega x}\\,dx=\\dfrac{1}{\\beta-i\\omega}=\\dfrac{\\beta+i\\omega}{\\beta^2+\\omega^2}$。",
            "由傅里叶逆变换，$f(x)=\\dfrac{1}{2\\pi}\\int_{-\\infty}^{+\\infty}\\dfrac{\\beta+i\\omega}{\\beta^2+\\omega^2}e^{-i\\omega x}\\,d\\omega=\\dfrac{1}{\\pi}\\int_0^{+\\infty}\\dfrac{\\beta\\cos\\omega x+\\omega\\sin\\omega x}{\\beta^2+\\omega^2}\\,d\\omega=\\begin{cases}e^{-\\beta x},&x>0\\\\\\dfrac12,&x=0\\\\0,&x<0\\end{cases}$。",
            "取 $x=1$，得 $\\int_0^{+\\infty}\\dfrac{\\beta\\cos\\omega+\\omega\\sin\\omega}{\\beta^2+\\omega^2}\\,d\\omega=\\pi e^{-\\beta}$。"
          ],
          "answer": "$F(\\omega)=\\dfrac{\\beta+i\\omega}{\\beta^2+\\omega^2}$；所求积分为 $\\pi e^{-\\beta}$",
          "editorNote": "本附录讲义标注“不考”。原解用到复数积分 $\\int_0^{+\\infty}e^{-(\\beta-i\\omega)x}\\,dx=\\dfrac{1}{\\beta-i\\omega}$，讲义脚注说明：“我们还没学过复数函数的定积分，但还是可以简单算一下。”",
          "source": "chap12-3-app.pdf",
          "pages": "第 15 页"
        },
        {
          "id": "pe-12-3-04",
          "sectionId": "pk-12-3",
          "label": "例 4",
          "problem": "求 $f(x)=\\begin{cases}1,&0\\le x<1\\\\0,&x\\ge1\\end{cases}$ 的傅里叶余弦变换与傅里叶积分。",
          "solution": [
            "将 $f(x)$ 偶延拓到 $(-\\infty,0)$ 上，其傅里叶余弦变换为 $F_c(\\omega)=2\\int_0^{+\\infty}f(x)\\cos\\omega x\\,dx=2\\int_0^1\\cos\\omega x\\,dx=\\dfrac{2\\sin\\omega}{\\omega}$。",
            "由傅里叶积分公式，$f(x)=\\dfrac{1}{\\pi}\\int_0^{+\\infty}\\dfrac{2\\sin\\omega}{\\omega}\\cos\\omega x\\,d\\omega=\\begin{cases}1,&0\\le x<1\\\\\\dfrac12,&x=1\\\\0,&x>1\\end{cases}$。"
          ],
          "answer": "$F_c(\\omega)=\\dfrac{2\\sin\\omega}{\\omega}$，$f(x)=\\dfrac{1}{\\pi}\\int_0^{+\\infty}\\dfrac{2\\sin\\omega}{\\omega}\\cos\\omega x\\,d\\omega$（间断点 $x=1$ 处取 $\\dfrac12$）",
          "source": "chap12-3-app.pdf",
          "pages": "第 16–17 页"
        }
      ]
    }
  ]
}
