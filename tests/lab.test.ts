import test from 'node:test'
import assert from 'node:assert/strict'
import { mustParse } from '@/lab/math/parser'
import { derivativeAt, evalNode, jetOf } from '@/lab/math/core'
import { estimateLimit, estimateOneSidedLimit, fmtFixed, riemannSum } from '@/lab/math/numeric'
import { findEquilibria, integrateOde } from '@/lab/math/ode'
import { LAB_DEFS } from '@/lab/engine/registry'
import { derivativeLab } from '@/lab/labs/derivative'
import { integralLab } from '@/lab/labs/integral'
import { limitLab } from '@/lab/labs/limit'
import { taylorLab } from '@/lab/labs/taylor'
import { multivariableLab } from '@/lab/labs/multivariable'
import { odeLab } from '@/lab/labs/ode'
import type { LabContext, VerifyTask } from '@/lab/engine/types'

const parse = mustParse
const near = (actual: number, expected: number, tolerance = 1e-8) => assert(Math.abs(actual - expected) <= tolerance, `${actual} != ${expected}`)

function context(id: string, presetId: string, num: Record<string, number>, seed = 1): LabContext {
  const lab = LAB_DEFS.find((item) => item.id === id)!
  const preset = lab.presets.find((item) => item.id === presetId)!
  return { preset, num: { ...lab.defaults.num, ...num }, sel: { ...lab.defaults.sel }, flag: { ...lab.defaults.flag }, seed }
}

test('科学计数法与表达式定义域正确传播', () => {
  near(evalNode(parse('1e3'), 0), 1000)
  near(evalNode(parse('1e-3'), 0), 0.001)
  assert(Number.isNaN(evalNode(parse('1/x'), 0)))
  assert(Number.isNaN(evalNode(parse('sqrt(x)'), -1)))
  assert(Number.isNaN(evalNode(parse('ln(x)'), 0)))
  assert(Number.isNaN(evalNode(parse('(-1)^(1/2)'), 0)))
})

test('abs 零点按左右导数与首非零系数判定', () => {
  assert(Number.isNaN(derivativeAt(parse('abs(x)'), 0)))
  near(derivativeAt(parse('abs(x^2)'), 0), 0)
  near(derivativeAt(parse('1/(x+1e-16)'), 0), -1e32)
  near(jetOf(parse('abs(x^2)'), 0, 2)[2], 1)
})

test('单侧极限识别定义域端点、慢收敛与跳跃', () => {
  near(estimateOneSidedLimit(parse('sqrt(x)'), 0, 'right')!, 0, 1e-5)
  assert.equal(estimateOneSidedLimit(parse('sqrt(x)'), 0, 'left'), null)
  near(estimateOneSidedLimit(parse('x^x'), 0, 'right')!, 1, 1e-5)
  near(estimateOneSidedLimit(parse('atan(1/x)'), 0, 'left')!, -Math.PI / 2, 1e-5)
  near(estimateOneSidedLimit(parse('atan(1/x)'), 0, 'right')!, Math.PI / 2, 1e-5)
  assert.equal(estimateLimit(parse('atan(1/x)'), 0), null)
  assert.notEqual(estimateOneSidedLimit(parse('1/x'), 0.001, 'right'), 1000)
})

test('黎曼和遇到无定义样本返回 NaN', () => {
  const sum = riemannSum(parse('1/x'), -1, 1, 4, 'left')
  assert(Number.isNaN(sum.sum))
  assert(Number.isNaN(sum.totalArea))
})

test('极限验证区分定义域端点、溢出与可去间断', () => {
  const verify = (preset: string, a: number) => limitLab.verify(context('limit', preset, { a, d: 0.01 }))
  const exp = verify('expInv', 0)
  assert.equal(exp.options?.find(option => option.key === exp.answer)?.label, '极限不存在')
  assert(exp.explain.some(line => line.includes('右侧有定义并趋于正无穷')))
  const sqrt = verify('sqrt0', 0)
  assert.equal(sqrt.options?.find(option => option.key === sqrt.answer)?.label, '约 0.0000')
  const cosine = verify('oneMinusCos', 0)
  assert.equal(cosine.options?.find(option => option.key === cosine.answer)?.label, '约 0.5000')
})

test('积分验证按实际误差判定加密后可能变差', () => {
  const ctx = context('integral', 'square', { a: -2, b: 2.2, n: 7 })
  const task = integralLab.verify({ ...ctx, sel: { ...ctx.sel, method: 'left' } })
  assert.equal(task.options?.find(option => option.key === task.answer)?.label, '黎曼和反而偏离更远')
  assert(task.explain[0].includes('0.063000'))
})

test('ODE 爆破与精确解越界不会伪装为成功', () => {
  const blowup = integrateOde({ dimension: 1, f: (_x, y) => y * y }, { x: 0, y: 1 }, 2, 100, 'forward')
  assert.equal(blowup.forwardReachedEnd, false)
  assert(blowup.final.x < 2)
  const pole = integrateOde({ dimension: 1, f: (_x, y) => -1 / y, exact: (_initial, elapsed) => elapsed > 0.5 ? { x: elapsed, y: NaN } : { x: elapsed, y: Math.sqrt(1 - 2 * elapsed) } }, { x: 0, y: 1 }, 1, 100, 'forward')
  assert.equal(pole.forwardReachedEnd, false)
})

test('标量平衡点检测偶重根且不把微小常函数误判为平衡', () => {
  const roots = findEquilibria({ dimension: 1, autonomous: true, f: (_x, y) => (y - 0.300123) ** 2 }, [-1, 1], [0, 1])
  assert(roots.some((point) => Math.abs(point.y - 0.300123) < 1e-6))
  assert.equal(findEquilibria({ dimension: 1, autonomous: true, f: () => 1e-12 }, [-1, 1], [0, 1]).length, 0)
})

test('反向积分的公式、读数和验证保持定向符号', () => {
  const ctx = context('integral', 'square', { a: 1, b: 0, n: 8 })
  const output = integralLab.build(ctx)
  near(Number(output.readouts[0].items.find((item) => item.label === '参考值')!.value), -1 / 3, 1e-6)
  assert(output.formulas.some((line) => line.latex.includes('-0.333333')))
  assert(output.notes.some((note) => note.title === '上下限顺序'))
})

test('不可导与定义域外状态不会生成有限切线或零误差比例题', () => {
  const cusp = context('derivative', 'abs', { a: 0, h: 0.1 })
  assert(derivativeLab.build(cusp).formulas.find((line) => line.label === '切线方程')!.latex.includes('不存在切线'))
  assert(derivativeLab.build(cusp).notes[0].text.includes('斜率不存在'))
  const bad = context('taylor', 'recip', { a: 0, xq: 1 })
  assert(taylorLab.build(bad).formulas[1].latex.includes('没有有限的泰勒系数'))
  assert.equal(taylorLab.verify(bad).kind, 'choice')
  assert(taylorLab.verify(bad).options!.some((option) => option.label.includes('展开中心不可展开')))
})

test('猴鞍面分类与视野内全部周期驻点正确', () => {
  const monkey = context('multivariable', 'monkey', { x0: 0, y0: 0 })
  assert((multivariableLab.build(monkey).notes[0].text).includes('鞍点'))
  const sincos = context('multivariable', 'sincos', { x0: 0.8, y0: 0.6 })
  const markers = multivariableLab.build(sincos).plots[0].markers!
  assert.equal(markers.length - 1, 42)
  assert.equal(fmtFixed(-0.00001, 2), '0.00')
})

test('实验室升级题同时核对几何条件与间断分类', () => {
  const selected = (task: VerifyTask) => task.options?.find(option => option.key === task.answer)?.label
  const tangent = derivativeLab.verify(context('derivative', 'cubic', { a: 2, h: 0.2 }))
  assert(selected(tangent)?.includes('y=2.00000+9.00000'))
  const removable = limitLab.verify(context('limit', 'cancel', { a: 1, d: 0.01 }))
  assert.equal(selected(removable), '该点是可去间断点')
})

test('实验室升级题区分积分收敛阶、泰勒首项与梯度最大值', () => {
  const selected = (task: VerifyTask) => task.options?.find(option => option.key === task.answer)?.label
  const integral = context('integral', 'square', { a: 0, b: 1, n: 4 })
  const midpoint = integralLab.verify({ ...integral, sel: { ...integral.sel, method: 'mid' } })
  assert.equal(selected(midpoint), '二阶收敛，本次误差约缩小到四分之一')
  const taylor = taylorLab.verify(context('taylor', 'exp', { a: 0, n: 2, xq: 0.1 }))
  assert(taylor.options?.find(option => option.key === taylor.answer)?.label.includes('0.16667'))
  const multi = multivariableLab.verify(context('multivariable', 'paraboloid', { x0: 1, y0: 1, theta: 0 }))
  assert.equal(multi.kind, 'numeric')
  if (multi.kind === 'numeric') near(multi.value, Math.sqrt(8), 1e-10)
})

test('ODE 升级题区分单步局部阶与固定区间全局阶', () => {
  const task = odeLab.verify(context('ode', 'growth', { span: 0.5 }))
  assert.equal(task.options?.find(option => option.key === task.answer)?.label, '全局误差通常约缩小到原来的 1/16')
  assert(task.explain.some(line => line.includes('O(h^5)') && line.includes('O(h^4)')))
})

test('全部实验预设均生成结构完整的验证题', () => {
  const labs = [limitLab, derivativeLab, integralLab, taylorLab, odeLab, multivariableLab]
  let count = 0
  for (const lab of labs) {
    for (const preset of lab.presets) {
      const task = lab.verify(context(lab.id, preset.id, {}))
      assert(task.prompt.trim(), `${lab.id}/${preset.id} 缺少题干`)
      assert(task.explain.length > 0, `${lab.id}/${preset.id} 缺少解析`)
      if (task.kind === 'choice') {
        assert.equal(task.options?.length, 4, `${lab.id}/${preset.id} 选项数错误`)
        assert.equal(new Set(task.options?.map(option => option.label)).size, 4, `${lab.id}/${preset.id} 选项重复`)
        assert(task.options?.some(option => option.key === task.answer), `${lab.id}/${preset.id} 缺少正确选项`)
      } else {
        assert(Number.isFinite(task.value), `${lab.id}/${preset.id} 数值答案非有限`)
        assert(task.tolerance > 0, `${lab.id}/${preset.id} 容差无效`)
      }
      count++
    }
  }
  assert.equal(labs.length, 6)
  assert.equal(count, LAB_DEFS.reduce((total, lab) => total + lab.presets.length, 0))
})
