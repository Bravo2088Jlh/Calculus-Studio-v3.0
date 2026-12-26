import type { CardTag } from '../types'

/** 大工版卡片级标签：核心重点与学习难点，按卡片逐一判定，不按小节下放。 */
export const CARD_TAGS_DLUT: Record<string, CardTag[]> = {
  // dut-1-1 集合与函数
  'c-1-1-04': ['core'],
  'c-1-1-15': ['core', 'difficult'],
  'c-1-1-16': ['core'],
  // dut-1-2 数列极限
  'c-1-2-02': ['core', 'difficult'],
  'c-1-4-01': ['core'],
  'c-1-5-02': ['core'],
  // dut-1-3 实数理论
  'c-dut-1-3-bw': ['difficult'],
  'c-dut-1-3-cauchy': ['core'],
  // dut-1-4 函数极限
  'c-1-2-07': ['core', 'difficult'],
  'c-1-3-09': ['difficult'],
  'c-1-4-02': ['core'],
  'c-1-5-03': ['core'],
  // dut-1-5 无穷小量与无穷大量
  'c2-1-05': ['core'],
  'c-1-6-02': ['core'],
  'c-1-6-04': ['core'],
  'c-1-6-05': ['difficult'],
  // dut-1-6 函数的连续性
  'c-1-7-01': ['core'],
  'c-1-7-04': ['core'],
  'c-1-9-03': ['core'],
  'c-1-9-05': ['difficult'],
  'c-1-9-06': ['difficult'],
  // dut-2-1 导数的概念
  'c-2-1-01': ['core'],
  'c-2-1-02': ['core'],
  'c-2-1-03': ['core'],
  'c2-2-03': ['difficult'],
  // dut-2-2 求导法则
  'c-2-2-01': ['core'],
  'c-2-2-04': ['difficult'],
  'c-2-2-03': ['core'],
  'c-2-2-05': ['core'],
  // dut-2-3 相关变化率
  'c-2-2-09': ['core'],
  // dut-2-4 函数的微分
  'c-2-4-01': ['core'],
  'c-2-4-02': ['core'],
  'c-2-4-05': ['core', 'difficult'],
  // dut-2-5 高阶导数与高阶微分
  'c-2-3-03': ['core'],
  'c-2-3-04': ['core', 'difficult'],
  // dut-2-6 隐函数及由参数方程所确定的函数的求导法则
  'c-2-2-06': ['core', 'difficult'],
  'c-2-2-08': ['core'],
  'c-2-3-02': ['difficult'],
  // dut-2-7 微分中值定理
  'c-2-6-03': ['core'],
  'c-2-6-04': ['core'],
  'c-2-6-06': ['core'],
  'c-2-6-07': ['difficult'],
  // dut-2-8 洛必达法则
  'c-2-5-02': ['core', 'difficult'],
  'c-2-5-04': ['core', 'difficult'],
  // dut-2-9 Taylor 公式
  'c-2-7-03': ['core'],
  'c-2-7-05': ['core', 'difficult'],
  'c-2-7-07': ['core'],
  'c-2-7-08': ['difficult'],
  // dut-2-10 利用导数研究函数的性态
  'c-2-8-02': ['core'],
  'c-2-8-05': ['core'],
  'c-2-8-06': ['difficult'],
  'c-2-9-02': ['difficult'],
  'c-2-9-03': ['core'],
  // dut-2-11 平面曲线的曲率
  'c-2-10-01': ['core'],
  'c-2-10-02': ['difficult'],
  'c-2-10-03': ['core'],
  // dut-3-1 不定积分
  'c2-3-01': ['core'],
  'c-3-5-02': ['core'],
  'c-3-5-03': ['difficult'],
  'c-3-1-13': ['difficult'],
  'c-3-5-05': ['core'],
  // dut-3-2 定积分的定义与初等性质
  'c-3-1-03': ['core', 'difficult'],
  'c-3-2-02': ['core'],
  'c-3-2-06': ['core'],
  // dut-3-3 Newton-Leibniz 公式
  'c-3-3-01': ['core'],
  'c-3-4-01': ['difficult'],
  'c-3-4-02': ['core'],
  // dut-3-4 定积分的计算
  'c-3-6-01': ['core', 'difficult'],
  'c-3-7-01': ['core'],
  'c-3-7-02': ['core'],
  // dut-3-5 微元法及其应用
  'c-3-8-01': ['core'],
  'c-3-8-04': ['core'],
  'c-3-9-02': ['core'],
  'c-3-9-04': ['difficult'],
  'c-3-10-02': ['difficult'],
  // dut-3-6 反常积分
  'c-3-11-02': ['core', 'difficult'],
  'c-3-11-03': ['core'],
  'c-3-11-04': ['core', 'difficult'],
  // dut-4-1 微分方程的基本概念
  'c2-4-04': ['core'],
  // dut-4-2 微分方程的初等积分法
  'c-4-1-01': ['core'],
  'c-4-1-04': ['core', 'difficult'],
  'c-4-1-05': ['core'],
  'c-4-2-04': ['difficult'],
  // dut-4-3 微分方程建模与方程类型识别
  'c2-4-02': ['core'],
  // dut-4-4 高阶线性微分方程
  'c-4-5-01': ['core'],
  'c-4-4-09': ['core'],
  'c-4-5-04': ['core'],
  'c-4-5-05': ['difficult'],
  'c-4-5-06': ['difficult'],
  // dut-4-5 线性微分方程组
  'c-dut-4-5-structure': ['core'],
  'c-dut-4-5-matrix-exp': ['difficult'],
  // dut-4-6 微分方程的数值解（选修数值方法，仅标出公式记忆与计算量较大的 RK4）
  'c-dut-4-6-rk4': ['difficult'],
  // dut-7-1 空间直角坐标系
  'c2-7-03': ['core'],
  'c2-7-12': ['core'],
  'c2-7-14': ['core'],
  // dut-7-2 数量积
  'c2-7-20': ['core'],
  'c2-7-22': ['core'],
  'c2-7-26': ['core'],
  // dut-7-3 平面的点法式方程
  'c2-7-28': ['core'],
  'c2-7-29': ['core'],
  'c2-7-34': ['core'],
  // dut-7-4 直线的一般方程
  'c2-7-36': ['core'],
  'c2-7-37': ['core'],
  'c2-7-41': ['core', 'difficult'],
  // dut-7-5 球面
  'c2-7-43': ['core'],
  'c2-7-46': ['core', 'difficult'],
  'c2-7-48': ['core'],
  // dut-7-6 空间曲线方程
  'c2-7-54': ['core'],
  // dut-8-1 平面上的集合
  'c2-8-09': ['core'],
  'c2-8-12': ['core', 'difficult'],
  'c2-8-13': ['difficult'],
  'c2-8-19': ['core'],
  // dut-8-2 偏导数的定义
  'c2-8-20': ['core'],
  'c2-8-24': ['core'],
  'c2-8-25': ['difficult'],
  'c2-8-27': ['core'],
  'c2-8-28': ['difficult'],
  // dut-8-3 全微分的定义
  'c2-8-31': ['core', 'difficult'],
  'c2-8-32': ['difficult'],
  'c2-8-33': ['core'],
  'c2-8-34': ['core'],
  // dut-8-4 复合函数的中间变量为一元函数的情形
  'c2-8-37': ['core'],
  'c2-8-39': ['difficult'],
  'c2-8-41': ['core'],
  'c2-8-45': ['difficult'],
  'c2-8-47': ['core'],
  // dut-8-5 一个方程所确定的隐函数及其求导
  'c2-8-48': ['core'],
  'c2-8-49': ['core', 'difficult'],
  'c2-8-54': ['core', 'difficult'],
  // dut-8-6 方向导数
  'c2-8-57': ['difficult'],
  'c2-8-58': ['core', 'difficult'],
  'c2-8-60': ['core'],
  'c2-8-61': ['core'],
  // dut-8-7 二元函数的极值
  'c2-8-65': ['core', 'difficult'],
  'c2-8-67': ['core'],
  'c2-8-70': ['core'],
  // dut-8-8 空间曲线的切线与法平面
  'c2-8-71': ['core'],
  'c2-8-74': ['difficult'],
  'c2-8-75': ['core'],
  'c2-8-77': ['core'],
  // dut-9-1 二重积分的概念
  'c2-9-03': ['core', 'difficult'],
  'c2-9-06': ['core'],
  'c2-9-09': ['core'],
  // dut-9-2 直角坐标系下二重积分的计算
  'c2-9-12': ['core'],
  'c2-9-13': ['difficult'],
  'c2-9-14': ['core'],
  'c2-9-16': ['difficult'],
  'c2-9-17': ['core'],
  // dut-9-3 三重积分的概念
  'c2-9-24': ['core'],
  'c2-9-26': ['core', 'difficult'],
  'c2-9-28': ['core'],
  // dut-9-4 对弧长曲线积分的概念与性质
  'c2-9-30': ['core'],
  'c2-9-33': ['core'],
  // dut-9-5 对坐标的曲线积分的概念
  'c2-9-38': ['core'],
  'c2-9-42': ['core', 'difficult'],
  'c2-9-46': ['core'],
  // dut-9-6 格林公式
  'c2-9-48': ['core', 'difficult'],
  'c2-9-49': ['core', 'difficult'],
  'c2-9-54': ['core'],
  // dut-9-7 对面积的曲面积分的概念与性质
  'c2-9-57': ['core'],
  'c2-9-60': ['core', 'difficult'],
  // dut-9-8 双侧曲面
  'c2-9-63': ['core'],
  'c2-9-64': ['difficult'],
  'c2-9-66': ['core'],
  'c2-9-70': ['core', 'difficult'],
  // dut-9-9 高斯公式
  'c2-9-73': ['core'],
  'c2-9-75': ['core', 'difficult'],
  // dut-10-1 常数项级数的概念
  'c2-10-03': ['core'],
  'c2-10-07': ['core'],
  // dut-10-2 正项级数的定义
  'c2-10-09': ['core'],
  'c2-10-12': ['core', 'difficult'],
  'c2-10-15': ['core'],
  // dut-10-3 交错级数及其审敛性
  'c2-10-17': ['core'],
  'c2-10-20': ['core', 'difficult'],
  // dut-10-4 函数项级数的概念
  'c2-10-27': ['core', 'difficult'],
  'c2-10-30': ['core'],
  'c2-10-31': ['core'],
  // dut-10-5 麦克劳林级数
  'c2-10-34': ['core'],
  'c2-10-35': ['difficult'],
  'c2-10-37': ['core'],
  // dut-10-6 三角级数
  'c2-10-42': ['core'],
  'c2-10-43': ['core', 'difficult'],
  'c2-10-47': ['core', 'difficult']
}
