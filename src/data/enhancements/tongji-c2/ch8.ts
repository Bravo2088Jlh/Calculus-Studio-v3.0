import type { SectionEnhancementMap } from '../types'

export const tjC2Ch8: SectionEnhancementMap = {
  'tj-8-1': {
    examples: [
      {
        id: 'te-tj-8-1-c2-1',
        sectionId: 'tj-8-1',
        label: '例 4',
        problem: '设 $M$、$N$ 分别是四边形 $ABCD$ 的对角线 $AC$、$BD$ 的中点。用向量证明：四边形 $ABCD$ 是平行四边形当且仅当 $M$ 与 $N$ 重合。',
        approach: ['取任意原点 $O$，用位置向量 $\\vec{OA},\\vec{OB},\\vec{OC},\\vec{OD}$ 表示 $M$、$N$。', '把“平行四边形”翻译为 $\\vec{AB}=\\vec{DC}$。'],
        solution: [
          '记 $\\vec{OA}=\\vec a$，$\\vec{OB}=\\vec b$，$\\vec{OC}=\\vec c$，$\\vec{OD}=\\vec d$。则 $\\vec{OM}=\\dfrac{\\vec a+\\vec c}{2}$，$\\vec{ON}=\\dfrac{\\vec b+\\vec d}{2}$。',
          '$ABCD$ 是平行四边形 $\\iff\\vec{AB}=\\vec{DC}\\iff\\vec b-\\vec a=\\vec c-\\vec d\\iff\\vec a+\\vec c=\\vec b+\\vec d$。',
          '而 $\\vec a+\\vec c=\\vec b+\\vec d\\iff\\dfrac{\\vec a+\\vec c}{2}=\\dfrac{\\vec b+\\vec d}{2}\\iff\\vec{OM}=\\vec{ON}\\iff M$ 与 $N$ 重合。',
          '故命题成立。'
        ],
        answer: '证明见解析：对角线互相平分 $\\iff$ 平行四边形。',
        keyMethod: '位置向量表示中点，把几何条件翻译为向量等式',
        commonError: '把“对角线互相平分”与“对角线相等”混淆；相等不能推出平行四边形（等腰梯形也对角线相等）。',
        knowledgePoints: ['用向量证明几何命题', '两点确定的向量与向量的坐标分解', '共线、共面与三点共线的判定'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-8-2': {
    examples: [
      {
        id: 'te-tj-8-2-c2-1',
        sectionId: 'tj-8-2',
        label: '例 5',
        problem: '设 $\\vec a=(1,0,1)$，$\\vec b=(1,1,2)$，$\\vec c=(0,1,3)$。求以 $\\vec a,\\vec b,\\vec c$ 为棱的平行六面体的体积。',
        approach: ['平行六面体体积等于混合积的绝对值 $|[\\vec a\\,\\vec b\\,\\vec c]|$。', '先算 $\\vec b\\times\\vec c$，再与 $\\vec a$ 作数量积。'],
        solution: [
          '$\\vec b\\times\\vec c=\\begin{vmatrix}\\vec i&\\vec j&\\vec k\\\\1&1&2\\\\0&1&3\\end{vmatrix}=(3-2,\\,0-3,\\,1-0)=(1,-3,1)$。',
          '$[\\vec a\\,\\vec b\\,\\vec c]=\\vec a\\cdot(\\vec b\\times\\vec c)=1\\cdot1+0\\cdot(-3)+1\\cdot1=2$。',
          '体积 $V=|2|=2$。'
        ],
        answer: '$V=2$。',
        keyMethod: '混合积的绝对值等于平行六面体体积',
        commonError: '把混合积算成 $\\vec a\\cdot(\\vec b\\cdot\\vec c)$（数量积的结果是数，不能再点乘向量）。',
        knowledgePoints: ['混合积的性质与体积公式', '混合积', '向量积的坐标式与拉格朗日恒等式'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-8-3': {
    examples: [
      {
        id: 'te-tj-8-3-c2-1',
        sectionId: 'tj-8-3',
        label: '例 4',
        problem: '求过三点 $A(1,0,-1)$、$B(0,2,1)$、$C(2,1,0)$ 的平面方程。',
        approach: ['求平面内两个不共线向量 $\\vec{AB}$、$\\vec{AC}$。', '法向量取 $\\vec n=\\vec{AB}\\times\\vec{AC}$，再用点法式。'],
        solution: [
          '$\\vec{AB}=(-1,2,2)$，$\\vec{AC}=(1,1,1)$，二者不成比例，三点不共线。',
          '$\\vec n=\\vec{AB}\\times\\vec{AC}=\\begin{vmatrix}\\vec i&\\vec j&\\vec k\\\\-1&2&2\\\\1&1&1\\end{vmatrix}=(2-2,\\,2-(-1),\\,-1-2)=(0,3,-3)$，取 $\\vec n=(0,1,-1)$。',
          '由点 $A(1,0,-1)$ 得平面方程 $0(x-1)+1(y-0)-1(z+1)=0$，即 $y-z-1=0$。',
          '代入 $B$、$C$ 检验：$2-1-1=0$，$1-0-1=0$，均满足。'
        ],
        answer: '$y-z-1=0$。',
        keyMethod: '两点差得平面内向量，叉积得法向量，点法式写方程',
        commonError: '$\\vec{AB}\\times\\vec{AC}$ 的中间分量符号写错（第二分量为 $z_1x_2-x_1z_2$）；写完不代点检验。',
        knowledgePoints: ['求平面方程的常用设法', '平面的方程', '平面一般式的特殊位置'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-8-4': {
    cards: [
      {
        id: 'tc-tj-8-4-c2-1',
        sectionId: 'tj-8-4',
        kind: 'method',
        title: '直线与平面平行、垂直的判定',
        brief: '设直线方向向量 $\\vec s$、平面法向量 $\\vec n$：$L\\parallel\\Pi\\iff\\vec s\\cdot\\vec n=0$ 且直线上有点不在 $\\Pi$ 内；$L\\perp\\Pi\\iff\\vec s\\parallel\\vec n$。',
        body: [
          '直线与平面的位置关系只有三种：相交、平行、直线在平面内。$\\vec s\\cdot\\vec n=0$ 只能说明方向“不穿过”平面，既可能是平行，也可能是整条直线在平面内；必须再取直线上一点代入平面方程检验。',
          '垂直的判定更简单：$\\vec s\\parallel\\vec n$，即 $\\vec s=\\lambda\\vec n$。此时直线必与平面相交（只要方向向量非零）。',
          '两平面平行 $\\iff\\vec n_1\\parallel\\vec n_2$；两平面垂直 $\\iff\\vec n_1\\cdot\\vec n_2=0$。两直线平行 $\\iff\\vec s_1\\parallel\\vec s_2$；两直线垂直 $\\iff\\vec s_1\\cdot\\vec s_2=0$。',
          '当直线与平面平行时，距离等于直线上任一点 $P_0$ 到平面的距离 $d=\\dfrac{|\\vec n\\cdot\\vec{AP_0}|}{|\\vec n|}$（$A$ 为平面上一已知点）。'
        ],
        formulas: [
          'L\\parallel\\Pi:\\ \\vec s\\cdot\\vec n=0;\\qquad L\\perp\\Pi:\\ \\vec s=\\lambda\\vec n;\\qquad d=\\frac{|\\vec n\\cdot\\vec{AP_0}|}{|\\vec n|}'
        ],
        tips: [
          '先由 $\\vec s\\cdot\\vec n=0$ 判断“平行或含于”，再用点代入区分。',
          '求过直线且垂直/平行于已知平面的平面时，法向量由 $\\vec s\\times\\vec n_0$ 或直接取 $\\vec n_0$ 得到。'
        ],
        tags: ['core'],
        source: '同济第七版·C.2 深度扩充'
      }
    ],
    examples: [
      {
        id: 'te-tj-8-4-c2-1',
        sectionId: 'tj-8-4',
        label: '例 4',
        problem: '求点 $P(0,1,0)$ 到直线 $L:\\dfrac{x-1}{1}=\\dfrac{y}{1}=\\dfrac{z}{1}$ 的距离，并求垂足。',
        approach: ['取直线上点 $P_0(1,0,0)$ 与方向向量 $\\vec s=(1,1,1)$。', '距离 $d=\\dfrac{|\\vec{P_0P}\\times\\vec s|}{|\\vec s|}$；垂足用投影公式求。'],
        solution: [
          '$\\vec{P_0P}=(-1,1,0)$，$\\vec s=(1,1,1)$。$\\vec{P_0P}\\times\\vec s=\\begin{vmatrix}\\vec i&\\vec j&\\vec k\\\\-1&1&0\\\\1&1&1\\end{vmatrix}=(1,\\,1,\\,-2)$。',
          '$|\\vec{P_0P}\\times\\vec s|=\\sqrt{1+1+4}=\\sqrt6$，$|\\vec s|=\\sqrt3$，故 $d=\\dfrac{\\sqrt6}{\\sqrt3}=\\sqrt2$。',
          '垂足 $Q=P_0+t\\vec s$，其中 $t=\\dfrac{\\vec{P_0P}\\cdot\\vec s}{|\\vec s|^{2}}=\\dfrac{-1+1+0}{3}=0$，故垂足为 $Q(1,0,0)$。',
          '检验：$\\vec{QP}=(-1,1,0)$ 与 $\\vec s$ 的点积为 $-1+1+0=0$，确为垂线方向。'
        ],
        answer: '$d=\\sqrt2$，垂足为 $(1,0,0)$。',
        keyMethod: '叉积求点到直线距离，投影求垂足并用点积检验',
        commonError: '距离公式中漏除以 $|\\vec s|$，或把 $\\vec{P_0P}$ 写成 $\\vec{PP_0}$ 导致投影参数符号反了。',
        knowledgePoints: ['夹角与点到直线的距离', '空间直线的方程', '线面平行、垂直的判定'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-8-5': {
    examples: [
      {
        id: 'te-tj-8-5-c2-1',
        sectionId: 'tj-8-5',
        label: '例 4',
        problem: '用截痕法讨论曲面 $z=\\dfrac{x^{2}}{4}-\\dfrac{y^{2}}{9}$ 的类型。',
        approach: ['分别用平行于坐标面的平面去截，观察截线类型随参数的变化。', '由截线从两条相交直线变为双曲线判断曲面类型。'],
        solution: [
          '令 $z=0$：$\\dfrac{x^{2}}{4}=\\dfrac{y^{2}}{9}$，即 $y=\\pm\\dfrac32x$，截线是两条相交直线。',
          '令 $z=h>0$：$\\dfrac{x^{2}}{4h}-\\dfrac{y^{2}}{9h}=1$，是实轴沿 $x$ 方向的双曲线。',
          '令 $z=h<0$：$\\dfrac{y^{2}}{-9h}-\\dfrac{x^{2}}{-4h}=1$，是实轴沿 $y$ 方向的双曲线。',
          '用 $x=x_0$ 或 $y=y_0$ 截得抛物线。截线含两条相交直线且沿两个方向分别开口，故曲面为双曲抛物面（马鞍面）。'
        ],
        answer: '双曲抛物面（马鞍面）。',
        keyMethod: '截痕法：水平截线由两条相交直线过渡为两族双曲线，竖直截线为抛物线',
        commonError: '把 $z=0$ 截出的两条相交直线误认为“退化”，从而误判为双叶双曲面；双叶双曲面 $z=0$ 无截线。',
        knowledgePoints: ['截痕法识别二次曲面', '二次曲面标准方程', '曲面方程的概念'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-8-6': {
    examples: [
      {
        id: 'te-tj-8-6-c2-1',
        sectionId: 'tj-8-6',
        label: '例 4',
        problem: '曲线 $C$ 是球面 $x^{2}+y^{2}+z^{2}=4$ 与平面 $y=x$ 的交线。求 $C$ 在 $xOy$ 面与 $xOz$ 面上的投影曲线。',
        approach: ['投影到 $xOy$ 面：消去 $z$，并保留 $y=x$ 与球面给出的范围。', '投影到 $xOz$ 面：消去 $y$，把 $y=x$ 代入球面方程。'],
        solution: [
          '在 $xOy$ 面上：由 $y=x$ 与 $x^{2}+y^{2}\\le4$（球面投影的范围）得 $2x^{2}\\le4$，即 $|x|\\le\\sqrt2$。',
          '故投影曲线为线段 $y=x$（$-\\sqrt2\\le x\\le\\sqrt2$，$z=0$）。',
          '在 $xOz$ 面上：把 $y=x$ 代入球面方程，得 $2x^{2}+z^{2}=4$，即 $\\dfrac{x^{2}}{2}+\\dfrac{z^{2}}{4}=1$。',
          '这是 $xOz$ 面上的椭圆（整条闭曲线），因为对每个满足该椭圆的 $(x,z)$，取 $y=x$ 即可回到 $C$ 上。'
        ],
        answer: '$xOy$ 面：线段 $y=x$，$|x|\\le\\sqrt2$；$xOz$ 面：椭圆 $2x^{2}+z^{2}=4$。',
        keyMethod: '消元得投影柱面，再用原曲面的范围截取投影曲线',
        commonError: '在 $xOy$ 面只写 $y=x$ 而漏掉 $|x|\\le\\sqrt2$ 的限制，把线段误写成整条直线。',
        knowledgePoints: ['投影柱面与投影曲线', '空间曲线与投影', '投影计算中的范围与增根'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  }
}
