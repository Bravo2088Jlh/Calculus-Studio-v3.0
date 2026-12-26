import type { SolverCheckpoint } from '@/services/solverBridge'
import type { QuizQuestion } from './types'
import { math } from './examTemplateSupport'

function checkpoint(title: string, prompt: string, correct: string, wrong: string, why: string,
  idea: string, formula: string): SolverCheckpoint {
  return { title, prompt, options: [{ label: correct, correct: true }, { label: wrong, why }], hints: [idea,formula] }
}

/** Checkpoints keyed by mathematical structure, independently of the selected final option. */
export function quizCheckpoints(question: QuizQuestion): SolverCheckpoint[] | undefined {
  const p = question.parameters
  if (!p) return undefined
  const { a,b }=p
  switch (question.templateId) {
    case 'equiv-coefficient-v2':
      return [
        checkpoint('识别需要保留的阶数','一次项相消后，要保留到哪一阶才能求参数？','二阶','一阶',
          '一次项抵消，必须比较余下的二阶项。','先观察被减掉的线性项。',math('u='+a+'x')),
        checkpoint('确定对数二阶项','令 $u$ 等于对数内的一次项，哪一项是 $\\ln(1+u)$ 的二阶项？',
          math('-u^2/2'),math('u^2/2'),'对数函数在零点的二阶导数为负。','用二阶泰勒公式。',
          math('(\\ln(1+u))^{\\prime\\prime}=-1/(1+u)^2')),
      ]
    case 'implicit-second-v2':
      return [
        checkpoint('对隐式方程求导','将方程两边对 $x$ 求导并约去 $2$，结果是什么？',
          math(a+'x+yy^{\\prime}=0'),math(a+'x+y=0'),'对 $y^2$ 求导须乘内层导数 $y^{\\prime}$。',
          '把 $y$ 视为 $x$ 的函数。',math('(y^2)^{\\prime}=2yy^{\\prime}')),
        checkpoint('应用乘积法则','再求一次导数，$yy^{\\prime}$ 贡献哪些项？',
          math('(y^{\\prime})^2+yy^{\\prime\\prime}'),math('yy^{\\prime\\prime}'),'两个因子都随 $x$ 变化。',
          '对两个因子轮流求导。',math('(uv)^{\\prime}=u^{\\prime}v+uv^{\\prime}')),
      ]
    case 'extreme-box-v2': {
      const total=4*a+2*b, gate=2*b
      return [
        checkpoint('写出围栏约束','设垂直边长为 $x$，与墙平行的边长为 $y$。怎样写已用围栏的长度？',
          math('2x+y-'+gate+'='+total),math('2x+y+'+gate+'='+total),
          '留出的门口在平行边上，这段长度不消耗围栏。','先数清有几条边需要围栏。','两条垂直边，加上平行边扣除门口的长度。'),
        checkpoint('建立面积函数','消去 $y$ 后，哪一式给出面积？',
          math('S(x)=x('+ (total+gate) +'-2x)'),math('S(x)=x('+total+'-2x)'),
          '消元时要把门宽加回平行边长。','矩形面积是两边长的乘积。',math('S=xy')),
      ]
    }
    case 'int-parts-cycle-v2': {
      const bx=b===1?'x':b+'x'
      return [
        checkpoint('选择分部方式','沿两次分部积分的路径，若取 $dv=e^x\\,dx$，与之配对的 $u$ 是什么？',
          math('u='+a+'\\cos('+bx+')'),math('u='+a+'x\\cos('+bx+')'),
          '相乘后多出一个 $x$。','先把两个因子乘回原式。',math('u\\,dv='+a+'e^x\\cos('+bx+')\\,dx')),
        checkpoint('合并重新出现的原积分','连续分部两次后，若左侧收集同类积分，原积分的系数是多少？',
          math(String(1+b*b)),math(String(1-b*b)),
          '二次分部后余项中的原积分带负号，移到左边应相加。','追踪求导和分部公式产生的符号。',
          math('\\int u\\,dv=uv-\\int v\\,du')),
      ]
    }
    case 'limit-radical-v2':
      return [
        checkpoint('消去根式差','分子乘上哪个共轭式，可化为一次项？',
          math('\\sqrt{'+a*a+'+'+b+'x}+'+a),math('\\sqrt{'+a*a+'+'+b+'x}-'+a),
          '同一差式相乘是平方，和差相乘才得到平方差。','比较加号与减号的两个括号。',math('(u-v)(u+v)=u^2-v^2')),
        checkpoint('约去公因子','有理化且约去 $x$ 后，分母趋于什么数？',
          math(String(2*a)),math(String(a)),'根值和外面的常数都要保留。','分别对两项取极限。',
          math('\\sqrt{'+a*a+'}='+a)),
      ]
    case 'limit-cancellation-v2':
      return [
        checkpoint('识别消去的主项','分子减去了 $1+ax$。只保留根式的一阶近似能求出极限吗？',
          '不能，一阶近似与被减项相消。','可以，一阶近似的差为零，所以极限为零。',
          '分母也趋于零，而且分母含 $x^2$。需要确定分子二阶项的系数。',
          '比较根式的一阶项与分子后两项。',math('\\sqrt{1+2ax}=1+ax+O(x^2)')),
        checkpoint('平方差约去二阶因子','沿有理化路径，分子乘上共轭后得到哪一项？',
          math('-'+a*a+'x^2'),math(a*a+'x^2'),'展开后要减去整个平方，包括平方中的二次项。',
          '把 $1+ax$ 作为整体使用平方差。',math('(1+2ax)-(1+ax)^2')),
      ]
    case 'chain-nested-v2':
      return [
        checkpoint('识别最外层函数','从外向内求导，首先处理哪一层？','对数','正弦',
          '正弦在对数的真数里，先求对数对整个真数的导数。','先看包住整个表达式的函数。',math('(\\ln u)^{\\prime}=u^{\\prime}/u')),
        checkpoint('检查最内层斜率','计算 $x=0$ 处的导数时，正弦自变量的斜率是多少？',
          math('1'),math(String(b+1)),'二次项的导数含 $x$，代入零点后只剩一次项的系数。',
          '先求导，再代入零点。',math('(bx^2+x)^{\\prime}=2bx+1')),
      ]
    case 'chain-inverse-v2':
      return [
        checkpoint('求反函数的原像','要计算 $g^{\\prime}(1)$，先找哪个点？','找 $f(x)=1$ 的解 $x=0$。',
          '在原函数里直接取 $x=1$。','反函数的输入是原函数的输出。求 $f(x)=1$ 确定原函数的求导点。',
          '试着把零代入原函数。',math('f(g(1))=1')),
        checkpoint('由导数关系回到反函数','在原像处得到原函数导数后，还要做什么？',
          '取原函数导数的倒数。','直接使用原函数导数。',
          '对 $f(g(y))=y$ 求导得到两个导数的乘积为 $1$。',
          '核对原函数在原像处的导数是否为零。',math('f^{\\prime}(g(y))g^{\\prime}(y)=1')),
      ]
    case 'implicit-exponential-v2':
      return [
        checkpoint('展开乘积求导','把 $y$ 看成 $x$ 的函数。$ye^{ax}$ 求导后是什么？',
          math('y^{\\prime}e^{ax}+aye^{ax}'),math('y^{\\prime}e^{ax}'),'指数因子也依赖 $x$，需要保留其导数贡献。',
          '对两个因子轮流求导。',math('(uv)^{\\prime}=u^{\\prime}v+uv^{\\prime}')),
        checkpoint('按给定点代入','两边求导后，等式右侧为多少？',math('0'),math(String(b)),
          '等式右侧是常数，求导后为零。原等式的常数可以用于确定 $y(0)$。',
          '区分原等式和导数等式。',math('(b)^{\\prime}=0')),
      ]
    case 'int-sub-log-v2':
      return [
        checkpoint('观察分子和分母的关系','令 $u$ 等于整个分母，哪部分正好构成 $du$？',
          math('(2x+'+a+')\\,dx'),math('2x\\,dx'),'分母还含一次项，其导数是常数，不能略掉。',
          '逐项对分母求导。',math('d(x^2+ax+b)=(2x+a)\\,dx')),
        checkpoint('检查取对数的条件','题设限制分母为正。换元后的对数怎样写？',
          math('\\ln u+C'),math('\\ln(-u)+C'),'题设给出 $u>0$，所以 $-u$ 不能作为实对数的真数。',
          '先确定 $u$ 的符号，再选择写法。',math('\\int du/u=\\ln|u|+C')),
      ]
    case 'int-sub-exponential-v2':
      return [
        checkpoint('替换测度与剩余因子','令 $u=e^x$。原分子里的 $e^{2x}dx$ 化为什么？',
          math('u\\,du'),math('u^2\\,du'),'其中一个 $e^x$ 已并入 $du$，只剩一个 $u$ 在分子。',
          '把 $e^{2x}$ 拆成两个相同因子。',math('du=e^x\\,dx')),
        checkpoint('拆分换元后的分式','怎样拆分 $u/(u+b)$，使两项都能直接积分？',
          math('1-\\frac{b}{u+b}'),math('1+\\frac{b}{u+b}'),'要由分母 $u+b$ 减掉 $b$ 才能回到原分子。',
          '通分检查分子。',math('u=(u+b)-b')),
      ]
    case 'int-radical-circle-v2':
      return [
        checkpoint('限制三角换元区间','沿 $x=b\\sin t$ 换元，哪个区间给出一一对应且 $\\cos t>0$？',
          math('(-\\pi/2,\\pi/2)'),math('(0,\\pi)'),'在 $(0,\\pi)$ 内正弦重复取值，也取不到负的 $x/b$。',
          '需要覆盖 $-1<x/b<1$。',math('t=\\arcsin(x/b)')),
        checkpoint('处理根式的绝对值','代换后，题设条件下根式等于什么？',
          math('b\\cos t'),math('-b\\cos t'),'根号给出非负值。此区间的余弦为正，且题中 $b>0$。',
          '先保留绝对值，再根据区间确定符号。',math('\\sqrt{b^2\\cos^2 t}=b|\\cos t|')),
      ]
    case 'chain-quotient-v2':
      return [
        checkpoint('识别分子与分母的导数','在零点处，指数分子的导数是多少？',math(String(a)),math('1'),
          '还要乘指数内层的导数。','指数函数值与它的复合导数不同。',math('(e^{u})^{\\prime}=e^u u^{\\prime}')),
        checkpoint('应用商法则','分子和分母在零点的值均为 $1$。计算商的导数时，怎样组合两者的导数？',
          '分子导数减去分母导数。','两者的导数相加。','分母求导对应的乘积项带减号。',
          '先写商法则，再代入函数值。',math('(u/v)^{\\prime}=(u^{\\prime}v-uv^{\\prime})/v^2')),
      ]
    case 'int-rational-linear-v2':
      return [
        checkpoint('拆成部分分式','通分验证后，哪一组部分分式还原原式？',
          math('\\frac{'+a+'}{x}-\\frac{'+a+'}{x+'+b+'}'),math('\\frac{'+a+'}{x}+\\frac{'+a+'}{x+'+b+'}'),
          '加法会在通分后的分子中留下含 $x$ 的项。','试着令两个常数分子互为相反数。','通分后一次项应消去。'),
        checkpoint('检查定义域','逐项积分后，写对数时要如何处理定义域？',
          '保留绝对值，且在每个连通区间上分别加积分常数。','可直接取对数，整个定义域共用同一个常数。',
          '一次因子可能为负，极点还会把定义域分成不同区间。','先找分母的两个零点。',math('\\int du/u=\\ln|u|+C')),
      ]
    default:
      return undefined
  }
}
