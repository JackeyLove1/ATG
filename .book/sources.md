# 符号与原文索引

本讲义核对至 **2026 年 12 月 21 日**。OpenAI 部分的链接固定到 [openai/math 的 25d68c0 版本](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/README.md)，方便对应公式、文件与行号。版本内的[发布记录](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/history.md)把 12 月 11 日版的 ATG 与 ERH 手稿列在 12 月 12 日的公开批次。查勘误时另看[最新版本历史](https://github.com/openai/math/blob/main/history.md)。

## 读公式前先看单位

| 符号 | 本文中的含义 |
| --- | --- |
| $R(T)$ | 固定系数域和参与者划分后，简单张量分解的最少项数 |
| $\otimes,\oplus$ | 同时做两件事的张量积、带分块标签的直和 |
| $D_S(r)$ | 点集 $S$ 上共用一个 $r$ 值指标的对角张量 |
| $h_S(u),W(S)$ | 方向 $u$ 上的最大投影、平面凸包的半周长 |
| $H_2,H$ | 几何泛函的比特版本和自然对数版本，$H=(\log2)H_2$ |
| $v_p(x), \lvert x\rvert_p$ | 素因子指数与 $p$ 进绝对值 |
| $\mathcal P,B_v,J$ | 固定处和尺度的局部泛函、允许泛函的上确界、剩余域上的几何泛函 |
| $p,q$ | $p$ 通常遍历计数所需的素数。ERH 中 $q$ 固定，用于读数字 |
| $X,m,n$ | 在第 3 章分别为渐近尺度、重数和输出通道数，后两者可依赖于 $X$ |
| $A,\Delta$ | 额外的数字位数、选定方向范围给出的正系数 |
| $T^+,\mathcal B_{\rm low},e(T)$ | 增添副本后的张量、低位补贴、每条通道扣费后的超额 |
| $o(g)$ | 除以 $g$ 后趋于 0 的量，符号可以为正也可以为负 |
| $O(g)$ | 绝对值至多为常数倍的 $\lvert g\rvert$，在所说的极限范围内成立 |

$H_2$ 是本教程为说明对数底数使用的记号。ATG 原稿以 2 为底，ERH 原稿使用自然对数。两种误差定理中的 $q_n$ 是整除位数，与 ERH 中的素数 $q$ 用途不同。第 3 章的 $D=(1,0)$ 是一个点，$D_S(r)$ 才是张量。上界的 $o(n)$ 对应 $X\to\infty$ 时误差与 $n(X)$ 的比趋零，并不要求通道数发散。

## 基础路线 {#foundations}

1. Volker Strassen，[*The asymptotic spectrum of tensors*](https://doi.org/10.1515/crll.1988.384.102)，1988。理解[导论](/start/intro)中谱点为什么能给出一般下界。
2. OpenAI，[*Euclidean geometry in the asymptotic spectrum of tensors*](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)，2026-11-24。先看[原文摘要](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/build/main.tex)，再看主定理中二点距离与归一化平均宽度的关系。
3. OpenAI，[*Arithmetic tensor geometry*](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)，2026-12-11 版。先读[共享指标的成本与两种误差](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex#L174-L298)，对照[第 2 章](/core/product)从有限规模估计到渐近下界的推导。
4. OpenAI，[*Adelic comparison for tensors and Hodge filtrations*](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)，2026-12-11 版。关注同时比较各处的输入条件。在 ERH 中使用的全数域形式见下一组。

## ERH 原稿定位 {#erh}

[第 3 章逐步核对表](/erh/guide#review)按推理顺序给出讲义和手稿的对应关系。以下记号只在相应的精读页使用。

| 记号 | 含义 |
| --- | --- |
| $\ell,p,q$ | 辅助插值用的分裂素数、测试素数、固定的数字底数，见[三者的职责](/erh/guide) |
| $t,N,k,D_f$ | [激活量](/erh/activation)中的探测器尺度、张量副本数、归一化信号次数、归一化可用次数 |
| $X,m,\xi$ | 整体尺度、重数与小指数，$m\asymp X^{1/2-\delta}$，$\xi=\delta/1000$ |
| $A,N,\beta_j$ | [几何构造](/erh/digit)中的额外位数、总共享位数、理想 $(\alpha^j)$ 的平衡生成元 |
| $F,I_F,\Delta$ | [三份共享](/erh/aperture)的读取轮廓、整个方向积分、目标扇区内的积分 |
| $C,C_j,\mathcal C$ | [整数进位、逐位进位](/erh/carries)及整数进位可能取值的集合 |
| $\mathcal B,\mathcal B_{\rm low}$ | [相减表](/erh/assembly#subtract)中的共享基准与低位副本补贴 |

OpenAI，[*The extended Riemann hypothesis for Dedekind zeta functions*](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)，2026-12-11 版。下表直接定位到固定版本的 LaTeX 源码，章节标题可用于在 PDF 内搜索。

| 回读问题 | 手稿位置 |
| --- | --- |
| 为什么要提高重数 | [Sketch of the ideas](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L143-L403) |
| 素数过剩有哪些量词 | [Regular data 与 Prime excess](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1616-L1717) |
| 零点如何进入计数 | [Cyclic restriction and the explicit formula](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1718-L1872) |
| 直和如何合并，什么叫比较 | [Two functionals 与 Adelic comparison](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2244-L2379) |
| 如何从局部泛函得到 J | [Reduction at a finite place](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2479-L2510) |
| 每条通道究竟扣除哪些费用 | [The excess per output](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2680-L2739) |
| 两个定理如何共用数据 | [Proof of the main theorem from the two bounds](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2969-L3051) |
| 怎样保留高位并扣除进位成本 | [Cancellation of the sharing term](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7290-L7509) |
| 标记如何变成压力节省 | [Tag certificates](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L5005-L5108) · [Activation inequality](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6023-L6200) |
| 第一轮和后两轮有什么不同 | [High sensors](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6383-L6557) |
| 怎样保留精确值 | [Extraction of residues and exact values](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6559-L6693) |
| 每一位都要满足什么 | [Digit theorem](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7069-L7133) · [Sharing the difference](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7146-L7247) |
| 怎样从小轮廓推广到全尺度 | [Reading a digit with a carry](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7249-L7288) |
| 方向筛选怎样保留读数 | [A filtered power of one signal](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L8625-L8685) · [From the secant to finite reads](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L9517-L9612) |
| 高位怎样用整数实现校正 | [Bit identity](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L10233-L10292) · [Integral realization](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L10727-L10785) |
| 把上界用到下界构造上 | [Proof of the main theorem](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11427-L11454) |

## 进一步阅读 {#further}

| 原稿 | 推荐的切入点 |
| --- | --- |
| [On the Birch and Swinnerton-Dyer Conjecture for elliptic curves over ℚ](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/paper.pdf) | [秩的两个方向](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/build/main.tex#L247-L291)与[配套论文的作用](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/build/main.tex#L1167-L1178)，2026-12-19 版 |
| [The abc conjecture](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-abc-conjecture-December-11-2026/paper.pdf) | [互素正整数和根基](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L90-L105)，2026-12-11 版 |
| [Vojta’s conjecture and strong Bombieri–Lang](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) | [截断高度不等式](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L252-L286)与[局部张量模拟](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L649-L681)，2026-12-11 版 |
| [Schanuel’s conjecture](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Schanuels-conjecture-December-11-2026/paper.pdf) | [指数与路径积分](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Schanuels-conjecture-December-11-2026/build/main.tex#L133-L210)，2026-12-11 版 |
| [Monodromy and algebraic relations among periods](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf) | 从周期的代数关系理解上一条路线所引用的工具，2026-12-11 版 |

## 形式化核对入口 {#lean}

[发布者的 Comparator 使用说明](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/lean/ComparatorChallenges/README.md)与 [Lean 官方证明验证指南](https://lean-lang.org/doc/reference/latest/ValidatingProofs/)说明比较和重放的流程。核对 ERH 时请并排查看[挑战](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/lean/ComparatorChallenges/ExtendedRiemannHypothesis.lean#L91-L113)、[配置](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/lean/ComparatorChallenges/ExtendedRiemannHypothesis.json)和[解答](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/FormalConjectures.lean#L220-L264)。

各组结果的覆盖范围由仓库逐项列出，分别见[周期与超越数](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/lean/docs/382.md)、[丢番图问题](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/lean/docs/383.md)、[扩展黎曼猜想](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/lean/docs/384.md)、[BSD 与配套论文](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/lean/docs/386.md)。对照[末节](/more/lean)可区分已公开的目标、解答以及本讲义实际完成的核对。
