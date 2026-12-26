import type { CourseChapter } from '../types'

export const ch8: CourseChapter = {
  "id": "pk-ch8",
  "number": 8,
  "title": "曲线积分与曲面积分",
  "subtitle": "把定积分推广到曲线与曲面上：先建立与走向无关的第一型曲线积分和与走向有关的第二型曲线积分及其计算方法，再用格林公式揭示平面曲线积分与二重积分的联系并讨论积分与路径无关的条件，随后进一步介绍两类曲面积分以及高斯公式与斯托克斯公式",
  "sections": [
    {
      "id": "pk-8-1",
      "chapterId": "pk-ch8",
      "number": "8.1",
      "title": "第一型曲线积分",
      "intro": "第一型曲线积分（对弧长的曲线积分）把定积分推广到一段曲线上：把曲线任意分成 $n$ 小段，在第 $i$ 小段上任取一点作和 $\\sum f\\Delta s_i$，当最大小弧长 $\\lambda\\to0$ 时和的极限就是 $\\int_L f\\,ds$，它与曲线的走向无关。本节从曲线形物体的质量问题引入定义，复习平面与空间曲线的弧长和弧微分公式，并给出把第一型曲线积分化为定积分的转换公式：被积函数代入参数方程、弧微分 $ds$ 换元，且定积分的上限必须大于下限。",
      "sources": [
        "chap8-1-2.pdf"
      ],
      "cards": [
        {
          "id": "pc-8-1-01",
          "sectionId": "pk-8-1",
          "kind": "definition",
          "title": "定义 1.1：第一型曲线积分（对弧长的曲线积分）",
          "brief": "设 $f(x,y,z)$ 定义在光滑曲线段 $L$ 上。把 $L$ 任意分成 $n$ 小段，第 $i$ 小段弧长为 $\\Delta s_i$，任取一点 $(\\xi_i,\\eta_i,\\zeta_i)$，令 $\\lambda=\\max\\{\\Delta s_i\\}$。若 $\\lim_{\\lambda\\to0}\\sum f(\\xi_i,\\eta_i,\\zeta_i)\\Delta s_i$ 存在且与分割、取点方式无关，则称此极限为 $f$ 沿 $L$ 的第一型曲线积分，记作 $\\int_L f\\,ds$。",
          "body": [
            "引入：设曲线形状的非均匀物体 $L$ 的线密度为 $\\rho(x,y,z)$。把 $L$ 分成 $n$ 小段，第 $i$ 小段上任取一点 $(\\xi_i,\\eta_i,\\zeta_i)$，该小段质量近似为 $\\Delta m_i\\approx\\rho(\\xi_i,\\eta_i,\\zeta_i)\\Delta s_i$；求和得整个曲线质量的近似值，令 $\\lambda=\\max_{1\\le i\\le n}\\{\\Delta s_i\\}$，若极限存在，则此极限值就是曲线 $L$ 的质量。",
            "定义中 $f(x,y,z)$ 称为被积函数，$L$ 称为积分曲线，$ds$ 称为弧微分。若 $L$ 是闭曲线，第一型曲线积分记为 $\\oint_L f(x,y,z)\\,ds$。",
            "对于 $Oxy$ 平面上的曲线 $L$，被积函数为二元函数 $f(x,y)$，类似地定义 $\\int_L f(x,y)\\,ds$，称为平面第一型曲线积分。无论曲线在平面还是在空间中，积分微元都是弧微分 $ds$；被积函数的维数需与积分曲线所在的空间相对应。",
            "曲线积分和曲面积分是定积分概念的进一步推广。曲线积分分为两类：第一型曲线积分（与积分曲线的走向无关）和第二型曲线积分（与积分曲线的走向有关）。"
          ],
          "formulas": [
            "m=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}\\rho(\\xi_i,\\eta_i,\\zeta_i)\\Delta s_i",
            "\\int_L f(x,y,z)\\,ds=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}f(\\xi_i,\\eta_i,\\zeta_i)\\Delta s_i",
            "\\oint_L f(x,y,z)\\,ds\\quad(L\\ \\text{为闭曲线})"
          ],
          "exampleIds": [
            "pe-8-1-01",
            "pe-8-1-02"
          ],
          "source": "chap8-1-2.pdf",
          "pages": "第 3–5 页"
        },
        {
          "id": "pc-8-1-02",
          "sectionId": "pk-8-1",
          "kind": "theorem",
          "title": "结论 1.1 与第一型曲线积分的性质",
          "brief": "在分段光滑曲线上连续的函数可积。第一型曲线积分具有线性性、积分曲线的可分割性，并且与积分曲线的走向无关：$\\int_{\\widehat{AB}}f\\,ds=\\int_{\\widehat{BA}}f\\,ds$。",
          "body": [
            "约定：今后若无特别说明，总假定被积函数 $f(x,y,z)$ 在积分曲线 $L$ 上连续。若 $f$ 在一条分段光滑的曲线 $L$ 上连续，则 $f$ 在 $L$ 上可积。",
            "若曲线 $L$ 是分段光滑的，可以先在每一段光滑曲线上积分，再相加。曲线不光滑的情形（例如魏尔斯特拉斯函数的图像）不在本课程讨论范围之内。",
            "可分割性中，若两条曲线段仅相交于一点，从几何意义上可知并无影响；但若部分重叠则可能重复计算。",
            "与走向无关的原因：定义中的 $\\Delta s_i$ 是弧长，它与曲线的走向无关。这是与第二型曲线积分的重要不同。"
          ],
          "formulas": [
            "\\int_L[C_1f+C_2g]\\,ds=C_1\\int_L f\\,ds+C_2\\int_L g\\,ds",
            "\\int_L f\\,ds=\\int_{L_1}f\\,ds+\\int_{L_2}f\\,ds+\\dots+\\int_{L_m}f\\,ds",
            "\\int_{\\widehat{AB}}f(x,y,z)\\,ds=\\int_{\\widehat{BA}}f(x,y,z)\\,ds"
          ],
          "source": "chap8-1-2.pdf",
          "pages": "第 5–6 页"
        },
        {
          "id": "pc-8-1-03",
          "sectionId": "pk-8-1",
          "kind": "formula",
          "title": "结论 1.2、1.3：平面与空间曲线的弧长和弧微分（复习）",
          "brief": "参数方程 $x=x(t),y=y(t)$ 下 $ds=\\sqrt{x'^2(t)+y'^2(t)}\\,dt$；直角坐标 $y=f(x)$ 下 $ds=\\sqrt{1+f'^2(x)}\\,dx$；极坐标 $r=r(\\theta)$ 下 $ds=\\sqrt{r^2+r'^2}\\,d\\theta$；空间参数曲线 $ds=\\sqrt{x'^2+y'^2+z'^2}\\,dt$。弧长 $s=\\int ds$。",
          "body": [
            "参数方程的结果是最一般的，直角坐标与极坐标两种情形都是它的特例。",
            "参数方程情形用微元法：$dx=x'(t)\\,dt$，$dy=y'(t)\\,dt$，故 $ds=\\sqrt{dx^2+dy^2}=\\sqrt{x'(t)^2+y'(t)^2}\\,dt$。",
            "极坐标情形：以 $\\theta$ 为参数得 $x=r(\\theta)\\cos\\theta$，$y=r(\\theta)\\sin\\theta$，求导后 $x'^2+y'^2=r^2(\\theta)+r'^2(\\theta)$，于是得极坐标下的弧微分。",
            "空间曲线 $x=x(t),y=y(t),z=z(t)$（$a\\le t\\le b$）光滑时，弧长为 $s=\\int_a^b\\sqrt{x'^2+y'^2+z'^2}\\,dt$，其中 $ds=\\sqrt{x'^2+y'^2+z'^2}\\,dt$ 就是空间参数曲线的弧微分。"
          ],
          "formulas": [
            "ds=\\sqrt{(x'(t))^2+(y'(t))^2}\\,dt",
            "s=\\int_{\\alpha}^{\\beta}\\sqrt{(x'(t))^2+(y'(t))^2}\\,dt",
            "ds=\\sqrt{1+(f'(x))^2}\\,dx,\\qquad s=\\int_a^b\\sqrt{1+(f'(x))^2}\\,dx",
            "ds=\\sqrt{r^2(\\theta)+(r'(\\theta))^2}\\,d\\theta,\\qquad s=\\int_{\\alpha}^{\\beta}\\sqrt{r^2(\\theta)+(r'(\\theta))^2}\\,d\\theta",
            "ds=\\sqrt{(x'(t))^2+(y'(t))^2+(z'(t))^2}\\,dt"
          ],
          "source": "chap8-1-2.pdf",
          "pages": "第 6–8 页"
        },
        {
          "id": "pc-8-1-04",
          "sectionId": "pk-8-1",
          "kind": "theorem",
          "title": "定理 1.1：第一型曲线积分的转换公式（函数图像曲线）",
          "brief": "若 $L$ 由 $y=y(x)$（$a\\le x\\le b$）给出，$f$ 在 $L$ 上连续，则 $\\int_L f(x,y)\\,ds=\\int_a^b f(x,y(x))\\sqrt{1+[y'(x)]^2}\\,dx$；若 $L$ 由 $x=x(y)$（$c\\le y\\le d$）给出，则 $\\int_L f\\,ds=\\int_c^d f(x(y),y)\\sqrt{1+[x'(y)]^2}\\,dy$。",
          "body": [
            "公式十分自然：把 $ds=\\sqrt{1+[y'(x)]^2}\\,dx$ 代入即得。特别地，当被积函数恒等于 1 时，第一型曲线积分就是曲线的弧长。若一条曲线可以写成两种形式，计算结果是相同的。",
            "证明思路：将 $[a,b]$ 任意分成 $m$ 段，分点 $a=x_0<x_1<\\dots<x_m=b$，每小段上任取 $\\xi_i$，对应曲线上的点 $(\\xi_i,y(\\xi_i))$，作和式 $\\sum f(\\xi_i,y(\\xi_i))\\Delta s_i$。由微元法，每小段弧长近似为 $\\Delta s_i\\approx\\sqrt{\\Delta x_i^2+[y'(\\xi_i)\\Delta x_i]^2}=\\sqrt{1+[y'(\\xi_i)]^2}\\,\\Delta x_i$。",
            "严格地，令 $\\lambda'=\\max\\{\\Delta x_i\\}$，则 $I=\\lim_{\\lambda'\\to0}\\sum f(\\xi_i,y(\\xi_i))\\sqrt{1+[y'(\\xi_i)]^2}\\,\\Delta x_i$ 恰是右边定积分的黎曼和，取极限即得。"
          ],
          "formulas": [
            "\\int_L f(x,y)\\,ds=\\int_a^b f(x,y(x))\\sqrt{1+[y'(x)]^2}\\,dx",
            "\\int_L f(x,y)\\,ds=\\int_c^d f(x(y),y)\\sqrt{1+[x'(y)]^2}\\,dy"
          ],
          "exampleIds": [
            "pe-8-1-03"
          ],
          "source": "chap8-1-2.pdf",
          "pages": "第 9–10 页"
        },
        {
          "id": "pc-8-1-05",
          "sectionId": "pk-8-1",
          "kind": "theorem",
          "title": "定理 1.2：第一型曲线积分的转换公式（参数曲线，平面版）",
          "brief": "设 $L:x=\\varphi(t),y=\\psi(t)$（$\\alpha\\le t\\le\\beta$），$\\varphi,\\psi$ 有一阶连续导数，$f$ 在 $L$ 上连续，则 $\\int_L f(x,y)\\,ds=\\int_\\alpha^\\beta f(\\varphi(t),\\psi(t))\\sqrt{\\varphi'^2(t)+\\psi'^2(t)}\\,dt$。用参数方程计算时上限必须大于下限。",
          "body": [
            "证明与定理 1.1 类似：设参数分点 $\\alpha=t_0<t_1<\\dots<t_m=\\beta$，对应曲线上的分点 $(\\varphi(t_i),\\psi(t_i))$，每小段弧长近似为 $\\Delta s_i\\approx\\sqrt{[\\varphi'(\\xi_i)]^2+[\\psi'(\\xi_i)]^2}\\,\\Delta t_i$，作和式取极限即得。",
            "不论被积函数如何，用参数方程计算时必须注意上限要大于下限：因为 $\\Delta s_i$ 是弧长，必须为正；若上限小于下限，计算结果就会差一个负号。",
            "积分曲线由多条线段组成时，利用可分割性分段计算再相加；各段可分别选取合适的参数（例如平行于坐标轴的线段取 $x$ 或 $y$ 作参数），并注意每一段的上限都要大于下限。"
          ],
          "formulas": [
            "\\int_L f(x,y)\\,ds=\\int_\\alpha^\\beta f(\\varphi(t),\\psi(t))\\sqrt{\\varphi'^2(t)+\\psi'^2(t)}\\,dt",
            "ds=\\sqrt{[\\varphi'(t)]^2+[\\psi'(t)]^2}\\,dt"
          ],
          "exampleIds": [
            "pe-8-1-04",
            "pe-8-1-05",
            "pe-8-1-06"
          ],
          "source": "chap8-1-2.pdf",
          "pages": "第 10–13 页"
        },
        {
          "id": "pc-8-1-06",
          "sectionId": "pk-8-1",
          "kind": "method",
          "title": "积分曲线是平行于坐标轴的直线段时的化简",
          "brief": "水平线段 $y=c$（$a\\le x\\le b$）上 $\\int_L f(x,y)\\,ds=\\int_a^b f(x,c)\\,dx$；竖直线段 $x=c$（$c\\le y\\le d$）上 $\\int_L f(x,y)\\,ds=\\int_c^d f(c,y)\\,dy$。此时曲线积分本质上就是普通的定积分。",
          "body": [
            "当积分曲线是坐标轴方向的直线段时，转化公式变得特别简单，因为弧长微元 $ds$ 就等于 $dx$ 或 $dy$。",
            "水平直线段：$y'(x)=0$，从而 $ds=dx$，积分变量是 $x$，积分区间是 $[a,b]$。",
            "竖直线段：$x'(y)=0$，从而 $ds=dy$，积分变量是 $y$，积分区间是 $[c,d]$。",
            "总结：当曲线是水平线段 $y=c$ 时，第一型曲线积分化为对 $x$ 的定积分；当曲线是竖直线段 $x=c$ 时，化为对 $y$ 的定积分。"
          ],
          "formulas": [
            "\\int_L f(x,y)\\,ds=\\int_a^b f(x,c)\\,dx\\quad(L:\\ y=c,\\ a\\le x\\le b)",
            "\\int_L f(x,y)\\,ds=\\int_c^d f(c,y)\\,dy\\quad(L:\\ x=c,\\ c\\le y\\le d)"
          ],
          "exampleIds": [
            "pe-8-1-07"
          ],
          "source": "chap8-1-2.pdf",
          "pages": "第 13–14 页"
        },
        {
          "id": "pc-8-1-07",
          "sectionId": "pk-8-1",
          "kind": "theorem",
          "title": "定理 1.3：第一型曲线积分的转换公式（参数曲线，空间版）",
          "brief": "设空间曲线 $L:x=x(t),y=y(t),z=z(t)$（$\\alpha\\le t\\le\\beta$），各坐标函数有一阶连续导数，$f$ 在 $L$ 上连续，则 $\\int_L f(x,y,z)\\,ds=\\int_\\alpha^\\beta f(x(t),y(t),z(t))\\sqrt{x'^2+y'^2+z'^2}\\,dt$。",
          "body": [
            "计算步骤：先由参数方程算出弧微分 $ds$，再把被积函数中的 $x,y,z$ 换成 $t$ 的表达式，化为关于 $t$ 的定积分。",
            "很多时候需要自己画出积分曲线的图像，然后自己找出合适的参数方程。如果曲线是圆弧（例如球面与平面的交线），通常用球坐标表示就是一种参数化表达；闭曲线关于坐标面对称时，可以分成两半分别计算再相加。",
            "极坐标曲线 $r=r(\\theta)$ 以 $\\theta$ 为参数：$x=r(\\theta)\\cos\\theta$，$y=r(\\theta)\\sin\\theta$，弧微分 $ds=\\sqrt{r^2(\\theta)+r'^2(\\theta)}\\,d\\theta$。"
          ],
          "formulas": [
            "\\int_L f(x,y,z)\\,ds=\\int_\\alpha^\\beta f(x(t),y(t),z(t))\\sqrt{[x'(t)]^2+[y'(t)]^2+[z'(t)]^2}\\,dt",
            "\\int_L f(\\boldsymbol{r}(t))\\,|\\boldsymbol{r}'(t)|\\,dt"
          ],
          "exampleIds": [
            "pe-8-1-08",
            "pe-8-1-09",
            "pe-8-1-10",
            "pe-8-1-11"
          ],
          "source": "chap8-1-2.pdf",
          "pages": "第 14–17 页"
        }
      ],
      "examples": [
        {
          "id": "pe-8-1-01",
          "sectionId": "pk-8-1",
          "label": "例 1",
          "problem": "设曲线 $L$ 的线密度为 $\\rho(x,y,z)$，求其质量。",
          "solution": [
            "由第一型曲线积分的定义（质量的分割、近似、求和、取极限），曲线 $L$ 的质量就是线密度沿 $L$ 的第一型曲线积分。"
          ],
          "answer": "$m=\\int_L\\rho(x,y,z)\\,ds$",
          "source": "chap8-1-2.pdf",
          "pages": "第 5 页"
        },
        {
          "id": "pe-8-1-02",
          "sectionId": "pk-8-1",
          "label": "例 2",
          "problem": "求曲线 $L$ 的弧长。",
          "solution": [
            "被积函数恒等于 1 时，第一型曲线积分就是曲线的弧长。"
          ],
          "answer": "$s=\\int_L 1\\,ds=\\int_L ds$",
          "source": "chap8-1-2.pdf",
          "pages": "第 5 页"
        },
        {
          "id": "pe-8-1-03",
          "sectionId": "pk-8-1",
          "label": "例 3",
          "problem": "计算平面第一型曲线积分 $I=\\int_L y^2\\,ds$，其中 $L$ 由 $y=e^x$（$0\\le x\\le1$）确定。",
          "solution": [
            "因为 $ds=\\sqrt{1+e^{2x}}\\,dx$，由定理 1.1，",
            "$I=\\int_0^1 e^{2x}\\sqrt{1+e^{2x}}\\,dx=\\left.\\dfrac13(1+e^{2x})^{3/2}\\right|_0^1=\\dfrac13(\\sqrt{1+e^2})^3-\\dfrac23\\sqrt{2}$。"
          ],
          "answer": "$I=\\dfrac13(1+e^2)^{3/2}-\\dfrac{2\\sqrt2}{3}$",
          "source": "chap8-1-2.pdf",
          "pages": "第 10 页"
        },
        {
          "id": "pe-8-1-04",
          "sectionId": "pk-8-1",
          "label": "例 4",
          "problem": "计算 $I=\\int_L x^2(1+y^2)\\,ds$，其中 $L:\\begin{cases}x=R\\cos\\theta,\\\\ y=R\\sin\\theta,\\end{cases}$（$0\\le\\theta\\le\\pi$，$R>0$）。",
          "solution": [
            "因为 $ds=\\sqrt{R^2\\sin^2\\theta+R^2\\cos^2\\theta}\\,d\\theta=R\\,d\\theta$，由定理 1.2，",
            "$I=\\int_0^\\pi R^2\\cos^2\\theta\\,(1+R^2\\sin^2\\theta)\\cdot R\\,d\\theta=R^3\\int_0^\\pi\\cos^2\\theta\\,d\\theta+R^5\\int_0^\\pi\\cos^2\\theta\\sin^2\\theta\\,d\\theta$。",
            "由 $\\int_0^\\pi\\cos^2\\theta\\,d\\theta=\\dfrac{\\pi}{2}$，$\\int_0^\\pi\\cos^2\\theta\\sin^2\\theta\\,d\\theta=\\dfrac{\\pi}{8}$，得 $I=R^3\\cdot\\dfrac{\\pi}{2}+R^5\\cdot\\dfrac{\\pi}{8}$。"
          ],
          "answer": "$I=\\dfrac{\\pi}{2}R^3+\\dfrac{\\pi}{8}R^5$",
          "source": "chap8-1-2.pdf",
          "pages": "第 11 页"
        },
        {
          "id": "pe-8-1-05",
          "sectionId": "pk-8-1",
          "label": "例 5",
          "problem": "设曲线为 $\\begin{cases}x=t,\\\\ y=t^2,\\end{cases}$（$0\\le t\\le1$），即从 $(0,0)$ 到 $(1,1)$ 的一段抛物线弧，被积函数 $f(x,y)=x+y$，计算 $I=\\int_C(x+y)\\,ds$。",
          "solution": [
            "$ds=\\sqrt{\\left(\\dfrac{dx}{dt}\\right)^2+\\left(\\dfrac{dy}{dt}\\right)^2}\\,dt=\\sqrt{1+4t^2}\\,dt$，",
            "$I=\\int_0^1(t+t^2)\\sqrt{1+4t^2}\\,dt$。",
            "积分值应为正（几何意义显然）。注意：若把上下限颠倒，从 $t=1$ 积到 $t=0$，则得到 $I'=-I$，这就错了。"
          ],
          "answer": "$I=\\int_0^1(t+t^2)\\sqrt{1+4t^2}\\,dt$",
          "editorNote": "讲义只给出化简后的定积分，未算出数值结果；本题重点是说明第一型曲线积分化为定积分时上限必须大于下限。",
          "source": "chap8-1-2.pdf",
          "pages": "第 12 页"
        },
        {
          "id": "pe-8-1-06",
          "sectionId": "pk-8-1",
          "label": "例 6",
          "problem": "求曲线积分 $\\int_L xy^2\\,ds$，其中 $L$ 是以 $O(0,0)$、$A(1,0)$、$B(1,1)$ 为顶点的三角形边界。",
          "solution": [
            "曲线 $L$ 由三条线段 $OA$、$AB$、$BO$ 组成：$OA:\\ y=0,\\ 0\\le x\\le1$；$AB:\\ x=1,\\ 0\\le y\\le1$；$BO:\\ y=x,\\ 0\\le x\\le1$。",
            "由定理 1.1 或定理 1.2，$OA$ 上 $ds=\\sqrt{1+0^2}\\,dx=dx$；$AB$ 上 $ds=\\sqrt{1+0^2}\\,dy=dy$；$BO$ 上 $ds=\\sqrt{1+1^2}\\,dx=\\sqrt2\\,dx$。",
            "$\\displaystyle\\int_{OA}xy^2\\,ds=\\int_0^1 0\\,dx=0$，$\\displaystyle\\int_{AB}xy^2\\,ds=\\int_0^1 1\\cdot y^2\\,dy=\\dfrac13$，$\\displaystyle\\int_{BO}xy^2\\,ds=\\int_0^1 x\\cdot x^2\\cdot\\sqrt2\\,dx=\\dfrac{\\sqrt2}{4}$。",
            "由可分割性相加即得。其中 $OA$ 和 $BO$ 用 $x$ 作参数，$AB$ 用 $y$ 作参数，并注意上限都要大于下限。"
          ],
          "answer": "$\\dfrac13+\\dfrac{\\sqrt2}{4}$",
          "source": "chap8-1-2.pdf",
          "pages": "第 12–13 页"
        },
        {
          "id": "pe-8-1-07",
          "sectionId": "pk-8-1",
          "label": "例 7",
          "problem": "当积分曲线是坐标轴方向的直线段时，说明曲线积分本质上就等于普通的定积分。",
          "solution": [
            "（1）水平直线段：设曲线为 $y=c$（$a\\le x\\le b$），则 $y'(x)=0$，从而 $\\displaystyle\\int_L f(x,y)\\,ds=\\int_a^b f(x,c)\\,dx$，即积分变量是 $x$，积分区间是 $[a,b]$。",
            "（2）竖直直线段：设曲线为 $x=c$（$c\\le y\\le d$），则 $x'(y)=0$，从而 $\\displaystyle\\int_L f(x,y)\\,ds=\\int_c^d f(c,y)\\,dy$，即积分变量是 $y$，积分区间是 $[c,d]$。"
          ],
          "answer": "$ds=dx$ 或 $ds=dy$，曲线积分化为普通定积分",
          "source": "chap8-1-2.pdf",
          "pages": "第 13–14 页"
        },
        {
          "id": "pe-8-1-08",
          "sectionId": "pk-8-1",
          "label": "例 8",
          "problem": "计算 $I=\\int_L(x+z)\\,ds$，其中 $L:\\ x=t,\\ y=\\dfrac{3\\sqrt2}{2}t^2,\\ z=t^3$（$0\\le t\\le1$）。",
          "solution": [
            "先计算弧微分：$x'=1$，$y'=3\\sqrt2\\,t$，$z'=3t^2$，",
            "$ds=\\sqrt{1+(3\\sqrt2\\,t)^2+(3t^2)^2}\\,dt=\\sqrt{1+18t^2+9t^4}\\,dt$。",
            "应用定理 1.3，被积函数 $x+z=t+t^3$，",
            "$I=\\int_0^1(t+t^3)\\sqrt{1+18t^2+9t^4}\\,dt=\\left.\\dfrac{1}{54}(1+18t^2+9t^4)^{3/2}\\right|_0^1=\\dfrac{1}{54}(56\\sqrt7-1)$。"
          ],
          "answer": "$I=\\dfrac{56\\sqrt7-1}{54}$",
          "source": "chap8-1-2.pdf",
          "pages": "第 14–15 页"
        },
        {
          "id": "pe-8-1-09",
          "sectionId": "pk-8-1",
          "label": "例 9",
          "problem": "求螺旋线第一旋 $L:\\begin{cases}x=a\\cos t,\\\\ y=a\\sin t,\\\\ z=bt,\\end{cases}$（$0\\le t\\le2\\pi$）的弧长，其中 $a>0$，$b>0$。",
          "solution": [
            "曲线 $L$ 的弧长是 $\\int_L 1\\,ds$。先计算弧微分：",
            "$ds=\\sqrt{(-a\\sin t)^2+(a\\cos t)^2+b^2}\\,dt=\\sqrt{a^2+b^2}\\,dt$。",
            "应用定理 1.3，$\\displaystyle\\int_L 1\\,ds=\\int_0^{2\\pi}\\sqrt{a^2+b^2}\\,dt=2\\pi\\sqrt{a^2+b^2}$。"
          ],
          "answer": "$2\\pi\\sqrt{a^2+b^2}$",
          "source": "chap8-1-2.pdf",
          "pages": "第 15 页"
        },
        {
          "id": "pe-8-1-10",
          "sectionId": "pk-8-1",
          "label": "例 10",
          "problem": "计算 $I=\\int_L\\sqrt{2y^2+z^2}\\,ds$，其中 $L$ 是圆周 $\\begin{cases}x^2+y^2+z^2=a^2,\\ (a>0)\\\\ y=x.\\end{cases}$",
          "solution": [
            "把圆周 $L$ 分成两个半圆 $L_1$（$x>0$）和 $L_2$（$x<0$）。$L_1$ 用球坐标参数化：",
            "$\\begin{cases}x=a\\sin\\varphi\\cos\\dfrac{\\pi}{4},\\\\ y=a\\sin\\varphi\\sin\\dfrac{\\pi}{4},\\\\ z=a\\cos\\varphi,\\end{cases}\\quad(0\\le\\varphi\\le\\pi)$，所以 $ds=a\\,d\\varphi$。",
            "应用定理 1.3，$\\displaystyle\\int_{L_1}\\sqrt{2y^2+z^2}\\,ds=\\int_0^\\pi\\sqrt{2\\cdot\\dfrac{a^2}{2}\\sin^2\\varphi+a^2\\cos^2\\varphi}\\cdot a\\,d\\varphi=\\int_0^\\pi a^2\\,d\\varphi=\\pi a^2$。",
            "$L_2$ 的参数方程类似（把角度 $\\dfrac{\\pi}{4}$ 换成 $\\pi-\\dfrac{\\pi}{4}$），同理 $\\displaystyle\\int_{L_2}\\sqrt{2y^2+z^2}\\,ds=\\pi a^2$。",
            "综上 $I=\\pi a^2+\\pi a^2=2\\pi a^2$。"
          ],
          "answer": "$2\\pi a^2$",
          "source": "chap8-1-2.pdf",
          "pages": "第 16 页"
        },
        {
          "id": "pe-8-1-11",
          "sectionId": "pk-8-1",
          "label": "例 11",
          "problem": "计算 $I=\\int_L y\\,ds$，其中 $L$ 是心脏线 $r=a(1+\\cos\\theta)$（$a>0$）的上半部分。",
          "solution": [
            "以 $\\theta$ 为参数，$L:\\begin{cases}x=r(\\theta)\\cos\\theta,\\\\ y=r(\\theta)\\sin\\theta,\\end{cases}$（$0\\le\\theta\\le\\pi$），其中 $r(\\theta)=a(1+\\cos\\theta)$。",
            "弧微分 $ds=\\sqrt{r^2(\\theta)+r'^2(\\theta)}\\,d\\theta=a\\sqrt{(1+\\cos\\theta)^2+\\sin^2\\theta}\\,d\\theta=2a\\cos\\dfrac{\\theta}{2}\\,d\\theta$。",
            "$I=\\int_L y\\,ds=\\int_0^\\pi a(1+\\cos\\theta)\\sin\\theta\\cdot 2a\\cos\\dfrac{\\theta}{2}\\,d\\theta=\\dfrac{16}{5}a^2$。"
          ],
          "answer": "$\\dfrac{16}{5}a^2$",
          "source": "chap8-1-2.pdf",
          "pages": "第 16–17 页"
        }
      ]
    },
    {
      "id": "pk-8-2",
      "chapterId": "pk-ch8",
      "number": "8.2",
      "title": "第二型曲线积分",
      "intro": "第二型曲线积分是向量场沿有向曲线的积分，由变力沿曲线做功问题引入：把有向曲线分成 $n$ 小段，作和 $\\sum\\boldsymbol{F}\\cdot\\overrightarrow{A_{i-1}A_i}=\\sum[P\\Delta x_i+Q\\Delta y_i]$，取极限得 $\\int_{\\widehat{AB}}P\\,dx+Q\\,dy$。它与曲线走向有关，反向则变号。计算时把曲线参数化，化成定积分，下限对应起点、上限对应终点而不论大小。本节最后利用切向量的方向余弦建立两类曲线积分之间的关系。",
      "sources": [
        "chap8-1-2.pdf"
      ],
      "cards": [
        {
          "id": "pc-8-2-01",
          "sectionId": "pk-8-2",
          "kind": "definition",
          "title": "定义 2.1：第二型曲线积分（向量场的曲线积分）",
          "brief": "设 $L$ 是从 $A$ 到 $B$ 的有向曲线，$\\boldsymbol{F}=P\\boldsymbol{i}+Q\\boldsymbol{j}$ 定义在 $L$ 上。用分点把 $L$ 分成 $n$ 小段，任取 $(\\xi_i,\\eta_i)$，若 $\\lim_{\\lambda\\to0}\\sum\\boldsymbol{F}(\\xi_i,\\eta_i)\\cdot\\overrightarrow{A_{i-1}A_i}$ 存在且与分割、取点无关，则称其为 $\\boldsymbol{F}$ 沿 $L$ 的第二型曲线积分，记作 $\\int_{\\widehat{AB}}P\\,dx+Q\\,dy$ 或 $\\int_{\\widehat{AB}}\\boldsymbol{F}\\cdot d\\boldsymbol{r}$。",
          "body": [
            "引入（变力沿曲线做功）：设平面力场 $\\boldsymbol{F}(x,y)=(P(x,y),Q(x,y))$，曲线 $\\widehat{AB}$ 用分点 $A=A_0,A_1,\\dots,A_n=B$ 分成 $n$ 小段。在小弧段上力变化不大，可近似看作常力 $\\boldsymbol{F}(\\xi_i,\\eta_i)$；运动路径可近似看作直线段 $A_{i-1}A_i$。故小弧段上做的功近似为 $\\Delta W_i\\approx\\boldsymbol{F}(\\xi_i,\\eta_i)\\cdot\\overrightarrow{A_{i-1}A_i}=P(\\xi_i,\\eta_i)\\Delta x_i+Q(\\xi_i,\\eta_i)\\Delta y_i$。",
            "令 $\\lambda=\\max\\{\\Delta s_i\\}$，总功 $W=\\lim_{\\lambda\\to0}\\sum[P(\\xi_i,\\eta_i)\\Delta x_i+Q(\\xi_i,\\eta_i)\\Delta y_i]$。这也是一类“和”的极限，与第一型曲线积分不同的是，这里的“微元”是 $\\Delta x_i$ 和 $\\Delta y_i$ 而不是弧长 $\\Delta s_i$。",
            "记号：位移微元 $d\\boldsymbol{r}=dx\\,\\boldsymbol{i}+dy\\,\\boldsymbol{j}$，功的微元 $dW=\\boldsymbol{F}\\cdot d\\boldsymbol{r}$，外力 $\\boldsymbol{F}$ 沿曲线 $L$ 所做的功为 $W=\\int_L\\boldsymbol{F}\\cdot d\\boldsymbol{r}$。",
            "方向不同则不认为是同一条有向曲线。"
          ],
          "formulas": [
            "\\int_{\\widehat{AB}}P(x,y)\\,dx+Q(x,y)\\,dy=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}\\left[P(\\xi_i,\\eta_i)\\Delta x_i+Q(\\xi_i,\\eta_i)\\Delta y_i\\right]",
            "\\int_{\\widehat{AB}}\\boldsymbol{F}(x,y)\\cdot d\\mathbf{r},\\qquad d\\mathbf{r}=dx\\,\\boldsymbol{i}+dy\\,\\boldsymbol{j}",
            "W=\\int_L\\boldsymbol{F}\\cdot d\\mathbf{r}"
          ],
          "source": "chap8-1-2.pdf",
          "pages": "第 17–19 页"
        },
        {
          "id": "pc-8-2-02",
          "sectionId": "pk-8-2",
          "kind": "theorem",
          "title": "第二型曲线积分的方向性与性质",
          "brief": "改变积分路径方向，积分值变号：$\\int_{\\widehat{BA}}\\boldsymbol{F}\\cdot d\\boldsymbol{r}=-\\int_{\\widehat{AB}}\\boldsymbol{F}\\cdot d\\boldsymbol{r}$。此外还有线性性和同一方向下积分曲线的可分割性。空间情形 $\\int_LP\\,dx+Q\\,dy+R\\,dz$ 类似定义。",
          "body": [
            "方向性：$\\overrightarrow{A_iA_{i-1}}=-\\overrightarrow{A_{i-1}A_i}$，故反向后的和式每项变号，极限变号。从物理意义看也很显然：重力场中从 $A$ 到 $B$ 下降时重力做正功，从 $B$ 到 $A$ 上升时重力做负功。粒子沿曲线 $L$ 运动再按相反方向回到起点，总功为零。",
            "注释 2.1：类似地可定义空间向量函数 $\\boldsymbol{F}(x,y,z)=(P,Q,R)$ 沿空间有向曲线的第二型曲线积分 $\\int_L\\boldsymbol{F}\\cdot d\\boldsymbol{r}=\\int_LP\\,dx+Q\\,dy+R\\,dz$。引入记号 $\\boldsymbol{F}(M)$ 与 $d\\boldsymbol{r}$ 后，平面和空间两种情形可以统一描述。",
            "以下性质设 $\\boldsymbol{F}(M)$ 与 $\\boldsymbol{G}(M)$ 沿曲线 $\\widehat{AB}$ 的第二型曲线积分存在。",
            "可分割性要求 $\\widehat{AC}$ 与 $\\widehat{CB}$ 的走向与 $\\widehat{AB}$ 一致。性质 (3) 是第二型曲线积分与第一型曲线积分的重要区别。"
          ],
          "formulas": [
            "\\int_{\\widehat{BA}}\\boldsymbol{F}\\cdot d\\boldsymbol{r}=-\\int_{\\widehat{AB}}\\boldsymbol{F}\\cdot d\\boldsymbol{r}",
            "\\int_{\\widehat{BA}}\\boldsymbol{F}\\cdot d\\boldsymbol{r}+\\int_{\\widehat{AB}}\\boldsymbol{F}\\cdot d\\boldsymbol{r}=0",
            "\\int_{\\widehat{AB}}[k_1\\boldsymbol{F}+k_2\\boldsymbol{G}]\\cdot d\\boldsymbol{r}=k_1\\int_{\\widehat{AB}}\\boldsymbol{F}\\cdot d\\boldsymbol{r}+k_2\\int_{\\widehat{AB}}\\boldsymbol{G}\\cdot d\\boldsymbol{r}",
            "\\int_{\\widehat{AB}}\\boldsymbol{F}\\cdot d\\boldsymbol{r}=\\int_{\\widehat{AC}}\\boldsymbol{F}\\cdot d\\boldsymbol{r}+\\int_{\\widehat{CB}}\\boldsymbol{F}\\cdot d\\boldsymbol{r}",
            "\\int_LP(x,y,z)\\,dx+Q(x,y,z)\\,dy+R(x,y,z)\\,dz"
          ],
          "source": "chap8-1-2.pdf",
          "pages": "第 19–20 页"
        },
        {
          "id": "pc-8-2-03",
          "sectionId": "pk-8-2",
          "kind": "theorem",
          "title": "定理 2.1、2.2：第二型曲线积分的转换公式（平面版）",
          "brief": "设 $L:x=\\varphi(t),y=\\psi(t)$（$\\alpha\\le t\\le\\beta$），$A=(\\varphi(\\alpha),\\psi(\\alpha))$，$B=(\\varphi(\\beta),\\psi(\\beta))$，则 $\\int_{\\widehat{AB}}P\\,dx+Q\\,dy=\\int_\\alpha^\\beta[P(\\varphi,\\psi)\\varphi'+Q(\\varphi,\\psi)\\psi']\\,dt$。化为定积分时下限必须对应起点，上限必须对应终点。",
          "body": [
            "与第一型曲线积分类似，计算归结为定积分，只是现在需要注意曲线的走向。",
            "证明思路：先证 $\\int_{\\widehat{AB}}P\\,dx=\\int_\\alpha^\\beta P(\\varphi(t),\\psi(t))\\varphi'(t)\\,dt$。对应参数分点 $\\alpha=t_0<t_1<\\dots<t_n=\\beta$，由拉格朗日中值定理 $\\Delta x_i=\\varphi'(\\tau_i)\\Delta t_i$，取 $\\xi_i=\\varphi(\\tau_i)$，$\\eta_i=\\psi(\\tau_i)$，则和式 $\\sum P(\\xi_i,\\eta_i)\\Delta x_i=\\sum P(\\varphi(\\tau_i),\\psi(\\tau_i))\\varphi'(\\tau_i)\\Delta t_i$，令 $\\lambda\\to0$（等价于 $\\max\\Delta t_i\\to0$），由连续性取极限即得。同理可证 $Q\\,dy$ 的部分，相加即得。",
            "注意：第二型曲线积分与曲线方向有关，化成定积分时下限必须对应起点、上限必须对应终点，而不论它们数值的大小如何。",
            "定理 2.2（函数图像）：若 $L:y=g(x)$（$x$ 从 $a$ 变到 $b$）或 $x=h(y)$（$y$ 从 $c$ 变到 $d$），可直接代入相应的转换公式，$a$、$c$ 对应起点，$b$、$d$ 对应终点。",
            "空间曲线 $x=\\varphi(t),y=\\psi(t),z=\\chi(t)$ 的计算完全类似。"
          ],
          "formulas": [
            "\\int_{\\widehat{AB}}P\\,dx+Q\\,dy=\\int_\\alpha^\\beta\\left[P(\\varphi(t),\\psi(t))\\varphi'(t)+Q(\\varphi(t),\\psi(t))\\psi'(t)\\right]dt",
            "\\int_{\\widehat{AB}}P\\,dx+Q\\,dy=\\int_a^b\\left[P(x,g(x))+Q(x,g(x))g'(x)\\right]dx",
            "\\int_{\\widehat{AB}}P\\,dx+Q\\,dy=\\int_c^d\\left[P(h(y),y)h'(y)+Q(h(y),y)\\right]dy",
            "\\int_{\\widehat{AB}}P\\,dx+Q\\,dy+R\\,dz=\\int_\\alpha^\\beta\\left[P\\varphi'+Q\\psi'+R\\chi'\\right]dt"
          ],
          "exampleIds": [
            "pe-8-2-01",
            "pe-8-2-02"
          ],
          "source": "chap8-1-2.pdf",
          "pages": "第 20–22 页"
        },
        {
          "id": "pc-8-2-04",
          "sectionId": "pk-8-2",
          "kind": "theorem",
          "title": "定理 2.3：第二型曲线积分的转换公式（向量形式，通用版）",
          "brief": "设曲线 $\\boldsymbol{r}(t)=x(t)\\boldsymbol{i}+y(t)\\boldsymbol{j}+z(t)\\boldsymbol{k}$，切向量 $\\boldsymbol{r}'(t)$，向量场 $\\boldsymbol{F}=(P,Q,R)$，则 $\\int_{\\widehat{AB}}\\boldsymbol{F}\\cdot d\\boldsymbol{r}=\\int_\\alpha^\\beta\\boldsymbol{F}(\\boldsymbol{r}(t))\\cdot\\boldsymbol{r}'(t)\\,dt$；第一型则可写成 $\\int_Lf\\,ds=\\int_\\alpha^\\beta f(\\boldsymbol{r}(t))|\\boldsymbol{r}'(t)|\\,dt$。",
          "body": [
            "起点 $A$ 对应参数 $\\alpha$，终点 $B$ 对应参数 $\\beta$。改用向量语言可以把平面与空间的情形统一描述。",
            "两者的区别只在点积的后一个因子：第二型用 $\\boldsymbol{r}'(t)$（有方向），第一型用 $|\\boldsymbol{r}'(t)|$（弧长）。",
            "一般地，第二型曲线积分的值不仅取决于起点和终点，还与路径有关（见例 1）。但也有一些积分与路径无关（见例 3），这将在格林公式一节中研究。",
            "平面闭曲线上的积分通常规定逆时针方向为闭曲线的正向，记为 $\\oint_C$。"
          ],
          "formulas": [
            "\\int_{\\widehat{AB}}\\boldsymbol{F}\\cdot d\\boldsymbol{r}=\\int_\\alpha^\\beta\\boldsymbol{F}(\\boldsymbol{r}(t))\\cdot\\boldsymbol{r}'(t)\\,dt",
            "\\int_Lf(x,y,z)\\,ds=\\int_\\alpha^\\beta f(\\boldsymbol{r}(t))\\,|\\boldsymbol{r}'(t)|\\,dt"
          ],
          "exampleIds": [
            "pe-8-2-03",
            "pe-8-2-04",
            "pe-8-2-05",
            "pe-8-2-06"
          ],
          "source": "chap8-1-2.pdf",
          "pages": "第 23–28 页"
        },
        {
          "id": "pc-8-2-05",
          "sectionId": "pk-8-2",
          "kind": "method",
          "title": "积分曲线是平行于坐标轴的直线段时的化简",
          "brief": "平行于 $x$ 轴的线段 $y=y_0$ 上 $dy=0$，$\\int_{\\widehat{AB}}P\\,dx+Q\\,dy=\\int_a^bP(x,y_0)\\,dx$；平行于 $y$ 轴的线段 $x=x_0$ 上 $dx=0$，积分 $=\\int_c^dQ(x_0,y)\\,dy$。",
          "body": [
            "沿平行于 $x$ 轴的直线段，纵坐标不变，$dy=0$，只剩 $P\\,dx$ 一项，化为对 $x$ 的定积分。",
            "沿平行于 $y$ 轴的直线段，横坐标不变，$dx=0$，只剩 $Q\\,dy$ 一项，化为对 $y$ 的定积分。",
            "注意定积分的下限对应起点，上限对应终点。折线路径可按可分割性逐段计算再相加。"
          ],
          "formulas": [
            "\\int_{\\widehat{AB}}P(x,y)\\,dx+Q(x,y)\\,dy=\\int_a^bP(x,y_0)\\,dx\\quad(y\\equiv y_0)",
            "\\int_{\\widehat{AB}}P(x,y)\\,dx+Q(x,y)\\,dy=\\int_c^dQ(x_0,y)\\,dy\\quad(x\\equiv x_0)"
          ],
          "exampleIds": [
            "pe-8-2-02"
          ],
          "source": "chap8-1-2.pdf",
          "pages": "第 25 页"
        },
        {
          "id": "pc-8-2-06",
          "sectionId": "pk-8-2",
          "kind": "formula",
          "title": "第一型与第二型曲线积分的关系",
          "brief": "设有向曲线的单位切向量（方向余弦）为 $(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)=\\dfrac{\\boldsymbol{r}'(t)}{|\\boldsymbol{r}'(t)|}$，则 $\\int_{\\widehat{AB}}P\\,dx+Q\\,dy+R\\,dz=\\int_{\\widehat{AB}}(P\\cos\\alpha+Q\\cos\\beta+R\\cos\\gamma)\\,ds$。",
          "body": [
            "第一型曲线积分是数量场（数量函数）的积分，第二型曲线积分是向量场（向量函数）的积分。",
            "积分对象不同：第一型 $\\int_Cf(x,y)\\,ds$ 中 $f$ 是数量函数，$ds$ 是弧长微元，无方向性；第二型 $\\int_C\\mathbf{F}\\cdot d\\mathbf{r}$ 的被积表达式是向量场与位移向量的点积。",
            "积分微元不同：第一型的 $ds=\\sqrt{x'^2+y'^2}\\,dt$ 只反映长度；第二型的 $dx,dy$ 构成位移向量 $d\\mathbf{r}=(dx,dy)$，既有大小又有方向，反向则积分值变号。",
            "几何、物理意义：第一型用于沿曲线分布、与方向无关的量（质量、长度、温度等）；第二型用于力场做功等与方向有关的物理量。",
            "转化：由 $d\\boldsymbol{r}=\\boldsymbol{r}'(t)\\,dt$，$ds=|d\\boldsymbol{r}|=|\\boldsymbol{r}'(t)|\\,dt$，故 $dx=\\cos\\alpha\\,ds$，$dy=\\cos\\beta\\,ds$，$dz=\\cos\\gamma\\,ds$，代入即得两类曲线积分的关系式。方向余弦须与积分方向一致。"
          ],
          "formulas": [
            "d\\boldsymbol{r}=\\boldsymbol{r}'(t)\\,dt,\\qquad ds=|d\\boldsymbol{r}|=\\sqrt{[x'(t)]^2+[y'(t)]^2+[z'(t)]^2}\\,dt",
            "(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)=\\frac{\\boldsymbol{r}'(t)}{|\\boldsymbol{r}'(t)|}",
            "\\int_{\\widehat{AB}}P\\,dx+Q\\,dy+R\\,dz=\\int_{\\widehat{AB}}(P\\cos\\alpha+Q\\cos\\beta+R\\cos\\gamma)\\,ds"
          ],
          "exampleIds": [
            "pe-8-2-07"
          ],
          "source": "chap8-1-2.pdf",
          "pages": "第 28–31 页"
        }
      ],
      "examples": [
        {
          "id": "pe-8-2-01",
          "sectionId": "pk-8-2",
          "label": "例 1",
          "problem": "计算曲线积分 $\\displaystyle\\int_L(x^2+y^2)\\,dx+(x^2-y^2)\\,dy$，其中 $L$ 分别为：（1）折线 $OAB$；（2）直线段 $OB$；（3）半圆弧 $\\widehat{OAB}$。起点为 $O$，终点为 $B$，$A=(1,1)$，$B=(2,0)$。",
          "solution": [
            "（1）折线 $OAB$：$OA:\\ y=x$（$0\\le x\\le1$）；$AB:\\ y=2-x$（$1\\le x\\le2$）。于是",
            "$\\displaystyle\\int_{OAB}=\\int_0^1\\left[(x^2+x^2)+(x^2-x^2)\\cdot1\\right]dx+\\int_1^2\\left[(x^2+(2-x)^2)+(x^2-(2-x)^2)(-1)\\right]dx=\\dfrac43$。",
            "（2）直线段 $OB$：$y=0$（$0\\le x\\le2$），$dy=0$。于是 $\\displaystyle\\int_{OB}=\\int_0^2x^2\\,dx=\\dfrac83$。",
            "（3）半圆弧 $\\widehat{OAB}$：用极坐标 $r(\\theta)=2\\cos\\theta$（$0\\le\\theta\\le\\dfrac{\\pi}{2}$），用倍角公式得参数方程 $x=2\\cos^2\\theta=1+\\cos2\\theta$，$y=2\\cos\\theta\\sin\\theta=\\sin2\\theta$，其中 $O$ 对应 $\\theta=\\dfrac{\\pi}{2}$，$B$ 对应 $\\theta=0$。于是",
            "$\\displaystyle\\int_{\\widehat{OAB}}=\\int_{\\pi/2}^{0}\\left[4\\cos^2\\theta\\cdot(-2\\sin2\\theta)+4\\cos^2\\theta\\cos2\\theta\\cdot(2\\cos2\\theta)\\right]d\\theta=4-\\pi$。",
            "虽然三条路径的起点和终点都相同，但积分值不同。一般地，第二型曲线积分的值不仅取决于起点和终点，还与路径有关。"
          ],
          "answer": "（1）$\\dfrac43$；（2）$\\dfrac83$；（3）$4-\\pi$",
          "source": "chap8-1-2.pdf",
          "pages": "第 23–25 页"
        },
        {
          "id": "pe-8-2-02",
          "sectionId": "pk-8-2",
          "label": "例 2",
          "problem": "当积分曲线是平行于坐标轴的直线段时，化简第二型曲线积分 $\\int_{\\widehat{AB}}P(x,y)\\,dx+Q(x,y)\\,dy$。",
          "solution": [
            "（1）若直线段平行于 $x$ 轴：$y=y_0$，则 $dy=0$，$\\displaystyle\\int_{\\widehat{AB}}P\\,dx+Q\\,dy=\\int_a^bP(x,y_0)\\,dx$。",
            "（2）若直线段平行于 $y$ 轴：$x=x_0$，则 $dx=0$，$\\displaystyle\\int_{\\widehat{AB}}P\\,dx+Q\\,dy=\\int_c^dQ(x_0,y)\\,dy$。"
          ],
          "answer": "只剩 $P\\,dx$ 或 $Q\\,dy$ 一项，化为普通定积分",
          "source": "chap8-1-2.pdf",
          "pages": "第 25 页"
        },
        {
          "id": "pe-8-2-03",
          "sectionId": "pk-8-2",
          "label": "例 3",
          "problem": "计算 $\\displaystyle\\int_L(x+y^3)\\,dx+3xy^2\\,dy$，其中 $L$ 分别为：（1）折线 $AOB$；（2）折线 $ACB$；（3）圆弧 $\\widehat{AB}$（以原点为圆心的单位圆的一段），其中 $A=(0,1)$，$B=(1,0)$，$C=(1,1)$。",
          "solution": [
            "（1）折线 $AOB$：$AO:\\ x=0$（$y$ 从 1 到 0）；$OB:\\ y=0$（$x$ 从 0 到 1）。在 $AO$ 上 $dx=0$ 且 $x=0$，积分为 $0$；在 $OB$ 上 $\\displaystyle\\int_{OB}=\\int_0^1x\\,dx=\\dfrac12$。故 $\\displaystyle\\int_{AOB}=\\dfrac12$。",
            "（2）折线 $ACB$：$AC:\\ y=1$（$x$ 从 0 到 1）；$CB:\\ x=1$（$y$ 从 1 到 0）。$\\displaystyle\\int_{AC}=\\int_0^1(x+1)\\,dx=\\dfrac32$，$\\displaystyle\\int_{CB}=\\int_1^03y^2\\,dy=-1$，故 $\\displaystyle\\int_{ACB}=\\dfrac32-1=\\dfrac12$。",
            "（3）圆弧 $\\widehat{AB}$：取参数方程 $x=\\cos t$，$y=\\sin t$，$A(0,1)$ 对应 $t=\\dfrac{\\pi}{2}$，$B(1,0)$ 对应 $t=0$。于是",
            "$\\displaystyle\\int_{\\widehat{AB}}=\\int_{\\pi/2}^{0}\\left[(\\cos t+\\sin^3t)(-\\sin t)+3\\cos t\\sin^2t\\cdot\\cos t\\right]dt=\\int_{\\pi/2}^{0}\\left[-\\sin t\\cos t+3\\cos^2t\\sin^2t-\\sin^4t\\right]dt=\\dfrac12$。",
            "对于这个例题，无论沿哪条路径从 $A$ 到 $B$，积分值都相同（都是 $\\dfrac12$）。有些第二型曲线积分的值只与起点和终点有关，而与路径无关。"
          ],
          "answer": "三条路径均为 $\\dfrac12$",
          "editorNote": "讲义例 2.1 与例 2.3 对照：前者积分值随路径变化，后者沿三条路径的积分值相同，为下一节“与路径无关的条件”埋下伏笔。",
          "source": "chap8-1-2.pdf",
          "pages": "第 25–27 页"
        },
        {
          "id": "pe-8-2-04",
          "sectionId": "pk-8-2",
          "label": "例 4",
          "problem": "计算 $I=\\displaystyle\\oint_C\\frac{-(x+y)\\,dx+(x-y)\\,dy}{x^2+y^2}$，其中 $C$ 为圆周 $x^2+y^2=a^2$，沿逆时针方向。",
          "solution": [
            "取参数方程 $x=a\\cos t$，$y=a\\sin t$（$0\\le t\\le2\\pi$），则 $dx=-a\\sin t\\,dt$，$dy=a\\cos t\\,dt$。",
            "$I=\\displaystyle\\int_0^{2\\pi}\\frac{a^2\\left[(\\cos t+\\sin t)\\sin t+(\\cos t-\\sin t)\\cos t\\right]}{a^2}\\,dt=\\int_0^{2\\pi}dt=2\\pi$。",
            "结论与起点位置的选取无关。"
          ],
          "answer": "$2\\pi$",
          "source": "chap8-1-2.pdf",
          "pages": "第 27 页"
        },
        {
          "id": "pe-8-2-05",
          "sectionId": "pk-8-2",
          "label": "例 5",
          "problem": "求空间第二型曲线积分 $I=\\displaystyle\\int_Ly\\,dx+x\\,dy+(x+y+z)\\,dz$，其中 $L$ 为从点 $A(2,3,4)$ 到点 $B(3,5,7)$ 的直线段。",
          "solution": [
            "$\\overrightarrow{AB}=(1,2,3)$，直线段的参数方程为 $x=2+t$，$y=3+2t$，$z=4+3t$（$0\\le t\\le1$）。",
            "$I=\\displaystyle\\int_0^1\\left[(3+2t)+(2+t)\\cdot2+(2+t+3+2t+4+3t)\\cdot3\\right]dt=\\int_0^1(34+22t)\\,dt=45$。"
          ],
          "answer": "$45$",
          "source": "chap8-1-2.pdf",
          "pages": "第 27 页"
        },
        {
          "id": "pe-8-2-06",
          "sectionId": "pk-8-2",
          "label": "例 6",
          "problem": "求空间第二型曲线积分 $I=\\displaystyle\\oint_Lxy\\,dx+yz\\,dy+zx\\,dz$，其中 $L$ 为椭圆 $\\begin{cases}x^2+y^2=1,\\\\ x+y+z=1,\\end{cases}$ 积分方向为 $t=0\\to\\dfrac{\\pi}{2}\\to\\pi\\to\\dfrac{3\\pi}{2}$ 递增的方向。",
          "solution": [
            "参数方程为 $x=\\cos t$，$y=\\sin t$，$z=1-\\cos t-\\sin t$（$0\\le t<2\\pi$），",
            "$dx=-\\sin t\\,dt$，$dy=\\cos t\\,dt$，$dz=(\\sin t-\\cos t)\\,dt$。",
            "$I=\\displaystyle\\int_0^{2\\pi}\\left[\\cos t\\sin t(-\\sin t)+\\sin t(1-\\cos t-\\sin t)\\cos t+(1-\\cos t-\\sin t)\\cos t(\\sin t-\\cos t)\\right]dt=-\\pi$。",
            "这里用到 $\\displaystyle\\int_0^{2\\pi}\\cos t\\sin^2t\\,dt=0$。"
          ],
          "answer": "$-\\pi$",
          "source": "chap8-1-2.pdf",
          "pages": "第 28 页"
        },
        {
          "id": "pe-8-2-07",
          "sectionId": "pk-8-2",
          "label": "例 7",
          "problem": "把第二型曲线积分 $I=\\displaystyle\\int_Ly\\,dx+x\\,dy+xyz\\,dz$ 化为第一型曲线积分，其中 $L$ 由 $x=2t$，$y=t^2$，$z=t-1$ 给出，从点 $A(0,0,-1)$ 到点 $B(2,1,0)$。",
          "solution": [
            "$d\\boldsymbol{r}=(x'(t),y'(t),z'(t))\\,dt=(2,2t,1)\\,dt$，$|d\\boldsymbol{r}|=\\sqrt{5+4t^2}\\,dt$。",
            "因为 $L$ 的方向对应参数从 $t=0$ 增加到 $t=1$，所以方向余弦为",
            "$(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)=\\dfrac{d\\boldsymbol{r}}{|d\\boldsymbol{r}|}=\\left(\\dfrac{2}{\\sqrt{5+4t^2}},\\dfrac{2t}{\\sqrt{5+4t^2}},\\dfrac{1}{\\sqrt{5+4t^2}}\\right)$，与积分方向一致。利用 $x=2t$，$y=t^2$（$4t^2=4y$，$2t=x$）得 $(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)=\\left(\\dfrac{2}{\\sqrt{5+4y}},\\dfrac{x}{\\sqrt{5+4y}},\\dfrac{1}{\\sqrt{5+4y}}\\right)$。",
            "进而 $I=\\displaystyle\\int_L\\left(y\\cdot\\dfrac{2}{\\sqrt{5+4y}}+x\\cdot\\dfrac{x}{\\sqrt{5+4y}}+xyz\\cdot\\dfrac{1}{\\sqrt{5+4y}}\\right)ds$。"
          ],
          "answer": "$I=\\displaystyle\\int_L\\frac{2y+x^2+xyz}{\\sqrt{5+4y}}\\,ds$",
          "source": "chap8-1-2.pdf",
          "pages": "第 30–31 页"
        }
      ]
    },
    {
      "id": "pk-8-3",
      "chapterId": "pk-ch8",
      "number": "8.3",
      "title": "格林公式及其应用",
      "intro": "格林公式 $\\oint_{L^+}P\\,dx+Q\\,dy=\\iint_D\\left(\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}\\right)dxdy$ 揭示了平面区域上二重积分与其正向边界上第二型曲线积分的联系，是一元微积分基本定理在平面上的推广。本节先介绍简单闭曲线、单连通与多连通区域以及边界正向的规定，再证明格林公式并给出正用（曲线积分化二重积分，必要时添辅助线）、反用（用曲线积分求面积、化二重积分为曲线积分）两类应用，强调使用前必须严格验证条件；最后在单连通区域上建立曲线积分与路径无关的四个等价条件，并给出求原函数的几种方法。",
      "sources": [
        "chap8-3.pdf"
      ],
      "cards": [
        {
          "id": "pc-8-3-01",
          "sectionId": "pk-8-3",
          "kind": "definition",
          "title": "简单闭曲线、若尔当曲线定理、单连通与多连通区域",
          "brief": "除端点外不与自身相交的连续闭曲线称为简单闭曲线（若尔当曲线），它把平面分成一个有界与一个无界的连通开集。区域内任何一条简单闭曲线的内部都包含于该区域，则称为单连通区域；否则称为多连通区域。",
          "body": [
            "本章讨论的问题：在什么条件下，第二型曲线积分 $\\int_{\\widehat{AB}}P\\,dx+Q\\,dy$ 只与起点 $A$ 和终点 $B$ 有关，而与连接 $A$、$B$ 的路径无关？为此先介绍几个关于区域的概念。",
            "定义 1.1（简单闭曲线）：设 $\\varphi:[\\alpha,\\beta]\\to\\mathbb{R}^2$ 为连续映射，满足 $\\varphi(\\alpha)=\\varphi(\\beta)$，且除端点外曲线不与自身相交，则称 $\\varphi$ 的像为一条简单闭曲线，也称若尔当曲线（以法国数学家若尔当命名）。",
            "定理 1.1（若尔当曲线定理）：一条简单闭曲线把平面分成两个连通的开集：一个有界，一个无界。此定理直观上很明显，但严格证明并不简单，我们不加证明地接受这一事实。",
            "定义 1.2（单/多连通区域）：若区域 $D$ 内任何一条简单闭曲线的内部都包含于 $D$，则称 $D$ 为单连通区域，例如圆、正方形、上半平面 $H=\\{(x,y)\\mid y>0\\}$ 等；不是单连通的区域称为多连通区域，例如“挖去”两个洞的区域。内部含一个“点洞”的区域不是凸集，但是单连通。",
            "注意：本讲义所说的区域都是有界区域，简单闭曲线都是指逐段光滑的曲线。"
          ],
          "source": "chap8-3.pdf",
          "pages": "第 3–4 页"
        },
        {
          "id": "pc-8-3-02",
          "sectionId": "pk-8-3",
          "kind": "definition",
          "title": "定义 1.3：区域边界曲线的正向",
          "brief": "当观察者沿 $L^+$ 前进时，区域 $D$ 始终位于其左侧，这样规定的方向称为边界 $L$ 的正向：外边界取逆时针，内边界（洞的边界）取顺时针。",
          "body": [
            "设 $D$ 为平面区域，$L$ 为其边界曲线。规定 $L$ 的正向 $L^+$ 为：当观察者沿 $L^+$ 前进时，区域 $D$ 始终位于其左侧。",
            "对于外边界，正向即逆时针方向；对于内边界（洞的边界），正向即顺时针方向。",
            "对于多连通区域，$L$ 由若干条闭曲线组成，$L^+$ 表示每条闭曲线都取正向。"
          ],
          "source": "chap8-3.pdf",
          "pages": "第 4 页"
        },
        {
          "id": "pc-8-3-03",
          "sectionId": "pk-8-3",
          "kind": "theorem",
          "title": "定理 1.2：格林公式",
          "brief": "设 $P$、$Q$ 在有界闭区域 $D$ 上有一阶连续偏导数，$L$ 为 $D$ 的逐段光滑边界，则 $\\oint_{L^+}P\\,dx+Q\\,dy=\\iint_D\\left(\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}\\right)dxdy$，$L^+$ 为边界正向。$D$ 可以是单连通也可以是多连通区域。",
          "body": [
            "格林公式揭示了平面区域上的二重积分与其边界上的第二型曲线积分之间的关系，它是一元微积分基本定理（牛顿-莱布尼茨公式）在平面上的推广。",
            "回顾：$C^1(D)$ 表示在 $D$ 上有一阶连续偏导数的函数类。对二元函数，有一阶连续偏导数 $\\Rightarrow$ 可微 $\\Rightarrow$ 连续。",
            "证明思路：先证 $\\displaystyle\\oint_{L^+}P\\,dx=-\\iint_D\\frac{\\partial P}{\\partial y}\\,dxdy$。情形 1：$D$ 由 $y=y_1(x)$、$y=y_2(x)$（$y_1\\le y_2$，$a\\le x\\le b$）及直线 $x=a$、$x=b$ 围成，此时 $\\oint_{L^+}P\\,dx=-\\int_a^b[P(x,y_2(x))-P(x,y_1(x))]\\,dx$，而右边 $-\\int_a^b\\left[\\int_{y_1(x)}^{y_2(x)}\\frac{\\partial P}{\\partial y}\\,dy\\right]dx$ 与之相等。",
            "情形 2：单连通但边界与平行于坐标轴的直线交点多于两个时，作若干条辅助线把 $D$ 分成有限个满足情形 1 的小区域；在辅助线上相邻两个小区域的边界曲线积分方向相反、相互抵消。情形 3、4：多连通区域同样可用辅助线处理。",
            "完全类似地，用曲线 $x=x_1(y)$、$x=x_2(y)$（$c\\le y\\le d$）把区域分成平行于 $x$ 轴的条状小区域，证明 $\\displaystyle\\oint_{L^+}Q\\,dy=\\iint_D\\frac{\\partial Q}{\\partial x}\\,dxdy$。两式相加即得格林公式。",
            "注意：如果把 $P$ 换成 $Q$、$x$ 换成 $y$，由 (1) 式形式上会得到 $\\oint_{L^+}Q\\,dy=-\\iint_D\\frac{\\partial Q}{\\partial x}\\,dxdy$，但正确结果右边没有负号。原因在于边界的定向（上边界的投影区间随 $y$ 变大而 $x$ 变小），请根据边界的定向自己验证。"
          ],
          "formulas": [
            "\\oint_{L^+}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)\\mathrm{d}x\\,\\mathrm{d}y",
            "\\oint_{L^+}P\\,\\mathrm{d}x=-\\iint_D\\frac{\\partial P}{\\partial y}\\,\\mathrm{d}x\\,\\mathrm{d}y,\\qquad\\oint_{L^+}Q\\,\\mathrm{d}y=\\iint_D\\frac{\\partial Q}{\\partial x}\\,\\mathrm{d}x\\,\\mathrm{d}y"
          ],
          "source": "chap8-3.pdf",
          "pages": "第 5–8 页"
        },
        {
          "id": "pc-8-3-04",
          "sectionId": "pk-8-3",
          "kind": "method",
          "title": "格林公式的正用：第二型曲线积分化为二重积分",
          "brief": "当 $L$ 是简单闭曲线时，直接用格林公式把曲线积分化为 $D$ 上的二重积分；若积分曲线不封闭，添加使曲线积分容易计算的辅助线（最好是平行于坐标轴的折线段）使之封闭，再用格林公式，注意闭曲线的方向。",
          "body": [
            "闭曲线情形：令 $P$、$Q$ 为被积表达式中的系数函数，计算 $\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}$，在 $L$ 所围区域 $D$ 上作二重积分即可。若被积表达式满足 $\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}=1$，积分恰好等于区域面积。",
            "非封闭曲线情形：一般的第二型曲线积分的积分曲线并不封闭，此时可添加辅助线使曲线封闭，再利用格林公式计算。辅助线的选取要使曲线积分容易计算，故最好是和坐标轴平行的折线段。",
            "方向：若添加辅助线后所得闭曲线为顺时针方向，则格林公式右边要添负号；最后减去辅助线上的积分（辅助线方向与闭曲线方向一致）。"
          ],
          "formulas": [
            "\\oint_{L^+}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)\\mathrm{d}x\\,\\mathrm{d}y",
            "\\int_L+\\int_{\\text{辅助线}}=\\pm\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)\\mathrm{d}x\\,\\mathrm{d}y"
          ],
          "exampleIds": [
            "pe-8-3-01",
            "pe-8-3-02"
          ],
          "source": "chap8-3.pdf",
          "pages": "第 7–10 页"
        },
        {
          "id": "pc-8-3-05",
          "sectionId": "pk-8-3",
          "kind": "method",
          "title": "格林公式的反用：面积公式与二重积分化为曲线积分",
          "brief": "取 $P$、$Q$ 使 $\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}=1$，则 $\\oint_{L^+}P\\,dx+Q\\,dy$ 等于 $D$ 的面积，例如 $\\dfrac12\\oint_{L^+}x\\,dy-y\\,dx$。一般地要计算 $\\iint_Df\\,dxdy$，只需找 $P$、$Q$ 使 $\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}=f$。",
          "body": [
            "面积公式：既然二重积分可以求面积，反过来也可以把求面积的问题转化为边界上的第二型曲线积分。若 $\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}=1$，则 $\\oint_{L^+}P\\,dx+Q\\,dy=\\iint_Ddxdy=$ 区域 $D$ 的面积。特别取 $P=-\\dfrac12y$，$Q=\\dfrac12x$，得 $\\dfrac12\\oint_{L^+}x\\,dy-y\\,dx=$ 面积。",
            "$P$、$Q$ 的取法并不唯一，例如取 $P=y$，$Q=2x$ 也可。只要取形式简单且有一阶连续偏导数的 $P$、$Q$ 满足 $\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}=1$，理论上就能求出任何由参数曲线围成的平面图形的面积；对不规则图形求面积时，只需找出其边界曲线的参数方程即可。",
            "一般地，要把二重积分 $\\iint_Df(x,y)\\,dxdy$ 化为曲线积分，只需找 $P$、$Q$ 使 $\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}=f(x,y)$。方法一：取 $P=0$，$Q(x,y)=\\int_a^xf(s,y)\\,ds$；方法二：取 $Q=0$，$P(x,y)=-\\int_c^yf(x,t)\\,dt$。",
            "结论 1.1：对任意函数 $f(x,y)$，按上述方法一或方法二构造 $P$、$Q$，则由格林公式 $\\iint_Df(x,y)\\,dxdy=\\oint_{L^+}P\\,dx+Q\\,dy$。其核心是选择一个“势函数”，使被积函数成为某个偏导数组合的一部分，借助格林公式实现从区域积分到边界积分的转换。"
          ],
          "formulas": [
            "\\frac{1}{2}\\oint_{L^+}x\\,\\mathrm{d}y-y\\,\\mathrm{d}x=S_D",
            "\\oint_{L^+}y\\,\\mathrm{d}x+2x\\,\\mathrm{d}y=S_D",
            "\\iint_Df(x,y)\\,\\mathrm{d}x\\,\\mathrm{d}y=\\oint_{L^+}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y,\\qquad\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}=f",
            "P(x,y)=0,\\ Q(x,y)=\\int_a^xf(s,y)\\,\\mathrm{d}s\\quad\\text{或}\\quad Q(x,y)=0,\\ P(x,y)=-\\int_c^yf(x,t)\\,\\mathrm{d}t"
          ],
          "exampleIds": [
            "pe-8-3-03",
            "pe-8-3-04"
          ],
          "source": "chap8-3.pdf",
          "pages": "第 10–13 页"
        },
        {
          "id": "pc-8-3-06",
          "sectionId": "pk-8-3",
          "kind": "method",
          "title": "超重要例题：使用格林公式必须严格验证条件（挖洞法）",
          "brief": "对 $\\oint_{L^+}\\dfrac{-(x+y)\\,dx+(x-y)\\,dy}{x^2+y^2}$，$P$、$Q$ 仅在原点无定义。若 $L$ 所围区域不含原点，则 $\\dfrac{\\partial Q}{\\partial x}=\\dfrac{\\partial P}{\\partial y}$，积分为 $0$；若包含原点，则不能直接用格林公式，须以原点为圆心挖去一个小圆，再在多连通区域上用格林公式，积分为 $2\\pi$。",
          "body": [
            "这是一个非常典型且重要的例题：使用格林公式必须严格验证条件，只要有一个点不满足条件，就不能直接使用格林公式。",
            "情形 1：若 $L$ 所围区域 $D$ 不含原点，则 $P$、$Q$ 在 $D$ 上有一阶连续偏导数，可以直接使用格林公式。直接计算可得 $\\dfrac{\\partial Q}{\\partial x}=\\dfrac{\\partial P}{\\partial y}$，于是积分为 $\\iint_D0\\,dxdy=0$。",
            "情形 2：若 $D$ 包含原点为内点，则不能在 $D$ 上直接使用格林公式。此时“挖掉”原点：以原点为圆心作一个充分小的圆 $C$，使 $C$ 完全落在 $L$ 的内部，记 $L$ 与 $C$ 之间的环形区域为 $D_1$，它是一个多连通区域，在 $D_1$ 上可以使用格林公式。",
            "设 $\\Gamma$ 为小圆（取逆时针方向），则 $D_1$ 的边界正向为 $(L+\\Gamma)^+=L^++\\Gamma^-$。牢记：格林公式只要满足条件，也可以用在多连通区域上！在 $D_1$ 上由格林公式得 $\\oint_{L^+}+\\oint_{\\Gamma^-}=0$，即 $\\oint_{L^+}=\\oint_{\\Gamma^+}$：沿 $L$ 的积分等于沿小圆的积分。",
            "仅在原点处无定义的向量场非常重要，以后会反复出现。"
          ],
          "exampleIds": [
            "pe-8-3-05"
          ],
          "source": "chap8-3.pdf",
          "pages": "第 14–15 页"
        },
        {
          "id": "pc-8-3-07",
          "sectionId": "pk-8-3",
          "kind": "formula",
          "title": "格林公式的物理应用：外法向方向导数积分与通量、散度",
          "brief": "若 $L^+$ 的单位切向量为 $(\\cos\\alpha,\\cos\\beta)$，则外法线单位向量为 $\\boldsymbol{n}_0=(\\cos\\beta,-\\cos\\alpha)$，从而 $\\oint_{L^+}\\dfrac{\\partial u}{\\partial n}\\,ds=\\iint_D\\Delta u\\,d\\sigma$；稳定流体通过闭曲线 $L$ 的通量 $\\oint_{L^+}\\boldsymbol{v}\\cdot\\boldsymbol{n}\\,ds=\\iint_D\\left(\\dfrac{\\partial P}{\\partial x}+\\dfrac{\\partial Q}{\\partial y}\\right)d\\sigma$。",
          "body": [
            "外法向向量的确定：设 $\\boldsymbol{n}_0=(a,b)$，由 $\\boldsymbol{n}_0\\perp\\boldsymbol{t}_0$ 且 $\\boldsymbol{n}_0\\times\\boldsymbol{t}_0=\\boldsymbol{k}$，得 $a\\cos\\beta-b\\cos\\alpha=1$ 与 $a\\cos\\alpha+b\\cos\\beta=0$，联立解得 $a=\\cos\\beta$，$b=-\\cos\\alpha$，即 $\\boldsymbol{n}_0=(\\cos\\beta,-\\cos\\alpha)$。",
            "于是 $\\dfrac{\\partial u}{\\partial n}=\\dfrac{\\partial u}{\\partial x}\\cos\\beta-\\dfrac{\\partial u}{\\partial y}\\cos\\alpha$，沿 $L^+$ 的第一型曲线积分可化为 $\\oint_{L^+}\\dfrac{\\partial u}{\\partial x}\\,dy-\\dfrac{\\partial u}{\\partial y}\\,dx$，再用格林公式即得 $\\iint_D\\Delta u\\,d\\sigma$，其中 $\\Delta u=\\dfrac{\\partial^2u}{\\partial x^2}+\\dfrac{\\partial^2u}{\\partial y^2}$。",
            "通量（流量）$\\Phi=\\oint_{L^+}\\boldsymbol{v}\\cdot\\boldsymbol{n}\\,ds=\\oint_{L^+}(P\\cos\\beta-Q\\cos\\alpha)\\,ds=\\oint_{L^+}P\\,dy-Q\\,dx$，由格林公式等于 $\\iint_D\\left(\\dfrac{\\partial P}{\\partial x}+\\dfrac{\\partial Q}{\\partial y}\\right)d\\sigma$。",
            "函数 $\\dfrac{\\partial P}{\\partial x}+\\dfrac{\\partial Q}{\\partial y}$ 称为平面向量场 $\\boldsymbol{v}=(P,Q)$ 的散度。物理意义：稳定流体通过闭曲线的通量等于其散度在闭曲线所围区域上的二重积分。（讲义标注：物理例题可跳过。）"
          ],
          "formulas": [
            "\\boldsymbol{n}_0=(\\cos\\beta,-\\cos\\alpha)",
            "\\oint_{L^+}\\frac{\\partial u}{\\partial n}\\,\\mathrm{d}s=\\oint_{L^+}\\frac{\\partial u}{\\partial x}\\,\\mathrm{d}y-\\frac{\\partial u}{\\partial y}\\,\\mathrm{d}x=\\iint_D\\Delta u\\,\\mathrm{d}\\sigma",
            "\\oint_{L^+}\\boldsymbol{v}\\cdot\\boldsymbol{n}\\,\\mathrm{d}s=\\oint_{L^+}P\\,\\mathrm{d}y-Q\\,\\mathrm{d}x=\\iint_D\\left(\\frac{\\partial P}{\\partial x}+\\frac{\\partial Q}{\\partial y}\\right)\\mathrm{d}\\sigma"
          ],
          "exampleIds": [
            "pe-8-3-06",
            "pe-8-3-07"
          ],
          "source": "chap8-3.pdf",
          "pages": "第 16–17 页"
        },
        {
          "id": "pc-8-3-08",
          "sectionId": "pk-8-3",
          "kind": "theorem",
          "title": "命题 1.1：与路径无关 $\\Leftrightarrow$ 沿任意简单闭曲线积分为零",
          "brief": "对任意区域 $D$（可以是多连通区域），下列两事实等价：（1）对 $D$ 中任意两点 $A$、$B$，$\\int_{\\widehat{AB}}P\\,dx+Q\\,dy$ 在 $D$ 内与路径无关；（2）对 $D$ 内任意简单闭曲线 $C$，$\\oint_{C^+}P\\,dx+Q\\,dy=0$。",
          "body": [
            "必要性证明：设 (1) 成立。任取 $D$ 内一条简单闭曲线 $C$，在 $C$ 上取两点 $A$、$B$，把 $C$ 分成 $\\widehat{AnB}$ 与 $\\widehat{AmB}$ 两段。由 (1)，两段上的积分相等，移项相减即得沿闭曲线 $C^+$ 的积分为 $0$。",
            "充分性：本书从略。（提示：用反证法。）",
            "必要性即从第一个陈述推到第二个陈述；充分性即从第二个陈述推到第一个陈述。"
          ],
          "formulas": [
            "\\int_{\\widehat{AB}}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y\\ \\text{与路径无关}\\iff\\oint_{C^+}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=0\\quad\\forall C\\subset D"
          ],
          "source": "chap8-3.pdf",
          "pages": "第 17–18 页"
        },
        {
          "id": "pc-8-3-09",
          "sectionId": "pk-8-3",
          "kind": "theorem",
          "title": "定理 1.3：曲线积分的基本定理（过渡版）——三个等价条件",
          "brief": "设 $D$ 是单连通区域，$P$、$Q$ 在 $D$ 内有一阶连续偏导数，则以下三事实等价：（1）积分与路径无关；（2）沿 $D$ 内任意简单闭曲线积分为零；（3）$\\dfrac{\\partial Q}{\\partial x}=\\dfrac{\\partial P}{\\partial y}$ 在 $D$ 内处处成立。“单连通”条件不能丢掉。",
          "body": [
            "$(1\\Leftrightarrow2)$ 直接来自命题 1.1。",
            "$(3\\Rightarrow2)$：在 $D$ 内任取一条简单闭曲线 $C$，记 $C$ 所围区域为 $D_1$。由于 $D$ 是单连通区域，根据定义 $D_1$ 整个也包含在 $D$ 内，故 $P$、$Q$ 在 $D_1$ 上也有一阶连续偏导数，可在 $D_1$ 上使用格林公式，得 $\\oint_{C^+}=\\iint_{D_1}0\\,dxdy=0$。",
            "$(2\\Rightarrow3)$：反证法。假设存在 $(x_0,y_0)\\in D$ 使 $\\dfrac{\\partial Q}{\\partial x}(x_0,y_0)-\\dfrac{\\partial P}{\\partial y}(x_0,y_0)\\ne0$，不妨设大于 $0$。由连续性，存在充分小的圆邻域 $D_1\\subset D$ 使其上恒有 $\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}>0$。取 $D_1$ 的边界为 $C$，由格林公式 $\\oint_{C^+}>0$，与 (2) 矛盾。",
            "反例说明单连通条件不可丢：取 $P=\\dfrac{-(x+y)}{x^2+y^2}$，$Q=\\dfrac{x-y}{x^2+y^2}$，在环形区域 $D:0<\\delta\\le x^2+y^2\\le4$ 上 $P$、$Q$ 有一阶连续偏导数且 $\\dfrac{\\partial Q}{\\partial x}=\\dfrac{\\partial P}{\\partial y}$ 处处成立，但对 $D$ 内的圆周 $C:x^2+y^2=1$，由例 5 得 $\\oint_{C^+}=2\\pi\\ne0$。这说明在多连通区域上定理 1.3 不再成立。",
            "很多时候 $D$ 就是整个平面（无界单连通区域），此时只要验证 $\\dfrac{\\partial Q}{\\partial x}=\\dfrac{\\partial P}{\\partial y}$ 在整个平面上成立即可。一旦条件成立，对任意两点之间的曲线积分都可以自由选择路径来计算。"
          ],
          "formulas": [
            "\\frac{\\partial Q}{\\partial x}=\\frac{\\partial P}{\\partial y}\\ \\text{在}\\ D\\ \\text{内处处成立}",
            "\\oint_{C^+}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=\\iint_{D_1}\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)\\mathrm{d}x\\,\\mathrm{d}y=0"
          ],
          "exampleIds": [
            "pe-8-3-08"
          ],
          "source": "chap8-3.pdf",
          "pages": "第 19–22 页"
        },
        {
          "id": "pc-8-3-10",
          "sectionId": "pk-8-3",
          "kind": "theorem",
          "title": "定理 1.4：曲线积分的基本定理（最终版）——四个等价条件与原函数",
          "brief": "在单连通区域 $D$ 上，前面的三个条件还等价于（4）$P\\,dx+Q\\,dy$ 是某个函数 $u(x,y)$ 的全微分（$\\operatorname{grad}u=(P,Q)$）。此时 $\\int_{\\widehat{AB}}P\\,dx+Q\\,dy=\\int_A^B\\mathrm{d}u=u(B)-u(A)$，类似牛顿-莱布尼茨公式；$u$ 称为原函数。",
          "body": [
            "$(1\\Leftrightarrow2\\Leftrightarrow3)$ 直接来自定理 1.3。",
            "$(4\\Rightarrow3)$：若 $\\mathrm{d}u=P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$，则 $\\dfrac{\\partial u}{\\partial x}=P$，$\\dfrac{\\partial u}{\\partial y}=Q$。由于 $P$、$Q$ 有一阶连续偏导数，$u$ 的两个二阶混合偏导数连续且相等，故 $\\dfrac{\\partial Q}{\\partial x}=\\dfrac{\\partial^2u}{\\partial x\\partial y}=\\dfrac{\\partial^2u}{\\partial y\\partial x}=\\dfrac{\\partial P}{\\partial y}$。",
            "$(3\\Rightarrow4)$：由定理 1.3 条件 1 成立。固定起点 $A=(x_0,y_0)\\in D$，对任意 $(x,y)\\in D$ 定义 $u(x,y):=\\displaystyle\\int_{(x_0,y_0)}^{(x,y)}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$。由于积分与路径无关，定义是良好的。",
            "证明 $\\dfrac{\\partial u}{\\partial x}=P$：固定 $y$，取 $B'=(x+\\Delta x,y)$ 使线段 $BB'$ 完全落在 $D$ 内，则 $u(x+\\Delta x,y)-u(x,y)=\\displaystyle\\int_x^{x+\\Delta x}P(s,y)\\,\\mathrm{d}s=P(\\xi,y)\\Delta x$（$\\xi$ 介于 $x$ 与 $x+\\Delta x$ 之间），令 $\\Delta x\\to0$ 得 $\\dfrac{\\partial u}{\\partial x}=P(x,y)$。同理 $\\dfrac{\\partial u}{\\partial y}=Q(x,y)$。",
            "计算公式的证明：$P$、$Q$ 连续，故 $u$ 可微且 $\\mathrm{d}u=P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$。设曲线 $\\widehat{AB}$ 的参数方程为 $x=\\varphi(t)$，$y=\\psi(t)$（$\\alpha\\le t\\le\\beta$），则曲线积分化为 $\\displaystyle\\int_\\alpha^\\beta\\left(\\frac{\\partial u}{\\partial x}\\frac{\\mathrm{d}x}{\\mathrm{d}t}+\\frac{\\partial u}{\\partial y}\\frac{\\mathrm{d}y}{\\mathrm{d}t}\\right)\\mathrm{d}t=\\int_\\alpha^\\beta\\frac{\\mathrm{d}u(\\varphi(t),\\psi(t))}{\\mathrm{d}t}\\,\\mathrm{d}t=u(B)-u(A)$。",
            "当积分与路径无关时，积分值只依赖于起点与终点，可记为 $\\int_A^BP\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$；固定起点 $A$，则得到关于终点 $(x,y)$ 的二元函数 $u$。通常要自己取定定理中的单连通区域 $D$：只要避开 $P$、$Q$ 没有定义的那一部分，再选择包含所关心路径的单连通区域即可。"
          ],
          "formulas": [
            "\\mathrm{d}u(x,y)=P(x,y)\\,\\mathrm{d}x+Q(x,y)\\,\\mathrm{d}y,\\qquad\\operatorname{grad}u=(P,Q)",
            "u(x,y)=\\int_{(x_0,y_0)}^{(x,y)}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y",
            "\\int_{\\widehat{AB}}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=\\int_A^B\\mathrm{d}u=u(B)-u(A)"
          ],
          "exampleIds": [
            "pe-8-3-09"
          ],
          "source": "chap8-3.pdf",
          "pages": "第 22–25 页"
        },
        {
          "id": "pc-8-3-11",
          "sectionId": "pk-8-3",
          "kind": "method",
          "title": "求原函数的方法：曲线积分法、凑全微分法与待定函数法",
          "brief": "设 $P$、$Q$ 在单连通域 $D$ 中有连续偏导数且 $\\dfrac{\\partial Q}{\\partial x}=\\dfrac{\\partial P}{\\partial y}$。求 $P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$ 的原函数可用：方法一（曲线积分法）取定起点沿特殊路径积分；方法二（凑全微分法）凑成某个函数的全微分；方法三（待定函数法）先对 $x$ 积分得 $u_1$，再设 $u=u_1+\\varphi(y)$ 用 $\\dfrac{\\partial u}{\\partial y}=Q$ 确定 $\\varphi$。",
          "body": [
            "方法零（直觉法）：靠直觉不断试错——求偏导，然后试错。",
            "方法一（曲线积分法）：使用定理 1.4 中 $u$ 的构造法。在 $D$ 中取定一个特殊的点 $(x_0,y_0)$ 作为积分起点，选取一条特殊路径求曲线积分 $\\int_{(x_0,y_0)}^{(x,y)}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$，例如平行于坐标轴的折线往往很方便。不同起点构造的原函数相差一个常数，即两个起点之间的曲线积分的值，与终点无关——原函数不止一个。",
            "方法二（凑全微分法）：也得靠猜，不过降低一些猜测难度。从给定的 $P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$ 出发，利用全微分的法则，从形式上把它凑成某个函数的全微分。",
            "方法三（万金油法，过程繁琐）主要步骤：① 固定 $y$ 求 $x$ 的原函数：$u_1(x,y):=\\displaystyle\\int P(x,y)\\,\\mathrm{d}x$（不用加常数），则 $\\dfrac{\\partial u_1}{\\partial x}=P$；② 设原函数为 $u(x,y)=u_1(x,y)+\\varphi(y)$，其中 $\\varphi(y)$ 为仅依赖 $y$ 的待定函数；③ 由 $\\dfrac{\\partial u}{\\partial y}=Q$ 得 $\\varphi'(y)=Q(x,y)-\\dfrac{\\partial u_1}{\\partial y}$；④ 验证右端仅依赖 $y$（可跳过）：对 $x$ 求偏导得 $\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial^2u_1}{\\partial x\\partial y}=\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}=0$；⑤ 积分求出 $\\varphi(y)$（积分常数可并入），得 $u=u_1+\\varphi$。",
            "第 ④ 步中被积函数 $Q-\\dfrac{\\partial u_1}{\\partial y}$ 肯定是 $y$ 的函数；否则请检查是否一开始就有 $\\dfrac{\\partial Q}{\\partial x}=\\dfrac{\\partial P}{\\partial y}$。"
          ],
          "formulas": [
            "u(x,y)=\\int_{(x_0,y_0)}^{(x,y)}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y",
            "u_1(x,y)=\\int P(x,y)\\,\\mathrm{d}x,\\qquad u(x,y)=u_1(x,y)+\\varphi(y)",
            "\\varphi'(y)=Q(x,y)-\\frac{\\partial u_1}{\\partial y},\\qquad\\varphi(y)=\\int\\left[Q(x,y)-\\frac{\\partial u_1}{\\partial y}\\right]\\mathrm{d}y",
            "\\frac{\\partial}{\\partial x}\\left[Q-\\frac{\\partial u_1}{\\partial y}\\right]=\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}=0"
          ],
          "exampleIds": [
            "pe-8-3-10"
          ],
          "source": "chap8-3.pdf",
          "pages": "第 26–28 页"
        }
      ],
      "examples": [
        {
          "id": "pe-8-3-01",
          "sectionId": "pk-8-3",
          "label": "例 1",
          "problem": "求 $I=\\oint_{L^+}y\\,\\mathrm{d}x+2x\\,\\mathrm{d}y$，其中 $L$ 是以 $A=(1,0)$、$B=(0,1)$、$C=(-1,0)$、$D=(0,-1)$ 为顶点的正方形 $ABCD$ 的边界（正向）。",
          "solution": [
            "令 $P=y$，$Q=2x$。由格林公式，",
            "$I=\\displaystyle\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)\\mathrm{d}x\\,\\mathrm{d}y=\\iint_D(2-1)\\,\\mathrm{d}x\\,\\mathrm{d}y=D\\ \\text{的面积}$。",
            "正方形 $ABCD$ 的边长为 $\\sqrt2$，故面积为 $(\\sqrt2)^2=2$，$I=2$。"
          ],
          "answer": "$2$",
          "source": "chap8-3.pdf",
          "pages": "第 7–9 页"
        },
        {
          "id": "pe-8-3-02",
          "sectionId": "pk-8-3",
          "label": "例 2",
          "problem": "求 $I=\\displaystyle\\int_Le^x(1-\\cos y)\\,\\mathrm{d}x-e^x(y-\\sin y)\\,\\mathrm{d}y$，其中 $L$ 是曲线 $y=\\sin x$ 上从 $x=0$ 到 $x=\\pi$ 的一段。",
          "solution": [
            "记 $O=(0,0)$，$A=(\\pi,0)$。作辅助线段 $AO$（在 $AO$ 上 $y=0$，$\\mathrm{d}y=0$）。令 $P=e^x(1-\\cos y)$，$Q=-e^x(y-\\sin y)$。",
            "闭曲线 $L+AO$ 的方向为顺时针，故由格林公式 $I+\\displaystyle\\int_{AO}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=-\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)\\mathrm{d}x\\,\\mathrm{d}y$，其中 $D$ 为曲线 $L$ 与 $x$ 轴所围的区域。",
            "在 $AO$ 上 $y=0$，故 $\\displaystyle\\int_{AO}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=\\int_{\\pi}^{0}e^x(1-\\cos0)\\,\\mathrm{d}x=0$。",
            "计算二重积分：",
            "$\\begin{aligned}\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)\\mathrm{d}x\\,\\mathrm{d}y&=\\iint_D\\left[-e^x(y-\\sin y)-e^x\\sin y\\right]\\mathrm{d}x\\,\\mathrm{d}y=-\\iint_De^xy\\,\\mathrm{d}x\\,\\mathrm{d}y\\\\&=-\\int_0^{\\pi}e^x\\,\\mathrm{d}x\\int_0^{\\sin x}y\\,\\mathrm{d}y=-\\frac12\\int_0^{\\pi}e^x\\sin^2x\\,\\mathrm{d}x=-\\frac15(e^{\\pi}-1),\\end{aligned}$",
            "（最后一步用到 $\\sin^2x=\\dfrac{1-\\cos2x}{2}$ 与分部积分）。于是 $I=0-\\left(-\\dfrac15(e^{\\pi}-1)\\right)=\\dfrac15(e^{\\pi}-1)$。"
          ],
          "answer": "$I=\\dfrac{1}{5}(e^{\\pi}-1)$",
          "editorNote": "讲义注释：请读者自己先尝试不用格林公式好不好算——本题中的二重积分也不是十分容易。",
          "source": "chap8-3.pdf",
          "pages": "第 9–10 页"
        },
        {
          "id": "pe-8-3-03",
          "sectionId": "pk-8-3",
          "label": "例 3",
          "problem": "求椭圆 $\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}\\le1$ 所围区域 $D$ 的面积。",
          "solution": [
            "椭圆的边界方程为 $x=a\\cos t$，$y=b\\sin t$（$0\\le t<2\\pi$）。",
            "由面积公式 $\\dfrac12\\oint_{L^+}x\\,\\mathrm{d}y-y\\,\\mathrm{d}x=S_D$，",
            "$D$ 的面积 $=\\displaystyle\\frac12\\int_0^{2\\pi}\\left[a\\cos t\\cdot b\\cos t-b\\sin t\\cdot(-a\\sin t)\\right]\\mathrm{d}t=\\frac12\\int_0^{2\\pi}ab\\,\\mathrm{d}t=ab\\pi$。"
          ],
          "answer": "$ab\\pi$",
          "source": "chap8-3.pdf",
          "pages": "第 10–11 页"
        },
        {
          "id": "pe-8-3-04",
          "sectionId": "pk-8-3",
          "label": "例 4",
          "problem": "设二重积分的被积函数为 $f(x,y)=2xy$，区域 $D$ 为单位正方形 $\\{(x,y)\\mid0\\le x\\le1,\\ 0\\le y\\le1\\}$。找 $P$、$Q$ 使 $\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}=2xy$，并用曲线积分验证 $\\iint_D2xy\\,\\mathrm{d}x\\,\\mathrm{d}y$。",
          "solution": [
            "取 $P(x,y)=0$，则 $\\dfrac{\\partial Q}{\\partial x}=2xy$，积分得 $Q(x,y)=\\displaystyle\\int2xy\\,\\mathrm{d}x=x^2y+g(y)$，取 $g(y)=0$，即 $Q(x,y)=x^2y$。验证：$\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}=2xy=f$。",
            "直接计算：$\\displaystyle\\iint_D2xy\\,\\mathrm{d}x\\,\\mathrm{d}y=\\int_0^12x\\left(\\int_0^1y\\,\\mathrm{d}y\\right)\\mathrm{d}x=\\int_0^12x\\cdot\\frac12\\,\\mathrm{d}x=\\int_0^1x\\,\\mathrm{d}x=\\frac12$。",
            "对应的曲线积分：由于 $P=0$，格林公式左边变为 $\\oint_{L^+}x^2y\\,\\mathrm{d}y$。沿正方形边界 $L^+$（逆时针）逐边计算：",
            "边 1：$(0,0)\\to(1,0)$，$y=0$，$\\mathrm{d}y=0$，积分为 $0$；边 2：$(1,0)\\to(1,1)$，$x=1$，$Q(1,y)=y$，积分为 $\\displaystyle\\int_0^1y\\,\\mathrm{d}y=\\frac12$；边 3：$(1,1)\\to(0,1)$，$\\mathrm{d}y=0$，积分为 $0$；边 4：$(0,1)\\to(0,0)$，$x=0$，积分为 $0$。",
            "故 $\\oint_{L^+}x^2y\\,\\mathrm{d}y=\\dfrac12$，与直接计算的二重积分结果一致，验证了格林公式。"
          ],
          "answer": "$Q=x^2y$，$P=0$；$\\iint_D2xy\\,\\mathrm{d}x\\,\\mathrm{d}y=\\dfrac12$",
          "source": "chap8-3.pdf",
          "pages": "第 11–12 页"
        },
        {
          "id": "pe-8-3-05",
          "sectionId": "pk-8-3",
          "label": "例 5",
          "problem": "求 $\\displaystyle\\oint_{L^+}\\frac{-(x+y)\\,\\mathrm{d}x+(x-y)\\,\\mathrm{d}y}{x^2+y^2}$，其中 $L^+$ 为一条光滑闭曲线（正向）。",
          "solution": [
            "令 $P(x,y)=\\dfrac{-(x+y)}{x^2+y^2}$，$Q(x,y)=\\dfrac{x-y}{x^2+y^2}$。$P$、$Q$ 仅在原点处无定义。分两种情况讨论。",
            "1. 若 $L$ 所围区域 $D$ 不含原点，则 $P$、$Q$ 在 $D$ 上有一阶连续偏导数，可以直接使用格林公式。直接计算可得 $\\dfrac{\\partial Q}{\\partial x}=\\dfrac{\\partial P}{\\partial y}$，于是 $\\displaystyle\\oint_{L^+}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)\\mathrm{d}x\\,\\mathrm{d}y=0$。",
            "2. 若 $D$ 包含原点为内点，则不能在 $D$ 上直接使用格林公式。以原点为圆心作一个充分小的圆 $C$，使 $C$ 完全落在 $L$ 的内部，记 $L$ 与 $C$ 之间的区域为 $D_1$（多连通区域）。设 $\\Gamma$ 为小圆（逆时针），则 $D_1$ 的边界正向为 $(L+\\Gamma)^+=L^++\\Gamma^-$。在 $D_1$ 上由格林公式，$\\displaystyle\\oint_{(L+\\Gamma)^+}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=\\iint_{D_1}0\\,\\mathrm{d}x\\,\\mathrm{d}y=0$。",
            "拆成两部分：$0=\\displaystyle\\oint_{L^+}+\\oint_{\\Gamma^-}$，即 $\\displaystyle\\oint_{L^+}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=\\oint_{\\Gamma^+}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$。",
            "设小圆的参数方程为 $x=r\\cos t$，$y=r\\sin t$（$0\\le t\\le2\\pi$），则",
            "$\\displaystyle\\oint_{\\Gamma^+}=\\int_0^{2\\pi}\\frac{-r(\\cos t+\\sin t)(-r\\sin t)+r(\\cos t-\\sin t)(r\\cos t)}{r^2}\\,\\mathrm{d}t=\\int_0^{2\\pi}(\\sin^2t+\\cos^2t)\\,\\mathrm{d}t=2\\pi$。",
            "综上：若 $L$ 所围区域 $D$ 不含原点，则积分为 $0$；若 $D$ 包含原点，则积分为 $2\\pi$。"
          ],
          "answer": "$L$ 内不含原点时为 $0$；包含原点时为 $2\\pi$",
          "editorNote": "讲义称之为“格林公式的超重要例题”：使用格林公式必须严格验证条件，只要有一个点不满足条件就不能直接使用，须“挖洞”后在多连通区域上使用。",
          "source": "chap8-3.pdf",
          "pages": "第 14–15 页"
        },
        {
          "id": "pe-8-3-06",
          "sectionId": "pk-8-3",
          "label": "例 6",
          "problem": "设函数 $u(x,y)$ 在有界闭区域 $D$ 上有二阶连续偏导数，$L$ 为 $D$ 的边界且逐段光滑。证明 $\\displaystyle\\oint_{L^+}\\frac{\\partial u}{\\partial n}\\,\\mathrm{d}s=\\iint_D\\Delta u\\,\\mathrm{d}\\sigma$，其中 $\\dfrac{\\partial u}{\\partial n}$ 表示 $u$ 沿 $L$ 的外法线方向的方向导数，$\\Delta u=\\dfrac{\\partial^2u}{\\partial x^2}+\\dfrac{\\partial^2u}{\\partial y^2}$。",
          "solution": [
            "设 $L^+$ 的单位切向量为 $\\boldsymbol{t}_0=(\\cos\\alpha,\\cos\\beta)$（方向余弦），外法线方向的单位向量为 $\\boldsymbol{n}_0=(a,b)$。由于 $\\boldsymbol{n}_0\\perp\\boldsymbol{t}_0$ 且 $\\boldsymbol{n}_0\\times\\boldsymbol{t}_0=\\boldsymbol{k}$，有",
            "$\\boldsymbol{n}_0\\times\\boldsymbol{t}_0=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\ a&b&0\\\\ \\cos\\alpha&\\cos\\beta&0\\end{vmatrix}=(a\\cos\\beta-b\\cos\\alpha)\\boldsymbol{k}=\\boldsymbol{k}$，故 $a\\cos\\beta-b\\cos\\alpha=1$；又 $\\boldsymbol{n}_0\\cdot\\boldsymbol{t}_0=a\\cos\\alpha+b\\cos\\beta=0$。联立解得 $a=\\cos\\beta$，$b=-\\cos\\alpha$，即 $\\boldsymbol{n}_0=(\\cos\\beta,-\\cos\\alpha)$。",
            "于是",
            "$\\begin{aligned}\\oint_{L^+}\\frac{\\partial u}{\\partial n}\\,\\mathrm{d}s&=\\oint_{L^+}\\left(\\frac{\\partial u}{\\partial x}\\cos\\beta+\\frac{\\partial u}{\\partial y}(-\\cos\\alpha)\\right)\\mathrm{d}s=\\oint_{L^+}\\frac{\\partial u}{\\partial x}\\,\\mathrm{d}y-\\frac{\\partial u}{\\partial y}\\,\\mathrm{d}x\\\\&=\\iint_D\\left[\\frac{\\partial}{\\partial x}\\left(\\frac{\\partial u}{\\partial x}\\right)-\\frac{\\partial}{\\partial y}\\left(-\\frac{\\partial u}{\\partial y}\\right)\\right]\\mathrm{d}x\\,\\mathrm{d}y=\\iint_D\\Delta u\\,\\mathrm{d}\\sigma.\\end{aligned}$"
          ],
          "answer": "$\\displaystyle\\oint_{L^+}\\frac{\\partial u}{\\partial n}\\,\\mathrm{d}s=\\iint_D\\Delta u\\,\\mathrm{d}\\sigma$",
          "source": "chap8-3.pdf",
          "pages": "第 16 页"
        },
        {
          "id": "pe-8-3-07",
          "sectionId": "pk-8-3",
          "label": "例 7",
          "problem": "设区域 $D$ 的边界为闭曲线 $L$，稳定流体在 $\\bar D=D+L$ 上每点 $(x,y)$ 处的流速为 $\\boldsymbol{v}(x,y)=(P(x,y),Q(x,y))$，$P$、$Q$ 在 $\\bar D$ 上有一阶连续偏导数。流体通过 $L$ 的通量定义为 $\\Phi=\\oint_{L^+}\\boldsymbol{v}\\cdot\\boldsymbol{n}\\,\\mathrm{d}s$（$\\boldsymbol{n}$ 为外法线单位向量）。证明 $\\displaystyle\\oint_{L^+}\\boldsymbol{v}\\cdot\\boldsymbol{n}\\,\\mathrm{d}s=\\iint_D\\left(\\frac{\\partial P}{\\partial x}+\\frac{\\partial Q}{\\partial y}\\right)\\mathrm{d}\\sigma$。",
          "solution": [
            "设 $L^+$ 的切向量的方向余弦为 $\\cos\\alpha$，$\\cos\\beta$。由上一道例题知 $\\boldsymbol{n}=(\\cos\\beta,-\\cos\\alpha)$，于是",
            "$\\displaystyle\\oint_{L^+}\\boldsymbol{v}\\cdot\\boldsymbol{n}\\,\\mathrm{d}s=\\oint_{L^+}(P\\cos\\beta-Q\\cos\\alpha)\\,\\mathrm{d}s=\\oint_{L^+}P\\,\\mathrm{d}y-Q\\,\\mathrm{d}x$。",
            "又由格林公式可得 $\\displaystyle\\oint_{L^+}P\\,\\mathrm{d}y-Q\\,\\mathrm{d}x=\\iint_D\\left(\\frac{\\partial P}{\\partial x}+\\frac{\\partial Q}{\\partial y}\\right)\\mathrm{d}\\sigma$，由上两式即推出所要的公式。",
            "$\\dfrac{\\partial P}{\\partial x}+\\dfrac{\\partial Q}{\\partial y}$ 称为平面向量场 $\\boldsymbol{v}$ 的散度；物理意义是稳定流体通过闭曲线的通量等于其散度在所围区域上的二重积分。"
          ],
          "answer": "$\\displaystyle\\oint_{L^+}\\boldsymbol{v}\\cdot\\boldsymbol{n}\\,\\mathrm{d}s=\\iint_D\\left(\\frac{\\partial P}{\\partial x}+\\frac{\\partial Q}{\\partial y}\\right)\\mathrm{d}\\sigma$",
          "source": "chap8-3.pdf",
          "pages": "第 16–17 页"
        },
        {
          "id": "pe-8-3-08",
          "sectionId": "pk-8-3",
          "label": "例 8",
          "problem": "求曲线积分 $\\displaystyle\\int_{\\widehat{AO}}(x^2+y)\\,\\mathrm{d}x+(x+y^2\\sin^3y)\\,\\mathrm{d}y$，其中 $\\widehat{AO}$ 是上半圆周 $y=\\sqrt{x(2-x)}$（$0\\le x\\le2$）上从 $A(2,0)$ 沿逆时针方向到 $O(0,0)$ 的一段。",
          "solution": [
            "令 $P=x^2+y$，$Q=x+y^2\\sin^3y$，则 $\\dfrac{\\partial Q}{\\partial x}=1=\\dfrac{\\partial P}{\\partial y}$，故该积分与路径无关。",
            "取积分路径为 $x$ 轴上的直线段 $AO$（$y=0$，$0\\le x\\le2$，方向从 $A$ 到 $O$），得",
            "$\\displaystyle\\int_{\\widehat{AO}}(x^2+y)\\,\\mathrm{d}x+(x+y^2\\sin^3y)\\,\\mathrm{d}y=\\int_2^0x^2\\,\\mathrm{d}x=\\left.\\frac{x^3}{3}\\right|_2^0=-\\frac83$。"
          ],
          "answer": "$-\\dfrac{8}{3}$",
          "source": "chap8-3.pdf",
          "pages": "第 21–22 页"
        },
        {
          "id": "pe-8-3-09",
          "sectionId": "pk-8-3",
          "label": "例 9",
          "problem": "求曲线积分 $\\displaystyle\\int_{\\widehat{AB}}\\frac{y\\,\\mathrm{d}x-x\\,\\mathrm{d}y}{x^2}$，其中 $A=(2,1)$，$B=(1,2)$，$\\widehat{AB}$ 是圆周 $(x-1)^2+(y-1)^2=1$ 上的一段圆弧。",
          "solution": [
            "不难算出 $\\dfrac{\\partial Q}{\\partial x}=\\dfrac{1}{x^2}=\\dfrac{\\partial P}{\\partial y}$（其中 $P=\\dfrac{y}{x^2}$，$Q=-\\dfrac{1}{x}$），又 $P$、$Q$ 在任一包含点 $A$、$B$ 且不与 $y$ 轴相交的单连通区域 $D$ 内有连续的一阶偏导数，所以曲线积分在 $D$ 内与路径无关。",
            "不难算出 $\\dfrac{y\\,\\mathrm{d}x-x\\,\\mathrm{d}y}{x^2}=\\mathrm{d}\\left(-\\dfrac{y}{x}\\right)$，即 $-\\dfrac{y}{x}$ 是 $\\dfrac{y\\,\\mathrm{d}x-x\\,\\mathrm{d}y}{x^2}$ 的一个原函数，于是",
            "$\\displaystyle\\int_{\\widehat{AB}}\\frac{y\\,\\mathrm{d}x-x\\,\\mathrm{d}y}{x^2}=\\int_{(2,1)}^{(1,2)}\\mathrm{d}\\left(-\\frac{y}{x}\\right)=\\left.\\left(-\\frac{y}{x}\\right)\\right|_{(1,2)}-\\left.\\left(-\\frac{y}{x}\\right)\\right|_{(2,1)}=-2-\\left(-\\frac12\\right)=-\\frac32$。",
            "由此例可以看出，在具体计算第二型曲线积分时，如果能实际求出 $P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$ 的原函数，问题就变得十分简单。"
          ],
          "answer": "$-\\dfrac{3}{2}$",
          "source": "chap8-3.pdf",
          "pages": "第 25–26 页"
        },
        {
          "id": "pe-8-3-10",
          "sectionId": "pk-8-3",
          "label": "例 10",
          "problem": "设 $P(x,y)=x^4+4xy^3$，$Q(x,y)=6x^2y^2+5y^4$。（1）对平面上任意两点 $A$、$B$，证明 $\\int_{AB}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$ 与积分路径无关；（2）求 $P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$ 的原函数 $u(x,y)$；（3）求曲线积分 $\\displaystyle\\int_{(-2,-1)}^{(3,0)}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$。",
          "solution": [
            "1. 由于 $P$、$Q$ 在全平面有一阶连续偏导数，且 $\\dfrac{\\partial Q}{\\partial x}=12xy^2=\\dfrac{\\partial P}{\\partial y}$，所以曲线积分与路径无关。",
            "2. 方法一（曲线积分法）：选坐标原点为曲线积分的起点（起点可以任意选择）。对平面上任意一点 $B(x,y)$，取积分路径为折线 $OCB$，其中 $C=(x,0)$。",
            "$\\begin{aligned}u(x,y)&=\\int_O^BP\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=\\int_{OC}+\\int_{CB}=\\int_0^xx^4\\,\\mathrm{d}x+\\int_0^y(6x^2y^2+5y^4)\\,\\mathrm{d}y\\quad(\\text{注意积分上限的}\\ x,y\\ \\text{与被积函数中的}\\ x,y\\ \\text{含义不同})\\\\&=\\frac15x^5+2x^2y^3+y^5.\\end{aligned}$",
            "方法二（待定函数法）：固定 $y$，关于 $x^4+4xy^3$ 对 $x$ 求不定积分，得 $u_1(x,y)=\\dfrac15x^5+2x^2y^3$。设 $u(x,y)=\\dfrac15x^5+2x^2y^3+\\varphi(y)$，由 $\\dfrac{\\partial u}{\\partial y}=6x^2y^2+\\varphi'(y)=Q(x,y)=6x^2y^2+5y^4$ 得 $\\varphi'(y)=5y^4$，故 $\\varphi(y)=y^5+C$（$C$ 为任意常数），即 $u(x,y)=\\dfrac15x^5+2x^2y^3+y^5+C$。",
            "方法三（凑全微分法）：",
            "$(x^4+4xy^3)\\,\\mathrm{d}x+(6x^2y^2+5y^4)\\,\\mathrm{d}y=x^4\\,\\mathrm{d}x+(4xy^3\\,\\mathrm{d}x+6x^2y^2\\,\\mathrm{d}y)+5y^4\\,\\mathrm{d}y=\\mathrm{d}\\left(\\dfrac15x^5\\right)+\\mathrm{d}(2x^2y^3)+\\mathrm{d}(y^5)=\\mathrm{d}\\left(\\dfrac15x^5+2x^2y^3+y^5\\right)$，所以 $u(x,y)=\\dfrac15x^5+2x^2y^3+y^5$。",
            "3. 由 $u$ 得 $\\displaystyle\\int_{(-2,-1)}^{(3,0)}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=\\left.\\left(\\frac15x^5+2x^2y^3+y^5\\right)\\right|_{(-2,-1)}^{(3,0)}=\\frac{243}{5}-\\left(-\\frac{77}{5}\\right)=64$。"
          ],
          "answer": "（2）$u(x,y)=\\dfrac15x^5+2x^2y^3+y^5+C$；（3）$64$",
          "editorNote": "方法一的说明中，积分式下限写作 $(x_0,y)$，据定理 1.4 应为起点 $(x_0,y_0)$，此处以 $(x_0,y_0)$ 为准；例题中的三种解法依次标为方法一、二、三。",
          "source": "chap8-3.pdf",
          "pages": "第 28–29 页"
        }
      ]
    },
    {
      "id": "pk-8-4",
      "chapterId": "pk-ch8",
      "number": "8.4",
      "title": "第一型曲面积分",
      "intro": "第一型曲面积分（对面积的曲面积分）把二重积分推广到一张曲面上：把曲面任意分成 $n$ 小片，在第 $i$ 小片上任取一点作和 $\\sum f\\Delta S_i$，当最大小片直径 $\\lambda\\to0$ 时的极限就是 $\\iint_S f\\,\\mathrm{d}S$，它与曲面的取向无关。本节从曲面形物体的质量问题引入定义，给出线性性、可分割性等性质，并建立把它化为二重积分的转换公式：对函数图像曲面 $z=g(x,y)$ 只需把 $z$ 代入、把 $\\mathrm{d}S$ 换成 $\\sqrt{1+g_x^2+g_y^2}\\,\\mathrm{d}\\sigma$，在投影区域上积分；对参数曲面则有 $\\mathrm{d}S=\\sqrt{EG-F^2}\\,\\mathrm{d}u\\,\\mathrm{d}v=\\|\\boldsymbol{r}_u\\times\\boldsymbol{r}_v\\|\\,\\mathrm{d}u\\,\\mathrm{d}v$。最后通过球面、圆柱面、螺旋面与球面引力的例子说明用法，并总结对称性简化技巧。",
      "sources": [
        "chap8-4.pdf"
      ],
      "cards": [
        {
          "id": "pc-8-4-01",
          "sectionId": "pk-8-4",
          "kind": "definition",
          "title": "定义 1.1：第一型曲面积分（对面积的曲面积分）",
          "brief": "设 $f(x,y,z)$ 在分片光滑曲面 $S$ 上有定义。把 $S$ 任意分成 $n$ 个互不重叠的小片 $\\Delta S_i$（同时表示其面积），令 $\\lambda=\\max\\{\\Delta S_i\\text{ 的直径}\\}$，在 $\\Delta S_i$ 上任取一点 $(\\xi_i,\\eta_i,\\zeta_i)$。若无论怎样分割与取点，$\\lim_{\\lambda\\to0}\\sum f(\\xi_i,\\eta_i,\\zeta_i)\\Delta S_i$ 总存在，则称此极限为 $f$ 在 $S$ 上的第一型曲面积分，记作 $\\iint_S f(x,y,z)\\,\\mathrm{d}S$。",
          "body": [
            "引入：设空间有一张光滑曲面 $S$，点 $(x,y,z)$ 处面密度为 $\\rho(x,y,z)$ 且在 $S$ 上连续。用曲线网把 $S$ 任意分成 $n$ 个小块 $\\Delta S_i$，每块上任取一点 $(\\xi_i,\\eta_i,\\zeta_i)$，小块质量 $\\Delta m_i\\approx\\rho(\\xi_i,\\eta_i,\\zeta_i)\\Delta S_i$；令 $\\lambda=\\max\\{\\Delta S_i\\text{ 的直径}\\}$，若 $\\lim_{\\lambda\\to0}\\sum\\rho(\\xi_i,\\eta_i,\\zeta_i)\\Delta S_i$ 存在，则此极限值就是曲面 $S$ 的质量。",
            "定义中 $S$ 称为积分曲面，$f(x,y,z)$ 称为被积函数，$\\mathrm{d}S$ 称为曲面面积微元，它表示曲面 $S$ 上一个无穷小的面积元；在不同参数化方式下 $\\mathrm{d}S$ 有不同的表达形式。注意 $\\Delta S_i$ 是空间曲面上的小块面积，不要与二重积分中 $Oxy$ 平面上的小块面积混淆。",
            "讲义脚注：光滑曲面是局部可微分的二维曲面，直观上“没有尖点或折痕”；封闭曲面是指 $\\mathbb{R}^3$ 中无边界、整体围成封闭区域的曲面（如球面、椭球面、封闭环面），圆盘或半球面不是封闭曲面。",
            "与曲线积分类似，曲面积分也分第一型与第二型：第一型与积分曲面的取向无关，第二型则不然。曲面的质量、重心、转动惯量等计算问题导致了第一型曲面积分的概念。"
          ],
          "formulas": [
            "M\\approx\\sum_{i=1}^{n}\\rho(\\xi_i,\\eta_i,\\zeta_i)\\Delta S_i,\\qquad M=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}\\rho(\\xi_i,\\eta_i,\\zeta_i)\\Delta S_i",
            "\\iint_S f(x,y,z)\\,\\mathrm{d}S=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}f(\\xi_i,\\eta_i,\\zeta_i)\\Delta S_i",
            "M=\\iint_S\\rho(x,y,z)\\,\\mathrm{d}S\\quad(\\text{例 1.1：不均匀曲面的质量})",
            "\\iint_S\\mathrm{d}S=S\\ \\text{的面积}\\quad(\\text{例 1.2：}f\\equiv1)",
            "\\oiint_S f(x,y,z)\\,\\mathrm{d}S\\quad(S\\ \\text{为封闭曲面})"
          ],
          "exampleIds": [],
          "source": "chap8-4.pdf",
          "pages": "第 3–4 页"
        },
        {
          "id": "pc-8-4-02",
          "sectionId": "pk-8-4",
          "kind": "theorem",
          "title": "结论 1.1 与第一型曲面积分的性质",
          "brief": "当 $S$ 是分片光滑曲面且 $f$ 在 $S$ 上连续时，第一型曲面积分存在。它具有线性性、积分曲面的可分割性，并且与曲面的取向无关（无方向性）。",
          "body": [
            "可分割性：若 $S$ 由 $m$ 个互不重叠的光滑曲面 $S_i$ 合并组成，且 $f$ 在 $S$ 及每个 $S_i$ 上可积，则整个曲面上的积分等于各片积分之和。",
            "与取向无关的原因：积分和只涉及函数值及小片面积 $\\Delta S_i$，而面积与曲面的取向无关（例如球面每点处外法向指向外、内法向指向内，我们可区分外向球面与内向球面，这是下一节的内容）。所以第一型曲面积分是无方向性的。"
          ],
          "formulas": [
            "\\iint_S[C_1f(x,y,z)+C_2g(x,y,z)]\\,\\mathrm{d}S=C_1\\iint_S f\\,\\mathrm{d}S+C_2\\iint_S g\\,\\mathrm{d}S",
            "\\iint_S f(x,y,z)\\,\\mathrm{d}S=\\sum_{i=1}^{m}\\iint_{S_i}f(x,y,z)\\,\\mathrm{d}S"
          ],
          "exampleIds": [],
          "source": "chap8-4.pdf",
          "pages": "第 4–5 页"
        },
        {
          "id": "pc-8-4-03",
          "sectionId": "pk-8-4",
          "kind": "theorem",
          "title": "定理 1.1：第一型曲面积分的转换公式——函数图像曲面",
          "brief": "设曲面 $S$：$z=g(x,y)$，$(x,y)\\in D$，$g$ 在 $D$ 上可微，则 $\\iint_S f\\,\\mathrm{d}S=\\iint_D f(x,y,g(x,y))\\sqrt{1+g_x^2+g_y^2}\\,\\mathrm{d}\\sigma$。曲面为 $y=h(z,x)$ 或 $x=j(y,z)$ 时有类似的公式：把相应的变量代入，$\\mathrm{d}S$ 换成 $\\sqrt{1+p^2+q^2}\\,\\mathrm{d}\\sigma$，在相应坐标平面上的投影区域上积分。",
          "body": [
            "公式的含义：计算 $\\iint_S f(x,y,z)\\,\\mathrm{d}S$ 时，把 $z$ 换成 $g(x,y)$，把曲面面积元素 $\\mathrm{d}S$ 换成 $\\sqrt{1+g_x^2+g_y^2}\\,\\mathrm{d}\\sigma$，再确定 $S$ 在 $Oxy$ 平面上的投影区域 $D$，然后计算 $D$ 上的二重积分。",
            "统一陈述：若 $S$ 由 $z=g(x,y)$ 给出，$p=g_x$，$q=g_y$，$f(x,y,z)\\to f(x,y,g(x,y))$，投影区域 $D$ 为 $Oxy$ 平面上的投影，$\\mathrm{d}\\sigma=\\mathrm{d}x\\,\\mathrm{d}y$；若由 $y=h(z,x)$ 给出，$p=h_z$，$q=h_x$，$f\\to f(x,h(z,x),z)$，投影到 $Ozx$ 平面，$\\mathrm{d}\\sigma=\\mathrm{d}z\\,\\mathrm{d}x$；若由 $x=j(y,z)$ 给出，$p=j_y$，$q=j_z$，$f\\to f(j(y,z),y,z)$，投影到 $Oyz$ 平面，$\\mathrm{d}\\sigma=\\mathrm{d}y\\,\\mathrm{d}z$。",
            "核心思想与步骤：把积分转换到一个合适的平面区域 $D$，并引入面积微元修正因子 $\\sqrt{1+p^2+q^2}$ 来补偿曲面的斜率变化。步骤：1. 选取适当的投影区域 $D$；2. 用曲面方程代换 $x,y,z$ 之间的关系；3. 计算变换因子 $\\sqrt{1+p^2+q^2}$；4. 在 $D$ 上计算二重积分。"
          ],
          "formulas": [
            "\\iint_S f(x,y,z)\\,\\mathrm{d}S=\\iint_D f(x,y,g(x,y))\\sqrt{1+g_x^2+g_y^2}\\,\\mathrm{d}\\sigma",
            "\\iint_S f(x,y,z)\\,\\mathrm{d}S=\\iint_D f(x,y,z)\\sqrt{1+p^2+q^2}\\,\\mathrm{d}\\sigma",
            "z=g(x,y):\\ p=g_x,\\ q=g_y,\\ \\mathrm{d}\\sigma=\\mathrm{d}x\\,\\mathrm{d}y;\\qquad y=h(z,x):\\ p=h_z,\\ q=h_x,\\ \\mathrm{d}\\sigma=\\mathrm{d}z\\,\\mathrm{d}x;\\qquad x=j(y,z):\\ p=j_y,\\ q=j_z,\\ \\mathrm{d}\\sigma=\\mathrm{d}y\\,\\mathrm{d}z"
          ],
          "exampleIds": [
            "pe-8-4-01",
            "pe-8-4-02"
          ],
          "source": "chap8-4.pdf",
          "pages": "第 5–6 页"
        },
        {
          "id": "pc-8-4-04",
          "sectionId": "pk-8-4",
          "kind": "theorem",
          "title": "定理 1.2：第一型曲面积分的转换公式——参数曲面",
          "brief": "设 $S$：$x=x(u,v),y=y(u,v),z=z(u,v)$，$(u,v)\\in D$，则 $\\mathrm{d}S=\\sqrt{EG-F^2}\\,\\mathrm{d}u\\,\\mathrm{d}v$，其中 $E=x_u^2+y_u^2+z_u^2$，$F=x_ux_v+y_uy_v+z_uz_v$，$G=x_v^2+y_v^2+z_v^2$；用向量记号 $\\sqrt{EG-F^2}=\\|\\boldsymbol{r}_u\\times\\boldsymbol{r}_v\\|$。",
          "body": [
            "由第七章 §4 的讨论知曲面的面积元素为 $\\mathrm{d}S=\\sqrt{EG-F^2}\\,\\mathrm{d}u\\,\\mathrm{d}v$，于是曲面积分等于参数平面区域 $D$ 上的二重积分；右侧积分区域 $D$ 位于 $Ouv$ 平面，根据其形状再选用合适的二重积分计算方法。",
            "更美观的写法需要辅助命题：设向量 $\\boldsymbol{a}$ 与 $\\boldsymbol{b}$ 夹角为 $\\theta$，由 $\\|\\boldsymbol{a}\\times\\boldsymbol{b}\\|=\\|\\boldsymbol{a}\\|\\|\\boldsymbol{b}\\|\\sin\\theta$ 与 $(\\boldsymbol{a}\\cdot\\boldsymbol{b})^2=\\|\\boldsymbol{a}\\|^2\\|\\boldsymbol{b}\\|^2\\cos^2\\theta$，利用 $\\sin^2\\theta=1-\\cos^2\\theta$ 得 $\\|\\boldsymbol{a}\\times\\boldsymbol{b}\\|^2=\\|\\boldsymbol{a}\\|^2\\|\\boldsymbol{b}\\|^2-(\\boldsymbol{a}\\cdot\\boldsymbol{b})^2$，即叉积的模长只需通过内积即可算出。",
            "记 $\\boldsymbol{r}(u,v)=(x(u,v),y(u,v),z(u,v))$，两个切向量为 $\\boldsymbol{r}_u$ 与 $\\boldsymbol{r}_v$，而 $E=\\boldsymbol{r}_u\\cdot\\boldsymbol{r}_u$，$F=\\boldsymbol{r}_u\\cdot\\boldsymbol{r}_v$，$G=\\boldsymbol{r}_v\\cdot\\boldsymbol{r}_v$，套用上述公式得 $\\sqrt{EG-F^2}=\\|\\boldsymbol{r}_u\\times\\boldsymbol{r}_v\\|$，从而 $\\mathrm{d}S=\\|\\boldsymbol{r}_u\\times\\boldsymbol{r}_v\\|\\,\\mathrm{d}u\\,\\mathrm{d}v$。",
            "几何直观：$\\boldsymbol{r}_u$ 与 $\\boldsymbol{r}_v$ 描述曲面在一点沿两个参数方向的变化趋势（都在切平面上）；$\\boldsymbol{r}_u\\times\\boldsymbol{r}_v$ 是垂直于切平面的法向量 $\\boldsymbol{n}$，其模长等于两个切向量张成的平行四边形的面积，$\\mathrm{d}S$ 由此反映参数平面上的微小区域在曲面上的实际面积。"
          ],
          "formulas": [
            "\\mathrm{d}S=\\sqrt{EG-F^2}\\,\\mathrm{d}u\\,\\mathrm{d}v,\\qquad E=x_u^2+y_u^2+z_u^2,\\quad F=x_ux_v+y_uy_v+z_uz_v,\\quad G=x_v^2+y_v^2+z_v^2",
            "\\iint_S f(x,y,z)\\,\\mathrm{d}S=\\iint_D f(x(u,v),y(u,v),z(u,v))\\sqrt{EG-F^2}\\,\\mathrm{d}u\\,\\mathrm{d}v",
            "\\|\\boldsymbol{a}\\times\\boldsymbol{b}\\|^2=\\|\\boldsymbol{a}\\|^2\\|\\boldsymbol{b}\\|^2-(\\boldsymbol{a}\\cdot\\boldsymbol{b})^2=(\\boldsymbol{a}\\cdot\\boldsymbol{a})(\\boldsymbol{b}\\cdot\\boldsymbol{b})-(\\boldsymbol{a}\\cdot\\boldsymbol{b})^2",
            "\\sqrt{EG-F^2}=\\|\\boldsymbol{r}_u\\times\\boldsymbol{r}_v\\|,\\qquad \\mathrm{d}S=\\|\\boldsymbol{r}_u\\times\\boldsymbol{r}_v\\|\\,\\mathrm{d}u\\,\\mathrm{d}v",
            "\\iint_S f(x,y,z)\\,\\mathrm{d}S=\\iint_D f(x(u,v),y(u,v),z(u,v))\\|\\boldsymbol{r}_u\\times\\boldsymbol{r}_v\\|\\,\\mathrm{d}u\\,\\mathrm{d}v"
          ],
          "exampleIds": [
            "pe-8-4-02",
            "pe-8-4-03",
            "pe-8-4-04"
          ],
          "source": "chap8-4.pdf",
          "pages": "第 6–7 页"
        },
        {
          "id": "pc-8-4-05",
          "sectionId": "pk-8-4",
          "kind": "formula",
          "title": "第一型曲面积分的对称性",
          "brief": "当曲面 $S$ 关于 $Ozx$ 平面对称且 $f$ 关于 $y$ 为偶函数时，$\\iint_S f\\,\\mathrm{d}S=2\\iint_{S_1}f\\,\\mathrm{d}S$（$S_1$ 为 $y\\geqslant0$ 的一半）；$f$ 关于 $y$ 为奇函数时积分为 $0$。关于其他坐标平面对称的情形类似。",
          "body": [
            "由例 1.4 的计算过程可以看出：积分曲面 $S$ 关于 $Ozx$ 平面对称，被积函数 $x^2+y^2+z^2$ 关于 $y$ 是偶函数，故整个曲面上的积分等于 $S_1$ 上积分的两倍；若被积函数换成关于 $y$ 的奇函数，则积分必为零。",
            "当曲面关于其他两个坐标平面对称、被积函数关于相应自变量有奇偶性时，请读者写出类似的简化计算公式。这一性质和当初讲二重积分、三重积分的对称性时结果基本一样。",
            "讲义提出的问题（未作解答）：第一型曲面积分的对称性结论和三重积分的对称性结论完全一致，那么哪些地方不同呢？"
          ],
          "formulas": [
            "\\iint_S f(x,y,z)\\,\\mathrm{d}S=2\\iint_{S_1}f(x,y,z)\\,\\mathrm{d}S\\quad(S\\ \\text{关于}\\ Ozx\\ \\text{平面对称},\\ f\\ \\text{关于}\\ y\\ \\text{为偶函数})",
            "\\iint_S f(x,y,z)\\,\\mathrm{d}S=0\\quad(S\\ \\text{关于}\\ Ozx\\ \\text{平面对称},\\ f\\ \\text{关于}\\ y\\ \\text{为奇函数})"
          ],
          "exampleIds": [
            "pe-8-4-02"
          ],
          "source": "chap8-4.pdf",
          "pages": "第 10 页"
        }
      ],
      "examples": [
        {
          "id": "pe-8-4-01",
          "sectionId": "pk-8-4",
          "label": "例 1",
          "problem": "求曲面积分 $I=\\iint_S x^2y^2\\,\\mathrm{d}S$，其中 $S$ 为上半球面 $z=\\sqrt{R^2-x^2-y^2}$，$x^2+y^2\\leqslant R^2$。",
          "solution": [
            "$S$ 在 $Oxy$ 平面上的投影区域为 $D$：$x^2+y^2\\leqslant R^2$。又 $z_x=-\\dfrac{x}{\\sqrt{R^2-x^2-y^2}}$，$z_y=-\\dfrac{y}{\\sqrt{R^2-x^2-y^2}}$，所以 $\\sqrt{1+z_x^2+z_y^2}=\\dfrac{R}{\\sqrt{R^2-x^2-y^2}}$，即 $\\mathrm{d}S=\\dfrac{R}{\\sqrt{R^2-x^2-y^2}}\\,\\mathrm{d}\\sigma$。",
            "$\\displaystyle I=\\iint_D x^2y^2\\frac{R}{\\sqrt{R^2-x^2-y^2}}\\,\\mathrm{d}\\sigma=R\\int_0^{2\\pi}\\mathrm{d}\\theta\\int_0^R\\frac{r^5\\cos^2\\theta\\sin^2\\theta}{\\sqrt{R^2-r^2}}\\,\\mathrm{d}r$，其中令 $r=R\\sin t$，",
            "$\\displaystyle\\int_0^R\\frac{r^5}{\\sqrt{R^2-r^2}}\\,\\mathrm{d}r=\\int_0^{\\pi/2}R^5\\sin^5t\\,\\mathrm{d}t=\\frac{8}{15}R^5$，$\\displaystyle\\int_0^{2\\pi}\\cos^2\\theta\\sin^2\\theta\\,\\mathrm{d}\\theta=\\int_0^{2\\pi}\\cos^2\\theta(1-\\cos^2\\theta)\\,\\mathrm{d}\\theta=\\frac{\\pi}{4}$。",
            "所以 $I=R\\cdot\\dfrac{\\pi}{4}\\cdot\\dfrac{8}{15}R^5=\\dfrac{2}{15}\\pi R^6$。"
          ],
          "answer": "$I=\\dfrac{2}{15}\\pi R^6$",
          "source": "chap8-4.pdf",
          "pages": "第 8 页"
        },
        {
          "id": "pe-8-4-02",
          "sectionId": "pk-8-4",
          "label": "例 2",
          "problem": "求曲面积分 $I=\\iint_S(x^2+y^2+z^2)\\,\\mathrm{d}S$，其中 $S$ 为圆柱面 $x^2+y^2=R^2$，$0\\leqslant z\\leqslant H$（不包括上、下面）。",
          "solution": [
            "方法一（函数图像曲面）：对 $S$ 上的点，不论 $x,y$ 在圆周上取什么值，$z$ 总可取 $[0,H]$ 中任意值，因此这张曲面不能用 $z=f(x,y)$ 的形式给出，只能写成 $y=h(z,x)$ 或 $x=g(y,z)$ 的形式——不能以 $x,y$ 作为自变量形成合法的二元函数。采用 $y=h(z,x)$ 的形式，$S$ 由两个曲面组成：$S_1$：$y=\\sqrt{R^2-x^2}$ 与 $S_2$：$y=-\\sqrt{R^2-x^2}$（$-R\\leqslant x\\leqslant R$，$0\\leqslant z\\leqslant H$）。不论在 $S_1$ 或 $S_2$ 上，都有 $\\sqrt{1+y_x^2+y_z^2}=\\sqrt{1+\\dfrac{x^2}{y^2}}=\\dfrac{R}{\\sqrt{R^2-x^2}}$，从而 $\\mathrm{d}S=\\dfrac{R}{\\sqrt{R^2-x^2}}\\,\\mathrm{d}\\sigma$（注意此时 $\\mathrm{d}\\sigma=\\mathrm{d}z\\,\\mathrm{d}x$）。",
            "令 $D$ 为它们在 $Ozx$ 平面上的投影区域：矩形 $-R\\leqslant x\\leqslant R$，$0\\leqslant z\\leqslant H$，则 $\\displaystyle I=2\\iint_D(x^2+y^2+z^2)\\frac{R}{\\sqrt{R^2-x^2}}\\,\\mathrm{d}z\\,\\mathrm{d}x$（关于 $Ozx$ 平面对称的两个面上的曲面积分最终一样）",
            "$\\displaystyle=2R\\int_0^H(R^2+z^2)\\,\\mathrm{d}z\\int_{-R}^R\\frac{\\mathrm{d}x}{\\sqrt{R^2-x^2}}=2R\\pi H\\left(R^2+\\frac{H^2}{3}\\right)$。",
            "方法二（参数方程，用柱坐标）：$x=R\\cos\\theta$，$y=R\\sin\\theta$，$z=z$（$0\\leqslant\\theta<2\\pi$，$0\\leqslant z\\leqslant H$），把 $\\theta,z$ 看作参数，可算出 $\\sqrt{EG-F^2}=R$，于是 $\\mathrm{d}S=R\\,\\mathrm{d}\\theta\\,\\mathrm{d}z$。由公式得 $\\displaystyle I=\\int_0^{2\\pi}\\mathrm{d}\\theta\\int_0^H(R^2+z^2)R\\,\\mathrm{d}z=2\\pi RH\\left(R^2+\\frac{H^2}{3}\\right)$。",
            "对称性讨论：积分曲面 $S$ 关于 $Ozx$ 平面对称，被积函数关于 $y$ 是偶函数，从计算过程不难看出 $\\iint_S(x^2+y^2+z^2)\\,\\mathrm{d}S=2\\iint_{S_1}(x^2+y^2+z^2)\\,\\mathrm{d}S$；若换成关于 $y$ 的奇函数，则积分必为零。"
          ],
          "answer": "$I=2\\pi RH\\left(R^2+\\dfrac{H^2}{3}\\right)$",
          "source": "chap8-4.pdf",
          "pages": "第 9–10 页"
        },
        {
          "id": "pe-8-4-03",
          "sectionId": "pk-8-4",
          "label": "例 3",
          "problem": "求螺旋曲面 $\\begin{cases}x=r\\cos\\theta,\\\\ y=r\\sin\\theta,\\\\ z=h\\theta\\end{cases}$（$0\\leqslant r\\leqslant a$，$0\\leqslant\\theta\\leqslant2\\pi$）的面积，其中 $h$ 是正常数。",
          "solution": [
            "在这个例题中 $r,\\theta$ 是参数，有 $x_r=\\cos\\theta$，$x_\\theta=-r\\sin\\theta$，$y_r=\\sin\\theta$，$y_\\theta=r\\cos\\theta$，$z_r=0$，$z_\\theta=h$。进一步计算得到 $E=1$，$F=0$，$G=r^2+h^2$。",
            "利用计算公式，螺旋曲面的面积为",
            "$\\displaystyle S=\\int_0^{2\\pi}\\mathrm{d}\\theta\\int_0^a\\sqrt{EG-F^2}\\,\\mathrm{d}r=\\int_0^{2\\pi}\\mathrm{d}\\theta\\int_0^a\\sqrt{r^2+h^2}\\,\\mathrm{d}r=2\\pi\\left[\\frac{r}{2}\\sqrt{r^2+h^2}+\\frac{h^2}{2}\\ln\\left(r+\\sqrt{r^2+h^2}\\right)\\right]_0^a=\\pi\\left[a\\sqrt{a^2+h^2}+h^2\\ln\\frac{a+\\sqrt{a^2+h^2}}{h}\\right]$。"
          ],
          "answer": "$S=\\pi\\left[a\\sqrt{a^2+h^2}+h^2\\ln\\dfrac{a+\\sqrt{a^2+h^2}}{h}\\right]$",
          "source": "chap8-4.pdf",
          "pages": "第 11 页"
        },
        {
          "id": "pe-8-4-04",
          "sectionId": "pk-8-4",
          "label": "例 4",
          "problem": "求面密度为常数 $\\rho$ 的均匀球面 $S$：$x^2+y^2+z^2=R^2$ 对位于点 $P(0,0,l)$（$0<l\\neq R$）处的单位质点的引力。",
          "solution": [
            "引力公式的推导（讲义注明不会考）：面积元素 $\\mathrm{d}S$ 的质量 $\\mathrm{d}m=\\rho\\,\\mathrm{d}S$，它与质点 $P$ 的距离 $r=\\sqrt{x^2+y^2+(z-l)^2}$，对单位质点的引力大小 $\\mathrm{d}F=G\\dfrac{\\rho\\,\\mathrm{d}S}{r^2}$（$G$ 为万有引力常数）。引力方向 $(x,y,z-l)$ 与 $z$ 轴夹角余弦 $\\cos\\alpha=\\dfrac{z-l}{r}$，故 $\\mathrm{d}F_z=G\\dfrac{\\rho(z-l)}{r^3}\\,\\mathrm{d}S$。",
            "由对称性知引力在三个方向的分量是 $F_x=0$，$F_y=0$，以及 $\\displaystyle F_z=G\\rho\\iint_S\\frac{z-l}{\\left(\\sqrt{x^2+y^2+(z-l)^2}\\right)^3}\\,\\mathrm{d}S$。",
            "用参数方程计算此曲面积分。球面的参数方程为 $x=R\\sin\\varphi\\cos\\theta$，$y=R\\sin\\varphi\\sin\\theta$，$z=R\\cos\\varphi$，$D$：$0\\leqslant\\varphi\\leqslant\\pi$，$0\\leqslant\\theta<2\\pi$。由此算出 $E=R^2$，$F=0$，$G=R^2\\sin^2\\varphi$，因而 $\\sqrt{EG-F^2}=R^2|\\sin\\varphi|$。又这时 $x^2+y^2+(z-l)^2=R^2+l^2-2Rl\\cos\\varphi$，所以",
            "$\\displaystyle F_z=G\\rho\\iint_D\\frac{R\\cos\\varphi-l}{(R^2+l^2-2Rl\\cos\\varphi)^{3/2}}R^2|\\sin\\varphi|\\,\\mathrm{d}\\theta\\,\\mathrm{d}\\varphi=2\\pi G\\rho R^2\\int_0^\\pi\\frac{(R\\cos\\varphi-l)\\sin\\varphi}{(R^2+l^2-2Rl\\cos\\varphi)^{3/2}}\\,\\mathrm{d}\\varphi$。",
            "用分部积分法，$\\displaystyle\\int_0^\\pi\\frac{(R\\cos\\varphi-l)\\sin\\varphi}{(R^2+l^2-2Rl\\cos\\varphi)^{3/2}}\\,\\mathrm{d}\\varphi=-\\frac{1}{Rl}\\int_0^\\pi(R\\cos\\varphi-l)\\,\\mathrm{d}\\left(\\frac{1}{\\sqrt{R^2+l^2-2Rl\\cos\\varphi}}\\right)=-\\frac{1}{Rl}\\left[\\frac{R\\cos\\varphi-l}{\\sqrt{R^2+l^2-2Rl\\cos\\varphi}}\\right]_0^\\pi-\\frac{1}{Rl^2}\\left[\\sqrt{R^2+l^2-2Rl\\cos\\varphi}\\right]_0^\\pi$，其值为 $-\\dfrac{2}{l^2}$（当 $l>R$ 时）或 $0$（当 $0<l<R$ 时）。",
            "代入上式得 $\\displaystyle F_z=\\begin{cases}-G\\dfrac{4\\pi R^2\\rho}{l^2},&l>R,\\\\0,&0<l<R.\\end{cases}$ 这表明：质点位于球外时，所受引力等于把球面质量 $4\\pi R^2\\rho$ 全部集中在球心时球心对质点的引力；质点位于球内时，不受球面的引力。"
          ],
          "answer": "$F_x=F_y=0$，$F_z=\\begin{cases}-G\\dfrac{4\\pi R^2\\rho}{l^2},&l>R,\\\\0,&0<l<R.\\end{cases}$",
          "editorNote": "本题的引力推导过程可跳过；分部积分中两个方括号项之间为减号，复核无误（l>R 时第一项为 0、第二项为 -2/l^2；0<l<R 时两项相互抵消）。",
          "source": "chap8-4.pdf",
          "pages": "第 11–13 页"
        }
      ]
    },
    {
      "id": "pk-8-5",
      "chapterId": "pk-ch8",
      "number": "8.5",
      "title": "第二型曲面积分",
      "intro": "本节先补讲上学期未讲的曲面论初步：曲面的显式、隐式与参数表示，正则曲面的条件 $\\boldsymbol{r}_u\\times\\boldsymbol{r}_v\\neq\\mathbf{0}$，以及隐函数、显函数、参数方程三种形式下曲面的切平面方程与法向量（含雅可比行列式表示）。然后从流体通过曲面的流量引入与曲面取向有关的第二型曲面积分：先讨论双侧曲面与单侧曲面（默比乌斯带），给出定义 $\\iint_S\\boldsymbol{F}\\cdot\\boldsymbol{n}\\,\\mathrm{d}S$ 及其性质，写成第一型形式与坐标形式 $\\iint_S P\\,\\mathrm{d}y\\,\\mathrm{d}z+Q\\,\\mathrm{d}z\\,\\mathrm{d}x+R\\,\\mathrm{d}x\\,\\mathrm{d}y$，最后给出把第二型曲面积分化为第一型曲面积分、再化为二重积分的计算公式（函数曲面与参数曲面）并用一系列例子说明。",
      "sources": [
        "chap8-5.pdf"
      ],
      "cards": [
        {
          "id": "pc-8-5-01",
          "sectionId": "pk-8-5",
          "kind": "definition",
          "title": "定义 1.1：曲面及其参数表示",
          "brief": "若平面区域 $D$ 上有三个连续函数 $x(u,v),y(u,v),z(u,v)$，则由 $x=x(u,v),y=y(u,v),z=z(u,v)$ 确定的点 $(x,y,z)$ 组成的集合称作一个曲面，该方程称为参数方程，$(u,v)$ 称为参数；也可用向量表示 $\\boldsymbol{r}=\\boldsymbol{r}(u,v)$。从映射观点看，曲面是平面区域 $D$ 到 $\\mathbb{R}^3$ 中连续映射的像。",
          "body": [
            "曲面的显式表示：二元连续函数 $z=f(x,y)$ 的图形；隐式表示：满足方程 $F(x,y,z)=0$ 的解在空间中形成的集合，例如 $x^2+y^2+z^2-R^2=0$ 表示以原点为中心、$R$ 为半径的球面。显式或隐式表示总把某一坐标看作另外两个坐标的函数，这虽自然，却带来许多不便。",
            "最一般也最方便的表示曲面的方法是参数表示法：把曲面看作由两个自由参数确定的空间点集合，例如球面 $x=R\\sin\\varphi\\cos\\theta$，$y=R\\sin\\varphi\\sin\\theta$，$z=R\\cos\\varphi$（$0\\leqslant\\varphi\\leqslant\\pi$，$0\\leqslant\\theta<2\\pi$）。",
            "退化情形：若 $x(u,v),y(u,v),z(u,v)$ 都是常数函数，例如 $\\boldsymbol{r}(u,v)=(1,2,3)$，则“曲面”退化为一点；若某个分量只依赖于一个参数，例如 $\\boldsymbol{r}(u,v)=(u,u^2,u^3)$，$v$ 不出现，则得到的是一条空间曲线而非曲面。这说明仅靠连续性不足以保证映射的像是“真正的”曲面，还需要额外的非退化条件。"
          ],
          "formulas": [
            "\\begin{cases}x=x(u,v),\\\\ y=y(u,v),\\\\ z=z(u,v)\\end{cases}\\quad(u,v)\\in D,\\qquad \\boldsymbol{r}=\\boldsymbol{r}(u,v)\\equiv(x(u,v),y(u,v),z(u,v))",
            "x^2+y^2+z^2-R^2=0\\quad(\\text{球面的隐式表示})",
            "\\begin{cases}x=R\\sin\\varphi\\cos\\theta,\\\\ y=R\\sin\\varphi\\sin\\theta,\\\\ z=R\\cos\\varphi,\\end{cases}\\quad 0\\leqslant\\varphi\\leqslant\\pi,\\ 0\\leqslant\\theta<2\\pi"
          ],
          "exampleIds": [],
          "source": "chap8-5.pdf",
          "pages": "第 3–4 页"
        },
        {
          "id": "pc-8-5-02",
          "sectionId": "pk-8-5",
          "kind": "definition",
          "title": "定义 1.2：正则曲面",
          "brief": "为保证曲面不退化，要求：1. 参数与曲面上的点一一对应；2. $x(u,v),y(u,v),z(u,v)$ 在 $D$ 上有连续的一阶偏导数，且对所有 $(u,v)\\in D$，$\\boldsymbol{r}_u$ 与 $\\boldsymbol{r}_v$ 不共线，即 $\\boldsymbol{r}_u\\times\\boldsymbol{r}_v\\neq\\mathbf{0}$。满足此条件的光滑曲面称为正则曲面。",
          "body": [
            "第 2 个条件实际上保证了曲面处处有切平面（$\\boldsymbol{r}_u\\times\\boldsymbol{r}_v$ 就是切平面的法向量）。请读者自行探索前面两个退化的例子是如何违背正则性要求的。",
            "讲义约定：以后如无特别声明，默认所有曲面都是正则曲面（讲义原文误写为“曲线”）。球面在两个极点 $\\varphi=0,\\pi$ 处参数化失去一一对应性，这种局部退化在计算上一般可以忽略，仍视为正则曲面。"
          ],
          "formulas": [
            "\\boldsymbol{r}_u=(x_u,y_u,z_u),\\qquad \\boldsymbol{r}_v=(x_v,y_v,z_v),\\qquad \\boldsymbol{r}_u\\times\\boldsymbol{r}_v\\neq\\mathbf{0}"
          ],
          "exampleIds": [
            "pe-8-5-01",
            "pe-8-5-02"
          ],
          "source": "chap8-5.pdf",
          "pages": "第 5 页"
        },
        {
          "id": "pc-8-5-03",
          "sectionId": "pk-8-5",
          "kind": "theorem",
          "title": "命题 1.1：隐函数方程确定的曲面的法向量、切平面与法线",
          "brief": "设曲面 $S$：$F(x,y,z)=0$，$P_0(x_0,y_0,z_0)\\in S$，$F$ 在 $P_0$ 附近可微且 $F_x,F_y,F_z$ 在 $P_0$ 处不全为零，则 $\\boldsymbol{n}=(F_x,F_y,F_z)|_{P_0}$ 与 $S$ 上过 $P_0$ 的一切曲线在 $P_0$ 处的切线垂直，即为法向量；切平面方程为 $F_x(x-x_0)+F_y(y-y_0)+F_z(z-z_0)=0$。显函数 $z=f(x,y)$ 情形法向量为 $(f_x,f_y,-1)$。",
          "body": [
            "基本概念：给定曲面 $S$ 及其上一点 $P_0$，若 $S$ 上过 $P_0$ 的一切（位于 $S$ 上的）曲线在 $P_0$ 处的切线都在同一平面上，则称此平面为切平面；过 $P_0$ 而与切平面垂直的直线称为法线；法线的方向称为法方向；切平面的法向量也称为曲面在该点处的法向量（一个平面有多个法向量，但都共线）。",
            "证明：考虑 $S$ 上过 $P_0$ 的任意一条光滑曲线 $l$：$x=\\varphi(t)$，$y=\\psi(t)$，$z=\\omega(t)$，则有恒等式 $F(\\varphi(t),\\psi(t),\\omega(t))\\equiv0$。设 $P_0$ 对应 $t_0$，两端在 $t_0$ 处对 $t$ 求导，由复合函数求导公式得 $F_x\\varphi'(t_0)+F_y\\psi'(t_0)+F_z\\omega'(t_0)=0$，而 $(\\varphi'(t_0),\\psi'(t_0),\\omega'(t_0))$ 是 $l$ 在 $P_0$ 处的切向量，故 $\\boldsymbol{n}$ 与之垂直。由 $l$ 的任意性得证。",
            "命题说明过 $P_0$ 的任意曲线的切线都与同一向量 $\\boldsymbol{n}$ 垂直，因而所有切线在同一平面上，此平面即切平面。由平面的点法式方程与直线的标准方程即可写出切平面与法线方程。",
            "显函数情形：把 $z=f(x,y)$ 改写成 $F(x,y,z)=f(x,y)-z=0$，于是在 $P_0(x_0,y_0,f(x_0,y_0))$ 处法向量为 $(f_x(x_0,y_0),f_y(x_0,y_0),-1)$，相应写出切平面与法线方程。"
          ],
          "formulas": [
            "\\boldsymbol{n}=(F_x(x_0,y_0,z_0),\\,F_y(x_0,y_0,z_0),\\,F_z(x_0,y_0,z_0))",
            "F_x(x_0,y_0,z_0)(x-x_0)+F_y(x_0,y_0,z_0)(y-y_0)+F_z(x_0,y_0,z_0)(z-z_0)=0",
            "\\frac{x-x_0}{F_x(x_0,y_0,z_0)}=\\frac{y-y_0}{F_y(x_0,y_0,z_0)}=\\frac{z-z_0}{F_z(x_0,y_0,z_0)}",
            "\\boldsymbol{n}=(f_x(x_0,y_0),\\,f_y(x_0,y_0),\\,-1),\\qquad f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0)-(z-z_0)=0",
            "\\frac{x-x_0}{f_x(x_0,y_0)}=\\frac{y-y_0}{f_y(x_0,y_0)}=\\frac{z-z_0}{-1}"
          ],
          "exampleIds": [
            "pe-8-5-03"
          ],
          "source": "chap8-5.pdf",
          "pages": "第 7–8 页"
        },
        {
          "id": "pc-8-5-04",
          "sectionId": "pk-8-5",
          "kind": "formula",
          "title": "参数方程确定的曲面：法向量与切平面（1.2.3 与 1.3 汇总）",
          "brief": "参数曲线 $l_1$：$\\boldsymbol{r}(u,v_0)$ 与 $l_2$：$\\boldsymbol{r}(u_0,v)$ 的切向量分别为 $\\boldsymbol{r}_u$ 与 $\\boldsymbol{r}_v$，法向量 $\\boldsymbol{n}=\\boldsymbol{r}_u\\times\\boldsymbol{r}_v=\\left(\\dfrac{\\mathrm{D}(y,z)}{\\mathrm{D}(u,v)},\\dfrac{\\mathrm{D}(z,x)}{\\mathrm{D}(u,v)},\\dfrac{\\mathrm{D}(x,y)}{\\mathrm{D}(u,v)}\\right)$，单位法向量 $\\boldsymbol{n}_0=\\dfrac{\\boldsymbol{r}_u\\times\\boldsymbol{r}_v}{|\\boldsymbol{r}_u\\times\\boldsymbol{r}_v|}$；切平面方程 $(\\boldsymbol{r}-\\boldsymbol{r}_0)\\cdot\\boldsymbol{n}=0$，也可写成行列式形式。",
          "body": [
            "设正则曲面 $S$：$\\boldsymbol{r}(u,v)$，$(u,v)\\in D$，点 $(u_0,v_0)$ 对应 $P_0(x_0,y_0,z_0)$。为求法方向，考虑曲面上过 $P_0$ 的两条特殊曲线（参数曲线）$l_1$：$x=x(u,v_0)$，$y=y(u,v_0)$，$z=z(u,v_0)$ 与 $l_2$：$x=x(u_0,v)$，$y=y(u_0,v)$，$z=z(u_0,v)$，它们在 $P_0$ 处的切向量分别是 $\\boldsymbol{r}_u|_{(u_0,v_0)}$ 与 $\\boldsymbol{r}_v|_{(u_0,v_0)}$。",
            "法向量 $\\boldsymbol{n}$ 与 $\\boldsymbol{r}_u$ 及 $\\boldsymbol{r}_v$ 都垂直，于是 $\\boldsymbol{n}=\\boldsymbol{r}_u\\times\\boldsymbol{r}_v=(y_uz_v-z_uy_v,\\ z_ux_v-x_uz_v,\\ x_uy_v-y_ux_v)$。用雅可比行列式表示，三个分量恰好是 $\\dfrac{\\mathrm{D}(y,z)}{\\mathrm{D}(u,v)}$，$\\dfrac{\\mathrm{D}(z,x)}{\\mathrm{D}(u,v)}$，$\\dfrac{\\mathrm{D}(x,y)}{\\mathrm{D}(u,v)}$。",
            "切平面方程（点法式）$(\\boldsymbol{r}-\\boldsymbol{r}_0)\\cdot\\boldsymbol{n}=0$，其中 $\\boldsymbol{r}_0=(x_0,y_0,z_0)$，$\\boldsymbol{r}=(x,y,z)$ 为动点；也可用混合积的坐标表示写成三阶行列式等于零。许多场合要考虑单位法向量 $\\boldsymbol{n}_0$。",
            "讲义强调：参数方程确定的曲面对后面的第二型曲面积分尤其重要。这些结果广泛用于微分几何、计算机图形学、物理模拟等领域。"
          ],
          "formulas": [
            "\\boldsymbol{n}=\\boldsymbol{r}_u\\times\\boldsymbol{r}_v=\\left|\\begin{matrix}\\mathbf{i}&\\mathbf{j}&\\mathbf{k}\\\\ x_u&y_u&z_u\\\\ x_v&y_v&z_v\\end{matrix}\\right|=(y_uz_v-z_uy_v,\\;z_ux_v-x_uz_v,\\;x_uy_v-y_ux_v)",
            "\\boldsymbol{n}=\\left(\\frac{\\mathrm{D}(y,z)}{\\mathrm{D}(u,v)},\\;\\frac{\\mathrm{D}(z,x)}{\\mathrm{D}(u,v)},\\;\\frac{\\mathrm{D}(x,y)}{\\mathrm{D}(u,v)}\\right),\\qquad \\frac{\\mathrm{D}(y,z)}{\\mathrm{D}(u,v)}=\\left|\\begin{matrix}y_u&y_v\\\\ z_u&z_v\\end{matrix}\\right|",
            "\\boldsymbol{n}_0=\\frac{\\boldsymbol{r}_u\\times\\boldsymbol{r}_v}{|\\boldsymbol{r}_u\\times\\boldsymbol{r}_v|}",
            "(\\boldsymbol{r}-\\boldsymbol{r}_0)\\cdot(\\boldsymbol{r}_u\\times\\boldsymbol{r}_v)=\\left|\\begin{matrix}x-x_0&y-y_0&z-z_0\\\\ x_u&y_u&z_u\\\\ x_v&y_v&z_v\\end{matrix}\\right|=0"
          ],
          "exampleIds": [
            "pe-8-5-03"
          ],
          "source": "chap8-5.pdf",
          "pages": "第 8–11 页"
        },
        {
          "id": "pc-8-5-05",
          "sectionId": "pk-8-5",
          "kind": "definition",
          "title": "双侧曲面与单侧曲面（可定向与不可定向）",
          "brief": "在曲面 $S$ 上每点选定单位法向量 $\\boldsymbol{n}(P)$，让 $P$ 沿曲面连续移动并保持法向量连续变化：若沿任意路径返回原点时法向量方向都不变，则 $S$ 为双侧曲面（可定向曲面）；若存在路径使法向量翻转，则为单侧曲面（不可定向曲面）。双侧曲面的两个侧可由法向量的两个指向表示：$z=f(x,y)$ 取 $(-f_x,-f_y,1)$ 为上侧、取 $(f_x,f_y,-1)$ 为下侧；封闭曲面则分外侧与内侧。",
          "body": [
            "第二型曲面积分与第二型曲线积分一样具有方向性：若约定流体通过截面流向某一侧的流量为正，流向相反一侧则为负，因此要求曲面能区分两侧。通常曲面总有两侧（纸有正反两面，球面有里外两侧），可以在两侧各涂一种颜色而不经过边缘无法从一侧到达另一侧；但并非所有曲面都能如此。",
            "默比乌斯带：把长方形纸条 $ABCD$ 一端 $AB$ 固定，$CD$ 端扭转 $180^\\circ$ 后将 $B$ 与 $D$、$A$ 与 $C$ 粘合，得到的带子无法用两种颜色连续着色而使表面不在某处改换颜色，这种曲面称为单侧曲面。它只有一条边界、只有一个面。",
            "对曲面 $z=f(x,y)$（$f$ 在 $D$ 上有一阶连续偏导数），每点有两个法向量 $(f_x,f_y,-1)$ 与 $(-f_x,-f_y,1)$：前者第三个坐标小于 0，指向下方；后者指向上方。这是判断方向常用技巧。",
            "双侧曲面（如球面、圆柱面）可以明确区分“上下”或“里外”，可以连续定义法向量使其在任何路径上都不会翻转；单侧曲面沿着它移动一圈后会“翻转”到另一面，实际上只有一个连续的表面。"
          ],
          "formulas": [
            "\\begin{cases}x=\\left(R+u\\cos\\dfrac{\\theta}{2}\\right)\\cos\\theta,\\\\ y=\\left(R+u\\cos\\dfrac{\\theta}{2}\\right)\\sin\\theta,\\\\ z=u\\sin\\dfrac{\\theta}{2},\\end{cases}\\quad \\theta\\in[0,2\\pi]",
            "(f_x,f_y,-1)\\ \\text{指向下方},\\qquad (-f_x,-f_y,1)\\ \\text{指向上方}"
          ],
          "exampleIds": [
            "pe-8-5-04",
            "pe-8-5-05",
            "pe-8-5-06"
          ],
          "source": "chap8-5.pdf",
          "pages": "第 12–14 页"
        },
        {
          "id": "pc-8-5-06",
          "sectionId": "pk-8-5",
          "kind": "definition",
          "title": "定义 2.1：第二型曲面积分（对坐标的曲面积分）",
          "brief": "设 $S$ 是分片光滑的双侧曲面并在其上选定一侧，单位法向量为 $\\boldsymbol{n}(x,y,z)$，向量函数 $\\boldsymbol{F}(x,y,z)$ 定义在 $S$ 上。把 $S$ 分成 $n$ 个小曲面片 $\\Delta S_i$，任取 $(\\xi_i,\\eta_i,\\zeta_i)$，若 $\\lim_{\\lambda\\to0}\\sum\\boldsymbol{F}\\cdot\\boldsymbol{n}\\,\\Delta S_i$ 对任意分割与取点总存在，则称此极限为 $\\boldsymbol{F}$ 在 $S$ 上的第二型曲面积分，记作 $\\iint_S\\boldsymbol{F}\\cdot\\boldsymbol{n}\\,\\mathrm{d}S$ 或 $\\iint_S\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}$，其中 $\\mathrm{d}\\boldsymbol{S}=\\boldsymbol{n}\\,\\mathrm{d}S$。",
          "body": [
            "引入（流量问题）：设河道中每点 $(x,y,z)$ 处的水流速度为 $\\boldsymbol{v}=(P(x,y,z),Q(x,y,z),R(x,y,z))$（与时间无关），$S$ 是河道中一个双侧曲面并选定一侧，$M$ 处选定的单位法向量为 $\\boldsymbol{n}(M)$。把 $S$ 分成 $n$ 个小片，在 $\\Delta S_i$ 中任取 $M_i$，单位时间内穿越 $\\Delta S_i$ 沿 $\\boldsymbol{n}(M_i)$ 方向的水流量为 $\\Delta m_i=\\Delta S_i|\\boldsymbol{v}(M_i)|\\cos\\langle\\boldsymbol{v}(M_i),\\boldsymbol{n}(M_i)\\rangle=\\boldsymbol{v}(M_i)\\cdot\\boldsymbol{n}(M_i)\\Delta S_i$（即斜柱体的体积），求和取极限得通过整个曲面沿选定一侧的水流总量 $m$。",
            "从定义可以看出，第二型曲面积分强烈地依赖于曲面 $S$ 的定向，而所谓 $S$ 的定向就是在 $S$ 上选定连续变动的单位法向量 $\\boldsymbol{n}(M)$ 的指向。",
            "存在性：设 $S$ 为分片光滑的双侧曲面，有逐段光滑的边界或为封闭曲面，$\\boldsymbol{F}$ 的三个分量 $P,Q,R$ 为 $S$ 上的连续函数，则在给定了 $S$ 的定向之后，第二型曲面积分 $\\iint_S\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}$ 存在。",
            "性质：线性性；积分曲面的可分割性（$S_1$、$S_2$ 的定向由 $S$ 的定向继承而来）；第二型曲面积分与曲面的定向有关——法向量指向相反时积分值反号。"
          ],
          "formulas": [
            "\\Delta m_i=\\Delta S_i\\,|\\boldsymbol{v}(M_i)|\\cos\\langle\\boldsymbol{v}(M_i),\\boldsymbol{n}(M_i)\\rangle=\\boldsymbol{v}(M_i)\\cdot\\boldsymbol{n}(M_i)\\,\\Delta S_i",
            "m=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}\\boldsymbol{v}(M_i)\\cdot\\boldsymbol{n}(M_i)\\,\\Delta S_i",
            "\\iint_S\\boldsymbol{F}(x,y,z)\\cdot\\boldsymbol{n}(x,y,z)\\,\\mathrm{d}S=\\iint_S\\boldsymbol{F}(x,y,z)\\cdot\\mathrm{d}\\boldsymbol{S},\\qquad \\mathrm{d}\\boldsymbol{S}=\\boldsymbol{n}(x,y,z)\\,\\mathrm{d}S",
            "\\iint_S(k_1\\boldsymbol{F}_1+k_2\\boldsymbol{F}_2)\\cdot\\mathrm{d}\\boldsymbol{S}=k_1\\iint_S\\boldsymbol{F}_1\\cdot\\mathrm{d}\\boldsymbol{S}+k_2\\iint_S\\boldsymbol{F}_2\\cdot\\mathrm{d}\\boldsymbol{S}",
            "\\iint_S\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}=\\iint_{S_1}\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}+\\iint_{S_2}\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S},\\qquad \\iint_{S^+}\\boldsymbol{F}\\cdot\\boldsymbol{n}\\,\\mathrm{d}S=-\\iint_{S^-}\\boldsymbol{F}\\cdot\\boldsymbol{n}\\,\\mathrm{d}S"
          ],
          "exampleIds": [],
          "source": "chap8-5.pdf",
          "pages": "第 14–16 页"
        },
        {
          "id": "pc-8-5-07",
          "sectionId": "pk-8-5",
          "kind": "formula",
          "title": "第二型曲面积分的第一型曲面积分形式与坐标形式",
          "brief": "设 $\\boldsymbol{F}=(P,Q,R)$，单位法向量的方向余弦为 $\\cos\\alpha,\\cos\\beta,\\cos\\gamma$，则 $\\iint_S\\boldsymbol{F}\\cdot\\boldsymbol{n}\\,\\mathrm{d}S=\\iint_S(P\\cos\\alpha+Q\\cos\\beta+R\\cos\\gamma)\\,\\mathrm{d}S=\\iint_SP\\,\\mathrm{d}y\\,\\mathrm{d}z+Q\\,\\mathrm{d}z\\,\\mathrm{d}x+R\\,\\mathrm{d}x\\,\\mathrm{d}y$，其中 $\\mathrm{d}x\\,\\mathrm{d}y:=\\cos\\gamma\\,\\mathrm{d}S$ 等是 $\\mathrm{d}S$ 在坐标平面上的有向投影面积。",
          "body": [
            "$\\cos\\gamma\\,\\mathrm{d}S$ 的几何意义：小片曲面可近似看作垂直于 $\\boldsymbol{n}(M)$ 的一小片平面，$|\\cos\\gamma(M)|\\,\\mathrm{d}S$ 就是 $\\mathrm{d}S$ 在 $Oxy$ 平面上投影的面积；由于 $\\cos\\gamma$ 可正可负，称 $\\cos\\gamma\\,\\mathrm{d}S$ 为有向投影面积，记作 $\\mathrm{d}x\\,\\mathrm{d}y$。其符号依赖于 $\\gamma$：$0\\leqslant\\gamma<\\pi/2$ 时为正，$\\pi/2<\\gamma\\leqslant\\pi$ 时为负。类似地 $\\mathrm{d}y\\,\\mathrm{d}z:=\\cos\\alpha\\,\\mathrm{d}S$，$\\mathrm{d}z\\,\\mathrm{d}x:=\\cos\\beta\\,\\mathrm{d}S$，符号分别依赖于 $\\alpha$ 与 $\\beta$。",
            "任何向量的方向余弦就是同方向单位向量的 3 个坐标；这里默认 $\\boldsymbol{n}$ 是单位法向量，所以方向余弦就是它的坐标。",
            "注意坐标形式与重积分的区别：考虑 $P\\equiv Q\\equiv0$ 的情形 $\\iint_SR(x,y,z)\\,\\mathrm{d}x\\,\\mathrm{d}y$，它与 $Oxy$ 平面内某区域上的二重积分有原则区别——被积函数是三元函数且 $(x,y,z)$ 约束在 $S$ 上取值；二重积分中 $\\mathrm{d}x\\,\\mathrm{d}y$ 表示面积元，总为正，而这里表示有向投影面积，符号由曲面法向量的指向决定。",
            "讲义脚注：这一结果非常类似于第一、二型曲线积分的转化关系 $\\int_{\\widehat{AB}}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y+R\\,\\mathrm{d}z=\\int_{\\widehat{AB}}(P\\cos\\alpha+Q\\cos\\beta+R\\cos\\gamma)\\,\\mathrm{d}s$，但那里的方向余弦是切向量的，这里是法向量的，含义完全不同。"
          ],
          "formulas": [
            "\\iint_S\\boldsymbol{F}\\cdot\\boldsymbol{n}\\,\\mathrm{d}S=\\iint_S(P\\cos\\alpha+Q\\cos\\beta+R\\cos\\gamma)\\,\\mathrm{d}S",
            "\\mathrm{d}x\\,\\mathrm{d}y:=\\cos\\gamma\\,\\mathrm{d}S,\\qquad \\mathrm{d}y\\,\\mathrm{d}z:=\\cos\\alpha\\,\\mathrm{d}S,\\qquad \\mathrm{d}z\\,\\mathrm{d}x:=\\cos\\beta\\,\\mathrm{d}S",
            "\\iint_S\\boldsymbol{F}\\cdot\\boldsymbol{n}\\,\\mathrm{d}S=\\iint_SP\\,\\mathrm{d}y\\,\\mathrm{d}z+Q\\,\\mathrm{d}z\\,\\mathrm{d}x+R\\,\\mathrm{d}x\\,\\mathrm{d}y"
          ],
          "exampleIds": [],
          "source": "chap8-5.pdf",
          "pages": "第 17–18 页"
        },
        {
          "id": "pc-8-5-08",
          "sectionId": "pk-8-5",
          "kind": "method",
          "title": "第二型曲面积分的计算（一）：化为第一型曲面积分，再化为二重积分（$z=f(x,y)$）",
          "brief": "给定 $S$ 的定向即指定了单位法向量 $\\boldsymbol{n}=(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)$，$\\iint_S\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}=\\iint_S(P\\cos\\alpha+Q\\cos\\beta+R\\cos\\gamma)\\,\\mathrm{d}S$。对曲面 $z=f(x,y)$（$(x,y)\\in D$，取上侧/下侧），$\\iint_S\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}=\\pm\\iint_D[P(-f_x)+Q(-f_y)+R]\\,\\mathrm{d}\\sigma$，上侧取“+”，下侧取“−”。",
          "body": [
            "2.3.1 化为第一型曲面积分：若能具体写出曲面 $S$ 指定一侧法向量的方向余弦，第二型曲面积分的计算就归结为第一型曲面积分的计算。一般情况下，先把第二型曲面积分化为第一型曲面积分，再化为二重积分进行计算。",
            "2.3.2 函数曲面 $z=f(x,y)$：此时法向量为 $\\pm(-f_x,-f_y,1)$，“+”号对应上侧，“−”号对应下侧，方向余弦为 $(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)=\\dfrac{\\pm1}{\\sqrt{1+f_x^2+f_y^2}}(-f_x,-f_y,1)$。于是先用坐标形式化为第一型曲面积分，再用 $\\mathrm{d}S=\\sqrt{1+f_x^2+f_y^2}\\,\\mathrm{d}\\sigma$（$\\mathrm{d}\\sigma$ 是 $\\mathrm{d}S$ 在 $Oxy$ 平面上的投影面积）代入，修正因子恰好约去，得到 $D$ 上的二重积分。",
            "若曲面积分中只有一项，例如 $\\iint_SR(x,y,z)\\,\\mathrm{d}x\\,\\mathrm{d}y$，可直接化为投影区域 $D_{xy}$ 上的二重积分 $\\pm\\iint_{D_{xy}}R(x,y,f(x,y))\\,\\mathrm{d}x\\,\\mathrm{d}y$，符号视曲面定向（法向量与 $z$ 轴正向夹锐角还是钝角）而定。讲义强调：这仍是曲面积分记号而不是二重积分，别混淆。"
          ],
          "formulas": [
            "\\iint_S\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}=\\iint_S(P\\cos\\alpha+Q\\cos\\beta+R\\cos\\gamma)\\,\\mathrm{d}S",
            "(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)=\\frac{\\pm1}{\\sqrt{1+f_x^2+f_y^2}}(-f_x,-f_y,1)",
            "\\iint_S\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}=\\pm\\iint_S\\frac{1}{\\sqrt{1+f_x^2+f_y^2}}[P(-f_x)+Q(-f_y)+R]\\,\\mathrm{d}S=\\pm\\iint_D[P(-f_x)+Q(-f_y)+R]\\,\\mathrm{d}\\sigma",
            "\\iint_SR(x,y,z)\\,\\mathrm{d}x\\,\\mathrm{d}y=\\pm\\iint_{D_{xy}}R(x,y,f(x,y))\\,\\mathrm{d}x\\,\\mathrm{d}y"
          ],
          "exampleIds": [
            "pe-8-5-07",
            "pe-8-5-08",
            "pe-8-5-09",
            "pe-8-5-12"
          ],
          "source": "chap8-5.pdf",
          "pages": "第 19–23、28 页"
        },
        {
          "id": "pc-8-5-09",
          "sectionId": "pk-8-5",
          "kind": "formula",
          "title": "第二型曲面积分的计算（二）：$y=y(z,x)$、$x=x(y,z)$ 情形与“投影面积为零”技巧",
          "brief": "曲面 $y=y(z,x)$ 时 $\\iint_S(P\\,\\mathrm{d}y\\,\\mathrm{d}z+Q\\,\\mathrm{d}z\\,\\mathrm{d}x+R\\,\\mathrm{d}x\\,\\mathrm{d}y)=\\pm\\iint_{D_{zx}}[P(-y_z)+Q+R(-y_x)]\\,\\mathrm{d}z\\,\\mathrm{d}x$，指向右侧（与 $y$ 轴正向夹锐角）取“+”；曲面 $x=x(y,z)$ 时 $=\\pm\\iint_{D_{yz}}[P+Q(-x_z)+R(-x_y)]\\,\\mathrm{d}y\\,\\mathrm{d}z$，指向前侧取“+”。若 $S$ 在某坐标平面上的投影面积为零，则相应的项为零。",
          "body": [
            "符号规则：当曲面法向量与坐标轴正向的夹角为锐角时取“+”，为钝角时取“−”。例如 $\\iint_SP\\,\\mathrm{d}y\\,\\mathrm{d}z=\\pm\\iint_{D_{yz}}P(x(y,z),y,z)\\,\\mathrm{d}y\\,\\mathrm{d}z$。",
            "讲义反复强调：最好不要盲目背公式，要能自己动手推导一遍，推导流程是“第二型曲面积分 → 第一型曲面积分 → 二重积分”。",
            "投影面积为零的技巧：由 $\\mathrm{d}y\\,\\mathrm{d}z=\\cos\\alpha\\,\\mathrm{d}S$ 等可知，若 $S$ 在 $Oyz$ 平面上的投影面积为零，则 $\\cos\\alpha=0$，从而 $\\iint_SP\\,\\mathrm{d}y\\,\\mathrm{d}z=0$。讲义注释 2.1 请读者使用这一技巧再算一遍例 2.7。"
          ],
          "formulas": [
            "\\iint_S(P\\,\\mathrm{d}y\\,\\mathrm{d}z+Q\\,\\mathrm{d}z\\,\\mathrm{d}x+R\\,\\mathrm{d}x\\,\\mathrm{d}y)=\\pm\\iint_{D_{zx}}[P(-y_z)+Q+R(-y_x)]\\,\\mathrm{d}z\\,\\mathrm{d}x",
            "\\iint_S(P\\,\\mathrm{d}y\\,\\mathrm{d}z+Q\\,\\mathrm{d}z\\,\\mathrm{d}x+R\\,\\mathrm{d}x\\,\\mathrm{d}y)=\\pm\\iint_{D_{yz}}[P+Q(-x_z)+R(-x_y)]\\,\\mathrm{d}y\\,\\mathrm{d}z",
            "\\iint_SP\\,\\mathrm{d}y\\,\\mathrm{d}z=\\pm\\iint_{D_{yz}}P(x(y,z),y,z)\\,\\mathrm{d}y\\,\\mathrm{d}z",
            "\\iint_SP\\,\\mathrm{d}y\\,\\mathrm{d}z=\\iint_SP\\cos\\alpha\\,\\mathrm{d}S;\\qquad S\\ \\text{在}\\ Oyz\\ \\text{平面上投影面积为零}\\ \\Longrightarrow\\ \\iint_SP\\,\\mathrm{d}y\\,\\mathrm{d}z=0"
          ],
          "exampleIds": [
            "pe-8-5-10",
            "pe-8-5-11"
          ],
          "source": "chap8-5.pdf",
          "pages": "第 23–24、26 页"
        },
        {
          "id": "pc-8-5-10",
          "sectionId": "pk-8-5",
          "kind": "formula",
          "title": "第二型曲面积分的计算（三）：参数曲面直接化成二重积分",
          "brief": "设光滑曲面 $S$ 由参数方程给出，记 $\\boldsymbol{r}_u\\times\\boldsymbol{r}_v=(A,B,C)$，$|\\boldsymbol{r}_u\\times\\boldsymbol{r}_v|=\\sqrt{EG-F^2}$，则方向余弦 $\\pm(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)=\\pm\\dfrac{1}{\\sqrt{EG-F^2}}(A,B,C)$，从而 $\\iint_S\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}=\\pm\\iint_D\\left[P\\dfrac{\\mathrm{D}(y,z)}{\\mathrm{D}(u,v)}+Q\\dfrac{\\mathrm{D}(z,x)}{\\mathrm{D}(u,v)}+R\\dfrac{\\mathrm{D}(x,y)}{\\mathrm{D}(u,v)}\\right]\\mathrm{d}u\\,\\mathrm{d}v$。",
          "body": [
            "法向量 $\\boldsymbol{n}=\\boldsymbol{r}_u\\times\\boldsymbol{r}_v=\\left(\\dfrac{\\mathrm{D}(y,z)}{\\mathrm{D}(u,v)},\\dfrac{\\mathrm{D}(z,x)}{\\mathrm{D}(u,v)},\\dfrac{\\mathrm{D}(x,y)}{\\mathrm{D}(u,v)}\\right)$，单位法向量 $\\boldsymbol{n}_0=\\dfrac{\\boldsymbol{r}_u\\times\\boldsymbol{r}_v}{|\\boldsymbol{r}_u\\times\\boldsymbol{r}_v|}$，其中 $E=\\boldsymbol{r}_u\\cdot\\boldsymbol{r}_u$，$F=\\boldsymbol{r}_u\\cdot\\boldsymbol{r}_v$，$G=\\boldsymbol{r}_v\\cdot\\boldsymbol{r}_v$。",
            "由坐标形式化为第一型曲面积分，再用 $\\mathrm{d}S=\\sqrt{EG-F^2}\\,\\mathrm{d}u\\,\\mathrm{d}v$ 代入，修正因子约去，即把第二型曲面积分直接化成了参数区域 $D$ 上的二重积分。正负号由 $(A,B,C)$ 的指向与选定侧是否一致决定。",
            "讲义注意：我们本质上干的事情还是“第二型曲面积分 → 第一型曲面积分 → 二重积分”。"
          ],
          "formulas": [
            "\\boldsymbol{n}=\\left(\\frac{\\mathrm{D}(y,z)}{\\mathrm{D}(u,v)},\\ \\frac{\\mathrm{D}(z,x)}{\\mathrm{D}(u,v)},\\ \\frac{\\mathrm{D}(x,y)}{\\mathrm{D}(u,v)}\\right),\\qquad |\\boldsymbol{r}_u\\times\\boldsymbol{r}_v|=\\sqrt{EG-F^2}",
            "\\pm(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)=\\pm\\frac{1}{\\sqrt{EG-F^2}}(A,B,C),\\qquad (A,B,C)=\\boldsymbol{r}_u\\times\\boldsymbol{r}_v",
            "\\iint_SP\\,\\mathrm{d}y\\,\\mathrm{d}z+Q\\,\\mathrm{d}z\\,\\mathrm{d}x+R\\,\\mathrm{d}x\\,\\mathrm{d}y=\\pm\\iint_D\\left[P\\frac{\\mathrm{D}(y,z)}{\\mathrm{D}(u,v)}+Q\\frac{\\mathrm{D}(z,x)}{\\mathrm{D}(u,v)}+R\\frac{\\mathrm{D}(x,y)}{\\mathrm{D}(u,v)}\\right]\\mathrm{d}u\\,\\mathrm{d}v"
          ],
          "exampleIds": [
            "pe-8-5-13"
          ],
          "source": "chap8-5.pdf",
          "pages": "第 28–29 页"
        }
      ],
      "examples": [
        {
          "id": "pe-8-5-01",
          "sectionId": "pk-8-5",
          "label": "例 1",
          "problem": "设 $F(x,y)$ 是区域 $D$ 上有连续一阶偏导数的函数，证明函数 $z=F(x,y)$ 所表示的曲面处处有切平面。",
          "solution": [
            "该曲面可以认为以 $(x,y)$ 为参数，参数方程为 $x=x$，$y=y$，$z=F(x,y)$，向量表示为 $\\boldsymbol{r}=\\boldsymbol{r}(x,y)$。故有 $\\boldsymbol{r}_x=(1,0,F_x)$，$\\boldsymbol{r}_y=(0,1,F_y)$。",
            "回顾叉乘运算的公式，对于所有 $(x,y)\\in D$ 有 $\\boldsymbol{r}_x\\times\\boldsymbol{r}_y=(-F_x,-F_y,1)\\neq\\mathbf{0}$，即满足正则性条件，曲面处处有切平面。"
          ],
          "answer": "$\\boldsymbol{r}_x\\times\\boldsymbol{r}_y=(-F_x,-F_y,1)\\neq\\mathbf{0}$，曲面处处有切平面。",
          "source": "chap8-5.pdf",
          "pages": "第 5 页"
        },
        {
          "id": "pe-8-5-02",
          "sectionId": "pk-8-5",
          "label": "例 2",
          "problem": "讨论球面的参数表示 $x=R\\sin\\varphi\\cos\\theta$，$y=R\\sin\\varphi\\sin\\theta$，$z=R\\cos\\varphi$（$0\\leqslant\\varphi\\leqslant\\pi$，$0\\leqslant\\theta<2\\pi$）在哪些点处有切平面。",
          "solution": [
            "计算得 $\\boldsymbol{r}_\\varphi=(R\\cos\\varphi\\cos\\theta,\\ R\\cos\\varphi\\sin\\theta,\\ -R\\sin\\varphi)$，$\\boldsymbol{r}_\\theta=(-R\\sin\\varphi\\sin\\theta,\\ R\\sin\\varphi\\cos\\theta,\\ 0)$。",
            "利用向量叉积的行列式计算 $\\boldsymbol{r}_\\varphi\\times\\boldsymbol{r}_\\theta=\\left|\\begin{matrix}\\mathbf{i}&\\mathbf{j}&\\mathbf{k}\\\\ R\\cos\\varphi\\cos\\theta&R\\cos\\varphi\\sin\\theta&-R\\sin\\varphi\\\\ -R\\sin\\varphi\\sin\\theta&R\\sin\\varphi\\cos\\theta&0\\end{matrix}\\right|$，按行列式展开为 $\\mathbf{i}\\,R^2\\sin^2\\varphi\\cos\\theta+\\mathbf{j}\\,R^2\\sin^2\\varphi\\sin\\theta+\\mathbf{k}\\,R^2\\cos\\varphi\\sin\\varphi$，即 $\\boldsymbol{r}_\\varphi\\times\\boldsymbol{r}_\\theta=(R^2\\sin^2\\varphi\\cos\\theta,\\ R^2\\sin^2\\varphi\\sin\\theta,\\ R^2\\cos\\varphi\\sin\\varphi)$。",
            "很容易验证，当 $\\varphi\\neq0,\\pi$ 时 $\\boldsymbol{r}_\\varphi\\times\\boldsymbol{r}_\\theta\\neq\\mathbf{0}$。因此球面除两个极点 $(0,0,R)$ 与 $(0,0,-R)$（分别对应 $\\varphi=0,\\pi$）外处处有切平面。极点处的退化是由于参数化在 $\\varphi=0,\\pi$ 处的奇异性：所有 $\\theta$ 值映射到同一个点，使参数化失去一一对应性；这种局部退化在计算上一般可以忽略，仍认为是正则曲面。"
          ],
          "answer": "球面在两个极点 $\\varphi=0,\\pi$ 处不满足正则条件，在其他所有点上满足。",
          "source": "chap8-5.pdf",
          "pages": "第 6 页"
        },
        {
          "id": "pe-8-5-03",
          "sectionId": "pk-8-5",
          "label": "例 3",
          "problem": "求球面 $x^2+y^2+z^2=R^2$（$R>0$）在点 $\\left(0,\\dfrac{\\sqrt{2}}{2}R,\\dfrac{\\sqrt{2}}{2}R\\right)$ 处的切平面方程及法向量。",
          "solution": [
            "方法一（隐函数）：设 $F(x,y,z)=x^2+y^2+z^2-R^2=0$。根据命题的结论，该球面在给定点的法向量为 $\\boldsymbol{n}=(F_x,F_y,F_z)|_{\\left(0,\\frac{\\sqrt{2}}{2}R,\\frac{\\sqrt{2}}{2}R\\right)}=(2x,2y,2z)|_{\\left(0,\\frac{\\sqrt{2}}{2}R,\\frac{\\sqrt{2}}{2}R\\right)}=(0,\\sqrt{2}R,\\sqrt{2}R)$。所求切平面方程为 $\\sqrt{2}R\\left(y-\\dfrac{\\sqrt{2}}{2}R\\right)+\\sqrt{2}R\\left(z-\\dfrac{\\sqrt{2}}{2}R\\right)=0$，化简为 $y+z-\\sqrt{2}R=0$。",
            "方法二（参数方程）：采用球面参数表示，由例 1.2 的结果，点 $\\left(0,\\dfrac{\\sqrt{2}}{2}R,\\dfrac{\\sqrt{2}}{2}R\\right)$ 对应参数 $\\varphi=\\dfrac{\\pi}{4}$，$\\theta=\\dfrac{\\pi}{2}$，而 $\\boldsymbol{r}_\\varphi=\\left(0,\\dfrac{\\sqrt{2}}{2}R,-\\dfrac{\\sqrt{2}}{2}R\\right)$，$\\boldsymbol{r}_\\theta=\\left(-\\dfrac{\\sqrt{2}}{2}R,0,0\\right)$。这样，在该点处的法向量为 $\\boldsymbol{n}=\\boldsymbol{r}_\\varphi\\times\\boldsymbol{r}_\\theta=\\left(0,\\dfrac{R^2}{2},\\dfrac{R^2}{2}\\right)$。",
            "在该点处的切平面方程为 $\\left|\\begin{matrix}x&y-\\dfrac{\\sqrt{2}}{2}R&z-\\dfrac{\\sqrt{2}}{2}R\\\\ 0&\\dfrac{\\sqrt{2}}{2}R&-\\dfrac{\\sqrt{2}}{2}R\\\\ -\\dfrac{\\sqrt{2}}{2}R&0&0\\end{matrix}\\right|=0$，化简后得到 $y+z-\\sqrt{2}R=0$。"
          ],
          "answer": "法向量 $(0,\\sqrt{2}R,\\sqrt{2}R)$（或 $(0,1,1)$），切平面 $y+z-\\sqrt{2}R=0$。",
          "source": "chap8-5.pdf",
          "pages": "第 10–11 页"
        },
        {
          "id": "pe-8-5-04",
          "sectionId": "pk-8-5",
          "label": "例 4",
          "problem": "默比乌斯（Möbius）考虑一张长方形纸条 $ABCD$：让 $AB$ 端保持不动，将 $CD$ 端扭转 $180^\\circ$，再把 $B$ 与 $D$、$A$ 与 $C$ 粘合。说明所得到的带子是单侧曲面。",
          "solution": [
            "这样得到的带子称为默比乌斯带。对于默比乌斯带，无法在它的表面涂上两种不同颜色而使表面不在某处截然改换颜色，换句话说，只能用一种颜色为它的表面连续着色。这种曲面称为单侧曲面。",
            "Möbius 带是一种拓扑学上著名的单侧曲面，只有一条边界，并且只有一个面。其参数方程为 $x=\\left(R+u\\cos\\dfrac{\\theta}{2}\\right)\\cos\\theta$，$y=\\left(R+u\\cos\\dfrac{\\theta}{2}\\right)\\sin\\theta$，$z=u\\sin\\dfrac{\\theta}{2}$，其中 $R$ 是中心圆半径，$u\\in[-w,w]$ 是带的横向坐标（$w$ 为带宽），$\\theta\\in[0,2\\pi]$ 是绕中心圆的角度参数。讲义建议在 GeoGebra 中观察。"
          ],
          "answer": "默比乌斯带是单侧曲面（不可定向曲面）。",
          "source": "chap8-5.pdf",
          "pages": "第 12–13 页"
        },
        {
          "id": "pe-8-5-05",
          "sectionId": "pk-8-5",
          "label": "例 5",
          "problem": "通常遇到的曲面都是双侧曲面。设曲面 $S$ 由 $z=f(x,y)$（$(x,y)\\in D$，$f$ 在 $D$ 上有一阶连续偏导数）给出，说明其两侧的选取。",
          "solution": [
            "它在每一点 $(x,y,z)\\in S$ 都有两个法向量 $(f_x,f_y,-1)$ 及 $(-f_x,-f_y,1)$。前一个法向量的第三个坐标小于 0，指向与 $z$ 轴正向成钝角，故指向下方；第二个法向量指向上方。",
            "因此，当在 $S$ 上每点取 $\\boldsymbol{n}=(-f_x,-f_y,1)$ 时，称选定了曲面的上侧；取 $\\boldsymbol{n}=(f_x,f_y,-1)$ 时，称选定了曲面的下侧。"
          ],
          "answer": "$\\boldsymbol{n}=(-f_x,-f_y,1)$ 为上侧，$\\boldsymbol{n}=(f_x,f_y,-1)$ 为下侧。",
          "source": "chap8-5.pdf",
          "pages": "第 13–14 页"
        },
        {
          "id": "pe-8-5-06",
          "sectionId": "pk-8-5",
          "label": "例 6",
          "problem": "对于通常见到的封闭曲面（如球面或椭球面），如何指定其两侧？",
          "solution": [
            "只要指出法线指向外还是指向内就足够了。当法向量都选取向外时，称取曲面之外侧；当法向量选取向内时，称取曲面之内侧。"
          ],
          "answer": "法向量向外为外侧，向内为内侧。",
          "source": "chap8-5.pdf",
          "pages": "第 14 页"
        },
        {
          "id": "pe-8-5-07",
          "sectionId": "pk-8-5",
          "label": "例 7",
          "problem": "求 $\\oiint_S\\boldsymbol{F}\\cdot\\boldsymbol{n}\\,\\mathrm{d}S$，其中 $\\boldsymbol{F}(x,y,z)=\\dfrac{1}{(x^2+y^2+z^2)^{3/2}}(x,y,z)$，$S$ 为球面 $x^2+y^2+z^2=R^2$ 的外侧。",
          "solution": [
            "从几何直观上很容易看出，球面上任意一点 $(x,y,z)$ 的法向量可取向量 $(x,y,z)$（指向外侧），也可取 $(-x,-y,-z)$（指向内侧）。归一化后，单位法向量为 $\\boldsymbol{n}=\\dfrac{(x,y,z)}{\\sqrt{x^2+y^2+z^2}}=\\dfrac{(x,y,z)}{R}$，即 $\\cos\\alpha=\\dfrac{x}{R}$，$\\cos\\beta=\\dfrac{y}{R}$，$\\cos\\gamma=\\dfrac{z}{R}$。",
            "给定向量场与单位法向量的点积为 $\\boldsymbol{F}\\cdot\\boldsymbol{n}=\\dfrac{(x,y,z)}{(x^2+y^2+z^2)^{3/2}}\\cdot\\dfrac{(x,y,z)}{R}=\\dfrac{x^2+y^2+z^2}{R(x^2+y^2+z^2)^{3/2}}=\\dfrac{1}{R^2}$。",
            "这样 $\\displaystyle\\iint_S\\boldsymbol{F}\\cdot\\boldsymbol{n}\\,\\mathrm{d}S=\\iint_S(P\\cos\\alpha+Q\\cos\\beta+R\\cos\\gamma)\\,\\mathrm{d}S=\\iint_S\\frac{1}{R^2}\\,\\mathrm{d}S=\\frac{1}{R^2}\\cdot4\\pi R^2=4\\pi$。被积函数化为第一型曲面积分后恰好变成常数，这种情形是比较特殊的。"
          ],
          "answer": "$4\\pi$",
          "source": "chap8-5.pdf",
          "pages": "第 19–20 页"
        },
        {
          "id": "pe-8-5-08",
          "sectionId": "pk-8-5",
          "label": "例 8",
          "problem": "求 $I=\\iint_Syz\\,\\mathrm{d}z\\,\\mathrm{d}x+zx\\,\\mathrm{d}x\\,\\mathrm{d}y$，其中 $S$ 是上半球面 $z=\\sqrt{R^2-x^2-y^2}$ 的上侧。",
          "solution": [
            "这里 $P=0$，$Q=yz$，$R=zx$，$f_x=\\dfrac{-x}{\\sqrt{R^2-x^2-y^2}}$，$f_y=\\dfrac{-y}{\\sqrt{R^2-x^2-y^2}}$，代入公式得 $\\displaystyle I=\\iint_D\\left[y^2+x\\sqrt{R^2-x^2-y^2}\\right]\\mathrm{d}\\sigma$，其中 $D$ 为圆域 $x^2+y^2\\leqslant R^2$。",
            "由于 $D$ 关于 $y$ 轴对称，奇函数部分积分为零，故 $\\displaystyle I=\\iint_Dy^2\\,\\mathrm{d}\\sigma=\\int_0^{2\\pi}\\mathrm{d}\\theta\\int_0^Rr^3\\sin^2\\theta\\,\\mathrm{d}r=\\pi\\cdot\\frac{R^4}{4}=\\frac14\\pi R^4$。"
          ],
          "answer": "$I=\\dfrac{1}{4}\\pi R^4$",
          "source": "chap8-5.pdf",
          "pages": "第 21 页"
        },
        {
          "id": "pe-8-5-09",
          "sectionId": "pk-8-5",
          "label": "例 9",
          "problem": "求 $I=\\iint_Sxyz\\,\\mathrm{d}x\\,\\mathrm{d}y$，其中 $S$ 是球面 $x^2+y^2+z^2=1$ 在 $x\\geqslant0$，$y\\geqslant0$ 部分的内侧。",
          "solution": [
            "$S$ 由单位球面在第一卦限及第五卦限的部分组成：$S_1$：$z=\\sqrt{1-x^2-y^2}$ 与 $S_2$：$z=-\\sqrt{1-x^2-y^2}$（$0\\leqslant x^2+y^2\\leqslant1$，$x\\geqslant0$，$y\\geqslant0$）。由题设，$S_1$ 的法向量指向朝下，$S_2$ 的法向量指向朝上。$S_1$ 与 $S_2$ 在 $Oxy$ 平面上的投影为同一区域 $D=\\{(x,y)\\mid x^2+y^2\\leqslant1,\\ x\\geqslant0,\\ y\\geqslant0\\}$。",
            "被积函数中 $P=Q=0$，$R=xyz$，化为二重积分时被积函数为 $P(-f_x)+Q(-f_y)+R\\cdot1=R(x,y,z(x,y))$。根据曲面积分的可加性及公式得",
            "$\\displaystyle I=\\iint_{S_1}xyz\\,\\mathrm{d}x\\,\\mathrm{d}y+\\iint_{S_2}xyz\\,\\mathrm{d}x\\,\\mathrm{d}y=-\\iint_Dxy\\sqrt{1-x^2-y^2}\\,\\mathrm{d}\\sigma+\\iint_Dxy\\left(-\\sqrt{1-x^2-y^2}\\right)\\mathrm{d}\\sigma=-2\\iint_Dxy\\sqrt{1-x^2-y^2}\\,\\mathrm{d}\\sigma=-2\\int_0^{\\pi/2}\\mathrm{d}\\theta\\int_0^1r^3\\sin\\theta\\cos\\theta\\sqrt{1-r^2}\\,\\mathrm{d}r$，",
            "其中 $\\displaystyle\\int_0^{\\pi/2}\\sin\\theta\\cos\\theta\\,\\mathrm{d}\\theta=\\left.\\frac12\\sin^2\\theta\\right|_0^{\\pi/2}=\\frac12$，以及 $\\displaystyle\\int_0^1r^3\\sqrt{1-r^2}\\,\\mathrm{d}r\\xlongequal{r=\\sin t}\\int_0^{\\pi/2}\\sin^3t\\cos^2t\\,\\mathrm{d}t=\\frac{2}{15}$。于是 $I=-2\\cdot\\dfrac12\\cdot\\dfrac{2}{15}=-\\dfrac{2}{15}$。"
          ],
          "answer": "$I=-\\dfrac{2}{15}$",
          "source": "chap8-5.pdf",
          "pages": "第 22–23 页"
        },
        {
          "id": "pe-8-5-10",
          "sectionId": "pk-8-5",
          "label": "例 10",
          "problem": "求曲面积分 $I=\\iint_Sy(x-z)\\,\\mathrm{d}y\\,\\mathrm{d}z+x^2\\,\\mathrm{d}z\\,\\mathrm{d}x+(y^2+zx)\\,\\mathrm{d}x\\,\\mathrm{d}y$，其中 $S$ 是立方体 $0\\leqslant x\\leqslant a$，$0\\leqslant y\\leqslant a$，$0\\leqslant z\\leqslant a$ 的外侧。",
          "solution": [
            "立方体六个面的方程分别为 $S_1$：$x=a$；$S_2$：$x=0$；$S_3$：$y=a$；$S_4$：$y=0$；$S_5$：$z=a$；$S_6$：$z=0$（各自限于立方体的范围）。",
            "对曲面 $S_1$ 与 $S_2$（它们在 $Oxy$、$Ozx$ 平面上的投影面积均为零），应用 $x=x(y,z)$ 情形的公式得 $\\displaystyle\\iint_{S_1}\\ldots=\\iint_{D_{yz}}y(a-z)\\,\\mathrm{d}y\\,\\mathrm{d}z=\\int_0^a\\mathrm{d}y\\int_0^ay(a-z)\\,\\mathrm{d}z=\\frac{a^4}{4}$，及 $\\displaystyle\\iint_{S_2}\\ldots=-\\iint_{D_{yz}}y(0-z)\\,\\mathrm{d}y\\,\\mathrm{d}z=\\iint_{D_{yz}}yz\\,\\mathrm{d}y\\,\\mathrm{d}z=\\frac{a^4}{4}$。",
            "对曲面 $S_3$、$S_4$，应用 $y=y(z,x)$ 情形的公式得 $\\displaystyle\\iint_{S_3}\\ldots=\\iint_{D_{zx}}x^2\\,\\mathrm{d}z\\,\\mathrm{d}x=\\frac13a^4$，及 $\\displaystyle\\iint_{S_4}\\ldots=-\\iint_{D_{zx}}x^2\\,\\mathrm{d}z\\,\\mathrm{d}x=-\\frac{a^4}{3}$。",
            "对 $S_5$、$S_6$ 应用 $z=f(x,y)$ 情形的公式，有 $\\displaystyle\\iint_{S_5}\\ldots=\\iint_{D_{xy}}(y^2+ax)\\,\\mathrm{d}x\\,\\mathrm{d}y$，及 $\\displaystyle\\iint_{S_6}\\ldots=-\\iint_{D_{xy}}y^2\\,\\mathrm{d}x\\,\\mathrm{d}y$。所以 $\\displaystyle\\iint_{S_5+S_6}\\ldots=\\iint_{D_{xy}}(y^2+ax)\\,\\mathrm{d}x\\,\\mathrm{d}y-\\iint_{D_{xy}}y^2\\,\\mathrm{d}x\\,\\mathrm{d}y=\\iint_{D_{xy}}ax\\,\\mathrm{d}x\\,\\mathrm{d}y=\\frac{a^4}{2}$。",
            "将以上结果相加，得 $I=\\dfrac{a^4}{4}+\\dfrac{a^4}{4}+\\dfrac{a^4}{3}-\\dfrac{a^4}{3}+\\dfrac{a^4}{2}=a^4$。"
          ],
          "answer": "$I=a^4$",
          "editorNote": "S₁ 的被积式写作 a(y-z)，按 P=y(x-z)、x=a 应为 y(a-z)，其值为 a^4/4 无误；S₂ 一式已含“指向后侧取负号”的翻转，值 a^4/4 无误。最终答案 a^4 与下一节高斯公式（散度 x+y 在立方体上的三重积分为 a^4）核对一致。",
          "source": "chap8-5.pdf",
          "pages": "第 24–25 页"
        },
        {
          "id": "pe-8-5-11",
          "sectionId": "pk-8-5",
          "label": "例 11",
          "problem": "求 $I=\\iint_S(y-z)x\\,\\mathrm{d}y\\,\\mathrm{d}z+(x-y)\\,\\mathrm{d}x\\,\\mathrm{d}y$，其中 $S$ 是柱面 $x^2+y^2=1$ 与平面 $z=0$，$z=3$ 所围立体的外侧表面。",
          "solution": [
            "把 $S$ 分成四部分：$S_1$：$z=3$，$0\\leqslant x^2+y^2\\leqslant1$；$S_2$：$z=0$，$0\\leqslant x^2+y^2\\leqslant1$；$S_3$：$x=\\sqrt{1-y^2}$；$S_4$：$x=-\\sqrt{1-y^2}$（$-1\\leqslant y\\leqslant1$，$0\\leqslant z\\leqslant3$）。$S_1$ 与 $S_2$ 在 $Oyz$ 平面与 $Ozx$ 平面上的投影均为线段（面积为零），相应的项为零；又 $(x-y)$ 在单位圆盘上的积分为零且 $S_1^+$、$S_2^-$ 定向相反，故 $\\iint_{S_1+S_2}=0$。",
            "$\\displaystyle\\iint_{S_3+S_4}(y-z)x\\,\\mathrm{d}y\\,\\mathrm{d}z+(x-y)\\,\\mathrm{d}x\\,\\mathrm{d}y=\\iint_{D_{yz}}(y-z)\\left[\\sqrt{1-y^2}-\\left(-\\sqrt{1-y^2}\\right)\\right]\\mathrm{d}y\\,\\mathrm{d}z=2\\int_0^3\\mathrm{d}z\\int_{-1}^1(y-z)\\sqrt{1-y^2}\\,\\mathrm{d}y=-\\pi\\int_0^3z\\,\\mathrm{d}z=-\\frac92\\pi$。",
            "于是 $I=\\iint_{S_1+S_2}+\\iint_{S_3+S_4}=0-\\dfrac92\\pi=-\\dfrac92\\pi$。"
          ],
          "answer": "$I=-\\dfrac{9}{2}\\pi$",
          "source": "chap8-5.pdf",
          "pages": "第 27–28 页"
        },
        {
          "id": "pe-8-5-12",
          "sectionId": "pk-8-5",
          "label": "例 12",
          "problem": "设流体的速度场为 $\\boldsymbol{v}=(x-2z)\\boldsymbol{i}+(x+3y+z)\\boldsymbol{j}+(5x+y)\\boldsymbol{k}$，求流体通过三角形 $ABC$ 的流量，其中 $A(1,0,0)$，$B(0,1,0)$，$C(0,0,1)$，方向取上侧。",
          "solution": [
            "所求流量为 $\\displaystyle m=\\iint_S(x-2z)\\,\\mathrm{d}y\\,\\mathrm{d}z+(x+3y+z)\\,\\mathrm{d}z\\,\\mathrm{d}x+(5x+y)\\,\\mathrm{d}x\\,\\mathrm{d}y$。三角形 $ABC$ 所在平面的方程为 $x+y+z=1$，即 $z=1-x-y$，$S$ 在 $Oxy$ 平面上的投影区域为 $D$：$x\\geqslant0$，$y\\geqslant0$，$x+y\\leqslant1$，平面法向量为 $(1,1,1)$，指向上侧。$z_x=z_y=-1$，代入公式得",
            "$\\displaystyle m=\\iint_D\\left[(x-2z)+(x+3y+z)+(5x+y)\\right]\\mathrm{d}x\\,\\mathrm{d}y=\\iint_D(8x+5y-1)\\,\\mathrm{d}x\\,\\mathrm{d}y=\\int_0^1\\mathrm{d}x\\int_0^{1-x}(8x+5y-1)\\,\\mathrm{d}y=\\frac53$。"
          ],
          "answer": "$m=\\dfrac{5}{3}$",
          "source": "chap8-5.pdf",
          "pages": "第 28 页"
        },
        {
          "id": "pe-8-5-13",
          "sectionId": "pk-8-5",
          "label": "例 13",
          "problem": "求 $I=\\iint_S\\mathrm{d}y\\,\\mathrm{d}z+\\mathrm{d}z\\,\\mathrm{d}x+\\mathrm{d}x\\,\\mathrm{d}y$，其中 $S$ 是球面 $x^2+y^2+z^2=1$ 在 $x\\geqslant0$，$y\\geqslant0$ 部分的内侧。",
          "solution": [
            "$S$ 由单位球面在第一卦限及第五卦限的部分组成。取球面参数方程 $x=\\sin\\varphi\\cos\\theta$，$y=\\sin\\varphi\\sin\\theta$，$z=\\cos\\varphi$，$(\\varphi,\\theta)\\in D$，其中 $D=\\left\\{(\\varphi,\\theta)\\mid0\\leqslant\\varphi\\leqslant\\pi,\\ 0\\leqslant\\theta\\leqslant\\dfrac{\\pi}{2}\\right\\}$。",
            "计算 $A=\\dfrac{\\partial(y,z)}{\\partial(\\varphi,\\theta)}=\\sin^2\\varphi\\cos\\theta$，$B=\\dfrac{\\partial(z,x)}{\\partial(\\varphi,\\theta)}=\\sin^2\\varphi\\sin\\theta$，$C=\\dfrac{\\partial(x,y)}{\\partial(\\varphi,\\theta)}=\\sin\\varphi\\cos\\varphi$。当 $0<\\varphi<\\dfrac{\\pi}{2}$ 时 $C>0$，当 $\\dfrac{\\pi}{2}<\\varphi<\\pi$ 时 $C<0$，故 $(A,B,C)$ 的指向与 $S$ 的内侧法向量的方向相反，公式前取负号。",
            "于是 $\\displaystyle I=-\\iint_D\\left(\\sin^2\\varphi\\cos\\theta+\\sin^2\\varphi\\sin\\theta+\\sin\\varphi\\cos\\varphi\\right)\\mathrm{d}\\varphi\\,\\mathrm{d}\\theta=-\\int_0^\\pi\\mathrm{d}\\varphi\\int_0^{\\pi/2}\\left[\\sin^2\\varphi(\\cos\\theta+\\sin\\theta)+\\sin\\varphi\\cos\\varphi\\right]\\mathrm{d}\\theta=-\\int_0^\\pi\\left(2\\sin^2\\varphi+\\frac{\\pi}{2}\\sin\\varphi\\cos\\varphi\\right)\\mathrm{d}\\varphi=-\\pi$。"
          ],
          "answer": "$I=-\\pi$",
          "source": "chap8-5.pdf",
          "pages": "第 30 页"
        }
      ]
    },
    {
      "id": "pk-8-6",
      "chapterId": "pk-ch8",
      "number": "8.6",
      "title": "高斯公式与斯托克斯公式",
      "intro": "本节的两个公式都是格林公式的推广：高斯公式把空间区域上的三重积分与边界曲面上的第二型曲面积分联系起来（又称奥高公式或散度定理），斯托克斯公式把空间曲面上的第二型曲面积分与其边界曲线上的第二型曲线积分联系起来（旋度形式）。本节给出两个定理的叙述与证明思路、便于记忆的行列式写法，并通过例题说明：封闭曲面直接用高斯公式并结合三重积分的对称性；非封闭曲面添加辅助面；被积函数有奇点时用小球面把奇点“挖掉”；散度或旋度恒为零的特殊场；以及用斯托克斯公式把多段曲线上的积分化为曲面积分、或换一张以同一曲线为边界的曲面来计算。",
      "sources": [
        "chap8-6.pdf"
      ],
      "cards": [
        {
          "id": "pc-8-6-01",
          "sectionId": "pk-8-6",
          "kind": "theorem",
          "title": "定理 1.1：高斯公式（奥高公式、散度定理）",
          "brief": "设空间区域 $\\Omega$ 的边界曲面 $S$ 取外侧 $S^+$，函数 $P,Q,R$ 在 $\\Omega\\cup S$ 上有连续的一阶偏微商，则 $\\oiint_{S^+}P\\,\\mathrm{d}y\\,\\mathrm{d}z+Q\\,\\mathrm{d}z\\,\\mathrm{d}x+R\\,\\mathrm{d}x\\,\\mathrm{d}y=\\iiint_\\Omega\\left(\\dfrac{\\partial P}{\\partial x}+\\dfrac{\\partial Q}{\\partial y}+\\dfrac{\\partial R}{\\partial z}\\right)\\mathrm{d}V$；记散度 $\\mathrm{div}\\,\\boldsymbol{F}$，则 $\\oiint_{S^+}\\boldsymbol{F}\\cdot\\boldsymbol{n}\\,\\mathrm{d}S=\\iiint_\\Omega\\mathrm{div}\\,\\boldsymbol{F}\\,\\mathrm{d}V$。",
          "body": [
            "两个公式与格林公式的关系：格林公式——平面区域上的二重积分 ↔ 平面区域边界曲线上的第二型曲线积分；高斯公式——空间区域上的三重积分 ↔ 空间区域边界曲面上的第二型曲面积分；斯托克斯公式——空间曲面上的第二型曲面积分 ↔ 空间曲面的边界曲线上的第二型曲线积分。高斯公式又称奥高公式或散度定理（奥斯特罗格拉茨基、高斯等先后发现并证明）。左端是向量场 $\\boldsymbol{F}$ 通过曲面 $S$ 的通量（流量），其物理意义是单位时间通过曲面的流体体积（质量）。边界曲面可以不只是一个曲面。",
            "证明思路：先考虑特殊情形，$\\Omega$ 是柱形区域，边界由下底 $S_1$：$z=f_1(x,y)$、上底 $S_2$：$z=f_2(x,y)$（$(x,y)\\in D$）及侧面 $S_3$ 组成，要证 $\\oiint_{S^+}R\\,\\mathrm{d}x\\,\\mathrm{d}y=\\iiint_\\Omega\\dfrac{\\partial R}{\\partial z}\\,\\mathrm{d}V$。一方面 $\\iiint_\\Omega\\dfrac{\\partial R}{\\partial z}\\,\\mathrm{d}V=\\iint_D\\mathrm{d}\\sigma\\int_{f_1}^{f_2}\\dfrac{\\partial R}{\\partial z}\\,\\mathrm{d}z=\\iint_D[R(x,y,f_2)-R(x,y,f_1)]\\,\\mathrm{d}\\sigma$；另一方面 $S_3^+$ 在 $Oxy$ 平面上的投影面积为零，故曲面积分等于上底与下底贡献之和，与上式相同。",
            "对于一般的区域 $\\Omega$，可将其分割成若干这样的小区域，逐块应用上式再相加即得（相邻部分的边界面在第二型曲面积分中相互抵消）。同理可证 $\\oiint_SP\\,\\mathrm{d}y\\,\\mathrm{d}z=\\iiint_\\Omega\\dfrac{\\partial P}{\\partial x}\\,\\mathrm{d}V$，$\\oiint_SQ\\,\\mathrm{d}z\\,\\mathrm{d}x=\\iiint_\\Omega\\dfrac{\\partial Q}{\\partial y}\\,\\mathrm{d}V$，三式相加即得高斯公式。",
            "高斯公式把第二型曲面积分的计算化为三重积分的计算，一般来说三重积分更好算；还可利用三重积分的对称性简化计算：当积分区域具有空间对称性、被积函数关于某变量为奇函数时，可利用高斯公式结合对称性简化计算。讲义再次强调：高斯公式中空间区域 $\\Omega$ 可以由多个曲面包围，依然适用。"
          ],
          "formulas": [
            "\\oiint_{S^+}P\\,\\mathrm{d}y\\,\\mathrm{d}z+Q\\,\\mathrm{d}z\\,\\mathrm{d}x+R\\,\\mathrm{d}x\\,\\mathrm{d}y=\\iiint_\\Omega\\left(\\frac{\\partial P}{\\partial x}+\\frac{\\partial Q}{\\partial y}+\\frac{\\partial R}{\\partial z}\\right)\\mathrm{d}V",
            "\\mathrm{div}\\,\\boldsymbol{F}=\\frac{\\partial P}{\\partial x}+\\frac{\\partial Q}{\\partial y}+\\frac{\\partial R}{\\partial z},\\qquad \\oiint_{S^+}\\boldsymbol{F}\\cdot\\boldsymbol{n}\\,\\mathrm{d}S=\\iiint_\\Omega\\mathrm{div}\\,\\boldsymbol{F}\\,\\mathrm{d}V",
            "\\iiint_\\Omega\\frac{\\partial R}{\\partial z}\\,\\mathrm{d}V=\\iint_D\\mathrm{d}\\sigma\\int_{f_1(x,y)}^{f_2(x,y)}\\frac{\\partial R}{\\partial z}\\,\\mathrm{d}z=\\iint_D[R(x,y,f_2(x,y))-R(x,y,f_1(x,y))]\\,\\mathrm{d}\\sigma=\\oiint_{S^+}R\\,\\mathrm{d}x\\,\\mathrm{d}y"
          ],
          "exampleIds": [
            "pe-8-6-01"
          ],
          "source": "chap8-6.pdf",
          "pages": "第 3–5 页"
        },
        {
          "id": "pc-8-6-02",
          "sectionId": "pk-8-6",
          "kind": "method",
          "title": "用高斯公式处理非封闭曲面与奇点",
          "brief": "积分曲面不是封闭曲面时，添加辅助面使之封闭，再用高斯公式，然后减去辅助面上的积分；若 $\\mathrm{div}\\,\\boldsymbol{F}\\equiv0$，则 $\\boldsymbol{F}$ 在任何封闭曲面上的第二型曲面积分为零，从而有相同边界曲线的两个开曲面（取相反定向）上的积分互为相反数；遇到奇点时，用一个球面把奇点“挖掉”，在挖去后的区域上用高斯公式。",
          "body": [
            "补面法：若 $S$ 不是封闭曲面，添加一张或多张辅助面（通常是平面片）使 $S\\cup S_1$ 成为封闭曲面，设其围成区域 $\\Omega$，由高斯公式 $\\iint_{(S\\cup S_1)^+}\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}=\\iiint_\\Omega\\mathrm{div}\\,\\boldsymbol{F}\\,\\mathrm{d}V$，于是 $\\iint_{S^+}\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}=\\iiint_\\Omega\\mathrm{div}\\,\\boldsymbol{F}\\,\\mathrm{d}V-\\iint_{S_1^+}\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}$，其中辅助面的定向由 $\\Omega$ 的外侧决定。",
            "散度为零：若向量场 $\\boldsymbol{F}$ 的散度 $\\mathrm{div}\\,\\boldsymbol{F}\\equiv0$，则 $\\boldsymbol{F}$ 在区域内任何封闭曲面上的第二型曲面积分为零。若两个开曲面 $S_1,S_2$ 有相同的边界曲线 $L$，则 $S_1\\cup S_2$（取相反定向）构成封闭曲面，从而两个曲面上的积分值互为相反数。",
            "奇点挖去：若 $\\Omega$ 内含奇点（如点电荷场在原点无定义），$P,Q,R$ 不满足定理条件。取一个含奇点的小球面 $S_1$ 把奇点“挖掉”，记 $S$ 与 $S_1$ 之间的区域为 $\\Omega_1$，则在 $\\Omega_1$ 上可用高斯公式；$(S\\cup S_1)^+$ 的外侧指 $S$ 取外侧、$S_1$ 取指向“洞”的内侧。讲义提醒：但凡遇到一些奇点的情况，就可以想办法用一个单位圆/球给挖掉。",
            "辅助面的选取要使围成的区域不含奇点，或使新的被积向量场能定义在辅助面所围区域内。"
          ],
          "formulas": [
            "\\iint_{S^+}\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}=\\iiint_\\Omega\\mathrm{div}\\,\\boldsymbol{F}\\,\\mathrm{d}V-\\iint_{S_1^+}\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}",
            "\\mathrm{div}\\,\\boldsymbol{F}\\equiv0\\ \\Longrightarrow\\ \\oiint_{S^+}\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}=0",
            "\\iint_{(S\\cup S_1)^+}\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}=\\iint_{S^+}\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}-\\iint_{S_1^+}\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}=0\\quad(S_1\\ \\text{为挖去奇点的小球面})",
            "\\frac{\\partial}{\\partial x}\\frac{x}{(x^2+y^2+z^2)^{3/2}}+\\frac{\\partial}{\\partial y}\\frac{y}{(x^2+y^2+z^2)^{3/2}}+\\frac{\\partial}{\\partial z}\\frac{z}{(x^2+y^2+z^2)^{3/2}}=0"
          ],
          "exampleIds": [
            "pe-8-6-02",
            "pe-8-6-03",
            "pe-8-6-04",
            "pe-8-6-05"
          ],
          "source": "chap8-6.pdf",
          "pages": "第 6–9 页"
        },
        {
          "id": "pc-8-6-03",
          "sectionId": "pk-8-6",
          "kind": "theorem",
          "title": "定理 1.2：斯托克斯公式",
          "brief": "设 $S$ 是光滑曲面，其边界 $L$ 是分段光滑的闭曲线，$S$ 取定一侧 $S^+$，$L$ 取正向 $L^+$（沿 $L^+$ 行进时曲面 $S$ 保持在左侧，即符合右手法则），$P,Q,R$ 在包含 $S$ 的某空间区域内有连续的一阶偏微商，则 $\\oint_{L^+}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y+R\\,\\mathrm{d}z=\\iint_{S^+}\\left(\\dfrac{\\partial R}{\\partial y}-\\dfrac{\\partial Q}{\\partial z}\\right)\\mathrm{d}y\\,\\mathrm{d}z+\\left(\\dfrac{\\partial P}{\\partial z}-\\dfrac{\\partial R}{\\partial x}\\right)\\mathrm{d}z\\,\\mathrm{d}x+\\left(\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}\\right)\\mathrm{d}x\\,\\mathrm{d}y$。",
          "body": [
            "斯托克斯公式是格林公式的一种推广：把格林公式中的平面区域推广到空间曲面，平面区域的边界曲线自然推广为空间曲线。",
            "证明思路：只须证明三个式子 $\\oint_{L^+}P\\,\\mathrm{d}x=\\iint_{S^+}\\dfrac{\\partial P}{\\partial z}\\,\\mathrm{d}z\\,\\mathrm{d}x-\\dfrac{\\partial P}{\\partial y}\\,\\mathrm{d}x\\,\\mathrm{d}y$（$Q\\,\\mathrm{d}y$、$R\\,\\mathrm{d}z$ 的两式类似）。先设 $L$ 是闭曲线且 $S$ 可由 $z=f(x,y)$（$(x,y)\\in D$）表出，$D$ 的边界曲线记为 $C$。由于 $\\oint_{L^+}P(x,y,z)\\,\\mathrm{d}x=\\oint_{C^+}P(x,y,f(x,y))\\,\\mathrm{d}x$（左端为空间曲线积分，右端为平面曲线积分），由格林公式推得它等于 $-\\iint_D\\left(\\dfrac{\\partial P}{\\partial y}+\\dfrac{\\partial P}{\\partial z}f_y\\right)\\mathrm{d}x\\,\\mathrm{d}y$。",
            "另一方面，由第二型曲面积分的计算公式，$\\iint_{S^+}\\dfrac{\\partial P}{\\partial z}\\,\\mathrm{d}z\\,\\mathrm{d}x-\\dfrac{\\partial P}{\\partial y}\\,\\mathrm{d}x\\,\\mathrm{d}y=\\iint_D\\left[\\dfrac{\\partial P}{\\partial z}(-f_y)-\\dfrac{\\partial P}{\\partial y}\\right]\\mathrm{d}x\\,\\mathrm{d}y$，与上式相同。当曲面可由 $y=g(z,x)$ 或 $x=h(y,z)$ 表出时同理可证；最后把分片光滑曲面 $S$ 分成有限块小曲面，逐块应用再相加，即证明斯托克斯公式。"
          ],
          "formulas": [
            "\\oint_{L^+}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y+R\\,\\mathrm{d}z=\\iint_{S^+}\\left(\\frac{\\partial R}{\\partial y}-\\frac{\\partial Q}{\\partial z}\\right)\\mathrm{d}y\\,\\mathrm{d}z+\\left(\\frac{\\partial P}{\\partial z}-\\frac{\\partial R}{\\partial x}\\right)\\mathrm{d}z\\,\\mathrm{d}x+\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)\\mathrm{d}x\\,\\mathrm{d}y",
            "\\oint_{L^+}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y+R\\,\\mathrm{d}z=\\iint_{S^+}\\begin{vmatrix}\\mathrm{d}y\\,\\mathrm{d}z&\\mathrm{d}z\\,\\mathrm{d}x&\\mathrm{d}x\\,\\mathrm{d}y\\\\ \\dfrac{\\partial}{\\partial x}&\\dfrac{\\partial}{\\partial y}&\\dfrac{\\partial}{\\partial z}\\\\ P&Q&R\\end{vmatrix}\\quad(\\text{按第一行展开})",
            "\\oint_{L^+}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y+R\\,\\mathrm{d}z=\\iint_{S^+}\\begin{vmatrix}\\cos\\alpha&\\cos\\beta&\\cos\\gamma\\\\ \\dfrac{\\partial}{\\partial x}&\\dfrac{\\partial}{\\partial y}&\\dfrac{\\partial}{\\partial z}\\\\ P&Q&R\\end{vmatrix}\\mathrm{d}S\\quad((\\cos\\alpha,\\cos\\beta,\\cos\\gamma)\\ \\text{为}\\ S^+\\ \\text{的单位法向量的方向余弦})",
            "\\oint_{L^+}P(x,y,z)\\,\\mathrm{d}x=\\oint_{C^+}P(x,y,f(x,y))\\,\\mathrm{d}x=-\\iint_D\\left(\\frac{\\partial P}{\\partial y}+\\frac{\\partial P}{\\partial z}f_y\\right)\\mathrm{d}x\\,\\mathrm{d}y=\\iint_{S^+}\\frac{\\partial P}{\\partial z}\\,\\mathrm{d}z\\,\\mathrm{d}x-\\frac{\\partial P}{\\partial y}\\,\\mathrm{d}x\\,\\mathrm{d}y"
          ],
          "exampleIds": [
            "pe-8-6-06",
            "pe-8-6-07",
            "pe-8-6-08",
            "pe-8-6-09"
          ],
          "source": "chap8-6.pdf",
          "pages": "第 11–13 页"
        },
        {
          "id": "pc-8-6-04",
          "sectionId": "pk-8-6",
          "kind": "formula",
          "title": "旋度与斯托克斯公式的向量形式；格林公式是特例",
          "brief": "定义旋度 $\\mathrm{rot}\\,\\boldsymbol{F}=\\left(\\dfrac{\\partial R}{\\partial y}-\\dfrac{\\partial Q}{\\partial z},\\dfrac{\\partial P}{\\partial z}-\\dfrac{\\partial R}{\\partial x},\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}\\right)$，则斯托克斯公式的向量形式为 $\\oint_{L^+}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y+R\\,\\mathrm{d}z=\\iint_{S^+}\\mathrm{rot}\\,\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}$。当 $L$ 是 $Oxy$ 平面上的平面曲线、$S$ 是 $Oxy$ 平面上的区域时，斯托克斯公式化为格林公式。",
          "body": [
            "讲义把旋度形式标为“注释（不重要）”。$\\mathrm{rot}\\,\\boldsymbol{F}$ 称为向量场 $\\boldsymbol{F}$ 的旋度，可写成行列式形式。",
            "曲面积分只依赖于边界曲线 $L$，而不依赖于曲面的具体形状：以同一闭曲线为边界的两张曲面（定向一致）上的旋度通量相等。因此当直接计算第二型曲线积分不方便（如曲线由很多段组成）时，可利用斯托克斯公式，并可选一张便于计算的曲面（如平面盘）。",
            "当向量场的旋度恒为零，则任何闭曲线上的第二型曲线积分值都为零；曲线不是闭曲线时，添加简单的辅助线段使之闭合。",
            "当 $L$ 是 $Oxy$ 平面上的平面曲线、$S$ 是 $Oxy$ 平面上的区域时，$\\mathrm{d}z=0$，且 $\\mathrm{d}S$ 在 $Oyz$、$Ozx$ 平面上的投影均为 $0$，此时斯托克斯公式化为格林公式，可见格林公式可看作斯托克斯公式的特殊情形。"
          ],
          "formulas": [
            "\\mathrm{rot}\\,\\boldsymbol{F}=\\left(\\frac{\\partial R}{\\partial y}-\\frac{\\partial Q}{\\partial z},\\ \\frac{\\partial P}{\\partial z}-\\frac{\\partial R}{\\partial x},\\ \\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\ \\dfrac{\\partial}{\\partial x}&\\dfrac{\\partial}{\\partial y}&\\dfrac{\\partial}{\\partial z}\\\\ P&Q&R\\end{vmatrix}",
            "\\oint_{L^+}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y+R\\,\\mathrm{d}z=\\iint_{S^+}\\mathrm{rot}\\,\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S},\\qquad \\iint_{S_1^+}\\mathrm{rot}\\,\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}=\\iint_{S_2^+}\\mathrm{rot}\\,\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}",
            "\\oint_{L^+}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)\\mathrm{d}x\\,\\mathrm{d}y\\quad(\\text{格林公式})"
          ],
          "exampleIds": [],
          "source": "chap8-6.pdf",
          "pages": "第 14、19 页"
        }
      ],
      "examples": [
        {
          "id": "pe-8-6-01",
          "sectionId": "pk-8-6",
          "label": "例 1",
          "problem": "（第二型曲面积分——封闭的曲面）求 $I=\\oiint_{S^+}x^4\\,\\mathrm{d}y\\,\\mathrm{d}z+y^4\\,\\mathrm{d}z\\,\\mathrm{d}x+(z^4+z)\\,\\mathrm{d}x\\,\\mathrm{d}y$，其中 $S^+$ 是球面 $x^2+y^2+z^2=R^2$ 的外侧。",
          "solution": [
            "由高斯公式，$\\displaystyle I=\\iiint_\\Omega(4x^3+4y^3+4z^3+1)\\,\\mathrm{d}V$，其中 $\\Omega$ 为球体。",
            "由对称性，$\\iiint_\\Omega4x^3\\,\\mathrm{d}V=\\iiint_\\Omega4y^3\\,\\mathrm{d}V=\\iiint_\\Omega4z^3\\,\\mathrm{d}V=0$，故 $\\displaystyle I=\\iiint_\\Omega1\\,\\mathrm{d}V=\\frac43\\pi R^3$。"
          ],
          "answer": "$I=\\dfrac{4}{3}\\pi R^3$",
          "source": "chap8-6.pdf",
          "pages": "第 5 页"
        },
        {
          "id": "pe-8-6-02",
          "sectionId": "pk-8-6",
          "label": "例 2",
          "problem": "（第二型曲面积分——不是封闭的曲面）求曲面积分 $I=\\iint_{S^+}(y-z)\\,\\mathrm{d}y\\,\\mathrm{d}z+(z-x)\\,\\mathrm{d}z\\,\\mathrm{d}x+(x-y^2)\\,\\mathrm{d}x\\,\\mathrm{d}y$，其中 $S^+$ 是锥面 $x^2+y^2=z^2$ 在 $0\\leqslant z\\leqslant1$ 部分的侧面（不含顶面）的外侧。",
          "solution": [
            "添加平面 $S_1$：$z=1$，$0\\leqslant x^2+y^2\\leqslant1$，使 $S\\cup S_1$ 成为封闭曲面，设其围成的区域为 $\\Omega$。记 $\\boldsymbol{F}=(y-z,\\ z-x,\\ x-y^2)$，则 $\\mathrm{div}\\,\\boldsymbol{F}=\\dfrac{\\partial}{\\partial x}(y-z)+\\dfrac{\\partial}{\\partial y}(z-x)+\\dfrac{\\partial}{\\partial z}(x-y^2)=0$。",
            "由高斯公式 $\\iiint_\\Omega\\mathrm{div}\\,\\boldsymbol{F}\\,\\mathrm{d}V=0$，即 $\\iint_{(S\\cup S_1)^+}\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}=0$，于是 $\\iint_{S^+}\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}=-\\iint_{S_1^+}\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}$。",
            "$S_1^+$ 在 $Oxy$ 平面上的投影区域为 $D$，在其余坐标面上的投影面积为零，故 $\\displaystyle\\iint_{S_1^+}(y-z)\\,\\mathrm{d}y\\,\\mathrm{d}z+(z-x)\\,\\mathrm{d}z\\,\\mathrm{d}x+(x-y^2)\\,\\mathrm{d}x\\,\\mathrm{d}y=\\iint_D(x-y^2)\\,\\mathrm{d}x\\,\\mathrm{d}y=-\\iint_Dy^2\\,\\mathrm{d}x\\,\\mathrm{d}y$。",
            "化为极坐标：$\\displaystyle\\iint_Dy^2\\,\\mathrm{d}x\\,\\mathrm{d}y=\\int_0^{2\\pi}\\mathrm{d}\\theta\\int_0^1r^3\\sin^2\\theta\\,\\mathrm{d}r=\\frac{\\pi}{4}$，最后得 $I=\\dfrac{\\pi}{4}$。"
          ],
          "answer": "$I=\\dfrac{\\pi}{4}$",
          "source": "chap8-6.pdf",
          "pages": "第 5–6 页"
        },
        {
          "id": "pe-8-6-03",
          "sectionId": "pk-8-6",
          "label": "例 3",
          "problem": "（第二型曲面积分——不是封闭的曲面）求 $I=\\iint_{S^+}x\\,\\mathrm{d}y\\,\\mathrm{d}z+y\\,\\mathrm{d}z\\,\\mathrm{d}x+z\\,\\mathrm{d}x\\,\\mathrm{d}y$，其中 $S^+$ 是柱面 $x^2+y^2=1$ 被平面 $z=0$ 和 $z=3$ 所截部分的外侧（不含上、下底面）。",
          "solution": [
            "$S$ 不是封闭曲面，添加两个平面 $S_1$：$z=0$，$x^2+y^2\\leqslant1$ 与 $S_2$：$z=3$，$x^2+y^2\\leqslant1$，$S\\cup S_1\\cup S_2$ 围成的区域记为 $\\Omega$，其边界曲面的外侧是 $S^+$、上底 $S_2^+$ 与下底 $S_1^-$。",
            "由高斯公式：$\\displaystyle I+\\iint_{S_2^+}(x\\,\\mathrm{d}y\\,\\mathrm{d}z+y\\,\\mathrm{d}z\\,\\mathrm{d}x+z\\,\\mathrm{d}x\\,\\mathrm{d}y)+\\iint_{S_1^-}(x\\,\\mathrm{d}y\\,\\mathrm{d}z+y\\,\\mathrm{d}z\\,\\mathrm{d}x+z\\,\\mathrm{d}x\\,\\mathrm{d}y)=\\iiint_\\Omega(1+1+1)\\,\\mathrm{d}V=3\\cdot3\\pi=9\\pi$。",
            "于是 $\\displaystyle I=9\\pi-\\iint_{S_2^+}(\\ldots)-\\iint_{S_1^-}(\\ldots)=9\\pi-\\iint_D3\\,\\mathrm{d}x\\,\\mathrm{d}y-0=9\\pi-3\\pi=6\\pi$，其中 $D=\\{(x,y)\\mid x^2+y^2\\leqslant1\\}$（上底 $z=3$ 只剩 $z\\,\\mathrm{d}x\\,\\mathrm{d}y$ 项，下底 $z=0$ 各项为零）。"
          ],
          "answer": "$I=6\\pi$",
          "source": "chap8-6.pdf",
          "pages": "第 6–8 页"
        },
        {
          "id": "pe-8-6-04",
          "sectionId": "pk-8-6",
          "label": "例 4",
          "problem": "设 $\\boldsymbol{F}=\\dfrac{1}{(x^2+y^2+z^2)^{3/2}}(x,y,z)$，求 $I=\\oiint_{S^+}\\boldsymbol{F}\\cdot\\boldsymbol{n}\\,\\mathrm{d}S$，其中 $S^+$ 是封闭曲面 $S$ 的外侧。分两种情形：（1）$S$ 及其围成的区域 $\\Omega$ 不含坐标原点；（2）$S$ 围成的区域 $\\Omega$ 含坐标原点。",
          "solution": [
            "记 $P=\\dfrac{x}{(x^2+y^2+z^2)^{3/2}}$，$Q=\\dfrac{y}{(x^2+y^2+z^2)^{3/2}}$，$R=\\dfrac{z}{(x^2+y^2+z^2)^{3/2}}$，则 $\\dfrac{\\partial P}{\\partial x}=\\dfrac{y^2+z^2-2x^2}{(x^2+y^2+z^2)^{5/2}}$，$\\dfrac{\\partial Q}{\\partial y}=\\dfrac{x^2+z^2-2y^2}{(x^2+y^2+z^2)^{5/2}}$，$\\dfrac{\\partial R}{\\partial z}=\\dfrac{x^2+y^2-2z^2}{(x^2+y^2+z^2)^{5/2}}$，故 $\\dfrac{\\partial P}{\\partial x}+\\dfrac{\\partial Q}{\\partial y}+\\dfrac{\\partial R}{\\partial z}=0$。",
            "1. 这时 $P,Q,R$ 在 $\\Omega\\cup S$ 上有连续的一阶偏微商，由高斯公式 $\\displaystyle\\oiint_{S^+}\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}=\\iiint_\\Omega0\\,\\mathrm{d}V=0$。",
            "2. 由于 $\\Omega$ 内含原点，$P,Q,R$ 在原点无定义，不满足定理条件。取一个含原点的小球面 $S_1$ 把奇点“挖掉”，记 $S$ 与 $S_1$ 之间的区域为 $\\Omega_1$，则 $\\iint_{(S\\cup S_1)^+}\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}=\\iiint_{\\Omega_1}0\\,\\mathrm{d}V=0$。这里 $(S\\cup S_1)^+$ 的外侧指：$S$ 取外侧，$S_1$ 取指向“洞”的内侧。",
            "于是 $\\iint_{(S\\cup S_1)^+}\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}=\\iint_{S^+}\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}-\\iint_{S_1^+}\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}=0$，故 $\\displaystyle\\iint_{S^+}\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}=\\iint_{S_1^+}\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}=4\\pi$（后一积分即上一节例 2.4 的结果）。"
          ],
          "answer": "（1）$0$；（2）$4\\pi$",
          "source": "chap8-6.pdf",
          "pages": "第 8–9 页"
        },
        {
          "id": "pe-8-6-05",
          "sectionId": "pk-8-6",
          "label": "例 5",
          "problem": "求 $I=\\iint_{S^+}\\dfrac{x\\,\\mathrm{d}y\\,\\mathrm{d}z+y\\,\\mathrm{d}z\\,\\mathrm{d}x+z\\,\\mathrm{d}x\\,\\mathrm{d}y}{(x^2+y^2+z^2)^{3/2}}$，其中 $S^+$ 是抛物面 $z=2(1-x^2-y^2)$ 在 $Oxy$ 平面上方的部分的上侧。",
          "solution": [
            "曲面 $S$ 与 $Oxy$ 平面的交线为 $x^2+y^2=1$。添加辅助曲面 $S_1$：$z=\\sqrt{1-x^2-y^2}$（$x^2+y^2\\leqslant1$），$S_1$ 位于 $S$ 的内部（讲义注明不能添加平面 $S_2$：$z=0$，$x^2+y^2\\leqslant1$，见 editorNote）。$S\\cup S_1$ 围成的区域记为 $\\Omega_1$。在 $\\Omega_1$ 上 $\\dfrac{\\partial P}{\\partial x}+\\dfrac{\\partial Q}{\\partial y}+\\dfrac{\\partial R}{\\partial z}=0$，故",
            "$\\displaystyle\\iint_{(S\\cup S_1)^+}\\frac{x\\,\\mathrm{d}y\\,\\mathrm{d}z+y\\,\\mathrm{d}z\\,\\mathrm{d}x+z\\,\\mathrm{d}x\\,\\mathrm{d}y}{(x^2+y^2+z^2)^{3/2}}=\\iiint_{\\Omega_1}0\\,\\mathrm{d}V=0$，其中“+”表示上侧，“−”表示下侧。于是 $I=\\iint_{S^+}(\\ldots)=\\iint_{S_1^+}(\\ldots)$，而在 $S_1$ 上有 $x^2+y^2+z^2=1$，这个第二型曲面积分可直接计算，也可以再利用高斯公式：添加辅助面 $S_2$：$z=0$（$x^2+y^2\\leqslant1$），$S_1\\cup S_2$ 围成的区域记为 $\\Omega_2$：$x^2+y^2+z^2\\leqslant1$（$z\\geqslant0$）。",
            "利用高斯公式，$\\displaystyle\\iint_{(S_1\\cup S_2)^+}x\\,\\mathrm{d}y\\,\\mathrm{d}z+y\\,\\mathrm{d}z\\,\\mathrm{d}x+z\\,\\mathrm{d}x\\,\\mathrm{d}y=\\iiint_{\\Omega_2}(1+1+1)\\,\\mathrm{d}V=3\\iiint_{\\Omega_2}\\mathrm{d}V=3\\cdot\\frac{2\\pi}{3}=2\\pi$。由于 $(S_1\\cup S_2)^+=S_1^+\\cup S_2^-$，于是",
            "$\\displaystyle I=2\\pi-\\iint_{S_2^-}x\\,\\mathrm{d}y\\,\\mathrm{d}z+y\\,\\mathrm{d}z\\,\\mathrm{d}x+z\\,\\mathrm{d}x\\,\\mathrm{d}y=2\\pi-\\iint_D[x\\cdot0+y\\cdot0+0\\cdot(-1)]\\,\\mathrm{d}x\\,\\mathrm{d}y=2\\pi$，其中 $D=\\{(x,y)\\mid x^2+y^2\\leqslant1\\}$。"
          ],
          "answer": "$I=2\\pi$",
          "editorNote": "讲义第 10 页括号内写“不能添加平面 S₂: z=0，因为它不包含原点”，疑为笔误，应理解为：添加该平面后围成的区域包含原点（奇点），不满足高斯公式条件。讲义脚注还说明此题太特殊、没有推广价值，并建议直接计算而不要换来换去；后一步之所以能添加含原点的辅助面，是因为此时新的被积向量场 x, y, z 已可以定义在原点。",
          "source": "chap8-6.pdf",
          "pages": "第 9–11 页"
        },
        {
          "id": "pe-8-6-06",
          "sectionId": "pk-8-6",
          "label": "例 6",
          "problem": "求 $I=\\int_{L^+}y\\,\\mathrm{d}x+z\\,\\mathrm{d}y+x\\,\\mathrm{d}z$，其中 $L$ 是平面 $x+y+z=1$ 在三个坐标面上截出的三角形 $S$ 的边界，从 $x$ 轴正向看去为逆时针方向。",
          "solution": [
            "方法一：取三角形 $S$ 的上侧 $S^+$，由行列式形式的公式，$\\displaystyle I=\\iint_{S^+}\\begin{vmatrix}\\mathrm{d}y\\,\\mathrm{d}z&\\mathrm{d}z\\,\\mathrm{d}x&\\mathrm{d}x\\,\\mathrm{d}y\\\\ \\dfrac{\\partial}{\\partial x}&\\dfrac{\\partial}{\\partial y}&\\dfrac{\\partial}{\\partial z}\\\\ y&z&x\\end{vmatrix}=-\\iint_{S^+}\\left(\\mathrm{d}y\\,\\mathrm{d}z+\\mathrm{d}z\\,\\mathrm{d}x+\\mathrm{d}x\\,\\mathrm{d}y\\right)$。",
            "曲面 $S$ 的方程为 $z=1-x-y$，其在 $Oxy$ 平面上的投影区域为 $D$：$x\\geqslant0$，$y\\geqslant0$，$x+y\\leqslant1$，法向量为 $(1,1,1)$，故 $\\displaystyle I=-3\\iint_D\\mathrm{d}x\\,\\mathrm{d}y=-3\\cdot\\frac12=-\\frac32$。",
            "方法二：利用方向余弦形式的公式及法向量 $(1,1,1)$，$(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)=\\left(\\dfrac{1}{\\sqrt3},\\dfrac{1}{\\sqrt3},\\dfrac{1}{\\sqrt3}\\right)$，于是 $\\displaystyle I=\\iint_{S^+}\\begin{vmatrix}\\cos\\alpha&\\cos\\beta&\\cos\\gamma\\\\ \\dfrac{\\partial}{\\partial x}&\\dfrac{\\partial}{\\partial y}&\\dfrac{\\partial}{\\partial z}\\\\ y&z&x\\end{vmatrix}\\mathrm{d}S=-\\frac{3}{\\sqrt3}\\iint_S\\mathrm{d}S=-\\frac{3}{\\sqrt3}\\cdot\\frac{\\sqrt3}{2}=-\\frac32$，其中等边三角形 $S$ 的面积为 $\\dfrac{\\sqrt3}{2}$。讲义脚注：求平面 $x+y+z=1$ 的法向量最简单的方法是利用隐函数求导。"
          ],
          "answer": "$I=-\\dfrac{3}{2}$",
          "source": "chap8-6.pdf",
          "pages": "第 14–15 页"
        },
        {
          "id": "pe-8-6-07",
          "sectionId": "pk-8-6",
          "label": "例 7",
          "problem": "求 $I=\\oint_{L^+}(y^2+z^2)\\,\\mathrm{d}x+(x^2+z^2)\\,\\mathrm{d}y+(x^2+y^2)\\,\\mathrm{d}z$，其中 $L$ 是球面 $x^2+y^2+z^2=2Rx$ 与柱面 $x^2+y^2=2rx$ 的交线。",
          "solution": [
            "取 $S$ 为球面上由 $L$ 围成的部分，$z=f(x,y)=\\sqrt{2Rx-x^2-y^2}$，取上侧，其中 $(x,y)$ 在区域 $D=\\{(x,y)\\mid x^2+y^2\\leqslant2rx\\}$ 内变化。",
            "由斯托克斯公式，$\\displaystyle I=\\iint_{S^+}\\begin{vmatrix}\\mathrm{d}y\\,\\mathrm{d}z&\\mathrm{d}z\\,\\mathrm{d}x&\\mathrm{d}x\\,\\mathrm{d}y\\\\ \\dfrac{\\partial}{\\partial x}&\\dfrac{\\partial}{\\partial y}&\\dfrac{\\partial}{\\partial z}\\\\ y^2+z^2&x^2+z^2&x^2+y^2\\end{vmatrix}=2\\iint_{S^+}(y-z)\\,\\mathrm{d}y\\,\\mathrm{d}z+(z-x)\\,\\mathrm{d}z\\,\\mathrm{d}x+(x-y)\\,\\mathrm{d}x\\,\\mathrm{d}y$。",
            "为了计算这个第二型曲面积分，注意 $f_x=\\dfrac{R-x}{z}$，$f_y=\\dfrac{-y}{z}$，立即得 $\\displaystyle I=2\\iint_D\\left[(y-z)(-f_x)+(z-x)(-f_y)+(x-y)\\right]\\mathrm{d}x\\,\\mathrm{d}y=2\\iint_D\\left[\\frac{(z-y)(R-x)}{z}+\\frac{(z-x)y}{z}+(x-y)\\right]\\mathrm{d}x\\,\\mathrm{d}y$，其中 $z=\\sqrt{2Rx-x^2-y^2}$。",
            "把分子展开：$(z-y)(R-x)+y(z-x)+(x-y)z=zR-yR+xy$，故被积函数为 $R-\\dfrac{Ry}{z}+\\dfrac{xy}{z}$。由于 $D$ 关于 $x$ 轴对称，含 $y$ 的奇函数项 $\\iint_D\\dfrac{y(x-R)}{\\sqrt{2Rx-x^2-y^2}}\\,\\mathrm{d}x\\,\\mathrm{d}y$、$\\iint_D\\left(\\sqrt{2Rx-x^2-y^2}-x\\right)\\dfrac{y}{\\sqrt{2Rx-x^2-y^2}}\\,\\mathrm{d}x\\,\\mathrm{d}y$ 及 $\\iint_D-y\\,\\mathrm{d}x\\,\\mathrm{d}y$ 均为 $0$（讲义此处标注待复核，见 editorNote）。",
            "于是最后有 $\\displaystyle I=2\\iint_D[(R-x)+x]\\,\\mathrm{d}x\\,\\mathrm{d}y=2\\iint_DR\\,\\mathrm{d}x\\,\\mathrm{d}y=2R\\cdot\\pi r^2=2\\pi Rr^2$。"
          ],
          "answer": "$I=2\\pi Rr^2$",
          "editorNote": "讲义第 16 页的中间展开式标注 [?]：转写稿中被积式写作 [(z-y)(R-x)/z + (z-x)y/z + (x-y)]，与按公式逐项代入的结果一致（复核无误）；但其后“余下的项形如 …”一段文字与公式明显错乱，无法逐字照录，此处按被积函数化简为 R - Ry/z + xy/z 后利用对称性整理，数值结果与讲义一致。",
          "source": "chap8-6.pdf",
          "pages": "第 15–17 页"
        },
        {
          "id": "pe-8-6-08",
          "sectionId": "pk-8-6",
          "label": "例 8",
          "problem": "求 $I=\\oint_{L^+}(y-z)\\,\\mathrm{d}x+(z-x)\\,\\mathrm{d}y+(x-y)\\,\\mathrm{d}z$，其中 $L$ 为椭圆 $x^2+y^2=a^2$，$\\dfrac{x}{a}+\\dfrac{z}{b}=1$（$a>0$，$b>0$），从 $x$ 轴正向看去，$L^+$ 为逆时针方向。",
          "solution": [
            "取 $S$ 为 $L$ 围成的平面（椭圆盘），取上侧（法向量与 $z$ 轴正向夹角为锐角），曲线方向与法向量符合右手法则。由于 $S$ 是平面，其法向量为常向量 $\\left(\\dfrac{1}{a},0,\\dfrac{1}{b}\\right)$，单位法向量为 $\\boldsymbol{n}=\\dfrac{\\left(\\dfrac{1}{a},0,\\dfrac{1}{b}\\right)}{\\sqrt{\\dfrac{1}{a^2}+\\dfrac{1}{b^2}}}$，即 $(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)=\\left(\\dfrac{b}{\\sqrt{a^2+b^2}},\\ 0,\\ \\dfrac{a}{\\sqrt{a^2+b^2}}\\right)$。",
            "则由方向余弦形式的斯托克斯公式，",
            "$\\displaystyle I=\\iint_{S^+}\\begin{vmatrix}\\cos\\alpha&\\cos\\beta&\\cos\\gamma\\\\ \\dfrac{\\partial}{\\partial x}&\\dfrac{\\partial}{\\partial y}&\\dfrac{\\partial}{\\partial z}\\\\ y-z&z-x&x-y\\end{vmatrix}\\mathrm{d}S=\\iint_S\\left[\\frac{b}{\\sqrt{a^2+b^2}}(-2)+\\frac{a}{\\sqrt{a^2+b^2}}(-2)\\right]\\mathrm{d}S=\\frac{-2(a+b)}{\\sqrt{a^2+b^2}}\\cdot\\pi a\\sqrt{a^2+b^2}=-2\\pi a(a+b)$。",
            "其中椭圆盘的面积为 $\\pi a\\sqrt{a^2+b^2}$。讲义脚注：“从 $x$ 轴正向看去”即把眼睛放在 $x$ 轴正向上观察。"
          ],
          "answer": "$I=-2\\pi a(a+b)$",
          "source": "chap8-6.pdf",
          "pages": "第 17–18 页"
        },
        {
          "id": "pe-8-6-09",
          "sectionId": "pk-8-6",
          "label": "例 9",
          "problem": "求 $I=\\int_{L^+}(x^2+y+z)\\,\\mathrm{d}x+(y^2+x+z)\\,\\mathrm{d}y+(z^2+x+y)\\,\\mathrm{d}z$，其中 $L$ 是联结 $O(0,0,0)$ 和 $A(1,1,1)$ 的一条光滑曲线，方向是从 $O$ 到 $A$。",
          "solution": [
            "$L$ 不是闭曲线，添加联结 $A$，$O$ 两点的直线段组成闭曲线。再取 $S$ 为以 $L\\cup AO$ 为边界的一张光滑曲面，$S^+$ 的定向与 $L^+\\cup AO$ 构成右手系。利用斯托克斯公式，",
            "$\\displaystyle\\int_{L^+\\cup AO}(x^2+y+z)\\,\\mathrm{d}x+(y^2+x+z)\\,\\mathrm{d}y+(z^2+x+y)\\,\\mathrm{d}z=\\iint_{S^+}\\begin{vmatrix}\\mathrm{d}y\\,\\mathrm{d}z&\\mathrm{d}z\\,\\mathrm{d}x&\\mathrm{d}x\\,\\mathrm{d}y\\\\ \\dfrac{\\partial}{\\partial x}&\\dfrac{\\partial}{\\partial y}&\\dfrac{\\partial}{\\partial z}\\\\ x^2+y+z&y^2+x+z&z^2+x+y\\end{vmatrix}=\\iint_{S^+}(0\\cdot\\mathrm{d}y\\,\\mathrm{d}z-0\\cdot\\mathrm{d}z\\,\\mathrm{d}x+0\\cdot\\mathrm{d}x\\,\\mathrm{d}y)=0$。",
            "于是 $\\displaystyle I=\\int_{OA}(x^2+y+z)\\,\\mathrm{d}x+(y^2+x+z)\\,\\mathrm{d}y+(z^2+x+y)\\,\\mathrm{d}z$。该直线段的参数方程为 $x=t$，$y=t$，$z=t$（$0\\leqslant t\\leqslant1$，$t$ 从 0 到 1 对应 $O$ 到 $A$ 的方向），化为定积分：$\\displaystyle I=\\int_0^1[(t^2+t+t)\\cdot1+(t^2+t+t)\\cdot1+(t^2+t+t)\\cdot1]\\,\\mathrm{d}t=\\int_0^1(3t^2+6t)\\,\\mathrm{d}t=4$。"
          ],
          "answer": "$I=4$",
          "editorNote": "讲义第 19 页推出 I = ∫_{OA}(…) 后，又称“直线段 AO 的参数方程为 x=y=z=t，0≤t≤1”；t 从 0 到 1 实际对应 O 到 A 的方向，与 ∫_{OA} 一致，故“AO”应为 OA 之笔误，此处已按 O 到 A 表述。讲义脚注：向量场的旋度恒为零时，任何闭曲线上的第二型曲线积分值都为零。",
          "source": "chap8-6.pdf",
          "pages": "第 18–19 页"
        }
      ]
    }
  ]
}
