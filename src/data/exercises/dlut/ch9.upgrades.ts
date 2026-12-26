import type { Exercise } from '../types'
import { blank, choice, proof, solution } from '../upgradeBuilders'

export const upgrades: Exercise[] = [
  // 9-1：二重积分的概念、性质与中值定理
  choice(
    'q-dut-9-1-b2-v2', 'dut-9-1', 'basic',
    `设 $D$ 关于 $y$ 轴对称，$f$ 在 $D$ 上连续，则下列结论中必然正确的是`,
    [
      `若 $f$ 为 $x$ 的奇函数，则 $\\iint_D f(x,y)\\,d\\sigma=0$`,
      `若 $f$ 为 $x$ 的奇函数，则 $\\iint_D f(x,y)\\,d\\sigma>0$`,
      `若 $f$ 为 $x$ 的偶函数，则 $\\iint_D f(x,y)\\,d\\sigma=0$`,
      `无论 $f$ 的奇偶性如何，积分值都等于 $D$ 面积的一半`,
    ],
    'A',
    [
      `把 $D$ 分成 $x\\geqslant0$ 与 $x\\leqslant0$ 两部分，作代换 $x\\mapsto-x$。当 $f$ 关于 $x$ 为奇函数时，两部分积分互为相反数，故总和为零。`,
      `B 把对称抵消写成了正数；C 错在偶函数一般没有这种抵消，例如 $f\\equiv1$ 时积分等于区域面积。`,
      `关键方法：积分区域关于坐标轴对称时，先考察被积函数关于对应变量的奇偶性，再决定消去还是折半。`,
    ],
  ),
  choice(
    'q-dut-9-2-i3-v2', 'dut-9-1', 'intermediate',
    `设 $D=\\{(x,y)\\mid x^2+y^2\\leqslant a^2\\}$（$a>0$），$f(x,y)=2+x^2+y^2$。由二重积分的估值不等式，可得`,
    [
      `$2\\pi a^2\\leqslant\\iint_D f\\,d\\sigma\\leqslant(2+a^2)\\pi a^2$`,
      `$2\\pi a^4\\leqslant\\iint_D f\\,d\\sigma\\leqslant4\\pi a^4$`,
      `$0\\leqslant\\iint_D f\\,d\\sigma\\leqslant4\\pi a^2$`,
      `$2\\pi a^2\\leqslant\\iint_D f\\,d\\sigma\\leqslant2\\pi a^4$`,
    ],
    'A',
    [
      `在 $D$ 上 $0\\leqslant x^2+y^2\\leqslant a^2$，所以 $2\\leqslant f\\leqslant2+a^2$，而 $|D|=\\pi a^2$。`,
      `由 $m|D|\\leqslant\\iint_D f\\,d\\sigma\\leqslant M|D|$，得到 $2\\pi a^2\\leqslant\\iint_D f\\,d\\sigma\\leqslant(2+a^2)\\pi a^2$。`,
      `估值上下限必须乘区域面积；B、D 把函数值量级与面积量级混在了一起。`,
    ],
  ),
  solution(
    'q-dut-9-1-i2-v2', 'dut-9-1', 'advanced',
    `平面薄片占有区域 $D=\\{(x,y)\\mid x^2\\leqslant y\\leqslant1\\}$，面密度为 $\\rho=x+y+2$。求薄片质量 $M$ 及其质心坐标。`,
    [
      `分别计算区域面积、质量以及密度加权坐标的一阶矩。`,
      `利用 $D$ 关于 $y$ 轴对称，先判断质心的横坐标。`,
    ],
    [
      `区域写成 $-1\\leqslant x\\leqslant1$，$x^2\\leqslant y\\leqslant1$，面积 $|D|=\\int_{-1}^1(1-x^2)dx=4/3$。`,
      `$D$ 关于 $y$ 轴对称，而 $x\\rho=x^2+xy+2x$ 为奇函数，故 $\\iint_Dx\\rho\\,d\\sigma=0$，从而 $\\bar x=0$。`,
      `$M=\\iint_D(x+y+2)d\\sigma=0+\\int_{-1}^1\\dfrac{1-x^4}{2}dx+2\\cdot\\dfrac43=\\dfrac45+\\dfrac83=\\dfrac{52}{15}$。`,
      `$\\iint_Dy\\rho\\,d\\sigma=\\iint_D(xy+y^2+2y)d\\sigma$。其中 $xy$ 关于 $x$ 为奇函数，积分为零；而 $\\iint_Dy^2d\\sigma=\\int_{-1}^1\\dfrac{1-x^6}{3}dx=\\dfrac47$，$\\iint_D2y\\,d\\sigma=\\int_{-1}^1(1-x^4)dx=\\dfrac85$。`,
      `所以 $\\iint_Dy\\rho\\,d\\sigma=\\dfrac47+\\dfrac85=\\dfrac{76}{35}$，$\\bar y=\\dfrac{76/35}{52/15}=\\dfrac{57}{91}$，质心为 $(0,57/91)$。`,
    ],
    [
      `质量用密度的一阶矩计算，质心用密度加权坐标的一阶矩除以质量，不能把几何形心直接当作非均匀薄片的质心。`,
      `本题可全部用对称性化简；若逐项展开 $y\\rho$，容易把奇函数项误算成非零贡献。`,
    ],
  ),
  proof(
    'q-dut-9-1-new-mean-c112-a', 'dut-9-1', 'exam',
    `设 $D_0$ 是包含原点为其内点的有界闭区域，$f$ 在 $D_0$ 上连续。对 $t>0$，令 $D_t=\\{(tx,ty)\\mid(x,y)\\in D_0\\}$，$F(t)=\\iint_{D_t}f(x,y)\\,d\\sigma$。证明 $\\lim_{t\\to0^+}\\dfrac{F(t)}{t^2}=f(0,0)|D_0|$。`,
    [
      `在 $D_t$ 上作代换 $x=tu,y=tv$，把面积元改成 $t^2du\\,dv$。`,
      `把 $f(tu,tv)-f(0,0)$ 的积分用连续性控制，再除以 $t^2$。`,
    ],
    [
      `由二重积分换元法，$F(t)=t^2\\iint_{D_0}f(tu,tv)\\,du\\,dv$，故 $\\dfrac{F(t)}{t^2}=\\iint_{D_0}f(tu,tv)\\,du\\,dv$。`,
      `于是 $\\left|\\dfrac{F(t)}{t^2}-f(0,0)|D_0|\\right|\\leqslant\\iint_{D_0}|f(tu,tv)-f(0,0)|\\,du\\,dv$。`,
      `因 $D_0$ 有界，存在 $R$ 使 $\\sqrt{u^2+v^2}\\leqslant R$。任给 $\\varepsilon>0$，由 $f$ 在原点连续，存在 $\\delta>0$，当 $\\sqrt{x^2+y^2}<\\delta$ 时 $|f(x,y)-f(0,0)|<\\varepsilon$。`,
      `取 $0<t<\\delta/R$，则对一切 $(u,v)\\in D_0$ 都有 $t\\sqrt{u^2+v^2}<\\delta$，上述差不超过 $\\varepsilon|D_0|$，故趋于零。`,
      `因此 $\\lim_{t\\to0^+}F(t)/t^2=f(0,0)|D_0|$，即连续函数在原点附近小尺度区域上的平均值趋于 $f(0,0)$。`,
    ],
    [
      `关键是把缩小区域还原为固定区域，再利用连续性对固定有界区域作一致误差控制。`,
      `只逐点使用连续性而不利用 $D_0$ 有界，不能自动完成最后一步估计。`,
    ],
  ),

  // 9-2：直角坐标与极坐标下的二重积分计算
  choice(
    'q-dut-9-3-i2-v2', 'dut-9-2', 'intermediate',
    `二次积分 $\\displaystyle\\int_0^1dx\\int_x^{2x}xy\\,dy$ 的值为`,
    [`$\\dfrac{3}{8}$`, `$\\dfrac{1}{8}$`, `$\\dfrac{3}{4}$`, `$\\dfrac{1}{2}$`],
    'A',
    [
      `内层把 $x$ 视为常数：$\\int_x^{2x}xy\\,dy=\\dfrac{x}{2}[(2x)^2-x^2]=\\dfrac32x^3$。`,
      `原式 $=\\dfrac32\\int_0^1x^3dx=\\dfrac38$。`,
      `内层上限是 $2x$ 而不是 $2$，且积分变量是 $y$，不能把 $x$ 也一起积掉。`,
    ],
  ),
  choice(
    'q-dut-9-3-i4-v2', 'dut-9-2', 'intermediate',
    `交换积分次序后，$\\displaystyle\\int_0^1dx\\int_{x^2}^{x}f(x,y)\\,dy$ 等于`,
    [
      `$\\displaystyle\\int_0^1dy\\int_0^{y^2}f(x,y)\\,dx$`,
      `$\\displaystyle\\int_0^1dy\\int_{y^2}^{y}f(x,y)\\,dx$`,
      `$\\displaystyle\\int_0^1dy\\int_y^{1}f(x,y)\\,dx$`,
      `$\\displaystyle\\int_0^1dy\\int_y^{\\sqrt y}f(x,y)\\,dx$`,
    ],
    'D',
    [
      `原区域为 $0\\leqslant x\\leqslant1$，$x^2\\leqslant y\\leqslant x$，即 $0\\leqslant y\\leqslant1$，$y\\leqslant x\\leqslant\\sqrt y$。`,
      `因此交换后为 $\\int_0^1dy\\int_y^{\\sqrt y}f(x,y)dx$。`,
      `取 $f=1$ 验证：原式 $\\int_0^1(x-x^2)dx=1/6$，D 给出 $\\int_0^1(\\sqrt y-y)dy=1/6$。`,
    ],
  ),
  { ...choice(
    'q-dut-9-4-i3-v2', 'dut-9-2', 'intermediate',
    `设 $D$ 是圆 $x^2+y^2=2x$ 的内部与单位圆 $x^2+y^2=1$ 的外部之公共部分，则 $\\iint_D1\\,d\\sigma$ 等于`,
    [`$\\dfrac{\\pi}{3}+\\dfrac{\\sqrt3}{4}$`, `$\\dfrac{2\\pi}{3}-\\dfrac{\\sqrt3}{4}$`, `$\\dfrac{\\pi}{2}-\\dfrac{\\sqrt3}{4}$`, `$\\dfrac{2\\pi}{3}+\\dfrac{\\sqrt3}{4}$`],
    'A',
    [
      `圆 $x^2+y^2=2x$ 的极坐标方程为 $r=2\\cos\\theta$，其中 $-\\pi/2\\leqslant\\theta\\leqslant\\pi/2$；单位圆外部要求 $r\\geqslant1$。`,
      `两条件同时成立需 $2\\cos\\theta\\geqslant1$，故 $-\\pi/3\\leqslant\\theta\\leqslant\\pi/3$，且 $1\\leqslant r\\leqslant2\\cos\\theta$。`,
      `$\\iint_Dd\\sigma=\\int_{-\\pi/3}^{\\pi/3}\\dfrac{4\\cos^2\\theta-1}{2}d\\theta=\\int_{-\\pi/3}^{\\pi/3}\\left(\\dfrac12+\\cos2\\theta\\right)d\\theta=\\dfrac\\pi3+\\dfrac{\\sqrt3}{4}$。`,
      `两个限制必须同时满足；只算圆 $r=2\\cos\\theta$ 的内部会扩大区域。`,
    ],
  ), erratum: '【C.1.3 勘误】原题四个选项均不正确：正确面积为 $\\dfrac\\pi3+\\dfrac{\\sqrt3}2\\approx1.913$（原解析末步把 $\\sin2\\theta$ 的端点差算成 $\\sqrt3/4$）。选项 A 已更正为 $\\pi/3+\\sqrt3/2$。正确修正版见 q-dut-9-4-i3-v3。' },
  { ...choice(
    'q-dut-9-4-i3-v3', 'dut-9-2', 'intermediate',
    `设 $D$ 是圆 $x^2+y^2=2x$ 的内部与单位圆 $x^2+y^2=1$ 的外部之公共部分，则 $\\iint_D1\\,d\\sigma$ 等于`,
    [`$\\dfrac{\\pi}{3}+\\dfrac{\\sqrt3}{2}$`, `$\\dfrac{2\\pi}{3}-\\dfrac{\\sqrt3}{4}$`, `$\\dfrac{\\pi}{2}-\\dfrac{\\sqrt3}{4}$`, `$\\dfrac{2\\pi}{3}+\\dfrac{\\sqrt3}{4}$`],
    'A',
    [
      `极坐标下 $x^2+y^2=2x$ 为 $r=2\\cos\\theta$（$-\\pi/2\\le\\theta\\le\\pi/2$），单位圆外为 $r\\ge1$。`,
      `需 $2\\cos\\theta\\ge1$，即 $-\\pi/3\\le\\theta\\le\\pi/3$，区域为 $1\\le r\\le2\\cos\\theta$。`,
      `面积 $=\\dfrac12\\int_{-\\pi/3}^{\\pi/3}(4\\cos^2\\theta-1)d\\theta=\\dfrac12\\int_{-\\pi/3}^{\\pi/3}(1+2\\cos2\\theta)d\\theta=\\dfrac12\\left[\\theta+\\sin2\\theta\\right]_{-\\pi/3}^{\\pi/3}$。`,
      `代入得 $\\dfrac12\\left(\\dfrac{2\\pi}3+\\sqrt3\\right)=\\dfrac\\pi3+\\dfrac{\\sqrt3}2\\approx1.913$。关键是用 $4\\cos^2\\theta-1=1+2\\cos2\\theta$ 并正确代入端点；易错点是端点处的 $\\sin(\\pm2\\pi/3)=\\pm\\sqrt3/2$ 只算成 $\\sqrt3/4$。`,
    ],
  ), revision: 3 },
  solution(
    'q-dut-9-4-a2-v2', 'dut-9-2', 'advanced',
    `求立体 $\\Omega=\\{(x,y,z)\\mid x^2+y^2+z^2\\leqslant4,\\ x^2+y^2\\leqslant2x\\}$ 的体积。`,
    [
      `确定该立体在 $xOy$ 面上的投影。`,
      `对固定的 $(x,y)$ 写出 $z$ 的上下限，再将圆域部分化为极坐标。`,
    ],
    [
      `柱面 $r^2=2r\\cos\\theta$ 给出 $r=2\\cos\\theta$，$|\\theta|\\leqslant\\pi/2$；原点也包含在柱体内。投影即该圆盘。`,
      `固定投影点后，$z$ 从 $-\\sqrt{4-r^2}$ 到 $\\sqrt{4-r^2}$。`,
      `$V=\\int_{-\\pi/2}^{\\pi/2}d\\theta\\int_0^{2\\cos\\theta}2\\sqrt{4-r^2}\\,r\\,dr$。`,
      `内层为 $\\dfrac{16}{3}(1-|\\sin\\theta|^3)$，故 $V=\\dfrac{16}{3}(\\pi-\\dfrac43)=\\dfrac{16\\pi}{3}-\\dfrac{64}{9}$。`,
    ],
    [
      `体积计算要把球面高度与极坐标面积元 $r\\,dr\\,d\\theta$ 配合，内层才能直接换元。`,
      `若只考虑第一卦限，会漏掉柱体左右两侧的对称部分；若把 $|\\sin\\theta|^3$ 当成常数，也无法得到正确结果。`,
    ],
  ),
  solution(
    'q-dut-9-2-new-parameter-c112-a', 'dut-9-2', 'exam',
    `设 $a>1$，$D=\\{(x,y)\\mid x^2+y^2\\leqslant1\\}$。记 $F(a)=\\iint_D\\dfrac{x^2+y^2}{\\sqrt{a^2-x^2-y^2}}\\,d\\sigma$。求 $F(a)$，并计算 $\\lim_{a\\to1^+}F(a)$ 与 $F\'(a)$。`,
    [
      `用极坐标化为单变量积分，注意面积元中已有因子 $r$。`,
      `令 $u=a^2-r^2$ 完成内层积分，再求极限与导数。`,
    ],
    [
      `$F(a)=2\\pi\\int_0^1\\dfrac{r^3}{\\sqrt{a^2-r^2}}dr$。令 $u=a^2-r^2$，则 $r^2=a^2-u$，$rdr=-du/2$。`,
      `所以 $F(a)=\\pi\\left[\\dfrac43a^3-2a^2\\sqrt{a^2-1}+\\dfrac23(a^2-1)^{3/2}\\right]=\\dfrac{2\\pi}{3}\\left[2a^3-(2a^2+1)\\sqrt{a^2-1}\\right]$。`,
      `当 $a\\to1^+$ 时，$(a^2-1)^{3/2}\\to0$，故极限为 $4\\pi/3$。`,
      `$F'(a)=2\\pi a\\left(2a-\\dfrac{2a^2-1}{\\sqrt{a^2-1}}\\right)$。`,
      `也可由含参积分 $F\'(a)=-2\\pi a\\int_0^1\\dfrac{r^3}{(a^2-r^2)^{3/2}}dr$ 验证同一结果。`,
    ],
    [
      `$a>1$ 保证分母在闭圆盘上不为零，换元与含参求导均合法。`,
      `$r^2$ 与面积元 $r$ 合并后是 $r^3$；在 $a=1$ 时原积分仍收敛，但含参求导公式可能失去所需的连续条件。`,
    ],
  ),

  // 9-3：三重积分的投影法、截面法与对称性
  choice(
    'q-dut-9-6-b1-v2', 'dut-9-3', 'basic',
    `设 $\\Omega=\\{(x,y,z)\\mid(x,y)\\in D_{xy},\\ z_1(x,y)\\leqslant z\\leqslant z_2(x,y)\\}$，$f$ 连续。则 $\\iiint_\\Omega f\\,dv$ 化为三次积分正确的是`,
    [
      `$\\displaystyle\\iint_{D_{xy}}dxdy\\int_{z_1(x,y)}^{z_2(x,y)}f(x,y,z)\\,dz$`,
      `$\\displaystyle\\iint_{D_{xy}}dxdy\\int_{z_2(x,y)}^{z_1(x,y)}f(x,y,z)\\,dz$`,
      `$\\displaystyle\\iint_{D_{xy}}dxdy\\int_0^{z_2(x,y)}f(x,y,z)\\,dz$`,
      `$\\displaystyle\\int_{z_1}^{z_2}dz\\iint_{D_{xy}}f(x,y,z)\\,dxdy$，其中 $z_1,z_2$ 为常数`,
    ],
    'A',
    [
      `投影法先固定 $(x,y)$，沿 $z$ 方向从穿入曲面 $z_1(x,y)$ 积到穿出曲面 $z_2(x,y)$，再在投影区域上作二重积分。`,
      `B 上下限颠倒；C 漏掉 $z\\geqslant z_1(x,y)$ 的限制；D 把依赖 $x,y$ 的上下限误写成常数。`,
      `积分次序应由区域边界的表达难易决定，而不是机械地先积 $z$。`,
    ],
  ),
  blank(
    'q-dut-9-6-i3-v2', 'dut-9-3', 'intermediate',
    `设 $\\Omega=\\{(x,y,z)\\mid x^2+y^2\\leqslant1,\\ 0\\leqslant z\\leqslant1\\}$，则 $\\iiint_\\Omega x^2y\\,dv=$________。`,
    '0', '0', [],
    [
      `被积函数关于 $x$ 为偶函数、关于 $y$ 为奇函数，而圆柱体关于平面 $y=0$ 对称。`,
      `把 $y$ 换成 $-y$，区域不变而被积函数变号，因此积分只能为零。`,
    ],
  ),
  choice(
    'q-dut-9-6-i2-v2', 'dut-9-3', 'intermediate',
    `设 $\\Omega=\\{(x,y,z)\\mid(x^2+y^2)/a^2+z^2/c^2\\leqslant1\\}$（$a,c>0$），则 $\\iiint_\\Omega z^2\\,dv$ 等于`,
    [`$\\dfrac{4\\pi a^2c^3}{15}$`, `$\\dfrac{4\\pi a^2c^3}{5}$`, `$\\dfrac{4\\pi ac^3}{15}$`, `$\\dfrac{2\\pi a^2c^3}{15}$`],
    'A',
    [
      `水平截面为半径 $a\\sqrt{1-z^2/c^2}$ 的圆，面积 $\\pi a^2(1-z^2/c^2)$。`,
      `$\\iiint_\\Omega z^2dv=\\pi a^2\\int_{-c}^{c}(z^2-z^4/c^2)dz=\\dfrac{4\\pi a^2c^3}{15}$。`,
      `D 相当于只算上半部分；B 漏掉了 $z^4/c^2$ 项。`,
    ],
  ),
  solution(
    'q-dut-9-3-new-mass-c112-a', 'dut-9-3', 'advanced',
    `设 $\\Omega=\\{(x,y,z)\\mid x,y,z\\geqslant0,\\ x+y+z\\leqslant2\\}$，密度为 $\\rho=x+y+z+1$。求质量 $M$ 和质心坐标。`,
    [
      `利用对称性知三个质心坐标相同，只需计算 $M$ 与 $\\iiint_\\Omega x\\rho\\,dv$。`,
      `使用单纯形公式 $\\iiint_\\Omega x^py^qz^r\\,dv=\\dfrac{p!q!r!\\,2^{p+q+r+3}}{(p+q+r+3)!}$。`,
    ],
    [
      `区域体积为 $|\\Omega|=2^3/3!=4/3$。由单纯形公式，$\\iiint_\\Omega x\\,dv=\\iiint_\\Omega y\\,dv=\\iiint_\\Omega z\\,dv=1!\\,2^4/4!=2/3$。`,
      `故质量 $M=\\iiint_\\Omega(x+y+z+1)dv=3\\cdot\\dfrac23+\\dfrac43=\\dfrac{10}{3}$。`,
      `又有 $\\iiint_\\Omega x^2dv=2!\\,2^5/5!=8/15$，$\\iiint_\\Omega xy\\,dv=\\iiint_\\Omega xz\\,dv=2^5/5!=4/15$。`,
      `所以 $\\iiint_\\Omega x\\rho\\,dv=\\iiint_\\Omega(x^2+xy+xz+x)dv=\\dfrac{8}{15}+\\dfrac{4}{15}+\\dfrac{4}{15}+\\dfrac23=\\dfrac{26}{15}$。`,
      `因此 $\\bar x=\\dfrac{26/15}{10/3}=\\dfrac{13}{25}$；由对称性，质心为 $\\left(\\dfrac{13}{25},\\dfrac{13}{25},\\dfrac{13}{25}\\right)$。`,
    ],
    [
      `密度含一次项时，$x\\rho$ 含二次项；不能把均匀密度质心的 $1/2$ 直接作为答案。`,
      `单纯形公式可通过依次积分化为贝塔函数，系数中的阶乘来自 Gamma 函数在整数点的值。`,
    ],
  ),
  proof(
    'q-dut-9-3-new-ellipsoid-c112-a', 'dut-9-3', 'exam',
    `设 $a,b,c>0$，$\\Omega=\\{(x,y,z)\\mid x^2/a^2+y^2/b^2+z^2/c^2\\leqslant1\\}$。证明 $\\iiint_\\Omega x^2\\,dv=\\dfrac{4\\pi a^3bc}{15}$，并求 $\\Omega$ 对 $yOz$ 面的转动惯量（密度为 $1$）。`,
    [
      `作线性换元 $x=au,y=bv,z=cw$，写出体积元的伸缩因子。`,
      `在单位球内利用轮换对称性，把 $u^2$ 的积分写成 $(u^2+v^2+w^2)/3$ 的积分。`,
    ],
    [
      `换元后 $\\Omega$ 变为单位球 $B$，$dv=abc\\,dudvdw$，故 $\\iiint_\\Omega x^2dv=a^3bc\\iiint_Bu^2dudvdw$。`,
      `由轮换对称性 $\\iiint_Bu^2=\\iiint_Bv^2=\\iiint_Bw^2=\\dfrac13\\iiint_B(u^2+v^2+w^2)dudvdw$。`,
      `用球坐标得 $\\iiint_Bu^2=\\dfrac13\\int_0^{2\\pi}d\\theta\\int_0^\\pi\\sin\\varphi d\\varphi\\int_0^1\\rho^4d\\rho=\\dfrac{4\\pi}{15}$。`,
      `所以 $\\iiint_\\Omega x^2dv=4\\pi a^3bc/15$。到 $yOz$ 面的距离为 $|x|$，密度为 $1$ 时转动惯量 $I_{yz}=\\iiint_\\Omega x^2dv=4\\pi a^3bc/15$。`,
    ],
    [
      `换元同时改变被积函数和体积元：$x^2$ 变为 $a^2u^2$，体积元另乘 $abc$，合起来是 $a^3bc$。`,
      `对 $yOz$ 面的转动惯量使用 $x^2$，不是到原点的距离平方。`,
    ],
  ),

  // 9-4：第一类曲线积分
  choice(
    'q-dut-9-9-b2-v2', 'dut-9-4', 'basic',
    `设 $L$ 由 $x=\\varphi(t),y=\\psi(t)$（$\\alpha\\leqslant t\\leqslant\\beta$）给出，$\\varphi\',\\psi\'$ 不同时为零。则 $\\int_L f(x,y)\\,ds$ 化为定积分正确的是`,
    [
      `$\\displaystyle\\int_\\alpha^\\beta f(\\varphi(t),\\psi(t))\\,dt$`,
      `$\\displaystyle\\int_\\beta^\\alpha f(\\varphi(t),\\psi(t))\\sqrt{\\varphi\'(t)^2+\\psi\'(t)^2}\\,dt$`,
      `$\\displaystyle\\int_\\alpha^\\beta f(\\varphi(t),\\psi(t))\\sqrt{\\varphi\'(t)^2+\\psi\'(t)^2}\\,dt$`,
      `$\\displaystyle\\int_\\alpha^\\beta f(\\varphi(t),\\psi(t))[\\varphi\'(t)+\\psi\'(t)]\\,dt$`,
    ],
    'C',
    [
      `第一类曲线积分要同时替换 $x,y,ds$，其中 $ds=\\sqrt{\\varphi\'(t)^2+\\psi\'(t)^2}dt$，积分限取 $\\alpha<\\beta$。`,
      `B 上下限颠倒；A 漏了弧长元素；D 把速度的模误写为分量之和。`,
      `参数反向时两个速度分量同时变号，但 $ds$ 不变，说明第一类曲线积分与方向无关。`,
    ],
  ),
  choice(
    'q-dut-9-9-i4-v2', 'dut-9-4', 'intermediate',
    `设 $\\Gamma:x=\\cos t,y=\\sin t,z=t$，$0\\leqslant t\\leqslant\\pi$，则 $\\int_\\Gamma(x+y+z)\\,ds$ 等于`,
    [`$\\pi^2/\\sqrt2$`, `$\\pi^2$`, `$\\sqrt2\\pi^2$`, `$\\pi^2/2$`],
    'A',
    [
      `$ds=\\sqrt{\\sin^2t+\\cos^2t+1}dt=\\sqrt2dt$。`,
      `原式 $=\\sqrt2\\int_0^\\pi(\\cos t+\\sin t+t)dt=\\sqrt2(2+\\pi^2/2)=\\sqrt2\\pi^2/2=\\pi^2/\\sqrt2$。`,
      `$\\int_0^\\pi\\cos tdt=0$，但 $\\int_0^\\pi\\sin tdt=2$，不能把后者也当成零。`,
    ],
  ),
  solution(
    'q-dut-9-4-new-composite-c112-a', 'dut-9-4', 'advanced',
    `设 $L$ 由线段 $L_1:(0,0)\\to(1,0)$ 和抛物线弧 $L_2:y=1-x^2$ 上从 $(1,0)$ 到 $(0,1)$ 的部分组成。求 $\\int_Lx\\,ds$。`,
    [
      `利用可加性把 $L$ 拆成两段分别参数化。`,
      `两段均以 $x$ 为参数，但 $L_2$ 的走向是从 $1$ 到 $0$。`,
    ],
    [
      `$L_1$ 上 $ds=dx$，$\\int_{L_1}x\\,ds=\\int_0^1x\\,dx=1/2$。`,
      `$L_2$ 上 $y\'=-2x$，$ds=\\sqrt{1+4x^2}dx$。第一类积分与走向无关，故 $\\int_{L_2}x\\,ds=\\int_0^1x\\sqrt{1+4x^2}dx$。`,
      `令 $u=1+4x^2$，得 $\\int_{L_2}x\\,ds=\\dfrac18\\int_1^5u^{1/2}du=\\dfrac{5\\sqrt5-1}{12}$。`,
      `合计 $\\int_Lx\\,ds=\\dfrac12+\\dfrac{5\\sqrt5-1}{12}=\\dfrac{5+5\\sqrt5}{12}$。`,
    ],
    [
      `分段光滑曲线要逐段计算后相加，不能只用一条统一参数式覆盖折点。`,
      `第一类曲线积分化为定积分时取递增参数限，不能套用第二类积分“起点决定下限”的规则。`,
    ],
  ),
  proof(
    'q-dut-9-4-new-cauchy-c112-a', 'dut-9-4', 'exam',
    `设 $f$ 在光滑曲线弧 $L$ 上连续，$s$ 为 $L$ 的长度。证明 $\\left(\\int_Lf\\,ds\\right)^2\\leqslant s\\int_Lf^2\\,ds$，并求等号条件。`,
    [
      `把 $L$ 参数化，应用定积分的柯西—施瓦茨不等式。`,
      `等号情形考察二次式 $\\int_L(f-c)^2ds$ 的最小值。`,
    ],
    [
      `设 $x=\\varphi(t),y=\\psi(t)$，$a\\leqslant t\\leqslant b$，$w=\\sqrt{\\varphi\'^2+\\psi\'^2}>0$。则 $s=\\int_a^bwdt$，$\\int_Lfds=\\int_a^bfwdt$，$\\int_Lf^2ds=\\int_a^bf^2wdt$。`,
      `由定积分柯西—施瓦茨不等式，$(\\int_a^bfwdt)^2\\leqslant(\\int_a^bf^2wdt)(\\int_a^bwdt)$，即所需结论。`,
      `若 $s>0$，令 $A=\\int_Lf^2ds,B=\\int_Lfds$。对任意 $c$，$0\\leqslant\\int_L(f-c)^2ds=A-2cB+c^2s$。取 $c=B/s$，得 $A-B^2/s\\geqslant0$。`,
      `等号成立当且仅当 $\\int_L(f-B/s)^2ds=0$。由连续性和 $ds>0$，这等价于 $f$ 在 $L$ 上恒为常数（包括零函数）。`,
    ],
    [
      `把 $w(t)$ 看作正权重，就能把定积分不等式转为曲线积分形式。`,
      `等号条件来自二次式取最小值，不能只凭柯西—施瓦茨等号条件而忽略 $L$ 的连通性。`,
    ],
  ),

  // 9-5：第二类曲线积分与两类曲线积分的联系
  choice(
    'q-dut-9-10-i3-v2', 'dut-9-5', 'basic',
    `变力 $\\boldsymbol F=(2x-y)\\boldsymbol i+(x+3y)\\boldsymbol j$ 作用质点沿直线从 $(0,0)$ 移到 $(1,1)$，所作功为`,
    [`$\\dfrac{7}{2}$`, `$\\dfrac{5}{2}$`, `$3$`, `$\\dfrac{9}{2}$`],
    'B',
    [
      `令 $x=t,y=t$，$0\\leqslant t\\leqslant1$，则 $dx=dy=dt$，$\\boldsymbol F=(t,4t)$。`,
      `$W=\\int_0^1\\boldsymbol F\\cdot d\\boldsymbol r=\\int_0^1(t+4t)dt=5/2$。`,
      `变力作功必须把力沿路径逐点代入，不能只取起点和终点的力作平均。`,
    ],
  ),
  choice(
    'q-dut-9-11-i4-v2', 'dut-9-5', 'intermediate',
    `设 $L$ 为 $x=t^2,y=t^3$ 上从 $(0,0)$ 到 $(1,1)$ 的有向弧，则 $\\int_L(2xy\\,dx+x^2\\,dy)$ 等于`,
    [`$1$`, `$\\dfrac{1}{2}$`, `$\\dfrac{5}{7}$`, `$\\dfrac{2}{3}$`],
    'A',
    [
      `$dx=2tdt,dy=3t^2dt$，故 $2xydx+x^2dy=2t^5\\cdot2t\\,dt+t^4\\cdot3t^2dt=7t^6dt$。`,
      `参数从起点 $0$ 到终点 $1$，所以积分 $=\\int_0^17t^6dt=1$。`,
      `被积式为 $d(x^2y)$，也可由端点直接得 $1$；漏掉 $dy$ 项会错得 $1/2$。`,
    ],
  ),
  blank(
    'q-dut-9-12-i2-v2', 'dut-9-5', 'intermediate',
    `设 $L$ 为单位圆 $x^2+y^2=1$ 的上半圆弧，从 $(1,0)$ 沿逆时针方向到 $(-1,0)$。利用两类曲线积分关系，$\\int_L(-y\\,dx+x\\,dy)=$________。`,
    'π', '\\pi', ['pi', '3.141592653589793'],
    [
      `逆时针单位切向量为 $\\boldsymbol\\tau=(-y,x)$，故 $dx=-y\\,ds,dy=x\\,ds$。`,
      `于是 $\\int_L(-y\\,dx+x\\,dy)=\\int_L(y^2+x^2)ds=\\int_Lds=\\pi$。`,
      `若取顺时针方向，单位切向量反向，积分变为 $-\\pi$。`,
    ],
  ),
  solution(
    'q-dut-9-11-i2-v2', 'dut-9-5', 'advanced',
    `设 $L$ 是任一分段光滑曲线，起点 $(0,0)$，终点 $(1,1)$。计算 $\\int_L[(2xy+ye^x)dx+(x^2+e^x)dy]$，并说明路径选择为何不影响结果。`,
    [
      `寻找原函数 $u$，使 $u_x=2xy+ye^x$，$u_y=x^2+e^x$。`,
      `由 $u_x$ 对 $x$ 积分，再比较 $u_y$ 确定只含 $y$ 的项。`,
    ],
    [
      `对 $x$ 积分得 $u=x^2y+ye^x+\\varphi(y)$。`,
      `再求 $u_y=x^2+e^x+\\varphi'(y)$，与 $Q=x^2+e^x$ 比较，取 $\\varphi(y)=0$，则 $u=x^2y+ye^x$。`,
      `直接验证 $u_x=2xy+ye^x=P$，$u_y=x^2+e^x=Q$。`,
      `因此被积式为全微分 $du$，积分只与端点有关：$u(1,1)-u(0,0)=(1+e)-0=1+e$。`,
    ],
    [
      `寻找原函数时，积分“另一个变量”得到的项可能含有当前积分变量，比较偏导后才能确定 $\\varphi$。`,
      `全微分条件保证路径无关；若反向，积分应为 $-(1+e)$。`,
    ],
  ),

  // 9-6：格林公式与路径无关性
  choice(
    'q-dut-9-13-b2-v2', 'dut-9-6', 'basic',
    `设 $D$ 是复连通区域，$L_1,L_2$ 分别为其外边界和全部内边界，均取正向。格林公式表述正确的是`,
    [
      `$\\displaystyle\\oint_{L_1}Pdx+Qdy=\\iint_D(Q_x-P_y)dxdy$`,
      `$\\displaystyle\\left(\\oint_{L_1}+\\sum\\oint_{L_2}\\right)(Pdx+Qdy)=\\iint_D(Q_x-P_y)dxdy$`,
      `$\\displaystyle\\left(\\oint_{L_1}-\\sum\\oint_{L_2}\\right)(Pdx+Qdy)=\\iint_D(Q_x+P_y)dxdy$`,
      `$\\displaystyle\\oint_{L_1}Pdx+Qdy=0$，因为 $D$ 有洞`,
    ],
    'B',
    [
      `正向为区域始终在左侧，因此外边界逆时针、内边界顺时针；格林公式必须对全部正向边界求和。`,
      `A 漏掉内边界；C 的内边界符号和旋度均错；D 把复连通误认为自动使积分等于零。`,
      `若 $Q_x-P_y\\equiv0$，则全部边界积分之和为零，而不是外边界单独为零。`,
    ],
  ),
  choice(
    'q-dut-9-13-i1-v2', 'dut-9-6', 'intermediate',
    `设 $L$ 是单位圆 $x^2+y^2=1$ 的逆时针边界，$D$ 为单位圆盘，则 $\\oint_Ly^2dx+x^2dy$ 等于`,
    [`$\\pi$`, `$-\\pi$`, `$0$`, `$2\\pi$`],
    'C',
    [
      `取 $P=y^2,Q=x^2$，则 $Q_x-P_y=2x-2y$。由格林公式，原式 $=\\iint_D2(x-y)dxdy$。`,
      `$D$ 关于两坐标轴对称，$x$ 与 $y$ 在 $D$ 上的积分均为零，故原式为零。`,
      `这里分别使用关于 $x$ 轴、$y$ 轴的对称性，不能只用关于原点的中心对称性。`,
    ],
  ),
  solution(
    'q-dut-9-14-i4-v2', 'dut-9-6', 'advanced',
    `设 $P=\\dfrac{-y}{x^2+y^2},Q=\\dfrac{x}{x^2+y^2}$，$D=\\{(x,y)\\mid1\\leqslant x^2+y^2\\leqslant4\\}$。计算 $P,Q$ 沿 $D$ 正向边界 $L$ 的积分。`,
    [
      `检查原点是否属于 $D$，判断格林公式的连通性条件。`,
      `分别参数化外圆与内圆，注意内圆的正向是顺时针。`,
    ],
    [
      `$P,Q$ 在 $D$ 上具有一阶连续偏导数，且 $Q_x=P_y=(y^2-x^2)/(x^2+y^2)^2$。原点不在 $D$ 内，$D$ 为复连通区域。`,
      `由格林公式 $\\oint_LPdx+Qdy=\\iint_D(Q_x-P_y)dxdy=0$。内边界必须取顺时针。`,
      `直接验证：外圆 $x=2\\cos t,y=2\\sin t$，$t:0\\to2\\pi$，代入得 $Pdx+Qdy=dt$，积分为 $2\\pi$。`,
      `内圆 $x=\\cos t,y=\\sin t$，顺时针即 $t:0\\to-2\\pi$，积分为 $-2\\pi$。两者相加为零。`,
    ],
    [
      `$D$ 有洞，不能直接使用仅对单连通区域成立的“交叉偏导相等则闭曲线积分为零”的简化结论。`,
      `格林公式给出总积分为零，但外圆单独积分不为零，内边界恰好抵消它。`,
    ],
  ),
  proof(
    'q-dut-9-14-a2-v2', 'dut-9-6', 'exam',
    `设 $D$ 是 $\\mathbb R^2$ 中的单连通开区域，$P,Q$ 在 $D$ 上具有一阶连续偏导数且 $Q_x=P_y$。证明存在 $u\\in C^2(D)$，使 $u_x=P,u_y=Q$。`,
    [
      `固定基点，用平行于坐标轴的折线构造 $u$。`,
      `利用 $Q_x=P_y$ 交换积分次序验证 $u_y=Q$。`,
    ],
    [
      `先设 $D$ 为凸区域，取基点 $O$，定义 $u(x,y)=\\int_0^xP(t,0)dt+\\int_0^yQ(x,s)ds$。此时两段坐标轴平行线段均在 $D$ 内。`,
      `$u_x=P(x,0)+\\int_0^yQ_x(x,s)ds=P(x,0)+\\int_0^yP_y(x,s)ds=P(x,y)$。`,
      `又 $u_y=Q(x,y)$。由 $P,Q$ 连续，$u_x,u_y$ 连续，且 $u_{xy}=Q_x=P_y=u_{yx}$，故 $u\\in C^2(D)$。`,
      `对一般单连通开区域，单连通性保证任意闭曲线所围区域不含洞。用格林公式可证任意闭路径积分为零，从而折线积分与路径无关，可同样定义 $u$；在重叠处两原函数只差常数，统一基点后粘合。`,
    ],
    [
      `必须处理定义域全局性：单连通开区域未必凸，不能不加说明地假定任意水平线段都在 $D$ 内。`,
      `凸区域证明的核心是 $\\int_0^yQ_xds=\\int_0^yP_yds$；一般情形再用闭曲线积分为零保证路径无关。`,
    ],
  ),
  solution(
    'q-dut-9-6-new-green-c112-a', 'dut-9-6', 'exam',
    `设 $L$ 是三角形 $O(0,0),A(1,0),B(1,1)$ 的正向边界。计算 $\\oint_Ly\\,dx+xe^{-y}\\,dy$。`,
    [
      `取 $P=y,Q=xe^{-y}$，用格林公式转化为二重积分。`,
      `分别计算 $OA,AB,BO$ 上的曲线积分以校验。`,
    ],
    [
      `$Q_x-P_y=e^{-y}-1$。区域 $D:0\\leqslant y\\leqslant1,\\ y\\leqslant x\\leqslant1$，故原式 $=\\int_0^1(1-y)(e^{-y}-1)dy=\\dfrac1e-\\dfrac12$。`,
      `直接校验：$OA$ 上积分为零；$AB$ 上 $x=1,dx=0,y:0\\to1$，积分为 $\\int_0^1e^{-y}dy=1-\\dfrac1e$。`,
      `$BO$ 上 $y=x,x:1\\to0$，积分为 $\\int_1^0(x+xe^{-x})dx=-\\dfrac12-\\left(1-\\dfrac2e\\right)=-\\dfrac32+\\dfrac2e$。`,
      `三者相加得 $1-\\dfrac1e-\\dfrac32+\\dfrac2e=\\dfrac1e-\\dfrac12$，与格林公式结果一致。`,
    ],
    [
      `格林公式中的投影区域必须按 $y\\leqslant x\\leqslant1$ 分层，不能误写为 $0\\leqslant x\\leqslant y$。`,
      `直接计算三条有向边时，$BO$ 的积分限为 $1\\to0$，各项符号要与走向一致。`,
    ],
  ),

  // 9-7：第一类曲面积分
  choice(
    'q-dut-9-16-b1-v2', 'dut-9-7', 'basic',
    `设 $\\Sigma:z=z(x,y)$ 在 $D_{xy}$ 上具有连续一阶偏导数，则 $\\iint_\\Sigma f(x,y,z)\\,dS$ 化为二重积分时，面积元素应取`,
    [
      `$dxdy$`,
      `$(1+z_x^2+z_y^2)dxdy$`,
      `$\\sqrt{1+z_x+z_y}\\,dxdy$`,
      `$\\sqrt{1+z_x^2+z_y^2}\\,dxdy$`,
    ],
    'D',
    [
      `切向量 $(1,0,z_x)$ 与 $(0,1,z_y)$ 的叉积模为 $\\sqrt{1+z_x^2+z_y^2}$，故 $dS=\\sqrt{1+z_x^2+z_y^2}dxdy$。`,
      `同时要把 $z$ 换成 $z(x,y)$，把 $\\Sigma$ 换成投影区域 $D_{xy}$。`,
      `A 是平面面积元；B 漏根号；C 漏偏导数的平方。`,
    ],
  ),
  choice(
    'q-dut-9-16-i4-v2', 'dut-9-7', 'intermediate',
    `设 $\\Sigma$ 为柱面 $x^2+y^2=1$ 上 $0\\leqslant z\\leqslant1$ 的侧面。计算 $\\iint_\\Sigma f\\,dS$ 时，可行方案是`,
    [
      `投影到 $xOy$ 面，使用 $dS=\\sqrt{1+z_x^2+z_y^2}dxdy$`,
      `投影到 $yOz$ 面，把曲面写成 $x=\\sqrt{1-y^2}$，使用相应面积元`,
      `因为侧面垂直于 $xOy$ 面，所以积分必为零`,
      `因为柱面不是平面，所以第一类曲面积分不存在`,
    ],
    'B',
    [
      `柱面不能整体写成 $z=z(x,y)$。可分成前后两片 $x=\\pm\\sqrt{1-y^2}$，分别向 $yOz$ 面投影。`,
      `单片 $x=x(y,z)$ 上 $dS=\\sqrt{1+x_y^2}dydz$，最后把两片相加。`,
      `垂直投影为零只适用于第二类曲面积分的相应投影项；第一类积分使用真实面积元，一般不为零。`,
    ],
  ),
  solution(
    'q-dut-9-7-new-density-c112-a', 'dut-9-7', 'advanced',
    `设 $\\Sigma$ 为抛物面 $z=1-x^2-y^2$ 在 $xOy$ 面上方的部分，面密度 $\\rho=x^2+y^2+1$。求质量。`,
    [
      `写出投影圆盘并计算面积元素。`,
      `化为极坐标，令 $u=1+4r^2$ 完成积分。`,
    ],
    [
      `投影 $D:x^2+y^2\\leqslant1$。$z_x=-2x,z_y=-2y$，故 $dS=\\sqrt{1+4r^2}dxdy$。`,
      `$M=2\\pi\\int_0^1(r^2+1)r\\sqrt{1+4r^2}dr$。`,
      `令 $u=1+4r^2$，$rdr=du/8$，$r^2+1=(u+3)/4$，故 $M=\\dfrac\\pi{16}\\int_1^5(u+3)\\sqrt u\\,du$。`,
      `$M=\\dfrac\\pi{16}[\\dfrac25u^{5/2}+2u^{3/2}]_1^5=\\dfrac\\pi{20}(25\\sqrt5-3)$。`,
    ],
    [
      `面密度必须乘真实曲面面积，不能只乘水平投影面积。`,
      `换元后两个系数 $1/4$ 与 $1/8$ 要相乘，再乘极坐标角向的 $2\\pi$。`,
    ],
  ),
  proof(
    'q-dut-9-7-new-moment-c112-a', 'dut-9-7', 'exam',
    `设球面 $\\Sigma:x^2+y^2+z^2=a^2$（$a>0$）。证明 $\\iint_\\Sigma xy\\,dS=0$ 与 $\\iint_\\Sigma x^2\\,dS=4\\pi a^4/3$。若密度 $\\rho=k(x^2+y^2+z^2)$，求球面质量。`,
    [
      `用关于坐标平面的对称性处理 $xy$，用轮换对称性处理平方项。`,
      `在球面上把密度化为常数，再用球面面积。`,
    ],
    [
      `球面关于 $x=0$ 对称，$xy$ 关于 $x$ 为奇函数，故 $\\iint_\\Sigma xy\\,dS=0$。同理 $yz,zx$ 的积分也为零。`,
      `由轮换对称性 $I_x=I_y=I_z$，故 $3I_x=\\iint_\\Sigma(x^2+y^2+z^2)dS=a^2\\cdot4\\pi a^2$，从而 $I_x=4\\pi a^4/3$。`,
      `在 $\\Sigma$ 上 $\\rho=ka^2$，故 $M=\\iint_\\Sigma\\rho dS=ka^2\\cdot4\\pi a^2=4\\pi ka^4$。`,
    ],
    [
      `对称性要求区域与奇偶性匹配；轮换对称性要求三个坐标在区域方程中地位相同。`,
      `密度虽按二次型书写，在该球面上实际为常数，不能误当作空间体内密度再算体积。`,
    ],
  ),

  // 9-8：第二类曲面积分
  { ...choice(
    'q-dut-9-18-i3-v2', 'dut-9-8', 'basic',
    `设 $\\Sigma$ 为 $z=1-x-y$ 在第一卦限的部分，取上侧，则 $\\iint_\\Sigma(x^2+y^2+z)\\,dxdy$ 等于`,
    [`$\\dfrac{1}{3}$`, `$\\dfrac{1}{2}$`, `$\\dfrac{3}{4}$`, `$1$`],
    'C',
    [
      `取上侧取正号，$z=1-x-y$，投影 $D:x,y\\geqslant0,x+y\\leqslant1$。被积函数化为 $x^2+y^2+1-x-y$。`,
      `$\\iint_Dx=\\iint_Dy=1/6$，$\\iint_Dx^2=\\iint_Dy^2=1/12$，$|D|=1/2$。`,
      `原式 $=1/12+1/12+1/2-1/6-1/6=3/4$。若代入 $\\sqrt3dxdy$，就误算成第一类曲面积分。`,
    ],
  ), erratum: '【C.1.3 勘误】原解末步算错：$1/12+1/12+1/2-1/6-1/6=1/3$（非 $3/4$），正确选项为 A。正确修正版见 q-dut-9-18-i3-v3。' },
  { ...choice(
    'q-dut-9-18-i3-v3', 'dut-9-8', 'basic',
    `设 $\\Sigma$ 为 $z=1-x-y$ 在第一卦限的部分，取上侧，则 $\\iint_\\Sigma(x^2+y^2+z)\\,dxdy$ 等于`,
    [`$\\dfrac{1}{3}$`, `$\\dfrac{1}{2}$`, `$\\dfrac{3}{4}$`, `$1$`],
    'A',
    [
      `取上侧取正号，$z=1-x-y$，投影区域 $D:x\\ge0,y\\ge0,x+y\\le1$，被积函数化为 $x^2+y^2+1-x-y$。`,
      `在 $D$ 上 $\\iint_Dx=\\iint_Dy=\\dfrac16$，$\\iint_Dx^2=\\iint_Dy^2=\\dfrac1{12}$，$|D|=\\dfrac12$。`,
      `故原式 $=2\\cdot\\dfrac1{12}+\\dfrac12-2\\cdot\\dfrac16=\\dfrac16+\\dfrac12-\\dfrac13=\\dfrac13$，选 A。关键是把 $dxdy$ 型曲面积分直接投影到 $xOy$ 面（上侧取正）；易错点是常数项面积或 $\\iint x$ 的值算错。`,
    ],
  ), revision: 3 },
  choice(
    'q-dut-9-19-i4-v2', 'dut-9-8', 'intermediate',
    `设 $\\Sigma$ 为锥面 $z=\\sqrt{x^2+y^2}$ 上 $0\\leqslant z\\leqslant1$ 的部分，取下侧。计算 $\\iint_\\Sigma f(x,y,z)\\,dydz$ 的方案正确的是`,
    [
      `投影到 $xOy$ 面，写成 $-\\iint_{x^2+y^2\\leqslant1}f(x,y,\\sqrt{x^2+y^2})dxdy$`,
      `投影到 $yOz$ 面，前、后两片分别取正、负号后相加`,
      `投影到 $yOz$ 面，因为锥面是曲面，所以积分必为零`,
      `直接投影到 $xOy$ 面，再乘以 $\\sqrt{1+z_x^2+z_y^2}$`,
    ],
    'B',
    [
      `$dydz$ 对应向 $yOz$ 面投影。锥面分成 $x=\\sqrt{z^2-y^2}$ 与 $x=-\\sqrt{z^2-y^2}$ 两片，法向的 $x$ 分量分别为正、负。`,
      `两片分别化为 $D_{yz}=\\{(y,z)\\mid z^2-y^2\\geq0,0\\leqslant z\\leqslant1\\}$ 上的二重积分，前片取正、后片取负。`,
      `A、D 把 $dydz$ 错当成 $dxdy$；C 混淆了“某投影项为零”和“任意曲面第二类积分为零”。`,
    ],
  ),
  solution(
    'q-dut-9-19-i3-v2', 'dut-9-8', 'advanced',
    `设 $\\Sigma$ 由抛物面 $z=x^2+y^2$ 上 $0\\leqslant z\\leqslant1$ 的部分（取下侧）和圆盘 $z=1,x^2+y^2\\leqslant1$（取上侧）组成。求 $\\iint_\\Sigma z^2\\,dxdy$。`,
    [
      `把 $\\Sigma$ 分成抛物面与圆盘，分别确定侧和投影。`,
      `抛物面上 $z=r^2$，圆盘上 $z=1$。`,
    ],
    [
      `抛物面 $\\Sigma_1$ 投影为 $D:x^2+y^2\\leqslant1$，取下侧，故 $\\iint_{\\Sigma_1}z^2dxdy=-\\iint_Dr^4dxdy$。`,
      `极坐标得 $\\iint_Dr^4dxdy=2\\pi\\int_0^1r^5dr=\\pi/3$，故 $\\Sigma_1$ 贡献 $-\\pi/3$。`,
      `圆盘 $\\Sigma_2$ 取上侧，$z=1$，贡献 $\\iint_D1dxdy=\\pi$。`,
      `总和为 $-\\pi/3+\\pi=2\\pi/3$。`,
    ],
    [
      `两片投影区域相同但侧的符号相反，不能直接抵消；被积函数值也不同。`,
      `第一类曲面积分的面积元 $dS$ 不能代替本题的 $dxdy$。`,
    ],
  ),
  proof(
    'q-dut-9-8-new-projection-c112-a', 'dut-9-8', 'exam',
    `设 $\\Sigma:z=z(x,y)$ 在 $D$ 上具有连续一阶偏导数，取上侧。证明 $dxdy=\\dfrac{dS}{\\sqrt{1+z_x^2+z_y^2}}$，并由此证明 $\\iint_\\Sigma(x,y,1)\\cdot\\boldsymbol n\\,dS=\\iint_D(1-xz_x-yz_y)dxdy$。`,
    [
      `取参数 $(x,y)$，计算 $\\boldsymbol r_x\\times\\boldsymbol r_y$。`,
      `把 $\\boldsymbol n\\,dS$ 写成 $(-z_x,-z_y,1)dxdy$。`,
    ],
    [
      `$\\boldsymbol r=(x,y,z(x,y))$，$\\boldsymbol r_x=(1,0,z_x)$，$\\boldsymbol r_y=(0,1,z_y)$。`,
      `$\\boldsymbol r_x\\times\\boldsymbol r_y=(-z_x,-z_y,1)$，模为 $\\sqrt{1+z_x^2+z_y^2}$。取上侧时 $\\boldsymbol n=\\dfrac{(-z_x,-z_y,1)}{\\sqrt{1+z_x^2+z_y^2}}$，$dS=\\sqrt{1+z_x^2+z_y^2}dxdy$。`,
      `故 $\\boldsymbol n\\,dS=(-z_x,-z_y,1)dxdy$，从而 $dxdy=dS/\\sqrt{1+z_x^2+z_y^2}$。`,
      `于是 $\\iint_\\Sigma(x,y,1)\\cdot\\boldsymbol n\\,dS=\\iint_D(-xz_x-yz_y+1)dxdy=\\iint_D(1-xz_x-yz_y)dxdy$。`,
    ],
    [
      `有向面积元素 $\\boldsymbol n\\,dS$ 已合并方向与面积，比单独的法向量更便于计算第二类曲面积分。`,
      `若取下侧，三个投影都变号，公式右端应整体取负。`,
    ],
  ),

  // 9-9：高斯公式、斯托克斯公式与补面
  choice(
    'q-dut-9-20-b1-v2', 'dut-9-9', 'basic',
    `设 $\\Sigma$ 是 $\\Omega$ 的边界曲面，取外侧，$\\boldsymbol A=(P,Q,R)$ 在 $\\Omega$ 上具有一阶连续偏导数。高斯公式为`,
    [
      `$\\displaystyle\\oiint_\\Sigma\\boldsymbol A\\cdot\\boldsymbol n\\,dS=\\iiint_\\Omega(P_x+Q_y+R_z)dv$`,
      `$\\displaystyle\\oiint_\\Sigma\\boldsymbol A\\cdot\\boldsymbol n\\,dS=\\iiint_\\Omega(P_y+Q_z+R_x)dv$`,
      `$\\displaystyle\\oiint_\\Sigma\\boldsymbol A\\cdot\\boldsymbol n\\,dS=\\iiint_\\Omega(P_x-Q_y-R_z)dv$`,
      `$\\displaystyle\\oiint_\\Sigma\\boldsymbol A\\cdot\\boldsymbol n\\,dS=\\oint_{\\partial\\Omega}Pdx+Qdy+Rdz$`,
    ],
    'A',
    [
      `高斯公式把外侧封闭曲面上的通量化为散度 $P_x+Q_y+R_z$ 的三重积分。`,
      `B 的分量配对错误；C 符号错误；D 混淆了曲面积分与曲线积分。`,
      `取内侧时法向反向，通量变号，不能忽略“外侧”条件。`,
    ],
  ),
  choice(
    'q-dut-9-21-i4-v2', 'dut-9-9', 'intermediate',
    `设 $\\Gamma$ 为 $x^2+y^2=1,z=0$，从 $z$ 轴正向看为逆时针。取 $\\Sigma$ 为圆盘 $x^2+y^2\\leqslant1,z=0$ 上侧，则斯托克斯公式中 $\\iint_\\Sigma(R_y-Q_z)dydz$ 为`,
    [`$\\pi$`, `$2\\pi$`, `$-\\pi$`, `$0$`],
    'D',
    [
      `$\\Sigma$ 是水平面，法向量为 $(0,0,1)$，故 $dydz=\\cos\\alpha\\,dS=0$。`,
      `无论 $R_y-Q_z$ 的表达式如何，该项对曲面积分的贡献都是零。`,
      `这里投影为零源于法向没有 $x$ 分量；若曲面为竖直平面，则对应另一个投影项为零。`,
    ],
  ),
  solution(
    'q-dut-9-20-i3-v2', 'dut-9-9', 'advanced',
    `设 $\\Sigma$ 为上半球面 $z=\\sqrt{1-x^2-y^2}$，取上侧。计算 $\\iint_\\Sigma(x^2+y^2+z)\\,dxdy$。`,
    [
      `补上 $z=0,x^2+y^2\\leqslant1$ 的下侧，使闭曲面取外侧。`,
      `用高斯公式后减去辅助面上的积分。`,
    ],
    [
      `令 $P=Q=0,R=x^2+y^2+z$，散度 $R_z=1$。闭曲面所围上半球体积为 $2\\pi/3$。`,
      `故 $\\iint_{\\Sigma+\\Sigma_1}Rdxdy=2\\pi/3$。`,
      `辅助面 $\\Sigma_1$ 取下侧，$z=0$，故 $R=x^2+y^2$，其积分为 $-\\iint_D(x^2+y^2)dxdy=-\\pi/2$。`,
      `所以 $\\iint_\\Sigma Rdxdy=2\\pi/3-(-\\pi/2)=7\\pi/6$。`,
      `直接验证：原式 $=2\\pi\\int_0^1(r^3+r\\sqrt{1-r^2})dr=2\\pi(1/4+1/3)=7\\pi/6$。`,
    ],
    [
      `补面方向必须与开口方向相反，最后是“闭曲面积分减辅助面积分”。`,
      `辅助面 $z=0$ 上 $R=x^2+y^2$ 不为零，不能因 $z=0$ 就漏项。`,
    ],
  ),
  { ...solution(
    'q-dut-9-9-new-parameter-c112-a', 'dut-9-9', 'exam',
    `设 $\\boldsymbol A=(x^2,z,0)$，$\\Sigma$ 为锥面 $z=\\sqrt{x^2+y^2}$ 上 $0\\leqslant z\\leqslant1$ 的部分，取上侧。用斯托克斯公式计算 $\\oint_{\\partial\\Sigma}\\boldsymbol A\\cdot d\\boldsymbol r$。`,
    [
      `计算旋度，判断哪些投影项非零。`,
      `将锥面投影到 $xOy$ 面，并用边界直接校验方向。`,
    ],
    [
      `$P=x^2$，$Q=z$，$R=0$，故 $\\nabla\\times\\boldsymbol A=(R_y-Q_z,P_z-R_x,Q_x-P_y)=(0-1,0-0,0-0)=(-1,0,0)$。`,
      `上侧锥面 $z=f(x,y)=\\sqrt{x^2+y^2}$ 的法向量元 $\\boldsymbol n\\,dS=(-f_x,-f_y,1)dxdy$，故 $(\\nabla\\times\\boldsymbol A)\\cdot\\boldsymbol n\\,dS=-1\\cdot(-x/\\sqrt{x^2+y^2})\\,dxdy=\\dfrac{x}{\\sqrt{x^2+y^2}}dxdy$。`,
      `投影 $D:x^2+y^2\\leqslant1$，被积函数关于 $x$ 为奇函数、区域关于 $y$ 轴对称，故积分 $=0$。`,
      `边界是 $z=1$ 上半径为 $1$ 的圆，按右手规则取逆时针。参数 $x=\\cos t,y=\\sin t,z=1$，$\\boldsymbol A=(\\cos^2t,1,0)$，$d\\boldsymbol r=(-\\sin t,\\cos t,0)dt$，直接积分为 $\\int_0^{2\\pi}(-\\cos^2t\\sin t+\\cos t)dt=0+0=0$。`,
    ],
    [
      `上侧锥面的法向有正 $z$ 分量，因此边界从上方看为逆时针。`,
      `旋度分量次序为 $(R_y-Q_z,P_z-R_x,Q_x-P_y)$；本题只有 $R_y-Q_z=-1$ 非零，$Q_x=0$。`,
    ],
  ), erratum: '【C.1.3 勘误】原解析把旋度误算为 $(0,0,-2x)$（那是 $\\boldsymbol A=(x^2,z^2,0)$ 或误取 $Q=x^2$ 的痕迹）；本题 $Q=z$，正确旋度为 $(-1,0,0)$，通量为 $\\iint_D\\frac{x}{\\sqrt{x^2+y^2}}dxdy=0$。结论 $0$ 不变，仅补正计算过程。' },
  proof(
    'q-dut-9-9-new-curl-c112-a', 'dut-9-9', 'exam',
    `设 $\\Sigma$ 是分片光滑的封闭曲面，取外侧，$\\boldsymbol A=(P,Q,R)$ 在包含 $\\Sigma$ 的某区域上具有二阶连续偏导数。证明 $\\oiint_\\Sigma(\\nabla\\times\\boldsymbol A)\\cdot\\boldsymbol n\\,dS=0$。`,
    [
      `用闭曲线 $\\Gamma$ 把 $\\Sigma$ 分成两片，均取外侧。`,
      `分别对两片使用斯托克斯公式，考察公共边界的诱导方向。`,
    ],
    [
      `设 $\\Gamma$ 对 $\\Sigma_1$ 的诱导方向为 $\\Gamma^+$。两片均取外侧时，$\\Gamma$ 对 $\\Sigma_2$ 的诱导方向必为 $\\Gamma^-$。`,
      `斯托克斯公式给出 $\\iint_{\\Sigma_1}(\\nabla\\times\\boldsymbol A)\\cdot\\boldsymbol n\\,dS=\\oint_{\\Gamma^+}\\boldsymbol A\\cdot d\\boldsymbol r$。`,
      `同理 $\\iint_{\\Sigma_2}(\\nabla\\times\\boldsymbol A)\\cdot\\boldsymbol n\\,dS=\\oint_{\\Gamma^-}\\boldsymbol A\\cdot d\\boldsymbol r=-\\oint_{\\Gamma^+}\\boldsymbol A\\cdot d\\boldsymbol r$。`,
      `两式相加即得结论。若需多条曲线才能分片，则逐片相加，公共边界均成对抵消。`,
    ],
    [
      `定向相容性是关键：同取外侧的两片在公共边界上的诱导方向相反。`,
      `该结论只对封闭曲面成立；非封闭曲面上的旋度通量一般不为零。`,
    ],
  ),
]
