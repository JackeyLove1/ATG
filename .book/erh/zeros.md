# 零点与持续的素数过剩

一段音频里有许多频率。把它变成频谱后，某个频率上的尖峰会暴露一项不易听出的振动。数论里有类似的两种描述，一边是分散在数轴上的素数，一边是复平面上的零点。这一节弄清它们之间的桥梁，以及“素数太多”到底是什么意思。

第一次读可以直接看[过剩不等式](#excess)。想知道为什么一个零点能给出同时适用于许多伸缩的区间，读完后接着看[平滑与共同窗口](/erh/windows)。

## 从整数走到数域

先在 $\Re s>1$ 写下经典的黎曼函数。令 $s=\sigma+it$，其中 $\sigma$ 是实部。因为每个正整数都能唯一写成不同素数的幂的乘积（1 对应空积），且级数绝对收敛，各个几何级数相乘所得的项恰各出现一次。

$$
\begin{aligned}
\zeta(s)&=\sum_{n\ge1}n^{-s}\\
&=\prod_p(1+p^{-s}+p^{-2s}+\cdots)\\
&=\prod_p(1-p^{-s})^{-1}.
\end{aligned}
$$

数域是包含有理数的有限维扩张，例如 $\mathbb Q(i)$。把里面满足首一整系数多项式的数放在一起，得到整数环 $\mathcal O_K$。在 $\mathbb Q(i)$ 中就是格点 $a+bi$，其中 $a,b$ 是整数。

普通整数中，所有 $n$ 的倍数组成集合 $n\mathbb Z$。理想把这个概念推广为一个加法子群，其中的元素乘上环内任意元素还在其中。非零整理想 $\mathfrak a$ 的**范数** $N\mathfrak a$ 是按这个理想取余后的类别个数。整数环中非零整理想有唯一的素理想分解，适合用来替代普通整数。

$$
\begin{aligned}
\zeta_K(s)&=\sum_{\mathfrak a\ne 0}(N\mathfrak a)^{-s}\\
&=\prod_{\mathfrak p}\left(1-(N\mathfrak p)^{-s}\right)^{-1},
\quad \Re s>1.
\end{aligned}
$$

哪些理想在乘积中出现？例如 $\mathbb Z[i]$ 里，3 自身生成的理想有 9 个余类，而 5 分成两个各有 5 个余类的素理想。因而它们给出的欧拉因子分别为 $(1-9^{-s})^{-1}$ 和 $(1-5^{-s})^{-2}$。见[算例 B · 如何数出这些余类](/cases/frobenius)。

当 $K=\mathbb Q$，每个非零整理想都唯一写成 $n\mathbb Z$（$n>0$），余数是 $0,\ldots,n-1$，范数就是 $n$。于是 Dedekind 函数 $\zeta_{\mathbb Q}$ 退回经典的 $\zeta$。

::: tip 手稿结论 · 扩展黎曼猜想（ERH）
把 $\zeta_K$ 解析延拓到 $s=1$ 以外的复平面。[ERH 手稿所述主命题](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L85-L123)是对每个数域 $K$，若 $\zeta_K(\rho)=0$ 且 $0<\Re\rho<1$，则 $\Re\rho=1/2$。只取 $K=\mathbb Q$ 就是经典 RH。
:::

解析延拓是找一个在原区域与原函数一致、又能在更大区域按复分析规则延续的函数。例如 $1+x+x^2+\cdots$ 在 $|x|<1$ 等于 $1/(1-x)$。后一个式子可在 $x=2$ 取值，直接在级数里代入 2 却会发散。同样，不能把临界带内的 $s$ 直接代进上面的 Dirichlet 级数找零点。

<figure class="ill">
<svg viewBox="0 0 564 255" role="img" aria-label="临界带从实部 0 到 1，中央绿线实部为二分之一，橙色空心点仅为反设">
<rect x="96" y="16" width="284" height="202" fill="var(--tint)"/>
<path class="rule" d="M24 190H537l-8-4m8 4-8 4M96 225V10l-4 8m4-8 4 8"/>
<path class="rule dash" d="M380 16V218"/>
<path class="main" d="M238 16V218"/>
<path class="alt dash" d="M161 109H316"/>
<g fill="var(--paper)" stroke="var(--orange)" stroke-width="3"><circle cx="316" cy="109" r="6"/><circle cx="161" cy="109" r="6"/></g>
<g text-anchor="middle"><text x="95" y="243">0</text><text x="238" y="243">1/2</text><text x="380" y="243">1</text><text x="483" y="104">级数收敛区</text><text x="238" y="45" fill="var(--green)" stroke="var(--tint)" paint-order="stroke" stroke-width="6">临界线</text><text x="317" y="89" class="hot">假想零点</text><text x="157" y="139">对称点</text><text x="536" y="215">Re s</text><text x="59" y="23">Im s</text></g>
</svg>
<figcaption>橙色空心点只表示反证法的假设。借助函数方程和复共轭对称性，可以从偏离临界线的零点得到右半带内的零点。</figcaption>
</figure>

## 零点为什么出现在素数和里

在 $\Re s>1$，用绝对收敛的级数选定 $\log\zeta$ 的分支。对欧拉乘积取对数，再用 $-\log(1-x)=\sum_{\nu\ge1}x^\nu/\nu$，最后对 $s$ 求导。以 $\mathbb Q$ 为例，

$$
\begin{aligned}
\log\zeta(s)&=\sum_p\sum_{\nu\ge1}\frac{p^{-\nu s}}{\nu},\\
-\frac{\zeta'(s)}{\zeta(s)}
&=\sum_p\sum_{\nu\ge1}(\log p)p^{-\nu s}.
\end{aligned}
$$

因子 $\nu$ 被求导消掉了。右边出现以 $\log p$ 加权的素数幂。左边若在某个零点附近有 $\zeta(s)=(s-\rho)^r g(s)$，其中 $g(\rho)\ne0$，则

$$
-\frac{\zeta'(s)}{\zeta(s)}
=-\frac{r}{s-\rho}-\frac{g'(s)}{g(s)}.
$$

原函数的零点变成对数导数的极点，且系数记录零点重数。对素数和加平滑权重，再移动复积分的路径，经过的极点各贡献一个留数。这就是**显式公式**里零点项的来源。复积分的合法性和误差控制使用[原稿的解析估计](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1785-L1872)。

### 读懂单个零点的振动

::: warning 启发模型 · 先分离一对非实零点
在手稿的对数尺度上，一项带有 $e^{(\rho-1)t}$。写 $\rho=\beta+i\gamma$，权重与留数合成常数 $a$，则和共轭项合并为

$$
2\Re\!\left(ae^{(\rho-1)t}\right)
=2|a|e^{(\beta-1)t}\cos(\gamma t+\arg a).
$$

若 $t=\log X$，振幅与 $X^{\beta-1}$ 成比例。$\beta>1/2$ 时，相对 $X^{-1/2}$ 的倍数是 $X^{\beta-1/2}$，随 $X$ 增大。振幅本身仍然可能趋零，正负还会交替。只看这一项无法推出每个区间都有过剩。
:::

完整证明还要处理其余零点、素数幂和误差。先转到一个仍有反例的 Galois 数域，在其中用 Frobenius 类区分不同素数。对非实零点，可以随尺度平移选择有利的相位。实零点没有振荡，选择贡献为正的类尤其重要。高斯平滑压低高频，再把权重换成在一整组伸缩下都管用的区间并。[原稿中的域扩张](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1726-L1770) · [实零点的符号](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1810-L1829) · [平滑与选区间](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1874-L1904)

### 为什么可以转到 Galois 数域

从假想的反例域 $k$ 出发，把它连同所有共轭一起嵌进正规闭包 $K$。这里不能只靠“域更大、理想更多”推断旧零点会保留。原稿使用关于零点阶数的定理。记 $m_K(\rho)$ 为 $\zeta_K$ 在 $\rho$ 的零点阶数。将 $K/k$ 的不可约特征对应的 Artin 函数在 $\rho$ 的阶数记为 $n_\psi$。这些阶数可以有正负，但满足
$$
\sum_\psi n_\psi^2\le m_K(\rho)^2.
$$
平凡特征对应的函数正是 $\zeta_k$。若它在 $\rho$ 有零点，则有一个 $n_\psi\ge1$，左边至少为 1。右边的 $m_K(\rho)$ 在临界带内非负，故至少为 1。这样就得到 Galois 反例域。[阶数定理与正规闭包](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1728-L1770)

接着要固定一个足够大的完全分裂素数 $q$，还希望其上有主素理想，才能用一个元素 $\alpha$ 写出位权。手稿在 $K$ 的 Hilbert 类域的正规闭包中选完全分裂的素数。Chebotarev 密度定理给出无穷多个选择，类域论的互反律保证这些素数在 $K$ 中的上方素理想为主理想。这两项作为[原稿的数论输入](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1772-L1778)使用。

## “过剩”到底比什么多

做一个可计算的版本。先取 $K=\mathbb Q$，令 $q$ 为固定大素数，$L=[1,q]$。它在对数刻度上的长度是 $\int_1^q du/u=\log q$。把区间乘以 $X/s$，对其中的素数求和，这里的 $s>0$ **改指伸缩参数**。手稿使用的权重是

$$
d_p\log p=\frac{p-1}{p^2}\log p
=\frac{\log p}{p}-\frac{\log p}{p^2}.
$$

为什么主项像 $\log q$？按素数定理，在大尺度的平均意义下用 $du/\log u$ 近似素数个数。保留第一项，就得到 $\int_{X/s}^{qX/s}du/u=\log q$。这个积分只解释主项，不能测出接下来要找的微小偏差。

可以先在[高斯整数的移动窗口](/cases/frobenius)里试算。对数长度相同的两个窗口也可以一个高于基准，另一个低于基准。原稿需要的是在许多伸缩下同时成立的严格下界。

### 把正式结论压缩成一行 {#excess}

设反例已转到有限 Galois 扩张 $K/\mathbb Q$，次数为 $d$。令 $C$ 是指定的 Frobenius 共轭类。对未分歧素数 $p$，按 $p$ 次幂作用在剩余域上可以读出一个对称变换的共轭类，这里用 $\operatorname{Frob}_p$ 表示其中任一代表。把落入 $C$ 的素数赋权 $1/|C|$，其余赋 0，记作 $F_C$。该类的密度为 $|C|/d$，故平均权重为 $1/d$。[手稿的计数约定](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1554-L1581)

::: tip 手稿结论 · 持续的素数过剩
假设 ERH 失败。[原稿的 Prime excess 结论](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1686-L1717)允许选任意大的合适固定素数 $q$，使它在 $K$ 中完全分裂且上方有主素理想 $(\alpha)$。更精确地，先固定反例域 $K$ 和一个 $0<\delta<10^{-3}$，再选足够大的合适素数 $q$ 并保持不变。置 $\xi=\delta/1000$，随 $X$ 选 $u\in\mathbb N$ 使 $m=q^u\asymp X^{1/2-\delta}$，并有满足[正则条件](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1616-L1650)的区间集合。对充分大的 $X$ 和每个 $s\in\mathcal H$，同一个裁边后的 $L^\circ$ 满足

$$
\begin{aligned}
S_C(X,s)&=\sum_{\substack{p\ \mathrm{unramified}\\ sp/X\in L^\circ}}
d_p\log p\,F_C(\operatorname{Frob}_p)\\
&\ge\frac{\log q}{d}+m^{-1+\xi}.
\end{aligned}
$$

这里 $C$ 是指定自同构 $h$ 的逆元所在的类。$L$ 在乘以 $q$ 的整数次幂的每条轨道上选一个代表（端点允许重叠），$L^\circ$ 从中削去很窄的边缘。$\mathcal H$ 是一组允许伸缩的区间。各集合可以随 $X$ 变化。$\mathcal H$ 的分量数与 $\log m$ 同阶，各段的对数长度及相邻对数间隔有固定的正下界和上界。裁去部分的对数长度至多 $m^{-3}$。记号 $L^\circ$ 在这里专指裁边后的紧集，不能按通常的拓扑内部理解。
:::

为什么出现逆元？在选定的处 $v$，算术 Frobenius 把 $z$ 送到模 $v$ 意义下的 $z^p$。若它等于 $h^{-1}$，代入 $h(z)$ 就得到 $h(z)^p\equiv z\pmod v$。把所有符合要求的处按局部次数加权，正好给出 $F_C$。[权重与逆元的原文](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1648-L1680)

::: details 手算 · 为何指定一个元素要除以共轭类的大小？
在三阶对称群 $S_3$ 中，3 个对换 $(12),(13),(23)$ 互相共轭。把 $(12)$ 用全部 6 个群元素 $g$ 改写为 $g^{-1}(12)g$，每个对换都出现 2 次。若只认 $(13)$，就是 $2/6=1/3$。若原来是一个三循环，怎样共轭都不会变成对换，比例为 0。

一般地，能换到指定元素的 $g$ 要么没有，要么恰有 $d/|C|$ 个。对未分歧素数，在所有 $d$ 个环同态 $\mathcal O_K\to\overline{\mathbb F}_p$ 中，给出同一个处 $v$ 的有 $[K_v:\mathbb Q_p]$ 个。因此对应的比例就是
$$
\sum_{\substack{v\mid p\\\operatorname{Frob}_v=h^{-1}}}
\frac{[K_v:\mathbb Q_p]}{d}=F_C(\operatorname{Frob}_p).
$$
类的素数密度是 $|C|/d$，再乘这个 $1/|C|$ 才得到主项里的 $1/d$。[原稿按处计权的证明](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1651-L1684)
:::

符号 $f\asymp g$ 表示二者的比在两个固定正数之间。看似麻烦的“对每个 $s$”是关键，因为[上界第一轮](/erh/stages#first)中不同方向需要不同的伸缩。如果每换一次尺度就换一份张量，便不能把局部信息汇总在一起。

~~~mermaid
flowchart TD
  A[假定有偏离临界线的零点] --> B[取右半带中的零点]
  B --> C[显式公式分离各类素数]
  C --> D[选符号与尺度并平滑]
  D --> E[在多组伸缩下保持过剩]
  E --> F[给算术上界提供额外损失]
~~~

::: details 自测 · 偏差趋于零，为什么还值得管？
因为下一步要给同一份偏差 $m$ 倍的权重。$m\cdot m^{-1+\xi}=m^\xi$，对任意固定 $\xi>0$ 都比 $\log m$ 增长得快。令 $t=\log m$，比值变成 $e^{\xi t}/t$，结论就很清楚了。真正困难的是实现这 $m$ 倍而不把所有开销也放大。
:::
