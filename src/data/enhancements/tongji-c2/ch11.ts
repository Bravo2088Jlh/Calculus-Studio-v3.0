import type { SectionEnhancementMap } from '../types'

export const tjC2Ch11: SectionEnhancementMap = {
  'tj-11-1': {
    examples: [
      {
        id: 'te-tj-11-1-c2-1',
        sectionId: 'tj-11-1',
        label: '例 4',
        problem: '计算 $\\displaystyle\\int_C(x^{2}+y^{2})\\,ds$，其中 $C$ 是圆周 $x^{2}+y^{2}=R^{2}$。',
        approach: ['在 $C$ 上被积函数恒为 $R^{2}$，可提到积分号外。', '第一类曲线积分等于被积函数乘曲线弧长。'],
        solution: [
          '在圆周 $C$ 上 $x^{2}+y^{2}=R^{2}$，故 $\\displaystyle\\int_C(x^{2}+y^{2})ds=R^{2}\\int_C ds$。',
          '圆周的弧长为 $2\\pi R$，所以原式 $=R^{2}\\cdot2\\pi R=2\\pi R^{3}$。',
          '也可用参数式验证：$x=R\\cos t$，$y=R\\sin t$，$ds=R\\,dt$，$t$ 从 0 到 $2\\pi$，积分得 $\\int_0^{2\\pi}R^{3}dt=2\\pi R^{3}$。'
        ],
        answer: '$2\\pi R^{3}$。',
        keyMethod: '先用曲线方程化简被积函数，再用弧长',
        commonError: '把 $ds$ 误写成 $dx$ 或 $dy$；第一类曲线积分与方向无关，$ds$ 恒为正。',
        knowledgePoints: ['第一类曲线积分的定义与性质', '第一类曲线积分的三类参数化', '对弧长的曲线积分（第一类）'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-11-2': {
    examples: [
      {
        id: 'te-tj-11-2-c2-1',
        sectionId: 'tj-11-2',
        label: '例 4',
        problem: '计算 $\\displaystyle\\int_L y\\,dx+x\\,dy$，其中 $L$ 为抛物线 $y=x^{2}$ 上从 $(0,0)$ 到 $(1,1)$ 的一段。',
        approach: ['观察 $y\\,dx+x\\,dy=d(xy)$，是恰当微分。', '也可直接代入 $y=x^{2}$ 计算，两种方法互相验证。'],
        solution: [
          '方法一：$y\\,dx+x\\,dy=d(xy)$，故 $\\displaystyle\\int_L y\\,dx+x\\,dy=[xy]_{(0,0)}^{(1,1)}=1\\cdot1-0\\cdot0=1$。',
          '方法二：取 $x$ 为参数，$y=x^{2}$，$dy=2x\\,dx$，$x$ 从 0 到 1。',
          '原式 $=\\displaystyle\\int_0^1\\left[x^{2}+x\\cdot2x\\right]dx=\\int_0^1 3x^{2}dx=1$。',
          '两种方法结果一致。'
        ],
        answer: '$1$。',
        keyMethod: '识别全微分 $d(xy)$，或用参数 $x$ 直接计算',
        commonError: '参数化时把 $dy$ 写成 $dx$，或把终点 $(1,1)$ 对应的 $x$ 范围写成 0 到 1 以外的值。',
        knowledgePoints: ['第二类曲线积分的计算与投影', '第二类曲线积分的计算策略', '对坐标的曲线积分（第二类）'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-11-3': {
    examples: [
      {
        id: 'te-tj-11-3-c2-1',
        sectionId: 'tj-11-3',
        label: '例 5',
        problem: '用格林公式计算 $\\displaystyle\\oint_L xy\\,dx+(x^{2}+y^{2})\\,dy$，其中 $L$ 为圆周 $x^{2}+y^{2}=1$ 的正向。',
        approach: ['$L$ 是闭曲线且取正向，可直接用格林公式。', '计算 $\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}$ 后在圆域上积分。'],
        solution: [
          '$P=xy$，$Q=x^{2}+y^{2}$，$\\dfrac{\\partial Q}{\\partial x}=2x$，$\\dfrac{\\partial P}{\\partial y}=x$，故 $\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}=x$。',
          '由格林公式，原式 $=\\displaystyle\\iint_D x\\,d\\sigma$，其中 $D:x^{2}+y^{2}\\le1$。',
          '$D$ 关于 $y$ 轴对称，$x$ 为奇函数，故 $\\displaystyle\\iint_D x\\,d\\sigma=0$。',
          '所以原积分 $=0$。'
        ],
        answer: '$0$。',
        keyMethod: '格林公式化为二重积分，再用对称性',
        commonError: '把 $\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}$ 算成 $2x-x^{2}$ 之类的错误；正确的是 $2x-x=x$。',
        knowledgePoints: ['格林公式', '格林公式的适用条件与复连通情形', '对称性与轮换对称性'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-11-4': {
    examples: [
      {
        id: 'te-tj-11-4-c2-1',
        sectionId: 'tj-11-4',
        label: '例 4',
        problem: '计算 $\\displaystyle\\iint_\\Sigma(x^{2}+y^{2})\\,dS$，其中 $\\Sigma$ 为球面 $x^{2}+y^{2}+z^{2}=R^{2}$。',
        approach: ['利用球面对称性，$\\iint x^{2}=\\iint y^{2}=\\iint z^{2}$。', '三者之和等于 $\\iint R^{2}\\,dS$，再用球面面积。'],
        solution: [
          '由对称性，$\\displaystyle\\iint_\\Sigma x^{2}dS=\\iint_\\Sigma y^{2}dS=\\iint_\\Sigma z^{2}dS$。',
          '而 $\\displaystyle\\iint_\\Sigma(x^{2}+y^{2}+z^{2})dS=\\iint_\\Sigma R^{2}dS=R^{2}\\cdot4\\pi R^{2}=4\\pi R^{4}$。',
          '故 $\\displaystyle\\iint_\\Sigma x^{2}dS=\\iint_\\Sigma y^{2}dS=\\dfrac{4\\pi R^{4}}{3}$。',
          '所以 $\\displaystyle\\iint_\\Sigma(x^{2}+y^{2})dS=\\dfrac{8\\pi R^{4}}{3}$。'
        ],
        answer: '$\\dfrac{8\\pi R^{4}}{3}$。',
        keyMethod: '球面对称性 + 面积 $4\\pi R^{2}$',
        commonError: '直接算 $\\iint_\\Sigma R^{2}dS$ 就当作答案，忘记 $x^{2}+y^{2}$ 只占 $x^{2}+y^{2}+z^{2}$ 的三分之二。',
        knowledgePoints: ['第一类曲面积分的对称性', '对面积的曲面积分（第一类）', '第一类曲面积分的计算与化简技巧'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-11-5': {
    examples: [
      {
        id: 'te-tj-11-5-c2-1',
        sectionId: 'tj-11-5',
        label: '例 4',
        problem: '计算 $\\displaystyle\\iint_\\Sigma z\\,dxdy$，其中 $\\Sigma$ 为平面 $x+y+z=1$ 在第一卦限部分的上侧。',
        approach: ['上侧意味着法向量与 $z$ 轴正向成锐角，投影到 $xOy$ 面时取正号。', '把 $z=1-x-y$ 代入，在三角形区域上作二重积分。'],
        solution: [
          '投影区域 $D=\\{(x,y)\\mid x\\ge0,\\ y\\ge0,\\ x+y\\le1\\}$，上侧取正号。',
          '$\\displaystyle\\iint_\\Sigma z\\,dxdy=\\iint_D(1-x-y)\\,d\\sigma$。',
          '$\\displaystyle\\iint_D(1-x-y)d\\sigma=\\int_0^1dx\\int_0^{1-x}(1-x-y)\\,dy=\\int_0^1\\dfrac{(1-x)^{2}}{2}dx=\\dfrac16$。'
        ],
        answer: '$\\dfrac16$。',
        keyMethod: '一投二代三定号：投影到 $xOy$ 面，代入 $z$，上侧取正',
        commonError: '把上侧误判为负号；或投影区域写成整个三角形但积分限颠倒。',
        knowledgePoints: ['分项投影法：一投、二代、三定号', '第二类曲面积分的定义与侧的确定', '第二类曲面积分的计算策略'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-11-6': {
    examples: [
      {
        id: 'te-tj-11-6-c2-1',
        sectionId: 'tj-11-6',
        label: '例 4',
        problem: '计算 $\\displaystyle\\oiint_\\Sigma x^{3}\\,dydz+y^{3}\\,dzdx+z^{3}\\,dxdy$，其中 $\\Sigma$ 为球面 $x^{2}+y^{2}+z^{2}=a^{2}$ 的外侧。',
        approach: ['封闭曲面取外侧，用高斯公式。', '散度为 $3(x^{2}+y^{2}+z^{2})$，用球坐标积分。'],
        solution: [
          '$P=x^{3}$，$Q=y^{3}$，$R=z^{3}$，$\\dfrac{\\partial P}{\\partial x}+\\dfrac{\\partial Q}{\\partial y}+\\dfrac{\\partial R}{\\partial z}=3(x^{2}+y^{2}+z^{2})=3r^{2}$。',
          '由高斯公式，原式 $=\\displaystyle\\iiint_\\Omega3r^{2}\\,dv$，$\\Omega$ 为球体 $r\\le a$。',
          '球坐标：$\\displaystyle\\iiint_\\Omega3r^{2}dv=3\\int_0^{2\\pi}d\\theta\\int_0^{\\pi}\\sin\\varphi\\,d\\varphi\\int_0^{a}r^{4}dr=3\\cdot4\\pi\\cdot\\dfrac{a^{5}}{5}=\\dfrac{12\\pi a^{5}}{5}$。'
        ],
        answer: '$\\dfrac{12\\pi a^{5}}{5}$。',
        keyMethod: '高斯公式 + 球坐标，注意散度中的 $3$ 与体积元 $r^{2}\\sin\\varphi$',
        commonError: '把散度算成 $3x^{2}+3y^{2}+3z^{2}$ 后积分时漏乘球坐标的 $r^{2}\\sin\\varphi$，或漏掉因子 3。',
        knowledgePoints: ['高斯公式', '高斯公式的向量形式与奇点处理', '柱坐标与球坐标的定限步骤'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-11-7': {
    examples: [
      {
        id: 'te-tj-11-7-c2-1',
        sectionId: 'tj-11-7',
        label: '例 4',
        problem: '设 $\\vec A=(2x+y,\\ x+4y,\\ z)$。判断它是否为保守场；若是，求势函数 $u$，使 $\\vec A=\\nabla u$。',
        approach: ['先算旋度，判断是否为零。', '若旋度为零，由 $u_x=P$ 积分，再逐次用 $u_y=Q$、$u_z=R$ 定待定函数。'],
        solution: [
          '$P=2x+y$，$Q=x+4y$，$R=z$。$\\dfrac{\\partial P}{\\partial y}=1=\\dfrac{\\partial Q}{\\partial x}$，$\\dfrac{\\partial P}{\\partial z}=0=\\dfrac{\\partial R}{\\partial x}$，$\\dfrac{\\partial Q}{\\partial z}=0=\\dfrac{\\partial R}{\\partial y}$，故 $\\operatorname{rot}\\vec A=\\vec0$，是保守场。',
          '由 $u_x=2x+y$ 得 $u=x^{2}+xy+g(y,z)$。',
          '由 $u_y=x+g_y=x+4y$ 得 $g_y=4y$，故 $g=2y^{2}+h(z)$，即 $u=x^{2}+xy+2y^{2}+h(z)$。',
          '由 $u_z=h^{\\prime}(z)=z$ 得 $h=\\dfrac{z^{2}}{2}+C$，故 $u=x^{2}+xy+2y^{2}+\\dfrac{z^{2}}{2}+C$。'
        ],
        answer: '$u=x^{2}+xy+2y^{2}+\\dfrac{z^{2}}{2}+C$。',
        keyMethod: '旋度为零判保守场，偏积分逐次定待定函数',
        commonError: '只验证 $P_y=Q_x$ 就断言保守场；三维情形还需 $P_z=R_x$、$Q_z=R_y$ 全部成立。',
        knowledgePoints: ['无旋场、无源场与势函数', '计算散度与旋度的规范步骤', '通量、散度、环流量与旋度'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  }
}
