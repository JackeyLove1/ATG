<script setup>
import InterpolationLab from '../../.vitepress/theme/InterpolationLab.vue'
</script>

# 用一次共同取样恢复多份精确输出

想从 $(z+cw)$ 中读出 $w$，却不知道干扰量 $z$。取两个不同的 $c$，两次相减就能消掉它。现在有很多份不同的 $(z_j,w_j)$，如果每份各带一套取样下标，下标本身就会占去太多信息。原稿的办法是让各份共享同一列 $c$，**相乘后读取最高次项**。

本页 $B$ 表示复制份数，上一页的压力增量已经求完。固定一条输出通道，令 $w=h(y)$，目标位置 $V=D/100$。

## 1　先手算一个二次多项式 {#interpolate}

给两份都用同一个 $c$。取 $z_1=1,z_2=4,w_1=2,w_2=3$，
$$
P(c)=(1+2c)(4+3c)=4+11c+6c^2.
$$
假装我们不知道展开式，只看 $P(1)=21,P(2)=50,P(3)=91$。相邻差分别为 $29,41$，再差一次得 $12$。因为常数和一次项的二阶差分都为 0，而 $3^2-2\cdot2^2+1^2=2$，所以
$$
[c^2]P=\frac{21-2\cdot50+91}{2}=6=w_1w_2 .
$$

<InterpolationLab />

**还缺一步。** 只知道乘积为 6，当然无法区分 $(2,3)$ 与 $(3,2)$。我们可让两份的指数分别取 0 或 1。每次提取的是该指数向量允许的最高次项，即使它碰巧等于 0。

| 指数 $(e_1,e_2)$ | 要取的次数 | 结果 |
| --- | --- | --- |
| $(0,0)$ | 0 | 1 |
| $(1,0)$ | 1 | $w_1$ |
| $(0,1)$ | 1 | $w_2$ |
| $(1,1)$ | 2 | $w_1w_2$ |

若每份只有两种可能 $2,3$，多项式 $3-w$ 与 $w-2$ 分别识别它们。例如，展开两个识别多项式的乘积，
$$
(3-w_1)(w_2-2)=3w_2-6-w_1w_2+2w_1 .
$$
它只在 $(2,3)$ 时为 1，其余三对都是 0。右边是表中 4 项的线性组合。这就是从“幂”到“基向量标签”的第二次插值。

## 2　为什么要引入一个能原样归还的信号

刚才直接用了 $z_j+cw_j$。真实张量还要回答谁持有这些值、它们在哪里、增加多少压力。原稿引入一个与原信号独立的辅助系统，称为催化剂。它在输出端原样恢复，于是其代价能从两边消去。[原稿的独立信号](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6573-L6613)

固定整数基，令 $Z$ 为坐标绝对值都不超过 $e^{C_1m}$ 的代数整数盒，$C_1$ 取足够大的固定常数。在中心放一个独立标签 $z\in Z$。把第三轮探测器的两条折线用于 $z$，另加一条 $V\cdot P=s/100$，三者取最小值。在第三轮核心里，
$$
W(s)>0.8s/16=0.05s>0.01s.
$$
故三者的最小值达到 $V\cdot P$，而核心区已经[覆盖了模 $\ell$ 的全部尺度](/erh/stages#later)。

### 为什么辅助素数必须很大

若 $z\ne z'$ 在 $\ell$ 上方的某个素理想处同余，则非零整数 $|N_{K/\mathbb Q}(z-z')|$ 被 $\ell$ 整除，至少为 $\ell$。但固定整数基下每个嵌入的差至多为 $C_K e^{C_1m}$，所以
$$
0<|N_{K/\mathbb Q}(z-z')|
\le (C_K e^{C_1m})^d<e^{m^2}\le\ell .
$$
中间严格不等号用的是固定 $d,C_K,C_1$ 后一次式最终小于二次式。因此 $Z$ 中所有元素约化到这个剩余域后仍能区分。$\ell$ 完全分裂，剩余域恰为 $\mathbb F_\ell$。

::: info 手稿输入 · 有限域中的读取
若一个信号在原点可读，又有一组覆盖模 $\ell^{\mathbb Z}$ 的正尺度，在那里读取轮廓至少为 $v s$，则在 $vD$ 增加其基向量标签的压力增量为 $O(1/t)$。关键是 $z^\ell=z$ 允许把轮廓放大到 $\ell F(P/\ell)$，最后用 $0,\ldots,\ell-1$ 次幂插值。这里先固定 $\ell$ 再令 $t\to\infty$。[Frobenius 读取引理](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L4532-L4567)
:::

令 $C$ 为辅助系统压力，$C_{\rm dum}$ 为其基准压力。在 $\ell$ 处约化可得到其下界。在有限域读回标签，删去掩码后仅剩一条连接 $O,V$ 的共享线，其代价为 $\|V\|\log|Z|$。由[剩余域比较](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2489-L2496)，
$$
C-C_{\rm dum}\ge\|V\|\log|Z|-o_t(1).
$$
方向很重要。我们稍后要减掉 $C$，因此这里需要它的**下界**。

## 3　如何在指定位置做插值

取 $B=m^3$ 份，令 $M$ 为该通道可能的 $w$ 值数。高度界与固定整数基给出 $M\le e^{O(m)}$。只在中心、$V$ 及本通道第三轮探测器的地点共享一份下标 $c=1,\ldots,BM+1$。这些点在有界线段内，故共享这一份的总费用是 $O(\log(BM+1))=O(m)$。

每份再接一条从中心到 $V$ 的独立标签 $z'\in Z'$。新盒的半径为 $e^{C_1m}(1+e^{-m})$。选足够大 $C_1$，多出的宽度 $e^{(C_1-1)m}$ 足以装入任何 $cw$ 的平移。

1. **先布置读取。** 在各探测器上分别用 $w+Y$、$Y$ 和新线上的 $z'$。恒等式
   $$
   z'-cw=-c(w+Y)+cY+z'
   $$
   让三处的读数合起来覆盖三条轮廓的最小值。于是可以给 $z'-cw$ 加辅助系统的掩码，只付其基准压力。
2. **再由中心筛选。** 只保留 $z'=z+cw$ 且 $z\in Z$ 的项，在中心把名字改为 $z$。这样掩码输入恰好是 $z$，不再依赖 $c$。除 $V$ 外都把 $c$ 求和消去。
3. **在 $V$ 对 $c$ 插值。** 固定 $0\le e_j<M$，令 $E=\sum_j e_j$。多项式 $\prod_{j=1}^B(z_j+cw_j)^{e_j}$ 的次数至多 $E\le BM$。在特征零下，$BM+1$ 个不同的整数给出可逆的 Vandermonde 矩阵。解出权重 $a_c$ 使
   $$
   \sum_{c=1}^{BM+1}a_c c^i=\mathbf 1_{\{i=E\}}\quad (0\le i\le BM).
   $$
   于是 $\sum_c a_c\prod_j(z'_j)^{e_j}=\prod_j w_j^{e_j}$。上面的小例子只针对二次式，用 3 个点就够。原稿用较宽松的统一数量。
4. **在 $V$ 对值域插值。** 让各指数遍历 $0,\ldots,M-1$。对值域中的每个 $u$，多项式 $\prod_{v\ne u}(w-v)/(u-v)$ 在 $u$ 处为 1，在其余值处为 0。各份相乘就能逐个识别标签元组。$h$ 是双射，再把标签重命名为 $y$ 即可。

整个过程保留了原探测器的次数指标和各份独立辅助系统。[原稿中的共同下标与两次插值](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6615-L6665)

## 4　真正把费用减掉

令 $R$ 为尚未添加这条精确输出的压力，$R'$ 为添加后的压力。上面的局部线性映射从右边得到左边，所以
$$
\begin{aligned}
B(R'+C)&\le B(R+\|V\|\log|Z'|+C_{\rm dum})\\
&\quad+O(m).
\end{aligned}
$$
除以 $B$，移项，再代入 $C-C_{\rm dum}$ 的下界并取 $t$ 的极限，
$$
\begin{aligned}
\overline{R'-R}
&\le\|V\|\log\frac{|Z'|}{|Z|}+O(m/B)\\
&=O(e^{-m}+m^{-2}).
\end{aligned}
$$
固定维数 $d$ 的整数盒半径为 $R_0$ 时有 $(2\lfloor R_0\rfloor+1)^d$ 个点。半径增加比例 $e^{-m}$，对数大小只增加 $O_d(e^{-m}+1/R_0)$。另一项 $m/B=m^{-2}$ 来自所有副本共用一次下标。对 $n$ 条通道逐条添加，总增量为 $o(n)$。[单位费用及一致性](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6663-L6679)

## 5　约化的次序决定会留下什么

~~~mermaid
flowchart TD
  A["特征零下保留全部探测器"] --> B["先得到精确输出标签"]
  B --> C["在 α 处约化张量系数"]
  C --> D["在有限域读回低位标签"]
  D --> E["删去探测器，得到扩充张量"]
~~~

$\ell$ 只用于独立辅助系统的估计。现在转回固定素元 $\alpha$。若两个输出值为 $0,\alpha$，基向量 $e_0,e_\alpha$ 在约化**系数**后仍是两列。低位信号则要求把这两个数当作同一个余数。它们在剩余域 $\mathbb F_q$ 中用同一条 Frobenius 读取引理，频带由各自的 $S_i$ 提供。固定 $X$ 时信号数有限，所以各项 $O(1/t)$ 加起来在 $t$ 极限下消失。

删去探测器不会增加扣过基准的压力。由此才得到[原稿算术上界的最后一步](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6681-L6693)
$$
\begin{gathered}
J(T^+)\le H(T)+\mathcal B_{\rm low}+o(n),\\
\limsup_{X\to\infty} e(T)\le0 .
\end{gathered}
$$
这一页估计的是带探测器时的精确输出成本。现在转到[几何下界](/erh/lower)，找一族通过相同测试却能保留大量额外信息的张量。
