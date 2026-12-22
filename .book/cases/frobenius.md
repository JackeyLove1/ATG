<script setup>
import WindowLab from '../../.vitepress/theme/WindowLab.vue'
</script>

# 一个窗口里素数多，换个尺度还多吗？

设想把同一叠素数卡片按颜色分堆。每张卡片的颜色由一个数域决定，分值由素数本身决定。要比较两个窗口，先固定颜色，再把窗口内属于这种颜色的分数加起来。这里用最小的非平凡数域之一，把[素数过剩](/erh/zeros#excess)的三个步骤分开计算。

## 从一张纸上的格点到两种素数

取 $K=\mathbb Q(i)$，元素形如 $a+bi$，其中 $a,b$ 为有理数，$i^2=-1$。它的整数环是 $\mathbb Z[i]$。把整数系数按素数 $p$ 取余，相当于保留一个满足 $t^2+1=0$ 的符号 $t$。这给出

$$
\mathbb Z[i]/(p)\simeq\mathbb F_p[t]/(t^2+1).
$$

**在 3 处。** 模 3 的平方只有 0、1，故 $t^2+1$ 没有根。二次多项式若能分解必有一次因子，因此它不可约。商环是一个域，元素为 $a+bt$，每个系数有 3 种取值，共 9 个。理想 $(3)$ 本身就是素理想，范数为 9。

**在 5 处。** $2^2\equiv-1\pmod5$，所以 $t^2+1=(t-2)(t+2)$。把 $a+bt$ 分别代入 $2,-2$，得到两个读数 $u=a+2b,v=a-2b$。可以反解出

$$
a=(u+v)/2,\qquad b=(u-v)/4,
$$

因为 2 和 4 在模 5 下都有逆元。于是商环分成 $\mathbb F_5\times\mathbb F_5$。两次求值映射的核对应两个不同的素理想，各有 5 个余类。也可以直接看 $5=(2+i)(2-i)$。

<figure class="ill">
<svg viewBox="0 0 528 218" role="img" aria-label="素数 3 上方有一个范数为 9 的素理想，5 上方有两个范数为 5 的素理想">
<path d="M263 8V206" class="rule dash"/>
<path class="main" d="M128 56V130"/><path class="alt" d="M395 56V82L335 130M395 82 455 130"/>
<g fill="var(--tint)" stroke="var(--green)" stroke-width="2"><circle cx="128" cy="34" r="22"/><rect x="73" y="130" width="110" height="43" rx="6"/></g>
<g fill="var(--paper)" stroke="var(--orange)" stroke-width="2"><circle cx="395" cy="34" r="22"/><rect x="282" y="130" width="107" height="43" rx="6"/><rect x="402" y="130" width="107" height="43" rx="6"/></g>
<g text-anchor="middle"><text x="128" y="40">3</text><text x="395" y="40">5</text><text x="128" y="157">N = 9</text><text x="335" y="157">N = 5</text><text x="455" y="157">N = 5</text><text x="128" y="202">一个素理想</text><text x="395" y="202">两个素理想</text></g>
</svg>
<figcaption>同样是数域次数 2。左边给一个剩余次数为 2 的处，右边给两个剩余次数为 1 的处。两边的局部次数之和都是 2。</figcaption>
</figure>

因此 Dedekind 欧拉乘积里，3 对应 $(1-9^{-z})^{-1}$，5 对应 $(1-5^{-z})^{-2}$。这里用 $z$ 表示复变量，给稍后的伸缩参数 $s$ 留出名字。[欧拉乘积的背景](https://math.mit.edu/classes/18.785/2015fa/LectureNotes17.pdf#page=4)

## 只算一次取幂，就能给素数分类

固定有理数的域自同构只能把 $i$ 送到 $i$ 或 $-i$，即恒等或复共轭。对奇素数 $p$，算术 Frobenius 在剩余域里把 $i$ 送到 $i^p$。用 $i^4=1$ 便得

$$
i^p=\begin{cases}i,&p\equiv1\pmod4,\\-i,&p\equiv3\pmod4.\end{cases}
$$

这两个值模奇素数仍能区分，因为 $2i$ 可逆。素数 2 在这里分歧，$t^2+1=(t+1)^2$，本页的和不计它。群只有两个元素，两个共轭类都只有一个成员。所以选定其中一类后，命中计 1，未命中计 0。[高斯整数的 Frobenius 算例](https://venhance.github.io/napkin/Parts/part-15-napkin-algebraic-nt-ii.pdf#page=31)

为何素数 5 上方有两个处，却只在和里算一次？每个处的权重是 $1/2$，两处的 Frobenius 都是恒等，相加就是 1。素数 3 上方只有一个处，它的权重为 $2/2=1$。此处用的是[原稿按局部次数加权的公式](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1646-L1691)。

::: details 更大的群里为何要除以共轭类的大小？
设 $G$ 的大小为 $d$，$C$ 是指定元素 $\eta$ 的共轭类。对给定的 $\sigma$，想从全部 $g\in G$ 中找出满足 $g^{-1}\sigma g=\eta$ 的比例。若 $\sigma$ 不属于 $C$，比例为 0。否则，当 $g$ 遍历群时，$g^{-1}\sigma g$ 会等次数地取遍 $C$ 的所有元素。因为再乘一个固定的群元素，就在对应的两组解之间给出双射。所以比例恰为 $1/|C|$。

例如置换三个字母的群有 6 个元素，交换两个字母的元素有 3 个。把指定的对换共轭到另一个指定的对换，共有 2 种方式，故权重是 $2/6=1/3$。这解释了原稿里的 $F_C=\mathbf1_C/|C|$。
:::

## 计算同一个集合的两个伸缩

取 $X=7,\ q=5,\ L=[1,5]$，只挑余数为 3 的素数。条件 $sp/X\in L$ 等价于 $7/s\le p\le35/s$，所以原稿的有限和在这里是

$$
S(s)=\sum_{\substack{7/s\le p\le35/s\\p\equiv3\bmod 4}}
 \frac{p-1}{p^2}\log p .
$$

对数长度保持为 $\log(35/s)-\log(7/s)=\log 5$，数域次数为 2，比较基准为 $(\log 5)/2\approx0.80472$。

<WindowLab />

- $s=1$ 时挑中 $7,11,19,23,31$。首项是 $(6/49)\log7$，五项相加约 $0.82086$，比基准多约 $0.01614$。
- $s=2$ 时只剩 7 和 11。加权和约 $0.43645$，低于同一基准。因此在整个 $[1,2]$ 上取下确界，结果一定不超过 $S(2)$，特别地小于 $0.437$。

::: warning 算例的边界
这个计算只检查[加权和的定义](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1555-L1588)。我们用完整区间 $L$、小尺度 $X=7$ 和手选的伸缩，未构造原稿的正则数据。原稿要求选定同一个裁边集合，在所有允许伸缩上都多出指定的正量，并能把尺度送向无穷。[返回正式量词](/erh/zeros#excess)
:::
