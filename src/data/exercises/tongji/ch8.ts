import type { Exercise } from '../types'

const s81: Exercise[] = [
  { id: 'q-tj-8-1-b1', sectionId: 'tj-8-1', difficulty: 'basic', kind: 'choice', stem: '向量是', options: ['一个标量', '只有大小的量', '既有大小又有方向的量', '只有方向的量'], answer: 'C', analysis: ['向量（矢量）既有大小（模）又有方向，区别于只有大小的标量。'], source: '课程例题改编' },
  { id: 'q-tj-8-1-b2', sectionId: 'tj-8-1', difficulty: 'basic', kind: 'blank', stem: '向量 $a=(3,4,0)$ 的模 $|a|=$____', answer: '5', answerLatex: '5', analysis: ['$|a|=\\sqrt{3^2+4^2+0^2}=\\sqrt{25}=5$。'], source: '课程例题改编' },
  { id: 'q-tj-8-1-i1', sectionId: 'tj-8-1', difficulty: 'intermediate', kind: 'choice', stem: '$a=(1,0,0)$，$b=(0,1,0)$，则 $a+b=$', options: ['$(1,1,0)$', '$(0,1,0)$', '$(1,0,0)$', '$(0,0,0)$'], answer: 'A', analysis: ['向量加法对应分量相加：$(1+0,0+1,0+0)=(1,1,0)$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-8-1-i2', sectionId: 'tj-8-1', difficulty: 'intermediate', kind: 'blank', stem: '$a=(2,4,6)$，则 $2a=(4,8,$____$)$', answer: '12', answerLatex: '12', analysis: ['数乘各分量：$2a=(2\\cdot2,2\\cdot4,2\\cdot6)=(4,8,12)$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-8-1-i3', sectionId: 'tj-8-1', difficulty: 'intermediate', kind: 'choice', stem: '两非零向量 $a\\parallel b$ 的充要条件是', options: ['$a=b$', '$a\\cdot b=0$', '$a\\times b=0$', '$|a|=|b|$'], answer: 'C', analysis: ['平行（共线）时夹角 $0$ 或 $\\pi$，叉积模 $|a||b|\\sin\\theta=0$，故 $a\\times b=0$。点积为零是垂直条件。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-8-1-i4', sectionId: 'tj-8-1', difficulty: 'intermediate', kind: 'blank', stem: '$a=(1,2,3)$，$b=(4,5,6)$，则 $a+b=(5,7,$____$)$', answer: '9', answerLatex: '9', analysis: ['对应分量相加：$(1+4,2+5,3+6)=(5,7,9)$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-8-1-a1', sectionId: 'tj-8-1', difficulty: 'advanced', kind: 'choice', stem: '向量的三角不等式为', options: ['$|a+b|\\le|a|+|b|$', '$|a\\cdot b|=|a||b|$', '$|a+b|\\ge|a|+|b|$', '$|a+b|=|a|+|b|$'], answer: 'A', analysis: ['三角形两边之和不小于第三边，故 $|a+b|\\le|a|+|b|$，等号当 $a,b$ 同向时成立。'], source: '考研真题改编' },
  { id: 'q-tj-8-1-a2', sectionId: 'tj-8-1', difficulty: 'advanced', kind: 'choice', stem: '$a=(3,0,4)$ 的单位向量的第一个分量为', options: ['$\\dfrac{4}{5}$', '$\\dfrac{5}{3}$', '$\\dfrac{3}{5}$', '$\\dfrac{3}{4}$'], answer: 'C', answerLatex: '\\dfrac{3}{5}', analysis: ['$|a|=\\sqrt{9+16}=5$，单位向量 $\\dfrac{a}{|a|}=\\left(\\dfrac{3}{5},0,\\dfrac{4}{5}\\right)$，第一分量 $\\dfrac{3}{5}$。'], source: '考研真题改编' },
]

const s82: Exercise[] = [
  { id: 'q-tj-8-2-b1', sectionId: 'tj-8-2', difficulty: 'basic', kind: 'choice', stem: '数量积 $a\\cdot b=$', options: ['一个向量', '$|a||b|\\cos\\theta$', '$0$', '$|a||b|\\sin\\theta$'], answer: 'B', analysis: ['数量积（点积）$a\\cdot b=|a||b|\\cos\\theta$，结果是标量。叉积模才是 $|a||b|\\sin\\theta$。'], source: '课程例题改编' },
  { id: 'q-tj-8-2-b2', sectionId: 'tj-8-2', difficulty: 'basic', kind: 'blank', stem: '$a=(1,0,0)$，$b=(0,1,0)$，则 $a\\cdot b=$____', answer: '0', answerLatex: '0', analysis: ['$a\\cdot b=1\\cdot0+0\\cdot1+0\\cdot0=0$（两坐标轴单位向量垂直）。'], source: '课程例题改编' },
  { id: 'q-tj-8-2-i1', sectionId: 'tj-8-2', difficulty: 'intermediate', kind: 'choice', stem: '两非零向量 $a\\perp b$ 的充要条件是', options: ['$a=b$', '$|a|=|b|$', '$a\\cdot b=0$', '$a\\times b=0$'], answer: 'C', analysis: ['垂直时 $\\cos\\theta=0$，故 $a\\cdot b=|a||b|\\cos\\theta=0$。叉积为零是平行条件。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-8-2-i2', sectionId: 'tj-8-2', difficulty: 'intermediate', kind: 'blank', stem: '$a=(1,2,3)$，$b=(4,5,6)$，则 $a\\cdot b=$____', answer: '32', answerLatex: '32', analysis: ['$a\\cdot b=1\\cdot4+2\\cdot5+3\\cdot6=4+10+18=32$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-8-2-i3', sectionId: 'tj-8-2', difficulty: 'intermediate', kind: 'choice', stem: '向量积 $a\\times b$ 的结果是', options: ['$0$', '一个向量', '一个标量', '一个数'], answer: 'B', analysis: ['向量积（叉积）结果是向量，方向垂直于 $a,b$ 所在平面（右手系），模为 $|a||b|\\sin\\theta$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-8-2-i4', sectionId: 'tj-8-2', difficulty: 'intermediate', kind: 'blank', stem: '$a=(1,0,0)$，$b=(0,1,0)$，则 $|a\\times b|=$____', answer: '1', answerLatex: '1', analysis: ['$a\\times b=(0,0,1)$，模为 $1$；或 $|a||b|\\sin\\dfrac{\\pi}{2}=1$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-8-2-a1', sectionId: 'tj-8-2', difficulty: 'advanced', kind: 'choice', stem: '混合积 $(a\\times b)\\cdot c$ 的绝对值的几何意义是', options: ['三角形面积', '线段长度', '以 $a,b,c$ 为棱的平行六面体体积', '两向量夹角'], answer: 'C', analysis: ['$|a\\times b|$ 为底面平行四边形面积，再点乘 $c$ 取高方向投影，得平行六面体体积。'], source: '考研真题改编' },
  { id: 'q-tj-8-2-a2', sectionId: 'tj-8-2', difficulty: 'advanced', kind: 'blank', stem: '$a=(1,0,0)$，$b=(0,1,0)$，$c=(0,0,1)$，则 $(a\\times b)\\cdot c=$____', answer: '1', answerLatex: '1', analysis: ['$a\\times b=(0,0,1)$，再点乘 $c=(0,0,1)$ 得 $1$（单位正方体体积）。'], source: '考研真题改编' },
]

const s83: Exercise[] = [
  { id: 'q-tj-8-3-b1', sectionId: 'tj-8-3', difficulty: 'basic', kind: 'choice', stem: '确定平面的点法式方程需要', options: ['平面上一点与一个法向量', '两个点', '原点', '一个方向向量'], answer: 'A', analysis: ['点法式 $A(x-x_0)+B(y-y_0)+C(z-z_0)=0$ 由一点 $(x_0,y_0,z_0)$ 与法向量 $(A,B,C)$ 确定。'], source: '课程例题改编' },
  { id: 'q-tj-8-3-b2', sectionId: 'tj-8-3', difficulty: 'basic', kind: 'blank', stem: '过原点、法向量为 $(0,0,1)$ 的平面方程为 $z=$____', answer: '0', answerLatex: '0', analysis: ['点法式 $0(x-0)+0(y-0)+1(z-0)=0$，即 $z=0$（$xoy$ 坐标面）。'], source: '课程例题改编' },
  { id: 'q-tj-8-3-i1', sectionId: 'tj-8-3', difficulty: 'intermediate', kind: 'choice', stem: '平面 $Ax+By+Cz+D=0$ 的一个法向量是', options: ['$(A,B,C)$', '$(A,C,D)$', '$(B,C,D)$', '$(A,B,D)$'], answer: 'A', analysis: ['一般式中 $x,y,z$ 的系数构成法向量 $(A,B,C)$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-8-3-i2', sectionId: 'tj-8-3', difficulty: 'intermediate', kind: 'blank', stem: '平面 $x+y+z=1$ 在 $x$ 轴上的截距为____', answer: '1', answerLatex: '1', analysis: ['令 $y=z=0$，得 $x=1$，故 $x$ 轴截距为 $1$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-8-3-i3', sectionId: 'tj-8-3', difficulty: 'intermediate', kind: 'choice', stem: '两个不同的平面平行的充要条件是它们的法向量', options: ['相等', '平行', '垂直', '无关'], answer: 'B', analysis: ['两个不同平面平行当且仅当法向量共线（平行）；法向量平行的平面也可能重合（如 $z=1$ 与 $2z=2$ 是同一平面）。法向量垂直则两平面垂直。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-8-3-i4', sectionId: 'tj-8-3', difficulty: 'intermediate', kind: 'blank', stem: '点 $(1,2,3)$ 到平面 $z=0$ 的距离为____', answer: '3', answerLatex: '3', analysis: ['平面 $z=0$ 即 $xoy$ 面，点到它的距离为 $|z_0|=3$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-8-3-a1', sectionId: 'tj-8-3', difficulty: 'advanced', kind: 'choice', stem: '方程 $\\dfrac{x}{a}+\\dfrac{y}{b}+\\dfrac{z}{c}=1$ 称为平面的', options: ['参数式', '一般式', '点法式', '截距式'], answer: 'D', analysis: ['$a,b,c$ 分别为平面在 $x,y,z$ 轴上的截距，故称截距式。'], source: '考研真题改编' },
  { id: 'q-tj-8-3-a2', sectionId: 'tj-8-3', difficulty: 'advanced', kind: 'blank', stem: '过点 $(1,0,0)$、法向量为 $(1,1,1)$ 的平面方程为 $x+y+z=$____', answer: '1', answerLatex: '1', analysis: ['点法式 $1(x-1)+1(y-0)+1(z-0)=0$，化简得 $x+y+z=1$。'], source: '考研真题改编' },
]

const s84: Exercise[] = [
  { id: 'q-tj-8-4-b1', sectionId: 'tj-8-4', difficulty: 'basic', kind: 'choice', stem: '确定空间直线的对称式方程需要', options: ['两个法向量', '直线上一点与一个方向向量', '一个法向量', '原点'], answer: 'B', analysis: ['对称式 $\\dfrac{x-x_0}{m}=\\dfrac{y-y_0}{n}=\\dfrac{z-z_0}{p}$ 由一点与方向向量 $(m,n,p)$ 确定。'], source: '课程例题改编' },
  { id: 'q-tj-8-4-b2', sectionId: 'tj-8-4', difficulty: 'basic', kind: 'blank', stem: '过原点、方向向量为 $(1,0,0)$ 的直线是____轴（填 x、y 或 z）', answer: 'x', accept: ['x轴'], answerLatex: 'x', analysis: ['方向沿 $(1,0,0)$ 且过原点，即 $x$ 轴（$y=z=0$）。'], source: '课程例题改编' },
  { id: 'q-tj-8-4-i1', sectionId: 'tj-8-4', difficulty: 'intermediate', kind: 'choice', stem: '直线 $\\dfrac{x-x_0}{m}=\\dfrac{y-y_0}{n}=\\dfrac{z-z_0}{p}$ 的方向向量是', options: ['$(0,0,p)$', '$(m,n,p)$', '$(m,n,0)$', '$(x_0,y_0,z_0)$'], answer: 'B', analysis: ['对称式分母即方向向量的分量 $(m,n,p)$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-8-4-i2', sectionId: 'tj-8-4', difficulty: 'intermediate', kind: 'choice', stem: '两条不同的直线平行的充要条件是它们的方向向量', options: ['平行', '无关', '垂直', '相等'], answer: 'A', analysis: ['两条不同直线平行当且仅当方向向量共线；方向向量共线的直线也可能重合。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-8-4-i3', sectionId: 'tj-8-4', difficulty: 'intermediate', kind: 'blank', stem: '方向向量 $(2,4,6)$ 可化简为 $(1,2,$____$)$', answer: '3', answerLatex: '3', analysis: ['方向向量可同除公因子 $2$：$(2,4,6)\\to(1,2,3)$，方向不变。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-8-4-i4', sectionId: 'tj-8-4', difficulty: 'intermediate', kind: 'choice', stem: '直线与平面垂直的充要条件是直线的方向向量与平面的法向量', options: ['垂直', '平行', '无关', '相等'], answer: 'B', analysis: ['直线垂直平面时，直线方向即平面法线方向，故方向向量与法向量平行。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-8-4-a1', sectionId: 'tj-8-4', difficulty: 'advanced', kind: 'choice', stem: '空间直线的一般式方程是____个平面的交线', options: ['$4$', '$1$', '$2$', '$3$'], answer: 'C', analysis: ['一般式 $\\begin{cases}A_1x+B_1y+C_1z+D_1=0\\\\A_2x+B_2y+C_2z+D_2=0\\end{cases}$ 表示两不平行平面的交线。'], source: '考研真题改编' },
  { id: 'q-tj-8-4-a2', sectionId: 'tj-8-4', difficulty: 'advanced', kind: 'blank', stem: '过点 $(0,0,0)$ 与 $(1,1,1)$ 的直线的方向向量为 $(1,1,$____$)$', answer: '1', answerLatex: '1', analysis: ['方向向量为两点差 $(1-0,1-0,1-0)=(1,1,1)$。'], source: '考研真题改编' },
]

const s85: Exercise[] = [
  { id: 'q-tj-8-5-b1', sectionId: 'tj-8-5', difficulty: 'basic', kind: 'choice', stem: '球面 $(x-a)^2+(y-b)^2+(z-c)^2=R^2$ 的球心是', options: ['$(a,b,0)$', '$(0,0,0)$', '$(a,b,c)$', '$(R,R,R)$'], answer: 'C', analysis: ['球面标准方程中 $(a,b,c)$ 为球心，$R$ 为半径。'], source: '课程例题改编' },
  { id: 'q-tj-8-5-b2', sectionId: 'tj-8-5', difficulty: 'basic', kind: 'blank', stem: '球面 $x^2+y^2+z^2=9$ 的半径为____', answer: '3', answerLatex: '3', analysis: ['$R^2=9$，故 $R=3$（球心在原点）。'], source: '课程例题改编' },
  { id: 'q-tj-8-5-i1', sectionId: 'tj-8-5', difficulty: 'intermediate', kind: 'choice', stem: '方程 $z=x^2+y^2$ 表示', options: ['圆锥面', '旋转抛物面', '柱面', '球面'], answer: 'B', analysis: ['$z=x^2+y^2$ 是抛物线 $z=x^2$ 绕 $z$ 轴旋转所得的旋转抛物面，开口向上。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-8-5-i2', sectionId: 'tj-8-5', difficulty: 'intermediate', kind: 'choice', stem: '方程 $x^2+y^2=R^2$（$R>0$，不含 $z$）表示', options: ['球面', '圆锥面', '圆柱面', '平面'], answer: 'C', analysis: ['缺 $z$ 表示解集沿 $z$ 轴方向延伸，横截面是 $xoy$ 面上的圆，故为母线平行 $z$ 轴的圆柱面（$R>0$ 保证截面非退化）。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-8-5-i3', sectionId: 'tj-8-5', difficulty: 'intermediate', kind: 'blank', stem: '球面 $x^2+y^2+z^2=4$ 的半径为____', answer: '2', answerLatex: '2', analysis: ['$R^2=4$，故 $R=2$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-8-5-i4', sectionId: 'tj-8-5', difficulty: 'intermediate', kind: 'choice', stem: '方程 $z^2=x^2+y^2$ 表示', options: ['圆锥面', '抛物面', '球面', '柱面'], answer: 'A', analysis: ['$z^2=x^2+y^2$ 是直线 $z=x$ 绕 $z$ 轴旋转所得的圆锥面（顶点在原点）。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-8-5-a1', sectionId: 'tj-8-5', difficulty: 'advanced', kind: 'choice', stem: '方程 $\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}+\\dfrac{z^2}{c^2}=1$ 表示', options: ['柱面', '圆锥面', '球面', '椭球面'], answer: 'D', analysis: ['三个平方项系数为正且右端为 $1$，是椭球面；$a=b=c$ 时退化为球面。'], source: '考研真题改编' },
  { id: 'q-tj-8-5-a2', sectionId: 'tj-8-5', difficulty: 'advanced', kind: 'choice', stem: '$yoz$ 面上曲线 $z=y^2$ 绕 $z$ 轴旋转所得曲面方程为', options: ['$x^2-y^2$', '$y^2$', '$x^2$', '$x^2+y^2$'], answer: 'D', answerLatex: 'x^2+y^2', analysis: ['绕 $z$ 轴旋转把 $y^2$ 换成 $x^2+y^2$，得 $z=x^2+y^2$（旋转抛物面）。'], source: '考研真题改编' },
]

const s86: Exercise[] = [
  { id: 'q-tj-8-6-b1', sectionId: 'tj-8-6', difficulty: 'basic', kind: 'choice', stem: '空间曲线的一般式方程是____个曲面的交线', options: ['$4$', '$2$', '$1$', '$3$'], answer: 'B', analysis: ['一般式 $\\begin{cases}F(x,y,z)=0\\\\G(x,y,z)=0\\end{cases}$ 表示两曲面的交线。'], source: '课程例题改编' },
  { id: 'q-tj-8-6-b2', sectionId: 'tj-8-6', difficulty: 'basic', kind: 'blank', stem: '参数方程 $x=t,y=t,z=t$ 表示____（填「直线」或「圆」）', answer: '直线', accept: [], analysis: ['$x=y=z=t$ 是过原点、方向 $(1,1,1)$ 的直线。'], source: '课程例题改编' },
  { id: 'q-tj-8-6-i1', sectionId: 'tj-8-6', difficulty: 'intermediate', kind: 'choice', stem: '参数方程 $x=\\cos t,y=\\sin t,z=0$ 表示', options: ['圆', '抛物线', '螺旋线', '直线'], answer: 'A', analysis: ['$x^2+y^2=1,z=0$ 是 $xoy$ 面上的单位圆。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-8-6-i2', sectionId: 'tj-8-6', difficulty: 'intermediate', kind: 'choice', stem: '参数方程 $x=\\cos t,y=\\sin t,z=t$ 表示', options: ['螺旋线', '圆', '抛物线', '直线'], answer: 'A', analysis: ['$x^2+y^2=1$ 且 $z$ 随 $t$ 均匀上升，是圆柱面上的螺旋线。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-8-6-i3', sectionId: 'tj-8-6', difficulty: 'intermediate', kind: 'blank', stem: '曲线 $x=t,y=2t,z=3t$ 在 $t=1$ 处的点为 $(1,2,$____$)$', answer: '3', answerLatex: '3', analysis: ['$t=1$ 时 $z=3\\cdot1=3$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-8-6-i4', sectionId: 'tj-8-6', difficulty: 'intermediate', kind: 'choice', stem: '求空间曲线在坐标面上的投影柱面，通常通过____得到', options: ['换元', '求导', '积分', '消去一个变量'], answer: 'D', analysis: ['从一般式中消去某变量（如 $z$）得只含 $x,y$ 的方程，即关于 $xoy$ 面的投影柱面。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-8-6-a1', sectionId: 'tj-8-6', difficulty: 'advanced', kind: 'choice', stem: '曲线 $\\begin{cases}x^2+y^2=1\\\\z=0\\end{cases}$ 在 $xoy$ 面上的投影是', options: ['单位圆', '椭圆', '直线', '一个点'], answer: 'A', analysis: ['曲线本身就在 $xoy$ 面（$z=0$）上，投影即自身 $x^2+y^2=1$（单位圆）。'], source: '考研真题改编' },
  { id: 'q-tj-8-6-a2', sectionId: 'tj-8-6', difficulty: 'advanced', kind: 'blank', stem: '螺旋线 $x=\\cos t,y=\\sin t,z=t$ 在 $t=0$ 处的切向量为 $(0,1,$____$)$', answer: '1', answerLatex: '1', analysis: ['切向量 $(x\',y\',z\')=(-\\sin t,\\cos t,1)$，$t=0$ 时为 $(0,1,1)$。'], source: '考研真题改编' },
]

export const ch8: Exercise[] = [...s81, ...s82, ...s83, ...s84, ...s85, ...s86]