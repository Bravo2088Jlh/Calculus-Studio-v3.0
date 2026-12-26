import type { SectionEnhancementMap } from '../types'

export const tjCh12: SectionEnhancementMap = {
  "tj-12-1": {
    cards: [
      {
        id: "tc-tj-12-1-x1",
        sectionId: "tj-12-1",
        kind: "theorem",
        title: "收敛级数的基本性质",
        brief: "线性、去掉有限项不改变敛散性、加括号仍收敛；但去括号（拆项）可能破坏收敛。",
        body: [
          "线性：若 $\\sum u_n$、$\\sum v_n$ 都收敛，则 $\\sum(\\alpha u_n+\\beta v_n)$ 收敛，和为 $\\alpha\\sum u_n+\\beta\\sum v_n$；若一个收敛、一个发散，则和级数必发散。",
          "去掉、增加或改变有限项不改变级数的敛散性，但会改变和的值；因此判断敛散性时可以把前若干项直接丢弃。",
          "收敛级数任意加括号后仍收敛且和不变；反之不成立：$\\sum(-1)^{n-1}$ 按两项加括号得 $\\sum 0$ 收敛，而原级数发散。"
        ],
        formulas: [
          "\\sum_{n=1}^\\infty\\left(\\alpha u_n+\\beta v_n\\right)=\\alpha\\sum_{n=1}^\\infty u_n+\\beta\\sum_{n=1}^\\infty v_n"
        ],
        tips: [
          "加括号只能把收敛性变松不能变紧：括号级数收敛推不出原级数收敛，反之才成立。"
        ],
        tags: ["core"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-12-1-x2",
        sectionId: "tj-12-1",
        kind: "corollary",
        title: "柯西收敛准则与必要条件的位置",
        brief: "级数收敛等价于部分和满足柯西条件；$u_n\\to0$ 只是必要条件，不能用来判收敛。",
        body: [
          "柯西准则：$\\sum u_n$ 收敛的充要条件是，对任意 $\\varepsilon>0$ 存在 $N$，当 $n>N$ 时对一切正整数 $p$ 都有 $|u_{n+1}+\\cdots+u_{n+p}|<\\varepsilon$。",
          "令 $p=1$ 即得必要条件 $u_n\\to0$。必要性只给出否证工具：$u_n$ 不趋于零则必发散；$u_n\\to0$ 时毫无结论（调和级数）。",
          "用法：证发散常取一段特殊截段。如对调和级数取 $p=n$，则 $\\sum_{k=n+1}^{2n}\\frac1k>n\\cdot\\frac{1}{2n}=\\frac12$，违背柯西条件。"
        ],
        formulas: [
          "\\left|u_{n+1}+u_{n+2}+\\cdots+u_{n+p}\\right|<\\varepsilon\\quad(\\text{柯西条件})"
        ],
        tips: [
          "柯西条件要求对一切 $p$ 成立；只要能找到一列违反它的截段，就足以断定发散。"
        ],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-12-1-x3",
        sectionId: "tj-12-1",
        kind: "formula",
        title: "调和级数发散的两种证法",
        brief: "$s_{2^m}\\ge1+\\frac m2$ 说明部分和无界；这是判定 $p\\le1$ 时发散的基本标尺。",
        body: [
          "分组证法：把第 $2^{m-1}+1$ 项到第 $2^m$ 项归为一组，共 $2^{m-1}$ 项，每项不小于 $\\frac{1}{2^m}$，故该组之和不小于 $\\frac12$。",
          "于是 $s_{2^m}\\ge1+\\frac m2$，随 $m$ 增大趋于无穷，部分和无界，级数发散。",
          "同一思路可判 $p$-级数：$p\\le1$ 时 $\\frac{1}{n^p}\\ge\\frac1n$，由比较法发散；$p>1$ 时用积分判别法 $\\int_1^{+\\infty}\\frac{dx}{x^p}$ 收敛得级数收敛。"
        ],
        formulas: [
          "s_{2^m}\\ge1+\\frac m2\\ \\Longrightarrow\\ \\sum_{n=1}^\\infty\\frac1n\\ \\text{发散}"
        ],
        tips: [
          "调和级数是判定必要条件的标准反例，务必记住它发散这一结论。"
        ],
        tags: ["core"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-12-1-x4",
        sectionId: "tj-12-1",
        kind: "method",
        title: "求级数和的三类方法",
        brief: "裂项相消、等比求和、错位相减；拆成两个级数相减时必须先确认两者都收敛。",
        body: [
          "裂项：若 $u_n=b_n-b_{n+1}$，则 $s_n=b_1-b_{n+1}$，和等于 $b_1-\\lim_{n\\to\\infty}b_{n+1}$，如 $\\sum\\frac{1}{n(n+1)}=1$。",
          "等比：$\\sum aq^{n-1}=\\frac{a}{1-q}$（$|q|<1$）；若通项是多项式乘等比，用错位相减把中间项化成等比数列。",
          "拆项的合法性：只有在拆出的两个级数都收敛时才能写 $\\sum(u_n-v_n)=\\sum u_n-\\sum v_n$。如 $\\sum\\frac{1}{n(n+1)}$ 若拆成 $\\sum\\frac1n-\\sum\\frac1{n+1}$（两级数都发散）就得不到正确答案，必须先算部分和。"
        ],
        formulas: [
          "\\sum_{n=1}^\\infty\\frac{1}{n(n+1)}=1,\\qquad \\sum_{n=1}^\\infty aq^{n-1}=\\frac{a}{1-q}\\ (|q|<1)"
        ],
        tips: [
          "把通项拆成两项相减前，先问一句：这两个级数各自收敛吗？"
        ],
        exampleIds: ["te-tj-12-1-x2"],
        source: "同济第七版·内容补强"
      }
    ],
    examples: [
      {
        id: "te-tj-12-1-x1",
        sectionId: "tj-12-1",
        label: "例 2",
        problem: "判断级数 $\\sum_{n=1}^\\infty\\ln\\dfrac{n+1}{n}$ 的敛散性。",
        approach: [
          "观察通项可写成两个对数之差，属裂项结构。",
          "写出部分和 $s_n$ 的封闭形式。",
          "取极限判断部分和是否收敛。"
        ],
        solution: [
          "$u_n=\\ln\\frac{n+1}{n}=\\ln(n+1)-\\ln n$。",
          "部分和 $s_n=\\sum_{k=1}^n\\left(\\ln(k+1)-\\ln k\\right)$，相邻项相消。",
          "得 $s_n=\\ln(n+1)-\\ln1=\\ln(n+1)$。",
          "当 $n\\to\\infty$ 时 $\\ln(n+1)\\to+\\infty$，部分和无界。",
          "故级数发散，且无和可言。",
          "注意 $u_n=\\ln(1+\\frac1n)\\to0$ 却仍发散，正说明 $u_n\\to0$ 只是必要条件。"
        ],
        answer: "发散（$s_n=\\ln(n+1)\\to+\\infty$）。",
        keyMethod: "裂项后写出部分和的封闭形式，再由极限判断敛散。",
        commonError: "见 $u_n\\to0$ 就判收敛；或把 $\\ln\\frac{n+1}{n}$ 误当作 $\\frac{n+1}{n}$ 处理。",
        knowledgePoints: ["求级数和的三类方法", "柯西收敛准则与必要条件的位置"],
        source: "同济第七版·内容补强"
      },
      {
        id: "te-tj-12-1-x2",
        sectionId: "tj-12-1",
        label: "例 3",
        problem: "求 $\\sum_{n=1}^\\infty\\dfrac{2n-1}{2^n}$ 的和。",
        approach: [
          "通项是多项式乘等比，用错位相减。",
          "写出 $s_n$ 与 $\\frac12s_n$，相减后中间项成等比数列。",
          "求和后令 $n\\to\\infty$ 取极限。"
        ],
        solution: [
          "记 $s_n=\\sum_{k=1}^n\\frac{2k-1}{2^k}$，则 $\\frac12s_n=\\sum_{k=1}^n\\frac{2k-1}{2^{k+1}}=\\sum_{k=2}^{n+1}\\frac{2k-3}{2^k}$。",
          "相减：$\\frac12s_n=\\frac12+\\sum_{k=2}^{n}\\frac{(2k-1)-(2k-3)}{2^k}-\\frac{2n-1}{2^{n+1}}$。",
          "其中 $\\sum_{k=2}^n\\frac{2}{2^k}=\\sum_{j=1}^{n-1}\\frac{1}{2^j}=1-\\frac{1}{2^{n-1}}$。",
          "故 $\\frac12s_n=\\frac12+1-\\frac{1}{2^{n-1}}-\\frac{2n-1}{2^{n+1}}=\\frac32-\\frac{1}{2^{n-1}}-\\frac{2n-1}{2^{n+1}}$。",
          "令 $n\\to\\infty$，后两项都趋于 $0$，得 $\\frac12\\lim_{n\\to\\infty}s_n=\\frac32$。",
          "故 $\\lim s_n=3$，级数收敛且和为 $3$。"
        ],
        answer: "收敛，和为 $3$。",
        keyMethod: "错位相减把多项式系数消去，中间项化为等比数列求和。",
        commonError: "相减时漏掉首项 $\\frac12$ 或末项 $-\\frac{2n-1}{2^{n+1}}$；最后忘记把 $\\frac12s_n$ 的结果乘以 $2$。",
        knowledgePoints: ["求级数和的三类方法", "收敛级数的基本性质"],
        source: "同济第七版·内容补强"
      }
    ]
  },
  "tj-12-2": {
    cards: [
      {
        id: "tc-tj-12-2-x1",
        sectionId: "tj-12-2",
        kind: "theorem",
        title: "比较判别法的极限形式与阶的估计",
        brief: "$\\lim\\frac{u_n}{v_n}=l$：$0<l<+\\infty$ 时同敛散；$l=0$ 与 $l=+\\infty$ 只给出单向结论。",
        body: [
          "设 $u_n,v_n>0$，$\\lim\\frac{u_n}{v_n}=l$。若 $0<l<+\\infty$，两个级数同敛散；若 $l=0$，由 $\\sum v_n$ 收敛可推出 $\\sum u_n$ 收敛；若 $l=+\\infty$，由 $\\sum v_n$ 发散可推出 $\\sum u_n$ 发散。",
          "用法：把 $u_n$ 与 $\\frac{1}{n^p}$ 相比，先估计 $u_n$ 关于 $\\frac1n$ 的阶。阶大于 $1$ 收敛、小于等于 $1$ 发散（比较对象取 $p$-级数）。",
          "常用等价（$n\\to\\infty$）：$\\sin\\frac1n\\sim\\frac1n$，$\\tan\\frac1n\\sim\\frac1n$，$\\ln(1+\\frac1n)\\sim\\frac1n$，$1-\\cos\\frac1n\\sim\\frac{1}{2n^2}$，$e^{1/n}-1\\sim\\frac1n$。"
        ],
        formulas: [
          "\\lim_{n\\to\\infty}\\frac{u_n}{v_n}=l\\in(0,+\\infty)\\ \\Longrightarrow\\ \\sum u_n\\ \\text{与}\\ \\sum v_n\\ \\text{同敛散}"
        ],
        tips: [
          "等价无穷小只用于正项级数的比较（同阶即可）；不可用来对一般项含符号的级数作替换求和。"
        ],
        tags: ["core"],
        exampleIds: ["te-tj-12-2-x2"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-12-2-x2",
        sectionId: "tj-12-2",
        kind: "method",
        title: "比值法、根值法失效后的补救",
        brief: "$\\rho=1$ 时两法失效，改用与 $p$-级数比较或积分判别法。",
        body: [
          "比值法 $\\rho=\\lim\\frac{u_{n+1}}{u_n}$、根值法 $\\rho=\\lim\\sqrt[n]{u_n}$：$\\rho<1$ 收敛，$\\rho>1$（含 $+\\infty$）发散，$\\rho=1$ 完全失效。",
          "失效的典型是 $u_n$ 为 $n$ 的有理式或含 $\\ln n$ 的式子：$\\sum\\frac{1}{n^2}$ 与 $\\sum\\frac1n$ 的比值极限都是 $1$，敛散却不同。",
          "补救办法：与 $\\frac{1}{n^p}$ 比较定出阶；或对 $u_n=f(n)$（$f$ 非负单调递减）用积分判别法，如 $\\sum\\frac{1}{n\\ln^pn}$ 在 $p>1$ 收敛、$p\\le1$ 发散。"
        ],
        formulas: [
          "\\sum_{n=2}^\\infty\\frac{1}{n\\ln^p n}:\\quad p>1\\ \\text{收敛},\\ p\\le1\\ \\text{发散}"
        ],
        tips: [
          "比值法算出 $\\rho=1$ 时必须换方法，不能据此下任何结论。"
        ],
        tags: ["difficult"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-12-2-x3",
        sectionId: "tj-12-2",
        kind: "theorem",
        title: "绝对收敛、条件收敛与莱布尼茨余项",
        brief: "绝对收敛必收敛且可重排；莱布尼茨级数余项满足 $|r_n|\\le u_{n+1}$，可用于误差估计。",
        body: [
          "若 $\\sum|u_n|$ 收敛，则 $\\sum u_n$ 收敛，称为绝对收敛，此时任意重排不改变和；若 $\\sum u_n$ 收敛而 $\\sum|u_n|$ 发散，称为条件收敛，重排可以改变和。",
          "莱布尼茨判别法：对 $\\sum(-1)^{n-1}u_n$（$u_n>0$），若 $u_n$ 单调递减且 $u_n\\to0$，则收敛；且余项 $|r_n|\\le u_{n+1}$，余项符号与首个被舍去项相同。",
          "判定顺序：先看 $\\sum|u_n|$（用正项级数的方法）。若收敛即为绝对收敛；若发散再讨论原级数，此时常只剩莱布尼茨一条路。"
        ],
        formulas: [
          "\\left|r_n\\right|=\\left|\\sum_{k=n+1}^\\infty(-1)^{k-1}u_k\\right|\\le u_{n+1}"
        ],
        tips: [
          "用莱布尼茨判敛只说明收敛，不能顺带断言绝对收敛；结论要分两句话写。"
        ],
        exampleIds: ["te-tj-12-2-x1"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-12-2-x4",
        sectionId: "tj-12-2",
        kind: "formula",
        title: "常用极限与阶的层次",
        brief: "$\\sqrt[n]{n}\\to1$、$(1+\\frac1n)^n\\to e$ 是比值法的常数来源；记住阶的高低顺序。",
        body: [
          "常用极限：$\\sqrt[n]{n}\\to1$、$\\sqrt[n]{a}\\to1$（$a>0$）、$(1+\\frac1n)^n\\to e$、$\\left(1+\\frac1n\\right)^{n+1}\\to e$。",
          "由后者可判含阶乘的级数：$\\sum\\frac{a^nn!}{n^n}$ 的比值极限为 $\\frac{a}{e}$，故 $a<e$ 收敛、$a>e$ 发散。",
          "阶的层次（$n\\to\\infty$）：$\\ln n\\ll n^{\\alpha}\\ll a^n\\ll n!\\ll n^n$（$\\alpha>0$，$a>1$）。比较前先看这一层次，就能判断该与谁作比较。"
        ],
        formulas: [
          "\\sqrt[n]{n}\\to1,\\qquad \\left(1+\\frac1n\\right)^n\\to e,\\qquad \\lim_{n\\to\\infty}\\frac{a^{n+1}(n+1)!}{(n+1)^{n+1}}\\cdot\\frac{n^n}{a^nn!}=\\frac{a}{e}"
        ],
        tips: [
          "整理比值时把 $\\frac{(n+1)!}{n!}=n+1$ 与 $\\frac{n^n}{(n+1)^{n+1}}=\\frac{1}{n+1}\\cdot\\frac{1}{(1+1/n)^n}$ 配对，两个 $n+1$ 恰好约掉。"
        ],
        tags: ["core"],
        source: "同济第七版·内容补强"
      }
    ],
    examples: [
      {
        id: "te-tj-12-2-x1",
        sectionId: "tj-12-2",
        label: "例 3",
        problem: "判断级数 $\\sum_{n=1}^\\infty\\dfrac{3^nn!}{n^n}$ 的敛散性。",
        approach: [
          "通项含 $n!$ 与 $n^n$，是比值法的标准对象。",
          "写出 $\\frac{u_{n+1}}{u_n}$ 并整理，注意 $n^n$ 与 $(n+1)^{n+1}$ 的约分。",
          "极限中出现 $(1+\\frac1n)^n\\to e$，据此与 $1$ 比较。"
        ],
        solution: [
          "取 $u_n=\\frac{3^nn!}{n^n}$，则 $u_{n+1}=\\frac{3^{n+1}(n+1)!}{(n+1)^{n+1}}$。",
          "$\\frac{u_{n+1}}{u_n}=3\\cdot\\frac{(n+1)!}{n!}\\cdot\\frac{n^n}{(n+1)^{n+1}}=3(n+1)\\cdot\\frac{n^n}{(n+1)^{n+1}}$。",
          "而 $\\frac{n^n}{(n+1)^{n+1}}=\\frac{1}{n+1}\\cdot\\left(\\frac{n}{n+1}\\right)^n=\\frac{1}{n+1}\\cdot\\left(1+\\frac1n\\right)^{-n}$。",
          "代入得 $\\frac{u_{n+1}}{u_n}=3\\left(1+\\frac1n\\right)^{-n}\\to\\frac3e$。",
          "因 $e\\approx2.718$，故 $\\rho=\\frac3e>1$。",
          "由比值法，级数发散；事实上 $u_n\\to+\\infty$，不满足收敛的必要条件。"
        ],
        answer: "发散（$\\rho=\\dfrac3e>1$）。",
        keyMethod: "含阶乘与 $n^n$ 用比值法，极限化为 $\\frac{a}{e}$ 型。",
        commonError: "把 $\\frac{n^n}{(n+1)^{n+1}}$ 直接约成 $\\frac{1}{n+1}$，丢掉 $(1+\\frac1n)^{-n}$，从而把极限算成 $0$ 并误判收敛。",
        knowledgePoints: ["常用极限与阶的层次", "比值法、根值法失效后的补救"],
        source: "同济第七版·内容补强"
      },
      {
        id: "te-tj-12-2-x2",
        sectionId: "tj-12-2",
        label: "例 4",
        problem: "设 $u_n>0$ 且 $\\lim_{n\\to\\infty}nu_n=l\\in(0,+\\infty)$。证明 $\\sum u_n$ 发散，并据此判断 $\\sum\\dfrac{\\sqrt n}{n+1}$ 的敛散性。",
        approach: [
          "把 $nu_n\\to l$ 改写成 $\\frac{u_n}{1/n}\\to l$，即与调和级数同阶。",
          "用比较判别法的极限形式得出与调和级数同敛散。",
          "对具体级数先算 $nu_n$ 的极限，若不符合条件改用阶的估计。"
        ],
        solution: [
          "取 $v_n=\\frac1n$，则 $\\frac{u_n}{v_n}=nu_n\\to l\\in(0,+\\infty)$。",
          "由比较判别法的极限形式，$\\sum u_n$ 与 $\\sum\\frac1n$ 同敛散。",
          "调和级数发散，故 $\\sum u_n$ 发散，命题得证。",
          "对 $u_n=\\frac{\\sqrt n}{n+1}$：$nu_n=\\frac{n\\sqrt n}{n+1}=\\frac{\\sqrt n}{1+1/n}\\to+\\infty$，不满足 $l\\in(0,+\\infty)$ 的前提。",
          "改用阶的估计：$u_n=\\frac{\\sqrt n}{n(1+1/n)}\\sim\\frac{1}{\\sqrt n}$，与 $p=\\frac12$ 的 $p$-级数同阶。",
          "因 $p=\\frac12\\le1$，$\\sum\\frac{1}{\\sqrt n}$ 发散，故原级数发散。"
        ],
        answer: "命题成立（与调和级数同敛散）；$\\sum\\dfrac{\\sqrt n}{n+1}$ 发散。",
        keyMethod: "极限形式比较法：把 $nu_n\\to l$ 读作与 $\\frac1n$ 同阶；阶为 $\\frac12$ 时同样发散。",
        commonError: "只由 $u_n\\to0$ 就判断可能收敛；或把 $\\frac{\\sqrt n}{n+1}$ 误当成 $\\frac{1}{n^{3/2}}$ 阶而判收敛。",
        knowledgePoints: ["比较判别法的极限形式与阶的估计"],
        source: "同济第七版·内容补强"
      }
    ]
  },
  "tj-12-3": {
    cards: [
      {
        id: "tc-tj-12-3-x1",
        sectionId: "tj-12-3",
        kind: "theorem",
        title: "阿贝尔定理与收敛半径的存在性",
        brief: "某点收敛则内部绝对收敛，某点发散则外部发散；由此收敛点集必为对称区间。",
        body: [
          "阿贝尔定理：若 $\\sum a_nx^n$ 在 $x_0\\neq0$ 处收敛，则对一切 $|x|<|x_0|$ 绝对收敛；若在 $x_0$ 处发散，则对一切 $|x|>|x_0|$ 发散。",
          "由此推出：存在 $R\\in[0,+\\infty]$，使 $|x|<R$ 时绝对收敛、$|x|>R$ 时发散。$R$ 称为收敛半径，$|x|=R$ 的两个端点须单独判。",
          "证明要点：收敛时 $a_nx_0^n\\to0$，故有界 $|a_nx_0^n|\\le M$；取 $q=\\left|\\frac{x}{x_0}\\right|<1$，则 $|a_nx^n|\\le Mq^n$，与几何级数比较即可。"
        ],
        formulas: [
          "\\left|a_nx^n\\right|\\le M\\left|\\frac{x}{x_0}\\right|^n\\quad(\\text{阿贝尔定理证明要点})"
        ],
        tips: [
          "阿贝尔定理只保证开区间内绝对收敛，端点绝不包含在内，必须逐个代入判断。"
        ],
        tags: ["core"],
        exampleIds: ["te-tj-12-3-x1"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-12-3-x2",
        sectionId: "tj-12-3",
        kind: "formula",
        title: "缺项幂级数的收敛半径",
        brief: "通项缺奇次或偶次幂时，不能套 $R=\\lim\\frac{a_n}{a_{n+1}}$，应对整体通项用比值或根值法。",
        body: [
          "对 $\\sum a_nx^{2n}$，直接对整体通项 $u_n=a_nx^{2n}$ 用比值法：$\\lim\\left|\\frac{u_{n+1}}{u_n}\\right|=x^2\\lim\\left|\\frac{a_{n+1}}{a_n}\\right|<1$，解出 $|x|$ 的范围。",
          "根值法同理：$\\lim\\sqrt[n]{|a_nx^{2n}|}=x^2\\lim\\sqrt[n]{|a_n|}<1$，得到的是 $|x|$ 的界。",
          "对 $\\sum a_n(x-x_0)^n$：求出 $R$ 后写 $(x_0-R,x_0+R)$，再分别代入 $x_0\\pm R$ 判断端点。"
        ],
        formulas: [
          "\\lim_{n\\to\\infty}\\left|\\frac{u_{n+1}}{u_n}\\right|<1\\ \\Longrightarrow\\ \\text{绝对收敛}"
        ],
        tips: [
          "缺项级数若硬套 $R=\\lim\\frac{a_n}{a_{n+1}}$，会把半径算成实际值的一半（$x^{2n}$ 使收敛更快）。"
        ],
        tags: ["difficult"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-12-3-x3",
        sectionId: "tj-12-3",
        kind: "method",
        title: "求幂级数和函数的步骤",
        brief: "逐项求导或积分把系数化成常数，凑出 $\\frac{1}{1-x}$，再反向运算并用 $s(0)$ 定常数。",
        body: [
          "观察系数：$\\sum na_nx^{n-1}$ 型由 $\\sum a_nx^n$ 求导而来，$\\sum\\frac{a_n}{n+1}x^{n+1}$ 型由积分而来。先设法把系数化为 $1$，再凑几何级数。",
          "步骤：设 $s(x)=\\sum a_nx^n$，在收敛区间内逐项求导或积分，得到可求和的级数，求和后再反向积分或求导，最后用 $s(0)$ 或已知点定常数。",
          "常用和函数：$\\sum_{n=0}^\\infty x^n=\\frac{1}{1-x}$（$|x|<1$）、$\\sum_{n=1}^\\infty\\frac{x^n}{n}=-\\ln(1-x)$（$-1\\le x<1$）、$\\sum_{n=0}^\\infty\\frac{x^n}{n!}=e^x$（$x\\in\\mathbb{R}$）。"
        ],
        formulas: [
          "\\sum_{n=1}^\\infty\\frac{x^n}{n}=-\\ln(1-x),\\qquad \\sum_{n=0}^\\infty\\frac{x^n}{n!}=e^x"
        ],
        tips: [
          "和函数必须写明成立区间；逐项求导积分不改变收敛半径，但可能改变端点的敛散性。"
        ],
        tags: ["core"],
        exampleIds: ["te-tj-12-3-x2"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-12-3-x4",
        sectionId: "tj-12-3",
        kind: "corollary",
        title: "幂级数的分析性质与端点连续性",
        brief: "收敛区间内连续、可逐项求导积分任意次；若在端点收敛，则和函数在该侧连续。",
        body: [
          "在 $(-R,R)$ 内，和函数连续、可导且可逐项求导任意次，逐项求导或积分后收敛半径不变。",
          "阿贝尔第二定理：若级数在 $x=R$ 收敛，则和函数在 $x=R$ 处左连续，即 $\\lim_{x\\to R^-}s(x)=s(R)$；$x=-R$ 同理为右连续。",
          "应用：由 $\\ln(1+x)=\\sum(-1)^{n-1}\\frac{x^n}{n}$（$-1<x\\le1$），在 $x=1$ 处取极限即得 $\\sum\\frac{(-1)^{n-1}}{n}=\\ln2$。"
        ],
        formulas: [
          "\\lim_{x\\to R^-}\\sum_{n=0}^\\infty a_nx^n=\\sum_{n=0}^\\infty a_nR^n\\quad(\\text{端点收敛时})"
        ],
        tips: [
          "端点连续性只是单侧的，且只对收敛的那个端点成立；发散端点不能取极限。"
        ],
        source: "同济第七版·内容补强"
      }
    ],
    examples: [
      {
        id: "te-tj-12-3-x1",
        sectionId: "tj-12-3",
        label: "例 2",
        problem: "求幂级数 $\\sum_{n=1}^\\infty\\dfrac{(x-1)^n}{n\\cdot3^n}$ 的收敛半径与收敛域。",
        approach: [
          "这是 $(x-1)$ 的幂级数，对通项用比值法求半径。",
          "把 $|x-1|<3$ 写成开区间。",
          "分别代入两个端点，用 $p$-级数与莱布尼茨判别法判断。"
        ],
        solution: [
          "$\\left|\\dfrac{u_{n+1}}{u_n}\\right|=\\dfrac{|x-1|^{n+1}}{(n+1)3^{n+1}}\\cdot\\dfrac{n3^n}{|x-1|^n}=\\dfrac{|x-1|}{3}\\cdot\\dfrac{n}{n+1}$。",
          "令 $n\\to\\infty$ 得极限 $\\dfrac{|x-1|}{3}$，小于 $1$ 得 $|x-1|<3$。",
          "故 $R=3$，开区间为 $(-2,4)$。",
          "端点 $x=4$：级数为 $\\sum\\dfrac{3^n}{n3^n}=\\sum\\dfrac1n$，调和级数，发散。",
          "端点 $x=-2$：级数为 $\\sum\\dfrac{(-3)^n}{n3^n}=\\sum\\dfrac{(-1)^n}{n}$，交错级数，$\\dfrac1n$ 单调递减趋于零，由莱布尼茨判别法收敛。",
          "故收敛域为 $[-2,4)$。"
        ],
        answer: "$R=3$，收敛域 $[-2,4)$。",
        keyMethod: "比值法求半径，端点分别用调和级数与莱布尼茨判别法定敛散。",
        commonError: "把中心误当成 $0$，把区间写成 $(-3,3)$；或只写半径不判端点就答 $(-2,4)$。",
        knowledgePoints: ["阿贝尔定理与收敛半径的存在性", "幂级数的分析性质与端点连续性"],
        source: "同济第七版·内容补强"
      },
      {
        id: "te-tj-12-3-x2",
        sectionId: "tj-12-3",
        label: "例 3",
        problem: "求 $\\sum_{n=1}^\\infty nx^{n-1}$ 的和函数，并由此求 $\\sum_{n=1}^\\infty\\dfrac{n}{2^n}$。",
        approach: [
          "先求收敛区间；系数为 $n$，考虑先积分把 $n$ 消去。",
          "积分后得到几何级数，求和后再求导还原。",
          "在收敛点 $x=\\frac12$ 代值求数项级数。"
        ],
        solution: [
          "$a_n=n$，$R=\\lim\\dfrac{n}{n+1}=1$，在 $(-1,1)$ 内绝对收敛；端点 $x=\\pm1$ 时通项不趋于零，发散。",
          "在 $(-1,1)$ 内逐项积分：$\\int_0^x\\sum_{n=1}^\\infty nt^{n-1}dt=\\sum_{n=1}^\\infty x^n=\\dfrac{x}{1-x}$。",
          "对右端求导还原：$\\sum_{n=1}^\\infty nx^{n-1}=\\left(\\dfrac{x}{1-x}\\right)^{\\prime}=\\dfrac{1}{(1-x)^2}$，$|x|<1$。",
          "取 $x=\\dfrac12$：$\\sum_{n=1}^\\infty n\\left(\\dfrac12\\right)^{n-1}=\\dfrac{1}{(1-\\frac12)^2}=4$。",
          "而 $\\sum_{n=1}^\\infty\\dfrac{n}{2^n}=\\dfrac12\\sum_{n=1}^\\infty n\\left(\\dfrac12\\right)^{n-1}=\\dfrac12\\cdot4=2$。",
          "数值检验：$\\dfrac12+\\dfrac{2}{4}+\\dfrac{3}{8}+\\dfrac{4}{16}=1.9375$，部分和确实趋于 $2$。"
        ],
        answer: "$\\sum_{n=1}^\\infty nx^{n-1}=\\dfrac{1}{(1-x)^2}$（$|x|<1$）；$\\sum_{n=1}^\\infty\\dfrac{n}{2^n}=2$。",
        keyMethod: "先逐项积分把系数 $n$ 变成 $1$，凑几何级数求和后再求导；最后代入 $x=\\frac12$。",
        commonError: "把 $x^{n-1}$ 与 $x^n$ 混用，代 $x=\\frac12$ 时多乘或少乘一个 $\\frac12$；或漏写和函数的成立区间。",
        knowledgePoints: ["求幂级数和函数的步骤", "阿贝尔定理与收敛半径的存在性"],
        source: "同济第七版·内容补强"
      }
    ]
  },
  "tj-12-4": {
    cards: [
      {
        id: "tc-tj-12-4-x1",
        sectionId: "tj-12-4",
        kind: "theorem",
        title: "泰勒级数收敛于函数的条件",
        brief: "能写出泰勒级数不等于它收敛于 $f$；关键是余项 $R_n(h)\\to0$。",
        body: [
          "若 $f$ 在 $x_0$ 某邻域内任意阶可导，则可写出泰勒级数；但它是否等于 $f(x_0+h)$ 取决于余项 $R_n(h)\\to0$。",
          "拉格朗日余项：$R_n(h)=\\frac{f^{(n+1)}(x_0+\\theta h)}{(n+1)!}h^{n+1}$（$0<\\theta<1$）。若能证明 $|R_n(h)|\\to0$，展开式即成立。",
          "反例：$f(x)=e^{-1/x^2}$（$x\\neq0$），$f(0)=0$。它在 $0$ 处各阶导数全为零，泰勒级数恒为 $0$，但 $f$ 在 $0$ 附近并不恒为零，级数不表示 $f$。"
        ],
        formulas: [
          "R_n(h)=\\frac{f^{(n+1)}(x_0+\\theta h)}{(n+1)!}h^{n+1}\\ \\longrightarrow\\ 0"
        ],
        tips: [
          "不能因为能算出各阶导数就直接写等号；标准做法是估计余项，或用间接法借助已知展开式。"
        ],
        tags: ["difficult"],
        exampleIds: ["te-tj-12-4-x1"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-12-4-x2",
        sectionId: "tj-12-4",
        kind: "formula",
        title: "常用展开式与各自的端点",
        brief: "$e^x,\\sin x,\\cos x,\\ln(1+x),(1+x)^\\alpha,\\frac{1}{1-x},\\arctan x$ 的展开式，端点各不相同。",
        body: [
          "$e^x=\\sum_{n=0}^\\infty\\frac{x^n}{n!}$、$\\sin x=\\sum_{n=0}^\\infty(-1)^n\\frac{x^{2n+1}}{(2n+1)!}$、$\\cos x=\\sum_{n=0}^\\infty(-1)^n\\frac{x^{2n}}{(2n)!}$，三者都在整个实轴上成立。",
          "$\\frac{1}{1-x}=\\sum_{n=0}^\\infty x^n$（$|x|<1$）；$\\ln(1+x)=\\sum_{n=1}^\\infty(-1)^{n-1}\\frac{x^n}{n}$（$-1<x\\le1$）；$\\arctan x=\\sum_{n=0}^\\infty(-1)^n\\frac{x^{2n+1}}{2n+1}$（$|x|\\le1$）。",
          "$(1+x)^\\alpha=1+\\alpha x+\\frac{\\alpha(\\alpha-1)}{2!}x^2+\\cdots+\\frac{\\alpha(\\alpha-1)\\cdots(\\alpha-n+1)}{n!}x^n+\\cdots$（$|x|<1$，$\\alpha$ 任意实数）；$\\alpha=-1$ 时退化为 $\\frac{1}{1+x}=\\sum_{n=0}^\\infty(-1)^nx^n$。"
        ],
        formulas: [
          "\\ln(1+x)=\\sum_{n=1}^\\infty(-1)^{n-1}\\frac{x^n}{n}\\quad(-1<x\\le1)"
        ],
        tips: [
          "各式端点情况不同；作代换或四则运算后收敛域取交集，端点必须重新判定。"
        ],
        tags: ["core"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-12-4-x3",
        sectionId: "tj-12-4",
        kind: "method",
        title: "间接展开法的四类技巧",
        brief: "变量代换、四则运算、逐项求导与积分、代入已知展开式。",
        body: [
          "变量代换：$\\frac{1}{1+x^2}$ 令 $t=-x^2$，$e^{-x^2}$ 令 $t=-x^2$，$\\ln(2+x)=\\ln2+\\ln(1+\\frac x2)$ 令 $t=\\frac x2$，都可套用已知展开式。",
          "四则运算：两个展开式相乘或相加时只需保留到所需阶数，如求 $e^x\\sin x$ 的前四项只需乘到 $x^3$。",
          "逐项求导与积分：$\\arctan x=\\int_0^x\\frac{dt}{1+t^2}$、$\\frac{1}{(1-x)^2}=\\left(\\frac{1}{1-x}\\right)^{\\prime}$，都是先展开再运算的典型；常数项由 $x=0$ 处的值确定。"
        ],
        formulas: [
          "\\arctan x=\\int_0^x\\frac{dt}{1+t^2}=\\sum_{n=0}^\\infty(-1)^n\\frac{x^{2n+1}}{2n+1}"
        ],
        tips: [
          "逐项积分后要写积分常数并由 $x=0$ 定出；乘法运算务必注明保留到第几阶。"
        ],
        exampleIds: ["te-tj-12-4-x2"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-12-4-x4",
        sectionId: "tj-12-4",
        kind: "method",
        title: "幂级数展开的四类应用",
        brief: "近似计算与误差估计、求高阶导数值、求极限、求定积分。",
        body: [
          "近似计算：用前几项代替函数，误差由余项控制；若得到的是交错级数，误差不超过第一个被舍去项的绝对值。",
          "求 $f^{(n)}(0)$：由 $f(x)=\\sum a_nx^n$ 得 $a_n=\\frac{f^{(n)}(0)}{n!}$，故 $f^{(n)}(0)=n!\\,a_n$，比逐次求导快得多。",
          "求极限与积分：把函数展开后代入，如 $\\lim_{x\\to0}\\frac{\\sin x-x}{x^3}=-\\frac16$；$\\int_0^1e^{-x^2}dx=\\sum_{n=0}^\\infty\\frac{(-1)^n}{n!(2n+1)}$。"
        ],
        formulas: [
          "a_n=\\frac{f^{(n)}(0)}{n!}\\ \\Longrightarrow\\ f^{(n)}(0)=n!\\,a_n"
        ],
        tips: [
          "用展开式求极限时阶数要够：分母是 $x^3$，分子至少要展开到 $x^3$ 项，否则会得出 $0$ 的错误答案。"
        ],
        tags: ["core"],
        source: "同济第七版·内容补强"
      }
    ],
    examples: [
      {
        id: "te-tj-12-4-x1",
        sectionId: "tj-12-4",
        label: "例 2",
        problem: "将 $f(x)=\\ln(2+x)$ 展开为 $x$ 的幂级数，并指出收敛域。",
        approach: [
          "先提出因子 $2$，把括号内化成 $1+t$ 的形式。",
          "令 $t=\\frac x2$ 代入 $\\ln(1+t)$ 的标准展开式。",
          "由 $-1<t\\le1$ 换算出 $x$ 的范围，并复核两个端点。"
        ],
        solution: [
          "$\\ln(2+x)=\\ln\\left[2\\left(1+\\frac x2\\right)\\right]=\\ln2+\\ln\\left(1+\\frac x2\\right)$。",
          "由 $\\ln(1+t)=\\sum_{n=1}^\\infty(-1)^{n-1}\\frac{t^n}{n}$（$-1<t\\le1$）。",
          "令 $t=\\frac x2$ 得 $\\ln(2+x)=\\ln2+\\sum_{n=1}^\\infty(-1)^{n-1}\\dfrac{x^n}{n\\,2^n}$。",
          "收敛条件 $-1<\\frac x2\\le1$，即 $-2<x\\le2$。",
          "端点复核：$x=2$ 时级数为 $\\sum\\dfrac{(-1)^{n-1}}{n}$，由莱布尼茨判别法收敛，此时左端为 $\\ln4$，等式成立。",
          "端点 $x=-2$ 时左端 $\\ln0$ 无意义，级数化为 $-\\sum\\dfrac1n$ 发散，应舍去。",
          "故收敛域为 $(-2,2]$。"
        ],
        answer: "$\\ln(2+x)=\\ln2+\\sum_{n=1}^\\infty(-1)^{n-1}\\dfrac{x^n}{n\\,2^n}$，$-2<x\\le2$。",
        keyMethod: "提出因子化成 $1+t$ 后代入标准展开式，再换算并复核端点。",
        commonError: "把 $\\ln(2+x)$ 直接当作 $\\ln(1+x)$ 展开，漏掉 $\\ln2$ 与分母中的 $2^n$；或端点只判一侧就写开区间。",
        knowledgePoints: ["常用展开式与各自的端点", "间接展开法的四类技巧"],
        source: "同济第七版·内容补强"
      },
      {
        id: "te-tj-12-4-x2",
        sectionId: "tj-12-4",
        label: "例 3",
        problem: "将 $f(x)=\\arctan x$ 展开为 $x$ 的幂级数，确定收敛域，并求 $\\sum_{n=0}^\\infty\\dfrac{(-1)^n}{2n+1}$。",
        approach: [
          "把 $\\arctan x$ 写成 $\\int_0^x\\frac{dt}{1+t^2}$。",
          "先展开 $\\frac{1}{1+t^2}$ 再逐项积分。",
          "端点用莱布尼茨判别法与阿贝尔定理确认，最后取 $x=1$。"
        ],
        solution: [
          "$\\arctan x=\\int_0^x\\dfrac{dt}{1+t^2}$，而 $\\dfrac{1}{1+t^2}=\\sum_{n=0}^\\infty(-1)^nt^{2n}$（$|t|<1$）。",
          "在 $|x|<1$ 内逐项积分：$\\arctan x=\\sum_{n=0}^\\infty(-1)^n\\dfrac{x^{2n+1}}{2n+1}$。",
          "端点 $x=1$：$\\sum\\dfrac{(-1)^n}{2n+1}$ 为交错级数，$\\dfrac{1}{2n+1}$ 单调递减趋于零，由莱布尼茨判别法收敛；$x=-1$ 时同样收敛。",
          "故收敛域为 $[-1,1]$，由阿贝尔定理，展开式在两个端点也成立。",
          "取 $x=1$：$\\arctan1=\\dfrac\\pi4=\\sum_{n=0}^\\infty\\dfrac{(-1)^n}{2n+1}$。",
          "故所求数项级数的和为 $\\dfrac\\pi4$。"
        ],
        answer: "$\\arctan x=\\sum_{n=0}^\\infty(-1)^n\\dfrac{x^{2n+1}}{2n+1}$（$-1\\le x\\le1$）；$\\sum_{n=0}^\\infty\\dfrac{(-1)^n}{2n+1}=\\dfrac\\pi4$。",
        keyMethod: "先展开 $\\frac{1}{1+t^2}$ 再逐项积分；端点由莱布尼茨判别法与阿贝尔定理确认。",
        commonError: "积分后不写常数项（应由 $\\arctan0=0$ 定为零）；或不判端点只给开区间 $(-1,1)$，导致代 $x=1$ 时理由不足。",
        knowledgePoints: ["间接展开法的四类技巧", "常用展开式与各自的端点"],
        source: "同济第七版·内容补强"
      }
    ]
  },
  "tj-12-5": {
    cards: [
      {
        id: "tc-tj-12-5-x1",
        sectionId: "tj-12-5",
        kind: "theorem",
        title: "三角函数系的正交性与系数公式",
        brief: "$\\{1,\\cos nx,\\sin nx\\}$ 在 $[-\\pi,\\pi]$ 上正交；系数由两边乘 $\\cos kx$ 或 $\\sin kx$ 积分而得。",
        body: [
          "正交性：$\\int_{-\\pi}^\\pi\\cos mx\\cos nx\\,dx=\\pi\\delta_{mn}$，$\\int_{-\\pi}^\\pi\\sin mx\\sin nx\\,dx=\\pi\\delta_{mn}$（$m,n\\ge1$），而 $\\int_{-\\pi}^\\pi\\sin mx\\cos nx\\,dx=0$，$\\int_{-\\pi}^\\pi\\cos nx\\,dx=\\int_{-\\pi}^\\pi\\sin nx\\,dx=0$。",
          "推导：设 $f=\\frac{a_0}{2}+\\sum(a_n\\cos nx+b_n\\sin nx)$，两边乘 $\\cos kx$ 后在 $[-\\pi,\\pi]$ 上积分，由正交性除 $a_k$ 项外全部为零，得 $a_k=\\frac1\\pi\\int_{-\\pi}^\\pi f\\cos kx\\,dx$。",
          "常数项写 $\\frac{a_0}{2}$ 的原因：套 $a_0$ 的公式得 $a_0=\\frac1\\pi\\int_{-\\pi}^\\pi f\\,dx$ 恰为 $f$ 的平均值的 $2$ 倍，故级数中该项取 $\\frac{a_0}{2}$ 才等于平均值。"
        ],
        formulas: [
          "a_n=\\frac1\\pi\\int_{-\\pi}^\\pi f(x)\\cos nx\\,dx,\\qquad b_n=\\frac1\\pi\\int_{-\\pi}^\\pi f(x)\\sin nx\\,dx"
        ],
        tips: [
          "常数项是 $\\frac{a_0}{2}$ 而不是 $a_0$；漏掉这个 $2$ 会让整条曲线整体偏移。"
        ],
        tags: ["core"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-12-5-x2",
        sectionId: "tj-12-5",
        kind: "method",
        title: "周期 $2l$ 的公式与奇偶延拓",
        brief: "周期 $2l$ 时把 $\\frac{n\\pi x}{l}$ 代入；在 $[0,l]$ 上奇延拓得正弦级数、偶延拓得余弦级数。",
        body: [
          "周期 $2l$：$f(x)\\sim\\frac{a_0}{2}+\\sum\\left(a_n\\cos\\frac{n\\pi x}{l}+b_n\\sin\\frac{n\\pi x}{l}\\right)$，$a_n=\\frac1l\\int_{-l}^lf(x)\\cos\\frac{n\\pi x}{l}dx$，$b_n$ 只需把 $\\cos$ 换成 $\\sin$。",
          "奇延拓（正弦级数）：把 $[0,l]$ 上的 $f$ 奇延拓到 $[-l,0]$，此时 $a_n=0$，$b_n=\\frac2l\\int_0^lf(x)\\sin\\frac{n\\pi x}{l}dx$。",
          "偶延拓（余弦级数）：偶延拓后 $b_n=0$，$a_n=\\frac2l\\int_0^lf(x)\\cos\\frac{n\\pi x}{l}dx$。取哪种延拓由题目要求决定。"
        ],
        formulas: [
          "b_n=\\frac2l\\int_0^lf(x)\\sin\\frac{n\\pi x}{l}dx\\quad(\\text{正弦级数}),\\qquad a_n=\\frac2l\\int_0^lf(x)\\cos\\frac{n\\pi x}{l}dx\\quad(\\text{余弦级数})"
        ],
        tips: [
          "延拓只影响 $[-l,0]$ 上的定义，不改变 $[0,l]$ 内的和；但端点与间断点的收敛值会变。"
        ],
        tags: ["core"],
        exampleIds: ["te-tj-12-5-x2"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-12-5-x3",
        sectionId: "tj-12-5",
        kind: "corollary",
        title: "狄利克雷定理与和函数的画法",
        brief: "连续点收敛于 $f$，第一类间断点收敛于左右极限的平均；端点 $\\pm l$ 按同一点处理。",
        body: [
          "狄利克雷条件：$f$ 在 $[-l,l]$ 上分段单调（或分段光滑）且只有有限个第一类间断点。满足时级数处处收敛，连续点处和为 $f(x)$，间断点处和为 $\\frac{f(x^-)+f(x^+)}{2}$。",
          "端点 $x=\\pm l$ 是周期延拓后的同一点，和为 $\\frac{f(-l^+)+f(l^-)}{2}$，不能直接写 $f(l)$。",
          "应用：把 $x^2$ 在 $[-\\pi,\\pi]$ 上展开后取 $x=\\pi$，可导出 $\\sum\\frac{1}{n^2}=\\frac{\\pi^2}{6}$；用傅里叶级数求数项级数的和是重要考点。"
        ],
        formulas: [
          "S(x)=\\frac{f(x^-)+f(x^+)}{2}\\quad(\\text{间断点处})"
        ],
        tips: [
          "画和函数图像要画出周期延拓后的重复波形，并标出间断点处取中点值的那些点。"
        ],
        exampleIds: ["te-tj-12-5-x1"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-12-5-x4",
        sectionId: "tj-12-5",
        kind: "method",
        title: "计算傅里叶系数的积分技巧",
        brief: "奇偶性缩短区间、分部积分处理 $x\\cos nx$ 型、及时代入 $\\sin n\\pi=0$ 与 $\\cos n\\pi=(-1)^n$。",
        body: [
          "奇偶性：$f$ 为奇函数时 $a_n=0$，只需算 $b_n=\\frac2\\pi\\int_0^\\pi f\\sin nx\\,dx$；偶函数时 $b_n=0$、$a_n=\\frac2\\pi\\int_0^\\pi f\\cos nx\\,dx$。省一半工作量。",
          "分部积分：$\\int x\\cos nx\\,dx=\\frac{x\\sin nx}{n}+\\frac{\\cos nx}{n^2}$，$\\int x\\sin nx\\,dx=-\\frac{x\\cos nx}{n}+\\frac{\\sin nx}{n^2}$。",
          "常用取值：$\\sin n\\pi=0$，$\\cos n\\pi=(-1)^n$，$\\sin\\frac{n\\pi}{2}$ 按 $n$ 的奇偶取 $0$ 或 $\\pm1$；算完先代这些值再化简，可避免冗长的三角式。"
        ],
        formulas: [
          "\\int x\\cos nx\\,dx=\\frac{x\\sin nx}{n}+\\frac{\\cos nx}{n^2},\\qquad \\int x\\sin nx\\,dx=-\\frac{x\\cos nx}{n}+\\frac{\\sin nx}{n^2}"
        ],
        tips: [
          "分部积分后忘记代入上下限、或把 $\\cos n\\pi$ 写成 $1$，是最常见的两处失分。"
        ],
        source: "同济第七版·内容补强"
      }
    ],
    examples: [
      {
        id: "te-tj-12-5-x1",
        sectionId: "tj-12-5",
        label: "例 2",
        problem: "将 $f(x)=|x|$（$-\\pi\\le x\\le\\pi$，周期 $2\\pi$）展开为傅里叶级数，并求 $\\sum_{k=1}^\\infty\\dfrac{1}{(2k-1)^2}$。",
        approach: [
          "利用偶函数性质，$b_n=0$，只算余弦系数。",
          "分部积分算 $a_n$，用 $\\cos n\\pi=(-1)^n$ 化简，区分奇偶项。",
          "在连续点 $x=0$ 处代入求数项级数和。"
        ],
        solution: [
          "$f$ 是偶函数，故 $b_n=0$。",
          "$a_0=\\frac2\\pi\\int_0^\\pi x\\,dx=\\frac2\\pi\\cdot\\frac{\\pi^2}{2}=\\pi$。",
          "$a_n=\\frac2\\pi\\int_0^\\pi x\\cos nx\\,dx=\\frac2\\pi\\left[\\frac{x\\sin nx}{n}+\\frac{\\cos nx}{n^2}\\right]_0^\\pi=\\frac2\\pi\\cdot\\frac{(-1)^n-1}{n^2}$。",
          "故 $n$ 为偶数时 $a_n=0$；$n=2k-1$ 时 $a_n=-\\dfrac{4}{\\pi(2k-1)^2}$。",
          "$f$ 在 $[-\\pi,\\pi]$ 上连续且分段光滑，故 $|x|=\\frac\\pi2-\\frac4\\pi\\sum_{k=1}^\\infty\\frac{\\cos(2k-1)x}{(2k-1)^2}$。",
          "取 $x=0$：$0=\\frac\\pi2-\\frac4\\pi\\sum_{k=1}^\\infty\\frac{1}{(2k-1)^2}$。",
          "解得 $\\sum_{k=1}^\\infty\\frac{1}{(2k-1)^2}=\\frac{\\pi^2}{8}$。"
        ],
        answer: "$|x|=\\dfrac\\pi2-\\dfrac4\\pi\\sum_{k=1}^\\infty\\dfrac{\\cos(2k-1)x}{(2k-1)^2}$；$\\sum_{k=1}^\\infty\\dfrac{1}{(2k-1)^2}=\\dfrac{\\pi^2}{8}$。",
        keyMethod: "偶函数只算余弦系数，用 $\\cos n\\pi=(-1)^n$ 分出奇偶项；再取特殊点解出数项级数。",
        commonError: "把 $a_0$ 直接写成 $\\int_0^\\pi x\\,dx$ 而漏掉前面的 $\\frac2\\pi$（正确值为 $\\pi$）；或丢掉奇数项系数的负号。",
        knowledgePoints: ["三角函数系的正交性与系数公式", "狄利克雷定理与和函数的画法"],
        source: "同济第七版·内容补强"
      },
      {
        id: "te-tj-12-5-x2",
        sectionId: "tj-12-5",
        label: "例 3",
        problem: "设 $f(x)=1$（$0\\le x<\\frac\\pi2$），$f(x)=0$（$\\frac\\pi2\\le x\\le\\pi$）。将其在 $[0,\\pi]$ 上展开为余弦级数，写出和函数在 $x=\\frac\\pi2$ 处的值，并求 $\\sum_{k=1}^\\infty\\dfrac{(-1)^{k-1}}{2k-1}$。",
        approach: [
          "余弦级数对应偶延拓，$b_n=0$，由 $a_n=\\frac2\\pi\\int_0^\\pi f\\cos nx\\,dx$ 计算。",
          "分段函数只在 $[0,\\frac\\pi2]$ 上有值，以此定积分限。",
          "在间断点用左右极限平均；在连续点 $x=0$ 反解数项级数。"
        ],
        solution: [
          "偶延拓后 $b_n=0$，$a_0=\\frac2\\pi\\int_0^{\\pi/2}1\\,dx=\\frac2\\pi\\cdot\\frac\\pi2=1$。",
          "$a_n=\\frac2\\pi\\int_0^{\\pi/2}\\cos nx\\,dx=\\frac2\\pi\\cdot\\frac{\\sin\\frac{n\\pi}{2}}{n}=\\dfrac{2\\sin\\frac{n\\pi}{2}}{n\\pi}$。",
          "故 $f(x)\\sim\\dfrac12+\\dfrac2\\pi\\sum_{n=1}^\\infty\\dfrac{\\sin\\frac{n\\pi}{2}}{n}\\cos nx$。",
          "$x=\\dfrac\\pi2$ 是第一类间断点，左极限为 $1$、右极限为 $0$，和函数收敛于 $\\dfrac{1+0}{2}=\\dfrac12$。",
          "取连续点 $x=0$，和为 $f(0)=1$：$\\dfrac12+\\dfrac2\\pi\\sum_{n=1}^\\infty\\dfrac{\\sin\\frac{n\\pi}{2}}{n}=1$。",
          "其中 $\\sin\\frac{n\\pi}{2}$ 在 $n=2k-1$ 时等于 $(-1)^{k-1}$、在 $n$ 为偶数时为 $0$，故 $\\sum_{n=1}^\\infty\\dfrac{\\sin\\frac{n\\pi}{2}}{n}=\\sum_{k=1}^\\infty\\dfrac{(-1)^{k-1}}{2k-1}$。",
          "由 $\\dfrac12+\\dfrac2\\pi\\sum_{k=1}^\\infty\\dfrac{(-1)^{k-1}}{2k-1}=1$ 得 $\\sum_{k=1}^\\infty\\dfrac{(-1)^{k-1}}{2k-1}=\\dfrac\\pi4$。"
        ],
        answer: "$f(x)\\sim\\dfrac12+\\dfrac2\\pi\\sum_{n=1}^\\infty\\dfrac{\\sin\\frac{n\\pi}{2}}{n}\\cos nx$；$x=\\dfrac\\pi2$ 处和为 $\\dfrac12$；$\\sum_{k=1}^\\infty\\dfrac{(-1)^{k-1}}{2k-1}=\\dfrac\\pi4$。",
        keyMethod: "偶延拓求余弦级数；间断点取左右极限平均，再用连续点 $x=0$ 反解数项级数。",
        commonError: "在 $x=\\frac\\pi2$ 处直接代 $f(\\frac\\pi2)=0$（应取 $\\frac12$）；或把 $a_0$ 与级数中的 $\\frac{a_0}{2}$ 混用。",
        knowledgePoints: ["周期 $2l$ 的公式与奇偶延拓", "狄利克雷定理与和函数的画法"],
        source: "同济第七版·内容补强"
      }
    ]
  }
}
