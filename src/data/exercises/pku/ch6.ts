import type { Exercise } from '../types'

const s61: Exercise[] = [
  { id: 'q-pk-6-1-b1', sectionId: 'pk-6-1', difficulty: 'basic', kind: 'choice', stem: '二元函数 $z=f(x,y)$ 的定义域是', options: ['平面上的点集', '空间点集', '一个数集', '一个区间'], answer: 'A', analysis: ['自变量是有序对 $(x,y)$，定义域为平面点集。'], source: '课程例题改编' },
  { id: 'q-pk-6-1-b2', sectionId: 'pk-6-1', difficulty: 'basic', kind: 'blank', stem: '$z=x^2+y^2$ 在 $(1,2)$ 处的值为____', answer: '5', answerLatex: '5', analysis: ['$z=1+4=5$。'], source: '课程例题改编' },
  { id: 'q-pk-6-1-i1', sectionId: 'pk-6-1', difficulty: 'intermediate', kind: 'choice', stem: '$z=\\sqrt{1-x^2-y^2}$ 的定义域是', options: ['全平面', '空集', '单位圆周', '单位圆盘 $x^2+y^2\\le1$'], answer: 'D', analysis: ['根号内非负：$x^2+y^2\\le1$，即单位圆盘。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-1-i2', sectionId: 'pk-6-1', difficulty: 'intermediate', kind: 'choice', stem: '二元函数 $z=f(x,y)$ 的图形是', options: ['一个点', '直线', '空间曲面', '平面曲线'], answer: 'C', analysis: ['二元函数图形是三维空间中的曲面。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-1-i3', sectionId: 'pk-6-1', difficulty: 'intermediate', kind: 'blank', stem: '$z=\\ln(x+y)$ 的定义域要求 $x+y>$____', answer: '0', answerLatex: '0', analysis: ['对数真数为正：$x+y>0$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-1-i4', sectionId: 'pk-6-1', difficulty: 'intermediate', kind: 'choice', stem: '多元函数的自变量是', options: ['矩阵', '仅向量', '单个数', '有序数组（多元）'], answer: 'D', analysis: ['多元函数自变量为多个独立变量构成的有序数组。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-1-a1', sectionId: 'pk-6-1', difficulty: 'advanced', kind: 'choice', stem: '二元函数 $z=f(x,y)$ 中独立自变量的个数为', options: ['$1$', '$0$', '$2$', '$3$'], answer: 'C', analysis: ['$x,y$ 两个独立自变量，$z$ 为因变量。'], source: '考研真题改编' },
  { id: 'q-pk-6-1-a2', sectionId: 'pk-6-1', difficulty: 'advanced', kind: 'blank', stem: '$z=\\dfrac{x}{y}$ 在 $(2,1)$ 处的值为____', answer: '2', answerLatex: '2', analysis: ['$z=\\dfrac{2}{1}=2$。'], source: '考研真题改编' },
]

const s62: Exercise[] = [
  { id: 'q-pk-6-2-b1', sectionId: 'pk-6-2', difficulty: 'basic', kind: 'choice', stem: '二重极限存在的要求，下列哪一项完整表述了其定义（趋近路径须在定义域内）', options: ['沿 $x$ 轴趋近存在', '沿某直线趋近存在', '沿任意路径趋近极限都相同', '沿 $y$ 轴趋近存在'], answer: 'C', analysis: ['二重极限要求点沿定义域内任意方式趋近时极限一致；沿个别路径（如 $x$ 轴、$y$ 轴或某直线）趋近存在只是必要条件，不能完整表述极限存在。'], source: '课程例题改编' },
  { id: 'q-pk-6-2-b2', sectionId: 'pk-6-2', difficulty: 'basic', kind: 'blank', stem: '$\\lim\\limits_{(x,y)\\to(0,0)}(x+y)=$____', answer: '0', answerLatex: '0', analysis: ['$x+y$ 连续，代入 $(0,0)$ 得 $0$。'], source: '课程例题改编' },
  { id: 'q-pk-6-2-i1', sectionId: 'pk-6-2', difficulty: 'intermediate', kind: 'choice', stem: '若沿不同路径趋近极限不同，则二重极限', options: ['存在', '为 $0$', '为 $1$', '不存在'], answer: 'D', analysis: ['路径不同极限不同，违反极限唯一性，故二重极限不存在。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-2-i2', sectionId: 'pk-6-2', difficulty: 'intermediate', kind: 'choice', stem: '二重极限____累次极限', options: ['等同于', '无关', '必等于', '不等同于'], answer: 'D', analysis: ['二重极限与累次极限（先 $x$ 后 $y$ 等）概念不同，存在性互不蕴含。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-2-i3', sectionId: 'pk-6-2', difficulty: 'intermediate', kind: 'blank', stem: '$\\lim\\limits_{(x,y)\\to(1,2)}xy=$____', answer: '2', answerLatex: '2', analysis: ['$xy$ 连续，代入得 $1\\times2=2$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-2-i4', sectionId: 'pk-6-2', difficulty: 'intermediate', kind: 'choice', stem: '多元极限的四则运算法则与一元', options: ['不适用', '完全不同', '类似', '相反'], answer: 'C', analysis: ['极限的和差积商法则在多元情形同样成立（分母极限非零）。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-2-a1', sectionId: 'pk-6-2', difficulty: 'advanced', kind: 'choice', stem: '$\\lim\\limits_{(x,y)\\to(0,0)}\\dfrac{xy}{x^2+y^2}$', options: ['$0$', '$\\dfrac{1}{2}$', '$1$', '不存在'], answer: 'D', analysis: ['沿 $y=kx$ 得 $\\dfrac{k}{1+k^2}$，随 $k$ 变化，极限不存在。'], source: '考研真题改编' },
  { id: 'q-pk-6-2-a2', sectionId: 'pk-6-2', difficulty: 'advanced', kind: 'blank', stem: '$\\lim\\limits_{(x,y)\\to(0,0)}(x^2+y^2)=$____', answer: '0', answerLatex: '0', analysis: ['$x^2+y^2$ 连续，代入 $(0,0)$ 得 $0$。'], source: '考研真题改编' },
]

const s63: Exercise[] = [
  { id: 'q-pk-6-3-b1', sectionId: 'pk-6-3', difficulty: 'basic', kind: 'choice', stem: '二元函数在一点连续是指', options: ['极限存在', '可偏导', '极限存在且等于函数值', '有定义'], answer: 'C', analysis: ['连续定义：$\\lim\\limits_{(x,y)\\to(x_0,y_0)}f(x,y)=f(x_0,y_0)$。'], source: '课程例题改编' },
  { id: 'q-pk-6-3-b2', sectionId: 'pk-6-3', difficulty: 'basic', kind: 'blank', stem: '$z=xy$ 在 $(0,0)$ 处____（两字）', answer: '连续', accept: [], analysis: ['多项式处处连续。'], source: '课程例题改编' },
  { id: 'q-pk-6-3-i1', sectionId: 'pk-6-3', difficulty: 'intermediate', kind: 'choice', stem: '连续函数经四则运算（除法分母非零）后', options: ['间断', '无定义', '不定', '仍连续'], answer: 'D', analysis: ['连续函数的和差积商仍连续。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-3-i2', sectionId: 'pk-6-3', difficulty: 'intermediate', kind: 'choice', stem: '多元函数连续____偏导数存在', options: ['必推出', '相反', '推不出', '等价于'], answer: 'C', analysis: ['连续推不出偏导存在（如 $\\sqrt{x^2+y^2}$ 在原点）。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-3-i3', sectionId: 'pk-6-3', difficulty: 'intermediate', kind: 'choice', stem: '初等多元函数在其定义区域内', options: ['连续', '间断', '可导', '有界'], answer: 'A', analysis: ['初等函数在定义区域内连续。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-3-i4', sectionId: 'pk-6-3', difficulty: 'intermediate', kind: 'blank', stem: '$z=x^2+y^2$ 在 $\\mathbb{R}^2$ 上____（两字）', answer: '连续', accept: [], analysis: ['多项式在全平面连续。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-3-a1', sectionId: 'pk-6-3', difficulty: 'advanced', kind: 'choice', stem: '有界闭区域上的连续函数必', options: ['无最值', '无界', '间断', '有界且取得最值'], answer: 'D', analysis: ['有界闭区域上连续函数有界且取得最大、最小值（最值定理推广）。'], source: '考研真题改编' },
  { id: 'q-pk-6-3-a2', sectionId: 'pk-6-3', difficulty: 'advanced', kind: 'blank', stem: '$z=\\dfrac{1}{x^2+y^2}$ 在 $(0,0)$ 处____（三字）', answer: '无定义', accept: ['间断'], analysis: ['分母 $x^2+y^2=0$，函数在 $(0,0)$ 无定义。'], source: '考研真题改编' },
]

const s64: Exercise[] = [
  { id: 'q-pk-6-4-b1', sectionId: 'pk-6-4', difficulty: 'basic', kind: 'choice', stem: '求 $\\dfrac{\\partial z}{\\partial x}$ 时把____看作常数', options: ['$x$', '$y$', '$z$', '都不'], answer: 'B', analysis: ['对 $x$ 求偏导视 $y$ 为常数。'], source: '课程例题改编' },
  { id: 'q-pk-6-4-b2', sectionId: 'pk-6-4', difficulty: 'basic', kind: 'choice', stem: '全微分 $dz=$', options: ['$z_y\\,dy$', '$dx+dy$', '$z_x\\,dx$', '$z_x\\,dx+z_y\\,dy$'], answer: 'D', analysis: ['$dz=\\dfrac{\\partial z}{\\partial x}dx+\\dfrac{\\partial z}{\\partial y}dy$。'], source: '课程例题改编' },
  { id: 'q-pk-6-4-b3', sectionId: 'pk-6-4', difficulty: 'basic', kind: 'choice', stem: '$z=x^2y$，则 $\\dfrac{\\partial z}{\\partial x}$ 等于', options: ['$2y$', '$xy$', '$2xy$', '$x^2$'], answer: 'C', answerLatex: '2xy', analysis: ['视 $y$ 常数，$\\dfrac{\\partial}{\\partial x}(x^2y)=2xy$。'], source: '课程例题改编' },
  { id: 'q-pk-6-4-b4', sectionId: 'pk-6-4', difficulty: 'basic', kind: 'choice', stem: '多元函数可微，则必', options: ['连续', '间断', '偏导数连续', '无界'], answer: 'A', analysis: ['可微必连续（且偏导存在）。'], source: '课程例题改编' },
  { id: 'q-pk-6-4-i1', sectionId: 'pk-6-4', difficulty: 'intermediate', kind: 'choice', stem: '$z=x^2+y^2$，则 $\\dfrac{\\partial z}{\\partial x}=$', options: ['$x^2$', '$2x+2y$', '$2y$', '$2x$'], answer: 'D', analysis: ['视 $y$ 常数，$z_x=2x$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-4-i2', sectionId: 'pk-6-4', difficulty: 'intermediate', kind: 'choice', stem: '多元函数偏导数存在____连续', options: ['相反', '推不出', '必推出', '等价于'], answer: 'B', analysis: ['偏导存在只反映坐标轴方向变化，推不出连续。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-4-i3', sectionId: 'pk-6-4', difficulty: 'intermediate', kind: 'blank', stem: '$z=xy$，则 $dz=y\\,dx+$____$\\,dy$', answer: 'x', accept: [], answerLatex: 'x', analysis: ['$z_x=y,z_y=x$，$dz=y\\,dx+x\\,dy$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-4-i4', sectionId: 'pk-6-4', difficulty: 'intermediate', kind: 'choice', stem: '偏导数连续是函数可微的____条件', options: ['无关', '充要', '必要', '充分'], answer: 'D', analysis: ['偏导连续 $\\Rightarrow$ 可微（充分非必要）。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-4-i5', sectionId: 'pk-6-4', difficulty: 'intermediate', kind: 'choice', stem: '$z=x^3y^2$，则 $\\dfrac{\\partial z}{\\partial y}$ 等于', options: ['$2xy$', '$2x^3y$', '$3x^2y^2$', '$x^3y$'], answer: 'B', answerLatex: '2x^3y', analysis: ['视 $x$ 常数，$\\dfrac{\\partial}{\\partial y}(x^3y^2)=2x^3y$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-4-i6', sectionId: 'pk-6-4', difficulty: 'intermediate', kind: 'choice', stem: '函数可微____偏导数存在', options: ['必', '不', '等价于', '不必'], answer: 'A', analysis: ['可微必偏导存在。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-4-i7', sectionId: 'pk-6-4', difficulty: 'intermediate', kind: 'choice', stem: '混合偏导数连续，则 $f_{xy}$____$f_{yx}$', options: ['相反', '不等于', '等于', '无关'], answer: 'C', analysis: ['克莱罗定理：混合偏导连续时与求导次序无关，$f_{xy}=f_{yx}$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-4-i8', sectionId: 'pk-6-4', difficulty: 'intermediate', kind: 'choice', stem: '$z=x^2+y^2$，则 $dz$ 等于', options: ['$2x\\,dx+2y\\,dy$', '$2y\\,dx+2x\\,dy$', '$x^2\\,dx+y^2\\,dy$', '$2x\\,dx+y^2\\,dy$'], answer: 'A', answerLatex: '2x\\,dx+2y\\,dy', analysis: ['$z_x=2x,z_y=2y$，故 $dz=2x\\,dx+2y\\,dy$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-4-a1', sectionId: 'pk-6-4', difficulty: 'advanced', kind: 'choice', stem: '多元函数「可微」「偏导存在」「连续」中条件最强的是', options: ['偏导存在', '可微', '连续', '三者等价'], answer: 'B', analysis: ['可微 $\\Rightarrow$ 连续且偏导存在；偏导连续 $\\Rightarrow$ 可微。可微最强。'], source: '考研真题改编' },
  { id: 'q-pk-6-4-a2', sectionId: 'pk-6-4', difficulty: 'advanced', kind: 'choice', stem: '二元函数偏导数存在是连续的____条件', options: ['必要', '充分', '充要', '既不充分也不必要'], answer: 'D', analysis: ['偏导存在推不出连续，连续也推不出偏导存在，二者无必然蕴含。'], source: '考研真题改编' },
  { id: 'q-pk-6-4-a3', sectionId: 'pk-6-4', difficulty: 'advanced', kind: 'proof', stem: '证明：二元函数 $f$ 在点 $P_0$ 可微，则 $f$ 在 $P_0$ 连续。', hint: ['可微定义：$\\Delta z=A\\Delta x+B\\Delta y+o(\\rho)$，$\\rho=\\sqrt{\\Delta x^2+\\Delta y^2}$。', '令 $(\\Delta x,\\Delta y)\\to(0,0)$，考察 $\\Delta z$ 的极限。', '右端各项都趋于 $0$，故 $\\Delta z\\to0$，即连续。'], solution: ['设 $f$ 在 $P_0(x_0,y_0)$ 可微，则 $\\Delta z=f(x_0+\\Delta x,y_0+\\Delta y)-f(x_0,y_0)=A\\Delta x+B\\Delta y+o(\\rho)$，其中 $\\rho=\\sqrt{\\Delta x^2+\\Delta y^2}$。', '当 $(\\Delta x,\\Delta y)\\to(0,0)$ 时，$\\rho\\to0$。', '于是 $A\\Delta x\\to0$，$B\\Delta y\\to0$，$o(\\rho)\\to0$。', '故 $\\lim\\limits_{\\rho\\to0}\\Delta z=0$，即 $\\lim\\limits_{(x,y)\\to(x_0,y_0)}f(x,y)=f(x_0,y_0)$。', '所以 $f$ 在 $P_0$ 连续。'], analysis: ['可微把增量分解为线性主部加高阶无穷小，三者都趋于 $0$，故增量趋于 $0$，即连续。'], source: '数学分析经典' },
  { id: 'q-pk-6-4-a4', sectionId: 'pk-6-4', difficulty: 'advanced', kind: 'choice', stem: '$z=\\dfrac{x}{y}$，则 $\\dfrac{\\partial z}{\\partial y}$ 等于', options: ['$\\dfrac{1}{y}$', '$-\\dfrac{x}{y^2}$', '$\\dfrac{x}{y^2}$', '$-\\dfrac{1}{y}$'], answer: 'B', answerLatex: '-\\dfrac{x}{y^2}', analysis: ['$z=x\\cdot y^{-1}$，$z_y=-x\\,y^{-2}=-\\dfrac{x}{y^2}$。'], source: '考研真题改编' },
]

const s65: Exercise[] = [
  { id: 'q-pk-6-5-b1', sectionId: 'pk-6-5', difficulty: 'basic', kind: 'choice', stem: '$z=f(u,v)$，$u=u(x,y),v=v(x,y)$，则 $\\dfrac{\\partial z}{\\partial x}=$', options: ['$f_u+f_v$', '$f_u u_x$', '$f_v v_x$', '$f_u u_x+f_v v_x$'], answer: 'D', analysis: ['链式法则：经 $u,v$ 两条路径，$z_x=f_u u_x+f_v v_x$。'], source: '课程例题改编' },
  { id: 'q-pk-6-5-b2', sectionId: 'pk-6-5', difficulty: 'basic', kind: 'blank', stem: '$z=u^2$，$u=x+y$，则 $\\dfrac{\\partial z}{\\partial x}=$____$u$', answer: '2', answerLatex: '2', analysis: ['$z_x=2u\\cdot u_x=2u\\cdot1=2u$。'], source: '课程例题改编' },
  { id: 'q-pk-6-5-i1', sectionId: 'pk-6-5', difficulty: 'intermediate', kind: 'choice', stem: '一阶全微分形式不变性指', options: ['仅 $u$ 为自变量成立', '$u$ 为中间变量时仍有 $dz=f\'(u)du$', '不成立', '仅线性成立'], answer: 'B', analysis: ['无论 $u$ 是自变量还是中间变量，$dz=f\'(u)du$ 形式不变。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-5-i2', sectionId: 'pk-6-5', difficulty: 'intermediate', kind: 'choice', stem: '$z=f(x+y,xy)$，则 $\\dfrac{\\partial z}{\\partial x}=$', options: ['$f_u\\cdot y$', '$f_u+f_v\\cdot y$', '$f_u$', '$f_v\\cdot y$'], answer: 'B', analysis: ['$u=x+y,v=xy$，$u_x=1,v_x=y$，故 $z_x=f_u+f_v y$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-5-i3', sectionId: 'pk-6-5', difficulty: 'intermediate', kind: 'blank', stem: '$z=e^u$，$u=xy$，则 $\\dfrac{\\partial z}{\\partial x}=$____$e^{xy}$', answer: 'y', accept: [], answerLatex: 'y', analysis: ['$z_x=e^u\\cdot u_x=e^{xy}\\cdot y$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-5-i4', sectionId: 'pk-6-5', difficulty: 'intermediate', kind: 'choice', stem: '多元复合函数链式法则的核心是', options: ['各偏导相加', '直接求导', '各偏导相乘', '各依赖路径偏导乘积之和'], answer: 'D', analysis: ['连线相乘、分线相加。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-5-a1', sectionId: 'pk-6-5', difficulty: 'advanced', kind: 'choice', stem: '$z=f(x,xy)$，$\\dfrac{\\partial z}{\\partial x}$ 含____项', options: ['$0$', '$1$', '$3$', '$2$'], answer: 'D', analysis: ['两个中间变量都依赖 $x$，$z_x=f_1\\cdot1+f_2\\cdot y$，两项。'], source: '考研真题改编' },
  { id: 'q-pk-6-5-a2', sectionId: 'pk-6-5', difficulty: 'advanced', kind: 'blank', stem: '$z=u^2+v^2$，$u=x,v=y$，则 $\\dfrac{\\partial z}{\\partial x}=$____$x$', answer: '2', answerLatex: '2', analysis: ['$z_x=2u\\cdot u_x+2v\\cdot v_x=2x\\cdot1+2y\\cdot0=2x$。'], source: '考研真题改编' },
]

const s66: Exercise[] = [
  { id: 'q-pk-6-6-b1', sectionId: 'pk-6-6', difficulty: 'basic', kind: 'choice', stem: '梯度 $\\mathrm{grad}\\,f=$', options: ['$f_x+f_y$', '$|f|$', '$(f_y,f_x)$', '$(f_x,f_y)$'], answer: 'D', analysis: ['梯度由各偏导数组成 $(f_x,f_y)$。'], source: '课程例题改编' },
  { id: 'q-pk-6-6-b2', sectionId: 'pk-6-6', difficulty: 'basic', kind: 'blank', stem: '$f=x^2+y^2$，$\\mathrm{grad}\\,f$ 在 $(1,0)$ 处为 $(2,$____$)$', answer: '0', answerLatex: '0', analysis: ['$\\mathrm{grad}\\,f=(2x,2y)$，$(1,0)$ 处 $(2,0)$。'], source: '课程例题改编' },
  { id: 'q-pk-6-6-i1', sectionId: 'pk-6-6', difficulty: 'intermediate', kind: 'choice', stem: '设函数在该点可微且梯度非零，则方向导数取得最大值的方向是', options: ['任意方向', '负梯度方向', '梯度方向', '切线方向'], answer: 'C', analysis: ['$\\dfrac{\\partial f}{\\partial l}=|\\nabla f|\\cos\\theta$，梯度方向（$\\theta=0$）最大。', '若梯度为零，则每个单位方向的方向导数都为 $0$，不存在唯一的最大值方向，「梯度方向」无定义。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-6-i2', sectionId: 'pk-6-6', difficulty: 'intermediate', kind: 'choice', stem: '梯度方向是函数值____最快的方向', options: ['增加', '不变', '振荡', '减少'], answer: 'A', analysis: ['梯度指向增长最快方向。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-6-i3', sectionId: 'pk-6-6', difficulty: 'intermediate', kind: 'blank', stem: '$f=x+y$，$\\mathrm{grad}\\,f=(1,$____$)$', answer: '1', answerLatex: '1', analysis: ['$f_x=1,f_y=1$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-6-i4', sectionId: 'pk-6-6', difficulty: 'intermediate', kind: 'choice', stem: '沿梯度方向的方向导数等于', options: ['$0$', '$1$', '$|\\mathrm{grad}\\,f|$', '$-|\\mathrm{grad}\\,f|$'], answer: 'C', analysis: ['沿梯度方向 $\\cos\\theta=1$，方向导数 $=|\\nabla f|$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-6-a1', sectionId: 'pk-6-6', difficulty: 'advanced', kind: 'choice', stem: '沿单位方向 $e_l$ 的方向导数 $\\dfrac{\\partial f}{\\partial l}=$', options: ['$0$', '$\\mathrm{grad}\\,f\\times e_l$', '$|\\mathrm{grad}\\,f|$', '$\\mathrm{grad}\\,f\\cdot e_l$'], answer: 'D', analysis: ['方向导数 $=\\nabla f\\cdot e_l$。'], source: '考研真题改编' },
  { id: 'q-pk-6-6-a2', sectionId: 'pk-6-6', difficulty: 'advanced', kind: 'blank', stem: '$f=x^2+y^2$ 在 $(3,4)$ 处梯度的模为____', answer: '10', answerLatex: '10', analysis: ['$\\mathrm{grad}\\,f=(6,8)$，模 $\\sqrt{36+64}=10$。'], source: '考研真题改编' },
]

const s67: Exercise[] = [
  { id: 'q-pk-6-7-b1', sectionId: 'pk-6-7', difficulty: 'basic', kind: 'choice', stem: '多元微分中值定理通过____化为一元情形', options: ['连接两点的线段（参数化）', '任意曲线', '任意路径', '圆'], answer: 'A', analysis: ['令 $\\varphi(t)=f(A+t(B-A))$，把多元问题化为 $[0,1]$ 上一元函数再用中值定理。'], source: '课程例题改编' },
  { id: 'q-pk-6-7-b2', sectionId: 'pk-6-7', difficulty: 'basic', kind: 'choice', stem: '二元泰勒公式用____逼近函数', options: ['指数函数', '三角函数', '对数函数', '多项式'], answer: 'D', analysis: ['泰勒公式以多元多项式局部逼近函数。'], source: '课程例题改编' },
  { id: 'q-pk-6-7-i1', sectionId: 'pk-6-7', difficulty: 'intermediate', kind: 'choice', stem: '多元微分中值定理：$f(B)-f(A)=$', options: ['$\\nabla f(\\xi)$', '$0$', '$\\nabla f(\\xi)\\cdot(B-A)$', '$|B-A|$'], answer: 'C', analysis: ['$\\xi$ 在线段 $AB$ 上，$f(B)-f(A)=\\nabla f(\\xi)\\cdot(B-A)$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-7-i2', sectionId: 'pk-6-7', difficulty: 'intermediate', kind: 'choice', stem: '二元泰勒公式的一阶项含有', options: ['函数值', '二阶偏导数', '积分', '一阶偏导数'], answer: 'D', analysis: ['一阶项 $f_x\\Delta x+f_y\\Delta y$，含一阶偏导。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-7-i3', sectionId: 'pk-6-7', difficulty: 'intermediate', kind: 'choice', stem: '多元泰勒公式的佩亚诺型余项是', options: ['$0$', '$o(\\rho^n)$（$\\rho=\\sqrt{\\Delta x^2+\\Delta y^2}$）', '常数', '具体表达式'], answer: 'B', analysis: ['佩亚诺余项为 $o(\\rho^n)$，$\\rho$ 为增量向量的模。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-7-i4', sectionId: 'pk-6-7', difficulty: 'intermediate', kind: 'blank', stem: '$f=x^2+y^2$ 在 $(0,0)$ 处的梯度为 $(0,$____$)$', answer: '0', answerLatex: '0', analysis: ['$\\nabla f=(2x,2y)$，$(0,0)$ 处 $(0,0)$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-7-a1', sectionId: 'pk-6-7', difficulty: 'advanced', kind: 'choice', stem: '二元泰勒公式的二阶项含____个二阶偏导数', options: ['$3$', '$2$', '$1$', '$4$'], answer: 'A', analysis: ['二阶项含 $f_{xx},f_{xy},f_{yy}$ 三个二阶偏导（$f_{xy}=f_{yx}$）。'], source: '考研真题改编' },
  { id: 'q-pk-6-7-a2', sectionId: 'pk-6-7', difficulty: 'advanced', kind: 'choice', stem: '$f=x^2+y^2$ 的麦克劳林展开到 $2$ 次为', options: ['$x^2+y^2$', '$2x+2y$', '$0$', '$x^2+y^2+xy$'], answer: 'A', answerLatex: 'x^2+y^2', analysis: ['$f$ 本身是二次多项式，展开到 $2$ 次即自身 $x^2+y^2$（余项为 $0$）。'], source: '考研真题改编' },
]

const s68: Exercise[] = [
  { id: 'q-pk-6-8-b1', sectionId: 'pk-6-8', difficulty: 'basic', kind: 'choice', stem: '$F(x,y)=0$ 能确定隐函数 $y=y(x)$ 需', options: ['$F_x=0$', '$F_y\\ne0$', '$F_y=0$', '$F=0$'], answer: 'B', analysis: ['隐函数存在定理要求 $F_y\\ne0$（且 $F$ 连续可微、$F(x_0,y_0)=0$）。'], source: '课程例题改编' },
  { id: 'q-pk-6-8-b2', sectionId: 'pk-6-8', difficulty: 'basic', kind: 'blank', stem: '$x^2+y^2=1$，则 $\\dfrac{dy}{dx}=-\\dfrac{x}{y}$，分母为____', answer: 'y', accept: [], answerLatex: 'y', analysis: ['隐函数求导 $2x+2y\\,y\'=0$，$y\'=-\\dfrac{x}{y}$，分母 $y$。'], source: '课程例题改编' },
  { id: 'q-pk-6-8-i1', sectionId: 'pk-6-8', difficulty: 'intermediate', kind: 'choice', stem: '$F(x,y,z)=0$ 确定 $z=z(x,y)$，则 $\\dfrac{\\partial z}{\\partial x}=$', options: ['$-\\dfrac{F_z}{F_x}$', '$-\\dfrac{F_x}{F_z}$', '$\\dfrac{F_z}{F_x}$', '$\\dfrac{F_x}{F_z}$'], answer: 'B', analysis: ['三元隐函数公式 $z_x=-\\dfrac{F_x}{F_z}$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-8-i2', sectionId: 'pk-6-8', difficulty: 'intermediate', kind: 'choice', stem: '隐函数存在定理保证隐函数', options: ['仅连续', '全局存在', '局部存在且可微', '不存在'], answer: 'C', analysis: ['定理保证在该点某邻域内唯一存在连续可微隐函数（局部性）。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-8-i3', sectionId: 'pk-6-8', difficulty: 'intermediate', kind: 'blank', stem: '$x+y+z=0$，则 $\\dfrac{\\partial z}{\\partial x}=$____', answer: '-1', answerLatex: '-1', analysis: ['$z=-x-y$，$z_x=-1$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-8-i4', sectionId: 'pk-6-8', difficulty: 'intermediate', kind: 'choice', stem: '逆函数存在定理要求雅可比行列式', options: ['非零', '为零', '为 $1$', '任意'], answer: 'A', analysis: ['逆映射定理要求映射在该点雅可比行列式不为零（局部可逆）。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-8-a1', sectionId: 'pk-6-8', difficulty: 'advanced', kind: 'choice', stem: '隐函数存在定理的条件是____的', options: ['无关', '充分', '必要', '充要'], answer: 'B', analysis: ['定理条件是隐函数存在的充分条件（非必要，条件不满足时隐函数仍可能存在）。'], source: '考研真题改编' },
  { id: 'q-pk-6-8-a2', sectionId: 'pk-6-8', difficulty: 'advanced', kind: 'proof', stem: '叙述二元情形的隐函数存在定理。', hint: ['设 $F(x,y)$ 在点 $(x_0,y_0)$ 某邻域内连续可微。', '条件 $F(x_0,y_0)=0$ 且 $F_y(x_0,y_0)\\ne0$。', '结论：局部唯一存在连续可微隐函数 $y=y(x)$，并给出导数公式。'], solution: ['隐函数存在定理：设 $F(x,y)$ 在点 $(x_0,y_0)$ 的某邻域内具有连续偏导数。', '若 $F(x_0,y_0)=0$ 且 $F_y(x_0,y_0)\\ne0$。', '则在 $(x_0,y_0)$ 某邻域内，方程 $F(x,y)=0$ 唯一确定一个连续可微函数 $y=y(x)$，满足 $y_0=y(x_0)$ 且 $F(x,y(x))\\equiv0$。', '其导数为 $\\dfrac{dy}{dx}=-\\dfrac{F_x}{F_y}$。', '（证明思路：由 $F_y\\ne0$ 及连续性，$F$ 关于 $y$ 局部严格单调，用介值定理确定唯一 $y$，再由可微性得导数公式。）'], analysis: ['隐函数定理的核心条件是 $F_y\\ne0$（保证关于 $y$ 局部单调可解），结论是局部存在唯一可微隐函数及求导公式。'], source: '数学分析经典' },
]

const s69: Exercise[] = [
  { id: 'q-pk-6-9-b1', sectionId: 'pk-6-9', difficulty: 'basic', kind: 'choice', stem: '可微多元函数取极值的必要条件是', options: ['函数值为 $0$', '偏导数为正', '各一阶偏导数为 $0$', '梯度最大'], answer: 'C', analysis: ['极值点处各偏导为零（费马定理推广）。'], source: '课程例题改编' },
  { id: 'q-pk-6-9-b2', sectionId: 'pk-6-9', difficulty: 'basic', kind: 'blank', stem: '$f=x^2+y^2$ 的极小值点为 $(0,$____$)$', answer: '0', answerLatex: '0', analysis: ['$f_x=2x=0,f_y=2y=0$ 得 $(0,0)$。'], source: '课程例题改编' },
  { id: 'q-pk-6-9-i1', sectionId: 'pk-6-9', difficulty: 'intermediate', kind: 'choice', stem: '驻点是____的点', options: ['梯度最大', '函数值为 $0$', '各一阶偏导数为 $0$', '二阶偏导数为 $0$'], answer: 'C', analysis: ['驻点满足 $f_x=f_y=0$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-9-i2', sectionId: 'pk-6-9', difficulty: 'intermediate', kind: 'choice', stem: '记 $A=f_{xx},B=f_{xy},C=f_{yy}$，$AC-B^2>0$ 且 $A>0$，则驻点为', options: ['不定', '极大值点', '非极值点', '极小值点'], answer: 'D', analysis: ['$AC-B^2>0$ 为极值，$A>0$ 极小。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-9-i3', sectionId: 'pk-6-9', difficulty: 'intermediate', kind: 'blank', stem: '$f=x^2+y^2$ 的极小值为____', answer: '0', answerLatex: '0', analysis: ['在 $(0,0)$ 处 $f=0$ 为极小值。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-9-i4', sectionId: 'pk-6-9', difficulty: 'intermediate', kind: 'choice', stem: '求条件极值常用____法', options: ['换元', '牛顿', '拉格朗日乘数', '二分'], answer: 'C', analysis: ['构造 $L=f+\\lambda\\varphi$，令各偏导为零。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-6-9-a1', sectionId: 'pk-6-9', difficulty: 'advanced', kind: 'choice', stem: '若 $AC-B^2<0$，则驻点为', options: ['极大值', '不定', '鞍点（非极值）', '极小值'], answer: 'C', analysis: ['Hessian 不定，驻点为鞍点。'], source: '考研真题改编' },
  { id: 'q-pk-6-9-a2', sectionId: 'pk-6-9', difficulty: 'advanced', kind: 'blank', stem: '$f=x^2+y^2$ 在约束 $x+y=2$ 下的极小值为____', answer: '2', answerLatex: '2', analysis: ['拉格朗日乘数法得 $x=y=1$，$f=2$。'], source: '考研真题改编' },
]

export const ch6: Exercise[] = [...s61, ...s62, ...s63, ...s64, ...s65, ...s66, ...s67, ...s68, ...s69]