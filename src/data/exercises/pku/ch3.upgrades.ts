import type { Exercise } from '../types'
import { blank, choice, proof, solution } from '../upgradeBuilders'

export const upgrades: Exercise[] = [
  // 3-1：换元积分法
  solution(
    'q-pk-3-1-a1-v2', 'pk-3-1', 'intermediate',
    `在区间 $(0,+\\infty)$ 上求 $\\displaystyle\\int x^a\\,dx$，其中 $a\\in\\mathbb{R}$。按 $a=-1$ 与 $a\\ne-1$ 分类，并验证结果。`,
    [
      `$a\\ne-1$ 时使用幂函数积分公式。`,
      `$a=-1$ 时使用 $\\int dx/x=\\ln x+C$。`,
      `对结果求导，并说明为何本题不写 $\\ln|x|$。`,
    ],
    [
      `当 $a\\ne-1$ 时，$\\displaystyle\\int x^a\\,dx=\\dfrac{x^{a+1}}{a+1}+C$。求导得 $\\dfrac1{a+1}(a+1)x^a=x^a$，验证成立。`,
      `当 $a=-1$ 时，$\\displaystyle\\int\\dfrac1x\\,dx=\\ln x+C$，因为 $(\\ln x)'=1/x$。`,
      `本题定义域限定为 $x>0$，所以使用 $\\ln x$ 即可；若在 $\\mathbb{R}\\setminus\\{0\\}$ 上积分，应写 $\\ln|x|+C$，且正负两个区间可独立取常数。`,
      `特殊参数 $a=-1$ 不能代入 $x^{a+1}/(a+1)$，否则分母为零。`,
    ],
    [
      `积分公式中的参数必须讨论分母是否为零，定义域则决定对数的写法。`,
      `易错点：不能把 $a=-1$ 的情形漏掉，也不能把 $x>0$ 上的结果直接扩展到负数。`,
    ],
  ),
  proof(
    'q-pk-3-1-b1-v2', 'pk-3-1', 'advanced',
    `设 $a>0$。用第二换元法 $x=a\\tan t$（$-\\pi/2<t<\\pi/2$）证明：在 $\\mathbb{R}$ 上，$\\displaystyle\\int\\dfrac{dx}{(x^2+a^2)^{3/2}}=\\dfrac{x}{a^2\\sqrt{x^2+a^2}}+C$。`,
    [
      `计算 $dx$ 与 $x^2+a^2$，注意 $\\sec t>0$。`,
      `将被积式化为 $\\cos t$ 的积分。`,
      `回代 $t=\\arctan(x/a)$，并用 $\\tan t=x/a$ 化简。`,
    ],
    [
      `令 $x=a\\tan t$，则 $dx=a\\sec^2t\\,dt$，$x^2+a^2=a^2\\sec^2t$。在 $t\\in(-\\pi/2,\\pi/2)$ 上 $\\sec t>0$，故 $(x^2+a^2)^{3/2}=a^3\\sec^3t$。`,
      `于是原积分 $=\\displaystyle\\int\\dfrac{a\\sec^2t}{a^3\\sec^3t}\\,dt=\\dfrac1{a^2}\\int\\cos t\\,dt=\\dfrac{\\sin t}{a^2}+C$。`,
      `由 $\\tan t=x/a$，有 $\\sin t=\\dfrac{\\tan t}{\\sqrt{1+\\tan^2t}}=\\dfrac{x/a}{\\sqrt{1+x^2/a^2}}=\\dfrac{x}{\\sqrt{x^2+a^2}}$（最后一步用 $a>0$）。`,
      `回代得 $\\dfrac{x}{a^2\\sqrt{x^2+a^2}}+C$。直接求导可验证其导数为 $(x^2+a^2)^{-3/2}$。`,
    ],
    [
      `三角代换的关键是选择参数范围使根式正确去掉绝对值；本题 $t$ 的主值范围保证 $\\sec t>0$。`,
      `易错点：$(\\sec^2t)^{3/2}$ 应写为 $|\\sec t|^3$，在未限制范围时不能直接写 $\\sec^3t$。`,
    ],
  ),
  solution(
    'xp-c112-pk-3-1-a', 'pk-3-1', 'intermediate',
    `计算 $\\displaystyle\\int\\dfrac{dx}{e^x+e^{-x}}$，并说明所用代换如何把被积函数化为有理函数。`,
    [
      `令 $t=e^x$，则 $x=\\ln t$，$dx=dt/t$，且 $t>0$。`,
      `将 $e^{-x}$ 写为 $1/t$，化简被积式。`,
      `积分后回代 $t=e^x$。`,
    ],
    [
      `令 $t=e^x>0$，则 $dx=dt/t$，$e^{-x}=1/t$。因此 $\\dfrac{dx}{e^x+e^{-x}}=\\dfrac{dt/t}{t+1/t}=\\dfrac{dt}{t^2+1}$。`,
      `所以原积分 $=\\displaystyle\\int\\dfrac{dt}{1+t^2}=\\arctan t+C=\\arctan(e^x)+C$。`,
      `验证：$\\dfrac{d}{dx}\\arctan(e^x)=\\dfrac{e^x}{1+e^{2x}}=\\dfrac1{e^x+e^{-x}}$。`,
      `由于 $e^x$ 的值域为 $(0,+\\infty)$，代换是一一对应，回代后定义域仍为 $\\mathbb{R}$。`,
    ],
    [
      `指数代换 $t=e^x$ 可把 $e^x$ 与 $e^{-x}$ 同时化为 $t$ 与 $1/t$，是处理双曲函数型被积式的常用方法。`,
      `易错点：$dx=dt/t$ 不能漏掉；回代时应对 $t$ 而不是对 $x$ 取反正切。`,
    ],
  ),
  blank(
    'q-pk-3-1-i3-v2', 'pk-3-1', 'basic',
    `$\\displaystyle\\int\\sin(3x+1)\\,dx=-\\dfrac1u\\cos(3x+1)+C$，其中 $u=$________。`,
    '3', '3', ['3.0'],
    [
      `令 $t=3x+1$，则 $dt=3dx$，故 $\\int\\sin(3x+1)dx=\\dfrac13\\int\\sin t\\,dt=-\\dfrac13\\cos t+C$。`,
      `注意 $\\int\\sin t\\,dt=-\\cos t$，不是 $\\sin t$。验证：$[-\\tfrac13\\cos(3x+1)]'=\\sin(3x+1)$。`,
      `易错点：内层导数 $3$ 要求积分前补系数 $1/3$。`,
    ],
  ),
  solution(
    'xp-c112-pk-3-1-b', 'pk-3-1', 'exam',
    `设 $a>0$。计算 $\\displaystyle\\int_a^x\\sqrt{t^2-a^2}\\,dt$（$x\\ge a$），要求结果在 $x=a$ 时为 $0$。`,
    [
      `令 $t=a\\cosh u$，$u\\ge0$，则 $dt=a\\sinh u\\,du$，$\\sqrt{t^2-a^2}=a\\sinh u$。`,
      `利用 $\\cosh^2u-1=\\sinh^2u$ 与二倍角公式积分。`,
      `回代时用 $u=\\operatorname{arcosh}(x/a)$，并确定积分常数。`,
    ],
    [
      `令 $t=a\\cosh u$（$u\\ge0$），则 $\\sqrt{t^2-a^2}=a\\sinh u$、$dt=a\\sinh u\\,du$，故不定积分 $I=\\dfrac{a^2}{2}\\int(\\cosh2u-1)\\,du=\\dfrac{a^2}{4}\\sinh2u-\\dfrac{a^2}{2}u+C_0$。`,
      `由 $\\sinh2u=2\\sinh u\\cosh u$，得 $I=\\dfrac{a^2}{2}\\sinh u\\cosh u-\\dfrac{a^2}{2}u+C_0=\\dfrac t2\\sqrt{t^2-a^2}-\\dfrac{a^2}{2}\\operatorname{arcosh}(t/a)+C_0$。`,
      `在 $t=a$ 处，$u=0$，前一项为 $0$，故 $C_0=0$。于是 $\\displaystyle\\int_a^x\\sqrt{t^2-a^2}\\,dt=\\dfrac x2\\sqrt{x^2-a^2}-\\dfrac{a^2}{2}\\ln\\left(\\dfrac{x+\\sqrt{x^2-a^2}}a\\right)$（$x\\ge a$）。`,
      `当 $x=a$ 时两项均为 $0$，符合要求；对 $x>a$ 求导可得被积函数，端点由连续性成立。`,
    ],
    [
      `双曲代换把平方差根式化为 $\\sinh u$，随后用二倍角公式完成积分。`,
      `易错点：$\\sinh2u$ 的系数是 $1/2$，而 $\\operatorname{arcosh}z=\\ln(z+\\sqrt{z^2-1})$；常数必须由下限 $t=a$ 确定。`,
    ],
  ),

  // 3-2：分部积分法
  solution(
    'q-pk-3-2-i2-v2', 'pk-3-2', 'intermediate',
    `计算 $\\displaystyle\\int x^2\\ln x\\,dx$（$x>0$），并验证结果。`,
    [
      `取 $u=\\ln x$、$dv=x^2dx$，则 $du=dx/x$、$v=x^3/3$。`,
      `分部后计算 $\\int x^2/3\\,dx$。`,
      `求导验证，并注明定义域。`,
    ],
    [
      `$\\int x^2\\ln x\\,dx=\\dfrac{x^3}{3}\\ln x-\\int\\dfrac{x^3}{3}\\cdot\\dfrac1x\\,dx=\\dfrac{x^3}{3}\\ln x-\\dfrac13\\int x^2\\,dx$。`,
      `故 $\\displaystyle\\int x^2\\ln x\\,dx=\\dfrac{x^3}{3}\\ln x-\\dfrac{x^3}{9}+C$。`,
      `验证：$\\left(\\dfrac{x^3}{3}\\ln x-\\dfrac{x^3}{9}\\right)'=x^2\\ln x+\\dfrac{x^2}{3}-\\dfrac{x^2}{3}=x^2\\ln x$。`,
      `定义域为 $x>0$，因为 $\\ln x$ 要求 $x>0$。`,
    ],
    [
      `对数因子优先作为 $u$，可将其求导化为 $1/x$，从而简化积分。`,
      `易错点：$v=x^3/3$，不是 $x^3$；第二项系数应为 $1/9$。`,
    ],
  ),
  proof(
    'q-pk-3-2-a1-v2', 'pk-3-2', 'advanced',
    `设 $I_n=\\displaystyle\\int x^n e^x\\,dx$（$n$ 为非负整数）。证明递推公式 $I_n=x^ne^x-nI_{n-1}$（$n\\ge1$），并由此求 $I_3$。`,
    [
      `取 $u=x^n$、$dv=e^xdx$ 进行分部积分。`,
      `将 $I_{n-1}$ 视为一个整体整理。`,
      `从 $I_0=e^x$ 开始逐次代入递推式。`,
    ],
    [
      `$I_n=\\int x^ne^xdx=x^ne^x-\\int e^x\\cdot nx^{n-1}dx=x^ne^x-nI_{n-1}$。`,
      `$I_0=\\int e^xdx=e^x$，$I_1=xe^x-I_0=(x-1)e^x$。`,
      `$I_2=x^2e^x-2I_1=(x^2-2x+2)e^x$，$I_3=x^3e^x-3I_2=(x^3-3x^2+6x-6)e^x$。以上均省略任意积分常数 $C$。`,
      `求导验证：$[(x^3-3x^2+6x-6)e^x]'=(3x^2-6x+6+x^3-3x^2+6x-6)e^x=x^3e^x$。`,
    ],
    [
      `递推法把高次幂与指数的积分转化为低一次的同型积分，体现分部积分的降阶作用。`,
      `易错点：递推式中的 $I_{n-1}$ 已包含积分，系数是 $-n$，不是 $-1$。`,
    ],
  ),
  choice(
    'q-pk-3-2-i3-v2', 'pk-3-2', 'intermediate',
    `$\\displaystyle\\int_0^1x\\arctan x\\,dx$ 等于`,
    [
      `$\\dfrac{\\pi}{8}-\\dfrac14$`,
      `$\\dfrac{\\pi}{4}-\\dfrac12$`,
      `$\\dfrac{\\pi}{4}+\\dfrac12$`,
      `$\\dfrac{\\pi}{2}-1$`,
    ],
    'B',
    [
      `取 $u=\\arctan x$、$dv=xdx$，则 $v=x^2/2$、$du=dx/(1+x^2)$。`,
      `原式 $=\\left[\\dfrac{x^2}{2}\\arctan x\\right]_0^1-\\dfrac12\\int_0^1\\dfrac{x^2}{1+x^2}dx=\\dfrac\\pi8-\\dfrac12\\int_0^1\\left(1-\\dfrac1{1+x^2}\\right)dx$。`,
      `$\\int_0^1\\dfrac{x^2}{1+x^2}dx=1-\\dfrac\\pi4$，故原式 $=\\dfrac\\pi8-\\dfrac12+\\dfrac\\pi8=\\dfrac\\pi4-\\dfrac12$。`,
      `易错点：$x^2/(1+x^2)=1-1/(1+x^2)$，不能把积分误算为 $\\pi/4$。`,
    ],
  ),
  solution(
    'xp-c112-pk-3-2-b', 'pk-3-2', 'intermediate',
    `计算 $\\displaystyle\\int\\dfrac{\\ln x}{x^2}\\,dx$（$x>0$），并用微分验证。`,
    [
      `取 $u=\\ln x$、$dv=x^{-2}dx$，则 $v=-1/x$。`,
      `分部后计算 $\\int(-1/x)\\cdot(1/x)dx$。`,
      `对结果求导检查。`,
    ],
    [
      `$\\int\\dfrac{\\ln x}{x^2}dx=-\\dfrac{\\ln x}{x}+\\int\\dfrac1{x^2}dx=-\\dfrac{\\ln x}{x}-\\dfrac1x+C$。`,
      `合并得 $\\displaystyle\\int\\dfrac{\\ln x}{x^2}dx=-\\dfrac{\\ln x+1}{x}+C$。`,
      `验证：$\\left[-\\dfrac{\\ln x+1}{x}\\right]'=\\dfrac{\\ln x+1}{x^2}-\\dfrac1{x^2}=\\dfrac{\\ln x}{x^2}$。`,
      `定义域为 $x>0$；若考虑 $x<0$，对数需改写为 $\\ln|x|$。`,
    ],
    [
      `分部积分中对数作为 $u$ 后，求导消除对数，剩余幂函数积分。`,
      `易错点：$\\int x^{-2}dx=-1/x$，不是 $1/x$；两个负号相消后第二项为 $-1/x$。`,
    ],
  ),
  choice(
    'q-pk-3-2-a2-v2', 'pk-3-2', 'intermediate',
    `设 $I=\\displaystyle\\int e^x\\sin x\\,dx$。通过两次分部积分建立关于 $I$ 的方程，可得 $I$ 为`,
    [
      `$\\dfrac12e^x(\\sin x+\\cos x)+C$`,
      `$\\dfrac12e^x(\\sin x-\\cos x)+C$`,
      `$e^x(\\sin x-\\cos x)+C$`,
      `$\\dfrac12e^x(\\cos x-\\sin x)+C$`,
    ],
    'B',
    [
      `第一次分部：$I=e^x\\sin x-\\int e^x\\cos x\\,dx$。再对第二个积分分部，$\\int e^x\\cos x\\,dx=e^x\\cos x+I$。`,
      `代入得 $I=e^x\\sin x-e^x\\cos x-I$，故 $2I=e^x(\\sin x-\\cos x)$，即 $I=\\dfrac12e^x(\\sin x-\\cos x)+C$。`,
      `验证：求导得 $\\dfrac12e^x(\\sin x-\\cos x)+\\dfrac12e^x(\\cos x+\\sin x)=e^x\\sin x$。`,
      `易错点：第二次分部后 $I$ 移到左边，系数变为 $2$；A 是 $\\int e^x\\cos x\\,dx$ 的原函数。`,
    ],
  ),

  // 3-3：有理函数积分
  solution(
    'xp-c112-pk-3-3-a', 'pk-3-3', 'intermediate',
    `将 $\\dfrac{x+3}{x^2-1}$ 作部分分式分解，并计算其在 $\\mathbb{R}\\setminus\\{-1,1\\}$ 上的不定积分。`,
    [
      `设 $\\dfrac{x+3}{(x-1)(x+1)}=\\dfrac{A}{x-1}+\\dfrac{B}{x+1}$。`,
      `比较系数或代入 $x=1,-1$ 求 $A,B$。`,
      `逐项积分，注意对数的绝对值。`,
    ],
    [
      `通分得 $x+3=A(x+1)+B(x-1)=(A+B)x+(A-B)$。比较系数得 $A+B=1$、$A-B=3$，解得 $A=2$、$B=-1$。`,
      `故 $\\dfrac{x+3}{x^2-1}=\\dfrac2{x-1}-\\dfrac1{x+1}$。代回通分：分子 $2(x+1)-(x-1)=x+3$，验证成立。`,
      `原积分 $=2\\ln|x-1|-\\ln|x+1|+C$，定义域为 $x\\ne\\pm1$ 的三个区间，各区间可独立取常数。`,
    ],
    [
      `部分分式分解后必须代回验证，积分时简单极点对应 $\\ln|x-a|$。`,
      `易错点：第二个系数是 $-1$，不是 $1$；在 $x<-1$ 或 $-1<x<1$ 上也要保留绝对值。`,
    ],
  ),
  choice(
    'q-pk-3-3-a2-v2', 'pk-3-3', 'intermediate',
    `$\\dfrac{x^2}{(x-1)^2}$ 的部分分式分解为`,
    [
      `$1+\\dfrac1{(x-1)^2}$`,
      `$1+\\dfrac2{x-1}+\\dfrac1{(x-1)^2}$`,
      `$\\dfrac1{x-1}+\\dfrac1{(x-1)^2}$`,
      `$1-\\dfrac2{x-1}+\\dfrac1{(x-1)^2}$`,
    ],
    'B',
    [
      `先作多项式除法：$x^2=(x-1)^2+2(x-1)+1$，故 $\\dfrac{x^2}{(x-1)^2}=1+\\dfrac2{x-1}+\\dfrac1{(x-1)^2}$。`,
      `通分验证：$1+2/(x-1)+1/(x-1)^2=[(x-1)^2+2(x-1)+1]/(x-1)^2=x^2/(x-1)^2$。`,
      `A 的分子为 $x^2-2x+2$；C 的分子为 $x$；D 的分子为 $x^2-4x+4$，均不等于 $x^2$。`,
      `易错点：重极点 $(x-1)^2$ 需要同时设置一次项和二次项系数，不能只保留二次项。`,
    ],
  ),
  proof(
    'q-pk-3-3-b1-v2', 'pk-3-3', 'advanced',
    `设 $a\\in\\mathbb{R}$，$b>0$。证明 $\\displaystyle\\int\\dfrac{dx}{x^2+2ax+a^2+b^2}=\\dfrac1b\\arctan\\dfrac{x+a}{b}+C$。`,
    [
      `将分母配方为 $(x+a)^2+b^2$。`,
      `令 $t=(x+a)/b$，则 $dx=b\\,dt$。`,
      `使用 $\\int dt/(1+t^2)=\\arctan t+C$ 并回代。`,
    ],
    [
      `$x^2+2ax+a^2+b^2=(x+a)^2+b^2$。令 $t=(x+a)/b$，则 $x+a=bt$、$dx=b\\,dt$。`,
      `原积分 $=\\displaystyle\\int\\dfrac{b\\,dt}{b^2t^2+b^2}=\\dfrac1b\\int\\dfrac{dt}{1+t^2}=\\dfrac1b\\arctan t+C$。`,
      `回代得 $\\dfrac1b\\arctan\\dfrac{x+a}{b}+C$。验证求导：$\\dfrac1b\\cdot\\dfrac{1/b}{1+(x+a)^2/b^2}=\\dfrac1{(x+a)^2+b^2}$。`,
      `因为 $b>0$，分母 $(x+a)^2+b^2\\ge b^2>0$，所以公式对所有实数 $x$ 成立。`,
    ],
    [
      `二次多项式积分先配方再线性换元，可将一般形式归约为 $1/(1+t^2)$。`,
      `易错点：换元后 $dx=b\\,dt$，系数为 $1/b$；$b$ 是正数，不能随意把 $b^2$ 开方写成 $\\pm b$。`,
    ],
  ),
  blank(
    'q-pk-3-3-i3-v2', 'pk-3-3', 'intermediate',
    `$\\displaystyle\\int\\dfrac{dx}{x^2+4x+5}=\\dfrac1u\\arctan\\dfrac{x+2}{2}+C$，其中 $u=$________。`,
    '2', '2', ['2.0'],
    [
      `配方得 $x^2+4x+5=(x+2)^2+1$。令 $t=(x+2)/2$，则 $dx=2dt$，分母为 $4t^2+1$。`,
      `原积分 $=\\dfrac12\\int\\dfrac{dt}{1+t^2}=\\dfrac12\\arctan t+C$，故 $u=2$。`,
      `易错点：$x+2=2t$，故 $dx=2dt$，最终系数是 $1/2$ 而不是 $1$。`,
    ],
  ),
  solution(
    'xp-c112-pk-3-3-b', 'pk-3-3', 'exam',
    `计算 $\\displaystyle\\int\\frac{x^3+2x^2+3x+4}{x^2+1}\\,dx$。要求先作多项式除法，再积分，并用求导验证。`,
    [
      `将分子除以 $x^2+1$，得到一次多项式与余式。`,
      `将余式写成一次分式与常数项之和。`,
      `逐项积分，并求导验证。`,
    ],
    [
      `$x^3+2x^2+3x+4=(x+2)(x^2+1)+(2x+2)$，因为 $(x+2)(x^2+1)=x^3+2x^2+x+2$。`,
      `故被积函数 $=x+2+\\dfrac{2x+2}{x^2+1}=x+2+\\dfrac{2x}{x^2+1}+\\dfrac2{1+x^2}$。`,
      `原积分 $=\\dfrac{x^2}{2}+2x+\\ln(x^2+1)+2\\arctan x+C$。`,
      `验证：求导得 $x+2+\\dfrac{2x}{x^2+1}+\\dfrac2{1+x^2}$，与被积函数一致。定义域为 $\\mathbb{R}$，因为 $x^2+1>0$。`,
    ],
    [
      `假分式积分先除后拆，可将高次幂、对数与反三角函数积分统一处理。`,
      `易错点：余式是 $2x+2$，不是 $2x$；$2/(1+x^2)$ 的积分是 $2\\arctan x$。`,
    ],
  ),

  // 3-4：定积分换元、对称性与分部积分
  proof(
    'q-pk-3-4-a1-v2', 'pk-3-4', 'advanced',
    `设 $J_n=\\displaystyle\\int_0^{\\pi/2}\\sin^n x\\,dx$。证明 $J_n=\\dfrac{n-1}{n}J_{n-2}$（$n\\ge2$），并求 $J_3$、$J_4$。`,
    [
      `写出 $J_n=\\int_0^{\\pi/2}\\sin^{n-1}x\\cdot\\sin x\\,dx$，分部积分。`,
      `将出现的 $\\cos^2x$ 写成 $1-\\sin^2x$，把 $J_n$ 移到一边。`,
      `使用 $J_0=\\pi/2$、$J_1=1$。`,
    ],
    [
      `取 $u=\\sin^{n-1}x$、$dv=\\sin x\\,dx$，则 $du=(n-1)\\sin^{n-2}x\\cos x\\,dx$、$v=-\\cos x$。`,
      `$J_n=[-\\sin^{n-1}x\\cos x]_0^{\\pi/2}+(n-1)\\int_0^{\\pi/2}\\sin^{n-2}x\\cos^2x\\,dx=(n-1)(J_{n-2}-J_n)$。`,
      `整理得 $nJ_n=(n-1)J_{n-2}$，即 $J_n=\\dfrac{n-1}{n}J_{n-2}$。`,
      `$J_3=\\dfrac23J_1=\\dfrac23$；$J_4=\\dfrac34J_2=\\dfrac34\\cdot\\dfrac12\\cdot\\dfrac\\pi2=\\dfrac{3\\pi}{16}$。`,
    ],
    [
      `递推公式把正弦高次幂积分降为低两次的积分，是华里士公式的基础。`,
      `易错点：分部后边界项在 $0$ 与 $\\pi/2$ 均为 $0$；整理时 $J_n$ 的系数为 $n$。`,
    ],
  ),
  solution(
    'q-pk-3-4-b1-v2', 'pk-3-4', 'intermediate',
    `用换元法计算 $\\displaystyle\\int_0^1 2x e^{x^2}\\,dx$，要求写出积分限的变换，并说明定积分为何不必回代。`,
    [
      `令 $t=x^2$，则 $dt=2x\\,dx$。`,
      `$x=0$ 对应 $t=0$，$x=1$ 对应 $t=1$。`,
      `直接对新变量积分。`,
    ],
    [
      `令 $t=x^2$，则 $dt=2x\\,dx$。当 $x=0$ 时 $t=0$，当 $x=1$ 时 $t=1$。`,
      `原积分 $=\\displaystyle\\int_0^1e^t\\,dt=[e^t]_0^1=e-1$。`,
      `换限后，新变量的上下限已经包含原变量的变化信息，积分结果是一个数，所以不必回代为 $x$ 的表达式；若求不定积分则必须回代并加 $C$。`,
    ],
    [
      `定积分换元必须同时换被积式与积分限，回代问题由“结果为数”自然消失。`,
      `易错点：$t$ 的上下限是 $0,1$，不是 $0,2$；$dt=2x\\,dx$ 已包含被积式中的 $2x$。`,
    ],
  ),
  choice(
    'q-pk-3-4-i4-v2', 'pk-3-4', 'intermediate',
    `$\\displaystyle\\int_{-1}^{1}(x^2+\\sin x)\\,dx$ 等于`,
    [
      `$0$`,
      `$\\dfrac23$`,
      `$\\dfrac43$`,
      `$2$`,
    ],
    'B',
    [
      `$x^2$ 是偶函数，$\\sin x$ 是奇函数，故 $\\int_{-1}^1\\sin x\\,dx=0$，而 $\\int_{-1}^1x^2dx=2\\int_0^1x^2dx=2/3$。`,
      `因此原积分 $=2/3$。也可直接计算 $[x^3/3-\\cos x]_{-1}^{1}=2/3$。`,
      `易错点：不能因为 $\\sin x$ 是奇函数就把整个被积函数判为奇函数；$x^2$ 的偶函数部分仍贡献积分。`,
    ],
  ),
  blank(
    'q-pk-3-4-i3-v2', 'pk-3-4', 'basic',
    `$\\displaystyle\\int_{-2}^{2}x^5e^{x^2}\\,dx=$________。`,
    '0', '0', ['０'],
    [
      `$x^5e^{x^2}$ 是奇函数，因为 $(-x)^5e^{(-x)^2}=-x^5e^{x^2}$。`,
      `奇函数在关于原点对称的区间 $[-2,2]$ 上积分为 $0$。`,
      `易错点：$e^{x^2}$ 是偶函数，不改变 $x^5$ 的奇性；不能直接认为指数因子使函数非奇非偶。`,
    ],
  ),
  solution(
    'xp-c112-pk-3-4-a', 'pk-3-4', 'exam',
    `计算 $\\displaystyle\\int_0^\\pi x\\sin x\\,dx$，并利用代换 $x=\\pi-t$ 验证结果。`,
    [
      `使用分部积分，取 $u=x$、$dv=\\sin x\\,dx$。`,
      `计算边界项与剩余积分。`,
      `令 $x=\\pi-t$ 将原积分化为另一个易算积分，联立求值。`,
    ],
    [
      `分部得 $\\int_0^\\pi x\\sin x\\,dx=[-x\\cos x]_0^\\pi+\\int_0^\\pi\\cos x\\,dx=\\pi+[\sin x]_0^\\pi=\\pi$。`,
      `验证：令 $x=\\pi-t$，则 $dx=-dt$，$x=0$ 对应 $t=\\pi$，$x=\\pi$ 对应 $t=0$。原式 $=\\int_\\pi^0(\\pi-t)\\sin t\\,dt=\\int_0^\\pi(\\pi-t)\\sin t\\,dt$。`,
      `记原积分为 $I$，则 $I=\\pi\\int_0^\\pi\\sin t\\,dt-I=2\\pi-I$，故 $I=\\pi$，与分部积分一致。`,
      `易错点：换元后定向积分变号，需交换上下限；$\\sin(\\pi-t)=\\sin t$。`,
    ],
    [
      `本题将分部积分与对称换元结合，两种方法相互验证。`,
      `易错点：分部积分中 $v=-\\cos x$，边界项在 $x=\\pi$ 为 $\\pi$，不是 $-\\pi$。`,
    ],
  ),

  // 3-5：定积分应用
  solution(
    'q-pk-3-5-b2-v2', 'pk-3-5', 'intermediate',
    `求曲线 $y=x^2$ 与 $y=2x$ 所围图形的面积，并用图形说明积分上限为何是 $2$。`,
    [
      `解交点方程 $x^2=2x$。`,
      `在 $[0,2]$ 上比较两条曲线的高低。`,
      `用“上曲线减下曲线”积分。`,
    ],
    [
      `$x^2=2x$ 给出 $x=0$ 或 $x=2$，交点为 $(0,0)$、$(2,4)$。`,
      `当 $0<x<2$ 时，$2x-x^2=x(2-x)>0$，故 $y=2x$ 在上，$y=x^2$ 在下。`,
      `面积 $S=\\displaystyle\\int_0^2(2x-x^2)\\,dx=[x^2-x^3/3]_0^2=4-\\dfrac83=\\dfrac43$。`,
      `两条曲线只在 $x=0,2$ 处相交，所围区域恰对应 $0\\le x\\le2$，故上限为 $2$。`,
    ],
    [
      `面积积分需先找交点、再判断上下关系，不能直接用 $y=2x$ 的积分减去 $y=x^2$ 的积分而不说明区间。`,
      `易错点：交点还有 $x=0$，不能漏掉；被积函数应为 $2x-x^2$。`,
    ],
  ),
  proof(
    'q-pk-3-5-i1-v2', 'pk-3-5', 'advanced',
    `区域 $D=\\{(x,y):0\\le x\\le1,\\ 0\\le y\\le x^2\\}$ 绕 $y$ 轴旋转。分别用柱壳法和圆盘法证明体积均为 $\\dfrac\\pi2$。`,
    [
      `柱壳法取竖直微元，壳半径为 $x$、高度为 $x^2$、厚度为 $dx$。`,
      `圆盘法取水平微元，截面是半径 $\\sqrt y$ 的圆盘。`,
      `分别计算两个定积分并比较。`,
    ],
    [
      `柱壳法：$V=2\\pi\\displaystyle\\int_0^1x\\cdot x^2\\,dx=2\\pi\\int_0^1x^3dx=2\\pi\\cdot\\dfrac14=\\dfrac\\pi2$。`,
      `圆盘法：旋转体在高度 $y\\in[0,1]$ 处的截面外半径为 $1$、内半径为 $\\sqrt y$，因为 $x^2=y$ 给出 $x=\\sqrt y$。故 $V=\\pi\\displaystyle\\int_0^1[1^2-(\\sqrt y)^2]dy=\\pi\\int_0^1(1-y)dy=\\dfrac\\pi2$。`,
      `两种方法结果一致。注意区域靠近 $y$ 轴的边界是 $x=0$，旋转后内部留下圆柱形空腔，因此圆盘法应使用圆环而非实心圆盘。`,
    ],
    [
      `同一旋转体可用不同坐标方向的微元计算，结果一致；选方法的关键是截面或壳的表达式哪个更简单。`,
      `易错点：绕 $y$ 轴时柱壳半径是 $x$，不是 $y$；水平截面有内半径 $\\sqrt y$，不能只用 $\\pi\\cdot1^2$。`,
    ],
  ),
  solution(
    'q-pk-3-5-i2-v2', 'pk-3-5', 'exam',
    `求曲线 $y=x^2$ 从 $x=0$ 到 $x=1$ 的弧长，并用换元 $2x=\\sinh u$ 计算积分。`,
    [
      `写出弧长公式 $L=\\int_0^1\\sqrt{1+(y')^2}dx$。`,
      `令 $2x=\\sinh u$，则 $dx=\\tfrac12\\cosh u\\,du$，根式化为 $\\cosh u$。`,
      `确定换元后的上下限并积分，回代 $u=\\operatorname{arsinh}(2x)$。`,
    ],
    [
      `$y'=2x$，故 $L=\\displaystyle\\int_0^1\\sqrt{1+4x^2}\\,dx$。`,
      `令 $2x=\\sinh u$，则 $dx=\\dfrac12\\cosh u\\,du$，$\\sqrt{1+4x^2}=\\cosh u$。$x=0$ 时 $u=0$，$x=1$ 时 $u=\\operatorname{arsinh}2=\\ln(2+\\sqrt5)$。`,
      `$L=\\dfrac12\\displaystyle\\int_0^{\\operatorname{arsinh}2}\\cosh^2u\\,du=\\dfrac14\\int_0^{\\operatorname{arsinh}2}(1+\\cosh2u)du=\\dfrac14[u+\\dfrac12\\sinh2u]_0^{\\operatorname{arsinh}2}$。`,
      `由 $\\sinh u=2$、$\\cosh u=\\sqrt5$，得 $\\sinh2u=2\\cdot2\\cdot\\sqrt5=4\\sqrt5$。所以 $L=\\dfrac14\\ln(2+\\sqrt5)+\\dfrac14\\cdot2\\sqrt5=\\dfrac{\\sqrt5}{2}+\\dfrac14\\ln(2+\\sqrt5)$。`,
    ],
    [
      `弧长积分应使用 $\\sqrt{1+(y')^2}$，双曲代换可把 $1+4x^2$ 化为 $\\cosh^2u$。`,
      `易错点：$\\cosh^2u=(1+\\cosh2u)/2$，故 $u$ 的系数最终是 $1/4$；上限是 $\\ln(2+\\sqrt5)$。`,
    ],
  ),
  choice(
    'q-pk-3-5-a1-v2', 'pk-3-5', 'intermediate',
    `区域 $0\\le x\\le1$、$x^2\\le y\\le x$ 绕 $y$ 轴旋转，所得体积为`,
    [
      `$\\dfrac\\pi6$`,
      `$\\dfrac\\pi{12}$`,
      `$\\dfrac\\pi3$`,
      `$\\dfrac\\pi2$`,
    ],
    'A',
    [
      `采用柱壳法，壳半径为 $x$，壳高为上曲线减下曲线 $x-x^2$。`,
      `$V=2\\pi\\displaystyle\\int_0^1x(x-x^2)dx=2\\pi\\int_0^1(x^2-x^3)dx=2\\pi(\\dfrac13-\\dfrac14)=\\dfrac\\pi6$。`,
      `也可用水平圆环验证：$0\\le y\\le1$ 时 $y\\le x\\le\\sqrt y$，故外半径 $R=\\sqrt y$、内半径 $r=y$，$V=\\pi\\displaystyle\\int_0^1(y-y^2)dy=\\dfrac\\pi6$，与柱壳法一致。`,
      `易错点：柱壳高度是 $x-x^2$，不是 $x^2$；被积式还要乘半径 $x$。`,
    ],
  ),
  blank(
    'q-pk-3-5-i4-v2', 'pk-3-5', 'basic',
    `变力 $F(x)=3x$（单位：N）使质点从 $x=0$ 移动到 $x=2$（单位：m），做功 $W=$________J。`,
    '6', '6', ['6J', '6 J'],
    [
      `$W=\\displaystyle\\int_0^2F(x)dx=\\int_0^2 3x\\,dx=[\\dfrac32x^2]_0^2=6$。`,
      `易错点：功是力对位移的积分，不能用 $F(0)\\cdot2$ 或 $F(2)\\cdot0$；结果单位为焦耳。`,
    ],
  ),
  solution(
    'xp-c112-pk-3-5-c', 'pk-3-5', 'exam',
    `区域 $D=\\{(x,y):0\\le x\\le1,\\ x^2\\le y\\le x\\}$ 绕 $x$ 轴旋转。用圆盘法求体积，并说明为何被积函数是“外半径平方减内半径平方”。`,
    [
      `固定 $x\\in[0,1]$，竖直截面从 $y=x^2$ 到 $y=x$。`,
      `绕 $x$ 轴旋转得到外半径 $R=x$、内半径 $r=x^2$ 的圆环。`,
      `使用 $V=\\pi\\int(R^2-r^2)dx$。`,
    ],
    [
      `在区间 $[0,1]$ 上 $x\\ge x^2\\ge0$，故旋转截面是圆环，外半径为 $x$，内半径为 $x^2$。`,
      `$V=\\pi\\displaystyle\\int_0^1[x^2-(x^2)^2]dx=\\pi\\int_0^1(x^2-x^4)dx=\\pi\\left[\\dfrac{x^3}{3}-\\dfrac{x^5}{5}\\right]_0^1=\\pi(\\dfrac13-\\dfrac15)=\\dfrac{2\\pi}{15}$。`,
      `若错误地只用外半径 $x$，会得到实心旋转体体积 $\\pi/3$，其中包含了本应被挖去的部分；因此必须减去内半径平方对应的体积。`,
      `由于区域不跨越 $x$ 轴，$R,r$ 都非负，平方后无需额外处理符号。`,
    ],
    [
      `圆盘法与柱壳法的选择取决于区域与旋转轴的相对位置；有空洞时必须使用圆环截面积。`,
      `易错点：内半径是 $x^2$，其平方为 $x^4$，不是 $x^2$。`,
    ],
  ),

  // C.1.3 勘误修订版
  {
    ...blank(
      'q-pk-3-3-i3-v3', 'pk-3-3', 'intermediate',
      `$\\displaystyle\\int\\dfrac{dx}{x^2+4x+5}=\\dfrac1u\\arctan(x+2)+C$，其中 $u=$________。`,
      '1', '1', ['1'],
      [
        `配方得 $x^2+4x+5=(x+2)^2+1$。令 $t=x+2$，则 $dx=dt$，故 $\\displaystyle\\int\\dfrac{dx}{x^2+4x+5}=\\int\\dfrac{dt}{t^2+1}=\\arctan(x+2)+C$。`,
        `与所给形式 $\\dfrac1u\\arctan(x+2)+C$ 比较，得 $\\dfrac1u=1$，即 $u=1$。`,
        `核验：若误取 $u=2$，则 $\\dfrac12\\arctan\\dfrac{x+2}{2}$ 的导数为 $\\dfrac{1}{x^2+4x+8}$，与原被积函数不符；只有 $x^2+4x+8$ 这类分母才对应 $u=2$。`,
        `易错点：$(x+2)^2+1$ 的常数项恰为 $1$，不需要再作伸缩换元，系数不是 $1/2$。`,
      ],
    ),
    revision: 3,
  },
]
