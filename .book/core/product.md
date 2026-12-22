# 张量乘积公式与两种误差

先看一张看似无关的表。矩阵中每个数都不被 5 整除，可是整张表在模 5 时却变得更简单。

$$
M=\begin{pmatrix}1&1\\1&6\end{pmatrix}
\xrightarrow{\bmod\,5}
\begin{pmatrix}1&1\\1&1\end{pmatrix}.
$$

在有理数上，行列式 $1\cdot6-1\cdot1=5$ 非零，秩为 2。模 5 后，两行相等，秩为 1。把第二行减去第一行，就能看到藏起来的 $(0,5)$。**若只逐项找公因子，这个变化就被漏掉了。**

## 用同一个张量比较所有处

先写有理数版本。$H$ 记录特征零下的几何代价。固定一个尺度 $\lambda>0$，在素数 $p$ 处再引入局部泛函 $\mathcal P$。记

$$
F_p(T)=\max_i |T_i|_p,\qquad F_\infty(T)=\|T\|_F.
$$

这里 $i$ 遍历数组的所有元素。局部泛函也满足张量积可加和直和软合并，但有两处新规定。

1. 只要求系数在 $p$ 处整的局部映射不涨价。有理系数约分后分母不含 $p$ 即满足这个条件。
2. 非零标量 $c$ 乘到张量上，$\mathcal P(cT)=\mathcal P(T)+\lambda\log|c|_p$。比如乘 $p$ 会让分值下降 $\lambda\log p$。几何泛函则不受非零标量影响。

对每个 $p$，只保留那些对**所有**非零张量 $U$ 都满足

$$
\mathcal P(U)\le H(U)+\lambda\log F_p(U)
$$

的局部泛函。这里要求同一组规则同时适用于所有 $U$，且不对局部泛函假设位置缩放律。令 $B_p(T)$ 为这些泛函在 $T$ 上的取值的上确界。上确界使 $H(T)-B_p(T)$ 成为一笔保守的损失，不能任意挑一个特别低的局部分值来制造矛盾。

::: tip 手稿结论 · 张量版乘积公式
[ERH 稿的全数域比较定理](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2342-L2379)保证可先在 $\overline{\mathbb Q}$ 上选定一个 $H$，然后对每个数域、每个 $\lambda>0$ 和每个有限处找到满足上述要求的局部泛函。以下求和固定同一个 $H$、同一个 $\lambda$ 和同一个 $T$。对任意非零有理张量，成立

$$
\sum_p\bigl(H(T)-B_p(T)\bigr)
\le \lambda\log\|T\|_F.
$$

若 $T$ 的各项是整数，则 $F_p(T)\le1$，所以 $B_p(T)\le H(T)$，每一项损失非负。对一般有理张量则要保留符号。
:::

<figure class="ill">
<svg viewBox="0 0 540 202" role="img" aria-label="整数张量的多个有限处损失之和至多为无穷处对数范数预算，两者可能有空隙">
<rect x="28" y="44" width="484" height="30" rx="3" fill="var(--ink)"/>
<g fill="var(--green)"><rect x="28" y="116" width="132" height="34"/><rect x="164" y="116" width="68" height="34"/><rect x="236" y="116" width="146" height="34"/></g>
<g text-anchor="middle" fill="var(--paper)"><text x="270" y="65">λ log ‖T‖</text><text x="94" y="139">p = 2</text><text x="198" y="139">3</text><text x="309" y="139">其他有限处</text></g>
<path class="rule dash" d="M28 78V114 M512 78V155"/>
<path class="alt" d="M387 132H507m-120 -5v10m120 -10v10"/>
<text x="28" y="28">整体大小给出的上限</text><text x="28" y="180">有限处损失之和</text><text class="hot" x="404" y="176">允许有余量</text>
</svg>
<figcaption>示意图只画整数情形。分段长度用来表示不等式方向，不能直接由模 p 的秩差读出 Bₚ。</figcaption>
</figure>

回到开头那张矩阵。若两处相距 1 且 $\lambda=1$，在 5 处损失的是 $\log(5/3)$。把右下角从 6 改成 26，模 5 的秩相同，损失却变成 $\log(25/13)$。在[算例 A · 从 5 到 25](/cases/local)中可以逐项复算并切换素数。

### 把张量缩回一个数

对于非零有理数 $x$，几何泛函 $H(x)=0$，局部泛函按标量规则只能取 $\lambda\log|x|_p$。此时左边是

$$
-\lambda\sum_p \log|x|_p=\lambda\log|x|_\infty.
$$

它与右边完全相等。这正是[经典乘积公式](/basics/primes)的对数形式。更一般地，固定一个非零 $T$ 并乘上 $p^a$，该素数处的损失恰增加 $\lambda a\log p$，右边也增加相同数量。

### 到数域后要给每个处加权

一个数域 $F$ 是 $\mathbb Q$ 的有限次扩张。一个素数在里面可能分成几个处。每个处 $v$ 位于有理数的 $v_0$ 之上，$F_v$ 表示按这把尺子补全的数域。绝对值直接延拓通常绝对值或 $p$ 进绝对值，特别地 $|p|_v=p^{-1}$（$v\mid p$）。按扩张次数给每个处赋权。局部次数之和等于全局次数，所以同一个 $v_0$ 上方的权重和为 1。

$$
n_v=\frac{[F_v:\mathbb Q_{v_0}]}{[F:\mathbb Q]},
\qquad \sum_{v\mid v_0}n_v=1.
$$

为避免与补全混淆，下面用 $\|T\|_v$ 表示各处的数组范数。

$$
\sum_{v\ \mathrm{finite}} n_v(H(T)-B_v(T))
\le\lambda\sum_{v\mid\infty}n_v\log\|T\|_v.
$$

无穷处按对应嵌入把系数看成复数，求欧几里得范数。有限处仍取最大值。对每一个符合条件的 $\mathcal P$，还可在剩余域上得到一个相应的几何泛函 $J$。对在 $v$ 处整的张量，有 [约化比较](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2479-L2504) $J(\bar T)\le\mathcal P(T)\le H(T)$。$\bar T$ 表示把系数约化。这里 $J$ 与 $B_v$ 的角色不同，前者看剩余域上的新张量，后者仍在原数域上取上确界。

## 同时容许两种误差

再看 ATG 的一个具体稳定性结果。换回比特单位。设 $Y$ 是若干个独立共享指标的张量积，放在固定的非空有限点集 $S$ 上，总代价 $w(Y)$。每个指标可以只在 $S$ 的一部分地点间共享，其他地点补一维的单位因子。要近似生成 $n$ 份目标，写成

$$
Y^{\otimes n}=Z_n+G_n+L_n.
$$

| 项 | 假设 | 直觉 |
| --- | --- | --- |
| 实际生成的 $Z_n$ | 每项在 $2^{-b_n}\mathbb Z$ 中，$b_n\ge0$ | 允许二进制小数 |
| 整除误差 $G_n$ | 每项在 $2^{q_n}\mathbb Z$ 中，$q_n\ge1$ | 低 $q_n$ 位看不见 |
| 欧氏误差 $L_n$ | $\frac{\lVert L_n\rVert_F}{\lVert Y\rVert_F^n}\to0$ | 相对误差趋零 |

下文用 $o(g_n)$ 表示除以 $g_n$ 后趋于 0 的量。比如 $\sqrt n=o(n)$，因为 $\sqrt n/n=1/\sqrt n\to0$。

要求 $b_n,q_n$ 是整数并且 $b_n/q_n\to0$。两种误差可以很不一样。例如 $2^{10}$ 的通常绝对值是 1024，而 2 进绝对值仅为 $1/1024$。$2^{-10}$ 恰好相反。不能把“小”一律解释成元素很小。

::: tip 手稿结论 · 每份目标的下界
再设 $Z_n$ 是 $M_n=2^{o(n)}$ 个线张量积经局部线性映射后的和。各线的两个端点都在同一个 $S$ 内，限制映射可在复数域上进行。则其中至少一项的线网总代价不低于 $nw(Y)-o(n)$。代价按每条线的长度乘其标签的二进制对数后求和。[ATG 原稿的设定与推论](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex#L195-L298)
:::

### 算例 · 一项很大，另一项只有一半 {#two-errors}

取单位距离的二值线 $Y=I_2$，则 $Y^{\otimes n}=I_{2^n}$。用 $E_{ij}$ 表示只有第 $(i,j)$ 个位置为 1 的矩阵，其余全为 0。对每个 $n\ge1$，让两种误差各占一个位置，

$$
\begin{aligned}
G_n&=2^n E_{11},\qquad L_n=\tfrac12 E_{12},\\
Z_n&=I_{2^n}-G_n-L_n.
\end{aligned}
$$

例如 $n=2$，只画左上角 $2\times2$ 的部分，剩下的两个对角元全部留在 $Z_2$ 中。

<figure class="ill">
<svg viewBox="0 0 556 178" role="img" aria-label="Z 的左上块为负三、负二分之一、零、一，加整除误差左上角的四与欧氏误差右上角的二分之一，恢复单位矩阵">
<g text-anchor="middle"><text x="57" y="24">实际生成 Z</text><text x="205" y="24">整除误差 G</text><text x="353" y="24">欧氏误差 L</text><text x="501" y="24">目标</text></g>
<g fill="var(--tint)"><rect x="10" y="45" width="47" height="46"/><rect x="158" y="45" width="47" height="46"/></g>
<g fill="var(--orange)" opacity=".13"><rect x="57" y="45" width="47" height="46"/><rect x="353" y="45" width="47" height="46"/></g>
<path class="rule" d="M10 45H104V137H10ZM10 91H104M57 45V137 M158 45H252V137H158ZM158 91H252M205 45V137 M306 45H400V137H306ZM306 91H400M353 45V137 M454 45H548V137H454ZM454 91H548M501 45V137"/>
<g class="mono" text-anchor="middle">
<text x="33" y="74">−3</text><text x="80" y="74">−½</text><text x="33" y="121">0</text><text x="80" y="121">1</text>
<text x="181" y="74">4</text><text x="228" y="74">0</text><text x="181" y="121">0</text><text x="228" y="121">0</text>
<text x="329" y="74">0</text><text x="376" y="74">½</text><text x="329" y="121">0</text><text x="376" y="121">0</text>
<text x="477" y="74">1</text><text x="524" y="74">0</text><text x="477" y="121">0</text><text x="524" y="121">1</text>
<text x="131" y="97">+</text><text x="279" y="97">+</text><text x="427" y="97">=</text>
</g>
</svg>
<figcaption>按同一位置相加。绿色格恢复 1，橙色格恢复 0。这里展示的是左上角，整张矩阵是 4 行 4 列。</figcaption>
</figure>

1. $Z_n$ 的每个元素都是 $1/2$ 的整数倍，取 $b_n=1$。$G_n$ 每项都被 $2^n$ 整除，取 $q_n=n$。于是 $b_n/q_n=1/n\to0$，即使 $\|G_n\|_F=2^n$ 越来越大。
2. $L_n$ 的范数一直是 $1/2$。目标有 $2^n$ 个 1，范数是 $2^{n/2}$。所以**相对**误差为 $2^{-1-n/2}$，它趋于 0。
3. $Z_n$ 是上三角矩阵，对角元为 $1-2^n,1,\dots,1$，全非零，故秩为 $2^n$。从一条维数 $2^n$ 的线出发，只给一端施加 $Z_n$ 就能生成它。这个实现有一项，实际代价是 $n$，与 $nw(Y)$ 一致。

这里可以直接算秩。下面的证明则不要求目标是矩阵。

### “至少一项”是怎么推出来的

这里把 [ATG 的有限规模估计](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex#L245-L274)作为输入。原稿用 $\mathcal P_2$ 记所有相容的复数谱系统给出的几何值上确界，**这里的下标 2 表示平面维数**。为免与局部泛函混淆，本段改记为 $P^\ast$。这里取遍整个平面上二值线按长度归一化的相容普通谱系统，无须假定所有系统在 $Z_n$ 上同值或满足缩放齐次性。令 $D_Y$ 为 $Y$ 的总元素个数，包含零项，令

$$
\eta_n=\log_2\!\left(1+3\frac{\|L_n\|_F}{\|Y\|_F^n}\right)
+\frac{b_n}{b_n+q_n}.
$$

两项都趋零，故充分大时 $\eta_n<1$。注意这里的“充分大”。刚才的例子给出

$$
\eta_n=\log_2\!\left(1+3\cdot2^{-1-n/2}\right)+\frac{1}{1+n}.
$$

两项都随 $n$ 严格递减。逐个代入，

$$
\begin{aligned}
\eta_2&=\log_2(7/4)+1/3\approx1.141,\\
\eta_3&=\log_2(1+3/(4\sqrt2))+1/4\approx0.864,\\
\eta_4&=\log_2(11/8)+1/5\approx0.659.
\end{aligned}
$$

因此 $n=3$ 是这个例子第一次满足条件的正整数。这个判断不依赖小数舍入。$(7/4)^3>4$，因此 $\log_2(7/4)>2/3$。另一方面 $1+3/(4\sqrt2)<8/5$ 且 $(8/5)^4<8$，因此 $\eta_3<3/4+1/4=1$。条件成立只保证可以套用估计，不保证右侧误差已经很小。

把原稿不等式用在 $Y^{\otimes n}$ 上，利用其元素个数是 $D_Y^n$、代价是 $nw(Y)$，移项并除以 $n$ 得

$$
\begin{aligned}
&w(Y)-\frac{P^\ast(Z_n)}n\\
&\le\frac{\eta_n\,\operatorname{diam}(S)\log_2 D_Y
+ W(S)(\log_2 3)/n}{1-\eta_n}.
\end{aligned}
$$

这里还用了 $\|Y^{\otimes n}\|_F=\|Y\|_F^n$，因为张量积的平方和能分解为各因子平方和的乘积。右边趋零，因为直径和 $D_Y$ 都固定。于是 $P^\ast(Z_n)\ge nw(Y)-o(n)$。再用上一节的折叠估计。若第 $j$ 条方案的线网代价为 $C_{n,j}$，每个谱系统都给出同一个上界，取上确界后仍有

$$
P^\ast(Z_n)\le\max_j C_{n,j}+W(S)\log_2 M_n.
$$

最后一项是 $o(n)$，夹在一起便得到所需结论。

~~~mermaid
flowchart TD
  A[两种误差受控] --> B[近似代价线性增长]
  C[次指数个加项] --> D[折叠开销次线性]
  B --> E[至少一项线网足够昂贵]
  D --> E
~~~

在单位等边三角形上共享 $n$ 比特，得到 $3n/2-o(n)$。这是对最大一项的下界，既没有断言每项都昂贵，也没有给出达到该代价的设计。上面的两误差定理与全数域比较密切相关，[比较手稿](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)进一步发展了工具。ERH 的算术证明使用的是全数域比较，不能直接用三角形下界替代。

::: details 自测 · 如果方案数是 n 的平方，或者是 2 的 n 次方，差在哪里？
$M_n=n^2$ 时，$\log_2 M_n/n=2\log_2 n/n\to0$。当 $M_n=2^n$ 时比值为 1，折叠开销可以与目标成本同阶，以上推理给不出原来的每份下界。
:::
