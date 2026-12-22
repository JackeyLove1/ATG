export const chapters = [
  {
    title: '当矩阵乘法遇见黎曼猜想', short: '导论',
    lead: '把计算步骤翻译成共享指标，找到通往素数的第一条线索。',
    units: [['start/intro', '从矩阵乘法到数论']]
  },
  {
    title: '张量和两把尺子', short: '前置知识',
    lead: '用小矩阵算秩，再用一个整数看清局部与整体。',
    units: [['basics/rank', '张量、秩与局部操作'], ['basics/primes', '赋值与经典乘积公式']]
  },
  {
    title: '算术张量几何的基本构造', short: 'ATG 的构造',
    lead: '沿凸包走一圈，推导共享代价、软秩和张量乘积公式。',
    units: [['core/hull', '平面上的共享指标'], ['core/soft', '直和、软秩与温度'], ['core/product', '张量乘积公式与两种误差']]
  },
  {
    title: '扩展黎曼猜想的双边夹逼', short: 'ERH 证明导读',
    lead: '从一个假想零点出发，追踪同一个信息增益的上下界。',
    units: [
      ['erh/guide', '先看两条界怎样相遇', '3.0'],
      ['erh/zeros', '零点与持续的素数过剩', '3.1'],
      ['erh/windows', '从平滑权重到同一组窗口', '3.1a'],
      ['erh/upper', '单输出增益与算术上界', '3.2'],
      ['erh/tags', '一个标记能省下多少', '3.2a'],
      ['erh/activation', '把局部节省加到一起', '3.2b'],
      ['erh/stages', '三轮探测怎样控制总费用', '3.2c'],
      ['erh/extraction', '怎样恢复精确输出', '3.2d'],
      ['erh/lower', '几何下界与构造动机', '3.3'],
      ['erh/aperture', '扇区与三份共享', '3.3a'],
      ['erh/digit', '每一位要通过哪些检验', '3.3b'],
      ['erh/filter', '方向筛选与高位校正', '3.3c'],
      ['erh/carries', '两种进位与凸性', '3.3d'],
      ['erh/assembly', '上下两笔账与最终矛盾', '3.3e']
    ]
  },
  {
    title: '从 BSD 到 Schanuel，再到 Lean', short: '应用与形式化',
    lead: '辨认不同应用借用的数学工具，检查形式化究竟证明了什么。',
    units: [['more/frontiers', 'BSD、abc、Vojta 与 Schanuel'], ['more/lean', '怎样审读 Lean 4 证明']]
  }
]

export const cases = [
  { text: 'A　从 5 到 25 的局部损失', link: '/cases/local', question: '模秩相同，为什么损失不同？', kind: '矩阵与赋值' },
  { text: 'B　数域中的素数窗口', link: '/cases/frobenius', question: '换个窗口，素数还会过剩吗？', kind: 'Frobenius 类' },
  { text: 'C　最后增量与单输出收益', link: '/cases/output', question: '读到新信息，增益却可能为负？', kind: '低位补贴' },
  { text: 'D　有限域上的曲线点数', link: '/cases/curve', question: '数完格点，为什么还要加 1？', kind: '局部欧拉因子' }
]

export const extras = [
  { text: '交互实验', link: '/lab' },
  { text: '数学审校与易错点', link: '/review' },
  { text: '符号与原文索引', link: '/sources' }
]
