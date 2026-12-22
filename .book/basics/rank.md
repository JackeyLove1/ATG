# 张量、秩与局部操作

给你一张各地到各地的运费表。假如每个数都能写成“出发地系数 × 目的地系数”，只存两列系数就够了。**秩数的是要叠加几张这样简单的表。** 如果运费还分货物种类，表格就多出一根轴。

## 从外积到张量

在选定的基下，一阶张量是向量，二阶张量是一张矩阵，三阶张量可记作数组 $T_{ijk}$。称

$$
(u\otimes v\otimes w)_{ijk}=u_i v_j w_k
$$

为一个简单张量。非零简单张量的秩为 1。一般张量的秩 $R(T)$ 是能把它表示成简单张量之和的最少项数，约定 $R(0)=0$。这里先在实数域上运算。**阶数**数有几根轴，**秩**数需要几项，二者通常不同。

设 $u=(1,2)^{\mathsf T}$、$v=(3,4)^{\mathsf T}$。逐项相乘得到

$$
u v^{\mathsf T}=\begin{pmatrix}3&4\\6&8\end{pmatrix}.
$$

第二列是第一列的 $4/3$ 倍，所以所有列都沿同一条直线。把右下角的 8 改成 9 后，行列式从 0 变成 $3\cdot9-4\cdot6=3$，两列张成平面。它无法用一个外积表示，但按列拆只要两个外积。

$$
\begin{pmatrix}3&4\\6&9\end{pmatrix}
=\binom{3}{6}(1,0)+\binom{4}{9}(0,1).
$$

<figure class="ill">
<svg viewBox="0 0 560 210" role="img" aria-label="秩一矩阵的列向量同向，秩二矩阵的两个列向量不共线">
<path class="rule" d="M45 14V165H237M323 14V165H515"/>
<path class="main" d="M45 165 181 29m-12 3 12-3-3 12M323 165 459 12m-12 4 12-4-2 12"/>
<path class="alt" d="M45 165 147 63m-12 3 12-3-3 12M323 165 425 63m-12 3 12-3-3 12"/>
<path d="M323 165 425 63 459 12Z" fill="var(--orange)" opacity=".14"/>
<g class="mono"><text x="188" y="34">(4,8)</text><text x="82" y="53">(3,6)</text><text x="463" y="23">(4,9)</text><text x="358" y="58">(3,6)</text></g>
<g text-anchor="middle"><text x="135" y="197">列空间是一条直线</text><text x="416" y="197">列空间是整个平面</text></g>
</svg>
<figcaption>横、纵轴采用不同刻度以放大差异。这不会改变两列是否共线。</figcaption>
</figure>

## 三个参与者如何共享一位

用 $e_0=(1,0)^{\mathsf T}$ 和 $e_1=(0,1)^{\mathsf T}$ 表示两个可区分的标签。三方必须同时读到 0 或同时读到 1，就写

$$
D=e_0\otimes e_0\otimes e_0+e_1\otimes e_1\otimes e_1.
$$

数组的 8 个位置中只有 $000,111$ 两项是 1。这是一个三阶**对角张量**。上面的表达式立刻给出 $R(D)\le2$。怎么证明不能更少？

::: info 逐步推导 · 把两根轴合成一根
保留 $i$ 作行，把 $(j,k)$ 按 $00,01,10,11$ 排成四列，这叫展平。

$$
D_{i,(jk)}=
\begin{pmatrix}
1&0&0&0\\
0&0&0&1
\end{pmatrix}.
$$

如果 $D$ 是一个简单张量，展平后就是 $u(v\otimes w)^{\mathsf T}$，矩阵秩至多为 1。上面两行独立，故至少要 2 项。合并上下界得 $R(D)=2$。
:::

这一招给一般张量的是**下界**。展平后允许右边的向量任意变化，再拆回来还要满足它能写成 $v\otimes w$，所以不能从一个展平的秩直接读出所有高阶张量的秩。

## 反例 · 三种展平都少算了一项 {#slices}

考虑一个只有三个 1 的数组。用 $e_{ijk}$ 缩写 $e_i\otimes e_j\otimes e_k$，令

$$
W_3=e_{100}+e_{010}+e_{001}.
$$

沿第一根轴展平得到 $\begin{pmatrix}0&1&1&0\\1&0&0&0\end{pmatrix}$，秩为 2。交换三根轴，数组不变，另外两种展平的秩也都是 2。我们来证明 $R(W_3)=3$。

1. **切片。** 固定第一根轴的值为 0 或 1，分别得到
   $$
   A=\begin{pmatrix}0&1\\1&0\end{pmatrix},\qquad
   B=\begin{pmatrix}1&0\\0&0\end{pmatrix}.
   $$
   它们线性独立，张成一个二维平面。
2. **假设两项够用。** 每一项 $u\otimes v\otimes w$ 对两张切片的贡献为 $u_0vw^{\mathsf T}$ 与 $u_1vw^{\mathsf T}$。于是 $A,B$ 都在两个秩一矩阵张成的空间里。因为 $A,B$ 已经独立，这个空间恰好就是切片平面，里面必须有两个独立的秩一方向。
3. **数方向。** 平面内任意一张矩阵满足
   $$
   sA+tB=\begin{pmatrix}t&s\\s&0\end{pmatrix},
   \qquad\det(sA+tB)=-s^2.
   $$
   秩一要求行列式为 0 且矩阵非零，只剩下 $s=0,\ t\ne0$。它们都是 $B$ 的倍数，只有一个方向。假设失败。开头的三项表达式给出上界，故秩正好为 3。

<figure class="ill">
<svg viewBox="0 0 540 228" role="img" aria-label="左图对角张量的切片平面上两条坐标轴都是秩一方向，右图 W 张量只有竖轴一个方向。原点均被挖去">
<g class="rule"><path d="M36 96H228M132 23V169M311 96H503M407 23V169"/></g>
<path class="main" d="M36 96H228M132 23V169"/><path class="alt" d="M407 23V169"/>
<g stroke="currentColor" fill="var(--vp-c-bg)" stroke-width="1.5"><circle cx="132" cy="96" r="5"/><circle cx="407" cy="96" r="5"/></g>
<g class="mono"><text x="235" y="101">s</text><text x="143" y="29">t</text><text x="510" y="101">s</text><text x="418" y="29">t</text><text x="156" y="73">st = 0</text><text x="429" y="73">s = 0</text></g>
<g text-anchor="middle"><text x="132" y="204">D · 两个秩一方向</text><text x="407" y="204">W₃ · 一个秩一方向</text></g>
</svg>
<figcaption>每个点代表两张切片的一种线性组合。左图 D 的两张切片组合成 diag(s,t)。彩线去掉空心原点后，恰好标出秩一矩阵。原点的秩为 0。</figcaption>
</figure>

## 哪些操作算局部 {#local-maps}

把三根轴分别交给甲、乙、丙。甲可以任意线性混合自己的坐标，却看不到乙和丙手上的值。三方独立执行矩阵 $A,B,C$ 后

$$
T'_{abc}=\sum_{i,j,k} A_{ai}B_{bj}C_{ck}\, T_{ijk}.
$$

代入 $T_{ijk}=u_i v_j w_k$，三重求和立即分开，得到 $(Au)_a(Bv)_b(Cw)_c$。一项还是至多一项。对原来的 $r$ 项逐项操作，就证明了 $R(T')\le R(T)$。这样的变换叫**限制**，记为 $T'\preceq T$。这个论证从头到尾都**固定参与者的划分**。ATG 中落在同一地点的轴可以合起来操作，落在不同地点的轴仍须分别处理。

~~~mermaid
flowchart LR
  A[共享标签] --> B[甲的映射]
  A --> C[乙的映射]
  A --> D[丙的映射]
  B --> E[输出张量]
  C --> E
  D --> E
~~~

反过来，给一组三方共享的 $r$ 个标签，让甲把第 $\ell$ 个基向量送到 $u_\ell$，乙、丙各自送到 $v_\ell,w_\ell$，就会输出 $\sum_\ell u_\ell\otimes v_\ell\otimes w_\ell$。这正是导论中“从 $r$ 个标签制造秩至多 $r$ 的张量”的理由。

::: warning 反例 · 换一个划分，矩阵秩可以上升
如果甲、乙的两根轴都在原点，同一个人可以对四维向量空间做一次线性操作。令

$$
L(e_0\otimes e_0)=e_0\otimes e_0+e_1\otimes e_1,
$$

再把其余三个基向量送到零。拆成两根轴看，矩阵从 $\operatorname{diag}(1,0)$ 变成 $I_2$，矩阵秩从 1 变成 2。合在同一地点看，输入输出都是非零向量，单方张量秩始终为 1。

若两人分处两地，允许的是 $A\otimes B$。它把 $e_0\otimes e_0$ 送到 $Ae_0\otimes Be_0$，矩阵秩至多为 1，因而做不到上面的变换。应用单调性前，先写清楚谁可以一起操作。
:::

## 两种合并的区别

拿两个大小分别为 2 和 3 的单位矩阵试一遍。

| 操作 | 标签怎么记 | 对角线有几项 |
| --- | --- | --- |
| 直和 $I_2\oplus I_3$ | 先选择分块，再选块内的标签 | $2+3=5$ |
| 张量积 $I_2\otimes I_3$ | 同时选两个标签，得到一对 | $2\times3=6$ |

直和要求各参与者都有独立的坐标块。把两个同样大小的数组逐项相加不产生分块，甚至可能完全抵消。第 2 章的软最大值恰恰依赖这个区别。

::: details 自测 · 令丙把两个基向量都送到数值 1，D 会变成零吗？
不会。丙的一维输出可以略去，剩下 $e_0\otimes e_0+e_1\otimes e_1=I_2$，秩仍为 2。如果丙把 $e_1$ 送到 0，只保留 $e_0$，则剩下一项，秩为 1。单调性允许相等。
:::

参照 [ERH 手稿中的放置张量与共享标签](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2189-L2243)。下节保持同一个整数不变，改换测量它的方式。
