import type { Exercise } from '../types'

const s121: Exercise[] = [
  { id: 'q-tj-12-1-b1', sectionId: 'tj-12-1', difficulty: 'basic', kind: 'choice', stem: '级数 $\\sum u_n$ 收敛是指', options: ['通项趋于 $0$', '部分和数列有极限', '各项有限', '项数有限'], answer: 'B', analysis: ['级数收敛定义为部分和数列 $S_n=\\sum_{k=1}^n u_k$ 存在有限极限。'], source: '课程例题改编' },
  { id: 'q-tj-12-1-b2', sectionId: 'tj-12-1', difficulty: 'basic', kind: 'blank', stem: '级数收敛的必要条件是通项 $u_n\\to$____', answer: '0', answerLatex: '0', analysis: ['若 $\\sum u_n$ 收敛，则 $u_n=S_n-S_{n-1}\\to S-S=0$。'], source: '课程例题改编' },
  { id: 'q-tj-12-1-i1', sectionId: 'tj-12-1', difficulty: 'intermediate', kind: 'choice', stem: '通项趋于 $0$ 是级数收敛的____条件', options: ['充要', '必要非充分', '充分', '无关'], answer: 'B', analysis: ['收敛必通项趋于 $0$（必要）；但通项趋于 $0$ 未必收敛（如调和级数），故非充分。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-12-1-i2', sectionId: 'tj-12-1', difficulty: 'intermediate', kind: 'choice', stem: '调和级数 $\\sum\\dfrac{1}{n}$', options: ['绝对收敛', '发散', '条件收敛', '收敛'], answer: 'B', analysis: ['调和级数虽通项趋于 $0$，但部分和趋于无穷，是发散的典型反例。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-12-1-i3', sectionId: 'tj-12-1', difficulty: 'intermediate', kind: 'choice', stem: '首项 $a\\ne0$ 的几何级数 $a+\\sum_{n=1}^{\\infty}ar^n$ 收敛的充要条件是', options: ['$r=0$', '$|r|<1$', '$r=1$', '$|r|>1$'], answer: 'B', analysis: ['公比绝对值小于 $1$ 时几何级数收敛，和为 $\\dfrac{a}{1-r}$（首项 $a=0$ 时全零级数恒收敛，需单独列出）。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-12-1-i4', sectionId: 'tj-12-1', difficulty: 'intermediate', kind: 'blank', stem: '$\\sum\\limits_{n=0}^{\\infty}\\left(\\dfrac{1}{2}\\right)^n=$____', answer: '2', answerLatex: '2', analysis: ['几何级数 $a=1,r=\\dfrac{1}{2}$，和 $\\dfrac{1}{1-1/2}=2$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-12-1-a1', sectionId: 'tj-12-1', difficulty: 'advanced', kind: 'choice', stem: '收敛级数任意加括号后所得新级数', options: ['仍收敛（和不变）', '发散', '变号', '不定'], answer: 'A', analysis: ['加括号后的部分和是原部分和数列的子列，收敛数列的子列收敛于同一极限。'], source: '考研真题改编' },
  { id: 'q-tj-12-1-a2', sectionId: 'tj-12-1', difficulty: 'advanced', kind: 'choice', stem: '$\\sum\\limits_{n=0}^{\\infty}\\left(\\dfrac{1}{3}\\right)^n$ 等于', options: ['$\\dfrac{1}{2}$', '$3$', '$\\dfrac{2}{3}$', '$\\dfrac{3}{2}$'], answer: 'D', answerLatex: '\\dfrac{3}{2}', analysis: ['几何级数 $a=1,r=\\dfrac{1}{3}$，和 $\\dfrac{1}{1-1/3}=\\dfrac{3}{2}$。'], source: '考研真题改编' },
]

const s122: Exercise[] = [
  { id: 'q-tj-12-2-b1', sectionId: 'tj-12-2', difficulty: 'basic', kind: 'choice', stem: '正项级数收敛的充要条件是其部分和数列', options: ['无界', '振荡', '有界', '趋于 $0$'], answer: 'C', analysis: ['正项级数部分和单调递增，单调有界必收敛，故收敛 iff 部分和有界。'], source: '课程例题改编' },
  { id: 'q-tj-12-2-b2', sectionId: 'tj-12-2', difficulty: 'basic', kind: 'blank', stem: '$p$ 级数 $\\sum\\dfrac{1}{n^p}$ 收敛当且仅当 $p>$____', answer: '1', answerLatex: '1', analysis: ['$p>1$ 收敛，$p\\le1$ 发散（$p=1$ 即调和级数）。'], source: '课程例题改编' },
  { id: 'q-tj-12-2-i1', sectionId: 'tj-12-2', difficulty: 'intermediate', kind: 'choice', stem: '比值判别法：$\\lim\\dfrac{u_{n+1}}{u_n}=\\rho<1$，则正项级数', options: ['不定', '发散', '条件收敛', '收敛'], answer: 'D', analysis: ['$\\rho<1$ 收敛，$\\rho>1$ 发散，$\\rho=1$ 判别法失效。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-12-2-i2', sectionId: 'tj-12-2', difficulty: 'intermediate', kind: 'choice', stem: '根值判别法：$\\lim\\sqrt[n]{u_n}=\\rho<1$，则正项级数', options: ['振荡', '不定', '发散', '收敛'], answer: 'D', analysis: ['柯西根值判别法 $\\rho<1$ 收敛，$\\rho>1$ 发散，$\\rho=1$ 失效。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-12-2-i3', sectionId: 'tj-12-2', difficulty: 'intermediate', kind: 'choice', stem: '交错级数的莱布尼茨判别条件是', options: ['$u_n$ 为常数', '$u_n$ 单调递减且趋于 $0$', '$u_n$ 递增', '$u_n\\to1$'], answer: 'B', analysis: ['莱布尼茨定理：$u_n\\ge u_{n+1}$ 且 $u_n\\to0$，则交错级数 $\\sum(-1)^{n-1}u_n$ 收敛。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-12-2-i4', sectionId: 'tj-12-2', difficulty: 'intermediate', kind: 'blank', stem: '$\\sum\\dfrac{1}{n^2}$____（填「收敛」或「发散」）', answer: '收敛', accept: [], analysis: ['$p=2>1$ 的 $p$ 级数，收敛。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-12-2-a1', sectionId: 'tj-12-2', difficulty: 'advanced', kind: 'choice', stem: '绝对收敛的级数必', options: ['收敛', '发散', '不定', '条件收敛'], answer: 'A', analysis: ['$\\sum|u_n|$ 收敛可推出 $\\sum u_n$ 收敛（绝对收敛必收敛）。'], source: '考研真题改编' },
  { id: 'q-tj-12-2-a2', sectionId: 'tj-12-2', difficulty: 'advanced', kind: 'blank', stem: '$\\sum\\dfrac{(-1)^n}{n}$ 是____收敛（填「条件」或「绝对」）', answer: '条件', accept: [], analysis: ['由莱布尼茨判别法收敛，但 $\\sum\\dfrac{1}{n}$ 发散，故为条件收敛。'], source: '考研真题改编' },
]

const s123: Exercise[] = [
  { id: 'q-tj-12-3-b1', sectionId: 'tj-12-3', difficulty: 'basic', kind: 'choice', stem: '设幂级数 $\\sum a_n x^n$ 的收敛半径有限且大于零。它的收敛域是', options: ['任意集合', '全平面', '单点', '以 $0$ 为中心的区间'], answer: 'D', analysis: ['阿贝尔定理保证收敛域是以原点为中心、半径 $R$ 的区间（端点另行判定）。'], source: '课程例题改编' },
  { id: 'q-tj-12-3-b2', sectionId: 'tj-12-3', difficulty: 'basic', kind: 'blank', stem: '$\\sum x^n$ 的收敛半径 $R=$____', answer: '1', answerLatex: '1', analysis: ['$a_n=1$，$R=\\lim\\left|\\dfrac{a_n}{a_{n+1}}\\right|=1$。'], source: '课程例题改编' },
  { id: 'q-tj-12-3-i1', sectionId: 'tj-12-3', difficulty: 'intermediate', kind: 'choice', stem: '若 $\\lim\\left|\\dfrac{a_n}{a_{n+1}}\\right|=2$，则收敛半径 $R=$', options: ['$0$', '$\\infty$', '$2$', '$\\dfrac{1}{2}$'], answer: 'C', analysis: ['收敛半径公式 $R=\\lim\\left|\\dfrac{a_n}{a_{n+1}}\\right|=2$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-12-3-i2', sectionId: 'tj-12-3', difficulty: 'intermediate', kind: 'choice', stem: '幂级数在收敛区间内部', options: ['绝对收敛', '条件收敛', '不定', '发散'], answer: 'A', analysis: ['收敛区间内部（$|x-x_0|<R$）幂级数绝对收敛；端点处条件收敛、绝对收敛、发散三种情况均可能，须分别检验（如 $\\sum\\dfrac{x^n}{n^2}$ 在 $x=\\pm1$ 都绝对收敛）。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-12-3-i3', sectionId: 'tj-12-3', difficulty: 'intermediate', kind: 'blank', stem: '$\\sum\\dfrac{x^n}{n}$ 的收敛半径 $R=$____', answer: '1', answerLatex: '1', analysis: ['$a_n=\\dfrac{1}{n}$，$R=\\lim\\dfrac{n+1}{n}=1$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-12-3-i4', sectionId: 'tj-12-3', difficulty: 'intermediate', kind: 'choice', stem: '幂级数的和函数在收敛区间内', options: ['间断', '连续且可逐项求导、逐项积分', '不可导', '不可积'], answer: 'B', analysis: ['和函数在收敛区间内连续，且可逐项求导与逐项积分（半径不变）。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-12-3-a1', sectionId: 'tj-12-3', difficulty: 'advanced', kind: 'choice', stem: '$\\sum n!\\,x^n$ 的收敛半径 $R=$', options: ['$\\infty$', '$1$', '$2$', '$0$'], answer: 'D', analysis: ['$R=\\lim\\dfrac{n!}{(n+1)!}=\\lim\\dfrac{1}{n+1}=0$，仅在 $x=0$ 收敛。'], source: '考研真题改编' },
  { id: 'q-tj-12-3-a2', sectionId: 'tj-12-3', difficulty: 'advanced', kind: 'blank', stem: '$\\sum\\dfrac{x^n}{2^n}$ 的收敛半径 $R=$____', answer: '2', answerLatex: '2', analysis: ['$a_n=\\dfrac{1}{2^n}$，$R=\\lim\\dfrac{2^{n+1}}{2^n}=2$。'], source: '考研真题改编' },
]

const s124: Exercise[] = [
  { id: 'q-tj-12-4-b1', sectionId: 'tj-12-4', difficulty: 'basic', kind: 'choice', stem: '$e^x=\\sum\\limits_{n=0}^{\\infty}\\dfrac{x^n}{u}$，其中 $u$ 等于', options: ['$2^n$', '$n^2$', '$n!$', '$n$'], answer: 'C', answerLatex: 'n!', analysis: ['$e^x$ 的麦克劳林展开为 $\\sum\\dfrac{x^n}{n!}$，故 $u=n!$。'], source: '课程例题改编' },
  { id: 'q-tj-12-4-b2', sectionId: 'tj-12-4', difficulty: 'basic', kind: 'blank', stem: '$\\dfrac{1}{1-x}=\\sum x^n$ 成立的范围是 $|x|<$____', answer: '1', answerLatex: '1', analysis: ['几何级数展开在 $|x|<1$ 内成立。'], source: '课程例题改编' },
  { id: 'q-tj-12-4-i1', sectionId: 'tj-12-4', difficulty: 'intermediate', kind: 'choice', stem: '$\\sin x$ 麦克劳林展开的首项是', options: ['$x^2$', '$x$', '$\\dfrac{x^3}{6}$', '$1$'], answer: 'B', analysis: ['$\\sin x=x-\\dfrac{x^3}{3!}+\\dfrac{x^5}{5!}-\\cdots$，首项 $x$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-12-4-i2', sectionId: 'tj-12-4', difficulty: 'intermediate', kind: 'choice', stem: '$\\cos x$ 麦克劳林展开的首项是', options: ['$1$', '$0$', '$x^2$', '$x$'], answer: 'A', analysis: ['$\\cos x=1-\\dfrac{x^2}{2!}+\\dfrac{x^4}{4!}-\\cdots$，首项 $1$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-12-4-i3', sectionId: 'tj-12-4', difficulty: 'intermediate', kind: 'choice', stem: '$\\ln(1+x)$ 幂级数展开的收敛域是', options: ['$[-1,1]$', '$(-1,1)$', '$\\mathbb{R}$', '$(-1,1]$'], answer: 'D', analysis: ['$\\ln(1+x)=\\sum\\dfrac{(-1)^{n-1}x^n}{n}$，收敛域 $(-1,1]$（$x=1$ 收敛，$x=-1$ 发散）。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-12-4-i4', sectionId: 'tj-12-4', difficulty: 'intermediate', kind: 'choice', stem: '$e^x$ 展开式中 $x^2$ 项的系数为', options: ['$\\dfrac{1}{4}$', '$\\dfrac{1}{2}$', '$1$', '$2$'], answer: 'B', answerLatex: '\\dfrac{1}{2}', analysis: ['$x^2$ 项系数为 $\\dfrac{1}{2!}=\\dfrac{1}{2}$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-12-4-a1', sectionId: 'tj-12-4', difficulty: 'advanced', kind: 'choice', stem: '函数展开成幂级数的唯一性指', options: ['展开式唯一（即泰勒级数）', '不唯一', '不存在', '任意'], answer: 'A', analysis: ['若能展开成幂级数，则系数必为 $\\dfrac{f^{(n)}(0)}{n!}$，展开式唯一。'], source: '考研真题改编' },
  { id: 'q-tj-12-4-a2', sectionId: 'tj-12-4', difficulty: 'advanced', kind: 'blank', stem: '$\\dfrac{1}{1+x}=\\sum(-1)^n x^n$，其中 $x^2$ 项的系数为____', answer: '1', answerLatex: '1', analysis: ['$x^2$ 项系数 $(-1)^2=1$。'], source: '考研真题改编' },
]

const s125: Exercise[] = [
  { id: 'q-tj-12-5-b1', sectionId: 'tj-12-5', difficulty: 'basic', kind: 'choice', stem: '傅里叶级数用____展开函数', options: ['对数函数', '三角函数系', '指数函数', '幂函数'], answer: 'B', analysis: ['傅里叶级数以 $\\{1,\\cos nx,\\sin nx\\}$ 三角函数系展开周期函数。'], source: '课程例题改编' },
  { id: 'q-tj-12-5-b2', sectionId: 'tj-12-5', difficulty: 'basic', kind: 'blank', stem: '周期 $2\\pi$ 函数的傅里叶系数 $a_0=\\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)$____', answer: 'dx', accept: [], answerLatex: 'dx', analysis: ['$a_0=\\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\,dx$。'], source: '课程例题改编' },
  { id: 'q-tj-12-5-i1', sectionId: 'tj-12-5', difficulty: 'intermediate', kind: 'choice', stem: '奇函数的傅里叶级数只含', options: ['余弦项', '正弦项', '全部项', '常数项'], answer: 'B', analysis: ['奇函数 $a_n=0$，只含正弦项（正弦级数）。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-12-5-i2', sectionId: 'tj-12-5', difficulty: 'intermediate', kind: 'choice', stem: '偶函数的傅里叶级数只含', options: ['正弦项', '余弦项（含常数项）', '全部项', '$0$'], answer: 'B', analysis: ['偶函数 $b_n=0$，只含余弦项与常数项（余弦级数）。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-12-5-i3', sectionId: 'tj-12-5', difficulty: 'intermediate', kind: 'choice', stem: '狄利克雷收敛定理：在间断点处傅里叶级数收敛于', options: ['左右极限的平均值', '左极限', '$0$', '右极限'], answer: 'A', analysis: ['间断点处级数收敛于 $\\dfrac{f(x^-)+f(x^+)}{2}$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-12-5-i4', sectionId: 'tj-12-5', difficulty: 'intermediate', kind: 'blank', stem: '三角函数系 $\\{1,\\cos x,\\sin x,\\cdots\\}$ 在 $[-\\pi,\\pi]$ 上具有____性（填写性质名称）', answer: '正交', accept: [], analysis: ['不同三角函数乘积在 $[-\\pi,\\pi]$ 上积分为 $0$，即正交性，是系数公式的基础。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-12-5-a1', sectionId: 'tj-12-5', difficulty: 'advanced', kind: 'choice', stem: '傅里叶系数公式的推导基于三角函数系的', options: ['有界性', '周期性', '正交性', '连续性'], answer: 'C', analysis: ['利用正交性逐项积分可分离出各系数 $a_n,b_n$。'], source: '考研真题改编' },
  { id: 'q-tj-12-5-a2', sectionId: 'tj-12-5', difficulty: 'advanced', kind: 'blank', stem: '$f(x)=x$ 在 $[-\\pi,\\pi]$ 上的傅里叶级数只含____项（填「正弦」或「余弦」）', answer: '正弦', accept: [], analysis: ['$f(x)=x$ 是奇函数，$a_n=0$，只含正弦项。'], source: '考研真题改编' },
]

export const ch12: Exercise[] = [...s121, ...s122, ...s123, ...s124, ...s125]