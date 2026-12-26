import type { Exercise } from '../types'
import { blank, choice, proof, solution } from '../upgradeBuilders'

export const upgrades: Exercise[] = [
  // 6-1：多元函数的基本概念与定义域
  choice(
    'q-pk-6-1-b2-v2', 'pk-6-1', 'basic',
    String.raw`求函数 $z=\dfrac{\sqrt{4-x^2-y^2}}{\ln(1+x+y)}$ 的定义域，并用集合符号写出。`,
    [
      String.raw`$\{(x,y):x^2+y^2<4,\ x+y>0,\ x+y\ne1\}$`,
      String.raw`$\{(x,y):x^2+y^2\le4,\ x+y>0,\ x+y\ne1\}$`,
      String.raw`$\{(x,y):x^2+y^2\le4,\ x+y>-1,\ x+y\ne0\}$`,
      String.raw`$\{(x,y):|x|\le2,\ |y|\le2,\ x+y>0,\ x+y\ne1\}$`,
    ],
    'C',
    [
      String.raw`根号要求 $4-x^2-y^2\ge0$，即 $x^2+y^2\le4$。`,
      String.raw`对数的真数要求 $1+x+y>0$，即 $x+y>-1$；分母不能为零还要求 $\ln(1+x+y)\ne0$，即 $x+y\ne0$。综合得 $x^2+y^2\le4$、$x+y>-1$ 且 $x+y\ne0$。`,
      String.raw`关键方法：分别列出根式、对数、分式的限制，再取交集；易错点：$\ln(1+x+y)\ne0$ 要求排除 $x+y=0$，而不是 $x+y=1$；真数为正已经排除了 $x+y=-1$。`,
    ],
  ),
  proof(
    'q-pk-6-1-a1-v2', 'pk-6-1', 'advanced',
    String.raw`设 $f(x,y)=\sqrt{1-x^2-y^2}$。证明其定义域 $D$ 是 $\mathbb R^2$ 中的有界闭区域，并求 $f$ 在 $D$ 上的最大值、最小值以及等号成立的条件。`,
    [
      String.raw`写出根式定义域并说明其有界性。`,
      String.raw`用 $x^2+y^2\ge0$ 直接估计函数值。`,
      String.raw`分别找到等号成立的点，验证确界能取到。`,
    ],
    [
      String.raw`$D=\{(x,y):x^2+y^2\le1\}$。若 $(x,y)\in D$，则 $|x|,|y|\le1$，故 $D$ 有界；$D$ 是连续函数 $1-x^2-y^2$ 的非负水平集，因而是闭集。`,
      String.raw`在 $D$ 上 $0\le1-x^2-y^2\le1$，开方得 $0\le f(x,y)\le1$。`,
      String.raw`当 $(x,y)=(0,0)$ 时 $f=1$，故最大值为 $1$。当 $x^2+y^2=1$ 时 $f=0$，故最小值为 $0$，在单位圆周上每一点取得。`,
      String.raw`因此定义域有界闭且函数有界；闭区域上的连续性也保证最值存在，本题直接用不等式给出了更明确的最值位置。`,
    ],
    [
      String.raw`关键方法：定义域由非负性确定，最值由平方和的范围直接读出。`,
      String.raw`易错点：最小值不只在四个坐标轴端点取得，而是在整个单位圆周上取得；$D$ 包含圆周，不是开圆盘。`,
    ],
  ),
  {
    ...solution(
      'q-pk-c112-6-1-a', 'pk-6-1', 'intermediate',
      String.raw`设 $f(x,y)=x^2+y^2+xy$。求 $f(x,1)$、$f(x+y,\sin t)$，并求等值线 $f(x,y)=3$ 所表示的曲线类型。`,
      [
        String.raw`把第二自变量固定为 $1$，化为关于 $x$ 的二次函数。`,
        String.raw`对 $f(x+y,\sin t)$ 分别代入两个位置的自变量。`,
        String.raw`对 $x^2+xy+y^2=3$ 配方，化为标准二次曲线。`,
      ],
      [
        String.raw`$f(x,1)=x^2+1+x=x^2+x+1$。`,
        String.raw`$f(x+y,\sin t)=(x+y)^2+\sin^2t+(x+y)\sin t$。这里 $t$ 是参数，不能把它与 $y$ 混同。`,
        String.raw`$x^2+xy+y^2=\left(x+\dfrac y2\right)^2+\dfrac34y^2=3$。二次型矩阵 $\begin{pmatrix}1&1/2\\1/2&1\end{pmatrix}$ 的特征值为 $3/2$ 与 $1/2$，均为正。`,
        String.raw`在相应正交坐标中方程化为 $\dfrac32X^2+\dfrac12Y^2=3$，即 $\dfrac{X^2}{2}+\dfrac{Y^2}{6}=1$，故为中心在原点的椭圆，半轴长为 $\sqrt2,\sqrt6$。`,
        String.raw`例如 $(1,1)$ 与 $(\sqrt3,-\sqrt3)$ 都在椭圆上（分别有 $1+1+1=3$ 与 $3-3+3=3$），它们正是两个半轴的端点（到原点距离分别为 $\sqrt2$ 与 $\sqrt6$），可用来核验曲线非空且确有界。`,
      ],
      [
        String.raw`关键方法：复合代入逐个对应位置；二次曲线用配方或特征值判断类型。`,
        String.raw`易错点：不能把 $x^2+xy+y^2$ 直接当成 $x^2+y^2$；其交叉项使半轴方向发生旋转。`,
      ],
    ),
    erratum: '【C.1.3 勘误】原解析举 $(1,-1)$ 与 $(\\sqrt3,\\sqrt3)$ 验证椭圆，但 $(1,-1)$ 代入得 $1+1-1=1\\ne3$，$(\\sqrt3,\\sqrt3)$ 代入得 $3+3+3=9\\ne3$，两点都不在曲线上。已改用半轴端点 $(1,1)$ 与 $(\\sqrt3,-\\sqrt3)$。曲线类型（椭圆）与半轴长 $\\sqrt2,\\sqrt6$ 的结论不变。',
  },
  choice(
    'q-pk-c112-6-1-b', 'pk-6-1', 'exam',
    String.raw`设 $f(x,y)=\dfrac{x^2-y^2}{x^2+y^2}$，其中 $(x,y)\ne(0,0)$。下列结论正确的是`,
    [
      String.raw`$f(-x,-y)=f(x,y)$，且 $f$ 的定义域是有界区域`,
      String.raw`$f(-x,-y)=-f(x,y)$，且 $f(x,y)\ge0$`,
      String.raw`$f(-x,-y)=f(x,y)$，且 $f$ 的定义域无界`,
      String.raw`$f(-x,-y)=-f(x,y)$，且 $f(x,y)=1$ 恒成立`,
    ],
    'C',
    [
      String.raw`$f(-x,-y)=\dfrac{x^2-y^2}{x^2+y^2}=f(x,y)$，所以函数在原点附近是零次齐次函数。`,
      String.raw`定义域为去掉原点的全平面，显然无界，例如 $(n,0)$（$n\ge1$）均在定义域内且可任意远。`,
      String.raw`又 $|x^2-y^2|\le x^2+y^2$，故 $-1\le f(x,y)\le1$；当 $y=0$ 时 $f=1$，当 $x=0$ 时 $f=-1$，并非恒非负。`,
      String.raw`关键方法：同时检验对称性、定义域和值域；易错点：函数有界不等于定义域有界。`,
    ],
  ),

  // 6-2：二元函数的极限与连续性
  blank(
    'q-pk-6-2-b2-v2', 'pk-6-2', 'basic',
    String.raw`计算 $\lim\limits_{(x,y)\to(0,0)}\dfrac{x^2y}{x^2+y^2}$，并说明所用的不等式。`,
    '0', '0', ['0.0'],
    [
      String.raw`在 $(x,y)\ne(0,0)$ 时 $x^2\le x^2+y^2$，故 $\left|\dfrac{x^2y}{x^2+y^2}\right|\le |y|$。`,
      String.raw`当 $(x,y)\to(0,0)$ 时 $|y|\to0$，由夹逼准则原极限为 $0$。`,
      String.raw`关键方法：把分子中的二次因子用分母控制，化成趋于零的一元函数；易错点：不能直接对分子分母分别取极限后再相除。`,
    ],
  ),
  proof(
    'q-pk-6-2-a1-v2', 'pk-6-2', 'advanced',
    String.raw`设 $f(x,y)=xy$。证明 $\lim\limits_{(x,y)\to(0,0)}f(x,y)=0$，且两个累次极限 $\lim\limits_{x\to0}\lim\limits_{y\to0}xy$ 与 $\lim\limits_{y\to0}\lim\limits_{x\to0}xy$ 都为 $0$；再构造一个二重极限不存在而两个累次极限都存在的函数，说明两个累次极限存在且相等不能保证二重极限存在。`,
    [
      String.raw`用 $|xy|\le(x^2+y^2)/2$ 证明第一部分。`,
      String.raw`分别固定一个变量求内层极限，再求外层极限。`,
      String.raw`取 $g(x,y)=\dfrac{2xy}{x^2+y^2}$（原点除外），分别计算沿坐标轴及 $y=x$ 的极限。`,
    ],
    [
      String.raw`由 $2|xy|\le x^2+y^2$，得 $|xy|\le(x^2+y^2)/2\to0$，故 $\lim_{(x,y)\to(0,0)}xy=0$。`,
      String.raw`对固定的 $x$，$\lim_{y\to0}xy=0$，故 $\lim_{x\to0}\lim_{y\to0}xy=0$。同理另一个累次极限也是 $0$。`,
      String.raw`取 $g(x,y)=\dfrac{2xy}{x^2+y^2}$。固定 $x\ne0$ 时 $\lim_{y\to0}g=0$，再令 $x\to0$ 得 $0$；固定 $y\ne0$ 时同理也得 $0$，所以两个累次极限均存在且相等。`,
      String.raw`但沿 $y=x$ 有 $g(x,x)=1$，沿 $y=0$ 有 $g(x,0)=0$，沿不同路径极限不同，故二重极限不存在。`,
      String.raw`因此两个累次极限存在且相等仍不能反推二重极限存在；判断二重极限必须控制所有趋近路径。`,
    ],
    [
      String.raw`关键方法：二重极限必须控制所有趋近方式，累次极限只是两种特定顺序。`,
      String.raw`易错点：$2xy/(x^2+y^2)$ 沿坐标轴均为 $0$，不能据此断言二重极限为 $0$；需再检验斜线路径。`,
    ],
  ),
  solution(
    'q-pk-c112-6-2-a', 'pk-6-2', 'intermediate',
    String.raw`计算 $\lim\limits_{(x,y)\to(0,0)}\dfrac{1-\cos(x^2+y^2)}{(x^2+y^2)^2}$，并说明若改用极坐标计算，面积元素是否参与极限运算。`,
    [
      String.raw`令 $t=x^2+y^2$，化为一元极限。`,
      String.raw`利用 $1-\cos t\sim t^2/2$（$t\to0$）。`,
      String.raw`说明极坐标中的 $r$ 因子不是本极限的一部分。`,
    ],
    [
      String.raw`当 $(x,y)\to(0,0)$ 时 $t=x^2+y^2\to0^+$。原式等于 $\lim\limits_{t\to0^+}(1-\cos t)/t^2$。`,
      String.raw`由等价无穷小 $1-\cos t\sim t^2/2$，极限为 $1/2$。也可用洛必达：$\lim_{t\to0^+}\sin t/(2t)=1/2$。`,
      String.raw`若用极坐标 $x=r\cos\theta,y=r\sin\theta$，则 $t=r^2$，原式为 $(1-\cos r^2)/r^4\to1/2$，结果与 $\theta$ 无关。`,
      String.raw`这里只是函数极限，不涉及面积积分，不能额外乘以 $r$；只有化为二重积分时才有 $r\,dr\,d\theta$。`,
    ],
    [
      String.raw`关键方法：把径向组合 $x^2+y^2$ 视为一个整体；易错点：把极坐标的面积元 $r$ 错乘进函数极限。`,
    ],
  ),
  choice(
    'q-pk-c112-6-2-b', 'pk-6-2', 'exam',
    String.raw`设 $f(x,y)=\dfrac{x^2y}{x^4+y^2}$（原点除外）。关于 $\lim\limits_{(x,y)\to(0,0)}f(x,y)$，下列正确的是`,
    [
      String.raw`极限为 $0$，因为分母恒为正`,
      String.raw`极限为 $1/2$，因为可沿 $y=x^2$ 代入`,
      String.raw`极限不存在，沿 $y=0$ 与 $y=x^2$ 分别得到 $0$ 与 $1/2$`,
      String.raw`极限不存在，因为函数在原点无定义`,
    ],
    'C',
    [
      String.raw`沿 $y=0$（$x\ne0$）有 $f(x,0)=0$，故极限若存在只能为 $0$。`,
      String.raw`沿 $y=x^2$ 有 $f(x,x^2)=\dfrac{x^4}{x^4+x^4}=\dfrac12$，故沿该路径趋于 $1/2$。`,
      String.raw`两条路径给出不同极限，因此二重极限不存在。原点无定义本身不妨碍极限存在，D 的理由错误。`,
      String.raw`关键方法：分子分母同阶时用不同次幂的抛物线路径；易错点：分母正不能保证比值趋于 $0$。`,
    ],
  ),

  // 6-3：偏导数与全微分
  choice(
    'q-pk-6-3-b2-v2', 'pk-6-3', 'basic',
    String.raw`设 $f(x,y)=\begin{cases}\dfrac{xy}{x^2+y^2},&(x,y)\ne(0,0),\\0,&(x,y)=(0,0).\end{cases}$ 判断 $f$ 在 $(0,0)$ 处是否连续，并说明沿 $y=kx$ 的极限。`,
    [
      String.raw`不连续，沿 $y=kx$ 的极限为 $\dfrac{1}{1+k^2}$`,
      String.raw`连续，沿 $y=kx$ 的极限为 $\dfrac{k}{1+k^2}$`,
      String.raw`不连续，沿 $y=kx$ 的极限为 $\dfrac{k}{1+k^2}$`,
      String.raw`不连续，沿 $y=kx$ 的极限为 $k$`,
    ],
    'C',
    [
      String.raw`沿 $y=kx$ 且 $x\to0$，有 $f(x,kx)=\dfrac{k}{1+k^2}$。`,
      String.raw`取 $k=0$ 得极限 $0$，取 $k=1$ 得极限 $1/2$，故二重极限不存在。`,
      String.raw`函数在 $(0,0)$ 有定义且值为 $0$，但极限不存在，所以不连续。关键方法：特殊定义点用路径检验；易错点：只沿 $y=0$ 得到 $0$ 不能说明连续。`,
    ],
  ),
  proof(
    'q-pk-6-3-a1-v2', 'pk-6-3', 'advanced',
    String.raw`设 $f(x,y)=\sqrt{x^2+y^2}$。证明 $f$ 在原点连续但两个偏导数都不存在；并证明 $g(x,y)=x^2+y^2$ 在原点的两个偏导数均存在且连续。`,
    [
      String.raw`用 $\sqrt{x^2+y^2}\to0$ 证明 $f$ 连续。`,
      String.raw`分别计算 $f$ 在原点沿 $x$ 轴、$y$ 轴的差商。`,
      String.raw`计算 $g$ 的偏导数并验证其在原点连续。`,
    ],
    [
      String.raw`$|f(x,y)-f(0,0)|=\sqrt{x^2+y^2}\to0$，故 $f$ 在原点连续。`,
      String.raw`$f_x(0,0)=\lim_{h\to0}\dfrac{|h|-0}{h}=\lim_{h\to0}\dfrac{|h|}{h}$，右极限为 $1$、左极限为 $-1$，不存在。同理 $f_y(0,0)$ 也不存在。`,
      String.raw`对 $g(x,y)=x^2+y^2$，在非原点处 $g_x=2x,g_y=2y$，且由定义 $g_x(0,0)=g_y(0,0)=0$。因此 $g_x(x,y)=2x,g_y(x,y)=2y$ 在全平面成立。`,
      String.raw`$2x,2y$ 都是连续函数，所以两个偏导数在原点也连续。`,
      String.raw`该例说明连续不保证偏导存在；$g$ 则同时具有偏导存在、偏导连续和可微。`,
    ],
    [
      String.raw`关键方法：连续看函数增量，偏导看坐标轴方向差商；易错点：不能把 $|h|/h$ 在 $h=0$ 无定义误认为偏导存在。`,
    ],
  ),
  solution(
    'q-pk-c112-6-3-a', 'pk-6-3', 'intermediate',
    String.raw`设 $f(x,y)=\begin{cases}\dfrac{x^2y}{x^2+y^2},&(x,y)\ne(0,0),\\0,&(x,y)=(0,0).\end{cases}$ 判断 $f$ 在 $(0,0)$ 的连续性、可偏导性与可微性。`,
    [
      String.raw`用 $\left|x^2y/(x^2+y^2)\right|\le |y|$ 判断连续。`,
      String.raw`按定义计算两个偏导数。`,
      String.raw`若可微，全增量应等于线性主部加 $o(\rho)$；分别沿 $y=x$ 与 $y=0$ 检验。`,
    ],
    [
      String.raw`因 $x^2\le x^2+y^2$，有 $|f(x,y)|\le |y|\to0$，故 $f$ 在原点连续。`,
      String.raw`$f_x(0,0)=\lim_{h\to0}\dfrac{f(h,0)-f(0,0)}h=0$；同理 $f_y(0,0)=0$。`,
      String.raw`若 $f$ 在原点可微，由 $f_x=f_y=0$ 应对所有 $(h,k)\to(0,0)$ 有 $f(h,k)-f(0,0)=o(\sqrt{h^2+k^2})$。但沿 $y=x$ 有 $f(h,h)=h/2$，故 $\dfrac{f(h,h)-f(0,0)}{\sqrt{2}|h|}=\dfrac{\operatorname{sgn}h}{2\sqrt2}$，左右极限分别为 $\pm\dfrac1{2\sqrt2}$，不趋于 $0$；若只固定 $k=0$，则只能看到两个坐标方向上的偏导，不能据此推出可微。`,
      String.raw`所以 $f$ 在原点不可微。它连续且可偏导，但沿 $y=x$ 的全增量与线性主部 $0$ 的比值不趋于零。`,
    ],
    [
      String.raw`关键方法：连续用夹逼，偏导用定义，不可微用全增量与线性主部之差构造反例。`,
      String.raw`易错点：偏导存在且函数连续仍不能推出可微；应检验所有方向的增量，而非只检验坐标轴。`,
    ],
  ),
  choice(
    'q-pk-c112-6-3-b', 'pk-6-3', 'exam',
    String.raw`设 $f(x,y)$ 在 $(0,0)$ 的某邻域内有定义。下列命题正确的是`,
    [
      String.raw`若 $f$ 在 $(0,0)$ 连续，则 $f$ 在该点可微`,
      String.raw`若 $f$ 在 $(0,0)$ 的两个偏导数存在，则 $f$ 在该点连续`,
      String.raw`若 $f$ 在 $(0,0)$ 可微，则 $f$ 在该点连续且两个偏导数存在`,
      String.raw`若 $f$ 在 $(0,0)$ 的两个偏导数连续，则 $f$ 在该点必不可微`,
    ],
    'C',
    [
      String.raw`可微定义给出 $\Delta f=A\Delta x+B\Delta y+o(\rho)$，令增量趋于零即得连续；沿坐标轴趋向还可读出 $A=f_x,B=f_y$，故 C 正确。`,
      String.raw`A 错：$f=\sqrt{x^2+y^2}$ 在原点连续但不可微。B 错：$f=xy/(x^2+y^2)$（原点取 $0$）在原点可偏导但不连续。`,
      String.raw`D 错：偏导连续是可微的充分条件，例如 $x^2y$ 处处可微。`,
      String.raw`关键方法：梳理“可微 $\Rightarrow$ 连续、偏导存在”与“偏导连续 $\Rightarrow$ 可微”的方向；易错点：两个箭头方向不可颠倒。`,
    ],
  ),

  // 6-4：复合函数与隐函数微分法
  blank(
    'q-pk-6-4-b1-v2', 'pk-6-4', 'basic',
    String.raw`设 $z=u^2v$，$u=x+y$，$v=x-y$。用链式法则求 $\dfrac{\partial z}{\partial x}$ 与 $\dfrac{\partial z}{\partial y}$。`,
    String.raw`2(x+y)(x-y)+2x(x+y), 2(x+y)(x-y)-2x(x+y)`, String.raw`z_x=2u v+u^2,\quad z_y=2u v-u^2`,
    [String.raw`2(x+y)(x-y)+2x(x+y),2(x+y)(x-y)-2x(x+y)`, String.raw`2uv+u^2,2uv-u^2`],
    [
      String.raw`$z_u=2uv,z_v=u^2$，且 $u_x=1,v_x=1,u_y=1,v_y=-1$。`,
      String.raw`$z_x=z_u u_x+z_v v_x=2uv+u^2$，$z_y=z_u u_y+z_v v_y=2uv-u^2$。`,
      String.raw`代回 $u=x+y,v=x-y$ 即得答案。也可先把 $z=(x+y)^2(x-y)$ 展开求导核验。`,
      String.raw`关键方法：连线相乘、分线相加；易错点：$v_y=-1$ 使第二项在 $z_y$ 中变号。`,
    ],
  ),
  proof(
    'q-pk-6-4-a1-v2', 'pk-6-4', 'advanced',
    String.raw`设 $z=f(u,v)$ 具有所需连续二阶偏导数，$u=x^2+y,\ v=e^x\sin y$。证明 $\dfrac{\partial z}{\partial y}=f_u+f_v e^x\cos y$，并求 $\dfrac{\partial^2 z}{\partial x\partial y}$。`,
    [
      String.raw`先对 $y$ 求偏导，固定 $x$。`,
      String.raw`再对 $x$ 求导，注意 $f_u,f_v$ 通过 $u,v$ 依赖于 $x$。`,
      String.raw`计算 $u_x=2x,v_x=e^x\sin y,u_{xy}=0,v_{xy}=e^x\cos y$。`,
    ],
    [
      String.raw`$u_y=1,v_y=e^x\cos y$，故 $z_y=f_u+f_v e^x\cos y$。`,
      String.raw`对 $x$ 求导：$(f_u)_x=f_{uu}u_x+f_{uv}v_x=2x f_{uu}+e^x\sin y f_{uv}$；$(f_v)_x=2x f_{uv}+e^x\sin y f_{vv}$。`,
      String.raw`又 $(e^x\cos y)_x=e^x\cos y$，所以 $z_{xy}=2x f_{uu}+e^x\sin y f_{uv}+(2x f_{uv}+e^x\sin y f_{vv})e^x\cos y+e^x\cos y f_v$。`,
      String.raw`整理得 $z_{xy}=2x f_{uu}+e^x(1+2x\cos y)f_{uv}+e^{2x}\sin y\cos y f_{vv}+e^x\cos y f_v$，这里所有 $f$ 的偏导均在 $(u,v)=(x^2+y,e^x\sin y)$ 处取值。`,
    ],
    [
      String.raw`关键方法：抽象复合函数的二阶导必须对一阶偏导中的 $f_u,f_v$ 再次使用链式法则。`,
      String.raw`易错点：漏掉 $f_v$ 的链式导数，或把 $z_{xy}$ 与 $z_{yx}$ 的表达式在缺少所需正则性时随意互换；连续二阶偏导保证这里运算合法。`,
    ],
  ),
  {
    ...solution(
      'q-pk-c112-6-4-a', 'pk-6-4', 'intermediate',
      String.raw`设 $z=f(x+y,xy)$，其中 $f$ 具有连续二阶偏导数。求 $z_{xx}$ 与 $z_{xy}$。`,
      [
        String.raw`令 $u=x+y,v=xy$，先求一阶偏导。`,
        String.raw`对 $z_x=f_u+yf_v$ 关于 $x$ 求导。`,
        String.raw`对 $z_x$ 关于 $y$ 求导，注意 $y$ 是 $v$ 的系数。`,
      ],
      [
        String.raw`$u_x=1,v_x=y$，故 $z_x=f_u+yf_v$。`,
        String.raw`再对 $x$ 求导：$(f_u)_x=f_{uu}+y f_{uv}$，$(yf_v)_x=y(f_{uv}+y f_{vv})$，所以 $z_{xx}=f_{uu}+2y f_{uv}+y^2 f_{vv}$。`,
        String.raw`对 $y$ 求导：$(f_u)_y=f_{uv}+x f_{uu}$，$(yf_v)_y=f_v+y(f_{uv}+x f_{vv})$，故 $z_{xy}=f_{uv}+x f_{uu}+f_v+y f_{uv}+xy f_{vv}=f_v+x f_{uu}+(1+y)f_{uv}+xy f_{vv}$。`,
        String.raw`所有二阶偏导均在 $(u,v)$ 处取值。可把 $z_{yx}$ 同样计算，连续性保证二者一致。`,
      ],
      [
        String.raw`关键方法：把 $f_u,f_v$ 看作中间变量的函数，再求导时不能当常数。`,
        String.raw`易错点：$z_{xx}$ 中两个混合项合并为 $2y f_{uv}$；$z_{xy}$ 别漏掉对系数 $y$ 求导产生的 $f_v$。`,
      ],
    ),
    hidden: true,
    supersededBy: 'q-pk-c112-6-4-a-v3',
    erratum: '【C.1.3 勘误】原解 $z_{xy}$ 有误：应为 $(f_u)_y=f_{uu}+x f_{uv}$（原文写成 $f_{uv}+x f_{uu}$），合并后 $z_{xy}=f_v+f_{uu}+(x+y)f_{uv}+xy f_{vv}$，原文的 $x f_{uu}$ 与 $(1+y)f_{uv}$ 都不对。正确过程见 q-pk-c112-6-4-a-v3。',
  },
  choice(
    'q-pk-c112-6-4-b', 'pk-6-4', 'exam',
    String.raw`设 $u=u(x,y),v=v(x,y)$ 均可微，$z=f(u,v)$ 具有连续一阶偏导数。下列哪一项是 $dz$ 的正确表达式？`,
    [
      String.raw`$dz=f_u\,du+f_v\,dv=f_u u_x\,dx+(f_u u_y+f_v v_y)\,dy$，漏掉了 $f_v v_x\,dx$`,
      String.raw`$dz=f_u\,du+f_v\,dv=(f_u u_x+f_v v_x)\,dx+(f_u u_y+f_v v_y)\,dy$`,
      String.raw`$dz=(f_u+f_v)(du+dv)$`,
      String.raw`$dz=f_u u_x u_y\,dx+f_v v_x v_y\,dy$`,
    ],
    'B',
    [
      String.raw`由全微分形式不变性，$dz=f_u\,du+f_v\,dv$，再代入 $du=u_xdx+u_ydy$、$dv=v_xdx+v_ydy$。`,
      String.raw`按 $dx,dy$ 合并即得 B。A 漏了 $dx$ 方向的 $v$ 分支；C 把两个偏导错误相加；D 把一阶链式误写成分量导数相乘。`,
      String.raw`关键方法：先保持 $dz=f_u du+f_v dv$ 的形式，再展开中间变量的微分；易错点：每条依赖路径都要在 $dx$ 与 $dy$ 方向各出现一次。`,
    ],
  ),

  // 6-5：隐函数定理及其应用
  choice(
    'q-pk-6-5-b2-v2', 'pk-6-5', 'basic',
    String.raw`设方程 $x^2+xy+y^2=3$ 在 $(1,1)$ 附近确定 $y=y(x)$。求 $y(1)$、$y'(1)$，并验证 $F_y(1,1)\ne0$（$F=x^2+xy+y^2-3$）。`,
    [
      String.raw`$y(1)=1,\quad y'(1)=1,\quad F_y(1,1)=3$`,
      String.raw`$y(1)=1,\quad y'(1)=-1,\quad F_y(1,1)=0$`,
      String.raw`$y(1)=1,\quad y'(1)=-1,\quad F_y(1,1)=2$`,
      String.raw`$y(1)=1,\quad y'(1)=-1,\quad F_y(1,1)=3\ne0$`,
    ],
    'D',
    [
      String.raw`$F_x=2x+y,F_y=x+2y$，故 $F_y(1,1)=3\ne0$，满足隐函数存在条件。`,
      String.raw`已知 $y(1)=1$，隐式求导得 $y'=-F_x/F_y$，所以 $y'(1)=-(2+1)/(1+2)=-1$。`,
      String.raw`关键方法：先检验 $F_y\ne0$，再使用隐式求导公式；易错点：$F_x$ 与 $F_y$ 不可颠倒。`,
    ],
  ),
  proof(
    'q-pk-6-5-a1-v2', 'pk-6-5', 'advanced',
    String.raw`设 $F(x,y)=y^3$。证明 $F(0,0)=0$ 且 $F_y(0,0)=0$，但方程 $F(x,y)=0$ 仍在 $x=0$ 附近唯一确定可微函数 $y\equiv0$。这说明隐函数定理的条件不是必要的。`,
    [
      String.raw`计算 $F_y=3y^2$ 并代入原点。`,
      String.raw`证明 $y^3=0$ 在实数范围内只能有 $y=0$。`,
      String.raw`验证 $y\equiv0$ 可微且满足方程，从而得到局部唯一性。`,
    ],
    [
      String.raw`$F_y(x,y)=3y^2$，故 $F_y(0,0)=0$，不满足定理的 $F_y\ne0$ 条件。`,
      String.raw`但 $F(x,y)=0$ 等价于 $y^3=0$，实数范围内等价于 $y=0$，与 $x$ 无关。`,
      String.raw`所以 $y(x)\equiv0$ 在 $x=0$ 附近唯一存在且无限次可微，满足 $F(x,y(x))=0$。`,
      String.raw`因此 $F_y\ne0$ 是局部可解性的充分条件而非必要条件；$y^3$ 在 $0$ 附近严格递增保证了唯一性，只是导数退化。`,
    ],
    [
      String.raw`关键方法：区分“定理条件不满足”与“方程不可解”；易错点：不能由 $F_y=0$ 断言隐函数不存在。`,
    ],
  ),
  solution(
    'q-pk-c112-6-5-a', 'pk-6-5', 'intermediate',
    String.raw`设 $\begin{cases}u=x^2+y,\\v=x+y^2.\end{cases}$ 在 $(1,1)$ 附近确定反函数 $x=x(u,v),y=y(u,v)$。验证反函数存在条件，并求 $x_u(2,2)$、$y_u(2,2)$。`,
    [
      String.raw`计算雅可比行列式 $\partial(u,v)/\partial(x,y)$ 并代入 $(1,1)$。`,
      String.raw`反函数在 $(u,v)=(2,2)$ 对应 $(x,y)=(1,1)$。`,
      String.raw`由隐式微分求 $x_u,y_u$，或利用逆雅可比矩阵。`,
    ],
    [
      String.raw`$\dfrac{\partial(u,v)}{\partial(x,y)}=\begin{vmatrix}2x&1\\1&2y\end{vmatrix}=4xy-1$，在 $(1,1)$ 处为 $3\ne0$，故局部反函数存在且可微。`,
      String.raw`当 $u=v=2$ 时，$x=y=1$ 是一组解；由局部反函数存在定理，在 $(1,1)$ 附近的隐映射唯一，因此在 $(u,v)=(2,2)$ 处求 $(x_u,y_u)$ 必须取 $x=y=1$。`,
      String.raw`固定 $v$，对 $u$ 微分：$1=2x x_u+y_u$，$0=x_u+2y y_u$。代入 $x=y=1$ 得 $\begin{cases}2x_u+y_u=1,\\x_u+2y_u=0.\end{cases}$`,
      String.raw`解得 $x_u=2/3,y_u=-1/3$。`,
    ],
    [
      String.raw`关键方法：反函数存在看雅可比非零，求导用固定另一个新变量的线性方程组；易错点：$x_u$ 不是 $3/2$，还要通过第二个方程消去 $y_u$。`,
    ],
  ),
  choice(
    'q-pk-c112-6-5-b', 'pk-6-5', 'exam',
    String.raw`设 $F(x,y,z)=xyz-1$，且 $xyz=1$。在满足 $F_z\ne0$ 的点，$z_x$ 与 $z_y$ 分别为`,
    [
      String.raw`$-y/x$ 与 $-x/y$`,
      String.raw`$-z/x$ 与 $-z/y$`,
      String.raw`$-x/z$ 与 $-y/z$`,
      String.raw`$z/x$ 与 $z/y$`,
    ],
    'B',
    [
      String.raw`$F_x=yz,F_y=xz,F_z=xy$，故 $z_x=-F_x/F_z=-yz/(xy)=-z/x$。`,
      String.raw`同理 $z_y=-xz/(xy)=-z/y$。也可先把 $z=1/(xy)$ 写成 $z_x=-1/(x^2y)=-z/x$ 核验。`,
      String.raw`A 漏掉了 $z$ 的影响；C 把分子分母的位置颠倒；D 符号错误。`,
      String.raw`关键方法：隐式求导 $F_x+F_z z_x=0$，再用 $xyz=1$ 化简；易错点：对 $x$ 求偏导时视 $y,z$ 为变量，必须保留 $F_z z_x$。`,
    ],
  ),

  // 6-6：方向导数与梯度
  blank(
    'q-pk-6-6-b2-v2', 'pk-6-6', 'basic',
    String.raw`设 $f(x,y)=x^2+y^2$。求 $f$ 在点 $(1,2)$ 处的梯度，以及沿单位向量 $\boldsymbol e_l=(3/5,4/5)$ 的方向导数。`,
    String.raw`(2,4), 14/5`, String.raw`\nabla f(1,2)=(2,4),\quad \dfrac{\partial f}{\partial l}=\dfrac{14}{5}`,
    [String.raw`(2,4),14/5`, String.raw`grad f=(2,4),方向导数14/5`],
    [
      String.raw`$f_x=2x,f_y=2y$，故 $\nabla f(1,2)=(2,4)$。`,
      String.raw`方向导数为 $\nabla f\cdot\boldsymbol e_l=2\cdot3/5+4\cdot4/5=14/5$。`,
      String.raw`关键方法：方向导数等于梯度与单位方向向量的点积；易错点：若方向向量未单位化，必须先除以其模。`,
    ],
  ),
  proof(
    'q-pk-6-6-a1-v2', 'pk-6-6', 'advanced',
    String.raw`设 $f$ 在点 $P_0$ 可微，$\nabla f(P_0)\ne\boldsymbol0$。证明沿单位方向 $\boldsymbol e_l$ 的方向导数在 $\boldsymbol e_l=\nabla f/|\nabla f|$ 时取得最大值 $|\nabla f|$，在反方向取得最小值 $-|\nabla f|$。`,
    [
      String.raw`写 $\dfrac{\partial f}{\partial l}=\nabla f\cdot\boldsymbol e_l=|\nabla f|\cos\theta$。`,
      String.raw`由 $\cos\theta$ 的范围得到上下界。`,
      String.raw`验证最大值与最小值方向均为单位向量且梯度非零保证分母合法。`,
    ],
    [
      String.raw`设 $\theta$ 为 $\nabla f(P_0)$ 与单位方向 $\boldsymbol e_l$ 的夹角，则 $\dfrac{\partial f}{\partial l}=|\nabla f|\cos\theta$。`,
      String.raw`因为 $-1\le\cos\theta\le1$，故 $-|\nabla f|\le\partial f/\partial l\le|\nabla f|$。`,
      String.raw`当 $\boldsymbol e_l=\nabla f/|\nabla f|$ 时 $\theta=0$，取得最大值 $|\nabla f|$；当 $\boldsymbol e_l=-\nabla f/|\nabla f|$ 时 $\theta=\pi$，取得最小值 $-|\nabla f|$。`,
      String.raw`若梯度为零，则所有方向导数均为零，最大值和最小值仍存在但方向不唯一；题设排除此情形。`,
    ],
    [
      String.raw`关键方法：把方向导数写成点积的余弦形式；易错点：方向导数最大的是梯度方向，最小的是负梯度方向。`,
    ],
  ),
  solution(
    'q-pk-c112-6-6-a', 'pk-6-6', 'intermediate',
    String.raw`求曲面 $z=x^2+y^2$ 在点 $(1,1,2)$ 处的切平面与法线方程，并说明法线与 $z$ 轴正方向的夹角。`,
    [
      String.raw`令 $F=x^2+y^2-z$，计算梯度作为法向量。`,
      String.raw`用点法式写切平面，用对称式写法线。`,
      String.raw`用法向量与 $\boldsymbol e_z$ 的点积求夹角。`,
    ],
    [
      String.raw`$\nabla F=(2x,2y,-1)$，在 $(1,1,2)$ 处为 $\boldsymbol n=(2,2,-1)$。`,
      String.raw`切平面为 $2(x-1)+2(y-1)-(z-2)=0$，即 $2x+2y-z=2$。`,
      String.raw`法线为 $\dfrac{x-1}{2}=\dfrac{y-1}{2}=\dfrac{z-2}{-1}$。`,
      String.raw`$\cos\theta=\dfrac{|\boldsymbol n\cdot\boldsymbol e_z|}{|\boldsymbol n|}=\dfrac1{3}$，故 $\theta=\arccos(1/3)$。`,
    ],
    [
      String.raw`关键方法：隐式曲面的法向量取 $F$ 的梯度；易错点：切平面的常数项代点后为 $2$，法线的 $z$ 分量是 $-1$。`,
    ],
  ),
  choice(
    'q-pk-c112-6-6-b', 'pk-6-6', 'exam',
    String.raw`曲面 $x^2+y^2+z^2=5$ 与平面 $x+z=1$ 的交线在点 $(2,0,-1)$ 处的切线方向向量可以是`,
    [
      String.raw`$(2,0,-1)$`,
      String.raw`$(0,1,0)$`,
      String.raw`$(1,0,-1)$`,
      String.raw`$(1,1,-1)$`,
    ],
    'B',
    [
      String.raw`球面在 $(2,0,-1)$ 的法向量为 $(4,0,-2)$，平面的法向量为 $(1,0,1)$。交线方向应与二者都垂直。`,
      String.raw`两法向量的叉积为 $(4,0,-2)\times(1,0,1)=(0,-6,0)$，非零数乘后即为 $(0,1,0)$，选 B。`,
      String.raw`A 是点的位置向量，不是切向；C 与 $(1,0,1)$ 点积为 $0$，却与 $(4,0,-2)$ 点积为 $6\ne0$；D 与平面法向量点积为 $0$，却与球面法向量点积为 $6\ne0$。`,
      String.raw`关键方法：交线方向是两个曲面法向量的叉积；易错点：切向量必须同时满足两个垂直条件。`,
    ],
  ),

  // 6-7：多元微分中值定理与泰勒公式
  blank(
    'q-pk-6-7-b2-v2', 'pk-6-7', 'basic',
    String.raw`设 $f(x,y)=x^2+y^2$，$A=(0,0)$，$B=(1,2)$。验证 $f(B)-f(A)=\nabla f(\xi)\cdot(B-A)$，并求出在线段 $AB$ 内满足条件的所有 $\xi$。`,
    String.raw`(1/2,1)`, String.raw`\xi=\left(\dfrac12,1\right)`,
    [String.raw`(1/2,1)`, String.raw`xi=(1/2,1)`, String.raw`(0.5,1)`],
    [
      String.raw`$f(B)-f(A)=5$，$\nabla f(x,y)=(2x,2y)$，$B-A=(1,2)$，故条件为 $2x+4y=5$。在线段 $AB$ 上可写成 $(x,y)=(t,2t)$，$0<t<1$，于是 $10t=5$。`,
      String.raw`令 $\boldsymbol d=(1,2)$，$\varphi(t)=f(A+t\boldsymbol d)=5t^2$。由 $\varphi(1)-\varphi(0)=5$，拉格朗日中值定理给出 $t_0\in(0,1)$，使 $10t_0=5$，即 $t_0=1/2$。`,
      String.raw`关键方法：沿线段参数化，或把限制在直线上的函数化为一元函数使用拉格朗日中值定理；易错点：中值定理只保证线段内点，不能把满足直线方程的所有点都当作中值点；本例唯一中值点为 $\xi=(1/2,1)$。`,
    ],
  ),
  proof(
    'q-pk-6-7-a1-v2', 'pk-6-7', 'advanced',
    String.raw`证明多元微分中值定理：设 $f$ 在包含线段 $AB$ 的某开集内可微，则存在线段 $AB$ 的内点 $\xi$，使 $f(B)-f(A)=\nabla f(\xi)\cdot(B-A)$。`,
    [
      String.raw`令 $\varphi(t)=f(A+t(B-A))$，$0\le t\le1$。`,
      String.raw`验证 $\varphi$ 在 $[0,1]$ 连续、在 $(0,1)$ 可导。`,
      String.raw`对 $\varphi$ 使用拉格朗日中值定理并用链式法则计算 $\varphi'(t)$。`,
    ],
    [
      String.raw`令 $B-A=\boldsymbol d$，$\varphi(t)=f(A+t\boldsymbol d)$。由 $f$ 在开集内可微，$\varphi$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导。`,
      String.raw`由链式法则，$\varphi'(t)=\nabla f(A+t\boldsymbol d)\cdot\boldsymbol d$。`,
      String.raw`拉格朗日中值定理给出 $t_0\in(0,1)$，使 $\varphi(1)-\varphi(0)=\varphi'(t_0)$。`,
      String.raw`取 $\xi=A+t_0(B-A)$，则 $\xi$ 在线段内部，且 $\varphi(1)-\varphi(0)=f(B)-f(A)$，$\varphi'(t_0)=\nabla f(\xi)\cdot(B-A)$，结论成立。`,
    ],
    [
      String.raw`关键方法：沿线段把多元函数化为一元函数；易错点：$\xi$ 一般不是 $AB$ 的中点，只能保证在线段内部。`,
    ],
  ),
  solution(
    'q-pk-c112-6-7-a', 'pk-6-7', 'intermediate',
    String.raw`写出 $f(x,y)=e^{x+y}$ 在 $(0,0)$ 处带佩亚诺余项的二阶泰勒公式，并由此求 $\lim\limits_{(x,y)\to(0,0),\ x+y\ne0}\dfrac{e^{x+y}-1-x-y}{x^2+2xy+y^2}$。`,
    [
      String.raw`计算 $f$ 的各阶偏导在原点值。`,
      String.raw`代入二元泰勒公式，注意混合项系数。`,
      String.raw`令 $\rho=\sqrt{x^2+y^2}$，利用余项估计求极限。`,
    ],
    [
      String.raw`$f_x=f_y=f_{xx}=f_{xy}=f_{yy}=e^{x+y}$，在原点均为 $1$。`,
      String.raw`二阶泰勒公式为 $e^{x+y}=1+x+y+\dfrac12(x^2+2xy+y^2)+o(x^2+y^2)$。`,
      String.raw`分子为 $\dfrac12(x+y)^2+o(x^2+y^2)$，分母为 $(x+y)^2$。由于 $o(x^2+y^2)=o((x+y)^2)$，当 $x+y\ne0$ 时比值为 $\dfrac12+o(1)$。`,
      String.raw`故极限为 $1/2$。题设排除 $y=-x$，正是原分式无定义的那条直线。`,
    ],
    [
      String.raw`关键方法：泰勒展开把非线性增量转化为二次主部；易错点：混合偏导在二次型中对应 $2f_{xy}xy$，外面的 $1/2$ 不能漏。`,
    ],
  ),
  {
    ...choice(
      'q-pk-c112-6-7-b', 'pk-6-7', 'exam',
      String.raw`设 $f(x,y)=x^3+y^3-3xy$。在原点处，下列说法正确的是`,
      [
        String.raw`$f$ 在原点取得极大值`,
        String.raw`$f$ 在原点取得极小值`,
        String.raw`原点是驻点但非极值点，沿 $y=x$ 与 $y=-x$ 可检验`,
        String.raw`原点不是驻点，因为 $\nabla f(0,0)\ne\boldsymbol0$`,
      ],
      'C',
      [
        String.raw`$f_x=3x^2-3y,\ f_y=3y^2-3x$，故 $\nabla f(0,0)=(0,0)$，原点是驻点。`,
        String.raw`沿 $y=x$：$f(x,x)=2x^3-3x^2=x^2(2x-3)$，当 $0<|x|<\dfrac32$ 时恒为负，即 $f(x,x)<f(0,0)$；沿 $y=-x$：$f(x,-x)=x^3-x^3+3x^2=3x^2>0=f(0,0)$（$x\ne0$）。`,
        String.raw`因此任意去心邻域内既有比 $0$ 小的函数值，也有比 $0$ 大的函数值，原点不是极值点。`,
        String.raw`关键方法：驻点只给必要条件，是否极值须考察各方向的局部符号；易错点：只看到一条直线上的负值就断言极大值。`,
      ],
    ),
    erratum: '【C.1.3 勘误】原解析两处公式有误：$f(x,x)=2x^3-3x^2=x^2(2x-3)$（原文写成 $-x^2$），$f(x,-x)=3x^2$（原文写成 $2x^3$）。符号结论仍成立——$x^2(2x-3)$ 在 $0<|x|<3/2$ 时为负，$3x^2>0$——故原点仍不是极值点，答案 C 不变。',
  },

  // 6-8：隐函数定理及其应用
  choice(
    'q-pk-6-8-b2-v2', 'pk-6-8', 'basic',
    String.raw`设 $F(x,y)=e^{xy}+x-y$，且 $F(x,y)=0$ 在 $x=0$ 附近确定 $y=y(x)$。求 $y(0)$、$y'(0)$，并验证 $F_y(0,1)\ne0$。`,
    [
      String.raw`$y(0)=1,\quad y'(0)=2,\quad F_y(0,1)=-1\ne0$`,
      String.raw`$y(0)=1,\quad y'(0)=2,\quad F_y(0,1)=1$`,
      String.raw`$y(0)=1,\quad y'(0)=-2,\quad F_y(0,1)=-1$`,
      String.raw`$y(0)=1,\quad y'(0)=1,\quad F_y(0,1)=-1$`,
    ],
    'A',
    [
      String.raw`$F(0,1)=1+0-1=0$，故 $y(0)=1$。$F_x=ye^{xy}+1,F_y=xe^{xy}-1$，所以 $F_y(0,1)=-1\ne0$。`,
      String.raw`隐式求导得 $y'=-F_x/F_y$，故 $y'(0)=-2/(-1)=2$。`,
      String.raw`关键方法：先验证局部可解条件，再用隐式求导；易错点：$F_y$ 含 $xe^{xy}-1$，不是 $ye^{xy}+1$。`,
    ],
  ),
  proof(
    'q-pk-6-8-a1-v2', 'pk-6-8', 'advanced',
    String.raw`设 $F(x,y)=y^2$。证明 $F(0,0)=0$、$F_y(0,0)=0$，但方程 $F(x,y)=0$ 在 $x=0$ 附近仍唯一确定可微函数 $y\equiv0$，从而说明隐函数定理的 $F_y\ne0$ 条件不是必要的。`,
    [
      String.raw`计算 $F_y$ 并验证定理条件不满足。`,
      String.raw`由 $y^2=0$ 推出 $y=0$，得到解的唯一性。`,
      String.raw`验证 $y\equiv0$ 可微并满足原方程。`,
    ],
    [
      String.raw`$F_y=2y$，故 $F_y(0,0)=0$，隐函数存在定理不能直接使用。`,
      String.raw`然而 $y^2=0$ 在实数范围内当且仅当 $y=0$，所以方程在任意 $x$ 处都只有解 $y=0$。`,
      String.raw`函数 $y(x)\equiv0$ 可微且 $F(x,y(x))=0$，故在 $x=0$ 附近确实唯一存在可微隐函数。`,
      String.raw`因此 $F_y\ne0$ 是充分条件而非必要条件；此例中映射在原点附近不是微分同胚，但零方程仍有唯一可微解。`,
    ],
    [
      String.raw`关键方法：区分定理的充分条件与方程实际的可解性；易错点：$F_y=0$ 不等于无解，也不等于解不唯一，需具体分析方程。`,
    ],
  ),
  solution(
    'q-pk-c112-6-8-a', 'pk-6-8', 'intermediate',
    String.raw`设球面 $x^2+y^2+z^2=1$ 在点 $P_0(1/\sqrt3,1/\sqrt3,1/\sqrt3)$ 附近确定 $z=z(x,y)$。求 $z_x,z_y$，并验证 $F_z\ne0$。`,
    [
      String.raw`取 $F=x^2+y^2+z^2-1$，计算 $F_x,F_y,F_z$。`,
      String.raw`在 $P_0$ 处验证 $F_z=2/\sqrt3\ne0$。`,
      String.raw`使用 $z_x=-F_x/F_z,z_y=-F_y/F_z$ 并代入。`,
    ],
    [
      String.raw`$F_x=2x,F_y=2y,F_z=2z$。在 $P_0$ 处 $F_z=2/\sqrt3\ne0$，局部可微隐函数存在。`,
      String.raw`$z_x=-2x/(2z)=-x/z$，$z_y=-y/z$。代入 $x=y=z=1/\sqrt3$，得 $z_x=z_y=-1$。`,
      String.raw`也可直接取上半球面 $z=\sqrt{1-x^2-y^2}$，求导后得到 $-x/z,-y/z$，结果一致。`,
      String.raw`这里求的是 $z$ 对 $x,y$ 的偏导，不是沿球面的方向导数。`,
    ],
    [
      String.raw`关键方法：隐式曲面的偏导公式 $z_i=-F_i/F_z$；易错点：不可把 $z$ 当常数，否则会漏掉 $F_z z_x$ 项。`,
    ],
  ),
  choice(
    'q-pk-c112-6-8-b', 'pk-6-8', 'exam',
    String.raw`单位圆 $x^2+y^2=1$ 的上半支在 $x=1/2$ 处对应 $y=\sqrt3/2$。若 $y=y(x)$，则 $y''(1/2)$ 等于`,
    [
      String.raw`$-\dfrac{4}{3\sqrt3}$`,
      String.raw`$-\dfrac{8}{3\sqrt3}$`,
      String.raw`$\dfrac{8}{3\sqrt3}$`,
      String.raw`$-\dfrac{2}{\sqrt3}$`,
    ],
    'B',
    [
      String.raw`隐式求导 $2x+2yy'=0$，故 $y'=-x/y$，在 $x=1/2$ 处 $y'=-1/\sqrt3$。`,
      String.raw`再求导得 $2+2(y')^2+2yy''=0$，所以 $y''=-(1+(y')^2)/y$。`,
      String.raw`代入 $y=\sqrt3/2,(y')^2=1/3$，得 $y''=-(4/3)/(\sqrt3/2)=-8/(3\sqrt3)$。`,
      String.raw`关键方法：二阶隐式求导要同时对 $y'$ 求导；易错点：漏掉 $2(y')^2$ 会错选 A。`,
    ],
  ),

  // 6-9：偏导数的应用（极值与条件极值）
  blank(
    'q-pk-6-9-b2-v2', 'pk-6-9', 'basic',
    String.raw`求 $f(x,y)=x^2+y^2$ 在约束 $x+y=2$ 下的最小值，并写出全部取等点。`,
    String.raw`2, (1,1)`, String.raw`2,\quad (1,1)`,
    [String.raw`2,(1,1)`, String.raw`2,(1, 1)`, String.raw`2.0,(1,1)`],
    [
      String.raw`由 $y=2-x$，代入得 $f=x^2+(2-x)^2=2(x-1)^2+2\ge2$。`,
      String.raw`当且仅当 $x=1$ 时取等号，此时 $y=1$，唯一取等点为 $(1,1)$。`,
      String.raw`关键方法：简单线性约束可先消元再配方；易错点：最小值不是函数在 $(1,1)$ 处的梯度，而是函数值 $2$。`,
    ],
  ),
  proof(
    'q-pk-6-9-a1-v2', 'pk-6-9', 'advanced',
    String.raw`设 $f(x,y)=x^2+y^2$，约束 $g(x,y)=x^2/4+y^2=1$。证明拉格朗日乘数法求出的全部驻点为 $(\pm2,0),(0,\pm1)$，并比较这些点处的函数值，说明最大值与最小值。`,
    [
      String.raw`构造 $L=f+\lambda g$，写出一阶条件。`,
      String.raw`分 $xy=0$ 与 $xy\ne0$ 两种情况，避免除以可能为零的变量。`,
      String.raw`将候选点代入约束和 $f$，由紧约束上的连续性确定最值。`,
    ],
    [
      String.raw`$L_x=2x+\lambda x/2=x(2+\lambda/2)=0$，$L_y=2y+2\lambda y=2y(1+\lambda)=0$，约束为 $x^2/4+y^2=1$。`,
      String.raw`若 $xy=0$，由约束得 $(x,y)=(\pm2,0)$ 或 $(0,\pm1)$。若 $xy\ne0$，则必须 $2+\lambda/2=0$ 且 $1+\lambda=0$，即 $\lambda=-4$ 与 $\lambda=-1$ 同时成立，矛盾。`,
      String.raw`所以只有四个候选点。$f(\pm2,0)=4$，$f(0,\pm1)=1$。`,
      String.raw`约束曲线是紧集（有界闭椭圆），$f$ 连续，最值必存在；不可行约束方向意味着最值应在满足一阶条件的候选点中取得，故最大值为 $4$，最小值为 $1$。`,
    ],
    [
      String.raw`关键方法：乘数法给出必要条件，必须结合约束求全部候选点并比较函数值。`,
      String.raw`易错点：不能直接由 $x=y$ 猜最值；$xy=0$ 的情形要单独讨论，不能除以 $xy$。`,
    ],
  ),
  solution(
    'q-pk-c112-6-9-a', 'pk-6-9', 'intermediate',
    String.raw`求 $f(x,y)=xy$ 在闭区域 $D=\{(x,y):x\ge0,y\ge0,x+y\le1\}$ 上的最大值、最小值及取等点。`,
    [
      String.raw`在三角形内部求驻点并判断是否属于 $D$。`,
      String.raw`分别考察三条边界上的单变量函数。`,
      String.raw`比较内部与边界的候选值，注意闭区域保证最值存在。`,
    ],
    [
      String.raw`$f_x=y,f_y=x$，唯一驻点为 $(0,0)$，位于边界，函数值为 $0$。`,
      String.raw`边界 $x=0$ 与 $y=0$ 上 $f=0$。边界 $x+y=1$ 上 $y=1-x$，$f=x(1-x)=1/4-(x-1/2)^2$，$0\le x\le1$，故最大值为 $1/4$，在 $(1/2,1/2)$ 取得。`,
      String.raw`内部无其他驻点；三个边界的函数值均非负，最小值为 $0$，在 $x=0$ 或 $y=0$ 的整条边上取得。`,
      String.raw`由 $D$ 有界闭且 $f$ 连续，上述比较覆盖全部最值点。`,
    ],
    [
      String.raw`关键方法：闭区域最值须同时检查内部驻点和全部边界；易错点：最小值不只在一个点取得，坐标轴上的整条边都是取等点。`,
    ],
  ),
  choice(
    'q-pk-c112-6-9-b', 'pk-6-9', 'exam',
    String.raw`设 $f(x,y)=x^2+y^2-2x-4y$。下列哪一点是 $f$ 的唯一全局最小点？`,
    [
      String.raw`$(1,2)$`,
      String.raw`$(-1,-2)$`,
      String.raw`$(2,4)$`,
      String.raw`$(0,0)$`,
    ],
    'A',
    [
      String.raw`配方得 $f=(x-1)^2+(y-2)^2-5$。`,
      String.raw`两个平方项均非负，故 $f\ge-5$，当且仅当 $x=1,y=2$ 时取等号。`,
      String.raw`因此唯一全局最小点为 $(1,2)$，最小值为 $-5$。`,
      String.raw`关键方法：无约束最值先配方，把问题化为到定点距离平方；易错点：问的是最小点坐标，不是最小值。`,
    ],
  ),

  // C.1.3 勘误修订版
  {
    ...blank(
      'q-pk-6-4-b1-v3', 'pk-6-4', 'basic',
      String.raw`设 $z=u^2v$，$u=x+y$，$v=x-y$。用链式法则求 $\dfrac{\partial z}{\partial x}$ 与 $\dfrac{\partial z}{\partial y}$。`,
      String.raw`3x^2+2xy-y^2, x^2-2xy-3y^2`,
      String.raw`z_x=2uv+u^2=3x^2+2xy-y^2,\quad z_y=2uv-u^2=x^2-2xy-3y^2`,
      [String.raw`3x^2+2xy-y^2,x^2-2xy-3y^2`, String.raw`2uv+u^2,2uv-u^2`, String.raw`2(x+y)(x-y)+(x+y)^2,2(x+y)(x-y)-(x+y)^2`],
      [
        String.raw`$z_u=2uv,\ z_v=u^2$，且 $u_x=1,\ v_x=1,\ u_y=1,\ v_y=-1$。`,
        String.raw`故 $z_x=z_u u_x+z_v v_x=2uv+u^2$，$z_y=z_u u_y+z_v v_y=2uv-u^2$。`,
        String.raw`代回 $u=x+y,\ v=x-y$：$z_x=2(x+y)(x-y)+(x+y)^2=3x^2+2xy-y^2$，$z_y=2(x+y)(x-y)-(x+y)^2=x^2-2xy-3y^2$。`,
        String.raw`独立核验：$z=(x+y)^2(x-y)=x^3+x^2y-xy^2-y^3$，逐项求偏导得 $z_x=3x^2+2xy-y^2$、$z_y=x^2-2xy-3y^2$，与链式法则一致。`,
        String.raw`关键方法：连线相乘、分线相加；易错点：$z_v=u^2$ 代回后是 $(x+y)^2$，不能写成 $2x(x+y)$，也不能漏掉其中的 $y^2$ 项。`,
      ],
    ),
    revision: 3,
  },
  {
    ...proof(
      'q-pk-6-4-a1-v3', 'pk-6-4', 'advanced',
      String.raw`设 $z=f(u,v)$ 具有所需连续二阶偏导数，$u=x^2+y,\ v=e^x\sin y$。证明 $\dfrac{\partial z}{\partial y}=f_u+f_v e^x\cos y$，并求 $\dfrac{\partial^2 z}{\partial x\partial y}$。`,
      [
        String.raw`先对 $y$ 求偏导，固定 $x$。`,
        String.raw`再对 $x$ 求导，注意 $f_u,f_v$ 通过 $u,v$ 依赖于 $x$。`,
        String.raw`计算 $u_x=2x,\ v_x=e^x\sin y,\ u_y=1,\ v_y=e^x\cos y$。`,
      ],
      [
        String.raw`$u_y=1,\ v_y=e^x\cos y$，故 $z_y=f_u+f_v e^x\cos y$。`,
        String.raw`对 $x$ 求导：$(f_u)_x=f_{uu}u_x+f_{uv}v_x=2x f_{uu}+e^x\sin y\,f_{uv}$；$(f_v)_x=f_{vu}u_x+f_{vv}v_x=2x f_{uv}+e^x\sin y\,f_{vv}$。`,
        String.raw`系数 $e^x\cos y$ 还要单独求导：$\left(e^x\cos y\right)_x=e^x\cos y$。于是 $z_{xy}=2x f_{uu}+e^x\sin y\,f_{uv}+e^x\cos y\left(2x f_{uv}+e^x\sin y\,f_{vv}\right)+e^x\cos y\,f_v$。`,
        String.raw`合并同类项得 $z_{xy}=2x f_{uu}+e^x\left(\sin y+2x\cos y\right)f_{uv}+e^{2x}\sin y\cos y\,f_{vv}+e^x\cos y\,f_v$，其中各阶偏导均在 $(u,v)=\left(x^2+y,\ e^x\sin y\right)$ 处取值。`,
        String.raw`抽查 $f_{uv}$ 的系数：它来自两处——$(f_u)_x$ 中的 $e^x\sin y$ 与 $e^x\cos y\cdot(2x)$，故系数为 $e^x(\sin y+2x\cos y)$。`,
      ],
      [
        String.raw`关键方法：抽象复合函数的二阶偏导要对 $f_u,f_v$ 再次使用链式法则，并对显式系数单独求导。`,
        String.raw`易错点：漏掉 $f_v$ 的链式导数项，或把 $f_{uv}$ 的系数写成 $e^x(1+2x\cos y)$——那等于把 $\sin y$ 误当作 $1$。`,
      ],
    ),
    revision: 3,
  },
  {
    ...blank(
      'q-pk-6-6-b2-v3', 'pk-6-6', 'basic',
      String.raw`设 $f(x,y)=x^2+y^2$。求 $f$ 在点 $(1,2)$ 处的梯度，以及沿单位向量 $\boldsymbol e_l=(3/5,4/5)$ 的方向导数。`,
      String.raw`(2,4), 22/5`, String.raw`\nabla f(1,2)=(2,4),\quad \dfrac{\partial f}{\partial l}=\dfrac{22}{5}`,
      [String.raw`(2,4),22/5`, String.raw`grad f=(2,4),方向导数22/5`],
      [
        String.raw`$f_x=2x,\ f_y=2y$，故 $\nabla f(1,2)=(2,4)$。`,
        String.raw`$(3/5,4/5)$ 确为单位向量，故方向导数为 $\nabla f\cdot\boldsymbol e_l=2\cdot\dfrac35+4\cdot\dfrac45=\dfrac65+\dfrac{16}5=\dfrac{22}{5}=4.4$。`,
        String.raw`也可用 $|\nabla f(1,2)|=\sqrt{20}=2\sqrt5$ 与夹角余弦 $\cos\theta=\dfrac{(2,4)\cdot(3/5,4/5)}{2\sqrt5}=\dfrac{22/5}{2\sqrt5}$ 相乘，结果同为 $22/5$。`,
        String.raw`关键方法：方向导数等于梯度与单位方向向量的点积；易错点：若方向向量未单位化，必须先除以其模，且两个分量都要乘对。`,
      ],
    ),
    revision: 3,
  },
  {
    ...solution(
      'q-pk-c112-6-4-a-v3', 'pk-6-4', 'intermediate',
      String.raw`设 $z=f(x+y,xy)$，其中 $f$ 具有连续二阶偏导数。求 $z_{xx}$ 与 $z_{xy}$。`,
      [
        String.raw`令 $u=x+y,\ v=xy$，先求一阶偏导。`,
        String.raw`对 $z_x=f_u+yf_v$ 关于 $x$ 求导。`,
        String.raw`对 $z_x$ 关于 $y$ 求导，注意 $u_y=1,\ v_y=x$，且系数 $y$ 也要单独求导。`,
      ],
      [
        String.raw`$u_x=1,\ v_x=y$，故 $z_x=f_u+yf_v$。`,
        String.raw`对 $x$ 求导：$(f_u)_x=f_{uu}+y f_{uv}$，$(yf_v)_x=y(f_{uv}+y f_{vv})$，所以 $z_{xx}=f_{uu}+2y f_{uv}+y^2f_{vv}$。`,
        String.raw`对 $y$ 求导：$(f_u)_y=f_{uu}u_y+f_{uv}v_y=f_{uu}+x f_{uv}$，而 $(yf_v)_y=f_v+y\left(f_{uv}+x f_{vv}\right)$。`,
        String.raw`合并得 $z_{xy}=f_{uu}+x f_{uv}+f_v+y f_{uv}+xy f_{vv}=f_v+f_{uu}+(x+y)f_{uv}+xy f_{vv}$。`,
        String.raw`独立核验（取 $f(u,v)=u^2v$）：此时 $z=(x+y)^2xy$，直接求导得 $z_{xy}=3x^2+8xy+3y^2$；公式给出 $(x+y)^2+2xy+(x+y)\cdot2(x+y)=3(x+y)^2+2xy=3x^2+8xy+3y^2$，两者一致。`,
        String.raw`所有二阶偏导均在 $(u,v)=(x+y,xy)$ 处取值；连续性保证 $z_{yx}=z_{xy}$。`,
      ],
      [
        String.raw`关键方法：把 $f_u,f_v$ 看作中间变量的函数，再求导时不能当常数。`,
        String.raw`易错点：$z_{xx}$ 中两个混合项合并为 $2y f_{uv}$；$z_{xy}$ 中 $f_{uu}$ 的系数是 $u_y=1$（不是 $x$），$f_{uv}$ 的系数是 $u_y+v_y=1+x$（不是 $1+y$）。`,
      ],
    ),
    revision: 3,
  },
]
