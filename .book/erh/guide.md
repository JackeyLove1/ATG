# 同一份张量，为什么会得到相反的答案？

想象一场开卷考试。甲给出一条规则，声称在某个假设下，**所有**合格答卷的分数最终都不超过 1。乙按照同一份评分细则，造出一系列**合格**答卷，分数会超过任意给定的数。两人的推理若都成立，出错的就是开头那个假设。

第 3 章要读懂的，正是“同一份”“所有”“合格”和“最终”这四个词。甲对应算术上界，乙对应几何构造，最初的假设是某个数域的 Dedekind ζ 函数在临界带里有一个偏离临界线的零点。

::: info 本章的证据范围
依据 OpenAI 的 [ERH 手稿](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)及[固定版本的 LaTeX 源文件](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex)，对照原文核对条件、计算和各步之间的衔接。标为“手稿输入”的结论在该步直接引用。标为“手算”或“逐步推导”的部分只用已经写出的假设。标为“启发模型”的图和数字帮助理解局部机制。形式化命题与证明检查的区别见[第 4 章](/more/lean)。
:::

## 先走一条能读完的路线

第一次读，按顺序看 [3.1 为什么数素数](/erh/zeros)、[3.2 把分数写成公式](/erh/upper#allowance)、[3.3 为什么要藏高位](/erh/lower) 和[最后的逐项相减](/erh/assembly#subtract)。第二次读，从下文的核对表选一个还说不清的步骤。

~~~mermaid
flowchart TD
  A[反设有偏离临界线的零点] --> B[选正则数据和持续过剩]
  B --> C[固定同一对 H 和 J]
  C --> D[上界用素数过剩]
  C --> E[下界构造数字]
  D --> F[每族上极限 ≤ 0]
  E --> G[某族趋于正无穷]
  F --> H[同一族产生矛盾]
  G --> H
  H --> I[反设不成立]
~~~

图中“正则”描述素数窗口和尺度，“合格”指张量族满足手稿的可容许性条件。要证明后者，必须检查大小、位置、方向预算和对所有指定测试都成立的重数条件。**几何构造不需要素数过剩不等式，却仍要通过算术测试。** [原稿并列的两个定理](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2969-L3024)

### 哪些概念可以先按直觉读

- **动量**是用来量投影的方向向量，也带着尺度。位置固定以后，改变它就能看到不同的投影长度。
- **读取轮廓**给每个方向一个数，描述这份信号在该方向能读到的程度。支撑函数给最简单的例子。
- **压力**是给多项式次数加分后，张量每份分数能够逼近的上限。**激活量**回答一份近最优方案实际用了多少次某个信号。
- **标记**记录在测试处能证明多少单位的局部节省。[具体规则](/erh/tags#test)说明为什么它不能当作某个整数的质因数个数。

上界里的“扇区”按次数分组，下界的“扇区”则是平面上夹在两条射线间的一片区域。遇到重复使用的字母可随时翻[符号表](/sources#erh)。

## 两条界究竟在比较什么

中心保存一张表的行号。原始张量 $T$ 还记录谁持有哪些标签。补上两类副本得到 $T^+$。低位副本只记某个数除以指定素元的余数，最终副本保留完整取值。每次只改变读者能看到的列，行号仍留在中心。

- $H(T)$ 是特征零下原始几何代价。
- $J(T^+)$ 是把系数约化后，扩充张量的几何代价。完整取值对应的列名仍然分开。
- $\mathcal B_{\rm low}$ 是事先算出的低位增量上限。即使低位实际花费较少，仍按这笔上限扣除。
- $n\ge1$ 是最终输出通道数。一张表可以有很多行而只有一条输出通道。

于是要比较的**单输出超额**是

$$
e(T)=\frac{J(T^+)-H(T)-\mathcal B_{\rm low}}{n}.
$$

可以先做[只有两个地点的矩阵算例](/cases/output)。当输出为 0 和 3、低位只读模 3 时，最后读取确实把矩阵秩从 1 增至 2。可是低位已预留三个值的费用，最后的 $e(T)$ 是负数。这就解释了为什么上界写成“至多”，而不能自行补上一个非负下界。

## 量词的顺序比大数值更重要

| 先后 | 选什么 | 后面不能做什么 |
| --- | --- | --- |
| 1 | 从反设得到一个 Galois 反例域 $K$ 和小常数 $\delta>0$ | 不能随输出通道改变数域 |
| 2 | 在合适的素数中固定一个足够大的 $q$，以及一个上方主素理想 $(\alpha)$ | 不能让 $q$ 随 $X$ 一起长大 |
| 3 | 取与之相配的正则数据。随 $X$ 允许更新窗口，固定每个尺度的那一份 | 不能按每个伸缩单独换一份计数集合 |
| 4 | 固定一个全数域相容的 $H$ 和在 $(\alpha)$ 处由它得到的 $J$ | 不能在证明上下界时各挑有利的泛函 |
| 5 | 用下界定理选出一个可容许张量族 | 上界对每个可容许族有效，必须包含这一族 |

这里的次序说明各步依赖。$H$ 具备全数域比较性质，因此也可更早固定。[素数过剩的量词](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1616-L1717) · [最后合并原文](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11427-L11454)

### 三种素数，三种用途

| 记号 | 何时变化 | 在证明里做什么 |
| --- | --- | --- |
| $q$ | 整章固定 | 决定每位有几种取值，在 $(\alpha)$ 处把系数约化到 $\mathbb F_q$ |
| $p$ | 遍历许多素数 | 用 Frobenius 同余和重数测试提供局部节省 |
| $\ell$ | 随 $m$ 选得很大 | 使辅助整数盒中的元素取余后仍不同，配合插值读出精确值 |

另请分清 $X$ 是渐近尺度，$m=q^u\asymp X^{1/2-\delta}$ 是重数，$A=\lfloor\sqrt{\log m}\rfloor$ 是额外位数。文中 $\log$ 取自然对数。$\ll$ 与 $O$ 都表示在这里的极限中至多相差一个固定常数倍，$\gg$ 将不等号方向反过来。

## 逐步核对表 {#review}

本轮审校发现的主要问题集中在几个推理连接处。原先的单项二项式估计和高位掩码实验只能说明动机。下面逐项对应真正需要使用的结果，右栏可直接回到原稿。

| 这一步要回答的问题 | 讲义补上的推导或检查 | 对照原稿 |
| --- | --- | --- |
| 一个零点的振荡为什么够用 | [3.1a 平滑、选相位、统一裁边](/erh/windows)把权重变成一份所有伸缩共用的集合 | [平滑与共同窗口](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1874-L2098) |
| 最后读取的增量是不是超额 | [3.2 写出两笔扣除](/erh/upper#allowance)，即使同一个秩增量也会得到不同分数 | [定义](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2680-L2739) |
| 标记到底证明什么 | [3.2a 区分量词、整除与权重](/erh/tags)，从一个局部同余走到每次幂的折扣 | [测试](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2897-L2932) · [局部比较](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L5005-L5116) |
| 怎样把很多局部估计相加 | [3.2b 固定非零张量再取导数](/erh/activation)，推到带旧费用的总不等式 | [激活不等式](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L5960-L6226) |
| 单项估计还缺哪些费用 | [3.2c 给每轮单独求和](/erh/stages)，保留旧费用和批次数 | [三轮探测](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6227-L6558) |
| 幂的信息怎样还原成完整标签 | [3.2d 用一个公共插值下标提取多份输出](/erh/extraction)，先还原后约化 | [提取](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6559-L6692) |
| 为什么不能只把答案提前放好 | [3.3 一条线段上的零增益反例](/erh/lower) | [失败设计](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1228-L1245) |
| 方向限制怎样同时保证读数和重数 | [3.3a 计算三条线段的共同轮廓](/erh/aperture)，分情况检查可容许性 | [三份共享](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7146-L7247) |
| 一位数字为何需要两个信号 | [3.3b 核对四项条件](/erh/digit)，标出构造定理的作用 | [单数字定理](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7069-L7133) |
| 筛掉部分乘积后读数还在吗 | [3.3c 筛选推导](/erh/filter)用斜率、割线下界和幂等算子检查关键步骤 | [筛选](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L8625-L8685) · [位运算](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L10233-L10292) |
| 进位会不会泄露新位 | [3.3d 逐列计算并交换读取次序](/erh/carries)，说明独立性与凸性各用在哪里 | [带进位的读取](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7249-L7288) · [逐位拆解](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7355-L7415) |
| 大项是否真的相消 | [3.3e 把上下界写进同一张表](/erh/assembly)，逐项估计三类剩余损失 | [合并与精度](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7290-L7509) |

::: details 自测 · 只证明对每个张量总能找到一个让上界成立的 J，是否足够？
一般不够。几何构造可能依赖选定的 $J$，改动 $J$ 后原来的下界就没有了保证。正确顺序是先固定相容的 $H,J$。几何定理给出对这对泛函合格的一族，算术定理覆盖同一对泛函下的每个合格族。
:::
