import type { Exercise } from '../types'
import { blank, choice, proof, solution } from '../upgradeBuilders'

export const upgrades: Exercise[] = [
  // 8-1：第一型曲线积分
  blank(
    'q-pk-8-1-b2-v2', 'pk-8-1', 'basic',
    String.raw`线段 $L$ 从 $A(1,2)$ 到 $B(4,6)$，线密度为 $\rho(x,y)=x+y$。求 $L$ 的长度与质量。`,
    String.raw`5, 65/2`, String.raw`|L|=5,\quad M=\dfrac{65}{2}`,
    [String.raw`5,65/2`, String.raw`长度5,质量65/2`],
    [
      String.raw`$|AB|=\sqrt{(4-1)^2+(6-2)^2}=5$。参数式为 $x=1+3t,y=2+4t$，$0\le t\le1$，且 $ds=5dt$。`,
      String.raw`$M=\int_L(x+y)ds=\int_0^1(3+7t)\cdot5dt=5(3+\dfrac72)=\dfrac{65}{2}$。`,
      String.raw`也可用中值定理：线密度沿直线段线性变化，平均值为 $[(1+2)+(4+6)]/2=13/2$，故质量为 $5\cdot13/2=65/2$。`,
      String.raw`关键方法：参数化同时计算 $ds$；易错点：质量是线密度对弧长积分，不是对 $dx$ 或 $dy$ 积分。`,
    ],
  ),
  proof(
    'q-pk-8-1-a1-v2', 'pk-8-1', 'advanced',
    String.raw`设光滑曲线 $L$ 的参数方程为 $\boldsymbol r(t)$，$\alpha\le t\le\beta$，且 $|\boldsymbol r'(t)|>0$。令 $t=\varphi(u)$，其中 $\varphi$ 在 $[c,d]$ 上严格递增、连续可微，且 $\varphi(c)=\alpha,\varphi(d)=\beta$。证明 $\int_L f\,ds$ 在参数变换下不变。`,
    [
      String.raw`写出两种参数下的弧长微元。`,
      String.raw`利用链式法则计算 $d\boldsymbol r(\varphi(u))/du$。`,
      String.raw`由 $\varphi'>0$ 处理绝对值并换元。`,
    ],
    [
      String.raw`原参数下 $ds=|\boldsymbol r'(t)|dt$，故 $\int_Lf\,ds=\int_\alpha^\beta f(\boldsymbol r(t))|\boldsymbol r'(t)|dt$。`,
      String.raw`新参数的速度为 $\dfrac{d}{du}\boldsymbol r(\varphi(u))=\boldsymbol r'(\varphi(u))\varphi'(u)$。因 $\varphi'>0$，其模为 $|\boldsymbol r'(\varphi(u))|\varphi'(u)$。`,
      String.raw`于是新表达式为 $\int_c^df(\boldsymbol r(\varphi(u)))|\boldsymbol r'(\varphi(u))|\varphi'(u)du$。`,
      String.raw`令 $t=\varphi(u)$，由 $\varphi(c)=\alpha,\varphi(d)=\beta$ 得 $dt=\varphi'(u)du$，故新表达式等于原来的 $\int_\alpha^\beta f(\boldsymbol r(t))|\boldsymbol r'(t)|dt$。`,
      String.raw`该结论体现第一型曲线积分与曲线方向无关；第二型曲线积分则不具备这一性质。`,
    ],
    [
      String.raw`关键方法：弧长微元在参数变换下按速度模变换；易错点：必须保证参数对应关系与区间方向一致，并正确处理绝对值。`,
    ],
  ),
  solution(
    'q-pk-c112-8-1-a', 'pk-8-1', 'intermediate',
    String.raw`设 $L$ 为圆周 $x^2+y^2=a^2$（$a>0$）。计算 $\displaystyle\oint_L(x^3+y)\,ds$ 与 $\displaystyle\oint_Lx^2\,ds$。`,
    [
      String.raw`利用圆周关于两个坐标轴的对称性判断奇函数项。`,
      String.raw`利用轮换对称性求 $\oint_Lx^2ds$。`,
      String.raw`用 $\oint_L(x^2+y^2)ds=a^2\oint_Lds$ 建立方程。`,
    ],
    [
      String.raw`圆周关于 $x$ 轴对称，$x^3$ 关于 $x$ 为奇函数，故 $\oint_Lx^3ds=0$；关于 $y$ 轴对称，$y$ 关于 $y$ 为奇函数，故 $\oint_Ly\,ds=0$。因此第一式为 $0$。`,
      String.raw`圆周关于直线 $y=x$ 对称，故 $\oint_Lx^2ds=\oint_Ly^2ds=J$。`,
      String.raw`$2J=\oint_L(x^2+y^2)ds=a^2\oint_Lds=a^2\cdot2\pi a=2\pi a^3$，所以 $J=\pi a^3$。`,
      String.raw`因此两问结果依次为 $0$ 与 $\pi a^3$。`,
    ],
    [
      String.raw`关键方法：区域对称配函数奇偶，轮换对称配平方项；易错点：第一型曲线积分与走向无关，但不能把曲线方程 $x^2+y^2=a^2$ 直接用于被积函数 $x^3+y$。`,
    ],
  ),
  choice(
    'q-pk-c112-8-1-b', 'pk-8-1', 'exam',
    String.raw`螺旋线 $L:x=2\cos t,y=2\sin t,z=3t$（$0\le t\le\pi$）上各点密度为 $z$。其弧长与平均密度分别为`,
    [
      String.raw`$\pi\sqrt{13}$ 与 $\dfrac{3\pi}{2}$`,
      String.raw`$\pi\sqrt{13}$ 与 $\dfrac{3\pi}{4}$`,
      String.raw`$2\pi\sqrt{13}$ 与 $\dfrac{3\pi}{2}$`,
      String.raw`$\pi\sqrt{13}$ 与 $\dfrac{3}{2}$`,
    ],
    'A',
    [
      String.raw`$\boldsymbol r'(t)=(-2\sin t,2\cos t,3)$，故 $|\boldsymbol r'(t)|=\sqrt{13}$，$ds=\sqrt{13}dt$。`,
      String.raw`$|L|=\int_0^\pi\sqrt{13}dt=\pi\sqrt{13}$。`,
      String.raw`质量 $M=\int_Lz\,ds=\int_0^\pi3t\sqrt{13}dt=\dfrac{3\sqrt{13}\pi^2}{2}$。`,
      String.raw`平均密度为 $M/|L|=\dfrac{3\pi}{2}$，选 A。`,
      String.raw`关键方法：先求速度模，再分别计算弧长和质量；易错点：$t$ 不是单位弧长参数，且 $\int_0^\pi t\,dt=\pi^2/2$。`,
    ],
  ),

  // 8-2：第二型曲线积分
  blank(
    'q-pk-8-2-b2-v2', 'pk-8-2', 'basic',
    String.raw`设 $L$ 为抛物线 $y=x^2$ 上从 $(0,0)$ 到 $(1,1)$ 的一段。计算 $\displaystyle\int_Lx\,dy$。`,
    String.raw`2/3`, String.raw`\dfrac23`,
    [String.raw`2/3`, String.raw`0.6666666666666666`],
    [
      String.raw`取 $x=t,y=t^2$，$t$ 从 $0$ 到 $1$，则 $dy=2t\,dt$。`,
      String.raw`$\int_Lx\,dy=\int_0^1t\cdot2t\,dt=2/3$。`,
      String.raw`若反向积分，则参数从 $1$ 到 $0$，结果为 $-2/3$。`,
      String.raw`关键方法：第二型曲线积分要把 $dx,dy$ 都参数化；易错点：不能使用第一型的 $ds$，也不能漏掉 $dy=2x\,dx$ 中的系数 $2$。`,
    ],
  ),
  proof(
    'q-pk-8-2-a1-v2', 'pk-8-2', 'advanced',
    String.raw`令 $\omega=\dfrac{-y\,dx+x\,dy}{x^2+y^2}$，定义域为 $\mathbb R^2\setminus\{(0,0)\}$。证明 $\omega$ 在定义域内不是某函数的全微分，并计算单位圆周逆时针的 $\oint\omega$。`,
    [
      String.raw`在单位圆上参数化并直接计算闭曲线积分。`,
      String.raw`若 $\omega=du$，则沿任何闭曲线的积分都应为零。`,
      String.raw`用反证法得到不是全微分的结论。`,
    ],
    [
      String.raw`取 $x=\cos t,y=\sin t$，$0\le t\le2\pi$，则 $dx=-\sin t\,dt,dy=\cos t\,dt$。`,
      String.raw`圆上分母为 $1$，故 $\oint\omega=\int_0^{2\pi}(\sin^2t+\cos^2t)dt=2\pi$。`,
      String.raw`若存在 $u$ 使 $\omega=du$，由曲线积分基本定理，沿任何起点终点相同的分段光滑路径积分都应为 $0$。`,
      String.raw`但单位圆给出 $2\pi\ne0$，矛盾。因此 $\omega$ 在穿孔平面上不是全微分，积分与路径有关。`,
      String.raw`注意在穿孔平面的单连通子区域（如右半平面）内 $d\omega=0$，可局部找到原函数，但这不意味着全局全微分。`,
    ],
    [
      String.raw`关键方法：闭曲线积分非零是否定全微分的最直接证据；易错点：定义域有洞，不能仅凭 $d\omega=0$ 推断全局原函数存在。`,
    ],
  ),
  solution(
    'q-pk-c112-8-2-a', 'pk-8-2', 'intermediate',
    String.raw`设 $L$ 为从 $A(0,0)$ 到 $B(1,1)$ 的线段，方向指向 $B$。把 $\displaystyle\int_LP\,dx+Q\,dy$ 化为第一型曲线积分。`,
    [
      String.raw`求线段的方向向量并单位化。`,
      String.raw`用 $dx=\cos\alpha\,ds,dy=\cos\beta\,ds$ 转换。`,
      String.raw`代入方向余弦。`,
    ],
    [
      String.raw`$\overrightarrow{AB}=(1,1)$，模为 $\sqrt2$，单位切向量为 $(1/\sqrt2,1/\sqrt2)$。`,
      String.raw`故 $dx=\dfrac1{\sqrt2}ds$，$dy=\dfrac1{\sqrt2}ds$。`,
      String.raw`于是 $\int_LP\,dx+Q\,dy=\int_L\dfrac{P+Q}{\sqrt2}\,ds$。`,
      String.raw`若反向，则单位切向量变为 $(-1/\sqrt2,-1/\sqrt2)$，转换式整体变号，与第二型积分的反向性质一致。`,
    ],
    [
      String.raw`关键方法：有向微元 $(dx,dy)$ 等于单位切向量乘 $ds$；易错点：必须使用与积分方向一致的单位切向量，不能只取直线斜率而忽略方向。`,
    ],
  ),
  choice(
    'q-pk-c112-8-2-b', 'pk-8-2', 'exam',
    String.raw`设 $C_1$ 为折线 $(0,0)\to(1,0)\to(1,1)$，$C_2$ 为折线 $(0,0)\to(0,1)\to(1,1)$。则 $\int_{C_1}y\,dx$ 与 $\int_{C_2}y\,dx$ 分别为`,
    [
      String.raw`$0$ 与 $1$`,
      String.raw`$1$ 与 $0$`,
      String.raw`$1$ 与 $1$`,
      String.raw`$0$ 与 $0$`,
    ],
    'A',
    [
      String.raw`$C_1$ 第一段 $y=0$，贡献为 $0$；第二段 $x$ 恒为 $1$，$dx=0$，贡献也为 $0$。故 $\int_{C_1}y\,dx=0$。`,
      String.raw`$C_2$ 第一段从 $(0,0)$ 到 $(0,1)$，$x=0,dx=0$，贡献为 $0$；第二段 $y=1$，$x$ 从 $0$ 到 $1$，贡献 $\int_0^1dx=1$。`,
      String.raw`所以结果依次为 $0$ 和 $1$，选 A。二者不同也说明 $y\,dx$ 在平面上与路径有关。`,
      String.raw`关键方法：分段光滑曲线逐段计算，水平段与竖直段分别利用 $dy=0$ 或 $dx=0$；易错点：不要把 $y\,dx$ 误当成 $d(xy)$。`,
    ],
  ),

  // 8-3：格林公式及其应用
  blank(
    'q-pk-8-3-b2-v2', 'pk-8-3', 'basic',
    String.raw`设 $L$ 为椭圆 $\dfrac{x^2}{4}+\dfrac{y^2}{9}=1$ 的逆时针边界。利用格林公式求其所围面积。`,
    String.raw`6pi`, String.raw`6\pi`,
    [String.raw`6pi`, String.raw`6*pi`, String.raw`18.84955592153876`],
    [
      String.raw`正向边界满足 $S=\dfrac12\oint_Lx\,dy-y\,dx$。取 $P=-y/2,Q=x/2$，则 $Q_x-P_y=1$。`,
      String.raw`由格林公式 $\dfrac12\oint_Lx\,dy-y\,dx=\iint_D1\,d\sigma=|D|$。`,
      String.raw`直接计算右端：取 $x=2\cos t,y=3\sin t$（$0\le t\le2\pi$），则 $dx=-2\sin t\,dt,dy=3\cos t\,dt$，所以 $\dfrac12\oint_L(x\,dy-y\,dx)=\dfrac12\int_0^{2\pi}(6\cos^2t+6\sin^2t)dt=6\pi$。`,
      String.raw`这也与椭圆半轴为 $2,3$ 时的面积公式 $\pi ab=6\pi$ 一致。`,
      String.raw`关键方法：格林公式把面积转化为边界积分；易错点：$a=2,b=3$，面积是 $6\pi$ 而不是 $12\pi$。`,
    ],
  ),
  proof(
    'q-pk-8-3-a1-v2', 'pk-8-3', 'advanced',
    String.raw`设 $G$ 是平面上的单连通开区域，$P,Q$ 在 $G$ 内有连续一阶偏导数，且 $P_y=Q_x$。证明 $\int_LP\,dx+Q\,dy$ 在 $G$ 内与路径无关。`,
    [
      String.raw`任取 $G$ 内两条同端点路径，拼成闭曲线。`,
      String.raw`由格林公式，闭曲线积分等于 $\iint(Q_x-P_y)d\sigma$。`,
      String.raw`利用条件得零，从而两条路径积分相等。`,
    ],
    [
      String.raw`设 $C_1,C_2$ 均为 $G$ 内从 $A$ 到 $B$ 的分段光滑路径，且 $C_1$ 后接 $C_2$ 的反向构成位于 $G$ 内的分段光滑简单闭曲线 $C$；若两条路径相交，取环绕其中一块区域的简单闭子曲线即可。`,
      String.raw`$C$ 所围区域 $D$ 包含于 $G$。单连通性保证 $C$ 可在 $G$ 内连续收缩为一点，因而 $G\setminus C$ 位于 $C$ 内侧的部分不会含有 $G$ 的孔洞，格林公式适用于这块区域。`,
      String.raw`$\oint_CP\,dx+Q\,dy=\iint_D(Q_x-P_y)d\sigma=0$。`,
      String.raw`左端等于 $\int_{C_1}P\,dx+Q\,dy-\int_{C_2}P\,dx+Q\,dy$，故二者相等。由于路径任意，积分与路径无关。`,
      String.raw`该证明也说明在单连通区域内 $P_y=Q_x$ 时任何闭曲线积分为零。`,
    ],
    [
      String.raw`关键方法：同端点路径之差是闭曲线，再用格林公式；易错点：单连通条件不可随意删去，穿孔区域可能出现非零闭曲线积分。`,
    ],
  ),
  solution(
    'q-pk-c112-8-3-a', 'pk-8-3', 'intermediate',
    String.raw`设 $L$ 为椭圆 $\dfrac{x^2}{4}+\dfrac{y^2}{9}=1$ 的逆时针边界。计算 $\displaystyle\oint_L\dfrac{-y\,dx+x\,dy}{x^2+y^2}$。`,
    [
      String.raw`注意原点在椭圆内部但不在被积函数定义域内，不能直接在椭圆区域上用格林公式。`,
      String.raw`在椭圆内部挖去小圆 $C_\varepsilon:x^2+y^2=\varepsilon^2$。`,
      String.raw`在复连通区域上用格林公式，再把小圆上的积分算出。`,
    ],
    [
      String.raw`记 $P=-y/(x^2+y^2),Q=x/(x^2+y^2)$。在原点以外 $Q_x=P_y=(y^2-x^2)/(x^2+y^2)^2$。`,
      String.raw`取 $C_\varepsilon$ 为圆心在原点、半径 $\varepsilon$ 的逆时针小圆，其中 $\varepsilon>0$ 足够小，使 $C_\varepsilon$ 及其内部都位于椭圆内部，则椭圆与圆之间的区域边界为 $L$ 正向、$C_\varepsilon$ 负向。格林公式给出 $\oint_L\omega-\oint_{C_\varepsilon}\omega=0$，故 $\oint_L\omega=\oint_{C_\varepsilon}\omega$。`,
      String.raw`在小圆上 $x=\varepsilon\cos t,y=\varepsilon\sin t$，$-\!y\,dx+x\,dy=\varepsilon^2dt$，分母为 $\varepsilon^2$。`,
      String.raw`于是 $\oint_{C_\varepsilon}\omega=\int_0^{2\pi}dt=2\pi$，所以原积分为 $2\pi$，与椭圆大小无关。`,
    ],
    [
      String.raw`关键方法：奇点用挖洞法处理，内边界取负向；易错点：不能因 $Q_x-P_y=0$ 就直接得零，也不能把内圆方向取反。`,
    ],
  ),
  choice(
    'q-pk-c112-8-3-b', 'pk-8-3', 'exam',
    String.raw`设 $L$ 为三角形 $(0,0)\to(2,0)\to(0,1)\to(0,0)$ 的正向边界。则 $\oint_L(x^2+y)\,dx+(x+y^2)\,dy$ 等于`,
    [
      String.raw`$0$`,
      String.raw`$-\dfrac13$`,
      String.raw`$-\dfrac23$`,
      String.raw`$\dfrac23$`,
    ],
    'A',
    [
      String.raw`$P=x^2+y,Q=x+y^2$，故 $Q_x-P_y=1-1=0$。由格林公式，原积化为 $\iint_D0\,d\sigma=0$。`,
      String.raw`因此正确选项为 A。其余非零选项可能来自把 $Q_x-P_y$ 错算成 $\pm1$ 或 $\pm2$，或把三角形面积算错；这些都不是本题的旋度。`,
      String.raw`关键方法：先计算 $Q_x-P_y$，再使用格林公式；易错点：$y$ 对 $y$ 的偏导为 $1$，$y^2$ 对 $x$ 的偏导为 $0$，不可把不同变量的偏导混在一起。`,
    ],
  ),

  // 8-4：第一型曲面积分
  blank(
    'q-pk-8-4-b2-v2', 'pk-8-4', 'basic',
    String.raw`设 $S$ 为平面 $x+y+z=1$ 在第一卦限的部分。计算 $\displaystyle\iint_Sz\,dS$。`,
    String.raw`sqrt(3)/6`, String.raw`\dfrac{\sqrt3}{6}`,
    [String.raw`sqrt(3)/6`, String.raw`sqrt3/6`, String.raw`0.2886751345948129`],
    [
      String.raw`$z=1-x-y$，$z_x=z_y=-1$，故 $dS=\sqrt3\,dxdy$。`,
      String.raw`投影 $D$ 为 $x,y\ge0,x+y\le1$。$\iint_Sz\,dS=\sqrt3\int_0^1dx\int_0^{1-x}(1-x-y)dy=\sqrt3\int_0^1\dfrac{(1-x)^2}{2}dx=\dfrac{\sqrt3}{6}$。`,
      String.raw`关键方法：第一型曲面积分要代入曲面方程并乘面积修正因子；易错点：结果含 $\sqrt3$，不能与第二型的 $1/6$ 混淆。`,
    ],
  ),
  proof(
    'q-pk-8-4-a1-v2', 'pk-8-4', 'advanced',
    String.raw`设 $S$ 为球面 $x^2+y^2+z^2=R^2$（$R>0$）。利用轮换对称性证明 $\displaystyle\iint_Sx^2\,dS=\dfrac{4\pi R^4}{3}$。`,
    [
      String.raw`说明球面在变量轮换下不变，面积元也不变。`,
      String.raw`令三个平方项的积分相等。`,
      String.raw`在球面上代入 $x^2+y^2+z^2=R^2$ 并利用球面面积。`,
    ],
    [
      String.raw`作变量轮换 $(x,y,z)\mapsto(y,z,x)$，球面方程不变，且该变换保持面积元，故 $\iint_Sx^2dS=\iint_Sy^2dS=\iint_Sz^2dS=J$。`,
      String.raw`于是 $3J=\iint_S(x^2+y^2+z^2)dS$。`,
      String.raw`在 $S$ 上 $x^2+y^2+z^2=R^2$，所以 $3J=R^2\iint_SdS=R^2\cdot4\pi R^2=4\pi R^4$。`,
      String.raw`故 $J=4\pi R^4/3$。`,
    ],
    [
      String.raw`关键方法：轮换对称性避免繁琐参数化；易错点：$R^2$ 是球面上平方和的常数，但 $dS$ 还要积分，故总量含有 $R^4$。`,
    ],
  ),
  solution(
    'q-pk-c112-8-4-a', 'pk-8-4', 'intermediate',
    String.raw`设 $S$ 为正方体 $0\le x,y,z\le a$（$a>0$）的整个表面。计算 $\displaystyle\iint_S(x+y+z)\,dS$。`,
    [
      String.raw`利用线性性质拆成三个积分。`,
      String.raw`计算 $\iint_Sx\,dS$，按六个面分类。`,
      String.raw`由对称性得到另外两个积分。`,
    ],
    [
      String.raw`记 $J_x=\iint_Sx\,dS$。在面 $x=a$ 上，$x=a$，面积 $a^2$，贡献 $a^3$；在面 $x=0$ 上贡献 $0$。`,
      String.raw`其余四个面上，$x$ 从 $0$ 到 $a$ 线性变化，平均值为 $a/2$，每个面的面积为 $a^2$，总贡献 $4\cdot(a/2)\cdot a^2=2a^3$。`,
      String.raw`故 $J_x=3a^3$。同理 $J_y=J_z=3a^3$。`,
      String.raw`所以原积分为 $9a^3$。也可由表面积 $6a^2$ 乘以 $x+y+z$ 在表面上的平均值 $3a/2$ 得到 $9a^3$。`,
    ],
    [
      String.raw`关键方法：按面分类，坐标在非恒定面上的平均值为半边长；易错点：$x=0$ 的面贡献为零，其余四面各贡献一半，不能把六面都当作 $x=a$。`,
    ],
  ),
  choice(
    'q-pk-c112-8-4-b', 'pk-8-4', 'exam',
    String.raw`设 $S$ 为上半球面 $x^2+y^2+z^2=R^2$（$z\ge0,R>0$）。则 $\displaystyle\iint_Sz\,dS$ 等于`,
    [
      String.raw`$\dfrac{2\pi R^3}{3}$`,
      String.raw`$\pi R^3$`,
      String.raw`$2\pi R^3$`,
      String.raw`$\dfrac{\pi R^3}{2}$`,
    ],
    'B',
    [
      String.raw`用 $z=\sqrt{R^2-x^2-y^2}$，有 $z_x=-x/z,z_y=-y/z$，故 $\sqrt{1+z_x^2+z_y^2}=R/z$。`,
      String.raw`于是 $\iint_Sz\,dS=\iint_{x^2+y^2\le R^2}z\cdot(R/z)\,dxdy=R\cdot\pi R^2=\pi R^3$。`,
      String.raw`A 是半球体积，C 相当于误用了整个球面，D 漏掉了被积函数与修正因子的正确抵消。`,
      String.raw`关键方法：被积函数 $z$ 与面积修正因子中的分母 $z$ 恰好约去；易错点：曲面积分与体积分的几何意义不同。`,
    ],
  ),

  // 8-5：第二型曲面积分
  blank(
    'q-pk-8-5-b2-v2', 'pk-8-5', 'basic',
    String.raw`设 $S$ 为平面 $z=1$ 上的正方形 $0\le x,y\le1$。分别取上侧、下侧，计算 $\displaystyle\iint_S2\,dxdy$。`,
    String.raw`2, -2`, String.raw`\text{上侧为 }2,\quad \text{下侧为 }-2`,
    [String.raw`2,-2`, String.raw`上侧2,下侧-2`],
    [
      String.raw`上侧的有向投影 $dxdy$ 为正，故 $\iint_S2\,dxdy=2\cdot1=2$。`,
      String.raw`下侧法向量反向，$dxdy$ 变号，故积分值为 $-2$。`,
      String.raw`关键方法：第二型曲面积分必须结合定向判断符号；易错点：第一型曲面积分没有正负侧，而本题的 $dxdy$ 是有向投影。`,
    ],
  ),
  proof(
    'q-pk-8-5-a1-v2', 'pk-8-5', 'advanced',
    String.raw`设 $S:z=f(x,y)$，$(x,y)\in D$，$f$ 有连续一阶偏导数，$R$ 在 $S$ 上连续。证明取上侧时 $\iint_SR\,dxdy=\iint_DR(x,y,f(x,y))\,dxdy$，取下侧时右端添负号。`,
    [
      String.raw`取上侧单位法向量并读出 $\cos\gamma$。`,
      String.raw`用第二型与第一型曲面积分的关系转换。`,
      String.raw`代入第一型曲面积分的面积元，观察修正因子相消。`,
    ],
    [
      String.raw`上侧单位法向量为 $\boldsymbol n=(-f_x,-f_y,1)/\sqrt{1+f_x^2+f_y^2}$，故 $\cos\gamma=1/\sqrt{1+f_x^2+f_y^2}>0$。`,
      String.raw`$\iint_SR\,dxdy=\iint_SR\cos\gamma\,dS=\iint_S\dfrac{R}{\sqrt{1+f_x^2+f_y^2}}dS$。`,
      String.raw`再代入 $z=f(x,y)$ 与 $dS=\sqrt{1+f_x^2+f_y^2}\,dxdy$，根式相消，得到 $\iint_DR(x,y,f(x,y))\,dxdy$。`,
      String.raw`下侧 $\cos\gamma<0$，其余步骤相同，故整体添负号。`,
    ],
    [
      String.raw`关键方法：第二型投影公式是两类曲面积分转换中修正因子相消的结果；易错点：不要把第一型的 $\sqrt{1+f_x^2+f_y^2}$ 错乘到第二型上。`,
    ],
  ),
  {
    ...solution(
      'q-pk-c112-8-5-a', 'pk-8-5', 'intermediate',
      String.raw`设 $S$ 为锥面 $x^2+y^2=z^2$ 上 $0\le z\le1$ 的部分，取外侧（不含底面）。计算 $\displaystyle\iint_Sx\,dydz$。`,
      [
        String.raw`参数化锥面并求两个切向量的叉积。`,
        String.raw`确定外侧对应的法向量方向。`,
        String.raw`把 $dydz$ 写成法向量的 $x$ 分量乘 $dS$，再积分。`,
      ],
      [
        String.raw`令 $x=r\cos\theta,y=r\sin\theta,z=r$，$0\le r\le1,0\le\theta\le2\pi$，但去掉顶点 $r=0$。切向量 $\boldsymbol r_r=(\cos\theta,\sin\theta,1)$，$\boldsymbol r_\theta=(-r\sin\theta,r\cos\theta,0)$。`,
        String.raw`$\boldsymbol r_r\times\boldsymbol r_\theta=(-r\cos\theta,-r\sin\theta,r)$，指向外侧，其模为 $\sqrt2r$。故单位外法向量的 $x$ 分量为 $-\cos\theta/\sqrt2$，且 $dS=\sqrt2r\,drd\theta$。`,
        String.raw`$dydz=n_xdS=-r\cos\theta\,drd\theta$。于是 $\iint_Sx\,dydz=\int_0^{2\pi}\int_0^1(r\cos\theta)(-r\cos\theta)drd\theta=-\int_0^{2\pi}\cos^2\theta d\theta\int_0^1r^2dr=-\pi/3$。`,
        String.raw`外侧法向量的 $x$ 分量与 $x$ 异号，积分为负；若取内侧则应得 $\pi/3$。`,
      ],
      [
        String.raw`关键方法：$dydz=n_xdS$，方向由外侧法向量决定；易错点：外侧法向量为 $(-\cos\theta,-\sin\theta,1)/\sqrt2$，不能把 $x$ 分量取成正号。`,
      ],
    ),
    hidden: true,
    supersededBy: 'q-pk-c112-8-5-a-v3',
    erratum: '【C.1.3 勘误】原解把 $\\boldsymbol r_r\\times\\boldsymbol r_\\theta=(-r\\cos\\theta,-r\\sin\\theta,r)$ 误判为外法向，它其实指向锥轴（内法向）。锥面关于 $z$ 轴的外法向是 $(x,y,-z)/(\\sqrt2 r)$，$n_x=\\cos\\theta/\\sqrt2$，故积分应为 $+\\pi/3$（原文得 $-\\pi/3$）。正确版本见 q-pk-c112-8-5-a-v3。',
  },
  choice(
    'q-pk-c112-8-5-b', 'pk-8-5', 'exam',
    String.raw`设 $S$ 为旋转抛物面 $z=x^2+y^2$（$z\le1$）的部分，取下侧。则 $\displaystyle\iint_Sx\,dydz+y\,dzdx+z\,dxdy$ 等于`,
    [
      String.raw`$-\dfrac\pi2$`,
      String.raw`$\dfrac\pi4$`,
      String.raw`$\dfrac\pi2$`,
      String.raw`$\pi$`,
    ],
    'C',
    [
      String.raw`令 $f=x^2+y^2$，投影 $D:x^2+y^2\le1$。下侧投影公式为 $\iint_SR\,dxdy=-\iint_DR(x,y,f)\,dxdy$，同理处理 $dydz,dzdx$。`,
      String.raw`$f_x=2x,f_y=2y$，故 $I=-\iint_D[x(-2x)+y(-2y)+(x^2+y^2)]dxdy$。`,
      String.raw`括号内为 $-(x^2+y^2)$，所以 $I=\iint_D(x^2+y^2)dxdy=\int_0^{2\pi}d\theta\int_0^1r^3dr=\pi/2$。`,
      String.raw`关键方法：三项分别代入投影公式并统一取下侧的负号；易错点：不能只算 $z\,dxdy$ 而漏掉前两项。`,
    ],
  ),

  // 8-6：高斯公式与斯托克斯公式
  blank(
    'q-pk-8-6-b2-v2', 'pk-8-6', 'basic',
    String.raw`设 $\Omega=[0,2]^3$，$S$ 为其边界。分别取外侧、内侧，计算 $\displaystyle\oiint_Sx\,dydz+y\,dzdx+z\,dxdy$。`,
    String.raw`24, -24`, String.raw`\text{外侧 }24,\quad \text{内侧 }-24`,
    [String.raw`24,-24`, String.raw`外侧24,内侧-24`],
    [
      String.raw`向量场 $(x,y,z)$ 的散度为 $3$，体积 $V=8$。由高斯公式，外侧通量为 $3V=24$。`,
      String.raw`内侧法向量与外侧相反，故积分变号，为 $-24$。`,
      String.raw`关键方法：高斯公式把闭曲面通量化为散度体积分；易错点：$[0,2]^3$ 的体积是 $8$，不是 $2$。`,
    ],
  ),
  proof(
    'q-pk-8-6-a1-v2', 'pk-8-6', 'advanced',
    String.raw`设 $\boldsymbol F=\dfrac{(x,y,z)}{(x^2+y^2+z^2)^{3/2}}$，$S$ 为包围原点的任一分片光滑闭曲面，取外侧。假设 $S$ 是某个有界区域的完整边界（内部不含额外孔洞），证明 $\oiint_S\boldsymbol F\cdot\boldsymbol n\,dS=4\pi$。`,
    [
      String.raw`说明原点是奇点，不能直接在 $S$ 围成的区域上用高斯公式。`,
      String.raw`在 $S$ 内取小球面 $S_\varepsilon$，在两层曲面之间用高斯公式。`,
      String.raw`证明 $\boldsymbol F$ 在原点以外散度为零，并在小球面上直接计算通量。`,
    ],
    [
      String.raw`在 $r=\sqrt{x^2+y^2+z^2}>0$ 上直接求导可得 $\operatorname{div}\boldsymbol F=0$。`,
      String.raw`取小球面 $S_\varepsilon:x^2+y^2+z^2=\varepsilon^2$ 完全位于 $S$ 内部。在 $S$ 与 $S_\varepsilon$ 之间的区域上用高斯公式，$S_\varepsilon$ 作为内边界取内侧，得 $\oiint_S\boldsymbol F\cdot\boldsymbol n\,dS-\oiint_{S_\varepsilon}\boldsymbol F\cdot\boldsymbol n_{\rm out}\,dS=0$。`,
      String.raw`在 $S_\varepsilon$ 上，$\boldsymbol F\cdot\boldsymbol n_{\rm out}=r/r^3=1/\varepsilon^2$。`,
      String.raw`故 $\oiint_{S_\varepsilon}\boldsymbol F\cdot\boldsymbol n_{\rm out}\,dS=(1/\varepsilon^2)\cdot4\pi\varepsilon^2=4\pi$。因此原积分等于 $4\pi$，与 $S$ 的形状无关。`,
    ],
    [
      String.raw`关键方法：挖去奇点的小球，把非连通区域上的通量转化为球面上的通量；易错点：不能由散度为零直接断言闭曲面通量为零，必须检查奇点是否被包围。`,
    ],
  ),
  solution(
    'q-pk-c112-8-6-a', 'pk-8-6', 'intermediate',
    String.raw`设 $L$ 为 $z=0$ 平面上的单位圆周 $x^2+y^2=1$，从 $z$ 轴正向往下看取逆时针方向。向量场 $\boldsymbol F=(y,z,x)$。用斯托克斯公式计算 $\oint_L\boldsymbol F\cdot d\boldsymbol r$。`,
    [
      String.raw`取 $L$ 围成的单位圆盘 $S$，取向与其边界方向相容。`,
      String.raw`计算 $\nabla\times\boldsymbol F$。`,
      String.raw`把旋度的曲面积分化为相应坐标投影项。`,
    ],
    [
      String.raw`取 $S$ 为上侧，则其边界正向正是从 $z$ 轴正向看逆时针的 $L$。`,
      String.raw`$\nabla\times\boldsymbol F=(R_y-Q_z,P_z-R_x,Q_x-P_y)=(-1,-1,-1)$。`,
      String.raw`由斯托克斯公式，$\oint_L\boldsymbol F\cdot d\boldsymbol r=\iint_S(-1)\,dydz+(-1)\,dzdx+(-1)\,dxdy$。圆盘在 $Oyz,Ozx$ 上的投影面积为零，只有 $dxdy$ 项保留。`,
      String.raw`故积分等于 $-\iint_{x^2+y^2\le1}dxdy=-\pi$。也可直接在 $L$ 上令 $z=0,dz=0$，只剩 $\oint_Ly\,dx=-\pi$。`,
    ],
    [
      String.raw`关键方法：旋度三个分量分别对应三个有向投影；易错点：$S$ 在另外两个坐标面上的投影为零，不能把整个旋度模长当作面积被积函数。`,
    ],
  ),
  choice(
    'q-pk-c112-8-6-b', 'pk-8-6', 'exam',
    String.raw`设 $S$ 为单位球面 $x^2+y^2+z^2=1$ 的外侧，向量场 $\boldsymbol F=(x^2,y^2,z^2)$。则 $\oiint_S\boldsymbol F\cdot\boldsymbol n\,dS$ 等于`,
    [
      String.raw`$0$`,
      String.raw`$3$`,
      String.raw`$4\pi$`,
      String.raw`$\dfrac{4\pi}{3}$`,
    ],
    'A',
    [
      String.raw`$\operatorname{div}\boldsymbol F=2x+2y+2z$。由高斯公式，$I=2\iiint_\Omega(x+y+z)dV$。`,
      String.raw`单位球关于三个坐标面都对称，而 $x,y,z$ 分别为奇函数，故三个三重积分均为 $0$。`,
      String.raw`因此 $I=0$，选 A。$3$ 是把散度误当常数 $3$ 且漏乘体积所得，$4\pi$ 与 $4\pi/3$ 则对应其他向量场的通量。`,
      String.raw`关键方法：先求散度，再用球体对称性判断奇函数项；易错点：被积函数是 $x^2,y^2,z^2$，散度却是线性的 $2x,2y,2z$。`,
    ],
  ),

  // C.1.3 勘误修订版
  {
    ...solution(
      'q-pk-c112-8-5-a-v3', 'pk-8-5', 'intermediate',
      String.raw`设 $S$ 为锥面 $x^2+y^2=z^2$ 上 $0\le z\le1$ 的部分，取外侧（不含底面）。计算 $\displaystyle\iint_Sx\,dydz$。`,
      [
        String.raw`参数化锥面并求两个切向量的叉积。`,
        String.raw`确定外侧对应的法向量方向。`,
        String.raw`把 $dydz$ 写成法向量的 $x$ 分量乘 $dS$，再积分。`,
      ],
      [
        String.raw`令 $x=r\cos\theta,\ y=r\sin\theta,\ z=r$，$0\le r\le1,\ 0\le\theta\le2\pi$（顶点 $r=0$ 是零面积点，不影响积分）。切向量 $\boldsymbol r_r=(\cos\theta,\sin\theta,1)$、$\boldsymbol r_\theta=(-r\sin\theta,r\cos\theta,0)$。`,
        String.raw`$\boldsymbol r_r\times\boldsymbol r_\theta=(-r\cos\theta,-r\sin\theta,r)$，其模为 $\sqrt2\,r$。`,
        String.raw`判定方向：锥面与平面 $z=1$ 围成立体 $x^2+y^2\le z^2\ (0\le z\le1)$，其侧面外法向应指向锥外（$n_x$ 与 $x$ 同号）且朝下（$n_z<0$），即 $\boldsymbol n=\dfrac{(\cos\theta,\sin\theta,-1)}{\sqrt2}=-\dfrac{\boldsymbol r_r\times\boldsymbol r_\theta}{\sqrt2\,r}$。所以外侧法向取叉积的相反方向。`,
        String.raw`于是 $n_x=\dfrac{\cos\theta}{\sqrt2}$，$dS=\sqrt2\,r\,dr\,d\theta$，从而 $dydz=n_x\,dS=r\cos\theta\,dr\,d\theta$。`,
        String.raw`故 $\displaystyle\iint_Sx\,dydz=\int_0^{2\pi}\int_0^1(r\cos\theta)(r\cos\theta)\,dr\,d\theta=\int_0^{2\pi}\cos^2\theta\,d\theta\int_0^1r^2\,dr=\pi\cdot\dfrac13=\dfrac\pi3$。`,
        String.raw`核验：补上顶盖 $D:\ z=1,\ x^2+y^2\le1$（取上侧）成闭合曲面。由高斯公式，通量为 $\iiint_\Omega\dfrac{\partial x}{\partial x}\,dV=|\Omega|=\dfrac13\pi\cdot1^2\cdot1=\dfrac\pi3$；而顶盖上外法向为 $(0,0,1)$，$n_x=0$，通量为零。故侧面通量就是 $\pi/3$，与直接计算一致。`,
      ],
      [
        String.raw`关键方法：$dydz=n_x\,dS$，符号由“外侧”法向量决定；锥面关于 $z$ 轴的外法向是 $(x,y,-z)/(\sqrt2\,r)$。`,
        String.raw`易错点：本参数化下 $\boldsymbol r_r\times\boldsymbol r_\theta$ 指向内法向，必须取反，否则整题符号全错。`,
      ],
    ),
    revision: 3,
  },
]
