# 算术上界与单输出增益

把一张表交给两组读者。第一组只能看到若干低位，第二组还看得到每个数的完整标签。把原表的成本和低位的费用扣掉，第二组**每个输出还多得多少**？本节定义这个量，再看为何上一节的素数过剩会压低它。

本节先看上界的主线。核对证明时可分 4 步看[标记的局部价值](/erh/tags)、[怎样汇总](/erh/activation)、[三轮求和](/erh/stages)、[精确输出的提取](/erh/extraction)。

## 先让许多素数作用在同一个行列式上 {#vandermonde}

费马小定理给出 $a^p-a\equiv0\pmod p$，但每换一个 $p$，整数也跟着换了。怎样让同一个非零整数同时受许多素数约束？

给定正整数 $M$，取 $M+1$ 个不同整数 $a_0,\ldots,a_M\in[0,B]$。构造 Vandermonde 矩阵 $V_{ij}=a_i^j$，其中 $0\le i,j\le M$，第零列全为 1。其行列式

$$
N=\prod_{0\le i<j\le M}(a_j-a_i)\ne0.
$$

对每个 $p\le M$，第 $p$ 列和第 1 列模 $p$ 相同，于是 $p\mid N$。还可以要求更高次整除。

::: info 逐步推导 · 不改变行列式的换列
把 $j$ 写成 $j=kp+r$，其中 $0\le r<p$。用多项式 $t^r(t^p-t)^k$ 的取值替换第 $j$ 列。首项是 $t^j$，其他项次数更低。从最高列往下做，相当于给每一列加上较早列的线性组合，行列式不变。

新列的每个元素都被 $p^k$ 整除。逐列提取公因子，得到 $v_p(N)\ge\sum_{j=1}^M\lfloor j/p\rfloor$。另一方面每个差的绝对值至多为 $B$。由整数乘积公式，

$$
\begin{aligned}
&\sum_{p\le M}\sum_{j=1}^M\left\lfloor j/p\right\rfloor\log p\\
&\quad\le\log |N|\le\binom{M+1}{2}\log B.
\end{aligned}
$$
:::

试 $a_i=i$，$M=4$。行列式为 $1!\,2!\,3!\,4!=288=2^5\cdot3^2$。现在用两条独立的路线复算。先按列号 $j$ 取整，再从 $N$ 的素因子分解中读取实际赋值。

| 列号 $j$ | 1 | 2 | 3 | 4 | 下界 | 赋值 |
| --- | --- | --- | --- | --- | --- | --- |
| $p=2$ | 0 | 1 | 1 | 2 | 4 | 5 |
| $p=3$ | 0 | 0 | 1 | 1 | 2 | 2 |

特别注意 $p=3$ 时的第 4 次幂。因为 $4=1\cdot3+1$，替换列用的多项式是 $t(t^3-t)=t^4-t^2$，这列也能提出一个 3。第 3 次幂和第 4 次幂合起来刚好解释了 $3^2$。相比之下，2 处的逐列估计少看见了一个 2。

<figure class="ill">
<svg viewBox="0 0 534 178" role="img" aria-label="逐列提取，2 处四个实心方块和一个虚线方块表示至少四次实际五次，3 处两个实心方块已达到实际赋值">
<g class="mono" text-anchor="middle"><text x="55" y="38">p = 2</text><text x="55" y="105">p = 3</text></g>
<g fill="var(--green)"><rect x="112" y="12" width="68" height="42" rx="6"/><rect x="192" y="12" width="68" height="42" rx="6"/><rect x="272" y="12" width="68" height="42" rx="6"/><rect x="352" y="12" width="68" height="42" rx="6"/></g>
<g fill="var(--orange)"><rect x="112" y="79" width="68" height="42" rx="6"/><rect x="192" y="79" width="68" height="42" rx="6"/></g>
<g text-anchor="middle" fill="var(--paper)"><text x="146" y="40">j = 2</text><text x="226" y="40">j = 3</text><text x="306" y="40">j = 4</text><text x="386" y="40">j = 4</text><text x="146" y="107">j = 3</text><text x="226" y="107">j = 4</text></g>
<rect x="432" y="12" width="68" height="42" class="rule dash" rx="6"/><text x="466" y="40" text-anchor="middle">多 1</text>
<text x="112" y="163">每块表示一个素因子，块中标出来源列</text>
</svg>
<figcaption>色块数来自逐列估计。第一排还有一格虚线，表示实际赋值比下界大 1。两排只数指数，若要比较对数贡献，还要分别乘 log 2 与 log 3。</figcaption>
</figure>

妙处在于每个素数可以单独换列，**换到最后，计价的始终是同一个 $N$**。[原稿的行列式动机](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L267-L309)

为什么还要张量？这个行列式的高度上界很粗。目标是让选中的素数各自多次贡献，同时保住额外的输出信息。普通行列式很难分别控制“哪些方向已经知道什么”。平面上的张量允许记录这些区别。

## 定义真正要夹逼的量 {#allowance}

设有限非空集合 $E$ 列出所有可能的输入情形。用一个中心标签把每行的内容串起来，得到

$$
T=\sum_{a\in E} e_a\otimes\bigotimes_j e_{f_j(a)}.
$$

$e_a$ 放在原点 $O$，其余因子分散在平面上。若某处凭自己拿到的标签就能解出函数 $x(a)$，就说它持有信号 $x$。一个凸多胞形持有某信号，要求其每个顶点单独就能解出它。平面上这里也允许线段或一个点。[中心标签的定义](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2217-L2243)

先固定正则数据和全数域比较中的 $H$，再从它在 $(\alpha)$ 处允许的一个局部泛函选定相应的 $J$。低位信号和输出都在 $K$ 的整数环取值。记 $D=(1,0)$。从 $T$ 得到 $T^+$ 时新增两类坐标。

- **低位副本**　低位信号 $x_i$ 原来由包含 $O$ 的凸多胞形 $K_i$ 持有。现在在 $V_i=v_iD$ 另放 $x_i\bmod\alpha$ 的标签，有至多 $q$ 种值。
- **最终副本**　对 $n$ 个输出 $y_1,\dots,y_n$，在 $D/100$ 各放一份精确取值的标签。两条通道即使恰好输出相同数值，也分别计数。

<figure class="ill">
<svg viewBox="0 0 552 246" role="img" aria-label="低位信号的持有多边形加入一个外点 V，阴影是凸包增加的部分，最终输出点靠近原点">
<path class="rule" d="M32 166H529l-9-5m9 5-9 5"/>
<path d="M87 166 174 34 282 84 276 199Z" stroke="var(--green)" stroke-width="2" fill="var(--tint)"/>
<path d="M282 84 440 166 276 199Z" fill="var(--orange)" opacity=".13"/>
<path class="alt dash" d="M282 84 440 166 276 199"/>
<g fill="var(--green)"><circle cx="87" cy="166" r="5"/><circle cx="174" cy="34" r="5"/><circle cx="282" cy="84" r="5"/><circle cx="276" cy="199" r="5"/></g>
<g fill="var(--orange)"><circle cx="440" cy="166" r="6"/><circle cx="124" cy="166" r="6"/></g>
<text x="62" y="191">O</text><text x="157" y="115">持有区 Kᵢ</text><text class="hot" x="431" y="149">Vᵢ</text><text class="hot" x="100" y="216">D/100</text>
<path class="rule" d="M124 176V197 M351 132 379 67H473"/>
<text x="366" y="57">新增区域</text>
</svg>
<figcaption>最终副本的位置为示意而放大。低位补贴取决于新旧半周长之差，图中的阴影面积不参与计算。</figcaption>
</figure>

把低位副本的最大费用先扣掉。按[半周长公式](/core/hull)，每个独立的 $q$ 值共享标签移动到额外地点时多花的代价给出这笔补贴。原稿对一般低位信号证明相同表达式是增量上界。

$$
\begin{aligned}
\mathcal B_{\mathrm{low}}
&=(\log q)\sum_i\bigl[W(K_i\cup\{V_i\})-W(K_i)\bigr],\\
e(T)&=\frac{J(T^+)-H(T)-\mathcal B_{\mathrm{low}}}{n}.
\end{aligned}
$$

这里 $J$ 读取的是系数约化后的张量，$T^+$ 的**基向量名字保留不变**。原稿称 $e(T)$ 为每条输出通道的超额。它可以为负。[完整定义](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2680-L2739)

### 为何不能只算最后一次读取

只加低位副本后记作 $T_{\rm low}$。加减同样的两项，得到

$$
\begin{aligned}
n e(T)={}& J(T^+)-J(T_{\rm low})\\
&-\bigl[\mathcal B_{\rm low}-(J(T_{\rm low})-J(T))\bigr]\\
&-\bigl[H(T)-J(T)\bigr].
\end{aligned}
$$

第二行扣掉没用完的低位补贴，第三行扣掉约化损失。两只方括号都非负。仅证明第一行很大，还不足以证明 $e(T)$ 很大。这也是[几何构造](/erh/lower)的难点。可在[算例 C · 读取增量与净增益](/cases/output)中查看四组输入，比较补贴与实际费用。

## 上界适用于哪些张量

[原稿的可容许性条件](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2740-L2798)把三类开销限制在同一尺度。下面只列出在推导中起作用的部分，完整检验还包括频带正则性和[谱代数上的全称测试](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2902-L2932)。

1. 控制无穷处的代价。每个输出在所有输入、所有复嵌入 $\sigma$ 下一致地满足
   $$
   \log|\sigma(y)|\le \frac{m\log q}{d}+o(\log m).
   $$
   若 $y=0$，按约定左边取 $-\infty$。
2. 低位信号的数量、高度、频带和持有位置受限。原稿把相关方向的总开销控制到 $n m^{2+50\xi}$。$m\asymp X^{1/2-\delta}$、$\xi=\delta/1000$，所以 $(2+50\xi)(1/2-\delta)<1$，该预算是 $o(nX)$。
3. 每个输出通过**重数测试**。把一次可证明的局部节省记为一个标记（tag）。先固定张量及信号，随后对每个达到阈值的未分歧素数、每个指定 Frobenius 的处、每个允许的频带参数与每个满足初始条件的虚拟谱代数，都要在所有横坐标为 1 的目标动量处，给每条输出经自同构变换后的信号推出 $m$ 个标记。标记是局部不等式的证明条件，不能当成给输出乘了 $p^m$。

## 过剩如何压住增益

### 第一步，把幂次放进张量

原始标签数组只有 0 和 1，本身看不出 $z^p\equiv z\pmod p$。先让输出值 $z$ 参与多项式平移。由二项式定理，

$$
(Y+z)^\ell=\sum_{k=0}^\ell\binom{\ell}{k}z^kY^{\ell-k}.
$$

输入次数 $\ell$ 减输出次数 $\ell-k$，差恰是 $z$ 的幂次 $k$。多个平移矩阵做张量积后，按总次数分组。给每组的几何分值加一个依次数线性变化的奖励，按副本数归一后取上确界，就是这里用到的**压力**。若奖励是 $uk$，某组的分值是一条关于 $u$ 的直线，斜率是每份的 $k$。在上包络可微的点，斜率能追踪近最优组中每份任务的幂次。在折角上不能直接假定有唯一的斜率。[压力的构造动机](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1087-L1134)

### 第二步，用同一组幂比较各处

在有理数的情形，用 $z^p\equiv z\pmod p$ 校正指数生成函数。一般数域用选定处的 $h(z)^p\equiv z$。原稿的[局部重数估计](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1135-L1175)让每个标记每次幂贡献 $d_p\log p$ 的节省，其中 $d_p=(p-1)/p^2$。这个精确系数需要级数估计，单靠费马小定理推不出来。

先按特征零的 $H$ 选择接近最优的一组幂，把**同一个**张量送入各处的乘积公式。对一个幂次单位，[素数过剩](/erh/zeros#excess)保证局部节省至少为

$$
m S_C(X,s)\ge m\frac{\log q}{d}+m^\xi.
$$

减去输出高度的上界，主项抵消后剩 $m^\xi-o(\log m)$。由于 $\xi>0$ 固定，充分大时至少还有 $R=m^\xi/2$。

### 第三步，算清二项式系数能补多少 {#single}

::: warning 启发模型 · 单个幂次的完整计算
暂时只看一个 $k>0$ 的项。若要用二项式系数抵消局部多出的 $kR$，就需要 $kR\le\log\binom{\ell}{k}$。

由于 $\log t$ 单调递增，在每个 $[j-1,j]$（$2\le j\le k$）上用右端点的函数值作上界，就有

$$
\begin{aligned}
\log k!&=\sum_{j=1}^k\log j\\
&\ge\int_1^k\log t\,dt\\
&=k\log k-k+1.
\end{aligned}
$$

两边取指数并放宽常数，得到 $k!\ge(k/e)^k$。用 $\ell^k$ 控制二项式系数的分子，逐步得到

$$
\begin{aligned}
\binom{\ell}{k}&\le\frac{\ell^k}{k!}
\le\left(\frac{e\ell}{k}\right)^k,\\
R&\le\frac1k\log\binom{\ell}{k}
\le1+\log\frac{\ell}{k},\\
\frac{k}{\ell}&\le e^{1-R}.
\end{aligned}
$$

因此能分配给信号的次数比例极小。真实压力同时比较多组、多个方向，不能对任意单项强行要求第一条不等式。
:::

把这个单项算例换成[整组激活不等式](/erh/activation#sum)后，原稿在可微处通过压力增量的导数给各段非负权重，用多尺度的估计约束总增量。先处理有素数过剩的尺度，再用 Frobenius 传到更小尺度。用低位探测器产生的费用由 $\mathcal B_{\rm low}+o(n)$ 覆盖，在保留辅助探测器的压力比较中加入精确输出，额外费用至多为 $o(n)$。这一步的比较对象包含辅助信息，不能直接改写成只对原来两个标签张量的最后读取增量的估计。[上界证明路线](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1176-L1227) · [低位费用](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6285-L6303)

算到这里仍需保留旧探测器的无穷处费用。第一轮用方向预算约束它，后两轮用更小的尺度压低它的影响。可逐项检查[三轮的深度、批数与误差](/erh/stages#first)。

### 第四步，先恢复标签再约化

只考虑值域 $\{0,q\}$。有理数上的两个多项式 $1-z/q,z/q$ 分别识别两个取值。代入得到 $(1,0)$ 或 $(0,1)$，现在把这两个向量的系数模 $q$，标签依旧不同。若一开始把数值模 $q$，它们都变成 0，便无法恢复。这说明原稿为何先在特征零下插值，得到精确标签后才约化。这里有分母的多项式不能直接拿去模除，取余的是代入后的整系数向量。真正的构造还要控制插值本身的代价。[插值与约化](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6649-L6692)

最后，先对保留着辅助探测器的特征零压力应用剩余域比较，再在剩余域读回低位副本，最后删掉所有探测器。这个次序才给出下式。[原稿的收尾步骤](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6677-L6692)

::: tip 手稿结论 · 算术上界
对满足持续过剩的正则数据，固定相容的 $H,J$，**每个可容许张量族**都满足

$$
\begin{aligned}
J(T^+)&\le H(T)+\mathcal B_{\mathrm{low}}+o(n),\\
e(T)&\le o(1).
\end{aligned}
$$

这里的极限变量是 $X$，通道数 $n=n(X)\ge1$ 可以变化，也可以固定。$o(n)$ 表示误差除以 $n$ 后随 $X$ 趋于无穷而趋零。最后一步只是减去两项并除以 $n$。正式含义是 $\limsup e(T)\le0$。上界本身没有给出趋近 0 的下界。[原稿中的 Arithmetic bound](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2969-L2987)
:::

::: details 自测 · 若每条通道的超额恒为 −1，它满足上界吗？
满足。例如 $-1\le1/m$ 且 $1/m\to0$。所以不能从 $e(T)\le o(1)$ 改写成 $e(T)=o(1)$。反证法只需找到超额趋向正无穷的一族。
:::
