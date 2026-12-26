import type { Exercise } from '../types'

const s51: Exercise[] = [
  { id: 'q-pk-5-1-b1', sectionId: 'pk-5-1', difficulty: 'basic', kind: 'choice', stem: '向量是', options: ['标量', '只有大小的量', '既有大小又有方向的量', '只有方向的量'], answer: 'C', analysis: ['向量既有大小（模）又有方向。'], source: '课程例题改编' },
  { id: 'q-pk-5-1-b2', sectionId: 'pk-5-1', difficulty: 'basic', kind: 'blank', stem: '$a=(3,4,0)$，则 $|a|=$____', answer: '5', answerLatex: '5', analysis: ['$|a|=\\sqrt{9+16+0}=5$。'], source: '课程例题改编' },
  { id: 'q-pk-5-1-i1', sectionId: 'pk-5-1', difficulty: 'intermediate', kind: 'choice', stem: '数量积 $a\\cdot b=$', options: ['一个向量', '$|a||b|\\cos\\theta$', '$|a||b|\\sin\\theta$', '$0$'], answer: 'B', analysis: ['$a\\cdot b=|a||b|\\cos\\theta$，结果为标量。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-5-1-i2', sectionId: 'pk-5-1', difficulty: 'intermediate', kind: 'choice', stem: '两非零向量 $a\\perp b$ 的充要条件是', options: ['$a\\times b=0$', '$|a|=|b|$', '$a\\cdot b=0$', '$a=b$'], answer: 'C', analysis: ['垂直时 $\\cos\\theta=0$，故点积为 $0$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-5-1-i3', sectionId: 'pk-5-1', difficulty: 'intermediate', kind: 'blank', stem: '$a=(1,2,3)$，$b=(4,5,6)$，则 $a\\cdot b=$____', answer: '32', answerLatex: '32', analysis: ['$a\\cdot b=4+10+18=32$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-5-1-i4', sectionId: 'pk-5-1', difficulty: 'intermediate', kind: 'choice', stem: '向量积 $a\\times b$ 的结果是', options: ['一个向量', '一个矩阵', '$0$', '一个标量'], answer: 'A', analysis: ['叉积结果是向量，垂直于 $a,b$ 所在平面。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-5-1-a1', sectionId: 'pk-5-1', difficulty: 'advanced', kind: 'choice', stem: '两非零向量 $a\\parallel b$ 的充要条件是', options: ['$a=b$', '$a\\times b=0$', '$a\\cdot b=0$', '$|a|=|b|$'], answer: 'B', analysis: ['平行时 $\\sin\\theta=0$，叉积为零向量。'], source: '考研真题改编' },
  { id: 'q-pk-5-1-a2', sectionId: 'pk-5-1', difficulty: 'advanced', kind: 'blank', stem: '$a=(1,0,0)$，$b=(0,1,0)$，则 $|a\\times b|=$____', answer: '1', answerLatex: '1', analysis: ['$a\\times b=(0,0,1)$，模为 $1$。'], source: '考研真题改编' },
]

const s52: Exercise[] = [
  { id: 'q-pk-5-2-b1', sectionId: 'pk-5-2', difficulty: 'basic', kind: 'choice', stem: '空间直角坐标系有____个坐标轴', options: ['$3$', '$1$', '$4$', '$2$'], answer: 'A', analysis: ['空间直角坐标系有 $x,y,z$ 三个坐标轴。'], source: '课程例题改编' },
  { id: 'q-pk-5-2-b2', sectionId: 'pk-5-2', difficulty: 'basic', kind: 'blank', stem: '点 $(1,2,3)$ 的 $z$ 坐标为____', answer: '3', answerLatex: '3', analysis: ['坐标按 $(x,y,z)$ 排列，$z=3$。'], source: '课程例题改编' },
  { id: 'q-pk-5-2-i1', sectionId: 'pk-5-2', difficulty: 'intermediate', kind: 'choice', stem: '空间两点距离公式含有', options: ['坐标乘积', '坐标直接差', '坐标差平方和再开根', '坐标差平方和'], answer: 'C', analysis: ['$d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-5-2-i2', sectionId: 'pk-5-2', difficulty: 'intermediate', kind: 'choice', stem: '$a=(x_1,y_1,z_1)$，$b=(x_2,y_2,z_2)$，则 $a+b=$', options: ['叉积', '$(x_1+x_2,y_1+y_2,z_1+z_2)$', '标量', '点积'], answer: 'B', analysis: ['向量加法对应分量相加。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-5-2-i3', sectionId: 'pk-5-2', difficulty: 'intermediate', kind: 'blank', stem: '原点 $(0,0,0)$ 到点 $(1,2,2)$ 的距离为____', answer: '3', answerLatex: '3', analysis: ['$d=\\sqrt{1+4+4}=\\sqrt{9}=3$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-5-2-i4', sectionId: 'pk-5-2', difficulty: 'intermediate', kind: 'choice', stem: '向量 $a=(x,y,z)$ 的模 $|a|=$', options: ['$\\sqrt{x^2+y^2+z^2}$', '$x^2+y^2+z^2$', '$xyz$', '$x+y+z$'], answer: 'A', analysis: ['模为各分量平方和的算术根。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-5-2-a1', sectionId: 'pk-5-2', difficulty: 'advanced', kind: 'choice', stem: '方向余弦满足 $\\cos^2\\alpha+\\cos^2\\beta+\\cos^2\\gamma=$', options: ['$3$', '$2$', '$1$', '$0$'], answer: 'C', analysis: ['方向余弦是单位向量的分量，平方和为 $1$。'], source: '考研真题改编' },
  { id: 'q-pk-5-2-a2', sectionId: 'pk-5-2', difficulty: 'advanced', kind: 'blank', stem: '$a=(2,0,0)$ 的单位向量的第一个分量为____', answer: '1', answerLatex: '1', analysis: ['$|a|=2$，单位向量 $(1,0,0)$，第一分量 $1$。'], source: '考研真题改编' },
]

const s53: Exercise[] = [
  { id: 'q-pk-5-3-b1', sectionId: 'pk-5-3', difficulty: 'basic', kind: 'choice', stem: '平面的点法式方程需要', options: ['一点与一个法向量', '两个点', '原点', '一个方向向量'], answer: 'A', analysis: ['点法式由平面上一点与法向量确定。'], source: '课程例题改编' },
  { id: 'q-pk-5-3-b2', sectionId: 'pk-5-3', difficulty: 'basic', kind: 'blank', stem: '平面 $x+y+z=1$ 在 $x$ 轴上的截距为____', answer: '1', answerLatex: '1', analysis: ['令 $y=z=0$ 得 $x=1$。'], source: '课程例题改编' },
  { id: 'q-pk-5-3-i1', sectionId: 'pk-5-3', difficulty: 'intermediate', kind: 'choice', stem: '平面 $Ax+By+Cz+D=0$ 的法向量是', options: ['$(A,B,C)$', '$(A,B,D)$', '$(A,C,D)$', '$(B,C,D)$'], answer: 'A', analysis: ['$x,y,z$ 系数构成法向量 $(A,B,C)$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-5-3-i2', sectionId: 'pk-5-3', difficulty: 'intermediate', kind: 'choice', stem: '直线的对称式方程需要', options: ['一个法向量', '原点', '一点与一个方向向量', '两个法向量'], answer: 'C', analysis: ['对称式由直线上一点与方向向量确定。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-5-3-i3', sectionId: 'pk-5-3', difficulty: 'intermediate', kind: 'blank', stem: '点 $(1,2,3)$ 到平面 $z=0$ 的距离为____', answer: '3', answerLatex: '3', analysis: ['平面 $z=0$ 即 $xoy$ 面，距离为 $|z_0|=3$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-5-3-i4', sectionId: 'pk-5-3', difficulty: 'intermediate', kind: 'choice', stem: '两个不同的平面平行的充要条件是它们的法向量', options: ['相等', '平行', '垂直', '无关'], answer: 'B', analysis: ['两个不同平面平行当且仅当法向量共线（平行）；法向量平行的平面也可能重合（如 $z=1$ 与 $2z=2$ 是同一平面）。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-5-3-a1', sectionId: 'pk-5-3', difficulty: 'advanced', kind: 'choice', stem: '直线与平面垂直的充要条件是方向向量与法向量', options: ['垂直', '相等', '平行', '无关'], answer: 'C', analysis: ['直线垂直平面时方向向量即法线方向，与法向量平行。'], source: '考研真题改编' },
  { id: 'q-pk-5-3-a2', sectionId: 'pk-5-3', difficulty: 'advanced', kind: 'blank', stem: '过点 $(1,0,0)$、法向量 $(1,1,1)$ 的平面方程为 $x+y+z=$____', answer: '1', answerLatex: '1', analysis: ['点法式 $(x-1)+y+z=0$，即 $x+y+z=1$。'], source: '考研真题改编' },
]

const s54: Exercise[] = [
  { id: 'q-pk-5-4-b1', sectionId: 'pk-5-4', difficulty: 'basic', kind: 'choice', stem: '球面 $x^2+y^2+z^2=R^2$ 的球心是', options: ['$(R,R,R)$', '$(1,1,1)$', '原点', '不定'], answer: 'C', analysis: ['标准球面方程球心在原点，半径 $R$。'], source: '课程例题改编' },
  { id: 'q-pk-5-4-b2', sectionId: 'pk-5-4', difficulty: 'basic', kind: 'blank', stem: '球面 $x^2+y^2+z^2=4$ 的半径为____', answer: '2', answerLatex: '2', analysis: ['$R^2=4$，$R=2$。'], source: '课程例题改编' },
  { id: 'q-pk-5-4-i1', sectionId: 'pk-5-4', difficulty: 'intermediate', kind: 'choice', stem: '$z=x^2+y^2$ 表示', options: ['锥面', '柱面', '旋转抛物面', '球面'], answer: 'C', analysis: ['抛物线绕 $z$ 轴旋转所得旋转抛物面。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-5-4-i2', sectionId: 'pk-5-4', difficulty: 'intermediate', kind: 'choice', stem: '$x^2+y^2=R^2$（$R>0$，不含 $z$）表示', options: ['球面', '圆柱面', '锥面', '平面'], answer: 'B', analysis: ['缺 $z$ 为母线平行 $z$ 轴的柱面；$R>0$ 时截面是 $xoy$ 面上的圆，故为圆柱面（$R=0$ 则退化为 $z$ 轴）。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-5-4-i3', sectionId: 'pk-5-4', difficulty: 'intermediate', kind: 'choice', stem: '$z^2=x^2+y^2$ 表示', options: ['球面', '抛物面', '圆锥面', '柱面'], answer: 'C', analysis: ['直线绕 $z$ 轴旋转所得圆锥面。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-5-4-i4', sectionId: 'pk-5-4', difficulty: 'intermediate', kind: 'blank', stem: '球面 $x^2+y^2+z^2=9$ 的半径为____', answer: '3', answerLatex: '3', analysis: ['$R^2=9$，$R=3$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-5-4-a1', sectionId: 'pk-5-4', difficulty: 'advanced', kind: 'choice', stem: '$\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}+\\dfrac{z^2}{c^2}=1$ 表示', options: ['柱面', '锥面', '球面', '椭球面'], answer: 'D', analysis: ['三平方项系数为正、右端 $1$，为椭球面。'], source: '考研真题改编' },
  { id: 'q-pk-5-4-a2', sectionId: 'pk-5-4', difficulty: 'advanced', kind: 'choice', stem: '$yoz$ 面上 $z=y^2$ 绕 $z$ 轴旋转所得曲面方程为', options: ['$y^2$', '$x^2+y^2$', '$x^2$', '$x^2-y^2$'], answer: 'B', answerLatex: 'x^2+y^2', analysis: ['绕 $z$ 轴旋转把 $y^2$ 换成 $x^2+y^2$，得 $z=x^2+y^2$。'], source: '考研真题改编' },
]

const s55: Exercise[] = [
  { id: 'q-pk-5-5-b1', sectionId: 'pk-5-5', difficulty: 'basic', kind: 'choice', stem: '空间曲线 $x=x(t),y=y(t),z=z(t)$ 的切向量由____给出', options: ['梯度', '法向量', '各分量对参数 $t$ 求导', '散度'], answer: 'C', analysis: ['切向量 $(x\'(t),y\'(t),z\'(t))$。'], source: '课程例题改编' },
  { id: 'q-pk-5-5-b2', sectionId: 'pk-5-5', difficulty: 'basic', kind: 'blank', stem: '曲线 $x=t,y=t^2,z=t^3$ 在 $t=1$ 处切向量为 $(1,2,$____$)$', answer: '3', answerLatex: '3', analysis: ['切向量 $(1,2t,3t^2)$，$t=1$ 时 $(1,2,3)$。'], source: '课程例题改编' },
  { id: 'q-pk-5-5-i1', sectionId: 'pk-5-5', difficulty: 'intermediate', kind: 'choice', stem: '空间曲线弧长 $s=$', options: ['$\\int z\'\\,dt$', '$\\int\\sqrt{x\'^2+y\'^2+z\'^2}\\,dt$', '$\\int x\\,dt$', '$\\int dt$'], answer: 'B', analysis: ['弧长 $s=\\int_\\alpha^\\beta\\sqrt{x\'^2+y\'^2+z\'^2}\\,dt$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-5-5-i2', sectionId: 'pk-5-5', difficulty: 'intermediate', kind: 'choice', stem: '空间曲线的法平面____于切向量', options: ['重合', '平行', '无关', '垂直'], answer: 'D', analysis: ['法平面以切向量为法向量，故垂直于切向量。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-5-5-i3', sectionId: 'pk-5-5', difficulty: 'intermediate', kind: 'blank', stem: '曲线 $x=t,y=2t,z=3t$ 的切向量为 $(1,2,$____$)$', answer: '3', answerLatex: '3', analysis: ['$(x\',y\',z\')=(1,2,3)$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-5-5-i4', sectionId: 'pk-5-5', difficulty: 'intermediate', kind: 'choice', stem: '切线的方向即____方向', options: ['法向量', '梯度', '散度', '切向量'], answer: 'D', analysis: ['切线沿切向量方向。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-5-5-a1', sectionId: 'pk-5-5', difficulty: 'advanced', kind: 'choice', stem: '螺旋线 $x=\\cos t,y=\\sin t,z=t$ 是____上的曲线', options: ['平面', '圆柱面', '球面', '锥面'], answer: 'B', analysis: ['$x^2+y^2=1$，曲线在圆柱面 $x^2+y^2=1$ 上。'], source: '考研真题改编' },
  { id: 'q-pk-5-5-a2', sectionId: 'pk-5-5', difficulty: 'advanced', kind: 'blank', stem: '螺旋线 $x=\\cos t,y=\\sin t,z=t$ 在 $t=0$ 处切向量为 $(0,1,$____$)$', answer: '1', answerLatex: '1', analysis: ['切向量 $(-\\sin t,\\cos t,1)$，$t=0$ 时 $(0,1,1)$。'], source: '考研真题改编' },
]

export const ch5: Exercise[] = [...s51, ...s52, ...s53, ...s54, ...s55]