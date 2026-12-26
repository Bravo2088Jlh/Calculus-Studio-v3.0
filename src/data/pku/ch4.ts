import type { CourseChapter } from '../types'

export const ch4: CourseChapter = {
  "id": "pk-ch4",
  "number": 4,
  "title": "微分中值定理与导数应用",
  "subtitle": "以微分中值定理为桥梁，用洛必达法则与泰勒公式求极限，再借助导数研究极值、凸凹性与函数作图",
  "sections": [
    {
      "id": "pk-4-1",
      "chapterId": "pk-ch4",
      "number": "4.1",
      "title": "微分中值定理",
      "intro": "罗尔、拉格朗日、柯西三个微分中值定理依次推广，建立了导数与函数值之间的联系。它们是证明不等式、研究单调性与推导洛必达法则、泰勒公式的基础。",
      "sources": [
        "main_06-1.pdf"
      ],
      "cards": [
        {
          "id": "pc-4-1-01",
          "sectionId": "pk-4-1",
          "kind": "theorem",
          "title": "罗尔中值定理",
          "brief": "$f$ 在 $[a,b]$ 连续、$(a,b)$ 可导且 $f(a)=f(b)$，则存在 $c\\in(a,b)$ 使 $f'(c)=0$。",
          "body": [
            "几何意义：两端点连线平行于 $x$ 轴的可微曲线弧上，必有一点处的切线也平行于 $x$ 轴。",
            "证明依赖闭区间连续函数的最值定理：最值至少有一个在内部取得，再用费马引理（极值点处导数为零）。罗尔定理是证明后两个中值定理的工具。"
          ],
          "formulas": [
            "f(a)=f(b)\\ \\Longrightarrow\\ \\exists\\,c\\in(a,b),\\quad f'(c)=0"
          ],
          "tips": [
            "常用套路：构造满足罗尔条件的辅助函数，再对其作用罗尔定理。"
          ],
          "source": "main_06-1.pdf",
          "pages": "第 4–5 页",
          "figure": {
            "src": "/figures/rolle.svg",
            "caption": "罗尔中值定理：端点值相等时，区间内部存在水平切线 $f'(\\xi)=0$。"
          },
          "exampleIds": [
            "pe-4-1-01"
          ]
        },
        {
          "id": "pc-4-1-02",
          "sectionId": "pk-4-1",
          "kind": "theorem",
          "title": "拉格朗日中值定理",
          "brief": "$f$ 在 $[a,b]$ 连续、$(a,b)$ 可导，则存在 $c\\in(a,b)$ 使 $f'(c)=\\dfrac{f(b)-f(a)}{b-a}$。",
          "body": [
            "这是默认所称的“微分中值定理”。几何上曲线弧上必有一点的切线平行于两端点连线。等价形式：$f(b)-f(a)=f'(c)(b-a)$，$f(b)=f(a)+f'(c)(b-a)$。",
            "中值点可参数化：$c=a+\\theta(b-a)=(1-\\theta)a+\\theta b$，$\\theta\\in(0,1)$，无须在乎 $a,b$ 谁大谁小。注意分子分母的“顺序、正负号”不能错。"
          ],
          "formulas": [
            "f'(c)=\\frac{f(b)-f(a)}{b-a},\\quad \\exists\\,c\\in(a,b)",
            "f(b)=f(a)+f'(a+\\theta(b-a))(b-a),\\quad \\exists\\,\\theta\\in(0,1)"
          ],
          "tips": [
            "证明：构造 $g(x)=f(x)-\\frac{f(b)-f(a)}{b-a}(x-a)$，验证 $g(a)=g(b)$ 后用罗尔定理。",
            "中值点 $c$ 只保证存在，不一定唯一。"
          ],
          "exampleIds": [
            "pe-4-1-01"
          ],
          "source": "main_06-1.pdf",
          "pages": "第 5–9 页",
          "figure": {
            "src": "/figures/lagrange.svg",
            "caption": "拉格朗日中值定理：$f'(\\xi)=\\frac{f(b)-f(a)}{b-a}$，曲线上存在平行于弦 $AB$ 的切线。"
          }
        },
        {
          "id": "pc-4-1-03",
          "sectionId": "pk-4-1",
          "kind": "theorem",
          "title": "柯西中值定理",
          "brief": "$f,g$ 在 $[a,b]$ 连续、$(a,b)$ 可导且 $g'\\ne0$，则存在 $c$ 使 $\\dfrac{f(b)-f(a)}{g(b)-g(a)}=\\dfrac{f'(c)}{g'(c)}$。",
          "body": [
            "三者依次推广：柯西中取 $g(x)=x$ 得拉格朗日；拉格朗日加 $f(a)=f(b)$ 得罗尔。柯西中值定理的主要意义在于给出洛必达法则。"
          ],
          "formulas": [
            "\\frac{f(b)-f(a)}{g(b)-g(a)}=\\frac{f'(c)}{g'(c)},\\quad \\exists\\,c\\in(a,b),\\ g'(x)\\ne0"
          ],
          "source": "main_06-1.pdf",
          "pages": "第 13–15 页",
          "exampleIds": [
            "pe-4-1-01"
          ]
        },
        {
          "id": "pc-4-1-04",
          "sectionId": "pk-4-1",
          "kind": "theorem",
          "title": "导数与单调性",
          "brief": "$(a,b)$ 内 $f'>0$ 则严格递增，$f'<0$ 则严格递减；导数恒为零的函数是常数函数。",
          "body": [
            "由拉格朗日中值定理，$f(x_1)-f(x_2)=f'(c)(x_1-x_2)$，导数符号决定增量符号。条件放宽到 $f'\\ge0$（$\\le0$）时结论为递增（递减）。",
            "推论：开区间内导数恒为零 $\\iff$ 常数函数。这是不定积分与微积分基本定理的重要依据。逆命题不真：$y=x^3$ 严格递增但 $x=0$ 处导数为零。"
          ],
          "formulas": [
            "f'(x)>0\\ (\\forall x\\in(a,b))\\ \\Longrightarrow\\ f\\text{ 在 }[a,b]\\text{ 严格递增}"
          ],
          "exampleIds": [
            "pe-4-1-02",
            "pe-4-1-03"
          ],
          "source": "main_06-1.pdf",
          "pages": "第 9–13 页"
        }
      ],
      "examples": [
        {
          "id": "pe-4-1-01",
          "sectionId": "pk-4-1",
          "label": "例 1",
          "problem": "设 $f(x)=x^3-x^2-x+1$，写出它在 $[-1,2]$ 上的微分中值公式并求出 $c$。",
          "solution": [
            "$f'(x)=3x^2-2x-1$，$f(2)=3$，$f(-1)=0$。由拉格朗日中值定理 $\\frac{f(2)-f(-1)}{2-(-1)}=f'(c)$，即 $1=3c^2-2c-1$。",
            "整理 $3c^2-2c-2=0$，解得 $c=\\frac{1\\pm\\sqrt7}{3}$，两个值都在 $(-1,2)$ 内（中值点不唯一）。"
          ],
          "answer": "$c=\\dfrac{1\\pm\\sqrt7}{3}$",
          "source": "main_06-1.pdf",
          "pages": "第 7 页"
        },
        {
          "id": "pe-4-1-02",
          "sectionId": "pk-4-1",
          "label": "例 2",
          "problem": "求 $f(x)=x^3-3x^2+1$ 的单调性区间。",
          "solution": [
            "$f'(x)=3x^2-6x=3x(x-2)$，仅在 $x=0,2$ 处为零。",
            "$(-\\infty,0)$ 内 $f'>0$ 严格递增；$(0,2)$ 内 $f'<0$ 严格递减；$(2,+\\infty)$ 内 $f'>0$ 严格递增。"
          ],
          "answer": "增区间 $(-\\infty,0)$、$(2,+\\infty)$；减区间 $(0,2)$",
          "source": "main_06-1.pdf",
          "pages": "第 11 页"
        },
        {
          "id": "pe-4-1-03",
          "sectionId": "pk-4-1",
          "label": "例 3",
          "problem": "证明不等式 $e^x>1+x$（$x\\ne0$）。",
          "solution": [
            "令 $f(x)=e^x-1-x$，则 $f'(x)=e^x-1$，$f(0)=0$。",
            "在 $(0,+\\infty)$ 上 $f'>0$，$f$ 严格递增，故 $f(x)>f(0)=0$；在 $(-\\infty,0)$ 上 $f'<0$，$f$ 严格递减，故 $f(x)>f(0)=0$。",
            "于是 $x\\ne0$ 时 $f(x)>0$，即 $e^x>1+x$。"
          ],
          "answer": "不等式成立",
          "source": "main_06-1.pdf",
          "pages": "第 13 页"
        }
      ]
    },
    {
      "id": "pk-4-2",
      "chapterId": "pk-ch4",
      "number": "4.2",
      "title": "洛必达法则",
      "intro": "洛必达法则由柯西中值定理推出，用于求 $\\frac00$、$\\frac\\infty\\infty$ 型未定式极限。其他未定式（$0\\cdot\\infty$、$\\infty-\\infty$、幂指型）都可转化为这两种基本型再处理。",
      "sources": [
        "main_06-2.pdf"
      ],
      "cards": [
        {
          "id": "pc-4-2-01",
          "sectionId": "pk-4-2",
          "kind": "theorem",
          "title": "洛必达法则",
          "brief": "对 $\\frac00$ 或 $\\frac\\infty\\infty$ 型，若 $\\lim\\frac{f'(x)}{g'(x)}$ 存在，则 $\\lim\\frac{f(x)}{g(x)}=\\lim\\frac{f'(x)}{g'(x)}$。",
          "body": [
            "条件：在 $a$ 的空心邻域内可导、$g'\\ne0$，且 $f,g$ 同趋于 $0$（或同趋于 $\\infty$）。对 $x\\to a$、$x\\to\\infty$ 及单侧极限均成立，可连续使用。",
            "本质逻辑是“$\\frac{f'}{g'}$ 极限存在 $\\Rightarrow$ $\\frac fg$ 极限存在且相等”。若 $\\frac{f'}{g'}$ 极限不存在，不能断言原极限不存在（非充要条件）。"
          ],
          "formulas": [
            "\\lim_{x\\to a}\\frac{f(x)}{g(x)}=\\lim_{x\\to a}\\frac{f'(x)}{g'(x)}\\quad\\left(\\tfrac00\\text{ 或 }\\tfrac\\infty\\infty\\text{ 型}\\right)"
          ],
          "tips": [
            "使用前务必验证是未定式；不是未定式不能用。",
            "常与等价无穷小代换、换元、化简结合，避免越洛越繁。"
          ],
          "exampleIds": [
            "pe-4-2-01",
            "pe-4-2-02"
          ],
          "source": "main_06-2.pdf",
          "pages": "第 4–8 页"
        },
        {
          "id": "pc-4-2-02",
          "sectionId": "pk-4-2",
          "kind": "method",
          "title": "其他未定式的转化",
          "brief": "$0\\cdot\\infty$ 化为商；$\\infty-\\infty$ 通分；幂指型 $0^0,\\infty^0,1^\\infty$ 一律取对数。",
          "body": [
            "$0\\cdot\\infty$：把其中一个因子倒扣到分母，化成 $\\frac00$ 或 $\\frac\\infty\\infty$（选择计算更简的一种）。$\\infty-\\infty$：通分合并成一个分式。",
            "幂指函数 $y=u(x)^{v(x)}$：取对数 $\\ln y=v\\ln u$，求出 $\\lim\\ln y=L$ 后由连续性得 $\\lim y=e^L$。"
          ],
          "formulas": [
            "0\\cdot\\infty:\\ f g=\\frac{f}{1/g}\\ \\text{或}\\ \\frac{g}{1/f}",
            "u^v:\\ \\ln y=v\\ln u,\\quad \\lim y=e^{\\lim\\ln y}"
          ],
          "exampleIds": [
            "pe-4-2-03",
            "pe-4-2-04"
          ],
          "source": "main_06-2.pdf",
          "pages": "第 9–12 页"
        }
      ],
      "examples": [
        {
          "id": "pe-4-2-01",
          "sectionId": "pk-4-2",
          "label": "例 1",
          "problem": "求 $\\displaystyle\\lim_{x\\to0}\\frac{\\ln(1+x)-x}{x^2}$。",
          "solution": [
            "$\\frac00$ 型，洛必达：$\\displaystyle\\lim_{x\\to0}\\frac{\\frac{1}{1+x}-1}{2x}=\\lim_{x\\to0}\\frac{-x}{2x(1+x)}=\\frac12\\lim_{x\\to0}\\frac{-1}{1+x}=-\\frac12$。"
          ],
          "answer": "$-\\dfrac12$",
          "source": "main_06-2.pdf",
          "pages": "第 5 页"
        },
        {
          "id": "pe-4-2-02",
          "sectionId": "pk-4-2",
          "label": "例 2",
          "problem": "求 $\\displaystyle\\lim_{x\\to0}\\frac{e^x-1-x-\\frac{x^2}{2}}{x^3}$。",
          "solution": [
            "连续三次洛必达（每次仍为 $\\frac00$ 型）：",
            "$\\displaystyle\\lim_{x\\to0}\\frac{e^x-1-x}{3x^2}=\\lim_{x\\to0}\\frac{e^x-1}{6x}=\\lim_{x\\to0}\\frac{e^x}{6}=\\frac16$。"
          ],
          "answer": "$\\dfrac16$",
          "source": "main_06-2.pdf",
          "pages": "第 5–6 页"
        },
        {
          "id": "pe-4-2-03",
          "sectionId": "pk-4-2",
          "label": "例 3",
          "problem": "求 $\\displaystyle\\lim_{x\\to0^+}x^x$。",
          "solution": [
            "$0^0$ 型，取对数 $\\ln x^x=x\\ln x=\\frac{\\ln x}{1/x}$（$\\frac\\infty\\infty$ 型）。",
            "洛必达：$\\displaystyle\\lim_{x\\to0^+}\\frac{1/x}{-1/x^2}=\\lim_{x\\to0^+}(-x)=0$。由指数函数连续性 $\\lim x^x=e^0=1$。"
          ],
          "answer": "$1$",
          "source": "main_06-2.pdf",
          "pages": "第 9–10 页"
        },
        {
          "id": "pe-4-2-04",
          "sectionId": "pk-4-2",
          "label": "例 4",
          "problem": "求 $\\displaystyle\\lim_{x\\to0^+}\\left(\\frac{\\sin x}{x}\\right)^{1/x^2}$。",
          "solution": [
            "$1^\\infty$ 型，取对数 $\\ln y=\\frac{\\ln(\\sin x)-\\ln x}{x^2}$（$\\frac00$ 型）。",
            "洛必达并化简（用 $\\sin x\\sim x$）：$\\displaystyle\\lim_{x\\to0^+}\\frac{x\\cos x-\\sin x}{2x^3}=\\lim_{x\\to0^+}\\frac{-x\\sin x}{6x^2}=-\\frac16$。",
            "故原极限 $=e^{-1/6}$。"
          ],
          "answer": "$e^{-1/6}$",
          "source": "main_06-2.pdf",
          "pages": "第 11 页"
        }
      ]
    },
    {
      "id": "pk-4-3",
      "chapterId": "pk-ch4",
      "number": "4.3",
      "title": "泰勒公式",
      "intro": "泰勒公式用多项式逼近函数，带佩亚诺余项的局部泰勒公式是求未定式极限的有力工具。记住常用麦克劳林展开并利用唯一性定理，可通过代入与运算快速得到新展开。",
      "sources": [
        "main_06-3.pdf"
      ],
      "cards": [
        {
          "id": "pc-4-3-01",
          "sectionId": "pk-4-3",
          "kind": "theorem",
          "title": "带佩亚诺余项的泰勒公式",
          "brief": "$f$ 在 $x_0$ 处有 $n$ 阶导数，则 $f(x)=\\sum_{k=0}^n\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+o((x-x_0)^n)$。",
          "body": [
            "多项式部分 $T_n(x)$ 称泰勒多项式，$o((x-x_0)^n)$ 称佩亚诺余项。它只描述 $x\\to x_0$ 时的局部性态，故称局部泰勒公式。",
            "$x_0=0$ 时称麦克劳林公式：$f(x)=\\sum_{k=0}^n\\frac{f^{(k)}(0)}{k!}x^k+o(x^n)$。记忆口诀：“$k$ 阶导除以 $k$ 阶乘，再乘 $(x-x_0)$ 的 $k$ 次方”。"
          ],
          "formulas": [
            "f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+o\\bigl((x-x_0)^n\\bigr)\\quad(x\\to x_0)"
          ],
          "tips": [
            "证明用洛必达法则验证 $\\lim_{x\\to x_0}\\frac{f(x)-T_n(x)}{(x-x_0)^n}=0$。"
          ],
          "exampleIds": [
            "pe-4-3-01"
          ],
          "source": "main_06-3.pdf",
          "pages": "第 5–6 页",
          "figure": {
            "src": "/figures/taylor.svg",
            "caption": "带佩亚诺余项的泰勒公式：$f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+o((x-x_0)^n)$，图中为 $\\sin x$ 的多项式逼近。"
          }
        },
        {
          "id": "pc-4-3-02",
          "sectionId": "pk-4-3",
          "kind": "formula",
          "title": "常用麦克劳林展开",
          "brief": "熟记 $e^x$、$\\sin x$、$\\cos x$、$\\ln(1+x)$、$(1+x)^\\alpha$ 在 $x=0$ 处的展开。",
          "body": [
            "$\\sin x$ 只含奇次项、符号交替；$\\cos x$ 只含偶次项、符号交替；这与它们的奇偶性一致。$(1+x)^\\alpha$ 是牛顿二项展开式对任意实数 $\\alpha$ 的推广。"
          ],
          "formulas": [
            "e^x=1+x+\\frac{x^2}{2!}+\\cdots+\\frac{x^n}{n!}+o(x^n)",
            "\\sin x=x-\\frac{x^3}{3!}+\\frac{x^5}{5!}-\\cdots+(-1)^k\\frac{x^{2k+1}}{(2k+1)!}+o(x^{2k+2})",
            "\\cos x=1-\\frac{x^2}{2!}+\\frac{x^4}{4!}-\\cdots+(-1)^k\\frac{x^{2k}}{(2k)!}+o(x^{2k+1})",
            "\\ln(1+x)=x-\\frac{x^2}{2}+\\frac{x^3}{3}-\\cdots+(-1)^{n-1}\\frac{x^n}{n}+o(x^n)",
            "(1+x)^\\alpha=1+\\alpha x+\\frac{\\alpha(\\alpha-1)}{2!}x^2+\\cdots+\\frac{\\alpha(\\alpha-1)\\cdots(\\alpha-n+1)}{n!}x^n+o(x^n)"
          ],
          "exampleIds": [
            "pe-4-3-01",
            "pe-4-3-02"
          ],
          "source": "main_06-3.pdf",
          "pages": "第 7–8 页"
        },
        {
          "id": "pc-4-3-03",
          "sectionId": "pk-4-3",
          "kind": "theorem",
          "title": "局部泰勒展开的唯一性",
          "brief": "若 $f(x)=A_0+A_1(x-x_0)+\\cdots+A_n(x-x_0)^n+o((x-x_0)^n)$，则必有 $A_k=\\frac{f^{(k)}(x_0)}{k!}$。",
          "body": [
            "无论用什么方法得到的展开式，只要形如多项式加 $o((x-x_0)^n)$，其系数就一定是泰勒系数。因此可以把已知展开代入、相乘、复合来求新函数的展开。",
            "求 $\\frac00$ 型极限时，把分子分母展开到第一个非零项（同阶无穷小），相比洛必达往往更简便。"
          ],
          "formulas": [
            "A_k=\\frac{f^{(k)}(x_0)}{k!},\\quad k=0,1,\\dots,n"
          ],
          "exampleIds": [
            "pe-4-3-02",
            "pe-4-3-03"
          ],
          "source": "main_06-3.pdf",
          "pages": "第 9–11 页"
        }
      ],
      "examples": [
        {
          "id": "pe-4-3-01",
          "sectionId": "pk-4-3",
          "label": "例 1",
          "problem": "求 $y=\\sin x$ 在 $x=0$ 处的泰勒公式。",
          "solution": [
            "$(\\sin x)^{(n)}=\\sin\\left(x+\\frac{n\\pi}{2}\\right)$，故偶数阶导在 $0$ 处为 $0$，奇数阶 $(\\sin x)^{(2k+1)}\\big|_{0}=(-1)^k$。",
            "代入麦克劳林公式，偶次项消失、奇次项符号交替：$\\sin x=x-\\frac{x^3}{3!}+\\frac{x^5}{5!}-\\cdots+(-1)^k\\frac{x^{2k+1}}{(2k+1)!}+o(x^{2k+2})$。"
          ],
          "answer": "$\\sin x=x-\\dfrac{x^3}{3!}+\\dfrac{x^5}{5!}-\\cdots+(-1)^k\\dfrac{x^{2k+1}}{(2k+1)!}+o(x^{2k+2})$",
          "source": "main_06-3.pdf",
          "pages": "第 7 页"
        },
        {
          "id": "pe-4-3-02",
          "sectionId": "pk-4-3",
          "label": "例 2",
          "problem": "求 $y=e^{-x^2}$ 在 $x=0$ 处的泰勒公式。",
          "solution": [
            "在 $e^t=1+t+\\frac{t^2}{2!}+\\cdots+\\frac{t^n}{n!}+o(t^n)$ 中令 $t=-x^2$（$x\\to0$ 时 $t\\to0$）。",
            "得 $e^{-x^2}=1-x^2+\\frac{x^4}{2!}-\\cdots+\\frac{(-1)^n}{n!}x^{2n}+o(x^{2n})$。由唯一性定理这就是它的泰勒展开。"
          ],
          "answer": "$e^{-x^2}=1-x^2+\\dfrac{x^4}{2!}-\\cdots+\\dfrac{(-1)^n}{n!}x^{2n}+o(x^{2n})$",
          "source": "main_06-3.pdf",
          "pages": "第 10 页"
        },
        {
          "id": "pe-4-3-03",
          "sectionId": "pk-4-3",
          "label": "例 3",
          "problem": "求 $\\displaystyle\\lim_{x\\to0}\\frac{e^x-1-x-\\frac{x}{2}\\sin x}{\\sin x-x\\cos x}$。",
          "solution": [
            "分子分母都是 $x$ 的三阶无穷小，展开到 $x^3$ 项。分子：$\\left(1+x+\\frac{x^2}{2}+\\frac{x^3}{6}\\right)-1-x-\\frac{x}{2}\\left(x-\\frac{x^3}{6}\\right)=\\frac{x^3}{6}+o(x^3)$。",
            "分母：$\\left(x-\\frac{x^3}{6}\\right)-x\\left(1-\\frac{x^2}{2}\\right)=\\frac{x^3}{3}+o(x^3)$。",
            "故极限 $=\\dfrac{1/6}{1/3}=\\dfrac12$。"
          ],
          "answer": "$\\dfrac12$",
          "source": "main_06-3.pdf",
          "pages": "第 10–11 页"
        }
      ]
    },
    {
      "id": "pk-4-4",
      "chapterId": "pk-ch4",
      "number": "4.4",
      "title": "带拉格朗日余项的泰勒公式",
      "intro": "佩亚诺余项只定性描述误差，拉格朗日余项则给出误差的具体表达式，可用于精确的误差估计与函数值近似计算。它是拉格朗日中值定理的高阶推广。",
      "sources": [
        "main_06-4.pdf"
      ],
      "cards": [
        {
          "id": "pc-4-4-01",
          "sectionId": "pk-4-4",
          "kind": "theorem",
          "title": "泰勒中值定理（拉格朗日余项）",
          "brief": "$f$ 在 $(A,B)$ 内有 $n+1$ 阶导数，则 $f(x)=T_n(x)+\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-x_0)^{n+1}$，$\\xi$ 介于 $x_0$ 与 $x$ 之间。",
          "body": [
            "余项 $R_n(x)=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-x_0)^{n+1}$ 称拉格朗日余项。$n=0$ 时即拉格朗日中值定理，故本定理是其推广。",
            "证明对 $F(t)=f(t)-T_n(t)$ 与 $G(t)=(t-x_0)^{n+1}$ 反复使用柯西中值定理（共 $n+1$ 次）。"
          ],
          "formulas": [
            "f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-x_0)^{n+1}"
          ],
          "tips": [
            "与佩亚诺余项不同，这里需要知道 $f^{(n+1)}$ 的一般表达式以写出 $\\xi$ 处的值。"
          ],
          "exampleIds": [
            "pe-4-4-01"
          ],
          "source": "main_06-4.pdf",
          "pages": "第 4–5 页"
        },
        {
          "id": "pc-4-4-02",
          "sectionId": "pk-4-4",
          "kind": "method",
          "title": "误差估计与近似计算",
          "brief": "若 $|f^{(n+1)}|\\le M$，则 $|R_n(x)|\\le\\frac{M}{(n+1)!}|x-x_0|^{n+1}$，据此控制近似精度。",
          "body": [
            "各种初等函数数值表（三角函数表、对数表等）都据此计算。$e^x,\\sin x,\\cos x$ 的余项含阶乘分母，收敛快、误差小；$(1+x)^\\alpha$、$\\ln(1+x)$ 的余项相对较大。",
            "给定误差要求，解不等式 $\\frac{M}{(n+1)!}|x-x_0|^{n+1}<\\varepsilon$ 确定所需项数 $n$。"
          ],
          "formulas": [
            "|R_n(x)|\\le\\frac{M}{(n+1)!}|x-x_0|^{n+1},\\quad M=\\max|f^{(n+1)}|"
          ],
          "exampleIds": [
            "pe-4-4-01"
          ],
          "source": "main_06-4.pdf",
          "pages": "第 6–9 页"
        }
      ],
      "examples": [
        {
          "id": "pe-4-4-01",
          "sectionId": "pk-4-4",
          "label": "例 1",
          "problem": "在 $-\\frac\\pi4<x<\\frac\\pi4$ 上用带拉格朗日余项的泰勒公式计算 $\\sin x$，要使误差小于 $5\\times10^{-7}$，应取多少项？",
          "solution": [
            "$\\sin x=x-\\frac{x^3}{3!}+\\cdots+(-1)^{n-1}\\frac{x^{2n-1}}{(2n-1)!}+\\frac{(-1)^n\\cos\\xi}{(2n+1)!}x^{2n+1}$。",
            "误差 $\\le\\frac{|x|^{2n+1}}{(2n+1)!}\\le\\frac{(\\pi/4)^{2n+1}}{(2n+1)!}\\le\\frac{1}{(2n+1)!}$。",
            "取 $n=4$：误差 $\\le\\frac{(\\pi/4)^9}{9!}\\approx3.2\\times10^{-7}<5\\times10^{-7}$。即用 $x-\\frac{x^3}{3!}+\\frac{x^5}{5!}-\\frac{x^7}{7!}$（4 项）即可满足精度；若改用较粗的界 $\\frac{1}{(2n+1)!}$ 估计则得到 $n=5$，实际并不需要那么多项。"
          ],
          "answer": "取 $n=4$（展开到 $\\dfrac{x^7}{7!}$ 项）",
          "source": "main_06-4.pdf",
          "pages": "第 7 页"
        }
      ]
    },
    {
      "id": "pk-4-5",
      "chapterId": "pk-ch4",
      "number": "4.5",
      "title": "极值问题",
      "intro": "利用导数求函数的极值与最值：稳定点（导数为零）与不可导点是可能的极值点，用一阶导数符号变化或二阶导数判别。最值还须比较区间端点。",
      "sources": [
        "main_06-4.pdf"
      ],
      "cards": [
        {
          "id": "pc-4-5-01",
          "sectionId": "pk-4-5",
          "kind": "theorem",
          "title": "极值点的一阶必要条件（费马定理）",
          "brief": "若 $x_0$ 是 $f$ 的极值点且 $f$ 在 $x_0$ 可导，则 $f'(x_0)=0$。极值只可能出现在稳定点或不可导点。",
          "body": [
            "稳定点：$f'(x_0)=0$ 的点。但稳定点未必是极值点（如 $y=x^3$ 在 $x=0$）。不可导点也可能是极值点（如 $y=|x|$ 在 $x=0$ 取极小）。",
            "极值点要求双侧邻域，故闭区间端点天然不在极值点考虑范围内。求极值应先找出全部稳定点与不可导点，再逐一判别。"
          ],
          "formulas": [
            "f'(x_0)=0\\quad(\\text{可导极值点的必要条件})"
          ],
          "exampleIds": [
            "pe-4-5-01"
          ],
          "source": "main_06-4.pdf",
          "pages": "第 11–12 页"
        },
        {
          "id": "pc-4-5-02",
          "sectionId": "pk-4-5",
          "kind": "method",
          "title": "极值的两个充分判别法",
          "brief": "第一判别法看 $f'$ 在 $x_0$ 两侧的符号变化；第二判别法看 $f''(x_0)$ 的正负，$f''(x_0)=0$ 时失效。",
          "body": [
            "第一判别法：$f'$ 由正变负 → 极大；由负变正 → 极小；不变号 → 非极值。适用于不可导点。",
            "第二判别法：$f'(x_0)=0$ 且 $f''(x_0)<0$ → 极大；$f''(x_0)>0$ → 极小；$f''(x_0)=0$ 时无法判断，需回用第一判别法或更高阶导数（如 $f'''(x_0)\\ne0$ 则非极值）。"
          ],
          "formulas": [
            "f'(x_0)=0,\\ f''(x_0)<0\\Rightarrow\\text{极大};\\quad f''(x_0)>0\\Rightarrow\\text{极小}"
          ],
          "exampleIds": [
            "pe-4-5-01",
            "pe-4-5-02"
          ],
          "source": "main_06-4.pdf",
          "pages": "第 12–14 页"
        },
        {
          "id": "pc-4-5-03",
          "sectionId": "pk-4-5",
          "kind": "method",
          "title": "最值问题",
          "brief": "闭区间上连续函数的最值，在稳定点、不可导点与两端点处的函数值中比较取最大/最小。",
          "body": [
            "实际问题中若区间内只有一个极值点且由实际意义知最值存在，则该点即最值点，无需再判别。",
            "开区间或无穷区间上的最值需结合单调性与极限行为分析。"
          ],
          "exampleIds": [
            "pe-4-5-03"
          ],
          "source": "main_06-4.pdf",
          "pages": "第 14–15 页"
        }
      ],
      "examples": [
        {
          "id": "pe-4-5-01",
          "sectionId": "pk-4-5",
          "label": "例 1",
          "problem": "求 $f(x)=x^3-6x^2-15x+4$ 的极大值点与极小值点。",
          "solution": [
            "$f'(x)=3x^2-12x-15=3(x+1)(x-5)$，稳定点 $x=-1$ 与 $x=5$。$x<-1$ 及 $x>5$ 时 $f'>0$，$-1<x<5$ 时 $f'<0$。",
            "故 $x=-1$ 为极大值点，$x=5$ 为极小值点。用二阶判别验证：$f''(x)=6x-12$，$f''(-1)=-18<0$（极大），$f''(5)=18>0$（极小），结论一致。"
          ],
          "answer": "极大值点 $x=-1$，极小值点 $x=5$",
          "source": "main_06-4.pdf",
          "pages": "第 12 页"
        },
        {
          "id": "pe-4-5-02",
          "sectionId": "pk-4-5",
          "label": "例 2",
          "problem": "研究 $f(x)=x^3 e^{-x}$ 的极值点。",
          "solution": [
            "$f'(x)=(3x^2-x^3)e^{-x}=x^2(3-x)e^{-x}$，稳定点 $x=0$ 与 $x=3$。$f''(x)=(x^3-6x^2+6x)e^{-x}$。",
            "$f''(3)=-9e^{-3}<0$，由第二判别法 $x=3$ 是极大值点。",
            "$f''(0)=0$ 无法判断，求三阶导 $f'''(x)=(-x^3+9x^2-18x+6)e^{-x}$，$f'''(0)=6>0$，故 $x=0$ 不是极值点。"
          ],
          "answer": "$x=3$ 为极大值点；$x=0$ 不是极值点",
          "source": "main_06-4.pdf",
          "pages": "第 15 页"
        },
        {
          "id": "pe-4-5-03",
          "sectionId": "pk-4-5",
          "label": "例 3",
          "problem": "求 $f(x)=(x-1)\\sqrt[3]{x^2}$ 在 $[-1,1]$ 上的最大值与最小值。",
          "solution": [
            "$f'(x)=x^{2/3}+(x-1)\\cdot\\frac{2}{3}x^{-1/3}=\\dfrac{5x-2}{3x^{1/3}}$。稳定点 $x=\\frac25$，不可导点 $x=0$，端点 $x=\\pm1$。",
            "各点函数值：$f\\!\\left(\\frac25\\right)=-\\frac35\\sqrt[3]{\\frac{4}{25}}$，$f(0)=0$，$f(-1)=-2$，$f(1)=0$。",
            "比较得最大值 $0$（在 $x=0$ 与 $x=1$ 取得），最小值 $-2$（在 $x=-1$ 取得）。"
          ],
          "answer": "最大值 $0$（$x=0,1$），最小值 $-2$（$x=-1$）",
          "source": "main_06-4.pdf",
          "pages": "第 15 页"
        }
      ]
    },
    {
      "id": "pk-4-6",
      "chapterId": "pk-ch4",
      "number": "4.6",
      "title": "函数的凸凹性与函数作图",
      "intro": "用二阶导数判断曲线的凸凹与拐点，结合渐近线、单调性、极值等信息描绘函数图形。注意本讲义的凸凹命名与部分教材相反，应以曲线与切线的上下位置（开口方向）为准。",
      "sources": [
        "main_06-4.pdf"
      ],
      "cards": [
        {
          "id": "pc-4-6-01",
          "sectionId": "pk-4-6",
          "kind": "definition",
          "title": "凸凹性与二阶判别",
          "brief": "本讲义约定：曲线在切线上方称向下凸（简称凹，$f''>0$）；在切线下方称向上凸（简称凸，$f''<0$）。",
          "body": [
            "定义以曲线与其切线的上下位置关系刻画凸凹。$f''(x)>0$ 时曲线位于切线上方（向下凸/凹，开口向上）；$f''(x)<0$ 时位于切线下方（向上凸/凸，开口向下）。这是二阶充要条件。",
            "英文 convex 对应这里的“向下凸（凹）”，concave 对应“向上凸（凸）”。向下凸函数的极小值点即最小值点，这一性质在机器学习中很核心。"
          ],
          "formulas": [
            "f''(x)>0\\Rightarrow\\text{向下凸(凹)};\\quad f''(x)<0\\Rightarrow\\text{向上凸(凸)}"
          ],
          "tips": [
            "命名约定各教材不一：同济版把 $f''>0$ 称“凹”，也有教材称“凸”。判定时以 $f''$ 符号与开口方向为准，不要死记名称。"
          ],
          "exampleIds": [
            "pe-4-6-01"
          ],
          "source": "main_06-4.pdf",
          "pages": "第 18–19 页",
          "figure": {
            "src": "/figures/convex.svg",
            "caption": "凸凹性与二阶判别：$f''>0$ 为凹、$f''<0$ 为凸，弦与弧的上下关系随之确定。"
          }
        },
        {
          "id": "pc-4-6-02",
          "sectionId": "pk-4-6",
          "kind": "definition",
          "title": "拐点",
          "brief": "曲线两侧凸凹性相反的点称拐点。二阶导连续时拐点必满足 $f''(c)=0$，但 $f''(c)=0$ 未必是拐点。",
          "body": [
            "拐点的二阶必要条件：$f''$ 连续且 $c$ 为拐点，则 $f''(c)=0$。反之不真，如 $y=x^4$ 在 $x=0$ 处 $f''=0$ 却不是拐点。",
            "充分判别：若 $f''(c)=0$ 且 $f'''(c)\\ne0$，则 $c$ 必为拐点（$f''$ 在 $c$ 两侧变号）。"
          ],
          "formulas": [
            "f''(c)=0\\ (\\text{必要});\\quad f''(c)=0,\\ f'''(c)\\ne0\\Rightarrow\\text{拐点}"
          ],
          "exampleIds": [
            "pe-4-6-01"
          ],
          "source": "main_06-4.pdf",
          "pages": "第 20–21 页"
        },
        {
          "id": "pc-4-6-03",
          "sectionId": "pk-4-6",
          "kind": "method",
          "title": "渐近线",
          "brief": "水平渐近线看 $x\\to\\infty$ 的极限，垂直渐近线看函数趋于无穷的点，斜渐近线 $y=ax+b$ 由两个极限确定。",
          "body": [
            "斜渐近线：$a=\\lim_{x\\to\\infty}\\frac{f(x)}{x}$，$b=\\lim_{x\\to\\infty}(f(x)-ax)$，二者都存在时 $y=ax+b$ 为渐近线（$a=0$ 为水平，$a\\ne0$ 为斜）。少一个极限存在都不行。",
            "垂直渐近线：$\\lim_{x\\to c}f(x)=\\infty$ 则 $x=c$ 为垂直渐近线。如 $y=e^x$、$y=x+\\sin x$ 在 $x\\to+\\infty$ 时都没有渐近线。"
          ],
          "formulas": [
            "a=\\lim_{x\\to\\infty}\\frac{f(x)}{x},\\qquad b=\\lim_{x\\to\\infty}\\bigl(f(x)-ax\\bigr)"
          ],
          "exampleIds": [
            "pe-4-6-02"
          ],
          "source": "main_06-4.pdf",
          "pages": "第 22–23 页"
        },
        {
          "id": "pc-4-6-04",
          "sectionId": "pk-4-6",
          "kind": "method",
          "title": "函数作图的一般步骤",
          "brief": "定域与间断/不可导点→求 $f'$ 定稳定点单调极值→求 $f''$ 定凸凹拐点→研究 $x\\to\\infty$ 趋势与渐近线→描点连线。",
          "body": [
            "先确定定义域、连续性与可导性，标出间断点与不可导点；求一阶导定单调区间与极值，求二阶导定凸凹区间与拐点；再研究无穷远处趋势并画出渐近线；必要时补充特殊点，最后光滑连线。"
          ],
          "exampleIds": [
            "pe-4-6-03"
          ],
          "source": "main_06-4.pdf",
          "pages": "第 24–25 页"
        }
      ],
      "examples": [
        {
          "id": "pe-4-6-01",
          "sectionId": "pk-4-6",
          "label": "例 1",
          "problem": "设 $y=ax^3+bx^2+cx+d$（$a>0$），研究其凸凹性区间与拐点。",
          "solution": [
            "$y''=6ax+2b$。当 $x>-\\frac{b}{3a}$ 时 $y''>0$，当 $x<-\\frac{b}{3a}$ 时 $y''<0$。",
            "故在 $\\left(-\\infty,-\\frac{b}{3a}\\right)$ 上向上凸，在 $\\left(-\\frac{b}{3a},+\\infty\\right)$ 上向下凸。",
            "$x=-\\frac{b}{3a}$ 两侧凸凹性相反，是拐点。"
          ],
          "answer": "向上凸 $\\left(-\\infty,-\\frac{b}{3a}\\right)$，向下凸 $\\left(-\\frac{b}{3a},+\\infty\\right)$，拐点 $x=-\\frac{b}{3a}$",
          "source": "main_06-4.pdf",
          "pages": "第 20 页"
        },
        {
          "id": "pe-4-6-02",
          "sectionId": "pk-4-6",
          "label": "例 2",
          "problem": "求曲线 $y=\\dfrac{x^3+x+1}{(x+1)^2}$ 的渐近线。",
          "solution": [
            "斜渐近线：$a=\\lim_{x\\to+\\infty}\\frac{f(x)}{x}=\\lim_{x\\to+\\infty}\\frac{x^3+x+1}{x(x+1)^2}=1$。",
            "$b=\\lim_{x\\to+\\infty}(f(x)-x)=\\lim_{x\\to+\\infty}\\frac{-2x^2+1}{(x+1)^2}=-2$，故斜渐近线 $y=x-2$。",
            "又 $\\lim_{x\\to-1}f(x)=-\\infty$，故 $x=-1$ 是垂直渐近线。"
          ],
          "answer": "斜渐近线 $y=x-2$，垂直渐近线 $x=-1$",
          "source": "main_06-4.pdf",
          "pages": "第 23 页"
        },
        {
          "id": "pe-4-6-03",
          "sectionId": "pk-4-6",
          "label": "例 3",
          "problem": "作函数 $y=\\dfrac{x^2}{x-1}$ 的简图。",
          "solution": [
            "$x=1$ 处无定义，$\\lim_{x\\to1^+}f=+\\infty$、$\\lim_{x\\to1^-}f=-\\infty$，故 $x=1$ 为垂直渐近线。",
            "$y'=\\dfrac{x(x-2)}{(x-1)^2}$，稳定点 $x=0$（极大值 $0$）与 $x=2$（极小值 $4$）。$y''=\\dfrac{2}{(x-1)^3}$，$x>1$ 向下凸、$x<1$ 向上凸。",
            "斜渐近线：$\\lim_{x\\to\\infty}\\frac{f(x)}{x}=1$，$\\lim_{x\\to\\infty}(f(x)-x)=\\lim_{x\\to\\infty}\\frac{x}{x-1}=1$，故 $y=x+1$。综合单调、凸凹、极值与渐近线描图。"
          ],
          "answer": "垂直渐近线 $x=1$，斜渐近线 $y=x+1$；极大 $0$（$x=0$），极小 $4$（$x=2$）",
          "source": "main_06-4.pdf",
          "pages": "第 24–25 页"
        }
      ]
    }
  ]
}
