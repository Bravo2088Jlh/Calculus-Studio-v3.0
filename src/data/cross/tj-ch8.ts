import type { CrossProblem } from '../crossProblems'
import { DUT, PK } from './sources'

export const TJ_CH8_CROSS: CrossProblem[] = [
  /* ── tj-8-1  向量及其线性运算 ── */
  {
    id: 'xp-tj-8-1-choice-1',
    sectionId: 'tj-8-1',
    type: 'choice',
    source: DUT,
    stem: '设向量 $\\boldsymbol{a}=(2,-2,1)$，则与 $\\boldsymbol{a}$ 同方向的单位向量为',
    options: [
      '$\\left(\\dfrac{2}{3},-\\dfrac{2}{3},\\dfrac{1}{3}\\right)$',
      '$\\left(\\dfrac{2}{3},\\dfrac{2}{3},\\dfrac{1}{3}\\right)$',
      '$(2,-2,1)$',
      '$\\left(-\\dfrac{2}{3},\\dfrac{2}{3},-\\dfrac{1}{3}\\right)$'
    ],
    correct: 'A',
    hint: [
      '单位向量 $\\boldsymbol{e}=\\dfrac{\\boldsymbol{a}}{|\\boldsymbol{a}|}$',
      '先计算 $|\\boldsymbol{a}|=\\sqrt{2^2+(-2)^2+1^2}=3$，再逐分量除以模'
    ],
    answer: [
      '$|\\boldsymbol{a}|=\\sqrt{4+4+1}=3$',
      '$\\boldsymbol{e}=\\left(\\dfrac{2}{3},-\\dfrac{2}{3},\\dfrac{1}{3}\\right)$，故选 A'
    ],
    answerLabel: '与 $\\boldsymbol{a}$ 同向的单位向量',
    difficulty: 'basic'
  },
  {
    id: 'xp-tj-8-1-choice-2',
    sectionId: 'tj-8-1',
    type: 'choice',
    source: PK,
    stem: '设 $\\boldsymbol{a}=(1,-1,2)$，下列向量中与 $\\boldsymbol{a}$ 共线的是',
    options: [
      '$\\boldsymbol{b}=(2,1,0)$',
      '$\\boldsymbol{b}=(-1,1,-2)$',
      '$\\boldsymbol{b}=(1,1,-2)$',
      '$\\boldsymbol{b}=(1,-2,1)$'
    ],
    correct: 'B',
    hint: [
      '两向量共线 $\\Leftrightarrow$ 对应分量成比例',
      '逐项检验：$(-1,1,-2)=-1\\cdot(1,-1,2)$'
    ],
    answer: [
      '若 $\\boldsymbol{b}=k\\boldsymbol{a}$，则各分量须满足 $b_i=ka_i$',
      '$(-1,1,-2)=-1\\cdot(1,-1,2)$，共线，故选 B'
    ],
    answerLabel: '与 $\\boldsymbol{a}$ 共线的向量',
    difficulty: 'basic'
  },
  {
    id: 'xp-tj-8-1-blank-1',
    sectionId: 'tj-8-1',
    type: 'blank',
    source: DUT,
    stem: '向量 $\\boldsymbol{a}=(3,0,-3)$ 的三个方向余弦分别为 $\\cos\\alpha=$、$\\cos\\beta=$、$\\cos\\gamma=$',
    hint: [
      '方向余弦公式：$\\cos\\alpha=\\dfrac{a_x}{|\\boldsymbol{a}|}$，$\\cos\\beta=\\dfrac{a_y}{|\\boldsymbol{a}|}$，$\\cos\\gamma=\\dfrac{a_z}{|\\boldsymbol{a}|}$',
      '先求 $|\\boldsymbol{a}|=\\sqrt{9+0+9}=3\\sqrt{2}$'
    ],
    answer: [
      '$|\\boldsymbol{a}|=\\sqrt{9+0+9}=3\\sqrt{2}$',
      '$\\cos\\alpha=\\dfrac{3}{3\\sqrt{2}}=\\dfrac{\\sqrt{2}}{2}$，$\\cos\\beta=0$，$\\cos\\gamma=\\dfrac{-3}{3\\sqrt{2}}=-\\dfrac{\\sqrt{2}}{2}$'
    ],
    answerLabel: '三个方向余弦',
    correct: '√2/2, 0, -√2/2',
    accept: [],
    answerLatex: '$\\cos\\alpha=\\dfrac{\\sqrt{2}}{2},\\;\\cos\\beta=0,\\;\\cos\\gamma=-\\dfrac{\\sqrt{2}}{2}$'
  },

  /* ── tj-8-2  数量积 向量积 混合积 ── */
  {
    id: 'xp-tj-8-2-choice-1',
    sectionId: 'tj-8-2',
    type: 'choice',
    source: DUT,
    stem: '设 $|\\boldsymbol{a}|=1$，$|\\boldsymbol{b}|=2$，$\\boldsymbol{a}\\cdot\\boldsymbol{b}=-1$，则 $\\boldsymbol{a}$ 与 $\\boldsymbol{b}$ 的夹角为',
    options: [
      '$\\dfrac{\\pi}{6}$',
      '$\\dfrac{2\\pi}{3}$',
      '$\\dfrac{\\pi}{3}$',
      '$\\dfrac{5\\pi}{6}$'
    ],
    correct: 'B',
    hint: [
      '由 $\\boldsymbol{a}\\cdot\\boldsymbol{b}=|\\boldsymbol{a}||\\boldsymbol{b}|\\cos\\theta$ 求 $\\cos\\theta$',
      '$\\cos\\theta=\\dfrac{-1}{1\\times 2}=-\\dfrac{1}{2}$'
    ],
    answer: [
      '$\\cos\\theta=\\dfrac{\\boldsymbol{a}\\cdot\\boldsymbol{b}}{|\\boldsymbol{a}||\\boldsymbol{b}|}=\\dfrac{-1}{2}$',
      '$\\theta\\in[0,\\pi]$，故 $\\theta=\\dfrac{2\\pi}{3}$，故选 B'
    ],
    answerLabel: '向量夹角',
    difficulty: 'basic'
  },
  {
    id: 'xp-tj-8-2-choice-2',
    sectionId: 'tj-8-2',
    type: 'choice',
    source: PK,
    stem: '设 $\\boldsymbol{a}=(1,1,0)$，$\\boldsymbol{b}=(0,1,1)$，则 $\\boldsymbol{a}\\times\\boldsymbol{b}=$',
    options: [
      '$(1,-1,1)$',
      '$(-1,1,1)$',
      '$(1,1,-1)$',
      '$(-1,-1,1)$'
    ],
    correct: 'B',
    hint: [
      '用行列式计算 $\\boldsymbol{a}\\times\\boldsymbol{b}=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\a_1&a_2&a_3\\\\b_1&b_2&b_3\\end{vmatrix}$',
      '分别计算 $\\boldsymbol{i},\\boldsymbol{j},\\boldsymbol{k}$ 三个分量'
    ],
    answer: [
      '$\\boldsymbol{a}\\times\\boldsymbol{b}=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\1&1&0\\\\0&1&1\\end{vmatrix}=(1-0,0-1,1-0)$',
      '$=(-1,1,1)$，故选 B'
    ],
    answerLabel: '向量积',
    difficulty: 'intermediate'
  },
  {
    id: 'xp-tj-8-2-solution-1',
    sectionId: 'tj-8-2',
    type: 'solution',
    source: DUT,
    stem: '设 $\\boldsymbol{a}=(1,2,-1)$，$\\boldsymbol{b}=(0,1,3)$，$\\boldsymbol{c}=(2,1,1)$，求混合积 $(\\boldsymbol{a}\\times\\boldsymbol{b})\\cdot\\boldsymbol{c}$',
    hint: [
      '混合积等于三向量分量构成的行列式',
      '$(\\boldsymbol{a}\\times\\boldsymbol{b})\\cdot\\boldsymbol{c}=\\begin{vmatrix}a_1&a_2&a_3\\\\b_1&b_2&b_3\\\\c_1&c_2&c_3\\end{vmatrix}$'
    ],
    answer: [
      '$(\\boldsymbol{a}\\times\\boldsymbol{b})\\cdot\\boldsymbol{c}=\\begin{vmatrix}1&2&-1\\\\0&1&3\\\\2&1&1\\end{vmatrix}$',
      '$=1(1-3)-2(0-6)+(-1)(0-2)=-2+12+2=12$'
    ],
    answerLabel: '混合积'
  },

  /* ── tj-8-3  平面及其方程 ── */
  {
    id: 'xp-tj-8-3-choice-1',
    sectionId: 'tj-8-3',
    type: 'choice',
    source: DUT,
    stem: '点 $M_0(1,-1,2)$ 到平面 $2x-y+2z+3=0$ 的距离为',
    options: [
      '$\\dfrac{10}{3}$',
      '$\\dfrac{7}{3}$',
      '$\\dfrac{5}{3}$',
      '$3$'
    ],
    correct: 'A',
    hint: [
      '点到平面距离公式：$d=\\dfrac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}$',
      '代入 $A=2,B=-1,C=2,D=3,x_0=1,y_0=-1,z_0=2$'
    ],
    answer: [
      '$d=\\dfrac{|2\\times 1-(-1)+2\\times 2+3|}{\\sqrt{4+1+4}}=\\dfrac{|2+1+4+3|}{3}$',
      '$=\\dfrac{10}{3}$，故选 A'
    ],
    answerLabel: '点到平面的距离',
    difficulty: 'basic'
  },
  {
    id: 'xp-tj-8-3-blank-1',
    sectionId: 'tj-8-3',
    type: 'blank',
    source: PK,
    stem: '过点 $M_0(1,-2,3)$ 且垂直于原点与 $M_0$ 连线的平面方程为',
    hint: [
      '法向量即为 $\\overrightarrow{OM_0}=(1,-2,3)$',
      '用点法式：$1(x-1)-2(y+2)+3(z-3)=0$'
    ],
    answer: [
      '法向量 $\\boldsymbol{n}=(1,-2,3)$',
      '点法式：$x-1-2y-4+3z-9=0$，即 $x-2y+3z-14=0$'
    ],
    answerLabel: '平面方程',
    correct: 'x-2y+3z-14=0',
    accept: [],
    answerLatex: 'x-2y+3z-14=0'
  },
  {
    id: 'xp-tj-8-3-solution-1',
    sectionId: 'tj-8-3',
    type: 'solution',
    source: DUT,
    stem: '求两平面 $\\pi_1:x+y+z=1$ 与 $\\pi_2:2x-y+3z=0$ 的夹角余弦',
    hint: [
      '两平面夹角等于其法向量夹角',
      '$\\cos\\theta=\\dfrac{|\\boldsymbol{n}_1\\cdot\\boldsymbol{n}_2|}{|\\boldsymbol{n}_1||\\boldsymbol{n}_2|}$'
    ],
    answer: [
      '$\\boldsymbol{n}_1=(1,1,1)$，$\\boldsymbol{n}_2=(2,-1,3)$',
      '$\\boldsymbol{n}_1\\cdot\\boldsymbol{n}_2=2-1+3=4$，$|\\boldsymbol{n}_1|=\\sqrt{3}$，$|\\boldsymbol{n}_2|=\\sqrt{14}$',
      '$\\cos\\theta=\\dfrac{4}{\\sqrt{3}\\cdot\\sqrt{14}}=\\dfrac{4}{\\sqrt{42}}=\\dfrac{2\\sqrt{42}}{21}$'
    ],
    answerLabel: '两平面夹角余弦'
  },

  /* ── tj-8-4  空间直线及其方程 ── */
  {
    id: 'xp-tj-8-4-choice-1',
    sectionId: 'tj-8-4',
    type: 'choice',
    source: DUT,
    stem: '直线 $L:\\dfrac{x-1}{1}=\\dfrac{y+2}{-2}=\\dfrac{z}{3}$ 的一个方向向量为',
    options: [
      '$(1,2,3)$',
      '$(-1,2,3)$',
      '$(1,-2,-3)$',
      '$(1,-2,3)$'
    ],
    correct: 'D',
    hint: [
      '对称式 $\\dfrac{x-x_0}{m}=\\dfrac{y-y_0}{n}=\\dfrac{z-z_0}{p}$ 的方向向量为 $(m,n,p)$',
      '直接从分母读取方向向量'
    ],
    answer: [
      '由对称式可知方向向量 $\\boldsymbol{s}=(1,-2,3)$',
      '故选 D'
    ],
    answerLabel: '直线的方向向量',
    difficulty: 'basic'
  },
  {
    id: 'xp-tj-8-4-choice-2',
    sectionId: 'tj-8-4',
    type: 'choice',
    source: PK,
    stem: '直线 $\\dfrac{x-1}{1}=\\dfrac{y+2}{-2}=\\dfrac{z}{3}$ 的参数方程为',
    options: [
      '$\\begin{cases}x=1+t\\\\y=-2-2t\\\\z=-3t\\end{cases}$',
      '$\\begin{cases}x=1-t\\\\y=-2+2t\\\\z=3t\\end{cases}$',
      '$\\begin{cases}x=1+2t\\\\y=-2-t\\\\z=3t\\end{cases}$',
      '$\\begin{cases}x=1+t\\\\y=-2-2t\\\\z=3t\\end{cases}$'
    ],
    correct: 'D',
    hint: [
      '令对称式各比值为参数 $t$',
      '$x-1=t\\Rightarrow x=1+t$，$y+2=-2t\\Rightarrow y=-2-2t$，$z=3t$'
    ],
    answer: [
      '令 $\\dfrac{x-1}{1}=\\dfrac{y+2}{-2}=\\dfrac{z}{3}=t$',
      '则 $x=1+t$，$y=-2-2t$，$z=3t$，故选 D'
    ],
    answerLabel: '直线的参数方程',
    difficulty: 'basic'
  },
  {
    id: 'xp-tj-8-4-solution-1',
    sectionId: 'tj-8-4',
    type: 'solution',
    source: DUT,
    stem: '求直线 $L:\\dfrac{x-1}{1}=\\dfrac{y}{1}=\\dfrac{z+1}{-1}$ 与平面 $\\pi:x-2y+3z=0$ 的夹角正弦',
    hint: [
      '直线方向向量 $\\boldsymbol{s}=(1,1,-1)$，平面法向量 $\\boldsymbol{n}=(1,-2,3)$',
      '$\\sin\\varphi=\\dfrac{|\\boldsymbol{s}\\cdot\\boldsymbol{n}|}{|\\boldsymbol{s}||\\boldsymbol{n}|}$'
    ],
    answer: [
      '$\\boldsymbol{s}\\cdot\\boldsymbol{n}=1-2-3=-4$，$|\\boldsymbol{s}|=\\sqrt{3}$，$|\\boldsymbol{n}|=\\sqrt{14}$',
      '$\\sin\\varphi=\\dfrac{4}{\\sqrt{42}}=\\dfrac{2\\sqrt{42}}{21}$'
    ],
    answerLabel: '直线与平面夹角的正弦'
  },

  /* ── tj-8-5  曲面及其方程 ── */
  {
    id: 'xp-tj-8-5-choice-1',
    sectionId: 'tj-8-5',
    type: 'choice',
    source: DUT,
    stem: '方程 $z=x^2+2y^2$ 表示的曲面为',
    options: [
      '圆锥面',
      '椭球面',
      '椭圆抛物面',
      '双曲抛物面'
    ],
    correct: 'C',
    hint: [
      '用截痕法分析：固定 $z=c>0$ 得椭圆 $\\dfrac{x^2}{c}+\\dfrac{y^2}{c/2}=1$',
      '固定 $x=0$ 或 $y=0$ 得抛物线'
    ],
    answer: [
      '当 $z=c>0$ 时，$\\dfrac{x^2}{c}+\\dfrac{y^2}{c/2}=1$ 为椭圆',
      '当 $x=0$ 时，$z=2y^2$ 为抛物线；当 $y=0$ 时，$z=x^2$ 为抛物线',
      '故为椭圆抛物面，故选 C'
    ],
    answerLabel: '曲面类型',
    difficulty: 'intermediate'
  },
  {
    id: 'xp-tj-8-5-choice-2',
    sectionId: 'tj-8-5',
    type: 'choice',
    source: PK,
    stem: '将 $xOz$ 平面上的双曲线 $x^2-z^2=1$ 绕 $z$ 轴旋转一周所得旋转曲面方程为',
    options: [
      '$x^2-y^2-z^2=1$',
      '$x^2+z^2-y^2=1$',
      '$x^2+y^2-z^2=1$',
      '$y^2+z^2-x^2=1$'
    ],
    correct: 'C',
    hint: [
      '绕 $z$ 轴旋转，将 $x$ 替换为 $\\pm\\sqrt{x^2+y^2}$',
      '原方程 $x^2-z^2=1$ 变为 $(\\pm\\sqrt{x^2+y^2})^2-z^2=1$'
    ],
    answer: [
      '旋转后 $x^2$ 替换为 $x^2+y^2$',
      '得 $x^2+y^2-z^2=1$，为单叶双曲面，故选 C'
    ],
    answerLabel: '旋转曲面方程',
    difficulty: 'intermediate'
  },
  {
    id: 'xp-tj-8-5-blank-1',
    sectionId: 'tj-8-5',
    type: 'blank',
    source: DUT,
    stem: '将 $xOz$ 平面上的双曲线 $x^2-z^2=1$ 绕 $z$ 轴旋转所得曲面的方程为',
    hint: [
      '绕 $z$ 轴旋转，$x$ 坐标替换为到 $z$ 轴的距离 $\\sqrt{x^2+y^2}$',
      '原方程中 $x^2$ 替换为 $x^2+y^2$'
    ],
    answer: [
      '将 $x^2$ 替换为 $x^2+y^2$',
      '得 $x^2+y^2-z^2=1$'
    ],
    answerLabel: '旋转曲面方程',
    correct: 'x^2+y^2-z^2=1',
    accept: [],
    answerLatex: 'x^2+y^2-z^2=1'
  },

  /* ── tj-8-6  空间曲线及其方程 ── */
  {
    id: 'xp-tj-8-6-choice-1',
    sectionId: 'tj-8-6',
    type: 'choice',
    source: DUT,
    stem: '球面 $x^2+y^2+z^2=1$ 与平面 $x+y+z=0$ 的交线在 $xOy$ 面上的投影曲线方程为',
    options: [
      '$\\begin{cases}x^2+y^2=1\\\\z=0\\end{cases}$',
      '$\\begin{cases}x^2+y^2=\\dfrac{1}{2}\\\\z=0\\end{cases}$',
      '$\\begin{cases}x^2-xy+y^2=1\\\\z=0\\end{cases}$',
      '$\\begin{cases}x^2+xy+y^2=\\dfrac{1}{2}\\\\z=0\\end{cases}$'
    ],
    correct: 'D',
    hint: [
      '从平面方程解出 $z=-x-y$，代入球面方程消去 $z$',
      '化简得到关于 $x,y$ 的方程，再加上 $z=0$ 即为投影'
    ],
    answer: [
      '由 $z=-x-y$ 代入 $x^2+y^2+z^2=1$ 得 $x^2+y^2+(x+y)^2=1$',
      '展开：$x^2+y^2+x^2+2xy+y^2=1$，即 $2x^2+2xy+2y^2=1$，$x^2+xy+y^2=\\dfrac{1}{2}$',
      '投影曲线为 $\\begin{cases}x^2+xy+y^2=\\dfrac{1}{2}\\\\z=0\\end{cases}$，故选 D'
    ],
    answerLabel: '投影曲线方程',
    difficulty: 'advanced'
  },
  {
    id: 'xp-tj-8-6-choice-2',
    sectionId: 'tj-8-6',
    type: 'choice',
    source: PK,
    stem: '空间曲线 $\\begin{cases}z=x^2+y^2\\\\x^2+y^2+z^2=2\\end{cases}$ 在 $xOy$ 面上的投影为',
    options: [
      '椭圆 $\\dfrac{x^2}{2}+\\dfrac{y^2}{2}=1$',
      '抛物线 $z=x^2+y^2$',
      '圆 $x^2+y^2=1$',
      '双曲线 $x^2-y^2=1$'
    ],
    correct: 'C',
    hint: [
      '将 $z=x^2+y^2$ 代入球面方程 $x^2+y^2+z^2=2$',
      '得 $z+z^2=2$，即 $z^2+z-2=0$，解得 $z=1$（舍去 $z=-2$）',
      '代回得 $x^2+y^2=1$'
    ],
    answer: [
      '将 $z=x^2+y^2$ 代入 $x^2+y^2+z^2=2$ 得 $z+z^2=2$',
      '$z^2+z-2=0$，$(z+2)(z-1)=0$，$z=1$（$z=-2$ 舍去）',
      '故 $x^2+y^2=1$，投影为圆，故选 C'
    ],
    answerLabel: '投影曲线',
    difficulty: 'intermediate'
  },
  {
    id: 'xp-tj-8-6-solution-1',
    sectionId: 'tj-8-6',
    type: 'solution',
    source: DUT,
    stem: '求空间曲线 $\\begin{cases}z=x^2+y^2\\\\x^2+y^2+z^2=2\\end{cases}$ 在 $xOy$ 面上的投影曲线方程',
    hint: [
      '消去 $z$：将 $z=x^2+y^2$ 代入球面方程',
      '解出 $z$ 的值，再代回得到 $x,y$ 的关系'
    ],
    answer: [
      '将 $z=x^2+y^2$ 代入 $x^2+y^2+z^2=2$，得 $z+z^2=2$',
      '$z^2+z-2=0$，解得 $z=1$ 或 $z=-2$（舍去，因为 $z=x^2+y^2\\geq 0$）',
      '故 $x^2+y^2=1$，投影曲线为 $\\begin{cases}x^2+y^2=1\\\\z=0\\end{cases}$'
    ],
    answerLabel: '投影曲线方程'
  }
]
