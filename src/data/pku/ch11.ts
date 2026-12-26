import type { CourseChapter } from '../types'

export const ch11: CourseChapter = {
  "id": "pk-ch11",
  "number": 11,
  "title": "广义积分与含参变量积分",
  "subtitle": "11.1 把定积分推广到无穷区间与无界函数，建立无穷积分与瑕积分的概念、绝对/条件收敛以及柯西原理、比较判别法、狄利克雷与阿贝尔判别法；11.2 讨论含参变量的正常积分的连续性、可积性与可微性；11.3 研究含参变量广义积分的一致收敛及其性质，并介绍 Γ 函数与 B 函数",
  "sections": [
    {
      "id": "pk-11-1",
      "chapterId": "pk-ch11",
      "number": "11.1",
      "title": "广义积分",
      "intro": "本节把定积分推广到两类情形：积分区间为无穷区间的无穷积分，以及被积函数在有限区间上无界的瑕积分，统称广义积分。先复习趋向无穷的函数极限及其柯西条件，再给出无穷积分与瑕积分的定义、牛顿—莱布尼茨公式等基本性质；随后建立柯西收敛原理、绝对收敛与条件收敛的概念，以及比较判别法（含极限形式）、狄利克雷判别法与阿贝尔判别法，并通过 $\\int_1^{+\\infty}\\frac{\\mathrm{d}x}{x^p}$、$\\int_0^1\\frac{\\mathrm{d}x}{x^p}$、$\\int_1^{+\\infty}\\frac{\\sin x}{x^p}\\,\\mathrm{d}x$ 等基本例子说明判别法的用法，最后讨论既有瑕点又是无穷区间的混合型积分。",
      "sources": [
        "chap11-1.pdf",
        "changyongshoulianjifen.pdf"
      ],
      "cards": [
        {
          "id": "pc-11-1-01",
          "sectionId": "pk-11-1",
          "kind": "definition",
          "title": "广义积分的分类；复习：趋向无穷的函数极限与柯西条件",
          "brief": "广义积分是普通定积分的推广：积分区间为无穷区间的称无穷积分；被积函数在有限区间上无界的称瑕积分，使函数无界的点称瑕点。$\\lim_{A\\to+\\infty}f(A)=L$ 的定义为：任给 $\\varepsilon>0$，存在 $M$，当 $A>M$ 时 $|f(A)-L|<\\varepsilon$。",
          "body": [
            "无穷积分与瑕积分统称为广义积分。本节先从复习趋向无穷的函数极限入手。",
            "设 $f$ 定义在 $[a,+\\infty)$ 上。若存在常数 $L$，使得对任意 $\\varepsilon>0$，存在 $M$，当 $A>M$ 时有 $|f(A)-L|<\\varepsilon$，则称 $L$ 为 $f(A)$ 当 $A\\to+\\infty$ 时的极限。类似可定义 $\\lim_{A\\to-\\infty}f(A)=L$。极限也可以发散到 $+\\infty$ 或 $-\\infty$；还存在既不收敛也不发散到 $\\pm\\infty$ 的情形，例如 $\\lim_{x\\to+\\infty}x\\sin x$ 不存在（函数在正负之间无限振荡）。",
            "结论 1.1（柯西条件）：$\\lim_{A\\to+\\infty}f(A)$ 存在的充要条件是：对任意 $\\varepsilon>0$，存在 $M$，使得对任意 $A_1,A_2>M$，都有 $|f(A_1)-f(A_2)|<\\varepsilon$。",
            "结论 1.2（由柯西条件与单调有界数列极限定理推出）：① 若 $\\lim_{x\\to+\\infty}f(x)=L$ 存在，则 $f$ 在 $[a,+\\infty)$ 上有界；② 若 $f$ 在 $[a,+\\infty)$ 上单调，则 $\\lim_{x\\to+\\infty}f(x)$ 存在当且仅当 $f$ 在 $[a,+\\infty)$ 上有界。"
          ],
          "formulas": [
            "\\lim_{A\\to+\\infty}f(A)=L\\iff\\forall\\varepsilon>0,\\ \\exists M,\\ \\forall A>M:\\ |f(A)-L|<\\varepsilon",
            "\\lim_{A\\to+\\infty}f(A)\\ \\text{存在}\\iff\\forall\\varepsilon>0,\\ \\exists M,\\ \\forall A_1,A_2>M:\\ |f(A_1)-f(A_2)|<\\varepsilon"
          ],
          "source": "chap11-1.pdf",
          "pages": "第 3–4 页"
        },
        {
          "id": "pc-11-1-02",
          "sectionId": "pk-11-1",
          "kind": "definition",
          "title": "定义 1.1：三种无穷积分",
          "brief": "$\\int_a^{+\\infty}f(x)\\,\\mathrm{d}x$ 定义为极限 $\\lim_{A\\to+\\infty}\\int_a^A f(x)\\,\\mathrm{d}x$，极限存在称收敛，否则称发散；$\\int_{-\\infty}^{b}$ 类似；$\\int_{-\\infty}^{+\\infty}$ 定义为 $\\int_{-\\infty}^0+\\int_0^{+\\infty}$，两者都收敛时才收敛。",
          "body": [
            "引入例：求曲线 $y=\\frac{1}{x^2}$（$x\\ge1$）、直线 $x=1$ 与 $y=0$ 所围面积 $S$。先算 $[1,A]$ 上的面积 $S_A=\\int_1^A\\frac{\\mathrm{d}x}{x^2}=\\left[-\\frac1x\\right]_1^A=1-\\frac1A$，令 $A\\to+\\infty$ 得 $S=1$，记作 $\\int_1^{+\\infty}\\frac{1}{x^2}\\,\\mathrm{d}x$，称为 $y=\\frac{1}{x^2}$ 在 $[1,+\\infty)$ 上的无穷积分。",
            "1. 设 $f$ 在 $[a,+\\infty)$ 上有定义，且对任意 $A>a$，$f$ 在 $[a,A]$ 上可积。若极限 $\\lim_{A\\to+\\infty}\\int_a^A f(x)\\,\\mathrm{d}x$ 存在，则称无穷积分 $\\int_a^{+\\infty}f(x)\\,\\mathrm{d}x$ 收敛，其值即为该极限；若极限不存在，则称该无穷积分发散。",
            "2. 设 $f$ 在 $(-\\infty,b]$ 上有定义，且对任意 $A<b$，$f$ 在 $[A,b]$ 上可积。若极限 $\\lim_{A\\to-\\infty}\\int_A^b f(x)\\,\\mathrm{d}x$ 存在，则称 $\\int_{-\\infty}^b f(x)\\,\\mathrm{d}x$ 收敛；否则称其发散。",
            "3. $(-\\infty,+\\infty)$ 上的无穷积分定义为 $\\int_{-\\infty}^{+\\infty}f(x)\\,\\mathrm{d}x=\\int_{-\\infty}^0 f(x)\\,\\mathrm{d}x+\\int_0^{+\\infty}f(x)\\,\\mathrm{d}x$，当且仅当右端两个无穷积分都收敛时它收敛。",
            "以后讨论只针对 $[a,+\\infty)$ 上的无穷积分，其余两种情形类似。"
          ],
          "formulas": [
            "\\int_a^{+\\infty}f(x)\\,\\mathrm{d}x:=\\lim_{A\\to+\\infty}\\int_a^A f(x)\\,\\mathrm{d}x",
            "\\int_{-\\infty}^{b}f(x)\\,\\mathrm{d}x:=\\lim_{A\\to-\\infty}\\int_A^b f(x)\\,\\mathrm{d}x",
            "\\int_{-\\infty}^{+\\infty}f(x)\\,\\mathrm{d}x:=\\int_{-\\infty}^0 f(x)\\,\\mathrm{d}x+\\int_0^{+\\infty}f(x)\\,\\mathrm{d}x",
            "\\int_1^{+\\infty}\\frac{\\mathrm{d}x}{x^2}=\\lim_{A\\to+\\infty}\\left(1-\\frac1A\\right)=1"
          ],
          "source": "chap11-1.pdf",
          "pages": "第 4–5 页"
        },
        {
          "id": "pc-11-1-03",
          "sectionId": "pk-11-1",
          "kind": "formula",
          "title": "无穷积分的基本性质：线性性、牛顿—莱布尼茨公式、区间可加性与分部积分",
          "brief": "非零常数因子不改变敛散性；线性性、牛顿—莱布尼茨公式 $\\int_a^{+\\infty}f\\,\\mathrm{d}x=F(x)\\big|_a^{+\\infty}$、区间可加性、换元与分部积分公式在收敛意义下成立；收敛性只与“尾部”有关。",
          "body": [
            "由定义不难看出：① 若 $k\\ne0$，则 $\\int_a^{+\\infty}f(x)\\,\\mathrm{d}x$ 与 $\\int_a^{+\\infty}kf(x)\\,\\mathrm{d}x$ 同敛散；② 无穷积分的线性性：和的积分等于积分的和（右端各积分收敛时）。",
            "③ 无穷积分的牛顿—莱布尼茨公式：若 $F$ 是 $f$ 在 $[a,+\\infty)$ 上的原函数，则 $\\int_a^{+\\infty}f(x)\\,\\mathrm{d}x=F(x)\\big|_a^{+\\infty}=\\lim_{x\\to+\\infty}F(x)-F(a)$。",
            "④ 区间可加性：设 $f$ 在 $[a,+\\infty)$ 上可积，$c>a$，则 $\\int_a^{+\\infty}f=\\int_a^c f+\\int_c^{+\\infty}f$。无穷积分的收敛性只与积分的“尾部”有关，讨论收敛性时起点 $a$ 可以任意改动。",
            "⑤ 由函数极限与定积分的性质，还可推出与定积分类似的其他性质，如换元公式与分部积分公式。"
          ],
          "formulas": [
            "\\int_a^{+\\infty}\\big[k_1f(x)+k_2g(x)\\big]\\,\\mathrm{d}x=k_1\\int_a^{+\\infty}f(x)\\,\\mathrm{d}x+k_2\\int_a^{+\\infty}g(x)\\,\\mathrm{d}x",
            "\\int_a^{+\\infty}f(x)\\,\\mathrm{d}x=F(x)\\Big|_a^{+\\infty}=\\lim_{x\\to+\\infty}F(x)-F(a)",
            "\\int_a^{+\\infty}f(x)\\,\\mathrm{d}x=\\int_a^c f(x)\\,\\mathrm{d}x+\\int_c^{+\\infty}f(x)\\,\\mathrm{d}x",
            "\\int_a^{+\\infty}g(x)\\,\\mathrm{d}f(x)=\\big[f(x)g(x)\\big]_a^{+\\infty}-\\int_a^{+\\infty}f(x)\\,\\mathrm{d}g(x)"
          ],
          "exampleIds": [
            "pe-11-1-01",
            "pe-11-1-02",
            "pe-11-1-03",
            "pe-11-1-04",
            "pe-11-1-05",
            "pe-11-1-06"
          ],
          "source": "chap11-1.pdf",
          "pages": "第 5–6 页"
        },
        {
          "id": "pc-11-1-04",
          "sectionId": "pk-11-1",
          "kind": "theorem",
          "title": "定理 1.1：无穷积分的柯西收敛原理",
          "brief": "$\\int_a^{+\\infty}f(x)\\,\\mathrm{d}x$ 收敛的充要条件是：任给 $\\varepsilon>0$，存在 $M>a$，使得对任意 $A,A'>M$ 都有 $\\left|\\int_A^{A'}f(x)\\,\\mathrm{d}x\\right|<\\varepsilon$。",
          "body": [
            "设 $f$ 在 $[a,+\\infty)$ 上有定义，且对任意 $A>a$，$f$ 在 $[a,A]$ 上可积。",
            "证明：由无穷积分的定义，$\\int_a^{+\\infty}f(x)\\,\\mathrm{d}x=\\lim_{A\\to+\\infty}g(A)$，其中 $g(A)=\\int_a^A f(x)\\,\\mathrm{d}x$。由结论 1.1（函数极限的柯西条件），$\\lim_{A\\to+\\infty}g(A)$ 存在当且仅当对任意 $\\varepsilon>0$，存在 $M$，当 $A,A'>M$ 时 $|g(A')-g(A)|=\\left|\\int_A^{A'}f(x)\\,\\mathrm{d}x\\right|<\\varepsilon$。",
            "注意：柯西原理只涉及积分的“尾部”，因此当原函数无法明显写出时，它是判别敛散性的理论基础。"
          ],
          "formulas": [
            "\\int_a^{+\\infty}f(x)\\,\\mathrm{d}x\\ \\text{收敛}\\iff\\forall\\varepsilon>0,\\ \\exists M>a,\\ \\forall A,A'>M:\\ \\left|\\int_A^{A'}f(x)\\,\\mathrm{d}x\\right|<\\varepsilon"
          ],
          "source": "chap11-1.pdf",
          "pages": "第 9 页"
        },
        {
          "id": "pc-11-1-05",
          "sectionId": "pk-11-1",
          "kind": "definition",
          "title": "命题 1.1 与定义 1.2：绝对收敛与条件收敛",
          "brief": "若 $\\int_a^{+\\infty}|f|$ 收敛，则 $\\int_a^{+\\infty}f$ 也收敛（逆命题不成立）。$\\int_a^{+\\infty}|f|$ 收敛称绝对收敛；$\\int_a^{+\\infty}f$ 收敛而 $\\int_a^{+\\infty}|f|$ 发散称条件收敛。",
          "body": [
            "命题 1.1：若 $\\int_a^{+\\infty}|f(x)|\\,\\mathrm{d}x$ 收敛，则 $\\int_a^{+\\infty}f(x)\\,\\mathrm{d}x$ 也收敛。证明：由 $\\int_a^{+\\infty}|f|$ 收敛及柯西收敛原理，对任意 $\\varepsilon>0$，存在 $M$，当 $A,A'>M$ 时 $\\left|\\int_A^{A'}|f(x)|\\,\\mathrm{d}x\\right|<\\varepsilon$，而 $\\left|\\int_A^{A'}f(x)\\,\\mathrm{d}x\\right|\\le\\int_A^{A'}|f(x)|\\,\\mathrm{d}x<\\varepsilon$，再由柯西收敛原理即得。",
            "注意：逆命题并不成立，即 $\\int_a^{+\\infty}f$ 收敛不能推出 $\\int_a^{+\\infty}|f|$ 收敛（例 1.10 给出反例 $\\int_1^{+\\infty}\\frac{\\sin x}{x^p}\\,\\mathrm{d}x$，$0<p\\le1$）。",
            "定义 1.2：若 $\\int_a^{+\\infty}|f(x)|\\,\\mathrm{d}x$ 收敛，则称 $\\int_a^{+\\infty}f(x)\\,\\mathrm{d}x$ 绝对收敛；若 $\\int_a^{+\\infty}f(x)\\,\\mathrm{d}x$ 收敛而 $\\int_a^{+\\infty}|f(x)|\\,\\mathrm{d}x$ 发散，则称其条件收敛。"
          ],
          "formulas": [
            "\\left|\\int_A^{A'}f(x)\\,\\mathrm{d}x\\right|\\le\\int_A^{A'}|f(x)|\\,\\mathrm{d}x"
          ],
          "source": "chap11-1.pdf",
          "pages": "第 10 页"
        },
        {
          "id": "pc-11-1-06",
          "sectionId": "pk-11-1",
          "kind": "corollary",
          "title": "命题 1.2：非负函数的无穷积分收敛当且仅当部分积分有界",
          "brief": "设 $f\\ge0$ 可积，则 $\\int_a^{+\\infty}f$ 收敛当且仅当 $g(A)=\\int_a^A f$ 在 $[a,+\\infty)$ 上有界。去掉非负条件后，$g(A)$ 有界不足以保证收敛。",
          "body": [
            "证明：因 $f\\ge0$，$g(A)$ 单调递增。由结论 1.2，单调函数的极限存在当且仅当函数有界。",
            "注意：若去掉非负条件，则“$g(A)$ 有界”不足以保证 $\\int_a^{+\\infty}f(x)\\,\\mathrm{d}x$ 收敛（$g(A)$ 单调性不再成立时结论 1.2 不再适用），例如 $g(A)=\\sin A$ 有界但无极限。"
          ],
          "formulas": [
            "f(x)\\ge0:\\quad \\int_a^{+\\infty}f(x)\\,\\mathrm{d}x\\ \\text{收敛}\\iff g(A)=\\int_a^A f(x)\\,\\mathrm{d}x\\ \\text{在}\\ [a,+\\infty)\\ \\text{上有界}"
          ],
          "source": "chap11-1.pdf",
          "pages": "第 10 页"
        },
        {
          "id": "pc-11-1-07",
          "sectionId": "pk-11-1",
          "kind": "theorem",
          "title": "定理 1.2：无穷积分的比较判别法",
          "brief": "设 $f,g$ 非负可积且 $0\\le f(x)\\le g(x)$（$x\\ge a$）。若 $\\int_a^{+\\infty}g$ 收敛，则 $\\int_a^{+\\infty}f$ 收敛；若 $\\int_a^{+\\infty}f$ 发散，则 $\\int_a^{+\\infty}g$ 发散。",
          "body": [
            "证明：令 $F(t)=\\int_a^t f(x)\\,\\mathrm{d}x$，$G(t)=\\int_a^t g(x)\\,\\mathrm{d}x$，则 $0\\le F(t)\\le G(t)$。(1) 若 $\\int_a^{+\\infty}g$ 收敛，则 $\\lim_{t\\to+\\infty}G(t)=L<+\\infty$ 存在，故 $F(t)$ 单调递增且有上界 $L$，由命题 1.2 知 $\\int_a^{+\\infty}f$ 收敛。(2) 取 (1) 的逆否命题即得。",
            "在大多数情形下，判别无穷积分敛散性的方法：① 直接使用牛顿—莱布尼茨公式 $\\int_a^{+\\infty}f(x)\\,\\mathrm{d}x=F(x)\\big|_a^{+\\infty}$；② 当原函数无法明显写出时，利用比较判别法，与形如 $\\int_1^{+\\infty}\\frac{\\mathrm{d}x}{x^\\alpha}$（$\\alpha>0$）的积分比较（见例 1.3）。",
            "例如 $\\int_1^{+\\infty}\\frac{\\sin x}{x^{1+p}}\\,\\mathrm{d}x$ 与 $\\int_1^{+\\infty}\\frac{\\cos x}{x^{1+p}}\\,\\mathrm{d}x$（$p>0$）：因 $\\left|\\frac{\\sin x}{x^{1+p}}\\right|\\le\\frac{1}{x^{1+p}}$，$\\left|\\frac{\\cos x}{x^{1+p}}\\right|\\le\\frac{1}{x^{1+p}}$，而 $\\int_1^{+\\infty}\\frac{\\mathrm{d}x}{x^{1+p}}$（$p>0$）收敛，故两者绝对收敛（注意这些函数的原函数不是初等函数，不能直接求原函数）。",
            "由于 $|f(x)|\\ge0$，定理 1.2 也给出了绝对收敛的判别方法；而条件收敛的判别需要狄利克雷判别法与阿贝尔判别法。"
          ],
          "formulas": [
            "0\\le f(x)\\le g(x),\\ x\\ge a:\\quad \\int_a^{+\\infty}g(x)\\,\\mathrm{d}x\\ \\text{收敛}\\ \\Longrightarrow\\ \\int_a^{+\\infty}f(x)\\,\\mathrm{d}x\\ \\text{收敛}",
            "0\\le f(x)\\le g(x),\\ x\\ge a:\\quad \\int_a^{+\\infty}f(x)\\,\\mathrm{d}x\\ \\text{发散}\\ \\Longrightarrow\\ \\int_a^{+\\infty}g(x)\\,\\mathrm{d}x\\ \\text{发散}",
            "\\left|\\frac{\\sin x}{x^{1+p}}\\right|\\le\\frac{1}{x^{1+p}},\\qquad \\left|\\frac{\\cos x}{x^{1+p}}\\right|\\le\\frac{1}{x^{1+p}}\\qquad(p>0)"
          ],
          "exampleIds": [
            "pe-11-1-07",
            "pe-11-1-08"
          ],
          "source": "chap11-1.pdf",
          "pages": "第 11–12 页"
        },
        {
          "id": "pc-11-1-08",
          "sectionId": "pk-11-1",
          "kind": "theorem",
          "title": "定理 1.3：无穷积分的比较判别法的极限形式",
          "brief": "设 $f,g$ 非负可积且 $\\lim_{x\\to+\\infty}\\frac{f(x)}{g(x)}=k$：若 $0<k<+\\infty$ 则两者同敛散；若 $k=0$ 且 $\\int g$ 收敛，则 $\\int f$ 收敛；若 $k=+\\infty$ 且 $\\int g$ 发散，则 $\\int f$ 发散。",
          "body": [
            "证明：(1) 由 $\\lim_{x\\to+\\infty}\\frac{f(x)}{g(x)}=k$（$0<k<+\\infty$），当 $x$ 充分大时 $\\frac{k}{2}<\\frac{f(x)}{g(x)}<\\frac{3k}{2}$，即 $\\frac{k}{2}g(x)<f(x)<\\frac{3k}{2}g(x)$，由定理 1.2 得两者同敛散。",
            "(2) 由 $\\lim_{x\\to+\\infty}\\frac{f(x)}{g(x)}=0$，当 $x$ 充分大时 $\\frac{f(x)}{g(x)}<1$，即 $f(x)<g(x)$，由定理 1.2 得证。",
            "(3) 由 $k=+\\infty$，当 $x$ 充分大时 $\\frac{f(x)}{g(x)}>1$，即 $f(x)>g(x)$，由定理 1.2 得证。",
            "实际使用时常取 $g(x)=\\frac{1}{x^\\alpha}$，通过 $f(x)$ 与 $\\frac{1}{x^\\alpha}$ 的比较（等价无穷小）确定敛散性。"
          ],
          "formulas": [
            "\\lim_{x\\to+\\infty}\\frac{f(x)}{g(x)}=k\\in(0,+\\infty)\\ \\Longrightarrow\\ \\int_a^{+\\infty}f(x)\\,\\mathrm{d}x\\ \\text{与}\\ \\int_a^{+\\infty}g(x)\\,\\mathrm{d}x\\ \\text{同敛散}",
            "k=0,\\ \\int_a^{+\\infty}g\\ \\text{收敛}\\ \\Longrightarrow\\ \\int_a^{+\\infty}f\\ \\text{收敛};\\qquad k=+\\infty,\\ \\int_a^{+\\infty}g\\ \\text{发散}\\ \\Longrightarrow\\ \\int_a^{+\\infty}f\\ \\text{发散}"
          ],
          "exampleIds": [
            "pe-11-1-09"
          ],
          "source": "chap11-1.pdf",
          "pages": "第 13 页"
        },
        {
          "id": "pc-11-1-09",
          "sectionId": "pk-11-1",
          "kind": "theorem",
          "title": "定理 1.4：无穷积分的狄利克雷判别法",
          "brief": "对 $\\int_a^{+\\infty}f(x)g(x)\\,\\mathrm{d}x$：若 $f$ 单调且 $\\lim_{x\\to+\\infty}f(x)=0$，并且对任意 $A\\ge a$，$\\left|\\int_a^A g(x)\\,\\mathrm{d}x\\right|\\le M$ 有界，则该无穷积分收敛。",
          "body": [
            "设 $f(x)$、$g(x)$ 定义在 $[a,+\\infty)$ 上，考虑无穷积分 $\\int_a^{+\\infty}f(x)g(x)\\,\\mathrm{d}x$。若满足：① $f(x)$ 在 $[a,+\\infty)$ 上单调，且 $\\lim_{x\\to+\\infty}f(x)=0$；② 对任意 $A\\ge a$，$\\int_a^A g(x)\\,\\mathrm{d}x$ 有界，即存在常数 $M>0$ 使 $\\left|\\int_a^A g(x)\\,\\mathrm{d}x\\right|\\le M$，则上述无穷积分收敛。",
            "定理 1.4 与无穷级数情形的狄利克雷判别法显著类似：$\\int_a^{+\\infty}f(x)g(x)\\,\\mathrm{d}x$ 对应级数 $\\sum_{n=1}^{\\infty}a_nb_n$，条件“$\\int_a^A g(x)\\,\\mathrm{d}x$ 有界”对应“部分和 $\\sum_{k=1}^n b_k$ 有界”。定理 1.4 与定理 1.5 的证明从略。",
            "典型应用：$\\int_1^{+\\infty}\\frac{\\sin x}{x^p}\\,\\mathrm{d}x$（$0<p\\le1$），取 $f(x)=x^{-p}$ 单调趋于 0，$g(x)=\\sin x$ 满足 $\\left|\\int_1^A\\sin x\\,\\mathrm{d}x\\right|=|\\cos1-\\cos A|\\le2$ 有界。"
          ],
          "formulas": [
            "f\\ \\text{单调},\\ \\lim_{x\\to+\\infty}f(x)=0,\\ \\left|\\int_a^A g(x)\\,\\mathrm{d}x\\right|\\le M\\ (\\forall A\\ge a)\\ \\Longrightarrow\\ \\int_a^{+\\infty}f(x)g(x)\\,\\mathrm{d}x\\ \\text{收敛}",
            "\\left|\\int_1^A\\sin x\\,\\mathrm{d}x\\right|=|\\cos1-\\cos A|\\le2"
          ],
          "exampleIds": [
            "pe-11-1-10"
          ],
          "source": "chap11-1.pdf",
          "pages": "第 14–15 页"
        },
        {
          "id": "pc-11-1-10",
          "sectionId": "pk-11-1",
          "kind": "theorem",
          "title": "定理 1.5：无穷积分的阿贝尔判别法",
          "brief": "对 $\\int_a^{+\\infty}f(x)g(x)\\,\\mathrm{d}x$：若 $f$ 在 $[a,+\\infty)$ 上单调有界（从而 $\\lim_{x\\to+\\infty}f(x)$ 存在），且 $\\int_a^{+\\infty}g(x)\\,\\mathrm{d}x$ 收敛，则该无穷积分收敛。",
          "body": [
            "设 $f(x)$、$g(x)$ 定义在 $[a,+\\infty)$ 上，考虑无穷积分 $\\int_a^{+\\infty}f(x)g(x)\\,\\mathrm{d}x$。若满足：① $f(x)$ 在 $[a,+\\infty)$ 上单调有界（从而 $\\lim_{x\\to+\\infty}f(x)$ 存在）；② 无穷积分 $\\int_a^{+\\infty}g(x)\\,\\mathrm{d}x$ 收敛，则上述无穷积分收敛。证明从略。",
            "典型应用：已知 $\\int_1^{+\\infty}\\frac{\\sin x}{x}\\,\\mathrm{d}x$ 收敛，乘以单调有界的 $1+e^{-x}$ 仍收敛；或用反证法，若 $\\int_1^{+\\infty}\\frac{\\sin x}{x^p}\\,\\mathrm{d}x$（$p\\le0$）收敛，乘以单调有界的 $x^p$ 得 $\\int_1^{+\\infty}\\sin x\\,\\mathrm{d}x$ 收敛，与例 1.1 矛盾。"
          ],
          "formulas": [
            "f\\ \\text{单调有界},\\ \\int_a^{+\\infty}g(x)\\,\\mathrm{d}x\\ \\text{收敛}\\ \\Longrightarrow\\ \\int_a^{+\\infty}f(x)g(x)\\,\\mathrm{d}x\\ \\text{收敛}"
          ],
          "exampleIds": [
            "pe-11-1-10",
            "pe-11-1-11"
          ],
          "source": "chap11-1.pdf",
          "pages": "第 15 页"
        },
        {
          "id": "pc-11-1-11",
          "sectionId": "pk-11-1",
          "kind": "definition",
          "title": "定义 1.3：四种瑕积分（反常积分）",
          "brief": "被积函数在某点附近无界，该点称瑕点。以下限 $a$ 为瑕点为例，$\\int_a^b f\\,\\mathrm{d}x:=\\lim_{\\varepsilon\\to0+}\\int_{a+\\varepsilon}^b f\\,\\mathrm{d}x$，极限存在称收敛。上限为瑕点、上下限都是瑕点、瑕点在区间内部均类似定义（拆成两个瑕积分，都收敛才收敛）。",
          "body": [
            "引入例 1.12：$\\int_0^1\\frac{\\mathrm{d}x}{\\sqrt[4]{x}}$。函数 $\\frac{1}{\\sqrt[4]{x}}$ 在 $x=0$ 附近无界，$x=0$ 为瑕点。几何上即求曲线 $y=\\frac{1}{\\sqrt[4]{x}}$ 与直线 $x=0$、$x=1$、$y=0$ 所围面积 $S$。对任意 $\\varepsilon>0$，$S_\\varepsilon=\\int_\\varepsilon^1\\frac{\\mathrm{d}x}{\\sqrt[4]{x}}=\\frac43x^{\\frac34}\\bigg|_\\varepsilon^1=\\frac43\\left(1-\\varepsilon^{\\frac34}\\right)$，当 $\\varepsilon\\to0+$ 时 $S_\\varepsilon$ 无限接近于 $\\frac43$，故自然定义 $S=\\lim_{\\varepsilon\\to0+}\\int_\\varepsilon^1\\frac{\\mathrm{d}x}{\\sqrt[4]{x}}=\\frac43$。",
            "1.（积分下限是瑕点）设 $f(x)$ 在 $(a,b]$ 上有定义，且 $f$ 在 $a$ 点附近无界（$a$ 为瑕点），并对任意 $\\varepsilon>0$（$a+\\varepsilon<b$），$f$ 在 $[a+\\varepsilon,b]$ 上可积。若极限 $\\lim_{\\varepsilon\\to0+}\\int_{a+\\varepsilon}^b f(x)\\,\\mathrm{d}x$ 存在，则称瑕积分 $\\int_a^b f(x)\\,\\mathrm{d}x$ 收敛，其值即为该极限；若极限不存在，则称该瑕积分发散。",
            "2.（积分上限是瑕点）设 $f(x)$ 在 $[a,b)$ 上有定义，$b$ 为瑕点，并对任意 $\\varepsilon>0$，$f$ 在 $[a,b-\\varepsilon]$ 上可积。若极限 $\\lim_{\\varepsilon\\to0+}\\int_a^{b-\\varepsilon}f(x)\\,\\mathrm{d}x$ 存在，则称瑕积分 $\\int_a^b f(x)\\,\\mathrm{d}x$ 收敛；否则称其发散。",
            "3.（上限与下限都是瑕点）设 $a$、$b$ 都是瑕点，任取 $c\\in(a,b)$，定义 $\\int_a^b f=\\int_a^c f+\\int_c^b f$，当且仅当右端两个瑕积分都收敛时，左端收敛。",
            "4.（瑕点在积分区间之内）设 $c\\in(a,b)$ 为瑕点，定义 $\\int_a^b f=\\int_a^c f+\\int_c^b f$，当且仅当右端两个瑕积分都收敛时，左端收敛。",
            "一个瑕积分收敛与否与被积函数在瑕点附近的性态有关：$\\int_0^1\\frac{1}{\\sqrt[4]{x}}\\,\\mathrm{d}x$ 收敛，但容易验证 $\\int_0^1\\frac{\\mathrm{d}x}{x}$ 发散，因为 $\\int_\\varepsilon^1\\frac{\\mathrm{d}x}{x}=\\ln x\\big|_\\varepsilon^1=-\\ln\\varepsilon\\to+\\infty$（$\\varepsilon\\to0+$）。"
          ],
          "formulas": [
            "\\int_a^b f(x)\\,\\mathrm{d}x:=\\lim_{\\varepsilon\\to0+}\\int_{a+\\varepsilon}^b f(x)\\,\\mathrm{d}x\\qquad(a\\ \\text{为瑕点})",
            "\\int_a^b f(x)\\,\\mathrm{d}x:=\\lim_{\\varepsilon\\to0+}\\int_a^{b-\\varepsilon} f(x)\\,\\mathrm{d}x\\qquad(b\\ \\text{为瑕点})",
            "\\int_a^b f(x)\\,\\mathrm{d}x=\\int_a^c f(x)\\,\\mathrm{d}x+\\int_c^b f(x)\\,\\mathrm{d}x\\qquad(a,b\\ \\text{都是瑕点，或}\\ c\\in(a,b)\\ \\text{为瑕点})",
            "\\int_\\varepsilon^1\\frac{\\mathrm{d}x}{\\sqrt[4]{x}}=\\frac43x^{\\frac34}\\Bigg|_\\varepsilon^1=\\frac43\\left(1-\\varepsilon^{\\frac34}\\right)\\to\\frac43\\qquad(\\varepsilon\\to0+)"
          ],
          "exampleIds": [
            "pe-11-1-12"
          ],
          "source": "chap11-1.pdf",
          "pages": "第 18–20 页"
        },
        {
          "id": "pc-11-1-12",
          "sectionId": "pk-11-1",
          "kind": "formula",
          "title": "瑕积分的牛顿—莱布尼茨公式与基本性质",
          "brief": "瑕积分也有与定积分类似的性质（牛顿—莱布尼茨公式、区间可加性、线性性、换元法与分部积分法），只需在代入边界时理解为取相应的极限：$\\int_a^b f\\,\\mathrm{d}x=F(b)-\\lim_{x\\to a+}F(x)$（$a$ 为瑕点）。",
          "body": [
            "瑕积分也有与定积分类似的性质，如牛顿—莱布尼茨公式、区间可加性、线性性、换元法与分部积分法等，只需在代入边界时理解为取相应的极限。",
            "1. 只有下限 $x=a$ 是瑕点时，$\\int_a^b f(x)\\,\\mathrm{d}x=\\lim_{c\\to a+}\\int_c^b f(x)\\,\\mathrm{d}x$；若 $F$ 是 $f$ 的原函数，则 $\\int_a^b f(x)\\,\\mathrm{d}x=F(b)-\\lim_{x\\to a+}F(x)$。",
            "2. 只有上限 $x=b$ 是瑕点时，$\\int_a^b f(x)\\,\\mathrm{d}x=\\lim_{c\\to b-}\\int_a^c f(x)\\,\\mathrm{d}x=\\lim_{x\\to b-}F(x)-F(a)$。",
            "3. 如果上限与下限都是瑕点，则（选取一个固定的中点 $c\\in(a,b)$）$\\int_a^b f=\\lim_{u\\to a+}\\int_u^c f+\\lim_{v\\to b-}\\int_c^v f$；若 $F$ 是 $f$ 在 $(a,b)$ 上的原函数，则 $\\int_a^b f=\\big[F(c)-\\lim_{x\\to a+}F(x)\\big]+\\big[\\lim_{x\\to b-}F(x)-F(c)\\big]=\\lim_{x\\to b-}F(x)-\\lim_{x\\to a+}F(x)$，其中 $F(c)$ 两项相互抵消。"
          ],
          "formulas": [
            "\\int_a^b f(x)\\,\\mathrm{d}x=\\lim_{c\\to a+}\\int_c^b f(x)\\,\\mathrm{d}x=F(b)-\\lim_{x\\to a+}F(x)\\qquad(a\\ \\text{为瑕点})",
            "\\int_a^b f(x)\\,\\mathrm{d}x=\\lim_{c\\to b-}\\int_a^c f(x)\\,\\mathrm{d}x=\\lim_{x\\to b-}F(x)-F(a)\\qquad(b\\ \\text{为瑕点})",
            "\\int_a^b f(x)\\,\\mathrm{d}x=\\lim_{x\\to b-}F(x)-\\lim_{x\\to a+}F(x)\\qquad(a,b\\ \\text{都为瑕点})"
          ],
          "exampleIds": [
            "pe-11-1-13",
            "pe-11-1-14",
            "pe-11-1-15",
            "pe-11-1-16",
            "pe-11-1-17"
          ],
          "source": "chap11-1.pdf",
          "pages": "第 22–23 页"
        },
        {
          "id": "pc-11-1-13",
          "sectionId": "pk-11-1",
          "kind": "theorem",
          "title": "定理 1.6、命题 1.3 与定理 1.7：瑕积分的柯西收敛原理与比较判别法",
          "brief": "以下限 $a$ 为瑕点：柯西原理——收敛当且仅当任给 $\\varepsilon>0$，存在 $\\delta>0$，对 $0<\\delta_1,\\delta_2<\\delta$ 有 $\\left|\\int_{a+\\delta_1}^{a+\\delta_2}f\\right|<\\varepsilon$；绝对收敛推出收敛；非负函数的比较判别法与无穷积分类似。",
          "body": [
            "定理 1.6（瑕积分的柯西收敛原理）：设 $f$ 在 $(a,b]$ 上有定义，$a$ 为瑕点，且对任意 $\\delta>0$，$f$ 在 $[a+\\delta,b]$ 上可积。则瑕积分 $\\int_a^b f(x)\\,\\mathrm{d}x$ 收敛的充要条件是：对任意 $\\varepsilon>0$，存在 $\\delta>0$，使得对任意 $0<\\delta_1<\\delta$，$0<\\delta_2<\\delta$，都有 $\\left|\\int_{a+\\delta_1}^{a+\\delta_2}f(x)\\,\\mathrm{d}x\\right|<\\varepsilon$。",
            "命题 1.3：设 $a$ 为瑕点。若 $\\int_a^b|f(x)|\\,\\mathrm{d}x$ 收敛，则 $\\int_a^b f(x)\\,\\mathrm{d}x$ 也收敛。绝对收敛与条件收敛的概念与无穷积分情形完全类似；对非负函数，也有与命题 1.2 类似的结论。",
            "定理 1.7（瑕积分的比较判别法）：设 $f(x)$、$g(x)$ 是 $(a,b]$ 上的非负可积函数，$a$ 为瑕点，且 $0\\le f(x)\\le g(x)$，则：① 若 $\\int_a^b g$ 收敛，则 $\\int_a^b f$ 收敛；② 若 $\\int_a^b f$ 发散，则 $\\int_a^b g$ 发散。",
            "与无穷积分类似，常用的比较对象是 $\\int_a^b\\frac{\\mathrm{d}x}{(x-a)^p}$ 与 $\\int_a^b\\frac{\\mathrm{d}x}{(b-x)^p}$（$p>0$），当 $p<1$ 时收敛，当 $p\\ge1$ 时发散。"
          ],
          "formulas": [
            "\\int_a^b f(x)\\,\\mathrm{d}x\\ \\text{收敛}\\iff\\forall\\varepsilon>0,\\ \\exists\\delta>0,\\ 0<\\delta_1,\\delta_2<\\delta:\\ \\left|\\int_{a+\\delta_1}^{a+\\delta_2}f(x)\\,\\mathrm{d}x\\right|<\\varepsilon",
            "0\\le f(x)\\le g(x)\\ (a<x\\le b):\\quad \\int_a^b g\\ \\text{收敛}\\Longrightarrow\\int_a^b f\\ \\text{收敛};\\qquad \\int_a^b f\\ \\text{发散}\\Longrightarrow\\int_a^b g\\ \\text{发散}"
          ],
          "source": "chap11-1.pdf",
          "pages": "第 23 页"
        },
        {
          "id": "pc-11-1-14",
          "sectionId": "pk-11-1",
          "kind": "theorem",
          "title": "定理 1.8：瑕积分的比较判别法的极限形式",
          "brief": "设 $f,g$ 在 $(a,b]$ 上非负可积，$a$ 为瑕点，$\\lim_{x\\to a+}\\frac{f(x)}{g(x)}=k$：$0<k<+\\infty$ 时同敛散；$k=0$ 且 $\\int g$ 收敛则 $\\int f$ 收敛；$k=+\\infty$ 且 $\\int g$ 发散则 $\\int f$ 发散。",
          "body": [
            "设 $f(x)$、$g(x)$ 是 $(a,b]$ 上的非负可积函数，$a$ 为瑕点，且 $\\lim_{x\\to a+}\\frac{f(x)}{g(x)}=k$。① 若 $0<k<+\\infty$，则 $\\int_a^b f$ 与 $\\int_a^b g$ 同敛散；② 若 $k=0$ 且 $\\int_a^b g$ 收敛，则 $\\int_a^b f$ 收敛；③ 若 $k=+\\infty$ 且 $\\int_a^b g$ 发散，则 $\\int_a^b f$ 发散。证明与定理 1.3 完全平行。",
            "比较判别法（包括极限形式）只适用于不变号的函数。当被积函数变号时，需要用狄利克雷判别法与阿贝尔判别法（见下一张卡片）。"
          ],
          "formulas": [
            "\\lim_{x\\to a+}\\frac{f(x)}{g(x)}=k\\in(0,+\\infty)\\ \\Longrightarrow\\ \\int_a^b f\\ \\text{与}\\ \\int_a^b g\\ \\text{同敛散}",
            "\\int_a^b\\frac{\\mathrm{d}x}{(x-a)^p}\\ \\text{与}\\ \\int_a^b\\frac{\\mathrm{d}x}{(b-x)^p}\\quad(p>0):\\quad p<1\\ \\text{收敛},\\ p\\ge1\\ \\text{发散}"
          ],
          "exampleIds": [
            "pe-11-1-18",
            "pe-11-1-19",
            "pe-11-1-20"
          ],
          "source": "chap11-1.pdf",
          "pages": "第 24 页"
        },
        {
          "id": "pc-11-1-15",
          "sectionId": "pk-11-1",
          "kind": "theorem",
          "title": "定理 1.9 与定理 1.10：瑕积分的狄利克雷判别法与阿贝尔判别法",
          "brief": "设 $a$ 为瑕点，$F(c)=\\int_c^b f$。狄利克雷：$|F(c)|\\le M$ 有界且 $g$ 单调、$\\lim_{x\\to a+}g(x)=0$，则 $\\int_a^b fg$ 收敛；阿贝尔：$\\int_a^b f$ 收敛且 $g$ 单调有界，则 $\\int_a^b fg$ 收敛。",
          "body": [
            "定理 1.9（瑕积分的狄利克雷判别法）：设 $a$ 为瑕点，$f$、$g$ 在 $(a,b]$ 上有定义，且对任意 $c\\in(a,b]$，$f$ 在 $[c,b]$ 上可积。令 $F(c)=\\int_c^b f(x)\\,\\mathrm{d}x$。若 ① 存在常数 $M>0$，使得对任意 $c\\in(a,b]$ 都有 $|F(c)|\\le M$；② $g$ 在 $(a,b]$ 上单调，且 $\\lim_{x\\to a+}g(x)=0$，则瑕积分 $\\int_a^b f(x)g(x)\\,\\mathrm{d}x=\\lim_{c\\to a+}\\int_c^b f(x)g(x)\\,\\mathrm{d}x$ 收敛。",
            "定理 1.10（瑕积分的阿贝尔判别法）：设 $a$ 为瑕点，$f$、$g$ 在 $(a,b]$ 上有定义，且对任意 $c\\in(a,b]$，$f$ 在 $[c,b]$ 上可积。若 ① 瑕积分 $\\int_a^b f(x)\\,\\mathrm{d}x$ 收敛；② $g$ 在 $(a,b]$ 上单调且有界，则瑕积分 $\\int_a^b f(x)g(x)\\,\\mathrm{d}x=\\lim_{c\\to a+}\\int_c^b f(x)g(x)\\,\\mathrm{d}x$ 收敛。",
            "这两个判别法与无穷积分情形完全平行，证明从略。瑕点在上限 $b$ 的情形，把 $F(c)=\\int_a^c f$ 有界作为条件即可。"
          ],
          "formulas": [
            "\\left|\\int_c^b f(x)\\,\\mathrm{d}x\\right|\\le M,\\ g\\ \\text{单调},\\ \\lim_{x\\to a+}g(x)=0\\ \\Longrightarrow\\ \\int_a^b f(x)g(x)\\,\\mathrm{d}x\\ \\text{收敛}\\quad\\text{（狄利克雷）}",
            "\\int_a^b f(x)\\,\\mathrm{d}x\\ \\text{收敛},\\ g\\ \\text{单调有界}\\ \\Longrightarrow\\ \\int_a^b f(x)g(x)\\,\\mathrm{d}x\\ \\text{收敛}\\quad\\text{（阿贝尔）}"
          ],
          "source": "chap11-1.pdf",
          "pages": "第 25 页"
        },
        {
          "id": "pc-11-1-16",
          "sectionId": "pk-11-1",
          "kind": "method",
          "title": "方法：既是无穷积分又是瑕积分的混合型积分",
          "brief": "遇到既是无穷积分又是瑕积分的积分（如 $\\int_1^{+\\infty}\\frac{e^{-x^2}}{(x-1)^p}\\,\\mathrm{d}x$），应拆成若干个只含一个“坏端点”的积分，每个积分分别判别，全部收敛时原积分才收敛。",
          "body": [
            "例如 $\\int_1^{+\\infty}\\frac{e^{-x^2}}{(x-1)^p}\\,\\mathrm{d}x$：取任意 $c>1$，把积分分为 $\\int_1^c+\\int_c^{+\\infty}$。第一个是瑕积分（$x=1$ 为瑕点）：当 $p\\ge1$ 时发散，当 $p<1$ 时收敛（与 $\\frac{1}{(x-1)^p}$ 比较）；第二个是无穷积分，因 $e^{-x^2}$ 衰减极快，对任意 $p$ 都收敛。故原积分当 $p<1$ 时收敛，当 $p\\ge1$ 时发散。",
            "有时还会遇到有多个瑕点的无穷瑕积分。例如 $\\int_a^{+\\infty}f(x)\\,\\mathrm{d}x$，其中 $f$ 在 $[a,+\\infty)$ 上有两个瑕点 $c_1,c_2$，$a<c_1<c_2<+\\infty$。取 $b,B$ 满足 $a<c_1<b<c_2<B<+\\infty$，把积分分为 $\\int_a^{c_1}$、$\\int_{c_1}^b$、$\\int_b^{c_2}$、$\\int_{c_2}^B$、$\\int_B^{+\\infty}$ 五个，原积分收敛当且仅当这五个积分都收敛；否则发散。",
            "要点：每一个分段积分至多有一个端点是瑕点（或为无穷），这样才能分别用瑕积分或无穷积分的判别法。"
          ],
          "formulas": [
            "\\int_1^{+\\infty}\\frac{e^{-x^2}}{(x-1)^p}\\,\\mathrm{d}x=\\int_1^c\\frac{e^{-x^2}}{(x-1)^p}\\,\\mathrm{d}x+\\int_c^{+\\infty}\\frac{e^{-x^2}}{(x-1)^p}\\,\\mathrm{d}x\\qquad(c>1)"
          ],
          "exampleIds": [
            "pe-11-1-21"
          ],
          "source": "chap11-1.pdf",
          "pages": "第 25–27 页"
        },
        {
          "id": "pc-11-1-17",
          "sectionId": "pk-11-1",
          "kind": "formula",
          "title": "常用收敛的无穷积分与瑕积分表",
          "brief": "汇总常用于比较判别的积分：$\\int_1^\\infty x^{-p}\\,\\mathrm{d}x$ 当 $p>1$ 收敛；$\\int_0^1 x^{-p}\\,\\mathrm{d}x$ 当 $p<1$ 收敛；$\\int_0^\\infty e^{-ax^2}\\,\\mathrm{d}x$、$\\int_0^\\infty e^{-ax}\\,\\mathrm{d}x$（$a>0$）、$\\int_0^\\infty\\frac{\\sin x}{x}\\,\\mathrm{d}x=\\frac{\\pi}{2}$、$\\Gamma$ 积分等。",
          "body": [
            "常见无穷积分：$\\int_1^\\infty e^{-x}\\,\\mathrm{d}x=e^{-1}$；$\\int_0^\\infty e^{-x^2}\\,\\mathrm{d}x=\\frac{\\sqrt\\pi}{2}$；$\\int_0^\\infty e^{-ax^2}\\,\\mathrm{d}x$ 与 $\\int_0^\\infty e^{-ax}\\,\\mathrm{d}x$ 当 $a>0$ 时分别为 $\\frac{\\sqrt\\pi}{2\\sqrt a}$ 与 $\\frac1a$，当 $a\\le0$ 时发散；$\\int_0^\\infty\\frac{1}{x}\\,\\mathrm{d}x$ 发散；$\\int_0^\\infty x^{\\alpha-1}e^{-x}\\,\\mathrm{d}x=\\Gamma(\\alpha)$（$\\alpha>0$）；$\\int_0^\\infty\\frac{\\sin x}{x}\\,\\mathrm{d}x=\\frac{\\pi}{2}$；$\\int_1^\\infty\\frac{\\sin x}{x^p}\\,\\mathrm{d}x$ 当 $p>0$ 收敛、$p\\le0$ 发散；$\\int_0^\\infty ar^x\\,\\mathrm{d}x$ 当 $0<r<1$ 时为 $\\frac{a}{-\\ln r}$，$r\\ge1$ 时发散。",
            "常见瑕积分：$\\int_0^1 x^{-p}\\,\\mathrm{d}x$ 与 $\\int_0^1\\frac{\\mathrm{d}x}{(1-x)^p}$ 当 $p<1$ 时为 $\\frac{1}{1-p}$，$p\\ge1$ 时发散；$\\int_0^1\\frac{\\mathrm{d}x}{\\sqrt{1-x}}=2$；一般地 $\\int_a^b\\frac{\\mathrm{d}x}{(x-a)^p}$ 与 $\\int_a^b\\frac{\\mathrm{d}x}{(b-x)^p}$ 当 $p<1$ 时为 $\\frac{(b-a)^{1-p}}{1-p}$，$p\\ge1$ 时发散（换元 $t=x-a$ 或 $t=b-x$ 即化为 $\\int_0^{b-a}t^{-p}\\,\\mathrm{d}t$）。"
          ],
          "formulas": [
            "\\int_1^{\\infty}x^{-p}\\,\\mathrm{d}x=\\begin{cases}\\dfrac{1}{p-1}, & p>1\\quad\\text{（收敛）},\\\\ +\\infty, & p\\le1\\quad\\text{（发散）}.\\end{cases}",
            "\\int_0^{1}x^{-p}\\,\\mathrm{d}x=\\begin{cases}\\dfrac{1}{1-p}, & p<1\\quad\\text{（收敛）},\\\\ +\\infty, & p\\ge1\\quad\\text{（发散）}.\\end{cases}",
            "\\int_a^b\\frac{\\mathrm{d}x}{(x-a)^p}\\xlongequal{t=x-a}\\int_0^{b-a}t^{-p}\\,\\mathrm{d}t=\\begin{cases}\\dfrac{(b-a)^{1-p}}{1-p}, & p<1\\quad\\text{（收敛）},\\\\ +\\infty, & p\\ge1\\quad\\text{（发散）}.\\end{cases}",
            "\\int_0^{\\infty}e^{-ax^2}\\,\\mathrm{d}x=\\begin{cases}\\dfrac{\\sqrt{\\pi}}{2\\sqrt{a}}, & a>0\\quad\\text{（收敛）},\\\\ \\infty, & a\\le0\\quad\\text{（发散）},\\end{cases}\\qquad \\int_0^{\\infty}e^{-ax}\\,\\mathrm{d}x=\\begin{cases}\\dfrac{1}{a}, & a>0\\quad\\text{（收敛）},\\\\ \\infty, & a\\le0\\quad\\text{（发散）}.\\end{cases}",
            "\\int_0^{\\infty}\\frac{\\sin x}{x}\\,\\mathrm{d}x=\\frac{\\pi}{2},\\qquad \\int_0^{\\infty}x^{\\alpha-1}e^{-x}\\,\\mathrm{d}x=\\Gamma(\\alpha)\\ (\\alpha>0),\\qquad \\int_0^{\\infty}ar^x\\,\\mathrm{d}x=\\begin{cases}\\dfrac{a}{-\\ln r}, & 0<r<1\\quad\\text{（收敛）},\\\\ \\infty, & r\\ge1\\quad\\text{（发散）}.\\end{cases}"
          ],
          "source": "changyongshoulianjifen.pdf",
          "pages": "第 1–2 页"
        }
      ],
      "examples": [
        {
          "id": "pe-11-1-01",
          "sectionId": "pk-11-1",
          "label": "例 1",
          "problem": "证明：(1) $\\int_0^{+\\infty}\\cos x\\,\\mathrm{d}x$ 发散；(2) $\\int_0^{+\\infty}\\sin x\\,\\mathrm{d}x$ 发散。",
          "solution": [
            "对任意 $A>0$，$\\int_0^A\\cos x\\,\\mathrm{d}x=\\big[\\sin x\\big]_0^A=\\sin A$，当 $A\\to+\\infty$ 时 $\\sin A$ 无极限，故 $\\int_0^{+\\infty}\\cos x\\,\\mathrm{d}x$ 发散。",
            "同理，$\\int_0^A\\sin x\\,\\mathrm{d}x=\\big[-\\cos x\\big]_0^A=1-\\cos A$ 当 $A\\to+\\infty$ 时无极限，故 $\\int_0^{+\\infty}\\sin x\\,\\mathrm{d}x$ 发散。"
          ],
          "answer": "两个积分都发散",
          "editorNote": "讲义原页写作 $\\int_0^A\\cos x\\,\\mathrm{d}x=[-\\sin x]_0^A=-\\sin A$，系笔误：$\\cos x$ 的原函数是 $\\sin x$，正确应为 $\\sin A$。结论不受影响（$\\pm\\sin A$ 都无极限），此处已按正确式写出。",
          "source": "chap11-1.pdf",
          "pages": "第 6 页"
        },
        {
          "id": "pe-11-1-02",
          "sectionId": "pk-11-1",
          "label": "例 2",
          "problem": "证明：$\\int_1^{+\\infty}e^{-x}\\,\\mathrm{d}x$ 收敛。",
          "solution": [
            "对任意 $A>1$，$\\int_1^A e^{-x}\\,\\mathrm{d}x=\\big[-e^{-x}\\big]_1^A=-\\left(e^{-A}-e^{-1}\\right)$。",
            "令 $A\\to+\\infty$ 得 $\\int_1^{+\\infty}e^{-x}\\,\\mathrm{d}x=\\lim_{A\\to+\\infty}\\int_1^A e^{-x}\\,\\mathrm{d}x=e^{-1}$。故该积分收敛，且其值为 $e^{-1}$。"
          ],
          "answer": "收敛，且 $\\int_1^{+\\infty}e^{-x}\\,\\mathrm{d}x=e^{-1}$",
          "source": "chap11-1.pdf",
          "pages": "第 6 页"
        },
        {
          "id": "pe-11-1-03",
          "sectionId": "pk-11-1",
          "label": "例 3",
          "problem": "讨论无穷积分 $\\int_1^{+\\infty}\\frac{\\mathrm{d}x}{x^p}$ 的敛散性（$p$ 为常数），其结论与 p-级数 $\\sum_{n=1}^{\\infty}\\frac{1}{n^p}$ 的敛散性完全类似。",
          "solution": [
            "当 $p\\ne1$ 时，$\\int_1^A x^{-p}\\,\\mathrm{d}x=\\frac{x^{1-p}}{1-p}\\Big|_1^A=\\frac{A^{1-p}-1}{1-p}$。",
            "(a) 若 $p>1$，则 $1-p<0$，$\\lim_{A\\to+\\infty}A^{1-p}=0$，故 $\\int_1^{+\\infty}\\frac{\\mathrm{d}x}{x^p}=\\lim_{A\\to+\\infty}\\frac{A^{1-p}-1}{1-p}=\\frac{1}{p-1}$，收敛。",
            "(b) 若 $p<1$，则 $\\lim_{A\\to+\\infty}A^{1-p}=+\\infty$，发散。当 $p=1$ 时，$\\int_1^A\\frac{1}{x}\\,\\mathrm{d}x=\\ln x\\big|_1^A=\\ln A\\to+\\infty$，发散。",
            "小结：$\\int_1^{+\\infty}\\frac{1}{x^p}\\,\\mathrm{d}x=\\begin{cases}\\dfrac{1}{p-1}, & p>1\\ \\text{（收敛）},\\\\ +\\infty, & p\\le1\\ \\text{（发散）}.\\end{cases}$",
            "补充：当 $p>1$ 时，级数 $\\sum_{n=1}^{\\infty}\\frac{1}{n^p}$ 之和定义了黎曼 $\\zeta$ 函数 $\\zeta(p):=\\sum_{n=1}^{\\infty}\\frac{1}{n^p}$，例如 $\\zeta(2)=\\frac{\\pi^2}{6}$，$\\zeta(4)=\\frac{\\pi^4}{90}$。"
          ],
          "answer": "$p>1$ 时收敛且等于 $\\dfrac{1}{p-1}$；$p\\le1$ 时发散",
          "source": "chap11-1.pdf",
          "pages": "第 6–7 页"
        },
        {
          "id": "pe-11-1-04",
          "sectionId": "pk-11-1",
          "label": "例 4",
          "problem": "根据级数的积分判别法，等比级数 $\\sum_{n=0}^{\\infty}\\left(\\frac{1}{2}\\right)^n$ 与积分 $\\int_0^{+\\infty}\\left(\\frac{1}{2}\\right)^x\\,\\mathrm{d}x$ 同敛散。问：$\\int_0^{+\\infty}\\left(\\frac{1}{2}\\right)^x\\,\\mathrm{d}x$ 的值与 $\\sum_{n=0}^{\\infty}\\left(\\frac{1}{2}\\right)^n$ 的值谁大？",
          "solution": [
            "对单调递减的非负函数 $f$，有 $\\sum_{n=0}^{\\infty}f(n)\\ge\\int_0^{+\\infty}f(x)\\,\\mathrm{d}x\\ge\\sum_{n=1}^{\\infty}f(n)$（用矩形面积与曲线下方面积解释）。",
            "具体计算 $f(x)=\\left(\\frac{1}{2}\\right)^x$：$\\sum_{n=0}^{\\infty}\\left(\\frac{1}{2}\\right)^n=\\frac{1}{1-\\frac{1}{2}}=2$；$\\int_0^{+\\infty}\\left(\\frac{1}{2}\\right)^x\\,\\mathrm{d}x=\\frac{1}{\\ln2}\\approx1.4427$。",
            "故 $\\int_0^{+\\infty}\\left(\\frac{1}{2}\\right)^x\\,\\mathrm{d}x<\\sum_{n=0}^{\\infty}\\left(\\frac{1}{2}\\right)^n$。一般地，把离散的项 $u_n$ 换成连续的函数 $f(x)$，级数之和通常大于等于积分之值。",
            "注：对于 $0<a<1$，有 $\\int_0^{+\\infty}a^x\\,\\mathrm{d}x=\\left[\\frac{1}{\\ln a}a^x\\right]_0^{+\\infty}=-\\frac{1}{\\ln a}$。"
          ],
          "answer": "积分比级数小：$\\dfrac{1}{\\ln2}\\approx1.4427<2$",
          "source": "chap11-1.pdf",
          "pages": "第 7–8 页"
        },
        {
          "id": "pe-11-1-05",
          "sectionId": "pk-11-1",
          "label": "例 5",
          "problem": "证明：$\\int_{-\\infty}^{+\\infty}e^{-x}\\,\\mathrm{d}x$ 发散。",
          "solution": [
            "按定义 $\\int_{-\\infty}^{+\\infty}e^{-x}\\,\\mathrm{d}x=\\int_{-\\infty}^0 e^{-x}\\,\\mathrm{d}x+\\int_0^{+\\infty}e^{-x}\\,\\mathrm{d}x$。由例 1.2 知 $\\int_0^{+\\infty}e^{-x}\\,\\mathrm{d}x$ 收敛。",
            "对 $\\int_{-\\infty}^0 e^{-x}\\,\\mathrm{d}x$，取 $A<0$，$\\int_A^0 e^{-x}\\,\\mathrm{d}x=-e^{-x}\\big|_A^0=e^{-A}-1$。令 $A\\to-\\infty$，$e^{-A}\\to+\\infty$，故极限不存在，$\\int_{-\\infty}^0 e^{-x}\\,\\mathrm{d}x$ 发散。",
            "因而 $\\int_{-\\infty}^{+\\infty}e^{-x}\\,\\mathrm{d}x$ 发散。"
          ],
          "answer": "发散",
          "source": "chap11-1.pdf",
          "pages": "第 8–9 页"
        },
        {
          "id": "pe-11-1-06",
          "sectionId": "pk-11-1",
          "label": "例 6",
          "problem": "证明：$\\int_{-\\infty}^{+\\infty}\\frac{1}{1+x^2}\\,\\mathrm{d}x$ 收敛，并求其值。",
          "solution": [
            "由牛顿—莱布尼茨公式，$\\int_0^{+\\infty}\\frac{1}{1+x^2}\\,\\mathrm{d}x=\\arctan x\\big|_0^{+\\infty}=\\lim_{x\\to+\\infty}\\arctan x-\\arctan0=\\frac{\\pi}{2}$。",
            "$\\int_{-\\infty}^0\\frac{1}{1+x^2}\\,\\mathrm{d}x=\\arctan x\\big|_{-\\infty}^0=\\arctan0-\\lim_{x\\to-\\infty}\\arctan x=\\frac{\\pi}{2}$。",
            "故 $\\int_{-\\infty}^{+\\infty}\\frac{1}{1+x^2}\\,\\mathrm{d}x=\\frac{\\pi}{2}+\\frac{\\pi}{2}=\\pi$。"
          ],
          "answer": "收敛，值为 $\\pi$",
          "source": "chap11-1.pdf",
          "pages": "第 9 页"
        },
        {
          "id": "pe-11-1-07",
          "sectionId": "pk-11-1",
          "label": "例 7",
          "problem": "讨论 $\\int_1^{+\\infty}e^{-x^2}\\,\\mathrm{d}x$ 的敛散性。（原函数不是初等函数！）",
          "solution": [
            "原函数不是初等函数，故用比较判别法。当 $x\\ge1$ 时，$0\\le e^{-x^2}\\le e^{-x}$。",
            "由例 1.2 知 $\\int_1^{+\\infty}e^{-x}\\,\\mathrm{d}x$ 收敛，由定理 1.2 知 $\\int_1^{+\\infty}e^{-x^2}\\,\\mathrm{d}x$ 收敛。",
            "（事实上可算出 $\\int_0^{+\\infty}e^{-x^2}\\,\\mathrm{d}x=\\frac{\\sqrt\\pi}{2}$，在概率统计中有重要应用。）"
          ],
          "answer": "收敛",
          "source": "chap11-1.pdf",
          "pages": "第 12 页"
        },
        {
          "id": "pe-11-1-08",
          "sectionId": "pk-11-1",
          "label": "例 8",
          "problem": "讨论 $\\int_1^{+\\infty}\\frac{e^{\\sin x}+\\cos^2x}{x+\\sqrt{x}}\\,\\mathrm{d}x$ 的敛散性。",
          "solution": [
            "估计被积函数的下界：① $\\sin x\\in[-1,1]\\Rightarrow e^{\\sin x}\\ge e^{-1}$；② $\\cos^2x\\ge0\\Rightarrow e^{\\sin x}+\\cos^2x\\ge e^{-1}$；③ $x+\\sqrt{x}\\le2x\\Rightarrow\\frac{1}{x+\\sqrt{x}}\\ge\\frac{1}{2x}$。",
            "于是 $\\frac{e^{\\sin x}+\\cos^2x}{x+\\sqrt{x}}\\ge\\frac{e^{-1}}{2x}=\\frac{1}{2e}\\cdot\\frac{1}{x}$（$x>1$）。",
            "而 $\\int_1^{+\\infty}\\frac{1}{x}\\,\\mathrm{d}x$ 发散（例 1.3，$p=1$），由定理 1.2 知所给积分发散。"
          ],
          "answer": "发散",
          "source": "chap11-1.pdf",
          "pages": "第 12 页"
        },
        {
          "id": "pe-11-1-09",
          "sectionId": "pk-11-1",
          "label": "例 9",
          "problem": "讨论下列无穷积分的敛散性：(1) $\\int_1^{+\\infty}\\frac{\\mathrm{d}x}{\\sqrt{x^3+2x^2-x+1}}$；(2) $\\int_2^{+\\infty}\\frac{\\mathrm{d}x}{x^k\\ln x}$。",
          "solution": [
            "(1) 因 $\\frac{1}{\\sqrt{x^3+2x^2-x+1}}\\sim\\frac{1}{x^{3/2}}$（$x\\to+\\infty$），即 $\\lim_{x\\to+\\infty}\\frac{1/\\sqrt{x^3+2x^2-x+1}}{1/x^{3/2}}=1$，而 $\\int_1^{+\\infty}\\frac{\\mathrm{d}x}{x^{3/2}}$ 收敛（例 1.3，$p=\\frac32>1$），由定理 1.3 知所给积分收敛。",
            "(2) 分情形讨论。(a) $k>1$：当 $x\\ge e$ 时，$\\ln x\\ge1$，故 $\\frac{1}{x^k\\ln x}\\le\\frac{1}{x^k}$，而 $\\int_2^{+\\infty}\\frac{\\mathrm{d}x}{x^k}$ 收敛（$k>1$），由定理 1.2 知所给积分收敛。",
            "(b) $k=1$：$\\int_2^{+\\infty}\\frac{\\mathrm{d}x}{x\\ln x}=\\ln(\\ln x)\\big|_2^{+\\infty}=+\\infty$，发散。",
            "(c) $k<1$：当 $x\\ge e$ 时，$x^k\\le x$，故 $\\frac{1}{x^k\\ln x}\\ge\\frac{1}{x\\ln x}$。由 (b) 及定理 1.2 知所给积分发散。"
          ],
          "answer": "(1) 收敛；(2) 当 $k>1$ 时收敛，当 $k\\le1$ 时发散",
          "source": "chap11-1.pdf",
          "pages": "第 13–14 页"
        },
        {
          "id": "pe-11-1-10",
          "sectionId": "pk-11-1",
          "label": "例 10",
          "problem": "证明：积分 $\\int_1^{+\\infty}\\frac{\\sin x}{x^p}\\,\\mathrm{d}x$ (1) 当 $p>1$ 时绝对收敛；(2) 当 $0<p\\le1$ 时条件收敛；(3) 当 $p\\le0$ 时发散。",
          "solution": [
            "(1) 当 $p>1$ 时，$\\left|\\frac{\\sin x}{x^p}\\right|\\le\\frac{1}{x^p}$，而 $\\int_1^{+\\infty}\\frac{\\mathrm{d}x}{x^p}$ 收敛（例 1.3），故 $\\int_1^{+\\infty}\\frac{\\sin x}{x^p}\\,\\mathrm{d}x$ 绝对收敛。",
            "(2) 当 $0<p\\le1$ 时，先证 $\\int_1^{+\\infty}\\frac{\\sin x}{x^p}\\,\\mathrm{d}x$ 收敛。用狄利克雷判别法：$f(x)=\\frac{1}{x^p}$ 在 $[1,+\\infty)$ 上单调递减，且 $\\lim_{x\\to+\\infty}\\frac{1}{x^p}=0$；$g(x)=\\sin x$，对任意 $A\\ge1$，$\\left|\\int_1^A\\sin x\\,\\mathrm{d}x\\right|=|\\cos1-\\cos A|\\le2$ 有界。故由定理 1.4，该积分收敛。（注意 $\\int_1^{+\\infty}\\sin x\\,\\mathrm{d}x$ 并不收敛，但它在任意有限区间 $[1,A]$ 上的积分随 $A$ 变化保持有界，这正是狄利克雷判别法所要求的。）",
            "其次证明 $\\int_1^{+\\infty}\\left|\\frac{\\sin x}{x^p}\\right|\\,\\mathrm{d}x$ 发散。方法一：令 $g(A)=\\int_1^A\\left|\\frac{\\sin x}{x^p}\\right|\\,\\mathrm{d}x$，因被积函数非负，$g(A)$ 单调递增，只需证 $\\lim_{A\\to+\\infty}g(A)=+\\infty$。注意 $|\\sin x|$ 在每个周期上的积分相等：$\\int_{(n-1)\\pi}^{n\\pi}|\\sin x|\\,\\mathrm{d}x=\\int_0^\\pi\\sin t\\,\\mathrm{d}t=2$。不妨设 $A>2\\pi$，令 $n_0=\\left\\lfloor\\frac{A}{\\pi}\\right\\rfloor$（则 $n_0\\ge2$，$n_0\\pi\\le A$），则 $g(A)\\ge\\int_\\pi^{n_0\\pi}\\frac{|\\sin x|}{x^p}\\,\\mathrm{d}x=\\sum_{n=2}^{n_0}\\int_{(n-1)\\pi}^{n\\pi}\\frac{|\\sin x|}{x^p}\\,\\mathrm{d}x$。在 $[(n-1)\\pi,n\\pi]$ 上 $x\\le n\\pi$，故 $\\int_{(n-1)\\pi}^{n\\pi}\\frac{|\\sin x|}{x^p}\\,\\mathrm{d}x\\ge\\frac{1}{(n\\pi)^p}\\int_{(n-1)\\pi}^{n\\pi}|\\sin x|\\,\\mathrm{d}x=\\frac{2}{(n\\pi)^p}$，从而 $g(A)\\ge\\frac{2}{\\pi^p}\\sum_{n=2}^{n_0}\\frac{1}{n^p}$。由于 $0<p\\le1$ 时级数 $\\sum_{n=2}^{\\infty}\\frac{1}{n^p}$ 发散，其部分和可任意大，故对任意 $M>0$ 可取 $A$ 使 $g(A)>M$，即 $\\lim_{A\\to+\\infty}\\int_1^A\\left|\\frac{\\sin x}{x^p}\\right|\\,\\mathrm{d}x=+\\infty$。",
            "方法二：由 $|\\sin x|\\ge\\sin^2x=\\frac{1-\\cos2x}{2}$，得 $\\left|\\frac{\\sin x}{x^p}\\right|\\ge\\frac{1-\\cos2x}{2x^p}=\\frac{1}{2x^p}-\\frac{\\cos2x}{2x^p}$。由狄利克雷判别法知 $\\int_1^{+\\infty}\\frac{\\cos2x}{2x^p}\\,\\mathrm{d}x$ 收敛，而 $\\int_1^{+\\infty}\\frac{1}{2x^p}\\,\\mathrm{d}x$ 发散（$0<p\\le1$），故由比较判别法，$\\int_1^{+\\infty}\\left|\\frac{\\sin x}{x^p}\\right|\\,\\mathrm{d}x$ 发散。综合知当 $0<p\\le1$ 时该积分条件收敛。",
            "(3) 当 $p\\le0$ 时用反证法。假设 $\\int_1^{+\\infty}\\frac{\\sin x}{x^p}\\,\\mathrm{d}x$ 收敛。注意 $p\\le0$ 时函数 $x^p$ 在 $[1,+\\infty)$ 上单调且有界（$0<x^p\\le1$），由阿贝尔判别法知 $\\int_1^{+\\infty}\\frac{\\sin x}{x^p}\\cdot x^p\\,\\mathrm{d}x=\\int_1^{+\\infty}\\sin x\\,\\mathrm{d}x$ 收敛，与例 1.1 中 $\\int_0^{+\\infty}\\sin x\\,\\mathrm{d}x$ 发散矛盾。故当 $p\\le0$ 时该积分发散。"
          ],
          "answer": "$p>1$ 绝对收敛；$0<p\\le1$ 条件收敛；$p\\le0$ 发散",
          "source": "chap11-1.pdf",
          "pages": "第 15–17 页"
        },
        {
          "id": "pe-11-1-11",
          "sectionId": "pk-11-1",
          "label": "例 11",
          "problem": "判别下列积分是绝对收敛还是条件收敛：(1) $\\int_1^{+\\infty}\\frac{\\sin x}{x}(1+e^{-x})\\,\\mathrm{d}x$；(2) $\\int_1^{+\\infty}\\frac{\\sin\\sqrt{x}}{x}\\,\\mathrm{d}x$。",
          "solution": [
            "(1) 令 $f(x)=\\frac{\\sin x}{x}$，$g(x)=1+e^{-x}$。由例 1.10（$p=1$）知 $\\int_1^{+\\infty}\\frac{\\sin x}{x}\\,\\mathrm{d}x$ 收敛；而 $g(x)=1+e^{-x}$ 单调，且 $1<1+e^{-x}<2$ 有界，由阿贝尔判别法知所给积分收敛。再看绝对收敛性：$\\left|\\frac{\\sin x}{x}(1+e^{-x})\\right|=\\frac{|\\sin x|}{x}(1+e^{-x})>\\frac{|\\sin x|}{x}$，而 $\\int_1^{+\\infty}\\frac{|\\sin x|}{x}\\,\\mathrm{d}x$ 发散（例 1.10 (2)，$p=1$），故由比较判别法知 $\\int_1^{+\\infty}\\left|\\frac{\\sin x}{x}(1+e^{-x})\\right|\\,\\mathrm{d}x$ 发散。所以所给积分条件收敛。",
            "(2) 作换元 $\\sqrt{x}=t$，则 $x=t^2$，$\\mathrm{d}x=2t\\,\\mathrm{d}t$，$\\int_1^{+\\infty}\\frac{\\sin\\sqrt{x}}{x}\\,\\mathrm{d}x=\\int_1^{+\\infty}\\frac{\\sin t}{t^2}\\cdot2t\\,\\mathrm{d}t=2\\int_1^{+\\infty}\\frac{\\sin t}{t}\\,\\mathrm{d}t$，由例 1.10（$p=1$）知其收敛。而 $\\int_1^{+\\infty}\\left|\\frac{\\sin\\sqrt{x}}{x}\\right|\\,\\mathrm{d}x=2\\int_1^{+\\infty}\\frac{|\\sin t|}{t}\\,\\mathrm{d}t$ 发散（例 1.10 (2)）。所以所给积分条件收敛。"
          ],
          "answer": "(1) 条件收敛；(2) 条件收敛",
          "source": "chap11-1.pdf",
          "pages": "第 17–18 页"
        },
        {
          "id": "pe-11-1-12",
          "sectionId": "pk-11-1",
          "label": "例 12",
          "problem": "瑕积分 $\\int_0^1\\frac{\\mathrm{d}x}{\\sqrt[4]{x}}$（引入例：求曲线 $y=\\frac{1}{\\sqrt[4]{x}}$ 与直线 $x=0$、$x=1$、$y=0$ 所围成的面积 $S$）。",
          "solution": [
            "函数 $\\frac{1}{\\sqrt[4]{x}}$ 在 $x=0$ 附近无界，$x=0$ 为瑕点。对任意 $\\varepsilon>0$，$S_\\varepsilon=\\int_\\varepsilon^1\\frac{\\mathrm{d}x}{\\sqrt[4]{x}}=\\frac43x^{\\frac34}\\bigg|_\\varepsilon^1=\\frac43\\left(1-\\varepsilon^{\\frac34}\\right)$。",
            "当 $\\varepsilon\\to0+$ 时 $S_\\varepsilon$ 无限接近于 $\\frac43$。因而自然定义 $S=\\lim_{\\varepsilon\\to0+}\\int_\\varepsilon^1\\frac{\\mathrm{d}x}{\\sqrt[4]{x}}=\\frac43$。"
          ],
          "answer": "瑕积分收敛，$\\int_0^1\\frac{\\mathrm{d}x}{\\sqrt[4]{x}}=\\dfrac43$",
          "source": "chap11-1.pdf",
          "pages": "第 18–19 页"
        },
        {
          "id": "pe-11-1-13",
          "sectionId": "pk-11-1",
          "label": "例 13",
          "problem": "（积分下限是瑕点）证明：瑕积分 $\\int_0^1\\frac{\\mathrm{d}x}{x^p}$ 当 $p\\ge1$ 时发散，而当 $0<p<1$ 时收敛。",
          "solution": [
            "发现 $x=0$ 为瑕点。当 $p\\ne1$ 时，$\\int_\\varepsilon^1 x^{-p}\\,\\mathrm{d}x=\\frac{x^{1-p}}{1-p}\\bigg|_\\varepsilon^1=\\frac{1-\\varepsilon^{1-p}}{1-p}$。",
            "当 $0<p<1$ 时，$1-p>0$，$\\lim_{\\varepsilon\\to0+}\\varepsilon^{1-p}=0$，故 $\\int_0^1\\frac{\\mathrm{d}x}{x^p}=\\lim_{\\varepsilon\\to0+}\\frac{1-\\varepsilon^{1-p}}{1-p}=\\frac{1}{1-p}$，收敛；当 $p>1$ 时，$1-p<0$，$\\lim_{\\varepsilon\\to0+}\\varepsilon^{1-p}=+\\infty$，发散。",
            "当 $p=1$ 时，$\\int_\\varepsilon^1\\frac{\\mathrm{d}x}{x}=-\\ln\\varepsilon\\to+\\infty$（$\\varepsilon\\to0+$），发散。",
            "由上述例子看出，当自变量 $x$ 趋于瑕点 $a$ 时，被积函数趋于无穷的“速度”决定了瑕积分的敛散性。"
          ],
          "answer": "$0<p<1$ 时收敛且等于 $\\dfrac{1}{1-p}$；$p\\ge1$ 时发散",
          "source": "chap11-1.pdf",
          "pages": "第 20 页"
        },
        {
          "id": "pe-11-1-14",
          "sectionId": "pk-11-1",
          "label": "例 14",
          "problem": "（积分上限是瑕点）与例 1.13 类似，证明：瑕积分 $\\int_0^1\\frac{\\mathrm{d}x}{(1-x)^p}$ 当 $p\\ge1$ 时发散，当 $0<p<1$ 时收敛。",
          "solution": [
            "讲义指出与例 1.13 类似：作换元 $u=1-x$ 即化为 $\\int_0^1\\frac{\\mathrm{d}u}{u^p}$，由例 1.13 的结论即得。"
          ],
          "answer": "$0<p<1$ 时收敛；$p\\ge1$ 时发散",
          "source": "chap11-1.pdf",
          "pages": "第 20 页"
        },
        {
          "id": "pe-11-1-15",
          "sectionId": "pk-11-1",
          "label": "例 15",
          "problem": "（积分上限是瑕点）判别瑕积分 $\\int_0^1\\frac{\\mathrm{d}x}{(2-x)\\sqrt{1-x}}$ 的敛散性，并求其值。",
          "solution": [
            "$x=1$ 为瑕点。对任意 $\\varepsilon>0$，作换元 $u=\\sqrt{1-x}$，则 $x=1-u^2$，$\\mathrm{d}x=-2u\\,\\mathrm{d}u$，$2-x=1+u^2$；当 $x=0$ 时 $u=1$，当 $x=1-\\varepsilon$ 时 $u=\\sqrt\\varepsilon$。于是 $\\int_0^{1-\\varepsilon}\\frac{\\mathrm{d}x}{(2-x)\\sqrt{1-x}}=\\int_{\\sqrt\\varepsilon}^1\\frac{2\\,\\mathrm{d}u}{1+u^2}=2\\arctan u\\big|_{\\sqrt\\varepsilon}^1=2\\left(\\frac{\\pi}{4}-\\arctan\\sqrt\\varepsilon\\right)$。",
            "当 $\\varepsilon\\to0+$ 时，$\\arctan\\sqrt\\varepsilon\\to0$，则瑕积分收敛且 $\\int_0^1\\frac{1}{(2-x)\\sqrt{1-x}}\\,\\mathrm{d}x=\\frac{\\pi}{2}$。"
          ],
          "answer": "收敛，值为 $\\dfrac{\\pi}{2}$",
          "source": "chap11-1.pdf",
          "pages": "第 20–21 页"
        },
        {
          "id": "pe-11-1-16",
          "sectionId": "pk-11-1",
          "label": "例 16",
          "problem": "（瑕点在积分区间内）证明瑕积分 $\\int_0^1\\frac{\\mathrm{d}x}{\\sqrt[3]{(x-t)^2}}$（$0<t<1$）是收敛的。",
          "solution": [
            "$x=t$ 为瑕点。令 $I=\\int_0^1\\frac{\\mathrm{d}x}{\\sqrt[3]{(x-t)^2}}$。把积分分成两部分：$I=\\int_0^t\\frac{\\mathrm{d}x}{\\sqrt[3]{(x-t)^2}}+\\int_t^1\\frac{\\mathrm{d}x}{\\sqrt[3]{(x-t)^2}}=:I_1+I_2$。",
            "先看 $I_1$。作换元 $u=t-x$，则 $\\mathrm{d}u=-\\mathrm{d}x$，当 $x=0$ 时 $u=t$，当 $x\\to t-$ 时 $u\\to0+$。于是 $I_1=\\int_0^t\\frac{\\mathrm{d}x}{(t-x)^{2/3}}=\\lim_{u\\to0+}\\int_u^t\\frac{\\mathrm{d}u}{u^{2/3}}=3u^{1/3}\\big|_0^t=3t^{1/3}$，故 $I_1$ 收敛，且 $I_1=3t^{1/3}$。",
            "同理，在 $(t,1]$ 上作换元 $u=x-t$，可得 $I_2=3(1-t)^{1/3}$。于是 $I=I_1+I_2=3t^{1/3}+3(1-t)^{1/3}$，故所给瑕积分收敛。"
          ],
          "answer": "收敛，值为 $3t^{1/3}+3(1-t)^{1/3}$",
          "source": "chap11-1.pdf",
          "pages": "第 21 页"
        },
        {
          "id": "pe-11-1-17",
          "sectionId": "pk-11-1",
          "label": "例 17",
          "problem": "判别下列瑕积分的敛散性；若收敛，求其值。(1) $\\int_0^1\\frac{1}{\\sqrt{1-x^2}}\\,\\mathrm{d}x$；(2) $\\int_0^1\\ln x\\,\\mathrm{d}x$。",
          "solution": [
            "(1) $x=1$ 为瑕点。$\\arcsin x$ 是 $\\frac{1}{\\sqrt{1-x^2}}$ 在 $[0,1)$ 上的原函数，故 $\\int_0^1\\frac{\\mathrm{d}x}{\\sqrt{1-x^2}}=\\lim_{x\\to1-}\\arcsin x-\\arcsin0=\\frac{\\pi}{2}$，收敛。",
            "(2) $x=0$ 为瑕点。用分部积分法：$\\int_0^1\\ln x\\,\\mathrm{d}x=x\\ln x\\big|_0^1-\\int_0^1 x\\cdot\\frac{1}{x}\\,\\mathrm{d}x$。其中 $x\\ln x\\big|_0^1=-\\lim_{x\\to0+}x\\ln x$，由洛必达法则 $\\lim_{x\\to0+}x\\ln x=\\lim_{x\\to0+}\\frac{\\ln x}{1/x}=\\lim_{x\\to0+}\\frac{1/x}{-1/x^2}=\\lim_{x\\to0+}(-x)=0$，而 $\\int_0^1 x\\cdot\\frac{1}{x}\\,\\mathrm{d}x=1$。故 $\\int_0^1\\ln x\\,\\mathrm{d}x=-1$，收敛。"
          ],
          "answer": "(1) 收敛，值为 $\\dfrac{\\pi}{2}$；(2) 收敛，值为 $-1$",
          "source": "chap11-1.pdf",
          "pages": "第 22 页"
        },
        {
          "id": "pe-11-1-18",
          "sectionId": "pk-11-1",
          "label": "例 18",
          "problem": "（上限是瑕点）讨论积分 $\\int_0^1\\frac{\\mathrm{d}x}{\\sqrt[3]{1-x^3}}$ 的敛散性。",
          "solution": [
            "$x=1$ 为瑕点。因 $\\lim_{x\\to1-}\\frac{1/\\sqrt[3]{1-x^3}}{1/(1-x)^{1/3}}=\\lim_{x\\to1-}\\frac{(1-x)^{1/3}}{(1-x^3)^{1/3}}=\\lim_{x\\to1-}\\frac{1}{(1+x+x^2)^{1/3}}=\\frac{1}{\\sqrt[3]{3}}$，",
            "而 $\\int_0^1\\frac{\\mathrm{d}x}{(1-x)^{1/3}}=\\frac32$ 收敛（例 1.14，$p=\\frac13<1$），故由定理 1.8 知所给积分收敛。"
          ],
          "answer": "收敛",
          "source": "chap11-1.pdf",
          "pages": "第 24 页"
        },
        {
          "id": "pe-11-1-19",
          "sectionId": "pk-11-1",
          "label": "例 19",
          "problem": "瑕积分比较判别法中最常用的两个瑕积分 $\\int_a^b\\frac{\\mathrm{d}x}{(x-a)^p}$ 与 $\\int_a^b\\frac{\\mathrm{d}x}{(b-x)^p}$（$p>0$）的敛散性。",
          "solution": [
            "当 $p<1$ 时收敛，当 $p\\ge1$ 时发散（见例 1.13、例 1.14：作换元 $t=x-a$ 或 $t=b-x$ 即化为 $\\int_0^{b-a}t^{-p}\\,\\mathrm{d}t$）。"
          ],
          "answer": "$p<1$ 时收敛；$p\\ge1$ 时发散",
          "source": "chap11-1.pdf",
          "pages": "第 24 页"
        },
        {
          "id": "pe-11-1-20",
          "sectionId": "pk-11-1",
          "label": "例 20",
          "problem": "（上下限都是瑕点）讨论 $\\int_0^1\\frac{1}{\\sqrt{x(1-x)}}\\,\\mathrm{d}x$ 的敛散性。",
          "solution": [
            "$x=0$ 与 $x=1$ 都是瑕点。把积分分成两个：$\\int_0^1\\frac{\\mathrm{d}x}{\\sqrt{x(1-x)}}=\\int_0^{1/2}\\frac{\\mathrm{d}x}{\\sqrt{x(1-x)}}+\\int_{1/2}^1\\frac{\\mathrm{d}x}{\\sqrt{x(1-x)}}$。",
            "对第一个积分：$\\lim_{x\\to0+}\\frac{1/\\sqrt{x(1-x)}}{1/\\sqrt{x}}=\\lim_{x\\to0+}\\frac{1}{\\sqrt{1-x}}=1$，而 $\\int_0^{1/2}\\frac{1}{\\sqrt{x}}\\,\\mathrm{d}x$ 收敛（例 1.19，$p=\\frac12<1$），故第一个积分收敛。",
            "对第二个积分：$\\lim_{x\\to1-}\\frac{1/\\sqrt{x(1-x)}}{1/\\sqrt{1-x}}=\\lim_{x\\to1-}\\frac{1}{\\sqrt{x}}=1$，而 $\\int_{1/2}^1\\frac{1}{\\sqrt{1-x}}\\,\\mathrm{d}x$ 收敛（例 1.19），故第二个积分收敛。所以所给瑕积分收敛。"
          ],
          "answer": "收敛",
          "source": "chap11-1.pdf",
          "pages": "第 24–25 页"
        },
        {
          "id": "pe-11-1-21",
          "sectionId": "pk-11-1",
          "label": "例 21",
          "problem": "讨论 $\\int_0^{+\\infty}\\frac{1}{\\sqrt{x}\\,|x-1|^{\\frac{3}{4}}}\\,\\mathrm{d}x$ 的敛散性。",
          "solution": [
            "$x=0$、$x=1$ 为瑕点。故考察四个积分：$\\int_0^{1/2}$、$\\int_{1/2}^1$、$\\int_1^2$、$\\int_2^{+\\infty}$ 上的积分（被积函数均为 $\\frac{1}{\\sqrt{x}\\,|x-1|^{3/4}}$），其中前三个是瑕积分，最后一个是无穷积分。",
            "证明前三个瑕积分收敛。因为 $\\lim_{x\\to0+}\\frac{1}{\\sqrt{x}\\,|x-1|^{\\frac34}}\\Big/\\frac{1}{\\sqrt{x}}=\\lim_{x\\to0+}\\frac{1}{|x-1|^{\\frac34}}=1$，$\\lim_{x\\to1}\\frac{1}{\\sqrt{x}\\,|x-1|^{\\frac34}}\\Big/\\frac{1}{|x-1|^{\\frac34}}=\\lim_{x\\to1}\\frac{1}{\\sqrt{x}}=1$（$x=1$ 的左右极限都包括了），而 $\\int_0^{1/2}\\frac{1}{\\sqrt{x}}\\,\\mathrm{d}x$、$\\int_{1/2}^1\\frac{1}{|x-1|^{\\frac34}}\\,\\mathrm{d}x$、$\\int_1^2\\frac{1}{|x-1|^{\\frac34}}\\,\\mathrm{d}x$ 都收敛（见例 1.19），所以前三个瑕积分都收敛。",
            "证明最后一个无穷积分收敛。又 $\\lim_{x\\to+\\infty}\\frac{1}{\\sqrt{x}\\,|x-1|^{\\frac34}}\\Big/\\frac{1}{x^{\\frac12+\\frac34}}=\\lim_{x\\to+\\infty}\\frac{1}{\\left(1-\\frac{1}{x}\\right)^{\\frac34}}=1$，而 $\\frac12+\\frac34=\\frac54>1$，故 $\\int_2^{+\\infty}\\frac{1}{x^{\\frac54}}\\,\\mathrm{d}x$ 收敛（见例 1.3）。利用无穷积分的比较判别法（极限形式），$\\int_2^{+\\infty}\\frac{1}{\\sqrt{x}\\,|x-1|^{\\frac34}}\\,\\mathrm{d}x$ 收敛，因而所论广义积分收敛。"
          ],
          "answer": "收敛",
          "source": "chap11-1.pdf",
          "pages": "第 26–27 页"
        }
      ]
    },
    {
      "id": "pk-11-2",
      "chapterId": "pk-ch11",
      "number": "11.2",
      "title": "含参变量的正常积分",
      "intro": "形如 $g(y)=\\int_a^b f(x,y)\\,\\mathrm{d}x$ 或 $g(y)=\\int_{u(y)}^{v(y)}f(x,y)\\,\\mathrm{d}x$ 的积分定义了一个关于参数 $y$ 的函数。本节在 $f$ 二元连续（或 $f_y$ 连续）的条件下建立它的连续性、可积性与可微性三个定理，说明极限、积分、求导运算可以在积分号下进行，并通过积分号下求极限、交换积分次序、积分号下求导等例题说明其应用。作为铺垫，本节只讨论正常积分；含参变量的广义积分留待下一节。",
      "sources": [
        "chap11-2.pdf"
      ],
      "cards": [
        {
          "id": "pc-11-2-01",
          "sectionId": "pk-11-2",
          "kind": "definition",
          "title": "含参变量的正常积分",
          "brief": "形如 $I(t)=\\int_a^b f(x,t)\\,\\mathrm{d}x$ 的含参定积分定义了一个关于参数的函数，我们关心它的连续性、可导性与可积性。记号：$R=(a,b)\\times(c,d)$ 表示开矩形，$\\bar R=[a,b]\\times[c,d]$ 表示闭矩形。",
          "body": [
            "在数学分析中经常遇到形如 $I(t)=\\int_a^b f(x,t)\\,\\mathrm{d}x$ 的含参定积分，例如 $\\int_0^\\pi\\frac{\\sin x}{x^\\alpha}\\,\\mathrm{d}x$ 与 $\\int_0^1 e^{-x^2}\\sin(\\beta x)\\,\\mathrm{d}x$（$\\alpha$、$\\beta$ 是参数）。这些积分都定义了一个关于参数的函数，我们关心这个函数的连续性、可导性与可积性等性质。",
            "注释 1.1：有重要意义的是含参变量的无穷积分与瑕积分，它导致了许多常用的特殊函数，特别是 $\\Gamma$ 函数与 $B$ 函数。作为铺垫，本节先讨论含参变量的正常积分。",
            "为简化记号，把开矩形区域 $R=\\{(x,y)\\mid a<x<b,\\ c<y<d\\}$ 记作 $(a,b)\\times(c,d)$，把闭矩形区域 $\\bar R=\\{(x,y)\\mid a\\le x\\le b,\\ c\\le y\\le d\\}$ 记作 $[a,b]\\times[c,d]$。",
            "设二元函数 $u=f(x,y)$ 在闭矩形 $\\bar R$ 上连续，则对每个固定的 $y\\in[c,d]$，$f(x,y)$ 作为 $x$ 的一元函数在 $[a,b]$ 上连续，从而积分 $\\int_a^b f(x,y)\\,\\mathrm{d}x$ 存在且唯一，这样就定义了一个关于 $y$ 的新函数 $g(y):=\\int_a^b f(x,y)\\,\\mathrm{d}x$（$y\\in[c,d]$）。接下来讨论它的连续性、可微性以及可积性。"
          ],
          "formulas": [
            "g(y):=\\int_a^b f(x,y)\\,\\mathrm{d}x,\\qquad y\\in[c,d]",
            "(a,b)\\times(c,d)=\\{(x,y)\\mid a<x<b,\\ c<y<d\\},\\qquad [a,b]\\times[c,d]=\\{(x,y)\\mid a\\le x\\le b,\\ c\\le y\\le d\\}"
          ],
          "source": "chap11-2.pdf",
          "pages": "第 3 页"
        },
        {
          "id": "pc-11-2-02",
          "sectionId": "pk-11-2",
          "kind": "theorem",
          "title": "定理 1.1：含参变量的正常积分的连续性",
          "brief": "设 $f(x,y)$ 在闭矩形 $[a,b]\\times[c,d]$ 上连续，则 $g(y)=\\int_a^b f(x,y)\\,\\mathrm{d}x$ 在 $[c,d]$ 上连续，即极限运算与积分运算可以交换次序（“在积分号下求极限”）。",
          "body": [
            "设二元函数 $f(x,y)$ 在闭矩形域 $\\bar R:[a,b]\\times[c,d]$ 上连续，则参变量积分 $g(y)=\\int_a^b f(x,y)\\,\\mathrm{d}x$ 在 $[c,d]$ 上连续，即对任意 $y_0\\in[c,d]$，$\\lim_{y\\to y_0}g(y)=g(y_0)$，亦即 $\\lim_{y\\to y_0}\\int_a^b f(x,y)\\,\\mathrm{d}x=\\int_a^b\\lim_{y\\to y_0}f(x,y)\\,\\mathrm{d}x$。这说明在定理条件下，极限运算与积分运算可以交换次序（“在积分号下求极限”）。",
            "直观解释：考虑曲面 $u=f(x,y)$，固定 $y$ 时 $g(y)$ 就是相应截面（$x$ 从 $a$ 到 $b$）的面积。当 $y$ 连续变化时，截面面积也连续变化。",
            "应用定理 1.1 时，需要找到积分参数取值附近的一个闭矩形区域，使 $f$ 在其上连续。在积分号下取极限并非总是允许的，当定理 1.1 的条件不满足时（例如 $f$ 在含 $x$ 轴的矩形上不连续），结论可能不成立，见例 2。"
          ],
          "formulas": [
            "\\lim_{y\\to y_0}\\int_a^b f(x,y)\\,\\mathrm{d}x=\\int_a^b f(x,y_0)\\,\\mathrm{d}x=\\int_a^b\\lim_{y\\to y_0}f(x,y)\\,\\mathrm{d}x"
          ],
          "exampleIds": [
            "pe-11-2-01",
            "pe-11-2-02"
          ],
          "source": "chap11-2.pdf",
          "pages": "第 4–5 页"
        },
        {
          "id": "pc-11-2-03",
          "sectionId": "pk-11-2",
          "kind": "theorem",
          "title": "定理 1.2：含参变量的正常积分的可积性与交换积分次序",
          "brief": "设 $f(x,y)$ 在 $[a,b]\\times[c,d]$ 上连续，则 $g(y)=\\int_a^b f(x,y)\\,\\mathrm{d}x$ 在 $[c,d]$ 上可积，且 $\\int_c^d\\mathrm{d}y\\int_a^b f(x,y)\\,\\mathrm{d}x=\\int_a^b\\mathrm{d}x\\int_c^d f(x,y)\\,\\mathrm{d}y$：二元连续时可以交换积分次序。",
          "body": [
            "设二元函数 $f(x,y)$ 在闭矩形域 $\\bar R:[a,b]\\times[c,d]$ 上连续，则参变量积分 $g(y)=\\int_a^b f(x,y)\\,\\mathrm{d}x$（$y\\in[c,d]$）在 $[c,d]$ 上可积（由定理 1.1 的连续性），且 $\\int_c^d g(y)\\,\\mathrm{d}y=\\int_c^d\\mathrm{d}y\\int_a^b f(x,y)\\,\\mathrm{d}x=\\int_a^b\\mathrm{d}x\\int_c^d f(x,y)\\,\\mathrm{d}y$。上式表明，当 $f(x,y)$ 二元连续时，可以交换积分次序。证明略去。",
            "注：最后这个等式就是二重积分 $\\iint_D f(x,y)\\,\\mathrm{d}x\\,\\mathrm{d}y$ 的 $x$-型累次积分和 $y$-型累次积分在积分区域 $D=[a,b]\\times[c,d]$ 时的结果，这一定理并没有提供任何新东西。",
            "应用提示：遇到形如 $\\int_a^b\\frac{\\varphi(x)}{\\ln x}\\,\\mathrm{d}x$ 这类原函数不好求的积分，若分子能写成 $\\int_u^v x^y\\,\\mathrm{d}y$ 的形式，可尝试把被积函数表示为含参积分后交换积分次序（例 3）。",
            "另注意：学习完瑕积分后，对于任何“长得像”瑕积分的 $\\int_a^b f(x)\\,\\mathrm{d}x$，应：① 确定 $f(a)$ 是否有定义，若有则 $a$ 不是瑕点；② 确定 $\\lim_{x\\to a+}f(x)$ 的极限情况；③ 对上限 $b$ 做类似检查。若端点是可去间断点，补充定义后连续，则仍是正常积分。"
          ],
          "formulas": [
            "\\int_c^d\\mathrm{d}y\\int_a^b f(x,y)\\,\\mathrm{d}x=\\int_a^b\\mathrm{d}x\\int_c^d f(x,y)\\,\\mathrm{d}y",
            "\\int\\arctan x\\,\\mathrm{d}x=x\\arctan x-\\frac{1}{2}\\ln\\left|1+x^2\\right|+C"
          ],
          "exampleIds": [
            "pe-11-2-03"
          ],
          "source": "chap11-2.pdf",
          "pages": "第 6 页"
        },
        {
          "id": "pc-11-2-04",
          "sectionId": "pk-11-2",
          "kind": "theorem",
          "title": "定理 1.3：含参变量的正常积分的可微性",
          "brief": "设 $f(x,y)$ 及 $f_y(x,y)$ 都在 $[a,b]\\times[c,d]$ 上连续，则 $g(y)=\\int_a^b f(x,y)\\,\\mathrm{d}x$ 在 $[c,d]$ 上可导，且 $g'(y)=\\int_a^b f_y(x,y)\\,\\mathrm{d}x$：求导运算与积分运算可以交换次序（“在积分号下求导数”）。",
          "body": [
            "设二元函数 $f(x,y)$ 及其偏导数 $f_y(x,y)$ 都在闭矩形域 $\\bar R:[a,b]\\times[c,d]$ 上连续，则参变量积分 $g(y)=\\int_a^b f(x,y)\\,\\mathrm{d}x$（$y\\in[c,d]$）在 $[c,d]$ 上可导，且 $g'(y)=\\int_a^b f_y(x,y)\\,\\mathrm{d}x$。即在定理条件下，求导运算与积分运算可以交换次序（“在积分号下求导数”）。",
            "证明：由牛顿—莱布尼茨公式，$f(x,y)=f(x,c)+\\int_c^y f_y(x,t)\\,\\mathrm{d}t$，于是 $g(y)=\\int_a^b\\mathrm{d}x\\int_c^y f_y(x,t)\\,\\mathrm{d}t+\\int_a^b f(x,c)\\,\\mathrm{d}x$。由 $f_y(x,t)$ 的连续性可交换积分次序，得 $g(y)=\\int_c^y h(t)\\,\\mathrm{d}t+A$，其中 $A=\\int_a^b f(x,c)\\,\\mathrm{d}x$ 为常数，$h(t)=\\int_a^b f_y(x,t)\\,\\mathrm{d}x$。",
            "由定理 1.1，$f_y(x,t)$ 连续，故 $h(t)$ 连续，变上限积分可导，于是 $g'(y)=\\frac{\\mathrm{d}}{\\mathrm{d}y}\\int_c^y h(t)\\,\\mathrm{d}t=h(y)=\\int_a^b f_y(x,y)\\,\\mathrm{d}x$。",
            "利用定理 1.3 可求一些积分，例如 $\\int_0^\\pi\\ln(1-2r\\cos x+r^2)\\,\\mathrm{d}x$（$|r|<1$，例 4）：先在积分号下对 $r$ 求导，算出 $I'(r)=0$，再由 $I(0)=0$ 得 $I(r)\\equiv0$。"
          ],
          "formulas": [
            "\\frac{\\mathrm{d}}{\\mathrm{d}y}\\int_a^b f(x,y)\\,\\mathrm{d}x=\\int_a^b\\frac{\\partial}{\\partial y}f(x,y)\\,\\mathrm{d}x,\\qquad y\\in[c,d]"
          ],
          "exampleIds": [
            "pe-11-2-04"
          ],
          "source": "chap11-2.pdf",
          "pages": "第 7–8 页"
        },
        {
          "id": "pc-11-2-05",
          "sectionId": "pk-11-2",
          "kind": "theorem",
          "title": "定理 1.4：变上下限的含参变量的正常积分",
          "brief": "设 $f$ 在 $[a,b]\\times[c,d]$ 上连续，$a\\le u(y),v(y)\\le b$，$g(y)=\\int_{u(y)}^{v(y)}f(x,y)\\,\\mathrm{d}x$。$u,v$ 连续则 $g$ 连续、可积；若 $f_y$ 连续且 $u,v$ 可导，则 $g'(y)=\\int_u^v f_y\\,\\mathrm{d}x+f(v,y)v'-f(u,y)u'$。",
          "body": [
            "前面的讨论中积分上下限都是常数，但有时积分上下限本身也是参数的函数，例如 $g(y)=\\int_{u(y)}^{v(y)}f(x,y)\\,\\mathrm{d}x$。",
            "设二元函数 $f(x,y)$ 在闭矩形域 $\\bar R:[a,b]\\times[c,d]$ 上连续，$u(y)$、$v(y)$ 是 $[c,d]$ 上的函数，且 $a\\le u(y)\\le b$，$a\\le v(y)\\le b$。考虑 $g(y)=\\int_{u(y)}^{v(y)}f(x,y)\\,\\mathrm{d}x$（$y\\in[c,d]$）。",
            "1. 连续性：若 $u(y)$、$v(y)$ 在 $[c,d]$ 上连续，则 $g(y)$ 在 $[c,d]$ 上连续。2. 可积性：在 (1) 的条件下，$g(y)$ 在 $[c,d]$ 上可积，且 $\\int_c^d g(y)\\,\\mathrm{d}y=\\int_c^d\\left[\\int_{u(y)}^{v(y)}f(x,y)\\,\\mathrm{d}x\\right]\\mathrm{d}y$（注意观察积分区域 $D$ 的形状，可将积分次序交换）。",
            "3. 可微性：若 $f_y(x,y)$ 在 $\\bar R$ 上连续，$u(y)$、$v(y)$ 在 $[c,d]$ 上可导，则 $g(y)$ 在 $[c,d]$ 上可导，且 $g'(y)=\\int_u^v f_y(x,y)\\,\\mathrm{d}x+f(v,y)v'-f(u,y)u'$，其中 $u=u(y)$，$v=v(y)$，$u'=u'(y)$，$v'=v'(y)$。若 $u$、$v$ 为常数，即得定理 1.3。",
            "证明：引入三元函数 $F(u,v,y)=\\int_u^v f(x,y)\\,\\mathrm{d}x$，则 $g(y)=F(u(y),v(y),y)$ 是复合函数。由变上限积分的求导公式，$\\frac{\\partial F}{\\partial u}=-f(u,y)$（注意负号），$\\frac{\\partial F}{\\partial v}=f(v,y)$；由定理 1.3，$\\frac{\\partial F}{\\partial y}=\\int_u^v f_y(x,y)\\,\\mathrm{d}x$。由多元复合函数求导的链式法则（1-3-1 型），$g'(y)=\\frac{\\partial F}{\\partial u}u'+\\frac{\\partial F}{\\partial v}v'+\\frac{\\partial F}{\\partial y}=f(v,y)v'-f(u,y)u'+\\int_u^v f_y(x,y)\\,\\mathrm{d}x$。",
            "注意：若 $g(y)=\\int_{u(y)}^{v(y)}f(x)\\,\\mathrm{d}x$（被积函数不含参变量 $y$），则 $g'(y)=f(v)v'-f(u)u'$，这一结果在上学期变上限积分函数一节已经学到过。"
          ],
          "formulas": [
            "g'(y)=\\int_{u(y)}^{v(y)}f_y(x,y)\\,\\mathrm{d}x+f(v,y)\\,v'(y)-f(u,y)\\,u'(y)",
            "g(y)=\\int_{u(y)}^{v(y)}f(x)\\,\\mathrm{d}x\\ \\Longrightarrow\\ g'(y)=f(v)v'-f(u)u'"
          ],
          "exampleIds": [
            "pe-11-2-05",
            "pe-11-2-06"
          ],
          "source": "chap11-2.pdf",
          "pages": "第 9–11 页"
        }
      ],
      "examples": [
        {
          "id": "pe-11-2-01",
          "sectionId": "pk-11-2",
          "label": "例 1",
          "problem": "求极限 $\\lim_{y\\to1}\\int_0^1\\arctan\\frac{x}{y}\\,\\mathrm{d}x$。",
          "solution": [
            "$f(x,y)=\\arctan\\frac{x}{y}$ 在闭矩形域 $\\{(x,y)\\mid0\\le x\\le1,\\ \\frac12\\le y\\le2\\}$ 上连续，由定理 1.1，可把极限移入积分号内：$\\lim_{y\\to1}\\int_0^1\\arctan\\frac{x}{y}\\,\\mathrm{d}x=\\int_0^1\\arctan x\\,\\mathrm{d}x$。",
            "用分部积分法：$\\int\\arctan x\\,\\mathrm{d}x=x\\arctan x-\\frac12\\ln|1+x^2|+C$，故 $\\int_0^1\\arctan x\\,\\mathrm{d}x=\\frac{\\pi}{4}-\\frac12\\ln2$。"
          ],
          "answer": "$\\dfrac{\\pi}{4}-\\dfrac{1}{2}\\ln2$",
          "source": "chap11-2.pdf",
          "pages": "第 4–5 页"
        },
        {
          "id": "pe-11-2-02",
          "sectionId": "pk-11-2",
          "label": "例 2",
          "problem": "设 $f(x,y)=\\frac{x}{y^2}e^{-x^2/y^2}$，其定义域不含 $x$ 轴（$y=0$）。证明：$\\lim_{y\\to0}\\int_0^1 f(x,y)\\,\\mathrm{d}x\\ne\\int_0^1\\lim_{y\\to0}f(x,y)\\,\\mathrm{d}x$（定理 1.1 的条件不满足时不能在积分号下取极限）。",
          "solution": [
            "对任意 $\\varepsilon>0$，在含 $x$ 轴的矩形区域 $[0,1]\\times[-\\varepsilon,\\varepsilon]$ 上 $f$ 不是连续函数（实际上当 $(x,y)\\to(0,0)$ 时 $f(x,y)$ 无极限）。",
            "先算左边。作换元 $t=\\frac{x^2}{y^2}$，$\\int_0^1\\frac{x}{y^2}e^{-x^2/y^2}\\,\\mathrm{d}x=\\frac12\\int_0^{1/y^2}e^{-t}\\,\\mathrm{d}t=\\frac12\\left(1-e^{-1/y^2}\\right)\\to\\frac12$（$y\\to0$）。",
            "再算右边。对固定的 $x\\in(0,1]$，由洛必达法则可知 $\\lim_{y\\to0}\\frac{x}{y^2}e^{-x^2/y^2}=\\lim_{u\\to+\\infty}\\frac{xu}{e^{x^2u}}=0$，而 $x=0$ 时 $f(0,y)=0$，故 $\\lim_{y\\to0}f(x,y)=0$ 对一切 $x\\in[0,1]$ 成立。于是 $\\int_0^1\\lim_{y\\to0}f(x,y)\\,\\mathrm{d}x=\\int_0^1 0\\,\\mathrm{d}x=0\\ne\\frac12$。"
          ],
          "answer": "左边为 $\\dfrac12$，右边为 $0$，两者不相等",
          "source": "chap11-2.pdf",
          "pages": "第 5 页"
        },
        {
          "id": "pe-11-2-03",
          "sectionId": "pk-11-2",
          "label": "例 3",
          "problem": "（一个长得像瑕积分，但不是瑕积分的正常积分）求定积分 $I=\\int_0^1\\frac{x^2-x}{\\ln x}\\,\\mathrm{d}x$。",
          "solution": [
            "这里被积函数在 $x=0$ 及 $x=1$ 处无定义。但由洛必达法则不难得出 $\\lim_{x\\to0+}\\frac{x^2-x}{\\ln x}=0$ 且 $\\lim_{x\\to1-}\\frac{x^2-x}{\\ln x}=1$。因此 $x=0$ 及 $x=1$ 是被积函数的第一类间断点（可去间断点），补充定义后连续。所以上述积分仍是正常积分。",
            "被积函数的原函数显然不好求，但注意到 $\\int_1^2 x^y\\,\\mathrm{d}y=\\left[\\frac{1}{\\ln x}x^y\\right]_1^2=\\frac{x^2-x}{\\ln x}$（$0<x<1$），于是交换积分次序：$I=\\int_1^2\\mathrm{d}y\\int_0^1 x^y\\,\\mathrm{d}x=\\int_1^2\\frac{\\mathrm{d}y}{y+1}=\\ln\\frac32$。"
          ],
          "answer": "$I=\\ln\\dfrac{3}{2}$",
          "source": "chap11-2.pdf",
          "pages": "第 6–7 页"
        },
        {
          "id": "pe-11-2-04",
          "sectionId": "pk-11-2",
          "label": "例 4",
          "problem": "求积分 $I(r)=\\int_0^\\pi\\ln\\left(1-2r\\cos x+r^2\\right)\\,\\mathrm{d}x$（$|r|<1$）。",
          "solution": [
            "考虑区域 $0\\le x\\le\\pi$，$-1<r<1$。令 $f(r)=r^2-2(\\cos x)r+1$，其判别式 $\\Delta=[-2\\cos x]^2-4=4(\\cos^2x-1)\\le0$。当 $\\Delta<0$ 时 $f(r)>0$ 恒成立；当 $\\Delta=0$ 时即 $\\cos x=\\pm1$，此时 $f(r)=(r\\mp1)^2$，仅在 $r=\\pm1$ 处为 $0$。所以在 $|r|<1$ 时恒有 $1-2r\\cos x+r^2>0$，被积函数及其对 $r$ 的偏导数连续。",
            "为求积分 $I(r)$，先求 $I'(r)$。因 $\\frac{\\partial}{\\partial r}\\ln\\left(1-2r\\cos x+r^2\\right)=\\frac{-2\\cos x+2r}{1-2r\\cos x+r^2}$，由定理 1.3，$I'(r)=\\int_0^\\pi\\frac{-2\\cos x+2r}{1-2r\\cos x+r^2}\\,\\mathrm{d}x$。",
            "在分子分母同乘 $r$，$I'(r)=\\frac1r\\int_0^\\pi\\frac{-2r\\cos x+2r^2}{1-2r\\cos x+r^2}\\,\\mathrm{d}x$；将 $2r^2-2r\\cos x=(r^2-1)+(1-2r\\cos x+r^2)$ 代入，得 $I'(r)=\\frac1r\\int_0^\\pi\\left(1+\\frac{r^2-1}{1-2r\\cos x+r^2}\\right)\\mathrm{d}x=\\frac{\\pi}{r}+\\frac{r^2-1}{r}\\int_0^\\pi\\frac{\\mathrm{d}x}{1-2r\\cos x+r^2}$。",
            "对于上式最后的定积分，令 $t=\\tan\\frac{x}{2}$，则 $\\mathrm{d}x=\\frac{2\\,\\mathrm{d}t}{1+t^2}$，$\\cos x=\\frac{1-t^2}{1+t^2}$，当 $x$ 从 $0$ 变到 $\\pi$ 时 $t$ 从 $0$ 变到 $+\\infty$。于是 $\\int_0^\\pi\\frac{\\mathrm{d}x}{1-2r\\cos x+r^2}=\\int_0^{+\\infty}\\frac{2\\,\\mathrm{d}t}{(1-r)^2+(1+r)^2t^2}=\\frac{2}{1-r^2}\\arctan\\frac{(1+r)t}{1-r}\\bigg|_0^{+\\infty}=\\frac{\\pi}{1-r^2}$。",
            "综合以上结果，$I'(r)=\\frac{\\pi}{r}+\\frac{r^2-1}{r}\\cdot\\frac{\\pi}{1-r^2}=0$。由于 $r$ 是 $(-1,1)$ 中任意数，故 $I(r)$ 在 $(-1,1)$ 上为常数；又 $I(0)=0$，所以 $I(r)\\equiv0$，$-1<r<1$。"
          ],
          "answer": "$I(r)\\equiv0$（$|r|<1$）",
          "source": "chap11-2.pdf",
          "pages": "第 8–9 页"
        },
        {
          "id": "pe-11-2-05",
          "sectionId": "pk-11-2",
          "label": "例 5",
          "problem": "设 $g(y)=\\int_{2y}^{y^2}e^{-yx^2}\\,\\mathrm{d}x$（$-\\infty<y<+\\infty$），求 $g'(y)$。",
          "solution": [
            "这里 $f(x,y)=e^{-yx^2}$，$u=u(y)=2y$，$v=v(y)=y^2$。由定理 1.4，$g'(y)=\\int_{2y}^{y^2}(-x^2)e^{-yx^2}\\,\\mathrm{d}x+f(y^2,y)\\cdot2y-f(2y,y)\\cdot2$。",
            "即 $g'(y)=-\\int_{2y}^{y^2}x^2e^{-yx^2}\\,\\mathrm{d}x+2y\\,e^{-y\\cdot(y^2)^2}-2\\,e^{-y\\cdot(2y)^2}=-\\int_{2y}^{y^2}x^2e^{-yx^2}\\,\\mathrm{d}x+2y\\,e^{-y^5}-2\\,e^{-4y^3}$。"
          ],
          "answer": "$g'(y)=-\\displaystyle\\int_{2y}^{y^2}x^2e^{-yx^2}\\,\\mathrm{d}x+2y\\,e^{-y^5}-2\\,e^{-4y^3}$",
          "source": "chap11-2.pdf",
          "pages": "第 11 页"
        },
        {
          "id": "pe-11-2-06",
          "sectionId": "pk-11-2",
          "label": "例 6",
          "problem": "设 $f(x)$ 在 $\\mathbb{R}$ 上连续，令 $F(x)=\\frac{1}{h^2}\\int_0^h\\mathrm{d}\\xi\\int_0^h f(x+\\xi+\\eta)\\,\\mathrm{d}\\eta$，求 $F''(x)$。",
          "solution": [
            "牢记 $h$ 是常数。记内层积分为 $H(\\xi,x)=\\int_0^h f(x+\\xi+\\eta)\\,\\mathrm{d}\\eta$，作换元 $t=x+\\xi+\\eta$，则 $H(\\xi,x)=\\int_{x+\\xi}^{x+\\xi+h}f(t)\\,\\mathrm{d}t$，于是 $F(x)=\\frac{1}{h^2}\\int_0^h H(\\xi,x)\\,\\mathrm{d}\\xi$。",
            "被积函数 $f(t)$ 不含参数 $x$，实际用的是变上限积分对参数的求导公式（视 $\\xi$ 为常数）：$H_x(\\xi,x)=\\frac{\\mathrm{d}}{\\mathrm{d}x}\\int_{u(x)=x+\\xi}^{v(x)=x+\\xi+h}f(t)\\,\\mathrm{d}t=f(v)v'-f(u)u'=f(x+\\xi+h)-f(x+\\xi)$。",
            "所以 $F'(x)=\\frac{1}{h^2}\\int_0^h\\big[f(x+\\xi+h)-f(x+\\xi)\\big]\\mathrm{d}\\xi=\\frac{1}{h^2}\\int_0^h f(x+\\xi+h)\\,\\mathrm{d}\\xi-\\frac{1}{h^2}\\int_0^h f(x+\\xi)\\,\\mathrm{d}\\xi$。",
            "再分别做变量替换，第一个积分令 $t=x+\\xi+h$，第二个积分令 $t=x+\\xi$，则有 $F'(x)=\\frac{1}{h^2}\\int_{x+h}^{x+2h}f(t)\\,\\mathrm{d}t-\\frac{1}{h^2}\\int_x^{x+h}f(t)\\,\\mathrm{d}t$。",
            "再求导得到 $F''(x)=\\frac{1}{h^2}\\big[f(x+2h)-f(x+h)\\big]-\\frac{1}{h^2}\\big[f(x+h)-f(x)\\big]=\\frac{1}{h^2}\\big[f(x+2h)-2f(x+h)+f(x)\\big]$。"
          ],
          "answer": "$F''(x)=\\dfrac{1}{h^2}\\big[f(x+2h)-2f(x+h)+f(x)\\big]$",
          "source": "chap11-2.pdf",
          "pages": "第 11–12 页"
        }
      ]
    },
    {
      "id": "pk-11-3",
      "chapterId": "pk-ch11",
      "number": "11.3",
      "title": "含参变量的广义积分",
      "intro": "本节分三个小节。先复习函数项级数的一致收敛及其柯西准则、M 判别法、狄利克雷与阿贝尔判别法，并把“一致收敛于 0”“一致有界”等定义对照翻译到含参变量积分；然后对含参变量的无穷积分建立点点收敛与一致收敛的概念、不一致收敛的判定命题、柯西准则与 M/狄利克雷/阿贝尔判别法，并在一致收敛条件下给出连续性、可积性、可微性与交换积分次序等性质，用它计算 $\\int_0^{+\\infty}\\frac{\\sin x}{x}\\,\\mathrm{d}x$ 等重要积分；接着平行地讨论含参变量的瑕积分；最后用这些理论定义 $\\Gamma$ 函数与 $B$ 函数，推导其性质与关系式并用于计算积分。",
      "sources": [
        "chap11-3-1.pdf",
        "chap11-3-23.pdf"
      ],
      "cards": [
        {
          "id": "pc-11-3-01",
          "sectionId": "pk-11-3",
          "kind": "definition",
          "title": "复习：函数项级数的一致收敛",
          "brief": "若对任意 $\\varepsilon>0$，存在与 $y$ 无关的 $N$，使当 $n>N$ 时对一切 $y\\in Y$ 都有 $|S_n(y)-S(y)|<\\varepsilon$，则 $\\sum u_k(y)$ 在 $Y$ 上一致收敛于 $S(y)$，即 $\\lim_{n\\to\\infty}\\sup_{y\\in Y}|S_n(y)-S(y)|=0$。",
          "body": [
            "本小节为复习小节，汇总函数项级数的一般结果。为了方便与后面对比，把函数项级数 $\\sum_{k=1}^{\\infty}u_k(x)$ 中的自变量 $x$ 用 $y$ 来替代。",
            "设函数项级数 $\\sum_{k=1}^{\\infty}u_k(y)$ 在集合 $Y$ 上点点收敛于 $S(y)$，记部分和 $S_n(y)=\\sum_{k=1}^n u_k(y)$。若对任意给定的 $\\varepsilon>0$，存在与 $y$ 无关的正整数 $N$，使得当 $n>N$ 时，对一切 $y\\in Y$ 都有 $|S_n(y)-S(y)|<\\varepsilon$，则称级数在 $Y$ 上一致收敛于 $S(y)$。简写成一个极限：$\\lim_{n\\to\\infty}\\sup_{y\\in Y}|S_n(y)-S(y)|=0$。",
            "取上述命题的否定：若存在常数 $\\varepsilon_0>0$，使得对任意正整数 $N$，都存在 $n\\ge N$ 及 $y\\in Y$ 满足 $\\left|\\sum_{k=n+1}^{\\infty}u_k(y)\\right|=|S_n(y)-S(y)|\\ge\\varepsilon_0$，则级数在 $Y$ 上不一致收敛于 $S(y)$。用量词符号可写为：$\\exists\\varepsilon_0>0,\\ \\forall N\\in\\mathbb{N},\\ \\exists n\\ge N,\\ \\exists y\\in Y:\\ |S_n(y)-S(y)|\\ge\\varepsilon_0$。"
          ],
          "formulas": [
            "\\lim_{n\\to\\infty}\\sup_{y\\in Y}|S_n(y)-S(y)|=0\\iff\\sum_{k=1}^{\\infty}u_k(y)\\ \\text{在}\\ Y\\ \\text{上一致收敛于}\\ S(y)",
            "\\exists\\varepsilon_0>0,\\ \\forall N\\in\\mathbb{N},\\ \\exists n\\ge N,\\ \\exists y\\in Y:\\ |S_n(y)-S(y)|\\ge\\varepsilon_0"
          ],
          "source": "chap11-3-1.pdf",
          "pages": "第 3–4 页"
        },
        {
          "id": "pc-11-3-02",
          "sectionId": "pk-11-3",
          "kind": "theorem",
          "title": "复习：函数项级数一致收敛的判别与细节定义的对照",
          "brief": "柯西准则、Weierstrass M-判别法、Dirichlet 判别、Abel 判别；并把“一致收敛于 0”“一致有界”的函数序列版本与含参变量无穷积分版本（当 $x\\to+\\infty$ 时关于 $y$）对照列出。",
          "body": [
            "1. 柯西准则：$\\sum u_k(y)$ 在 $Y$ 上一致收敛当且仅当对任意 $\\varepsilon>0$，存在 $N$，使得当 $m>n\\ge N$ 时，对一切 $y\\in Y$ 都有 $\\left|\\sum_{k=n+1}^m u_k(y)\\right|<\\varepsilon$。",
            "2. Weierstrass M-判别（强级数判别）：若对一切 $y\\in Y$ 都有 $|u_k(y)|\\le\\varphi_k$，且正项级数 $\\sum\\varphi_k$ 收敛，则 $\\sum u_k(y)$ 在 $Y$ 上一致收敛。",
            "3. Dirichlet 判别：若 (a) 序列 $\\{u_k(y)\\}$ 关于 $k$ 单调，且在 $Y$ 上一致收敛于 0；(b) 部分和 $V_n(y)=\\sum_{k=1}^n v_k(y)$ 在 $Y$ 上一致有界（$|V_n(y)|\\le M$），则 $\\sum u_k(y)v_k(y)$ 在 $Y$ 上一致收敛。",
            "4. Abel 判别：若 (a) 序列 $\\{u_k(y)\\}$ 关于 $k$ 单调，且在 $Y$ 上一致有界（$|u_k(y)|\\le M$）；(b) 函数项级数 $\\sum v_k(y)$ 在 $Y$ 上一致收敛，则 $\\sum u_k(y)v_k(y)$ 在 $Y$ 上一致收敛。",
            "细节定义的对比（函数序列版本）：序列 $\\{u_k(y)\\}$ 在 $Y$ 上一致收敛于 0：$\\forall\\varepsilon>0,\\ \\exists N,\\ \\forall k\\ge N,\\ \\forall y\\in Y:\\ |u_k(y)|<\\varepsilon$，等价于 $\\lim_{k\\to+\\infty}\\sup_{y\\in Y}|u_k(y)|=0$；一致有界：$\\exists M>0,\\ \\forall k,\\ \\forall y\\in Y:\\ |u_k(y)|\\le M$，等价于 $\\sup_{k}\\sup_{y\\in Y}|u_k(y)|<\\infty$。",
            "对应的含参变量无穷积分版本：函数 $g(x,y)$ 当 $x\\to+\\infty$ 时关于 $y\\in Y$ 一致收敛于 0：$\\forall\\varepsilon>0,\\ \\exists M>0,\\ \\forall x>M,\\ \\forall y\\in Y:\\ |g(x,y)|<\\varepsilon$，等价于 $\\lim_{x\\to+\\infty}\\sup_{y\\in Y}|g(x,y)|=0$；$g(x,y)$ 当 $x\\in[a,+\\infty)$ 时关于 $y\\in Y$ 一致有界：$\\exists M>0,\\ \\forall x\\ge a,\\ \\forall y\\in Y:\\ |g(x,y)|\\le M$。"
          ],
          "formulas": [
            "|u_k(y)|\\le\\varphi_k,\\ \\sum\\varphi_k\\ \\text{收敛}\\ \\Longrightarrow\\ \\sum u_k(y)\\ \\text{在}\\ Y\\ \\text{上一致收敛}",
            "\\lim_{x\\to+\\infty}\\sup_{y\\in Y}|g(x,y)|=0\\quad\\text{（}g\\text{ 当 }x\\to+\\infty\\text{ 时关于 }y\\text{ 一致收敛于 }0\\text{）}",
            "\\exists M>0,\\ \\forall x\\ge a,\\ \\forall y\\in Y:\\ |g(x,y)|\\le M\\quad\\text{（关于 }y\\text{ 一致有界）}"
          ],
          "source": "chap11-3-1.pdf",
          "pages": "第 4–5 页"
        },
        {
          "id": "pc-11-3-03",
          "sectionId": "pk-11-3",
          "kind": "definition",
          "title": "定义 1.1 与定义 1.2：含参变量无穷积分的点点收敛与一致收敛",
          "brief": "若对每个 $y$，$g(y)=\\int_a^{+\\infty}f(x,y)\\,\\mathrm{d}x$ 收敛，称其点点收敛。若任给 $\\varepsilon>0$，存在与 $y$ 无关的 $N>a$，使当 $A>N$ 时对一切 $y\\in Y$ 都有 $\\left|\\int_A^{+\\infty}f(x,y)\\,\\mathrm{d}x\\right|<\\varepsilon$，称其在 $Y$ 上一致收敛。",
          "body": [
            "对照表（函数项级数 / 含参变量无穷积分）：一般形式 $\\sum_{k=1}^{\\infty}u_k(y)$ / $\\int_a^{+\\infty}f(x,y)\\,\\mathrm{d}x$；求和变量 $k$ / $x$；部分和 / 截断积分 $S_n(y)$ / $g_A(y)=\\int_a^A f(x,y)\\,\\mathrm{d}x$；一致收敛 $\\lim_{n\\to\\infty}\\sup_{y\\in Y}|S_n(y)-S(y)|=0$ / $\\lim_{A\\to+\\infty}\\sup_{y\\in Y}|g_A(y)-g(y)|=0$。",
            "定义 1.1（点点收敛）：设 $f(x,y)$ 在 $[a,+\\infty)\\times[c,d]$ 上有定义，若对每个固定的 $y\\in[c,d]$，无穷积分 $\\int_a^{+\\infty}f(x,y)\\,\\mathrm{d}x$ 都收敛，记其值为 $g(y)$，则称含参变量的无穷积分在 $[c,d]$ 上点点收敛，$g(y)$ 称为其（和）函数。与正常积分相比，含参变量的无穷积分关于参数的连续性、可微性等问题要复杂得多，一致收敛是其中的关键概念。",
            "定义 1.2（一致收敛）：设无穷积分 $g(y)=\\int_a^{+\\infty}f(x,y)\\,\\mathrm{d}x$（$y\\in Y$）对一切 $y\\in Y$ 收敛。若对任意给定的 $\\varepsilon>0$，存在与 $y$ 无关的 $N>a$，使得当 $A>N$ 时，对一切 $y\\in Y$ 都有 $\\left|\\int_A^{+\\infty}f(x,y)\\,\\mathrm{d}x\\right|=\\left|\\int_a^A f(x,y)\\,\\mathrm{d}x-g(y)\\right|<\\varepsilon$，则称含参变量的无穷积分在 $Y$ 上一致收敛。一致收敛自然能点点收敛，反之则不一定。",
            "几何意义：设 $Y=[c,d]$，记 $g_A(y):=\\int_a^A f(x,y)\\,\\mathrm{d}x$。一致收敛即对任意 $\\varepsilon>0$，当 $A$ 充分大时，曲线 $h_1(y)=g_A(y)$ 落在以 $h_2(y)=g(y)$ 为中心、宽 $2\\varepsilon$ 的带形区域内。",
            "注意：一致收敛与所讨论的区间有关：在更大的区间上一致收敛，自然在子区间上也一致收敛；反之不一定。"
          ],
          "formulas": [
            "\\forall\\varepsilon>0,\\ \\exists N>a,\\ \\forall A>N,\\ \\forall y\\in Y:\\ \\left|\\int_A^{+\\infty}f(x,y)\\,\\mathrm{d}x\\right|<\\varepsilon",
            "\\lim_{A\\to\\infty}\\sup_{y\\in Y}\\left|\\int_A^{+\\infty}f(x,y)\\,\\mathrm{d}x\\right|=0"
          ],
          "exampleIds": [
            "pe-11-3-01",
            "pe-11-3-02"
          ],
          "source": "chap11-3-1.pdf",
          "pages": "第 6–10 页"
        },
        {
          "id": "pc-11-3-04",
          "sectionId": "pk-11-3",
          "kind": "theorem",
          "title": "命题 1.1 与命题 1.2：不一致收敛的判定",
          "brief": "不一致收敛当且仅当 $\\exists\\varepsilon_0>0,\\ \\forall N>a,\\ \\exists A>N,\\ \\exists y\\in Y$ 使 $\\left|\\int_A^{+\\infty}f\\right|\\ge\\varepsilon_0$。充分条件：若存在 $y_0\\in Y$ 与 $k\\ne0$ 使对一切 $A>a$ 有 $\\lim_{y\\to y_0}\\int_A^{+\\infty}f(x,y)\\,\\mathrm{d}x=k$，则在 $Y$ 上不一致收敛。",
          "body": [
            "命题 1.1（不一致收敛的充分必要条件）：设 $g(y)=\\int_a^{+\\infty}f(x,y)\\,\\mathrm{d}x$ 对区间 $Y$ 中一切 $y$ 都收敛。含参变量的无穷积分在 $Y$ 上不一致收敛，当且仅当 $\\exists\\varepsilon_0>0,\\ \\forall N>a,\\ \\exists A>N,\\ \\exists y\\in Y:\\ \\left|\\int_A^{+\\infty}f(x,y)\\,\\mathrm{d}x\\right|\\ge\\varepsilon_0$。这就是一致收敛定义的否定形式。也就是说，对任意大的截断点下界，仍能找到更靠后的截断点和一个参数，使尾积分的绝对值至少为同一个正常数。",
            "命题 1.2（不一致收敛的充分条件）：若 $\\exists y_0\\in Y,\\ \\exists k\\ne0,\\ \\forall A>a:\\ \\lim_{y\\to y_0}\\int_A^{+\\infty}f(x,y)\\,\\mathrm{d}x=k$，则含参变量的无穷积分在 $Y$ 上不一致收敛。",
            "证明：对任意固定 $A>a$，记 $g_A(y):=\\int_A^{+\\infty}f(x,y)\\,\\mathrm{d}x$，则 $\\lim_{y\\to y_0}g_A(y)=k\\ne0$（和 $A$ 无关的常数）：每个 $A$ 确定的函数 $g_A(y)$ 不同，但它们在 $y\\to y_0$ 时共享同一个非零极限值 $k$。取 $\\varepsilon_0=|k|/2>0$，由极限定义存在 $y$ 使 $\\left|\\int_A^{+\\infty}f(x,y)\\,\\mathrm{d}x-k\\right|<\\frac{|k|}{2}$，再由 $|u+v|\\ge\\big||u|-|v|\\big|$（取 $u=\\int_A^{+\\infty}f(x,y)\\,\\mathrm{d}x-k$，$v=k$），得 $\\left|\\int_A^{+\\infty}f(x,y)\\,\\mathrm{d}x\\right|\\ge|k|-\\frac{|k|}{2}=\\frac{|k|}{2}=\\varepsilon_0$。这就推出了非一致收敛的量化否定式。"
          ],
          "formulas": [
            "\\exists\\varepsilon_0>0,\\ \\forall N>a,\\ \\exists A>N,\\ \\exists y\\in Y:\\ \\left|\\int_A^{+\\infty}f(x,y)\\,\\mathrm{d}x\\right|\\ge\\varepsilon_0",
            "\\exists y_0\\in Y,\\ \\exists k\\ne0,\\ \\forall A>a:\\ \\lim_{y\\to y_0}\\int_A^{+\\infty}f(x,y)\\,\\mathrm{d}x=k\\ \\Longrightarrow\\ \\int_a^{+\\infty}f(x,y)\\,\\mathrm{d}x\\ \\text{在}\\ Y\\ \\text{上不一致收敛}"
          ],
          "exampleIds": [
            "pe-11-3-02",
            "pe-11-3-04",
            "pe-11-3-06"
          ],
          "source": "chap11-3-1.pdf",
          "pages": "第 10 页"
        },
        {
          "id": "pc-11-3-05",
          "sectionId": "pk-11-3",
          "kind": "theorem",
          "title": "定理 1.1 与定理 1.2：柯西收敛准则与 Weierstrass M 判别法",
          "brief": "柯西准则：一致收敛当且仅当任给 $\\varepsilon>0$，存在 $N>a$，当 $A',A>N$ 时对一切 $y$ 有 $\\left|\\int_A^{A'}f\\right|<\\varepsilon$。M 判别法：若 $|f(x,y)|\\le\\varphi(x)$ 且 $\\int_a^{+\\infty}\\varphi$ 收敛，则一致收敛（且绝对收敛）。",
          "body": [
            "定理 1.1（柯西收敛准则）：无穷积分 $\\int_a^{+\\infty}f(x,y)\\,\\mathrm{d}x$ 在 $Y$ 上一致收敛，当且仅当对任意 $\\varepsilon>0$，存在 $N>a$，使得当 $A',A>N$ 时，对一切 $y\\in Y$ 都有 $\\left|\\int_A^{A'}f(x,y)\\,\\mathrm{d}x\\right|<\\varepsilon$。",
            "定理 1.2（Weierstrass M 判别法）：设 ① $f(x,y)$ 在 $[a,+\\infty)\\times Y$ 上关于 $x$ 连续（或至少对每个 $y\\in Y$，$f(\\cdot,y)$ 在 $[a,+\\infty)$ 的任何有限区间上可积，这一条通常非常容易满足）；② 存在函数 $\\varphi(x)\\ge0$，使得 $|f(x,y)|\\le\\varphi(x)$ 对一切 $x\\ge a$，$y\\in Y$ 成立；③ $\\int_a^{+\\infty}\\varphi(x)\\,\\mathrm{d}x$ 收敛。则含参变量积分 $g(y)=\\int_a^{+\\infty}f(x,y)\\,\\mathrm{d}x$ 在 $Y$ 上一致收敛（且绝对收敛）。",
            "证明：对 $A'>A>a$，$\\left|\\int_A^{A'}f(x,y)\\,\\mathrm{d}x\\right|\\le\\int_A^{A'}|f(x,y)|\\,\\mathrm{d}x\\le\\int_A^{A'}\\varphi(x)\\,\\mathrm{d}x$。由 $\\int_a^{+\\infty}\\varphi(x)\\,\\mathrm{d}x$ 收敛，对任意 $\\varepsilon>0$ 存在 $N>a$，当 $A'>A>N$ 时 $\\int_A^{A'}\\varphi(x)\\,\\mathrm{d}x<\\varepsilon$，于是由柯西准则知积分在 $Y$ 上一致收敛。",
            "M 判别法只适用于绝对一致收敛的情形；非绝对的情形要用狄利克雷判别法。",
            "必须牢记的基本积分结果：$\\int_0^{+\\infty}e^{-x^2}\\,\\mathrm{d}x=\\frac{\\sqrt\\pi}{2}$，其重要性相当于 $\\lim_{x\\to0}\\frac{\\sin x}{x}=1$。由此经换元可证 $\\int_0^{+\\infty}e^{-cx^2}\\,\\mathrm{d}x=\\frac{\\sqrt\\pi}{2\\sqrt c}$（$c>0$）。"
          ],
          "formulas": [
            "\\forall\\varepsilon>0,\\ \\exists N>a,\\ \\forall A,A'>N,\\ \\forall y\\in Y:\\ \\left|\\int_A^{A'}f(x,y)\\,\\mathrm{d}x\\right|<\\varepsilon",
            "|f(x,y)|\\le\\varphi(x),\\ \\int_a^{+\\infty}\\varphi(x)\\,\\mathrm{d}x\\ \\text{收敛}\\ \\Longrightarrow\\ \\int_a^{+\\infty}f(x,y)\\,\\mathrm{d}x\\ \\text{在}\\ Y\\ \\text{上一致收敛（且绝对收敛）}",
            "\\int_0^{+\\infty}e^{-cx^2}\\,\\mathrm{d}x=\\frac{\\sqrt{\\pi}}{2\\sqrt{c}}\\qquad(c>0)"
          ],
          "exampleIds": [
            "pe-11-3-03",
            "pe-11-3-04"
          ],
          "source": "chap11-3-1.pdf",
          "pages": "第 11–13 页"
        },
        {
          "id": "pc-11-3-06",
          "sectionId": "pk-11-3",
          "kind": "theorem",
          "title": "定理 1.3：含参变量无穷积分的狄利克雷判别法",
          "brief": "对 $\\int_a^{+\\infty}f(x,y)g(x,y)\\,\\mathrm{d}x$：若对每个 $y$，$g(x,y)$ 关于 $x$ 单调且当 $x\\to+\\infty$ 时关于 $y\\in Y$ 一致收敛于 0；并且部分积分 $\\int_a^A f(x,y)\\,\\mathrm{d}x$ 关于 $A$、$y$ 一致有界，则该积分在 $Y$ 上一致收敛。",
          "body": [
            "设 $f(x,y)$ 与 $g(x,y)$ 满足：① 对每个固定的 $y\\in Y$，$g(x,y)$ 关于 $x$ 单调，且当 $x\\to+\\infty$ 时 $g(x,y)$ 关于 $y\\in Y$ 一致收敛于 0，即 $\\forall\\varepsilon>0$，$\\exists X_0$，当 $x>X_0$ 时对一切 $y\\in Y$ 有 $|g(x,y)|<\\varepsilon$；② 存在常数 $M>0$，使得对一切 $A\\ge a$ 与 $y\\in Y$ 都有 $\\left|\\int_a^A f(x,y)\\,\\mathrm{d}x\\right|\\le M$（部分积分关于 $A$、$y$ 一致有界），则含参变量的无穷积分 $\\int_a^{+\\infty}f(x,y)g(x,y)\\,\\mathrm{d}x$ 在 $Y$ 上一致收敛。",
            "典型应用：$\\int_0^{+\\infty}\\frac{\\sin xy}{x}\\,\\mathrm{d}x$ 在 $[a,b]$（$a>0$）上一致收敛，取 $g(x,y)=\\frac1x$ 单调递减且一致趋于 0，$f(x,y)=\\sin xy$ 满足 $\\left|\\int_0^A\\sin xy\\,\\mathrm{d}x\\right|=\\left|\\frac{1-\\cos Ay}{y}\\right|\\le\\frac2y\\le\\frac2a$。"
          ],
          "formulas": [
            "g(x,y)\\ \\text{关于}\\ x\\ \\text{单调},\\ \\lim_{x\\to+\\infty}\\sup_{y\\in Y}|g(x,y)|=0,\\ \\left|\\int_a^A f(x,y)\\,\\mathrm{d}x\\right|\\le M\\ (\\forall A\\ge a,\\ y\\in Y)\\ \\Longrightarrow\\ \\int_a^{+\\infty}f(x,y)g(x,y)\\,\\mathrm{d}x\\ \\text{在}\\ Y\\ \\text{上一致收敛}"
          ],
          "exampleIds": [
            "pe-11-3-06"
          ],
          "source": "chap11-3-1.pdf",
          "pages": "第 13 页"
        },
        {
          "id": "pc-11-3-07",
          "sectionId": "pk-11-3",
          "kind": "theorem",
          "title": "定理 1.4：含参变量无穷积分的阿贝尔判别法",
          "brief": "若对每个 $y$，$g(x,y)$ 关于 $x$ 单调且关于 $y\\in Y$ 一致有界（$|g(x,y)|\\le M$）；并且 $\\int_a^{+\\infty}f(x,y)\\,\\mathrm{d}x$ 在 $Y$ 上一致收敛，则 $\\int_a^{+\\infty}f(x,y)g(x,y)\\,\\mathrm{d}x$ 在 $Y$ 上一致收敛。",
          "body": [
            "若两函数 $f(x,y)$ 与 $g(x,y)$ 满足：① 对每个固定的 $y\\in Y$，$g(x,y)$ 关于 $x$ 单调，且关于 $y\\in Y$ 一致有界，即存在 $M$ 使 $|g(x,y)|\\le M$；② 积分 $\\int_a^{+\\infty}f(x,y)\\,\\mathrm{d}x$ 在 $Y$ 上一致收敛，则积分 $\\int_a^{+\\infty}f(x,y)g(x,y)\\,\\mathrm{d}x$ 在 $Y$ 上一致收敛。证明从略。",
            "典型应用：$\\int_0^{+\\infty}e^{-tx}\\frac{\\sin x}{x}\\,\\mathrm{d}x$（$0\\le t\\le d$），取 $f(x,t)=\\frac{\\sin x}{x}$（$\\int_0^{+\\infty}\\frac{\\sin x}{x}\\,\\mathrm{d}x$ 收敛，与 $t$ 无关，故在 $[0,d]$ 上一致收敛），$g(x,t)=e^{-tx}$ 关于 $x$ 单调且 $|e^{-tx}|\\le1$ 一致有界。"
          ],
          "formulas": [
            "g(x,y)\\ \\text{关于}\\ x\\ \\text{单调},\\ |g(x,y)|\\le M,\\ \\int_a^{+\\infty}f(x,y)\\,\\mathrm{d}x\\ \\text{在}\\ Y\\ \\text{上一致收敛}\\ \\Longrightarrow\\ \\int_a^{+\\infty}f(x,y)g(x,y)\\,\\mathrm{d}x\\ \\text{在}\\ Y\\ \\text{上一致收敛}"
          ],
          "exampleIds": [
            "pe-11-3-05",
            "pe-11-3-06"
          ],
          "source": "chap11-3-1.pdf",
          "pages": "第 14 页"
        },
        {
          "id": "pc-11-3-08",
          "sectionId": "pk-11-3",
          "kind": "theorem",
          "title": "定理 1.5：含参变量无穷积分的连续性与可积性",
          "brief": "设 $f$ 在 $[a,+\\infty)\\times[c,d]$ 上连续，$g(y)=\\int_a^{+\\infty}f(x,y)\\,\\mathrm{d}x$ 在 $[c,d]$ 上一致收敛，则 $g(y)$ 在 $[c,d]$ 上连续（可在积分号下求极限）且可积，$\\int_c^d\\mathrm{d}y\\int_a^{+\\infty}f=\\int_a^{+\\infty}\\mathrm{d}x\\int_c^d f$（可交换积分次序）。",
          "body": [
            "设函数 $f(x,y)$ 在区域 $[a,+\\infty)\\times[c,d]$ 上连续，且积分 $g(y)=\\int_a^{+\\infty}f(x,y)\\,\\mathrm{d}x$（$c\\le y\\le d$）在 $[c,d]$ 上一致收敛，则：1. $g(y)$ 在 $[c,d]$ 上连续。因此对任意 $y_0\\in[c,d]$，$\\lim_{y\\to y_0}\\int_a^{+\\infty}f(x,y)\\,\\mathrm{d}x=\\int_a^{+\\infty}\\lim_{y\\to y_0}f(x,y)\\,\\mathrm{d}x$，这说明在定理所述条件下可以在积分号下求极限。2. $g(y)$ 在 $[c,d]$ 上可积，且 $\\int_c^d g(y)\\,\\mathrm{d}y=\\int_c^d\\mathrm{d}y\\int_a^{+\\infty}f(x,y)\\,\\mathrm{d}x=\\int_a^{+\\infty}\\mathrm{d}x\\int_c^d f(x,y)\\,\\mathrm{d}y$，这说明在定理所述条件下可以交换积分的次序。证明从略。",
            "应用方法（例 1.7、1.10）：先把被积函数写成某个另外函数的定积分的结果（没有普遍规律可总结，只能通过观察），得到一个累次积分；验证连续性和一致收敛性后交换累次积分次序，使问题可以解出来。以上解题过程是真实的解题思路：先“形式地”算出结果，再回头补验证。",
            "注：上一节只处理正常积分，因此不需要一致收敛的概念，二元连续就足够交换积分顺序。"
          ],
          "formulas": [
            "\\lim_{y\\to y_0}\\int_a^{+\\infty}f(x,y)\\,\\mathrm{d}x=\\int_a^{+\\infty}\\lim_{y\\to y_0}f(x,y)\\,\\mathrm{d}x",
            "\\int_c^d\\mathrm{d}y\\int_a^{+\\infty}f(x,y)\\,\\mathrm{d}x=\\int_a^{+\\infty}\\mathrm{d}x\\int_c^d f(x,y)\\,\\mathrm{d}y"
          ],
          "exampleIds": [
            "pe-11-3-07",
            "pe-11-3-10"
          ],
          "source": "chap11-3-1.pdf",
          "pages": "第 16–17 页"
        },
        {
          "id": "pc-11-3-09",
          "sectionId": "pk-11-3",
          "kind": "theorem",
          "title": "定理 1.6：含参变量无穷积分的可微性（积分号下求导）",
          "brief": "设 $f$ 与 $f_y$ 在 $[a,+\\infty)\\times[c,d]$ 上连续，$\\int_a^{+\\infty}f$ 点点收敛，且 $\\int_a^{+\\infty}f_y$ 在 $[c,d]$ 上一致收敛，则 $g'(y)=\\int_a^{+\\infty}f_y(x,y)\\,\\mathrm{d}x$。",
          "body": [
            "设 ① $f(x,y)$ 与 $\\frac{\\partial f(x,y)}{\\partial y}$ 在区域 $[a,+\\infty)\\times[c,d]$ 上连续；② $g(y)=\\int_a^{+\\infty}f(x,y)\\,\\mathrm{d}x$ 在 $[c,d]$ 上点点收敛；③ $\\int_a^{+\\infty}\\frac{\\partial f(x,y)}{\\partial y}\\,\\mathrm{d}x$ 在 $[c,d]$ 上一致收敛。则 $g(y)$ 在 $[c,d]$ 上可导，且 $g'(y)=\\int_a^{+\\infty}\\frac{\\partial f(x,y)}{\\partial y}\\,\\mathrm{d}x$。这说明在定理所述条件下，可在积分号下求导数。",
            "定理 1.6 的实用价值在于：很多含参变量的无穷积分难以直接计算，但把它看作参数的函数后，对参数求导往往可以简化计算，例如引入因子 $e^{-tx}$ 构造 $g(t)=\\int_0^{\\infty}e^{-tx}\\frac{\\sin x}{x}\\,\\mathrm{d}x$ 来求 $\\int_0^{+\\infty}\\frac{\\sin x}{x}\\,\\mathrm{d}x$。"
          ],
          "formulas": [
            "g'(y)=\\int_a^{+\\infty}\\frac{\\partial f(x,y)}{\\partial y}\\,\\mathrm{d}x"
          ],
          "exampleIds": [
            "pe-11-3-08",
            "pe-11-3-09"
          ],
          "source": "chap11-3-1.pdf",
          "pages": "第 18 页"
        },
        {
          "id": "pc-11-3-10",
          "sectionId": "pk-11-3",
          "kind": "theorem",
          "title": "定理 1.7 与定理 1.8：两个无穷积分（无穷瑕积分）交换积分次序",
          "brief": "设 $f$ 在 $[a,+\\infty)\\times[c,+\\infty)$ 上连续，两个单积分分别在对方参数的任意有限子区间上一致收敛，且两个累次积分至少有一个绝对收敛，则两个累次无穷积分都存在且相等。瑕积分情形有平行结论。",
          "body": [
            "定理 1.7（两个无穷积分交换积分次序）：设 $f(x,y)$ 在 $[a,+\\infty)\\times[c,+\\infty)$ 上连续，且 ① $\\int_a^{+\\infty}f(x,y)\\,\\mathrm{d}x$ 关于 $y$ 在 $[c,+\\infty)$ 的任意有限子区间上一致收敛；② $\\int_c^{+\\infty}f(x,y)\\,\\mathrm{d}y$ 关于 $x$ 在 $[a,+\\infty)$ 的任意有限子区间上一致收敛；③ 两个累次无穷积分中至少有一个绝对收敛。则两个累次无穷积分都存在且相等。证明从略（下一章傅里叶积分处会用到本定理）。",
            "定理 1.8（两个无穷瑕积分交换积分次序）：设 $f(x,y)$ 在 $(a,b]\\times(c,d]$ 上连续，$x=a$ 与 $y=c$ 分别为瑕点，且在相应条件下的两个累次瑕积分中至少有一个绝对收敛、相应的截断积分一致收敛，则两个累次瑕积分都存在且相等。证明从略。"
          ],
          "formulas": [
            "\\int_a^{+\\infty}\\mathrm{d}x\\int_c^{+\\infty}f(x,y)\\,\\mathrm{d}y=\\int_c^{+\\infty}\\mathrm{d}y\\int_a^{+\\infty}f(x,y)\\,\\mathrm{d}x",
            "\\int_a^b\\mathrm{d}x\\int_c^d f(x,y)\\,\\mathrm{d}y=\\int_c^d\\mathrm{d}y\\int_a^b f(x,y)\\,\\mathrm{d}x\\qquad\\text{（}a,c\\text{ 为瑕点）}"
          ],
          "source": "chap11-3-1.pdf",
          "pages": "第 20 页"
        },
        {
          "id": "pc-11-3-11",
          "sectionId": "pk-11-3",
          "kind": "definition",
          "title": "含参变量的瑕积分：点点收敛与一致收敛（定义 1.1、1.2）",
          "brief": "设 $f(x,y)$ 在 $(a,b]\\times Y$ 有定义，$x=a$ 为与 $y$ 无关的瑕点，$g(y)=\\int_a^b f(x,y)\\,\\mathrm{d}x$ 称含参变量的瑕积分。若任给 $\\varepsilon>0$，存在与 $y$ 无关的 $\\delta_0$，使 $0<\\delta<\\delta_0$ 时对一切 $y\\in Y$ 有 $\\left|\\int_a^{a+\\delta}f\\right|<\\varepsilon$，称其在 $Y$ 上一致收敛。",
          "body": [
            "定义 1.1：设 $Y$ 是一个区间，函数 $f(x,y)$ 在 $(a,b]\\times Y$ 上有定义并且在 $(a+\\varepsilon,b]\\times Y$ 上连续（$\\varepsilon>0$ 任意充分小）。对任意固定的 $y\\in Y$，$f(x,y)$ 作为 $x$ 的函数在 $x=a$ 点附近无界，即 $x=a$ 为瑕点。积分 $g(y)=\\int_a^b f(x,y)\\,\\mathrm{d}x$ 是一个以 $a$ 为瑕点的含参变量的瑕积分，其最大特点是瑕点的情况不依赖于 $y$。例如 $\\int_0^1\\frac{e^{xy}}{x^p}\\,\\mathrm{d}x$（$p>0$）是以 $x=0$ 为瑕点的含参变量的瑕积分。以下不妨都设 $a$ 为瑕点。",
            "定义 1.2（一致收敛）：设含参变量的瑕积分 $\\int_a^b f(x,y)\\,\\mathrm{d}x$（$y\\in Y$）在 $Y$ 上点点收敛。若对任给 $\\varepsilon>0$，存在与 $y$ 无关的正数 $\\delta_0$，使当 $0<\\delta<\\delta_0$ 时，对一切 $y\\in Y$ 都有 $\\left|\\int_a^{a+\\delta}f(x,y)\\,\\mathrm{d}x\\right|<\\varepsilon$，则称该含参变量的瑕积分在 $Y$ 上一致收敛。用单个极限表示就是 $\\lim_{\\delta\\to0^+}\\sup_{y\\in Y}\\left|\\int_a^{a+\\delta}f(x,y)\\,\\mathrm{d}x\\right|=0$。",
            "柯西收敛准则：$\\forall\\varepsilon>0,\\ \\exists\\delta_0>0,\\ \\forall c,c'\\in(a,a+\\delta_0),\\ \\forall y\\in Y:\\ \\left|\\int_c^{c'}f(x,y)\\,\\mathrm{d}x\\right|<\\varepsilon$。注释：对于右侧极限 $\\lim_{x\\to a^+}f(x)$ 存在的柯西准则，只要求当 $a<x,x'<a+\\delta$ 时必有 $|f(x)-f(x')|<\\varepsilon$。"
          ],
          "formulas": [
            "\\forall\\varepsilon>0,\\ \\exists\\delta_0>0,\\ \\forall\\delta\\in(0,\\delta_0),\\ \\forall y\\in Y:\\ \\left|\\int_a^{a+\\delta}f(x,y)\\,\\mathrm{d}x\\right|<\\varepsilon",
            "\\lim_{\\delta\\to0^+}\\sup_{y\\in Y}\\left|\\int_a^{a+\\delta}f(x,y)\\,\\mathrm{d}x\\right|=0",
            "\\forall\\varepsilon>0,\\ \\exists\\delta_0>0,\\ \\forall c,c'\\in(a,a+\\delta_0),\\ \\forall y\\in Y:\\ \\left|\\int_c^{c'}f(x,y)\\,\\mathrm{d}x\\right|<\\varepsilon"
          ],
          "source": "chap11-3-23.pdf",
          "pages": "第 3–4 页"
        },
        {
          "id": "pc-11-3-12",
          "sectionId": "pk-11-3",
          "kind": "theorem",
          "title": "含参变量瑕积分的判别法：定理 1.1 M 判别法、定理 1.2 狄利克雷、定理 1.3 阿贝尔",
          "brief": "完全类似于含参变量无穷积分：M 判别法 $|f(x,y)|\\le g(x)$ 且 $\\int_a^b g$ 收敛；狄利克雷要求 $g(x,y)$ 单调且当 $x\\to a^+$ 时一致趋于 0、$\\left|\\int_a^c f\\right|\\le M$；阿贝尔要求 $g$ 单调一致有界、$\\int_a^b f$ 一致收敛。",
          "body": [
            "定理 1.1（Weierstrass M 判别法）：① 设 $Y$ 是一个区间，$f(x,y)$ 在 $(a,b]\\times Y$ 上连续，且对任意 $y\\in Y$，$f(x,y)$ 以 $a$ 为瑕点；② 存在不依赖于 $y$ 的非负函数 $g(x)$，使得对所有 $x\\in(a,b]$ 和 $y\\in Y$ 都有 $|f(x,y)|\\le g(x)$，其中 $g(x)$ 是定义在 $(a,b]$ 上的连续函数；③ 瑕积分 $\\int_a^b g(x)\\,\\mathrm{d}x$ 收敛；则含参变量的瑕积分 $\\int_a^b f(x,y)\\,\\mathrm{d}x$ 在 $Y$ 上一致收敛（自然点点收敛）。",
            "定理 1.2（狄利克雷判别法）：设 $f,g:(a,b]\\times Y\\to\\mathbb{R}$，考虑 $I(y)=\\int_a^b f(x,y)g(x,y)\\,\\mathrm{d}x$，在下端点 $a$ 存在瑕点。若满足 ① 对每个固定 $y$，$x\\mapsto g(x,y)$ 在 $(a,b]$ 单调，并且 $\\lim_{x\\to a^+}\\sup_{y\\in Y}|g(x,y)|=0$，即当 $x\\to a^+$ 时 $g(x,y)$ 在 $Y$ 上一致趋于 0（严格定义：$\\forall\\varepsilon>0$，$\\exists\\delta>0$，$\\forall x\\in(a,a+\\delta)$，$\\forall y\\in Y$：$|g(x,y)|<\\varepsilon$）；② 存在常数 $M$，使得 $\\left|\\int_a^c f(x,y)\\,\\mathrm{d}x\\right|\\le M$（$\\forall c\\in(a,b]$，$\\forall y\\in Y$），则 $I(y)$ 在 $Y$ 上一致收敛。",
            "定理 1.3（阿贝尔判别法）：设 $f,g:(a,b]\\times Y\\to\\mathbb{R}$，考虑 $I(y)=\\int_a^b f(x,y)g(x,y)\\,\\mathrm{d}x$，在下端点 $a$ 存在瑕点。若满足 ① 对每个固定 $y$，$x\\mapsto g(x,y)$ 在 $(a,b]$ 单调，并且存在常数 $M$ 使 $|g(x,y)|\\le M$；② 含参变量的瑕积分 $\\int_a^b f(x,y)\\,\\mathrm{d}x$ 在 $Y$ 上一致收敛，则 $I(y)$ 在 $Y$ 上一致收敛。",
            "同样地，一致收敛性保证了瑕积分对参数的连续性以及交换积分次序的合理性。"
          ],
          "formulas": [
            "|f(x,y)|\\le g(x),\\ \\int_a^b g(x)\\,\\mathrm{d}x\\ \\text{收敛}\\ \\Longrightarrow\\ \\int_a^b f(x,y)\\,\\mathrm{d}x\\ \\text{在}\\ Y\\ \\text{上一致收敛}",
            "\\lim_{x\\to a^+}\\sup_{y\\in Y}|g(x,y)|=0,\\ \\left|\\int_a^c f(x,y)\\,\\mathrm{d}x\\right|\\le M\\ \\Longrightarrow\\ \\int_a^b f(x,y)g(x,y)\\,\\mathrm{d}x\\ \\text{在}\\ Y\\ \\text{上一致收敛}\\quad\\text{（狄利克雷）}",
            "|g(x,y)|\\le M,\\ g\\ \\text{单调},\\ \\int_a^b f(x,y)\\,\\mathrm{d}x\\ \\text{一致收敛}\\ \\Longrightarrow\\ \\int_a^b f(x,y)g(x,y)\\,\\mathrm{d}x\\ \\text{在}\\ Y\\ \\text{上一致收敛}\\quad\\text{（阿贝尔）}"
          ],
          "source": "chap11-3-23.pdf",
          "pages": "第 4–5 页"
        },
        {
          "id": "pc-11-3-13",
          "sectionId": "pk-11-3",
          "kind": "theorem",
          "title": "定理 1.4 与定理 1.5：含参变量瑕积分的连续性、可积性与可微性",
          "brief": "设 $f$ 在 $(a,b]\\times[c,d]$ 上连续且 $\\int_a^b f$ 一致收敛，则 $g(y)$ 连续、可积且可交换积分次序；若 $f_y$ 连续、$\\int_a^b f$ 点点收敛、$\\int_a^b f_y$ 一致收敛，则 $g'(y)=\\int_a^b f_y\\,\\mathrm{d}x$。",
          "body": [
            "定理 1.4（连续性、可积性）：设函数 $f(x,y)$ 在 $(a,b]\\times[c,d]$ 上连续，且含参变量的瑕积分 $g(y)=\\int_a^b f(x,y)\\,\\mathrm{d}x$ 在 $[c,d]$ 上一致收敛，则 1. $g(y)$ 在 $[c,d]$ 上连续，因此对任意 $y_0\\in[c,d]$，$\\lim_{y\\to y_0}\\int_a^b f(x,y)\\,\\mathrm{d}x=\\int_a^b\\lim_{y\\to y_0}f(x,y)\\,\\mathrm{d}x$；2. $g(y)$ 在 $[c,d]$ 上可积，且 $\\int_c^d g(y)\\,\\mathrm{d}y=\\int_c^d\\mathrm{d}y\\int_a^b f(x,y)\\,\\mathrm{d}x=\\int_a^b\\mathrm{d}x\\int_c^d f(x,y)\\,\\mathrm{d}y$。",
            "定理 1.5（可微性）：设函数 $f(x,y)$ 与 $\\frac{\\partial f(x,y)}{\\partial y}$ 在区域 $(a,b]\\times[c,d]$ 上连续，瑕积分 $\\int_a^b f(x,y)\\,\\mathrm{d}x$ 在 $[c,d]$ 上点点收敛，而瑕积分 $\\int_a^b\\frac{\\partial f(x,y)}{\\partial y}\\,\\mathrm{d}x$ 在 $[c,d]$ 上一致收敛，则 $g(y)$ 在 $[c,d]$ 上可导，且 $g'(y)=\\int_a^b\\frac{\\partial f(x,y)}{\\partial y}\\,\\mathrm{d}x$。",
            "以上所有结论对于以积分上限 $b$ 为瑕点的瑕积分也同样成立；定理中的 $[c,d]$ 换成开区间或半开半闭的区间，其结论也成立。",
            "使用流程（例 11）：① 确认瑕点情况（现在总是需要仔细做这个工作，假的瑕点太多了）；② 用 M 判别法验证 $\\int_a^b f$ 与 $\\int_a^b f_y$ 的一致收敛；③ 在积分号下求导，算出 $g'(t)$ 后积分回去，并用特殊值确定常数。"
          ],
          "formulas": [
            "\\lim_{y\\to y_0}\\int_a^b f(x,y)\\,\\mathrm{d}x=\\int_a^b\\lim_{y\\to y_0}f(x,y)\\,\\mathrm{d}x",
            "\\int_c^d\\mathrm{d}y\\int_a^b f(x,y)\\,\\mathrm{d}x=\\int_a^b\\mathrm{d}x\\int_c^d f(x,y)\\,\\mathrm{d}y",
            "g'(y)=\\int_a^b\\frac{\\partial f(x,y)}{\\partial y}\\,\\mathrm{d}x"
          ],
          "exampleIds": [
            "pe-11-3-11",
            "pe-11-3-12"
          ],
          "source": "chap11-3-23.pdf",
          "pages": "第 6–8 页"
        },
        {
          "id": "pc-11-3-14",
          "sectionId": "pk-11-3",
          "kind": "theorem",
          "title": "定理 1.6 与命题 1.1：Γ 函数的定义与基本性质",
          "brief": "$\\int_0^{+\\infty}x^{\\alpha-1}e^{-x}\\,\\mathrm{d}x$ 收敛当且仅当 $\\alpha>0$，由此定义 $\\Gamma(\\alpha)$。性质：$\\Gamma(1)=1$，$\\Gamma(\\alpha+1)=\\alpha\\Gamma(\\alpha)$，$\\Gamma(n+1)=n!$，$\\Gamma\\left(\\frac12\\right)=\\sqrt\\pi$。",
          "body": [
            "$\\Gamma$ 函数与 $B$ 函数在积分计算、概率统计及数学应用中，是仅次于初等函数的重要函数。",
            "定理 1.6：无穷积分 $\\int_0^{+\\infty}x^{\\alpha-1}e^{-x}\\,\\mathrm{d}x$ 收敛 $\\iff\\alpha>0$。证明：无论 $\\alpha$ 取何值这都是无穷积分，但根据 $\\alpha$ 的不同取值，$x=0$ 可能是瑕点或不是：$x=0$ 为瑕点当且仅当 $\\alpha<1$，此时它既是无穷积分又是瑕积分，称为无穷瑕积分。分为两项 $\\int_0^1+\\int_1^{+\\infty}$。",
            "第一项：(a) 当 $\\alpha<1$ 时是以 $x=0$ 为瑕点的瑕积分，且当 $x\\to0^+$ 时 $\\frac{x^{\\alpha-1}e^{-x}}{1/x^{1-\\alpha}}=e^{-x}\\to1$，因而与 $\\int_0^1\\frac{\\mathrm{d}x}{x^{1-\\alpha}}$ 同敛散：当 $1-\\alpha\\ge1$（即 $\\alpha\\le0$）时发散，当 $0<1-\\alpha<1$（即 $0<\\alpha<1$）时收敛。(b) 当 $\\alpha\\ge1$ 时 $x=0$ 不是瑕点，第一项为正常定积分，收敛。总之 $\\alpha>0$ 时第一项收敛，$\\alpha\\le0$ 时发散。",
            "第二项是普通的无穷积分，当 $x\\to+\\infty$ 时对任意实数 $\\alpha$ 都有 $\\frac{x^{\\alpha-1}e^{-x}}{1/x^2}=\\frac{x^{\\alpha+1}}{e^x}\\to0$，即与 $\\int_1^{+\\infty}\\frac{\\mathrm{d}x}{x^2}$ 同阶，故对一切实数 $\\alpha$ 都收敛。综合：$\\alpha>0$ 时整体收敛，$\\alpha\\le0$ 时整体发散。",
            "命题 1.1（基本性质）：① $\\Gamma(1)=\\int_0^{+\\infty}e^{-x}\\,\\mathrm{d}x=1$；② 递推公式 $\\Gamma(\\alpha+1)=\\alpha\\Gamma(\\alpha)$（$\\alpha>0$），用分部积分法：$\\Gamma(\\alpha+1)=\\int_0^{+\\infty}x^{\\alpha}\\,\\mathrm{d}(-e^{-x})=-x^{\\alpha}e^{-x}\\big|_0^{+\\infty}+\\alpha\\int_0^{+\\infty}x^{\\alpha-1}e^{-x}\\,\\mathrm{d}x=\\alpha\\Gamma(\\alpha)$；也可写作 $\\Gamma(\\alpha)=\\frac{\\Gamma(\\alpha+1)}{\\alpha}$ 或 $\\Gamma(\\alpha)=(\\alpha-1)\\Gamma(\\alpha-1)$（$\\alpha>1$）；③ 阶乘推广 $\\Gamma(n+1)=n!$（$n=0,1,2,\\dots$），或 $\\Gamma(n)=(n-1)!$；④ $\\Gamma(2)=1$；⑤ $\\Gamma\\left(\\frac12\\right)=\\sqrt\\pi$：$\\Gamma\\left(\\frac12\\right)=\\int_0^{+\\infty}x^{-\\frac12}e^{-x}\\,\\mathrm{d}x\\xlongequal{t=\\sqrt x}\\int_0^{+\\infty}t^{-1}e^{-t^2}\\cdot2t\\,\\mathrm{d}t=2\\int_0^{+\\infty}e^{-t^2}\\,\\mathrm{d}t=\\sqrt\\pi$。",
            "利用 $\\Gamma\\left(\\frac12\\right)=\\sqrt\\pi$ 可计算某些值，例如 $\\Gamma\\left(\\frac{11}{2}\\right)=\\frac92\\cdot\\frac72\\cdot\\frac52\\cdot\\frac32\\cdot\\frac12\\Gamma\\left(\\frac12\\right)=\\frac{945}{32}\\sqrt\\pi$。其余正实数值可利用递推公式及 $\\Gamma$ 函数值表（表中只列出 $1\\le\\alpha\\le2$ 的值）求得。"
          ],
          "formulas": [
            "\\Gamma(\\alpha):=\\int_0^{+\\infty}x^{\\alpha-1}e^{-x}\\,\\mathrm{d}x,\\qquad \\alpha>0",
            "\\Gamma(\\alpha+1)=\\alpha\\Gamma(\\alpha)\\quad(\\alpha>0),\\qquad \\Gamma(n+1)=n!\\quad(n=0,1,2,\\dots)",
            "\\Gamma(1)=1,\\qquad \\Gamma\\left(\\frac{1}{2}\\right)=\\int_0^{+\\infty}x^{-\\frac{1}{2}}e^{-x}\\,\\mathrm{d}x=2\\int_0^{+\\infty}e^{-t^2}\\,\\mathrm{d}t=\\sqrt{\\pi}",
            "\\Gamma\\left(\\frac{11}{2}\\right)=\\frac{945}{32}\\sqrt{\\pi}"
          ],
          "exampleIds": [
            "pe-11-3-13",
            "pe-11-3-16"
          ],
          "source": "chap11-3-23.pdf",
          "pages": "第 9–11 页"
        },
        {
          "id": "pc-11-3-15",
          "sectionId": "pk-11-3",
          "kind": "theorem",
          "title": "定理 1.7：Γ 函数的连续性",
          "brief": "$\\Gamma(\\alpha)$ 在 $(0,+\\infty)$ 内连续：任取 $\\alpha_0$ 及 $0<c<\\alpha_0<d$，两项 $\\int_0^1$ 与 $\\int_1^{+\\infty}$ 分别被 $x^{c-1}e^{-x}$ 与 $x^{d-1}e^{-x}$ 控制，由 M 判别法在 $[c,d]$ 上一致收敛，故连续。",
          "body": [
            "在 $(0,+\\infty)$ 内任意取定一点 $\\alpha_0$，必存在区间 $[c,d]$（$0<c<\\alpha_0<d$）使 $\\alpha_0\\in[c,d]$。将 $\\Gamma(\\alpha)$ 分为两项 $\\int_0^1 x^{\\alpha-1}e^{-x}\\,\\mathrm{d}x+\\int_1^{+\\infty}x^{\\alpha-1}e^{-x}\\,\\mathrm{d}x$，连续性由两项关于 $\\alpha$ 的连续性决定。",
            "1. 第一项在 $[c,d]$ 上连续：当 $0<x\\le1$，$c\\le\\alpha\\le d$ 时，$x^{\\alpha-1}e^{-x}$ 二元连续，且 $|x^{\\alpha-1}e^{-x}|\\le x^{c-1}e^{-x}$，而 $\\int_0^1 x^{c-1}e^{-x}\\,\\mathrm{d}x$ 当 $c>0$ 时收敛，故第一项含参积分在 $[c,d]$ 上一致收敛，因此在 $[c,d]$ 上关于 $\\alpha$ 连续。",
            "2. 第二项在 $[c,d]$ 上连续：当 $1\\le x<+\\infty$ 时 $x^{\\alpha-1}e^{-x}$ 二元连续，且 $|x^{\\alpha-1}e^{-x}|\\le x^{d-1}e^{-x}$，而 $\\int_1^{+\\infty}x^{d-1}e^{-x}\\,\\mathrm{d}x$ 对无论 $d$ 的取值总是收敛的（见例 13），故第二项在 $[c,d]$ 上一致收敛，因此连续。",
            "3. 综合起来，原积分整体在 $[c,d]$ 上连续，特别在 $\\alpha_0$ 处连续。由于 $\\alpha_0$ 是 $(0,+\\infty)$ 内的任一点，故 $\\Gamma(\\alpha)$ 在 $(0,+\\infty)$ 内连续。",
            "基本积分结果：$\\int_0^1 x^t\\,\\mathrm{d}x=\\frac{1}{t+1}$（$t>-1$），$t\\le-1$ 时发散。"
          ],
          "formulas": [
            "|x^{\\alpha-1}e^{-x}|\\le x^{c-1}e^{-x}\\ (0<x\\le1),\\qquad |x^{\\alpha-1}e^{-x}|\\le x^{d-1}e^{-x}\\ (x\\ge1),\\qquad c\\le\\alpha\\le d",
            "\\Gamma\\in C\\big((0,+\\infty)\\big)"
          ],
          "exampleIds": [
            "pe-11-3-13"
          ],
          "source": "chap11-3-23.pdf",
          "pages": "第 12 页"
        },
        {
          "id": "pc-11-3-16",
          "sectionId": "pk-11-3",
          "kind": "theorem",
          "title": "定理 1.8 与命题 1.2：B 函数的定义、性质及其与 Γ 函数的关系",
          "brief": "$\\int_0^1 x^{p-1}(1-x)^{q-1}\\,\\mathrm{d}x$ 收敛当且仅当 $p>0,q>0$，由此定义 $B(p,q)$。性质：$B(p,q)=B(q,p)$；$B(p,q)=\\int_0^{+\\infty}\\frac{t^{p-1}}{(1+t)^{p+q}}\\,\\mathrm{d}t$；$B(p,q)=\\frac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p+q)}$。",
          "body": [
            "定理 1.8：瑕积分 $\\int_0^1 x^{p-1}(1-x)^{q-1}\\,\\mathrm{d}x$ 收敛 $\\iff p>0,\\ q>0$。注意 $B$ 是大写希腊字母 Beta 而不是大写英文字母 B。证明：写为两项 $\\int_0^{1/2}+\\int_{1/2}^1$。当 $p\\ge1$ 时第一项为正常积分；当 $q\\ge1$ 时第二项为正常积分。当 $p<1$ 时 $x=0$ 为瑕点，当 $x\\to0^+$ 时 $\\frac{x^{p-1}(1-x)^{q-1}}{x^{p-1}}=(1-x)^{q-1}\\to1$，故第一项与 $\\int_0^{1/2}x^{p-1}\\,\\mathrm{d}x$ 同敛散：$0<p<1$ 时收敛，$p\\le0$ 时发散。当 $q<1$ 时 $x=1$ 为瑕点，当 $x\\to1^-$ 时 $\\frac{x^{p-1}(1-x)^{q-1}}{(1-x)^{q-1}}=x^{p-1}\\to1$，故 $0<q<1$ 时第二项收敛，$q\\le0$ 时发散。综合：当且仅当 $p>0$ 且 $q>0$ 时收敛。",
            "命题 1.2（基本性质）：① 对称性 $B(p,q)=B(q,p)$：作变量替换 $x=1-t$ 即可。② 第二种等价表示式：作代换 $x=\\frac{t}{1+t}$（$t=\\frac{x}{1-x}$），当 $x$ 从 0 变到 1 时 $t$ 从 0 变到 $+\\infty$，$\\mathrm{d}x=\\frac{\\mathrm{d}t}{(1+t)^2}$，$x=\\frac{t}{1+t}$，$1-x=\\frac{1}{1+t}$，代入得 $B(p,q)=\\int_0^{+\\infty}\\frac{t^{p-1}}{(1+t)^{p+q}}\\,\\mathrm{d}t$。",
            "③ 与 Γ 函数的关系 $B(p,q)=\\frac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p+q)}$ 的证明：先令 $x=ty$（$t>0$），有 $\\Gamma(\\alpha)=t^{\\alpha}\\int_0^{+\\infty}y^{\\alpha-1}e^{-ty}\\,\\mathrm{d}y$，即 $\\frac{\\Gamma(\\alpha)}{t^{\\alpha}}=\\int_0^{+\\infty}y^{\\alpha-1}e^{-ty}\\,\\mathrm{d}y$。用 $p+q$ 代替 $\\alpha$，用 $1+t$ 代替 $t$，得 $\\frac{\\Gamma(p+q)}{(1+t)^{p+q}}=\\int_0^{+\\infty}y^{p+q-1}e^{-(1+t)y}\\,\\mathrm{d}y$。两边同乘 $t^{p-1}$ 再对 $t$ 从 0 到 $+\\infty$ 积分：$\\Gamma(p+q)\\int_0^{+\\infty}\\frac{t^{p-1}}{(1+t)^{p+q}}\\,\\mathrm{d}t=\\int_0^{+\\infty}t^{p-1}\\,\\mathrm{d}t\\int_0^{+\\infty}y^{p+q-1}e^{-(1+t)y}\\,\\mathrm{d}y$。左端即 $B(p,q)$；右端被积函数符合交换积分次序定理的条件，于是 $\\Gamma(p+q)B(p,q)=\\int_0^{+\\infty}y^{p+q-1}e^{-y}\\,\\mathrm{d}y\\int_0^{+\\infty}t^{p-1}e^{-ty}\\,\\mathrm{d}t=\\int_0^{+\\infty}y^{p+q-1}e^{-y}\\cdot\\frac{\\Gamma(p)}{y^p}\\,\\mathrm{d}y=\\Gamma(p)\\Gamma(q)$。",
            "当 $m,n$ 为自然数时 $B(m,n)=\\frac{(m-1)!(n-1)!}{(m+n-1)!}$；此外 $B\\left(\\frac12,\\frac12\\right)=\\frac{\\Gamma(\\frac12)\\Gamma(\\frac12)}{\\Gamma(1)}=\\pi$。可利用 Γ 函数值的表以及 Γ 与 B 的关系求一些无穷积分与瑕积分的值。"
          ],
          "formulas": [
            "B(p,q):=\\int_0^1 x^{p-1}(1-x)^{q-1}\\,\\mathrm{d}x,\\qquad p>0,\\ q>0",
            "B(p,q)=B(q,p),\\qquad B(p,q)=\\int_0^{+\\infty}\\frac{t^{p-1}}{(1+t)^{p+q}}\\,\\mathrm{d}t",
            "B(p,q)=\\frac{\\Gamma(p)\\,\\Gamma(q)}{\\Gamma(p+q)},\\qquad B(m,n)=\\frac{(m-1)!(n-1)!}{(m+n-1)!},\\qquad B\\left(\\frac{1}{2},\\frac{1}{2}\\right)=\\pi"
          ],
          "exampleIds": [
            "pe-11-3-14",
            "pe-11-3-15"
          ],
          "source": "chap11-3-23.pdf",
          "pages": "第 13–16 页"
        },
        {
          "id": "pc-11-3-17",
          "sectionId": "pk-11-3",
          "kind": "formula",
          "title": "Γ 函数与 B 函数的多种等价表示",
          "brief": "$\\Gamma(\\alpha)=t^{\\alpha}\\int_0^{+\\infty}x^{\\alpha-1}e^{-tx}\\,\\mathrm{d}x$（$t>0$），特别 $\\Gamma(\\alpha)=2\\int_0^{+\\infty}x^{2\\alpha-1}e^{-x^2}\\,\\mathrm{d}x$；$B(p,q)=2\\int_0^{\\pi/2}\\cos^{2p-1}\\theta\\,\\sin^{2q-1}\\theta\\,\\mathrm{d}\\theta$。",
          "body": [
            "$\\Gamma(\\alpha)$ 的其他表示：$\\Gamma(\\alpha)=\\int_0^{+\\infty}x^{\\alpha-1}e^{-x}\\,\\mathrm{d}x\\xlongequal{x=ty}t^{\\alpha}\\int_0^{+\\infty}y^{\\alpha-1}e^{-ty}\\,\\mathrm{d}y=t^{\\alpha}\\int_0^{+\\infty}x^{\\alpha-1}e^{-tx}\\,\\mathrm{d}x$（$\\alpha>0$，$t>0$）。取 $t=1$ 则变成初始形式；取 $t=2$ 则 $\\Gamma(\\alpha)=2^{\\alpha}\\int_0^{+\\infty}x^{\\alpha-1}e^{-2x}\\,\\mathrm{d}x$。另外，$\\Gamma(\\alpha)=\\int_0^{+\\infty}x^{\\alpha-1}e^{-x}\\,\\mathrm{d}x\\xlongequal{x=t^2}\\int_0^{+\\infty}t^{2(\\alpha-1)}e^{-t^2}\\cdot2t\\,\\mathrm{d}t=2\\int_0^{+\\infty}t^{2\\alpha-1}e^{-t^2}\\,\\mathrm{d}t=2\\int_0^{+\\infty}x^{2\\alpha-1}e^{-x^2}\\,\\mathrm{d}x$。",
            "总结（Γ 函数的多种等价表示方法）：1. $\\Gamma(\\alpha)=t^{\\alpha}\\int_0^{+\\infty}x^{\\alpha-1}e^{-tx}\\,\\mathrm{d}x$（$\\alpha>0$，$t>0$）；2. $\\Gamma(\\alpha)=\\int_0^{+\\infty}x^{\\alpha-1}e^{-x}\\,\\mathrm{d}x$（原始形式，$t=1$）；3. $\\Gamma(\\alpha)=2\\int_0^{+\\infty}x^{2\\alpha-1}e^{-x^2}\\,\\mathrm{d}x$。",
            "$B(p,q)$ 还可表示成三角函数的积分：令 $x=\\cos^2\\theta$，则 $1-x=\\sin^2\\theta$，$\\mathrm{d}x=-2\\cos\\theta\\sin\\theta\\,\\mathrm{d}\\theta$，当 $x$ 从 0 变到 1 时 $\\theta$ 从 $\\frac{\\pi}{2}$ 变到 0。代入得 $B(p,q)=2\\int_0^{\\frac{\\pi}{2}}\\cos^{2p-1}\\theta\\,\\sin^{2q-1}\\theta\\,\\mathrm{d}\\theta$。",
            "总结（B 函数的多种等价表示方法）：1. $B(p,q)=\\int_0^1 x^{p-1}(1-x)^{q-1}\\,\\mathrm{d}x$（原始形式）；2. $B(p,q)=2\\int_0^{\\frac{\\pi}{2}}\\cos^{2p-1}\\theta\\,\\sin^{2q-1}\\theta\\,\\mathrm{d}\\theta$。利用这一表达式可求一些三角函数的积分值。"
          ],
          "formulas": [
            "\\Gamma(\\alpha)=t^{\\alpha}\\int_0^{+\\infty}x^{\\alpha-1}e^{-tx}\\,\\mathrm{d}x\\quad(\\alpha>0,\\ t>0),\\qquad \\Gamma(\\alpha)=2^{\\alpha}\\int_0^{+\\infty}x^{\\alpha-1}e^{-2x}\\,\\mathrm{d}x",
            "\\Gamma(\\alpha)=2\\int_0^{+\\infty}x^{2\\alpha-1}e^{-x^2}\\,\\mathrm{d}x\\quad(\\alpha>0)",
            "B(p,q)=2\\int_0^{\\frac{\\pi}{2}}\\cos^{2p-1}\\theta\\,\\sin^{2q-1}\\theta\\,\\mathrm{d}\\theta\\quad(p>0,\\ q>0)"
          ],
          "exampleIds": [
            "pe-11-3-16",
            "pe-11-3-17",
            "pe-11-3-18"
          ],
          "source": "chap11-3-23.pdf",
          "pages": "第 18–19 页"
        }
      ],
      "examples": [
        {
          "id": "pe-11-3-01",
          "sectionId": "pk-11-3",
          "label": "例 1",
          "problem": "考虑 $g(\\alpha)=\\int_0^{+\\infty}\\frac{\\sin\\alpha x}{x}\\,\\mathrm{d}x$，$\\alpha\\in\\mathbb{R}$。求 $g(\\alpha)$，并说明含参变量的无穷积分关于参数的性质可能变差。",
          "solution": [
            "作换元 $t=\\alpha x$，当 $\\alpha>0$ 时 $g(\\alpha)=\\int_0^{+\\infty}\\frac{\\sin t}{t}\\,\\mathrm{d}t=\\frac{\\pi}{2}$；由奇偶性，当 $\\alpha<0$ 时 $g(\\alpha)=-\\frac{\\pi}{2}$；$\\alpha=0$ 时显然 $g(0)=0$。故 $g(\\alpha)=\\begin{cases}\\dfrac{\\pi}{2}, & \\alpha>0,\\\\ 0, & \\alpha=0,\\\\ -\\dfrac{\\pi}{2}, & \\alpha<0.\\end{cases}$",
            "注意：被积函数 $\\frac{\\sin\\alpha x}{x}$ 对 $\\alpha$ 连续，但 $g(\\alpha)$ 在 $\\alpha=0$ 处不连续。这说明含参变量的无穷积分关于参数的性质可能变差。产生上述间断的原因正是下面要定义的“不一致收敛”。"
          ],
          "answer": "$g(\\alpha)=\\frac{\\pi}{2}\\operatorname{sgn}\\alpha$，在 $\\alpha=0$ 处不连续",
          "source": "chap11-3-1.pdf",
          "pages": "第 7 页"
        },
        {
          "id": "pe-11-3-02",
          "sectionId": "pk-11-3",
          "label": "例 2",
          "problem": "（自由讨论）设 $g(y)=\\int_a^{+\\infty}f(x,y)\\,\\mathrm{d}x$ 对每个 $y\\in Y$ 收敛。问：对任意给定的 $\\varepsilon>0$，能否找到与参数 $y$ 无关的 $N$，使当 $A>N$ 时 $\\left|\\int_a^A f(x,y)\\,\\mathrm{d}x-g(y)\\right|<\\varepsilon$ 对一切 $y\\in Y$ 成立？考察 (1) $I(\\alpha)=\\int_0^{+\\infty}e^{-(\\alpha+1)x}\\sin x\\,\\mathrm{d}x$，$\\alpha\\in[0,1]$；(2) $g(t)=\\int_0^{+\\infty}t^2e^{-t^2x}\\,\\mathrm{d}x$，$t\\in(0,1)$。",
          "solution": [
            "(1) 由估计 $\\left|\\int_A^{+\\infty}e^{-(\\alpha+1)x}\\sin x\\,\\mathrm{d}x\\right|\\le\\int_A^{+\\infty}e^{-(\\alpha+1)x}\\,\\mathrm{d}x\\le\\int_A^{+\\infty}e^{-x}\\,\\mathrm{d}x=e^{-A}$，故只要取 $N$ 使 $e^{-N}<\\varepsilon$（$N$ 与 $\\alpha$ 无关）即可。对这个例子，上述问题的答案是肯定的。",
            "(2) 算出 $g(t)=\\left[-e^{-t^2x}\\right]_0^{+\\infty}=1$（$t\\in(0,1)$），但 $\\int_A^{+\\infty}t^2e^{-t^2x}\\,\\mathrm{d}x=e^{-t^2A}$，对任意固定的 $A$，当 $t\\to0^+$ 时 $e^{-t^2A}\\to1$，故不存在与 $t$ 无关的 $N$ 使当 $A>N$ 时对一切 $t\\in(0,1)$ 成立 $e^{-t^2A}<\\varepsilon$。因此该积分在 $(0,1)$ 上不一致收敛（见命题 1.1）。"
          ],
          "answer": "(1) 可以，$N$ 与 $\\alpha$ 无关；(2) 不可以，在 $(0,1)$ 上不一致收敛",
          "source": "chap11-3-1.pdf",
          "pages": "第 7–8 页"
        },
        {
          "id": "pe-11-3-03",
          "sectionId": "pk-11-3",
          "label": "例 3",
          "problem": "证明：当 $p>1$ 时，积分 $g(y)=\\int_1^{+\\infty}\\frac{\\sin xy}{x^p}\\,\\mathrm{d}x$ 在 $(-\\infty,+\\infty)$ 上一致收敛。",
          "solution": [
            "使用 M 判别法（定理 1.2）。$\\frac{\\sin xy}{x^p}$ 关于 $x$ 连续，且 $\\left|\\frac{\\sin xy}{x^p}\\right|\\le\\frac{1}{x^p}$（$\\forall x\\ge1$，$y\\in(-\\infty,+\\infty)$），而 $\\int_1^{+\\infty}\\frac{\\mathrm{d}x}{x^p}$ 当 $p>1$ 时收敛，故 $g(y)$ 在 $(-\\infty,+\\infty)$ 上一致收敛。"
          ],
          "answer": "在 $(-\\infty,+\\infty)$ 上一致收敛",
          "source": "chap11-3-1.pdf",
          "pages": "第 12 页"
        },
        {
          "id": "pe-11-3-04",
          "sectionId": "pk-11-3",
          "label": "例 4",
          "problem": "考虑积分 $J(t)=\\int_0^{+\\infty}\\sqrt{t}\\,e^{-tx^2}\\,\\mathrm{d}x$，$0\\le t<+\\infty$。证明：(1) $J(t)$ 在区间 $[c,d]$ 上一致收敛（$0<c<d$）；(2) $J(t)$ 在区间 $[0,d]$ 上不一致收敛。",
          "solution": [
            "(1) 使用 M 判别法。$\\sqrt{t}e^{-tx^2}$ 关于 $x$ 连续，且 $\\left|\\sqrt{t}e^{-tx^2}\\right|\\le\\sqrt{d}\\,e^{-cx^2}$（$\\forall x\\ge0$，$c\\le t\\le d$）。由 $\\int_0^{+\\infty}e^{-x^2}\\,\\mathrm{d}x=\\frac{\\sqrt\\pi}{2}$，经换元 $x=\\frac{u}{\\sqrt c}$ 得 $\\int_0^{+\\infty}e^{-cx^2}\\,\\mathrm{d}x=\\frac{\\sqrt\\pi}{2\\sqrt c}$ 收敛，故由 M 判别法，$J(t)$ 在 $[c,d]$ 上一致收敛。",
            "(2) 当 $0\\le t\\le d$ 时，算出 $J(t)=\\frac{\\sqrt\\pi}{2}$（常数，与 $t$ 无关）。但对任意固定的 $A$，$\\int_A^{+\\infty}\\sqrt{t}\\,e^{-tx^2}\\,\\mathrm{d}x=\\int_{\\sqrt{t}A}^{+\\infty}e^{-u^2}\\,\\mathrm{d}u\\longrightarrow\\frac{\\sqrt\\pi}{2}\\ne0$（$t\\to0^+$），故由命题 1.2，$J(t)$ 在 $[0,d]$ 上不一致收敛。"
          ],
          "answer": "在 $[c,d]$（$c>0$）上一致收敛；在 $[0,d]$ 上不一致收敛",
          "source": "chap11-3-1.pdf",
          "pages": "第 12–13 页"
        },
        {
          "id": "pe-11-3-05",
          "sectionId": "pk-11-3",
          "label": "例 5",
          "problem": "证明：积分 $\\int_0^{+\\infty}e^{-tx}\\frac{\\sin x}{x}\\,\\mathrm{d}x$（$0\\le t\\le d$）在区间 $[0,d]$ 上一致收敛。",
          "solution": [
            "在 $x=0$ 处被积函数可视为第一类间断点（可去间断点），因为 $\\lim_{x\\to+0}\\frac{e^{-tx}\\sin x}{x}=1$。",
            "使用阿贝尔判别法，令 $f(x,t)=\\frac{\\sin x}{x}$，$g(x,t)=e^{-tx}$。对 $t\\in[0,d]$：$\\int_0^{+\\infty}\\frac{\\sin x}{x}\\,\\mathrm{d}x$ 收敛（与 $t$ 无关，故在 $[0,d]$ 上一致收敛）；$g(x,t)=e^{-tx}$ 关于 $x$ 单调，且 $|e^{-tx}|\\le1$ 一致有界。故由定理 1.4，积分在 $[0,d]$ 上一致收敛。"
          ],
          "answer": "在 $[0,d]$ 上一致收敛",
          "source": "chap11-3-1.pdf",
          "pages": "第 14 页"
        },
        {
          "id": "pe-11-3-06",
          "sectionId": "pk-11-3",
          "label": "例 6",
          "problem": "证明：$I(y)=\\int_0^{+\\infty}\\frac{\\sin xy}{x}\\,\\mathrm{d}x$ (1) 在 $[a,b]$ 上一致收敛（$a>0$）；(2) 在 $(0,+\\infty)$ 上不一致收敛。",
          "solution": [
            "(1) 先看 $x\\to0^+$ 处的瑕点：$\\lim_{x\\to0+0}\\frac{\\sin xy}{x}=y$，故 $x=0$ 是可去间断点，不构成问题。使用狄利克雷判别法，令 $g(x,y)=\\frac1x$，$f(x,y)=\\sin xy$。对 $y\\in[a,b]$：$g(x,y)=\\frac1x$ 关于 $x$ 单调递减，且 $x\\to+\\infty$ 时关于 $y\\in[a,b]$ 一致收敛于 0；部分积分一致有界：$\\left|\\int_0^A\\sin xy\\,\\mathrm{d}x\\right|=\\left|\\frac{1-\\cos Ay}{y}\\right|\\le\\frac2y\\le\\frac2a$。故由定理 1.3，$I(y)$ 在 $[a,b]$ 上一致收敛。",
            "(2) 证明在 $(0,+\\infty)$ 上不一致收敛。用反证法：若一致收敛，则由柯西准则，对 $\\varepsilon>0$，存在 $N$，使当 $A,A+P>N$（$P>0$）时对一切 $y\\in(0,+\\infty)$ 有 $\\left|\\int_A^{A+P}\\frac{\\sin xy}{x}\\,\\mathrm{d}x\\right|<\\varepsilon$。",
            "下面构造反例：作换元 $xy=t$，$\\int_A^{A+P}\\frac{\\sin xy}{x}\\,\\mathrm{d}x=\\int_{Ay}^{(A+P)y}\\frac{\\sin t}{t}\\,\\mathrm{d}t$。令 $A>0$ 任意给定，取 $y=\\frac1A>0$，作换元 $t=xy$，则 $\\mathrm{d}x=\\frac{\\mathrm{d}t}{y}$，$\\int_A^{+\\infty}\\frac{\\sin(xy)}{x}\\,\\mathrm{d}x=\\int_1^{+\\infty}\\frac{\\sin t}{t}\\,\\mathrm{d}t=:S>0$，其中 $S$ 是一个非零常数。因此取 $\\varepsilon_0=\\frac12S>0$，则对于任何 $A>0$，只要选 $y=1/A\\in(0,+\\infty)$，就有 $\\left|\\int_A^{+\\infty}\\frac{\\sin(xy)}{x}\\,\\mathrm{d}x\\right|=S>\\varepsilon_0$（此步即构造出满足命题 1.1 否定式的 $y=y_A$）。故 $\\int_0^{\\infty}\\frac{\\sin(xy)}{x}\\,\\mathrm{d}x$ 在 $(0,\\infty)$ 上不一致收敛。"
          ],
          "answer": "在 $[a,b]$（$a>0$）上一致收敛；在 $(0,+\\infty)$ 上不一致收敛",
          "source": "chap11-3-1.pdf",
          "pages": "第 14–16 页"
        },
        {
          "id": "pe-11-3-07",
          "sectionId": "pk-11-3",
          "label": "例 7",
          "problem": "求积分 $I=\\int_0^{+\\infty}\\frac{e^{-\\alpha x^2}-e^{-\\beta x^2}}{x^2}\\,\\mathrm{d}x$（$0<\\alpha<\\beta$）的值。",
          "solution": [
            "注意被积函数可表为（$x$ 为常数）$\\frac{e^{-\\alpha x^2}-e^{-\\beta x^2}}{x^2}=\\left[\\frac{-e^{-tx^2}}{x^2}\\right]_{t=\\alpha}^{t=\\beta}=\\int_\\alpha^\\beta e^{-x^2t}\\,\\mathrm{d}t$，故有 $I=\\int_0^{+\\infty}\\mathrm{d}x\\int_\\alpha^\\beta e^{-x^2t}\\,\\mathrm{d}t$。",
            "我们希望能够交换积分次序，即希望得到 $I=\\int_\\alpha^\\beta\\mathrm{d}t\\int_0^{+\\infty}e^{-x^2t}\\,\\mathrm{d}x$。这是因为，最右端的无穷积分（见例 4，这个结果必须牢牢记住，拿来直接用）$\\int_0^{+\\infty}e^{-x^2t}\\,\\mathrm{d}x=\\frac{\\sqrt\\pi}{2\\sqrt t}$（$\\forall t>0$）。由此即得 $I=\\int_\\alpha^\\beta\\frac{\\sqrt\\pi}{2\\sqrt t}\\,\\mathrm{d}t=\\sqrt\\pi\\left(\\sqrt\\beta-\\sqrt\\alpha\\right)$。",
            "但是不能盲目交换积分次序——要验证二元连续和一致收敛性。记 $g(t):=\\int_0^{+\\infty}e^{-x^2t}\\,\\mathrm{d}x$，$t\\in[\\alpha,\\beta]$。由 $\\left|e^{-x^2t}\\right|\\le e^{-\\alpha x^2}$（$x\\ge0$），且 $\\int_0^{+\\infty}e^{-\\alpha x^2}\\,\\mathrm{d}x$ 收敛，由 M 判别法知 $\\int_0^{+\\infty}e^{-x^2t}\\,\\mathrm{d}x$ 在 $[\\alpha,\\beta]$ 上一致收敛；又 $e^{-x^2t}$ 在 $[0,+\\infty)\\times[\\alpha,\\beta]$ 上连续，故由定理 1.5 可以交换积分次序，上述计算成立。",
            "注意，以上解题过程是真实的解题思路：先“形式地”算出结果，再回头补验证。"
          ],
          "answer": "$I=\\sqrt{\\pi}\\left(\\sqrt{\\beta}-\\sqrt{\\alpha}\\right)$",
          "source": "chap11-3-1.pdf",
          "pages": "第 16–17 页"
        },
        {
          "id": "pe-11-3-08",
          "sectionId": "pk-11-3",
          "label": "例 8",
          "problem": "（牢记结果即可）证明：$I=\\int_0^{+\\infty}\\frac{\\sin x}{x}\\,\\mathrm{d}x=\\frac{\\pi}{2}$。",
          "solution": [
            "（严格验证较繁琐，这里只给出思路。）构造 $g(t)=\\int_0^{\\infty}e^{-tx}\\frac{\\sin x}{x}\\,\\mathrm{d}x$，$t\\ge0$，则 $g(0)=I$。",
            "对 $t>0$，在积分号下求导：$g'(t)=\\int_0^{\\infty}\\frac{\\partial}{\\partial t}\\left(e^{-tx}\\frac{\\sin x}{x}\\right)\\mathrm{d}x=-\\int_0^{\\infty}e^{-tx}\\sin x\\,\\mathrm{d}x=-\\frac{1}{1+t^2}$，故 $g(t)=-\\arctan t+C$。",
            "又 $t\\to+\\infty$ 时 $g(t)\\to0$（控制收敛），得 $C=\\frac{\\pi}{2}$。于是 $g(0)=\\int_0^{+\\infty}\\frac{\\sin x}{x}\\,\\mathrm{d}x=I=\\frac{\\pi}{2}$。"
          ],
          "answer": "$\\int_0^{+\\infty}\\frac{\\sin x}{x}\\,\\mathrm{d}x=\\dfrac{\\pi}{2}$",
          "source": "chap11-3-1.pdf",
          "pages": "第 18 页"
        },
        {
          "id": "pe-11-3-09",
          "sectionId": "pk-11-3",
          "label": "例 9",
          "problem": "证明 $\\int_0^{+\\infty}\\frac{\\sin\\alpha x}{x}\\,\\mathrm{d}x=\\begin{cases}\\dfrac{\\pi}{2}, & \\alpha>0,\\\\ 0, & \\alpha=0,\\\\ -\\dfrac{\\pi}{2}, & \\alpha<0.\\end{cases}$",
          "solution": [
            "有了 $\\int_0^{+\\infty}\\frac{\\sin x}{x}\\,\\mathrm{d}x=\\frac{\\pi}{2}$（例 8），下面求任意实数 $\\alpha$ 的情形。当 $\\alpha=0$ 时显然为 0。",
            "当 $\\alpha<0$ 时，作换元 $u=\\alpha x$：$\\int_0^{+\\infty}\\frac{\\sin\\alpha x}{x}\\,\\mathrm{d}x=\\int_0^{-\\infty}\\frac{\\sin u}{u}\\,\\mathrm{d}u=-\\int_0^{+\\infty}\\frac{\\sin u}{u}\\,\\mathrm{d}u=-\\frac{\\pi}{2}$。当 $\\alpha>0$ 时同理（或由奇偶性）得 $I=\\frac{\\pi}{2}$。"
          ],
          "answer": "$\\frac{\\pi}{2}\\operatorname{sgn}\\alpha$",
          "source": "chap11-3-1.pdf",
          "pages": "第 19 页"
        },
        {
          "id": "pe-11-3-10",
          "sectionId": "pk-11-3",
          "label": "例 10",
          "problem": "求无穷积分 $I=\\int_0^{+\\infty}\\frac{\\cos ax-\\cos bx}{x^2}\\,\\mathrm{d}x$（$0<a<b$）。",
          "solution": [
            "利用恒等式 $\\frac{\\cos ax-\\cos bx}{x}=\\int_a^b\\sin xy\\,\\mathrm{d}y$，代入原积分得 $I=\\int_0^{+\\infty}\\mathrm{d}x\\int_a^b\\frac{\\sin xy}{x}\\,\\mathrm{d}y$。",
            "被积函数 $f(x,y)=\\frac{\\sin xy}{x}$ 在 $[0,+\\infty)\\times[a,b]$ 上（$x=0$ 处为可去间断点）连续，且由例 6，$\\int_0^{+\\infty}\\frac{\\sin xy}{x}\\,\\mathrm{d}x$ 在 $[a,b]$ 上一致收敛，故由定理 1.5 可交换积分次序：$I=\\int_a^b\\mathrm{d}y\\int_0^{+\\infty}\\frac{\\sin xy}{x}\\,\\mathrm{d}x$。",
            "由上一例题（例 9），内层积分 $\\int_0^{+\\infty}\\frac{\\sin xy}{x}\\,\\mathrm{d}x=\\frac{\\pi}{2}$（$y>0$），故 $I=\\int_a^b\\frac{\\pi}{2}\\,\\mathrm{d}y=\\frac{\\pi}{2}(b-a)$。"
          ],
          "answer": "$I=\\dfrac{\\pi}{2}(b-a)$",
          "source": "chap11-3-1.pdf",
          "pages": "第 19 页"
        },
        {
          "id": "pe-11-3-11",
          "sectionId": "pk-11-3",
          "label": "例 11",
          "problem": "求含参变量的瑕积分 $g(t)=\\int_0^1\\frac{\\arctan(tx)}{x\\sqrt{1-x^2}}\\,\\mathrm{d}x$（$0\\le t\\le1$）的表达式及瑕积分 $I=g(1)=\\int_0^1\\frac{\\arctan x}{x\\sqrt{1-x^2}}\\,\\mathrm{d}x$ 的值。",
          "solution": [
            "第一步，确认瑕点情况。回顾经典极限 $\\lim_{x\\to0}\\frac{\\arctan x}{x}=1$，所以对于任意 $0\\le t\\le1$，在积分下限附近 $\\lim_{x\\to0^+}\\frac{\\arctan(tx)}{x\\sqrt{1-x^2}}=t$，而在积分上限附近 $\\lim_{x\\to1^-}\\frac{\\arctan(tx)}{x\\sqrt{1-x^2}}=+\\infty$。故本例中 $x=0$ 不是瑕点而 $x=1$ 为瑕点（对任意 $0\\le t\\le1$）。",
            "第二步，注意到 $g(1)=I$，先证明 $I$ 收敛。由于 $\\lim_{x\\to1^-}\\frac{\\arctan x}{x\\sqrt{1-x^2}}\\Big/\\frac{1}{\\sqrt{1-x}}=\\lim_{x\\to1^-}\\frac{\\arctan x}{x\\sqrt{1+x}}=\\frac{\\pi}{4\\sqrt2}$，而瑕积分 $\\int_0^1\\frac{\\mathrm{d}x}{\\sqrt{1-x}}$ 收敛，由比较判别法的极限形式知 $I$ 也收敛。",
            "第三步，先求 $g'(t)$，再积分回去得到 $g(t)$，最后代入 $t=1$。验证定理 1.5 的条件：(a) 令 $f(x,t)=\\frac{\\arctan(tx)}{x\\sqrt{1-x^2}}$，显然 $f(x,t)$ 在 $[0,1)\\times[0,1]$ 上连续（补充定义 $f(0,t)=t$），偏导 $\\frac{\\partial f}{\\partial t}=\\frac{1}{(1+t^2x^2)\\sqrt{1-x^2}}$ 亦连续。(b) $|f(x,t)|=\\frac{\\arctan(tx)}{x\\sqrt{1-x^2}}\\le\\frac{1}{\\sqrt{1-x^2}}$，而 $\\int_0^1\\frac{\\mathrm{d}x}{\\sqrt{1-x^2}}$ 收敛，由 M 判别法 $\\int_0^1 f(x,t)\\,\\mathrm{d}x$ 在 $t\\in[0,1]$ 上一致收敛，故点点收敛。(c) $\\left|\\frac{\\partial f}{\\partial t}\\right|=\\frac{1}{(1+t^2x^2)\\sqrt{1-x^2}}\\le\\frac{1}{\\sqrt{1-x^2}}$，而 $\\int_0^1\\frac{\\mathrm{d}x}{\\sqrt{1-x^2}}=\\arcsin1-\\arcsin0=\\arcsin1$ 收敛，由 M 判别法 $\\int_0^1\\frac{\\partial f}{\\partial t}\\,\\mathrm{d}x$ 在 $t\\in[0,1]$ 上也一致收敛。",
            "第四步，定理 1.5 的条件全部满足。计算得到（看下一例题）$g'(t)=\\int_0^1\\frac{\\partial f}{\\partial t}\\,\\mathrm{d}x=\\int_0^1\\frac{\\mathrm{d}x}{(1+t^2x^2)\\sqrt{1-x^2}}=\\frac{\\pi}{2\\sqrt{1+t^2}}$。对上式两端积分得 $g(t)=\\frac{\\pi}{2}\\ln\\left(t+\\sqrt{1+t^2}\\right)+C$（$0\\le t\\le1$）。由 $g(0)=0$ 可定出常数 $C=0$。这样得到 $g(t)=\\frac{\\pi}{2}\\ln\\left(t+\\sqrt{1+t^2}\\right)$，以 $t=1$ 代入即得 $I=g(1)=\\frac{\\pi}{2}\\ln(1+\\sqrt2)$。"
          ],
          "answer": "$g(t)=\\dfrac{\\pi}{2}\\ln\\left(t+\\sqrt{1+t^2}\\right)$；$I=\\dfrac{\\pi}{2}\\ln(1+\\sqrt{2})$",
          "source": "chap11-3-23.pdf",
          "pages": "第 6–8 页"
        },
        {
          "id": "pe-11-3-12",
          "sectionId": "pk-11-3",
          "label": "例 12",
          "problem": "（补充内容：上一题的定积分计算）计算含参数定积分 $I(t)=\\int_0^1\\frac{1}{(1+t^2x^2)\\sqrt{1-x^2}}\\,\\mathrm{d}x$，$0\\le t\\le1$。",
          "solution": [
            "1. 三角变换 $x=\\sin\\theta$，$\\theta\\in\\left[0,\\frac{\\pi}{2}\\right]$，则 $\\mathrm{d}x=\\cos\\theta\\,\\mathrm{d}\\theta$，$\\sqrt{1-x^2}=\\cos\\theta$，且 $\\frac{\\mathrm{d}x}{\\sqrt{1-x^2}}=\\mathrm{d}\\theta$。积分变为 $I(t)=\\int_0^{\\pi/2}\\frac{\\mathrm{d}\\theta}{1+t^2\\sin^2\\theta}$。",
            "2. 再做三角变换 $u=\\tan\\theta$，$\\theta\\in\\left[0,\\frac{\\pi}{2}\\right)\\Rightarrow u\\in[0,+\\infty)$，有 $\\sin^2\\theta=\\frac{u^2}{1+u^2}$，$\\mathrm{d}\\theta=\\frac{\\mathrm{d}u}{1+u^2}$。因此 $1+t^2\\sin^2\\theta=\\frac{1+(1+t^2)u^2}{1+u^2}$，并且 $\\frac{\\mathrm{d}\\theta}{1+t^2\\sin^2\\theta}=\\frac{\\mathrm{d}u}{u^2(1+t^2)+1}$。",
            "所以 $I(t)=\\int_0^{+\\infty}\\frac{\\mathrm{d}u}{u^2(1+t^2)+1}=\\frac{1}{1+t^2}\\int_0^{+\\infty}\\frac{\\mathrm{d}u}{u^2+\\frac{1}{1+t^2}}$。这正是 $\\int_0^{+\\infty}\\frac{\\mathrm{d}u}{u^2+a^2}=\\frac{1}{a}\\arctan\\frac{u}{a}\\Big|_0^{+\\infty}=\\frac{\\pi}{2a}$，其中 $a^2=\\frac{1}{1+t^2}$，于是 $\\int_0^{+\\infty}\\frac{\\mathrm{d}u}{u^2+\\frac{1}{1+t^2}}=\\frac{\\pi}{2}\\cdot\\frac{1}{\\sqrt{\\frac{1}{1+t^2}}}=\\frac{\\pi}{2}\\sqrt{1+t^2}$。",
            "最终结果 $I(t)=\\frac{\\pi}{2\\sqrt{1+t^2}}$。"
          ],
          "answer": "$I(t)=\\dfrac{\\pi}{2\\sqrt{1+t^2}}$",
          "source": "chap11-3-23.pdf",
          "pages": "第 8–9 页"
        },
        {
          "id": "pe-11-3-13",
          "sectionId": "pk-11-3",
          "label": "例 13",
          "problem": "证明积分 $I(t)=\\int_1^{+\\infty}x^t e^{-x}\\,\\mathrm{d}x$ 对任意实数 $t$ 都收敛。",
          "solution": [
            "（使用无穷积分的比较判别法的极限形式来证明。）对任意实数 $t$，被积函数 $x^t e^{-x}$ 在 $[1,+\\infty)$ 上均非负。选取参考正项积分 $J=\\int_1^{+\\infty}e^{-x/2}\\,\\mathrm{d}x$，显然 $J=\\left[-2e^{-x/2}\\right]_1^{+\\infty}=2e^{-1/2}<\\infty$，因此 $J$ 收敛。",
            "考查两被积函数之比的极限：对于任意实数 $t$ 都有 $\\lim_{x\\to+\\infty}\\frac{x^t e^{-x}}{e^{-x/2}}=\\lim_{x\\to+\\infty}x^t e^{-x/2}=0$（可根据 $t$ 的取值分段分析）。既然 $\\int_1^{+\\infty}e^{-x/2}\\,\\mathrm{d}x$ 收敛，故原积分 $I(t)$ 也必收敛。"
          ],
          "answer": "对任意实数 $t$ 都收敛",
          "source": "chap11-3-23.pdf",
          "pages": "第 11 页"
        },
        {
          "id": "pe-11-3-14",
          "sectionId": "pk-11-3",
          "label": "例 14",
          "problem": "求 $\\int_0^{+\\infty}\\frac{\\sqrt[4]{x}}{(1+x)^2}\\,\\mathrm{d}x$。",
          "solution": [
            "收敛性：当 $x\\to+\\infty$ 时，被积函数与 $x^{-7/4}$ 同阶，因而无穷积分收敛（这就是比较判别法的极限形式：对于多项式之商的无穷积分只需要关心分子和分母中最高阶项）。即考虑 $\\lim_{x\\to+\\infty}\\frac{x^{1/4}/(1+x)^2}{x^{-7/4}}=\\lim_{x\\to+\\infty}\\frac{x^{1/4}x^{7/4}}{(1+x)^2}=1$，于是当 $x\\to+\\infty$ 时 $\\frac{x^{1/4}}{(1+x)^2}\\sim x^{-7/4}$，而 $\\int_1^{+\\infty}x^{-7/4}\\,\\mathrm{d}x$ 为 $p$-积分，$7/4>1$ 收敛，故原积分收敛。（以上收敛性分析不是必须的，毕竟题目是让我们求积分的值。）",
            "做代换。令 $y=\\frac{1}{1+x}$，则 $x=\\frac{1}{y}-1$，$\\mathrm{d}x=-\\frac{1}{y^2}\\,\\mathrm{d}y$。当 $x:0\\to+\\infty$ 时，$y:1\\to0$。因此 $\\int_0^{+\\infty}\\frac{x^{1/4}}{(1+x)^2}\\,\\mathrm{d}x=\\int_1^0\\frac{(\\frac{1}{y}-1)^{1/4}}{y^{-2}}\\left(-\\frac{1}{y^2}\\right)\\mathrm{d}y$。",
            "注意到 $\\frac{1}{y}-1=\\frac{1-y}{y}$，故积分化为 $\\int_0^{+\\infty}\\frac{x^{1/4}}{(1+x)^2}\\,\\mathrm{d}x=\\int_0^1 y^{-1/4}(1-y)^{1/4}\\,\\mathrm{d}y=B\\left(\\frac34,\\frac54\\right)$。",
            "利用 $B$ 函数与 $\\Gamma$ 函数的关系得 $I=B\\left(\\frac34,\\frac54\\right)=\\frac{\\Gamma\\left(\\frac34\\right)\\Gamma\\left(\\frac54\\right)}{\\Gamma(2)}\\approx1.1107$。（考试中只需要写出 $\\Gamma$ 函数表达的结果即可。）"
          ],
          "answer": "$B\\left(\\dfrac{3}{4},\\dfrac{5}{4}\\right)=\\Gamma\\left(\\dfrac{3}{4}\\right)\\Gamma\\left(\\dfrac{5}{4}\\right)\\approx1.1107$",
          "source": "chap11-3-23.pdf",
          "pages": "第 16 页"
        },
        {
          "id": "pe-11-3-15",
          "sectionId": "pk-11-3",
          "label": "例 15",
          "problem": "求 $\\int_0^1\\frac{x^2}{\\sqrt{1-x^4}}\\,\\mathrm{d}x$。",
          "solution": [
            "收敛性：注意到 $x=1$ 是瑕点。当 $x\\to1^-$ 时被积函数与 $\\frac{1}{2\\sqrt{1-x}}$ 同阶，所以收敛（比较判别法的极限形式）。即考虑 $\\lim_{x\\to1^-}\\frac{x^2/\\sqrt{1-x^4}}{1/\\sqrt{1-x}}=\\lim_{x\\to1^-}\\frac{x^2\\sqrt{1-x}}{\\sqrt{1-x^4}}=\\frac12$，于是写作 $\\frac{x^2}{\\sqrt{1-x^4}}\\sim\\frac{1}{2\\sqrt{1-x}}$（$x\\to1^-$）。由于 $\\int_0^1\\frac{\\mathrm{d}x}{\\sqrt{1-x}}$ 收敛，按极限比较判别法，原积分也收敛。",
            "做代换。令 $t=x^4$，则 $x=t^{1/4}$，$\\mathrm{d}x=\\frac14t^{-3/4}\\,\\mathrm{d}t$。当 $x:0\\to1$ 时 $t:0\\to1$。于是 $\\int_0^1\\frac{x^2}{\\sqrt{1-x^4}}\\,\\mathrm{d}x=\\int_0^1\\frac{t^{1/2}}{\\sqrt{1-t}}\\cdot\\frac14t^{-3/4}\\,\\mathrm{d}t=\\frac14\\int_0^1 t^{-1/4}(1-t)^{-1/2}\\,\\mathrm{d}t=\\frac14B\\left(\\frac34,\\frac12\\right)$。",
            "利用 $B$ 函数与 $\\Gamma$ 函数的关系得 $\\int_0^1\\frac{x^2}{\\sqrt{1-x^4}}\\,\\mathrm{d}x=\\frac14\\cdot\\frac{\\Gamma\\left(\\frac34\\right)\\Gamma\\left(\\frac12\\right)}{\\Gamma\\left(\\frac54\\right)}=\\frac{\\sqrt\\pi}{4}\\cdot\\frac{\\Gamma\\left(\\frac34\\right)}{\\Gamma\\left(\\frac54\\right)}$。"
          ],
          "answer": "$\\dfrac{\\sqrt{\\pi}}{4}\\cdot\\dfrac{\\Gamma\\left(\\frac{3}{4}\\right)}{\\Gamma\\left(\\frac{5}{4}\\right)}$",
          "source": "chap11-3-23.pdf",
          "pages": "第 16–17 页"
        },
        {
          "id": "pe-11-3-16",
          "sectionId": "pk-11-3",
          "label": "例 16",
          "problem": "求 $\\int_0^{+\\infty}t^{\\frac12}e^{-\\alpha t}\\,\\mathrm{d}t$（$\\alpha>0$）。",
          "solution": [
            "（这个积分很像伽马函数，所以使用恰当的换元是关键。）令 $x=\\alpha t$（$\\alpha>0$），则 $t=\\frac{x}{\\alpha}$，$\\mathrm{d}t=\\frac{1}{\\alpha}\\,\\mathrm{d}x$。当 $t$ 从 0 变到 $+\\infty$，$x$ 也从 0 变到 $+\\infty$。于是 $t^{\\frac12}=\\left(\\frac{x}{\\alpha}\\right)^{\\frac12}=\\alpha^{-1/2}x^{1/2}$。",
            "代入得 $I=\\int_0^{+\\infty}t^{\\frac12}e^{-\\alpha t}\\,\\mathrm{d}t=\\int_0^{+\\infty}\\alpha^{-1/2}x^{1/2}e^{-x}\\cdot\\frac{1}{\\alpha}\\,\\mathrm{d}x=\\frac{1}{\\alpha^{3/2}}\\int_0^{+\\infty}x^{\\frac12}e^{-x}\\,\\mathrm{d}x$。",
            "最后的无穷积分恰好就是 $\\Gamma\\left(\\frac32\\right)$。于是 $I=\\frac{1}{\\alpha\\sqrt\\alpha}\\Gamma\\left(\\frac32\\right)=\\frac{1}{\\alpha\\sqrt\\alpha}\\cdot\\frac12\\Gamma\\left(\\frac12\\right)=\\frac{\\sqrt\\pi}{2\\alpha\\sqrt\\alpha}$。"
          ],
          "answer": "$\\dfrac{\\sqrt{\\pi}}{2\\alpha\\sqrt{\\alpha}}$",
          "source": "chap11-3-23.pdf",
          "pages": "第 17–18 页"
        },
        {
          "id": "pe-11-3-17",
          "sectionId": "pk-11-3",
          "label": "例 17",
          "problem": "求 $I_n=\\int_0^{+\\infty}x^{2n}e^{-x^2}\\,\\mathrm{d}x$（$n=1,2,\\cdots$）。",
          "solution": [
            "根据 $\\Gamma(\\alpha)$ 的等价表达式 $\\Gamma(\\alpha)=2\\int_0^{+\\infty}t^{2\\alpha-1}e^{-t^2}\\,\\mathrm{d}t$，有 $I_n=\\frac12\\cdot2\\int_0^{+\\infty}x^{2\\cdot\\frac{2n+1}{2}-1}e^{-x^2}\\,\\mathrm{d}x=\\frac12\\Gamma\\left(\\frac{2n+1}{2}\\right)$。",
            "再由 $\\Gamma$ 函数的递推公式，$I_n=\\frac12\\Gamma\\left(\\frac{2n+1}{2}\\right)=\\frac12\\cdot\\frac{2n-1}{2}\\Gamma\\left(\\frac{2n-1}{2}\\right)=\\cdots=\\frac{(2n-1)!!}{2^{n+1}}\\sqrt\\pi$。"
          ],
          "answer": "$I_n=\\dfrac{(2n-1)!!}{2^{n+1}}\\sqrt{\\pi}$",
          "source": "chap11-3-23.pdf",
          "pages": "第 18–19 页"
        },
        {
          "id": "pe-11-3-18",
          "sectionId": "pk-11-3",
          "label": "例 18",
          "problem": "求 $I=\\int_0^{\\pi/2}\\sin^6x\\cos^5x\\,\\mathrm{d}x$。",
          "solution": [
            "利用 $B(p,q)=2\\int_0^{\\pi/2}\\cos^{2p-1}\\theta\\,\\sin^{2q-1}\\theta\\,\\mathrm{d}\\theta$，有 $I=\\int_0^{\\pi/2}\\sin^6x\\cos^5x\\,\\mathrm{d}x=\\frac12B\\left(\\frac72,3\\right)$。",
            "= $\\frac12\\cdot\\frac{\\Gamma\\left(\\frac72\\right)\\Gamma(3)}{\\Gamma\\left(\\frac72+3\\right)}=\\frac{8}{693}$。"
          ],
          "answer": "$\\dfrac{8}{693}$",
          "source": "chap11-3-23.pdf",
          "pages": "第 19 页"
        }
      ]
    }
  ]
}
