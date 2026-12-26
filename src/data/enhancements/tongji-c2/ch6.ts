import type { SectionEnhancementMap } from '../types'

export const tjC2Ch6: SectionEnhancementMap = {
  'tj-6-1': {
    examples: [
      {
        id: 'te-tj-6-1-c2-1',
        sectionId: 'tj-6-1',
        label: '例 2',
        problem: '一细杆位于 $x$ 轴上，占据区间 $0\\le x\\le 2$（长度单位：m），其线密度为 $\\rho(x)=1+\\dfrac{x}{2}$（单位：kg/m）。用元素法求细杆的质量。',
        approach: [
          '质量对区间具有可加性，可用元素法：在 $x$ 处取长度元素 $[x,x+dx]$，以该处的密度近似代替小段上的密度。',
          '写出质量微元 $dm=\\rho(x)\\,dx$，再在 $[0,2]$ 上积分。'
        ],
        solution: [
          '取积分变量 $x\\in[0,2]$。在任一小区间 $[x,x+dx]$ 上，杆长很小，密度近似为常数 $\\rho(x)$，故质量微元 $dm=\\rho(x)\\,dx=\\left(1+\\dfrac{x}{2}\\right)dx$。',
          '积分得 $m=\\displaystyle\\int_0^2\\left(1+\\dfrac{x}{2}\\right)dx=\\left[x+\\dfrac{x^2}{4}\\right]_0^2=2+1=3$。',
          '检验：密度由 $\\rho(0)=1$ 线性增大到 $\\rho(2)=2$，平均密度为 $\\dfrac{1+2}{2}=1.5$，乘以杆长 2 得 3，与积分结果一致。'
        ],
        answer: '$m=3\\ \\mathrm{kg}$。',
        keyMethod: '元素法三步：选变量定区间→写微元 $dm=\\rho(x)dx$→积分',
        commonError: '把密度当成常数（如取端点值 $\\rho(2)=2$ 得 $m=4$），忽略了密度随位置变化；微元必须用 $x$ 处的密度写出。',
        knowledgePoints: ['元素法的思想与步骤', '定积分的元素法'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-6-2': {
    examples: [
      {
        id: 'te-tj-6-2-c2-1',
        sectionId: 'tj-6-2',
        label: '例 5',
        problem: '求由曲线 $y=\\ln x$、直线 $x=e$ 及 $x$ 轴所围图形的面积。',
        approach: ['先确定边界：$y=\\ln x$ 与 $x$ 轴交于 $(1,0)$，图形位于 $1\\le x\\le e$。', '面积元素 $dA=\\ln x\\,dx$（因 $\\ln x\\ge0$），积分求面积。'],
        solution: [
          '由 $\\ln x=0$ 得交点 $x=1$；所求区域为 $1\\le x\\le e$ 上曲线 $y=\\ln x$ 与 $x$ 轴之间的曲边梯形。',
          '$A=\\displaystyle\\int_1^e\\ln x\\,dx=\\left[x\\ln x-x\\right]_1^e=(e-e)-(0-1)=1$。',
          '面积为 1。'
        ],
        answer: '$1$。',
        keyMethod: '确定积分区间后用 $\\int_1^e\\ln x\\,dx$ 求曲边梯形面积',
        commonError: '把积分下限误取为 0（$\\ln x$ 在 0 处无定义），或把区间取成 $[0,e]$。',
        knowledgePoints: ['平面图形的面积', '面积与体积计算中的对称性与分段', '定积分的元素法'],
        source: '同济第七版·C.2 深度扩充'
      },
      {
        id: 'te-tj-6-2-c2-2',
        sectionId: 'tj-6-2',
        label: '例 6',
        problem: '求曲线 $y=\\sin x$（$0\\le x\\le\\pi$）与 $x$ 轴所围图形绕 $x$ 轴旋转所得旋转体的体积。',
        approach: ['用圆盘法：$V=\\pi\\int_0^{\\pi}\\sin^{2}x\\,dx$。', '用半角公式降次积分。'],
        solution: [
          '绕 $x$ 轴旋转，旋转体在 $x$ 处的截面是半径 $|\\sin x|$ 的圆盘，故 $V=\\pi\\displaystyle\\int_0^{\\pi}\\sin^{2}x\\,dx$。',
          '$\\sin^{2}x=\\dfrac{1-\\cos2x}{2}$，于是 $V=\\pi\\displaystyle\\int_0^{\\pi}\\dfrac{1-\\cos2x}{2}dx=\\pi\\cdot\\dfrac{\\pi}{2}=\\dfrac{\\pi^{2}}{2}$。'
        ],
        answer: '$\\dfrac{\\pi^{2}}{2}$。',
        keyMethod: '圆盘法 $V=\\pi\\int_a^b f^{2}(x)dx$，配合半角公式降次',
        commonError: '把 $\\int_0^{\\pi}\\sin^{2}x\\,dx$ 当成 0（正弦在一个周期内正负相消），实际 $\\sin^{2}x\\ge0$ 不会相消。',
        knowledgePoints: ['体积与弧长', '旋转体体积的三种模型', '元素法的思想与步骤'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-6-3': {
    examples: [
      {
        id: 'te-tj-6-3-c2-1',
        sectionId: 'tj-6-3',
        label: '例 4',
        problem: '一均匀细杆长为 $l$、质量为 $M$，在杆的延长线上距杆近端为 $a$ 处有一质量为 $m$ 的质点。求杆对质点的引力。',
        approach: ['取杆的近端为原点、杆所在直线为 $x$ 轴，质点位于 $x=-a$。', '取长度元素 $dx$，其质量 $dM=\\rho\\,dx$，$\\rho=M/l$，对质点的引力 $dF=G\\dfrac{m\\,dM}{(a+x)^{2}}$。'],
        solution: [
          '杆上 $x$ 处到质点的距离为 $a+x$（$0\\le x\\le l$），方向沿杆指向质点。',
          '$F=\\displaystyle\\int_0^{l}G\\dfrac{m\\rho\\,dx}{(a+x)^{2}}=Gm\\rho\\left[-\\dfrac{1}{a+x}\\right]_0^{l}=Gm\\rho\\left(\\dfrac1a-\\dfrac{1}{a+l}\\right)$。',
          '代入 $\\rho=\\dfrac{M}{l}$，得 $F=\\dfrac{GmM}{l}\\cdot\\dfrac{l}{a(a+l)}=\\dfrac{GmM}{a(a+l)}$，方向沿杆指向质点。',
          '量纲检验：$GmM$ 为力乘长度平方，除以长度平方仍为力，量纲正确；当 $l\\to0$ 时 $F\\to GmM/a^{2}$，退化为质点间万有引力。'
        ],
        answer: '$F=\\dfrac{GmM}{a(a+l)}$，方向沿杆指向质点。',
        keyMethod: '取长度元素求 $dF$ 再积分，并用 $l\\to0$ 的极限核验',
        commonError: '把到质点的距离写成 $x$ 而不是 $a+x$；或忘记 $\\rho=M/l$ 而把结果写成 $Gm\\rho/a$ 量纲不对。',
        knowledgePoints: ['引力计算中的矢量分解与对称性', '功、压力与引力的微元', '物理应用解题步骤与量纲检验'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  }
}
