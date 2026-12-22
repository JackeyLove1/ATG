<script setup>
import TangentLab from '../../.vitepress/theme/TangentLab.vue'
</script>

# 把局部节省加到一起

[单项二项式估计](/erh/upper#single)说明了一个现象。若每次使用某个信号的代价太高，近最优方案大概很少用它。问题在于几百个信号可以互相补贴。我们需要在**同一个方案中同时数清它们各用了多少次**。

读这一节时把“压力”理解为带奖励的最优分数。先看一个信号如何被计数，再看各个素数如何对同一份方案给出约束。

## 1　探测器怎样数出幂次

一个探测器由两条折线 $f,g$ 组成。各自是若干仿射函数的最大值，分别严格递增与严格递减，且 $f(0)<0<g(0)$。令
$$
W(s)=\min(f(s),g(s)).
$$
这里 $W$ 表示读取轮廓，和第 2 章集合的宽度使用了同一字母。凸折线里的每个仿射函数称为一片。把 $g$ 在 0 处唯一最高的一片记成 $g_0$，在它那里放辅助行变量 $Y$。在 $f$ 的各片读取 $z+Y$，在 $g$ 的其余各片读取 $Y$。这些读数可取幂，原文称为 taps。

<figure class="ill">
<svg viewBox="0 0 526 215" role="img" aria-label="两条直线中较低的一条形成三角形。绿色是它为正的部分，橙色虚线是整体提高截距后的轮廓">
<path class="rule" d="M41 15V189M25 157H505"/>
<path class="rule dash" d="M53 195L377 21M134 21L458 195"/>
<path d="M124 157L255.5 86.3L387 157Z" fill="var(--tint)"/>
<path class="main" d="M124 157L255.5 86.3L387 157"/>
<path class="alt dash" d="M68 157L255.5 56.3L443 157"/>
<g text-anchor="middle"><text x="110" y="38">g</text><text x="398" y="38">f</text><text x="256" y="27" fill="var(--orange)">同加 u</text><text x="256" y="131" fill="var(--green)">W</text><text x="488" y="181">s</text></g>
</svg>
<figcaption>先画最简单的两条直线。实线勾出能增加读数的部分。整体抬高时，每个被使用的信号幂次都得到相同的额外奖励。</figcaption>
</figure>

单份中，设两类读数的总次数分别为 $a,b$，辅助行取 $Y^e$ 的系数。展开 $(z+Y)^a$ 时留 $j$ 个 $z$，其余 $a-j$ 个是 $Y$，故 $e=a-j+b$。整理得到
$$
[Y^e](z+Y)^aY^b=\binom a{a+b-e}z^{a+b-e}.
$$
只有 $0\le a+b-e\le a$ 才可能非零。取 $N$ 份，按各读数与行的总次数分组，每个组给一个张量，称为扇区。令 $t$ 为探测器的放大尺度，把总次数除以 $tN$，
$$
k=\frac{\sum(a+b-e)}{tN},\qquad
D_f=\frac{\sum a}{tN}.
$$
由于每一份都满足 $0\le a+b-e\le a$，总和也满足 $0\le k\le D_f$。$k$ 就是**激活量**。直观上，$D_f$ 是最多能分给 $z$ 的次数，$k$ 是实际用了多少。[定义与归一化](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L5852-L5900)

### 手算 · 两份张量共用一个二项式上界

| 副本 | $(a,b,e)$ | 选出的项 | 用了几个 $z$ |
| --- | --- | --- | --- |
| 1 | $(3,1,2)$ | $3z^2$ | 2 |
| 2 | $(2,0,1)$ | $2z$ | 1 |

若取相同 $z$，乘积是 $6z^3$。先从 3 个位置里选 2 个，再从 2 个位置里选 1 个，只有 6 种。若只要求 5 个位置中合计选 3 个，有 $\binom53=10$ 种。因此放宽选择得到上界。取 $t=1,N=2$，$k=3/2,D_f=5/2$，使用比例是 $3/5$。**激活量本身可以大于 1。**

一般地，若 $|\iota(z)|\le e^{h_z}$ 对所有取值和复嵌入 $\iota$ 都成立，取 $h_z\ge0$。每个非零条目在这个探测器上有对数上界
$$
\begin{gathered}
tNk h_z+\log\binom{tND_f}{tNk}\\
\le tN\left(kh_z+k\log\frac{\mathrm e D_f}{k}\right).
\end{gathered}
$$
$\mathrm e$ 表示自然对数的底。$k=0$ 时最后一项按连续性取 0。由条目到整个欧氏范数还要计入条目个数。固定探测器后，其对数为 $O(N\log(2+t))$，除以 $tN$ 后趋向 0。[无穷处范数与次数界](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L5902-L5970)

### 压力具体取谁的最大值

把各个次数指标上的总次数写成向量 $D$，每单位次数的实际加分写成向量 $a$，辅助行的扣分使用负号。在本页不带形式标记的系统中，对泛函 $Q$（如 $H$ 或局部的 $\mathcal P$）有
$$
\begin{aligned}
r_Q(N,D)&=\frac{Q(A_{N,D})+a\cdot D}{N},\\
R_Q&=\sup_{N,D}\ r_Q(N,D).
\end{aligned}
$$
上确界只取非零扇区。例如在一条次数指标上，$N=2,D=3$ 时，$(0,3),(1,2),(2,1),(3,0)$ 都属于这个扇区，但仍是 4 个不同的基向量。它们不会先相加成一个系数。对每个方案，抬高某个奖励，分数沿直线变化。最后才取所有直线的上包络。

::: details 为什么上一页带形式标记时不能照抄这个上确界？
有形式标记 $S$ 时，先乘 $N$ 份的条目，再取 $S^k$ 的系数。原稿的一般定义是沿各总次数及标记次数均为 $O(N)$ 的序列，对每份分数取上极限，再对序列取上确界。此时分数还包含每份标记加分。无标记时，把一个固定非零扇区重复任意多次，在大扇区中再按每个副本块的次数作投影，就能取回它的张量幂。投影不会提高分数，张量幂的每份值不变。这说明一般定义至少达到每个单独的扇区分数。反向由上确界定义直接得到。[原稿的一般压力定义和重复论证](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L3655-L3718)
:::

## 2　为什么压力的偏导数就是次数

::: info 手稿约定 · 极限顺序
固定 $X$ 及全部有限数据。在每个 $t$，先在各张量幂和扇区中取加分后的最优每份分数 $R_H$，扣掉把各探测器输入换成 0 所产生的基准压力。再沿同一个非主超滤令 $t$ 趋于无穷，横线表示这样取的极限。它给许多有界数量选取相容的极限值。然后才对截距求导。所有这些做完后才讨论 $X\to\infty$。[原稿中的次序](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L5834-L5850)
:::

设原先已有一些探测器。现在装一批新的，令 $B$ 为扣除各自基准后，极限压力的增加量。为每个 $t$ 在**包含新旧探测器的系统里**挑一个非零张量 $A$，其带分数的 $H$ 每份值与最优值之差趋于 0。副本数 $N$ 可随 $t$ 改变。

把某一个新探测器的所有截距抬高 $u$。物理分数中每个读数加 $u/t$，辅助行扣 $u/t$。原扇区每份多得
$$
\frac{u}{tN}\sum(a+b-e)=uk .
$$
其基准压力不变，因为 $z=0$ 时非零项都满足 $a+b=e$。新最优值至少能达到旧方案的得分，故 $B(u)-B(0)\ge u\bar k$。

- 从 $u>0$ 逼近 0，右导数至少是 $\bar k$。
- 从 $u<0$ 逼近 0，除以负数后不等号反向，左导数至多是 $\bar k$。

在 $B$ 对所有新截距可微处，两边相等。写 $b_i=\partial_iB$。原稿的单调性与局部 Lipschitz 估计保证 $b_i\ge0$ 且几乎处处可微。用链式法则，
$$
\sum_{i\text{ 属于该探测器}} b_i=\bar k .
$$
一片若从未同时满足“该片值等于其折线值、等于 $W$、且非负”，微调它就不改变正部，因而 $b_i=0$。这就是后面只需要检查活跃片的原因。[导数与活跃片](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L5972-L6003)

再设旧系统能以非负轮廓 $G_z(P)$ 读取 $z$。令 $P_W=\sup_P(W(s(P))-G_z(P))_+$，其中 $u_+=\max(u,0)$。每个新探测器都降低自己的 $P_W$，就完全被旧读数覆盖。按掩码定理，此时归一化增量为 0。原方案每份损失 $\sum_{\rm new}P_W\bar k$，所以
$$
0\ge B-\sum_{\rm new}P_W\bar k,\qquad
0\le B\le\sum_{\rm new}P_W\bar k .
$$
这把“次数少”变成“额外压力小”。取 $G_z=0$ 时 $P_W$ 就是峰高。[原稿的峰高估计](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6004-L6021)

## 3　把每个素数的节省加在同一份方案上 {#sum}

选有限多个 $v\mid p$，其中 $p>m$。对新片 $i$，设 $n_i(v)\in\{0,\ldots,m\}$。要取正数，必须在该片整个活跃集合的一个闭邻域上，用**旧系统**给出严格超过新轮廓的对应证书。不能让同批新探测器互相为自己作证。记
$$
\gamma_i=\sum_v n_v\, n_i(v)\,d_p\log p ,
\qquad n_v=\frac{[K_v:\mathbb Q_p]}{[K:\mathbb Q]}.
$$
$n_v$ 是处的权重，$n_i(v)$ 是标记数，二者都与输出通道数 $n$ 不同。

**先固定一个 $A$。** 用前面按特征零 $H$ 选出的扇区，在所有处应用[张量乘积公式](/core/product)。具体写成
$$
\begin{aligned}
0\le{}&\sum_{v\text{ 有限}} n_v(B_v(A)-H(A))\\
&+\lambda\sum_{v\mid\infty}n_v\log F_v(A).
\end{aligned}
$$
$B_v(A)$ 是符合全体约束的局部泛函在 $A$ 上的上确界，和压力增量 $B$ 要分清。$F_v$ 在有限处取最大系数绝对值，在无穷处取欧氏范数。[原始比较不等式](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2362-L2380)

若需为不同 $p$ 加入代数根 $\pi$，就转入同一个有限扩域。取一个处上方的全部新处，权重之和仍是原来的 $n_v$。未选的有限处由整性只贡献非正项，去掉它们只会放宽上界。

**再看单个选定的处。** 所有处用同一参数 $\lambda=c/t$。把第 $i$ 片截距下调 $c\,n_i(v)d_p\log p$ 后的极限增量记为 $B'_v$。设 $\mathcal P$ 为允许的局部泛函。$A$ 的局部带分数值不超过局部最优值，在 $H$ 侧它距最优值只有 $o_t(1)$。两边几何加分相同，消去便有
$$
\frac{\mathcal P(A)-H(A)}{N}\le R_{\mathcal P}-R_H+o_t(1).
$$

::: info 手稿输入 · 从整个掩码到每一片
利用[局部压力比较](/erh/tags#slope)，并处理活跃集合邻域、局部辅助程序与基准项，可得
$$
\overline{\sup_{\mathcal P}(R_{\mathcal P}-R_H)}\le B'_v-B .
$$
这里局部证明可以随 $v$ 改变。额外引入的辅助行只用于估计这个上确界，从未进入 $A$。[原稿的逐片下调](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6023-L6130)
:::

**最后求和。** 无穷处的范数上界乘 $\lambda/N$ 以后，$tN$ 抵消。记
$$
U_{\rm all}=\sum_{\rm 新旧全部}
\left(\bar k h_z+\bar k\log\frac{\mathrm e\overline{D_f}}{\bar k}\right).
$$
于是乘积不等式除以 $N$ 并取极限，得到
$$
0\le \sum_v n_v(B'_v-B)+c\,U_{\rm all}.
$$
$A$ 的选择与 $c$ 无关。此时 $B$ 已经是极限函数，可在所选的可微点用一阶展开，
$$
B'_v-B=-c\sum_i b_i n_i(v)d_p\log p+o(c).
$$
代入、除以正数 $c$、令 $c\downarrow0$。有限求和交换次序，就得到[手稿的激活不等式](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6132-L6158)
$$
\boxed{\quad\sum_{\rm 新片} b_i\gamma_i\ \le\ U_{\rm all}.\quad}
$$

~~~mermaid
flowchart TD
  A["按 H 固定一个非零扇区 A"] --> B["有限处的标记"]
  A --> C["高度与二项式"]
  B --> D["对 A 用乘积公式"]
  C --> D
  D --> E["先取归一化极限，再令 c 趋零"]
  E --> F["新片的加权节省 ≤ 新旧全部开销"]
~~~

## 4　从总不等式分离新探测器 {#tangent}

假设每个新探测器的所有活跃片都有 $\gamma_i\ge h_z+r$，其中 $r>0$。因为 $b_i$ 非负且在该探测器上和为 $\bar k$，左边至少是 $\sum_{\rm new}\bar k(h_z+r)$。右边把旧探测器贡献用 $U$ 控制。两边消去新探测器的高度项后，
$$
r\sum_{\rm new}\bar k\le U+
\sum_{\rm new}\bar k\log\frac{\mathrm e\overline{D_f}}{\bar k}.
$$

右边还有对数。令 $D=\overline{D_f}>0$，把 $\bar k$ 除以 $D$ 得到 $x\in[0,1]$。对任意 $R\ge0$，研究
$$
\phi(x)=x\log(\mathrm e/x)-Rx .
$$
求导得 $\phi'(x)=-\log x-R$，二阶导为 $-1/x<0$。最大值在 $x=e^{-R}$ 取得，代回为 $e^{-R}$。乘回 $D$ 得
$$
\bar k\log\frac{\mathrm eD}{\bar k}
\le R\bar k+D e^{-R}.
$$
当 $D=0$ 时必有 $\bar k=0$，两边按 0 计算。

<TangentLab />

令 $R=r/2$。右边第一项移到左边，就得到下一页反复使用的两条界，
$$
\begin{aligned}
\frac r2\sum_{\rm new}\bar k
&\le U+e^{-r/2}\sum_{\rm new}\overline{D_f},\\
B&\le\sum_{\rm new}P_W\bar k .
\end{aligned}
$$
[原稿中的推论](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6161-L6200)还允许每个探测器用不同的余量。

::: details 手算 · 只看指数衰减会错多少？
设 $r=10$，$\sum D=100$，旧费用 $U=2$，每个峰高至多 $0.1$。则总激活量至多 $(2+100e^{-5})/5\approx0.535$，压力增量至多约 $0.0535$。若擅自丢掉 $U$，算出的 $0.0135$ 并没有依据。把每个峰高缩小可以减轻 $U$ 的影响，同时要看次数界 $D$ 是否跟着变大。
:::

接着看[三轮探测](/erh/stages)。第一轮尺度由素数过剩指定，后两轮可以自己挑尺度，控制旧费用的方法也随之改变。
