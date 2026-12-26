import type { Exercise } from '../types'

const s111: Exercise[] = [
  { id: 'q-tj-11-1-b1', sectionId: 'tj-11-1', difficulty: 'basic', kind: 'choice', stem: '对弧长的曲线积分 $\\int_L f\\,ds$ 中，$ds$ 是', options: ['面积元素', '坐标增量', '体积元素', '弧长元素'], answer: 'D', analysis: ['第一类曲线积分中 $ds$ 为弧长元素（恒正），与积分路径方向无关。'], source: '课程例题改编' },
  { id: 'q-tj-11-1-b2', sectionId: 'tj-11-1', difficulty: 'basic', kind: 'blank', stem: '$\\int_L 1\\,ds$ 等于曲线 $L$ 的____（填写几何量名称）', answer: '弧长', accept: ['长度'], analysis: ['被积函数为 $1$ 时，对弧长曲线积分即曲线弧长。'], source: '课程例题改编' },
  { id: 'q-tj-11-1-i1', sectionId: 'tj-11-1', difficulty: 'intermediate', kind: 'choice', stem: '对弧长的曲线积分与积分路径的方向', options: ['有关', '不确定', '反向时变号', '无关'], answer: 'D', analysis: ['第一类曲线积分 $ds>0$，与方向无关；对坐标的曲线积分才与方向有关。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-1-i2', sectionId: 'tj-11-1', difficulty: 'intermediate', kind: 'choice', stem: '曲线 $x=x(t),y=y(t)$，则弧长元素 $ds=$', options: ['$dy$', '$dx$', '$dt$', '$\\sqrt{x\'^2+y\'^2}\\,dt$'], answer: 'D', analysis: ['$ds=\\sqrt{(dx)^2+(dy)^2}=\\sqrt{x\'^2+y\'^2}\\,dt$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-1-i3', sectionId: 'tj-11-1', difficulty: 'intermediate', kind: 'blank', stem: '$L$ 为长度为 $2$ 的线段，则 $\\int_L 3\\,ds=$____', answer: '6', answerLatex: '6', analysis: ['$\\int_L3\\,ds=3\\int_L ds=3\\times2=6$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-1-i4', sectionId: 'tj-11-1', difficulty: 'intermediate', kind: 'choice', stem: '对弧长的曲线积分通常化为____计算', options: ['定积分', '二重积分', '三重积分', '级数'], answer: 'A', analysis: ['参数化后 $ds=\\sqrt{x\'^2+y\'^2}\\,dt$，化为对参数 $t$ 的定积分。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-1-a1', sectionId: 'tj-11-1', difficulty: 'advanced', kind: 'choice', stem: '第一类曲线积分 $\\int_L f\\,ds$（$f\\ge0$）的几何意义是', options: ['曲线长度', '以 $L$ 为准线、$f$ 为高的柱面面积', '质量', '体积'], answer: 'B', analysis: ['$f\\ge0$ 时表示以 $L$ 为准线、母线高为 $f$ 的柱面（侧面）面积。'], source: '考研真题改编' },
  { id: 'q-tj-11-1-a2', sectionId: 'tj-11-1', difficulty: 'advanced', kind: 'choice', stem: '$L$ 为 $x$ 轴上 $[0,1]$ 线段，则 $\\int_L x\\,ds$ 等于', options: ['$\\dfrac{1}{2}$', '$\\dfrac{1}{3}$', '$2$', '$1$'], answer: 'A', answerLatex: '\\dfrac{1}{2}', analysis: ['$L$ 上 $y=0,ds=dx$，$\\int_L x\\,ds=\\int_0^1 x\\,dx=\\dfrac{1}{2}$。'], source: '考研真题改编' },
]

const s112: Exercise[] = [
  { id: 'q-tj-11-2-b1', sectionId: 'tj-11-2', difficulty: 'basic', kind: 'choice', stem: '对坐标的曲线积分 $\\int_L P\\,dx+Q\\,dy$ 与积分路径方向', options: ['有关', '恒为正', '无关', '恒为 $0$'], answer: 'A', analysis: ['第二类曲线积分中 $dx,dy$ 带方向，反向时积分变号，故与方向有关。'], source: '课程例题改编' },
  { id: 'q-tj-11-2-b2', sectionId: 'tj-11-2', difficulty: 'basic', kind: 'blank', stem: '对坐标的曲线积分沿反向路径，积分值变____（一个汉字）', answer: '号', accept: ['相反数', '负号'], analysis: ['$\\int_{L^-}P\\,dx+Q\\,dy=-\\int_L P\\,dx+Q\\,dy$，反向变号。'], source: '课程例题改编' },
  { id: 'q-tj-11-2-i1', sectionId: 'tj-11-2', difficulty: 'intermediate', kind: 'choice', stem: '$\\int_L P\\,dx+Q\\,dy$，若 $L$ 取反向，则积分', options: ['加倍', '减半', '不变', '变号'], answer: 'D', analysis: ['第二类曲线积分反向变号。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-2-i2', sectionId: 'tj-11-2', difficulty: 'intermediate', kind: 'choice', stem: '对坐标的曲线积分 $\\int_L \\vec{F}\\cdot d\\vec{r}$ 的物理意义是', options: ['质量', '面积', '变力沿曲线做的功', '体积'], answer: 'C', analysis: ['$\\int_L P\\,dx+Q\\,dy$ 表示变力 $\\vec{F}=(P,Q)$ 沿 $L$ 所做的功。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-2-i3', sectionId: 'tj-11-2', difficulty: 'intermediate', kind: 'blank', stem: '$L$ 从 $(0,0)$ 到 $(1,0)$ 沿 $x$ 轴，则 $\\int_L 1\\,dx=$____', answer: '1', answerLatex: '1', analysis: ['$L$ 上 $y=0$，$\\int_L dx=\\int_0^1 dx=1$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-2-i4', sectionId: 'tj-11-2', difficulty: 'intermediate', kind: 'blank', stem: '两类曲线积分的联系：$\\int_L P\\,dx+Q\\,dy=\\int_L(P\\cos\\alpha+Q\\cos\\beta)$____', answer: 'ds', accept: [], answerLatex: 'ds', analysis: ['$dx=\\cos\\alpha\\,ds,dy=\\cos\\beta\\,ds$（$\\alpha,\\beta$ 为切向方向角），故右端为 $ds$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-2-a1', sectionId: 'tj-11-2', difficulty: 'advanced', kind: 'choice', stem: '把对坐标的曲线积分化为定积分，需要', options: ['先求导', '换元', '直接积分', '参数化并按方向代入上下限'], answer: 'D', analysis: ['代入 $x=x(t),y=y(t)$，$dx=x\'dt,dy=y\'dt$，按路径方向确定 $t$ 的上下限。'], source: '考研真题改编' },
  { id: 'q-tj-11-2-a2', sectionId: 'tj-11-2', difficulty: 'advanced', kind: 'choice', stem: '$L$ 从 $(0,0)$ 到 $(1,1)$ 沿 $y=x$，则 $\\int_L x\\,dy$ 等于', options: ['$0$', '$\\dfrac{1}{2}$', '$\\dfrac{1}{3}$', '$1$'], answer: 'B', answerLatex: '\\dfrac{1}{2}', analysis: ['$y=x$ 故 $dy=dx$，$\\int_L x\\,dy=\\int_0^1 x\\,dx=\\dfrac{1}{2}$。'], source: '考研真题改编' },
]

const s113: Exercise[] = [
  { id: 'q-tj-11-3-b1', sectionId: 'tj-11-3', difficulty: 'basic', kind: 'choice', stem: '格林公式把平面闭曲线上的曲线积分与____联系起来', options: ['定积分', '二重积分', '级数', '三重积分'], answer: 'B', analysis: ['格林公式 $\\oint_L P\\,dx+Q\\,dy=\\iint_D(Q_x-P_y)\\,dxdy$，联系曲线积分与二重积分。'], source: '课程例题改编' },
  { id: 'q-tj-11-3-b2', sectionId: 'tj-11-3', difficulty: 'basic', kind: 'choice', stem: '格林公式 $\\oint_L P\\,dx+Q\\,dy=\\iint\\limits_D(Q_x-P_y)$，其中面积元素为', options: ['$dy$', '$ds$', '$dxdy$', '$dx$'], answer: 'C', answerLatex: 'dxdy', analysis: ['右端为区域 $D$ 上的二重积分，面积元素 $dxdy$。'], source: '课程例题改编' },
  { id: 'q-tj-11-3-i1', sectionId: 'tj-11-3', difficulty: 'intermediate', kind: 'choice', stem: '格林公式要求 $L$ 为', options: ['分段光滑的正向闭曲线', '开曲线', '直线', '任意曲线'], answer: 'A', analysis: ['$L$ 须为围成区域 $D$ 的分段光滑闭曲线，取正向。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-3-i2', sectionId: 'tj-11-3', difficulty: 'intermediate', kind: 'choice', stem: '格林公式中边界曲线的「正向」指', options: ['沿 $x$ 轴', '任意方向', '顺时针', '逆时针（区域在行进方向左侧）'], answer: 'D', analysis: ['正向规定：沿边界行进时区域 $D$ 始终在左侧，对单连通区域即逆时针。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-3-i3', sectionId: 'tj-11-3', difficulty: 'intermediate', kind: 'choice', stem: '单连通域内曲线积分与路径无关的充要条件是', options: ['$Q_x=P_y$', '$Q_x=-P_y$', '$P=Q$', '$P=0$'], answer: 'A', analysis: ['当 $\\dfrac{\\partial Q}{\\partial x}=\\dfrac{\\partial P}{\\partial y}$ 时积分与路径无关（存在原函数）。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-3-i4', sectionId: 'tj-11-3', difficulty: 'intermediate', kind: 'blank', stem: '$P=-y,Q=x$，则 $Q_x-P_y=$____', answer: '2', answerLatex: '2', analysis: ['$Q_x=1,P_y=-1$，故 $Q_x-P_y=1-(-1)=2$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-3-a1', sectionId: 'tj-11-3', difficulty: 'advanced', kind: 'choice', stem: '用曲线积分表示区域面积 $A=$', options: ['$\\oint_L y\\,dy$', '$\\dfrac{1}{2}\\oint_L x\\,dy-y\\,dx$', '$\\oint_L x\\,dx$', '$0$'], answer: 'B', analysis: ['取 $P=-y,Q=x$，$Q_x-P_y=2$，由格林公式 $\\oint x\\,dy-y\\,dx=2A$，故 $A=\\dfrac{1}{2}\\oint x\\,dy-y\\,dx$。'], source: '考研真题改编' },
  { id: 'q-tj-11-3-a2', sectionId: 'tj-11-3', difficulty: 'advanced', kind: 'blank', stem: '$L$ 为单位圆正向，则 $\\oint_L -y\\,dx+x\\,dy=$____$\\pi$', answer: '2', answerLatex: '2', analysis: ['格林公式：$\\iint_D2\\,d\\sigma=2\\cdot\\pi=2\\pi$，系数 $2$。'], source: '考研真题改编' },
]

const s114: Exercise[] = [
  { id: 'q-tj-11-4-b1', sectionId: 'tj-11-4', difficulty: 'basic', kind: 'choice', stem: '对面积的曲面积分 $\\iint\\limits_\\Sigma f\\,dS$ 与曲面的侧', options: ['有关', '不确定', '无关', '变号'], answer: 'C', analysis: ['第一类曲面积分 $dS>0$，与曲面取哪一侧无关。'], source: '课程例题改编' },
  { id: 'q-tj-11-4-b2', sectionId: 'tj-11-4', difficulty: 'basic', kind: 'blank', stem: '$\\iint\\limits_\\Sigma 1\\,dS$ 等于曲面 $\\Sigma$ 的____（填写几何量名称）', answer: '面积', accept: [], analysis: ['被积函数为 $1$ 时，对面积曲面积分即曲面面积。'], source: '课程例题改编' },
  { id: 'q-tj-11-4-i1', sectionId: 'tj-11-4', difficulty: 'intermediate', kind: 'choice', stem: '曲面 $z=z(x,y)$，则面积元素 $dS=$', options: ['$\\sqrt{1+z_x^2+z_y^2}\\,dx\\,dy$', '$dr$', '$dz$', '$dx\\,dy$'], answer: 'A', analysis: ['$dS=\\sqrt{1+z_x^2+z_y^2}\\,dx\\,dy$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-4-i2', sectionId: 'tj-11-4', difficulty: 'intermediate', kind: 'choice', stem: '第一类曲面积分通常化为____计算', options: ['定积分', '二重积分', '级数', '三重积分'], answer: 'B', analysis: ['把曲面投影到坐标面，$dS$ 换成投影面积元素，化为二重积分。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-4-i3', sectionId: 'tj-11-4', difficulty: 'intermediate', kind: 'blank', stem: '曲面 $\\Sigma$ 面积为 $3$，则 $\\iint\\limits_\\Sigma 2\\,dS=$____', answer: '6', answerLatex: '6', analysis: ['$\\iint_\\Sigma2\\,dS=2\\times3=6$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-4-i4', sectionId: 'tj-11-4', difficulty: 'intermediate', kind: 'choice', stem: '若 $f$ 为面密度，则 $\\iint\\limits_\\Sigma f\\,dS$ 表示', options: ['体积', '长度', '通量', '曲面构件的质量'], answer: 'D', analysis: ['面密度对面积的积分即曲面构件质量。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-4-a1', sectionId: 'tj-11-4', difficulty: 'advanced', kind: 'choice', stem: '第一类曲面积分 $\\iint\\limits_\\Sigma f\\,dS$（$f$ 为面密度）表示', options: ['通量', '曲面构件质量', '环量', '体积'], answer: 'B', analysis: ['第一类曲面积分对应质量；通量是第二类曲面积分的物理意义。'], source: '考研真题改编' },
  { id: 'q-tj-11-4-a2', sectionId: 'tj-11-4', difficulty: 'advanced', kind: 'blank', stem: '$\\Sigma$ 为 $z=0$ 上的单位圆盘，则 $\\iint\\limits_\\Sigma 1\\,dS=$____$\\pi$', answer: '1', answerLatex: '1', analysis: ['平面 $z=0$ 上 $z_x=z_y=0$，$dS=dx\\,dy$，积分即单位圆面积 $\\pi$，系数 $1$。'], source: '考研真题改编' },
]

const s115: Exercise[] = [
  { id: 'q-tj-11-5-b1', sectionId: 'tj-11-5', difficulty: 'basic', kind: 'choice', stem: '对坐标的曲面积分 $\\iint\\limits_\\Sigma P\\,dydz+Q\\,dzdx+R\\,dxdy$ 与曲面的侧', options: ['有关', '恒为正', '无关', '恒为 $0$'], answer: 'A', analysis: ['第二类曲面积分中投影带正负号（由侧决定），换侧变号，故与侧有关。'], source: '课程例题改编' },
  { id: 'q-tj-11-5-b2', sectionId: 'tj-11-5', difficulty: 'basic', kind: 'blank', stem: '对坐标的曲面积分，曲面取相反侧时积分值变____（一个汉字）', answer: '号', accept: ['相反数', '负号'], analysis: ['换侧使投影方向余弦变号，积分变号。'], source: '课程例题改编' },
  { id: 'q-tj-11-5-i1', sectionId: 'tj-11-5', difficulty: 'intermediate', kind: 'choice', stem: '对坐标的曲面积分 $\\iint\\limits_\\Sigma \\vec{F}\\cdot d\\vec{S}$ 的物理意义是', options: ['体积', '面积', '通量（流量）', '质量'], answer: 'C', analysis: ['表示向量场 $\\vec{F}$ 穿过曲面 $\\Sigma$ 指定侧的通量。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-5-i2', sectionId: 'tj-11-5', difficulty: 'intermediate', kind: 'choice', stem: '$\\iint\\limits_\\Sigma R\\,dxdy$，若 $\\Sigma$ 取上侧，则投影到 $xoy$ 面取', options: ['不定', '$0$', '负号', '正号'], answer: 'D', analysis: ['上侧法向量与 $z$ 轴夹角为锐角（$\\cos\\gamma>0$），投影取正。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-5-i3', sectionId: 'tj-11-5', difficulty: 'intermediate', kind: 'blank', stem: '$\\Sigma$ 为 $z=0$ 上单位圆盘取下侧，则 $\\iint\\limits_\\Sigma 1\\,dxdy=$____$\\pi$', answer: '-1', answerLatex: '-1', analysis: ['下侧投影取负，$\\iint_\\Sigma dxdy=-\\iint_D dxdy=-\\pi$，系数 $-1$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-5-i4', sectionId: 'tj-11-5', difficulty: 'intermediate', kind: 'choice', stem: '两类曲面积分的联系中含有', options: ['法向量的方向余弦', '散度', '切向量', '梯度'], answer: 'A', analysis: ['$\\iint P\\,dydz+Q\\,dzdx+R\\,dxdy=\\iint(P\\cos\\alpha+Q\\cos\\beta+R\\cos\\gamma)\\,dS$，含法向方向余弦。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-5-a1', sectionId: 'tj-11-5', difficulty: 'advanced', kind: 'choice', stem: '把对坐标的曲面积分化为二重积分，关键要确定', options: ['曲面面积', '体积', '曲面的侧（投影的正负）', '弧长'], answer: 'C', analysis: ['须按曲面所取侧确定投影正负，再化为投影区域上的二重积分。'], source: '考研真题改编' },
  { id: 'q-tj-11-5-a2', sectionId: 'tj-11-5', difficulty: 'advanced', kind: 'blank', stem: '$\\Sigma$ 为 $z=1$ 上单位圆盘取上侧，则 $\\iint\\limits_\\Sigma 1\\,dxdy=$____$\\pi$', answer: '1', answerLatex: '1', analysis: ['上侧投影取正，$\\iint_\\Sigma dxdy=\\iint_D dxdy=\\pi$，系数 $1$。'], source: '考研真题改编' },
]

const s116: Exercise[] = [
  { id: 'q-tj-11-6-b1', sectionId: 'tj-11-6', difficulty: 'basic', kind: 'choice', stem: '高斯公式把闭曲面上的曲面积分与____联系起来', options: ['定积分', '级数', '二重积分', '三重积分'], answer: 'D', analysis: ['高斯公式 $\\oiint_\\Sigma P\\,dydz+Q\\,dzdx+R\\,dxdy=\\iiint_\\Omega(P_x+Q_y+R_z)\\,dv$。'], source: '课程例题改编' },
  { id: 'q-tj-11-6-b2', sectionId: 'tj-11-6', difficulty: 'basic', kind: 'blank', stem: '高斯公式右端为 $\\iiint\\limits_\\Omega(P_x+Q_y+R_z)$____', answer: 'dv', accept: ['dxdydz'], answerLatex: 'dv', analysis: ['右端是散度在立体 $\\Omega$ 上的三重积分，体积元素 $dv$。'], source: '课程例题改编' },
  { id: 'q-tj-11-6-i1', sectionId: 'tj-11-6', difficulty: 'intermediate', kind: 'choice', stem: '高斯公式要求积分曲面为', options: ['平面', '分片光滑闭曲面的外侧', '开曲面', '任意曲面'], answer: 'B', analysis: ['$\\Sigma$ 须为围成 $\\Omega$ 的闭曲面，取外侧。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-6-i2', sectionId: 'tj-11-6', difficulty: 'intermediate', kind: 'choice', stem: '斯托克斯公式把空间闭曲线上的曲线积分与____联系起来', options: ['曲面积分', '级数', '定积分', '三重积分'], answer: 'A', analysis: ['斯托克斯公式联系沿闭曲线的环量与以该曲线为边界的曲面上的旋度通量（曲面积分）。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-6-i3', sectionId: 'tj-11-6', difficulty: 'intermediate', kind: 'choice', stem: '向量场 $\\vec{F}=(P,Q,R)$ 的散度 $\\mathrm{div}\\,\\vec{F}=$', options: ['梯度', '$P_x+Q_y+R_z$', '$P+Q+R$', '旋度'], answer: 'B', analysis: ['散度 $\\mathrm{div}\\,\\vec{F}=\\dfrac{\\partial P}{\\partial x}+\\dfrac{\\partial Q}{\\partial y}+\\dfrac{\\partial R}{\\partial z}$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-6-i4', sectionId: 'tj-11-6', difficulty: 'intermediate', kind: 'blank', stem: '$\\vec{F}=(x,y,z)$，则 $\\mathrm{div}\\,\\vec{F}=$____', answer: '3', answerLatex: '3', analysis: ['$\\mathrm{div}\\,\\vec{F}=1+1+1=3$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-6-a1', sectionId: 'tj-11-6', difficulty: 'advanced', kind: 'choice', stem: '高斯公式中闭曲面应取', options: ['上侧', '任意侧', '内侧', '外侧'], answer: 'D', analysis: ['高斯公式规定闭曲面取外侧（法向量朝外）。'], source: '考研真题改编' },
  { id: 'q-tj-11-6-a2', sectionId: 'tj-11-6', difficulty: 'advanced', kind: 'blank', stem: '$\\vec{F}=(x,y,z)$，$\\Sigma$ 为单位球面外侧，则 $\\oiint\\limits_\\Sigma \\vec{F}\\cdot d\\vec{S}=$____$\\pi$', answer: '4', answerLatex: '4', analysis: ['高斯公式：$\\iiint_\\Omega3\\,dv=3V=3\\cdot\\dfrac{4}{3}\\pi=4\\pi$，系数 $4$。'], source: '考研真题改编' },
]

const s117: Exercise[] = [
  { id: 'q-tj-11-7-b1', sectionId: 'tj-11-7', difficulty: 'basic', kind: 'choice', stem: '数量场的梯度是一个', options: ['$0$', '向量场', '数量场', '常数'], answer: 'B', analysis: ['数量场 $u$ 的梯度 $\\nabla u=(u_x,u_y,u_z)$ 是向量场。'], source: '课程例题改编' },
  { id: 'q-tj-11-7-b2', sectionId: 'tj-11-7', difficulty: 'basic', kind: 'blank', stem: '向量场 $\\vec{F}=(x,y,z)$ 的散度为____', answer: '3', answerLatex: '3', analysis: ['$\\mathrm{div}\\,\\vec{F}=\\partial_x x+\\partial_y y+\\partial_z z=3$。'], source: '课程例题改编' },
  { id: 'q-tj-11-7-i1', sectionId: 'tj-11-7', difficulty: 'intermediate', kind: 'choice', stem: '旋度 $\\mathrm{rot}\\,\\vec{F}$ 描述向量场的', options: ['梯度', '旋转程度', '发散程度', '通量'], answer: 'B', analysis: ['旋度刻画场的局部旋转（环量面密度）；散度刻画发散（源汇）。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-7-i2', sectionId: 'tj-11-7', difficulty: 'intermediate', kind: 'choice', stem: '散度描述向量场的____程度', options: ['缩放', '平移', '旋转', '发散（源汇）'], answer: 'D', analysis: ['散度为正表示该点为「源」（发散），为负表示「汇」。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-7-i3', sectionId: 'tj-11-7', difficulty: 'intermediate', kind: 'choice', stem: '无旋场满足', options: ['$\\mathrm{rot}\\,\\vec{F}=0$', '$\\mathrm{div}\\,\\vec{F}=0$', '$\\mathrm{grad}\\,\\vec{F}=0$', '$\\vec{F}=0$'], answer: 'A', analysis: ['无旋即旋度为零；无源（管形场）才是散度为零。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-7-i4', sectionId: 'tj-11-7', difficulty: 'intermediate', kind: 'blank', stem: '$\\vec{F}=(y,x,0)$，则 $\\mathrm{div}\\,\\vec{F}=$____', answer: '0', answerLatex: '0', analysis: ['$\\mathrm{div}\\,\\vec{F}=\\partial_x y+\\partial_y x+\\partial_z0=0+0+0=0$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-11-7-a1', sectionId: 'tj-11-7', difficulty: 'advanced', kind: 'choice', stem: '保守场（有势场）的旋度', options: ['为 $0$', '为 $1$', '非 $0$', '不定'], answer: 'A', analysis: ['保守场 $\\vec{F}=\\nabla u$，而 $\\mathrm{rot}(\\nabla u)=0$，故无旋。'], source: '考研真题改编' },
  { id: 'q-tj-11-7-a2', sectionId: 'tj-11-7', difficulty: 'advanced', kind: 'blank', stem: '$\\vec{F}=(-y,x,0)$，则 $\\mathrm{rot}\\,\\vec{F}$ 的 $z$ 分量为____', answer: '2', answerLatex: '2', analysis: ['$(\\mathrm{rot}\\,\\vec{F})_z=\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}=\\dfrac{\\partial x}{\\partial x}-\\dfrac{\\partial(-y)}{\\partial y}=1-(-1)=2$。'], source: '考研真题改编' },
]

export const ch11: Exercise[] = [...s111, ...s112, ...s113, ...s114, ...s115, ...s116, ...s117]