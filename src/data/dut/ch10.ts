import type { CourseChapter } from '../types'

export const ch10: CourseChapter = {
  "id": "dut-ch10",
  "number": 10,
  "title": "无穷级数",
  "subtitle": "以部分和的极限刻画无穷多项之和，借助正项级数判别法与幂级数、傅里叶级数把复杂函数表示成无穷级数",
  "sections": [
    {
      "id": "dut-10-1",
      "chapterId": "dut-ch10",
      "number": "10.1",
      "title": "常数项级数的概念",
      "intro": "从圆面积的计算引入无穷级数，掌握常数项级数、部分和、收敛与发散及余项等概念，会用部分和的极限判断敛散性并求级数的和。",
      "sources": [
        "高等数学（下）课件-第10章.pptx"
      ],
      "cards": [
        {
          "id": "c2-10-01",
          "sectionId": "dut-10-1",
          "kind": "definition",
          "title": "常数项无穷级数",
          "brief": "数列各项依次相加得到无穷级数，记作 Σuₙ；第 n 项 uₙ 称为级数的一般项（通项）。",
          "body": [
            "设有数列 $\\{u_n\\}$（$n=1,2,\\cdots$），将 $\\{u_n\\}$ 中的各项之和 $u_1+u_2+\\cdots+u_n+\\cdots$ 称为常数项无穷级数，简称级数，记为 $\\sum_{n=1}^{\\infty}u_n$。",
            "其中 $\\Sigma$ 是求和记号，$n$ 是下标变量，第 $n$ 项 $u_n$ 称为级数的一般项或通项。"
          ],
          "formulas": [
            "\\sum_{n=1}^{\\infty}u_n=u_1+u_2+\\cdots+u_n+\\cdots"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 7 页"
        },
        {
          "id": "c2-10-02",
          "sectionId": "dut-10-1",
          "kind": "definition",
          "title": "部分和与部分和数列",
          "brief": "前 n 项和 Sₙ=u₁+u₂+⋯+uₙ 称为部分和，部分和构成部分和数列 {Sₙ}。",
          "body": [
            "数列 $\\{u_n\\}$（$n=1,2,\\cdots$）的前 $n$ 项和 $S_n=u_1+u_2+u_3+\\cdots+u_n$ 称为级数 $\\sum_{n=1}^{\\infty}u_n$ 的部分和。",
            "由上述定义可得级数 $\\sum_{n=1}^{\\infty}u_n$ 的部分和数列 $\\{S_n\\}$：$S_1=u_1$，$S_2=u_1+u_2$，$\\cdots$，$S_n=u_1+u_2+u_3+\\cdots+u_n$，$\\cdots$。"
          ],
          "formulas": [
            "S_n=u_1+u_2+u_3+\\cdots+u_n"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 8 页"
        },
        {
          "id": "c2-10-03",
          "sectionId": "dut-10-1",
          "kind": "definition",
          "title": "级数的收敛与发散",
          "brief": "部分和数列有极限 S 时级数收敛，S 称为级数的和；部分和数列没有极限时级数发散。",
          "body": [
            "若级数 $\\sum_{n=1}^{\\infty}u_n$ 的部分和数列 $\\{S_n\\}$ 有极限 $S$，即 $\\lim_{n\\to\\infty}S_n=S$，则称级数 $\\sum_{n=1}^{\\infty}u_n$ 收敛，且 $S$ 称为级数的和，记为 $S=\\sum_{n=1}^{\\infty}u_n$；若数列 $\\{S_n\\}$ 没有极限，则称级数发散。",
            "反之，若数列 $\\{S_n\\}$ 满足 $\\lim_{n\\to\\infty}S_n=S$，令 $u_1=S_1$，$u_n=S_n-S_{n-1}$（$n\\geqslant2$），则有 $u_1+u_2+\\cdots+u_n+\\cdots=\\lim_{n\\to\\infty}S_n$，即 $\\sum_{n=1}^{\\infty}u_n=S$，级数与部分和数列可以互相转化。"
          ],
          "formulas": [
            "\\sum_{n=1}^{\\infty}u_n=\\lim_{n\\to\\infty}S_n"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 9–10 页"
        },
        {
          "id": "c2-10-04",
          "sectionId": "dut-10-1",
          "kind": "definition",
          "title": "级数的余项",
          "brief": "rₙ=S−Sₙ=u_{n+1}+u_{n+2}+⋯ 称为余项，以 Sₙ 代替 S 的误差为 |rₙ|，且 rₙ→0。",
          "body": [
            "级数 $\\sum_{n=1}^{\\infty}u_n$ 收敛时，部分和 $S_n$ 是级数和 $S$ 的近似值，令 $r_n=S-S_n=u_{n+1}+u_{n+2}+\\cdots$，则 $r_n$ 称为级数 $\\sum_{n=1}^{\\infty}u_n$ 的余项，且 $\\lim_{n\\to\\infty}r_n=\\lim_{n\\to\\infty}(S-S_n)=0$。",
            "利用部分和 $S_n$ 替代级数和 $S$ 所产生的误差为 $r_n$。"
          ],
          "formulas": [
            "r_n=S-S_n=u_{n+1}+u_{n+2}+\\cdots"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 11 页"
        },
        {
          "id": "c2-10-05",
          "sectionId": "dut-10-1",
          "kind": "theorem",
          "title": "性质 1：数乘性质",
          "brief": "收敛级数各项同乘常数 k 仍收敛，和也乘 k；k≠0 时敛散性不变。",
          "body": [
            "若级数 $\\sum_{n=1}^{\\infty}u_n$ 收敛，$k$ 为任意一个常数，则级数 $\\sum_{n=1}^{\\infty}ku_n$ 也收敛，且 $\\sum_{n=1}^{\\infty}ku_n=k\\sum_{n=1}^{\\infty}u_n$。",
            "推论：当 $k\\neq0$ 时，级数 $\\sum_{n=1}^{\\infty}u_n$ 与 $\\sum_{n=1}^{\\infty}ku_n$ 具有相同的敛散性。"
          ],
          "formulas": [
            "\\sum_{n=1}^{\\infty}ku_n=k\\sum_{n=1}^{\\infty}u_n"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 17 页"
        },
        {
          "id": "c2-10-06",
          "sectionId": "dut-10-1",
          "kind": "theorem",
          "title": "性质 2：和差性质与线性组合",
          "brief": "两个收敛级数逐项相加减仍收敛，和也相加减；收敛与发散相加减必发散。",
          "body": [
            "若级数 $\\sum_{n=1}^{\\infty}u_n$ 和 $\\sum_{n=1}^{\\infty}v_n$ 收敛，则级数 $\\sum_{n=1}^{\\infty}(u_n\\pm v_n)$ 也收敛，且 $\\sum_{n=1}^{\\infty}(u_n\\pm v_n)=\\sum_{n=1}^{\\infty}u_n\\pm\\sum_{n=1}^{\\infty}v_n$。",
            "推论：若级数 $\\sum_{n=1}^{\\infty}u_n$ 收敛、$\\sum_{n=1}^{\\infty}v_n$ 发散，则级数 $\\sum_{n=1}^{\\infty}(u_n\\pm v_n)$ 发散。",
            "线性组合：若级数 $\\sum_{n=1}^{\\infty}u_n$ 和 $\\sum_{n=1}^{\\infty}v_n$ 收敛，$\\lambda$ 和 $\\mu$ 为任意常数，则级数 $\\sum_{n=1}^{\\infty}(\\lambda u_n+\\mu v_n)$ 也收敛，且 $\\sum_{n=1}^{\\infty}(\\lambda u_n+\\mu v_n)=\\lambda\\sum_{n=1}^{\\infty}u_n+\\mu\\sum_{n=1}^{\\infty}v_n$。"
          ],
          "formulas": [
            "\\sum_{n=1}^{\\infty}(u_n\\pm v_n)=\\sum_{n=1}^{\\infty}u_n\\pm\\sum_{n=1}^{\\infty}v_n",
            "\\sum_{n=1}^{\\infty}(\\lambda u_n+\\mu v_n)=\\lambda\\sum_{n=1}^{\\infty}u_n+\\mu\\sum_{n=1}^{\\infty}v_n"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 18 页"
        },
        {
          "id": "c2-10-07",
          "sectionId": "dut-10-1",
          "kind": "theorem",
          "title": "性质 3：收敛的必要条件（通项趋于零）",
          "brief": "收敛级数的通项必趋于零；通项不趋于零必发散，但通项趋于零不足以保证收敛。",
          "body": [
            "若级数 $\\sum_{n=1}^{\\infty}u_n$ 收敛，则 $\\lim_{n\\to\\infty}u_n=0$。",
            "推论：若 $\\lim_{n\\to\\infty}u_n\\neq0$，则级数 $\\sum_{n=1}^{\\infty}u_n$ 发散。",
            "注意：级数的一般项趋于 $0$ 并不是级数收敛的充分条件，有些级数虽然一般项趋于 $0$，但仍是发散的（如调和级数）。",
            "推论：在级数中去掉、增加或改变有限项，级数的敛散性不变。"
          ],
          "formulas": [
            "\\sum_{n=1}^{\\infty}u_n\\ \\text{收敛}\\implies \\lim_{n\\to\\infty}u_n=0"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 20 页"
        }
      ],
      "examples": [
        {
          "id": "e2-10-01",
          "sectionId": "dut-10-1",
          "label": "例 1",
          "problem": "判断级数 $1+2+3+\\cdots+n+\\cdots$ 的敛散性。",
          "solution": [
            "级数的部分和 $S_n=1+2+3+\\cdots+n=\\frac{n(n+1)}{2}$。",
            "因为 $\\lim_{n\\to\\infty}S_n=\\infty$，所以该级数发散。"
          ],
          "answer": "发散。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 12 页"
        },
        {
          "id": "e2-10-02",
          "sectionId": "dut-10-1",
          "label": "例 2",
          "problem": "判断级数 $\\sum_{n=1}^{\\infty}\\ln\\left(1+\\frac{1}{n}\\right)$ 的敛散性。",
          "solution": [
            "通项 $u_n=\\ln\\left(1+\\frac{1}{n}\\right)=\\ln(n+1)-\\ln n$。",
            "$S_n=\\ln2-\\ln1+\\ln3-\\ln2+\\cdots+\\ln(1+n)-\\ln n=\\ln(1+n)$。",
            "因为 $\\lim_{n\\to\\infty}S_n=\\infty$，所以该级数发散。"
          ],
          "answer": "发散。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 13 页"
        },
        {
          "id": "e2-10-03",
          "sectionId": "dut-10-1",
          "label": "例 3",
          "problem": "求级数 $\\sum_{n=1}^{\\infty}\\frac{1}{n(n+2)}$ 的和。",
          "solution": [
            "$\\sum_{n=1}^{\\infty}\\frac{1}{n(n+2)}=\\frac{1}{2}\\sum_{n=1}^{\\infty}\\left(\\frac{1}{n}-\\frac{1}{n+2}\\right)$。",
            "$=\\lim_{n\\to\\infty}\\frac{1}{2}\\left(1-\\frac{1}{3}+\\frac{1}{2}-\\frac{1}{4}+\\cdots+\\frac{1}{n}-\\frac{1}{n+2}\\right)$。",
            "$=\\frac{1}{2}\\left(1+\\frac{1}{2}\\right)=\\frac{3}{4}$。"
          ],
          "answer": "$\\frac{3}{4}$。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 14 页"
        },
        {
          "id": "e2-10-04",
          "sectionId": "dut-10-1",
          "label": "例 4",
          "problem": "判断等比级数 $\\sum_{n=1}^{\\infty}aq^{n-1}$（$a\\neq0$）的敛散性。",
          "solution": [
            "若 $|q|<1$，则 $\\lim_{n\\to\\infty}S_n=\\lim_{n\\to\\infty}\\frac{a(1-q^n)}{1-q}=\\frac{a}{1-q}$，此时级数收敛。",
            "若 $|q|>1$，则 $\\lim_{n\\to\\infty}S_n=\\lim_{n\\to\\infty}\\frac{a(1-q^n)}{1-q}=\\infty$，此时级数发散。",
            "若 $q=1$，则 $\\lim_{n\\to\\infty}S_n=\\lim_{n\\to\\infty}na=\\infty$，此时级数发散。",
            "若 $q=-1$，则 $S_n=\\begin{cases}a,&n\\text{为奇数}\\\\0,&n\\text{为偶数}\\end{cases}$，此时级数发散。",
            "即 $\\sum_{n=1}^{\\infty}aq^{n-1}$ 当 $|q|<1$ 时收敛，当 $|q|\\geqslant1$ 时发散。"
          ],
          "answer": "$|q|<1$ 时收敛，和为 $\\frac{a}{1-q}$；$|q|\\geqslant1$ 时发散。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 15 页"
        },
        {
          "id": "e2-10-05",
          "sectionId": "dut-10-1",
          "label": "例 5",
          "problem": "判别级数 $\\sum_{n=1}^{\\infty}\\frac{6}{5^n}$ 的敛散性。",
          "solution": [
            "$\\sum_{n=1}^{\\infty}\\frac{6}{5^n}=6\\sum_{n=1}^{\\infty}\\frac{1}{5^n}$，因为等比级数 $\\sum_{n=1}^{\\infty}\\frac{1}{5^n}$ 是收敛的，所以级数 $\\sum_{n=1}^{\\infty}\\frac{6}{5^n}$ 也是收敛的。"
          ],
          "answer": "收敛。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 19 页"
        },
        {
          "id": "e2-10-06",
          "sectionId": "dut-10-1",
          "label": "例 6",
          "problem": "判别级数 $\\sum_{n=1}^{\\infty}\\left(2n-\\frac{1}{2^n}\\right)$ 的敛散性。",
          "solution": [
            "因为级数 $\\sum_{n=1}^{\\infty}2n$ 发散，级数 $\\sum_{n=1}^{\\infty}\\frac{1}{2^n}$ 收敛，所以该级数发散。"
          ],
          "answer": "发散。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 19 页"
        },
        {
          "id": "e2-10-07",
          "sectionId": "dut-10-1",
          "label": "例 7",
          "problem": "求级数 $\\sum_{n=1}^{\\infty}\\frac{4^{n-1}+2^{n+1}}{5^n}$ 的和。",
          "solution": [
            "$\\sum_{n=1}^{\\infty}\\frac{4^{n-1}+2^{n+1}}{5^n}=\\frac{1}{4}\\sum_{n=1}^{\\infty}\\left(\\frac{4}{5}\\right)^n+2\\sum_{n=1}^{\\infty}\\left(\\frac{2}{5}\\right)^n$。",
            "$=\\frac{1}{4}\\cdot\\frac{\\frac{4}{5}}{1-\\frac{4}{5}}+2\\cdot\\frac{\\frac{2}{5}}{1-\\frac{2}{5}}=\\frac{7}{3}$。"
          ],
          "answer": "$\\frac{7}{3}$。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 19 页"
        },
        {
          "id": "e2-10-08",
          "sectionId": "dut-10-1",
          "label": "例 8",
          "problem": "判别级数 $\\sum_{n=1}^{\\infty}\\cos\\frac{n\\pi}{2}$ 的敛散性。",
          "solution": [
            "级数通项 $u_n=\\cos\\frac{n\\pi}{2}$，因为 $\\lim_{n\\to\\infty}\\cos\\frac{n\\pi}{2}$ 不存在，所以该级数发散。"
          ],
          "answer": "发散。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 21 页"
        },
        {
          "id": "e2-10-09",
          "sectionId": "dut-10-1",
          "label": "例（提升训练营）",
          "problem": "证明调和级数 $\\sum_{n=1}^{\\infty}\\frac{1}{n}$ 是发散的。",
          "solution": [
            "利用反证法。假设调和级数 $\\sum_{n=1}^{\\infty}\\frac{1}{n}$ 是收敛的，于是它的部分和数列 $\\{S_n\\}$ 收敛。",
            "令 $\\lim_{n\\to\\infty}S_n=S$，则 $\\lim_{n\\to\\infty}S_{2n}=S$，于是 $\\lim_{n\\to\\infty}(S_{2n}-S_n)=S-S=0$。",
            "而 $S_{2n}-S_n=u_{n+1}+u_{n+2}+u_{n+3}+\\cdots+u_{2n}=\\frac{1}{n+1}+\\frac{1}{n+2}+\\cdots+\\frac{1}{2n}>n\\cdot\\frac{1}{2n}=\\frac{1}{2}$。",
            "由极限的保号性可知 $\\lim_{n\\to\\infty}(S_{2n}-S_n)\\geqslant\\frac{1}{2}\\neq0$，矛盾。即调和级数 $\\sum_{n=1}^{\\infty}\\frac{1}{n}$ 是发散的。"
          ],
          "answer": "调和级数 $\\sum_{n=1}^{\\infty}\\frac{1}{n}$ 发散。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 22 页"
        }
      ]
    },
    {
      "id": "dut-10-2",
      "chapterId": "dut-ch10",
      "number": "10.2",
      "title": "正项级数的定义",
      "intro": "认识正项级数，掌握正项级数收敛的基本定理：部分和数列有界是收敛的充分必要条件。",
      "sources": [
        "高等数学（下）课件-第10章.pptx"
      ],
      "cards": [
        {
          "id": "c2-10-08",
          "sectionId": "dut-10-2",
          "kind": "definition",
          "title": "正项级数",
          "brief": "每一项都是非负实数的级数称为正项级数。",
          "body": [
            "如果级数 $\\sum_{n=1}^{\\infty}u_n$ 的每一项都是非负实数，即 $u_n\\geqslant0$（$n=1,2,\\cdots$），那么称此级数为正项级数。"
          ],
          "formulas": [
            "u_n\\geqslant0,\\quad n=1,2,\\cdots"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 25 页"
        },
        {
          "id": "c2-10-09",
          "sectionId": "dut-10-2",
          "kind": "theorem",
          "title": "定理 1（基本定理）：正项级数收敛的充要条件",
          "brief": "正项级数收敛 ⇔ 部分和数列 {Sₙ} 有界。",
          "body": [
            "正项级数 $\\sum_{n=1}^{\\infty}u_n$ 收敛的充分必要条件是它的部分和数列 $\\{S_n\\}$ 有界。",
            "证明（充分性）：由于 $u_n\\geqslant0$，$S_{n+1}=S_n+u_{n+1}\\geqslant S_n$，故 $\\{S_n\\}$ 单调递增；又 $\\{S_n\\}$ 有界，由单调有界收敛准则可知 $\\{S_n\\}$ 必有极限，故级数收敛。",
            "证明（必要性）：由级数收敛可知 $\\{S_n\\}$ 有极限，由收敛数列的有界性知 $\\{S_n\\}$ 为有界数列。"
          ],
          "formulas": [
            "\\sum_{n=1}^{\\infty}u_n\\ \\text{收敛}\\iff \\{S_n\\}\\ \\text{有界}"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 25–26 页"
        },
        {
          "id": "c2-10-10",
          "sectionId": "dut-10-2",
          "kind": "theorem",
          "title": "定理 2：比较判别法",
          "brief": "大级数收敛推小级数收敛；小级数发散推大级数发散。",
          "body": [
            "设级数 $\\sum_{n=1}^{\\infty}u_n$ 和 $\\sum_{n=1}^{\\infty}v_n$ 是两个正项级数，且 $u_n\\leqslant v_n$（$n=1,2,\\cdots$）。",
            "(1) 若 $\\sum_{n=1}^{\\infty}v_n$ 收敛，则 $\\sum_{n=1}^{\\infty}u_n$ 也收敛；",
            "(2) 若 $\\sum_{n=1}^{\\infty}u_n$ 发散，则 $\\sum_{n=1}^{\\infty}v_n$ 也发散。"
          ],
          "formulas": [
            "u_n\\leqslant v_n\\ (n=1,2,\\cdots)"
          ],
          "exampleIds": [
            "e2-10-10",
            "e2-10-11"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 28 页"
        },
        {
          "id": "c2-10-11",
          "sectionId": "dut-10-2",
          "kind": "method",
          "title": "比较判别法的推广（思考）",
          "brief": "条件可放宽为从某项起 uₙ≤kvₙ：因为级数敛散性与有限项无关，结论仍成立。",
          "body": [
            "课件思考：若将定理 2 中的“$u_n\\leqslant v_n$（$n=1,2,\\cdots$）”改为“存在正整数 $N$ 与常数 $k>0$，当 $n>N$ 时，恒有 $u_n\\leqslant kv_n$”，结论仍然成立吗？",
            "结论仍然成立：级数的敛散性与去掉、增加或改变有限项无关，且收敛级数各项乘常数 $k$ 后仍收敛、发散级数各项乘常数 $k\\neq0$ 后仍发散。",
            "例如例 2 中从 $n\\geqslant2$ 起比较 $\\frac{n+2}{2n^3-n}<\\frac{2}{n^2}$ 即可。"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 31 页"
        },
        {
          "id": "c2-10-12",
          "sectionId": "dut-10-2",
          "kind": "theorem",
          "title": "定理 3：比较判别法的极限形式",
          "brief": "由通项之比的极限 l 判断敛散性：0<l<+∞ 时同敛散；l=0、l=+∞ 时单方向可推。",
          "body": [
            "设级数 $\\sum_{n=1}^{\\infty}u_n$ 和 $\\sum_{n=1}^{\\infty}v_n$ 是两个正项级数，且 $\\lim_{n\\to\\infty}\\frac{u_n}{v_n}=l$。",
            "(1) 若 $0<l<+\\infty$，则 $\\sum_{n=1}^{\\infty}u_n$ 和 $\\sum_{n=1}^{\\infty}v_n$ 具有相同的敛散性；",
            "(2) 若 $l=0$，则当 $\\sum_{n=1}^{\\infty}v_n$ 收敛时，$\\sum_{n=1}^{\\infty}u_n$ 也收敛；",
            "(3) 若 $l=+\\infty$，则当 $\\sum_{n=1}^{\\infty}v_n$ 发散时，$\\sum_{n=1}^{\\infty}u_n$ 也发散。"
          ],
          "formulas": [
            "\\lim_{n\\to\\infty}\\frac{u_n}{v_n}=l"
          ],
          "exampleIds": [
            "e2-10-12",
            "e2-10-13"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 32 页"
        },
        {
          "id": "c2-10-13",
          "sectionId": "dut-10-2",
          "kind": "theorem",
          "title": "定理 4：比值判别法",
          "brief": "由相邻两项之比的极限 ρ 判断：ρ<1 收敛、ρ>1 发散、ρ=1 可能收敛也可能发散。",
          "body": [
            "设级数 $\\sum_{n=1}^{\\infty}u_n$ 是正项级数，且 $\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n}=\\rho$。",
            "(1) 若 $\\rho<1$，则 $\\sum_{n=1}^{\\infty}u_n$ 收敛；",
            "(2) 若 $\\rho>1$，则 $\\sum_{n=1}^{\\infty}u_n$ 发散；",
            "(3) 若 $\\rho=1$，则 $\\sum_{n=1}^{\\infty}u_n$ 可能收敛，也可能发散。"
          ],
          "formulas": [
            "\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n}=\\rho"
          ],
          "exampleIds": [
            "e2-10-14",
            "e2-10-15",
            "e2-10-16",
            "e2-10-17",
            "e2-10-18"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 35 页"
        },
        {
          "id": "c2-10-14",
          "sectionId": "dut-10-2",
          "kind": "theorem",
          "title": "定理 5：根值判别法",
          "brief": "由通项 n 次方根的极限 g 判断：g<1 收敛、g>1 发散、g=1 可能收敛也可能发散。",
          "body": [
            "设级数 $\\sum_{n=1}^{\\infty}u_n$ 是正项级数，且 $\\lim_{n\\to\\infty}\\sqrt[n]{u_n}=g$。",
            "(1) 若 $0\\leqslant g<1$，则 $\\sum_{n=1}^{\\infty}u_n$ 收敛；",
            "(2) 若 $g>1$，则 $\\sum_{n=1}^{\\infty}u_n$ 发散；",
            "(3) 若 $g=1$，则 $\\sum_{n=1}^{\\infty}u_n$ 可能收敛，也可能发散。"
          ],
          "formulas": [
            "\\lim_{n\\to\\infty}\\sqrt[n]{u_n}=g"
          ],
          "exampleIds": [
            "e2-10-19",
            "e2-10-22"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 39 页"
        },
        {
          "id": "c2-10-15",
          "sectionId": "dut-10-2",
          "kind": "formula",
          "title": "p 级数的敛散性",
          "brief": "Σ1/nᵖ 当 p>1 时收敛、0<p≤1 时发散；p=1 即调和级数（发散）。",
          "body": [
            "p 级数 $\\sum_{n=1}^{\\infty}\\frac{1}{n^p}$（$p>0$）：当 $p>1$ 时收敛，当 $0<p\\leqslant1$ 时发散；$p=1$ 时即调和级数 $\\sum_{n=1}^{\\infty}\\frac{1}{n}$，发散。",
            "证明要点（见提升训练营例 1）：$0<p<1$ 时 $\\frac{1}{n^p}>\\frac{1}{n}$，与调和级数比较即发散；$p>1$ 时令 $v_n=\\int_{n}^{n+1}\\frac{1}{x^p}dx$，其部分和 $T_n=\\int_{1}^{n+1}\\frac{1}{x^p}dx\\leqslant\\frac{1}{p-1}$ 有界，故 $\\sum v_n$ 收敛，再由 $\\frac{1}{(n+1)^p}\\leqslant v_n$ 比较得 $\\sum\\frac{1}{n^p}$ 收敛。",
            "注意：课件第 43 页判别 $\\sum\\frac{\\alpha^n}{n^s}$ 时把 p 级数结论写反（误写“$0<s\\leqslant1$ 收敛、$s>1$ 发散”），正确结论为 $s>1$ 收敛、$0<s\\leqslant1$ 发散。"
          ],
          "formulas": [
            "\\sum_{n=1}^{\\infty}\\frac{1}{n^p}\\ \\text{收敛}\\iff p>1"
          ],
          "exampleIds": [
            "e2-10-20",
            "e2-10-22"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 41 页"
        }
      ],
      "examples": [
        {
          "id": "e2-10-10",
          "sectionId": "dut-10-2",
          "label": "例 1",
          "problem": "证明正项级数 $\\sum_{n=1}^{\\infty}\\frac{1}{n^2}$ 是收敛的。",
          "solution": [
            "当 $n\\geqslant2$ 时，$u_n=\\frac{1}{n^2}<\\frac{1}{n(n-1)}=\\frac{1}{n-1}-\\frac{1}{n}$。",
            "级数 $\\sum_{n=2}^{\\infty}\\left(\\frac{1}{n-1}-\\frac{1}{n}\\right)=\\left(1-\\frac{1}{2}\\right)+\\left(\\frac{1}{2}-\\frac{1}{3}\\right)+\\cdots+\\left(\\frac{1}{n-1}-\\frac{1}{n}\\right)+\\cdots=\\lim_{n\\to\\infty}\\left(1-\\frac{1}{n}\\right)=1$。",
            "于是 $\\sum_{n=2}^{\\infty}\\left(\\frac{1}{n-1}-\\frac{1}{n}\\right)$ 收敛，根据比较判别法可知 $\\sum_{n=2}^{\\infty}\\frac{1}{n^2}$ 是收敛的。",
            "当 $n=1$ 时，$\\frac{1}{n^2}=1$，故 $\\sum_{n=1}^{\\infty}\\frac{1}{n^2}=1+\\sum_{n=2}^{\\infty}\\frac{1}{n^2}$，即 $\\sum_{n=1}^{\\infty}\\frac{1}{n^2}$ 是收敛的。"
          ],
          "answer": "$\\sum_{n=1}^{\\infty}\\frac{1}{n^2}$ 收敛。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 29 页"
        },
        {
          "id": "e2-10-11",
          "sectionId": "dut-10-2",
          "label": "例 2",
          "problem": "判断正项级数 $\\sum_{n=1}^{\\infty}\\frac{n+2}{2n^3-n}$ 的敛散性。",
          "solution": [
            "当 $n\\geqslant2$ 时，$\\frac{n+2}{2n^3-n}<\\frac{n+n}{2n^3-n^3}=\\frac{2}{n^2}$。",
            "由例 1 知，级数 $\\sum_{n=1}^{\\infty}\\frac{2}{n^2}$ 是收敛的。",
            "根据比较判别法可知 $\\sum_{n=1}^{\\infty}\\frac{n+2}{2n^3-n}$ 是收敛的。"
          ],
          "answer": "收敛。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 30 页"
        },
        {
          "id": "e2-10-12",
          "sectionId": "dut-10-2",
          "label": "例 3",
          "problem": "判断正项级数 $\\sum_{n=1}^{\\infty}\\sin\\frac{1}{n^2}$ 的敛散性。",
          "solution": [
            "$0<\\lim_{n\\to\\infty}\\frac{\\sin\\frac{1}{n^2}}{\\frac{1}{n^2}}=1<+\\infty$。",
            "$\\sum_{n=1}^{\\infty}\\sin\\frac{1}{n^2}$ 与 $\\sum_{n=1}^{\\infty}\\frac{1}{n^2}$ 具有相同的敛散性。",
            "因为 $\\sum_{n=1}^{\\infty}\\frac{1}{n^2}$ 收敛，所以 $\\sum_{n=1}^{\\infty}\\sin\\frac{1}{n^2}$ 也收敛。"
          ],
          "answer": "收敛。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 33 页"
        },
        {
          "id": "e2-10-13",
          "sectionId": "dut-10-2",
          "label": "例 4",
          "problem": "判断正项级数 $\\sum_{n=1}^{\\infty}\\frac{1}{5^n-4^n}$ 的敛散性。",
          "solution": [
            "$0<\\lim_{n\\to\\infty}\\frac{\\frac{1}{5^n-4^n}}{\\frac{1}{5^n}}=\\lim_{n\\to\\infty}\\frac{1}{1-\\left(\\frac{4}{5}\\right)^n}=1<+\\infty$。",
            "$\\sum_{n=1}^{\\infty}\\frac{1}{5^n-4^n}$ 与 $\\sum_{n=1}^{\\infty}\\frac{1}{5^n}$ 具有相同的敛散性。",
            "因为 $\\sum_{n=1}^{\\infty}\\frac{1}{5^n}$ 收敛，所以 $\\sum_{n=1}^{\\infty}\\frac{1}{5^n-4^n}$ 也收敛。"
          ],
          "answer": "收敛。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 33 页"
        },
        {
          "id": "e2-10-14",
          "sectionId": "dut-10-2",
          "label": "例 5",
          "problem": "判断级数 $\\sum_{n=1}^{\\infty}\\frac{1}{n!}$ 的敛散性。",
          "solution": [
            "$\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n}=\\lim_{n\\to\\infty}\\frac{\\frac{1}{(n+1)!}}{\\frac{1}{n!}}=\\lim_{n\\to\\infty}\\frac{1}{n+1}=0<1$，于是该级数收敛。"
          ],
          "answer": "收敛。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 36 页"
        },
        {
          "id": "e2-10-15",
          "sectionId": "dut-10-2",
          "label": "例 6",
          "problem": "判断级数 $\\sum_{n=1}^{\\infty}\\frac{n!}{10^n}$ 的敛散性。",
          "solution": [
            "$\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n}=\\lim_{n\\to\\infty}\\frac{(n+1)!}{10^{n+1}}\\cdot\\frac{10^n}{n!}=+\\infty$，于是该级数发散。"
          ],
          "answer": "发散。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 36 页"
        },
        {
          "id": "e2-10-16",
          "sectionId": "dut-10-2",
          "label": "例 7",
          "problem": "判断级数 $\\sum_{n=1}^{\\infty}\\frac{n!}{n^n}$ 的敛散性。",
          "solution": [
            "$\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n}=\\lim_{n\\to\\infty}\\frac{\\frac{(n+1)!}{(n+1)^{n+1}}}{\\frac{n!}{n^n}}=\\lim_{n\\to\\infty}\\frac{1}{\\left(1+\\frac{1}{n}\\right)^n}=\\frac{1}{e}<1$，于是该级数收敛。"
          ],
          "answer": "收敛。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 36 页"
        },
        {
          "id": "e2-10-17",
          "sectionId": "dut-10-2",
          "label": "例 8",
          "problem": "判断级数 $\\sum_{n=1}^{\\infty}\\frac{n+2}{2^n}$ 的敛散性。",
          "solution": [
            "$\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n}=\\lim_{n\\to\\infty}\\frac{\\frac{n+3}{2^{n+1}}}{\\frac{n+2}{2^n}}=\\lim_{n\\to\\infty}\\frac{1}{2}\\cdot\\frac{n+3}{n+2}=\\frac{1}{2}<1$，于是该级数收敛。"
          ],
          "answer": "收敛。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 37 页"
        },
        {
          "id": "e2-10-18",
          "sectionId": "dut-10-2",
          "label": "例 9",
          "problem": "判断级数 $\\sum_{n=1}^{\\infty}\\frac{n^2}{\\left(2+\\frac{1}{n}\\right)^n}$ 的敛散性。",
          "solution": [
            "因为 $\\frac{n^2}{\\left(2+\\frac{1}{n}\\right)^n}<\\frac{n^2}{2^n}$，而对于级数 $\\sum_{n=1}^{\\infty}\\frac{n^2}{2^n}$，",
            "$\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n}=\\lim_{n\\to\\infty}\\frac{(n+1)^2}{2^{n+1}}\\cdot\\frac{2^n}{n^2}=\\lim_{n\\to\\infty}\\frac{1}{2}\\left(1+\\frac{1}{n}\\right)^2=\\frac{1}{2}<1$。",
            "由比值审敛定理可知级数 $\\sum_{n=1}^{\\infty}\\frac{n^2}{2^n}$ 收敛，于是级数 $\\sum_{n=1}^{\\infty}\\frac{n^2}{\\left(2+\\frac{1}{n}\\right)^n}$ 也收敛。"
          ],
          "answer": "收敛。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 37 页"
        },
        {
          "id": "e2-10-19",
          "sectionId": "dut-10-2",
          "label": "例 10",
          "problem": "判断级数 $\\sum_{n=1}^{\\infty}\\frac{3+(-1)^n}{3^n}$ 的敛散性。",
          "solution": [
            "由于 $\\frac{\\sqrt[n]{2}}{3}<\\sqrt[n]{\\frac{3+(-1)^n}{3^n}}<\\frac{\\sqrt[n]{4}}{3}$，且 $\\lim_{n\\to\\infty}\\sqrt[n]{2}=\\lim_{n\\to\\infty}\\sqrt[n]{4}=1$，",
            "$\\lim_{n\\to\\infty}\\sqrt[n]{u_n}=\\lim_{n\\to\\infty}\\sqrt[n]{\\frac{3+(-1)^n}{3^n}}=\\frac{1}{3}<1$，于是该级数收敛。"
          ],
          "answer": "收敛。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 40 页"
        },
        {
          "id": "e2-10-20",
          "sectionId": "dut-10-2",
          "label": "例 1（提升训练营）",
          "problem": "判断 p 级数 $\\sum_{n=1}^{\\infty}\\frac{1}{n^p}$（$p>0$）的敛散性。",
          "solution": [
            "(1) $p=1$ 时，调和级数 $\\sum_{n=1}^{\\infty}\\frac{1}{n}$ 是发散的。",
            "(2) $0<p<1$ 时，有 $\\frac{1}{n^p}>\\frac{1}{n}$，由 $\\sum_{n=1}^{\\infty}\\frac{1}{n}$ 发散，根据比较判别法可知 $\\sum_{n=1}^{\\infty}\\frac{1}{n^p}$ 发散。",
            "(3) $p>1$ 时，令 $n\\leqslant x\\leqslant n+1$，则 $\\frac{1}{(n+1)^p}\\leqslant\\frac{1}{x^p}\\leqslant\\frac{1}{n^p}$，于是 $\\frac{1}{(n+1)^p}=\\int_{n}^{n+1}\\frac{1}{(n+1)^p}dx\\leqslant\\int_{n}^{n+1}\\frac{1}{x^p}dx\\leqslant\\int_{n}^{n+1}\\frac{1}{n^p}dx=\\frac{1}{n^p}$。",
            "令 $v_n=\\int_{n}^{n+1}\\frac{1}{x^p}dx$，则它的部分和 $T_n=\\int_{1}^{2}\\frac{1}{x^p}dx+\\int_{2}^{3}\\frac{1}{x^p}dx+\\cdots+\\int_{n}^{n+1}\\frac{1}{x^p}dx=\\int_{1}^{n+1}\\frac{1}{x^p}dx\\leqslant\\frac{1}{p-1}$。",
            "由基本定理知 $\\sum_{n=1}^{\\infty}v_n$ 收敛；因为 $\\frac{1}{(n+1)^p}\\leqslant v_n$，根据比较判别法可知级数 $\\sum_{n=1}^{\\infty}\\frac{1}{(n+1)^p}$ 收敛。",
            "因为级数 $\\sum_{n=1}^{\\infty}\\frac{1}{n^p}=1+\\sum_{n=1}^{\\infty}\\frac{1}{(n+1)^p}$，所以 $\\sum_{n=1}^{\\infty}\\frac{1}{n^p}$ 收敛。"
          ],
          "answer": "$p>1$ 时收敛；$0<p\\leqslant1$ 时发散。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 41 页"
        },
        {
          "id": "e2-10-21",
          "sectionId": "dut-10-2",
          "label": "例 2（提升训练营）",
          "problem": "判别级数 $\\sum_{n=1}^{\\infty}\\frac{n!a^n}{n^n}$（$a>0$）的收敛性。",
          "solution": [
            "由于 $\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n}=\\lim_{n\\to\\infty}\\frac{a^{n+1}(n+1)!}{(n+1)^{n+1}}\\cdot\\frac{n^n}{a^n\\cdot n!}=\\lim_{n\\to\\infty}\\frac{a}{\\left(1+\\frac{1}{n}\\right)^{n+1}}=\\frac{a}{e}$。",
            "根据比值判别法可知，当 $0<a<e$ 时，原级数收敛；当 $a>e$ 时，原级数发散；当 $a=e$ 时，比值判别法失效。",
            "数列 $x_n=\\left(1+\\frac{1}{n}\\right)^n$ 严格单调增加，且 $x_n<e$，故 $\\frac{u_{n+1}}{u_n}=\\frac{e}{x_n}>1$。",
            "即 $u_{n+1}>u_n$，故 $u_n>u_1=e$，由此得到 $\\lim_{n\\to\\infty}u_n\\neq0$，所以当 $a=e$ 时原级数发散。"
          ],
          "answer": "$0<a<e$ 时收敛；$a\\geqslant e$ 时发散。",
          "editorNote": "课件末行被幻灯片底边截断，只写到“所以当a=e”；此处由 $u_n>u_1=e$ 得通项不趋于 0，补全结论“当 a=e 时原级数发散”。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 42 页"
        },
        {
          "id": "e2-10-22",
          "sectionId": "dut-10-2",
          "label": "例 3（提升训练营）",
          "problem": "判别级数 $\\sum_{n=1}^{\\infty}\\frac{\\alpha^n}{n^s}$（$s>0$，$\\alpha>0$）的敛散性。",
          "solution": [
            "因为 $\\lim_{n\\to\\infty}\\sqrt[n]{u_n}=\\lim_{n\\to\\infty}\\sqrt[n]{\\frac{\\alpha^n}{n^s}}=\\lim_{n\\to\\infty}\\frac{\\alpha}{\\left(\\sqrt[n]{n}\\right)^s}=\\alpha$。",
            "所以，当 $0<\\alpha<1$ 时，级数 $\\sum_{n=1}^{\\infty}\\frac{\\alpha^n}{n^s}$ 收敛；当 $\\alpha>1$ 时，级数发散。",
            "当 $\\alpha=1$ 时，级数 $\\sum_{n=1}^{\\infty}\\frac{\\alpha^n}{n^s}=\\sum_{n=1}^{\\infty}\\frac{1}{n^s}$ 为 p 级数：若 $s>1$，则收敛；若 $0<s\\leqslant1$，则发散。"
          ],
          "answer": "$0<\\alpha<1$ 时收敛；$\\alpha>1$ 时发散；$\\alpha=1$ 时，$s>1$ 收敛、$0<s\\leqslant1$ 发散。",
          "editorNote": "课件末段把 p 级数结论写反（误写“若 0<s≤1 则收敛、若 s>1 则发散”），且例题标题误印为“证明调和级数发散”；正确结论是 s>1 收敛、0<s≤1 发散，此处按正确结论写入。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 43 页"
        }
      ]
    },
    {
      "id": "dut-10-3",
      "chapterId": "dut-ch10",
      "number": "10.3",
      "title": "交错级数及其审敛性",
      "intro": "认识各项正负相间的交错级数，掌握莱布尼茨判别法，并会用它判定交错级数的收敛性。",
      "sources": [
        "高等数学（下）课件-第10章.pptx"
      ],
      "cards": [
        {
          "id": "c2-10-16",
          "sectionId": "dut-10-3",
          "kind": "definition",
          "title": "交错级数",
          "brief": "各项正负相间的级数；两种记法 Σ(−1)ⁿ⁺¹uₙ 与 Σ(−1)ⁿuₙ，其中 uₙ>0。",
          "body": [
            "若 $u_n>0$（$n=1,2,\\cdots$），则级数 $\\sum_{n=1}^{\\infty}(-1)^{n+1}u_n$ 与 $\\sum_{n=1}^{\\infty}(-1)^{n}u_n$ 都称为交错级数，交错级数的各项是正负相间的。",
            "具体形式：$\\sum_{n=1}^{\\infty}(-1)^{n+1}u_n=u_1-u_2+u_3-u_4+\\cdots+(-1)^{n+1}u_n+\\cdots$；$\\sum_{n=1}^{\\infty}(-1)^{n}u_n=-u_1+u_2-u_3+u_4-\\cdots+(-1)^{n}u_n+\\cdots$，其中 $u_1,u_2,\\cdots,u_n,\\cdots$ 均为正数。"
          ],
          "formulas": [
            "\\sum_{n=1}^{\\infty}(-1)^{n+1}u_n=u_1-u_2+u_3-u_4+\\cdots"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 47 页"
        },
        {
          "id": "c2-10-17",
          "sectionId": "dut-10-3",
          "kind": "theorem",
          "title": "莱布尼茨判别法",
          "brief": "uₙ 单调递减趋于 0 的交错级数收敛，且和 S 满足 0≤S≤u₁。",
          "body": [
            "如果交错级数 $\\sum_{n=1}^{\\infty}(-1)^{n+1}u_n$（$u_n>0$）满足：",
            "(1) $u_n\\geqslant u_{n+1}$（$n=1,2,\\cdots$）；",
            "(2) $\\lim_{n\\to\\infty}u_n=0$，",
            "则 $\\sum_{n=1}^{\\infty}(-1)^{n+1}u_n$ 收敛，且有 $0\\leqslant\\sum_{n=1}^{\\infty}(-1)^{n+1}u_n\\leqslant u_1$。"
          ],
          "exampleIds": [
            "e2-10-23",
            "e2-10-24"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 48 页"
        },
        {
          "id": "c2-10-18",
          "sectionId": "dut-10-3",
          "kind": "definition",
          "title": "任意项级数",
          "brief": "通项为任意实数的级数；各项加绝对值后得到正项级数。",
          "body": [
            "设有级数 $\\sum_{n=1}^{\\infty}u_n=u_1+u_2+\\cdots+u_n+\\cdots$，其中 $u_n$（$n=1,2,\\cdots$）为任意实数，那么该级数叫做任意项级数。",
            "对任意项级数 $\\sum_{n=1}^{\\infty}u_n$，将它的各项均加上绝对值符号，可得正项级数 $\\sum_{n=1}^{\\infty}|u_n|=|u_1|+|u_2|+\\cdots+|u_n|+\\cdots$。"
          ],
          "formulas": [
            "\\sum_{n=1}^{\\infty}|u_n|=|u_1|+|u_2|+\\cdots+|u_n|+\\cdots"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 51 页"
        },
        {
          "id": "c2-10-19",
          "sectionId": "dut-10-3",
          "kind": "theorem",
          "title": "绝对收敛必收敛",
          "brief": "若 Σ|uₙ| 收敛，则 Σuₙ 必收敛，且 |Σuₙ|≤Σ|uₙ|。",
          "body": [
            "若级数 $\\sum_{n=1}^{\\infty}|u_n|$ 收敛，则级数 $\\sum_{n=1}^{\\infty}u_n$ 必收敛，且 $\\left|\\sum_{n=1}^{\\infty}u_n\\right|\\leqslant\\sum_{n=1}^{\\infty}|u_n|$。"
          ],
          "formulas": [
            "\\left|\\sum_{n=1}^{\\infty}u_n\\right|\\leqslant\\sum_{n=1}^{\\infty}|u_n|"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 52 页"
        },
        {
          "id": "c2-10-20",
          "sectionId": "dut-10-3",
          "kind": "definition",
          "title": "绝对收敛与条件收敛",
          "brief": "Σ|uₙ| 收敛则原级数绝对收敛；原级数收敛而 Σ|uₙ| 发散则条件收敛。",
          "body": [
            "若级数 $\\sum_{n=1}^{\\infty}|u_n|$ 收敛，则级数 $\\sum_{n=1}^{\\infty}u_n$ 绝对收敛。",
            "若级数 $\\sum_{n=1}^{\\infty}u_n$ 收敛，且级数 $\\sum_{n=1}^{\\infty}|u_n|$ 发散，则 $\\sum_{n=1}^{\\infty}u_n$ 条件收敛。"
          ],
          "exampleIds": [
            "e2-10-25",
            "e2-10-28"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 52 页"
        },
        {
          "id": "c2-10-21",
          "sectionId": "dut-10-3",
          "kind": "method",
          "title": "绝对收敛的判别法",
          "brief": "三条充分条件：被正项收敛级数控制、比值极限 ρ<1、根值极限 g<1。",
          "body": [
            "若级数 $\\sum_{n=1}^{\\infty}u_n$ 满足以下条件之一：",
            "(1) 正项级数 $\\sum_{n=1}^{\\infty}v_n$ 收敛，且 $|u_n|\\leqslant v_n$（$n=1,2,\\cdots$）；",
            "(2) $\\lim_{n\\to\\infty}\\left|\\frac{u_{n+1}}{u_n}\\right|=\\rho<1$；",
            "(3) $\\lim_{n\\to\\infty}\\sqrt[n]{|u_n|}=g<1$，",
            "则级数 $\\sum_{n=1}^{\\infty}u_n$ 绝对收敛。"
          ],
          "exampleIds": [
            "e2-10-26",
            "e2-10-27"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 53 页"
        }
      ],
      "examples": [
        {
          "id": "e2-10-23",
          "sectionId": "dut-10-3",
          "label": "例 1",
          "problem": "证明交错级数 $\\sum_{n=1}^{\\infty}(-1)^{n-1}\\frac{1}{n}=1-\\frac{1}{2}+\\frac{1}{3}-\\frac{1}{4}+\\cdots+(-1)^{n-1}\\frac{1}{n}+\\cdots$ 是收敛的。",
          "solution": [
            "$u_n=\\frac{1}{n}>\\frac{1}{n+1}=u_{n+1}$，且 $\\lim_{n\\to\\infty}u_n=\\lim_{n\\to\\infty}\\frac{1}{n}=0$。",
            "故此交错级数收敛，并且和 $S<1$。"
          ],
          "answer": "收敛，且和 $S<1$。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 49 页"
        },
        {
          "id": "e2-10-24",
          "sectionId": "dut-10-3",
          "label": "例 2",
          "problem": "判定交错级数 $\\sum_{n=1}^{\\infty}(-1)^{n-1}\\frac{1}{n\\cdot4^n}$ 的敛散性。",
          "solution": [
            "设 $u_n=\\frac{1}{n\\cdot4^n}$，则 $u_n=\\frac{1}{n\\cdot4^n}>\\frac{1}{(n+1)\\cdot4^{n+1}}=u_{n+1}$，且 $\\lim_{n\\to\\infty}u_n=\\lim_{n\\to\\infty}\\frac{1}{n\\cdot4^n}=0$，所以该级数收敛。"
          ],
          "answer": "收敛。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 49 页"
        },
        {
          "id": "e2-10-25",
          "sectionId": "dut-10-3",
          "label": "例 3",
          "problem": "判断级数 $\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}}{n^p}$（$p>0$）的敛散性。",
          "solution": [
            "先考虑绝对值级数 $\\sum_{n=1}^{\\infty}\\left|\\frac{(-1)^{n-1}}{n^p}\\right|=\\sum_{n=1}^{\\infty}\\frac{1}{n^p}$。",
            "当 $p>1$ 时，$\\sum_{n=1}^{\\infty}\\frac{1}{n^p}$ 收敛，故原级数绝对收敛。",
            "当 $0<p\\leqslant1$ 时，$\\sum_{n=1}^{\\infty}\\frac{1}{n^p}$ 发散，而原级数满足莱布尼茨判别法条件，故收敛，此时为条件收敛。"
          ],
          "answer": "$p>1$ 时绝对收敛；$0<p\\leqslant1$ 时条件收敛。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 54 页"
        },
        {
          "id": "e2-10-26",
          "sectionId": "dut-10-3",
          "label": "例 4",
          "problem": "判断级数 $\\sum_{n=1}^{\\infty}\\frac{\\sin n\\alpha}{n^2}$ 的敛散性。",
          "solution": [
            "因为 $\\left|\\frac{\\sin n\\alpha}{n^2}\\right|\\leqslant\\frac{1}{n^2}$，而 $\\sum_{n=1}^{\\infty}\\frac{1}{n^2}$ 收敛。",
            "所以 $\\sum_{n=1}^{\\infty}\\left|\\frac{\\sin n\\alpha}{n^2}\\right|$ 收敛，从而原级数绝对收敛。"
          ],
          "answer": "绝对收敛。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 54 页"
        },
        {
          "id": "e2-10-27",
          "sectionId": "dut-10-3",
          "label": "例 5",
          "problem": "判断级数 $\\sum_{n=1}^{\\infty}(-1)^n\\frac{n^{n+1}}{(n+1)!}$ 的敛散性。",
          "solution": [
            "设 $u_n=\\frac{n^{n+1}}{(n+1)!}$，则 $\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n}=\\lim_{n\\to\\infty}\\left[\\frac{(n+1)^{n+2}}{(n+2)!}\\cdot\\frac{(n+1)!}{n^{n+1}}\\right]$。",
            "$=\\lim_{n\\to\\infty}\\left(\\frac{n+1}{n}\\right)^{n+1}\\cdot\\frac{n+1}{n+2}=e>1$。",
            "因此级数 $\\sum_{n=1}^{\\infty}(-1)^n\\frac{n^{n+1}}{(n+1)!}$ 发散。"
          ],
          "answer": "发散。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 55 页"
        },
        {
          "id": "e2-10-28",
          "sectionId": "dut-10-3",
          "label": "例 6",
          "problem": "判断级数 $\\sum_{n=1}^{\\infty}(-1)^{n-1}\\frac{n}{n^2+1}$ 是绝对收敛还是条件收敛。",
          "solution": [
            "设 $u_n=\\frac{n}{n^2+1}$，则 $\\frac{u_{n+1}}{u_n}\\leqslant1$，即 $u_{n+1}\\leqslant u_n$，且 $\\lim_{n\\to\\infty}u_n=0$，由莱布尼茨判别法可知该交错级数收敛。",
            "又 $\\lim_{n\\to\\infty}\\frac{u_n}{1/n}=\\lim_{n\\to\\infty}\\frac{n^2}{n^2+1}=1$，且级数 $\\sum_{n=1}^{\\infty}\\frac{1}{n}$ 发散，故 $\\sum_{n=1}^{\\infty}|u_n|$ 发散。",
            "即级数 $\\sum_{n=1}^{\\infty}(-1)^{n-1}\\frac{n}{n^2+1}$ 条件收敛。"
          ],
          "answer": "条件收敛。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 55 页"
        },
        {
          "id": "e2-10-29",
          "sectionId": "dut-10-3",
          "label": "例（提升训练营）",
          "problem": "讨论级数 $\\sum_{n=2}^{\\infty}\\frac{(-1)^n}{\\sqrt{n}+(-1)^n}$ 的收敛性，若收敛，是绝对收敛还是条件收敛？",
          "solution": [
            "由于 $\\frac{1}{\\sqrt{n}+(-1)^n}\\geqslant\\frac{1}{2\\sqrt{n}}$，而级数 $\\sum_{n=2}^{\\infty}\\frac{1}{2\\sqrt{n}}$ 发散，根据比较判别法可知 $\\sum_{n=2}^{\\infty}\\left|\\frac{(-1)^n}{\\sqrt{n}+(-1)^n}\\right|=\\sum_{n=2}^{\\infty}\\frac{1}{\\sqrt{n}+(-1)^n}$ 发散。",
            "又因为 $\\frac{(-1)^n}{\\sqrt{n}+(-1)^n}=\\frac{(-1)^n[\\sqrt{n}-(-1)^n]}{n-1}=\\frac{(-1)^n\\sqrt{n}}{n-1}-\\frac{1}{n-1}$。",
            "而级数 $\\sum_{n=2}^{\\infty}\\frac{(-1)^n\\sqrt{n}}{n-1}$ 收敛，级数 $\\sum_{n=2}^{\\infty}\\frac{1}{n-1}$ 发散，故级数 $\\sum_{n=2}^{\\infty}\\frac{(-1)^n}{\\sqrt{n}+(-1)^n}$ 发散。"
          ],
          "answer": "发散。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 56 页"
        }
      ]
    },
    {
      "id": "dut-10-4",
      "chapterId": "dut-ch10",
      "number": "10.4",
      "title": "函数项级数的概念",
      "intro": "认识函数项级数、收敛点与发散点、收敛域与发散域、和函数与余项等概念，会求函数项级数的收敛域。",
      "sources": [
        "高等数学（下）课件-第10章.pptx"
      ],
      "cards": [
        {
          "id": "c2-10-22",
          "sectionId": "dut-10-4",
          "kind": "definition",
          "title": "函数项级数",
          "brief": "定义在区间 I 上的函数列依次相加；对每个 x₀ 代入后就是常数项级数。",
          "body": [
            "将定义在区间 $I$ 上的函数列 $\\{u_n(x)\\}$：$u_1(x),u_2(x),\\cdots,u_n(x),\\cdots$ 用加号连接，可得级数 $\\sum_{n=1}^{\\infty}u_n(x)=u_1(x)+u_2(x)+\\cdots+u_n(x)+\\cdots$，称为函数项无穷级数，简称函数项级数。",
            "对于 $I$ 上的每一个值 $x_0$，$\\sum_{n=1}^{\\infty}u_n(x_0)=u_1(x_0)+u_2(x_0)+\\cdots+u_n(x_0)+\\cdots$ 就是常数项级数。"
          ],
          "formulas": [
            "\\sum_{n=1}^{\\infty}u_n(x)=u_1(x)+u_2(x)+\\cdots+u_n(x)+\\cdots"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 59 页"
        },
        {
          "id": "c2-10-23",
          "sectionId": "dut-10-4",
          "kind": "definition",
          "title": "收敛点、发散点、收敛域与发散域",
          "brief": "代入 x₀ 后常数项级数收敛（发散）的点为收敛（发散）点，其全体组成收敛（发散）域。",
          "body": [
            "若 $\\sum_{n=1}^{\\infty}u_n(x_0)$ 收敛，则函数项级数 $\\sum_{n=1}^{\\infty}u_n(x)$ 在点 $x_0$ 处收敛，$x_0$ 称为收敛点，收敛点的全体组成的数集称为收敛域。",
            "若 $\\sum_{n=1}^{\\infty}u_n(x_0)$ 发散，则函数项级数在 $x_0$ 处发散，$x_0$ 称为发散点，发散点的全体组成的数集称为发散域。"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 60 页"
        },
        {
          "id": "c2-10-24",
          "sectionId": "dut-10-4",
          "kind": "definition",
          "title": "和函数与余项",
          "brief": "收敛域上每点 x 对应一个和，构成和函数 S(x)；余项 rₙ(x)=S(x)−Sₙ(x) 趋于 0。",
          "body": [
            "设函数项级数 $\\sum_{n=1}^{\\infty}u_n(x)$ 的收敛域为 $D$，对于 $D$ 中的每一个数 $x$，$\\sum_{n=1}^{\\infty}u_n(x)$ 是收敛的常数项级数，有一确定的级数和 $S$ 与 $x$ 相对应；在整个收敛域上，和是关于 $x$ 的函数，记作 $S(x)$，称为和函数，和函数的定义域就是收敛域。",
            "设部分和 $S_n(x)=u_1(x)+u_2(x)+\\cdots+u_n(x)$，对收敛域中的任意 $x$ 都有 $\\lim_{n\\to\\infty}S_n(x)=S(x)$；余项 $r_n(x)=S(x)-S_n(x)$，且 $\\lim_{n\\to\\infty}r_n(x)=0$。"
          ],
          "formulas": [
            "S(x)=\\sum_{n=1}^{\\infty}u_n(x),\\qquad r_n(x)=S(x)-S_n(x)"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 61–62 页"
        },
        {
          "id": "c2-10-25",
          "sectionId": "dut-10-4",
          "kind": "definition",
          "title": "幂级数",
          "brief": "形如 Σaₙ(x−x₀)ⁿ 的函数项级数；常取 x₀=0 讨论 Σaₙxⁿ。",
          "body": [
            "形如 $\\sum_{n=0}^{\\infty}a_n(x-x_0)^n=a_0+a_1(x-x_0)+a_2(x-x_0)^2+\\cdots+a_n(x-x_0)^n+\\cdots$ 的函数项级数称为关于 $x-x_0$ 的幂级数，$a_0,a_1,a_2,\\cdots,a_n,\\cdots$ 称为幂级数的系数。",
            "为了易于讨论，通常取 $x_0=0$，即 $\\sum_{n=0}^{\\infty}a_nx^n=a_0+a_1x+a_2x^2+\\cdots+a_nx^n+\\cdots$；推广到 $x_0\\neq0$ 时令 $x=t-x_0$ 即可。"
          ],
          "formulas": [
            "\\sum_{n=0}^{\\infty}a_nx^n=a_0+a_1x+a_2x^2+\\cdots+a_nx^n+\\cdots"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 65 页"
        },
        {
          "id": "c2-10-26",
          "sectionId": "dut-10-4",
          "kind": "theorem",
          "title": "幂级数收敛的三种情形",
          "brief": "由 ρ=lim|a_{n+1}/aₙ| 判断：ρ=0 处处绝对收敛；0<ρ<+∞ 时 |x|<1/ρ 绝对收敛、|x|>1/ρ 发散；ρ=+∞ 仅 x=0 收敛。",
          "body": [
            "若幂级数 $\\sum_{n=0}^{\\infty}a_nx^n$ 满足 $\\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right|=\\rho$，则",
            "(1) $\\rho=0$ 时，对任意一个 $x$，$\\sum_{n=0}^{\\infty}a_nx^n$ 都绝对收敛；",
            "(2) $0<\\rho<+\\infty$ 时，若 $|x|<\\frac{1}{\\rho}$ 则绝对收敛，若 $|x|>\\frac{1}{\\rho}$ 则发散；在 $x=\\pm\\frac{1}{\\rho}$ 两点处级数可能收敛也可能发散，这两点是收敛点与发散点的分界点；",
            "(3) $\\rho=+\\infty$ 时，$\\sum_{n=0}^{\\infty}a_nx^n$ 在 $x\\neq0$ 时发散。"
          ],
          "formulas": [
            "\\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right|=\\rho"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 66–67 页"
        },
        {
          "id": "c2-10-27",
          "sectionId": "dut-10-4",
          "kind": "definition",
          "title": "收敛半径、收敛区间与收敛域",
          "brief": "R=1/ρ 称为收敛半径；当 $0<R<+\\infty$ 时，端点分别检验。$R=0$ 时仅中心收敛，$R=+\\infty$ 时全实轴收敛。",
          "body": [
            "若幂级数 $\\sum_{n=0}^{\\infty}a_nx^n$ 满足 $\\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right|=\\rho$，令 $R=\\frac{1}{\\rho}$，则称 $R$ 为幂级数的收敛半径。",
            "当 $0<R<+\\infty$ 时，$(-R,R)$ 称为幂级数的收敛区间，而幂级数的收敛域必为区间 $[-R,R]$、$[-R,R)$、$(-R,R]$、$(-R,R)$ 之一。",
            "当 $\\rho=0$ 时，幂级数处处都收敛，规定收敛半径 $R=+\\infty$；当 $\\rho=+\\infty$ 时，幂级数仅在原点收敛，规定收敛半径 $R=0$。",
            "即 $R=\\begin{cases}\\frac{1}{\\rho},&0<\\rho<+\\infty\\\\+\\infty,&\\rho=0\\\\0,&\\rho=+\\infty\\end{cases}$。"
          ],
          "formulas": [
            "R=\\begin{cases}\\frac{1}{\\rho},&0<\\rho<+\\infty\\\\+\\infty,&\\rho=0\\\\0,&\\rho=+\\infty\\end{cases}"
          ],
          "exampleIds": [
            "e2-10-31",
            "e2-10-32"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 68–69 页"
        },
        {
          "id": "c2-10-28",
          "sectionId": "dut-10-4",
          "kind": "theorem",
          "title": "幂级数的四则运算",
          "brief": "在公共收敛区间 (−R,R)（R=min{R₁,R₂}）上，两个幂级数可以逐项相加、相减，也可以按柯西乘法相乘。",
          "body": [
            "设幂级数 $\\sum_{n=0}^{\\infty}a_nx^n$ 与 $\\sum_{n=0}^{\\infty}b_nx^n$ 的收敛区间分别为 $(-R_1,R_1)$ 及 $(-R_2,R_2)$，其和函数分别为 $f(x)$ 与 $g(x)$，记 $R=\\min\\{R_1,R_2\\}$，则在 $(-R,R)$ 上两个幂级数可以作加法、减法及乘法运算。",
            "加减法：$\\sum_{n=0}^{\\infty}a_nx^n\\pm\\sum_{n=0}^{\\infty}b_nx^n=\\sum_{n=0}^{\\infty}(a_n\\pm b_n)x^n=f(x)\\pm g(x)$，$x\\in(-R,R)$。",
            "乘法：按有限多项式乘法的方式逐项相乘，$x^n$ 的系数为 $a_0b_n+a_1b_{n-1}+\\cdots+a_nb_0$。"
          ],
          "formulas": [
            "\\sum_{n=0}^{\\infty}a_nx^n\\pm\\sum_{n=0}^{\\infty}b_nx^n=\\sum_{n=0}^{\\infty}(a_n\\pm b_n)x^n=f(x)\\pm g(x),\\quad x\\in(-R,R)",
            "\\left(\\sum_{n=0}^{\\infty}a_nx^n\\right)\\left(\\sum_{n=0}^{\\infty}b_nx^n\\right)=a_0b_0+(a_0b_1+a_1b_0)x+\\cdots+(a_0b_n+a_1b_{n-1}+\\cdots+a_nb_0)x^n+\\cdots"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 73–74 页"
        },
        {
          "id": "c2-10-29",
          "sectionId": "dut-10-4",
          "kind": "theorem",
          "title": "和函数的连续性",
          "brief": "幂级数的和函数 S(x) 在收敛域 I 上连续。",
          "body": [
            "设幂级数 $\\sum_{n=0}^{\\infty}a_nx^n$ 的收敛域为区间 $I$，则它的和函数 $S(x)$ 在收敛域 $I$ 上是连续的。",
            "例如幂级数 $\\sum_{n=0}^{\\infty}x^n$ 的收敛域为 $|x|<1$，和函数 $S(x)=\\frac{1}{1-x}$，它在收敛域 $(-1,1)$ 上是连续的。"
          ],
          "formulas": [
            "\\frac{1}{1-x}=1+x+x^2+\\cdots+x^n+\\cdots,\\quad x\\in(-1,1)"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 75 页"
        },
        {
          "id": "c2-10-30",
          "sectionId": "dut-10-4",
          "kind": "theorem",
          "title": "逐项求导公式",
          "brief": "收敛半径 R>0 时，和函数在 (−R,R) 内可导，可逐项求导，且求导后的幂级数收敛半径仍为 R。",
          "body": [
            "设幂级数 $\\sum_{n=0}^{\\infty}a_nx^n$ 的收敛半径为 $R$（$R>0$），则其和函数 $S(x)$ 在收敛区间 $(-R,R)$ 内可导，且有逐项求导公式。",
            "逐项求导后所得到的幂级数的收敛半径仍为 $R$。",
            "例如对 $\\frac{1}{1-x}=1+x+x^2+\\cdots+x^n+\\cdots$（$x\\in(-1,1)$）两端逐项求导，得 $\\frac{1}{(1-x)^2}=1+2x+3x^2+\\cdots+nx^{n-1}+\\cdots$，右端级数的收敛半径 $R=1$，在 $x=\\pm1$ 处级数发散，故收敛域为 $(-1,1)$。"
          ],
          "formulas": [
            "S'(x)=\\left(\\sum_{n=0}^{\\infty}a_nx^n\\right)'=\\sum_{n=0}^{\\infty}(a_nx^n)'=\\sum_{n=1}^{\\infty}na_nx^{n-1},\\quad x\\in(-R,R)",
            "\\frac{1}{(1-x)^2}=1+2x+3x^2+\\cdots+nx^{n-1}+\\cdots"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 76 页"
        },
        {
          "id": "c2-10-31",
          "sectionId": "dut-10-4",
          "kind": "theorem",
          "title": "逐项积分公式",
          "brief": "收敛半径 R>0 时，和函数在 (−R,R) 内可积，可在 0 到 x 上逐项积分。",
          "body": [
            "设幂级数 $\\sum_{n=0}^{\\infty}a_nx^n$ 的收敛半径为 $R$（$R>0$），则其和函数 $S(x)$ 在收敛区间 $(-R,R)$ 内可积，且有逐项求积公式。",
            "逐项积分常用于在系数的分母中引入 $n$，逐项求导则能消去它。例如对 $\\sum_{n=1}^{\\infty}x^n/n$ 求导可得到几何级数。"
          ],
          "formulas": [
            "\\int_0^xS(x)\\,\\mathrm{d}x=\\int_0^x\\left(\\sum_{n=0}^{\\infty}a_nx^n\\right)\\mathrm{d}x=\\sum_{n=0}^{\\infty}\\int_0^xa_nx^n\\,\\mathrm{d}x=\\sum_{n=0}^{\\infty}\\frac{a_n}{n+1}x^{n+1},\\quad x\\in(-R,R)"
          ],
          "exampleIds": [
            "e2-10-33",
            "e2-10-34",
            "e2-10-35",
            "e2-10-36"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 77 页"
        }
      ],
      "examples": [
        {
          "id": "e2-10-30",
          "sectionId": "dut-10-4",
          "label": "例 1",
          "problem": "求级数 $\\sum_{n=1}^{\\infty}\\frac{(-1)^n}{n}\\left(\\frac{1}{1+x}\\right)^n$ 的收敛域。",
          "solution": [
            "由比值判别法可知，$\\frac{|u_{n+1}(x)|}{|u_n(x)|}=\\frac{n}{n+1}\\cdot\\frac{1}{|1+x|}$，$n\\to\\infty$ 时趋于 $\\frac{1}{|1+x|}$。",
            "(1) 当 $\\frac{1}{|1+x|}<1$ 时，即 $|1+x|>1$，也就是 $x>0$ 或 $x<-2$ 时，原级数绝对收敛；",
            "(2) 当 $\\frac{1}{|1+x|}>1$ 时，即 $|1+x|<1$，也就是 $-2<x<0$ 时，原级数发散；",
            "(3) 当 $|1+x|=1$ 时，$x=0$ 或 $x=-2$：当 $x=0$ 时，级数 $\\sum_{n=1}^{\\infty}\\frac{(-1)^n}{n}$ 收敛；当 $x=-2$ 时，级数 $\\sum_{n=1}^{\\infty}\\frac{1}{n}$ 发散。",
            "故级数的收敛域为 $(-\\infty,-2)\\cup[0,+\\infty)$。"
          ],
          "answer": "$(-\\infty,-2)\\cup[0,+\\infty)$。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 63 页"
        },
        {
          "id": "e2-10-31",
          "sectionId": "dut-10-4",
          "label": "例 2",
          "problem": "求幂级数 $\\sum_{n=1}^{\\infty}\\frac{3^n}{\\sqrt{n}}x^n$ 的收敛域。",
          "solution": [
            "$\\rho=\\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right|=\\lim_{n\\to\\infty}\\frac{\\frac{3^{n+1}}{\\sqrt{n+1}}}{\\frac{3^n}{\\sqrt{n}}}=3$，所以 $R=\\frac{1}{3}$。",
            "当 $x=-\\frac{1}{3}$ 时，$\\sum_{n=1}^{\\infty}\\frac{(-1)^n}{\\sqrt{n}}$ 为交错级数，满足莱布尼茨定理要求，故该级数收敛。",
            "当 $x=\\frac{1}{3}$ 时，$\\sum_{n=1}^{\\infty}\\frac{1}{\\sqrt{n}}$ 为 $p$ 级数（$p=\\frac{1}{2}<1$），故级数发散。",
            "因此该级数收敛域为 $\\left[-\\frac{1}{3},\\frac{1}{3}\\right)$。"
          ],
          "answer": "$\\left[-\\frac{1}{3},\\frac{1}{3}\\right)$。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 70 页"
        },
        {
          "id": "e2-10-32",
          "sectionId": "dut-10-4",
          "label": "例 3",
          "problem": "求幂级数 $\\sum_{n=1}^{\\infty}(-1)^{n}2^{n}x^{2n-1}$ 的收敛域。",
          "solution": [
            "该级数为缺项级数，$\\lim_{n\\to\\infty}\\left|\\frac{u_{n+1}(x)}{u_n(x)}\\right|=\\lim_{n\\to\\infty}\\left|\\frac{(-1)^{n}2^{n+1}x^{2n+1}}{(-1)^{n-1}2^{n}x^{2n-1}}\\right|=2|x|^2$。",
            "当 $2|x|^2<1$ 时，即 $|x|<\\frac{1}{\\sqrt{2}}$，级数收敛。",
            "当 $|x|\\geqslant\\frac{1}{\\sqrt{2}}$ 时，$|u_n(x)|=2^{n}|x|^{2n-1}\\geqslant2^{n}\\left(\\frac{1}{\\sqrt{2}}\\right)^{2n-1}=\\sqrt{2}$。",
            "因为 $\\lim_{n\\to\\infty}|u_n(x)|\\neq0$，所以 $\\lim_{n\\to\\infty}u_n(x)\\neq0$，因此该级数收敛域为 $\\left(-\\frac{1}{\\sqrt{2}},\\frac{1}{\\sqrt{2}}\\right)$。"
          ],
          "answer": "$\\left(-\\frac{1}{\\sqrt{2}},\\frac{1}{\\sqrt{2}}\\right)$。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 71 页"
        },
        {
          "id": "e2-10-33",
          "sectionId": "dut-10-4",
          "label": "例 4",
          "problem": "求下列幂级数的收敛域及和函数：(1) $\\sum_{n=1}^{\\infty}\\frac{x^n}{n}$；(2) $\\sum_{n=1}^{\\infty}nx^n$；(3) $\\sum_{n=1}^{\\infty}(-1)^{n-1}\\frac{x^n}{n}$。",
          "solution": [
            "(1) $\\rho=\\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right|=\\lim_{n\\to\\infty}\\frac{n}{n+1}=1$，$R=1$，易知在 $x=-1$ 处级数收敛，在 $x=1$ 处级数发散，故级数的收敛域为 $[-1,1)$。",
            "$S(x)=\\int_0^x\\sum_{n=1}^{\\infty}x^{n-1}\\,\\mathrm{d}x=\\int_0^x\\frac{1}{1-x}\\,\\mathrm{d}x=-\\ln(1-x)$，$x\\in[-1,1)$。",
            "(2) $\\rho=1$，$R=1$，$S(x)=\\sum_{n=1}^{\\infty}nx^n=x\\sum_{n=1}^{\\infty}nx^{n-1}=x\\left(\\frac{x}{1-x}\\right)'=\\frac{x}{(1-x)^2}$，$x\\in(-1,1)$。",
            "(3) 题设级数的收敛域为 $(-1,1]$，设其和函数为 $S(x)$，即 $S(x)=x-\\frac{x^2}{2}+\\frac{x^3}{3}-\\frac{x^4}{4}+\\cdots+(-1)^{n-1}\\frac{x^n}{n}+\\cdots$，显然 $S(0)=0$，且",
            "$S'(x)=1-x+x^2+\\cdots+(-1)^{n-1}x^{n-1}+\\cdots=\\frac{1}{1+x}$（$-1<x<1$），由积分公式 $\\int_0^xS'(x)\\,\\mathrm{d}x=S(x)-S(0)$，得",
            "$S(x)=S(0)+\\int_0^xS'(x)\\,\\mathrm{d}x=\\int_0^x\\frac{1}{1+x}\\,\\mathrm{d}x=\\ln(1+x)$，因题设级数在 $x=1$ 时收敛，所以 $\\sum_{n=1}^{\\infty}(-1)^{n-1}\\frac{x^n}{n}=\\ln(1+x)$。"
          ],
          "answer": "(1) 收敛域 $[-1,1)$，$S(x)=-\\ln(1-x)$；(2) 收敛域 $(-1,1)$，$S(x)=\\frac{x}{(1-x)^2}$；(3) 收敛域 $(-1,1]$，$S(x)=\\ln(1+x)$。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 78–79 页"
        },
        {
          "id": "e2-10-34",
          "sectionId": "dut-10-4",
          "label": "例（提升训练营）1",
          "problem": "求幂级数 $\\sum_{n=1}^{\\infty}\\left(\\frac{a^n}{n}+\\frac{b^n}{n^2}\\right)x^n$（$a>0$，$b>0$）的收敛半径与收敛域。",
          "solution": [
            "$\\sum_{n=1}^{\\infty}\\frac{a^n}{n}x^n$ 的收敛半径 $R_1=\\frac{1}{a}$，收敛域为 $\\left[-\\frac{1}{a},\\frac{1}{a}\\right)$；",
            "$\\sum_{n=1}^{\\infty}\\frac{b^n}{n^2}x^n$ 的收敛半径 $R_2=\\frac{1}{b}$，收敛域为 $\\left[-\\frac{1}{b},\\frac{1}{b}\\right]$。",
            "当 $a<b$ 时，原级数的收敛半径 $R=\\frac{1}{b}$，收敛域为 $\\left[-\\frac{1}{b},\\frac{1}{b}\\right]$；",
            "当 $a\\geqslant b$ 时，原级数的收敛半径 $R=\\frac{1}{a}$，收敛域为 $\\left[-\\frac{1}{a},\\frac{1}{a}\\right)$。"
          ],
          "answer": "$a<b$ 时 $R=\\frac{1}{b}$，收敛域 $\\left[-\\frac{1}{b},\\frac{1}{b}\\right]$；$a\\geqslant b$ 时 $R=\\frac{1}{a}$，收敛域 $\\left[-\\frac{1}{a},\\frac{1}{a}\\right)$。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 80 页"
        },
        {
          "id": "e2-10-35",
          "sectionId": "dut-10-4",
          "label": "例（提升训练营）2",
          "problem": "求幂级数 $\\sum_{n=0}^{\\infty}\\frac{x^n}{n!}$ 的收敛域及和函数。",
          "solution": [
            "$\\rho=\\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right|=\\lim_{n\\to\\infty}\\frac{\\frac{1}{(n+1)!}}{\\frac{1}{n!}}=\\lim_{n\\to\\infty}\\frac{1}{n+1}=0$，故收敛域为 $(-\\infty,+\\infty)$。",
            "设 $S(x)=\\sum_{n=0}^{\\infty}\\frac{x^n}{n!}$，$x\\in(-\\infty,+\\infty)$，逐项求导得 $S'(x)=\\left(\\sum_{n=0}^{\\infty}\\frac{x^n}{n!}\\right)'=\\sum_{n=0}^{\\infty}\\left(\\frac{x^n}{n!}\\right)'=\\sum_{n=1}^{\\infty}\\frac{x^{n-1}}{(n-1)!}=\\sum_{n=0}^{\\infty}\\frac{x^n}{n!}=S(x)$。",
            "即 $S'(x)=S(x)$，$\\int\\frac{S'(x)}{S(x)}\\,\\mathrm{d}x=\\int\\mathrm{d}x$，$\\ln S(x)=x+C$，由 $S(0)=1$，得 $S(x)=e^x$。"
          ],
          "answer": "$\\sum_{n=0}^{\\infty}\\frac{x^n}{n!}=e^x$，$x\\in(-\\infty,+\\infty)$。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 81 页"
        },
        {
          "id": "e2-10-36",
          "sectionId": "dut-10-4",
          "label": "例（提升训练营）3",
          "problem": "求数值级数 $\\sum_{n=2}^{\\infty}\\frac{1}{(n^2-1)2^n}$ 的和。",
          "solution": [
            "令 $S(x)=\\sum_{n=2}^{\\infty}\\frac{x^n}{n^2-1}$，则 $S(x)=\\frac{1}{2}\\sum_{n=2}^{\\infty}\\left(\\frac{1}{n-1}-\\frac{1}{n+1}\\right)x^n=\\frac{1}{2}\\sum_{n=2}^{\\infty}\\frac{x^n}{n-1}-\\frac{1}{2}\\sum_{n=2}^{\\infty}\\frac{x^n}{n+1}$。",
            "设 $g(x)=\\sum_{n=1}^{\\infty}\\frac{x^n}{n}$，则 $g'(x)=\\sum_{n=1}^{\\infty}x^{n-1}=\\frac{1}{1-x}$，$g(x)=\\int_0^x\\frac{1}{1-t}\\,\\mathrm{d}t=-\\ln(1-x)$。",
            "故 $S(x)=\\frac{2+x}{4}+\\frac{1-x^2}{2x}\\ln(1-x)$（$x\\neq0$），因此 $\\sum_{n=2}^{\\infty}\\frac{1}{(n^2-1)2^n}=S\\left(\\frac{1}{2}\\right)=\\frac{5}{8}-\\frac{3}{4}\\ln2$。"
          ],
          "answer": "$\\frac{5}{8}-\\frac{3}{4}\\ln2$。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 82 页"
        }
      ]
    },
    {
      "id": "dut-10-5",
      "chapterId": "dut-ch10",
      "number": "10.5",
      "title": "麦克劳林级数",
      "intro": "理解函数在 x=0 处展开成幂级数的含义，掌握系数由各阶导数在原点的值唯一确定的事实，会写出函数的麦克劳林级数，并会用初等函数展开定理求 e^x、sin x、cos x 的麦克劳林展开式。",
      "sources": [
        "高等数学（下）课件-第10章.pptx"
      ],
      "cards": [
        {
          "id": "c2-10-32",
          "sectionId": "dut-10-5",
          "kind": "definition",
          "title": "函数展开成幂级数",
          "brief": "若 f(x)=Σaₙxⁿ 在 (−r,r) 内成立，则称 f(x) 在 x=0 处能展开成幂级数，该级数称为 f(x) 在 x=0 处的幂级数展开式。",
          "body": [
            "设幂级数 $\\sum_{n=0}^{\\infty}a_nx^n$ 的收敛半径为 $R$，和函数为 $S(x)$。$n$ 次多项式 $P_n(x)=a_0+a_1x+a_2x^2+\\cdots+a_nx^n$ 是该级数的前 $n+1$ 项部分和，由级数收敛的概念可知 $\\lim_{n\\to\\infty}P_n(x)=S(x)$（$x\\in(-R,R)$），当 $|x|<R$ 时 $S(x)\\approx P_n(x)$，即函数可以用多项式近似表示。",
            "如果幂级数 $\\sum_{n=0}^{\\infty}a_nx^n$ 的和函数为 $f(x)$，即 $f(x)=\\sum_{n=0}^{\\infty}a_nx^n$，$x\\in(-r,r)$，那么称 $f(x)$ 在 $x=0$ 处能展开成幂级数，且 $\\sum_{n=0}^{\\infty}a_nx^n$ 称为函数 $f(x)$ 在点 $x=0$ 处的幂级数展开式。"
          ],
          "formulas": [
            "f(x)=\\sum_{n=0}^{\\infty}a_nx^n,\\quad x\\in(-r,r)",
            "\\lim_{n\\to\\infty}P_n(x)=S(x)"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 85–86 页"
        },
        {
          "id": "c2-10-33",
          "sectionId": "dut-10-5",
          "kind": "formula",
          "title": "幂级数系数的唯一确定",
          "brief": "由逐项可导性，f 在原点邻域内任意阶可导，且 aₖ = f⁽ᵏ⁾(0)/k!。",
          "body": [
            "根据幂级数的逐项可导性，函数 $f(x)$ 在 $(-r,r)$ 内任意阶可导，对于正整数 $k$，有 $f^{(k)}(x)=\\sum_{n=k}^{\\infty}n(n-1)\\cdots(n-k+1)a_nx^{n-k}$。",
            "令 $x=0$，得 $f(0)=a_0$，$f'(0)=a_1$，$\\cdots$，$f^{(k)}(0)=k!a_k$，即 $a_k=\\frac{1}{k!}f^{(k)}(0)$（$k=0,1,2,\\cdots$）。",
            "如果 $f(x)$ 在 $x=0$ 处能展开成幂级数，那么 $f(x)$ 在 $x=0$ 的邻域内必有任意阶的导数，且幂级数的系数 $\\{a_n\\}$ 由和函数 $f(x)$ 唯一确定。"
          ],
          "formulas": [
            "f^{(k)}(x)=\\sum_{n=k}^{\\infty}n(n-1)\\cdots(n-k+1)a_nx^{n-k}",
            "a_k=\\frac{1}{k!}f^{(k)}(0),\\quad k=0,1,2,\\cdots"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 87 页"
        },
        {
          "id": "c2-10-34",
          "sectionId": "dut-10-5",
          "kind": "definition",
          "title": "麦克劳林级数",
          "brief": "系数为 aₙ=f⁽ⁿ⁾(0)/n! 的幂级数 Σ f⁽ⁿ⁾(0)/n!·xⁿ 称为 f(x) 的麦克劳林级数。",
          "body": [
            "如果 $f(x)$ 在 $x=0$ 的邻域内有任意阶导数，那么可以给出 $f(x)$ 的麦克劳林级数。",
            "麦克劳林级数的和函数与 $f(x)$ 之间是否相等，需要满足一定的条件（见初等函数展开定理）。"
          ],
          "formulas": [
            "\\sum_{n=0}^{\\infty}\\frac{1}{n!}f^{(n)}(0)x^n=f(0)+f'(0)x+\\frac{1}{2!}f''(0)x^2+\\cdots+\\frac{1}{n!}f^{(n)}(0)x^n+\\cdots"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 88 页"
        },
        {
          "id": "c2-10-35",
          "sectionId": "dut-10-5",
          "kind": "theorem",
          "title": "麦克劳林展开的成立条件",
          "brief": "泰勒余项趋于零时，函数等于其麦克劳林级数。若级数在端点收敛，且函数从收敛区间内连续到该端点，等式也延伸到端点。",
          "body": [
            "设 $f$ 在原点附近任意阶可导。对每个考察点 $x$，若 $f$ 的 $n$ 阶泰勒余项 $R_n(x)$ 趋于零，则麦克劳林级数在该点的和等于 $f(x)$。",
            "当 $x=\\pm r$ 时，若 $\\sum_{n=0}^{\\infty}\\frac{1}{n!}f^{(n)}(0)x^n$ 收敛，且 $f$ 从收敛区间内部连续到该端点，则由阿贝尔定理知展开式在该端点也成立。",
            "求出 $f^{(n)}(0)$ 并写出级数。求收敛半径，验证余项趋于零或用已知展开推导，最后分别检验两个端点。"
          ],
          "formulas": [
            "f(x)=\\sum_{n=0}^{\\infty}\\frac{1}{n!}f^{(n)}(0)x^n,\\quad x\\in(-r,r)"
          ],
          "exampleIds": [
            "e2-10-37",
            "e2-10-38",
            "e2-10-39"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 89 页"
        },
        {
          "id": "c2-10-36",
          "sectionId": "dut-10-5",
          "kind": "method",
          "title": "直接展开法",
          "brief": "在确认展开成立的条件后，直接按公式 aₙ=f⁽ⁿ⁾(0)/n! 计算系数求 f(x) 的幂级数展开式，称为直接展开法。",
          "body": [
            "在确认展开成立的条件后，直接根据公式 $a_n=\\frac{1}{n!}f^{(n)}(0)$ 计算幂级数的系数，求初等函数 $f(x)$ 的幂级数展开式的方法，称为直接展开法。",
            "步骤：求 $f^{(n)}(x)$ 及 $f^{(n)}(0)$，写出 $\\sum_{n=0}^{\\infty}\\frac{f^{(n)}(0)}{n!}x^n$，再确定收敛半径与展开式成立的范围。"
          ],
          "formulas": [
            "a_n=\\frac{1}{n!}f^{(n)}(0)"
          ],
          "exampleIds": [
            "e2-10-40"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 94 页"
        },
        {
          "id": "c2-10-37",
          "sectionId": "dut-10-5",
          "kind": "method",
          "title": "间接展开法",
          "brief": "利用已知展开式，通过幂级数的四则运算、逐项求导、逐项积分及变量替换，把所给函数展开成幂级数。",
          "body": [
            "利用一些已知的函数展开式，通过幂级数的运算（如四则运算、逐项求导、逐项可积）及变量替换的方法，将所给函数展成幂级数的方法称为间接展开法。",
            "常用已知展开式：$\\frac{1}{1-x}=\\sum_{n=0}^{\\infty}x^n$（$|x|<1$）、$\\frac{1}{1+x}=\\sum_{n=0}^{\\infty}(-1)^nx^n$（$|x|<1$）、$\\ln(1+x)=\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}}{n}x^n$（$-1<x\\leqslant1$）、$e^x$、$\\sin x$、$\\cos x$ 的展开式（$x\\in\\mathbb{R}$）。作变量替换后展开式的成立范围由 $|\\varphi(x)|<R$ 确定。"
          ],
          "formulas": [
            "\\frac{1}{1+x}=\\sum_{n=0}^{\\infty}(-1)^nx^n,\\quad x\\in(-1,1)",
            "\\frac{1}{1-x}=\\sum_{n=0}^{\\infty}x^n,\\quad x\\in(-1,1)",
            "\\ln(1+x)=\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}}{n}x^n,\\quad x\\in(-1,1]"
          ],
          "exampleIds": [
            "e2-10-41",
            "e2-10-42",
            "e2-10-43"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 94 页"
        }
      ],
      "examples": [
        {
          "id": "e2-10-37",
          "sectionId": "dut-10-5",
          "label": "例 1",
          "problem": "求函数 $f(x)=e^x$ 的麦克劳林展开式。",
          "solution": [
            "$f^{(n)}(x)=e^x$，$f^{(n)}(0)=1$。形式上的麦克劳林级数为 $1+x+\\frac{1}{2!}x^2+\\cdots+\\frac{1}{n!}x^n+\\cdots$。",
            "再求级数的收敛半径，由 $\\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right|=\\lim_{n\\to\\infty}\\frac{1}{n+1}=0$，得 $R=+\\infty$。",
            "固定任意实数 $x$，拉格朗日余项满足 $|R_n(x)|\\le e^{|x|}|x|^{n+1}/(n+1)!\\to0$，故级数在全实轴等于 $e^x$。"
          ],
          "answer": "$e^x=\\sum_{n=0}^{\\infty}\\frac{x^n}{n!}=1+x+\\frac{1}{2!}x^2+\\cdots+\\frac{1}{n!}x^n+\\cdots$，$x\\in(-\\infty,+\\infty)$。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 90 页"
        },
        {
          "id": "e2-10-38",
          "sectionId": "dut-10-5",
          "label": "例 2",
          "problem": "把函数 $f(x)=\\sin x$ 展开成 $x$ 的幂级数。",
          "solution": [
            "这也是求初等函数的麦克劳林展开式。因为 $f'(x)=\\cos x=\\sin\\left(x+\\frac{\\pi}{2}\\right)$，故 $f^{(n)}(x)=\\sin\\left(x+\\frac{n\\pi}{2}\\right)$（$n=0,1,2,\\cdots$），$f^{(n)}(0)=\\sin\\frac{n\\pi}{2}$。",
            "$f^{(n)}(0)$ 顺序循环地取 $0,1,0,-1,\\cdots$（$n=0,1,2,\\cdots$），于是 $f(x)$ 的麦克劳林级数为 $\\sin x=x-\\frac{1}{3!}x^3+\\frac{1}{5!}x^5-\\cdots+(-1)^n\\frac{x^{2n+1}}{(2n+1)!}+\\cdots$。",
            "由于各阶导数的绝对值都不超过 $1$，拉格朗日余项满足 $|R_n(x)|\\le |x|^{n+1}/(n+1)!\\to0$。因此级数在全实轴等于 $\\sin x$。"
          ],
          "answer": "$\\sin x=\\sum_{n=0}^{\\infty}(-1)^n\\frac{x^{2n+1}}{(2n+1)!}=x-\\frac{x^3}{3!}+\\frac{x^5}{5!}-\\cdots$，$x\\in(-\\infty,+\\infty)$。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 91 页"
        },
        {
          "id": "e2-10-39",
          "sectionId": "dut-10-5",
          "label": "例 3",
          "problem": "把函数 $f(x)=\\cos x$ 展开成 $x$ 的幂级数。",
          "solution": [
            "利用幂级数的运算性质，由 $\\sin x=x-\\frac{x^3}{3!}+\\frac{x^5}{5!}-\\cdots+(-1)^n\\frac{x^{2n+1}}{(2n+1)!}+\\cdots$（$x\\in(-\\infty,+\\infty)$）逐项求导，得 $\\cos x$ 的幂级数展开式。",
            "$\\cos x=1-\\frac{x^2}{2!}+\\frac{x^4}{4!}-\\cdots+(-1)^n\\frac{x^{2n}}{(2n)!}+\\cdots$，$x\\in(-\\infty,+\\infty)$。"
          ],
          "answer": "$\\cos x=\\sum_{n=0}^{\\infty}(-1)^n\\frac{x^{2n}}{(2n)!}$，$x\\in(-\\infty,+\\infty)$。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 92 页"
        },
        {
          "id": "e2-10-40",
          "sectionId": "dut-10-5",
          "label": "例 4",
          "problem": "求函数 $f(x)=\\frac{1}{1+x}$、$f(x)=\\frac{1}{1-x}$ 以及 $f(x)=\\ln(1+x)$ 在 $x=0$ 的幂级数展开。",
          "solution": [
            "对 $f(x)=\\frac{1}{1+x}$：$f'(x)=(-1)(1+x)^{-2}$，$f''(x)=(-1)(-2)(1+x)^{-3}$，$\\cdots$，$f^{(n)}(x)=(-1)(-2)(-3)\\cdots(-n)(1+x)^{-n-1}$。",
            "于是 $f(0)=1$，$f'(0)=-1$，$f''(0)=(-1)(-2)$，$f^{(n)}(0)=(-1)(-2)(-3)\\cdots(-n)=(-1)^nn!$，因为 $f(x)=\\frac{1}{1+x}$ 是初等函数，所以 $\\frac{1}{1+x}=1-x+x^2-\\cdots+(-1)^nx^n+\\cdots$，$x\\in(-1,1)$。",
            "在上式中将 $x$ 换成 $-x$，得到 $\\frac{1}{1-x}=1+x+x^2+\\cdots+x^n+\\cdots$，$x\\in(-1,1)$。",
            "再将其两边同时从 $0$ 到 $x$ 积分，可得 $\\ln(1+x)=\\sum_{n=0}^{\\infty}\\frac{(-1)^n}{n+1}x^{n+1}=\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}}{n}x^n$，$x\\in(-1,1]$。"
          ],
          "answer": "$\\frac{1}{1+x}=\\sum_{n=0}^{\\infty}(-1)^nx^n$（$x\\in(-1,1)$）；$\\frac{1}{1-x}=\\sum_{n=0}^{\\infty}x^n$（$x\\in(-1,1)$）；$\\ln(1+x)=\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}}{n}x^n$（$x\\in(-1,1]$）。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 95–96 页"
        },
        {
          "id": "e2-10-41",
          "sectionId": "dut-10-5",
          "label": "例 5",
          "problem": "把函数 $f(x)=\\frac{1}{5x-2x^2+3}$ 展开成 $x$ 的幂级数。",
          "solution": [
            "$f(x)=\\frac{1}{5x-2x^2+3}=\\frac{1}{(3-x)(1+2x)}=\\frac{1}{7}\\left(\\frac{1}{3-x}+\\frac{2}{1+2x}\\right)$。",
            "因为 $\\frac{1}{3-x}=\\frac{1}{3}\\sum_{n=0}^{\\infty}\\left(\\frac{x}{3}\\right)^n$，$x\\in(-3,3)$；$\\frac{2}{1+2x}=2\\sum_{n=0}^{\\infty}(-2x)^n$，$x\\in\\left(-\\frac{1}{2},\\frac{1}{2}\\right)$。",
            "所以 $f(x)=\\frac{1}{7}\\left[\\frac{1}{3}\\sum_{n=0}^{\\infty}\\left(\\frac{x}{3}\\right)^n+2\\sum_{n=0}^{\\infty}(-2x)^n\\right]=\\frac{1}{7}\\sum_{n=0}^{\\infty}\\left[\\frac{1}{3^{n+1}}-(-2)^{n+1}\\right]x^n$，$x\\in\\left(-\\frac{1}{2},\\frac{1}{2}\\right)$。"
          ],
          "answer": "$f(x)=\\frac{1}{7}\\sum_{n=0}^{\\infty}\\left[\\frac{1}{3^{n+1}}-(-2)^{n+1}\\right]x^n$，$x\\in\\left(-\\frac{1}{2},\\frac{1}{2}\\right)$。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 97 页"
        },
        {
          "id": "e2-10-42",
          "sectionId": "dut-10-5",
          "label": "例 6",
          "problem": "把函数 $f(x)=\\ln(4-3x-x^2)$ 展开成 $x$ 的幂级数。",
          "solution": [
            "$f(x)=\\ln(4-3x-x^2)=\\ln[(1-x)(4+x)]=\\ln(1-x)+\\ln(4+x)$。",
            "因为 $\\ln(1-x)=\\ln[1+(-x)]=-\\sum_{n=1}^{\\infty}\\frac{x^n}{n}=-x-\\frac{x^2}{2}-\\frac{x^3}{3}-\\cdots-\\frac{x^n}{n}+\\cdots$，$x\\in[-1,1)$；",
            "$\\ln(4+x)=\\ln4+\\ln\\left(1+\\frac{x}{4}\\right)=\\ln4+\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}}{n}\\left(\\frac{x}{4}\\right)^n=\\ln4+\\frac{x}{4}-\\frac{1}{2}\\left(\\frac{x}{4}\\right)^2+\\frac{1}{3}\\left(\\frac{x}{4}\\right)^3-\\cdots+\\frac{(-1)^{n-1}}{n}\\left(\\frac{x}{4}\\right)^n+\\cdots$，$x\\in(-4,4]$。",
            "所以 $\\ln(4-3x-x^2)=\\left(-x-\\frac{x^2}{2}-\\frac{x^3}{3}-\\cdots-\\frac{x^n}{n}+\\cdots\\right)+\\left[\\ln4+\\frac{x}{4}-\\frac{1}{2}\\left(\\frac{x}{4}\\right)^2+\\frac{1}{3}\\left(\\frac{x}{4}\\right)^3-\\cdots+\\frac{(-1)^{n-1}}{n}\\left(\\frac{x}{4}\\right)^n+\\cdots\\right]$",
            "$=\\ln4-\\frac{3}{4}x-\\frac{17}{32}x^2-\\frac{63}{192}x^3-\\cdots-\\left[\\frac{x^n}{n}-\\frac{(-1)^{n-1}}{n}\\left(\\frac{x}{4}\\right)^n\\right]-\\cdots$，$x\\in[-1,1)$。"
          ],
          "editorNote": "课件原页将 $\\ln(1-x)$ 写成 $\\ln[1+(-x)]=\\sum_{n=1}^{\\infty}\\frac{(-x)^n}{n}$，与紧随其后的展开式 $-x-\\frac{x^2}{2}-\\cdots$ 符号相悖；正确为 $\\ln(1-x)=-\\sum_{n=1}^{\\infty}\\frac{x^n}{n}$（$-1\\leqslant x<1$），此处按正确式书写。",
          "answer": "$\\ln(4-3x-x^2)=\\ln4+\\sum_{n=1}^{\\infty}\\left[-\\frac{1}{n}+\\frac{(-1)^{n-1}}{n4^n}\\right]x^n=\\ln4-\\frac{3}{4}x-\\frac{17}{32}x^2-\\frac{63}{192}x^3-\\cdots$，$x\\in[-1,1)$。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 98 页"
        },
        {
          "id": "e2-10-43",
          "sectionId": "dut-10-5",
          "label": "例（提升训练营）",
          "problem": "把函数 $f(x)=\\frac{1}{x^2}$ 在 $x=1$ 展开成幂级数。",
          "solution": [
            "当 $|x-1|<1$ 时，$\\frac{1}{x}=\\frac{1}{1+(x-1)}=\\sum_{n=0}^{\\infty}(-1)^n(x-1)^n$。",
            "对等式两边同时求导，根据幂级数的逐项可导性可知 $-\\frac{1}{x^2}=\\sum_{n=1}^{\\infty}(-1)^nn(x-1)^{n-1}$。",
            "于是得到 $\\frac{1}{x^2}=\\sum_{n=0}^{\\infty}(-1)^n(n+1)(x-1)^n$，$x\\in(0,2)$。"
          ],
          "answer": "$\\frac{1}{x^2}=\\sum_{n=0}^{\\infty}(-1)^n(n+1)(x-1)^n$，$x\\in(0,2)$。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 99 页"
        }
      ]
    },
    {
      "id": "dut-10-6",
      "chapterId": "dut-ch10",
      "number": "10.6",
      "title": "三角级数",
      "intro": "从简谐运动的叠加引出三角级数，了解把复杂周期运动表示为无穷多个简谐振动之和的思想，掌握三角级数及其系数的概念，以及周期为 2l 与 2π 两种形式的三角级数。",
      "sources": [
        "高等数学（下）课件-第10章.pptx"
      ],
      "cards": [
        {
          "id": "c2-10-38",
          "sectionId": "dut-10-6",
          "kind": "definition",
          "title": "简谐运动的叠加",
          "brief": "复杂周期运动可看成许多简谐振动 Aₙsin(nωt+φₙ) 的叠加 f(t)=A₀+ΣAₙsin(nωt+φₙ)。",
          "body": [
            "18 世纪初，英国数学家泰勒把函数写成幂级数的形式；19 世纪初，法国数学家傅里叶在研究热传导问题时，找到了在有限区间上用三角级数表示一般函数 $f(x)$ 的方法。",
            "用正弦函数 $y=A\\sin(\\omega t+\\varphi)$ 描述简谐运动，其中 $y$ 为动点的位置，$A$ 为振幅，$\\omega$ 为角频率，$t$ 为时间，$\\varphi$ 为初相，周期为 $T=\\frac{2\\pi}{\\omega}$。",
            "对于一个较复杂的周期运动，能够看成是许多简谐振动的叠加，其中 $A_0$、$A_n$、$\\varphi_n$（$n=1,2,3,\\cdots$）均为常数。"
          ],
          "formulas": [
            "y=A\\sin(\\omega t+\\varphi),\\quad T=\\frac{2\\pi}{\\omega}",
            "f(t)=A_0+\\sum_{n=1}^{\\infty}A_n\\sin(n\\omega t+\\varphi_n)"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 101–103 页"
        },
        {
          "id": "c2-10-39",
          "sectionId": "dut-10-6",
          "kind": "definition",
          "title": "三角级数",
          "brief": "a₀/2+Σ(aₙcos(nπt/l)+bₙsin(nπt/l)) 称为三角级数，周期为 2l；令 πt/l=x 得以 2π 为周期的三角级数。",
          "body": [
            "将 $A_n\\sin(n\\omega t+\\varphi_n)$ 按三角公式变形：$A_n\\sin(n\\omega t+\\varphi_n)=A_n\\sin\\varphi_n\\cos n\\omega t+A_n\\cos\\varphi_n\\sin n\\omega t$。",
            "令 $\\frac{a_0}{2}=A_0$，$a_n=A_n\\sin\\varphi_n$，$b_n=A_n\\cos\\varphi_n$，$\\omega=\\frac{\\pi}{l}$，得三角级数 $\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}\\left(a_n\\cos\\frac{n\\pi t}{l}+b_n\\sin\\frac{n\\pi t}{l}\\right)$，其中 $a_0$、$a_n$、$b_n$（$n=1,2,3,\\cdots$）称为三角级数的系数，它的周期为 $2l$。",
            "令 $\\frac{\\pi t}{l}=x$，得以 $2\\pi$ 为周期的三角级数 $\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}(a_n\\cos nx+b_n\\sin nx)$。"
          ],
          "formulas": [
            "A_n\\sin(n\\omega t+\\varphi_n)=A_n\\sin\\varphi_n\\cos n\\omega t+A_n\\cos\\varphi_n\\sin n\\omega t",
            "\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}\\left(a_n\\cos\\frac{n\\pi t}{l}+b_n\\sin\\frac{n\\pi t}{l}\\right)",
            "\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}(a_n\\cos nx+b_n\\sin nx)"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 103–104 页"
        },
        {
          "id": "c2-10-40",
          "sectionId": "dut-10-6",
          "kind": "definition",
          "title": "三角函数系的正交性",
          "brief": "三角函数系 1,cos x,sin x,…,cos nx,sin nx,… 中任意两个不同函数的乘积在 [−π,π] 上的积分为零。",
          "body": [
            "三角函数系 $1,\\cos x,\\sin x,\\cos2x,\\sin2x,\\cdots,\\cos nx,\\sin nx,\\cdots$ 中任何不同的两个函数的乘积在区间 $[-\\pi,\\pi]$ 上的积分为零，故该三角函数系在 $[-\\pi,\\pi]$ 上正交。令 $m,n\\in\\mathbb{N}^+$，则",
            "$\\int_{-\\pi}^{\\pi}1\\cdot\\cos nx\\,\\mathrm{d}x=\\left[\\frac{1}{n}\\sin nx\\right]_{-\\pi}^{\\pi}=0$，$\\int_{-\\pi}^{\\pi}1\\cdot\\sin nx\\,\\mathrm{d}x=\\left[-\\frac{1}{n}\\cos nx\\right]_{-\\pi}^{\\pi}=0$，$\\int_{-\\pi}^{\\pi}\\cos mx\\sin nx\\,\\mathrm{d}x=\\frac{1}{2}\\int_{-\\pi}^{\\pi}[\\sin(m+n)x-\\sin(m-n)x]\\,\\mathrm{d}x=0$。",
            "当 $m\\neq n$ 时，$\\int_{-\\pi}^{\\pi}\\cos mx\\cos nx\\,\\mathrm{d}x=\\frac{1}{2}\\int_{-\\pi}^{\\pi}[\\cos(m+n)x+\\cos(m-n)x]\\,\\mathrm{d}x=0$，$\\int_{-\\pi}^{\\pi}\\sin mx\\sin nx\\,\\mathrm{d}x=-\\frac{1}{2}\\int_{-\\pi}^{\\pi}[\\cos(m+n)x-\\cos(m-n)x]\\,\\mathrm{d}x=0$；",
            "当 $m=n$ 时，$\\int_{-\\pi}^{\\pi}\\cos mx\\cos nx\\,\\mathrm{d}x=\\int_{-\\pi}^{\\pi}\\sin mx\\sin nx\\,\\mathrm{d}x=\\pi$。"
          ],
          "formulas": [
            "\\int_{-\\pi}^{\\pi}\\cos mx\\cos nx\\,\\mathrm{d}x=\\begin{cases}0,&m\\neq n\\\\ \\pi,&m=n\\end{cases}\\qquad\\int_{-\\pi}^{\\pi}\\sin mx\\sin nx\\,\\mathrm{d}x=\\begin{cases}0,&m\\neq n\\\\ \\pi,&m=n\\end{cases}"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 106–107 页"
        },
        {
          "id": "c2-10-41",
          "sectionId": "dut-10-6",
          "kind": "formula",
          "title": "傅里叶系数公式的推导",
          "brief": "对展开式两端分别关于 x、乘 cos mx、乘 sin mx 在 [−π,π] 上积分，利用正交性得 a₀、aₙ、bₙ。",
          "body": [
            "设周期为 $2\\pi$ 的函数 $f(x)$ 能展开成三角级数 $f(x)=\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}(a_n\\cos nx+b_n\\sin nx)$，并假设右边的三角级数可以逐项积分。",
            "将等式两边在 $[-\\pi,\\pi]$ 上关于 $x$ 积分，利用正交性得 $\\int_{-\\pi}^{\\pi}f(x)\\,\\mathrm{d}x=\\frac{a_0}{2}\\cdot2\\pi=a_0\\pi$，即 $a_0=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\,\\mathrm{d}x$。",
            "用 $\\cos mx$ 乘以等式两端再积分，得 $\\int_{-\\pi}^{\\pi}f(x)\\cos mx\\,\\mathrm{d}x=a_m\\int_{-\\pi}^{\\pi}\\cos^2mx\\,\\mathrm{d}x=a_m\\pi$，于是 $a_m=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos mx\\,\\mathrm{d}x$。",
            "同理，用 $\\sin mx$ 乘以等式两端再积分，得 $b_m=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\sin mx\\,\\mathrm{d}x$。",
            "常数项写成 $\\frac{a_0}{2}$ 而不是 $a_0$，目的就是使 $a_n$ 能够有上述统一的表达式。"
          ],
          "derivation": [
            "$\\int_{-\\pi}^{\\pi}f(x)\\,\\mathrm{d}x=\\int_{-\\pi}^{\\pi}\\frac{a_0}{2}\\,\\mathrm{d}x+\\sum_{n=1}^{\\infty}\\int_{-\\pi}^{\\pi}(a_n\\cos nx+b_n\\sin nx)\\,\\mathrm{d}x=\\frac{a_0}{2}\\cdot2\\pi=a_0\\pi$",
            "$\\int_{-\\pi}^{\\pi}f(x)\\cos mx\\,\\mathrm{d}x=\\int_{-\\pi}^{\\pi}\\frac{a_0}{2}\\cos mx\\,\\mathrm{d}x+\\sum_{n=1}^{\\infty}\\int_{-\\pi}^{\\pi}(a_n\\cos nx\\cos mx+b_n\\sin nx\\cos mx)\\,\\mathrm{d}x=a_m\\int_{-\\pi}^{\\pi}\\cos^2mx\\,\\mathrm{d}x=a_m\\pi$",
            "$\\int_{-\\pi}^{\\pi}f(x)\\sin mx\\,\\mathrm{d}x=\\int_{-\\pi}^{\\pi}\\frac{a_0}{2}\\sin mx\\,\\mathrm{d}x+\\sum_{n=1}^{\\infty}\\int_{-\\pi}^{\\pi}(a_n\\cos nx\\sin mx+b_n\\sin nx\\sin mx)\\,\\mathrm{d}x=b_m\\int_{-\\pi}^{\\pi}\\sin^2mx\\,\\mathrm{d}x=b_m\\pi$"
          ],
          "formulas": [
            "a_0=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\,\\mathrm{d}x",
            "a_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,\\mathrm{d}x,\\quad n=1,2,3,\\cdots",
            "b_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,\\mathrm{d}x,\\quad n=1,2,3,\\cdots"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 108–110 页"
        },
        {
          "id": "c2-10-42",
          "sectionId": "dut-10-6",
          "kind": "definition",
          "title": "傅里叶系数与傅里叶级数",
          "brief": "由系数公式确定的 a₀、aₙ、bₙ 称为 f(x) 的傅里叶系数，相应的三角级数称为 f(x) 的傅里叶级数。",
          "body": [
            "若 $a_0=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\,\\mathrm{d}x$，$a_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,\\mathrm{d}x$，$b_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,\\mathrm{d}x$（$n=1,2,3,\\cdots$）存在，则由它们确定的系数 $a_0$、$a_n$、$b_n$ 称为函数 $f(x)$ 的傅里叶系数，而三角级数 $\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}(a_n\\cos nx+b_n\\sin nx)$ 称为函数 $f(x)$ 的傅里叶级数。"
          ],
          "formulas": [
            "f(x)\\sim\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}(a_n\\cos nx+b_n\\sin nx)"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 111 页"
        },
        {
          "id": "c2-10-43",
          "sectionId": "dut-10-6",
          "kind": "theorem",
          "title": "傅里叶级数的收敛定理",
          "brief": "周期 2π 的函数在一个周期内连续或只有有限个第一类间断点、且只有有限个极值点时，其傅里叶级数在连续点收敛于 f(x)，在间断点收敛于 [f(x⁻)+f(x⁺)]/2。",
          "body": [
            "设函数 $f(x)$ 是周期为 $2\\pi$ 的周期函数，如果它满足：(1) 在一个周期内连续，或只有有限个第一类间断点；(2) 在一个周期内至多只有有限个极值点，那么 $f(x)$ 的傅里叶级数收敛，并且当 $x$ 是 $f(x)$ 的连续点时，级数收敛于 $f(x)$；当 $x$ 为 $f(x)$ 的间断点时，级数收敛于 $\\frac{1}{2}[f(x^-)+f(x^+)]$。",
            "只要函数 $f(x)$ 满足定理条件，则在 $C=\\left\\{x\\left|f(x)=\\frac{1}{2}[f(x^-)+f(x^+)]\\right.\\right\\}$ 上有 $f(x)=\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}(a_n\\cos nx+b_n\\sin nx)$，即在 $C$ 上函数 $f(x)$ 可展开成傅里叶级数。",
            "将函数展开成傅里叶级数的条件比起将函数展开成幂级数的条件要低得多。"
          ],
          "formulas": [
            "S(x)=\\begin{cases}f(x),&x\\text{ 为 }f(x)\\text{ 的连续点}\\\\[4pt]\\frac{1}{2}[f(x^-)+f(x^+)],&x\\text{ 为 }f(x)\\text{ 的间断点}\\end{cases}"
          ],
          "exampleIds": [
            "e2-10-44",
            "e2-10-45"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 112–113 页"
        },
        {
          "id": "c2-10-44",
          "sectionId": "dut-10-6",
          "kind": "method",
          "title": "周期延拓",
          "brief": "仅在 [−π,π] 上有定义的函数可周期延拓为 2π 周期函数 F(x)，把 F(x) 展开后限制在 [−π,π) 上即得 f(x) 的展开式。",
          "body": [
            "设函数 $f(x)$ 仅在 $[-\\pi,\\pi]$ 上有定义，可将 $f(x)$ 作周期延拓为函数 $F(x)$，$F(x)$ 为 $(-\\infty,+\\infty)$ 内周期为 $2\\pi$ 的周期函数。",
            "若 $f(x)$ 满足收敛定理的条件，则 $F(x)$ 也满足收敛定理的条件，于是可以将 $F(x)$ 展开成傅里叶级数。因为当 $x\\in[-\\pi,\\pi)$ 时有 $F(x)=f(x)$，所以可得 $f(x)$ 的傅里叶级数展开式。"
          ],
          "exampleIds": [
            "e2-10-46"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 118 页"
        },
        {
          "id": "c2-10-45",
          "sectionId": "dut-10-6",
          "kind": "definition",
          "title": "正弦级数",
          "brief": "奇函数的 a₀=aₙ=0，bₙ=(2/π)∫₀^π f(x)sin nx dx，傅里叶级数只含正弦项，称为正弦级数。",
          "body": [
            "若 $f(x)$ 是奇函数，则 $a_0=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\,\\mathrm{d}x=0$，$a_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,\\mathrm{d}x=0$，$b_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,\\mathrm{d}x=\\frac{2}{\\pi}\\int_{0}^{\\pi}f(x)\\sin nx\\,\\mathrm{d}x$（$n=1,2,\\cdots$）。",
            "傅里叶级数 $\\sum_{n=1}^{\\infty}b_n\\sin nx$ 称为正弦级数，即只含有正弦项的傅里叶级数。"
          ],
          "formulas": [
            "b_n=\\frac{2}{\\pi}\\int_{0}^{\\pi}f(x)\\sin nx\\,\\mathrm{d}x,\\quad f(x)\\sim\\sum_{n=1}^{\\infty}b_n\\sin nx"
          ],
          "exampleIds": [
            "e2-10-47",
            "e2-10-48"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 120 页"
        },
        {
          "id": "c2-10-46",
          "sectionId": "dut-10-6",
          "kind": "definition",
          "title": "余弦级数",
          "brief": "偶函数的 bₙ=0，a₀=(2/π)∫₀^π f(x)dx，aₙ=(2/π)∫₀^π f(x)cos nx dx，级数只含常数项与余弦项，称为余弦级数。",
          "body": [
            "若 $f(x)$ 是偶函数，则 $a_0=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\,\\mathrm{d}x=\\frac{2}{\\pi}\\int_{0}^{\\pi}f(x)\\,\\mathrm{d}x$，$a_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,\\mathrm{d}x=\\frac{2}{\\pi}\\int_{0}^{\\pi}f(x)\\cos nx\\,\\mathrm{d}x$，$b_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,\\mathrm{d}x=0$（$n=1,2,\\cdots$）。",
            "傅里叶级数 $\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}a_n\\cos nx$ 称为余弦级数，即只含有常数项与余弦项的傅里叶级数。"
          ],
          "editorNote": "课件原页首行写成 $a_0=\\int_{-\\pi}^{\\pi}f(x)\\,\\mathrm{d}x=\\frac{2}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\,\\mathrm{d}x$，两处均与系数公式矛盾（缺少 $\\frac{1}{\\pi}$ 且积分区间应为 $[0,\\pi]$）；正确为 $a_0=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\,\\mathrm{d}x=\\frac{2}{\\pi}\\int_{0}^{\\pi}f(x)\\,\\mathrm{d}x$，此处按正确式书写。",
          "formulas": [
            "a_0=\\frac{2}{\\pi}\\int_{0}^{\\pi}f(x)\\,\\mathrm{d}x,\\quad a_n=\\frac{2}{\\pi}\\int_{0}^{\\pi}f(x)\\cos nx\\,\\mathrm{d}x",
            "f(x)\\sim\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}a_n\\cos nx"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 121 页"
        },
        {
          "id": "c2-10-47",
          "sectionId": "dut-10-6",
          "kind": "method",
          "title": "奇延拓与偶延拓",
          "brief": "仅在 [0,π] 上有定义的函数可在 (−π,0) 内补充定义使其成为奇函数或偶函数，再展开为正弦级数或余弦级数。",
          "body": [
            "设函数 $f(x)$ 仅在 $[0,\\pi]$ 上有定义，且满足收敛定理的条件，在 $(-\\pi,0)$ 内补充定义，得到 $(-\\pi,\\pi]$ 上的函数 $F(x)$，使它在 $(-\\pi,\\pi]$ 上成为奇函数或者偶函数，这种拓广函数定义域的过程称为奇延拓或偶延拓。",
            "奇延拓后再作周期延拓展开成正弦级数；偶延拓后再作周期延拓展开成余弦级数。"
          ],
          "formulas": [
            "F(x)=\\begin{cases}f(x),&x\\in[0,\\pi]\\\\-f(-x),&x\\in(-\\pi,0)\\end{cases}\\quad\\text{(奇延拓)}",
            "F(x)=\\begin{cases}f(x),&x\\in[0,\\pi]\\\\f(-x),&x\\in(-\\pi,0)\\end{cases}\\quad\\text{(偶延拓)}"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 123 页"
        },
        {
          "id": "c2-10-48",
          "sectionId": "dut-10-6",
          "kind": "definition",
          "title": "周期为 2l 的函数的傅里叶级数",
          "brief": "周期 2l 且满足收敛定理的函数，傅里叶级数为 a₀/2+Σ(aₙcos(nπx/l)+bₙsin(nπx/l))，系数 aₙ=(1/l)∫₋ₗˡ f cos(nπx/l)dx，bₙ=(1/l)∫₋ₗˡ f sin(nπx/l)dx。",
          "body": [
            "设周期为 $2l$ 的周期函数 $f(x)$ 满足收敛定理条件，则它的傅里叶级数为 $f(x)=\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}\\left(a_n\\cos\\frac{n\\pi}{l}x+b_n\\sin\\frac{n\\pi}{l}x\\right)$，等式在 $f(x)$ 的连续点（即 $\\frac{1}{2}[f(x^-)+f(x^+)]=f(x)$ 的点）处成立。",
            "其中 $a_0=\\frac{1}{l}\\int_{-l}^{l}f(x)\\,\\mathrm{d}x$，$a_n=\\frac{1}{l}\\int_{-l}^{l}f(x)\\cos\\frac{n\\pi}{l}x\\,\\mathrm{d}x$，$b_n=\\frac{1}{l}\\int_{-l}^{l}f(x)\\sin\\frac{n\\pi}{l}x\\,\\mathrm{d}x$（$n=1,2,\\cdots$）。",
            "与周期为 $2\\pi$ 的情形一样，奇函数的级数只含正弦项（正弦级数），偶函数的级数只含常数项与余弦项（余弦级数），系数只需在 $[0,l]$ 上乘以 $\\frac{2}{l}$ 积分。仅在 $[0,l]$ 上有定义的函数可作奇延拓或偶延拓后再展开。"
          ],
          "formulas": [
            "f(x)=\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}\\left(a_n\\cos\\frac{n\\pi}{l}x+b_n\\sin\\frac{n\\pi}{l}x\\right)",
            "a_0=\\frac{1}{l}\\int_{-l}^{l}f(x)\\,\\mathrm{d}x,\\quad a_n=\\frac{1}{l}\\int_{-l}^{l}f(x)\\cos\\frac{n\\pi}{l}x\\,\\mathrm{d}x,\\quad b_n=\\frac{1}{l}\\int_{-l}^{l}f(x)\\sin\\frac{n\\pi}{l}x\\,\\mathrm{d}x"
          ],
          "exampleIds": [
            "e2-10-49",
            "e2-10-50",
            "e2-10-51"
          ],
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 126 页"
        }
      ],
      "examples": [
        {
          "id": "e2-10-44",
          "sectionId": "dut-10-6",
          "label": "例 1",
          "problem": "设 $f(x)$ 是周期为 $2\\pi$ 的周期函数，它在 $[-\\pi,\\pi)$ 上的表达式为 $f(x)=\\begin{cases}-1,&-\\pi\\leqslant x<0\\\\1,&0\\leqslant x<\\pi\\end{cases}$，将 $f(x)$ 展开成傅里叶级数。",
          "solution": [
            "点 $x=k\\pi$（$k\\in\\mathbb{Z}$）是函数 $f(x)$ 的第一类间断点，其他点均为连续点，故 $f(x)$ 满足收敛定理的条件。因此 $f(x)$ 的傅里叶级数在间断点处收敛于 $\\frac{1}{2}[f(x^-)+f(x^+)]=\\frac{1}{2}(1-1)=0$。",
            "$a_0=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\,\\mathrm{d}x=0$，$a_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,\\mathrm{d}x=\\frac{1}{\\pi}\\left[-\\int_{-\\pi}^{0}\\cos nx\\,\\mathrm{d}x+\\int_{0}^{\\pi}\\cos nx\\,\\mathrm{d}x\\right]=0$（$n=0,1,2,\\cdots$）。",
            "$b_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,\\mathrm{d}x=\\frac{1}{\\pi}\\left[-\\int_{-\\pi}^{0}\\sin nx\\,\\mathrm{d}x+\\int_{0}^{\\pi}\\sin nx\\,\\mathrm{d}x\\right]=\\frac{1}{\\pi}\\left[\\frac{\\cos nx}{n}\\right]_{-\\pi}^{0}+\\frac{1}{\\pi}\\left[-\\frac{\\cos nx}{n}\\right]_{0}^{\\pi}$",
            "$=\\frac{1}{n\\pi}[1-\\cos n\\pi]+\\frac{1}{n\\pi}[-\\cos n\\pi+1]=\\frac{2}{n\\pi}[1-(-1)^n]=\\begin{cases}\\frac{4}{n\\pi},&n=1,3,5,\\cdots\\\\0,&n=2,4,6,\\cdots\\end{cases}$"
          ],
          "answer": "$f(x)=\\sum_{n=1}^{\\infty}\\frac{2}{n\\pi}[1-(-1)^n]\\sin nx=\\frac{4}{\\pi}\\sum_{n=1}^{\\infty}\\frac{1}{2n-1}\\sin(2n-1)x$，$x\\in\\mathbb{R}$ 且 $x\\neq k\\pi$（$k\\in\\mathbb{Z}$）；在 $x=k\\pi$ 处级数收敛于 $0$。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 114–115 页"
        },
        {
          "id": "e2-10-45",
          "sectionId": "dut-10-6",
          "label": "例 2",
          "problem": "设 $f(x)$ 是周期为 $2\\pi$ 的周期函数，它在 $[-\\pi,\\pi)$ 上的表达式为 $f(x)=\\begin{cases}x,&-\\pi\\leqslant x<0\\\\0,&0\\leqslant x<\\pi\\end{cases}$，将 $f(x)$ 展开成傅里叶级数。",
          "solution": [
            "点 $x=\\pm k\\pi$（$k\\in\\mathbb{Z}^+$）是函数 $f(x)$ 的第一类间断点，其他点均为连续点，故 $f(x)$ 满足收敛定理的条件。因此 $f(x)$ 的傅里叶级数在间断点处收敛于 $\\frac{1}{2}[f(x^-)+f(x^+)]=\\frac{1}{2}(0-\\pi)=-\\frac{\\pi}{2}$。",
            "$a_0=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\,\\mathrm{d}x=\\frac{1}{\\pi}\\int_{-\\pi}^{0}x\\,\\mathrm{d}x=-\\frac{\\pi}{2}$，",
            "$a_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,\\mathrm{d}x=\\frac{1}{\\pi}\\int_{-\\pi}^{0}x\\cos nx\\,\\mathrm{d}x=\\frac{1}{n\\pi}\\left[x\\sin nx+\\frac{1}{n}\\cos nx\\right]_{-\\pi}^{0}=\\frac{1}{n^2\\pi}(1-\\cos n\\pi)=\\frac{1}{n^2\\pi}[1-(-1)^n]=\\begin{cases}\\frac{2}{n^2\\pi},&n=1,3,5,\\cdots\\\\0,&n=2,4,6,\\cdots\\end{cases}$",
            "$b_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,\\mathrm{d}x=\\frac{1}{\\pi}\\int_{-\\pi}^{0}x\\sin nx\\,\\mathrm{d}x=-\\frac{1}{n\\pi}\\left[x\\cos nx-\\frac{1}{n}\\sin nx\\right]_{-\\pi}^{0}=-\\frac{1}{n\\pi}[-(-\\pi)\\cos n\\pi]=-\\frac{\\cos n\\pi}{n}=\\frac{(-1)^{n+1}}{n}$（$n=1,2,\\cdots$）。"
          ],
          "answer": "$f(x)=-\\frac{\\pi}{4}+\\sum_{n=1}^{\\infty}\\left[\\frac{1-(-1)^n}{n^2\\pi}\\cos nx+\\frac{(-1)^{n+1}}{n}\\sin nx\\right]=-\\frac{\\pi}{4}+\\frac{2}{\\pi}\\sum_{k=1}^{\\infty}\\frac{1}{(2k-1)^2}\\cos(2k-1)x+\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}}{n}\\sin nx$，$x\\in\\mathbb{R}$ 且 $x\\neq\\pm k\\pi$（$k\\in\\mathbb{Z}^+$）。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 116–117 页"
        },
        {
          "id": "e2-10-46",
          "sectionId": "dut-10-6",
          "label": "例 3",
          "problem": "设函数 $f(x)=\\begin{cases}-x,&-\\pi\\leqslant x<0\\\\x,&0\\leqslant x\\leqslant\\pi\\end{cases}$，将 $f(x)$ 展开成傅里叶级数。",
          "solution": [
            "将 $f(x)$ 在 $[-\\pi,\\pi)$ 外作周期延拓，使其满足收敛定理条件。",
            "$a_0=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\,\\mathrm{d}x=\\frac{1}{\\pi}\\int_{-\\pi}^{0}-x\\,\\mathrm{d}x+\\frac{1}{\\pi}\\int_{0}^{\\pi}x\\,\\mathrm{d}x=\\pi$，",
            "$a_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,\\mathrm{d}x=\\frac{1}{\\pi}\\left[-\\int_{-\\pi}^{0}x\\cos nx\\,\\mathrm{d}x+\\int_{0}^{\\pi}x\\cos nx\\,\\mathrm{d}x\\right]=-\\frac{1}{\\pi}\\left[\\frac{x\\sin nx}{n}+\\frac{\\cos nx}{n^2}\\right]_{-\\pi}^{0}+\\frac{1}{\\pi}\\left[\\frac{x\\sin nx}{n}+\\frac{\\cos nx}{n^2}\\right]_{0}^{\\pi}=\\frac{2}{n^2\\pi}[(-1)^n-1]$（$n=1,2,\\cdots$），",
            "$b_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,\\mathrm{d}x=\\frac{1}{\\pi}\\left[-\\int_{-\\pi}^{0}x\\sin nx\\,\\mathrm{d}x+\\int_{0}^{\\pi}x\\sin nx\\,\\mathrm{d}x\\right]=-\\frac{1}{\\pi}\\left[-\\frac{x\\cos nx}{n}+\\frac{\\sin nx}{n^2}\\right]_{-\\pi}^{0}+\\frac{1}{\\pi}\\left[-\\frac{x\\cos nx}{n}+\\frac{\\sin nx}{n^2}\\right]_{0}^{\\pi}=0$（$n=1,2,\\cdots$）。"
          ],
          "answer": "$f(x)=\\frac{\\pi}{2}+\\sum_{n=1}^{\\infty}\\frac{2}{n^2\\pi}[(-1)^n-1]\\cos nx$，$x\\in[-\\pi,\\pi]$。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 119 页"
        },
        {
          "id": "e2-10-47",
          "sectionId": "dut-10-6",
          "label": "例 4",
          "problem": "将函数 $f(x)=x$ 在区间 $(-\\pi,\\pi)$ 内展开成傅里叶级数。",
          "solution": [
            "由于 $f(x)=x$ 在 $(-\\pi,\\pi)$ 内是奇函数，因此 $b_n=\\frac{2}{\\pi}\\int_{0}^{\\pi}f(x)\\sin nx\\,\\mathrm{d}x=\\frac{2}{\\pi}\\int_{0}^{\\pi}x\\sin nx\\,\\mathrm{d}x$",
            "$=\\frac{2}{\\pi}\\left[-\\frac{x\\cos nx}{n}\\Big|_{0}^{\\pi}+\\int_{0}^{\\pi}\\frac{\\cos nx}{n}\\,\\mathrm{d}x\\right]=\\frac{2}{\\pi}\\left[-\\frac{(-1)^n\\pi}{n}+\\frac{\\sin nx}{n^2}\\Big|_{0}^{\\pi}\\right]=\\frac{2}{n}(-1)^{n+1}$（$n=1,2,\\cdots$）。"
          ],
          "answer": "$f(x)=\\sum_{n=1}^{\\infty}\\frac{2}{n}(-1)^{n+1}\\sin nx$，$x\\in(-\\pi,\\pi)$。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 122 页"
        },
        {
          "id": "e2-10-48",
          "sectionId": "dut-10-6",
          "label": "例 5",
          "problem": "将函数 $f(x)=\\begin{cases}0,&0<x<\\frac{\\pi}{2}\\\\\\frac{1}{2},&x=\\frac{\\pi}{2}\\\\1,&\\frac{\\pi}{2}<x<\\pi\\end{cases}$ 在 $(0,\\pi)$ 内展开成正弦级数。",
          "solution": [
            "将函数 $f(x)$ 在 $(-\\pi,0]$ 内作奇延拓，然后在 $(-\\pi,\\pi]$ 外作周期延拓，使其满足收敛定理条件。由于 $a_n=0$（$n=0,1,2,\\cdots$），",
            "$b_n=\\frac{2}{\\pi}\\int_{0}^{\\pi}f(x)\\sin nx\\,\\mathrm{d}x=\\frac{2}{\\pi}\\int_{\\frac{\\pi}{2}}^{\\pi}\\sin nx\\,\\mathrm{d}x=\\frac{2}{\\pi}\\left[-\\frac{\\cos nx}{n}\\right]_{\\frac{\\pi}{2}}^{\\pi}=\\frac{2}{\\pi n}\\left(\\cos\\frac{n\\pi}{2}-\\cos n\\pi\\right)$（$n=1,2,\\cdots$），",
            "因此 $f(x)=\\frac{2}{\\pi}\\sum_{n=1}^{\\infty}\\frac{1}{n}\\left(\\cos\\frac{n\\pi}{2}-\\cos n\\pi\\right)\\sin nx$，$x\\in\\left(0,\\frac{\\pi}{2}\\right)\\cup\\left(\\frac{\\pi}{2},\\pi\\right)$。",
            "当 $x=\\frac{\\pi}{2}$ 时，$\\frac{1}{2}\\left[f\\left(\\frac{\\pi}{2}^-\\right)+f\\left(\\frac{\\pi}{2}^+\\right)\\right]=\\frac{1}{2}(1-0)=\\frac{1}{2}=f\\left(\\frac{\\pi}{2}\\right)$。"
          ],
          "answer": "$f(x)=\\frac{2}{\\pi}\\sum_{n=1}^{\\infty}\\frac{1}{n}\\left(\\cos\\frac{n\\pi}{2}-\\cos n\\pi\\right)\\sin nx$，在 $x=\\frac{\\pi}{2}$ 处级数收敛于 $\\frac{1}{2}$，与 $f\\left(\\frac{\\pi}{2}\\right)$ 相等。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 124 页"
        },
        {
          "id": "e2-10-49",
          "sectionId": "dut-10-6",
          "label": "例 6",
          "problem": "将函数 $f(x)=\\begin{cases}2x,&-3<x\\leqslant0\\\\x,&0<x\\leqslant3\\end{cases}$ 展开成傅里叶级数。",
          "solution": [
            "将 $f(x)$ 在 $(-l,l]$ 外作周期延拓，使其满足收敛定理条件。",
            "$a_0=\\frac{1}{3}\\int_{-3}^{3}f(x)\\,\\mathrm{d}x=\\frac{1}{3}\\left[\\int_{-3}^{0}2x\\,\\mathrm{d}x+\\int_{0}^{3}x\\,\\mathrm{d}x\\right]=-\\frac{3}{2}$，",
            "$a_n=\\frac{1}{3}\\int_{-3}^{3}f(x)\\cos\\frac{n\\pi}{3}x\\,\\mathrm{d}x=\\frac{1}{3}\\left[\\int_{-3}^{0}2x\\cos\\frac{n\\pi}{3}x\\,\\mathrm{d}x+\\int_{0}^{3}x\\cos\\frac{n\\pi}{3}x\\,\\mathrm{d}x\\right]=\\frac{3}{n^2\\pi^2}[1-(-1)^n]$（$n=1,2,\\cdots$），",
            "$b_n=\\frac{1}{3}\\int_{-3}^{3}f(x)\\sin\\frac{n\\pi}{3}x\\,\\mathrm{d}x=\\frac{1}{3}\\left[\\int_{-3}^{0}2x\\sin\\frac{n\\pi}{3}x\\,\\mathrm{d}x+\\int_{0}^{3}x\\sin\\frac{n\\pi}{3}x\\,\\mathrm{d}x\\right]=\\frac{9}{n\\pi}(-1)^{n+1}$（$n=1,2,\\cdots$）。"
          ],
          "answer": "$f(x)=-\\frac{3}{4}+\\sum_{n=1}^{\\infty}\\left[\\frac{3}{n^2\\pi^2}(1-(-1)^n)\\cos\\frac{n\\pi}{3}x+\\frac{9}{n\\pi}(-1)^{n+1}\\sin\\frac{n\\pi}{3}x\\right]$，$x\\in(-3,3)$；当 $x=\\pm3$ 时，级数收敛于 $\\frac{1}{2}[f(-3^+)+f(3^-)]=\\frac{1}{2}(-6+3)=-\\frac{3}{2}$。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 127–128 页"
        },
        {
          "id": "e2-10-50",
          "sectionId": "dut-10-6",
          "label": "例（提升训练营）1",
          "problem": "将函数 $f(x)=x$ 在 $(0,\\pi]$ 上展开成余弦级数。",
          "solution": [
            "将 $f(x)$ 在 $(-\\pi,0]$ 作偶延拓，然后在 $(-\\pi,\\pi]$ 外作周期延拓，使其满足收敛定理条件。",
            "$a_0=\\frac{2}{\\pi}\\int_{0}^{\\pi}f(x)\\,\\mathrm{d}x=\\frac{2}{\\pi}\\int_{0}^{\\pi}x\\,\\mathrm{d}x=\\pi$，",
            "$a_n=\\frac{2}{\\pi}\\int_{0}^{\\pi}f(x)\\cos nx\\,\\mathrm{d}x=\\frac{2}{\\pi}\\int_{0}^{\\pi}x\\cos nx\\,\\mathrm{d}x=\\frac{2}{\\pi}\\left[\\frac{x\\sin nx}{n}\\Big|_{0}^{\\pi}-\\frac{1}{n}\\int_{0}^{\\pi}\\sin nx\\,\\mathrm{d}x\\right]=\\frac{2}{\\pi}\\left[0+\\frac{1}{n^2}\\cos nx\\Big|_{0}^{\\pi}\\right]=\\frac{2}{\\pi n^2}(\\cos n\\pi-1)=\\frac{2}{\\pi n^2}[(-1)^n-1]$",
            "$=\\begin{cases}\\frac{-4}{\\pi(2k-1)^2},&n=2k-1,k=1,2,\\cdots\\\\0,&n=2k,k=1,2,\\cdots\\end{cases}$"
          ],
          "answer": "$f(x)=\\frac{\\pi}{2}+\\sum_{k=1}^{\\infty}\\frac{-4}{\\pi(2k-1)^2}\\cos(2k-1)x=\\frac{\\pi}{2}-\\frac{4}{\\pi}\\sum_{k=1}^{\\infty}\\frac{\\cos(2k-1)x}{(2k-1)^2}$，$x\\in(0,\\pi]$。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 129 页"
        },
        {
          "id": "e2-10-51",
          "sectionId": "dut-10-6",
          "label": "例（提升训练营）2",
          "problem": "将函数 $f(x)=\\begin{cases}x,&0\\leqslant x\\leqslant1\\\\1,&1<x\\leqslant2\\end{cases}$ 展开成正弦级数。",
          "solution": [
            "将 $f(x)$ 在 $(-2,0)$ 上作奇（偶）延拓，在 $(-2,2)$ 外作周期延拓，使其满足收敛定理条件。",
            "$b_n=\\frac{2}{2}\\int_{0}^{2}f(x)\\sin\\frac{n\\pi}{2}x\\,\\mathrm{d}x=\\int_{0}^{1}x\\sin\\frac{n\\pi}{2}x\\,\\mathrm{d}x+\\int_{1}^{2}\\sin\\frac{n\\pi}{2}x\\,\\mathrm{d}x$",
            "$=\\left[-\\frac{2}{n\\pi}x\\cos\\frac{n\\pi}{2}x\\right]_0^1+\\frac{2}{n\\pi}\\int_0^1\\cos\\frac{n\\pi}{2}x\\,\\mathrm{d}x-\\left[\\frac{2}{n\\pi}\\cos\\frac{n\\pi}{2}x\\right]_1^2$",
            "$=-\\frac{2}{n\\pi}\\cos\\frac{n\\pi}{2}+\\left[\\left(\\frac{2}{n\\pi}\\right)^2\\sin\\frac{n\\pi}{2}x\\right]_0^1-\\frac{2}{n\\pi}\\cos n\\pi+\\frac{2}{n\\pi}\\cos\\frac{n\\pi}{2}=\\left(\\frac{2}{n\\pi}\\right)^2\\sin\\frac{n\\pi}{2}-\\frac{2}{n\\pi}\\cos n\\pi$（$n=1,2,\\cdots$）。"
          ],
          "editorNote": "课件原页写“作奇（偶）延拓”，此处照录；题目要求展开成正弦级数，实际应作奇延拓。",
          "answer": "$f(x)=\\sum_{n=1}^{\\infty}\\left[\\left(\\frac{2}{n\\pi}\\right)^2\\sin\\frac{n\\pi}{2}-\\frac{2}{n\\pi}\\cos n\\pi\\right]\\sin\\frac{n\\pi}{2}x$，$x\\in[0,2)$。",
          "source": "高等数学（下）课件-第10章.pptx",
          "pages": "第 130 页"
        }
      ]
    }
  ]
}
