# 一个标记能省下多少？

给你 $z=2$ 和素数 $p=5$。虽然 $v_5(2)=0$，但 $2^5-2=30$ 能提出一个 5。于是一个信号本身可以完全没有 5 因子，利用它与另一个幂次的关系却能得到整除性。**标记记录的是在某个方向能用几次这样的局部比较。**

读这一页需要分清 3 件事。先在一个形式系统里证明某些方向能通过检查，再把证明变成可用的读取规则，最后估算这些规则对局部压力的影响。以下取 $1\le m<p$。

## 1　怎样检查一个方向 {#test}

把平面上的位置看作接收器。给定方向和尺度组成的向量 $P=(s,r)$，位置 $V$ 的投影为 $V\cdot P$。一个信号若在多边形 $U$ 的每个顶点都能读到，就能用其中最有利的顶点，得分是支撑函数 $h_U(P)=\max_{V\in U}V\cdot P$。这里的下标 $U$ 区分了支撑函数与数域自同构 $h$。

手稿把 $P$ 称为动量。还要把趋向无穷远的方向纳入一个紧空间 $\mathcal M$，其中加法用普通加法图像的闭包解释。下面先用有限坐标算。对信号 $x$，虚拟谱代数列出一串越来越大的**未通过集合**
$$
\operatorname{spec}_1(x)\subseteq\cdots\subseteq\operatorname{spec}_m(x).
$$
若 $P$ 不在第 $j$ 个集合中，就说 $x$ 在 $P$ 通过标记 $j$。记 $\tau(x,P)$ 为通过的最大标记，没通过任何标记时记 0。通过 $m$ 也就通过前面的每一级。[原稿的空间与公理](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2794-L2856)

- 加法在同一个 $P$ 至少保留两项较小的标记数。乘非零剩余域常数不改变它。
- 乘法要检查**所有**分拆 $P=P_1+P_2$，其中两个点分别在各自最后一级未通过集合中。每种分拆把两边的标记相加，两个点都为原点时改取最大值。取最差的一种，封顶为 $m$，便得到乘积可保证的标记数。如果没有分拆就通过 $m$。
- 代数还允许沿一条仿射直线把信号拆成谱分别落在两侧的两项。完整构造会反复用到这条公理。

### 手算 · 4 个一阶条件怎样变成 4 阶

令 $m=4$。假设每个因子的最后一级未通过集合都满足 $s\le0.3$，且每个因子在 $0.1\le s\le0.3$ 都通过 1。能否保证乘积在 $s=1$ 通过 4？我们倒着看最坏分拆，再正着加标记。

| 看哪部分 | 其余因子最多占多少 | 它自身至少占多少 |
| --- | --- | --- |
| 前 3 个的乘积 | $0.3$ | $0.7$ |
| 前 2 个的乘积 | $0.6$ | $0.4$ |
| 第 1 个因子 | $0.9$ | $0.1$ |

1. 两个因子要凑出至少 $0.4$，各自至少为 $0.4-0.3=0.1$。所以两者都通过 1，且分量为正，合起来能通过 2。
2. 三个因子要凑出至少 $0.7$，前两个的总和至少为 $0.4$，第三个至少为 $0.7-0.6=0.1$。所以能通过 $2+1=3$。
3. 四个因子合计为 1，前三个至少占 $0.7$，最后一个至少占 $0.1$。得到 $3+1=4$。若某层找不到仍需检查的分拆，直接通过 4。

<figure class="ill">
<svg viewBox="0 0 528 215" role="img" aria-label="每个因子都不超过零点三。四个因子之和等于一，最小者至少占零点一。比较最不均匀的分拆和平均分拆。">
<g text-anchor="middle"><text x="264" y="23">同为 1 的两种分拆</text>
<g fill="var(--tint)" stroke="var(--green)"><rect x="44" y="43" width="44" height="42"/><rect x="88" y="43" width="132" height="42"/><rect x="220" y="43" width="132" height="42"/><rect x="352" y="43" width="132" height="42"/><rect x="44" y="100" width="110" height="42"/><rect x="154" y="100" width="110" height="42"/><rect x="264" y="100" width="110" height="42"/><rect x="374" y="100" width="110" height="42"/></g>
<text x="66" y="70">0.1</text><text x="154" y="70">0.3</text><text x="286" y="70">0.3</text><text x="418" y="70">0.3</text>
<text x="99" y="127">0.25</text><text x="209" y="127">0.25</text><text x="319" y="127">0.25</text><text x="429" y="127">0.25</text>
<path class="alt" d="M44 153v9h326v-9M378 153v9h106v-9"/>
<text x="207" y="190">通过 3</text><text x="431" y="190">通过 1</text></g>
</svg>
<figcaption>图只画两种分拆。证明用到了所有分拆都满足的区间限制。若将上限放宽到 1/3，分拆 0 + 1/3 + 1/3 + 1/3 会离开已知区间，原来的保证就不够了。</figcaption>
</figure>

这只是[原稿中频率相加的例子](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2873-L2894)。它说明怎样在一个代数内推理。真正的张量还要通过下面的全称检验。

## 2　检验的先后次序

::: info 手稿定义 · 重数测试
先固定 $T$、全部信号及其位置。任取未分歧素数 $p\ge X/m^{5\xi}$，任取上方算术 Frobenius 为 $h^{-1}$ 的处 $v$，任取 $l\in L^\circ$。在剩余域上，考虑**每个**满足以下初始条件的虚拟谱代数。门槛为 $G=3/4$。

1. 一个剩余域值函数若已经由 $U$ 持有，在 $h_U(P)>G$ 的地方通过 $m$。
2. 若 $l\,s(P)\in\operatorname{int} S_i$ 且 $V_i\cdot P>G$，低位信号 $h(x_i)$ 在这里通过 1。$S_i$ 是该信号指定的正实数区间并。

要推出的结论是，在所有 $s(P)=1$ 的点，**每个**输出 $h(y)$ 都通过 $m$。这里先对取值施加 $h$，再约化、映入代数。$l$ 对一次检验中的所有信号相同。[定义原文](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2896-L2932)
:::

为什么目标只写了 $s=1$？考虑一个实际目标 $P_*$，令 $\sigma=s(P_*)>0$，把**全体**动量同时除以 $\sigma$。选择 $l\in L^\circ$ 使 $|\log(p\sigma/l)|\le\rho$，其中 $\rho$ 是原稿给低位区间留的微小余量。若在新单位下 $l\,s(P)/\sigma\in S_i$，则
$$
p\,s(P)=\frac{p\sigma}{l}\cdot\frac{l\,s(P)}{\sigma}
$$
落在 $S_i$ 的对数距离 $\rho$ 以内。低位探测器恰在这段略放大的区域覆盖 $V_i\cdot P$ 所需的读数。具体说，若 $x_i$ 有实际读取轮廓 $M$，由 $h(x_i)^p\equiv x_i\pmod{pR_v}$，$h(x_i)$ 得到轮廓 $M(pP)/p$ 上的 1 个标记。缩放时投影也要除以 $\sigma$，所以回到原单位的门槛是 $3\sigma/4$。[缩放与低位覆盖](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6342-L6381)

**手稿输入。** 抽象代数里通过检验后，还要用[虚拟谱代数的转移定理](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L5532-L5555)。它保证在合格目标的紧集上，可通过额外代价任意小的辅助步骤，得到同一份覆盖整个紧集、严格高于 $3s(P)/4$ 的标记 $m$ 证书。后面比较局部压力时要用这个严格间隙。

## 3　算出每一单位的折扣 {#slope}

先把最关键的 Frobenius 一步打开看。把 $v_p(p)$ 归一为 1，在扩域选 $\pi$ 满足 $\pi^{p-1}=-p$，记 $\mathcal E(Z)=\exp(\pi Z)$。这页的 $\pi$ 是代数数。$S$ 是记录标记次数的形式变量，$\eta$ 是用来配对读取的辅助信号。

已知 $x^p\equiv z\pmod{pR_v}$。原稿用读取规则插入校正项 $\mathcal E(-S^pz\eta^p)$。令 $Z=Sx\eta$，乘开得
$$
\begin{aligned}
&\mathcal E(Sx\eta)\mathcal E(-S^pz\eta^p)\\
&=\mathcal E(Z-Z^p)\,
       \mathcal E\big(S^p(x^p-z)\eta^p\big).
\end{aligned}
$$
核对指数就能看到，右边多出来的 $-S^px^p\eta^p$ 与 $+S^px^p\eta^p$ 抵消了。目标是证明每个 $S^k$ 的系数赋值至少为 $k d_p$。

### 含同余误差的因子

按指数级数展开，$S^{pr}$ 的系数含 $(x^p-z)^r\pi^r/r!$。由于
$$
v_p(r!)=\sum_{i\ge1}\lfloor r/p^i\rfloor
\le\sum_{i\ge1}r/p^i=r/(p-1),
$$
$\pi^r$ 足以抵掉阶乘的分母。同余误差另给出至少 $r$ 的赋值，且 $r\ge pr\,d_p$。这里要求整除 $p$，仅仅落在某个分歧扩域的极大理想中可能不够。

### 不含同余误差的因子

使用 Artin–Hasse 指数 $E_p(U)=\exp(\sum_{j\ge0}U^{p^j}/p^j)$ 的系数都在 $\mathbb Z_p$ 这一事实。[原稿给出的乘积表示与推导](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L5267-L5302)说明了整性。代入 $U=\pi Z$ 时，前两项正是 $\pi Z-\pi Z^p$，因为 $\pi^p/p=-\pi$。把其余项除回去，
$$
\mathcal E(Z-Z^p)=E_p(\pi Z)
  \prod_{j\ge2}\exp\left(-\frac{(\pi Z)^{p^j}}{p^j}\right).
$$
首因子每次幂至少有 $1/(p-1)$ 的赋值。其余第 $j$ 个因子中，$Z^{rp^j}$ 的系数为 $(-\pi^{p^j}/p^j)^r/r!$。用同样的阶乘估计，
$$
v_p\ \ge r\left(\frac{p^j-1}{p-1}-j\right).
$$
在 $j=2$，括号等于 $p+1-2=p-1$。除以 $p^2$，就出现了 $d_p=(p-1)/p^2$。还要检查更高的 $j$。令 $a_j=(p^j-1)/(p-1)-j-p^j d_p$，则
$$
a_2=0,\qquad a_{j+1}-a_j=(2p-1)p^{j-2}-1>0 .
$$
所以所有因子都满足所需下界。相乘时次数相加、赋值相加，同次项求和时赋值至少取最小值，故乘积也满足。

**代回 $p=5$。** 在 $j=2$ 那个因子的 $Z^{25}$ 项，系数为 $-\pi^{25}/25$，赋值 $25/4-2=4.25$，下界 $25\cdot 4/25=4$。这里给出的是对所有次数通用的下界，某一个系数可以更好。

## 4　从系数回到局部压力

一次标记用一个 $S$ 计次，$n_0$ 个标记在相位中用 $S^{n_0}$。如果最终次数是 $k$，上面的估计把归一化的局部对数范数压到 $-k d_p\log p$ 以下。乘以比较中的参数 $\lambda=c/t$，得到 $-k c d_p\log p/t$。这里 $t$ 是探测器的放大参数，$c>0$ 是这一步任意选的小数，两者与上一页的高斯参数无关。

::: info 手稿输入 · 局部压力比较
若新探测轮廓与旧系统给出的标记 $n_0$ 证书之间有一致的严格间隙，满足手稿规定的截距条件，那么在重标度后的坐标中可把相应的截距下调
$$
n_0 c\,d_p\log p .
$$
局部压力至多为这样下调后的 $H$ 压力加 $O(t^{-1}\log(2+t))$。实际坐标中的截距还要除以 $t$。证明还要处理求和、极大、乘积、辅助行以及局部比较泛函的存在性。上面的级数计算负责其中的 Frobenius 步骤。[局部比较定理](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L5071-L5108) · [标记计次](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L5193-L5223) · [乘积与扩展](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L5304-L5484)
:::

下一页把不同处的下调量都写到**同一份近最优张量**上，并解释为什么最后会除掉 $c$。见[从局部节省到总不等式](/erh/activation)。
