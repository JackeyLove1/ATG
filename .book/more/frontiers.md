# BSD、abc、Vojta 与 Schanuel

回顾 ERH，最有用的想法是让许多局部观察共同约束一个全局对象。换个问题，局部观察也可以是模素数的曲线点数、与边界的一次接触，或一段积分在不同实现中的取值。下面沿三条路线，分别找出原稿里使用张量几何的地方。

## 弱 BSD，零点的阶数怎样数方向 {#bsd}

把一张方格纸看成一个加法群。两个不共线的格向量可以产生两个独立方向，重复相加一个向量只能沿一条线走。椭圆曲线的有理点带有加法结构，也可以问有多少个独立方向。

### 两个秩的定义

考虑 $\mathbb Q$ 上的椭圆曲线 $E$，例如光滑曲线 $y^2=x^3-x$ 加上无穷远点。Mordell–Weil 定理给出

$$
E(\mathbb Q)\cong E(\mathbb Q)_{\mathrm{tors}}\oplus\mathbb Z^r.
$$

有限部分的点加若干次后能回到单位元。自由部分的 $r$ 是**代数秩**，与第 1 章的张量秩是不同概念。另一边，从各个好素数处的点数形成 $a_p=p+1-\#E(\mathbb F_p)$。相应欧拉因子为

$$
(1-a_p p^{-s}+p^{1-2s})^{-1}.
$$

配上坏素数处的因子，先在 $\Re s>3/2$ 的绝对收敛区域取乘积，再解析延拓，得到 $L(E,s)$。[原稿对好、坏素数以及收敛域的定义](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/build/main.tex#L221-L248)在中心 $s=1$ 展开，**解析秩**是第一个非零 Taylor 系数的下标。

$$
L(E,s)=c_0+c_1(s-1)+c_2(s-1)^2+\cdots.
$$

例如若 $c_0=c_1=0,c_2\ne0$，解析秩就是 2。这只是展示如何读取阶数，没有给特定曲线指派数值。

::: tip 手稿结论 · 有理数域上的秩等式
[2026 年 12 月 19 日版 BSD 手稿](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/build/main.tex#L247-L291)断言对每条 $\mathbb Q$ 上的椭圆曲线，$r=\operatorname{ord}_{s=1} L(E,s)$。通常称为秩猜想或弱 BSD。一般情形下首个非零系数的具体值，仍超出这条等式。
:::

### 用一条曲线算一个局部因子

在 $p=5$ 处，依次代入 $x=0,1,2,3,4$，得到 $x^3-x$ 的余数 $0,0,1,4,0$。0 有一个平方根，1 和 4 各有两个，加上无穷远点共 $1+1+2+2+1+1=8$ 个点，故 $a_5=6-8=-2$。在 $s=1$ 处这个欧拉因子的倒数是 $1+2/5+1/5=8/5$。单个素数展示的是点数怎样进入公式，不能据此读出解析秩，中心也不在欧拉乘积绝对收敛的区域内。[原稿对中心值的说明](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/build/main.tex#L293-L332)

把[算例 D 的曲线格点图](/cases/curve)从模 5 切到模 7。总点数恰巧都是 8，$a_p$ 却从 $-2$ 变成 0。两个局部因子在中心的倒数也不同。

### 两个方向怎样接上

对任一非负整数 $m$，如果有 $m$ 个模去有限部分后独立的有理点，原稿证明所有 $0\le j<m$ 的 $c_j$ 都为零，从而 $r\le r_{\rm an}$。反过来，若前 $m$ 个系数消失，则构造出 $m$ 个独立点，给出 $r_{\rm an}\le r$。两边各取自己能达到的最大 $m$ 即可。

<figure class="ill">
<svg viewBox="0 0 550 206" role="img" aria-label="格子中两个方向独立，对应泰勒展开前两项为零且第二次项系数非零的示意">
<defs><pattern id="bsd-grid" width="35" height="35" patternUnits="userSpaceOnUse" x="34" y="11"><circle cx="17" cy="17" r="2" fill="var(--muted)"/></pattern></defs>
<rect x="20" y="10" width="202" height="151" fill="url(#bsd-grid)"/>
<path class="main" d="M51 133 156 98l-6 8m6-8-10-3"/>
<path class="alt" d="M51 133 86 28l3 10m-3-10-8 6"/>
<path class="rule" d="M229 85H291l-8-5m8 5-8 5m-54-5 8 5m-8-5 8-5M318 130H518"/>
<g stroke="var(--green)" fill="var(--paper)" stroke-width="2"><circle cx="347" cy="130" r="5"/><circle cx="411" cy="130" r="5"/></g>
<rect x="461" y="40" width="28" height="90" fill="var(--orange)"/>
<g text-anchor="middle"><text x="120" y="190">两个独立方向</text><text x="347" y="155">c₀</text><text x="411" y="155">c₁</text><text x="475" y="155">c₂</text><text x="419" y="190">首次非零在第 2 阶</text><text x="475" y="30" class="small">|c₂|</text></g>
</svg>
<figcaption>左侧是自由群的格子类比，右侧展示怎样从系数读解析秩。图本身没有证明二者相等。</figcaption>
</figure>

**ATG 出现在哪里？** 规范高度给有理点的自由部分配上欧氏几何。证明尝试从点数中检测独立方向。按[手稿的依赖说明](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/build/main.tex#L1167-L1178)，两份配套论文中的限制族用到了 ATG 与同时局部比较。ERH 也通过其中一篇配套论文进入秩证明。作者还特别指出，这两个方向的证明都没有把 Tate–Shafarevich 群的有限性作为前提。

## 从 abc 看 Vojta 的截断计数 {#abc}

把一个整数的素因子分解看成名单。$2^3\cdot3^2$ 有五次出现，去重后只剩 2 和 3。根基函数 $\operatorname{rad}(n)=\prod_{p\mid n}p$ 正是把每个素因子只乘一次。

::: tip 手稿结论 · abc 的量词
[abc 原稿](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L90-L105)给出，对每个 $\varepsilon>0$，有仅依赖于它的常数 $K_\varepsilon$，使互素正整数 $a+b=c$ 满足

$$
c\le K_\varepsilon\,\operatorname{rad}(abc)^{1+\varepsilon}.
$$
:::

因为 $a+b=c$，三者的最大公因数为 1 就能推出两两互素。例如 $p$ 若同时整除 $a,b$，它也整除 $c$，其余情形用减法即可。比如 $1+8=9$，$\operatorname{rad}(1\cdot8\cdot9)=2\cdot3=6$。$c$ 比根基大并没有违反不等式。它还允许一个指数余量和一个固定常数。

### 为什么会出现三个标记点

把三元组送到射影直线上的点 $x=a/c$。先约分，把分子分母作为一对坐标 $[a:c]$。模 $p$ 后有三种特殊位置。

| 素数整除 | 取余后的坐标 | 接触的标记点 |
| --- | --- | --- |
| $a$ | $[0:1]$ | $0$ |
| $b=c-a$ | $[1:1]$ | $1$ |
| $c$ | $[1:0]$ | $\infty$ |

互素性保证两坐标不会同时归零。这些接触每个素数只记一次，贡献总和就等于 $\log\operatorname{rad}(abc)$。点的对数高度则为 $\log\max(|a|,|c|)=\log c$。

<figure class="ill">
<svg viewBox="0 0 550 178" role="img" aria-label="射影直线的三个标记点分别接收来自 a、b、c 的素因子">
<path class="rule" d="M20 114H530"/>
<path class="main" d="M81 53v43l-5-7m5 7 5-7M275 53v43l-5-7m5 7 5-7M469 53v43l-5-7m5 7 5-7"/>
<g fill="var(--orange)"><circle cx="81" cy="114" r="7"/><circle cx="275" cy="114" r="7"/><circle cx="469" cy="114" r="7"/></g>
<g text-anchor="middle"><text x="81" y="30">p 整除 a</text><text x="275" y="30">p 整除 b</text><text x="469" y="30">p 整除 c</text><text x="81" y="148">0</text><text x="275" y="148">1</text><text x="469" y="148">∞</text></g>
</svg>
<figcaption>画在右边的无穷远点是射影直线的一个点。图只表示归类，横向位置没有距离含义。</figcaption>
</figure>

把 $1+8=9$ 代入。$[1:9]$ 在模 2 下变成 $[1:1]$，在模 3 下变成 $[1:0]$。虽然 8 有三个 2、9 有两个 3，只按处计一次就得到 $\log2+\log3=\log6$。若按重数反复计，结果会变成 $\log72$。

### 把专门情形算到底

[Vojta 手稿的有效截断不等式](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L252-L286)处理数域 $K$ 上光滑、固有、整的代数簇 $X$ 和具有几何正规交叉的约化除子 $D$。给定模型、高度表示、次数上限 $r\ge1$ 等数据，原稿给出可计算的真闭例外集 $Z\supseteq D$ 和常数 $C$。对 $x\notin Z$ 且 $[K(x):K]\le r$ 的点，其形式是

$$
h_{K_X+D}(x)\le d(F)+N_S^{(1)}(D,x)+\eta h_A(x)+C.
$$

左边测量含边界的典范高度，右边依次记录点的定义域的对数根判别式、去重的局部接触、小比例高度和常数。这里 $F=K(x)$，$D$ 是标记的边界，$A$ 是用来衡量误差的一个大线丛，$\eta$ 是给定小正有理数。

这里还要指定有限的处集 $S$，包含所有无穷处。所选模型可能进一步排除有限多个处，合记为 $S_0\supseteq S$。在 $F$ 的有限处 $w$ 上，记剩余域为 $\kappa(w)$。按[原稿的定义](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L223-L249)，

$$
\begin{aligned}
d(F)&=\frac{\log|\operatorname{Disc}(F)|}{[F:\mathbb Q]},\\
N_S^{(1)}(D,x)
&=\frac{1}{[F:\mathbb Q]}\!
 \sum_{\substack{w\nmid S_0\\ x\bmod w\in D}}\log\#\kappa(w).
\end{aligned}
$$

取 $K=F=\mathbb Q$，用通常的射影直线整模型和三个标记 $0,1,\infty$，只排除无穷处。上式就是先前算出的 $\log\operatorname{rad}(abc)$。如果另外排除固定的几个素数，计数只会变小，差值至多是这些素数的对数和。

在 $\mathbb Q$ 的三标记射影直线上，典范除子的次数为 $-2$，加三个点后次数为 1，所以左边就是普通高度加有界误差。取 $A$ 的次数也为 1。有理点的域判别式项为 0。射影直线的真闭子集只有有限多个几何点。每个属于本题的例外有理点 $a/c$ 至多对应一组正的互素三元组，因为最简正分数唯一，$b=c-a$。所以只须把常数增大到能覆盖这有限多项。于是

$$
(1-\eta)\log c\le \log\operatorname{rad}(abc)+C'.
$$

给定 $\varepsilon>0$，取有理数 $0<\eta\le\varepsilon/(1+\varepsilon)$，则 $1/(1-\eta)\le1+\varepsilon$。除以 $1-\eta$ 后取指数，常数项变成 $K_\varepsilon=\exp(C'/(1-\eta))$。因为根基至少为 1，把它的指数放宽到 $1+\varepsilon$ 就得到 abc 的形式。这里推得的是存在常数的版本。对有理数 $\varepsilon>0$，计算最小可行常数的方法另见 [abc 手稿](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-abc-conjecture-December-11-2026/paper.pdf)。

**ATG 出现在哪里？** 不同素数处能选用不同的线性组合近似同一个目标块。手稿把块编号集中放在一个地点，这些组合就成了局部操作。全局比较控制加入精确块时的代价，随后通过猜中插入位置的共享标签给出反向限制。[原稿的局部模拟与解码](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L649-L681)

## Schanuel 与 e、π 的代数独立性 {#schanuel}

有理线性无关只排除系数不全为零的有理齐次一次关系。代数独立更强，禁止任何非零有理系数多项式关系。例如若 $t$ 超越，则 $t,t^2$ 在 $\mathbb Q$ 上线性无关，却满足 $Y-X^2=0$。因此单独知道两个数超越还不够。

::: tip 手稿结论 · 复数 Schanuel 猜想
若 $z_1,\dots,z_m$ 在 $\mathbb Q$ 上线性无关，则这些数及其指数生成的域的超越次数至少为 $m$。超越次数衡量最多能挑出多少个代数独立的量。[Schanuel 原稿的表述](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Schanuels-conjecture-December-11-2026/build/main.tex#L133-L165)
:::

### 从一般陈述推出两个常数的结论

取 $z_1=1,z_2=i\pi$。若 $a+b i\pi=0$，其中 $a,b$ 都是有理数，比较实部、虚部得 $a=b=0$。由 $e^1=e$ 和 $e^{i\pi}=-1$，应用上述陈述可得

$$
\operatorname{trdeg}_{\mathbb Q}\mathbb Q(1,i\pi,e,-1)\ge2.
$$

去掉 $1,-1$ 不改变域。给 $\mathbb Q(e,i\pi)$ 和 $\mathbb Q(e,\pi)$ 两边分别添加 $i$。这两次都只是代数扩张，因为 $i^2+1=0$，所以各自的超越次数不变。加完后两个域相同，正向能除以 $i$ 取回 $\pi$，反向能乘以 $i$ 得到 $i\pi$。从而

$$
\operatorname{trdeg}_{\mathbb Q}\mathbb Q(e,\pi)
=\operatorname{trdeg}_{\mathbb Q}\mathbb Q(i,e,\pi)\ge2.
$$

由两个元素生成的域，其超越次数至多为 2，所以这里恰为 2。这就排除了所有非零的有理多项式关系 $P(e,\pi)=0$。

### 为什么积分会加入进来

让 $u(t)=\exp(tz)$，$0\le t\le1$。路径从 1 出发到 $e^z$，从不经过 0。因为 $u'(t)=z u(t)$，沿这条路径积分有

$$
\int_{u}\frac{du}{u}=\int_0^1\frac{u'(t)}{u(t)}dt=\int_0^1 z\,dt=z.
$$

取 $z=i\pi$ 或 $z=-i\pi$，两条路径都从 1 到 $-1$。前者走上半圆，后者走下半圆。代入积分分别得到 $i\pi$ 和 $-i\pi$。

<figure class="ill">
<svg viewBox="0 0 552 233" role="img" aria-label="上半圆和下半圆都从 1 到负 1，沿两条不同路径的积分分别是正负 iπ">
<path class="rule" d="M67 115H488M276 11V219"/>
<path class="main" d="M365 115a89 89 0 0 0-178 0 M272 26l10-5m-10 5 10 5"/>
<path class="alt" d="M365 115a89 89 0 0 1-178 0 M272 204l10-5m-10 5 10 5"/>
<g fill="var(--ink)"><circle cx="365" cy="115" r="5"/><circle cx="187" cy="115" r="5"/></g>
<text x="376" y="136">1</text><text x="157" y="136">−1</text><text x="256" y="137">0</text><text x="363" y="48" fill="var(--green)">积分为 iπ</text><text class="hot" x="363" y="191">积分为 −iπ</text>
</svg>
<figcaption>两条路径有相同的端点，积分却相差 2πi。保留路径信息可以避免把复对数的不同取值误当成同一个数。</figcaption>
</figure>

**ATG 出现在哪里？** 这个积分让问题进入周期理论。手稿调用[关于周期代数关系的估计](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)，后者用到张量的局部与整体比较。上述换元只是入口，从路径积分走到超越次数下界还要借助这些估计以及对代数关系的分析。[手稿的路径构造](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Schanuels-conjecture-December-11-2026/build/main.tex#L167-L210)

::: details 自测 · 若 e 与 π 代数独立，为什么 e + π 一定超越？
若 $e+\pi$ 是代数数，就有非零有理系数多项式 $f$ 满足 $f(e+\pi)=0$。令 $P(X,Y)=f(X+Y)$，代入 $Y=0$ 可知它不是零多项式，却有 $P(e,\pi)=0$，矛盾。
:::
