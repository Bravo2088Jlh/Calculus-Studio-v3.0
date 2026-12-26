import type { SectionEnhancementMap } from '../types'

export const tjC2Ch9: SectionEnhancementMap = {
  'tj-9-1': {
    examples: [
      {
        id: 'te-tj-9-1-c2-1',
        sectionId: 'tj-9-1',
        label: '例 4',
        problem: '求 $\\displaystyle\\lim_{(x,y)\\to(0,0)}\\dfrac{x^{2}y}{x^{2}+y^{2}}$。',
        approach: ['分子次数高于分母，尝试用不等式放缩。', '把 $\\dfrac{x^{2}}{x^{2}+y^{2}}$ 放缩为不超过 1 的因子。'],
        solution: [
          '当 $(x,y)\\ne(0,0)$ 时，$0\\le\\dfrac{x^{2}}{x^{2}+y^{2}}\\le1$。',
          '于是 $\\left|\\dfrac{x^{2}y}{x^{2}+y^{2}}\\right|\\le|y|$。',
          '当 $(x,y)\\to(0,0)$ 时 $|y|\\to0$，由夹逼准则，极限为 0。',
          '用极坐标也可得到同一结论：$x=r\\cos\\theta$，$y=r\\sin\\theta$，原式 $=r\\cos^{2}\\theta\\sin\\theta\\to0$（$r\\to0$）。'
        ],
        answer: '$0$。',
        keyMethod: '夹逼：$|x^{2}y/(x^{2}+y^{2})|\\le|y|$',
        commonError: '只沿 $y=x$ 计算得到 $0$ 就断言极限存在；单条路径不能证明二重极限。',
        knowledgePoints: ['二重极限的计算：夹逼与极坐标', '多元函数的极限与连续', '重极限的性质与累次极限的区别'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-9-2': {
    examples: [
      {
        id: 'te-tj-9-2-c2-1',
        sectionId: 'tj-9-2',
        label: '例 4',
        problem: '设 $z=x^{y}$（$x>0$），求 $\\dfrac{\\partial z}{\\partial x}$、$\\dfrac{\\partial z}{\\partial y}$，并求在点 $(1,2)$ 处的值。',
        approach: ['对 $x$ 求偏导时把 $y$ 视为常数，按幂函数求导。', '对 $y$ 求偏导时把 $x$ 视为常数，按指数函数求导。'],
        solution: [
          '$\\dfrac{\\partial z}{\\partial x}=yx^{y-1}$（$y$ 为常数，幂函数）。',
          '$\\dfrac{\\partial z}{\\partial y}=x^{y}\\ln x$（$x$ 为常数，指数函数）。',
          '在 $(1,2)$ 处：$\\left.\\dfrac{\\partial z}{\\partial x}\\right|_{(1,2)}=2\\cdot1^{1}=2$，$\\left.\\dfrac{\\partial z}{\\partial y}\\right|_{(1,2)}=1^{2}\\ln1=0$。'
        ],
        answer: '$z_x=yx^{y-1}$，$z_y=x^{y}\\ln x$；在 $(1,2)$ 处分别为 $2$ 与 $0$。',
        keyMethod: '偏导即“一方变、另一方固定”：对 $x$ 用幂函数，对 $y$ 用指数函数',
        commonError: '对 $y$ 求偏导时误用幂函数法则写成 $yx^{y-1}$，漏掉 $\\ln x$。',
        knowledgePoints: ['偏导数', '偏导数的计算：先代后求与分段点用定义', '高阶偏导的记号与求导次序'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-9-3': {
    cards: [
      {
        id: 'tc-tj-9-3-c2-1',
        sectionId: 'tj-9-3',
        kind: 'theorem',
        title: '连续、偏导存在与可微的三角关系',
        brief: '偏导连续 $\\Rightarrow$ 可微 $\\Rightarrow$ 连续且偏导存在；反向箭头均不成立。',
        body: [
          '正确的关系链只有两条：偏导数连续 $\\Rightarrow$ 可微；可微 $\\Rightarrow$ 连续，且可微 $\\Rightarrow$ 偏导存在。连续、偏导存在、偏导连续之间没有蕴含关系。',
          '反例一：$f(x,y)=\\dfrac{xy}{x^{2}+y^{2}}$（原点补充定义为 0）。$f_x(0,0)=f_y(0,0)=0$，但沿 $y=x$ 时 $f\\to\\dfrac12$，故不连续。说明偏导存在推不出连续。',
          '反例二：$f(x,y)=\\sqrt{|xy|}$。$f$ 连续，$f_x(0,0)=f_y(0,0)=0$，但 $\\dfrac{f(h,k)}{\\sqrt{h^{2}+k^{2}}}$ 沿 $h=k$ 趋于 $\\dfrac{1}{\\sqrt2}\\ne0$，故不可微。说明连续且偏导存在仍推不出可微。',
          '判定可微的标准步骤：先求 $f_x(x_0,y_0)$、$f_y(x_0,y_0)$，再检验 $\\dfrac{\\Delta z-f_x\\Delta x-f_y\\Delta y}{\\sqrt{\\Delta x^{2}+\\Delta y^{2}}}\\to0$。若两个偏导在点附近连续，则可微，无需再检验。'
        ],
        formulas: [
          '\\Delta z=A\\Delta x+B\\Delta y+o(\\rho),\\quad \\rho=\\sqrt{\\Delta x^{2}+\\Delta y^{2}}'
        ],
        tips: [
          '考试中判定可微：先看偏导是否连续（最快），不连续再回到定义算极限。',
          '“偏导存在”只保证沿坐标轴方向的变化率，不能控制斜方向。'
        ],
        tags: ['core', 'difficult', 'exam-high'],
        source: '同济第七版·C.2 深度扩充'
      }
    ],
    examples: [
      {
        id: 'te-tj-9-3-c2-1',
        sectionId: 'tj-9-3',
        label: '例 4',
        problem: '设 $f(x,y)=\\sqrt{|xy|}$。证明：$f$ 在原点连续、两个偏导数存在，但在原点不可微。',
        approach: ['连续性与偏导用定义直接算。', '可微性检验 $\\dfrac{f(h,k)-f(0,0)-f_x h-f_y k}{\\sqrt{h^{2}+k^{2}}}$ 的极限。'],
        solution: [
          '连续性：$0\\le\\sqrt{|xy|}\\le\\dfrac{|x|+|y|}{2}\\to0$，故 $f(x,y)\\to0=f(0,0)$。',
          '偏导：$f_x(0,0)=\\lim_{h\\to0}\\dfrac{f(h,0)-f(0,0)}{h}=0$，同理 $f_y(0,0)=0$。',
          '可微性：需检验 $\\dfrac{\\sqrt{|hk|}}{\\sqrt{h^{2}+k^{2}}}\\to0$。取 $h=k\\to0$，该比值 $=\\dfrac{|h|}{\\sqrt2|h|}=\\dfrac1{\\sqrt2}\\not\\to0$。',
          '故 $f$ 在原点不可微。'
        ],
        answer: '连续且偏导存在，但不可微。',
        keyMethod: '偏导用定义，可微性用 $\\Delta z$ 与 $\\rho$ 的比值沿特殊路径检验',
        commonError: '算出 $f_x=f_y=0$ 就断言可微；可微要求差商对任意趋近方式都趋于 0。',
        knowledgePoints: ['可微的充分条件与偏导连续并非必要', '判定可微的三步法', '连续、偏导存在与可微的三角关系'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-9-4': {
    examples: [
      {
        id: 'te-tj-9-4-c2-1',
        sectionId: 'tj-9-4',
        label: '例 4',
        problem: '设 $u=f(x,xy,xyz)$，其中 $f$ 具有一阶连续偏导数。求 $\\dfrac{\\partial u}{\\partial x}$、$\\dfrac{\\partial u}{\\partial y}$、$\\dfrac{\\partial u}{\\partial z}$。',
        approach: ['把三个中间变量记为 $v_1=x$，$v_2=xy$，$v_3=xyz$。', '按链式法则逐项写出，注意每个中间变量对自变量的偏导。'],
        solution: [
          '$\\dfrac{\\partial u}{\\partial x}=f_1^{\\prime}\\cdot1+f_2^{\\prime}\\cdot y+f_3^{\\prime}\\cdot yz=f_1^{\\prime}+yf_2^{\\prime}+yzf_3^{\\prime}$。',
          '$\\dfrac{\\partial u}{\\partial y}=f_1^{\\prime}\\cdot0+f_2^{\\prime}\\cdot x+f_3^{\\prime}\\cdot xz=xf_2^{\\prime}+xzf_3^{\\prime}$。',
          '$\\dfrac{\\partial u}{\\partial z}=f_1^{\\prime}\\cdot0+f_2^{\\prime}\\cdot0+f_3^{\\prime}\\cdot xy=xyf_3^{\\prime}$。'
        ],
        answer: '$u_x=f_1^{\\prime}+yf_2^{\\prime}+yzf_3^{\\prime}$，$u_y=xf_2^{\\prime}+xzf_3^{\\prime}$，$u_z=xyf_3^{\\prime}$。',
        keyMethod: '多元链式法则：每个中间变量贡献一项“外层偏导 × 内层偏导”',
        commonError: '把 $f_1^{\\prime},f_2^{\\prime},f_3^{\\prime}$ 都写成 $f^{\\prime}$，无法区分对第几个中间变量求偏导。',
        knowledgePoints: ['链式法则', '复合结构的分类与全导数', '抽象复合函数的规范写法'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-9-5': {
    examples: [
      {
        id: 'te-tj-9-5-c2-1',
        sectionId: 'tj-9-5',
        label: '例 4',
        problem: '设方程 $x+y+z=e^{z}$ 确定隐函数 $z=z(x,y)$，求 $\\dfrac{\\partial z}{\\partial x}$ 与 $\\dfrac{\\partial z}{\\partial y}$。',
        approach: ['令 $F(x,y,z)=x+y+z-e^{z}$。', '用隐函数求导公式 $z_x=-\\dfrac{F_x}{F_z}$，$z_y=-\\dfrac{F_y}{F_z}$。'],
        solution: [
          '$F_x=1$，$F_y=1$，$F_z=1-e^{z}$。',
          '由隐函数存在定理，在 $F_z=1-e^{z}\\ne0$（即 $z\\ne0$）处，$z_x=-\\dfrac{F_x}{F_z}=-\\dfrac{1}{1-e^{z}}=\\dfrac{1}{e^{z}-1}$。',
          '同理 $z_y=-\\dfrac{F_y}{F_z}=\\dfrac{1}{e^{z}-1}$。',
          '注意结果中的 $z$ 仍是 $x,y$ 的函数，不能当作常数。'
        ],
        answer: '$z_x=z_y=\\dfrac{1}{e^{z}-1}$（$z\\ne0$）。',
        keyMethod: '隐函数公式 $z_x=-F_x/F_z$，$z_y=-F_y/F_z$',
        commonError: '求 $F_z$ 时把 $e^{z}$ 的导数写成 $e^{z}$ 后漏掉符号，得到 $z_x=1/(1-e^z)$ 与正确答案差一个负号；或忘记 $z\\ne0$ 的条件。',
        knowledgePoints: ['隐函数求导公式', '隐函数存在定理与公式的来源', '隐函数求导的三种方法及选择'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-9-6': {
    examples: [
      {
        id: 'te-tj-9-6-c2-1',
        sectionId: 'tj-9-6',
        label: '例 4',
        problem: '求椭球面 $x^{2}+2y^{2}+3z^{2}=6$ 在点 $(1,1,1)$ 处的切平面与法线方程。',
        approach: ['令 $F(x,y,z)=x^{2}+2y^{2}+3z^{2}-6$，求梯度得法向量。', '用点法式写切平面，用对称式写法线。'],
        solution: [
          '$\\nabla F=(2x,4y,6z)$，在 $(1,1,1)$ 处为 $(2,4,6)$，取 $\\vec n=(1,2,3)$。',
          '切平面：$1\\cdot(x-1)+2\\cdot(y-1)+3\\cdot(z-1)=0$，即 $x+2y+3z=6$。',
          '法线：$\\dfrac{x-1}{1}=\\dfrac{y-1}{2}=\\dfrac{z-1}{3}$。',
          '检验：切平面常数 $1+2+3=6$，点 $(1,1,1)$ 满足；法向量与梯度同向。'
        ],
        answer: '切平面 $x+2y+3z=6$；法线 $\\dfrac{x-1}{1}=\\dfrac{y-1}{2}=\\dfrac{z-1}{3}$。',
        keyMethod: '曲面 $F=0$ 的法向量取 $\\nabla F$，点法式写切平面',
        commonError: '把椭球面方程中的系数 $2,3$ 直接当作法向量分量，忘记乘 $x,y,z$ 后再代点。',
        knowledgePoints: ['曲面法向量的三种来源', '切线、法平面与切平面、法线', '切线、法平面、切平面、法线的标准写法'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-9-7': {
    examples: [
      {
        id: 'te-tj-9-7-c2-1',
        sectionId: 'tj-9-7',
        label: '例 4',
        problem: '求函数 $u=x^{2}+y^{2}+z^{2}$ 在点 $A(1,1,1)$ 处沿方向 $\\vec l=(1,1,1)$ 的方向导数，并求方向导数的最大值。',
        approach: ['先求梯度 $\\nabla u(A)$。', '方向导数等于梯度与单位方向向量的内积；最大值等于 $|\\nabla u(A)|$。'],
        solution: [
          '$\\nabla u=(2x,2y,2z)$，$\\nabla u(A)=(2,2,2)$。',
          '$\\vec l$ 的单位向量 $\\vec e_l=\\dfrac{1}{\\sqrt3}(1,1,1)$。',
          '$\\dfrac{\\partial u}{\\partial l}\\Big|_A=\\nabla u(A)\\cdot\\vec e_l=\\dfrac{2+2+2}{\\sqrt3}=2\\sqrt3$。',
          '方向导数最大值 $=|\\nabla u(A)|=\\sqrt{4+4+4}=2\\sqrt3$，在 $\\vec l$ 方向（即梯度方向）取得。'
        ],
        answer: '方向导数 $2\\sqrt3$；最大值 $2\\sqrt3$，沿梯度方向 $(1,1,1)$ 取得。',
        keyMethod: '$\\partial u/\\partial l=\\nabla u\\cdot\\vec e_l$，最大值等于梯度模',
        commonError: '直接用 $(1,1,1)$ 而不单位化，得到 $6$；方向导数公式要求单位方向向量。',
        knowledgePoints: ['方向导数与梯度', '求方向导数与最值方向的规范步骤', '梯度的运算性质'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-9-8': {
    examples: [
      {
        id: 'te-tj-9-8-c2-1',
        sectionId: 'tj-9-8',
        label: '例 5',
        problem: '求函数 $f(x,y)=x^{2}+y^{2}$ 在闭区域 $D:x^{2}+y^{2}\\le2x$ 上的最大值与最小值。',
        approach: ['先求区域内部的驻点。', '再在边界 $x^{2}+y^{2}=2x$ 上用极坐标或代入法求最值。', '比较内部与边界上的值。'],
        solution: [
          '内部：$f_x=2x=0$，$f_y=2y=0$，得驻点 $(0,0)$，$f(0,0)=0$。',
          '边界 $x^{2}+y^{2}=2x$ 即 $(x-1)^{2}+y^{2}=1$，令 $x=r\\cos\\theta$，$y=r\\sin\\theta$，则 $r=2\\cos\\theta$，$-\\dfrac{\\pi}{2}\\le\\theta\\le\\dfrac{\\pi}{2}$。',
          '在边界上 $f=r^{2}=4\\cos^{2}\\theta$，最大值为 4（$\\theta=0$，点 $(2,0)$），最小值为 0（$\\theta=\\pm\\dfrac{\\pi}{2}$，点 $(0,0)$）。',
          '比较：内部值 0，边界最大值 4、最小值 0，故最大值为 4，最小值为 0。'
        ],
        answer: '最大值 $4$（在 $(2,0)$ 取得），最小值 $0$（在 $(0,0)$ 取得）。',
        keyMethod: '内部驻点 + 边界极坐标，比较所有候选值',
        commonError: '只求内部驻点就下结论，漏掉边界上的最大值；闭区域最值必须在内部与边界上都检查。',
        knowledgePoints: ['有界闭区域上求最值的完整流程', '极值的定义与可微时的必要条件', '拉格朗日乘数法的必要性与最值判定'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  }
}
