<script setup>
import PrimeLab from '../../.vitepress/theme/PrimeLab.vue'
</script>

# 赋值与经典乘积公式

把 72 和 75 放到数轴上，相差 3。换个问题，哪个数更接近“能被很大的 2 的幂整除”？72 能连续除以 2 共 3 次，75 一次也不行。数论经常同时保留这两种观察。

## 第一把尺子读大小

实数或复数 $x$ 用通常的绝对值 $|x|_\infty$。数组则把每个元素的绝对值平方再相加，最后开平方，得到欧几里得范数，也叫 Frobenius 范数。

$$
\|T\|_F=\left(\sum_{i,j,\dots}|T_{ij\dots}|^2\right)^{1/2}.
$$

矩阵 $\begin{pmatrix}3&0\\0&4\end{pmatrix}$ 的范数是 $\sqrt{9+16}=5$。如果只把第一个元素改成 3.01，误差的范数为 0.01，相对误差是 $0.01/5=0.002$。比较不同规模的张量时，分母至关重要。

## 第二把尺子读整除性

对非零整数 $a$，令 $v_p(a)$ 为素数 $p$ 在 $a$ 的素因子分解中出现的次数，称为 $p$ 进赋值（$p$-adic valuation）。对非零有理数 $x=a/b$，定义

$$
v_p(x)=v_p(a)-v_p(b),\qquad |x|_p=p^{-v_p(x)}.
$$

约定 $v_p(0)=+\infty$，$|0|_p=0$。整除得越深，$p$ 进绝对值越小。例如 $72=2^3\cdot3^2$，于是 $|72|_2=1/8$，$|72|_3=1/9$，$|72|_5=1$。

两数之间的距离取 $|a-b|_p$。例如 1 和 9 写成二进制分别是 $0001$ 和 $1001$，低三位相同。它们的差是 8，故 2 进距离恰好 $1/8$。

<figure class="ill">
<svg viewBox="0 0 544 224" role="img" aria-label="普通数轴上 1 和 9 相距 8。模 2、4、8 分组时两数同组，到模 16 才分开。">
<path class="rule" d="M30 40H510M70 34V46M470 34V46"/>
<g fill="var(--green)"><circle cx="70" cy="40" r="6"/><circle cx="470" cy="40" r="6"/></g>
<rect x="108" y="82" width="326" height="120" rx="60" fill="var(--tint)" stroke="var(--green)"/>
<rect x="157" y="100" width="228" height="90" rx="45" fill="none" stroke="var(--green)"/>
<rect x="208" y="119" width="126" height="58" rx="29" fill="none" stroke="var(--green)"/>
<g fill="var(--orange)"><circle cx="244" cy="148" r="16"/><circle cx="298" cy="148" r="16"/></g>
<g text-anchor="middle"><text x="70" y="25">1</text><text x="470" y="25">9</text><text x="270" y="25">通常距离 8</text><text x="244" y="154" fill="var(--paper)">1</text><text x="298" y="154" fill="var(--paper)">9</text></g>
<g class="small"><text x="402" y="147">模 2</text><text x="348" y="147">模 4</text><text x="263" y="116">模 8</text><text x="279" y="70">模 16 才分开</text></g>
</svg>
<figcaption>圆角区域表示同余类的包含关系，大小只表示层次。若两个整数模 p 的 k 次幂同余，它们的 p 进距离就至多是 p 的负 k 次幂。</figcaption>
</figure>

取不同时为零的整数 $a,b$，设 $k=\min(v_p(a),v_p(b))$。因为两项都含 $p^k$，它们的和也含 $p^k$。所以 $v_p(a+b)\ge k$，用 $p$ 的负幂改写就得到更强的三角不等式

$$
|a+b|_p\le \max(|a|_p,|b|_p).
$$

两个数都为 0 时，两边同为 0。若是有理数，先乘同一个正整数清掉分母，再用 $v_p(xy)=v_p(x)+v_p(y)$ 消去两边相同的因子。

什么时候严格小于？若 $v_p(a)<v_p(b)$，除去公因子 $p^k$ 后，前者模 $p$ 非零，后者模 $p$ 为零，和就不可能再被 $p$ 整除。两赋值相等时才可能进一步抵消。例如 $1+7=8$，两个加数的 2 进绝对值都是 1，和的 2 进绝对值却只有 $1/8$。

## 所有尺子的读数怎样相消

非零有理数写成 $x=\pm\prod_p p^{a_p}$，其中 $a_p$ 是整数，只有有限多个非零。取通常绝对值，符号消失。取 $p$ 进绝对值，只留下对应的负指数。逐项相乘就有

$$
|x|_\infty\prod_p |x|_p
=\left(\prod_p p^{a_p}\right)
 \left(\prod_p p^{-a_p}\right)=1.
$$

这就是有理数的**乘积公式**。取自然对数后是 $\log|x|_\infty+\sum_p\log|x|_p=0$。把一种绝对值看作一个观察位置，简称一个**处**。通常绝对值对应无穷处，每个素数对应一个有限处。

::: info 逐步推导 · 分母的读数会大于 1
$x=12/5=2^2\cdot3\cdot5^{-1}$。四个非平凡因子分别是 $12/5,1/4,1/3,5$。它们相乘等于 1。只看整数时看不到最后这种大于 1 的有限处读数。
:::

对非零整数，所有 $v_p$ 都非负。把有限处的项移到等号右边，可以把 $\log|n|$ 分成一段段 $v_p(n)\log p$。拖动滑块，比较 64、72 和 97 的分法。

<PrimeLab />

## 从恒等式提取一个不等式

设 $S$ 是有限素数集，$r$ 是正整数。如果整数 $n\ne0$ 且每个 $p\in S$ 都满足 $p^r\mid n$，丢掉其他素数的非负贡献，得到

$$
\begin{aligned}
\log|n|&=\sum_p v_p(n)\log p\\
&\ge\sum_{p\in S}v_p(n)\log p\\
&\ge r\sum_{p\in S}\log p.
\end{aligned}
$$

例如同时被 $2^2$、$3^2$ 和 $5^2$ 整除的非零整数，绝对值至少为 $30^2=900$。倘若还知道 $|n|\le800$，就矛盾了。**非零条件不可丢**，因为 0 可以被所有素数的任意高次幂整除。

这段推导预告了 [ERH 原稿的整数模型](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L215-L258)。局部信息能在同一个非零对象上相加，整体大小则为总和设限。到张量那里，某些素数会使两个方向合并，即使矩阵每个元素都不被指定的素数 $p$ 整除，模 $p$ 仍可能损失秩。[用 5 和 25 做一次对照](/cases/local)。

::: details 自测 · 16 与 48 的 2 进距离是多少？它们通常的距离呢？
差的绝对值是 $32=2^5$，所以 2 进距离是 $1/32$，通常距离为 32。这说明两把尺子可以给出相反的远近感觉。
:::
