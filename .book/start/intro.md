# 当矩阵乘法遇见黎曼猜想

在桌上摆三张纸，分别写上 $A_{ij}$、$B_{jk}$ 和 $C_{ki}$。现在给 $j$ 换一个值。前两张纸必须一起改，第三张纸可以不动。**谁需要同时知道同一个下标？** 这是算术张量几何（Arithmetic Tensor Geometry，ATG）最容易上手的问题。

## 从一次矩阵乘法提取一张图

设 $A,B,C$ 都是 $d\times d$ 矩阵，先把矩阵乘积变成一个数。取迹就是把对角元加起来，逐层展开有

$$
\begin{aligned}
\operatorname{tr}(ABC)
&=\sum_i(ABC)_{ii}\\
&=\sum_{i,k}(AB)_{ik}C_{ki}\\
&=\sum_{i,j,k} A_{ij}B_{jk}C_{ki}.
\end{aligned}
$$

为什么允许多放一张纸 $C$？让它只有 $(k,i)$ 处是 1，其余全为 0，最后一行就只剩 $\sum_j A_{ij}B_{jk}=(AB)_{ik}$。所以这个三线性式保存了矩阵乘法的**全部输出**。固定任意两张纸，它对余下那张纸的元素是线性的。

**手算一次，为什么要交换两个下标？** 取

$$
A=\begin{pmatrix}1&2\\3&4\end{pmatrix},\qquad
B=\begin{pmatrix}2&1\\0&3\end{pmatrix},\qquad
AB=\begin{pmatrix}2&7\\6&15\end{pmatrix}.
$$

若想取出第 1 行第 2 列，选 $C=E_{21}$，即只有第 2 行第 1 列为 1 的矩阵。右乘它会把 $AB$ 的第 2 列搬到第 1 列，另一列归零。于是

$$
\operatorname{tr}\!\begin{pmatrix}7&0\\15&0\end{pmatrix}
=7=1\cdot 1+2\cdot 3.
$$

改用 $E_{12}$ 会读出 6。两个结果不同，正好用来检查公式里 $C$ 的下标次序。

把三张纸缩成三点。下标 $j$ 出现在 $A,B$ 两处，连一条边。同理画出 $i,k$。再问一个稍有不同的问题，若三处读的是**同一个二值下标**，该画几条边？

<figure class="ill">
<svg viewBox="0 -6 560 232" role="img" aria-label="左边是矩阵乘法的三条不同共享边，右边是一个标签由三点共同读取">
<path class="main" d="M50 150 135 30 220 150Z"/>
<path d="M342 150 427 30 512 150Z" fill="var(--tint)" stroke="var(--green)" stroke-width="2"/>
<path class="alt dash" d="M342 150 427 110 512 150 M427 110V30"/>
<g fill="var(--green)"><circle cx="50" cy="150" r="6"/><circle cx="135" cy="30" r="6"/><circle cx="220" cy="150" r="6"/><circle cx="342" cy="150" r="6"/><circle cx="427" cy="30" r="6"/><circle cx="512" cy="150" r="6"/></g>
<g text-anchor="middle"><text x="135" y="18">A</text><text x="31" y="155">B</text><text x="239" y="155">C</text><text x="427" y="18">A</text><text x="323" y="155">B</text><text x="531" y="155">C</text>
<g class="hot" font-size="20" font-style="italic"><text x="77" y="85">j</text><text x="193" y="85">i</text><text x="135" y="173">k</text></g>
<circle cx="427" cy="110" r="17" fill="var(--orange)"/><text x="427" y="115" fill="var(--paper)">j</text>
<text x="135" y="211">三个独立下标，两两共享</text><text x="427" y="211">一个下标，三处共享</text></g>
</svg>
<figcaption>两图不按长度比例绘制。左图中每条边可独立选值。右图的橙线只表示三处读同一个标签，中心没有添设第四个计算站。</figcaption>
</figure>

如果 $d=2$，左图允许 $2^3=8$ 种下标组合，右图只有 2 种。可见图形的外轮廓相同，表达的任务却不同。后面算半周长时，必须**逐个共享下标**画凸包。

## Strassen 为什么研究一整族量

假设有一套乘法方案，把三线性式写成

$$
\sum_{\ell=1}^r f_\ell(A)\,g_\ell(B)\,h_\ell(C),
$$

其中 $f_\ell,g_\ell,h_\ell$ 都是线性函数。先算 $r$ 个乘积 $f_\ell(A)g_\ell(B)$，再按 $h_\ell$ 的系数组合，就拿到了 $AB$ 的每一项。求最小的 $r$，就是在问这个张量的秩。在这个模型中，我们只数两边输入之间的乘法，暂时不计线性组合的代价。

固定非零张量 $T$。做 $n$ 次张量积，再把同一参与者的 $n$ 根轴合在一起，得到张量幂 $T^{\otimes n}$。例如每根轴有 2 个标签，做两次后每根合并轴有 $00,01,10,11$ 共 4 个标签。这里每个系数是两份系数的乘积。若只想在两个分块里各保留一份原任务，用的是直和。两套分解两两相乘，项数至多相乘，因此

$$
R(T^{\otimes(n+m)})\le R(T^{\otimes n})R(T^{\otimes m}).
$$

取自然对数，记 $a_n=\log R(T^{\otimes n})$，补上 $a_0=0$。于是 $0\le a_{n+m}\le a_n+a_m$。极限为什么存在？

::: details 推导 · 把长任务切成等长的块
任取正整数 $k$，做带余除法 $n=qk+r$，$0\le r<k$。反复用次可加性，$a_n\le q a_k+a_r$。除以 $n$ 后

$$
\inf_{j\ge1}\frac{a_j}{j}\le\frac{a_n}{n}
\le\frac{a_k}{k}+\frac{\max_{0\le r<k}a_r}{n}.
$$

右边第二项的分子在 $k$ 固定后就是常数。先令 $n$ 趋于无穷，得到上极限至多为 $a_k/k$。这一点对每个 $k$ 都成立，所以上极限至多等于左端的下确界。下极限又至少为这个下确界，二者一致。
:::

对极限取指数，得到**渐近秩** $\widetilde R(T)=\lim_{n\to\infty} R(T^{\otimes n})^{1/n}$。能否不找出最优算法，先证明任何算法至少要付出多少？

::: info 逐步推导 · 一个下界怎样跨过所有张量幂
在固定的一组参与者上，取一个非负函数 $\varphi$。它给单位张量打 1 分，给零张量打 0 分。直和时分数相加，张量积时相乘，分别对各方做线性操作时不增。这叫一个**谱点**。所有这类函数组成渐近谱。

$r$ 项分解可由 $r$ 份互相分块的单位张量经局部线性映射得到。因而 $\varphi(T)\le r$。再应用到 $n$ 次幂，就有 $\varphi(T)^n\le R(T^{\otimes n})$。两边开 $n$ 次方再取极限，得到同一个下界 $\varphi(T)$。
:::

这解释了 [Strassen 的渐近谱工作](https://doi.org/10.1515/crll.1988.384.102)为何有用。不同谱点会看见不同的限制。知道其中一个就能给出下界，求全部谱点则是更困难的问题。

## 从几何到素数，中间发生了什么

想象在三个地点传纸条。相距越远，共享同一个值越贵。把这个直觉落实为谱点的规则，必须同时保证局部处理不涨价，独立任务相乘时对数代价相加。一个出人意料的结果是，平面上所有读取同一比特的地点，其代价能由凸包的**半周长**读出。

现在把纸上数据限定为整数。每个素数 $p$ 都给出一种压缩方法，即只看除以 $p$ 的余数。两列原本不同的数据可能变成同一列。若很多素数都能让同一个对象变简单，原对象要有多大才可能容纳这些变化？最小的例子是整数 $30$。它在模 $2,3,5$ 时都变成零，而能做到这点的非零整数绝对值至少为 $2\cdot3\cdot5$。

~~~mermaid
flowchart TD
  A[矩阵乘法的共享下标] --> B[谱点给出计算下界]
  B --> C[把下标放在平面上]
  C --> D[共享代价]
  E[各素数处的整除性] --> F[张量的局部与整体比较]
  D --> F
  F --> G[限制加权素数和]
~~~

::: warning 启发模型 · 信息传输的边界
通信故事帮助记住哪些下标属于同一方。本文的代价由数学泛函定义，不能直接当作实际网线长度、带宽或运行时间。最后一步还需要专门的张量构造，以及把零点同素数联系起来的显式公式。
:::

## 沿着原稿读

- **1988**　[The asymptotic spectrum of tensors](https://doi.org/10.1515/crll.1988.384.102) 给出从张量比较研究渐近计算成本的出发点。
- **2026 年 11 月 24 日**　[欧几里得张量几何手稿](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/build/main.tex)在实 Hilbert 空间中给指标安排位置，用归一化平均宽度描述共享代价。本教程只取平面。
- **2026 年 12 月 12 日**　[发布记录](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/history.md#december-12-2026)列出标注为 12 月 11 日版的 [ATG](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex#L76-L105)、[全局与局部比较](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)及 [Dedekind ζ 函数 ERH](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L85-L123) 手稿。前两份发展工具，最后一份把它们用在素数的加权计数上。
- **2026 年 12 月 19 日**　[BSD 系列](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/history.md#december-19-2026)进一步讨论椭圆曲线的秩、零点与算术群。

::: tip 手稿结论 · 这里怎样使用“证明”一词
本教程以 [公开仓库的固定版本](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/README.md) 为准。标为“手稿结论”的段落陈述原稿中的结果和前提，引用处可直接回读原文。作者将材料定位为验证阶段不一的研究产出。正文会明确哪些推导在本地完成，哪些环节引用原稿。Lean 的覆盖范围另见[最后一节](/more/lean)。
:::

::: details 自测 · 两图的三个地点均组成边长为 1 的等边三角形，每个下标有两个值。以比特为单位，代价各是多少？
每条边共享一个独立比特，代价分别为 1，合计 3。右图只共享一个比特，代价为三角形半周长 1.5。若把左图误当成一个三方共享下标，就会少算一半。
:::

下一节先用两张 $2\times2$ 的表，把“局部操作不能让任务变难”算一遍。
