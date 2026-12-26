import type { SectionEnhancementMap } from '../types'

export const tjC2Ch10: SectionEnhancementMap = {
  'tj-10-1': {
    examples: [
      {
        id: 'te-tj-10-1-c2-1',
        sectionId: 'tj-10-1',
        label: '例 4',
        problem: '计算 $\\displaystyle\\iint_D(x+y+1)\\,d\\sigma$，其中 $D:x^{2}+y^{2}\\le1$。',
        approach: ['把积分拆成三部分。', '利用区域关于坐标轴的对称性，奇函数积分为 0。'],
        solution: [
          '$\\displaystyle\\iint_D(x+y+1)d\\sigma=\\iint_D x\\,d\\sigma+\\iint_D y\\,d\\sigma+\\iint_D1\\,d\\sigma$。',
          '$D$ 关于 $y$ 轴对称，$x$ 是奇函数，故 $\\displaystyle\\iint_D x\\,d\\sigma=0$；同理 $\\displaystyle\\iint_D y\\,d\\sigma=0$。',
          '$\\displaystyle\\iint_D1\\,d\\sigma$ 等于 $D$ 的面积 $\\pi$。',
          '所以原式 $=\\pi$。'
        ],
        answer: '$\\pi$。',
        keyMethod: '对称性消去奇函数项，剩余常数项等于面积',
        commonError: '误把 $\\iint_D(x+y)d\\sigma$ 也算成面积 $\\pi$，忘记奇函数在对称区域上积分为 0。',
        knowledgePoints: ['对称性与轮换对称性', '二重积分的概念与性质', '二重积分的几何与物理意义'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-10-2': {
    examples: [
      {
        id: 'te-tj-10-2-c2-1',
        sectionId: 'tj-10-2',
        label: '例 5',
        problem: '计算 $I=\\displaystyle\\int_0^{\\pi/2}dx\\int_x^{\\pi/2}\\dfrac{\\sin y}{y}\\,dy$。',
        approach: ['$\\dfrac{\\sin y}{y}$ 关于 $y$ 没有初等原函数，需交换积分次序。', '先画出积分区域，再按先 $x$ 后 $y$ 重新定限。'],
        solution: [
          '积分区域 $D=\\{(x,y)\\mid0\\le x\\le\\dfrac{\\pi}{2},\\ x\\le y\\le\\dfrac{\\pi}{2}\\}$，即 $0\\le y\\le\\dfrac{\\pi}{2}$，$0\\le x\\le y$。',
          '交换次序：$I=\\displaystyle\\int_0^{\\pi/2}dy\\int_0^{y}\\dfrac{\\sin y}{y}\\,dx$。',
          '内层对 $x$ 积分得 $\\dfrac{\\sin y}{y}\\cdot y=\\sin y$，故 $I=\\displaystyle\\int_0^{\\pi/2}\\sin y\\,dy=1$。'
        ],
        answer: '$1$。',
        keyMethod: '交换积分次序，使内层积分可算',
        commonError: '交换次序后内层积分限仍写成 $x$ 到 $\\pi/2$；正确应为 $0$ 到 $y$。',
        knowledgePoints: ['交换积分次序的步骤', '直角坐标计算（X型/Y型）', '选择坐标系与积分次序'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-10-3': {
    examples: [
      {
        id: 'te-tj-10-3-c2-1',
        sectionId: 'tj-10-3',
        label: '例 4',
        problem: '计算 $\\displaystyle\\iiint_\\Omega z^{2}\\,dv$，其中 $\\Omega:x^{2}+y^{2}+z^{2}\\le R^{2}$。',
        approach: ['被积函数只含 $z$，用截面法：固定 $z$ 后截面是圆盘。', '先算截面上的二重积分，再对 $z$ 积分。'],
        solution: [
          '固定 $z\\in[-R,R]$，截面 $D_z:x^{2}+y^{2}\\le R^{2}-z^{2}$ 的面积为 $\\pi(R^{2}-z^{2})$。',
          '$\\displaystyle\\iiint_\\Omega z^{2}dv=\\int_{-R}^{R}z^{2}\\cdot\\pi(R^{2}-z^{2})\\,dz=\\pi\\int_{-R}^{R}(R^{2}z^{2}-z^{4})dz$。',
          '$\\displaystyle\\int_{-R}^{R}R^{2}z^{2}dz=\\dfrac{2R^{5}}{3}$，$\\displaystyle\\int_{-R}^{R}z^{4}dz=\\dfrac{2R^{5}}{5}$。',
          '故原式 $=\\pi\\left(\\dfrac{2R^{5}}{3}-\\dfrac{2R^{5}}{5}\\right)=\\dfrac{4\\pi R^{5}}{15}$。'
        ],
        answer: '$\\dfrac{4\\pi R^{5}}{15}$。',
        keyMethod: '截面法：先对 $x,y$ 积出圆盘面积，再对 $z$ 积分',
        commonError: '把截面面积写成 $\\pi R^{2}$（忘记随 $z$ 收缩为 $\\pi(R^{2}-z^{2})$），得到 $\\dfrac{2\\pi R^{5}}{3}$。',
        knowledgePoints: ['投影法与截面法的选择', '三重积分', '对称性在三重积分中的应用'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-10-4': {
    examples: [
      {
        id: 'te-tj-10-4-c2-1',
        sectionId: 'tj-10-4',
        label: '例 4',
        problem: '设球体 $\\Omega:x^{2}+y^{2}+z^{2}\\le R^{2}$ 的密度为 1，求它绕 $z$ 轴的转动惯量 $I_z$。',
        approach: ['转动惯量 $I_z=\\displaystyle\\iiint_\\Omega(x^{2}+y^{2})\\,dv$。', '利用球坐标或对称性化为径向积分。'],
        solution: [
          '$I_z=\\displaystyle\\iiint_\\Omega(x^{2}+y^{2})dv$。由对称性，$\\displaystyle\\iiint x^{2}dv=\\iiint y^{2}dv=\\iiint z^{2}dv=\\dfrac13\\iiint r^{2}dv$。',
          '故 $I_z=\\dfrac23\\displaystyle\\iiint_\\Omega r^{2}dv$。用球坐标：$\\displaystyle\\iiint_\\Omega r^{2}dv=\\int_0^{2\\pi}d\\theta\\int_0^{\\pi}\\sin\\varphi\\,d\\varphi\\int_0^{R}r^{4}dr=4\\pi\\cdot\\dfrac{R^{5}}{5}$。',
          '所以 $I_z=\\dfrac23\\cdot\\dfrac{4\\pi R^{5}}{5}=\\dfrac{8\\pi R^{5}}{15}$。',
          '若球的质量为 $M=\\dfrac{4\\pi R^{3}}{3}$，则 $I_z=\\dfrac25MR^{2}$，与均匀球体的标准结论一致。'
        ],
        answer: '$I_z=\\dfrac{8\\pi R^{5}}{15}=\\dfrac25MR^{2}$。',
        keyMethod: '转动惯量公式 + 球对称性 $\\iiint x^{2}=\\frac13\\iiint r^{2}$',
        commonError: '把 $I_z$ 的被积函数写成 $z^{2}$（那是绕 $x$ 或 $y$ 轴的转动惯量）；或球坐标体积元漏掉 $r^{2}\\sin\\varphi$。',
        knowledgePoints: ['质心、形心与转动惯量', '重积分的应用', '曲面面积的计算策略'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  }
}
