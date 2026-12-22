# 数学审校与易错点

这次审校覆盖第 0 至 4 章、符号表和交互算例。优先检查会改变推论的地方，再检查定义、端点和数值。先看第 3 章两条界的衔接，再看算例勘误和跨章节的易错点。遇到相似的证明，可以先问自己，参与者、比较对象和量词各自有没有变化。

::: info 核对范围
原文采用 [openai/math 固定版本 25d68c0](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/README.md)。讲义中的初等推导和有限算例可沿正文复算。研究结果按手稿的假设和结论转述，未逐行重证全部手稿，也未在本机重放整套 Lean 证明。标有“启发模型”的段落只解释思路。
:::

## 第 3 章第二轮审校 {#erh}

[ERH 逐步核对表](/erh/guide#review)专门追踪上下界所需的条件。可沿[算术侧](/erh/tags)检查每一笔局部节省怎样汇总，沿[几何侧](/erh/aperture)检查同一份张量怎样既通过重数测试又保留新信息，最后在[合并估计](/erh/assembly)逐项相减。

| 原先需要补足的衔接 | 本轮核对到的关键条件 |
| --- | --- |
| 平滑公式如何得到一份共同的集合 | [双倍裁边](/erh/windows#trim)后先固定有限网格上的一个实现，再由单裁余量推广到全体伸缩。 |
| 一项的幂次很少，能否推出总费用很少 | [整组不等式](/erh/activation#sum)保留旧系统费用，第一轮用角度预算，后两轮在它固定以后才选择新尺度。 |
| 怎样知道幂次的控制足以恢复标签 | [插值](/erh/extraction#interpolate)先恢复各值的基向量，再约化系数。 |
| 门槛恰等于 $3/4$ 时由谁负责 | [原有副本条件](/erh/aperture#plot)是严格大于，等号由共享分支处理。 |
| 整数进位会不会含有尚未读的数字 | [三进制演算](/erh/carries#calculator)显示两种进位的依赖不同。先删去远端整数进位副本，才可用本位的独立性。 |
| 各位误差都小是否足够 | [统一估计](/erh/assembly#carry-size)控制总和，以及进位可能取值数的对数。 |

[方向筛选的精读](/erh/filter)另列出原稿中反射下界、局部深度与有序窗口的使用位置。结论的方向核对见[原稿并列的两条界](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2977-L3002)。同一族上，算术估计控制 $\limsup e(T)$，几何构造给出趋于正无穷的下界。

::: details 四组可以独立复算的数值
- [切线](/erh/activation#tangent)的斜率取 2，切点比例为 $e^{-2}\approx0.1353$。直接计算两边高度相同。
- [两份插值](/erh/extraction#interpolate)取 $z_1=-2,z_2=-6$，多项式为 $6c^2-18c+12$。取样 $0,0,12$ 仍给出最高次项系数 6。
- [扇区](/erh/aperture#plot)取 $L_0=20,t=1.9625$，旧投影为 $0.75$，共同轮廓仍为 1。
- [逐列进位](/erh/carries#calculator)取 $o_1=2$，将 $o_2$ 从 1 改成 2 后，整数进位从 $-2$ 变为 $-3$，第 2 位之前的进位仍为 $1\bmod3$。每对数字都有 $27^2=729$ 种合法分享。测试逐组比对了直接枚举和按位生成的全部三元组。
:::

## 勘误 · 第 3 章逐列估计少算一个 3 {#correction}

[3.2 的 Vandermonde 算例](/erh/upper#vandermonde)取 $M=4,\ a_i=i$。讲义上一版把逐列公式在 3 处算成了 1。重新代入得到

$$
\sum_{j=1}^4\left\lfloor j/3\right\rfloor
 =0+0+1+1=2.
$$

列号从 0 起算，第 4 列的替换多项式 $t(t^3-t)$ 对所有整数取值都是 3 的倍数。直接算行列式 $N=288=2^5\cdot3^2$ 也可复核。**3 处的估计取等，只有 2 处留有余量。** 更正影响这个算例的读法，后面的推导使用一般公式，公式本身无需改变。

## 最容易改变结论的三处

### 1. 同地联合映射可以增加拆开计算的秩

**原表述的风险**　在证明局部映射不增秩后，紧接着允许同地点的因子合并。若继续按原来拆开的两根轴算秩，就会误用这个结论。

**修正与复核**　在参与者划分固定时，每个简单张量经局部映射仍至多贡献一项。合并两方后，联合映射可以把矩阵单位 $E_{11}$ 变成 $I_2$。拆开看矩阵秩从 1 到 2，合并看两个非零向量的单方秩始终为 1。[局部操作的定义](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex#L166-L184) · [第 1 章的同地反例](/basics/rank#local-maps)

### 2. 压力估计中的额外费用有前提

**原表述的风险**　单说“加入精确输出所需的额外费用是 $o(n)$”，容易被读成直接从 $T_{\rm low}$ 到 $T^+$ 的增量就是 $o(n)$。两次比较时保留的辅助信息不同。

**修正与复核**　原稿先在带探测器的系统中比较归一化压力，随后约化、读取低位并删去探测器。最终得到的是

$$
J(T^+)-H(T)-\mathcal B_{\rm low}\le o(n).
$$

这个左端比 $J(T^+)-J(T_{\rm low})$ 少了未用补贴和约化损失。两项非负，已知较小者的上界不能直接推出较大者的上界。[手稿收尾步骤](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6659-L6692) · [第 3 章上界](/erh/upper#allowance) · [算例 C](/cases/output)

### 3. 逐个素数优化时，全局对象不能跟着换

**读公式的风险**　把原式简写成“给定 $T$ 找个局部泛函”会漏掉全称条件。若可针对某个张量临时放宽局部规则，就改变了上确界的取值范围。

**修正与复核**　先选统一的 $H$。固定数域和 $\lambda>0$，在每个有限处，允许的局部泛函必须对**所有**非零张量满足指定比较，再对它们在当前张量上的取值取上确界。同一次求和中 $T$ 固定，各处可以选择不同的整系数可逆变换。[全数域比较原文](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2342-L2379) · [第 2 章乘积公式](/core/product)

## 按章节核查定义和边界

| 回读位置 | 易错读法 | 核对后的条件或反例 |
| --- | --- | --- |
| [0.1　渐近秩](/start/intro) | 把多份任务当成直和 | 张量幂会把同一参与者的下标组合成元组。对非零张量取对数，再用次可加性求极限。 |
| [1.1　展平](/basics/rank#slices) | 三种展平都为 2，就判秩为 2 | 切片平面里可能只有一个秩一方向。例中的三阶张量秩正好为 3。 |
| [1.2　赋值](/basics/primes) | 对两个零也提取最小赋值对应的幂 | 最小赋值是无穷时应直接比较两个零。乘积公式则要求非零有理数。 |
| [2.1　半周长](/core/hull) | 把方向平均当成归一化宽度 | 单位线段的平均影长是 $2/\pi$，归一化的 $W$ 是 1。计算界限须用公式，显示值经过舍入。 |
| [2.2　软秩](/core/soft#equal-rank) | 同一组地点上，秩能决定代价 | 两个秩 4 张量的比特代价分别为 2 和 3。温度为 0 时直接取最大值，不能代入含 $1/w$ 的式子。 |
| [2.3　两种误差](/core/product) | 只在齐次系统上取上确界 | [ATG 的稳定性估计](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex#L214-L266)取遍归一化相容普通复谱系统。目标是固定的共享指标积，线网也在固定点集内。 |
| [3.1　素数过剩](/erh/zeros#excess) | 只找一个伸缩下的正偏差 | 对同一裁边集合，要求每个允许伸缩同时满足下界。指定处的 Frobenius 是所用自同构的逆元。 |
| [3.2　算术上界](/erh/upper) | 上界迫使超额收敛到 0 | 只推出上极限不超过 0。常数列 $-1$ 已能区分它们。极限变量是 $X$，并不要求通道数趋于无穷。 |
| [3.3　几何下界](/erh/lower) | 假定约化前后的基准值总相同 | 完全相同的公共项才可直接消去。约化损失、方向损失和进位费用要另估。[相消表](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7417-L7434) |
| [4.1　应用](/more/frontiers) | 把局部因子、点数比与整体秩混同 | 好素数处点数除以素数给出中心欧拉因子的倒数。秩等式考察的是整个延拓函数的消失阶。 |
| [4.2　Lean](/more/lean) | 看到编译通过就判断命题完全对应 | 比对延拓定义、全称量词、依赖和公理。挑战文件、解答入口与实际核验证据需要分开读。 |

## 从输入复算四个数值

点击题目打开相应的交互图。先设定输入，再与右栏的精确值或舍入值对照。

| 实验 | 输入 | 应得到的结果 |
| --- | --- | --- |
| [A · 局部损失](/cases/local) | $p=5$，行列式为 5 或 25 | 模秩均为 1，损失分别是 $\log(5/3)$、$\log(25/13)$。 |
| [B · 素数窗口](/cases/frobenius) | 共轭类选“余 3”，伸缩取 1 和 2 | 加权和分别约为 0.82086 和 0.43645，分居基准 0.80472 两侧。 |
| [C · 低位补贴](/cases/output) | 单通道，输出为 0 和 3 | 最后增量为 $\log(2)/100$，净增益是 $\log(2/3)/100$。 |
| [D · 曲线点数](/cases/curve) | 依次选模 5、模 7 | 点数都是 8，系数分别为 $-2,0$。 |

再看两道边界题。[两种误差的矩阵](/core/product#two-errors)里，有限规模估计到 $n=3$ 才能开始用。[三个因子的重数测试](/erh/lower#three-tags)里，总和为 1 且每项至多占 $2/5$，任意一项都至少占 $1/5$。前者要找出第一个可用的规模，后者要检查每种可行分拆。

## 怎样查到最初的结论

- [算术上界与几何下界的原文](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2969-L3024)把两条不等式并排列出。取同一份正则数据和同一对 $H,J$ 才能用全称上界约束存在性构造。
- [弱 BSD 原文](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/build/main.tex#L248-L294)同时列出由独立点推出消失、由消失推出独立点两个方向。首个非零 Taylor 系数的数值是更强的问题。
- [Vojta 计数与排除集合](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L223-L267)指定有限处的排除范围和次数归一化。[三标记特例](/more/frontiers#abc)只在标准模型下把全部有限处的截断计数写成根基的对数。
- [Schanuel 的原始不等式](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Schanuels-conjecture-December-11-2026/build/main.tex#L142-L166)右边是有理张成空间的维数。[两个常数的推导](/more/frontiers#schanuel)先验线性无关，再给两个域都添加代数元 $i$。
- [符号与原文索引](/sources)列出文稿、比较配置、Lean 覆盖说明和版本记录。
