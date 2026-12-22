<script setup>
import DigitLab from '../../.vitepress/theme/DigitLab.vue'
</script>

# 几何构造与最终矛盾

上一节的算术上界覆盖每个可容许的张量族。要反驳它，只需找出一个可容许的张量族，使精确输出持续带来新信息。这里的挑战是，布置副本能帮助通过重数测试，也可能提前泄露输出。

本节走主线。需要核对细节时，依次看[扇区与共享](/erh/aperture)、[每一位的要求](/erh/digit)、[方向筛选](/erh/filter)、[两种进位](/erh/carries)、[逐项相减](/erh/assembly#subtract)。

## 一个会失败的设计

让 $y$ 在 $0,\dots,q-1$ 中自由取值，把标签放在 $O=(0,0)$ 和 $D=(1,0)$。目标方向 $P=(1,t)$ 满足 $D\cdot P=1>3/4$，于是 D 上的副本就能提供所需的重数。在一般数域里，测试对变换后的信号进行。这里的输出是普通整数，自同构固定这些值。现在把最终副本放到 $D/100$。由于这个点在线段内部，半周长没有增加。没有低位补贴，只有一个输出，所以

$$
e(T)=J(T^+)-H(T)=\log q-\log q=0.
$$

[手稿特意列出这个失败案例](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1228-L1237)。它说明“满足局部约束”和“让最终读取有价值”是两个需要同时解决的问题。

## 用一位数字藏住新信息

先看 $\mathbb Q$ 上的整数版本。把低 $m$ 位和额外一位分开，写成 $y=u+q^m v$，其中 $0\le u<q^m$，$0\le v<q$。固定 $u$，从 $0,\dots,q-1$ 独立均匀地抽取 $v,b$，只给出 $u$ 与 $c=(v-b)\bmod q$。知道 $c$ 后 $v$ 还剩几种可能？

对任一个候选 $v$，恰有一个 $b=(v-c)\bmod q$ 符合要求。原来有 $q^2$ 个等概率的 $(v,b)$，固定 $c$ 后留下 $q$ 对，恰好每个 $v$ 各一对。因此高位仍均匀。如果把 $b$ 也给出，$v$ 就唯一确定了。

<DigitLab />

::: warning 启发模型 · 这次计数还缺什么
数字实验计算的是条件下的候选数。手稿要比较的是张量泛函 $H$ 和 $J$，还要控制低位补贴及约化损失。两者没有直接等同。这个例子只解释了为何额外数字要引入独立辅助标签。
:::

把同一件事写成整数等式，

$$
y=\underbrace{u+q^m(v-b)}_{w}+\underbrace{q^m b}_{z}.
$$

$w\bmod q^{m+1}$ 只告诉我们 $u,c$。但在另一个素数 $p\ne q$ 处，$q^m$ 可以求逆，不能把 $z$ 扔掉。于是 $w,z$ 两边都要通过重数测试。将重数写成 $m=q^{u_0}$，反复用 $b^q\equiv b\pmod q$，有 $b^m\equiv b\pmod q$。将 $z$ 改为 $q^m b^m$ 并相应改写 $w=y-z$，不影响 $w\bmod q^{m+1}$。具体取 $q=3,m=3,u=4,v=1,b=2$。此时 $y=31$，原先 $z=54,w=-23$。替换后 $z=27\cdot 2^3=216$，$w=-185$。两个 $w$ 相差 $162=2\cdot81$，模 $3^4$ 都是 58，恰好等于 $4+27\cdot2$。可在模 5 的计算里，两个 $w$ 已不再相等，必须同步跟踪 $z$。

这给了 $m$ 个因子，能否让每个都贡献一个标记？

## 为什么需要平面上的斜率

只看乘积的总次数，不能保证每个因子平均出力。令 $F(X)=1+pX+X^2$。用 $[X^j]$ 表示取相应系数。

$$
[X^2]F(X)^2=1\cdot1+p\cdot p+1\cdot1=2+p^2.
$$

只有中间一项明确贡献了两个 $p$。取 $p=3$，总和是 11，连 3 都不整除。再造一个变量 $Y$，让它只记录第一个因子的次数。此时

$$
\begin{aligned}
[X^2]F(XY)F(X)&=1+p^2Y+Y^2,\\
{[X^2Y]}F(XY)F(X)&=p^2.
\end{aligned}
$$

把次数写成平面点。第一因子取 $j$ 次、第二因子取 $k$ 次时，坐标为 $(j+k,j)$。当 $j+k>0$ 时，斜率 $j/(j+k)=1/2$ 强制 $j=k$。一条额外的坐标轴把三种分拆区分开了。

<figure class="ill">
<svg viewBox="0 0 552 244" role="img" aria-label="在横坐标总次数二处，纵坐标零、一、二对应三种分拆，斜率二分之一选出中间项">
<path class="rule" d="M65 13V200H502l-8-5m8 5-8 5"/>
<path class="rule dash" d="M225 200V109H65 M385 200V18H65"/>
<path d="M65 200 385 92V126Z" fill="var(--orange)" opacity=".14"/>
<path class="main" d="M65 200 385 18 M65 200H385"/>
<path class="alt" d="M65 200 385 109"/>
<g fill="var(--green)"><circle cx="385" cy="18" r="6"/><circle cx="385" cy="200" r="6"/></g>
<circle cx="385" cy="109" r="7" fill="var(--orange)"/>
<text x="12" y="24">j</text><text x="42" y="24">2</text><text x="42" y="114">1</text><text x="42" y="205">0</text><text x="221" y="224">1</text><text x="381" y="224">2</text><text x="494" y="226">j + k</text>
<text x="403" y="24">2 + 0</text><text x="403" y="114" class="hot">1 + 1</text><text x="403" y="188">0 + 2</text><text x="236" y="186" class="hot">斜率 1/2</text>
</svg>
<figcaption>纵轴记录第一份因子拿到的次数。只指定横轴选中三个点，再指定斜率就只剩橙点。</figcaption>
</figure>

### 从两项推广到多个方向

手稿把上例的次数对换成对偶平面里的向量，称为动量。设总向量是 $(1,1/2)$。若两部分严格沿斜率 1 和 0 分解，记它们为 $(a,a)$ 与 $(b,0)$。比较纵坐标得 $a=1/2$，再比较横坐标得 $b=1/2$。

即使只限制在窄扇区，结论也近似成立。设 $a,b\ge0$，$a+b=1$，两条斜率为 $1+\epsilon_1,\epsilon_2$，其中 $|\epsilon_i|\le\varepsilon$。纵坐标给出

$$
\left|a-\frac12\right|
=|a\epsilon_1+b\epsilon_2|
\le(a+b)\varepsilon=\varepsilon.
$$

要把这个直观原理用到标记，必须排查**所有**可能的动量分拆。在[原稿的乘积规则](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1147-L1175)中，排除已经给满 $m$ 个标记的因子后，通常对各分拆先加再取最小值，结果封顶为 $m$。若没有分拆，直接取 $m$。特殊分拆 $0=0+0$ 只能用两者的最大值。上面的两项计算只演示如何约束分拆，并未验证完整的标记测试。

这一步解释了“方向过滤”的用途。原稿还要把信号分拆到适当地点，通过受控置换构造反射效果。递推乘到第 $i$ 个因子时，筛出迫使新因子承担约 $1/i$ 份额的方向，让最终的 $m$ 个因子各在约 $1/m$ 的水平尺度贡献标记。[原稿的斜率与扇区说明](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1383-L1424)

### 三个因子，为什么不能只挑一种分拆 {#three-tags}

用[原稿关于频率 $1/m$ 的例子](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2868-L2894)做一次小计算。这里把原稿的谱约束当作前提。某个信号在第 $j$ 层的谱，是它未能通过第 $j$ 个标记测试的动量集合。最后一层取 $j=m$。一个动量若在最后一层谱之外，就已经通过全部 $m$ 个标记。[谱与标记的约定](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2786-L2807)

令 $m=3$，每个因子在仍需检查的最后一层谱上，其水平坐标至多为 $\beta=2/5$。另假设在 $[1/5,2/5]$ 上每个因子都能取得至少一个标记。目标水平坐标为 1。

若只看平均分拆 $1=1/3+1/3+1/3$，似乎马上就能得到三个标记。还必须排除某个因子的份额太小。对任一需要检查的三项分拆 $s_1+s_2+s_3=1$，都有

$$
s_1=1-s_2-s_3\ge 1-2\cdot(2/5)=1/5.
$$

交换下标，三个份额都落在给定区间，全部为正。更仔细地说，原稿的乘积规则先把前两项相乘。由谱的加法包含关系，乘积最后一层谱的水平坐标至多为 $2\beta=4/5$。现在把总动量拆成前两项的乘积与第三项。若前两项的乘积已经给满标记，这种分拆就无需再查。否则前两项的总水平坐标至少为 $1-2/5=3/5$，也至多为 $4/5$。所以第三项至少占 $1/5$。前两项再拆开时，每个因子至多占 $2/5$，因而每个至少占 $1/5$。两步都避开了零动量的特殊分拆，所以先能保住两个标记，再加最后一个。若某一层没有需查的分拆，就直接给满。

<figure class="ill">
<svg viewBox="0 0 542 205" role="img" aria-label="三条长度合计为一的分拆，均分与最偏合法分拆均满足上限。最后一行前两项都取到上限时，第三项仍至少占五分之一">
<g text-anchor="middle"><text x="112" y="23">0</text><text x="272" y="23">2/5</text><text x="432" y="23">4/5</text><text x="512" y="23">1</text></g>
<path class="rule dash" d="M112 32V169M272 32V169M432 32V169M512 32V169"/>
<g fill="var(--green)"><rect x="112" y="48" width="133.33" height="39"/><rect x="112" y="114" width="160" height="39"/></g>
<g fill="var(--indigo)"><rect x="245.33" y="48" width="133.34" height="39"/><rect x="272" y="114" width="160" height="39"/></g>
<g fill="var(--orange)"><rect x="378.67" y="48" width="133.33" height="39"/><rect x="432" y="114" width="80" height="39"/></g>
<g text-anchor="middle" fill="var(--paper)"><text x="179" y="74">1/3</text><text x="312" y="74">1/3</text><text x="445" y="74">1/3</text><text x="192" y="140">2/5</text><text x="352" y="140">2/5</text><text x="472" y="140">1/5</text></g>
<text x="13" y="74">平均分配</text><text x="13" y="140">边界情形</text>
<text x="312" y="194" text-anchor="middle">总水平坐标为 1</text>
</svg>
<figcaption>前两段即使都顶到上限，第三段也不会小于 1/5。真正的构造还须保证这里假设的谱和标记条件对每个要求的测试都成立。</figcaption>
</figure>

## 把额外数字的收益加起来

正式构造使用正则数据的形状、区间与间隔，**不使用素数过剩不等式**。它仍需同时处理数域、整性、进位和重数检验。以下分成三项，说明各自需要证明的内容。

1. **多留几位。** 在整数模型中改为 $y=Y_0+q^mY_1$，两段各含 $m$ 位、$A=\lfloor\sqrt{\log m}\rfloor$ 位。于是 $\log|y|\le m\log q+A\log q$。固定 $q$ 时，$A\log q=o(\log m)$，符合算术侧留下的高度余量，同时 $A\to\infty$。
2. **每位做两件事。** 对每个相关位置造信号 $z_j$ 来满足局部重数测试，同时有独立来源的数字 $o_j$ 来贡献读取增量。在低位已经给出后，两者按位权换算的差要能在规定区域中恢复，而不额外增加 $J$。[原稿的单个数字条件](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7069-L7119)
3. **把公共成本消掉。** 把 $J(T^+)$ 的下界减去 $H(T)$ 的上界时，双方完全相同的基准项抵消。起始张量的 $H$ 与约化后相应的 $J$ 仍可能不同，必须另估这个差。再扣去低位补贴。剩下的主要收益来自最终副本。方向超出指定扇区的损失、进位的可能取值成本和每位误差之和，靠分阶段选择精度控制为 $o(A)$。[合并估计](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7290-L7315) · [相消与进位控制](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7417-L7509)

::: tip 手稿结论 · 几何下界
给定正则数据，固定充分大的 $q$ 及相容的 $H,J$，存在一个可容许张量族满足

$$
\begin{aligned}
e(T)&\ge\frac{\Delta\log q}{100}A-o(A),\\
\Delta&=\frac12\int_2^3\frac{dt}{(1+t^2)^{3/2}}.
\end{aligned}
$$

[Geometric construction 原文](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2988-L3005)。上面的低维例子说明构造要达到的效果。把所有方向和数字的误差同时压住，使用的是原稿的构造定理。
:::

常数的符号可以自己验算。用商法则求导，

$$
\begin{aligned}
\left(\frac{t}{\sqrt{1+t^2}}\right)'
 &=\frac{1}{\sqrt{1+t^2}}-\frac{t^2}{(1+t^2)^{3/2}}\\
 &=\frac{1}{(1+t^2)^{3/2}}.
\end{aligned}
$$

代入积分上下限就有

$$
\Delta=\frac12\left(\frac{3}{\sqrt{10}}-\frac{2}{\sqrt5}\right)
\approx 0.027128>0.
$$

下界中的分母 100 对应最终副本放在 $D/100$。

上面的正项要能保留下来，还要证明[逐位读取时的独立性](/erh/carries#column)，并让[整数进位的对数取值数](/erh/assembly#carry-size)增长得比额外位数慢。

## 两条不等式怎样相撞

~~~mermaid
flowchart TD
  A[假设 ERH 失败] --> B[选正则数据及充分大的 q]
  B --> C[在相同数据上固定 H 和 J]
  C --> D[上界适用所有可容许族]
  C --> E[构造一个可容许族]
  D --> F[对构造出的同一族比较]
  E --> F
  F --> G[上极限非正与正无穷矛盾]
~~~

关键在量词。先确定几何构造要求的素数下限，再由反设的素数过剩结论挑出一个超过下限的合适固定素数和相应正则数据。选定一对 $H,J$ 后不再更换。算术上界对**每个**可容许族都成立，当然也就适用于几何定理给出的**那一个**族。

写 $c=\Delta\log q/100>0$。两边合起来要求

$$
cA-o(A)\le e(T)\le o(1).
$$

充分大时，左边的误差绝对值小于 $cA/2$，右边的上界小于 1。再令 $m$ 大到 $A>2/c$，就要求同一个实数同时大于 1 又小于 1。于是最初关于临界线外零点的假设不能成立。[手稿的最终合并](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11427-L11454)

<figure class="ill">
<svg viewBox="0 0 552 248" role="img" aria-label="横轴为增大的尺度，绿色上界趋近零，橙色下界上升。交点以后没有同时满足两条件的数。">
<path class="rule" d="M44 12V212H520l-8-5m8 5-8 5"/>
<path d="M57 48C128 101 149 124 207 140L57 192Z" fill="var(--tint)"/>
<path class="main" d="M57 48C128 101 149 124 207 140S342 183 500 198"/>
<path class="alt" d="M57 192 207 140 500 38"/>
<path class="rule dash" d="M207 140V212 M376 81V183"/>
<circle cx="207" cy="140" r="5" fill="var(--ink)"/>
<g font-size="15"><text x="13" y="25">e</text><text x="455" y="237">尺度增大</text><text x="63" y="31" fill="var(--green)">算术上界</text><text x="417" y="29" class="hot">几何下界</text><text x="74" y="147">可相容</text><text x="391" y="133">无可取值</text></g>
</svg>
<figcaption>图只表示最终的大小关系。真正的误差项未必单调，手稿没有从这张示意图推算有限交点。</figcaption>
</figure>

::: details 自测 · 如果上界也只对某一个张量族成立，还能推出矛盾吗？
一般不能。上界可能只约束一族，几何下界由另一族实现。还必须保证数据、泛函、低位补贴和输出归一化一致。上述全称命题正是把两条不等式接在一起的条件。
:::
