import type { CourseChapter } from '../types'

export const ch10: CourseChapter = {
  "id": "pk-ch10",
  "number": 10,
  "title": "无穷级数",
  "subtitle": "从数项级数的概念、性质与敛散性判别出发，依次讨论正项级数的比较、比值、根值与积分判别法，任意项级数的交错级数、绝对收敛与条件收敛、狄利克雷与阿贝尔判别法，再到函数项级数、幂级数的收敛半径与运算性质，以及把函数展开成幂级数",
  "sections": [
    {
      "id": "pk-10-1",
      "chapterId": "pk-ch10",
      "number": "10.1",
      "title": "柯西收敛原理与数项级数的概念",
      "intro": "本节先讲述柯西收敛原理（数列与函数极限两个版本），它能在不知道极限值的条件下判断极限是否存在；然后用部分和序列定义数项级数的收敛、发散与和，讨论等比级数、无穷位小数等基本例子；接着给出级数收敛的必要条件（通项趋于零）与柯西收敛条件，并据此证明调和级数发散、$\\sum\\frac{1}{n^2}$ 收敛；最后建立收敛级数的四条性质（加减与数乘、有限项不影响敛散性、加括号的结合律），并介绍裂项相消法求部分和与级数的和。",
      "sources": [
        "chap10-1.pdf"
      ],
      "cards": [
        {
          "id": "pc-10-1-01",
          "sectionId": "pk-10-1",
          "kind": "theorem",
          "title": "定理 1.1 与定理 1.2：柯西收敛原理",
          "brief": "数列 $\\{a_n\\}$ 有极限的充要条件是：$\\forall\\varepsilon>0$，$\\exists N$，当 $n,m\\ge N$ 时 $|a_n-a_m|<\\varepsilon$（即为柯西序列）；函数极限有完全类似的版本。",
          "body": [
            "按极限定义，只能判定数列是否以某个给定的常数 $A$ 为极限；若问“数列是否有极限”，不能对一切实数 $A$ 逐个尝试。此前我们只知道“单调有界数列必有极限”（实数完备性公理）。柯西收敛原理给出了数列有极限的充要条件。",
            "定理 1.1（柯西收敛原理）：设 $\\{a_n\\}$ 是一个数列，则 $\\{a_n\\}$ 有极限的充要条件是：对任意给定的 $\\varepsilon>0$，都存在 $N$，使得只要 $n\\ge N$，$m\\ge N$，就有 $|a_n-a_m|<\\varepsilon$。",
            "必要性的证明：设 $a_n\\to A$。对任给 $\\varepsilon>0$，存在 $N$ 使 $n\\ge N$ 时 $|a_n-A|<\\varepsilon/2$，于是当 $m,n\\ge N$ 时 $|a_m-a_n|=|(a_m-A)-(a_n-A)|\\le|a_m-A|+|a_n-A|<\\varepsilon$。充分性的证明要用到实数完备性，此处从略。",
            "满足定理 1.1 条件的数列称为柯西序列，定理可表述为：数列有极限的充要条件是它是柯西序列。其重要意义在于：无须知道极限是什么，只依据数列本身的性态就能判断它是否有极限。",
            "定理 1.2（柯西收敛原理，函数极限）：设 $f(x)$ 在 $a$ 的某去心邻域内有定义，则 $f(x)$ 当 $x\\to a$ 时有极限的充要条件是：对任给 $\\varepsilon>0$，存在 $\\delta>0$，使得只要 $0<|x_1-a|<\\delta$ 且 $0<|x_2-a|<\\delta$，就有 $|f(x_1)-f(x_2)|<\\varepsilon$。必要性同样由三角不等式得到，充分性从略。"
          ],
          "formulas": [
            "\\{a_n\\}\\ \\text{有极限}\\iff\\forall\\varepsilon>0,\\ \\exists N,\\ \\forall n,m\\ge N:\\ |a_n-a_m|<\\varepsilon",
            "\\lim_{x\\to a}f(x)\\ \\text{存在}\\iff\\forall\\varepsilon>0,\\ \\exists\\delta>0:\\ 0<|x_1-a|,|x_2-a|<\\delta\\Rightarrow|f(x_1)-f(x_2)|<\\varepsilon"
          ],
          "source": "chap10-1.pdf",
          "pages": "第 3–4 页"
        },
        {
          "id": "pc-10-1-02",
          "sectionId": "pk-10-1",
          "kind": "definition",
          "title": "数项级数的概念与计数位的等价变换",
          "brief": "把数列 $\\{a_k\\}$ 的项形式地加起来所得的式子 $a_1+a_2+\\cdots=\\sum_{k=1}^{\\infty}a_k$ 称为无穷级数，$a_k$ 为通项；求和下标可作等价平移，只需保持首项一致。",
          "body": [
            "形如 $a_1+a_2+\\cdots+a_k+\\cdots=\\sum_{k=1}^{\\infty}a_k$ 的式子称为无穷级数，简称级数。这里暂不考虑和式的意义，一般项 $a_k$ 称作级数的通项。简言之，一个级数就是无穷多个数的和式。",
            "级数的下标从 0、1 或任意整数开始，本质上是无关紧要的，总能等价地转换成从 0 或 1 开始计数。例如 $\\sum_{k=1}^{\\infty}q^{k-1}=1+q+q^2+\\cdots=\\sum_{k=0}^{\\infty}q^k$。",
            "一般地，对 $\\sum_{k=k_0}^{\\infty}a_k$，令 $j=k+c$（$c$ 为常数，可正可负），则级数化为 $\\sum_{j=k_0+c}^{\\infty}a_{j-c}$，习惯上仍把新下标写作 $k$。这种变换不改变级数的和，只改变计数方式，可使形式更简单或与其他表达式统一下标。实际使用中只需保持首项一致。",
            "特别地，$\\sum_{k=0}^{\\infty}a_k=\\sum_{k=1}^{\\infty}a_{k-1}=\\sum_{k=2}^{\\infty}a_{k-2}=\\cdots$，也可向负方向平移：$\\sum_{k=0}^{\\infty}a_k=\\sum_{k=-1}^{\\infty}a_{k+1}=\\sum_{k=-2}^{\\infty}a_{k+2}=\\cdots$。"
          ],
          "formulas": [
            "\\sum_{k=k_0}^{\\infty}a_k=\\sum_{k=k_0+c}^{\\infty}a_{k-c}",
            "\\sum_{k=2}^{\\infty}\\frac{1}{(k-1)!}=\\sum_{k=1}^{\\infty}\\frac{1}{k!}=\\sum_{k=0}^{\\infty}\\frac{1}{(k+1)!}"
          ],
          "exampleIds": [
            "pe-10-1-01"
          ],
          "source": "chap10-1.pdf",
          "pages": "第 4–5 页"
        },
        {
          "id": "pc-10-1-03",
          "sectionId": "pk-10-1",
          "kind": "definition",
          "title": "定义 1.1：级数的收敛与发散、部分和与和",
          "brief": "前 $n$ 项之和 $S_n=\\sum_{k=1}^{n}a_k$ 称为部分和；若 $S_n\\to S$，则级数收敛且和为 $S$；若 $\\{S_n\\}$ 无极限，则级数发散，发散级数无值可言。",
          "body": [
            "对给定的级数 $\\sum_{k=1}^{\\infty}a_k$，把前 $n$ 项之和 $S_n=\\sum_{k=1}^{n}a_k$ 称为级数的部分和。当 $n\\to\\infty$ 时，若部分和序列 $\\{S_n\\}$ 有极限 $S$，则称级数收敛，且称 $S$ 为级数的和（或值），记作 $S=\\sum_{k=1}^{\\infty}a_k$。",
            "若部分和序列 $\\{S_n\\}$ 没有极限，则称级数发散。发散级数无值可言，只有收敛级数才把部分和的极限视作级数的值。",
            "部分和序列由级数唯一决定；反过来，若已知序列 $\\{S_n\\}$，令 $a_n:=S_n-S_{n-1}$（约定 $S_0=0$），就得到以 $\\{S_n\\}$ 为部分和序列的级数 $\\sum_{k=1}^{\\infty}a_k$。这一联系是级数理论的出发点。"
          ],
          "formulas": [
            "S_n=\\sum_{k=1}^{n}a_k,\\qquad \\sum_{k=1}^{\\infty}a_k\\ \\text{收敛}\\iff\\lim_{n\\to\\infty}S_n=S\\ \\text{存在}",
            "a_n=S_n-S_{n-1}\\quad(S_0=0)"
          ],
          "exampleIds": [
            "pe-10-1-02",
            "pe-10-1-03",
            "pe-10-1-04"
          ],
          "source": "chap10-1.pdf",
          "pages": "第 6, 8 页"
        },
        {
          "id": "pc-10-1-04",
          "sectionId": "pk-10-1",
          "kind": "formula",
          "title": "例 1.5：常用极限列表",
          "brief": "讲义整理的十个常用数列极限，是本章大量内容的基础，建议牢记于心；数列极限与函数极限只是离散与连续版本之别。",
          "body": [
            "以下极限公式从数列极限部分的例题中整理而来，是本章很多内容的基础，建议读者牢记于心，并自行补充整理更多极限结果。",
            "数列极限和函数极限没有太多不同，一个是离散版本，一个是连续版本而已。"
          ],
          "formulas": [
            "\\lim_{n\\to\\infty}\\frac{1}{n}=0,\\qquad \\lim_{n\\to\\infty}\\frac{1}{n^\\alpha}=0\\ (\\alpha>0)",
            "\\lim_{n\\to\\infty}\\sqrt[n]{a}=1\\ (a>1),\\qquad \\lim_{n\\to\\infty}q^n=0\\ (|q|<1)",
            "\\lim_{n\\to\\infty}\\frac{a^n}{n!}=0,\\qquad \\lim_{n\\to\\infty}\\frac{n}{a^n}=0\\ (a>1)",
            "\\lim_{n\\to\\infty}\\frac{n^k}{a^n}=0\\ (a>1,\\ k\\in\\mathbb{N}^*)",
            "\\lim_{n\\to\\infty}\\left(1+\\frac{1}{n}\\right)^n=e,\\qquad \\lim_{n\\to\\infty}\\left(1-\\frac{1}{n}\\right)^n=\\frac{1}{e}",
            "\\lim_{n\\to\\infty}\\frac{\\ln n}{n}=0"
          ],
          "source": "chap10-1.pdf",
          "pages": "第 7–8 页"
        },
        {
          "id": "pc-10-1-05",
          "sectionId": "pk-10-1",
          "kind": "theorem",
          "title": "定理 1.3：级数收敛的必要条件——通项趋于零",
          "brief": "若 $\\sum a_k$ 收敛，则 $a_k\\to0$。考察级数时先看通项是否趋于零：不趋于零立即断言发散；但通项趋于零不能断言收敛。",
          "body": [
            "定理 1.3：设 $\\sum_{k=1}^{\\infty}a_k$ 为给定的无穷级数，则该级数收敛的必要条件是通项趋于零，即 $a_k\\to0$（$k\\to\\infty$）。",
            "证明：设部分和 $S_n\\to S$，则也有 $S_{n-1}\\to S$，从而 $a_n=S_n-S_{n-1}\\to0$（$n\\to\\infty$）。",
            "因此考察级数的收敛性时，首先要考察通项是否趋于零：若通项不趋于零，立即断言级数发散；但通项趋于零只是必要条件而非充分条件，不能据此断言级数收敛（如 $\\sum\\ln\\left(1+\\frac1n\\right)$ 与调和级数）。"
          ],
          "formulas": [
            "\\sum_{k=1}^{\\infty}a_k\\ \\text{收敛}\\ \\Rightarrow\\ \\lim_{k\\to\\infty}a_k=0",
            "\\lim_{n\\to\\infty}a_n\\ne0\\ \\Rightarrow\\ \\sum_{n=1}^{\\infty}a_n\\ \\text{发散}"
          ],
          "exampleIds": [
            "pe-10-1-05"
          ],
          "source": "chap10-1.pdf",
          "pages": "第 8 页"
        },
        {
          "id": "pc-10-1-06",
          "sectionId": "pk-10-1",
          "kind": "theorem",
          "title": "定理 1.4：级数的柯西收敛条件",
          "brief": "级数 $\\sum a_k$ 收敛的充要条件：$\\forall\\varepsilon>0$，$\\exists N$，当 $n\\ge N$ 时对一切 $p\\ge1$ 有 $\\left|\\sum_{k=n+1}^{n+p}a_k\\right|<\\varepsilon$，即充分靠后的任意一段之和可任意小。",
          "body": [
            "级数的收敛性由部分和序列的收敛性定义，故柯西收敛原理为级数收敛提供了充要条件：对任给 $\\varepsilon>0$，存在正整数 $N$，使对所有 $n\\ge N$ 和任意 $p\\ge1$，都有 $\\left|\\sum_{k=n+1}^{n+p}a_k\\right|<\\varepsilon$。",
            "粗略地说：在级数中任意取出一段和 $a_{n+1}+\\cdots+a_{n+p}$，无论项数 $p$ 有多大，只要 $n$ 充分大，这段和的绝对值就足够小。注意必须对所有 $p\\ge1$ 成立，只对固定的 $p$ 成立是远远不够的，不能推出收敛。",
            "否定形式：级数不收敛的充要条件是存在某个 $\\varepsilon>0$，使对任意正整数 $N$，总能找到 $n\\ge N$ 与某个正整数 $p$，使 $\\left|\\sum_{k=n+1}^{n+p}a_k\\right|\\ge\\varepsilon$。",
            "证明：级数收敛即 $\\{S_n\\}$ 有极限，由柯西收敛原理，其充要条件为 $\\forall\\varepsilon>0$，$\\exists N$，当 $n,m\\ge N$ 时 $|S_m-S_n|<\\varepsilon$，等价地写成 $|S_{n+p}-S_n|<\\varepsilon$（$n\\ge N$，$p\\ge1$），而 $S_{n+p}-S_n=\\sum_{k=n+1}^{n+p}a_k$，即得。",
            "直观解释：调和级数与 $\\sum\\frac{1}{n^2}$ 的通项都趋于零，但前者趋于零的速度较慢，部分和不收敛；后者趋于零的速度较快，保证了部分和收敛。一般地，只有通项趋于零的速度达到一定程度，才能保证级数收敛。",
            "注释 1.1（史话）：无穷级数在 17、18 世纪被广泛用于表示函数与求解微分方程，但理论基础当时并不牢固。1821 年柯西出版《分析教程》，为微积分建立了严格基础，澄清了无穷小与收敛等概念。据说拉普拉斯听说后急忙重新核对《天体力学》中的级数，确认它们都收敛才放下心来。"
          ],
          "formulas": [
            "\\forall\\varepsilon>0,\\ \\exists N\\in\\mathbb{N}^+:\\ \\forall n\\ge N,\\ \\forall p\\ge1,\\ \\left|\\sum_{k=n+1}^{n+p}a_k\\right|<\\varepsilon",
            "\\text{发散}\\iff\\exists\\varepsilon>0,\\ \\forall N,\\ \\exists n\\ge N,\\ \\exists p\\ge1:\\ \\left|\\sum_{k=n+1}^{n+p}a_k\\right|\\ge\\varepsilon"
          ],
          "exampleIds": [
            "pe-10-1-06"
          ],
          "source": "chap10-1.pdf",
          "pages": "第 9–11, 16 页"
        },
        {
          "id": "pc-10-1-07",
          "sectionId": "pk-10-1",
          "kind": "theorem",
          "title": "性质 1 与性质 2：收敛级数的加减与数乘",
          "brief": "两级数分别收敛于 $S_1,S_2$，则 $\\sum(a_k\\pm b_k)$ 收敛于 $S_1\\pm S_2$；$\\sum a_k$ 收敛于 $S$，则 $\\sum ca_k$ 收敛于 $cS$。收敛级数的全体构成线性空间。",
          "body": [
            "性质 1：若 $\\sum_{k=1}^{\\infty}a_k$ 与 $\\sum_{k=1}^{\\infty}b_k$ 都收敛，分别收敛于 $S_1$ 与 $S_2$，则级数 $\\sum_{k=1}^{\\infty}(a_k\\pm b_k)$ 也收敛，并收敛于 $S_1\\pm S_2$。",
            "性质 2：若 $\\sum_{k=1}^{\\infty}a_k$ 收敛于 $S$，则对任意常数 $c$，级数 $\\sum_{k=1}^{\\infty}ca_k$ 也收敛，并收敛于 $cS$。",
            "证明：记 $s_n=\\sum_{k=1}^{n}a_k$，$t_n=\\sum_{k=1}^{n}b_k$。级数 $\\sum(a_k\\pm b_k)$ 的部分和 $u_n=s_n\\pm t_n$，由数列极限运算定理 $u_n\\to S_1\\pm S_2$；级数 $\\sum ca_k$ 的部分和 $v_n=cs_n\\to cS$。",
            "以上内容表明收敛级数的集合构成一个线性空间：在自然的加法 $\\{a_k\\}+\\{b_k\\}=\\{a_k+b_k\\}$ 与数乘 $c\\cdot\\{a_k\\}=\\{ca_k\\}$ 下封闭，且满足向量空间的所有公理。"
          ],
          "formulas": [
            "\\sum_{k=1}^{\\infty}(a_k\\pm b_k)=\\sum_{k=1}^{\\infty}a_k\\pm\\sum_{k=1}^{\\infty}b_k=S_1\\pm S_2",
            "\\sum_{k=1}^{\\infty}ca_k=c\\sum_{k=1}^{\\infty}a_k=cS"
          ],
          "exampleIds": [
            "pe-10-1-07"
          ],
          "source": "chap10-1.pdf",
          "pages": "第 11–12 页"
        },
        {
          "id": "pc-10-1-08",
          "sectionId": "pk-10-1",
          "kind": "theorem",
          "title": "性质 3：有限项不影响级数的敛散性",
          "brief": "若存在 $N$ 使 $k\\ge N$ 时 $a_k=b_k$，则两级数同时收敛或同时发散；在级数前面添加或删除有限项不改变敛散性，但收敛时和可能改变。",
          "body": [
            "性质 3：设有两级数 $\\sum_{k=1}^{\\infty}a_k$ 与 $\\sum_{k=1}^{\\infty}b_k$，若存在 $N$ 使 $k\\ge N$ 时 $a_k=b_k$，则这两个级数同时收敛或同时发散（但收敛时和通常不同）。",
            "证明：设 $k\\ge N_0$ 时 $a_k=b_k$，则当 $n$ 足够大（$n\\ge N_0$）时，对任意 $p\\ge1$，两者的尾部和相等：$\\sum_{k=n+1}^{n+p}a_k=\\sum_{k=n+1}^{n+p}b_k$。若 $\\sum a_k$ 收敛，由柯西收敛条件，对任给 $\\varepsilon>0$ 存在 $N_1$ 使 $n\\ge N_1$ 时尾部和绝对值小于 $\\varepsilon$；取 $N_2=\\max\\{N_0,N_1\\}$ 即知 $\\sum b_k$ 也满足柯西条件而收敛。由充要性取逆否命题，发散也同步。",
            "这条性质说明级数的收敛性与前面有限项的值无关：在级数前面添加有限项或删除有限项，所成新级数与原级数同时收敛或发散；但由于有限项的贡献，收敛时其和不一定相同。"
          ],
          "formulas": [
            "a_k=b_k\\ (k\\ge N)\\ \\Rightarrow\\ \\sum a_k\\ \\text{与}\\ \\sum b_k\\ \\text{同敛散}"
          ],
          "source": "chap10-1.pdf",
          "pages": "第 12–13 页"
        },
        {
          "id": "pc-10-1-09",
          "sectionId": "pk-10-1",
          "kind": "theorem",
          "title": "性质 4：无穷和的结合律（加括号）",
          "brief": "收敛级数的项任意加括号后所成新级数仍收敛到原来的和；反之，加括号后收敛的级数本身未必收敛，如 $\\sum(-1)^n$。",
          "body": [
            "性质 4：将收敛级数的项以任意方式加括号后，所成的新级数仍然收敛到原级数的和。此性质称为无穷和的结合律。",
            "证明：设 $\\sum_{n=1}^{\\infty}u_n$ 收敛于 $S$，部分和序列为 $\\{S_n\\}$。加括号后新级数为 $(u_1+\\cdots+u_{i_1})+(u_{i_1+1}+\\cdots+u_{i_2})+\\cdots=\\sum_{k=1}^{\\infty}v_k$，其中 $v_k=u_{i_{k-1}+1}+\\cdots+u_{i_k}$，$i_k$ 单调递增且 $i_0=0$。新级数的部分和 $\\sigma_n=S_{i_n}$，即 $\\{\\sigma_n\\}$ 是 $\\{S_n\\}$ 的子序列，故 $S_n\\to S$ 时 $\\sigma_n\\to S$。",
            "注意反之不然：对级数的项加括号后收敛，级数本身未必收敛。最明显的例子是 $\\sum_{n=0}^{\\infty}(-1)^n$，它发散，但适当加括号 $(1-1)+(1-1)+\\cdots$ 后变成收敛级数。"
          ],
          "formulas": [
            "\\sigma_n=S_{i_n}\\quad\\Rightarrow\\quad \\sum_{k=1}^{\\infty}v_k=\\lim_{n\\to\\infty}S_{i_n}=S"
          ],
          "source": "chap10-1.pdf",
          "pages": "第 13 页"
        },
        {
          "id": "pc-10-1-10",
          "sectionId": "pk-10-1",
          "kind": "method",
          "title": "例 1.9：裂项相消法（望远镜求和法）求部分和",
          "brief": "把通项写成某数列相邻两项之差 $a_k=b_k-b_{k+1}$，部分和中间项相消只剩 $S_n=b_1-b_{n+1}$，从而 $\\sum a_k=b_1-\\lim b_{n+1}$；关键是找出差分分解。",
          "body": [
            "裂项相消法（又称望远镜求和法、逐项相消法）：将级数的通项写成某数列相邻两项之差，使部分和中相邻的项相互抵消，从而简化计算。",
            "基本思想：若 $a_k=b_k-b_{k+1}$，则 $S_n=\\sum_{k=1}^{n}(b_k-b_{k+1})=(b_1-b_2)+(b_2-b_3)+\\cdots+(b_n-b_{n+1})=b_1-b_{n+1}$。若 $\\lim_{n\\to\\infty}b_{n+1}$ 存在，则级数的和等于 $b_1-\\lim_{n\\to\\infty}b_{n+1}$。",
            "如何应用：关键在于能否把通项 $a_k$ 分解为 $b_k-b_{k+1}$ 的形式，常用部分分式分解或有理化。常见分解如 $\\frac{1}{k(k+1)}=\\frac1k-\\frac{1}{k+1}$，$\\frac{1}{(2k-1)(2k+1)}=\\frac12\\left(\\frac{1}{2k-1}-\\frac{1}{2k+1}\\right)$，$\\frac{1}{k(k+2)}=\\frac12\\left(\\frac1k-\\frac{1}{k+2}\\right)$。",
            "通项分解为 $b_k-b_{k+2}$ 等跨项差分也没有问题，此时相消后保留的是最前面几项与最后面几项。"
          ],
          "formulas": [
            "a_k=b_k-b_{k+1}\\ \\Rightarrow\\ S_n=b_1-b_{n+1},\\quad \\sum_{k=1}^{\\infty}a_k=b_1-\\lim_{n\\to\\infty}b_{n+1}"
          ],
          "exampleIds": [
            "pe-10-1-07",
            "pe-10-1-08"
          ],
          "source": "chap10-1.pdf",
          "pages": "第 14–16 页"
        }
      ],
      "examples": [
        {
          "id": "pe-10-1-01",
          "sectionId": "pk-10-1",
          "label": "例 1.1",
          "problem": "说明级数求和下标的等价变换：把 $\\sum_{k=2}^{\\infty}\\dfrac{1}{(k-1)!}$ 分别改写为下标从 1 和从 0 开始的级数。",
          "solution": [
            "令 $j=k-1$，则 $k=j+1$，且 $k=2$ 时 $j=1$，于是 $\\sum_{k=2}^{\\infty}\\dfrac{1}{(k-1)!}=\\sum_{j=1}^{\\infty}\\dfrac{1}{j!}=\\sum_{k=1}^{\\infty}\\dfrac{1}{k!}$。",
            "再平移一位即得 $\\sum_{k=1}^{\\infty}\\dfrac{1}{k!}=\\sum_{k=0}^{\\infty}\\dfrac{1}{(k+1)!}$。",
            "一般地，令 $j=k+c$ 可把下标起点平移 $c$，变换不改变级数的和，只需保持首项一致。例如 $\\sum_{k=1}^{\\infty}q^{k-1}=\\sum_{k=0}^{\\infty}q^k$。"
          ],
          "answer": "$\\sum_{k=2}^{\\infty}\\dfrac{1}{(k-1)!}=\\sum_{k=1}^{\\infty}\\dfrac{1}{k!}=\\sum_{k=0}^{\\infty}\\dfrac{1}{(k+1)!}$",
          "source": "chap10-1.pdf",
          "pages": "第 4–5 页"
        },
        {
          "id": "pe-10-1-02",
          "sectionId": "pk-10-1",
          "label": "例 1.2",
          "problem": "证明等比级数（几何级数）$\\sum_{k=1}^{\\infty}aq^{k-1}=a+aq+aq^2+\\cdots$（$a\\ne0$ 为常数）当 $|q|\\ge1$ 时发散；当 $|q|<1$ 时收敛，其和等于 $\\dfrac{a}{1-q}$。",
          "solution": [
            "当 $q=1$ 时，$S_n=na\\to\\infty$（$n\\to\\infty$），级数发散。",
            "当 $q=-1$ 时，$S_1=S_3=\\cdots=S_{2n+1}=a$，$S_2=S_4=\\cdots=S_{2n}=0$，故 $\\{S_n\\}$ 无极限，级数发散。",
            "当 $|q|\\ne1$ 时，$S_n=\\dfrac{a(1-q^n)}{1-q}$。若 $|q|<1$，$q^n\\to0$，$S_n\\to\\dfrac{a}{1-q}$，级数收敛；若 $|q|>1$，$q^n$ 不趋于零，$S_n$ 无有限极限，级数发散。",
            "综上，$|q|\\ge1$ 时级数发散，$|q|<1$ 时级数收敛于 $\\dfrac{a}{1-q}$。"
          ],
          "answer": "$|q|<1$ 收敛于 $\\dfrac{a}{1-q}$；$|q|\\ge1$ 发散",
          "source": "chap10-1.pdf",
          "pages": "第 6 页",
          "editorNote": "讲义在 $|q|>1$ 情形把 $S_n$ 的极限写作 $\\infty$；当 $q<-1$ 时 $S_n$ 实为无界振荡而无极限，此处按“无有限极限、发散”表述。"
        },
        {
          "id": "pe-10-1-03",
          "sectionId": "pk-10-1",
          "label": "例 1.3",
          "problem": "说明无穷位小数 $0.a_1a_2\\cdots a_n\\cdots$（$a_n\\in\\{0,1,\\cdots,9\\}$）就是级数 $\\sum_{k=1}^{\\infty}\\dfrac{a_k}{10^k}$ 的和；求循环小数 $0.aa\\cdots a\\cdots$ 的值，并证明该级数对任意数位都收敛。",
          "solution": [
            "无穷位小数 $0.a_1a_2\\cdots$ 即级数 $\\dfrac{a_1}{10}+\\dfrac{a_2}{10^2}+\\cdots+\\dfrac{a_n}{10^n}+\\cdots=\\sum_{k=1}^{\\infty}\\dfrac{a_k}{10^k}$。",
            "当每位都取同一值 $a$ 时，相应级数为几何级数：$0.aa\\cdots=\\sum_{k=1}^{\\infty}\\dfrac{a}{10^k}=\\dfrac{1}{10}\\sum_{k=1}^{\\infty}a\\left(\\dfrac{1}{10}\\right)^{k-1}=\\dfrac{1}{10}\\cdot\\dfrac{a}{1-\\frac{1}{10}}=\\dfrac{a}{9}$。这就证明了 $0.33\\cdots=\\dfrac13$，$0.99\\cdots=1$。",
            "再证一般情形收敛：部分和 $S_n=\\sum_{k=1}^{n}\\dfrac{a_k}{10^k}$ 每项非负，故 $\\{S_n\\}$ 单调递增；又 $S_n\\le\\sum_{k=1}^{n}\\dfrac{9}{10^k}\\le\\sum_{k=1}^{\\infty}\\dfrac{9}{10^k}=1$，即 $\\{S_n\\}$ 有上界 1。由单调有界原理，$S_n$ 收敛于某个极限 $S\\le1$。"
          ],
          "answer": "$0.aa\\cdots=\\dfrac{a}{9}$；级数收敛且和 $S\\le1$",
          "source": "chap10-1.pdf",
          "pages": "第 6–7 页"
        },
        {
          "id": "pe-10-1-04",
          "sectionId": "pk-10-1",
          "label": "例 1.4",
          "problem": "判断级数 $(1+1)+\\left(\\dfrac12+\\dfrac13\\right)+\\left(\\dfrac{1}{2^2}+\\dfrac{1}{3^2}\\right)+\\cdots+\\left(\\dfrac{1}{2^{n-1}}+\\dfrac{1}{3^{n-1}}\\right)+\\cdots$ 是否收敛；若收敛，求其和。",
          "solution": [
            "级数的通项为 $\\dfrac{1}{2^{n-1}}+\\dfrac{1}{3^{n-1}}$，其部分和为 $S_n=\\left(1+\\dfrac12+\\cdots+\\dfrac{1}{2^{n-1}}\\right)+\\left(1+\\dfrac13+\\cdots+\\dfrac{1}{3^{n-1}}\\right)=\\dfrac{1-\\frac{1}{2^n}}{1-\\frac12}+\\dfrac{1-\\frac{1}{3^n}}{1-\\frac13}$。",
            "当 $n\\to\\infty$ 时，$S_n\\to2+\\dfrac32=\\dfrac72$，所以级数收敛，其和为 $\\dfrac72$。"
          ],
          "answer": "收敛，和为 $\\dfrac72$",
          "source": "chap10-1.pdf",
          "pages": "第 7 页"
        },
        {
          "id": "pe-10-1-05",
          "sectionId": "pk-10-1",
          "label": "例 1.6",
          "problem": "判断级数 $\\sum_{n=1}^{\\infty}\\ln\\left(1+\\dfrac1n\\right)$ 是否收敛。",
          "solution": [
            "部分和可裂项相消：$S_n=\\sum_{k=1}^{n}\\ln\\dfrac{k+1}{k}=\\sum_{k=1}^{n}[\\ln(k+1)-\\ln k]=(\\ln2-\\ln1)+(\\ln3-\\ln2)+\\cdots+[\\ln(n+1)-\\ln n]=\\ln(n+1)$。",
            "当 $n\\to\\infty$ 时 $S_n\\to+\\infty$，故级数发散。",
            "注意：该级数的通项 $a_n=\\ln\\left(1+\\dfrac1n\\right)$ 趋于零，但级数却发散——通项趋于零只是收敛的必要条件。"
          ],
          "answer": "发散（尽管通项趋于零）",
          "source": "chap10-1.pdf",
          "pages": "第 8–9 页"
        },
        {
          "id": "pe-10-1-06",
          "sectionId": "pk-10-1",
          "label": "例 1.7",
          "problem": "证明调和级数 $\\sum_{n=1}^{\\infty}\\dfrac1n$ 发散，而级数 $\\sum_{n=1}^{\\infty}\\dfrac{1}{n^2}$ 收敛。",
          "solution": [
            "调和级数的通项趋于零，满足收敛的必要条件，不能立即断定敛散性。按柯西收敛原理考察尾部和：任取正整数 $n$，取 $p=n$，则 $\\sum_{k=n+1}^{2n}\\dfrac1k=\\dfrac{1}{n+1}+\\cdots+\\dfrac{1}{2n}\\ge\\dfrac{n}{2n}=\\dfrac12$。取 $\\varepsilon=\\dfrac12$，对任意 $N$ 令 $n=N$、$p=N$ 即违反柯西条件，故调和级数发散。",
            "对 $\\sum\\dfrac{1}{n^2}$，考虑尾部和（$n,p$ 任意）：$\\sum_{k=n+1}^{n+p}\\dfrac{1}{k^2}<\\dfrac{1}{n(n+1)}+\\dfrac{1}{(n+1)(n+2)}+\\cdots+\\dfrac{1}{(n+p-1)(n+p)}$。",
            "裂项相消得右端 $=\\left(\\dfrac1n-\\dfrac{1}{n+1}\\right)+\\cdots+\\left(\\dfrac{1}{n+p-1}-\\dfrac{1}{n+p}\\right)=\\dfrac1n-\\dfrac{1}{n+p}<\\dfrac1n$。",
            "故对任给 $\\varepsilon>0$，取 $N=[1/\\varepsilon]+1$，当 $n\\ge N$ 时对一切正整数 $p$ 都有 $\\left|\\sum_{k=n+1}^{n+p}\\dfrac{1}{k^2}\\right|<\\dfrac1n<\\varepsilon$，由柯西收敛条件知级数收敛。"
          ],
          "answer": "$\\sum\\dfrac1n$ 发散；$\\sum\\dfrac{1}{n^2}$ 收敛",
          "source": "chap10-1.pdf",
          "pages": "第 10 页"
        },
        {
          "id": "pe-10-1-07",
          "sectionId": "pk-10-1",
          "label": "例 1.8",
          "problem": "判别下列级数是否收敛，若收敛求其和：(1) $\\sum_{n=1}^{\\infty}\\dfrac{3^{n+1}+5\\times(-2)^n}{4^n}$；(2) $\\sum_{n=1}^{\\infty}\\dfrac{1}{(3n-2)(3n+1)}$。",
          "solution": [
            "(1) 通项改写为 $u_n=3\\left(\\dfrac34\\right)^n+5\\left(-\\dfrac12\\right)^n$，两部分均为公比满足 $|q|<1$ 的等比级数，都收敛。由收敛级数的性质，$\\sum_{n=1}^{\\infty}\\dfrac{3^{n+1}+5(-2)^n}{4^n}=3\\sum_{n=1}^{\\infty}\\left(\\dfrac34\\right)^n+5\\sum_{n=1}^{\\infty}\\left(-\\dfrac12\\right)^n=3\\cdot\\dfrac{\\frac34}{1-\\frac34}+5\\cdot\\dfrac{-\\frac12}{1+\\frac12}=9-\\dfrac53=\\dfrac{22}{3}$。",
            "(2) 通项作部分分式分解：$a_n=\\dfrac13\\left(\\dfrac{1}{3n-2}-\\dfrac{1}{3n+1}\\right)$。部分和 $S_n=\\dfrac13\\left[\\left(1-\\dfrac14\\right)+\\left(\\dfrac14-\\dfrac17\\right)+\\cdots+\\left(\\dfrac{1}{3n-2}-\\dfrac{1}{3n+1}\\right)\\right]=\\dfrac13\\left(1-\\dfrac{1}{3n+1}\\right)$。",
            "当 $n\\to\\infty$ 时 $S_n\\to\\dfrac13$，故级数收敛于 $\\dfrac13$。"
          ],
          "answer": "(1) 收敛于 $\\dfrac{22}{3}$；(2) 收敛于 $\\dfrac13$",
          "source": "chap10-1.pdf",
          "pages": "第 13–14 页"
        },
        {
          "id": "pe-10-1-08",
          "sectionId": "pk-10-1",
          "label": "例 1.9",
          "problem": "用裂项相消法求下列级数的和（或判断敛散性）：(1) $\\sum_{k=1}^{\\infty}\\dfrac{1}{k(k+1)}$；(2) $\\sum_{k=1}^{\\infty}\\dfrac{1}{(2k-1)(2k+1)}$；(3) $\\sum_{k=1}^{\\infty}(\\sqrt{k+1}-\\sqrt k)$；(4) $\\sum_{k=1}^{\\infty}\\dfrac{1}{k(k+2)}$。",
          "solution": [
            "(1) $\\dfrac{1}{k(k+1)}=\\dfrac1k-\\dfrac{1}{k+1}$，取 $b_k=\\dfrac1k$。$S_n=\\left(1-\\dfrac12\\right)+\\left(\\dfrac12-\\dfrac13\\right)+\\cdots+\\left(\\dfrac1n-\\dfrac{1}{n+1}\\right)=1-\\dfrac{1}{n+1}\\to1$，级数收敛于 1。",
            "(2) $\\dfrac{1}{(2k-1)(2k+1)}=\\dfrac12\\left(\\dfrac{1}{2k-1}-\\dfrac{1}{2k+1}\\right)$，取 $b_k=\\dfrac12\\cdot\\dfrac{1}{2k-1}$。$S_n=\\dfrac12\\left[\\left(1-\\dfrac13\\right)+\\left(\\dfrac13-\\dfrac15\\right)+\\cdots+\\left(\\dfrac{1}{2n-1}-\\dfrac{1}{2n+1}\\right)\\right]=\\dfrac12\\left(1-\\dfrac{1}{2n+1}\\right)\\to\\dfrac12$，级数收敛于 $\\dfrac12$。",
            "(3) 通项已是差分形式，$S_n=\\sum_{k=1}^{n}(\\sqrt{k+1}-\\sqrt k)=\\sqrt{n+1}-1\\to+\\infty$，级数发散。",
            "(4) $\\dfrac{1}{k(k+2)}=\\dfrac12\\left(\\dfrac1k-\\dfrac{1}{k+2}\\right)$，取 $b_k=\\dfrac12\\cdot\\dfrac1k$。展开 $S_n=\\dfrac12\\left[\\left(1-\\dfrac13\\right)+\\left(\\dfrac12-\\dfrac14\\right)+\\left(\\dfrac13-\\dfrac15\\right)+\\cdots+\\left(\\dfrac1n-\\dfrac{1}{n+2}\\right)\\right]$，跨一项相消后保留最前两项与最后两项：$S_n=\\dfrac12\\left(1+\\dfrac12-\\dfrac{1}{n+1}-\\dfrac{1}{n+2}\\right)\\to\\dfrac12\\cdot\\dfrac32=\\dfrac34$，级数收敛于 $\\dfrac34$。这说明通项分解为 $b_k-b_{k+2}$ 形式的差分也是可以的。"
          ],
          "answer": "(1) 1；(2) $\\dfrac12$；(3) 发散；(4) $\\dfrac34$",
          "source": "chap10-1.pdf",
          "pages": "第 14–16 页",
          "editorNote": "讲义第 (3) 小题求和上限误写作 $n$（$\\sum_{k=1}^{n}$），应为 $\\infty$，此处已更正；该小题讲义标注“读者自证其发散”，此处补出部分和 $S_n=\\sqrt{n+1}-1\\to+\\infty$ 的说明。"
        }
      ]
    },
    {
      "id": "pk-10-2",
      "chapterId": "pk-ch10",
      "number": "10.2",
      "title": "正项级数的收敛判别法",
      "intro": "正项级数的部分和数列单调递增，因此它收敛当且仅当部分和有上界，这是本节一切判别法的出发点。由此导出与已知级数（$p$ 级数、等比级数）比较的比较判别法及其极限形式；再介绍只看级数自身各项的达朗贝尔比值判别法、柯西根值判别法与拉比判别法；最后引入无穷积分的概念，并用积分判别法把级数与反常积分的敛散性联系起来。",
      "sources": [
        "chap10-2.pdf",
        "series_cheat_sheet.pdf"
      ],
      "cards": [
        {
          "id": "pc-10-2-01",
          "sectionId": "pk-10-2",
          "kind": "definition",
          "title": "正项级数与收敛判别准则",
          "brief": "各项非负 $u_n\\ge0$ 的级数称为正项级数，其部分和数列单调递增；正项级数收敛当且仅当部分和数列有上界。",
          "body": [
            "对级数我们首先关心它是否收敛，其次才是它的和是多少。",
            "若级数 $\\sum_{n=1}^{\\infty}u_n$ 的每一项都非负，即 $u_n\\ge0\\ (n=1,2,\\cdots)$，则称之为正项级数。由于各项非负，正项级数的部分和数列 $\\{S_n\\}$ 单调递增。",
            "命题 1.1（正项级数的收敛判别准则）：正项级数 $\\sum_{n=1}^{\\infty}u_n$ 收敛当且仅当其部分和数列 $\\{S_n\\}$ 有上界。单调递增数列有上界则收敛，这就是正项级数各种判别法的基础。"
          ],
          "formulas": [
            "u_n\\ge0\\quad(n=1,2,\\cdots)",
            "S_n=\\sum_{k=1}^{n}u_k",
            "\\sum_{n=1}^{\\infty}u_n\\ \\text{收敛}\\iff\\{S_n\\}\\ \\text{有上界}"
          ],
          "source": "chap10-2.pdf",
          "pages": "第 3 页"
        },
        {
          "id": "pc-10-2-02",
          "sectionId": "pk-10-2",
          "kind": "theorem",
          "title": "定理 1.1 与推论 1.1：比较判别法",
          "brief": "两个正项级数逐项满足 $u_n\\le v_n$（或从某项起 $u_n\\le cv_n$）：大者收敛则小者收敛，小者发散则大者发散。",
          "body": [
            "定理 1.1：设 $\\sum u_n$ 与 $\\sum v_n$ 是两个正项级数，且对一切 $n$ 有 $u_n\\le v_n$，则 ① 若 $\\sum v_n$ 收敛，则 $\\sum u_n$ 也收敛；② 若 $\\sum u_n$ 发散，则 $\\sum v_n$ 也发散。",
            "证明：设两者部分和分别为 $\\{S_n\\}$ 与 $\\{T_n\\}$，则 $0\\le S_n\\le T_n$。若 $\\sum v_n$ 收敛，由命题 1.1 知存在 $M>0$ 使 $T_n\\le M$，从而 $S_n\\le M$，再由命题 1.1 知 $\\sum u_n$ 收敛；② 由 ① 的逆否命题即得。",
            "推论 1.1：若存在常数 $N\\ge1$ 与 $c>0$，使得对一切 $n\\ge N$ 有 $u_n\\le cv_n$，则结论与定理 1.1 相同。依据是：增加、删去或改变级数的有限项不影响其敛散性；各项乘以非零常数也不改变敛散性。",
            "比较判别法提供了具体思路：把待判别的级数与已知敛散性的级数（如 $p$ 级数、等比级数）作比较。"
          ],
          "formulas": [
            "0\\le u_n\\le v_n\\ (\\forall n),\\quad \\sum v_n\\ \\text{收敛}\\ \\Rightarrow\\ \\sum u_n\\ \\text{收敛}",
            "0\\le u_n\\le cv_n\\ (n\\ge N,\\ c>0),\\quad \\sum u_n\\ \\text{发散}\\ \\Rightarrow\\ \\sum v_n\\ \\text{发散}"
          ],
          "exampleIds": [
            "pe-10-2-01"
          ],
          "source": "chap10-2.pdf",
          "pages": "第 3–4 页"
        },
        {
          "id": "pc-10-2-03",
          "sectionId": "pk-10-2",
          "kind": "theorem",
          "title": "命题 1.2：$p$ 级数的收敛性",
          "brief": "$p$ 级数 $\\sum\\dfrac{1}{n^p}$ 当 $p\\le1$ 时发散，当 $p>1$ 时收敛；这是最基本、应当牢记的事实。",
          "body": [
            "设 $p$ 为任意实数，则 $p$ 级数 $\\sum_{n=1}^{\\infty}\\dfrac{1}{n^p}$ 当 $p\\le1$ 时发散，当 $p>1$ 时收敛。例如 $\\sum\\dfrac{1}{\\sqrt n}$、$\\sum\\dfrac{1}{\\sqrt[3]{n}}$ 发散，而 $\\sum\\dfrac{1}{n\\sqrt n}$、$\\sum\\dfrac{1}{n\\sqrt[3]{n}}$ 收敛。",
            "证明 $p\\le1$：此时 $n^p\\le n$，故 $\\dfrac{1}{n^p}\\ge\\dfrac1n$，而调和级数发散，由比较判别法知 $p$ 级数发散。",
            "证明 $p>1$：将各项按如下方式分组 $\\underbrace{1}_{v_0}+\\underbrace{\\left(\\dfrac{1}{2^p}+\\dfrac{1}{3^p}\\right)}_{v_1}+\\underbrace{\\left(\\dfrac{1}{4^p}+\\cdots+\\dfrac{1}{7^p}\\right)}_{v_2}+\\cdots=\\sum_{n=0}^{\\infty}v_n$。每个 $v_n$ 含 $2^n$ 项，且 $v_n\\le\\dfrac{2^n}{2^{np}}=\\dfrac{1}{2^{n(p-1)}}=:w_n$。$\\sum w_n$ 是公比 $\\dfrac{1}{2^{p-1}}<1$ 的等比级数，收敛，故 $\\sum v_n$ 收敛。",
            "令 $T_n=\\sum_{k=0}^{n}v_k$，则 $T_n$ 有上界 $M$；而原级数部分和 $S_k\\le T_n$（取 $n$ 使 $2^{n+1}-1\\ge k$），故 $S_k\\le M$，即 $p$ 级数收敛。"
          ],
          "formulas": [
            "\\sum_{n=1}^{\\infty}\\frac{1}{n^p}\\ \\begin{cases}\\text{收敛}, & p>1,\\\\ \\text{发散}, & p\\le 1\\end{cases}",
            "v_n\\le\\frac{2^n}{2^{np}}=\\frac{1}{2^{n(p-1)}}"
          ],
          "source": "chap10-2.pdf",
          "pages": "第 5–6 页"
        },
        {
          "id": "pc-10-2-04",
          "sectionId": "pk-10-2",
          "kind": "theorem",
          "title": "定理 1.2：比较判别法的极限形式",
          "brief": "若 $\\lim\\dfrac{u_n}{v_n}=h$：$0\\le h<+\\infty$ 且 $\\sum v_n$ 收敛则 $\\sum u_n$ 收敛；$0<h\\le+\\infty$ 且 $\\sum v_n$ 发散则 $\\sum u_n$ 发散；$0<h<+\\infty$ 时两者同敛散。",
          "body": [
            "直接使用比较判别法需要建立不等式，有时比较困难，极限形式使用起来更方便。设定理中的极限为 $h$（可取 $+\\infty$）。",
            "证明 1：当 $0\\le h<+\\infty$ 时，存在 $N$ 使 $n>N$ 时 $\\dfrac{u_n}{v_n}<h+1$，即 $u_n<(h+1)v_n$，由推论 1.1 知 $\\sum u_n$ 收敛。",
            "证明 2：当 $0<h\\le+\\infty$ 时取倒数 $\\lim\\dfrac{v_n}{u_n}=\\dfrac1h$（$h=+\\infty$ 时规定 $\\dfrac1h=0$），同上得 $v_n<\\left(\\dfrac1h+1\\right)u_n$，由推论 1.1 知 $\\sum u_n$ 发散。",
            "直观地看，若两个正项级数的通项衰减速度相同（只差常数倍），则敛散性同步：$0<h<+\\infty$ 时同敛散；$h=0$ 时 $u_n$ 比 $v_n$ 衰减更快，$\\sum v_n$ 收敛则 $\\sum u_n$ 收敛；$h=+\\infty$ 时 $v_n$ 衰减更快，$\\sum v_n$ 发散则 $\\sum u_n$ 发散。"
          ],
          "formulas": [
            "\\lim_{n\\to\\infty}\\frac{u_n}{v_n}=h\\ge0",
            "0<h<+\\infty\\ \\Rightarrow\\ \\sum u_n\\ \\text{与}\\ \\sum v_n\\ \\text{同时收敛或同时发散}"
          ],
          "exampleIds": [
            "pe-10-2-02",
            "pe-10-2-03",
            "pe-10-2-04"
          ],
          "source": "chap10-2.pdf",
          "pages": "第 7–8 页"
        },
        {
          "id": "pc-10-2-05",
          "sectionId": "pk-10-2",
          "kind": "theorem",
          "title": "定理 1.3：达朗贝尔判别法（比值判别法）",
          "brief": "严格正项级数若 $\\lim\\dfrac{u_{n+1}}{u_n}=l$，则 $l<1$ 收敛，$l>1$ 发散，$l=1$ 敛散性不定。",
          "body": [
            "比较判别法需要与已知级数比较，而下面的判别法只需考虑级数本身的项。设 $u_n>0$。",
            "证明 1：当 $l<1$ 时取 $q$ 满足 $l<q<1$，则 $n\\ge N$ 时 $\\dfrac{u_{n+1}}{u_n}<q$，于是 $u_{N+k}<q^k u_N$。因 $0<q<1$，等比级数 $\\sum q^k u_N$ 收敛，由比较判别法知原级数收敛。",
            "证明 2：当 $l>1$ 时，$n$ 充分大有 $\\dfrac{u_{n+1}}{u_n}>1$，即 $u_{n+1}>u_n$，故 $\\lim u_n\\ne0$，级数发散。",
            "证明 3：当 $l=1$ 时判别法失效。例如 $p$ 级数 $\\lim\\dfrac{u_{n+1}}{u_n}=\\lim\\dfrac{n^p}{(n+1)^p}=1$，但 $p\\le1$ 时发散、$p>1$ 时收敛。",
            "定理 1.3 与定理 1.4 适用于通项 $u_n$ 比等比数列 $cq^n$ 衰减得更快的情形；若不满足，需要使用其他判别法，例如拉比判别法。"
          ],
          "formulas": [
            "\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n}=l\\ \\begin{cases}<1 & \\Rightarrow\\ \\text{收敛}\\\\ >1 & \\Rightarrow\\ \\text{发散}\\\\ =1 & \\Rightarrow\\ \\text{敛散性不定}\\end{cases}",
            "u_{N+k}<q^k u_N\\quad(l<q<1)"
          ],
          "exampleIds": [
            "pe-10-2-05",
            "pe-10-2-06"
          ],
          "source": "chap10-2.pdf",
          "pages": "第 11–12, 14 页"
        },
        {
          "id": "pc-10-2-06",
          "sectionId": "pk-10-2",
          "kind": "theorem",
          "title": "定理 1.4：柯西判别法（根值判别法）",
          "brief": "正项级数若 $\\lim\\sqrt[n]{u_n}=l$，则 $l<1$ 收敛，$l>1$ 发散，$l=1$ 敛散性不定。",
          "body": [
            "证明 1：当 $l<1$ 时取 $q$ 满足 $l<q<1$，则 $n$ 充分大时 $\\sqrt[n]{u_n}<q$，即 $u_n<q^n$，而等比级数 $\\sum q^n$ 收敛，故原级数收敛。",
            "证明 2：当 $l>1$ 时，$n$ 充分大时 $\\sqrt[n]{u_n}>1$，即 $u_n>1$，故 $u_n$ 不趋于 0，级数发散。",
            "证明 3：当 $l=1$ 时判别法失效，仍以 $p$ 级数为例：$\\sqrt[n]{u_n}=\\dfrac{1}{\\sqrt[n]{n^p}}\\to1$，但敛散依 $p$ 而定。",
            "常用极限：$1\\le a_n\\le b$ 且 $\\sqrt[n]{b}\\to1$ 时，由夹逼准则 $\\sqrt[n]{a_n}\\to1$；又如 $\\sqrt[n]{n}=\\exp\\left(\\dfrac{\\ln n}{n}\\right)\\to1$。这类极限是本章的基础。"
          ],
          "formulas": [
            "\\lim_{n\\to\\infty}\\sqrt[n]{u_n}=l\\ \\begin{cases}<1 & \\Rightarrow\\ \\text{收敛}\\\\ >1 & \\Rightarrow\\ \\text{发散}\\\\ =1 & \\Rightarrow\\ \\text{可能收敛也可能发散}\\end{cases}",
            "\\lim_{n\\to\\infty}\\sqrt[n]{n}=1"
          ],
          "exampleIds": [
            "pe-10-2-07",
            "pe-10-2-08"
          ],
          "source": "chap10-2.pdf",
          "pages": "第 10, 13–14 页"
        },
        {
          "id": "pc-10-2-07",
          "sectionId": "pk-10-2",
          "kind": "theorem",
          "title": "定理 1.5：拉比判别法",
          "brief": "若 $\\lim n\\left(\\dfrac{u_n}{u_{n+1}}-1\\right)=R$，则 $R>1$ 收敛，$R<1$ 发散，$R=1$ 不定。注意与比值、根值判别法的方向相反。",
          "body": [
            "若严格正项级数 $\\sum u_n$（$u_n>0$）满足 $\\lim n\\left(\\dfrac{u_n}{u_{n+1}}-1\\right)=R$，则 $R>1$ 时收敛，$R<1$ 时发散，$R=1$ 时敛散性不定。证明从略。",
            "注意：此判别法是大于 1 时收敛、小于 1 时发散，和前面两个判别法相反。它用得较少，读者可不必记住。",
            "当达朗贝尔判别法与柯西判别法都给出极限 1 而无法判断时，可以尝试拉比判别法。"
          ],
          "formulas": [
            "\\lim_{n\\to\\infty}n\\left(\\frac{u_n}{u_{n+1}}-1\\right)=R\\ \\begin{cases}>1 & \\Rightarrow\\ \\text{收敛}\\\\ <1 & \\Rightarrow\\ \\text{发散}\\\\ =1 & \\Rightarrow\\ \\text{敛散性不定}\\end{cases}"
          ],
          "exampleIds": [
            "pe-10-2-09"
          ],
          "source": "chap10-2.pdf",
          "pages": "第 15 页"
        },
        {
          "id": "pc-10-2-08",
          "sectionId": "pk-10-2",
          "kind": "definition",
          "title": "定义 1.1：无穷积分",
          "brief": "若 $\\lim_{A\\to+\\infty}\\int_a^A f(x)\\,dx$ 存在且有限，则称 $\\int_a^{+\\infty}f(x)\\,dx$ 收敛并等于该极限；否则称其发散。",
          "body": [
            "正项级数的收敛性有时也可以借助积分来判别，这需要先引入无穷积分的概念。设 $f(x)$ 在 $[a,+\\infty)$ 上有定义，且在任意有限区间 $[a,A]$ 上可积。",
            "例：$\\int_1^{+\\infty}\\dfrac{dx}{x}$ 发散，因为 $\\lim_{A\\to+\\infty}\\int_1^A\\dfrac{dx}{x}=\\lim\\ln A=+\\infty$。",
            "例：$\\int_1^{+\\infty}\\dfrac{dx}{x^p}$（$p\\ne1$），$\\int_1^A\\dfrac{dx}{x^p}=\\dfrac{1}{1-p}\\left(A^{1-p}-1\\right)$。若 $p>1$，$A^{1-p}\\to0$，积分收敛于 $\\dfrac{1}{p-1}$；若 $p<1$，$A^{1-p}\\to+\\infty$，积分发散。",
            "综上，积分 $\\int_1^{+\\infty}\\dfrac{dx}{x^p}$ 当 $p>1$ 时收敛，当 $p\\le1$ 时发散，这与 $p$ 级数 $\\sum\\dfrac{1}{n^p}$ 的敛散性一致。"
          ],
          "formulas": [
            "\\int_a^{+\\infty}f(x)\\,dx=\\lim_{A\\to+\\infty}\\int_a^A f(x)\\,dx=L",
            "\\int_1^A\\frac{dx}{x^p}=\\frac{1}{1-p}\\left(A^{1-p}-1\\right)\\ (p\\ne1)",
            "\\int_1^{+\\infty}\\frac{dx}{x^p}\\ \\begin{cases}\\text{收敛于}\\ \\dfrac{1}{p-1}, & p>1\\\\ \\text{发散}, & p\\le 1\\end{cases}"
          ],
          "source": "chap10-2.pdf",
          "pages": "第 15–16 页"
        },
        {
          "id": "pc-10-2-09",
          "sectionId": "pk-10-2",
          "kind": "theorem",
          "title": "定理 1.6：积分判别法",
          "brief": "若存在单调递减的非负函数 $f(x)$（$x\\ge1$）使 $u_n=f(n)$，则正项级数 $\\sum u_n$ 收敛当且仅当 $\\int_1^{+\\infty}f(x)\\,dx$ 收敛。",
          "body": [
            "证明：考虑曲线 $y=f(x)$ 与直线 $x=1$、$x=n$ 及 $x$ 轴所围面积 $\\sigma_n=\\int_1^n f(x)\\,dx$。由几何图形可看出该面积夹在两个阶梯形面积之间：$u_2+u_3+\\cdots+u_n\\le\\sigma_n\\le u_1+u_2+\\cdots+u_{n-1}$。",
            "设 $S_n$ 为级数前 $n$ 项部分和，上式即 $S_n-u_1\\le\\sigma_n\\le S_n-u_n$，由此得 $S_n\\le\\sigma_n+u_1$ 及 $\\sigma_n\\le S_n$。",
            "充分性：若无穷积分收敛于 $L$，则 $\\lim\\sigma_n=L$，又 $S_n\\le\\sigma_n+u_1$，故 $\\{S_n\\}$ 有上界，由命题 1.1 知级数收敛。",
            "必要性：若级数收敛，则 $\\{S_n\\}$ 有界，又 $\\sigma_n\\le S_n$，故 $\\{\\sigma_n\\}$ 也有上界；由 $f\\ge0$ 知 $\\sigma_n$ 单调，故 $\\lim\\sigma_n$ 存在且有限，即无穷积分收敛。",
            "汇总讲义中更一般的写法：对正项级数 $\\sum_{n=k}^{\\infty}u_n$，若存在 $[k,+\\infty)$ 上单调递减的非负函数 $f$ 使 $u_n=f(n)$，则级数收敛的充要条件为 $\\int_k^{+\\infty}f(x)\\,dx$ 收敛。"
          ],
          "formulas": [
            "u_2+u_3+\\cdots+u_n\\le\\int_1^n f(x)\\,dx\\le u_1+u_2+\\cdots+u_{n-1}",
            "S_n-u_1\\le\\sigma_n\\le S_n-u_n",
            "\\sum_{n=1}^{\\infty}u_n\\ \\text{收敛}\\iff\\int_1^{+\\infty}f(x)\\,dx\\ \\text{收敛}\\quad(u_n=f(n),\\ f\\ \\text{单调递减非负})"
          ],
          "exampleIds": [
            "pe-10-2-10"
          ],
          "source": "chap10-2.pdf",
          "pages": "第 16–18 页"
        },
        {
          "id": "pc-10-2-10",
          "sectionId": "pk-10-2",
          "kind": "formula",
          "title": "常用参照级数：等比级数与 $p$ 级数",
          "brief": "等比级数 $|q|<1$ 时收敛于 $\\dfrac{a}{1-q}$，$|q|\\ge1$ 时发散；$p$ 级数 $p>1$ 收敛、$p\\le1$ 发散。比较判别法通常以这两类级数为参照。",
          "body": [
            "等比级数（几何级数）$\\sum_{k=1}^{\\infty}aq^{k-1}$（$a\\ne0$）：当 $|q|\\ge1$ 时发散；当 $|q|<1$ 时收敛，其和等于 $\\dfrac{a}{1-q}$。",
            "$p$ 级数 $\\sum_{n=1}^{\\infty}\\dfrac{1}{n^p}$：当 $p\\le1$ 时发散；当 $p>1$ 时收敛。",
            "正项级数判别的基本流程：先看通项是否趋于 0（发散测试），再根据通项结构选择与 $p$ 级数、等比级数比较（比较判别法及其极限形式），含 $n!$、$n$ 次幂等因子时用比值或根值判别法，通项形如 $f(n)$ 且 $f$ 单调递减时可用积分判别法。"
          ],
          "formulas": [
            "\\sum_{k=1}^{\\infty}aq^{k-1}=\\frac{a}{1-q}\\quad(|q|<1)",
            "\\sum_{n=1}^{\\infty}\\frac{1}{n^p}\\ \\begin{cases}\\text{收敛}, & p>1\\\\ \\text{发散}, & p\\le1\\end{cases}",
            "\\lim_{n\\to\\infty}a_n\\ne0\\ \\Rightarrow\\ \\sum a_n\\ \\text{发散}"
          ],
          "source": "series_cheat_sheet.pdf",
          "pages": "第 1–2 页"
        }
      ],
      "examples": [
        {
          "id": "pe-10-2-01",
          "sectionId": "pk-10-2",
          "label": "例 1",
          "problem": "讨论下列级数的敛散性：(1) $\\sum_{n=1}^{\\infty}\\dfrac{\\ln n}{\\sqrt n}$；(2) $\\sum_{n=1}^{\\infty}\\dfrac{(\\ln n)^2}{\\sqrt[3]{n}}$；(3) $\\sum_{n=1}^{\\infty}\\dfrac{1+\\sqrt[3]{n}}{\\sqrt n}$；(4) $\\sum_{n=1}^{\\infty}\\dfrac{\\cos^2\\frac1n}{\\sqrt n}$；(5) $\\sum_{n=1}^{\\infty}\\dfrac{\\sqrt{n^2+1}}{n^3+2n}$。",
          "solution": [
            "(1) 当 $n\\ge3>e$ 时 $\\ln n>1$，因而 $\\dfrac{\\ln n}{\\sqrt n}\\ge\\dfrac{1}{\\sqrt n}$，而 $\\sum\\dfrac{1}{\\sqrt n}$ 发散，由推论 1.1 知 $\\sum\\dfrac{\\ln n}{\\sqrt n}$ 也发散。",
            "(2) 当 $n\\ge3$ 时 $(\\ln n)^2>1$，故 $\\dfrac{(\\ln n)^2}{\\sqrt[3]{n}}>\\dfrac{1}{\\sqrt[3]{n}}$，而 $\\sum_{n=3}^{\\infty}\\dfrac{1}{\\sqrt[3]{n}}$ 发散，所以原级数发散。",
            "(3) 当 $n\\ge8$ 时 $\\sqrt[3]{n}\\ge\\sqrt[3]{8}=2$，故 $\\dfrac{1+\\sqrt[3]{n}}{\\sqrt n}\\ge\\dfrac{3}{\\sqrt n}$，而 $\\sum\\dfrac{3}{\\sqrt n}$ 发散，所以原级数发散。",
            "(4) 当 $n$ 充分大时，$\\cos^2\\dfrac1n$ 大于某个正常数，由比较判别法知 $\\sum\\dfrac{\\cos^2\\frac1n}{\\sqrt n}$ 发散。",
            "(5) 因为 $\\sqrt{1+\\dfrac{1}{n^2}}\\le1+\\dfrac{1}{n^2}\\le1+\\dfrac{2}{n^2}$，故 $\\dfrac{\\sqrt{n^2+1}}{n^3+2n}=\\dfrac{\\sqrt{1+\\frac{1}{n^2}}}{n^2\\left(1+\\frac{2}{n^2}\\right)}\\le\\dfrac{1+\\frac{2}{n^2}}{n^2\\left(1+\\frac{2}{n^2}\\right)}=\\dfrac{1}{n^2}$，而 $\\sum\\dfrac{1}{n^2}$ 收敛，由比较判别法知原级数收敛。"
          ],
          "answer": "(1)(2)(3)(4) 发散；(5) 收敛",
          "source": "chap10-2.pdf",
          "pages": "第 6–7 页",
          "editorNote": "讲义要求读者自行从第 1–4 题总结一般方法；第 (4) 题讲义标注“请读者自证”，只给出思路。"
        },
        {
          "id": "pe-10-2-02",
          "sectionId": "pk-10-2",
          "label": "例 2",
          "problem": "讨论下列级数的敛散性：(1) $\\sum_{n=1}^{\\infty}\\dfrac{4n}{(n+1)(n+2)}$；(2) $\\sum_{n=1}^{\\infty}\\dfrac{2n+1}{(n+1)(n+2)(n+3)}$。",
          "solution": [
            "(1) 因为 $\\dfrac{4n}{(n+1)(n+2)}\\sim\\dfrac4n$，即 $\\lim\\limits_{n\\to\\infty}\\dfrac{\\frac{4n}{(n+1)(n+2)}}{\\frac1n}=4>0$，而 $\\sum\\dfrac1n$ 发散，由定理 1.2 知原级数发散。",
            "(2) 因为 $\\dfrac{2n+1}{(n+1)(n+2)(n+3)}\\sim\\dfrac{2}{n^2}$，即 $\\lim\\limits_{n\\to\\infty}\\dfrac{\\frac{2n+1}{(n+1)(n+2)(n+3)}}{\\frac{1}{n^2}}=2>0$，而 $\\sum\\dfrac{1}{n^2}$ 收敛，由定理 1.2 知原级数收敛。"
          ],
          "answer": "(1) 发散；(2) 收敛",
          "source": "chap10-2.pdf",
          "pages": "第 8–9 页"
        },
        {
          "id": "pe-10-2-03",
          "sectionId": "pk-10-2",
          "label": "例 3",
          "problem": "更一般地，若通项是多项式之比 $\\dfrac{P(n)}{Q(n)}$，其中 $P(n)=a_dn^d+\\cdots$，$Q(n)=b_kn^k+\\cdots$（$a_d>0$，$b_k>0$），讨论级数 $\\sum_{n=1}^{\\infty}\\dfrac{P(n)}{Q(n)}$ 的敛散性。",
          "solution": [
            "$\\lim\\limits_{n\\to\\infty}\\dfrac{P(n)/Q(n)}{1/n^{k-d}}=\\dfrac{a_d}{b_k}>0$，即通项与 $\\dfrac{1}{n^{k-d}}$ 同阶。",
            "于是当 $k-d>1$ 时，级数 $\\sum_{n=1}^{\\infty}\\dfrac{P(n)}{Q(n)}$ 收敛；当 $k-d\\le1$ 时发散。",
            "例如 $\\sum\\dfrac{n^2+1}{n^3+2n+3}$（$k-d=1\\le1$）发散；$\\sum\\dfrac{n^2-1}{5n^5+n^3+2}$ 收敛。"
          ],
          "answer": "分子分母次数之差 $k-d>1$ 时收敛，$k-d\\le1$ 时发散",
          "source": "chap10-2.pdf",
          "pages": "第 9–10 页",
          "editorNote": "讲义脚注：实际上只要求 $a_d>0$（或只要求 $b_k>0$）即可。"
        },
        {
          "id": "pe-10-2-04",
          "sectionId": "pk-10-2",
          "label": "例 4",
          "problem": "讨论下列级数的敛散性：(1) $\\sum_{n=1}^{\\infty}n^{-p}\\sin\\dfrac1n$（$p>0$）；(2) $\\sum_{n=1}^{\\infty}\\dfrac{\\sqrt[n]{n}}{2^n}$；(3) $\\sum_{n=2}^{\\infty}\\dfrac{1}{\\sqrt n\\ln n}$。",
          "solution": [
            "(1) 因 $\\lim\\limits_{n\\to\\infty}\\dfrac{n^{-p}\\sin\\frac1n}{\\frac{1}{n^{1+p}}}=\\lim\\limits_{n\\to\\infty}\\dfrac{\\sin\\frac1n}{\\frac1n}=1$，而 $\\sum\\dfrac{1}{n^{1+p}}$（$1+p>1$）收敛，由定理 1.2 知原级数收敛。",
            "(2) 因 $\\lim\\limits_{n\\to\\infty}\\sqrt[n]{n}=1$，故 $\\lim\\limits_{n\\to\\infty}\\dfrac{\\frac{\\sqrt[n]{n}}{2^n}}{\\frac{1}{2^n}}=\\lim\\limits_{n\\to\\infty}\\sqrt[n]{n}=1$，而等比级数 $\\sum\\dfrac{1}{2^n}$ 收敛，由定理 1.2 知原级数收敛。",
            "(3) 由洛必达法则知，对任意 $p>0$，$\\dfrac{\\ln x}{x^p}\\to0$（$x\\to+\\infty$），从而 $\\lim\\limits_{n\\to\\infty}\\dfrac{\\frac{1}{\\sqrt n\\ln n}}{\\frac{1}{n^{1/2+1/3}}}=\\lim\\limits_{n\\to\\infty}\\dfrac{n^{1/3}}{\\ln n}=+\\infty$，而 $\\sum_{n=2}^{\\infty}\\dfrac{1}{n^{5/6}}$ 发散（$5/6<1$），由定理 1.2 知原级数发散。"
          ],
          "answer": "(1) 收敛；(2) 收敛；(3) 发散",
          "source": "chap10-2.pdf",
          "pages": "第 10 页"
        },
        {
          "id": "pe-10-2-05",
          "sectionId": "pk-10-2",
          "label": "例 5",
          "problem": "讨论级数 $\\sum_{n=1}^{\\infty}\\dfrac{b^n}{n^\\alpha}$（$\\alpha>0$，$b>0$）的敛散性。",
          "solution": [
            "设 $u_n=\\dfrac{b^n}{n^\\alpha}$，则 $\\lim\\limits_{n\\to\\infty}\\dfrac{u_{n+1}}{u_n}=\\lim\\limits_{n\\to\\infty}b\\cdot\\left(\\dfrac{n}{n+1}\\right)^\\alpha=b$。",
            "当 $b<1$ 时级数收敛，例如 $\\sum\\dfrac{(4/5)^n}{\\sqrt n}$ 收敛；当 $b>1$ 时级数发散，例如 $\\sum\\dfrac{2^n}{n^{100}}$ 发散。",
            "当 $b=1$ 时比值判别法失效，此时级数为 $p$ 级数 $\\sum\\dfrac{1}{n^\\alpha}$：$\\alpha>1$ 时收敛，$\\alpha\\le1$ 时发散。"
          ],
          "answer": "$b<1$ 收敛；$b>1$ 发散；$b=1$ 时为 $p$ 级数，$\\alpha>1$ 收敛、$\\alpha\\le1$ 发散",
          "source": "chap10-2.pdf",
          "pages": "第 12 页"
        },
        {
          "id": "pe-10-2-06",
          "sectionId": "pk-10-2",
          "label": "例 6",
          "problem": "讨论级数 $\\sum_{n=1}^{\\infty}\\dfrac{e^nn!}{n^n}$ 的敛散性。",
          "solution": [
            "设 $u_n=\\dfrac{e^nn!}{n^n}$，则 $\\dfrac{u_{n+1}}{u_n}=\\dfrac{e^{n+1}(n+1)!}{(n+1)^{n+1}}\\cdot\\dfrac{n^n}{e^nn!}=\\dfrac{e}{\\left(1+\\frac1n\\right)^n}\\to1$，故不能由达朗贝尔判别法判别。",
            "由于数列 $\\left(1+\\dfrac1n\\right)^n$ 单调递增趋于 $e$，故 $\\left(1+\\dfrac1n\\right)^n<e$，从而 $\\dfrac{u_{n+1}}{u_n}>1$（$n=1,2,\\cdots$）。",
            "于是 $u_{n+1}>u_n$，$\\cdots>u_2>u_1=e$，当 $n\\to\\infty$ 时 $u_n$ 不趋于 0，由级数收敛的必要条件知级数发散。"
          ],
          "answer": "发散",
          "source": "chap10-2.pdf",
          "pages": "第 12–13 页"
        },
        {
          "id": "pe-10-2-07",
          "sectionId": "pk-10-2",
          "label": "例 7",
          "problem": "判别下列级数的敛散性：(1) $\\sum_{n=1}^{\\infty}\\dfrac{2}{n^n}$；(2) $\\sum_{n=1}^{\\infty}\\dfrac{2+(-1)^n}{2^n}$。",
          "solution": [
            "(1) 设 $u_n=\\dfrac{2}{n^n}$，则 $\\sqrt[n]{u_n}=\\dfrac{\\sqrt[n]{2}}{n}\\to0<1$，由柯西判别法知级数收敛。",
            "(2) 设 $u_n=\\dfrac{2+(-1)^n}{2^n}$，则 $\\sqrt[n]{u_n}=\\dfrac{\\sqrt[n]{2+(-1)^n}}{2}\\to\\dfrac12<1$，由柯西判别法知级数收敛。其中 $1\\le2+(-1)^n\\le3$，而 $\\sqrt[n]{1}\\to1$、$\\sqrt[n]{3}\\to1$，由夹逼准则知 $\\sqrt[n]{2+(-1)^n}\\to1$。"
          ],
          "answer": "(1)(2) 均收敛",
          "source": "chap10-2.pdf",
          "pages": "第 13–14 页"
        },
        {
          "id": "pe-10-2-08",
          "sectionId": "pk-10-2",
          "label": "例 8",
          "problem": "判别下列级数的敛散性（$x>0$）：(1) $\\sum_{n=1}^{\\infty}\\left(\\dfrac{x}{n}\\right)^n$；(2) $\\sum_{n=1}^{\\infty}\\left(\\dfrac{x}{a_n}\\right)^n$，其中 $a_n>0$，$\\lim\\limits_{n\\to\\infty}a_n=a$，$a$ 可取 0 或 $+\\infty$。",
          "solution": [
            "(1) 设 $u_n=\\left(\\dfrac{x}{n}\\right)^n$，则 $\\sqrt[n]{u_n}=\\dfrac{x}{n}\\to0<1$，故级数收敛。",
            "(2) 设 $u_n=\\left(\\dfrac{x}{a_n}\\right)^n$，则 $\\sqrt[n]{u_n}=\\dfrac{x}{a_n}$。(a) 当 $a=0$ 时，$\\dfrac{x}{a_n}\\to+\\infty$，级数发散；(b) 当 $a=+\\infty$ 时，$\\dfrac{x}{a_n}\\to0$，级数收敛；(c) 当 $0<a<+\\infty$ 时，$\\dfrac{x}{a_n}\\to\\dfrac{x}{a}$：$x<a$ 时收敛，$x>a$ 时发散。"
          ],
          "answer": "(1) 收敛；(2) $a=0$ 发散，$a=+\\infty$ 收敛，$0<a<+\\infty$ 时 $x<a$ 收敛、$x>a$ 发散",
          "source": "chap10-2.pdf",
          "pages": "第 14 页"
        },
        {
          "id": "pe-10-2-09",
          "sectionId": "pk-10-2",
          "label": "例 9",
          "problem": "讨论级数 $\\sum_{n=1}^{\\infty}\\dfrac{(2n-1)!!}{(2n)!!}\\cdot\\dfrac{1}{2n+1}$ 的敛散性。",
          "solution": [
            "设 $u_n$ 为级数通项，则 $\\dfrac{u_{n+1}}{u_n}=\\dfrac{2n+1}{2(n+1)}\\cdot\\dfrac{2n+1}{2n+3}\\to1$，所以用达朗贝尔和柯西判别法不能得出结论。",
            "改用拉比判别法：$n\\left(\\dfrac{u_n}{u_{n+1}}-1\\right)=n\\cdot\\dfrac{6n+5}{(2n+1)^2}\\to\\dfrac32>1$，所以级数收敛。"
          ],
          "answer": "收敛",
          "source": "chap10-2.pdf",
          "pages": "第 15 页"
        },
        {
          "id": "pe-10-2-10",
          "sectionId": "pk-10-2",
          "label": "例 10",
          "problem": "讨论 $\\sum_{n=2}^{\\infty}\\dfrac{1}{n\\ln n}$ 的敛散性。",
          "solution": [
            "取 $f(x)=\\dfrac{1}{x\\ln x}$（$x\\ge2$），显然 $f(x)$ 连续、正且单调递减。积分判别法表明，级数 $\\sum_{n=2}^{\\infty}\\dfrac{1}{n\\ln n}$ 的敛散性与积分 $\\int_2^{+\\infty}\\dfrac{dx}{x\\ln x}$ 相同。",
            "令 $t=\\ln x$（则 $dt=\\dfrac{dx}{x}$），则 $\\int_2^A\\dfrac{dx}{x\\ln x}=\\int_{\\ln2}^{\\ln A}\\dfrac{dt}{t}=\\ln(\\ln A)-\\ln(\\ln2)$。",
            "当 $A\\to+\\infty$ 时，$\\ln A\\to+\\infty$，从而 $\\ln(\\ln A)\\to+\\infty$，故积分发散，因此级数也发散。"
          ],
          "answer": "发散",
          "source": "chap10-2.pdf",
          "pages": "第 18 页"
        }
      ]
    },
    {
      "id": "pk-10-3",
      "chapterId": "pk-ch10",
      "number": "10.3",
      "title": "任意项级数",
      "intro": "本节讨论既含正项又含负项的级数。先从交错级数入手，给出莱布尼茨判别法及其余项估计，并介绍“加括号分组 + 子列判敛”的常用技巧；再建立绝对收敛与条件收敛的概念，讨论重排对级数和的影响（绝对收敛级数重排后和不变，条件收敛级数可重排成任意和）；最后基于阿贝尔变换给出狄利克雷判别法与阿贝尔判别法，并用于判别 $\\sum a_k\\cos k\\varphi$、$\\sum\\dfrac{\\sin n\\varphi}{n^p}$ 等级数。",
      "sources": [
        "chap10-3.pdf",
        "series_cheat_sheet.pdf"
      ],
      "cards": [
        {
          "id": "pc-10-3-01",
          "sectionId": "pk-10-3",
          "kind": "definition",
          "title": "交错级数",
          "brief": "各项正负号交替出现的级数称为交错级数，可写成 $\\sum(-1)^{n-1}u_n$（$u_n>0$），其特征是相邻两项符号相反。",
          "body": [
            "各项正负号交替出现的级数称为交错级数，可以写成 $u_1-u_2+u_3-u_4+\\cdots=\\sum_{n=1}^{\\infty}(-1)^{n-1}u_n$，其中 $u_n>0$（$n=1,2,\\cdots$），首项为正，奇数项为正、偶数项为负，且不含零项。交错级数的特征是相邻两项符号相反。",
            "写成 $\\sum(-1)^n u_n$（首项为负）也是交错级数，判别法同样适用。"
          ],
          "formulas": [
            "\\sum_{n=1}^{\\infty}(-1)^{n-1}u_n=u_1-u_2+u_3-u_4+\\cdots\\quad(u_n>0)"
          ],
          "source": "chap10-3.pdf",
          "pages": "第 3 页"
        },
        {
          "id": "pc-10-3-02",
          "sectionId": "pk-10-3",
          "kind": "theorem",
          "title": "定理 1.1：莱布尼茨判别法",
          "brief": "若 $\\{u_n\\}$ 单调递减且 $u_n\\to0$，则交错级数 $\\sum(-1)^{n-1}u_n$ 收敛；且和 $S\\le u_1$，余项 $|r_n|\\le u_{n+1}$。",
          "body": [
            "证明：考虑部分和的偶子列 $\\{S_{2n}\\}$。由条件 (1)，$S_{2n}=S_{2n-2}+(u_{2n-1}-u_{2n})\\ge S_{2n-2}$，故 $\\{S_{2n}\\}$ 单调递增；另一方面 $S_{2n}=u_1-(u_2-u_3)-\\cdots-u_{2n}\\le u_1$，即 $\\{S_{2n}\\}$ 有上界，故 $\\lim S_{2n}$ 存在。又 $S_{2n+1}=S_{2n}+u_{2n+1}$ 且 $u_{2n+1}\\to0$，故 $\\lim S_{2n+1}=\\lim S_{2n}$，从而 $\\lim S_n=S$ 存在，级数收敛。",
            "误差估计：由 $S_{2n}\\le u_1$ 得 $S\\le u_1$；余项 $r_n=(-1)^n(u_{n+1}-u_{n+2}+u_{n+3}-\\cdots)$，取绝对值后 $|r_n|=u_{n+1}-u_{n+2}+u_{n+3}-\\cdots$ 仍是满足定理 1.1 条件的交错级数，故 $|S-S_n|=|r_n|\\le u_{n+1}$。这给出了用部分和近似级数和时的误差估计：$n$ 越大，误差越小。",
            "注意：单调性对收敛是充分的，但不是必要的（见后续卡片）。若不满足该条件，级数可能收敛也可能发散，判别法失效。",
            "在证明交错级数收敛时，除了直接验证定义外，常引入辅助函数 $f(x)$ 使 $u_n=f(n)$，再利用导数的符号判断 $f(x)$ 当 $x$ 充分大时的单调性，这是常用技巧。"
          ],
          "formulas": [
            "u_n\\ge u_{n+1},\\ \\lim_{n\\to\\infty}u_n=0\\ \\Rightarrow\\ \\sum_{n=1}^{\\infty}(-1)^{n-1}u_n\\ \\text{收敛}",
            "S\\le u_1,\\qquad |r_n|=|S-S_n|\\le u_{n+1}",
            "r_n=(-1)^n(u_{n+1}-u_{n+2}+u_{n+3}-\\cdots)"
          ],
          "exampleIds": [
            "pe-10-3-01",
            "pe-10-3-02"
          ],
          "source": "chap10-3.pdf",
          "pages": "第 3–5 页"
        },
        {
          "id": "pc-10-3-03",
          "sectionId": "pk-10-3",
          "kind": "theorem",
          "title": "子列判敛：奇偶子列与模 3 子列",
          "brief": "若奇偶两个子列（或模 3 的三个子列）的极限都存在且都等于 $L$，则原数列极限存在且等于 $L$。",
          "body": [
            "注释 1.1：若 $\\lim a_{2k}=L$ 且 $\\lim a_{2k+1}=L$，则 $\\lim a_n=L$。证明：对任意 $\\varepsilon>0$，存在 $N_1$ 使 $n>N_1$ 时 $|a_{2n}-L|<\\varepsilon$，存在 $N_2$ 使 $n>N_2$ 时 $|a_{2n+1}-L|<\\varepsilon$。取 $N=\\max(2N_1,2N_2+1)$，当 $n>N$ 时，无论 $n$ 为偶数还是奇数都有 $|a_n-L|<\\varepsilon$，故 $\\lim a_n=L$。",
            "注释 1.2（模 3 子列判敛）：若 $\\lim a_{3k}=\\lim a_{3k+1}=\\lim a_{3k+2}=L$，则 $\\lim a_n=L$。证明：分别存在 $N_0,N_1,N_2$ 使三个子列在 $k>N_i$ 时与 $L$ 的差小于 $\\varepsilon$，取 $N=\\max(3N_0,3N_1+1,3N_2+2)$，按 $n\\bmod 3$ 的三种情形讨论即可。",
            "这是“有限个子列极限存在且相等，则原数列极限存在”的直接推广，常与加括号技巧配合使用。"
          ],
          "formulas": [
            "\\lim_{k\\to\\infty}a_{2k}=\\lim_{k\\to\\infty}a_{2k+1}=L\\ \\Rightarrow\\ \\lim_{n\\to\\infty}a_n=L",
            "\\lim_{k\\to\\infty}a_{3k}=\\lim_{k\\to\\infty}a_{3k+1}=\\lim_{k\\to\\infty}a_{3k+2}=L\\ \\Rightarrow\\ \\lim_{n\\to\\infty}a_n=L"
          ],
          "source": "chap10-3.pdf",
          "pages": "第 4, 8 页"
        },
        {
          "id": "pc-10-3-04",
          "sectionId": "pk-10-3",
          "kind": "method",
          "title": "分组加括号：把非交错级数化为交错级数",
          "brief": "对正负号按组交替的级数，每相邻若干项加括号得到交错级数 $\\sum(-1)^{k-1}v_k$，用莱布尼茨判别法证其收敛，再用子列判敛（$\\sigma_n=S_{mn}$，$S_{mn+j}\\to S$）回到原级数。",
          "body": [
            "符号不是逐项交替、而是每隔固定项数交替的级数不是交错级数，不能直接使用定理 1.1。常用做法是：从第一项起每相邻 $m$ 项加括号，得到交错级数 $\\sum(-1)^{k-1}v_k$。",
            "验证 $v_{k+1}\\le v_k$ 且 $v_k\\to0$，由莱布尼茨判别法知加括号后的级数收敛于某 $S$。",
            "记原级数部分和为 $S_n$，加括号后部分和为 $\\sigma_n$，则 $\\sigma_n=S_{mn}$，即子列 $\\{S_{mn}\\}$ 收敛于 $S$；再证 $S_{mn+1},\\dots,S_{mn+m-1}$ 与 $S_{mn}$ 之差趋于 0（通项趋于 0），故 $\\lim S_n=S$，原级数收敛。",
            "注意：加括号后收敛本身不能推出原级数收敛，必须结合通项趋于 0 用子列判敛补齐其余子列。"
          ],
          "formulas": [
            "\\sum_{n=1}^{\\infty}u_n=\\sum_{k=1}^{\\infty}(-1)^{k-1}v_k,\\qquad \\sigma_n=S_{mn}",
            "\\lim_{n\\to\\infty}S_{mn}=S,\\ S_{mn+j}-S_{mn}\\to0\\ (j=1,\\dots,m-1)\\ \\Rightarrow\\ \\lim_{n\\to\\infty}S_n=S"
          ],
          "exampleIds": [
            "pe-10-3-03",
            "pe-10-3-04"
          ],
          "source": "chap10-3.pdf",
          "pages": "第 6–9 页"
        },
        {
          "id": "pc-10-3-05",
          "sectionId": "pk-10-3",
          "kind": "theorem",
          "title": "单调性是充分而非必要条件",
          "brief": "$u_n$ 不单调时交错级数可能发散（$1-\\frac14+\\frac13-\\frac1{16}+\\cdots$），也可能绝对收敛（$\\sum(-1)^{n-1}\\frac{1+\\sin n}{n^2}$）。",
          "body": [
            "反例 1（发散）：$\\sum(-1)^{n-1}u_n$，其中 $u_{2n-1}=\\dfrac{1}{2n-1}$，$u_{2n}=\\dfrac{1}{(2n)^2}$，即 $1-\\dfrac14+\\dfrac13-\\dfrac1{16}+\\dfrac15-\\cdots$。虽然 $\\lim u_n=0$，但 $u_n$ 不单调。事实上 $S_{2n}=\\sum_{k=1}^{n}\\dfrac{1}{2k-1}-\\sum_{k=1}^{n}\\dfrac{1}{(2k)^2}$，第一个和式即调和级数前 $n$ 项部分和趋于 $+\\infty$，第二个和式收敛，故 $S_{2n}\\to+\\infty$，从而 $S_n$ 发散。",
            "反例 2（收敛）：交错级数 $\\sum(-1)^{n-1}\\dfrac{1+\\sin n}{n^2}$ 的 $u_n=\\dfrac{1+\\sin n}{n^2}$ 不单调，但 $0\\le\\dfrac{1+\\sin n}{n^2}\\le\\dfrac{2}{n^2}$，且 $\\sum\\dfrac{2}{n^2}$ 收敛，由比较判别法知该级数绝对收敛，当然收敛；又 $\\lim\\dfrac{1+\\sin n}{n^2}=0$。",
            "因此不满足单调性时，应改用其他方法（如绝对收敛性、狄利克雷判别法等）。"
          ],
          "formulas": [
            "1-\\frac{1}{4}+\\frac{1}{3}-\\frac{1}{16}+\\frac{1}{5}-\\cdots\\ \\text{发散}",
            "0\\le\\frac{1+\\sin n}{n^2}\\le\\frac{2}{n^2}\\ \\Rightarrow\\ \\sum(-1)^{n-1}\\frac{1+\\sin n}{n^2}\\ \\text{绝对收敛}"
          ],
          "source": "chap10-3.pdf",
          "pages": "第 9–10 页"
        },
        {
          "id": "pc-10-3-06",
          "sectionId": "pk-10-3",
          "kind": "method",
          "title": "辨析：极限形式的比较判别法只适用于正项级数",
          "brief": "由 $\\dfrac{(-1)^{n-1}\\frac{1}{\\sqrt n}+\\frac1n}{(-1)^{n-1}\\frac{1}{\\sqrt n}}\\to1$ 及 $\\sum(-1)^{n-1}\\frac{1}{\\sqrt n}$ 收敛推出 $\\sum\\left[(-1)^{n-1}\\frac{1}{\\sqrt n}+\\frac1n\\right]$ 收敛是错误的。",
          "body": [
            "问题：判断下列证明是否正确？因为 $\\dfrac{(-1)^{n-1}\\frac{1}{\\sqrt n}+\\frac1n}{(-1)^{n-1}\\frac{1}{\\sqrt n}}=1+\\dfrac{(-1)^{n-1}}{\\sqrt n}\\to1$，而交错级数 $\\sum(-1)^{n-1}\\dfrac{1}{\\sqrt n}$ 收敛，所以 $\\sum\\left[(-1)^{n-1}\\dfrac{1}{\\sqrt n}+\\dfrac1n\\right]$ 收敛。",
            "答：不正确。比较判别法的极限形式只适用于正项级数，而此处分母是交错级数，不能直接使用，结论是错误的。（事实上该级数是收敛级数与发散的调和级数之和，应发散。）"
          ],
          "formulas": [
            "\\frac{(-1)^{n-1}\\frac{1}{\\sqrt n}+\\frac1n}{(-1)^{n-1}\\frac{1}{\\sqrt n}}=1+\\frac{(-1)^{n-1}}{\\sqrt n}\\to1\\quad\\nRightarrow\\quad\\text{级数收敛}"
          ],
          "source": "chap10-3.pdf",
          "pages": "第 6 页"
        },
        {
          "id": "pc-10-3-07",
          "sectionId": "pk-10-3",
          "kind": "theorem",
          "title": "定理 1.2：绝对收敛的级数必收敛",
          "brief": "若任意项级数 $\\sum u_n$ 各项取绝对值所得的正项级数 $\\sum|u_n|$ 收敛，则 $\\sum u_n$ 收敛；逆否：$\\sum u_n$ 发散则 $\\sum|u_n|$ 发散。",
          "body": [
            "证明：由 $\\sum|u_n|$ 收敛及级数的柯西收敛准则，对任意 $\\varepsilon>0$，存在 $N$，当 $n>N$ 时对一切 $p$ 有 $\\left|\\sum_{k=n+1}^{n+p}|u_k|\\right|=\\sum_{k=n+1}^{n+p}|u_k|<\\varepsilon$。",
            "由此可得 $\\left|\\sum_{k=n+1}^{n+p}u_k\\right|\\le\\sum_{k=n+1}^{n+p}|u_k|<\\varepsilon$，再由柯西收敛准则知 $\\sum u_n$ 收敛。",
            "逆命题不成立：级数收敛时其绝对值级数不一定收敛，例如交错调和级数 $\\sum\\dfrac{(-1)^{n-1}}{n}$ 收敛，但其绝对值级数 $\\sum\\dfrac1n$（调和级数）发散。",
            "若 $\\sum u_n$ 本身就是正项级数，则该定理什么也没说。"
          ],
          "formulas": [
            "\\sum_{n=1}^{\\infty}|u_n|\\ \\text{收敛}\\ \\Rightarrow\\ \\sum_{n=1}^{\\infty}u_n\\ \\text{收敛}",
            "\\left|\\sum_{k=n+1}^{n+p}u_k\\right|\\le\\sum_{k=n+1}^{n+p}|u_k|"
          ],
          "source": "chap10-3.pdf",
          "pages": "第 10–11 页"
        },
        {
          "id": "pc-10-3-08",
          "sectionId": "pk-10-3",
          "kind": "definition",
          "title": "定义 1.1：绝对收敛与条件收敛",
          "brief": "收敛级数若 $\\sum|u_n|$ 也收敛称为绝对收敛；若 $\\sum|u_n|$ 发散称为条件收敛。任何收敛级数必为二者之一。",
          "body": [
            "给定收敛的级数 $\\sum u_n$：① 若对应的正项级数 $\\sum|u_n|$ 收敛，则称原级数为绝对收敛；② 若对应的正项级数 $\\sum|u_n|$ 发散，则称原级数为条件收敛。据此定义，任何收敛级数必然是绝对收敛或条件收敛之一。",
            "典型例子：$\\sum\\dfrac{1}{n^2}$ 绝对收敛；$\\sum\\dfrac{(-1)^n}{n}$ 条件收敛；$\\sum\\dfrac1n$ 发散。",
            "讨论任意项级数 $\\sum u_n$ 的逻辑：① 若 $\\sum|u_n|$ 收敛，则原级数一定收敛，且为绝对收敛，讨论结束；② 若 $\\sum|u_n|$ 发散，则需进一步考察原级数本身是否收敛：若收敛，则为条件收敛，讨论结束；③ 否则原级数发散。$\\sum|u_n|$ 收敛而 $\\sum u_n$ 发散是不可能的情况。",
            "例（交错 $p$ 级数）：$\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n-1}}{n^p}$（$p>0$）对任意 $p>0$ 都收敛；当 $p>1$ 时绝对收敛，当 $p\\le1$ 时条件收敛。",
            "通过以上讨论，我们要知道的是：$\\sum u_n$ 本身的敛散性，以及若收敛，它是绝对收敛还是条件收敛。"
          ],
          "formulas": [
            "\\sum u_n\\ \\text{收敛},\\ \\sum|u_n|\\ \\text{收敛}\\ \\Rightarrow\\ \\text{绝对收敛}",
            "\\sum u_n\\ \\text{收敛},\\ \\sum|u_n|\\ \\text{发散}\\ \\Rightarrow\\ \\text{条件收敛}",
            "\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}}{n^p}\\ (p>0):\\quad p>1\\ \\text{绝对收敛},\\ p\\le1\\ \\text{条件收敛}"
          ],
          "exampleIds": [
            "pe-10-3-05",
            "pe-10-3-06",
            "pe-10-3-07"
          ],
          "source": "chap10-3.pdf",
          "pages": "第 11–13 页"
        },
        {
          "id": "pc-10-3-09",
          "sectionId": "pk-10-3",
          "kind": "formula",
          "title": "比值与根值判别法对任意项级数的推广",
          "brief": "对任意项级数，若 $\\lim\\left|\\dfrac{u_{n+1}}{u_n}\\right|=l$ 或 $\\lim\\sqrt[n]{|u_n|}=l$，则 $l<1$ 绝对收敛，$l>1$ 发散，$l=1$ 不定。",
          "body": [
            "达朗贝尔判别法（比值判别法）：给定任意项级数 $\\sum u_n$，令 $\\lim\\left|\\dfrac{u_{n+1}}{u_n}\\right|=l\\ge0$（$l$ 可取 $+\\infty$），则 ① $l<1$ 时原级数绝对收敛（因此收敛）；② $l>1$ 时原级数发散；③ $l=1$ 时敛散性不定，可能绝对收敛、可能条件收敛、也可能发散。",
            "柯西判别法（根值判别法）：令 $\\lim\\sqrt[n]{|u_n|}=\\lim|u_n|^{1/n}=l\\ge0$，结论与比值判别法相同。",
            "要点：把 $|u_{n+1}/u_n|$ 或 $\\sqrt[n]{|u_n|}$ 的极限用于正项级数 $\\sum|u_n|$，$l<1$ 时得到绝对收敛；$l>1$ 时 $|u_n|\\not\\to0$，从而 $u_n\\not\\to0$，原级数发散。",
            "这与正项级数的比值、根值判别法证明相同，只是对绝对值级数使用。"
          ],
          "formulas": [
            "\\lim_{n\\to\\infty}\\left|\\frac{u_{n+1}}{u_n}\\right|=l:\\quad l<1\\ \\text{绝对收敛},\\ l>1\\ \\text{发散},\\ l=1\\ \\text{不定}",
            "\\lim_{n\\to\\infty}\\sqrt[n]{|u_n|}=l:\\quad l<1\\ \\text{绝对收敛},\\ l>1\\ \\text{发散},\\ l=1\\ \\text{不定}"
          ],
          "exampleIds": [
            "pe-10-3-07"
          ],
          "source": "series_cheat_sheet.pdf",
          "pages": "第 2–3 页"
        },
        {
          "id": "pc-10-3-10",
          "sectionId": "pk-10-3",
          "kind": "theorem",
          "title": "重排：绝对收敛级数的和不变（命题 1.1、1.2，定理 1.3）",
          "brief": "绝对收敛级数的和等于其全部正项之和减去全部负项绝对值之和；收敛的正项级数重排后和不变；绝对收敛级数任意重排后仍绝对收敛且和不变。",
          "body": [
            "重排的定义：设 $\\sigma:\\mathbb{N}\\to\\mathbb{N}$ 是双射，把级数各项按 $\\sigma$ 重新排列次序，得到的级数 $\\sum a_{\\sigma(n)}$ 称为原级数的一个重排。重排所关心的是：新的级数是否收敛？若收敛，和与原来是否相同？",
            "命题 1.1：一个绝对收敛级数的和数，等于它所有正项组成的级数的和数加上所有负项组成的级数的和数。证明：令 $v_n=\\dfrac12(|u_n|+u_n)=\\max(u_n,0)$，$w_n=\\dfrac12(|u_n|-u_n)=\\max(-u_n,0)$，则 $0\\le v_n\\le|u_n|$，$0\\le w_n\\le|u_n|$，$u_n=v_n-w_n$，故 $\\sum v_n=P$、$\\sum w_n=Q$ 都收敛，且 $S=P-Q$。",
            "命题 1.2：收敛的正项级数经重排后仍收敛，且和不变。证明：对每个 $n$，存在 $m$ 使 $u_1^*,\\dots,u_n^*$ 都包含在 $u_1,\\dots,u_m$ 之中，于是 $S_n^*\\le S_m\\le S$；令 $n\\to\\infty$ 得 $S^*\\le S$，同理可证 $S\\le S^*$，故 $S^*=S$。",
            "定理 1.3（绝对收敛不变性）：若 $\\sum u_k$ 绝对收敛，则将其各项任意重排后得到的级数 $\\sum a_k$ 也绝对收敛，且和不变。证明：由命题 1.1 的证明知 $\\sum u_k=\\sum v_k-\\sum w_k$；重排后 $\\sum a_k=\\sum(v'_k-w'_k)$，由命题 1.2，$\\sum v'_k=\\sum v_k$、$\\sum w'_k=\\sum w_k$，故 $\\sum a_k=\\sum u_k$；又 $|a_n|\\le v'_n+w'_n$，故 $\\sum|a_n|\\le P+Q$，即重排后仍绝对收敛。",
            "条件收敛的级数则不然。例如交错调和级数 $\\sum(-1)^{n-1}\\dfrac1n=S$ 条件收敛，将其重排为一正两负、加快消耗负项：$\\left(1-\\dfrac12-\\dfrac14\\right)+\\left(\\dfrac13-\\dfrac16-\\dfrac18\\right)+\\cdots+\\left(\\dfrac{1}{2k-1}-\\dfrac{1}{4k-2}-\\dfrac{1}{4k}\\right)+\\cdots$。记重排后部分和为 $B_n$，则 $B_{3m}=\\sum_{k=1}^{m}\\left(\\dfrac{1}{2k-1}-\\dfrac{1}{2(2k-1)}-\\dfrac{1}{2(2k)}\\right)=\\dfrac12\\sum_{k=1}^{m}\\left(\\dfrac{1}{2k-1}-\\dfrac{1}{2k}\\right)=\\dfrac12 A_{2m}\\to\\dfrac12 S$，而 $B_{3m-1}=B_{3m}+\\dfrac{1}{4m}\\to\\dfrac12 S$，$B_{3m-2}=B_{3m-1}+\\dfrac{1}{4m-2}\\to\\dfrac12 S$。故重排后的级数收敛于 $\\dfrac12 S$，其和与原来不同。",
            "还可以把该级数重排成发散到 $+\\infty$ 的级数：先取足够多的正项使部分和超过 1，再取一个负项；然后取足够多的正项使部分和超过 2，再取一个负项；如此继续，则部分和 $S'>m-\\dfrac{1}{2m}\\to+\\infty$。因此条件收敛的级数可以重排成发散（或收敛到任意指定值）的级数。"
          ],
          "formulas": [
            "v_n=\\frac{1}{2}(|u_n|+u_n),\\quad w_n=\\frac{1}{2}(|u_n|-u_n),\\quad u_n=v_n-w_n",
            "\\sum_{n=1}^{\\infty}u_n=P-Q=\\sum v_n-\\sum w_n",
            "\\sum_{n=1}^{\\infty}u_k\\ \\text{绝对收敛}\\ \\Rightarrow\\ \\sum_{k=1}^{\\infty}a_k\\ \\text{绝对收敛且}\\ \\sum a_k=\\sum u_k",
            "B_{3m}=\\frac{1}{2}A_{2m}\\to\\frac{1}{2}S"
          ],
          "source": "chap10-3.pdf",
          "pages": "第 14–18 页"
        },
        {
          "id": "pc-10-3-11",
          "sectionId": "pk-10-3",
          "kind": "theorem",
          "title": "定理 1.4：黎曼重排定理",
          "brief": "若 $\\sum a_n$ 条件收敛，则对任意 $L\\in\\mathbb{R}$ 存在重排 $\\sigma$ 使 $\\sum a_{\\sigma(n)}=L$，甚至可重排成发散到 $+\\infty$ 或 $-\\infty$ 的级数。",
          "body": [
            "若 $\\sum_{n=1}^{\\infty}a_n$ 条件收敛，则对任意 $L\\in\\mathbb{R}$，存在重排 $\\sigma$，使得 $\\sum_{n=1}^{\\infty}a_{\\sigma(n)}=L$。甚至还可以重排成发散到 $+\\infty$ 或 $-\\infty$ 的级数。",
            "直观理解：条件收敛意味着正项之和与负项绝对值之和都发散到 $+\\infty$，而通项趋于 0，因此可以按需要“随时补足”正项或负项，把部分和驱动到任意目标。",
            "与定理 1.3 对照：绝对收敛级数求和次序可以随意改变，条件收敛级数则不然。"
          ],
          "formulas": [
            "\\sum a_n\\ \\text{条件收敛}\\ \\Rightarrow\\ \\forall L\\in\\mathbb{R},\\ \\exists\\sigma:\\ \\sum_{n=1}^{\\infty}a_{\\sigma(n)}=L"
          ],
          "source": "chap10-3.pdf",
          "pages": "第 18 页"
        },
        {
          "id": "pc-10-3-12",
          "sectionId": "pk-10-3",
          "kind": "definition",
          "title": "定义 1.2：阿贝尔变换式",
          "brief": "$\\sum_{k=1}^{m}\\alpha_k\\beta_k=\\sum_{k=1}^{m-1}(\\alpha_k-\\alpha_{k+1})B_k+\\alpha_mB_m$，其中 $B_k=\\beta_1+\\cdots+\\beta_k$。它是分部求和（分部积分的离散类比）。",
          "body": [
            "设 $\\alpha_1,\\dots,\\alpha_m$ 与 $\\beta_1,\\dots,\\beta_m$ 是两组数，记 $B_1=\\beta_1$，$B_2=\\beta_1+\\beta_2$，$\\dots$，$B_m=\\beta_1+\\cdots+\\beta_m$，则恒等式 $\\sum\\alpha_k\\beta_k=\\sum(\\alpha_k-\\alpha_{k+1})B_k+\\alpha_mB_m$ 称为阿贝尔变换式。",
            "证明：由 $B_k=\\sum_{j=1}^{k}\\beta_j$ 知 $\\beta_1=B_1$，$\\beta_2=B_2-B_1$，$\\dots$，$\\beta_k=B_k-B_{k-1}$，于是 $\\sum_{k=1}^{m}\\alpha_k\\beta_k=\\alpha_1B_1+\\alpha_2(B_2-B_1)+\\cdots+\\alpha_m(B_m-B_{m-1})=(\\alpha_1-\\alpha_2)B_1+(\\alpha_2-\\alpha_3)B_2+\\cdots+(\\alpha_{m-1}-\\alpha_m)B_{m-1}+\\alpha_mB_m$。",
            "狄利克雷判别法与阿贝尔判别法的证明都基于阿贝尔变换。"
          ],
          "formulas": [
            "B_k=\\sum_{j=1}^{k}\\beta_j,\\quad \\beta_k=B_k-B_{k-1}",
            "\\sum_{k=1}^{m}\\alpha_k\\beta_k=\\sum_{k=1}^{m-1}(\\alpha_k-\\alpha_{k+1})B_k+\\alpha_mB_m"
          ],
          "source": "chap10-3.pdf",
          "pages": "第 18–19 页"
        },
        {
          "id": "pc-10-3-13",
          "sectionId": "pk-10-3",
          "kind": "theorem",
          "title": "命题 1.3：阿贝尔引理",
          "brief": "若 $\\{\\alpha_k\\}$ 单调且 $\\left|\\sum_{k=1}^{n}\\beta_k\\right|\\le M$，则 $\\left|\\sum\\alpha_k\\beta_k\\right|\\le M(|\\alpha_1|+2|\\alpha_m|)$。",
          "body": [
            "若 $\\{\\alpha_k\\}_{k=1}^{m}$ 是单调的有限数列，且 $|B_n|=\\left|\\sum_{k=1}^{n}\\beta_k\\right|\\le M$（$\\forall n=1,2,\\cdots,m$，$M>0$），则 $\\left|\\sum_{k=1}^{m}\\alpha_k\\beta_k\\right|\\le M(|\\alpha_1|+2|\\alpha_m|)$。",
            "证明：由阿贝尔变换式，$\\left|\\sum\\alpha_k\\beta_k\\right|\\le\\sum_{k=1}^{m-1}|\\alpha_k-\\alpha_{k+1}||B_k|+|\\alpha_m||B_m|\\le M\\sum_{k=1}^{m-1}|\\alpha_k-\\alpha_{k+1}|+M|\\alpha_m|$。因为 $\\{\\alpha_k\\}$ 单调，所有 $(\\alpha_k-\\alpha_{k+1})$ 同号，故 $\\sum_{k=1}^{m-1}|\\alpha_k-\\alpha_{k+1}|=|\\alpha_1-\\alpha_m|\\le|\\alpha_1|+|\\alpha_m|$，代入即得。",
            "把 $\\sum\\alpha_k\\beta_k$ 理解为线性组合：阿贝尔引理只要求 $\\{\\alpha_k\\}$ 单调，对 $\\{\\beta_k\\}$ 本身无要求，只要求其部分和有界。由于 $\\{\\beta_k\\}$ 只有有限多项，其部分和必有上界。"
          ],
          "formulas": [
            "\\left|\\sum_{k=1}^{n}\\beta_k\\right|\\le M\\ (\\forall n),\\ \\{\\alpha_k\\}\\ \\text{单调}\\ \\Rightarrow\\ \\left|\\sum_{k=1}^{m}\\alpha_k\\beta_k\\right|\\le M(|\\alpha_1|+2|\\alpha_m|)",
            "\\sum_{k=1}^{m-1}|\\alpha_k-\\alpha_{k+1}|=|\\alpha_1-\\alpha_m|"
          ],
          "source": "chap10-3.pdf",
          "pages": "第 19 页"
        },
        {
          "id": "pc-10-3-14",
          "sectionId": "pk-10-3",
          "kind": "theorem",
          "title": "定理 1.5：狄利克雷判别法",
          "brief": "对 $\\sum a_kb_k$，若 $\\{a_k\\}$ 单调且 $a_k\\to0$，$\\sum b_k$ 的部分和序列有界，则 $\\sum a_kb_k$ 收敛。莱布尼茨判别法是其特例。",
          "body": [
            "考虑形如 $\\sum_{k=1}^{\\infty}a_kb_k$ 的任意项级数。若 ① 数列 $\\{a_k\\}$ 单调（递增或递减），且 $\\lim_{k\\to\\infty}a_k=0$；② 级数 $\\sum b_k$ 的部分和序列有界，即存在 $M>0$ 使 $\\left|\\sum_{k=1}^{n}b_k\\right|\\le M$（$\\forall n$），则级数 $\\sum a_kb_k$ 收敛。",
            "证明：对任意自然数 $n$、$p$，令 $\\alpha_i=a_{n+i}$，$\\beta_i=b_{n+i}$（$i=1,\\dots,p$），由阿贝尔引理，$\\left|\\sum_{k=n+1}^{n+p}a_kb_k\\right|\\le M(|a_{n+1}|+2|a_{n+p}|)$。由 $\\lim a_k=0$，对任意 $\\varepsilon>0$ 存在 $N$，当 $n>N$ 时 $|a_{n+1}|$ 与 $|a_{n+p}|$ 都充分小，使上式右端小于 $\\varepsilon$，于是 $\\left|\\sum_{k=n+1}^{n+p}a_kb_k\\right|<\\varepsilon$，由柯西准则知级数收敛。",
            "莱布尼茨判别法是狄利克雷判别法的特殊情形：取 $b_n=(-1)^{n-1}$，则级数 $\\sum(-1)^{n-1}$ 的部分和在 1 与 0 之间摆动，虽不收敛但有界，满足条件 ②。",
            "与阿贝尔判别法不同，这里不要求 $\\{a_k\\}$ 有界之外的更多信息，只要求单调趋于 0。"
          ],
          "formulas": [
            "\\{a_k\\}\\ \\text{单调},\\ a_k\\to0,\\ \\left|\\sum_{k=1}^{n}b_k\\right|\\le M\\ \\Rightarrow\\ \\sum_{k=1}^{\\infty}a_kb_k\\ \\text{收敛}",
            "\\left|\\sum_{k=n+1}^{n+p}a_kb_k\\right|\\le M(|a_{n+1}|+2|a_{n+p}|)"
          ],
          "exampleIds": [
            "pe-10-3-09",
            "pe-10-3-10"
          ],
          "source": "chap10-3.pdf",
          "pages": "第 20–21 页"
        },
        {
          "id": "pc-10-3-15",
          "sectionId": "pk-10-3",
          "kind": "theorem",
          "title": "定理 1.6：阿贝尔判别法",
          "brief": "对 $\\sum a_kb_k$，若 $\\{a_k\\}$ 单调有界，$\\sum b_k$ 收敛，则 $\\sum a_kb_k$ 收敛。",
          "body": [
            "若 ① 数列 $\\{a_k\\}$ 单调有界；② 级数 $\\sum b_k$ 收敛，则级数 $\\sum_{k=1}^{\\infty}a_kb_k$ 收敛。",
            "证明：由 $\\{a_k\\}$ 单调有界，设 $\\lim a_k=a$，则 $a_kb_k=(a_k-a)b_k+ab_k$。数列 $\\{a_k-a\\}$ 单调且趋于 0，而 $\\sum b_k$ 收敛蕴含其部分和序列有界，由狄利克雷判别法 $\\sum(a_k-a)b_k$ 收敛；又收敛级数乘以非零常数仍收敛，$\\sum ab_k$ 收敛，故 $\\sum a_kb_k$ 收敛。",
            "与狄利克雷判别法不同，这里只要求 $\\{a_k\\}$ 单调有界，不要求趋于 0；条件 ② 比狄利克雷判别法的“部分和有界”更强。"
          ],
          "formulas": [
            "\\{a_k\\}\\ \\text{单调有界},\\ \\sum b_k\\ \\text{收敛}\\ \\Rightarrow\\ \\sum_{k=1}^{\\infty}a_kb_k\\ \\text{收敛}",
            "a_kb_k=(a_k-a)b_k+ab_k"
          ],
          "exampleIds": [
            "pe-10-3-08"
          ],
          "source": "chap10-3.pdf",
          "pages": "第 21 页"
        }
      ],
      "examples": [
        {
          "id": "pe-10-3-01",
          "sectionId": "pk-10-3",
          "label": "例 1",
          "problem": "证明交错 $p$ 级数 $\\sum_{n=1}^{\\infty}(-1)^{n-1}\\dfrac{1}{n^p}=\\dfrac{1}{1^p}-\\dfrac{1}{2^p}+\\dfrac{1}{3^p}-\\cdots$ 对任意 $p>0$ 都收敛，并用莱布尼茨误差估计验证 $p=1$ 时前 5 项的部分和近似。",
          "solution": [
            "验证莱布尼茨判别法的条件：$u_n=\\dfrac{1}{n^p}>\\dfrac{1}{(n+1)^p}=u_{n+1}$，且 $\\lim u_n=\\lim\\dfrac{1}{n^p}=0$，故级数收敛。",
            "由莱布尼茨误差估计：$|r_n|=|S-S_n|\\le u_{n+1}=\\dfrac{1}{(n+1)^p}$。",
            "取 $p=1$（调和交错级数 $1-\\dfrac12+\\dfrac13-\\dfrac14+\\cdots=\\ln2$），前 5 项部分和 $S_5=1-\\dfrac12+\\dfrac13-\\dfrac14+\\dfrac15\\approx0.7833$，误差估计 $|r_5|=|S-S_5|\\le\\dfrac16\\approx0.1667$，而实际误差 $|\\ln2-S_5|\\approx0.0902\\le0.1667$。莱布尼茨估计是可靠的。"
          ],
          "answer": "对任意 $p>0$ 收敛，且 $|r_n|\\le\\dfrac{1}{(n+1)^p}$；$p=1$ 时 $|r_5|\\le\\dfrac16\\approx0.1667$",
          "source": "chap10-3.pdf",
          "pages": "第 5 页"
        },
        {
          "id": "pe-10-3-02",
          "sectionId": "pk-10-3",
          "label": "例 2",
          "problem": "讨论级数 $\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n-1}}{n^{1+\\frac1n}}$ 的敛散性。",
          "solution": [
            "设 $u_n=\\dfrac{1}{n^{1+\\frac1n}}$，则 $\\lim u_n=0$。",
            "为证 $\\{u_n\\}$ 单调递减，引入辅助函数 $g(x)=x^{1+\\frac1x}=e^{(1+\\frac1x)\\ln x}$，求导得 $g'(x)=e^{(1+\\frac1x)\\ln x}\\cdot\\dfrac{x+1-\\ln x}{x^2}$。当 $x\\ge1$ 时 $x+1-\\ln x>0$，故 $g'(x)>0$，$g(x)$ 单调递增，从而 $u_n=\\dfrac{1}{g(n)}$ 单调递减。",
            "由莱布尼茨判别法知级数收敛。"
          ],
          "answer": "收敛",
          "source": "chap10-3.pdf",
          "pages": "第 6 页"
        },
        {
          "id": "pe-10-3-03",
          "sectionId": "pk-10-3",
          "label": "例 3",
          "problem": "讨论级数 $1+\\dfrac12+\\dfrac13-\\dfrac14-\\dfrac15-\\dfrac16+\\dfrac17+\\dfrac18+\\dfrac19+\\cdots$ 的敛散性。",
          "solution": [
            "该级数不是交错级数，不能直接使用定理 1.1。从第一项起每相邻三项加括号，得新级数 $\\sum_{k=1}^{\\infty}(-1)^{k-1}v_k$，其中 $v_1=1+\\dfrac12+\\dfrac13>0$，$v_2=\\dfrac14+\\dfrac15+\\dfrac16>0$，$v_k=\\dfrac{1}{3k-2}+\\dfrac{1}{3k-1}+\\dfrac{1}{3k}>0$。",
            "级数 $\\sum(-1)^{k-1}v_k$ 是交错级数，显然 $v_{k+1}\\le v_k$ 且 $\\lim v_k=0$，满足定理 1.1 的条件，故收敛。",
            "设原级数部分和为 $S_n$，加括号后部分和为 $\\sigma_n$，则 $\\sigma_n=S_{3n}$，故 $\\lim S_{3n}=S$ 存在。",
            "设原级数通项为 $u_n$，则 $S_{3n+1}=S_{3n}+u_{3n+1}=S_{3n}+(-1)^n\\dfrac{1}{3n+1}\\to S$，$S_{3n+2}=S_{3n}+(-1)^n\\left(\\dfrac{1}{3n+1}+\\dfrac{1}{3n+2}\\right)\\to S$。由模 3 子列判敛，$\\lim S_n=S$，级数收敛。"
          ],
          "answer": "收敛",
          "source": "chap10-3.pdf",
          "pages": "第 6–7 页"
        },
        {
          "id": "pe-10-3-04",
          "sectionId": "pk-10-3",
          "label": "例 4",
          "problem": "证明级数 $1+\\dfrac12-\\dfrac13-\\dfrac14+\\dfrac15+\\dfrac16-\\dfrac17-\\dfrac18+\\cdots$ 收敛。",
          "solution": [
            "每相邻两项加括号：$(u_1+u_2)+(u_3+u_4)+(u_5+u_6)+\\cdots$，其中 $v_k=u_{2k-1}+u_{2k}=\\dfrac{1}{2k-1}+\\dfrac{1}{2k}$，加括号后级数变为交错级数 $\\sum_{k=1}^{\\infty}(-1)^{k-1}v_k$。",
            "$v_k=\\dfrac{1}{2k-1}+\\dfrac{1}{2k}\\to0$，且 $v_{k+1}-v_k=\\left(\\dfrac{1}{2k+1}+\\dfrac{1}{2k+2}\\right)-\\left(\\dfrac{1}{2k-1}+\\dfrac{1}{2k}\\right)<0$（因为 $\\dfrac{1}{2k+1}<\\dfrac{1}{2k-1}$ 且 $\\dfrac{1}{2k+2}<\\dfrac{1}{2k}$），即 $v_{k+1}<v_k$。故 $\\{v_k\\}$ 满足莱布尼茨判别法的条件，$\\sum(-1)^{k-1}v_k$ 收敛。",
            "设原级数部分和为 $S_n$，加括号后级数部分和为 $\\sigma_n$，则 $S_{2n}=\\sum_{j=1}^{2n}u_j=\\sum_{k=1}^{n}(u_{2k-1}+u_{2k})=\\sum_{k=1}^{n}(-1)^{k-1}v_k=\\sigma_n$，故 $\\lim S_{2n}=S$。",
            "又 $S_{2n+1}=S_{2n}+u_{2n+1}=\\sigma_n+(-1)^n\\dfrac{1}{2n+1}\\to S$，故 $\\lim S_n=S$，级数收敛。"
          ],
          "answer": "收敛",
          "source": "chap10-3.pdf",
          "pages": "第 8–9 页"
        },
        {
          "id": "pe-10-3-05",
          "sectionId": "pk-10-3",
          "label": "例 5",
          "problem": "判断下列级数的敛散性：(1) $\\sum_{n=1}^{\\infty}\\dfrac{\\sin n\\alpha}{(\\ln10)^n}$（$\\alpha$ 为常数）；(2) $\\sum_{n=1}^{\\infty}n\\sin\\dfrac{(-1)^n}{n^3}$。",
          "solution": [
            "(1) 因为 $10>e^2$，$\\ln10>2$，故 $\\left|\\dfrac{\\sin n\\alpha}{(\\ln10)^n}\\right|\\le\\dfrac{1}{(\\ln10)^n}<\\dfrac{1}{2^n}$，而 $\\sum\\dfrac{1}{2^n}$ 收敛，由比较判别法，原级数绝对收敛。",
            "(2) 利用基本不等式 $|\\sin x|<|x|$，有 $\\left|n\\sin\\dfrac{(-1)^n}{n^3}\\right|\\le n\\cdot\\dfrac{1}{n^3}=\\dfrac{1}{n^2}$，而 $\\sum\\dfrac{1}{n^2}$ 收敛，由比较判别法，原级数绝对收敛。"
          ],
          "answer": "(1)(2) 均绝对收敛",
          "source": "chap10-3.pdf",
          "pages": "第 13 页"
        },
        {
          "id": "pe-10-3-06",
          "sectionId": "pk-10-3",
          "label": "例 6",
          "problem": "证明级数 $1+\\sum_{n=1}^{\\infty}\\dfrac{x^n}{n!}$ 对任意 $x\\in\\mathbb{R}$ 收敛。",
          "solution": [
            "当 $x=0$ 时显然收敛。当 $x\\ne0$ 时，令 $u_n=\\left|\\dfrac{x^n}{n!}\\right|$，由达朗贝尔判别法，$\\lim\\dfrac{u_{n+1}}{u_n}=\\lim\\dfrac{|x|}{n+1}=0<1$。",
            "故级数绝对收敛，从而收敛。"
          ],
          "answer": "对任意 $x\\in\\mathbb{R}$ 绝对收敛",
          "source": "chap10-3.pdf",
          "pages": "第 13 页",
          "editorNote": "讲义脚注：注意这类级数的写法，它把首项 1 单独写在一边。"
        },
        {
          "id": "pe-10-3-07",
          "sectionId": "pk-10-3",
          "label": "例 7",
          "problem": "讨论级数 $\\sum_{n=1}^{\\infty}\\dfrac{a^n}{1+a^{2n}}$（$a$ 为常数）何时绝对收敛，何时发散。",
          "solution": [
            "记 $r_n=\\left|\\dfrac{u_{n+1}}{u_n}\\right|=|a|\\dfrac{1+|a|^{2n}}{1+|a|^{2n+2}}$。",
            "当 $|a|<1$ 时，$|a|^{2n}\\to0$，因此 $r_n\\to|a|\\cdot\\dfrac{1}{1}=|a|$。",
            "当 $|a|>1$ 时，将分子分母都提取出 $|a|^{2n}$ 和 $|a|^{2n+2}$：$r_n=|a|\\dfrac{|a|^{2n}(|a|^{-2n}+1)}{|a|^{2n+2}(|a|^{-2n-2}+1)}=\\dfrac{1}{|a|}\\cdot\\dfrac{|a|^{-2n}+1}{|a|^{-2n-2}+1}\\to\\dfrac{1}{|a|}$。",
            "综上 $\\lim\\left|\\dfrac{u_{n+1}}{u_n}\\right|=\\begin{cases}|a|, & |a|<1,\\\\ \\dfrac{1}{|a|}, & |a|>1,\\end{cases}$ 该极限都小于 1，由比值判别法 $\\sum|u_n|$ 收敛，即原级数绝对收敛。",
            "当 $a=1$ 时，$u_n=\\dfrac12\\not\\to0$，级数发散；当 $a=-1$ 时，$u_n=\\dfrac{(-1)^n}{2}\\not\\to0$，级数也发散。"
          ],
          "answer": "$|a|\\ne1$ 时绝对收敛，$|a|=1$ 时发散",
          "source": "chap10-3.pdf",
          "pages": "第 13–14 页"
        },
        {
          "id": "pe-10-3-08",
          "sectionId": "pk-10-3",
          "label": "例 8",
          "problem": "证明：若 $\\sum u_k$ 收敛，则 $\\sum\\left(1+\\dfrac1k\\right)^k u_k$ 收敛。",
          "solution": [
            "令 $a_k=\\left(1+\\dfrac1k\\right)^k$，$b_k=u_k$。数列 $\\left\\{\\left(1+\\dfrac1k\\right)^k\\right\\}$ 单调递增且以 $e$ 为极限，故单调有界；又 $\\sum u_k$ 收敛。",
            "利用阿贝尔判别法，$\\sum\\left(1+\\dfrac1k\\right)^k u_k$ 收敛。"
          ],
          "answer": "由阿贝尔判别法，级数收敛",
          "source": "chap10-3.pdf",
          "pages": "第 21–22 页"
        },
        {
          "id": "pe-10-3-09",
          "sectionId": "pk-10-3",
          "label": "例 9",
          "problem": "若数列 $\\{a_k\\}$ 单调递减趋于 0，讨论级数 $\\sum_{k=1}^{\\infty}a_k\\cos k\\varphi$ 的敛散性。",
          "solution": [
            "利用三角恒等式 $\\sum_{k=1}^{n}\\cos(k\\varphi)=\\dfrac{\\sin\\left(\\left(n+\\frac12\\right)\\varphi\\right)}{2\\sin(\\varphi/2)}-\\dfrac12$。",
            "当 $\\sin(\\varphi/2)=0$，即 $\\varphi=2n\\pi$ 时，$\\cos k\\varphi=1$，级数成为 $\\sum a_k$，敛散性不定。",
            "当 $\\sin(\\varphi/2)\\ne0$ 时，部分和 $|B_n|=\\left|\\sum_{k=1}^{n}\\cos(k\\varphi)\\right|\\le\\dfrac{1}{2|\\sin(\\varphi/2)|}+\\dfrac12$ 有界，由狄利克雷判别法，级数收敛。"
          ],
          "answer": "$\\varphi=2n\\pi$ 时敛散性不定；$\\varphi\\ne2n\\pi$ 时收敛",
          "source": "chap10-3.pdf",
          "pages": "第 22 页",
          "editorNote": "该三角恒等式超纲。关于 $\\sum a_k\\sin k\\varphi$ 的讨论从略；仅保留其结论：$\\sum\\dfrac{\\cos n\\varphi}{n^p}$（$\\varphi\\ne2n\\pi$，$p>0$）与 $\\sum\\dfrac{\\sin n\\varphi}{n^p}$（$p>0$，任意 $\\varphi$）均收敛。"
        },
        {
          "id": "pe-10-3-10",
          "sectionId": "pk-10-3",
          "label": "例 10",
          "problem": "证明：级数 $\\sum_{n=1}^{\\infty}\\dfrac{\\sin n\\varphi}{n^p}$（其中 $\\varphi\\ne k\\pi$，$k\\in\\mathbb{Z}$）当 $p>1$ 时绝对收敛，当 $0<p\\le1$ 时条件收敛。",
          "solution": [
            "(1) 当 $p>1$ 时，$\\left|\\dfrac{\\sin n\\varphi}{n^p}\\right|\\le\\dfrac{1}{n^p}$，由比较判别法，$\\sum\\left|\\dfrac{\\sin n\\varphi}{n^p}\\right|$ 收敛，故级数绝对收敛。",
            "(2) 当 $0<p\\le1$ 时，考虑 $\\sum\\left|\\dfrac{\\sin n\\varphi}{n^p}\\right|$。由 $\\sin^2 n\\varphi=\\dfrac{1-\\cos2n\\varphi}{2}$，$\\left|\\dfrac{\\sin n\\varphi}{n^p}\\right|\\ge\\dfrac{\\sin^2 n\\varphi}{n^p}=\\dfrac{1}{2n^p}-\\dfrac{\\cos2n\\varphi}{2n^p}$。其中 $\\sum\\dfrac{1}{2n^p}$ 发散（$0<p\\le1$），$\\sum\\dfrac{\\cos2n\\varphi}{2n^p}$ 收敛（由例 9，$2\\varphi\\ne2n\\pi$），故由“发散 + 收敛 = 发散”知 $\\sum\\left|\\dfrac{\\sin n\\varphi}{n^p}\\right|$ 发散，级数条件收敛。",
            "所用引理：设 $\\sum a_n$ 发散，$\\sum b_n$ 收敛，则 $\\sum(a_n+b_n)$ 必定发散。证明：记部分和为 $A_N$、$B_N$、$S_N=A_N+B_N$。若 $\\sum(a_n+b_n)$ 收敛即 $S_N\\to S$，又 $B_N\\to L$，则 $A_N=S_N-B_N\\to S-L$，说明 $\\sum a_n$ 收敛，与假设矛盾。",
            "级数本身收敛由例 9 的结论（$\\sum\\dfrac{\\sin n\\varphi}{n^p}$ 对 $p>0$、任意 $\\varphi$ 收敛）给出。"
          ],
          "answer": "$p>1$ 绝对收敛；$0<p\\le1$ 条件收敛",
          "source": "chap10-3.pdf",
          "pages": "第 23–24 页"
        }
      ]
    },
    {
      "id": "pk-10-4",
      "chapterId": "pk-ch10",
      "number": "10.4",
      "title": "函数项级数",
      "intro": "本节把数项级数推广到函数项级数：先引入收敛点、收敛域与和函数的概念，再通过对部分和函数序列的讨论建立一致收敛性——它要求收敛速度对一切 $x$ 一致（$N$ 只依赖 $\\varepsilon$）。给出一致收敛的充分条件（趋于零的数列控制）与非一致收敛的点列判别法，然后讨论函数项级数一致收敛的必要条件、柯西准则、魏尔斯特拉斯强级数判别法，以及基于一致有界概念的狄利克雷判别法与阿贝尔判别法；最后证明一致收敛级数的三大性质：和函数连续（极限与求和可交换）、逐项积分与逐项求导，并用于求 $\\ln(1+x)$ 的幂级数展开等。",
      "sources": [
        "chap10-4.pdf"
      ],
      "cards": [
        {
          "id": "pc-10-4-01",
          "sectionId": "pk-10-4",
          "kind": "definition",
          "title": "函数项级数、收敛点、收敛域与和函数",
          "brief": "定义在集合 $D$ 上的函数列 $u_n(x)$ 形式求和得函数项级数 $\\sum u_n(x)$；使数项级数 $\\sum u_n(x_0)$ 收敛的点称为收敛点，收敛点全体为收敛域 $X$，其上定义和函数 $S(x)$。",
          "body": [
            "设 $u_n(x)$（$n=1,2,\\cdots$）是定义在集合 $D$ 上的函数，则 $\\sum_{n=1}^{\\infty}u_n(x)=u_1(x)+u_2(x)+\\cdots+u_n(x)+\\cdots$ 称为函数项级数。",
            "对取定的 $x_0\\in D$，得到数项级数 $\\sum_{n=1}^{\\infty}u_n(x_0)$：若收敛，称 $x_0$ 为收敛点；若发散，称 $x_0$ 为发散点。收敛点的全体称为收敛域，记为 $X$；发散点的全体称为发散域。",
            "在收敛域 $X$ 上定义和函数 $S(x)=\\sum_{n=1}^{\\infty}u_n(x)$。",
            "注意：函数项级数的收敛域与每一项的定义域可以不同。例如 $\\sum_{n=0}^{\\infty}x^n$ 每项都在 $(-\\infty,+\\infty)$ 上有定义，但收敛域仅为 $(-1,1)$。"
          ],
          "formulas": [
            "\\sum_{n=1}^{\\infty}u_n(x)=u_1(x)+u_2(x)+\\cdots+u_n(x)+\\cdots",
            "X=\\left\\{x\\in D:\\ \\sum_{n=1}^{\\infty}u_n(x)\\ \\text{收敛}\\right\\},\\qquad S(x)=\\sum_{n=1}^{\\infty}u_n(x)\\ (x\\in X)"
          ],
          "exampleIds": [
            "pe-10-4-01",
            "pe-10-4-02"
          ],
          "source": "chap10-4.pdf",
          "pages": "第 3 页"
        },
        {
          "id": "pc-10-4-02",
          "sectionId": "pk-10-4",
          "kind": "definition",
          "title": "函数序列与点收敛",
          "brief": "函数序列 $\\{f_n(x)\\}$ 在每点 $x_0$ 处给出数列 $\\{f_n(x_0)\\}$，其极限存在即点收敛；收敛域上定义极限函数。函数项级数的收敛域与和函数就是其部分和函数序列的收敛域与极限函数。",
          "body": [
            "给定函数序列 $\\{f_n(x)\\mid n=1,2,\\cdots\\}$，每个 $f_n$ 定义在集合 $D$ 上，例如 $f_n(x)=x^n$。对 $x_0\\in D$ 得到数列 $\\{f_n(x_0)\\}$，若其极限存在，则称函数序列在 $x_0$ 处收敛（点收敛）。",
            "收敛域 $X=\\{x\\in D\\mid\\lim_{n\\to\\infty}f_n(x)\\ \\text{存在（为有限值）}\\}$；在 $X$ 上定义 $f(x):=\\lim_{n\\to\\infty}f_n(x)$，称 $f:X\\to\\mathbb{R}$ 为极限函数。",
            "对函数项级数 $\\sum_{n=1}^{\\infty}u_n(x)$，定义部分和函数序列 $S_N(x)=\\sum_{n=1}^{N}u_n(x)$。级数的收敛域就是 $\\{S_N(x)\\}$ 的收敛域，和函数就是 $\\{S_N(x)\\}$ 的极限函数：$S(x)=\\lim_{N\\to\\infty}S_N(x)$。要理清“数项序列—数项级数—部分和序列”之间的关系。",
            "图示（文字概述）：图 10.2 画出曲线 $f_1(x)=x$、$f_2(x)=x^2$、$f_n(x)=x^n$，都从 $(0,0)$ 出发汇于 $(1,1)$，底部阴影带为 $0\\le y\\le\\varepsilon$——靠近 $x=1$ 处曲线迟迟不进入带内；图 10.3 画出钟形曲线 $g_n(x)$，均过 $(0,0)$ 与 $(1,0)$，峰值依次递减（$g_1$ 峰值为 $\\frac14$），最终整条曲线落入高度 $\\varepsilon$ 的阴影带内。"
          ],
          "formulas": [
            "S_N(x)=\\sum_{n=1}^{N}u_n(x),\\qquad S(x)=\\lim_{N\\to\\infty}S_N(x)\\ (x\\in X)"
          ],
          "source": "chap10-4.pdf",
          "pages": "第 4–5 页"
        },
        {
          "id": "pc-10-4-03",
          "sectionId": "pk-10-4",
          "kind": "definition",
          "title": "定义 1.1：函数序列的一致收敛",
          "brief": "$\\{f_n\\}$ 在 $X$ 上点收敛于 $f$，且 $\\forall\\varepsilon>0$ 存在只与 $\\varepsilon$ 有关的 $N$，使 $n>N$ 时对一切 $x\\in X$ 有 $|f_n(x)-f(x)|<\\varepsilon$，则称一致收敛。一致收敛必点收敛，反之不然。",
          "body": [
            "点收敛中不同点的收敛速度可以不同。例如 $f_n(x)=x^n$（$0<x<1$）收敛于 $f\\equiv0$，要使 $r_n(x)=x^n<\\varepsilon$ 需要 $N\\ge\\left[\\dfrac{\\ln\\varepsilon}{\\ln x}\\right]+1$，$N$ 依赖于 $x$，找不到对所有 $x$ 同时适用的 $N$；而 $g_n(x)=x^n(1-x)^n$ 满足 $|g_n(x)|\\le\\dfrac{1}{4^n}$，可找到与 $x$ 无关的 $N$。",
            "定义 1.1：设 $\\{f_n(x)\\}$ 在集合 $X$ 上有定义且点收敛于 $f(x)$。若对任意 $\\varepsilon>0$，存在只与 $\\varepsilon$ 有关的自然数 $N$，使当 $n>N$ 时对一切 $x\\in X$ 都有 $|f_n(x)-f(x)|<\\varepsilon$，则称 $\\{f_n\\}$ 在 $X$ 上一致收敛于 $f$。逻辑形式：$\\forall\\varepsilon>0,\\exists N,\\forall n>N,\\forall x\\in X:|f_n(x)-f(x)|<\\varepsilon$。",
            "对比点收敛：$\\forall x\\in X,\\forall\\varepsilon>0,\\exists N,\\forall n>N:|f_n(x)-f(x)|<\\varepsilon$，这里的 $N$ 可以依赖于 $x$。一致收敛的要求是把 $\\forall x$ 放到 $\\exists N$ 之后。故一致收敛 $\\Rightarrow$ 点收敛，点收敛 $\\nRightarrow$ 一致收敛。",
            "几何意义（图 1、图 10.4 文字概述）：对任意 $\\varepsilon>0$ 存在 $N$，当 $n>N$ 时曲线 $y=f_n(x)$ 全部落在以 $y=f(x)$ 为中心、上下边界为 $f(x)\\pm\\varepsilon$、宽度 $2\\varepsilon$ 的带形区域内；图 10.5 中在 $x=1$ 附近急剧上升的 $f_n$ 超出带形区域，即不一致收敛。图 2 则显示连续函数序列 $f_n(x)=\\sin^n x$ 点收敛但极限函数不连续。",
            "常函数序列：若 $f_n(x)=a_n$ 为常函数，则一致收敛等价于数列 $a_n\\to A$。若不特别强调，“收敛”一词指点收敛。"
          ],
          "formulas": [
            "\\text{一致收敛}:\\ \\forall\\varepsilon>0,\\ \\exists N,\\ \\forall n>N,\\ \\forall x\\in X:\\ |f_n(x)-f(x)|<\\varepsilon",
            "\\text{点收敛}:\\ \\forall x\\in X,\\ \\forall\\varepsilon>0,\\ \\exists N,\\ \\forall n>N:\\ |f_n(x)-f(x)|<\\varepsilon"
          ],
          "exampleIds": [
            "pe-10-4-03",
            "pe-10-4-04"
          ],
          "source": "chap10-4.pdf",
          "pages": "第 6–9 页"
        },
        {
          "id": "pc-10-4-04",
          "sectionId": "pk-10-4",
          "kind": "theorem",
          "title": "命题 1.1：一致收敛的充分条件（趋于零的数列控制）",
          "brief": "若存在非负数列 $a_n\\to0$，使 $n$ 充分大时 $|f_n(x)-f(x)|\\le a_n$ 对一切 $x\\in X$ 成立，则 $\\{f_n\\}$ 在 $X$ 上一致收敛于 $f$。等价形式：$\\sup_{x\\in X}|f_n(x)-f(x)|\\le a_n$。",
          "body": [
            "命题 1.1：设 $\\{f_n(x)\\}$ 在区间 $X$ 上点收敛于 $f(x)$。若存在非负数列 $\\{a_n\\}$，$a_n\\to0$，使当 $n\\ge N_0$ 时 $|f_n(x)-f(x)|\\le a_n$ 对一切 $x\\in X$ 成立，则 $\\{f_n\\}$ 在 $X$ 上一致收敛于 $f$。",
            "证明：由 $a_n\\to0$，对任给 $\\varepsilon>0$ 存在 $N_1$ 使 $n\\ge N_1$ 时 $a_n<\\varepsilon$。取 $N=\\max\\{N_0,N_1\\}$，则当 $n>N$ 时 $|f_n(x)-f(x)|\\le a_n<\\varepsilon$ 对一切 $x\\in X$ 成立，即一致收敛。",
            "这是证明一致收敛最常用的方法：把余项用与 $x$ 无关的无穷小数列控制住。"
          ],
          "formulas": [
            "|f_n(x)-f(x)|\\le a_n\\ (\\forall x\\in X,\\ n\\ge N_0),\\quad a_n\\to0\\ \\Rightarrow\\ f_n\\rightrightarrows f",
            "\\sup_{x\\in X}|f_n(x)-f(x)|\\le a_n\\to0"
          ],
          "exampleIds": [
            "pe-10-4-05",
            "pe-10-4-07"
          ],
          "source": "chap10-4.pdf",
          "pages": "第 11–12 页"
        },
        {
          "id": "pc-10-4-05",
          "sectionId": "pk-10-4",
          "kind": "theorem",
          "title": "命题 1.2 与命题 1.3：非一致收敛的充分条件",
          "brief": "若存在点列 $\\{x_n\\}\\subset X$ 使 $|f_n(x_n)-f(x_n)|\\ge l>0$（命题 1.2），或 $f_n(x_n)-f(x_n)\\to k\\ne0$（命题 1.3），则 $\\{f_n\\}$ 在 $X$ 上不一致收敛。",
          "body": [
            "命题 1.2：若存在常数 $l>0$ 及点列 $\\{x_n\\}\\subset X$，使 $|f_n(x_n)-f(x_n)|\\ge l$，则 $\\{f_n\\}$ 在 $X$ 上不一致收敛。证明（反证法）：若一致收敛，对 $\\varepsilon=\\dfrac{l}{2}$ 存在 $N$，当 $n>N$ 时 $|f_n(x_n)-f(x_n)|<\\dfrac{l}{2}<l$，矛盾。",
            "命题 1.3：若存在点列 $\\{x_n\\}\\subset X$ 使 $f_n(x_n)-f(x_n)\\to k\\ne0$（$n\\to\\infty$），则 $\\{f_n\\}$ 在 $X$ 上不一致收敛。证明：$n$ 充分大时 $|f_n(x_n)-f(x_n)|\\ge\\dfrac{|k|}{2}>0$，由命题 1.2 即得。",
            "一致收敛性与集合 $X$ 有关：若 $X_1\\subset X_2$，在 $X_2$ 上一致收敛蕴含在 $X_1$ 上一致收敛，反之不然；逆否地，在某个集合上不一致收敛，则在包含它的更大集合上也不一致收敛。",
            "常用结论（牢记）：$f_n(x)=x^n$ 在 $(0,1)$ 上收敛于零函数但不一致收敛；对 $0<a<1$，$x^n$ 在 $(0,a)$ 上收敛于零函数且一致收敛。",
            "讨论函数序列是否一致收敛时，若未给出极限函数，需要先自己求出来。"
          ],
          "formulas": [
            "\\exists l>0,\\ \\exists\\{x_n\\}\\subset X:\\ |f_n(x_n)-f(x_n)|\\ge l\\ \\Rightarrow\\ \\text{不一致收敛}",
            "\\exists\\{x_n\\}\\subset X:\\ f_n(x_n)-f(x_n)\\to k\\ne0\\ \\Rightarrow\\ \\text{不一致收敛}"
          ],
          "exampleIds": [
            "pe-10-4-06",
            "pe-10-4-08"
          ],
          "source": "chap10-4.pdf",
          "pages": "第 12–14 页"
        },
        {
          "id": "pc-10-4-06",
          "sectionId": "pk-10-4",
          "kind": "definition",
          "title": "定义 1.2：函数项级数的一致收敛",
          "brief": "函数项级数的一致收敛由其部分和函数序列的一致收敛定义：$S_n(x)=\\sum_{k=1}^{n}u_k(x)$ 在 $X$ 上一致收敛，则称级数在 $X$ 上一致收敛。",
          "body": [
            "定义 1.2：设函数项级数 $\\sum_{k=1}^{\\infty}u_k(x)$ 的每一项在集合 $X$ 中有定义。若部分和函数序列 $S_n(x)=\\sum_{k=1}^{n}u_k(x)$ 在 $X$ 上一致收敛，则称级数在 $X$ 上一致收敛；若 $\\{S_n\\}$ 不一致收敛，则称级数不一致收敛。",
            "牢记：函数项级数的收敛/发散由部分和函数序列的点收敛/发散定义；一致收敛由部分和函数序列的一致收敛定义；和函数 $S(x)$ 是 $S_n(x)$ 的极限。一致收敛 $\\Rightarrow$ 点收敛，反之不然。",
            "常函数级数：数项级数 $\\sum a_k$ 可看作 $u_k(x)=a_k$ 的函数项级数。若 $\\sum a_k$ 收敛于 $A$，则该函数项级数一致收敛于常函数 $S(x)=A$；对常函数序列，一致收敛等价于通常的数列收敛，发散的数项级数作为函数项级数也不一致收敛。"
          ],
          "formulas": [
            "\\sum_{k=1}^{\\infty}u_k(x)\\ \\text{在}\\ X\\ \\text{上一致收敛}\\iff S_n(x)=\\sum_{k=1}^{n}u_k(x)\\ \\text{在}\\ X\\ \\text{上一致收敛}"
          ],
          "exampleIds": [
            "pe-10-4-09"
          ],
          "source": "chap10-4.pdf",
          "pages": "第 15–16 页"
        },
        {
          "id": "pc-10-4-07",
          "sectionId": "pk-10-4",
          "kind": "theorem",
          "title": "定理 1.1：一致收敛的必要条件——通项一致趋于零",
          "brief": "若 $\\sum u_n(x)$ 在 $X$ 上一致收敛，则通项函数序列 $u_n(x)$ 在 $X$ 上一致收敛于 0；但此条件不充分（如 $u_n=\\frac1n$）。",
          "body": [
            "定理 1.1：若函数项级数 $\\sum u_n(x)$ 在 $X$ 上一致收敛，则其通项函数序列 $\\{u_n(x)\\}$ 在 $X$ 上一致收敛于 0，即 $u_n(x)\\rightrightarrows0$（$x\\in X$，$n\\to\\infty$）。",
            "证明：设和函数为 $S(x)$，部分和 $S_n(x)$ 在 $X$ 上一致收敛于 $S(x)$，则 $u_n(x)=S_n(x)-S_{n-1}(x)$ 一致地趋于 $S(x)-S(x)=0$。",
            "必要条件不是充分条件：$u_n(x)=\\dfrac1n$ 一致收敛于 0，但级数 $\\sum\\dfrac1n$ 发散。",
            "用途：若通项不一致趋于零，立即断言级数不一致收敛。"
          ],
          "formulas": [
            "\\sum u_n(x)\\ \\text{在}\\ X\\ \\text{上一致收敛}\\ \\Rightarrow\\ u_n(x)\\rightrightarrows0\\ (x\\in X)"
          ],
          "exampleIds": [
            "pe-10-4-10",
            "pe-10-4-11"
          ],
          "source": "chap10-4.pdf",
          "pages": "第 17–18 页"
        },
        {
          "id": "pc-10-4-08",
          "sectionId": "pk-10-4",
          "kind": "theorem",
          "title": "定理 1.2：一致收敛的柯西准则",
          "brief": "$\\sum u_n(x)$ 在 $X$ 上一致收敛的充要条件：$\\forall\\varepsilon>0$，$\\exists N$，当 $n>N$ 时对一切 $x\\in X$ 及一切正整数 $p$，$\\left|\\sum_{k=n+1}^{n+p}u_k(x)\\right|<\\varepsilon$。",
          "body": [
            "定理 1.2：函数项级数 $\\sum_{n=1}^{\\infty}u_n(x)$ 在 $X$ 上一致收敛的充要条件是：对任意 $\\varepsilon>0$，存在 $N$，使当 $n>N$ 时，对一切 $x\\in X$ 及一切正整数 $p$，有 $\\left|\\sum_{k=n+1}^{n+p}u_k(x)\\right|<\\varepsilon$。",
            "必要性：设一致收敛于 $S(x)$，对任给 $\\varepsilon>0$ 存在 $N$ 使 $n>N$ 时 $|S_n(x)-S(x)|<\\dfrac{\\varepsilon}{2}$ 对一切 $x$ 成立，于是 $\\left|\\sum_{k=n+1}^{n+p}u_k(x)\\right|=|S_{n+p}(x)-S_n(x)|\\le|S_{n+p}(x)-S(x)|+|S_n(x)-S(x)|<\\varepsilon$。",
            "充分性：对取定的 $x_0\\in X$，数项级数 $\\sum u_k(x_0)$ 满足柯西收敛原理，故收敛，记和为 $S(x)$；在柯西条件中令 $p\\to\\infty$ 得 $|S(x)-S_n(x)|\\le\\varepsilon$（$n>N$，$x\\in X$），即 $S_n$ 一致收敛于 $S$。",
            "注释 1.2（否定形式）：级数在 $X$ 上不一致收敛，当且仅当 $\\exists\\varepsilon>0,\\forall N,\\exists n\\ge N,\\exists p,\\exists x\\in X:\\left|\\sum_{k=n+1}^{n+p}u_k(x)\\right|\\ge\\varepsilon$；把“$\\forall N,\\exists n\\ge N$”等价替换为“$\\forall n$”，即：存在 $\\varepsilon>0$，对每个 $n$ 都能找到 $p$ 与 $x$ 使该段和的绝对值不小于 $\\varepsilon$。"
          ],
          "formulas": [
            "\\forall\\varepsilon>0,\\ \\exists N,\\ \\forall n>N,\\ \\forall p\\ge1,\\ \\forall x\\in X:\\ \\left|\\sum_{k=n+1}^{n+p}u_k(x)\\right|<\\varepsilon",
            "\\text{不一致收敛}\\iff\\exists\\varepsilon>0,\\ \\forall n,\\ \\exists p,\\ \\exists x\\in X:\\ \\left|\\sum_{k=n+1}^{n+p}u_k(x)\\right|\\ge\\varepsilon"
          ],
          "exampleIds": [
            "pe-10-4-18"
          ],
          "source": "chap10-4.pdf",
          "pages": "第 18–19, 25 页"
        },
        {
          "id": "pc-10-4-09",
          "sectionId": "pk-10-4",
          "kind": "theorem",
          "title": "定理 1.3：强级数判别法（魏尔斯特拉斯 M 判别法）",
          "brief": "若对一切 $x\\in X$ 有 $|u_n(x)|\\le a_n$，且正项级数 $\\sum a_n$ 收敛，则 $\\sum u_n(x)$ 在 $X$ 上一致收敛；$\\sum a_n$ 称为强级数。",
          "body": [
            "定理 1.3（Weierstrass M-test）：若对一切 $x\\in X$，$|u_n(x)|\\le a_n$，且正项级数 $\\sum a_n$ 收敛，则函数项级数 $\\sum u_n(x)$ 在 $X$ 上一致收敛。称 $\\sum a_n$ 为强级数（优级数）。",
            "证明：因 $\\sum a_k$ 收敛，由柯西准则，对任给 $\\varepsilon>0$ 存在 $N$，使 $n>N$ 时对一切 $p$ 有 $\\sum_{k=n+1}^{n+p}a_k<\\varepsilon$。于是对一切 $x\\in X$，$\\left|\\sum_{k=n+1}^{n+p}u_k(x)\\right|\\le\\sum_{k=n+1}^{n+p}|u_k(x)|\\le\\sum_{k=n+1}^{n+p}a_k<\\varepsilon$，由定理 1.2 知一致收敛。",
            "常用技巧：求 $|u_n(x)|$ 在 $X$ 上的最大值（可用求导）作为 $a_n$；常用不等式 $|\\sin x|\\le|x|$ 与柯西–施瓦茨不等式 $|\\mathbf{u}\\cdot\\mathbf{v}|\\le\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|$ 需要背记。",
            "强级数判别法实质上只能判别通项加绝对值后仍一致收敛（绝对收敛型）的级数；更广泛的级数需要狄利克雷与阿贝尔判别法。"
          ],
          "formulas": [
            "|u_n(x)|\\le a_n\\ (\\forall x\\in X),\\quad \\sum a_n\\ \\text{收敛}\\ \\Rightarrow\\ \\sum u_n(x)\\ \\text{在}\\ X\\ \\text{上一致收敛}"
          ],
          "exampleIds": [
            "pe-10-4-12",
            "pe-10-4-13",
            "pe-10-4-14",
            "pe-10-4-15"
          ],
          "source": "chap10-4.pdf",
          "pages": "第 19–22 页"
        },
        {
          "id": "pc-10-4-10",
          "sectionId": "pk-10-4",
          "kind": "definition",
          "title": "定义 1.3：函数序列的一致有界",
          "brief": "若存在与 $n$、$x$ 都无关的 $M>0$，使对一切 $n$ 与一切 $x\\in X$ 有 $|f_n(x)|\\le M$，则称 $\\{f_n\\}$ 在 $X$ 上一致有界；逐点有界的界可以随 $x$ 变化。",
          "body": [
            "定义 1.3：设 $\\{f_n(x)\\}$ 定义在集合 $X$ 上。若 $\\exists M>0,\\forall n,\\forall x\\in X:|f_n(x)|\\le M$，则称 $\\{f_n\\}$ 在 $X$ 上一致有界。否定形式：$\\forall M>0,\\exists n,\\exists x\\in X:|f_n(x)|>M$。",
            "对比：$\\{f_n\\}$ 在一点 $x_0$ 处有界指存在 $M$ 使 $|f_n(x_0)|\\le M$ 对一切 $n$ 成立，不同点 $x_0$ 对应的 $M$ 可能不同；一致有界则保证对一切 $x\\in X$ 可取共同的 $M$（与 $x$ 无关）。",
            "与一致收敛类似，一致有界性也依赖于定义域 $X$ 的选择。"
          ],
          "formulas": [
            "\\exists M>0,\\ \\forall n\\in\\mathbb{N},\\ \\forall x\\in X:\\ |f_n(x)|\\le M"
          ],
          "exampleIds": [
            "pe-10-4-16"
          ],
          "source": "chap10-4.pdf",
          "pages": "第 22 页"
        },
        {
          "id": "pc-10-4-11",
          "sectionId": "pk-10-4",
          "kind": "theorem",
          "title": "定理 1.4：函数项级数的狄利克雷判别法",
          "brief": "若 $u_n(x)=a_n(x)b_n(x)$，其中对每个固定 $x$，$\\{a_n(x)\\}$ 对 $n$ 单调且 $a_n(x)$ 在 $X$ 上一致收敛于 0，$\\sum b_n(x)$ 的部分和序列在 $X$ 上一致有界，则 $\\sum a_n(x)b_n(x)$ 在 $X$ 上一致收敛。",
          "body": [
            "定理 1.4：设 $u_n(x)=a_n(x)b_n(x)$（$x\\in X$），满足：① 任意取定 $x\\in X$，数列 $\\{a_n(x)\\}$ 对 $n$ 单调，且函数序列 $\\{a_n(x)\\}$ 在 $X$ 上一致收敛于 0；② 级数 $\\sum b_n(x)$ 的部分和序列 $\\{B_n(x)\\}$ 在 $X$ 上一致有界。则 $\\sum a_n(x)b_n(x)$ 在 $X$ 上一致收敛。",
            "与数项级数的狄利克雷判别法对比：把“$a_n$ 趋于 0”换成“$a_n(x)$ 一致趋于 0”，把“$B_n$ 有界”换成“$B_n(x)$ 一致有界”，结论就升级为一致收敛。",
            "证明：由②存在 $M$ 使 $|B_n(x)|\\le M$ 对一切 $x$ 与 $n$ 成立，从而 $\\left|\\sum_{k=n+1}^{n+p}b_k(x)\\right|=|B_{n+p}(x)-B_n(x)|\\le2M$。对每个固定的 $x$，$\\{a_n(x)\\}$ 单调，由阿贝尔引理得 $\\left|\\sum_{k=n+1}^{n+p}a_k(x)b_k(x)\\right|\\le2M\\left(|a_{n+1}(x)|+2|a_{n+p}(x)|\\right)$。再由 $a_n(x)\\rightrightarrows0$，对任给 $\\varepsilon>0$ 存在 $N$，当 $n>N$ 时对一切 $x$ 有 $|a_n(x)|<\\dfrac{\\varepsilon}{6M}$，代入得该段和的绝对值 $<2M\\left(\\dfrac{\\varepsilon}{6M}+2\\cdot\\dfrac{\\varepsilon}{6M}\\right)=\\varepsilon$，由柯西准则知一致收敛。（讲义此处最后一个不等式的求和通项误写作 $a_n(x)b_n(x)$，应为 $a_k(x)b_k(x)$，已更正。）",
            "使用提示：实际应用中 $a_n(x)$ 或 $b_n(x)$ 常与 $x$ 无关，此时作为常函数序列处理，其“一致收敛”“一致有界”等价于普通数列的收敛、有界。"
          ],
          "formulas": [
            "a_n(x)\\ \\text{对}\\ n\\ \\text{单调},\\ a_n(x)\\rightrightarrows0,\\ |B_n(x)|\\le M\\ \\Rightarrow\\ \\sum a_n(x)b_n(x)\\ \\text{一致收敛}",
            "\\left|\\sum_{k=n+1}^{n+p}a_k(x)b_k(x)\\right|\\le2M\\left(|a_{n+1}(x)|+2|a_{n+p}(x)|\\right)"
          ],
          "exampleIds": [
            "pe-10-4-17",
            "pe-10-4-18"
          ],
          "source": "chap10-4.pdf",
          "pages": "第 23–24 页"
        },
        {
          "id": "pc-10-4-12",
          "sectionId": "pk-10-4",
          "kind": "theorem",
          "title": "定理 1.5：函数项级数的阿贝尔判别法",
          "brief": "若 $u_n(x)=a_n(x)b_n(x)$，其中对每个固定 $x$，$\\{a_n(x)\\}$ 对 $n$ 单调且在 $X$ 上一致有界，$\\sum b_n(x)$ 在 $X$ 上一致收敛，则 $\\sum a_n(x)b_n(x)$ 在 $X$ 上一致收敛。",
          "body": [
            "定理 1.5：设 $u_n(x)=a_n(x)b_n(x)$（$x\\in X$），满足：① 任意取定 $x\\in X$，数列 $\\{a_n(x)\\}$ 对 $n$ 单调，且 $\\{a_n(x)\\}$ 在 $X$ 上一致有界；② 级数 $\\sum b_n(x)$ 在 $X$ 上一致收敛。则 $\\sum a_n(x)b_n(x)$ 在 $X$ 上一致收敛。",
            "证明：由一致有界，存在 $M$ 使 $|a_n(x)|\\le M$ 对一切 $n$ 与 $x$ 成立。由②及柯西准则，任给 $\\varepsilon>0$ 存在 $N$，当 $n>N$ 时对任意 $p$ 及一切 $x$ 有 $\\left|\\sum_{k=n+1}^{n+p}b_k(x)\\right|\\le\\dfrac{\\varepsilon}{4M}$。对每个固定的 $x$，$\\{a_n(x)\\}$ 单调，由阿贝尔引理 $\\left|\\sum_{k=n+1}^{n+p}a_k(x)b_k(x)\\right|\\le\\dfrac{\\varepsilon}{4M}\\left(|a_{n+1}(x)|+2|a_{n+p}(x)|\\right)\\le\\dfrac{\\varepsilon}{4M}(M+2M)<\\varepsilon$，由柯西准则知一致收敛。",
            "与狄利克雷判别法的分工：狄利克雷要求 $a_n(x)$ 一致趋于 0、$b_n$ 的部分和一致有界；阿贝尔要求 $a_n(x)$ 一致有界、$\\sum b_n$ 一致收敛。"
          ],
          "formulas": [
            "a_n(x)\\ \\text{对}\\ n\\ \\text{单调且一致有界},\\ \\sum b_n(x)\\ \\text{一致收敛}\\ \\Rightarrow\\ \\sum a_n(x)b_n(x)\\ \\text{一致收敛}"
          ],
          "exampleIds": [
            "pe-10-4-19",
            "pe-10-4-20"
          ],
          "source": "chap10-4.pdf",
          "pages": "第 26 页"
        },
        {
          "id": "pc-10-4-13",
          "sectionId": "pk-10-4",
          "kind": "theorem",
          "title": "定理 1.6：和函数的连续性（极限与求和可交换）",
          "brief": "各项在 $[a,b]$ 上连续且级数一致收敛，则和函数 $S(x)$ 连续，且 $\\lim_{x\\to x_0}\\sum u_n(x)=\\sum\\lim_{x\\to x_0}u_n(x)$；区间可换为开区间或半开半闭区间。",
          "body": [
            "定理 1.6：设各项 $u_n(x)$ 在 $[a,b]$ 上连续，且 $\\sum_{n=1}^{\\infty}u_n(x)$ 在 $[a,b]$ 上一致收敛，和函数为 $S(x)$。则 ① $S(x)$ 在 $[a,b]$ 上连续，即 $\\lim_{x\\to x_0}S(x)=S(x_0)$；② 对任意 $x_0\\in[a,b]$ 可交换求和与取极限的次序：$\\lim_{x\\to x_0}\\sum_{n=1}^{\\infty}u_n(x)=\\sum_{n=1}^{\\infty}\\lim_{x\\to x_0}u_n(x)$。",
            "证明（$\\varepsilon/3$ 法）：任取 $x_0\\in[a,b]$。由一致收敛，对任给 $\\varepsilon>0$ 存在 $N$，当 $n>N$ 时对一切 $x$ 有 $|S_n(x)-S(x)|<\\varepsilon/3$；取定 $N_0>N$。由三角不等式 $|S(x)-S(x_0)|\\le|S(x)-S_{N_0}(x)|+|S_{N_0}(x)-S_{N_0}(x_0)|+|S_{N_0}(x_0)-S(x_0)|\\le|S_{N_0}(x)-S_{N_0}(x_0)|+\\dfrac{2\\varepsilon}{3}$。",
            "$S_{N_0}$ 是有限个连续函数之和，故连续，存在 $\\delta>0$ 使 $|x-x_0|<\\delta$（$x\\in[a,b]$）时 $|S_{N_0}(x)-S_{N_0}(x_0)|<\\varepsilon/3$，于是 $|S(x)-S(x_0)|<\\varepsilon$，即 $S$ 在 $x_0$ 连续。",
            "定理中的闭区间 $[a,b]$ 可以换成开区间或半开半闭区间，结论依然成立。这说明一致收敛且各项连续时，无穷求和与求极限可交换次序。"
          ],
          "formulas": [
            "\\lim_{x\\to x_0}\\sum_{n=1}^{\\infty}u_n(x)=\\sum_{n=1}^{\\infty}\\lim_{x\\to x_0}u_n(x)=S(x_0)"
          ],
          "exampleIds": [
            "pe-10-4-21",
            "pe-10-4-22"
          ],
          "source": "chap10-4.pdf",
          "pages": "第 27–29 页"
        },
        {
          "id": "pc-10-4-14",
          "sectionId": "pk-10-4",
          "kind": "corollary",
          "title": "推论 1.1：和函数连续是一致收敛的必要条件",
          "brief": "设 $X$ 是一区间，各项 $u_n(x)$ 在 $X$ 上连续，但和函数 $S(x)$ 在 $X$ 上不连续，则级数在 $X$ 上不一致收敛。",
          "body": [
            "定理 1.6 表明：和函数的连续性是连续的函数项级数一致收敛的必要条件，因此也为判别不一致收敛提供了途径。",
            "推论 1.1：设 $X$ 是一区间（开、闭或半开半闭），若 $u_n(x)$（$n=1,2,\\cdots$）在 $X$ 上连续，但和函数 $S(x)=\\sum_{n=1}^{\\infty}u_n(x)$ 在 $X$ 上不连续，则级数 $\\sum u_n(x)$ 在 $X$ 上不一致收敛。"
          ],
          "formulas": [
            "u_n\\ \\text{连续},\\ S\\ \\text{不连续}\\ \\Rightarrow\\ \\sum u_n\\ \\text{不一致收敛}"
          ],
          "exampleIds": [
            "pe-10-4-23"
          ],
          "source": "chap10-4.pdf",
          "pages": "第 31 页"
        },
        {
          "id": "pc-10-4-15",
          "sectionId": "pk-10-4",
          "kind": "theorem",
          "title": "定理 1.7：一致收敛下的逐项积分",
          "brief": "各项在 $[a,b]$ 上连续且级数一致收敛，则 $S(x)$ 可积，且 $\\int_a^b\\sum u_n(x)\\,dx=\\sum\\int_a^b u_n(x)\\,dx$，右端数项级数必收敛。",
          "body": [
            "有限个连续函数之和的积分等于逐个积分之和：$\\int_a^b\\sum_{k=1}^{n}u_k(x)\\,dx=\\sum_{k=1}^{n}\\int_a^b u_k(x)\\,dx$，即有穷项求和与积分可交换。对无穷项求和，这不一定总成立，需要一致收敛性。",
            "定理 1.7：设各项 $u_n(x)$ 在 $[a,b]$ 上连续，$\\sum u_n(x)$ 在 $[a,b]$ 上一致收敛于 $S(x)$。则 ① $S(x)$ 连续、自然可积；② $\\int_a^b S(x)\\,dx=\\int_a^b\\sum_{n=1}^{\\infty}u_n(x)\\,dx=\\sum_{n=1}^{\\infty}\\int_a^b u_n(x)\\,dx$。右端应视作数项级数，它一定收敛，和为 $\\int_a^b S(x)\\,dx$。",
            "证明：由定理 1.6，$S$ 连续可积。任给 $\\varepsilon>0$，取 $\\varepsilon'=\\dfrac{\\varepsilon}{2(b-a)}$，由一致收敛存在 $N$，当 $n>N$ 时对一切 $x\\in[a,b]$ 有 $\\sum_{k=1}^{n}u_k(x)-\\varepsilon'<S(x)<\\sum_{k=1}^{n}u_k(x)+\\varepsilon'$。两端在 $[a,b]$ 上积分得 $\\left|\\int_a^b S(x)\\,dx-\\sum_{k=1}^{n}\\int_a^b u_k(x)\\,dx\\right|\\le\\varepsilon'(b-a)=\\dfrac{\\varepsilon}{2}<\\varepsilon$，即数项级数 $\\sum\\int_a^b u_k$ 的部分和收敛于 $\\int_a^b S$。"
          ],
          "formulas": [
            "\\int_a^b\\sum_{n=1}^{\\infty}u_n(x)\\,dx=\\sum_{n=1}^{\\infty}\\int_a^b u_n(x)\\,dx"
          ],
          "exampleIds": [
            "pe-10-4-24"
          ],
          "source": "chap10-4.pdf",
          "pages": "第 31–33 页"
        },
        {
          "id": "pc-10-4-16",
          "sectionId": "pk-10-4",
          "kind": "theorem",
          "title": "定理 1.8：一致收敛下的逐项求导",
          "brief": "若 $\\sum u_n$ 点收敛，各项可导且导函数连续，导数级数 $\\sum u_n'$ 一致收敛，则和函数可导且 $S'(x)=\\sum u_n'(x)$，$S'$ 连续。关键是导数级数的一致收敛。",
          "body": [
            "定理 1.8：设 $\\{u_n(x)\\}$ 定义在 $[a,b]$ 上，满足：① 级数 $\\sum u_n(x)$ 在 $[a,b]$ 上点收敛，和函数为 $S(x)$；② 每项 $u_n(x)$ 可导且导函数 $u_n'(x)$ 在 $[a,b]$ 上连续；③ 导数级数 $\\sum u_n'(x)$ 在 $[a,b]$ 上一致收敛。则 $S(x)$ 可导，$S'(x)=\\sum_{n=1}^{\\infty}u_n'(x)$，且 $S'(x)$ 连续。",
            "证明：设 $\\varphi(x)=\\sum u_n'(x)$，由定理 1.6 知 $\\varphi$ 连续。任取 $x\\in[a,b]$，由 $\\sum u_n'$ 的一致收敛性及定理 1.7，在 $[a,x]$ 上逐项积分：$\\int_a^x\\varphi(t)\\,dt=\\sum_{n=1}^{\\infty}\\int_a^x u_n'(t)\\,dt=\\sum_{n=1}^{\\infty}[u_n(x)-u_n(a)]=S(x)-S(a)$。",
            "左端是连续函数的变上限积分，可导；两端求导得 $\\varphi(x)=S'(x)$，即 $S'(x)=\\sum u_n'(x)$，其连续性由 $\\varphi$ 的连续性推出。",
            "注意：逐项求导的条件比逐项积分苛刻——要求的是导数级数一致收敛，而原级数只需点收敛。若在整个区间上导数级数不一致收敛，可退到任意闭子区间上验证（内闭一致收敛），再逐点推出结论。注释 1.3：以下例题难度较大，读懂即可。"
          ],
          "formulas": [
            "S'(x)=\\left(\\sum_{n=1}^{\\infty}u_n(x)\\right)'=\\sum_{n=1}^{\\infty}u_n'(x)"
          ],
          "exampleIds": [
            "pe-10-4-25",
            "pe-10-4-26"
          ],
          "source": "chap10-4.pdf",
          "pages": "第 33–35 页"
        }
      ],
      "examples": [
        {
          "id": "pe-10-4-01",
          "sectionId": "pk-10-4",
          "label": "例 1.1",
          "problem": "讨论函数项级数 $\\sum_{n=0}^{\\infty}x^n=1+x+x^2+\\cdots$ 的收敛域与和函数。",
          "solution": [
            "每一项都在 $(-\\infty,+\\infty)$ 上有定义。对取定的 $x_0$，对应的数项级数 $\\sum_{n=0}^{\\infty}x_0^n$ 是几何级数。",
            "由等比级数的结论，收敛域为 $(-1,1)$，和函数为 $S(x)=\\dfrac{1}{1-x}$（$-1<x<1$）。",
            "可见，函数项级数的收敛域与每一项的定义域可以不同。"
          ],
          "answer": "收敛域 $(-1,1)$，和函数 $S(x)=\\dfrac{1}{1-x}$",
          "source": "chap10-4.pdf",
          "pages": "第 3 页"
        },
        {
          "id": "pe-10-4-02",
          "sectionId": "pk-10-4",
          "label": "例 1.2",
          "problem": "求级数 $x+(x^2-x)+(x^3-x^2)+\\cdots+(x^n-x^{n-1})+\\cdots$ 的收敛域与和函数（注意用括号把每一项函数括起来）。",
          "solution": [
            "对任意取定的 $x\\in\\mathbb{R}$，级数的部分和为 $S_n(x)=x^n$（逐项相消）。",
            "当 $|x|>1$ 时 $S_n(x)=x^n$ 无有限极限；当 $x=-1$ 时 $S_n(-1)=(-1)^n$ 无极限；当 $x\\in(-1,1]$ 时 $S_n(x)$ 有极限：$\\lim_{n\\to\\infty}S_n(x)=0$（$-1<x<1$），$=1$（$x=1$）。",
            "故收敛域为 $(-1,1]$，和函数 $S(x)=\\begin{cases}0,&-1<x<1,\\\\1,&x=1.\\end{cases}$",
            "虽然每一项 $x^n-x^{n-1}$ 都连续，但和函数 $S(x)$ 在收敛域 $(-1,1]$ 上不连续（在 $x=1$ 处间断）。连续、可导、可积等性质在和函数上是否保持？为此引入一致收敛的概念。"
          ],
          "answer": "收敛域 $(-1,1]$；$S(x)=0$（$-1<x<1$），$S(1)=1$，和函数不连续",
          "source": "chap10-4.pdf",
          "pages": "第 3–4 页",
          "editorNote": "讲义在 $|x|>1$ 情形写 $S_n(x)=x^n\\to\\infty$；当 $x<-1$ 时实为无界振荡而无极限，此处按“无有限极限”表述；原文“部分和通项”一语应为“部分和”。"
        },
        {
          "id": "pe-10-4-03",
          "sectionId": "pk-10-4",
          "label": "例 1.3",
          "problem": "设函数序列 $f_n(x)=x^n(1-x^n)$。证明：$\\{f_n\\}$ 在 $(0,1)$ 上收敛于 $f(x)\\equiv0$，但在 $(0,1)$ 上不一致收敛，在 $(0,a)$（$0<a<1$）上一致收敛。",
          "solution": [
            "对 $0<x<1$，$x^n\\to0$，故 $f_n(x)\\to0$，即点收敛于零函数。",
            "余项 $r_n(x)=|f_n(x)-f(x)|=x^n(1-x^n)$ 在 $x_n=\\dfrac{1}{2^{1/n}}$ 处取得最大值 $\\dfrac14$（此时 $x_n^n=\\dfrac12$）。故对任意 $\\varepsilon<\\dfrac14$，找不到 $N$ 使 $n>N$ 时 $r_n(x)<\\varepsilon$ 对所有 $x\\in(0,1)$ 成立——曲线不能全部落在带形区域 $\\{(x,y)\\mid0<x<1,-\\varepsilon<y<\\varepsilon\\}$ 内，故在 $(0,1)$ 上不一致收敛。",
            "再证在 $(0,a)$ 上一致收敛：对 $x\\in(0,a)$，$r_n(x)=x^n(1-x^n)\\le x^n\\le a^n$。由 $a^n\\to0$，对任给 $\\varepsilon>0$ 取 $N=\\left[\\dfrac{\\ln\\varepsilon}{\\ln a}\\right]+1$，则当 $n>N$ 时 $|x^n(1-x^n)-0|<\\varepsilon$ 对一切 $0<x<a$ 成立，即一致收敛。"
          ],
          "answer": "在 $(0,1)$ 上点收敛但不一致收敛；在 $(0,a)$ 上一致收敛",
          "source": "chap10-4.pdf",
          "pages": "第 9–10 页"
        },
        {
          "id": "pe-10-4-04",
          "sectionId": "pk-10-4",
          "label": "例 1.4",
          "problem": "讨论下列函数序列在所给区间上是否一致收敛：(1) $f_n(x)=\\dfrac{n+x^2}{nx}$，$1\\le x\\le2$；(2) $f_n(x)=\\dfrac{nx}{1+n^2x^2}$，$0\\le x\\le1$。",
          "solution": [
            "(1) 极限函数 $\\lim_{n\\to\\infty}\\dfrac{n+x^2}{nx}=\\dfrac1x$。$|f_n(x)-f(x)|=\\dfrac{x}{n}\\le\\dfrac2n$。对任给 $\\varepsilon>0$ 取 $N=[2/\\varepsilon]$，则 $n>N$ 时 $|f_n(x)-f(x)|<\\varepsilon$，$N$ 与 $x$ 无关，故在 $[1,2]$ 上一致收敛。",
            "(2) 对 $0\\le x\\le1$，$\\lim_{n\\to\\infty}\\dfrac{nx}{1+n^2x^2}=0$。若一致收敛于 0，则对任给 $\\varepsilon>0$ 应存在与 $x$ 无关的 $N$ 使 $n>N$ 时 $\\dfrac{nx}{1+n^2x^2}<\\varepsilon$ 对一切 $x$ 成立。但取 $x_n=\\dfrac1n\\in[0,1]$，$|f_n(x_n)-f(x_n)|=\\dfrac{n\\cdot\\frac1n}{1+n^2\\cdot\\frac{1}{n^2}}=\\dfrac12$，不小于任意小的 $\\varepsilon$，故在 $[0,1]$ 上不一致收敛。",
            "图 10.6（文字概述）：$f_n(x)=\\dfrac{nx}{1+n^2x^2}$ 的曲线均从原点出发先升后降，峰值恒为 $\\dfrac12$，峰位 $x=\\dfrac1n$ 随 $n$ 增大向原点移动，故峰始终超出高度 $\\varepsilon<\\dfrac12$ 的带形区域。"
          ],
          "answer": "(1) 在 $[1,2]$ 上一致收敛；(2) 在 $[0,1]$ 上不一致收敛",
          "source": "chap10-4.pdf",
          "pages": "第 10–11 页"
        },
        {
          "id": "pe-10-4-05",
          "sectionId": "pk-10-4",
          "label": "例 1.5",
          "problem": "讨论函数序列 $f_n(x)=x^n$（$0<x<a<1$）的一致收敛性。",
          "solution": [
            "$0\\le x^n\\le a^n$，且 $a^n\\to0$（$n\\to\\infty$）。",
            "由命题 1.1，$f_n(x)$ 在 $(0,a)$ 上一致收敛于零函数。"
          ],
          "answer": "在 $(0,a)$ 上一致收敛于 0",
          "source": "chap10-4.pdf",
          "pages": "第 12 页"
        },
        {
          "id": "pe-10-4-06",
          "sectionId": "pk-10-4",
          "label": "例 1.6",
          "problem": "设函数序列 $f_n(x)=x^n$（$0<x<1$），用点列法证明它在 $(0,1)$ 上不一致收敛。",
          "solution": [
            "极限函数为 $f(x)\\equiv0$。取 $x_n=\\delta^{1/n}$（$0<\\delta<1$），则 $f_n(x_n)=\\delta\\to\\delta\\ne0$。",
            "或取 $x_n=1-\\dfrac1n$，则 $f_n(x_n)=\\left(1-\\dfrac1n\\right)^n\\to\\dfrac1e\\ne0$。",
            "由命题 1.3，$f_n(x)$ 在 $(0,1)$ 上不一致收敛。"
          ],
          "answer": "在 $(0,1)$ 上不一致收敛",
          "source": "chap10-4.pdf",
          "pages": "第 13 页"
        },
        {
          "id": "pe-10-4-07",
          "sectionId": "pk-10-4",
          "label": "例 1.7",
          "problem": "用（非）一致收敛的充分条件重新证明例 1.3：设 $f_n(x)=x^n(1-x^n)$，证明它在 $(0,1)$ 上不一致收敛，而在 $(0,a)$（$0<a<1$）上一致收敛。",
          "solution": [
            "显然 $f_n(x)$ 在 $(0,1)$ 上收敛于 $f(x)\\equiv0$。",
            "① 找点列 $\\{x_n\\}\\subset(0,1)$ 使 $f_n(x_n)-f(x_n)\\to k\\ne0$：任取常数 $0<\\delta<1$，令 $x_n=\\sqrt[n]{\\delta}\\in(0,1)$，则 $x_n^n=\\delta$，$f_n(x_n)-f(x_n)=\\delta(1-\\delta)\\ne0$。由命题 1.3，在 $(0,1)$ 上不一致收敛。",
            "② 对任意 $x\\in(0,a)$，$0\\le f_n(x)=x^n(1-x^n)\\le x^n\\le a^n$。令 $a_n=a^n\\to0$，则 $|f_n(x)-0|\\le a_n$ 对所有 $x\\in(0,a)$ 及 $n$ 成立，由命题 1.1 知在 $(0,a)$ 上一致收敛于零函数。"
          ],
          "answer": "在 $(0,1)$ 上不一致收敛；在 $(0,a)$ 上一致收敛",
          "source": "chap10-4.pdf",
          "pages": "第 14–15 页"
        },
        {
          "id": "pe-10-4-08",
          "sectionId": "pk-10-4",
          "label": "例 1.8",
          "problem": "设函数序列 $f_n(x)=\\left(1+\\dfrac1n\\right)^x$（$0<x<+\\infty$），它收敛于极限函数 $f(x)\\equiv1$。问 $f_n(x)$ 在 $(0,+\\infty)$ 上是否一致收敛于 $f(x)$？",
          "solution": [
            "回答是否定的。取 $x_n=n$，则 $f_n(x_n)-f(x_n)=\\left(1+\\dfrac1n\\right)^n-1\\to e-1\\ne0$（$n\\to\\infty$）。",
            "由命题 1.3，$f_n(x)$ 在 $(0,+\\infty)$ 上不一致收敛。"
          ],
          "answer": "不一致收敛",
          "source": "chap10-4.pdf",
          "pages": "第 15 页"
        },
        {
          "id": "pe-10-4-09",
          "sectionId": "pk-10-4",
          "label": "例 1.9",
          "problem": "证明函数项级数 $\\sum_{k=1}^{\\infty}x^{k-1}=1+x+x^2+\\cdots$ 在 $(-1,1)$ 上不一致收敛。",
          "solution": [
            "部分和 $S_n(x)=\\dfrac{1-x^n}{1-x}$，在 $(-1,1)$ 上点收敛于 $S(x)=\\dfrac{1}{1-x}$，且 $|S_n(x)-S(x)|=\\dfrac{|x|^n}{1-x}$。",
            "取 $x_n=1-\\dfrac1n\\in(0,1)$，则 $|S_n(x_n)-S(x_n)|=n\\left(1-\\dfrac1n\\right)^n\\to+\\infty$，故 $\\{S_n\\}$ 在 $(-1,1)$ 上不一致收敛，即级数不一致收敛。",
            "注释 1.1：反例中的 $x_n\\in(0,1)\\subset(-1,1)$，足以说明在更大的区间 $(-1,1)$ 上不一致收敛。"
          ],
          "answer": "在 $(-1,1)$ 上不一致收敛",
          "source": "chap10-4.pdf",
          "pages": "第 16 页",
          "editorNote": "讲义此处引命题 1.3，而该命题的条件是 $f_n(x_n)-f(x_n)\\to k\\ne0$（有限 $k$）；这里 $|S_n(x_n)-S(x_n)|\\to+\\infty$，同样违反一致收敛的定义（可直接用柯西准则的否定形式），结论不变。"
        },
        {
          "id": "pe-10-4-10",
          "sectionId": "pk-10-4",
          "label": "例 1.10",
          "problem": "证明级数 $\\sum_{n=1}^{\\infty}x^n$ 在 $(0,1)$ 上不一致收敛。",
          "solution": [
            "其通项 $u_n(x)=x^n$ 在 $(0,1)$ 上不一致收敛于 0（见例 1.6：取 $x_n=1-\\dfrac1n$，$x_n^n\\to\\dfrac1e\\ne0$）。",
            "由一致收敛的必要条件（定理 1.1），级数 $\\sum_{n=1}^{\\infty}x^n$ 在 $(0,1)$ 上不一致收敛。"
          ],
          "answer": "不一致收敛",
          "source": "chap10-4.pdf",
          "pages": "第 17 页"
        },
        {
          "id": "pe-10-4-11",
          "sectionId": "pk-10-4",
          "label": "例 1.11",
          "problem": "设 $u_n(x)=\\dfrac1n$（常函数），说明一致收敛的必要条件不是充分条件。",
          "solution": [
            "通项 $u_n(x)=\\dfrac1n$ 与 $x$ 无关，一致收敛于 0。",
            "但级数 $\\sum\\dfrac1n$ 是发散的调和级数，作为常函数级数也不一致收敛。可见通项一致趋于零不能保证级数一致收敛。"
          ],
          "answer": "通项一致趋于 0，但级数发散（必要条件不充分）",
          "source": "chap10-4.pdf",
          "pages": "第 18 页"
        },
        {
          "id": "pe-10-4-12",
          "sectionId": "pk-10-4",
          "label": "例 1.12",
          "problem": "讨论级数 $\\sum_{n=1}^{\\infty}2^n\\sin\\dfrac{1}{3^n(1+x^2)}$ 在 $(-\\infty,+\\infty)$ 上的一致收敛性。",
          "solution": [
            "利用不等式 $|\\sin x|\\le|x|$：$\\left|2^n\\sin\\dfrac{1}{3^n(1+x^2)}\\right|\\le2^n\\cdot\\dfrac{1}{3^n(1+x^2)}\\le\\left(\\dfrac23\\right)^n$。",
            "几何级数 $\\sum\\left(\\dfrac23\\right)^n$ 收敛，由强级数判别法，原级数在 $(-\\infty,+\\infty)$ 上一致收敛。"
          ],
          "answer": "在 $(-\\infty,+\\infty)$ 上一致收敛",
          "source": "chap10-4.pdf",
          "pages": "第 20 页"
        },
        {
          "id": "pe-10-4-13",
          "sectionId": "pk-10-4",
          "label": "例 1.13",
          "problem": "已知 $\\sum_{n=0}^{\\infty}\\sqrt{a_n^2+b_n^2}$ 收敛，证明级数 $\\sum_{n=0}^{\\infty}(a_n\\cos nx+b_n\\sin nx)$ 在 $(-\\infty,+\\infty)$ 上一致收敛。",
          "solution": [
            "把 $(a_n,b_n)$ 与 $(\\cos nx,\\sin nx)$ 看作二维向量：$a_n\\cos nx+b_n\\sin nx=(a_n,b_n)\\cdot(\\cos nx,\\sin nx)$。",
            "由柯西–施瓦茨不等式 $|\\mathbf{u}\\cdot\\mathbf{v}|\\le\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|$：$|a_n\\cos nx+b_n\\sin nx|\\le\\sqrt{a_n^2+b_n^2}\\cdot\\sqrt{\\cos^2nx+\\sin^2nx}=\\sqrt{a_n^2+b_n^2}$。",
            "而 $\\sum\\sqrt{a_n^2+b_n^2}$ 收敛，由强级数判别法，级数在 $(-\\infty,+\\infty)$ 上一致收敛。"
          ],
          "answer": "在 $(-\\infty,+\\infty)$ 上一致收敛",
          "source": "chap10-4.pdf",
          "pages": "第 20 页",
          "editorNote": "讲义结尾写“由比较判别法，级数一致收敛”，实际使用的是强级数判别法（定理 1.3，魏尔斯特拉斯 M 判别法），此处已按定理名称更正。"
        },
        {
          "id": "pe-10-4-14",
          "sectionId": "pk-10-4",
          "label": "例 1.14",
          "problem": "证明函数项级数 $\\sum_{n=1}^{\\infty}x^2e^{-nx}$ 在 $[0,+\\infty)$ 上一致收敛。",
          "solution": [
            "令 $u_n(x)=x^2e^{-nx}$。找强级数 $\\sum a_n$：求 $|u_n(x)|$ 在区间上的最大值。$u_n'(x)=2xe^{-nx}-nx^2e^{-nx}=xe^{-nx}(2-nx)=0$ 得 $x=\\dfrac2n$。",
            "$u_n(x)$ 在 $x=\\dfrac2n$ 处达到它在 $[0,+\\infty)$ 上的最大值，即 $|u_n(x)|=u_n(x)\\le u_n\\left(\\dfrac2n\\right)$ 对一切 $x\\ge0$ 成立。",
            "取 $a_n=u_n\\left(\\dfrac2n\\right)=\\dfrac{4}{n^2e^2}$，级数 $\\sum\\dfrac{4}{n^2e^2}$ 收敛，由强级数判别法，$\\sum x^2e^{-nx}$ 在 $[0,+\\infty)$ 上一致收敛。"
          ],
          "answer": "在 $[0,+\\infty)$ 上一致收敛（强级数 $\\sum\\dfrac{4}{n^2e^2}$）",
          "source": "chap10-4.pdf",
          "pages": "第 20–21 页"
        },
        {
          "id": "pe-10-4-15",
          "sectionId": "pk-10-4",
          "label": "例 1.15",
          "problem": "考虑级数 $\\sum_{n=1}^{\\infty}ne^{-n^2x}$，证明：(1) 在 $(0,+\\infty)$ 上不一致收敛；(2) 在 $[\\delta,+\\infty)$（$\\delta>0$）上一致收敛。",
          "solution": [
            "(1) 取 $x_n=\\dfrac{1}{n^2}$，则 $u_n(x_n)=ne^{-n^2x_n}=ne^{-1}\\to+\\infty$，通项序列不一致收敛于 0（命题 1.2），由一致收敛的必要条件（定理 1.1），级数在 $(0,+\\infty)$ 上不一致收敛。",
            "(2) 当 $x\\ge\\delta>0$ 时，$ne^{-n^2x}\\le ne^{-n^2\\delta}=:a_n$。用达朗贝尔判别法：$\\lim_{n\\to\\infty}\\dfrac{a_{n+1}}{a_n}=\\lim_{n\\to\\infty}\\dfrac{(n+1)e^{-(n+1)^2\\delta}}{ne^{-n^2\\delta}}=0<1$，故 $\\sum a_n$ 收敛，由强级数判别法，级数在 $[\\delta,+\\infty)$ 上一致收敛。"
          ],
          "answer": "(1) 不一致收敛；(2) 一致收敛",
          "source": "chap10-4.pdf",
          "pages": "第 21 页",
          "editorNote": "讲义第 (1) 小题仅引“命题 1.2”；严格说需先由命题 1.2 得通项序列不一致趋于 0，再由定理 1.1（必要条件）推出级数不一致收敛，此处已补全推理链。"
        },
        {
          "id": "pe-10-4-16",
          "sectionId": "pk-10-4",
          "label": "例 1.16",
          "problem": "讨论函数序列 $f_n(x)=\\dfrac{1}{nx}$ 在 $(0,1]$ 与 $[\\delta,1]$（$0<\\delta<1$）上的一致有界性。",
          "solution": [
            "对任意固定的 $x\\in(0,1]$，$\\left|\\dfrac{1}{nx}\\right|\\le\\dfrac1x$ 对一切 $n$ 成立，即逐点有界，但上界 $\\dfrac1x$ 与 $x$ 有关；集合 $\\left\\{\\dfrac1x:x\\in(0,1]\\right\\}$ 无界，无法取到公共上界。",
            "严格证明不一致有界：任取 $M>0$，取 $n=1$，$x=\\dfrac{1}{M+1}\\in(0,1]$，则 $|f_1(x)|=\\dfrac1x=M+1>M$。故 $\\{f_n\\}$ 在 $(0,1]$ 上不是一致有界的。",
            "另一方面，在 $[\\delta,1]$ 上 $\\left|\\dfrac{1}{nx}\\right|\\le\\dfrac1\\delta$ 对一切 $n$ 与 $x$ 成立，故一致有界。一致有界性与一致收敛性类似，都依赖于定义域 $X$ 的选择。"
          ],
          "answer": "在 $(0,1]$ 上不一致有界；在 $[\\delta,1]$ 上一致有界",
          "source": "chap10-4.pdf",
          "pages": "第 22 页"
        },
        {
          "id": "pe-10-4-17",
          "sectionId": "pk-10-4",
          "label": "例 1.17",
          "problem": "设数列 $\\{a_n\\}$ 单调趋于 0。证明：级数 $\\sum_{n=1}^{\\infty}a_n\\sin nx$ 与 $\\sum_{n=1}^{\\infty}a_n\\cos nx$ 在闭区间 $[\\delta,2\\pi-\\delta]$（$0<\\delta<\\pi$）上一致收敛。",
          "solution": [
            "令 $a_n(x)=a_n$（常函数序列），$b_n(x)=\\sin nx$（或 $\\cos nx$）。$a_n$ 单调趋于 0 意味着：对任意固定 $x$，$a_n(x)$ 对 $n$ 单调，且 $\\{a_n(x)\\}$ 一致趋于 0。",
            "由本章 §3 的估计：$|B_n(x)|=\\left|\\sum_{k=1}^{n}\\sin kx\\right|$（或 $\\left|\\sum_{k=1}^{n}\\cos kx\\right|$）$\\le\\dfrac{1}{\\left|\\sin\\frac{x}{2}\\right|}<\\dfrac{1}{\\sin\\frac{\\delta}{2}}$ 对一切 $\\delta\\le x\\le2\\pi-\\delta$ 与 $n$ 成立，即 $B_n(x)$ 在 $[\\delta,2\\pi-\\delta]$ 上一致有界。",
            "由狄利克雷判别法（定理 1.4），所论级数在 $[\\delta,2\\pi-\\delta]$ 上一致收敛。",
            "使用提示：$a_n(x)$ 或 $b_n(x)$ 与 $x$ 无关时作为常函数序列处理，其“一致收敛”“一致有界”等价于普通数列的收敛、有界。"
          ],
          "answer": "两级数均在 $[\\delta,2\\pi-\\delta]$ 上一致收敛",
          "source": "chap10-4.pdf",
          "pages": "第 24 页"
        },
        {
          "id": "pe-10-4-18",
          "sectionId": "pk-10-4",
          "label": "例 1.18",
          "problem": "由例 1.17 知 $\\sum_{n=1}^{\\infty}\\dfrac{\\sin nx}{n^p}$ 与 $\\sum_{n=1}^{\\infty}\\dfrac{\\cos nx}{n^p}$（$p>0$）在 $[\\delta,2\\pi-\\delta]$（$0<\\delta<\\pi$）上一致收敛。证明有趣的现象：$\\sum_{n=1}^{\\infty}\\dfrac{\\sin nx}{n}$ 在 $[0,2\\pi]$ 上处处收敛，但在 $[0,2\\pi]$ 上不一致收敛。",
          "solution": [
            "对任意自然数 $n$，令 $x_n=\\dfrac{\\pi}{4n}$，取 $p=n$，则 $\\left|\\sum_{k=n+1}^{n+p}\\dfrac{\\sin kx_n}{k}\\right|=\\sum_{k=n+1}^{2n}\\dfrac1k\\sin\\dfrac{k\\pi}{4n}\\ge\\dfrac{1}{2n}\\sum_{k=n+1}^{2n}\\sin\\dfrac{k\\pi}{4n}\\ge\\dfrac12\\sin\\dfrac{\\pi}{4}$。",
            "最后一个不等式的来由：当 $k$ 从 $n+1$ 取到 $2n$ 时，$\\dfrac{k\\pi}{4n}\\in\\left[\\dfrac{\\pi}{4}+\\dfrac{\\pi}{4n},\\dfrac{\\pi}{2}\\right]$，而 $\\sin x$ 在 $\\left[0,\\dfrac{\\pi}{2}\\right]$ 上递增，故 $\\sin\\dfrac{k\\pi}{4n}>\\sin\\dfrac{\\pi}{4}$；和式共 $n$ 项，故 $\\sum_{k=n+1}^{2n}\\sin\\dfrac{k\\pi}{4n}\\ge n\\sin\\dfrac{\\pi}{4}$，除以 $2n$ 即得 $\\dfrac12\\sin\\dfrac{\\pi}{4}$。",
            "取 $\\varepsilon=\\dfrac12\\sin\\dfrac{\\pi}{4}$，对每个 $n$ 都找到了 $p=n$ 与 $x_n\\in[0,2\\pi]$ 使该段和不小于 $\\varepsilon$，由一致收敛柯西准则的否定形式（注释 1.2），级数 $\\sum_{n=1}^{\\infty}\\dfrac{\\sin nx}{n}$ 在 $[0,2\\pi]$ 上不一致收敛。"
          ],
          "answer": "在 $[0,2\\pi]$ 上处处收敛但不一致收敛",
          "source": "chap10-4.pdf",
          "pages": "第 24–25 页",
          "editorNote": "讲义第 25 页结论处误写作 $\\sum_{i=1}^{\\infty}\\dfrac{\\sin nx}{x}$，应为 $\\sum_{n=1}^{\\infty}\\dfrac{\\sin nx}{n}$，此处已更正。"
        },
        {
          "id": "pe-10-4-19",
          "sectionId": "pk-10-4",
          "label": "例 1.19",
          "problem": "设级数 $\\sum_{n=1}^{\\infty}a_n$ 收敛，证明：函数项级数 $\\sum_{n=1}^{\\infty}\\dfrac{a_n}{n^x}$ 在 $(0,+\\infty)$ 上一致收敛。",
          "solution": [
            "令 $a_n(x)=\\dfrac{1}{n^x}$，$b_n(x)=a_n$（常函数序列），$x\\in(0,+\\infty)$。",
            "对任一取定的 $x>0$，序列 $a_n(x)=\\dfrac{1}{n^x}$ 对 $n$ 单调下降，且 $|a_n(x)|=\\dfrac{1}{n^x}\\le1$ 对一切 $x>0$ 与 $n$ 成立，即 $\\{a_n(x)\\}$ 在 $(0,+\\infty)$ 上一致有界。",
            "级数 $\\sum a_n$ 收敛意味着常函数级数 $\\sum b_n(x)$ 在 $(0,+\\infty)$ 上一致收敛。由阿贝尔判别法（定理 1.5），$\\sum_{n=1}^{\\infty}\\dfrac{a_n}{n^x}$ 在 $(0,+\\infty)$ 上一致收敛。"
          ],
          "answer": "在 $(0,+\\infty)$ 上一致收敛",
          "source": "chap10-4.pdf",
          "pages": "第 26–27 页"
        },
        {
          "id": "pe-10-4-20",
          "sectionId": "pk-10-4",
          "label": "例 1.20",
          "problem": "证明：函数项级数 $\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n-1}}{2n-1}x^{2n-1}$ 在 $[-1,1]$ 上一致收敛。",
          "solution": [
            "令 $a_n(x)=x^{2n-1}$（$x\\in[-1,1]$），$b_n(x)=\\dfrac{(-1)^{n-1}}{2n-1}$（常函数序列）。",
            "$b_n(x)$ 与 $x$ 无关，由交错级数的莱布尼茨判别法，数项级数 $\\sum\\dfrac{(-1)^{n-1}}{2n-1}$ 收敛，这意味着 $\\sum b_n(x)$ 在 $[-1,1]$ 上一致收敛。",
            "另一方面，$|a_n(x)|=|x^{2n-1}|\\le1$ 对一切 $n$ 与 $x\\in[-1,1]$ 成立，即 $\\{a_n(x)\\}$ 一致有界。对 $x\\in[0,1]$，$a_n(x)=x^{2n-1}$ 对 $n$ 单调递减；对 $x\\in[-1,0)$，$a_n(x)=-(-x)^{2n-1}$ 对 $n$ 单调递增（$x=0$ 时恒为 0）。",
            "综上，由阿贝尔判别法，级数在 $[-1,1]$ 上一致收敛。"
          ],
          "answer": "在 $[-1,1]$ 上一致收敛",
          "source": "chap10-4.pdf",
          "pages": "第 27 页"
        },
        {
          "id": "pe-10-4-21",
          "sectionId": "pk-10-4",
          "label": "例 1.21",
          "problem": "证明：$f(x)=\\sum_{n=1}^{\\infty}2^{-n}\\sin3^nx$ 在 $(-\\infty,+\\infty)$ 上连续。",
          "solution": [
            "设 $u_n(x)=2^{-n}\\sin3^nx$，则 $u_n(x)$ 在 $(-\\infty,+\\infty)$ 上连续，且 $|u_n(x)|\\le\\dfrac{1}{2^n}$。",
            "由强级数判别法（$\\sum\\dfrac{1}{2^n}$ 收敛），级数在 $(-\\infty,+\\infty)$ 上一致收敛。",
            "由定理 1.6，$f(x)$ 在 $(-\\infty,+\\infty)$ 上连续。"
          ],
          "answer": "$f(x)$ 在 $(-\\infty,+\\infty)$ 上连续",
          "source": "chap10-4.pdf",
          "pages": "第 29 页"
        },
        {
          "id": "pe-10-4-22",
          "sectionId": "pk-10-4",
          "label": "例 1.22",
          "problem": "证明：$f(x)=\\sum_{n=1}^{\\infty}\\dfrac{\\sin nx}{n}$ 在 $(0,2\\pi)$ 上连续。",
          "solution": [
            "由例 1.17（$a_n=\\dfrac1n$ 单调趋于 0），级数在 $[\\delta,2\\pi-\\delta]$ 上一致收敛，其中 $\\delta$ 是 $(0,\\pi)$ 中任意一个值。",
            "对任意一点 $x_0\\in(0,2\\pi)$，存在 $\\delta\\in(0,\\pi)$ 使 $x_0\\in(\\delta,2\\pi-\\delta)$。由定理 1.6，和函数 $f(x)$ 在 $[\\delta,2\\pi-\\delta]$ 上连续，特别在 $x_0$ 处连续。由 $x_0$ 的任意性，$f(x)$ 在 $(0,2\\pi)$ 上连续。",
            "未来会学到该和函数满足 $f(x)=\\dfrac{\\pi-x}{2}=\\sum_{n=1}^{\\infty}\\dfrac{\\sin nx}{n}$（$0<x<2\\pi$）。图 3（文字概述）：四个子图分别画出部分和 $S_1,S_5,S_{10},S_{100}$ 与极限直线 $(\\pi-x)/2$；$N$ 越大越贴近直线，仅在 $x=0$ 与 $x=2\\pi$ 附近残留 Gibbs 振荡尖峰，端点处极限函数有竖直跳跃（端点值为 0）。"
          ],
          "answer": "$f(x)$ 在 $(0,2\\pi)$ 上连续；且 $f(x)=\\dfrac{\\pi-x}{2}$（$0<x<2\\pi$）",
          "source": "chap10-4.pdf",
          "pages": "第 29–30 页"
        },
        {
          "id": "pe-10-4-23",
          "sectionId": "pk-10-4",
          "label": "例 1.23",
          "problem": "考虑级数 $\\sum_{n=1}^{\\infty}(x^{n+1}-x^n)$，求其收敛域与和函数，并证明它在收敛域上不一致收敛。",
          "solution": [
            "部分和 $S_n(x)=\\sum_{k=1}^{n}(x^{k+1}-x^k)=x^{n+1}-x$，收敛域为 $(-1,1]$，和函数 $S(x)=\\begin{cases}-x,&-1<x<1,\\\\0,&x=1.\\end{cases}$",
            "和函数在 $(-1,1]$ 上不连续（仅在端点 $x=1$ 处间断），由推论 1.1，级数在 $(-1,1]$ 上不一致收敛。",
            "也可不用推论直接证明：构造点列 $x_n=\\left(\\dfrac12\\right)^{1/(n+1)}\\in(0,1)$，则 $|S_n(x_n)-S(x_n)|=x_n^{n+1}=\\dfrac12\\ne0$，由命题 1.3，$\\{S_n\\}$ 在 $(-1,1]$ 上不一致收敛到 $S$，即级数不一致收敛。"
          ],
          "answer": "收敛域 $(-1,1]$；$S(x)=-x$（$-1<x<1$），$S(1)=0$；不一致收敛",
          "source": "chap10-4.pdf",
          "pages": "第 31 页"
        },
        {
          "id": "pe-10-4-24",
          "sectionId": "pk-10-4",
          "label": "例 1.24",
          "problem": "考虑级数 $\\sum_{n=1}^{\\infty}nx^n$，求定积分 $\\int_0^a\\sum_{n=1}^{\\infty}nx^n\\,dx$（$0<a<1$）。",
          "solution": [
            "先证级数在 $[0,a]$ 上一致收敛（选错区间可能不一致收敛，要根据题目观察出区间）：当 $x\\in[0,a]$ 时 $|nx^n|\\le na^n$，而级数 $\\sum na^n$ 收敛（比值 $\\dfrac{(n+1)a^{n+1}}{na^n}=\\dfrac{n+1}{n}a\\to a<1$，达朗贝尔判别法）。由强级数判别法，$\\sum nx^n$ 在 $[0,a]$ 上一致收敛。",
            "由定理 1.7（逐项积分）：$\\int_0^a\\sum_{n=1}^{\\infty}nx^n\\,dx=\\sum_{n=1}^{\\infty}\\int_0^a nx^n\\,dx=\\sum_{n=1}^{\\infty}\\dfrac{n}{n+1}a^{n+1}$。"
          ],
          "answer": "$\\sum_{n=1}^{\\infty}\\dfrac{n}{n+1}a^{n+1}$",
          "source": "chap10-4.pdf",
          "pages": "第 33 页"
        },
        {
          "id": "pe-10-4-25",
          "sectionId": "pk-10-4",
          "label": "例 1.25",
          "problem": "证明：级数 $\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n-1}}{n}e^{-nx}$（$0<x<+\\infty$）的和函数 $S(x)$ 在 $(0,+\\infty)$ 上有连续的导函数。",
          "solution": [
            "对任意取定的 $x>0$，该级数是交错级数，无符号通项 $\\dfrac1n e^{-nx}$ 单调趋于零，由莱布尼茨判别法知级数点收敛，故 $S(x)$ 在 $(0,+\\infty)$ 上有定义。",
            "设 $u_n(x)=\\dfrac{(-1)^{n-1}}{n}e^{-nx}$，则 $u_n'(x)=(-1)^ne^{-nx}$。导数级数 $\\sum(-1)^ne^{-nx}$ 在 $(0,+\\infty)$ 上不一致收敛，故不能在整个 $(0,+\\infty)$ 上直接应用定理 1.8。",
            "但它在任意闭区间 $[a,b]\\subset(0,+\\infty)$ 上一致收敛：$|(-1)^ne^{-nx}|\\le e^{-na}$（$a\\le x\\le b$），等比级数 $\\sum e^{-na}$ 收敛，由强级数判别法即得。",
            "对任意 $x_0\\in(0,+\\infty)$，取 $[a,b]\\subset(0,+\\infty)$ 使 $x_0\\in(a,b)$。级数在 $[a,b]$ 上点收敛，$u_n'$ 连续，导数级数一致收敛，满足定理 1.8 的全部条件，故 $S(x)$ 在 $[a,b]$ 上可导且 $S'(x)$ 连续，特别在 $x_0$ 处如此。由 $x_0$ 的任意性，$S(x)$ 在 $(0,+\\infty)$ 内每点可导且 $S'(x)$ 连续。"
          ],
          "answer": "$S(x)$ 在 $(0,+\\infty)$ 上有连续导函数",
          "source": "chap10-4.pdf",
          "pages": "第 35 页",
          "editorNote": "讲义脚注将“$\\sum(-1)^ne^{-nx}$ 在 $(0,+\\infty)$ 上不一致收敛”留读者自证；此处补注：$\\sup_{x>0}e^{-nx}=1$ 不趋于 0，通项不一致趋于零，由定理 1.1 即得不一致收敛。"
        },
        {
          "id": "pe-10-4-26",
          "sectionId": "pk-10-4",
          "label": "例 1.26",
          "problem": "证明：$\\ln(1+x)=\\sum_{n=1}^{\\infty}(-1)^{n-1}\\dfrac{x^n}{n}$（$-1<x<1$）。",
          "solution": [
            "级数在 $(-1,1)$ 上收敛：$\\left|\\dfrac{a_{n+1}}{a_n}\\right|=|x|\\dfrac{n}{n+1}\\to|x|<1$，由比值判别法绝对收敛。设和函数为 $S(x)$，采用先求导再积分的方法。",
            "通项求导得级数 $\\sum_{n=1}^{\\infty}(-1)^{n-1}x^{n-1}$，它在 $(-1,1)$ 上并不一致收敛（回顾例 1.10）。为应用定理 1.8，任取常数 $a$（$0<a<1$）：在 $[-a,a]$ 上 $|(-1)^{n-1}x^{n-1}|\\le a^{n-1}$，由强级数判别法导数级数一致收敛。",
            "在 $[-a,a]$ 上应用定理 1.8：$S'(x)=\\sum_{n=1}^{\\infty}(-1)^{n-1}x^{n-1}=\\sum_{n=1}^{\\infty}(-x)^{n-1}=\\dfrac{1}{1+x}$（$-a<x<a$）。由于 $a$ 是 $(0,1)$ 中任意数，上式对一切 $x\\in(-1,1)$ 成立。",
            "两边从 0 到 $x$ 积分：$S(x)-S(0)=\\int_0^x\\dfrac{dt}{1+t}=\\ln(1+x)$。而 $S(0)=0$，故 $S(x)=\\ln(1+x)$（$-1<x<1$）。"
          ],
          "answer": "$\\ln(1+x)=\\sum_{n=1}^{\\infty}(-1)^{n-1}\\dfrac{x^n}{n}$（$-1<x<1$）",
          "source": "chap10-4.pdf",
          "pages": "第 35–36 页",
          "editorNote": "讲义脚注将“导数级数 $\\sum(-1)^{n-1}x^{n-1}$ 在 $(-1,1)$ 上不一致收敛”留读者自证（回顾例 1.10）；此处补注：通项 $x^{n-1}$ 在 $(-1,1)$ 上不一致趋于零，由定理 1.1 即得不一致收敛。"
        }
      ]
    },
    {
      "id": "pk-10-5",
      "chapterId": "pk-ch10",
      "number": "10.5",
      "title": "幂级数",
      "intro": "幂级数是形如 $\\sum a_n(x-x_0)^n$ 的函数项级数，可看作“无限项的多项式”。本节证明收敛半径的存在性（阿贝尔定理），给出收敛半径的比值公式与根值公式，并通过一系列例子说明如何求收敛半径、收敛区间与收敛域（端点需单独讨论）；然后讨论幂级数的四则运算与内闭一致收敛性，由此得到和函数的连续性、可逐项积分与可逐项求导等性质，学会用“先积分后求导”“先求导后积分”“解微分方程”等思路求和函数；最后列出常见幂级数及其收敛域表。",
      "sources": [
        "chap10-5.pdf"
      ],
      "cards": [
        {
          "id": "pc-10-5-01",
          "sectionId": "pk-10-5",
          "kind": "definition",
          "title": "幂级数、收敛半径与收敛域的三种形态",
          "brief": "形如 $\\sum a_n(x-x_0)^n$ 的级数称为幂级数，$a_n$ 为系数，$x_0$ 为中心；开收敛区间以 $x_0$ 为中心，端点分别判定是否属于收敛域。其“半径”$R$ 称为收敛半径，有 $R=0$、$0<R<+\\infty$、$R=+\\infty$ 三种情形。",
          "body": [
            "形如 $\\sum_{n=0}^{\\infty}a_n(x-x_0)^n=a_0+a_1(x-x_0)+a_2(x-x_0)^2+\\cdots$ 的级数称为幂级数，其中 $a_n$（$n=0,1,2,\\cdots$）称为系数，$x_0$ 称为中心。部分和 $S_N(x)=a_0+a_1(x-x_0)+\\cdots+a_N(x-x_0)^N$ 是多项式，幂级数可以看作“无限项的多项式”。",
            "幂级数的收敛域至少包含一个点 $x_0$，例如 $\\sum a_nx^n$ 至少在 $x=0$ 收敛。",
            "有的幂级数只在 $x=0$ 收敛：例如 $\\sum_{n=0}^{\\infty}n!\\,x^n$，当 $x\\ne0$ 时 $\\dfrac{|(n+1)!\\,x^{n+1}|}{|n!\\,x^n|}=(n+1)|x|\\to+\\infty$，故对一切 $x\\ne0$ 发散。",
            "有的幂级数在 $(-\\infty,+\\infty)$ 上处处收敛：例如 $\\sum_{n=0}^{\\infty}\\dfrac{x^n}{n!}$，因为 $\\dfrac{|x|^{n+1}/(n+1)!}{|x|^n/n!}=\\dfrac{|x|}{n+1}\\to0<1$；同样 $\\sum\\dfrac{(x-x_0)^n}{n!}$ 也在 $(-\\infty,+\\infty)$ 上处处收敛。",
            "最常见的情形是一个有限区间：例如 $\\sum_{n=0}^{\\infty}x^n$ 在 $(-1,1)$ 内收敛、其他点发散，收敛区间关于中心 $x_0=0$ 对称，半径为 1。一般地对 $\\sum a_n(x-x_0)^n$，收敛区间形如 $(x_0-R,x_0+R)$，关于中心 $x_0$ 对称。",
            "收敛域有三种可能：① 单点集 $\\{x_0\\}$（$R=0$）；② 整个实数轴 $(-\\infty,+\\infty)$（$R=+\\infty$）；③ 以 $x_0$ 为中心的有限开区间$(x_0-R,x_0+R)$ 加上若干端点，$0<R<+\\infty$。",
            "后面主要讨论 $x_0=0$ 的情形 $\\sum a_nx^n$；对一般的幂级数作变量替换 $t=x-x_0$ 即可化为这种情形。若关于 $t$ 的级数在 $|t|<R$ 时收敛，则原级数在 $|x-x_0|<R$ 时收敛：收敛半径不因中心平移而改变。"
          ],
          "formulas": [
            "\\sum_{n=0}^{\\infty}a_n(x-x_0)^n=a_0+a_1(x-x_0)+a_2(x-x_0)^2+\\cdots",
            "S_N(x)=a_0+a_1(x-x_0)+\\dots+a_N(x-x_0)^N",
            "t=x-x_0:\\quad \\sum a_n(x-x_0)^n=\\sum a_nt^n"
          ],
          "source": "chap10-5.pdf",
          "pages": "第 3–4 页"
        },
        {
          "id": "pc-10-5-02",
          "sectionId": "pk-10-5",
          "kind": "theorem",
          "title": "定理 1.1：收敛半径的存在性（阿贝尔定理）",
          "brief": "若幂级数在 $x_1\\ne0$ 收敛，则对一切 $|x|<|x_1|$ 绝对收敛；若在 $x_2\\ne0$ 发散，则对一切 $|x|>|x_2|$ 发散。对任何系数都成立。",
          "body": [
            "1. 若幂级数 $\\sum a_nx^n$ 在点 $x_1$（$x_1\\ne0$）收敛，则对一切满足 $|x|<|x_1|$ 的 $x$，幂级数在 $x$ 绝对收敛。证明：由 $\\sum a_nx_1^n$ 收敛知 $a_nx_1^n\\to0$，故存在 $M>0$ 使 $|a_nx_1^n|\\le M$。于是 $|a_nx^n|=|a_nx_1^n|\\cdot\\left|\\dfrac{x}{x_1}\\right|^n\\le M\\left|\\dfrac{x}{x_1}\\right|^n$，由于 $\\left|\\dfrac{x}{x_1}\\right|<1$，等比级数 $\\sum M\\left|\\dfrac{x}{x_1}\\right|^n$ 收敛，由比较判别法知 $\\sum a_nx^n$ 绝对收敛。",
            "2. 若幂级数在点 $x_2$（$x_2\\ne0$）发散，则对一切满足 $|x|>|x_2|$ 的点 $x$，幂级数发散。证明（反证法）：若存在 $|x_3|>|x_2|$ 使级数在 $x_3$ 收敛，则由结论 1（以 $x_3$ 作为 $x_1$），级数应在满足 $|x|<|x_3|$ 的一切 $x$ 处绝对收敛，特别在 $x_2$ 处收敛，矛盾。",
            "注意：以上结论对于任何系数 $a_n$ 都成立。"
          ],
          "formulas": [
            "|a_nx_1^n|\\le M\\ \\Rightarrow\\ |a_nx^n|\\le M\\left|\\frac{x}{x_1}\\right|^n\\quad(|x|<|x_1|)",
            "\\sum a_nx_1^n\\ \\text{收敛}\\ \\Rightarrow\\ \\sum a_nx^n\\ \\text{在}\\ |x|<|x_1|\\ \\text{绝对收敛}",
            "\\sum a_nx_2^n\\ \\text{发散}\\ \\Rightarrow\\ \\sum a_nx^n\\ \\text{在}\\ |x|>|x_2|\\ \\text{发散}"
          ],
          "source": "chap10-5.pdf",
          "pages": "第 5 页"
        },
        {
          "id": "pc-10-5-03",
          "sectionId": "pk-10-5",
          "kind": "theorem",
          "title": "定理 1.2：收敛半径",
          "brief": "任意幂级数存在唯一的 $R\\in[0,+\\infty]$：$|x|<R$ 绝对收敛，$|x|>R$ 发散，$|x|=R$ 收敛性依系数而定。开区间 $(-R,R)$ 称为收敛区间。",
          "body": [
            "对任意幂级数 $\\sum a_nx^n$，存在唯一的非负数 $R\\in[0,+\\infty]$，称为它的收敛半径，使得 ①（内部绝对收敛）当 $|x|<R$ 时级数绝对收敛；②（外部发散）当 $|x|>R$ 时级数发散；③（边界未定）当 $|x|=R$ 时收敛性依系数 $a_n$ 而定，可能收敛也可能发散。",
            "开区间 $(-R,R)$ 称为该幂级数的收敛区间。收敛区间是收敛域的子集，前者是幂级数特有的概念，后者是一般函数项级数的概念。",
            "特别地，若 $R=0$，级数仅在 $x=0$ 处收敛；若 $R=+\\infty$，级数在全体 $\\mathbb{R}$ 上绝对收敛。",
            "证明思路：先不管只在 $x=0$ 收敛与在 $(-\\infty,+\\infty)$ 上处处收敛两种特殊情况（结论显然，严格证明超纲）。一般情况由定理 1.1，若在 $x_1$ 收敛则 $(0,x_1]$ 中的点都收敛，若在 $x_2$ 发散则 $|x|\\ge|x_2|$ 的点都发散，由确界原理可构造出分界点 $R$；而 $x=\\pm R$ 处没有具体例子就无法确定收敛性。",
            "例子：$\\sum_{n=0}^{\\infty}x^n$ 的 $R=1$，在 $x=\\pm1$ 处均发散；$\\sum_{n=0}^{\\infty}\\dfrac{(-1)^n}{n+1}x^n$ 的 $R=1$，在 $x=1$ 收敛、在 $x=-1$ 发散。请读者自行举出一个在 $x=-R$ 收敛而在 $x=R$ 发散的例子。"
          ],
          "formulas": [
            "\\exists!\\,R\\in[0,+\\infty]:\\quad |x|<R\\ \\text{绝对收敛},\\quad |x|>R\\ \\text{发散},\\quad |x|=R\\ \\text{依系数而定}",
            "\\text{收敛区间}=(-R,R)\\subseteq\\text{收敛域}"
          ],
          "exampleIds": [
            "pe-10-5-01"
          ],
          "source": "chap10-5.pdf",
          "pages": "第 6–7 页"
        },
        {
          "id": "pc-10-5-04",
          "sectionId": "pk-10-5",
          "kind": "theorem",
          "title": "定理 1.3：收敛半径的比值公式",
          "brief": "若 $\\lim\\left|\\dfrac{a_{n+1}}{a_n}\\right|=l$，则 $R=\\dfrac1l$：$0<l<+\\infty$ 时 $R=1/l$，$l=0$ 时 $R=+\\infty$，$l=+\\infty$ 时 $R=0$。有无穷多项系数为 0 时不能直接使用。",
          "body": [
            "若幂级数 $\\sum a_nx^n$ 的相邻两项系数之比有极限 $\\lim\\left|\\dfrac{a_{n+1}}{a_n}\\right|=l$（$l\\in[0,+\\infty]$），则收敛半径 $R$ 为 $l$ 之倒数：① $0<l<+\\infty$ 时 $R=1/l$；② $l=0$ 时 $R=+\\infty$；③ $l=+\\infty$ 时 $R=0$。",
            "证明：任意取 $x\\ne0$，令 $u_n=a_nx^n$，则 $\\left|\\dfrac{u_{n+1}}{u_n}\\right|=\\left|\\dfrac{a_{n+1}}{a_n}\\right|\\cdot|x|$，故 $\\lim\\left|\\dfrac{u_{n+1}}{u_n}\\right|=l|x|$。若 $0<l<+\\infty$，由比值判别法，当 $l|x|<1$ 即 $|x|<1/l$ 时绝对收敛，$|x|>1/l$ 时发散，故 $R=1/l$；若 $l=0$，极限为 $0<1$，对一切 $x$ 收敛，$R=+\\infty$；若 $l=+\\infty$，当 $x\\ne0$ 时极限为 $+\\infty$，对一切 $x\\ne0$ 发散，$R=0$。",
            "注意：若有无穷多项系数为 0（如缺项的幂级数 $\\sum x^{2n}$），本定理不能直接使用，应改用比值判别法直接对通项处理，或作变量替换（见例 2 第 3 小题）。",
            "知道收敛半径就知道收敛区间；但要确定最终的收敛域，还需单独讨论端点。一般地，对 $\\sum a_n(x-x_0)^n$ 可作变量替换 $t=x-x_0$ 化为 $\\sum a_nt^n$ 再用定理 1.3。"
          ],
          "formulas": [
            "\\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right|=l\\ \\Rightarrow\\ R=\\frac{1}{l}\\quad\\left(0<l<+\\infty\\right),\\quad l=0\\ \\Rightarrow\\ R=+\\infty,\\quad l=+\\infty\\ \\Rightarrow\\ R=0",
            "\\left|\\frac{u_{n+1}}{u_n}\\right|=\\left|\\frac{a_{n+1}}{a_n}\\right|\\cdot|x|"
          ],
          "exampleIds": [
            "pe-10-5-02",
            "pe-10-5-03"
          ],
          "source": "chap10-5.pdf",
          "pages": "第 8–10 页"
        },
        {
          "id": "pc-10-5-05",
          "sectionId": "pk-10-5",
          "kind": "theorem",
          "title": "定理 1.4：收敛半径的根值公式（柯西公式）",
          "brief": "若 $\\lim\\sqrt[n]{|a_n|}=l$，则 $R=\\dfrac1l$：$0<l<+\\infty$ 时 $R=1/l$，$l=+\\infty$ 时 $R=0$，$l=0$ 时 $R=+\\infty$。",
          "body": [
            "设幂级数 $\\sum a_nx^n$ 的系数满足 $\\lim\\sqrt[n]{|a_n|}=l$（$l\\in[0,+\\infty]$），则收敛半径 $R$ 为 $l$ 的倒数：① $0<l<+\\infty$ 时 $R=1/l$；② $l=+\\infty$ 时 $R=0$；③ $l=0$ 时 $R=+\\infty$。",
            "证明：与定理 1.3 的证明类似，对 $u_n=a_nx^n$ 用柯西判别法即可。",
            "定理 1.4 中的公式有时也称为柯西公式。仍以例 3 为例，$\\sqrt[n]{\\dfrac{3^n+(-1)^n2^n}{n}}=3\\cdot\\sqrt[n]{\\dfrac{1+(-1)^n(\\frac23)^n}{n}}\\to3$，故收敛半径为 $\\dfrac13$，比用比值公式更简便。",
            "当系数含 $n$ 次幂（如 $n^n$、$3^n+5^n$）时根值公式往往更方便。"
          ],
          "formulas": [
            "\\lim_{n\\to\\infty}\\sqrt[n]{|a_n|}=l\\ \\Rightarrow\\ R=\\frac{1}{l}\\quad\\left(0<l<+\\infty\\right),\\quad l=+\\infty\\ \\Rightarrow\\ R=0,\\quad l=0\\ \\Rightarrow\\ R=+\\infty",
            "\\sqrt[n]{\\frac{3^n+(-1)^n2^n}{n}}\\to3\\ \\Rightarrow\\ R=\\frac13"
          ],
          "exampleIds": [
            "pe-10-5-04",
            "pe-10-5-05"
          ],
          "source": "chap10-5.pdf",
          "pages": "第 12–13 页"
        },
        {
          "id": "pc-10-5-06",
          "sectionId": "pk-10-5",
          "kind": "formula",
          "title": "幂级数的四则运算",
          "brief": "在 $|x|<R=\\min(R_1,R_2)$ 内，幂级数可逐项相加减；乘积为柯西乘积 $c_n=\\sum_{k=0}^{n}a_kb_{n-k}$；除法（$b_0\\ne0$）的系数由比较系数递推确定。",
          "body": [
            "设 $f(x)=\\sum a_nx^n$，$g(x)=\\sum b_nx^n$，收敛半径分别为 $R_1,R_2$，记 $R=\\min(R_1,R_2)$，则当 $|x|<R$ 时：① 加法/减法 $f(x)\\pm g(x)=\\sum(a_n\\pm b_n)x^n$。",
            "② 乘法（柯西乘积）：$f(x)g(x)=\\sum c_nx^n$，$c_n=\\sum_{k=0}^{n}a_kb_{n-k}$。注意此乘法不是有限项乘法的简单扩展：展开写就是 $c_0=a_0b_0$，$c_1=a_0b_1+a_1b_0$，$c_2=a_0b_2+a_1b_1+a_2b_0$，……",
            "③ 除法：若 $b_0\\ne0$，则 $\\dfrac{f(x)}{g(x)}=\\sum c_nx^n$，逐项比较 $\\left(\\sum b_nx^n\\right)\\left(\\sum c_nx^n\\right)=\\sum a_nx^n$ 两边系数，得 $b_0c_0=a_0$，$b_1c_0+b_0c_1=a_1$，$\\dots$，$b_nc_0+b_{n-1}c_1+\\cdots+b_0c_n=a_n$，由此可递推确定 $c_0,c_1,c_2,\\cdots$。",
            "商级数的收敛半径较难确定，一般比 $R_1,R_2$ 都要小（但通常不影响计算）。"
          ],
          "formulas": [
            "f(x)\\pm g(x)=\\sum_{n=0}^{\\infty}(a_n\\pm b_n)x^n",
            "f(x)g(x)=\\sum_{n=0}^{\\infty}c_nx^n,\\qquad c_n=\\sum_{k=0}^{n}a_kb_{n-k}",
            "b_nc_0+b_{n-1}c_1+\\cdots+b_0c_n=a_n\\quad(n=0,1,2,\\cdots)"
          ],
          "exampleIds": [
            "pe-10-5-10"
          ],
          "source": "chap10-5.pdf",
          "pages": "第 14–15 页"
        },
        {
          "id": "pc-10-5-07",
          "sectionId": "pk-10-5",
          "kind": "theorem",
          "title": "定理 1.5：幂级数的内闭一致收敛性",
          "brief": "收敛半径 $R>0$ 的幂级数在任意 $[-b,b]$（$0<b<R$）上一致收敛；若在端点 $x=R$（或 $-R$）收敛，则在 $[0,R]$（或 $[-R,0]$）上一致收敛。",
          "body": [
            "作为准备，先回顾一致收敛的概念。例如幂级数 $\\sum_{n=0}^{\\infty}x^n=1+x+x^2+\\cdots$ 在 $(-1,1)$ 上点点收敛，但在 $(-1,1)$ 上并不一致收敛。幂级数具有的是“内闭一致收敛”性质。",
            "设幂级数 $\\sum a_nx^n$ 的收敛半径为 $R>0$，则 ① 对任意 $0<b<R$，级数在 $[-b,b]$ 上一致收敛；② 若级数在右端点 $x=R$ 收敛，则它在 $[0,R]$ 上一致收敛；③ 若在左端点 $x=-R$ 收敛，则在 $[-R,0]$ 上一致收敛。",
            "证明 1：对 $x\\in[-b,b]$，$|a_nx^n|\\le|a_n|b^n$，而 $\\sum|a_n|b^n$ 收敛（$0<b<R$，级数在 $b$ 绝对收敛），由魏尔斯特拉斯判别法知级数在 $[-b,b]$ 上一致收敛。",
            "证明 2：将级数改写为 $\\sum a_nx^n=\\sum a_nR^n\\cdot\\left(\\dfrac{x}{R}\\right)^n$，其中数项级数 $\\sum a_nR^n$ 收敛（由题设），且 $\\left|\\left(\\dfrac{x}{R}\\right)^n\\right|\\le1$，$x\\in[0,R]$ 时 $\\left(\\dfrac{x}{R}\\right)^n$ 关于 $n$ 单调，由阿贝尔判别法知级数在 $[0,R]$ 上一致收敛。",
            "证明 3：与 (2) 类似。"
          ],
          "formulas": [
            "|a_nx^n|\\le|a_n|b^n\\quad(x\\in[-b,b],\\ 0<b<R)",
            "\\sum_{n=0}^{\\infty}a_nx^n=\\sum_{n=0}^{\\infty}a_nR^n\\cdot\\left(\\frac{x}{R}\\right)^n"
          ],
          "source": "chap10-5.pdf",
          "pages": "第 15–16 页"
        },
        {
          "id": "pc-10-5-08",
          "sectionId": "pk-10-5",
          "kind": "theorem",
          "title": "定理 1.6：幂级数的连续性",
          "brief": "和函数 $S(x)$ 在收敛区间 $(-R,R)$ 内连续；若在端点 $x=R$（或 $-R$）收敛，则 $S(x)$ 在该端点单侧连续。",
          "body": [
            "① 幂级数 $\\sum a_nx^n$ 的和函数 $S(x)$ 在其收敛区间 $(-R,R)$ 内连续；② 若级数在边界点 $x=R$（或 $x=-R$）收敛，则 $S(x)$ 在 $x=R$ 处左连续（或在 $x=-R$ 处右连续）。",
            "证明：任取 $x_0\\in(-R,R)$，取正数 $b<R$ 使 $x_0\\in[-b,b]$。由定理 1.5，级数在 $[-b,b]$ 上一致收敛；各项 $a_nx^n$ 在 $[-b,b]$ 上连续，故和函数 $S(x)$ 在 $[-b,b]$ 上连续，特别在 $x_0$ 连续。由 $x_0$ 的任意性知 $S(x)$ 在 $(-R,R)$ 内连续。边界点的连续性可由定理 1.5 的 (2)(3) 类似得出。",
            "端点连续性是求和函数时“在端点取极限”的依据：例如已知 $S(x)=\\ln(1+x)$（$-1<x<1$）且级数在 $x=1$ 收敛，则 $S(1)=\\lim\\limits_{x\\to1^-}\\ln(1+x)=\\ln2$。"
          ],
          "formulas": [
            "S(x)=\\sum_{n=0}^{\\infty}a_nx^n\\ \\text{在}\\ (-R,R)\\ \\text{内连续}",
            "\\text{级数在}\\ x=R\\ \\text{收敛}\\ \\Rightarrow\\ S(R)=\\lim_{x\\to R^-}S(x)"
          ],
          "source": "chap10-5.pdf",
          "pages": "第 16 页"
        },
        {
          "id": "pc-10-5-09",
          "sectionId": "pk-10-5",
          "kind": "theorem",
          "title": "定理 1.7 与推论 1.1：幂级数的可积性",
          "brief": "和函数在 $(-R,R)$ 内任意闭区间上可积且可逐项积分：$\\int_0^xS(t)\\,dt=\\sum\\dfrac{a_n}{n+1}x^{n+1}$；逐项积分后的幂级数收敛半径不小于原级数的收敛半径。",
          "body": [
            "幂级数 $\\sum a_nx^n$ 的和函数 $S(x)$ 在收敛区间 $(-R,R)$ 内任意闭区间上可积，且可逐项积分：$\\int_0^xS(t)\\,dt=\\int_0^x\\sum a_nt^n\\,dt=\\sum\\int_0^xa_nt^n\\,dt=\\sum\\dfrac{a_n}{n+1}x^{n+1}$（$-R<x<R$）。也就是说，若 $S(x)=\\sum a_nx^n$，则新的幂级数 $\\sum\\dfrac{a_n}{n+1}x^{n+1}$ 正好就是 $S(x)$ 的一个原函数。",
            "证明：由定理 1.5，级数在闭区间 $[-|x|,|x|]$ 上一致收敛，故可逐项积分。",
            "推论 1.1：逐项积分得到的新幂级数 $\\sum\\dfrac{a_n}{n+1}x^{n+1}$ 的收敛半径 $R_1$ 不小于原幂级数的收敛半径 $R$，即 $R_1\\ge R$。证明：由定理 1.7，逐项积分后的级数至少在 $(-R,R)$ 内收敛，故 $R_1\\ge R$。",
            "本小节的定理和推论很多，其证明不重要，关键是灵活运用计算。"
          ],
          "formulas": [
            "\\int_0^xS(t)\\,dt=\\sum_{n=0}^{\\infty}\\frac{a_n}{n+1}x^{n+1}\\quad(-R<x<R)",
            "R_1\\ge R"
          ],
          "exampleIds": [
            "pe-10-5-06",
            "pe-10-5-07"
          ],
          "source": "chap10-5.pdf",
          "pages": "第 17–18 页"
        },
        {
          "id": "pc-10-5-10",
          "sectionId": "pk-10-5",
          "kind": "theorem",
          "title": "定理 1.8 与推论 1.2–1.4：幂级数的可微性",
          "brief": "和函数在 $(-R,R)$ 内可导且可逐项求导：$S'(x)=\\sum na_nx^{n-1}$；逐项积分、逐项求导都不改变收敛半径；和函数在 $(-R,R)$ 内有任意阶导数且可逐项求导任意多次。",
          "body": [
            "定理 1.8：幂级数 $\\sum a_nx^n$ 的和函数 $S(x)$ 在收敛区间 $(-R,R)$ 内可导，且可逐项求导：$S'(x)=\\left(\\sum a_nx^n\\right)'=\\sum(a_nx^n)'=\\sum_{n=1}^{\\infty}na_nx^{n-1}$（$-R<x<R$）。也就是说，新的幂级数 $\\sum na_nx^{n-1}$ 正好就是 $S(x)$ 的导函数。",
            "证明：只需证逐项求导后的级数 $\\sum na_nx^{n-1}$ 在 $(-R,R)$ 内内闭一致收敛。任取 $0<b<R$，再取 $r$ 满足 $b<r<R$。当 $x\\in[-b,b]$ 时，$|na_nx^{n-1}|\\le n|a_n|b^{n-1}=\\dfrac{n}{r}|a_nr^n|\\left(\\dfrac{b}{r}\\right)^{n-1}$。由级数在 $r$ 处绝对收敛知 $|a_nr^n|\\le M$，故 $|na_nx^{n-1}|\\le\\dfrac{M}{r}n\\left(\\dfrac{b}{r}\\right)^{n-1}$。由于 $\\dfrac{b}{r}<1$，级数 $\\sum\\dfrac{M}{r}n\\left(\\dfrac{b}{r}\\right)^{n-1}$ 收敛（比值判别法），由魏尔斯特拉斯判别法，逐项求导后的级数在 $[-b,b]$ 上一致收敛，故在 $(-R,R)$ 内可逐项求导。",
            "推论 1.2：逐项求导得到的新幂级数 $\\sum na_nx^{n-1}$ 的收敛半径 $R_2$ 不小于原级数的收敛半径 $R$。",
            "推论 1.3：设 $\\sum a_nx^n=S(x)$ 的收敛半径为 $R$，则 ① 逐项积分得到的级数 $\\sum\\dfrac{a_n}{n+1}x^{n+1}$ 的收敛半径也是 $R$，其和函数为 $\\int_0^xS(t)\\,dt$；② 逐项求导得到的级数 $\\sum na_nx^{n-1}$ 的收敛半径也是 $R$，其和函数为 $S'(x)$。证明（以 ① 为例）：由定理 1.7 知 $R_1\\ge R$；另一方面，原级数是对 $\\sum\\dfrac{a_n}{n+1}x^{n+1}$ 逐项求导的结果，由推论 1.2 得 $R\\ge R_1$，故 $R_1=R$。同理可证 $R_2=R$。",
            "推论 1.4：和函数 $S(x)$ 在 $(-R,R)$ 内有任意阶导数，且可逐项求导任意多次：$S^{(k)}(x)=\\sum_{n=k}^{\\infty}n(n-1)\\cdots(n-k+1)a_nx^{n-k}$（$k=1,2,\\cdots$），这些级数的收敛半径都仍是 $R$。",
            "图示关系：$\\int_0^xS(t)\\,dt=\\sum a_n\\dfrac{x^{n+1}}{n+1}$ 与 $S(x)=\\sum a_nx^n$、$S'(x)=\\sum na_nx^{n-1}$、$S''(x)=\\sum n(n-1)a_nx^{n-2}$ 自上而下逐行求导，自下而上逐行积分。"
          ],
          "formulas": [
            "S'(x)=\\left(\\sum_{n=0}^{\\infty}a_nx^n\\right)'=\\sum_{n=1}^{\\infty}na_nx^{n-1}\\quad(-R<x<R)",
            "|na_nx^{n-1}|\\le\\frac{M}{r}n\\left(\\frac{b}{r}\\right)^{n-1}\\quad(0<b<r<R,\\ x\\in[-b,b])",
            "S^{(k)}(x)=\\sum_{n=k}^{\\infty}n(n-1)\\cdots(n-k+1)a_nx^{n-k}\\quad(k=1,2,\\cdots)",
            "\\int_0^xS(t)\\,dt=\\sum a_n\\frac{x^{n+1}}{n+1}\\ \\xleftrightarrow[\\text{积分}]{\\text{求导}}\\ S(x)=\\sum a_nx^n\\ \\xleftrightarrow[\\text{积分}]{\\text{求导}}\\ S'(x)=\\sum na_nx^{n-1}\\ \\xrightarrow{\\text{求导}}\\ S''(x)=\\sum n(n-1)a_nx^{n-2}"
          ],
          "exampleIds": [
            "pe-10-5-08",
            "pe-10-5-09",
            "pe-10-5-10"
          ],
          "source": "chap10-5.pdf",
          "pages": "第 19–20, 27 页"
        },
        {
          "id": "pc-10-5-11",
          "sectionId": "pk-10-5",
          "kind": "method",
          "title": "结论 1.1：求和函数的两种思路",
          "brief": "先积分后求导（系数含 $\\dfrac{1}{n}$ 等因子时），或先求导后积分（系数含 $n$ 等因子时）；也可利用四则运算、逐项求导解微分方程。常用几何级数 $\\dfrac{1}{1-x}=\\sum x^n$、$\\dfrac{1}{1+x}=\\sum(-1)^nx^n$ 要牢记。",
          "body": [
            "为求 $S(x)$ 的表达式，可先求其原函数（积分），再将原函数求导，即可求得 $S(x)$——先积分后求导（例 7）。",
            "为求 $S(x)$ 的表达式，可先求其导函数，再将导函数积分，即可求得 $S(x)$——先求导后积分（例 8、例 9）。",
            "更复杂的级数可结合幂级数的四则运算拆分、利用逐项求导的性质（推论 1.4）、或先逐项求导得到微分方程再求解（例 10）。",
            "常用幂级数 $\\dfrac{1}{1-x}=\\sum_{n=0}^{\\infty}x^n$（$-1<x<1$）与 $\\dfrac{1}{1+x}=\\sum_{n=0}^{\\infty}(-1)^nx^n$（$-1<x<1$）要牢牢记住，考试可直接使用。"
          ],
          "formulas": [
            "\\frac{1}{1-x}=\\sum_{n=0}^{\\infty}x^n\\quad(-1<x<1)",
            "\\frac{1}{1+x}=\\sum_{n=0}^{\\infty}(-1)^nx^n\\quad(-1<x<1)"
          ],
          "exampleIds": [
            "pe-10-5-07",
            "pe-10-5-08",
            "pe-10-5-09",
            "pe-10-5-10"
          ],
          "source": "chap10-5.pdf",
          "pages": "第 18–19, 21 页"
        },
        {
          "id": "pc-10-5-12",
          "sectionId": "pk-10-5",
          "kind": "formula",
          "title": "常见幂级数及其收敛区间（表）",
          "brief": "$\\dfrac{1}{1-x}$、$\\dfrac{1}{1+x}$、$(1+x)^\\alpha$、$\\sqrt{1\\pm x}$、$\\ln(1\\pm x)$、$\\ln\\dfrac{1+x}{1-x}$、$\\ln x$、$e^x$、$e^x-1$、$\\arctan x$、$\\sin x$、$\\cos x$ 的幂级数展开式及收敛域。",
          "body": [
            "$\\dfrac{1}{1-x}=\\sum_{n=0}^{\\infty}x^n$，收敛域 $-1<x<1$（在 $x=\\pm1$ 发散）；$\\dfrac{1}{1+x}=\\sum_{n=0}^{\\infty}(-1)^nx^n$，收敛域 $-1<x<1$（在 $x=\\pm1$ 发散）。",
            "$(1+x)^\\alpha=\\sum_{n=0}^{\\infty}\\binom{\\alpha}{n}x^n$，其中 $\\binom{\\alpha}{n}=\\dfrac{\\alpha(\\alpha-1)\\cdots(\\alpha-n+1)}{n!}$，$\\binom{\\alpha}{0}=1$，收敛域 $-1<x<1$（$x=\\pm1$ 处的敛散性与实数 $\\alpha$ 有关）；$\\sqrt{1+x}=\\sum_{n=0}^{\\infty}\\binom{1/2}{n}x^n$，收敛域 $-1\\le x\\le1$；$\\sqrt{1-x}=\\sum_{n=0}^{\\infty}(-1)^n\\binom{1/2}{n}x^n$，收敛域 $-1\\le x\\le1$。",
            "$\\ln(1+x)=\\sum_{n=1}^{\\infty}(-1)^{n-1}\\dfrac{x^n}{n}$，收敛域 $-1<x\\le1$（$x=1$ 处收敛于 $\\ln2$，$x=-1$ 处发散）；$\\ln(1-x)=-\\sum_{n=1}^{\\infty}\\dfrac{x^n}{n}$，收敛域 $-1\\le x<1$（$x=-1$ 处收敛于 $\\ln2$，$x=1$ 处发散）；$\\ln\\dfrac{1+x}{1-x}=2\\sum_{n=0}^{\\infty}\\dfrac{x^{2n+1}}{2n+1}$，收敛域 $-1<x<1$（在 $x=\\pm1$ 发散）；$\\ln x=\\sum_{n=1}^{\\infty}(-1)^{n+1}\\dfrac{(x-1)^n}{n}$，收敛域 $0<x\\le2$（$x=2$ 处收敛于 $\\ln2$，$x=0$ 处发散）。",
            "$e^x=\\sum_{n=0}^{\\infty}\\dfrac{x^n}{n!}$，$x\\in\\mathbb{R}$；$e^x-1=\\sum_{n=1}^{\\infty}\\dfrac{x^n}{n!}$，$x\\in\\mathbb{R}$；$\\arctan x=\\sum_{n=0}^{\\infty}(-1)^n\\dfrac{x^{2n+1}}{2n+1}$，收敛域 $-1\\le x\\le1$；$\\sin x=\\sum_{n=0}^{\\infty}(-1)^n\\dfrac{x^{2n+1}}{(2n+1)!}$，$x\\in\\mathbb{R}$；$\\cos x=\\sum_{n=0}^{\\infty}(-1)^n\\dfrac{x^{2n}}{(2n)!}$，$x\\in\\mathbb{R}$。",
            "二项级数补充：若 $\\alpha$ 为非负整数，级数终止为多项式，在全体实数上成立。否则收敛半径为 $1$。当 $\\alpha>0$ 时两个端点都绝对收敛；当 $-1<\\alpha<0$ 时仅 $x=1$ 条件收敛；当 $\\alpha\\le-1$ 时两端都发散。先由系数的大小判断绝对收敛，再在系数交错的端点检查条件收敛。"
          ],
          "formulas": [
            "\\frac{1}{1-x}=\\sum_{n=0}^{\\infty}x^n,\\quad \\frac{1}{1+x}=\\sum_{n=0}^{\\infty}(-1)^nx^n\\quad(-1<x<1)",
            "(1+x)^\\alpha=\\sum_{n=0}^{\\infty}\\binom{\\alpha}{n}x^n,\\quad \\binom{\\alpha}{n}=\\frac{\\alpha(\\alpha-1)\\cdots(\\alpha-n+1)}{n!}\\quad(-1<x<1)",
            "\\ln(1+x)=\\sum_{n=1}^{\\infty}(-1)^{n-1}\\frac{x^n}{n}\\ (-1<x\\le1),\\qquad \\ln(1-x)=-\\sum_{n=1}^{\\infty}\\frac{x^n}{n}\\ (-1\\le x<1)",
            "e^x=\\sum_{n=0}^{\\infty}\\frac{x^n}{n!},\\quad \\sin x=\\sum_{n=0}^{\\infty}(-1)^n\\frac{x^{2n+1}}{(2n+1)!},\\quad \\cos x=\\sum_{n=0}^{\\infty}(-1)^n\\frac{x^{2n}}{(2n)!}\\quad(x\\in\\mathbb{R})",
            "\\arctan x=\\sum_{n=0}^{\\infty}(-1)^n\\frac{x^{2n+1}}{2n+1}\\quad(-1\\le x\\le1)"
          ],
          "source": "chap10-5.pdf",
          "pages": "第 25–26 页"
        }
      ],
      "examples": [
        {
          "id": "pe-10-5-01",
          "sectionId": "pk-10-5",
          "label": "例 1",
          "problem": "求幂级数 $\\sum_{n=1}^{\\infty}\\dfrac{x^n}{\\sqrt n}$ 的收敛半径、收敛区间与收敛域。",
          "solution": [
            "当 $|x|>1$ 时，通项 $\\dfrac{x^n}{\\sqrt n}\\not\\to0$，级数发散；当 $|x|<1$ 时，由比值判别法 $\\lim\\left|\\dfrac{u_{n+1}}{u_n}\\right|=\\lim\\sqrt{\\dfrac{n}{n+1}}\\,|x|=|x|<1$，级数绝对收敛。因此收敛半径 $R=1$，收敛区间为 $(-1,1)$。",
            "讨论端点：$x=1$ 时级数 $\\sum\\dfrac{1}{\\sqrt n}$ 发散；$x=-1$ 时级数 $\\sum\\dfrac{(-1)^n}{\\sqrt n}$ 收敛（莱布尼茨判别法）。"
          ],
          "answer": "$R=1$，收敛区间 $(-1,1)$，收敛域 $[-1,1)$",
          "source": "chap10-5.pdf",
          "pages": "第 7 页"
        },
        {
          "id": "pe-10-5-02",
          "sectionId": "pk-10-5",
          "label": "例 2",
          "problem": "求下列幂级数的收敛半径和收敛域：(1) $\\sum_{n=1}^{\\infty}\\dfrac{n!}{(2n)!}x^n$；(2) $\\sum_{n=2}^{\\infty}\\dfrac{(-1)^n}{n\\ln n}x^n$；(3) $\\sum_{n=1}^{\\infty}(-1)^{n-1}\\dfrac{2n+1}{n}x^{2n}$。",
          "solution": [
            "(1) 令 $a_n=\\dfrac{n!}{(2n)!}$，则 $\\left|\\dfrac{a_{n+1}}{a_n}\\right|=\\dfrac{(n+1)!}{(2n+2)!}\\cdot\\dfrac{(2n)!}{n!}=\\dfrac{n+1}{(2n+2)(2n+1)}=\\dfrac{1}{2(2n+1)}\\to0$。由定理 1.3 知 $R=+\\infty$，收敛域为 $(-\\infty,+\\infty)$。",
            "(2) 令 $a_n=\\dfrac{(-1)^n}{n\\ln n}$，则 $\\left|\\dfrac{a_{n+1}}{a_n}\\right|=\\dfrac{n}{n+1}\\cdot\\dfrac{\\ln n}{\\ln(n+1)}\\to1$（化为函数极限后用洛必达法则），故 $l=1$，$R=1$。讨论端点：$x=1$ 时级数为 $\\sum_{n=2}^{\\infty}\\dfrac{(-1)^n}{n\\ln n}$，由莱布尼茨判别法收敛（由 $f(x)=x\\ln x$ 的导数 $f'(x)=\\ln x+1>0$（$x$ 充分大）知 $\\{n\\ln n\\}$ 单调递增，从而 $\\dfrac{1}{n\\ln n}$ 单调递减）；$x=-1$ 时级数为 $\\sum_{n=2}^{\\infty}\\dfrac{1}{n\\ln n}$，由积分判别法（与积分 $\\int\\dfrac{dx}{x\\ln x}$ 比较）发散。",
            "(3) 此级数只含偶次幂，奇数项系数 $a_{2n-1}=0$，故定理 1.3 不能直接使用，一般有两种方法求 $R$。",
            "方法一（比值判别法）：令 $u_n=(-1)^{n-1}\\dfrac{2n+1}{n}x^{2n}$，则 $\\lim\\left|\\dfrac{u_{n+1}}{u_n}\\right|=\\lim\\dfrac{(2n+3)n}{(n+1)(2n+1)}|x|^2=|x|^2$，故 $|x|<1$ 时绝对收敛，$|x|>1$ 时发散，$R=1$。",
            "方法二（变量替换）：令 $t=x^2$，级数化为 $\\sum_{n=1}^{\\infty}(-1)^{n-1}\\dfrac{2n+1}{n}t^n$，由定理 1.3 求得收敛半径 $R_t=1$，即 $|t|=x^2<1$，故原级数收敛区间为 $(-1,1)$。"
          ],
          "answer": "(1) $R=+\\infty$，收敛域 $\\mathbb{R}$；(2) $R=1$，收敛域 $(-1,1]$；(3) $R=1$，收敛区间 $(-1,1)$",
          "source": "chap10-5.pdf",
          "pages": "第 8–10 页",
          "editorNote": "讲义第 2 小题把 $(-1,1]$ 同时称为收敛区间与收敛域，其中收敛区间应为 $(-1,1)$，此处已按定义区分；第 3 小题讲义只求收敛半径，未讨论端点，此处从略。"
        },
        {
          "id": "pe-10-5-03",
          "sectionId": "pk-10-5",
          "label": "例 3",
          "problem": "求幂级数 $\\sum_{n=1}^{\\infty}\\dfrac{3^n+(-2)^n}{n}(x+1)^n$ 的收敛半径、收敛区间与收敛域。",
          "solution": [
            "令 $t=x+1$，级数化为 $\\sum_{n=1}^{\\infty}\\dfrac{3^n+(-2)^n}{n}t^n=\\sum a_nt^n$，其中 $a_n=\\dfrac{3^n+(-2)^n}{n}$。",
            "$\\dfrac{a_{n+1}}{a_n}=\\dfrac{3^{n+1}+(-2)^{n+1}}{n+1}\\cdot\\dfrac{n}{3^n+(-2)^n}=\\dfrac{n}{n+1}\\cdot\\dfrac{3+(-2)(-\\frac23)^n}{1+(-\\frac23)^n}\\to3$，故 $\\lim\\dfrac{a_{n+1}}{a_n}=3$，收敛半径 $R=\\dfrac13$，收敛区间为 $\\left(-\\dfrac13,\\dfrac13\\right)$。",
            "讨论端点：$t=\\dfrac13$ 时，级数为 $\\sum_{n=1}^{\\infty}\\dfrac{1+(-2/3)^n}{n}$，当 $n$ 充分大时 $\\dfrac{1+(-2/3)^n}{n}\\sim\\dfrac1n$，由比较判别法发散。",
            "$t=-\\dfrac13$ 时，级数为交错级数 $\\sum_{n=1}^{\\infty}(-1)^nv_n$，其中 $v_n=\\dfrac{1+(-2/3)^n}{n}$。为证 $\\{v_n\\}$ 单调递减（$n$ 充分大），引入连续函数 $f(x)=\\dfrac{1+a^x}{x}$（$a=\\dfrac23\\in(0,1)$），则 $f'(x)=\\dfrac{xa^x\\ln a-(1+a^x)}{x^2}=\\dfrac{N(x)}{x^2}$，其中 $N(x)=xa^x\\ln a-1-a^x$。由于 $0<a<1$，$\\ln a<0$，且 $xa^x\\ln a\\to0$（$x\\to+\\infty$），故 $N(x)\\to-1<0$，从而存在 $X_0>0$，使 $x>X_0$ 时 $f'(x)<0$。",
            "取整数 $n>X_0$，由 $f'(x)<0$ 知 $f$ 在 $[n,n+1]$ 上严格递减，故 $v_{n+1}=f(n+1)<f(n)=v_n$，即 $n$ 充分大时 $\\{v_n\\}$ 严格单调递减；又 $v_n\\to0$，于是交错级数 $\\sum(-1)^nv_n$ 收敛。",
            "综上，$\\sum a_nt^n$ 的收敛域为 $\\left[-\\dfrac13,\\dfrac13\\right)$。于是原级数 $\\sum_{n=1}^{\\infty}\\dfrac{3^n+(-1)^n2^n}{n}(x+1)^n$ 的收敛半径为 $\\dfrac13$，收敛区间为 $|x+1|<\\dfrac13$，即 $\\left(-\\dfrac43,-\\dfrac23\\right)$，收敛域为 $\\left[-\\dfrac43,-\\dfrac23\\right)$。"
          ],
          "answer": "$R=\\dfrac13$，收敛区间 $\\left(-\\dfrac43,-\\dfrac23\\right)$，收敛域 $\\left[-\\dfrac43,-\\dfrac23\\right)$",
          "source": "chap10-5.pdf",
          "pages": "第 10–12 页",
          "editorNote": "求 $R$ 时把级数记作 $\\sum_{n=0}^{\\infty}a_nt^n$，结论处把 $(-2)^n$ 写作 $(-1)^n2^n$，含义相同，此处统一按 $n\\ge1$、$(-2)^n$ 写。"
        },
        {
          "id": "pe-10-5-04",
          "sectionId": "pk-10-5",
          "label": "例 4",
          "problem": "求幂级数 $\\dfrac{x}{2}+\\dfrac{x^4}{4}+\\dfrac{x^9}{8}+\\cdots+\\dfrac{x^{n^2}}{2^n}+\\cdots$ 的收敛半径与收敛域。",
          "solution": [
            "该级数中很多系数为 0，不能用定理 1.3，需要用比值判别法。令 $u_n=\\dfrac{x^{n^2}}{2^n}$，则 $\\dfrac{u_{n+1}}{u_n}=\\dfrac{x^{(n+1)^2}}{2^{n+1}}\\cdot\\dfrac{2^n}{x^{n^2}}=\\dfrac12x^{(n+1)^2-n^2}=\\dfrac12x^{2n+1}$。",
            "于是 $\\lim\\left|\\dfrac{u_{n+1}}{u_n}\\right|=\\lim\\dfrac12|x|^{2n+1}=\\begin{cases}0, & |x|<1,\\\\ 1/2, & |x|=1,\\\\ +\\infty, & |x|>1.\\end{cases}$",
            "故 $|x|<1$ 时收敛，$|x|>1$ 时发散；$|x|=1$ 时极限为 $1/2<1$ 也收敛（此时实为等比级数）。所以收敛域为 $[-1,1]$。"
          ],
          "answer": "$R=1$，收敛域 $[-1,1]$",
          "source": "chap10-5.pdf",
          "pages": "第 12 页"
        },
        {
          "id": "pe-10-5-05",
          "sectionId": "pk-10-5",
          "label": "例 5",
          "problem": "求下列幂级数的收敛半径和收敛域：(1) $\\sum_{n=1}^{\\infty}n^nx^n$；(2) $\\sum_{n=1}^{\\infty}\\dfrac{x^n}{3^n+5^n}$。",
          "solution": [
            "(1) 令 $a_n=n^n$，则 $\\lim\\sqrt[n]{|a_n|}=\\lim n=+\\infty$，由定理 1.4 知 $R=0$，收敛域为 $\\{0\\}$。",
            "(2) 令 $a_n=\\dfrac{1}{3^n+5^n}$，则 $\\lim\\sqrt[n]{|a_n|}=\\lim\\dfrac{1}{5\\sqrt[n]{1+(\\frac35)^n}}=\\dfrac15$，故 $R=5$。再看边界点 $x=\\pm5$：$\\dfrac{(\\pm5)^n}{3^n+5^n}=\\dfrac{(\\pm1)^n}{1+(\\frac35)^n}\\to(\\pm1)^n\\ne0$，通项不趋于 0，级数在 $x=\\pm5$ 均发散。"
          ],
          "answer": "(1) $R=0$，收敛域 $\\{0\\}$；(2) $R=5$，收敛域 $(-5,5)$",
          "source": "chap10-5.pdf",
          "pages": "第 13–14 页"
        },
        {
          "id": "pe-10-5-06",
          "sectionId": "pk-10-5",
          "label": "例 6",
          "problem": "取最经典的几何级数 $S(x)=\\dfrac{1}{1-x}=\\sum_{n=0}^{\\infty}x^n$（$|x|<1$），两边积分，求 $\\sum_{n=1}^{\\infty}\\dfrac{x^n}{n}$ 的和函数。",
          "solution": [
            "两边积分：$\\int_0^xS(t)\\,dt=\\int_0^x\\sum_{n=0}^{\\infty}t^n\\,dt=\\sum_{n=0}^{\\infty}\\int_0^xt^n\\,dt=\\sum_{n=0}^{\\infty}\\dfrac{x^{n+1}}{n+1}$（$|x|<1$）。",
            "其中 $\\sum_{n=0}^{\\infty}\\dfrac{x^{n+1}}{n+1}=x+\\dfrac{x^2}{2}+\\dfrac{x^3}{3}+\\cdots=\\sum_{n=1}^{\\infty}\\dfrac{x^n}{n}$，而左边直接积分为 $\\int_0^x\\dfrac{1}{1-t}\\,dt=-\\ln(1-t)\\Big|_{t=0}^{x}=-\\ln(1-x)$。",
            "故 $-\\ln(1-x)=\\sum_{n=1}^{\\infty}\\dfrac{x^n}{n}$（$|x|<1$）。最终，我们通过一个幂级数获得了另外一个幂级数。"
          ],
          "answer": "$-\\ln(1-x)=\\sum_{n=1}^{\\infty}\\dfrac{x^n}{n}$（$|x|<1$）",
          "source": "chap10-5.pdf",
          "pages": "第 17 页"
        },
        {
          "id": "pe-10-5-07",
          "sectionId": "pk-10-5",
          "label": "例 7",
          "problem": "求幂级数 $\\sum_{n=1}^{\\infty}\\dfrac{2n-1}{2^n}x^{2n-2}$ 的和函数 $S(x)$，并计算 $S(1)$ 的值。（先积分后求导）",
          "solution": [
            "先用比值判别法求收敛区间：令 $u_n=\\dfrac{2n-1}{2^n}x^{2n-2}$，则 $\\lim\\left|\\dfrac{u_{n+1}}{u_n}\\right|=\\lim\\dfrac{2n+1}{2(2n-1)}|x|^2=\\dfrac{|x|^2}{2}<1$，即 $|x|<\\sqrt2$。端点 $x=\\pm\\sqrt2$ 处通项不趋于 0，发散。故收敛区间为 $(-\\sqrt2,\\sqrt2)$。",
            "在 $(-\\sqrt2,\\sqrt2)$ 内逐项积分：$\\int_0^xS(t)\\,dt=\\sum_{n=1}^{\\infty}\\dfrac{2n-1}{2^n}\\int_0^xt^{2n-2}\\,dt=\\sum_{n=1}^{\\infty}\\dfrac{2n-1}{2^n}\\cdot\\dfrac{x^{2n-1}}{2n-1}=\\sum_{n=1}^{\\infty}\\dfrac{x^{2n-1}}{2^n}$。",
            "而 $\\sum_{n=1}^{\\infty}\\dfrac{x^{2n-1}}{2^n}=\\dfrac{x}{2}\\sum_{n=1}^{\\infty}\\left(\\dfrac{x^2}{2}\\right)^{n-1}=\\dfrac{x}{2}\\cdot\\dfrac{1}{1-\\frac{x^2}{2}}=\\dfrac{x}{2-x^2}$，即 $\\int_0^xS(t)\\,dt=\\dfrac{x}{2-x^2}$。",
            "将上式两边求导，即得 $S(x)=\\left(\\dfrac{x}{2-x^2}\\right)'=\\dfrac{2+x^2}{(2-x^2)^2}$（$-\\sqrt2<x<\\sqrt2$）。特别当 $x=1$ 时有 $S(1)=3$，即 $\\sum_{n=1}^{\\infty}\\dfrac{2n-1}{2^n}=3$。"
          ],
          "answer": "$S(x)=\\dfrac{2+x^2}{(2-x^2)^2}$（$|x|<\\sqrt2$），$S(1)=3$",
          "source": "chap10-5.pdf",
          "pages": "第 18–19 页"
        },
        {
          "id": "pe-10-5-08",
          "sectionId": "pk-10-5",
          "label": "例 8",
          "problem": "求幂级数 $\\sum_{n=1}^{\\infty}(-1)^{n-1}\\dfrac{x^n}{n}$ 的和函数，并计算 $\\sum_{n=1}^{\\infty}(-1)^{n-1}\\dfrac1n$ 的值。（先求导后积分）",
          "solution": [
            "设 $S(x)=\\sum_{n=1}^{\\infty}(-1)^{n-1}\\dfrac{x^n}{n}$，其收敛域为 $(-1,1]$。在 $(-1,1)$ 内逐项求导：$S'(x)=\\sum_{n=1}^{\\infty}(-1)^{n-1}x^{n-1}=1-x+x^2-\\cdots=\\dfrac{1}{1+x}$（$-1<x<1$），其中用到了常用结果 $\\dfrac{1}{1+x}=\\sum_{n=0}^{\\infty}(-1)^nx^n$。",
            "两边从 0 到 $x$ 积分：$S(x)=\\int_0^x\\dfrac{1}{1+t}\\,dt=\\ln(1+x)$（$-1<x<1$）。",
            "又 $S(x)$ 在 $x=1$ 处（由定理 1.6）连续，故 $S(1)=\\lim\\limits_{x\\to1^-}S(x)=\\lim\\limits_{x\\to1^-}\\ln(1+x)=\\ln2$，即 $\\sum_{n=1}^{\\infty}(-1)^{n-1}\\dfrac1n=\\ln2$。",
            "所得展开式 $\\ln(1+x)=\\sum_{n=1}^{\\infty}(-1)^{n-1}\\dfrac{x^n}{n}$（$-1<x\\le1$）也是常用结果，考试可直接使用。"
          ],
          "answer": "$S(x)=\\ln(1+x)$（$-1<x\\le1$），$\\sum_{n=1}^{\\infty}(-1)^{n-1}\\dfrac1n=\\ln2$",
          "source": "chap10-5.pdf",
          "pages": "第 21 页",
          "editorNote": "讲义把收敛域 $(-1,1]$ 的验证留给读者自证。"
        },
        {
          "id": "pe-10-5-09",
          "sectionId": "pk-10-5",
          "label": "例 9",
          "problem": "求幂级数 $\\sum_{n=0}^{\\infty}(-1)^n\\dfrac{x^{2n+1}}{2n+1}$ 的和函数，并计算 $\\sum_{n=0}^{\\infty}(-1)^n\\dfrac{1}{2n+1}$ 的值。（先求导后积分）",
          "solution": [
            "先求收敛域：由比值判别法（$\\left|\\dfrac{u_{n+1}}{u_n}\\right|=\\dfrac{2n+1}{2n+3}|x|^2\\to|x|^2$）或直接由等比级数，级数的收敛域为 $[-1,1]$（端点处为莱布尼茨交错级数）。设 $S(x)=\\sum_{n=0}^{\\infty}(-1)^n\\dfrac{x^{2n+1}}{2n+1}$（$-1\\le x\\le1$）。",
            "在 $(-1,1)$ 内逐项求导：$S'(x)=\\sum_{n=0}^{\\infty}(-1)^nx^{2n}=1-x^2+x^4-\\cdots=\\dfrac{1}{1+x^2}$（$-1<x<1$），其中用到了常用结果 $\\dfrac{1}{1+x}=\\sum_{n=0}^{\\infty}(-1)^nx^n$（以 $x^2$ 代 $x$）。",
            "两边积分：$S(x)=\\int_0^x\\dfrac{1}{1+t^2}\\,dt=\\arctan x$（$-1<x<1$）。由连续性，在端点亦成立，故 $\\sum_{n=0}^{\\infty}(-1)^n\\dfrac{1}{2n+1}=\\arctan1=\\dfrac{\\pi}{4}$。",
            "得到的幂级数 $\\arctan x=\\sum_{n=0}^{\\infty}(-1)^n\\dfrac{x^{2n+1}}{2n+1}$（$-1\\le x\\le1$）也是常用结果，考试可以直接利用。"
          ],
          "answer": "$S(x)=\\arctan x$（$-1\\le x\\le1$），$\\sum_{n=0}^{\\infty}(-1)^n\\dfrac{1}{2n+1}=\\dfrac{\\pi}{4}$",
          "source": "chap10-5.pdf",
          "pages": "第 21–22 页"
        },
        {
          "id": "pe-10-5-10",
          "sectionId": "pk-10-5",
          "label": "例 10",
          "problem": "求下列幂级数的和函数：(1) $\\sum_{n=0}^{\\infty}\\dfrac{x^n}{n!}$（先求导后解微分方程）；(2) $\\sum_{n=0}^{\\infty}\\dfrac{n^2+1}{n!}x^n$（充分利用四则运算性质）；(3) $\\sum_{n=1}^{\\infty}n(n+1)x^{n-1}$（先积分 2 次后求导 2 次）。",
          "solution": [
            "(1) 级数 $\\sum\\dfrac{x^n}{n!}$ 的收敛域为 $(-\\infty,+\\infty)$（$a_n=\\dfrac{1}{n!}$，$\\lim\\left|\\dfrac{a_{n+1}}{a_n}\\right|=\\lim\\dfrac{1}{n+1}=0$）。设 $S(x)=\\sum_{n=0}^{\\infty}\\dfrac{x^n}{n!}$。逐项求导得 $S'(x)=\\sum_{n=1}^{\\infty}\\dfrac{x^{n-1}}{(n-1)!}=\\sum_{n=0}^{\\infty}\\dfrac{x^n}{n!}=S(x)$。解微分方程 $S'(x)=S(x)$ 得 $S(x)=Ce^x$，由初始条件 $S(0)=1$ 得 $C=1$，故 $\\sum_{n=0}^{\\infty}\\dfrac{x^n}{n!}=e^x$（$x\\in\\mathbb{R}$）。",
            "(2) 级数 $\\sum\\dfrac{n^2+1}{n!}x^n$ 的收敛域为 $(-\\infty,+\\infty)$（$a_n=\\dfrac{n^2+1}{n!}$，$\\lim\\left|\\dfrac{a_{n+1}}{a_n}\\right|=\\lim\\dfrac{(n+1)^2+1}{(n+1)(n^2+1)}=0$）。利用四则运算性质：$\\sum_{n=0}^{\\infty}\\dfrac{n^2+1}{n!}x^n=\\sum_{n=1}^{\\infty}\\dfrac{n^2}{n!}x^n+\\sum_{n=0}^{\\infty}\\dfrac{x^n}{n!}$。",
            "由 (1) 的结论 $\\sum\\dfrac{x^n}{n!}=e^x$，再利用四则运算性质求 $\\sum\\dfrac{n^2}{n!}x^n$：$\\sum_{n=1}^{\\infty}\\dfrac{n^2}{n!}x^n=\\sum_{n=1}^{\\infty}\\dfrac{n}{(n-1)!}x^n=\\sum_{n=1}^{\\infty}\\dfrac{n-1}{(n-1)!}x^n+\\sum_{n=1}^{\\infty}\\dfrac{x^n}{(n-1)!}=x^2\\sum_{n=2}^{\\infty}\\dfrac{x^{n-2}}{(n-2)!}+x\\sum_{n=1}^{\\infty}\\dfrac{x^{n-1}}{(n-1)!}=x^2e^x+xe^x=e^x(x^2+x)$。这里用到的代数变形技巧值得学习。",
            "于是 $\\sum_{n=0}^{\\infty}\\dfrac{n^2+1}{n!}x^n=e^x(x^2+x+1)$（$x\\in\\mathbb{R}$）。",
            "(3) 令 $a_n=n(n+1)$，则 $\\left|\\dfrac{a_{n+1}}{a_n}\\right|=\\dfrac{(n+1)(n+2)}{n(n+1)}=\\dfrac{n+2}{n}\\to1$，故 $R=1$。端点 $x=\\pm1$ 处通项 $u_n=n(n+1)(\\pm1)^{n-1}$ 不趋于 0，级数发散，收敛域为 $(-1,1)$。设 $S(x)=\\sum_{n=1}^{\\infty}n(n+1)x^{n-1}$。",
            "注意到 $(x^{n+1})''=n(n+1)x^{n-1}$，利用逐项求导性质（推论 1.4），$S(x)=\\sum_{n=1}^{\\infty}(x^{n+1})''=\\left(\\sum_{n=1}^{\\infty}x^{n+1}\\right)''$。而 $\\sum_{n=1}^{\\infty}x^{n+1}=x^2\\sum_{n=1}^{\\infty}x^{n-1}=\\dfrac{x^2}{1-x}$（$-1<x<1$），于是 $S(x)=\\left(\\dfrac{x^2}{1-x}\\right)''=\\dfrac{2}{(1-x)^3}$（$-1<x<1$）。"
          ],
          "answer": "(1) $e^x$；(2) $e^x(x^2+x+1)$；(3) $\\dfrac{2}{(1-x)^3}$（$-1<x<1$）",
          "source": "chap10-5.pdf",
          "pages": "第 22–25 页"
        }
      ]
    },
    {
      "id": "pk-10-6",
      "chapterId": "pk-ch10",
      "number": "10.6",
      "title": "泰勒级数",
      "intro": "本节研究幂级数的反问题——函数的幂级数展开：给定函数 $f(x)$，能否找到幂级数使其和函数在某点附近恰为 $f(x)$？先给出两个必要条件（在收敛区间内有任意阶导数；展开式系数唯一），证明幂级数展开式的唯一性定理，定义泰勒级数与麦克劳林级数，并用反例 $\\mathrm{e}^{-1/x^2}$ 说明可展函数类 $C^\\omega$ 严格包含于光滑函数类 $C^\\infty$；再给出充要条件——泰勒公式余项 $R_n(x)\\to0$；然后逐一推导 $\\mathrm{e}^x$、$\\sin x$、$\\cos x$、$\\arctan x$、$\\ln(1+x)$、$(1+x)^\\alpha$ 六个基本展开式（重点牢记公式），通过例 1.2–1.7 演示代换、四则运算、逐项求导与积分、待定系数等间接展开法，例 1.8 展示幂级数在近似计算中的应用；最后选读柯西余项命题及其对 $(1+x)^\\alpha$ 展开式的证明（不考）。",
      "sources": [
        "chap10-6.pdf"
      ],
      "cards": [
        {
          "id": "pc-10-6-01",
          "sectionId": "pk-10-6",
          "kind": "definition",
          "title": "函数的幂级数展开问题与两个必要条件",
          "brief": "已知 $f(x)$，问是否存在幂级数 $\\sum a_n(x-x_0)^n$ 使其和函数恰为 $f(x)$。必要条件一：$f$ 在收敛区间内有任意阶导数；必要条件二（定理 1.1）：展开系数唯一，必为 $a_n=\\dfrac{f^{(n)}(x_0)}{n!}$。",
          "body": [
            "在本章 §5 中讨论了幂级数的收敛域以及收敛域内和函数的性质。现在研究相反的问题：已知一个函数 $f(x)$，要问能否找到一个幂级数，使这个幂级数的和函数在某一点附近正好是事先给定的函数 $f(x)$？这就是所谓函数的幂级数展开问题。",
            "设给定函数 $y=f(x)$（$x_0-R<x<x_0+R$）。假如它能展开成一个幂级数，即存在 $\\sum_{n=0}^{\\infty}a_n(x-x_0)^n$ 使得 $f(x)=\\sum_{n=0}^{\\infty}a_n(x-x_0)^n$（$x_0-R<x<x_0+R$），那么 $f(x)$ 应当具备哪些性质？换句话说，函数能展开成幂级数的必要条件是什么？",
            "第一个结论：幂级数的和函数在其收敛域内无穷次可导（有任意阶导数）。因此若 $y=f(x)$ 在 $(x_0-R,x_0+R)$ 上能展开成幂级数，则它必然在此区间内有任意阶导数。也就是说，“可展成幂级数的函数类”在“有任意阶导数的函数类”之中，不是随便什么函数都可以展开成幂级数。",
            "第二个结论：假如 $f(x)$ 能展开成幂级数，那么系数 $a_n$ 如何确定？是否还有另一组不同的系数 $\\{a'_n\\}$ 也使 $f(x)=\\sum a'_n(x-x_0)^n$？定理 1.1 说明：若能展开为幂级数，则这个幂级数的系数是唯一确定的，因而该幂级数也唯一确定，其必为 $f(x)=\\sum_{n=0}^{\\infty}\\dfrac{f^{(n)}(x_0)}{n!}(x-x_0)^n$（$x_0-R<x<x_0+R$）。这一性质简称为幂级数展开式的唯一性。"
          ],
          "formulas": [
            "f(x)=\\sum_{n=0}^{\\infty}a_n(x-x_0)^n,\\quad x_0-R<x<x_0+R",
            "f(x)=\\sum_{n=0}^{\\infty}\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n,\\quad x_0-R<x<x_0+R"
          ],
          "source": "chap10-6.pdf",
          "pages": "第 3 页"
        },
        {
          "id": "pc-10-6-02",
          "sectionId": "pk-10-6",
          "kind": "theorem",
          "title": "定理 1.1：幂级数展开式的唯一性",
          "brief": "若 $\\sum a_n(x-x_0)^n$ 在 $(x_0-R,x_0+R)$ 内收敛于 $f(x)$，则 $a_n=\\dfrac{1}{n!}f^{(n)}(x_0)$（$n=0,1,2,\\cdots$，$f^{(0)}(x_0)=f(x_0)$）。证法：逐项求导后令 $x=x_0$。",
          "body": [
            "定理 1.1：设级数 $\\sum_{n=0}^{\\infty}a_n(x-x_0)^n$ 在区间 $(x_0-R,x_0+R)$ 内收敛于函数 $f(x)$，即 $f(x)=\\sum_{n=0}^{\\infty}a_n(x-x_0)^n$（$x_0-R<x<x_0+R$），那么该幂级数的系数 $a_n=\\dfrac{1}{n!}f^{(n)}(x_0)$（$n=0,1,2,\\cdots$），这里 $f^{(0)}(x_0)=f(x_0)$。",
            "证明：显然 $f(x_0)=a_0$。由幂级数的性质知，和函数 $f(x)$ 在收敛区间 $(x_0-R,x_0+R)$ 内有任意阶导函数，且可逐项求导，于是展开后有 $f'(x)=\\sum_{k=1}^{\\infty}a_k\\dfrac{k!}{(k-1)!}(x-x_0)^{k-1}=a_1+2a_2(x-x_0)+\\cdots+na_n(x-x_0)^{n-1}+\\cdots$；$f''(x)=\\sum_{k=2}^{\\infty}a_k\\dfrac{k!}{(k-2)!}(x-x_0)^{k-2}=2a_2+6a_3(x-x_0)+\\cdots+n(n-1)a_n(x-x_0)^{n-2}+\\cdots$；一般地 $f^{(n)}(x)=\\sum_{k=n}^{\\infty}a_k\\dfrac{k!}{(k-n)!}(x-x_0)^{k-n}=n!\\,a_n+(n+1)!\\,a_{n+1}(x-x_0)+\\cdots$。在以上各式中令 $x=x_0$，即得 $a_n=\\dfrac{1}{n!}f^{(n)}(x_0)$（$n=1,2,\\cdots$）。证毕。",
            "推论 1：如果同时有两个幂级数 $\\sum a_n(x-x_0)^n$ 和 $\\sum a'_n(x-x_0)^n$ 在 $(x_0-R,x_0+R)$ 内收敛于同一个函数 $f(x)$，那么这两个幂级数的系数完全相等：$a_n=a'_n=\\dfrac{1}{n!}f^{(n)}(x_0)$。",
            "推论 2：设级数 $\\sum a_n(x-x_0)^n$ 在 $(x_0-R,x_0+R)$ 内收敛于 $f(x)$，则该幂级数是 $f(x)$ 在该区间上展开成幂级数的唯一方式。",
            "推论 3：给定定义在 $(x_0-R,x_0+R)$ 的任意阶可导函数 $f(x)$，如果幂级数 $\\sum\\dfrac{f^{(n)}(x_0)}{n!}(x-x_0)^n$ 能收敛到 $f(x)$（即便 $f$ 任意阶可导，该级数也不一定收敛到 $f$），那么它就是 $f$ 展开成幂级数的唯一方式；反之，如果该级数不能收敛到 $f(x)$，那么也不会存在其他能在该区间上收敛到 $f(x)$ 的幂级数了——如果还存在其他收敛到 $f$ 的幂级数，由唯一性它一定长成上式的样子，但上式不收敛，矛盾。此时 $f(x)$ 在该区间上怎么也展开不成幂级数。"
          ],
          "formulas": [
            "a_n=\\frac{1}{n!}f^{(n)}(x_0),\\quad n=0,1,2,\\cdots\\quad(f^{(0)}(x_0)=f(x_0))",
            "f^{(n)}(x)=\\sum_{k=n}^{\\infty}a_k\\frac{k!}{(k-n)!}(x-x_0)^{k-n}=n!\\,a_n+(n+1)!\\,a_{n+1}(x-x_0)+\\cdots",
            "a_n=a'_n=\\frac{1}{n!}f^{(n)}(x_0)"
          ],
          "editorNote": "讲义推论 1 中写作 $a_n=a'_m=\\dfrac{1}{n!}f^{(n)}(x_0)$，其中 $a'_m$ 应为 $a'_n$，此处已更正；推论 3 证明括号中“如何还存在”应为“如果还存在”，按文意写入。",
          "source": "chap10-6.pdf",
          "pages": "第 4–5 页"
        },
        {
          "id": "pc-10-6-03",
          "sectionId": "pk-10-6",
          "kind": "definition",
          "title": "定义 1.1：泰勒级数与麦克劳林级数",
          "brief": "若 $f$ 在 $x_0$ 处有任意阶导数，级数 $\\sum\\dfrac{f^{(n)}(x_0)}{n!}(x-x_0)^n$ 称为 $f$ 在 $x_0$ 处的泰勒级数，记作 $f(x)\\sim\\sum\\dfrac{f^{(n)}(x_0)}{n!}(x-x_0)^n$；$x_0=0$ 时称为麦克劳林级数。泰勒级数未必收敛到 $f$（反例 $\\mathrm{e}^{-1/x^2}$），故 $C^\\omega\\subsetneq C^\\infty$。",
          "body": [
            "定义 1.1：设 $y=f(x)$ 是任意给定的函数，并假定它在 $x_0$ 处有任意阶导数，这时级数 $\\sum_{n=0}^{\\infty}\\dfrac{f^{(n)}(x_0)}{n!}(x-x_0)^n$ 称为 $f(x)$ 在 $x_0$ 处的泰勒级数，记作 $f(x)\\sim\\sum_{n=0}^{\\infty}\\dfrac{f^{(n)}(x_0)}{n!}(x-x_0)^n$。特别当 $x_0=0$ 时，形如 $\\sum_{n=0}^{\\infty}\\dfrac{f^{(n)}(0)}{n!}x^n$ 的级数称为 $f(x)$ 的麦克劳林级数（我们考虑最多的情况）。",
            "提醒：谈论一个函数的泰勒级数时，并没有涉及它的收敛性，也没有涉及它是否收敛于给定的函数。一个函数的泰勒级数是否一定收敛到 $f(x)$？回答是否定的，例 1（$f(x)=\\mathrm{e}^{-1/x^2}$（$x\\ne0$），$f(0)=0$）就是反例：它在 0 处各阶导数全为 0，泰勒级数恒为 0，除 $x=0$ 外都不收敛到 $f(x)$。",
            "术语：若一个函数的泰勒级数并不收敛到这个函数，由定理 1.1 知也没有其他幂级数能收敛到它，这时称该函数不能展开为幂级数；若泰勒级数收敛到这个函数，则称该函数能展开成幂级数，这时称其泰勒级数为其泰勒展开式。不严谨地，“函数能否展开成幂级数”“函数能否展开成泰勒级数”“函数能否泰勒展开或幂级数展开”都是同一个意思。",
            "注意：上学期也学习了“泰勒展开”一词，其展开为一个 $n$ 阶泰勒多项式加皮亚诺余项或拉格朗日余项。如果不特别强调，本学期和考试中出现的“泰勒展开”就是问它的幂级数展开形式，也就是求其泰勒级数。",
            "在现代数学文献中，常用 $C^\\infty$ 表示有任意阶导数的函数类，用 $C^\\omega$ 表示可展开成幂级数的函数类。前面的讨论说明 $C^\\omega\\subset C^\\infty$ 且 $C^\\omega\\ne C^\\infty$，即 $C^\\omega$ 严格包含于 $C^\\infty$ 之中。",
            "图 1（例 1 配图，文字概述）：灰色网格坐标系，横轴刻度 $-3,-2,-1,0,1,2,3$，纵轴标出 1（原点标 0）；红色曲线为 $f(x)=\\mathrm{e}^{-1/x^2}$（$x\\ne0$）、$f(0)=0$ 的图像，在 $x=0$ 附近极平坦地贴着横轴，向两侧迅速上升并趋于水平渐近线 $y=1$，曲线关于纵轴对称。"
          ],
          "formulas": [
            "f(x)\\sim\\sum_{n=0}^{\\infty}\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n",
            "\\text{麦克劳林级数：}\\sum_{n=0}^{\\infty}\\frac{f^{(n)}(0)}{n!}x^n",
            "C^\\omega\\subset C^\\infty\\ \\text{且}\\ C^\\omega\\ne C^\\infty"
          ],
          "exampleIds": [
            "pe-10-6-01"
          ],
          "source": "chap10-6.pdf",
          "pages": "第 5–6 页"
        },
        {
          "id": "pc-10-6-04",
          "sectionId": "pk-10-6",
          "kind": "corollary",
          "title": "幂级数与泰勒级数的关系",
          "brief": "任何收敛半径 $R>0$ 的幂级数，必定是它的和函数在中心处的泰勒级数；反之，任意阶可导函数的泰勒级数形式上是幂级数，但同一个幂级数可能是不同函数的泰勒级数（只有和函数才真正“展开”成它）。",
          "body": [
            "问题 1：幂级数的和函数的泰勒级数是原本的幂级数吗？是的（见定理 1.1 及其前面的讨论）。",
            "问题 2：所有的幂级数都来源于某个函数的泰勒展开？这要看把“幂级数”当成什么。如果把它当作一个纯代数对象，只是写成 $\\sum a_n(x-x_0)^n$ 而不要求在任何点上收敛，这样的级数并不一定对应任何和函数，自然谈不上某函数的泰勒展开。但如果该级数在 $x=x_0$ 的某邻域 $|x-x_0|<R$（$R>0$）上收敛，那么它必然定义了一个在该区间上的函数 $f(x):=\\sum a_n(x-x_0)^n$，且 $f$ 在 $x_0$ 处所有阶导数都存在，$f^{(n)}(x_0)=n!\\,a_n$。因此 $f(x)$ 的泰勒级数 $\\sum\\dfrac{f^{(n)}(x_0)}{n!}(x-x_0)^n=\\sum a_n(x-x_0)^n$ 就是原来的幂级数。总之，任何收敛半径大于零的幂级数，必定是它所对应的和函数的泰勒级数。",
            "问题 3：不管收敛性，任何任意阶可导函数 $f(x)$ 在 $x_0$ 处的泰勒级数形式上显然是一个幂级数；但给定一个幂级数，它可能是不同的 $f(x)$ 在 $x_0$ 处的泰勒级数。见例 1：函数 $f(x)=\\mathrm{e}^{-1/x^2}$（$x\\ne0$）、$f(0)=0$ 和零函数在 0 处有相同的泰勒级数（恒为 0 的级数），但只有零函数才是该泰勒级数的和函数。"
          ],
          "formulas": [
            "f(x):=\\sum_{n=0}^{\\infty}a_n(x-x_0)^n\\ \\Rightarrow\\ f^{(n)}(x_0)=n!\\,a_n",
            "\\sum_{n=0}^{\\infty}\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n=\\sum_{n=0}^{\\infty}a_n(x-x_0)^n\\quad(R>0)"
          ],
          "exampleIds": [
            "pe-10-6-01"
          ],
          "source": "chap10-6.pdf",
          "pages": "第 6–7 页"
        },
        {
          "id": "pc-10-6-05",
          "sectionId": "pk-10-6",
          "kind": "theorem",
          "title": "定理 1.2：函数能展开为泰勒级数的充要条件",
          "brief": "设 $f$ 在含 $x_0$ 的区间 $(a,b)$ 内有任意阶导函数，则 $f$ 在 $(a,b)$ 内能展开为泰勒级数（泰勒级数收敛到原函数）的充要条件是 $\\lim_{n\\to\\infty}R_n(x)=0$（$x\\in(a,b)$），其中 $R_n(x)=f(x)-S_{n+1}(x)$ 为泰勒公式的余项。",
          "body": [
            "研究泰勒级数何时收敛于该函数的主要工具是带余项的泰勒公式。设 $y=f(x)$ 在 $x=x_0$ 处有任意阶导数，又设 $f(x)\\sim\\sum\\dfrac{f^{(n)}(x_0)}{n!}(x-x_0)^n$。上述级数的前 $(n+1)$ 项之部分和就是上学期学习的 $n$ 阶泰勒多项式：$S_{n+1}(x)=f(x_0)+f'(x_0)(x-x_0)+\\dfrac{f''(x_0)}{2!}(x-x_0)^2+\\cdots+\\dfrac{1}{n!}f^{(n)}(x_0)(x-x_0)^n$。",
            "令 $R_n(x):=f(x)-S_{n+1}(x)$，即 $R_n(x)=f(x)-f(x_0)-\\dfrac{f'(x_0)}{1!}(x-x_0)-\\dfrac{f''(x_0)}{2!}(x-x_0)^2-\\cdots-\\dfrac{f^{(n)}(x_0)}{n!}(x-x_0)^n$。回顾上学期第四章 §4，这恰好就是函数 $f(x)$ 的泰勒公式之余项。",
            "根据级数收敛的定义，$f(x)$ 的泰勒级数在点 $x$ 处收敛于 $f(x)$ 是指其部分和 $S_{n+1}(x)$ 收敛于 $f(x)$。于是有定理 1.2：设函数 $f(x)$ 在含有点 $x_0$ 的某个区间 $(a,b)$ 内有任意阶的导函数，则 $f(x)$ 在 $(a,b)$ 内能展开为泰勒级数（即其泰勒级数收敛到原函数）的充要条件是 $\\lim_{n\\to\\infty}R_n(x)=0$（$x\\in(a,b)$），其中 $R_n(x)$ 为 $f(x)$ 的泰勒公式的余项。",
            "泰勒公式的余项可以表示成拉格朗日余项：$R_n(x)=\\dfrac{1}{(n+1)!}f^{(n+1)}(x_0+\\theta(x-x_0))(x-x_0)^{n+1}$（$0<\\theta<1$）。利用这个余项公式，可以证明基本初等函数 $\\sin x$、$\\cos x$ 及 $\\mathrm{e}^x$ 的余项都趋向于 0，因而它们都可以展开成幂级数。",
            "但是对于 $\\arctan x$ 及 $\\ln(1+x)$ 等函数，用拉格朗日余项不易证明 $R_n(x)\\to0$，因而须用其他方法或其他形式的余项公式（本节末尾的柯西余项）来解决问题。"
          ],
          "formulas": [
            "S_{n+1}(x)=f(x_0)+f'(x_0)(x-x_0)+\\frac{f''(x_0)}{2!}(x-x_0)^2+\\cdots+\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n",
            "R_n(x)=f(x)-S_{n+1}(x)",
            "f\\ \\text{在}\\ (a,b)\\ \\text{内能展开为泰勒级数}\\iff\\lim_{n\\to\\infty}R_n(x)=0\\quad(x\\in(a,b))",
            "R_n(x)=\\frac{f^{(n+1)}(x_0+\\theta(x-x_0))}{(n+1)!}(x-x_0)^{n+1}\\quad(0<\\theta<1)"
          ],
          "source": "chap10-6.pdf",
          "pages": "第 7 页"
        },
        {
          "id": "pc-10-6-06",
          "sectionId": "pk-10-6",
          "kind": "formula",
          "title": "1.4.1 $\\mathrm{e}^x$ 的泰勒展开式",
          "brief": "$\\mathrm{e}^x=\\sum_{n=0}^{\\infty}\\dfrac{x^n}{n!}=1+x+\\dfrac{x^2}{2!}+\\cdots+\\dfrac{x^n}{n!}+\\cdots$（$-\\infty<x<+\\infty$）。证法：$(\\mathrm{e}^x)^{(n)}|_{x=0}=1$，拉格朗日余项 $|R_n(x)|\\le\\dfrac{\\mathrm{e}^{|x|}}{(n+1)!}|x|^{n+1}\\to0$。",
          "body": [
            "注释 1.1：请先复习上一学期的“带拉格朗日余项的泰勒公式”。本小节的推理证明不重要，重点是要把它们的泰勒展开公式牢记于心。",
            "显然 $\\mathrm{e}^x$ 在 $(-\\infty,+\\infty)$ 内有任意阶导函数，且 $(\\mathrm{e}^x)^{(n)}|_{x=0}=1$（$n=0,1,2,\\cdots$），因而其泰勒级数为 $\\sum_{n=0}^{\\infty}\\dfrac{x^n}{n!}=1+x+\\dfrac{1}{2!}x^2+\\cdots+\\dfrac{1}{n!}x^n+\\cdots$。",
            "又其余项满足 $|R_n(x)|=\\left|\\dfrac{\\mathrm{e}^{\\theta x}}{(n+1)!}x^{n+1}\\right|\\le\\dfrac{\\mathrm{e}^{|x|}}{(n+1)!}|x|^{n+1}$。对任意取定的 $x\\in(-\\infty,+\\infty)$，$\\dfrac{\\mathrm{e}^{|x|}}{(n+1)!}|x|^{n+1}\\to0$（$n\\to\\infty$），因而 $R_n(x)\\to0$。由定理 1.2 知 $\\mathrm{e}^x$ 的泰勒级数收敛到 $\\mathrm{e}^x$，即 $\\mathrm{e}^x=\\sum_{n=0}^{\\infty}\\dfrac{x^n}{n!}$（$-\\infty<x<+\\infty$）。",
            "另外，上一节的例题中已用“先求导后解微分方程”得到这一结果；利用幂级数展开式的唯一性知这就是指数函数的泰勒展开。"
          ],
          "formulas": [
            "\\mathrm{e}^x=\\sum_{n=0}^{\\infty}\\frac{x^n}{n!}=1+x+\\frac{1}{2!}x^2+\\cdots+\\frac{1}{n!}x^n+\\cdots\\quad(-\\infty<x<+\\infty)",
            "|R_n(x)|\\le\\frac{\\mathrm{e}^{|x|}}{(n+1)!}|x|^{n+1}\\to0\\quad(n\\to\\infty)"
          ],
          "source": "chap10-6.pdf",
          "pages": "第 8 页"
        },
        {
          "id": "pc-10-6-07",
          "sectionId": "pk-10-6",
          "kind": "formula",
          "title": "1.4.2 $\\sin x$ 与 $\\cos x$ 的泰勒展开式",
          "brief": "$\\sin x=\\sum_{n=1}^{\\infty}(-1)^{n-1}\\dfrac{x^{2n-1}}{(2n-1)!}=x-\\dfrac{x^3}{3!}+\\dfrac{x^5}{5!}-\\cdots$；$\\cos x=\\sum_{n=0}^{\\infty}(-1)^n\\dfrac{x^{2n}}{(2n)!}=1-\\dfrac{x^2}{2!}+\\dfrac{x^4}{4!}-\\cdots$；均在 $\\mathbb{R}$ 上成立。",
          "body": [
            "$\\sin x$ 在 $(-\\infty,+\\infty)$ 内也有任意阶导函数，且其余项 $R_{2n}(x)$ 可表为 $R_{2n}(x)=(-1)^n\\dfrac{\\cos\\theta x}{(2n+1)!}x^{2n+1}$（$-\\infty<x<+\\infty$，$0<\\theta<1$）。",
            "对任意取定的 $x\\in(-\\infty,+\\infty)$，有 $|R_{2n}(x)|\\le\\dfrac{1}{(2n+1)!}|x|^{2n+1}\\to0$（$n\\to\\infty$），因而 $\\sin x$ 的泰勒展开式为 $\\sin x=\\sum_{n=1}^{\\infty}(-1)^{n-1}\\dfrac{x^{2n-1}}{(2n-1)!}=x-\\dfrac{x^3}{3!}+\\dfrac{x^5}{5!}-\\cdots+(-1)^{n-1}\\dfrac{x^{2n-1}}{(2n-1)!}+\\cdots$（$-\\infty<x<+\\infty$）。",
            "同理，$\\cos x$ 的泰勒展开式为 $\\cos x=\\sum_{n=0}^{\\infty}(-1)^n\\dfrac{x^{2n}}{(2n)!}=1-\\dfrac{x^2}{2!}+\\dfrac{x^4}{4!}-\\cdots+(-1)^n\\dfrac{x^{2n}}{(2n)!}+\\cdots$（$-\\infty<x<+\\infty$）。"
          ],
          "formulas": [
            "\\sin x=\\sum_{n=1}^{\\infty}(-1)^{n-1}\\frac{x^{2n-1}}{(2n-1)!}=x-\\frac{x^3}{3!}+\\frac{x^5}{5!}-\\cdots\\quad(-\\infty<x<+\\infty)",
            "\\cos x=\\sum_{n=0}^{\\infty}(-1)^n\\frac{x^{2n}}{(2n)!}=1-\\frac{x^2}{2!}+\\frac{x^4}{4!}-\\cdots\\quad(-\\infty<x<+\\infty)",
            "|R_{2n}(x)|\\le\\frac{|x|^{2n+1}}{(2n+1)!}\\to0"
          ],
          "editorNote": "讲义在 $\\sin x$ 展开式 $x-\\dfrac{x^3}{3!}+\\dfrac{x^5}{5!}$ 之后与 $\\cos x$ 展开式 $1-\\dfrac{x^2}{2!}+\\dfrac{x^4}{4!}$ 之后均写作“$+\\cdots$”，按交错符号下一项应为负，此处更正为“$-\\cdots$”。",
          "source": "chap10-6.pdf",
          "pages": "第 8 页"
        },
        {
          "id": "pc-10-6-08",
          "sectionId": "pk-10-6",
          "kind": "formula",
          "title": "1.4.3–1.4.4 $\\arctan x$ 与 $\\ln(1+x)$ 的泰勒展开式",
          "brief": "$\\arctan x=\\sum_{n=0}^{\\infty}(-1)^n\\dfrac{x^{2n+1}}{2n+1}$（$-1\\le x\\le1$）；$\\ln(1+x)=\\sum_{n=1}^{\\infty}(-1)^{n-1}\\dfrac{x^n}{n}$（$-1<x\\le1$）。均由 §5 的例题（逐项积分求和函数）加展开式唯一性得到。",
          "body": [
            "由本章 §5 中例 8（先求导后积分求得 $\\sum(-1)^n\\dfrac{x^{2n+1}}{2n+1}$ 的和函数为 $\\arctan x$）以及幂级数展开式的唯一性知，$\\arctan x$ 的泰勒展开式为 $\\arctan x=\\sum_{n=0}^{\\infty}(-1)^n\\dfrac{x^{2n+1}}{2n+1}=x-\\dfrac{x^3}{3}+\\dfrac{x^5}{5}-\\cdots+(-1)^n\\dfrac{x^{2n+1}}{2n+1}+\\cdots$（$-1\\le x\\le1$）。",
            "由本章 §5 中例 7（逐项积分求得 $\\sum(-1)^{n-1}\\dfrac{x^n}{n}$ 的和函数为 $\\ln(1+x)$）以及幂级数展开式的唯一性知，$\\ln(1+x)$ 的泰勒展开式为 $\\ln(1+x)=\\sum_{n=1}^{\\infty}(-1)^{n-1}\\dfrac{x^n}{n}=x-\\dfrac{x^2}{2}+\\dfrac{x^3}{3}-\\cdots+(-1)^{n-1}\\dfrac{x^n}{n}+\\cdots$（$-1<x\\le1$）。",
            "这两个函数用拉格朗日余项不易直接证明 $R_n(x)\\to0$（见定理 1.2 后的讨论），借助 §5 已求出的和函数与唯一性定理是更简便的途径。"
          ],
          "formulas": [
            "\\arctan x=\\sum_{n=0}^{\\infty}(-1)^n\\frac{x^{2n+1}}{2n+1}=x-\\frac{x^3}{3}+\\frac{x^5}{5}-\\cdots\\quad(-1\\le x\\le1)",
            "\\ln(1+x)=\\sum_{n=1}^{\\infty}(-1)^{n-1}\\frac{x^n}{n}=x-\\frac{x^2}{2}+\\frac{x^3}{3}-\\cdots\\quad(-1<x\\le1)"
          ],
          "exampleIds": [
            "pe-10-6-02"
          ],
          "source": "chap10-6.pdf",
          "pages": "第 8–9 页"
        },
        {
          "id": "pc-10-6-09",
          "sectionId": "pk-10-6",
          "kind": "formula",
          "title": "1.4.5 $(1+x)^\\alpha$ 的泰勒展开式（广义二项式展开）",
          "brief": "$(1+x)^\\alpha=\\sum_{n=0}^{\\infty}\\binom{\\alpha}{n}x^n=1+\\alpha x+\\dfrac{\\alpha(\\alpha-1)}{2!}x^2+\\cdots$（$-1<x<1$），$\\binom{\\alpha}{n}=\\dfrac{\\alpha(\\alpha-1)\\cdots(\\alpha-n+1)}{n!}$。端点 $x=\\pm1$ 的敛散性与 $\\alpha$ 有关：$\\alpha=-1$ 时收敛域 $(-1,1)$；$\\alpha=\\frac12$（$\\sqrt{1+x}$）时用拉比判别法证得收敛域 $[-1,1]$。",
          "body": [
            "当 $-1<x<1$ 时，$(1+x)^\\alpha$（$\\alpha$ 为任意实数）的泰勒展开式为 $(1+x)^\\alpha=1+\\alpha x+\\dfrac{\\alpha(\\alpha-1)}{2!}x^2+\\cdots+\\dfrac{\\alpha(\\alpha-1)\\cdots(\\alpha-n+1)}{n!}x^n+\\cdots$（$-1<x<1$）。其证明放在本节最后（柯西余项法，可以不用看）。",
            "可简记为 $(1+x)^\\alpha=\\sum_{n=0}^{\\infty}\\binom{\\alpha}{n}x^n$，其中广义二项式系数 $\\binom{\\alpha}{n}=\\dfrac{\\alpha(\\alpha-1)(\\alpha-2)\\cdots(\\alpha-n+1)}{n!}$，$\\binom{\\alpha}{0}=1$。当 $\\alpha$ 是正整数时，泰勒展开到 $n=\\alpha$ 以后各项就会消失（即二项式定理）。",
            "特别地，当 $\\alpha=\\frac12$ 时得 $\\sqrt{1+x}$ 的泰勒展开式：$\\sqrt{1+x}=\\sum_{n=0}^{\\infty}\\binom{1/2}{n}x^n=1+\\dfrac{x}{2}-\\dfrac{1}{2\\cdot4}x^2+\\dfrac{1\\cdot3}{2\\cdot4\\cdot6}x^3-\\cdots+(-1)^{n-1}\\dfrac{(2n-3)!!}{(2n)!!}x^n+\\cdots$（$-1<x<1$）。",
            "$(1+x)^\\alpha$ 的泰勒级数在 $x=\\pm1$ 处的收敛性与 $\\alpha$ 有关，需要具体问题具体分析。例如当 $\\alpha=-1$ 时，$\\dfrac{1}{1+x}=\\sum_{n=0}^{\\infty}(-1)^n x^n=1-x+x^2-\\cdots+(-1)^n x^n+\\cdots$，收敛域为 $(-1,1)$。",
            "对 $\\sqrt{1+x}$，当 $x=\\pm1$ 时级数为 $1+\\dfrac{(\\pm1)}{2}+\\sum_{n=2}^{\\infty}(-1)^{n-1}\\dfrac{(2n-3)!!}{(2n)!!}(\\pm1)^n$。记 $u_n=(-1)^{n-1}\\dfrac{(2n-3)!!}{(2n)!!}(\\pm1)^n$（$n=2,3,\\cdots$），因为 $n\\left(\\dfrac{|u_n|}{|u_{n+1}|}-1\\right)=n\\left(\\dfrac{2n+2}{2n-1}-1\\right)=n\\cdot\\dfrac{3}{2n-1}\\to\\dfrac32>1$（$n\\to\\infty$），由拉比判别法知 $\\sum_{n=2}^{\\infty}|u_n|$ 收敛，所以 $\\sqrt{1+x}$ 的泰勒级数在 $x=\\pm1$ 处收敛，收敛域为 $[-1,1]$。"
          ],
          "formulas": [
            "(1+x)^\\alpha=\\sum_{n=0}^{\\infty}\\binom{\\alpha}{n}x^n=1+\\alpha x+\\frac{\\alpha(\\alpha-1)}{2!}x^2+\\cdots+\\frac{\\alpha(\\alpha-1)\\cdots(\\alpha-n+1)}{n!}x^n+\\cdots\\quad(-1<x<1)",
            "\\binom{\\alpha}{n}=\\frac{\\alpha(\\alpha-1)(\\alpha-2)\\cdots(\\alpha-n+1)}{n!},\\quad\\binom{\\alpha}{0}=1",
            "\\sqrt{1+x}=1+\\frac{x}{2}-\\frac{1}{2\\cdot4}x^2+\\frac{1\\cdot3}{2\\cdot4\\cdot6}x^3-\\cdots+(-1)^{n-1}\\frac{(2n-3)!!}{(2n)!!}x^n+\\cdots\\quad(-1\\le x\\le1)",
            "\\frac{1}{1+x}=\\sum_{n=0}^{\\infty}(-1)^n x^n\\quad(-1<x<1)",
            "n\\left(\\frac{|u_n|}{|u_{n+1}|}-1\\right)=\\frac{3n}{2n-1}\\to\\frac32>1\\ \\Rightarrow\\ \\sum|u_n|\\ \\text{收敛（拉比判别法）}"
          ],
          "exampleIds": [
            "pe-10-6-03"
          ],
          "editorNote": "讲义两处笔误已更正：① $\\dfrac{1}{1+x}$ 展开式的通项原写作 $(-1)^{n-1}x^n$，与求和号 $\\sum(-1)^n x^n$ 不一致，应为 $(-1)^n x^n$；② 广义二项式系数原另给形式记号 $\\binom{\\alpha}{n}=\\dfrac{\\alpha!}{n!(\\alpha-n)!}$，当 $\\alpha$ 非整数时阶乘无定义，此处以乘积形式 $\\dfrac{\\alpha(\\alpha-1)\\cdots(\\alpha-n+1)}{n!}$ 为准。",
          "source": "chap10-6.pdf",
          "pages": "第 9 页"
        },
        {
          "id": "pc-10-6-10",
          "sectionId": "pk-10-6",
          "kind": "method",
          "title": "间接展开法：由基本展开式求初等函数的泰勒展开",
          "brief": "有了六个基本展开式，再利用幂级数的运算性质（代换、加减乘除、逐项求导、逐项积分）与展开式唯一性，可求许多初等函数的泰勒展开：例 2 作差、例 3 逐项积分、例 4/例 5 平移中心、例 6 逐项求导并反求 $f^{(n)}(0)$、例 7 柯西乘积或待定系数。",
          "body": [
            "有了以上几个基本初等函数的泰勒展开式，再利用幂级数的运算性质，就可求出某些初等函数的泰勒展开式。常用手段如下（对应例 2–例 7）：",
            "① 变量代换与四则运算：以 $-x$、$-x^2$、$\\frac{t}{5}$ 等代入已知展开式，再作加减乘除。如例 2 由 $\\ln(1+x)$ 与 $\\ln(1-x)$ 相减得 $\\ln\\frac{1+x}{1-x}$；例 7 用柯西乘积 $c_n=\\sum_{k=0}^{n}a_kb_{n-k}$ 求 $\\frac{\\ln(1+x)}{1+x}$。",
            "② 逐项积分：如例 3 利用 $\\arcsin x=\\int_0^x\\frac{dt}{\\sqrt{1-t^2}}$，把 $(1-x^2)^{-1/2}$ 的展开式逐项积分。",
            "③ 平移中心：求 $f$ 在 $x_0\\ne0$ 处的展开时，令 $t=x-x_0$ 化为 $t=0$ 处的展开。如例 4（$x_0=2$，先部分分式分解）、例 5（$x_0=-\\frac{\\pi}{4}$，先用和角公式拆开）。",
            "④ 逐项求导与唯一性反求高阶导数：如例 6 先求 $g(x)=\\frac{\\mathrm{e}^x-1}{x}$ 的展开式，逐项求导得 $f=g'$ 的展开式，再由 $\\frac{f^{(n)}(0)}{n!}=a_n$ 反求 $f^{(n)}(0)$。",
            "⑤ 待定系数法：如例 7 方法二，设 $\\frac{\\ln(1+x)}{1+x}=\\sum a_nx^n$，两边乘 $(1+x)$ 后与 $\\ln(1+x)$ 的展开式比较系数，得递推 $a_0=0$、$a_n+a_{n-1}=\\frac{(-1)^{n-1}}{n}$，解出 $a_n=(-1)^{n-1}\\left(1+\\frac12+\\cdots+\\frac1n\\right)$。",
            "注意展开式成立的范围取各参与级数收敛范围的公共部分（端点需另行讨论）。"
          ],
          "formulas": [
            "\\arcsin x=\\int_0^x\\frac{dt}{\\sqrt{1-t^2}}\\quad(-1<x<1)",
            "c_n=\\sum_{k=0}^{n}a_kb_{n-k}\\quad\\text{（柯西乘积）}",
            "\\frac{f^{(n)}(0)}{n!}=a_n\\ \\Rightarrow\\ f^{(n)}(0)=n!\\,a_n\\quad\\text{（唯一性反求导数值）}"
          ],
          "exampleIds": [
            "pe-10-6-02",
            "pe-10-6-03",
            "pe-10-6-04",
            "pe-10-6-05",
            "pe-10-6-06",
            "pe-10-6-07"
          ],
          "source": "chap10-6.pdf",
          "pages": "第 10–13 页"
        },
        {
          "id": "pc-10-6-11",
          "sectionId": "pk-10-6",
          "kind": "method",
          "title": "幂级数在近似计算中的应用",
          "brief": "原函数不是初等函数的定积分（如 $\\int_0^{1/2}\\mathrm{e}^{-x^2}dx$）可把被积函数展开成幂级数后逐项积分，得到数项级数；交错级数用“误差不超过首个被舍去项”控制精度，按精度要求取有限项求近似值。",
          "body": [
            "幂级数的应用比较广泛，这里只给出幂级数在近似计算中的应用（例 8）。",
            "思路：由于 $\\mathrm{e}^{-x^2}$ 的原函数不是初等函数，只能用近似计算求定积分。把被积函数按 $\\mathrm{e}^x$ 的展开式（以 $-x^2$ 代 $x$）展开，由幂级数的逐项可积性逐项积分，得到一个交错数项级数。",
            "误差控制：交错级数的余项满足 $|R_n|\\le$ 首个被舍去项的绝对值。按精度要求（如精确到 $10^{-4}$）确定取项数，再求部分和即得近似值。例 8 中取前四项即可，得 $\\int_0^{1/2}\\mathrm{e}^{-x^2}dx\\approx0.4613$。"
          ],
          "formulas": [
            "\\int_0^{1/2}\\mathrm{e}^{-x^2}dx=\\frac12\\sum_{n=0}^{\\infty}(-1)^n\\frac{1}{2^{2n}(2n+1)\\,n!}",
            "|R_n|\\le\\frac{1}{2^{2n}(2n+1)\\,n!}\\quad\\text{（交错级数误差估计）}"
          ],
          "exampleIds": [
            "pe-10-6-08"
          ],
          "source": "chap10-6.pdf",
          "pages": "第 13 页"
        },
        {
          "id": "pc-10-6-12",
          "sectionId": "pk-10-6",
          "kind": "theorem",
          "title": "命题 1.1：泰勒公式中的柯西余项（1.5，不考）",
          "brief": "若 $f$ 在含 $x_0$ 的 $(a,b)$ 内有直到 $(n+1)$ 阶导数，则泰勒公式的余项可表为柯西余项 $R_n(x)=f^{(n+1)}(x_0+\\theta(x-x_0))(x-x_0)^{n+1}\\cdot\\dfrac{(1-\\theta)^n}{n!}$（$0<\\theta<1$）。证法：辅助函数 $F(t)$ 加拉格朗日中值定理。",
          "body": [
            "命题 1.1：若函数 $f(x)$ 在含有 $x_0$ 的区间 $(a,b)$ 内有直到 $(n+1)$ 阶的导数，则其泰勒公式 $f(x)=f(x_0)+f'(x_0)(x-x_0)+\\cdots+\\dfrac{1}{n!}f^{(n)}(x_0)(x-x_0)^n+R_n(x)$（$a<x<b$）中的余项可表为 $R_n(x)=f^{(n+1)}(x_0+\\theta(x-x_0))(x-x_0)^{n+1}\\cdot\\dfrac{(1-\\theta)^n}{n!}$（$0<\\theta<1$），此式称为柯西余项。",
            "本命题与上学期的拉格朗日余项泰勒公式唯一的不同仅在于余项的表达方式：拉格朗日余项为 $R_n(x)=f^{(n+1)}(x_0+\\theta(x-x_0))(x-x_0)^{n+1}\\cdot\\dfrac{1}{(n+1)!}$（$0<\\theta<1$）。",
            "证明：在 $(a,b)$ 中任意取定一点 $x$，作辅助函数 $F(t)=f(x)-\\left[f(t)+f'(t)(x-t)+\\dfrac{1}{2!}f''(t)(x-t)^2+\\cdots+\\dfrac{f^{(n)}(t)}{n!}(x-t)^n\\right]$，其中变量 $t$ 在 $x_0$ 与 $x$ 之间变化。显然 $F(t)$ 在闭区间 $[x_0,x]$（或 $[x,x_0]$）上连续，在开区间 $(x_0,x)$（或 $(x,x_0)$）上可微，由拉格朗日中值定理，在 $x_0$ 与 $x$ 之间存在一点 $\\xi$，使 $F(x)-F(x_0)=F'(\\xi)(x-x_0)$。",
            "不难算出 $F(x)=0$，$F(x_0)=R_n(x)$。又对 $F(t)$ 求导，相邻项相消（叠缩）：$F'(t)=-\\left[f'(t)+f''(t)(x-t)-f'(t)+\\dfrac{1}{2!}f'''(t)(x-t)^2-\\dfrac{1}{1!}f''(t)(x-t)+\\cdots+\\dfrac{1}{n!}f^{(n+1)}(t)(x-t)^n-\\dfrac{1}{(n-1)!}f^{(n)}(t)(x-t)^{n-1}\\right]=-\\dfrac{1}{n!}f^{(n+1)}(t)(x-t)^n$。",
            "由于 $\\xi$ 在 $x_0$ 与 $x$ 之间，存在 $\\theta\\in(0,1)$ 使 $\\xi=x_0+\\theta(x-x_0)$，于是 $F'(\\xi)=-\\dfrac{1}{n!}f^{(n+1)}(x_0+\\theta(x-x_0))\\cdot[x-x_0-\\theta(x-x_0)]^n=-\\dfrac{1}{n!}f^{(n+1)}(x_0+\\theta(x-x_0))(1-\\theta)^n(x-x_0)^n$。代入 $F(x)-F(x_0)=F'(\\xi)(x-x_0)$ 得 $-R_n(x)=-\\dfrac{1}{n!}f^{(n+1)}(x_0+\\theta(x-x_0))(1-\\theta)^n(x-x_0)^{n+1}$。证毕。"
          ],
          "formulas": [
            "R_n(x)=f^{(n+1)}(x_0+\\theta(x-x_0))(x-x_0)^{n+1}\\cdot\\frac{(1-\\theta)^n}{n!}\\quad(0<\\theta<1)\\quad\\text{（柯西余项）}",
            "R_n(x)=f^{(n+1)}(x_0+\\theta(x-x_0))(x-x_0)^{n+1}\\cdot\\frac{1}{(n+1)!}\\quad(0<\\theta<1)\\quad\\text{（拉格朗日余项）}",
            "F(t)=f(x)-\\sum_{k=0}^{n}\\frac{f^{(k)}(t)}{k!}(x-t)^k,\\quad F'(t)=-\\frac{f^{(n+1)}(t)}{n!}(x-t)^n"
          ],
          "tips": [
            "本小节讲义标注“不考”，仅供学有余力者阅读；其用途是证明 $(1+x)^\\alpha$ 的展开式（下一卡）。"
          ],
          "source": "chap10-6.pdf",
          "pages": "第 14 页"
        },
        {
          "id": "pc-10-6-13",
          "sectionId": "pk-10-6",
          "kind": "theorem",
          "title": "1.5.1 $(1+x)^\\alpha$ 泰勒展开式的推导证明（选读）",
          "brief": "用柯西余项证明 $(1+x)^\\alpha=\\sum\\binom{\\alpha}{n}x^n$（$-1<x<1$）：把 $R_n(x)$ 拆成三个因子——比值判别法知第一个因子趋于 0，第二个因子 $\\left(\\frac{1-\\theta}{1+\\theta x}\\right)^n$ 绝对值小于 1，第三个因子 $(1+\\theta x)^{\\alpha-1}$ 有界，故 $R_n(x)\\to0$。",
          "body": [
            "本小节是 1.4.5 的证明，可以跳过不看。要证：$(1+x)^\\alpha=1+\\alpha x+\\dfrac{\\alpha(\\alpha-1)}{2!}x^2+\\cdots+\\dfrac{\\alpha(\\alpha-1)\\cdots(\\alpha-n+1)}{n!}x^n+\\cdots$（$-1<x<1$）。",
            "设 $\\alpha$ 为任意实数。当 $\\alpha$ 为正整数时，根据二项式定理，$(1+x)^\\alpha$ 在 $x=0$ 处的泰勒展开式只有 $\\alpha+1$ 项，因此只讨论 $\\alpha$ 不是正整数的情况。",
            "上学期第四章 §3 已证明 $(1+x)^\\alpha$ 的泰勒公式为 $(1+x)^\\alpha=1+\\alpha x+\\dfrac{\\alpha(\\alpha-1)}{2!}x^2+\\cdots+\\dfrac{\\alpha(\\alpha-1)\\cdots(\\alpha-n+1)}{n!}x^n+R_n(x)$（$-1<x<+\\infty$）。这个余项若用拉格朗日形式则不易证明趋于 0（读者可以按之前的方法试试，应该是推导不出来的），需要柯西余项：当 $x_0=0$ 时，$R_n(x)=\\dfrac{1}{n!}f^{(n+1)}(\\theta x)(1-\\theta)^n x^{n+1}$（$0<\\theta<1$）。",
            "对 $f(x)=(1+x)^\\alpha$（$-1<x<+\\infty$），$f^{(n+1)}(x)=\\alpha(\\alpha-1)\\cdots(\\alpha-n)(1+x)^{\\alpha-n-1}$，于是 $R_n(x)=\\dfrac{\\alpha(\\alpha-1)\\cdots(\\alpha-n)(1+\\theta x)^{\\alpha-n-1}}{n!}(1-\\theta)^n x^{n+1}=\\left[\\dfrac{\\alpha(\\alpha-1)\\cdots(\\alpha-n)}{n!}x^{n+1}\\right]\\cdot\\left(\\dfrac{1-\\theta}{1+\\theta x}\\right)^n(1+\\theta x)^{\\alpha-1}$（$0<\\theta<1$）。下面讨论右端三个因子。",
            "因子 1：任意取定 $x\\in(-1,1)$，用比值判别法可知级数 $\\sum_{n=1}^{\\infty}\\dfrac{\\alpha(\\alpha-1)\\cdots(\\alpha-n)}{n!}x^{n+1}$ 绝对收敛，因而其一般项趋于 0，即 $\\lim_{n\\to\\infty}\\dfrac{\\alpha(\\alpha-1)\\cdots(\\alpha-n)}{n!}x^{n+1}=0$（$-1<x<1$）。",
            "因子 2：对任意 $x>-1$，有 $0<1-\\theta<1+\\theta x$，因此 $\\left|\\left(\\dfrac{1-\\theta}{1+\\theta x}\\right)^n\\right|<1$（$-1<x<1$，$n=1,2,\\cdots$）。",
            "因子 3：当 $x\\in(-1,1)$ 时，$0<1-|x|<1+\\theta x<1+|x|$，因而 $(1+\\theta x)^{\\alpha-1}$ 介于两数 $(1-|x|)^{\\alpha-1}$ 与 $(1+|x|)^{\\alpha-1}$ 之间，即对任意取定的 $x\\in(-1,1)$，当 $n\\to\\infty$ 时 $(1+\\theta x)^{\\alpha-1}$ 是一个有界的量。",
            "综上所述（趋于 0 × 有界 × 有界），$\\lim_{n\\to\\infty}R_n(x)=0$（$-1<x<1$）。由定理 1.2 即得展开式。证毕。"
          ],
          "formulas": [
            "R_n(x)=\\frac{1}{n!}f^{(n+1)}(\\theta x)(1-\\theta)^n x^{n+1}\\quad(0<\\theta<1)",
            "R_n(x)=\\left[\\frac{\\alpha(\\alpha-1)\\cdots(\\alpha-n)}{n!}x^{n+1}\\right]\\cdot\\left(\\frac{1-\\theta}{1+\\theta x}\\right)^n(1+\\theta x)^{\\alpha-1}",
            "0<1-|x|<1+\\theta x<1+|x|\\quad(-1<x<1)",
            "\\lim_{n\\to\\infty}R_n(x)=0\\quad(-1<x<1)"
          ],
          "editorNote": "讲义“根据二项式定理，$(1+x)^a$ 在 $x=0$ 处的泰勒展开式只有 $\\alpha+1$ 项”中指数 $a$ 应为 $\\alpha$，此处已更正。",
          "source": "chap10-6.pdf",
          "pages": "第 15 页"
        }
      ],
      "examples": [
        {
          "id": "pe-10-6-01",
          "sectionId": "pk-10-6",
          "label": "例 1",
          "problem": "（讲义例 1.1）对于函数 $f(x)=\\begin{cases}\\mathrm{e}^{-1/x^2},&x\\ne0\\\\0,&x=0\\end{cases}$（见图 1），说明其泰勒级数除 $x=0$ 外并不收敛到 $f(x)$，即 $f$ 不能展开为幂级数。",
          "solution": [
            "在本书上学期第四章 §4 中已经证明 $f^{(n)}(0)=0$（$n=0,1,2,\\cdots$）。于是 $f(x)$ 的泰勒级数为 $0+\\dfrac{0}{1!}x+\\dfrac{0}{2!}x^2+\\cdots+\\dfrac{0}{n!}x^n+\\cdots$，它显然收敛于 $S(x)\\equiv0$（$x\\in(-\\infty,+\\infty)$）。",
            "但除 $x=0$ 外 $f(x)\\ne0$，即函数 $f(x)$ 的泰勒级数除 $x=0$ 外，在其他点处并不收敛到 $f(x)$。",
            "若一个函数的泰勒级数并不收敛到这个函数，那么由定理 1.1 知，也就没有其他的幂级数能收敛到这个函数了，这时称这个函数不能展开为幂级数。本例说明 $C^\\omega\\subsetneq C^\\infty$：任意阶可导不保证能展开成幂级数。",
            "图 1（文字概述）：灰色网格坐标系中，红色曲线在 $x=0$ 附近极平坦地贴着横轴（函数值为 0），向两侧迅速上升并趋于水平渐近线 $y=1$，关于纵轴对称。"
          ],
          "answer": "$f$ 的泰勒级数恒为 0，仅在 $x=0$ 处收敛到 $f$；$f$ 不能展开为幂级数",
          "editorNote": "讲义泰勒级数末项写作 $\\dfrac{0}{n!}x$，应为 $\\dfrac{0}{n!}x^n$，此处已更正。",
          "source": "chap10-6.pdf",
          "pages": "第 5–6 页"
        },
        {
          "id": "pe-10-6-02",
          "sectionId": "pk-10-6",
          "label": "例 2",
          "problem": "（讲义例 1.2）求函数 $\\ln\\dfrac{1+x}{1-x}$ 的泰勒展开式。",
          "solution": [
            "当 $-1<x<1$ 时，以 $(-x)$ 代换 $\\ln(1+x)$ 的泰勒展开式中的 $x$，得 $\\ln(1-x)=-\\left(x+\\dfrac{x^2}{2}+\\dfrac{x^3}{3}+\\cdots+\\dfrac{x^n}{n}+\\cdots\\right)$。",
            "将 $\\ln(1+x)$ 的泰勒展开式与上式的两端分别相减，偶次项相消、奇次项加倍，即得 $\\ln\\dfrac{1+x}{1-x}=2\\left(x+\\dfrac{1}{3}x^3+\\cdots+\\dfrac{1}{2n+1}x^{2n+1}+\\cdots\\right)$（$-1<x<1$）。"
          ],
          "answer": "$\\ln\\dfrac{1+x}{1-x}=2\\sum_{n=0}^{\\infty}\\dfrac{x^{2n+1}}{2n+1}$（$-1<x<1$）",
          "source": "chap10-6.pdf",
          "pages": "第 10 页"
        },
        {
          "id": "pe-10-6-03",
          "sectionId": "pk-10-6",
          "label": "例 3",
          "problem": "（讲义例 1.3）求 $\\arcsin x$ 的泰勒展开式。",
          "solution": [
            "注意 $\\arcsin x=\\int_0^x\\dfrac{dt}{\\sqrt{1-t^2}}$（$-1<x<1$）。",
            "又由 $(1+x)^\\alpha$ 的泰勒展开式（取 $\\alpha=-\\frac12$，以 $-x^2$ 代 $x$），可得 $\\dfrac{1}{\\sqrt{1-x^2}}=(1-x^2)^{-1/2}=1-\\dfrac12(-x^2)+\\dfrac{\\left(-\\frac12\\right)\\left(-\\frac32\\right)}{2!}x^4+\\cdots+\\dfrac{1}{n!}\\left(-\\dfrac12\\right)\\left(-\\dfrac32\\right)\\cdots\\left(-\\dfrac{2n-1}{2}\\right)(-x^2)^n+\\cdots=1+\\dfrac12x^2+\\dfrac38x^4+\\cdots+\\dfrac{(2n-1)!!}{(2n)!!}x^{2n}+\\cdots$（$-1<x<1$）。",
            "代入上述被积表达式，再由幂级数的逐项可积性，即可得 $\\arcsin x=x+\\dfrac16x^3+\\dfrac{3}{40}x^5+\\cdots+\\dfrac{(2n-1)!!}{(2n)!!(2n+1)}x^{2n+1}+\\cdots$（$-1<x<1$）。"
          ],
          "answer": "$\\arcsin x=\\sum_{n=0}^{\\infty}\\dfrac{(2n-1)!!}{(2n)!!(2n+1)}x^{2n+1}=x+\\dfrac{x^3}{6}+\\dfrac{3x^5}{40}+\\cdots$（$-1<x<1$）",
          "source": "chap10-6.pdf",
          "pages": "第 10 页"
        },
        {
          "id": "pe-10-6-04",
          "sectionId": "pk-10-6",
          "label": "例 4",
          "problem": "（讲义例 1.4）求函数 $f(x)=\\dfrac{1}{(x-1)(x+3)}$ 在 $x=2$ 处的泰勒展开式。",
          "solution": [
            "令 $t=x-2$，即 $x=t+2$，这时 $f(x)=g(t)=\\dfrac{1}{(t+1)(t+5)}=\\dfrac14\\left(\\dfrac{1}{1+t}-\\dfrac{1}{5+t}\\right)=\\dfrac14\\left[\\dfrac{1}{1+t}-\\dfrac15\\cdot\\dfrac{1}{1+\\frac{t}{5}}\\right]$。",
            "利用 $\\dfrac{1}{1+u}=\\sum_{n=0}^{\\infty}(-1)^n u^n$（$|u|<1$），得 $g(t)=\\dfrac14\\left[\\sum_{n=0}^{\\infty}(-1)^n t^n-\\dfrac15\\sum_{n=0}^{\\infty}(-1)^n\\left(\\dfrac{t}{5}\\right)^n\\right]=\\dfrac14\\sum_{n=0}^{\\infty}(-1)^n\\left(1-\\dfrac{1}{5^{n+1}}\\right)t^n$（$|t|<1$）。",
            "回代 $t=x-2$，得 $f(x)=\\dfrac14\\sum_{n=0}^{\\infty}(-1)^n\\left(1-\\dfrac{1}{5^{n+1}}\\right)(x-2)^n$（$1<x<3$）。"
          ],
          "answer": "$f(x)=\\dfrac14\\sum_{n=0}^{\\infty}(-1)^n\\left(1-\\dfrac{1}{5^{n+1}}\\right)(x-2)^n$（$1<x<3$）",
          "source": "chap10-6.pdf",
          "pages": "第 10–11 页"
        },
        {
          "id": "pe-10-6-05",
          "sectionId": "pk-10-6",
          "label": "例 5",
          "problem": "（讲义例 1.5）求函数 $f(x)=\\cos x$ 在 $x=-\\dfrac{\\pi}{4}$ 处的泰勒展开式。",
          "solution": [
            "令 $t=x+\\dfrac{\\pi}{4}$，即 $x=t-\\dfrac{\\pi}{4}$，则 $\\cos x=\\cos\\left(t-\\dfrac{\\pi}{4}\\right)=\\cos t\\cos\\dfrac{\\pi}{4}+\\sin t\\sin\\dfrac{\\pi}{4}=\\dfrac{\\sqrt2}{2}(\\cos t+\\sin t)$（$-\\infty<t<+\\infty$）。",
            "利用 $\\cos t$、$\\sin t$ 在 $t=0$ 处的泰勒展开式，得 $\\cos x=\\dfrac{\\sqrt2}{2}\\left[\\sum_{n=0}^{\\infty}\\dfrac{(-1)^n}{(2n)!}t^{2n}+\\sum_{n=0}^{\\infty}\\dfrac{(-1)^n}{(2n+1)!}t^{2n+1}\\right]=\\dfrac{\\sqrt2}{2}\\sum_{n=0}^{\\infty}\\left[\\dfrac{(-1)^n}{(2n)!}t^{2n}+\\dfrac{(-1)^n}{(2n+1)!}t^{2n+1}\\right]$。",
            "回代 $t=x+\\dfrac{\\pi}{4}$，得 $\\cos x=\\dfrac{\\sqrt2}{2}\\sum_{n=0}^{\\infty}\\left[\\dfrac{(-1)^n}{(2n)!}\\left(x+\\dfrac{\\pi}{4}\\right)^{2n}+\\dfrac{(-1)^n}{(2n+1)!}\\left(x+\\dfrac{\\pi}{4}\\right)^{2n+1}\\right]$（$-\\infty<x<+\\infty$）。"
          ],
          "answer": "$\\cos x=\\dfrac{\\sqrt2}{2}\\sum_{n=0}^{\\infty}(-1)^n\\left[\\dfrac{\\left(x+\\frac{\\pi}{4}\\right)^{2n}}{(2n)!}+\\dfrac{\\left(x+\\frac{\\pi}{4}\\right)^{2n+1}}{(2n+1)!}\\right]$（$x\\in\\mathbb{R}$）",
          "source": "chap10-6.pdf",
          "pages": "第 11 页"
        },
        {
          "id": "pe-10-6-06",
          "sectionId": "pk-10-6",
          "label": "例 6",
          "problem": "（讲义例 1.6）设 $f(x)=g'(x)$，其中 $g(x)=\\begin{cases}\\dfrac{\\mathrm{e}^x-1}{x},&x\\ne0\\\\1,&x=0\\end{cases}$。求 $f(x)$ 在 $x=0$ 处的泰勒展开式，并根据泰勒展开式求出 $f^{(n)}(0)$（$n=1,2,\\cdots$）。",
          "solution": [
            "对任意的 $x\\ne0$，由 $\\mathrm{e}^x$ 的泰勒展开式，$\\dfrac{\\mathrm{e}^x-1}{x}=\\dfrac1x\\sum_{n=1}^{\\infty}\\dfrac{x^n}{n!}=\\sum_{n=1}^{\\infty}\\dfrac{x^{n-1}}{n!}=\\sum_{n=0}^{\\infty}\\dfrac{x^n}{(n+1)!}$。",
            "于是 $g(x)$ 的泰勒展开式为 $g(x)=\\sum_{n=0}^{\\infty}\\dfrac{x^n}{(n+1)!}$（$-\\infty<x<+\\infty$；在 $x=0$ 处右端为 1，与 $g(0)=1$ 一致）。",
            "再由幂级数可逐项求导的性质，得到 $f(x)$ 的泰勒展开式：$f(x)=\\sum_{n=1}^{\\infty}\\dfrac{n x^{n-1}}{(n+1)!}=\\sum_{n=0}^{\\infty}\\dfrac{n+1}{(n+2)!}x^n$（$-\\infty<x<+\\infty$）。",
            "利用幂级数展开式的唯一性，从获得的 $f(x)$ 的泰勒展开式可知 $\\dfrac{f^{(n)}(0)}{n!}=\\dfrac{n+1}{(n+2)!}$（$n=1,2,\\cdots$），那么 $f^{(n)}(0)=\\dfrac{(n+1)\\cdot n!}{(n+2)!}=\\dfrac{1}{n+2}$（$n=1,2,\\cdots$）。"
          ],
          "answer": "$f(x)=\\sum_{n=0}^{\\infty}\\dfrac{n+1}{(n+2)!}x^n$（$x\\in\\mathbb{R}$）；$f^{(n)}(0)=\\dfrac{1}{n+2}$（$n=1,2,\\cdots$）",
          "source": "chap10-6.pdf",
          "pages": "第 11–12 页"
        },
        {
          "id": "pe-10-6-07",
          "sectionId": "pk-10-6",
          "label": "例 7",
          "problem": "（讲义例 1.7）求 $f(x)=\\dfrac{\\ln(1+x)}{1+x}$ 在 $x=0$ 处的泰勒展开式。",
          "solution": [
            "因为 $\\ln(1+x)=\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n-1}}{n}x^n$（$-1<x\\le1$）与 $\\dfrac{1}{1+x}=\\sum_{n=0}^{\\infty}(-1)^n x^n$（$-1<x<1$）都有幂级数展开式，且收敛半径都等于 1，而 $f(x)=\\ln(1+x)\\cdot\\dfrac{1}{1+x}$，根据幂级数的乘法运算性质，在 $(-1,1)$ 内 $f$ 仍有幂级数展开式。下面给出两种方法。",
            "方法一（柯西乘积）：设 $a_0=0$，$a_n=\\dfrac{(-1)^{n-1}}{n}$（$n\\ge1$），$b_n=(-1)^n$（$n\\ge0$），则 $\\dfrac{\\ln(1+x)}{1+x}=\\sum_{n=0}^{\\infty}c_nx^n$（$-1<x<1$），其中 $c_0=a_0b_0=0$，$c_n=\\sum_{k=0}^{n}a_kb_{n-k}=\\sum_{k=1}^{n}\\dfrac{(-1)^{k-1}}{k}\\cdot(-1)^{n-k}=(-1)^{n-1}\\left(1+\\dfrac12+\\cdots+\\dfrac1n\\right)$（$n=1,2,\\cdots$）。于是 $\\dfrac{\\ln(1+x)}{1+x}=\\sum_{n=1}^{\\infty}(-1)^{n-1}\\left(1+\\dfrac12+\\cdots+\\dfrac1n\\right)x^n$（$-1<x<1$）。",
            "方法二（待定系数法）：设在 $(-1,1)$ 内 $\\dfrac{\\ln(1+x)}{1+x}=\\sum_{n=0}^{\\infty}a_nx^n$，则 $\\ln(1+x)=(1+x)\\sum_{n=0}^{\\infty}a_nx^n=\\sum_{n=0}^{\\infty}a_nx^n+\\sum_{n=0}^{\\infty}a_nx^{n+1}=a_0+\\sum_{n=1}^{\\infty}(a_n+a_{n-1})x^n$。",
            "由 $\\ln(1+x)=\\sum_{n=1}^{\\infty}(-1)^{n-1}\\dfrac{x^n}{n}$ 并根据泰勒展开式的唯一性，有 $a_0=0$，$a_n+a_{n-1}=\\dfrac{(-1)^{n-1}}{n}$（$n=1,2,\\cdots$）。从上述递推公式不难得出 $a_n$ 的通式：$a_n=(-1)^{n-1}\\left(1+\\dfrac12+\\cdots+\\dfrac1n\\right)$（$n=1,2,\\cdots$）。于是 $\\dfrac{\\ln(1+x)}{1+x}=\\sum_{n=1}^{\\infty}(-1)^{n-1}\\left(1+\\dfrac12+\\cdots+\\dfrac1n\\right)x^n$（$-1<x<1$）。"
          ],
          "answer": "$\\dfrac{\\ln(1+x)}{1+x}=\\sum_{n=1}^{\\infty}(-1)^{n-1}\\left(1+\\dfrac12+\\cdots+\\dfrac1n\\right)x^n$（$-1<x<1$）",
          "source": "chap10-6.pdf",
          "pages": "第 12–13 页"
        },
        {
          "id": "pe-10-6-08",
          "sectionId": "pk-10-6",
          "label": "例 8",
          "problem": "（讲义例 1.8）求定积分 $\\int_0^{\\frac12}\\mathrm{e}^{-x^2}\\,dx$ 的近似值，精确到 $10^{-4}$。",
          "solution": [
            "由于 $\\mathrm{e}^{-x^2}$ 的原函数不是初等函数，所以只能用近似计算来求此定积分。由 $\\mathrm{e}^{-x^2}$ 的展开式及幂级数的逐项可积性得 $\\int_0^{1/2}\\mathrm{e}^{-x^2}dx=\\int_0^{1/2}\\left(1-x^2+\\dfrac{x^4}{2!}-\\dfrac{x^6}{3!}+\\cdots+(-1)^n\\dfrac{x^{2n}}{n!}+\\cdots\\right)dx=\\dfrac12\\left(1-\\dfrac{1}{2^2\\cdot3}+\\dfrac{1}{2^4\\cdot5\\cdot2!}-\\dfrac{1}{2^6\\cdot7\\cdot3!}+\\cdots+(-1)^n\\dfrac{1}{2^{2n}(2n+1)\\,n!}+\\cdots\\right)$。",
            "这是一个交错级数，其误差 $R_n$ 满足 $|R_n|\\le\\dfrac{1}{2^{2n}(2n+1)\\,n!}$。由此可算出取 $n=4$ 时就有 $|R_4|<10^{-4}$，即取前四项即可。",
            "于是 $\\int_0^{1/2}\\mathrm{e}^{-x^2}dx\\approx\\dfrac12\\left(1-\\dfrac{1}{2^2\\cdot3}+\\dfrac{1}{2^4\\cdot5\\cdot2!}-\\dfrac{1}{2^6\\cdot7\\cdot3!}\\right)=0.4613$。"
          ],
          "answer": "$\\int_0^{1/2}\\mathrm{e}^{-x^2}dx\\approx0.4613$（精确到 $10^{-4}$）",
          "source": "chap10-6.pdf",
          "pages": "第 13 页"
        }
      ]
    }
  ]
}
