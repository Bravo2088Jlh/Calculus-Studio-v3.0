import type { CourseChapter } from '../types'

export const ch12: CourseChapter = {
  "id": "tj-ch12",
  "number": 12,
  "title": "无穷级数",
  "subtitle": "常数项级数审敛、幂级数展开与傅里叶级数",
  "sections": [
    {
      "id": "tj-12-1",
      "chapterId": "tj-ch12",
      "number": "12.1",
      "title": "常数项级数的概念与性质",
      "intro": "级数收敛的定义、必要条件、基本性质与基准级数。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-12-1-01",
          "sectionId": "tj-12-1",
          "kind": "definition",
          "title": "常数项级数的概念与性质",
          "brief": "部分和数列收敛则级数收敛；收敛必要条件 $u_n\\to0$；几何级数与 p-级数是基准。",
          "body": [
            "定义：$\\sum_{n=1}^\\infty u_n$，部分和 $s_n=\\sum_{k=1}^n u_k$。若 $\\lim s_n=s$ 存在则级数收敛于 $s$，否则发散。",
            "必要条件：收敛 $\\Rightarrow\\lim_{n\\to\\infty}u_n=0$（不满足必发散；满足未必收敛，如调和级数 $\\sum\\frac1n$）。",
            "基准级数：几何级数 $\\sum aq^{n-1}$（首项 $a\\ne0$）当 $|q|<1$ 收敛于 $\\frac{a}{1-q}$、$|q|\\ge1$ 发散（$a=0$ 时全零级数恒收敛）；p-级数 $\\sum\\frac1{n^p}$ 当 $p>1$ 收敛、$p\\le1$ 发散。"
          ],
          "formulas": [
            "\\sum_{n=1}^\\infty aq^{n-1}=\\frac{a}{1-q}\\ (|q|<1)"
          ],
          "tips": [
            "$u_n\\not\\to0$ 必发散（最快判别）；$u_n\\to0$ 未必收敛（调和级数反例）。"
          ],
          "exampleIds": [
            "te-12-1-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§12.1"
        }
      ],
      "examples": [
        {
          "id": "te-12-1-01",
          "sectionId": "tj-12-1",
          "label": "例 1",
          "problem": "判断级数 $\\sum_{n=1}^\\infty\\frac{1}{n(n+1)}$ 的敛散性，若收敛求其和。",
          "solution": [
            "裂项 $\\frac{1}{n(n+1)}=\\frac1n-\\frac1{n+1}$。",
            "部分和 $s_n=\\left(1-\\frac12\\right)+\\left(\\frac12-\\frac13\\right)+\\cdots+\\left(\\frac1n-\\frac1{n+1}\\right)=1-\\frac1{n+1}$。",
            "$\\lim_{n\\to\\infty}s_n=1$，故级数收敛，和为 1。"
          ],
          "answer": "收敛，和为 1。",
          "source": "同济《高等数学》（下册）",
          "pages": "§12.1"
        }
      ]
    },
    {
      "id": "tj-12-2",
      "chapterId": "tj-ch12",
      "number": "12.2",
      "title": "常数项级数的审敛法",
      "intro": "正项级数的比较、比值、根值、积分判别法；交错级数与绝对/条件收敛。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-12-2-01",
          "sectionId": "tj-12-2",
          "kind": "method",
          "title": "正项级数审敛法",
          "brief": "比较法、比值法（达朗贝尔）、根值法（柯西）、积分判别法；以 p-级数与几何级数为基准。",
          "body": [
            "比较法：$u_n\\le v_n$，$\\sum v_n$ 收敛 $\\Rightarrow\\sum u_n$ 收敛；极限形式 $\\lim\\frac{u_n}{v_n}=l\\in(0,+\\infty)$ 时同敛散。",
            "比值法：$\\lim\\frac{u_{n+1}}{u_n}=\\rho$，$\\rho<1$ 收敛、$\\rho>1$ 发散、$\\rho=1$ 失效（含阶乘常用）。根值法：$\\lim\\sqrt[n]{u_n}=\\rho$ 同理（含 $n$ 次幂常用）。",
            "积分判别法：$u_n=f(n)$，$f$ 单调递减非负，则 $\\sum u_n$ 与 $\\int_1^\\infty f(x)dx$ 同敛散。"
          ],
          "formulas": [
            "\\lim\\frac{u_{n+1}}{u_n}=\\rho:\\ \\rho<1\\text{ 收敛},\\ \\rho>1\\text{ 发散}"
          ],
          "tips": [
            "审敛阶梯：先验 $u_n\\to0$ → 含阶乘用比值、含 $n$ 次幂用根值 → 失效则与 p-级数比较或积分判别。"
          ],
          "exampleIds": [
            "te-12-2-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§12.2"
        },
        {
          "id": "tc-12-2-02",
          "sectionId": "tj-12-2",
          "kind": "method",
          "title": "交错级数与绝对收敛",
          "brief": "莱布尼茨判别法（单调递减趋于0）；绝对收敛可重排，条件收敛重排可变和。",
          "body": [
            "交错级数 $\\sum(-1)^{n-1}u_n$（$u_n>0$）：若 $u_n$ 单调递减且 $u_n\\to0$，则收敛（莱布尼茨），余项 $|r_n|\\le u_{n+1}$。",
            "绝对收敛：$\\sum|u_n|$ 收敛 $\\Rightarrow\\sum u_n$ 收敛（可任意重排，和不变）。",
            "条件收敛：$\\sum|u_n|$ 发散但 $\\sum u_n$ 收敛（重排可改变和——黎曼重排定理）。"
          ],
          "formulas": [
            "\\sum(-1)^{n-1}u_n:\\ u_n\\downarrow 0\\Rightarrow\\text{收敛}"
          ],
          "tips": [
            "绝对收敛必收敛且可重排；条件收敛重排可能变和。交错级数只需单调递减+趋于0。"
          ],
          "exampleIds": [
            "te-12-2-02"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§12.2"
        }
      ],
      "examples": [
        {
          "id": "te-12-2-01",
          "sectionId": "tj-12-2",
          "label": "例 1",
          "problem": "判断级数 $\\sum_{n=1}^\\infty\\frac{n}{2^n}$ 的敛散性。",
          "solution": [
            "$u_n=\\frac{n}{2^n}\\to0$，必要条件满足。",
            "比值法：$\\lim\\frac{u_{n+1}}{u_n}=\\lim\\frac{n+1}{2^{n+1}}\\cdot\\frac{2^n}{n}=\\lim\\frac{n+1}{2n}=\\frac12<1$。",
            "故级数收敛。"
          ],
          "answer": "收敛。",
          "source": "同济《高等数学》（下册）",
          "pages": "§12.2"
        },
        {
          "id": "te-12-2-02",
          "sectionId": "tj-12-2",
          "label": "例 2",
          "problem": "判断 $\\sum_{n=1}^\\infty\\frac{(-1)^{n-1}}{n}$ 是绝对收敛还是条件收敛。",
          "solution": [
            "交错级数，$u_n=\\frac1n$ 单调递减趋于0，由莱布尼茨判别法收敛。",
            "但 $\\sum|u_n|=\\sum\\frac1n$ 是调和级数，发散。",
            "故为条件收敛。"
          ],
          "answer": "条件收敛。",
          "source": "同济《高等数学》（下册）",
          "pages": "§12.2"
        }
      ]
    },
    {
      "id": "tj-12-3",
      "chapterId": "tj-ch12",
      "number": "12.3",
      "title": "幂级数",
      "intro": "幂级数的收敛半径、收敛域与逐项求导积分运算。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-12-3-01",
          "sectionId": "tj-12-3",
          "kind": "formula",
          "title": "幂级数的收敛半径与运算",
          "brief": "$\\sum a_n(x-x_0)^n$ 收敛半径 $R=1/\\limsup\\sqrt[n]{|a_n|}$；收敛区间内可逐项求导积分（$R$ 不变），端点单独判。",
          "body": [
            "幂级数 $\\sum_{n=0}^\\infty a_n(x-x_0)^n$：$|x-x_0|<R$ 绝对收敛，$|x-x_0|>R$ 发散。",
            "收敛半径：$R=1/\\limsup\\limits_{n\\to\\infty}\\sqrt[n]{|a_n|}$（按约定处理 $0$ 与 $\\infty$）；当相应商最终有定义且极限存在时，也可用 $R=\\lim\\limits_{n\\to\\infty}\\left|\\frac{a_n}{a_{n+1}}\\right|$。",
            "运算：收敛区间内逐项求导 $(\\sum a_nx^n)'=\\sum na_nx^{n-1}$、逐项积分 $\\int\\sum a_nx^n dx=\\sum\\frac{a_n}{n+1}x^{n+1}+C$，$R$ 不变；端点须单独判断。"
          ],
          "formulas": [
            "R=\\frac{1}{\\limsup\\limits_{n\\to\\infty}\\sqrt[n]{|a_n|}}"
          ],
          "tips": [
            "收敛半径给开区间，端点须单独代入判断；逐项求导积分不改变 $R$，但端点敛散性可能改变。"
          ],
          "exampleIds": [
            "te-12-3-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§12.3",
          "figure": {
            "src": "/figures/convergence.svg",
            "caption": "幂级数收敛半径 $R=\\frac{1}{\\limsup\\sqrt[n]{|a_n|}}$，开区间 $(x_0-R,x_0+R)$ 内绝对收敛、外发散，端点须单独判断。"
          }
        }
      ],
      "examples": [
        {
          "id": "te-12-3-01",
          "sectionId": "tj-12-3",
          "label": "例 1",
          "problem": "求幂级数 $\\sum_{n=1}^\\infty\\frac{x^n}{n}$ 的收敛半径与收敛域。",
          "solution": [
            "$a_n=\\frac1n$，$R=\\lim\\frac{a_n}{a_{n+1}}=\\lim\\frac{n+1}{n}=1$。",
            "端点 $x=1$：$\\sum\\frac1n$ 调和级数发散；$x=-1$：$\\sum\\frac{(-1)^n}{n}$ 交错级数收敛。",
            "收敛域 $[-1,1)$。"
          ],
          "answer": "$R=1$，收敛域 $[-1,1)$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§12.3"
        }
      ]
    },
    {
      "id": "tj-12-4",
      "chapterId": "tj-ch12",
      "number": "12.4",
      "title": "函数展开成幂级数",
      "intro": "泰勒/麦克劳林级数；直接法与间接法及常用展开式。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-12-4-01",
          "sectionId": "tj-12-4",
          "kind": "method",
          "title": "泰勒/麦克劳林展开",
          "brief": "$f(x)=\\sum\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n$；间接法利用已知展开式做代数/微积分运算更高效。",
          "body": [
            "泰勒级数 $f(x)=\\sum_{n=0}^\\infty\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n$；$x_0=0$ 为麦克劳林级数。",
            "直接法：求各阶导数定系数；间接法：利用已知展开式（$e^x,\\sin x,\\cos x,\\frac1{1-x},\\ln(1+x)$ 等）经代入、四则、逐项求导积分得到。",
            "常用：$e^x=\\sum\\frac{x^n}{n!}$（$\\mathbb{R}$）；$\\frac1{1-x}=\\sum x^n$（$(-1,1)$）；$\\ln(1+x)=\\sum_{n=1}^\\infty(-1)^{n-1}\\frac{x^n}{n}$（$(-1,1]$）。"
          ],
          "formulas": [
            "e^x=\\sum_{n=0}^\\infty\\frac{x^n}{n!}",
            "\\ln(1+x)=\\sum_{n=1}^\\infty(-1)^{n-1}\\frac{x^n}{n}"
          ],
          "tips": [
            "间接法（套用已知展开+运算）远比直接求高阶导高效；展开后注明收敛域。"
          ],
          "exampleIds": [
            "te-12-4-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§12.4",
          "figure": {
            "src": "/figures/taylor.svg",
            "caption": "函数展开为幂级数：$f(x)=\\sum_{n=0}^{\\infty}\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n$，图中为 $\\sin x$ 的麦克劳林逼近。"
          }
        }
      ],
      "examples": [
        {
          "id": "te-12-4-01",
          "sectionId": "tj-12-4",
          "label": "例 1",
          "problem": "将 $f(x)=\\frac{1}{1+x^2}$ 展开为 $x$ 的幂级数。",
          "solution": [
            "利用 $\\frac1{1-t}=\\sum_{n=0}^\\infty t^n$（$|t|<1$），令 $t=-x^2$。",
            "$\\frac1{1+x^2}=\\sum_{n=0}^\\infty(-x^2)^n=\\sum_{n=0}^\\infty(-1)^n x^{2n}$。",
            "收敛条件 $|-x^2|<1$ 即 $|x|<1$，收敛域 $(-1,1)$。"
          ],
          "answer": "$\\sum_{n=0}^\\infty(-1)^n x^{2n}$，收敛域 $(-1,1)$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§12.4"
        }
      ]
    },
    {
      "id": "tj-12-5",
      "chapterId": "tj-ch12",
      "number": "12.5",
      "title": "傅里叶级数",
      "intro": "周期函数的傅里叶展开、正弦/余弦级数与狄利克雷收敛定理。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-12-5-01",
          "sectionId": "tj-12-5",
          "kind": "formula",
          "title": "傅里叶级数",
          "brief": "周期 $2\\pi$ 函数展为 $\\frac{a_0}2+\\sum(a_n\\cos nx+b_n\\sin nx)$；奇函数→正弦级数、偶函数→余弦级数。",
          "body": [
            "周期 $2\\pi$：$f(x)=\\frac{a_0}{2}+\\sum_{n=1}^\\infty(a_n\\cos nx+b_n\\sin nx)$，$a_n=\\frac1\\pi\\int_{-\\pi}^\\pi f(x)\\cos nx\\,dx$，$b_n=\\frac1\\pi\\int_{-\\pi}^\\pi f(x)\\sin nx\\,dx$。",
            "奇函数 $a_n=0$ 展为正弦级数；偶函数 $b_n=0$ 展为余弦级数。系数公式源于三角函数的正交性。",
            "狄利克雷收敛定理：满足条件（分段单调、有限个第一类间断点）时，级数在连续点收敛于 $f(x)$，间断点收敛于 $\\frac{f(x^+)+f(x^-)}2$。周期 $2l$ 时把 $nx$ 换为 $\\frac{n\\pi x}{l}$。"
          ],
          "formulas": [
            "a_n=\\frac1\\pi\\int_{-\\pi}^\\pi f(x)\\cos nx\\,dx",
            "b_n=\\frac1\\pi\\int_{-\\pi}^\\pi f(x)\\sin nx\\,dx"
          ],
          "tips": [
            "奇函数→正弦级数、偶函数→余弦级数；间断点收敛于左右极限平均值；周期 $2l$ 中 $l$ 是半周期。"
          ],
          "exampleIds": [
            "te-12-5-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§12.5",
          "figure": {
            "src": "/figures/fourier.svg",
            "caption": "傅里叶级数 $f(x)=\\frac{a_0}{2}+\\sum(a_n\\cos nx+b_n\\sin nx)$：奇函数展开为正弦级数，间断点处出现吉布斯过冲。"
          }
        }
      ],
      "examples": [
        {
          "id": "te-12-5-01",
          "sectionId": "tj-12-5",
          "label": "例 1",
          "problem": "将 $f(x)=x$（$-\\pi<x<\\pi$，周期 $2\\pi$）展开为傅里叶级数。",
          "solution": [
            "$f(x)=x$ 是奇函数，$a_n=0$，只含正弦项。",
            "$b_n=\\frac1\\pi\\int_{-\\pi}^\\pi x\\sin nx\\,dx=\\frac2\\pi\\int_0^\\pi x\\sin nx\\,dx$。分部积分得 $\\frac2\\pi\\cdot\\frac{-\\pi\\cos n\\pi}{n}=\\frac{2(-1)^{n+1}}{n}$。",
            "故 $x=2\\sum_{n=1}^\\infty\\frac{(-1)^{n+1}}{n}\\sin nx$（$-\\pi<x<\\pi$）。"
          ],
          "answer": "$x=2\\sum_{n=1}^\\infty\\frac{(-1)^{n+1}}{n}\\sin nx$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§12.5"
        }
      ]
    }
  ]
}
