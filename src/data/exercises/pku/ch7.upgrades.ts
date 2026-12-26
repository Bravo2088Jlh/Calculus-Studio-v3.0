import type { Exercise } from '../types'
import { blank, choice, proof, solution } from '../upgradeBuilders'

export const upgrades: Exercise[] = [
  // 7-1：二重积分的概念、性质与简单计算
  blank(
    'q-pk-7-1-b2-v2', 'pk-7-1', 'basic',
    String.raw`矩形薄板 $D=[0,2]\times[0,3]$ 的面密度为 $\rho(x,y)=x+y+1$。求薄板质量 $M$ 与平均面密度 $\bar\rho$。`,
    String.raw`21, 7/2`, String.raw`M=21,\quad \bar\rho=\dfrac72`,
    [String.raw`21,7/2`, String.raw`M=21,平均面密度7/2`],
    [
      String.raw`$M=\iint_D(x+y+1)\,d\sigma=\int_0^2dx\int_0^3(x+y+1)\,dy=21$。其中区域面积为 $6$。`,
      String.raw`平均面密度 $\bar\rho=M/|D|=21/6=7/2$。也可利用 $\iint_Dx\,d\sigma=6$、$\iint_Dy\,d\sigma=9$、$\iint_D1\,d\sigma=6$，合计 $21$。`,
      String.raw`关键方法：二重积分的物理意义是质量，平均值须再除以区域面积；易错点：平均密度不是 $M$，且矩形上 $x$ 的平均值为 $1$、$y$ 的平均值为 $3/2$。`,
    ],
  ),
  proof(
    'q-pk-7-1-a1-v2', 'pk-7-1', 'advanced',
    String.raw`设 $f$ 在圆盘 $D_r:x^2+y^2\le r^2$ 上连续。证明存在 $(\xi,\eta)\in D_r$，使 $\iint_{D_r}f(x,y)\,d\sigma=\pi r^2f(\xi,\eta)$，并由此求 $\lim\limits_{r\to0^+}\dfrac1{\pi r^2}\iint_{D_r}f(x,y)\,d\sigma$。`,
    [
      String.raw`用有界闭区域上连续函数的最值定理与积分中值定理。`,
      String.raw`说明积分中值定理中的点随 $r$ 变化，但始终在 $D_r$ 内。`,
      String.raw`当 $r\to0^+$ 时该点到原点的距离不超过 $r$，利用连续性。`,
    ],
    [
      String.raw`$D_r$ 有界闭且 $f$ 连续，由二重积分中值定理，存在 $(\xi_r,\eta_r)\in D_r$，使 $\iint_{D_r}f\,d\sigma=\pi r^2 f(\xi_r,\eta_r)$。`,
      String.raw`于是 $\dfrac1{\pi r^2}\iint_{D_r}f\,d\sigma=f(\xi_r,\eta_r)$。`,
      String.raw`由 $\xi_r^2+\eta_r^2\le r^2$ 得 $\sqrt{\xi_r^2+\eta_r^2}\le r\to0$，故 $(\xi_r,\eta_r)\to(0,0)$。`,
      String.raw`因此极限为 $f(0,0)$。这里不需要求出中间点的具体位置，连续性保证其函数值趋于 $f(0,0)$。`,
    ],
    [
      String.raw`关键方法：积分中值定理把面积平均转化为某点的函数值；易错点：$(\xi_r,\eta_r)$ 依赖 $r$，不是固定点，但它到原点的距离受 $r$ 控制。`,
    ],
  ),
  solution(
    'q-pk-c112-7-1-a', 'pk-7-1', 'intermediate',
    String.raw`设 $D=\{(x,y):x\ge0,y\ge0,x+y\le1\}$。比较 $I_1=\iint_Dxy\,d\sigma$ 与 $I_2=\iint_D(x+y)^2\,d\sigma$ 的大小，并计算二者的值。`,
    [
      String.raw`用 $(x-y)^2\ge0$ 得到 $xy\le(x+y)^2/4$。`,
      String.raw`直接计算两个积分，注意三角形区域的面积。`,
      String.raw`用严格不等式或积分值验证不等号是否严格。`,
    ],
    [
      String.raw`在 $D$ 上 $4xy\le(x+y)^2$，等号仅在 $x=y$ 时成立。由保序性 $I_1\le I_2/4$。`,
      String.raw`$I_1=\int_0^1dx\int_0^{1-x}xy\,dy=\dfrac12\int_0^1x(1-x)^2dx=\dfrac12(\dfrac12-\dfrac23+\dfrac14)=\dfrac1{24}$。`,
      String.raw`$I_2=\int_0^1dx\int_0^{1-x}(x+y)^2dy=\dfrac13\int_0^1[1-x^3]dx=\dfrac13\cdot\dfrac34=\dfrac14$。`,
      String.raw`所以 $I_1=1/24<1/16=I_2/4<I_2$。不等号严格是因为 $xy<(x+y)^2/4$ 在除 $x=y$ 外的正面积区域上成立。`,
    ],
    [
      String.raw`关键方法：估值性质给出比较，具体积分核验大小；易错点：$I_2$ 是 $1/4$ 而不是 $1/12$，内层积分要保留 $1/3$。`,
    ],
  ),
  choice(
    'q-pk-c112-7-1-b', 'pk-7-1', 'exam',
    String.raw`设 $D$ 是半圆盘 $x^2+y^2\le1,x\ge0$，薄板面密度为 $\rho(x,y)=x^2+y^2$。其质心的横坐标为`,
    [
      String.raw`$\dfrac12$`,
      String.raw`$\dfrac{8}{5\pi}$`,
      String.raw`$\dfrac{2}{3\pi}$`,
      String.raw`$\dfrac{3}{4\pi}$`,
    ],
    'B',
    [
      String.raw`半圆盘面积 $S=\pi/2$。用极坐标 $x=r\cos\theta,y=r\sin\theta$，$-\pi/2\le\theta\le\pi/2,0\le r\le1$。`,
      String.raw`质量 $M=\iint_Dr^2d\sigma=\int_{-\pi/2}^{\pi/2}d\theta\int_0^1r^3dr=\pi\cdot\dfrac14=\dfrac\pi4$。`,
      String.raw`关于 $y$ 轴的静矩 $M_y=\iint_Dx\rho\,d\sigma=\int_{-\pi/2}^{\pi/2}\cos\theta\,d\theta\int_0^1r^4dr=2\cdot\dfrac15=\dfrac25$。`,
      String.raw`故 $\bar x=M_y/M=(2/5)/(\pi/4)=8/(5\pi)$，选 B。`,
      String.raw`关键方法：质心坐标等于静矩除以质量，不能直接对坐标取平均；易错点：被积函数已是 $x^2+y^2$，计算 $\bar x$ 时还要再乘一个 $x$，半圆盘的角度范围是 $[-\pi/2,\pi/2]$，其长度为 $\pi$。`,
    ],
  ),

  // 7-2：二重积分的计算与变量代换
  blank(
    'q-pk-7-2-b2-v2', 'pk-7-2', 'basic',
    String.raw`计算 $\int_0^2dx\int_0^1(x+2y)\,dy$，并说明能否把两个单变量积分分别计算。`,
    '3', '3', ['3.0'],
    [
      String.raw`内层对 $y$ 积分得 $x+1$，外层 $\int_0^2(x+1)dx=[x^2/2+x]_0^2=3$。`,
      String.raw`由于积分区域是矩形且被积函数可分离，也可写为 $(\int_0^2x\,dx)(\int_0^11\,dy)+(\int_0^21\,dx)(\int_0^12y\,dy)=2\cdot1+1\cdot1=3$。`,
      String.raw`关键方法：矩形区域上的线性组合可拆成可分离项；易错点：$\int_0^12y\,dy=1$，不是 $2$。`,
    ],
  ),
  proof(
    'q-pk-7-2-a1-v2', 'pk-7-2', 'advanced',
    String.raw`设 $a,b>0$，变换 $x=au,y=bv$ 把 $uv$ 平面上的矩形 $E=[0,1]\times[0,1]$ 映为 $D=[0,a]\times[0,b]$。证明雅可比为 $\left|\dfrac{\partial(x,y)}{\partial(u,v)}\right|=ab$，并由此求 $D$ 的面积。`,
    [
      String.raw`写出雅可比矩阵并计算行列式。`,
      String.raw`由二重积分变量代换公式，令被积函数为 $1$。`,
      String.raw`计算新区域上的积分并取绝对值。`,
    ],
    [
      String.raw`$\dfrac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}a&0\\0&b\end{vmatrix}=ab>0$，故绝对值为 $ab$。`,
      String.raw`由变量代换，$|D|=\iint_Ddxdy=\iint_Eab\,dudv$。`,
      String.raw`于是 $|D|=ab\int_0^1du\int_0^1dv=ab$，与矩形面积公式一致。`,
      String.raw`该变换是一一对应的可逆线性变换；$a,b>0$ 保证方向不变，若允许负参数则必须取行列式绝对值。`,
    ],
    [
      String.raw`关键方法：雅可比行列式给出面积伸缩因子；易错点：二重积分变量代换不能漏乘 $|J|$，负参数时必须取绝对值。`,
    ],
  ),
  solution(
    'q-pk-c112-7-2-a', 'pk-7-2', 'intermediate',
    String.raw`计算 $I=\iint_{x^2+y^2\le1}[(x-1)^2+y^2]\,d\sigma$，并说明利用对称性后哪一项为零。`,
    [
      String.raw`展开被积函数为 $x^2+y^2-2x+1$。`,
      String.raw`利用单位圆盘关于 $y$ 轴对称，$x$ 的积分为零。`,
      String.raw`用极坐标计算 $\iint(x^2+y^2)d\sigma$，并计算面积。`,
    ],
    [
      String.raw`$I=\iint_D(x^2+y^2)d\sigma-2\iint_Dx\,d\sigma+\iint_D1\,d\sigma$。`,
      String.raw`区域关于 $y$ 轴对称，而 $x$ 关于 $x$ 是奇函数，所以 $\iint_Dx\,d\sigma=0$。`,
      String.raw`极坐标下 $\iint_D(x^2+y^2)d\sigma=\int_0^{2\pi}d\theta\int_0^1r^3dr=\pi/2$，且 $|D|=\pi$。`,
      String.raw`故 $I=\pi/2+\pi=3\pi/2$。`,
    ],
    [
      String.raw`关键方法：展开后先利用区域对称性消去奇函数项；易错点：被积函数是 $(x-1)^2+y^2$，不是到原点的距离平方，中心偏移产生了额外的面积项 $\pi$。`,
    ],
  ),
  choice(
    'q-pk-c112-7-2-b', 'pk-7-2', 'exam',
    String.raw`设 $f$ 连续。交换积分次序后，$\displaystyle\int_0^1dx\int_{x^2}^1f(x,y)\,dy$ 等于`,
    [
      String.raw`$\displaystyle\int_0^1dy\int_0^{\sqrt y}f(x,y)\,dx$`,
      String.raw`$\displaystyle\int_0^1dy\int_{y^2}^1f(x,y)\,dx$`,
      String.raw`$\displaystyle\int_0^1dy\int_0^{y^2}f(x,y)\,dx$`,
      String.raw`$\displaystyle\int_0^1dx\int_0^{x^2}f(x,y)\,dy$`,
    ],
    'A',
    [
      String.raw`原区域为 $0\le x\le1,\ x^2\le y\le1$，即 $0\le y\le1,\ 0\le x\le\sqrt y$。`,
      String.raw`所以交换次序得 $\int_0^1dy\int_0^{\sqrt y}f(x,y)\,dx$，选 A。`,
      String.raw`B 把 $y$ 与 $x$ 的角色及上下限对调但未开方；C 的 $x$ 范围错误；D 没有交换积分变量。`,
      String.raw`关键方法：先画或描述区域边界 $y=x^2$ 与 $y=1$，再按 $y$ 作外层变量；易错点：由 $y=x^2$ 应解出 $|x|=\sqrt y$，本区域 $x\ge0$，故上界是 $\sqrt y$。`,
    ],
  ),

  // 7-3：三重积分的概念、计算与变量代换
  blank(
    'q-pk-7-3-b2-v2', 'pk-7-3', 'basic',
    String.raw`求由抛物面 $z=x^2+y^2$ 与平面 $z=1$ 围成的立体体积。`,
    String.raw`pi/2`, String.raw`\dfrac\pi2`,
    [String.raw`pi/2`, String.raw`0.5pi`, String.raw`1.5707963267948966`],
    [
      String.raw`两曲面交线投影为 $x^2+y^2=1$。用水平截面，高度 $z\in[0,1]$ 时截面为半径 $\sqrt z$ 的圆盘，面积 $A(z)=\pi z$。`,
      String.raw`$V=\int_0^1\pi z\,dz=\pi/2$。`,
      String.raw`也可用极坐标：$V=\int_0^{2\pi}d\theta\int_0^1(1-r^2)r\,dr=\pi/2$。`,
      String.raw`关键方法：外一内二，先求截面面积再对高度积分；易错点：下曲面是 $z=r^2$，上曲面是 $z=1$，不能颠倒。`,
    ],
  ),
  proof(
    'q-pk-7-3-a1-v2', 'pk-7-3', 'advanced',
    String.raw`证明球坐标变换 $x=\rho\sin\varphi\cos\theta,\ y=\rho\sin\varphi\sin\theta,\ z=\rho\cos\varphi$ 的雅可比绝对值为 $\rho^2\sin\varphi$（$\rho\ge0,0\le\varphi\le\pi$）。`,
    [
      String.raw`计算 $\partial(x,y,z)/\partial(\rho,\varphi,\theta)$ 的三阶行列式。`,
      String.raw`利用 $\sin^2\varphi+\cos^2\varphi=1$ 化简。`,
      String.raw`说明在参数范围内 $\rho^2\sin\varphi\ge0$，故绝对值就是其本身。`,
    ],
    [
      String.raw`雅可比矩阵为 $\begin{pmatrix}\sin\varphi\cos\theta&\rho\cos\varphi\cos\theta&-\rho\sin\varphi\sin\theta\\\sin\varphi\sin\theta&\rho\cos\varphi\sin\theta&\rho\sin\varphi\cos\theta\\\cos\varphi&-\rho\sin\varphi&0\end{pmatrix}$。`,
      String.raw`按第三行或直接展开得 $J=\rho^2\sin\varphi(\cos^2\varphi+\sin^2\varphi)=\rho^2\sin\varphi$。`,
      String.raw`在 $\rho\ge0,0\le\varphi\le\pi$ 时 $\sin\varphi\ge0$，故 $|J|=\rho^2\sin\varphi$，即 $dV=\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$。`,
      String.raw`两极 $\varphi=0,\pi$ 处雅可比为零，是球坐标的退化，不影响积分公式的使用。`,
    ],
    [
      String.raw`关键方法：用雅可比行列式统一处理体积元素；易错点：不能漏掉 $\rho^2$ 或 $\sin\varphi$，也不能把极角 $\varphi$ 与经角 $\theta$ 的积分限颠倒。`,
    ],
  ),
  solution(
    'q-pk-c112-7-3-a', 'pk-7-3', 'intermediate',
    String.raw`设 $\Omega$ 为第一卦限内位于单位球内且满足 $z\ge\sqrt{x^2+y^2}$ 的部分。求其体积。`,
    [
      String.raw`把锥面条件 $z\ge\sqrt{x^2+y^2}$ 化为球坐标中的 $\varphi$ 范围。`,
      String.raw`确定第一卦限对应的 $\theta$ 范围及球半径范围。`,
      String.raw`代入体积元 $\rho^2\sin\varphi$ 并计算。`,
    ],
    [
      String.raw`球坐标中 $z=\rho\cos\varphi$，$\sqrt{x^2+y^2}=\rho\sin\varphi$，故锥面条件为 $\cos\varphi\ge\sin\varphi$，即 $0\le\varphi\le\pi/4$。`,
      String.raw`第一卦限要求 $x,y,z\ge0$，对应 $0\le\theta\le\pi/2$；单位球内对应 $0\le\rho\le1$。`,
      String.raw`$V=\int_0^{\pi/2}d\theta\int_0^{\pi/4}\sin\varphi\,d\varphi\int_0^1\rho^2d\rho=\dfrac\pi2(1-\dfrac{\sqrt2}{2})\dfrac13=\dfrac{\pi(2-\sqrt2)}{12}$。`,
      String.raw`该立体是单位球在第一卦限被锥面截出的小体积，结果小于第一卦限球体积 $\pi/6$。`,
    ],
    [
      String.raw`关键方法：锥面 $z=\sqrt{x^2+y^2}$ 在球坐标中是 $\varphi=\pi/4$；易错点：第一卦限不是整个球，$\theta$ 只能取 $0$ 到 $\pi/2$。`,
    ],
  ),
  choice(
    'q-pk-c112-7-3-b', 'pk-7-3', 'exam',
    String.raw`设 $\Omega:x^2/a^2+y^2/b^2+z^2/c^2\le1$，其中 $a,b,c>0$。则 $\iiint_\Omega z^2\,dV$ 等于`,
    [
      String.raw`$\dfrac{4\pi}{3}abc^3$`,
      String.raw`$\dfrac{4\pi}{15}abc^3$`,
      String.raw`$\dfrac{4\pi}{15}a^3bc$`,
      String.raw`$\dfrac{4\pi}{15}abc$`,
    ],
    'B',
    [
      String.raw`作变换 $x=au,y=bv,z=cw$，雅可比为 $abc$，新区域为单位球 $B$。`,
      String.raw`原积分变为 $abc^3\iiint_Bw^2\,du\,dv\,dw$。由球对称性，$\iiint_Bw^2dV=\dfrac13\iiint_B(u^2+v^2+w^2)dV=\dfrac13\int_0^1\rho^2\cdot\rho^2d\rho\iint_{S^2}dS=\dfrac13\cdot\dfrac15\cdot4\pi=\dfrac{4\pi}{15}$。`,
      String.raw`故结果为 $\dfrac{4\pi}{15}abc^3$。A 是单位球体积再乘 $abc$，C 对应 $x^2$，D 漏掉 $z$ 方向的两个伸缩因子 $c$。`,
      String.raw`关键方法：广义球坐标把椭球化为单位球，变量 $z=cw$ 产生 $c^2$，体积元产生 $abc$；易错点：各坐标方向的伸缩幂次不同。`,
    ],
  ),

  // 7-4：曲面面积、体积等几何应用
  blank(
    'q-pk-7-4-b2-v2', 'pk-7-4', 'basic',
    String.raw`求曲线 $y=x^2$ 与 $y=2-x^2$ 所围平面图形的面积。`,
    String.raw`8/3`, String.raw`\dfrac83`,
    [String.raw`8/3`, String.raw`2.6666666666666665`],
    [
      String.raw`交点满足 $x^2=2-x^2$，故 $x=\pm1$。在 $[-1,1]$ 上 $2-x^2\ge x^2$。`,
      String.raw`$S=\int_{-1}^1[(2-x^2)-x^2]dx=\int_{-1}^1(2-2x^2)dx=2[2x-\dfrac{2x^3}{3}]_0^1=\dfrac83$。`,
      String.raw`关键方法：面积等于上方曲线减下方曲线的积分；易错点：积分区间是 $[-1,1]$，不能只算 $[0,1]$。`,
    ],
  ),
  proof(
    'q-pk-7-4-a1-v2', 'pk-7-4', 'advanced',
    String.raw`设 $z=f(x,y)$ 在区域 $D$ 上有连续一阶偏导数。证明其曲面的面积元素为 $dS=\sqrt{1+f_x^2+f_y^2}\,dxdy$。`,
    [
      String.raw`用参数 $\boldsymbol r(x,y)=(x,y,f(x,y))$ 表示曲面。`,
      String.raw`计算 $\boldsymbol r_x\times\boldsymbol r_y$。`,
      String.raw`由参数曲面面积元素 $|\boldsymbol r_x\times\boldsymbol r_y|dxdy$ 得到结果。`,
    ],
    [
      String.raw`$\boldsymbol r_x=(1,0,f_x)$，$\boldsymbol r_y=(0,1,f_y)$。`,
      String.raw`$\boldsymbol r_x\times\boldsymbol r_y=(-f_x,-f_y,1)$，其模为 $\sqrt{f_x^2+f_y^2+1}$。`,
      String.raw`所以小块曲面的面积 $dS=|\boldsymbol r_x\times\boldsymbol r_y|dxdy=\sqrt{1+f_x^2+f_y^2}\,dxdy$。`,
      String.raw`该因子是切平面面积与水平投影面积之比，故 $dS\ge dxdy$；当 $f_x=f_y=0$ 时曲面局部水平，二者相等。`,
    ],
    [
      String.raw`关键方法：自然参数化的两个切向量叉积给出面积元；易错点：偏导要平方后再与 $1$ 相加，根号不能遗漏。`,
    ],
  ),
  solution(
    'q-pk-c112-7-4-a', 'pk-7-4', 'intermediate',
    String.raw`求抛物面 $z=1-x^2-y^2$ 位于 $xOy$ 平面上方部分的面积。`,
    [
      String.raw`确定投影区域 $D:x^2+y^2\le1$。`,
      String.raw`计算 $f_x,f_y$ 及面积元。`,
      String.raw`用极坐标积分并换元。`,
    ],
    [
      String.raw`$z\ge0$ 等价于 $x^2+y^2\le1$，故 $D$ 是单位圆盘。`,
      String.raw`$f_x=-2x,f_y=-2y$，所以 $dS=\sqrt{1+4x^2+4y^2}\,dxdy$。`,
      String.raw`$S=\int_0^{2\pi}d\theta\int_0^1\sqrt{1+4r^2}\,r\,dr=2\pi\cdot\dfrac1{12}(1+4r^2)^{3/2}\Big|_0^1=\dfrac{\pi}{6}(5\sqrt5-1)$。`,
      String.raw`注意这里不能把面积元误写成 $\sqrt{1+4r^2}\,drd\theta$，极坐标还须乘 $r$。`,
    ],
    [
      String.raw`关键方法：曲面面积先投影，再乘面积修正因子；易错点：凑微分时 $r\,dr=\dfrac18d(1+4r^2)$，积分系数是 $1/12$ 而不是 $1/3$。`,
    ],
  ),
  {
    ...choice(
      'q-pk-c112-7-4-b', 'pk-7-4', 'exam',
      String.raw`由曲面 $z=x^2+y^2$ 与 $z=2-x^2-y^2$ 围成的立体，其体积 $V$ 与上曲面 $z=2-x^2-y^2$ 的面积 $S$ 分别为`,
      [
        String.raw`$V=\dfrac\pi2,\quad S=\dfrac{\pi}{6}(5\sqrt5-1)$`,
        String.raw`$V=\pi,\quad S=\dfrac{\pi}{6}(5\sqrt5-1)$`,
        String.raw`$V=\dfrac\pi2,\quad S=\dfrac\pi3(5\sqrt5-1)$`,
        String.raw`$V=\dfrac\pi3,\quad S=\dfrac{\pi}{6}(5\sqrt5-1)$`,
      ],
      'A',
      [
        String.raw`交线满足 $x^2+y^2=1$，投影为单位圆盘。$V=\iint_D[(2-r^2)-r^2]d\sigma=\int_0^{2\pi}d\theta\int_0^1(2-2r^2)rdr=\pi/2$。`,
        String.raw`上曲面 $f=2-x^2-y^2$ 的 $f_x=-2x,f_y=-2y$，故 $S=\iint_D\sqrt{1+4r^2}d\sigma=\dfrac{\pi}{6}(5\sqrt5-1)$。`,
        String.raw`B 的体积多一倍；C 的面积系数变为正确值的 $2$ 倍；D 的体积把被积函数误当成 $1-r^2$。`,
        String.raw`关键方法：体积用上下曲面的高差，曲面面积只对上曲面计算且必须乘修正因子；易错点：体积与面积是不同积分，不能共用同一个被积函数。`,
      ],
    ),
    hidden: true,
    supersededBy: 'q-pk-c112-7-4-b-v3',
    erratum: '【C.1.3 勘误】原解把体积算错：$\\int_0^1(2r-2r^3)dr=\\dfrac12$，再乘 $2\\pi$ 得 $V=\\pi$（原文写成 $\\pi/2$），故正确选项为 B 而非 A；上曲面面积 $S=\\dfrac{\\pi}{6}(5\\sqrt5-1)$ 无误。正确版本见 q-pk-c112-7-4-b-v3。',
  },

  // C.1.3 勘误修订版
  {
    ...blank(
      'q-pk-7-2-b2-v3', 'pk-7-2', 'basic',
      String.raw`计算 $\int_0^2dx\int_0^1(x+2y)\,dy$，并说明能否把两个单变量积分分别计算。`,
      '4', '4', ['4.0'],
      [
        String.raw`内层对 $y$ 积分：$\int_0^1(x+2y)\,dy=x\cdot1+[y^2]_0^1=x+1$。`,
        String.raw`外层再对 $x$ 积分：$\int_0^2(x+1)\,dx=\left[\dfrac{x^2}{2}+x\right]_0^2=2+2=4$。`,
        String.raw`区域是矩形且被积函数可分离，也可拆为 $\left(\int_0^2x\,dx\right)\left(\int_0^1 1\,dy\right)+\left(\int_0^2 1\,dx\right)\left(\int_0^1 2y\,dy\right)=2\cdot1+2\cdot1=4$。`,
        String.raw`关键方法：矩形区域上的“和”可拆成可分离项之和；易错点：$\int_0^1 2y\,dy=1$、$\int_0^2 1\,dx=2$，第二项不是 $1$。`,
      ],
    ),
    revision: 3,
  },
  {
    ...choice(
      'q-pk-c112-7-4-b-v3', 'pk-7-4', 'exam',
      String.raw`由曲面 $z=x^2+y^2$ 与 $z=2-x^2-y^2$ 围成的立体，其体积 $V$ 与上曲面 $z=2-x^2-y^2$ 的面积 $S$ 分别为`,
      [
        String.raw`$V=\dfrac\pi2,\quad S=\dfrac{\pi}{6}(5\sqrt5-1)$`,
        String.raw`$V=\pi,\quad S=\dfrac{\pi}{6}(5\sqrt5-1)$`,
        String.raw`$V=\dfrac\pi2,\quad S=\dfrac\pi3(5\sqrt5-1)$`,
        String.raw`$V=\dfrac\pi3,\quad S=\dfrac{\pi}{6}(5\sqrt5-1)$`,
      ],
      'B',
      [
        String.raw`交线满足 $x^2+y^2=1$，投影 $D$ 为单位圆盘，上下曲面的高差为 $h=(2-r^2)-r^2=2-2r^2$。`,
        String.raw`$V=\iint_D(2-2r^2)\,d\sigma=\int_0^{2\pi}d\theta\int_0^1(2r-2r^3)\,dr=2\pi\left[r^2-\dfrac{r^4}{2}\right]_0^1=2\pi\left(1-\dfrac12\right)=\pi$。`,
        String.raw`上曲面 $f=2-x^2-y^2$ 的 $f_x=-2x,\ f_y=-2y$，故 $S=\iint_D\sqrt{1+4r^2}\,d\sigma=\int_0^{2\pi}d\theta\int_0^1\sqrt{1+4r^2}\,r\,dr=2\pi\cdot\dfrac1{12}\left[(1+4r^2)^{3/2}\right]_0^1=\dfrac{\pi}{6}(5\sqrt5-1)$。`,
        String.raw`因此 B 正确。A 把体积算成正确值的一半；C 把面积系数放大 $2$ 倍；D 的体积错误。`,
        String.raw`关键方法：体积用上下曲面的高差积分，曲面面积只算上曲面并乘修正因子 $\sqrt{1+f_x^2+f_y^2}$；易错点：$\int_0^1(2r-2r^3)dr=\dfrac12$，还要乘 $2\pi$ 才得 $V=\pi$。`,
      ],
    ),
    revision: 3,
  },
]
