<script setup>
import SoftLab from '../../.vitepress/theme/SoftLab.vue'
</script>

# 直和、软秩与温度

一扇门后有两间房，另一扇门后有三间房。先选门再选房，一共有五种结果。如果只记两扇门中较大的那个数 3，就丢掉了第一扇门的两种可能。对数刻度下，怎样把这两块合在一起？

## 一条线上的对数秩

从这里起，跟随 [ERH 手稿的泛函规则](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2259-L2340)，无下标的 $\log$ 表示自然对数。要把上一节以比特计的代价换成这里的单位，乘以 $\log 2$ 即可。

把矩阵的两个因子放到相距 $w>0$ 的地点。初等行列变换可把秩 $r$ 的非零矩阵化成一个 $I_r$ 和一些零坐标。反向也能从 $I_r$ 加上零行列，再逆变换回来。两个方向都是局部操作，所以两者的几何泛函相同。

$$
H(M)=H(I_r)=w\log r.
$$

对两方或更多方，固定有限点集 $S$，令 $w=W(S)>0$。把每处的因子合成一方，以下的 $R(T)$ 用这个划分计算，且先假定 $T\ne0$。几何泛函对应一个谱点 $\varphi(T)=\exp(H(T)/w)$。由分解下界 $\varphi(T)\le R(T)$ 得

$$
\begin{aligned}
H(T)&\le w\log R(T),\\
R(T)&\ge \exp(H(T)/w).
\end{aligned}
$$

这就是本文把 $H$ 叫作“软对数秩”（soft logarithm of rank）的理由。它保留了对数秩的若干运算性质。一般高阶张量上，没有把 $\log R(T)$ 乘宽度就能求出 $H$ 的公式。

## 算例 · 秩都是 4，代价却不同 {#equal-rank}

把 A、B、C 放在边长 1 的等边三角形顶点。换成以比特计的 $H_2=H/\log 2$。考虑两套共享方案。

**左图**让 A、B 共享比特 $i$，B、C 独立共享比特 $j$。B 因而保留一对下标。张量是

$$
U=\sum_{i,j=0}^1 e_i^{(A)}\otimes e_{ij}^{(B)}\otimes e_j^{(C)}.
$$

这四项给出 $R(U)\le4$。将 B 作为行、$(A,C)$ 作为列，按相同次序排列，得到单位矩阵 $I_4$，于是 $R(U)\ge4$。两条独立的线各长 1，由张量积可加性，$H_2(U)=1+1=2$。

**右图**让三方共同读同一个四值标签，写成 $V=D_{\{A,B,C\}}(4)$。它也恰好有秩 4，因为有四项且 B 对其余两方的展平有四个独立行。这个标签的代价为 $H_2(V)=\tfrac32\log_2 4=3$。若想让输入空间维数也完全一样，可以给左图的 A、C 各添两个恒为零的坐标，局部投影能把它们删回去。

<figure class="ill">
<svg viewBox="0 0 536 226" role="img" aria-label="左图两个独立比特沿 AB、BC 共享，标价二。右图一个四值标签由 ABC 共享，标价三">
<path class="rule dash" d="M55 158H211"/><path class="main" d="M55 158 133 23 211 158"/>
<path class="alt" d="M325 158 403 23 481 158Z" style="fill:var(--orange);fill-opacity:.07"/>
<g fill="var(--green)"><circle cx="55" cy="158" r="6"/><circle cx="133" cy="23" r="6"/><circle cx="211" cy="158" r="6"/></g>
<g fill="var(--orange)"><circle cx="325" cy="158" r="6"/><circle cx="403" cy="23" r="6"/><circle cx="481" cy="158" r="6"/></g>
<g text-anchor="middle" class="mono"><text x="34" y="164">A</text><text x="111" y="26">B</text><text x="232" y="164">C</text><text x="304" y="164">A</text><text x="381" y="26">B</text><text x="502" y="164">C</text><text x="77" y="89">i</text><text x="188" y="89">j</text><text x="403" y="119">k ∈ [4]</text></g>
<g text-anchor="middle"><text x="133" y="206">两条线 · 1 + 1 = 2</text><text x="403" y="206">一个凸包 · 1.5 × 2 = 3</text></g>
</svg>
<figcaption>虚线只标三角形底边。右图橙线围住同一个标签的所有读者，[4] 代表四种取值。</figcaption>
</figure>

因此 $H_2(U)< W(S)\log_2 R(U)$，而 $V$ 取等号。两张图的差别来自哪些人需要读同一个下标。这里只用到了[原稿的共享代价与张量积规则](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex#L174-L195)，没有假定能算出一般张量的最优分解。

## 为什么会出现 log-sum-exp

假设有 $M$ 个任务 $T_j$，在 $S$ 的每一个地点都用彼此分离的坐标块，令 $c_j=H(T_j)$。直和的谱点值相加，所以

$$
\begin{aligned}
\exp\!\left(\frac{H(\bigoplus_j T_j)}{w}\right)
 &=\sum_j\varphi(T_j)\\
 &=\sum_j\exp(c_j/w).
\end{aligned}
$$

取对数乘 $w$，把各块分数组成的向量记作 $c$。若允许退化到零宽度，沿用手稿的约定，就得到

$$
\operatorname{soft}_w(c)=
\begin{cases}
 w\log\sum_{j=1}^M \exp(c_j/w),&w>0,\\
 \max_j c_j,&w=0.
\end{cases}
$$

零张量的值按约定为 $-\infty$，在正宽度的指数和中贡献 0。若所有因子都在同一点，任意非零张量都能从一个非零标量经局部映射生成，反过来也能取出一个非零坐标。所以此时非零几何代价全是 0，不能在 $w=0$ 时把 $H$ 除以 $w$。

做一次数字检验。$I_2\oplus I_3=I_5$，在相距 $w=2$ 的两个地点，输入为 $2\log2,2\log3$，于是合并值为 $2\log(2+3)=2\log5$。如果换成张量积，值则是 $2\log2+2\log3=2\log6$。

<figure class="ill">
<svg viewBox="0 0 552 221" role="img" aria-label="直和产生一个二阶和一个三阶对角块，张量积产生六个成对标签">
<g fill="var(--tint)" stroke="var(--mesh)"><rect x="57" y="18" width="150" height="150"/><rect x="336" y="18" width="150" height="150"/></g>
<g stroke="var(--paper)" stroke-width="2"><path fill="var(--green)" d="M57 18h30v30H57zM87 48h30v30H87z"/><path fill="var(--orange)" d="M117 78h30v30h-30zM147 108h30v30h-30zM177 138h30v30h-30z"/>
<path fill="var(--green)" d="M336 18h25v25h-25zM361 43h25v25h-25zM386 68h25v25h-25zM411 93h25v25h-25zM436 118h25v25h-25zM461 143h25v25h-25z"/></g>
<path class="rule dash" d="M117 18v150 M57 78h150 M336 93h150M411 18v150"/>
<g text-anchor="middle"><text x="132" y="200">直和　2 + 3 = 5</text><text x="411" y="200">张量积　2 × 3 = 6</text></g>
</svg>
<figcaption>彩色小方格是非零对角项。左边直接数两种颜色，右边给每一个二值标签配齐三种选择。</figcaption>
</figure>

## 宽度能像温度一样工作吗

先取 $w>0$，令 $a=\max_j c_j$，假设至少有一个有限代价。提取最大的指数项，

$$
\operatorname{soft}_w(c)=a+w\log\sum_j e^{(c_j-a)/w}.
$$

和式至少为 1，因为有一项恰为 1。它至多为 $M$，因为每一项都不超过 1。逐边取对数再乘 $w$ 得

$$
a\le\operatorname{soft}_w(c)\le a+w\log M.
$$

**固定 $c_j$**，令 $w\downarrow0$ 时两边挤到同一个数 $a$。若所有块相同，上界取等。若一块远比其他块贵，在较低温度下它就占主导。

<SoftLab />

还可以用概率解释“主导”的含义。设 $w>0$，各分值有限。对一个 $c_i$ 求导，外层 $\log$ 给出分母，内层指数求导产生的 $1/w$ 与前面的 $w$ 抵消，结果如下。

$$
\frac{\partial\operatorname{soft}_w}{\partial c_i}
=\frac{\exp(c_i/w)}{\sum_j\exp(c_j/w)}.
$$

这些数非负、和为 1，像一组给各块分配的注意力。若 $c_2-c_1=1$，第二块与第一块的权重比为 $e^{1/w}$。低温让这一差异更显著。若两块分值相同，正温度下各占一半。到 $w=0$，函数变成 $\max(c_1,c_2)$，在两者相等处有折角，不能直接沿用导数公式。

::: warning 启发模型 · 温度滑块单独改变了什么
实验把各块分值当作独立输入。若把真实几何图整体按 $t>0$ 倍缩放，$w$ 和所有几何代价 $c_j$ 都会乘 $t$，此时 $c_j/w$ 不变。不能拿固定分值的温度实验预测整体放大后的权重。
:::

## 从直和到普通加法

如果要把同型张量逐项相加，先做直和，再在每个地点把各块的第 $i$ 个基向量都送到同一个第 $i$ 个基向量。这个“折叠”是局部线性操作，因而

$$
\begin{aligned}
H\!\left(\sum_{j=1}^M T_j\right)
&\le H\!\left(\bigoplus_{j=1}^M T_j\right)\\
&\le\max_j H(T_j)+W(S)\log M.
\end{aligned}
$$

第一步可能严格。取 $T_1=I_2,T_2=-I_2$，普通和是零，按约定值为 $-\infty$，直和仍有秩 4。后一步则限制了“许多便宜方案相加”最多能多出多少成本。[下一节](/core/product)会用到 $M$ 次相加的这笔开销。

::: details 自测 · 把一个非零块复制成 8 个直和块，会比原块多多少？
当 $w>0$，把 8 个分数全设成 $c$，得到 $w\log(8e^{c/w})=c+w\log8$。增量是 $3w\log2$，改用以 2 为底的版本则是 $3w$。这与多记一个三比特的分块编号一致。若 $w=0$，直接用最大值规则，增量为 0。
:::
