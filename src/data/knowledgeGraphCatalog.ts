import { QUIZ_CHAPTERS } from './quiz-bank/chapters'

export interface KnowledgeConcept {
  id: string
  title: string
  prerequisites: string[]
  related: string[]
  quizTopics: string[]
}

type ConceptInput = Omit<KnowledgeConcept, 'prerequisites' | 'related' | 'quizTopics'> & {
  prerequisites?: string[]
  related?: string[]
  quizTopics?: string[]
}

/**
 * Canonical concept vocabulary shared by the three textbooks.  Prerequisites
 * are logical mathematical dependencies, not chapter adjacency.  Related
 * concepts are symmetrised below; they never imply a learning dependency.
 */
const CONCEPTS: ConceptInput[] = [
  { id: 'set-function', title: '集合、映射与函数', related: ['real-supremum', 'sequence-limit', 'function-limit'], quizTopics: ['函数定义域与值域', '函数的基本性质', '复合函数与反函数'] },
  { id: 'real-supremum', title: '实数、确界与完备性', prerequisites: ['set-function'] },
  { id: 'sequence-limit', title: '数列极限与收敛准则', prerequisites: ['set-function'], related: ['function-limit', 'series-basic'], quizTopics: ['数列极限', '极限存在准则'] },
  { id: 'function-limit', title: '函数极限', prerequisites: ['set-function'], related: ['sequence-limit', 'continuity', 'derivative'], quizTopics: ['函数极限'] },
  { id: 'limit-laws', title: '极限运算法则', prerequisites: ['function-limit'], related: ['limit-existence', 'improper-integral'], quizTopics: ['极限四则运算'] },
  { id: 'limit-existence', title: '极限存在准则与两个重要极限', prerequisites: ['function-limit'], related: ['limit-laws', 'infinitesimal-comparison'], quizTopics: ['两个重要极限', '极限存在准则'] },
  { id: 'infinitesimal', title: '无穷小与无穷大', prerequisites: ['function-limit'], related: ['infinitesimal-comparison', 'differential'], quizTopics: ['无穷小与无穷大'] },
  { id: 'infinitesimal-comparison', title: '无穷小的比较与等价替换', prerequisites: ['infinitesimal', 'limit-laws'], related: ['lhopital'], quizTopics: ['无穷小等价替换'] },
  { id: 'continuity', title: '函数连续性与间断', prerequisites: ['function-limit'], related: ['continuity-closed', 'derivative'], quizTopics: ['函数连续性', '间断点分类'] },
  { id: 'continuity-closed', title: '闭区间上连续函数的性质', prerequisites: ['continuity'], related: ['mvt', 'extrema'] , quizTopics: ['闭区间连续函数性质'] },
  { id: 'derivative', title: '导数与可导性', prerequisites: ['function-limit'], related: ['continuity', 'differential', 'left-right-derivative'], quizTopics: ['导数定义'] },
  { id: 'left-right-derivative', title: '左、右导数', prerequisites: ['derivative'], quizTopics: ['左右导数'] },
  { id: 'derivative-rules', title: '求导法则与基本导数公式', prerequisites: ['derivative'], related: ['chain-derivative', 'higher-derivative'], quizTopics: ['求导基本公式'] },
  { id: 'chain-derivative', title: '复合函数求导', prerequisites: ['derivative-rules'], related: ['implicit-derivative', 'parametric-derivative'], quizTopics: ['复合函数求导'] },
  { id: 'implicit-derivative', title: '隐函数求导', prerequisites: ['chain-derivative'], related: ['implicit-multivariate'], quizTopics: ['隐函数求导'] },
  { id: 'parametric-derivative', title: '参数方程求导', prerequisites: ['chain-derivative'], related: ['space-curve'], quizTopics: ['参数方程求导'] },
  { id: 'related-rates', title: '相关变化率', prerequisites: ['chain-derivative'], related: ['ode-modeling'] },
  { id: 'differential', title: '函数微分与微分法则', prerequisites: ['derivative'], related: ['differential-form', 'approximation', 'higher-differential'], quizTopics: ['微分及其应用'] },
  { id: 'differential-form', title: '一阶微分形式不变性', prerequisites: ['differential', 'chain-derivative'], related: ['approximation', 'chain-multivariate'] },
  { id: 'approximation', title: '微分的近似计算', prerequisites: ['differential'], related: ['taylor'], quizTopics: ['微分及其应用'] },
  { id: 'higher-derivative', title: '高阶导数', prerequisites: ['derivative-rules'], related: ['higher-differential', 'convexity', 'taylor'] , quizTopics: ['高阶导数'] },
  { id: 'higher-differential', title: '高阶微分', prerequisites: ['differential', 'higher-derivative'] },
  { id: 'mvt', title: '微分中值定理', prerequisites: ['derivative-rules', 'continuity-closed'], related: ['lhopital', 'taylor', 'monotonicity'], quizTopics: ['罗尔定理', '拉格朗日中值定理', '柯西中值定理'] },
  { id: 'lhopital', title: '洛必达法则', prerequisites: ['mvt'], related: ['infinitesimal-comparison'], quizTopics: ['洛必达法则'] },
  { id: 'taylor', title: '泰勒公式与多项式逼近', prerequisites: ['mvt', 'higher-derivative'], related: ['approximation', 'function-power-expansion'], quizTopics: [] },
  { id: 'monotonicity', title: '函数单调性', prerequisites: ['mvt'], related: ['extrema', 'graph-analysis', 'equation-approximation'] , quizTopics: ['函数单调性'] },
  { id: 'convexity', title: '曲线凹凸性与拐点', prerequisites: ['mvt', 'higher-derivative'], related: ['extrema', 'graph-analysis'] , quizTopics: ['凹凸性', '拐点'] },
  { id: 'extrema', title: '函数极值与最值', prerequisites: ['monotonicity'], related: ['convexity', 'graph-analysis', 'equation-approximation'] , quizTopics: ['极值与最值'] },
  { id: 'asymptotes', title: '函数渐近线', prerequisites: ['limit-laws', 'monotonicity'], related: ['graph-analysis'] , quizTopics: ['渐近线'] },
  { id: 'graph-analysis', title: '函数图像分析', prerequisites: ['monotonicity', 'convexity', 'extrema', 'asymptotes'], quizTopics: ['函数图像分析'] },
  { id: 'curvature', title: '平面曲线的曲率', prerequisites: ['derivative-rules', 'higher-derivative'], related: ['space-curve'] },
  { id: 'equation-approximation', title: '方程的近似解', prerequisites: ['monotonicity', 'extrema'], related: ['ode-numerical'] },
  { id: 'indefinite-integral', title: '原函数与不定积分', prerequisites: ['derivative', 'differential'], related: ['definite-integral', 'basic-antiderivatives'] , quizTopics: ['原函数与不定积分'] },
  { id: 'basic-antiderivatives', title: '基本积分公式', prerequisites: ['indefinite-integral', 'derivative-rules'], quizTopics: ['基本积分公式'] },
  { id: 'substitution-indefinite', title: '不定积分换元法', prerequisites: ['indefinite-integral', 'chain-derivative'], related: ['trigonometric-integral', 'irrational-integral'] , quizTopics: ['第一类换元积分法', '第二类换元积分法'] },
  { id: 'parts-indefinite', title: '不定积分分部积分法', prerequisites: ['indefinite-integral', 'derivative-rules'], related: ['parts-definite'] , quizTopics: ['分部积分法'] },
  { id: 'rational-integral', title: '有理函数积分', prerequisites: ['indefinite-integral'], quizTopics: ['有理函数积分'] },
  { id: 'trigonometric-integral', title: '三角函数积分', prerequisites: ['substitution-indefinite'], quizTopics: ['三角函数积分'] },
  { id: 'irrational-integral', title: '简单无理函数积分', prerequisites: ['substitution-indefinite'], quizTopics: ['简单无理函数积分'] },
  { id: 'definite-integral', title: '定积分的概念与性质', prerequisites: ['indefinite-integral', 'continuity'], related: ['fundamental-theorem', 'integral-element'] , quizTopics: [] },
  { id: 'fundamental-theorem', title: '微积分基本定理与 Newton-Leibniz 公式', prerequisites: ['definite-integral', 'indefinite-integral'], related: ['upper-limit-integral', 'parts-definite'] , quizTopics: [] },
  { id: 'upper-limit-integral', title: '变上限积分', prerequisites: ['definite-integral', 'fundamental-theorem'], related: ['fundamental-theorem'] },
  { id: 'substitution-definite', title: '定积分换元法', prerequisites: ['definite-integral', 'substitution-indefinite'], quizTopics: [] },
  { id: 'parts-definite', title: '定积分分部积分法', prerequisites: ['definite-integral', 'parts-indefinite'] },
  { id: 'improper-integral', title: '反常积分的概念与审敛', prerequisites: ['definite-integral', 'limit-laws'], related: ['improper-gamma', 'parameter-improper-integral'] },
  { id: 'improper-gamma', title: '反常积分审敛法与 Γ 函数', prerequisites: ['improper-integral'] },
  { id: 'integral-element', title: '定积分微元法', prerequisites: ['definite-integral'], related: ['integral-geometry', 'integral-physics'] },
  { id: 'integral-geometry', title: '定积分的几何应用', prerequisites: ['integral-element'], quizTopics: [] },
  { id: 'integral-physics', title: '定积分的物理应用', prerequisites: ['integral-element'] },
  { id: 'ode-basic', title: '微分方程的基本概念', prerequisites: ['derivative', 'differential'], related: ['ode-separable', 'ode-existence', 'ode-numerical'] },
  { id: 'ode-separable', title: '可分离变量微分方程', prerequisites: ['ode-basic', 'indefinite-integral'] },
  { id: 'ode-homogeneous', title: '齐次微分方程', prerequisites: ['ode-basic'] },
  { id: 'ode-linear-first', title: '一阶线性微分方程', prerequisites: ['ode-basic', 'indefinite-integral'], related: ['ode-constant-nonhomogeneous'] },
  { id: 'ode-modeling', title: '微分方程建模与类型识别', prerequisites: ['ode-basic'], related: ['related-rates'] },
  { id: 'ode-reducible', title: '可降阶的高阶微分方程', prerequisites: ['ode-basic', 'higher-derivative'] },
  { id: 'ode-linear-structure', title: '高阶线性微分方程通解结构', prerequisites: ['ode-basic'], related: ['ode-constant-homogeneous', 'ode-system'] },
  { id: 'ode-constant-homogeneous', title: '常系数齐次线性微分方程', prerequisites: ['ode-linear-structure', 'higher-derivative'], related: ['euler-equation'] },
  { id: 'ode-constant-nonhomogeneous', title: '常系数非齐次线性微分方程', prerequisites: ['ode-constant-homogeneous', 'ode-linear-first'] },
  { id: 'euler-equation', title: '欧拉方程', prerequisites: ['ode-basic', 'higher-derivative'], related: ['ode-constant-homogeneous'] },
  { id: 'ode-system', title: '常系数线性微分方程组', prerequisites: ['ode-linear-structure'] },
  { id: 'ode-numerical', title: '微分方程数值解', prerequisites: ['ode-basic'], related: ['equation-approximation'] },
  { id: 'ode-series', title: '微分方程的幂级数解法', prerequisites: ['ode-basic', 'function-series'] },
  { id: 'ode-existence', title: '微分方程解的存在唯一性', prerequisites: ['ode-basic'] },
  { id: 'vector-basic', title: '向量及其线性运算', prerequisites: ['set-function'], related: ['vector-products', 'coordinates'] },
  { id: 'vector-products', title: '数量积、向量积与混合积', prerequisites: ['vector-basic'], related: ['plane-equation', 'oriented-surface'] },
  { id: 'coordinates', title: '空间直角坐标与距离', prerequisites: ['vector-basic'], related: ['surface-equation', 'space-curve'] },
  { id: 'plane-equation', title: '平面方程', prerequisites: ['coordinates', 'vector-products'], related: ['line-equation'] },
  { id: 'line-equation', title: '空间直线方程', prerequisites: ['plane-equation'], related: ['space-curve'] },
  { id: 'surface-equation', title: '曲面方程', prerequisites: ['coordinates'], related: ['quadric', 'surface-area-integral'] },
  { id: 'space-curve', title: '空间曲线方程、切线与弧长', prerequisites: ['coordinates', 'vector-basic'], related: ['curvature', 'line-length-integral', 'multivariate-geometry'] },
  { id: 'quadric', title: '二次曲面', prerequisites: ['surface-equation', 'coordinates'] },
  { id: 'planar-sets', title: '平面点集与邻域', prerequisites: ['coordinates', 'function-limit'], related: ['multivariate-basic'] },
  { id: 'multivariate-basic', title: '多元函数的概念', prerequisites: ['planar-sets'], related: ['multivariate-limit', 'partial-derivative'] },
  { id: 'multivariate-limit', title: '多元函数极限', prerequisites: ['multivariate-basic', 'function-limit'], related: ['multivariate-continuity'] },
  { id: 'multivariate-continuity', title: '多元函数连续性', prerequisites: ['multivariate-limit'], related: ['partial-derivative'] },
  { id: 'partial-derivative', title: '偏导数', prerequisites: ['multivariate-continuity', 'derivative'], related: ['total-differential', 'directional-gradient'] },
  { id: 'total-differential', title: '全微分与可微性', prerequisites: ['partial-derivative', 'differential'], related: ['chain-multivariate', 'multivariate-geometry'] },
  { id: 'chain-multivariate', title: '多元复合函数求导与微分形式不变性', prerequisites: ['total-differential', 'chain-derivative'], related: ['implicit-multivariate', 'directional-gradient'] },
  { id: 'implicit-multivariate', title: '多元隐函数与逆函数存在定理', prerequisites: ['chain-multivariate', 'total-differential'], related: ['implicit-derivative'] },
  { id: 'multivariate-geometry', title: '多元微分的几何应用', prerequisites: ['total-differential', 'space-curve'], related: ['directional-gradient'] },
  { id: 'directional-gradient', title: '方向导数与梯度', prerequisites: ['partial-derivative', 'total-differential'], related: ['field-theory', 'multivariate-extrema'] },
  { id: 'multivariate-extrema', title: '多元函数极值', prerequisites: ['partial-derivative', 'total-differential'], quizTopics: [] },
  { id: 'multivariate-mvt-taylor', title: '多元微分中值定理与泰勒公式', prerequisites: ['total-differential', 'higher-derivative', 'taylor'] },
  { id: 'double-integral', title: '二重积分的概念与性质', prerequisites: ['definite-integral', 'total-differential'], related: ['double-integral-calculation', 'line-length-integral'] },
  { id: 'double-integral-calculation', title: '二重积分的计算与变量替换', prerequisites: ['double-integral'], related: ['triple-integral', 'multiple-integral-applications'] },
  { id: 'triple-integral', title: '三重积分', prerequisites: ['double-integral'], related: ['multiple-integral-applications'] },
  { id: 'multiple-integral-applications', title: '重积分的应用', prerequisites: ['double-integral-calculation', 'triple-integral'] },
  { id: 'line-length-integral', title: '对弧长的曲线积分', prerequisites: ['double-integral', 'space-curve'], related: ['line-coordinate-integral'] },
  { id: 'line-coordinate-integral', title: '对坐标的曲线积分', prerequisites: ['line-length-integral', 'vector-products'], related: ['green-theorem', 'gauss-stokes'] },
  { id: 'green-theorem', title: '格林公式及其应用', prerequisites: ['double-integral', 'line-coordinate-integral', 'partial-derivative'], related: ['gauss-stokes'] },
  { id: 'surface-area-integral', title: '对面积的曲面积分', prerequisites: ['double-integral', 'surface-equation'], related: ['oriented-surface'] },
  { id: 'oriented-surface', title: '双侧曲面与定向', prerequisites: ['surface-area-integral', 'vector-products'] },
  { id: 'surface-coordinate-integral', title: '对坐标的曲面积分', prerequisites: ['oriented-surface'], related: ['gauss-stokes'] },
  { id: 'gauss-stokes', title: '高斯公式与斯托克斯公式', prerequisites: ['surface-coordinate-integral', 'line-coordinate-integral', 'double-integral'], related: ['green-theorem', 'field-theory'] },
  { id: 'field-theory', title: '场论初步', prerequisites: ['directional-gradient', 'vector-products'], related: ['gauss-stokes'] },
  { id: 'series-basic', title: '常数项级数的概念与性质', prerequisites: ['sequence-limit'], related: ['positive-series', 'alternating-series', 'function-series'] },
  { id: 'positive-series', title: '正项级数审敛法', prerequisites: ['series-basic'], related: ['alternating-series', 'power-series'] },
  { id: 'alternating-series', title: '交错级数与任意项级数', prerequisites: ['series-basic'], related: ['positive-series', 'power-series'] },
  { id: 'function-series', title: '函数项级数与一致收敛', prerequisites: ['series-basic', 'function-limit'], related: ['power-series', 'fourier-series'] },
  { id: 'power-series', title: '幂级数及其收敛域', prerequisites: ['function-series'], related: ['positive-series', 'function-power-expansion'] },
  { id: 'function-power-expansion', title: '函数展开成幂级数与泰勒级数', prerequisites: ['power-series', 'taylor'], related: ['fourier-series'] },
  { id: 'fourier-series', title: '傅里叶级数、收敛性与展开', prerequisites: ['function-series', 'definite-integral'] },
  { id: 'parameter-normal-integral', title: '含参变量的正常积分', prerequisites: ['definite-integral', 'continuity', 'fundamental-theorem'] },
  { id: 'parameter-improper-integral', title: '含参变量的广义积分', prerequisites: ['parameter-normal-integral', 'improper-integral'] },
]

const VALID_TOPICS = new Set(QUIZ_CHAPTERS.flatMap(chapter => chapter.topics))
const byId = new Map(CONCEPTS.map(concept => [concept.id, concept]))
if (byId.size !== CONCEPTS.length) throw new Error('Duplicate canonical knowledge concept id')

const relatedById = new Map<string, Set<string>>()
for (const concept of CONCEPTS) {
  for (const prerequisite of concept.prerequisites ?? []) {
    if (!byId.has(prerequisite)) throw new Error(`Unknown prerequisite ${prerequisite} for ${concept.id}`)
  }
  for (const related of concept.related ?? []) {
    if (!byId.has(related)) throw new Error(`Unknown related concept ${related} for ${concept.id}`)
    if (!relatedById.has(concept.id)) relatedById.set(concept.id, new Set())
    if (!relatedById.has(related)) relatedById.set(related, new Set())
    relatedById.get(concept.id)!.add(related)
    relatedById.get(related)!.add(concept.id)
  }
}

for (const concept of CONCEPTS) {
  for (const topic of concept.quizTopics ?? []) {
    if (!VALID_TOPICS.has(topic)) throw new Error(`Unknown quiz topic ${topic} for ${concept.id}`)
  }
}

export const KNOWLEDGE_CONCEPTS: Record<string, KnowledgeConcept> = Object.fromEntries(
  CONCEPTS.map(concept => [concept.id, {
    id: concept.id,
    title: concept.title,
    prerequisites: [...(concept.prerequisites ?? [])],
    related: [...(relatedById.get(concept.id) ?? [])].sort(),
    quizTopics: [...(concept.quizTopics ?? [])],
  }]),
)

export function getKnowledgeConcept(id: string): KnowledgeConcept | undefined {
  return KNOWLEDGE_CONCEPTS[id]
}
