import type { CrossProblem } from '../crossProblems'
import { DUT, TJ } from './sources'

export const PKU_CH5_CROSS: CrossProblem[] = [
  /* ── pk-5-1  向量代数 ── */
  {
    id: 'xp-pk-5-1-1',
    sectionId: 'pk-5-1',
    type: 'choice',
    source: TJ,
    difficulty: 'basic',
    stem: '设 $\\vec{a}=(1,-2,2)$，则与 $\\vec{a}$ 同方向的单位向量为',
    options: [
      '$\\left(\\dfrac{1}{3},-\\dfrac{2}{3},\\dfrac{2}{3}\\right)$',
      '$\\left(-\\dfrac{1}{3},\\dfrac{2}{3},-\\dfrac{2}{3}\\right)$',
      '$(1,-2,2)$',
      '$\\left(\\dfrac{1}{9},-\\dfrac{2}{9},\\dfrac{2}{9}\\right)$'
    ],
    correct: 'A',
    hint: [
      '单位向量公式：$\\vec{e}=\\dfrac{\\vec{a}}{|\\vec{a}|}$',
      '先计算模 $|\\vec{a}|=\\sqrt{1^2+(-2)^2+2^2}$，再逐分量除以模'
    ],
    answer: [
      '$|\\vec{a}|=\\sqrt{1+4+4}=\\sqrt{9}=3$',
      '$\\vec{e}=\\left(\\dfrac{1}{3},-\\dfrac{2}{3},\\dfrac{2}{3}\\right)$，故选 A'
    ]
  },
  {
    id: 'xp-pk-5-1-2',
    sectionId: 'pk-5-1',
    type: 'choice',
    source: DUT,
    difficulty: 'intermediate',
    revision: 1,
    hidden: true,
    supersededBy: 'xp-pk-5-1-2-v2',
    stem: '已知三点 $A(1,1,1)$、$B(2,3,4)$、$C(3,2,5)$，下列向量中与 $\\overrightarrow{AB}$ 共线的是',
    options: [
      '$\\overrightarrow{AC}$',
      '$\\overrightarrow{BC}$',
      '$(-1,-2,-3)$',
      '$(2,4,6)$'
    ],
    correct: 'C',
    hint: [
      '两向量共线 $\\Leftrightarrow$ 对应分量成比例',
      '先求 $\\overrightarrow{AB}=(2-1,3-1,4-1)=(1,2,3)$，再逐项检验'
    ],
    answer: [
      '$\\overrightarrow{AB}=(1,2,3)$',
      '$\\overrightarrow{AC}=(2,1,4)$，不成比例；$\\overrightarrow{BC}=(1,-1,1)$，不成比例',
      '$(-1,-2,-3)=-1\\cdot(1,2,3)$，共线；$(2,4,6)=2\\cdot(1,2,3)$ 也共线，但选项中只有 C 符合',
      '故选 C'
    ]
  },
  {
    id: 'xp-pk-5-1-2-v2',
    sectionId: 'pk-5-1',
    type: 'choice',
    source: DUT,
    difficulty: 'intermediate',
    revision: 2,
    stem: '已知三点 $A(1,1,1)$、$B(2,3,4)$、$C(3,2,5)$，下列向量中与 $\\overrightarrow{AB}$ 共线的是',
    options: [
      '$\\overrightarrow{AC}$',
      '$\\overrightarrow{BC}$',
      '$(-1,-2,-3)$',
      '$(2,4,7)$'
    ],
    correct: 'C',
    hint: [
      '两向量共线 $\\Leftrightarrow$ 对应分量成比例',
      '先求 $\\overrightarrow{AB}=(1,2,3)$，再逐项检验；若第一、第二分量成比例，还要检查第三分量'
    ],
    answer: [
      '$\\overrightarrow{AB}=(1,2,3)$',
      '$\\overrightarrow{AC}=(2,1,4)$，$\\overrightarrow{BC}=(1,-1,1)$，均与 $(1,2,3)$ 不成比例',
      '$(-1,-2,-3)=-1\\cdot(1,2,3)$，与 $\\overrightarrow{AB}$ 共线',
      '$(2,4,7)$ 的前两个分量是 $2$ 倍，但第三个分量应为 $6$ 而不是 $7$，故不共线；只有 C 符合'
    ]
  },
  {
    id: 'xp-pk-5-1-3',
    sectionId: 'pk-5-1',
    type: 'judge',
    source: TJ,
    difficulty: 'basic',
    stem: '判断命题：若三个非零向量 $\\vec{a},\\vec{b},\\vec{c}$ 满足 $\\vec{a}\\cdot(\\vec{b}\\times\\vec{c})=0$，则三向量一定共面。',
    options: ['正确', '错误'],
    hint: [
      '混合积 $[\\vec{a}\\vec{b}\\vec{c}]=(\\vec{a}\\times\\vec{b})\\cdot\\vec{c}$ 的几何意义是平行六面体体积',
      '混合积为零等价于三向量线性相关，即共面'
    ],
    answer: [
      '混合积的绝对值等于以三向量为棱的平行六面体体积',
      '混合积为零说明体积为零，即三向量共面（线性相关）',
      '故命题成立，判断为「正确」'
    ]
  },

  /* ── pk-5-2  向量的空间坐标 ── */
  {
    id: 'xp-pk-5-2-1',
    sectionId: 'pk-5-2',
    type: 'choice',
    source: TJ,
    difficulty: 'intermediate',
    stem: '设 $\\vec{a}=(1,2,-2)$，$\\vec{b}=(2,-1,2)$，则 $\\vec{a}\\times\\vec{b}=$',
    options: [
      '$\\left(2,-6,-5\\right)$',
      '$\\left(6,-2,-5\\right)$',
      '$\\left(-2,6,5\\right)$',
      '$\\left(2,6,5\\right)$'
    ],
    correct: 'A',
    hint: [
      '向量积按行列式 $\\begin{vmatrix}\\vec{i}&\\vec{j}&\\vec{k}\\\\1&2&-2\\\\2&-1&2\\end{vmatrix}$ 计算',
      '注意第二分量前面有负号'
    ],
    answer: [
      '$\\vec{a}\\times\\vec{b}=\\begin{vmatrix}\\vec{i}&\\vec{j}&\\vec{k}\\\\1&2&-2\\\\2&-1&2\\end{vmatrix}$',
      '$=(2\\cdot2-(-2)\\cdot(-1),-((1\\cdot2-(-2)\\cdot2)),1\\cdot(-1)-2\\cdot2)$',
      '$=(4-2,-(2+4),-1-4)=(2,-6,-5)$，故选 A'
    ]
  },
  {
    id: 'xp-pk-5-2-2',
    sectionId: 'pk-5-2',
    type: 'choice',
    source: DUT,
    difficulty: 'intermediate',
    stem: '设 $\\vec{a}=(1,2,-1)$，$\\vec{b}=(2,-1,1)$，$\\vec{c}=(3,1,0)$，则混合积 $(\\vec{a}\\times\\vec{b})\\cdot\\vec{c}=$',
    options: [
      '$0$',
      '$1$',
      '$-1$',
      '$6$'
    ],
    correct: 'A',
    hint: [
      '混合积等于三阶行列式 $\\begin{vmatrix}a_x&a_y&a_z\\\\b_x&b_y&b_z\\\\c_x&c_y&c_z\\end{vmatrix}$',
      '按第一行展开计算行列式'
    ],
    answer: [
      '$(\\vec{a}\\times\\vec{b})\\cdot\\vec{c}=\\begin{vmatrix}1&2&-1\\\\2&-1&1\\\\3&1&0\\end{vmatrix}$',
      '$=1\\cdot((-1)\\cdot0-1\\cdot1)-2\\cdot(2\\cdot0-1\\cdot3)+(-1)\\cdot(2\\cdot1-(-1)\\cdot3)$',
      '$=1\\cdot(-1)-2\\cdot(-3)+(-1)\\cdot(5)=-1+6-5=0$，故选 A'
    ]
  },
  {
    id: 'xp-pk-5-2-3',
    sectionId: 'pk-5-2',
    type: 'solution',
    source: DUT,
    difficulty: 'advanced',
    stem: '设 $\\vec{a}=(1,2,-1)$，$\\vec{b}=(0,1,3)$，$\\vec{c}=(2,1,1)$，求混合积 $(\\vec{a}\\times\\vec{b})\\cdot\\vec{c}$ 并判断三向量是否共面。',
    hint: [
      '混合积等于三向量分量构成的行列式',
      '行列式为零则三向量共面，否则不共面'
    ],
    answer: [
      '$(\\vec{a}\\times\\vec{b})\\cdot\\vec{c}=\\begin{vmatrix}1&2&-1\\\\0&1&3\\\\2&1&1\\end{vmatrix}$',
      '$=1\\cdot(1\\cdot1-3\\cdot1)-2\\cdot(0\\cdot1-3\\cdot2)+(-1)\\cdot(0\\cdot1-1\\cdot2)$',
      '$=1\\cdot(-2)-2\\cdot(-6)+(-1)\\cdot(-2)=-2+12+2=12$',
      '混合积不为零，故三向量不共面'
    ],
    answerLabel: '详解'
  },

  /* ── pk-5-4  二次曲面 ── */
  {
    id: 'xp-pk-5-4-1',
    sectionId: 'pk-5-4',
    type: 'choice',
    source: DUT,
    difficulty: 'intermediate',
    stem: '方程 $z=x^2+2y^2$ 表示的曲面为',
    options: [
      '圆锥面',
      '椭球面',
      '椭圆抛物面',
      '双曲抛物面'
    ],
    correct: 'C',
    hint: [
      '用截痕法分析：固定 $z=c>0$ 得椭圆，固定 $x=0$ 或 $y=0$ 得抛物线',
      '含 $z$ 一次项且 $x^2,y^2$ 同号的是椭圆抛物面'
    ],
    answer: [
      '当 $z=c>0$ 时，$\\dfrac{x^2}{c}+\\dfrac{y^2}{c/2}=1$ 为椭圆',
      '当 $x=0$ 时，$z=2y^2$ 为抛物线；当 $y=0$ 时，$z=x^2$ 为抛物线',
      '故为椭圆抛物面，故选 C'
    ]
  },
  {
    id: 'xp-pk-5-4-2',
    sectionId: 'pk-5-4',
    type: 'choice',
    source: TJ,
    difficulty: 'intermediate',
    stem: '将 $xOz$ 平面上的双曲线 $x^2-z^2=1$ 绕 $z$ 轴旋转一周所得旋转曲面方程为',
    options: [
      '$x^2-y^2-z^2=1$',
      '$x^2+z^2-y^2=1$',
      '$x^2+y^2-z^2=1$',
      '$y^2+z^2-x^2=1$'
    ],
    correct: 'C',
    hint: [
      '绕 $z$ 轴旋转，将 $x$ 替换为到 $z$ 轴的距离 $\\pm\\sqrt{x^2+y^2}$',
      '原方程中 $x^2$ 替换为 $x^2+y^2$'
    ],
    answer: [
      '旋转后 $x^2$ 替换为 $x^2+y^2$',
      '得 $x^2+y^2-z^2=1$，为单叶双曲面，故选 C'
    ]
  },
  {
    id: 'xp-pk-5-4-3',
    sectionId: 'pk-5-4',
    type: 'judge',
    source: DUT,
    difficulty: 'basic',
    stem: '判断命题：方程 $x^2+y^2=4$ 在空间中表示一个圆柱面。',
    options: ['正确', '错误'],
    hint: [
      '柱面的定义：方程缺一个变量时，解集沿缺失变量的方向延伸',
      '$x^2+y^2=4$ 缺 $z$，母线平行于 $z$ 轴'
    ],
    answer: [
      '方程 $x^2+y^2=4$ 不含变量 $z$，说明对任意 $z$ 值都成立',
      '在 $xOy$ 面上它是圆心在原点、半径为 2 的圆',
      '沿 $z$ 轴方向延伸形成母线平行于 $z$ 轴的圆柱面',
      '故命题成立，判断为「正确」'
    ]
  },

  /* ── pk-5-5  空间曲线的切线与弧长 ── */
  {
    id: 'xp-pk-5-5-1',
    sectionId: 'pk-5-5',
    type: 'choice',
    source: DUT,
    difficulty: 'intermediate',
    stem: '螺旋线 $x=a\\cos t,\\ y=a\\sin t,\\ z=bt$（$a>0,b>0$）在 $t=\\frac{\\pi}{2}$ 处的切向量为',
    options: [
      '$(0,a,b)$',
      '$(-a,0,b)$',
      '$(a,0,b)$',
      '$(0,-a,b)$'
    ],
    correct: 'B',
    hint: [
      '切向量即参数方程对 $t$ 求导：$\\vec{r}{}\'(t)=(x\'(t),y\'(t),z\'(t))$',
      '代入 $t=\\frac{\\pi}{2}$ 计算各分量'
    ],
    answer: [
      '$x\'(t)=-a\\sin t$，$y\'(t)=a\\cos t$，$z\'(t)=b$',
      '在 $t=\\frac{\\pi}{2}$ 处：$x\'=-a\\sin\\frac{\\pi}{2}=-a$，$y\'=a\\cos\\frac{\\pi}{2}=0$，$z\'=b$',
      '切向量为 $(-a,0,b)$，故选 B'
    ]
  },
  {
    id: 'xp-pk-5-5-2',
    sectionId: 'pk-5-5',
    type: 'solution',
    source: TJ,
    difficulty: 'advanced',
    stem: '求曲线 $x=a\\cos t,\\ y=a\\sin t,\\ z=bt$（$a>0,b>0$，$0\\leqslant t\\leqslant\\pi$）的弧长 $s$。',
    hint: [
      '弧长公式：$s=\\int_a^b|\\vec{r}{}\'(t)|\\,\\mathrm{d}t=\\int_a^b\\sqrt{(x\')^2+(y\')^2+(z\')^2}\\,\\mathrm{d}t$',
      '先求导数再求模，最后积分'
    ],
    answer: [
      '$\\vec{r}{}\'(t)=(-a\\sin t,\\,a\\cos t,\\,b)$',
      '$|\\vec{r}{}\'(t)|=\\sqrt{a^2\\sin^2 t+a^2\\cos^2 t+b^2}=\\sqrt{a^2+b^2}$',
      '$s=\\int_0^\\pi\\sqrt{a^2+b^2}\\,\\mathrm{d}t=\\pi\\sqrt{a^2+b^2}$'
    ],
    answerLabel: '详解'
  },
  {
    id: 'xp-pk-5-5-3',
    sectionId: 'pk-5-5',
    type: 'judge',
    source: DUT,
    difficulty: 'basic',
    stem: '判断命题：空间曲线在某点的切向量与该点处法平面的法向量相同。',
    options: ['正确', '错误'],
    hint: [
      '法平面是过曲线上一点且垂直于切向量的平面',
      '法平面的法向量就是切向量本身'
    ],
    answer: [
      '法平面的定义：过曲线上一点且垂直于该点切向量的平面',
      '因此法平面的法向量正是曲线的切向量',
      '两者方向相同，判断为「正确」'
    ]
  },
  {
    id: 'xp-pk-5-3-1',
    sectionId: 'pk-5-3',
    type: 'choice',
    source: DUT,
    difficulty: 'intermediate',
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
    ]
  },
  {
    id: 'xp-pk-5-3-2',
    sectionId: 'pk-5-3',
    type: 'solution',
    source: TJ,
    difficulty: 'advanced',
    stem: '求过三点 $P_1(0,0,1)$、$P_2(1,1,0)$、$P_3(1,0,1)$ 的平面方程。',
    hint: [
      '先求平面的法向量：取两个向量的叉积 $\\vec{n}=\\overrightarrow{P_1P_2}\\times\\overrightarrow{P_1P_3}$',
      '再用点法式写出平面方程'
    ],
    answer: [
      '$\\overrightarrow{P_1P_2}=(1,1,-1)$，$\\overrightarrow{P_1P_3}=(1,0,0)$',
      '$\\vec{n}=\\begin{vmatrix}\\vec{i}&\\vec{j}&\\vec{k}\\\\1&1&-1\\\\1&0&0\\end{vmatrix}=(0,-1,-1)$',
      '取法向量 $(0,1,1)$，用点 $P_1(0,0,1)$ 写点法式：$0(x-0)+1(y-0)+1(z-1)=0$',
      '化简得 $y+z-1=0$'
    ],
    answerLabel: '详解'
  },
  {
    id: 'xp-pk-5-3-3',
    sectionId: 'pk-5-3',
    type: 'judge',
    source: DUT,
    difficulty: 'basic',
    stem: '判断命题：若两平面的法向量垂直，则两平面一定垂直。',
    options: ['正确', '错误'],
    hint: [
      '两平面夹角等于其法向量夹角（取锐角或直角）',
      '法向量垂直意味着夹角余弦为零，即夹角为 $\\frac{\\pi}{2}$'
    ],
    answer: [
      '设两平面法向量分别为 $\\vec{n}_1,\\vec{n}_2$',
      '若 $\\vec{n}_1\\perp\\vec{n}_2$，则 $\\vec{n}_1\\cdot\\vec{n}_2=0$',
      '由两平面夹角公式 $\\cos\\theta=\\dfrac{|\\vec{n}_1\\cdot\\vec{n}_2|}{|\\vec{n}_1||\\vec{n}_2|}=0$，故 $\\theta=\\frac{\\pi}{2}$',
      '两平面垂直，判断为「正确」'
    ]
  }
]

