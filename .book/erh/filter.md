# 方向筛选怎样同时保住标记和读数

这一节放大[单数字定理](/erh/digit#four)内部的推理。可以先记一个反例。若 4 个因子的水平贡献为 $(1,0,0,0)$，它们的和确实为 1，但只有第一个落在正频率。直接把一个量写成 4 个因子的积，远不足以拿到 4 个标记。

手稿的办法是筛掉分配过于不均的项。这样又引出第二个问题，**被筛掉的会不会恰好包含我们想读的那一位？**

## 1　用斜率检查份额

若 $P=P_x+P_y$，横坐标都为正，斜率分别为 $a_w,a_x,a_y$，并且 $a_x<a_y$，令 $\lambda=s(P_x)/s(P)$。把纵坐标的加法除以总横坐标，
$$
a_w=\lambda a_x+(1-\lambda)a_y,\qquad
\lambda=\frac{a_y-a_w}{a_y-a_x}.
$$
第 $i$ 次合并一个一次因子和一个 $i-1$ 次的结果，希望第一个恰好占 $1/i$。在 $i=3$ 时，取 $a_x=-2,a_y=4$，若目标斜率为 2，就得到 $(4-2)/(4+2)=1/3$。若目标落在 $[1.94,2.06]$，份额至多偏离 $0.06/6=0.01$。若两条输入斜率只差 $0.1$，同样的误差会被放大到 $0.6$。

<figure class="ill">
<svg viewBox="0 0 504 269" role="img" aria-label="向量相加，先走三分之一的水平路程并向下，再走三分之二并向上，终点的斜率是二">
<path class="rule" d="M56 12V231M28 163H466"/>
<path class="rule dash" d="M176 201V229M416 49V229"/>
<path class="main" d="M56 163L176 201L416 49"/>
<path class="main" d="M166 191L176 201L162 203M399 51L416 49L407 64"/>
<path class="alt" d="M56 163L416 49M403 48L416 49L406 58"/>
<path class="rule" d="M56 219H416M56 213V225M176 213V225M416 213V225"/>
<g text-anchor="middle"><text x="115" y="248">1/3</text><text x="297" y="248">2/3</text><text x="233" y="87" fill="var(--orange)">合成斜率 2</text><text x="354" y="122" fill="var(--green)">斜率 4</text><text x="116" y="202" fill="var(--green)">−2</text><text x="448" y="38">P</text><text x="39" y="153">O</text></g>
</svg>
<figcaption>横轴与纵轴使用不同单位。橙色向量是两段绿色向量的和。已知 3 个斜率，便能反推出横坐标的分配。</figcaption>
</figure>

实际操作用很窄的斜率区间。将两个因子及其乘积分成许多按方向限制的信号，原稿称为 packets。只有当 3 个区间内存在斜率使上面的比例距 $1/i$ 不超过容差 $\chi$ 时，才保留该输出分量。**存在一组斜率**是筛选规则。把它升级为**所有仍可能的分拆都接近这个比例**，还靠区间足够窄、相距足够远以及谱的支撑估计。[几何算式](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L8661-L8685) · [筛选规则](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L8888-L8932) · [传播证明](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L9145-L9306)

### 靠前的数字如何由此取得重数

取 $k=m$。输入低位信号形如 $A_0+\alpha Y$，其中 $A_0$ 是辅助代表，频带为 $L/k$，读数位置为 $10kD$。如果每次合并恰按比例，总横坐标 1 先分出 $1/k$，余下 $(k-1)/k$。下一步分出其 $1/(k-1)$，仍是 $1/k$。重复就给每个一次因子 $1/k$。

实际有偏差。此处用原稿的局部参数 $B=R^{C_0}\ge R$，选得足够大，使 $\max L\le B$，$L^\circ$ 距 $L$ 的补集至少 $B^{-1}$。当 $|s-1/k|\le B^{-4}$ 且 $l\in L^\circ$，
$$
|ksl-l|\le kl B^{-4}\le B^{-2}<B^{-1}.
$$
所以 $ls$ 落在 $L/k$ 的内部，且 $10ks>3/4$。输入满足标记 1 的两个条件。传播估计确保逐次合并后总横坐标 1 仍在有效区间内，正份额让标记相加到 $m$。[参数与余量](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L8770-L8806) · [低位检验](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L9307-L9319)

## 2　为什么校正项能免费读到

筛选后的电路对一个形式变量给出多项式 $\sum_{e=0}^k C_e\lambda^e$。留最高次系数 $o=C_k$，另把整个多项式在 $\lambda=\alpha$ 处求值，乘上位权，
$$
z=\frac{\beta_j}{\alpha^k}\sum_{e=0}^k C_e\alpha^e,\qquad
z-\beta_j o=\sum_{e<k}\beta_j\alpha^{e-k}C_e .
$$
这里 $j\ge k=m$，每个系数乘子都在整数环内。低位副本给出了 $A_0$。手稿的传播估计使每个低次系数在至少 $s_+$ 的轮廓上已知，于是右侧整个和在 $F\le s_+$ 上也已知。[输出定义](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L8943-L8961) · [校正项证明](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L9321-L9335)

**只验代数的算例。** 在整数中取 $\alpha=3,k=j=3$，多项式为 $1+2\lambda+\lambda^3$。则 $o=1$，$z=34$，$\beta_j o=27$。差为 $7=1+2\cdot3$。当两个低次系数已经可读，就能算出 7。这个数不必被 27 整除。例子仅验证代数式，未构造完整电路。

## 3　筛过的读数还值多少 {#mirror}

把向量 $Y$ 用一个固定置换重排，知道 $Y$ 的人当然可以自己重排。若置换 $\pi$ 是独立标签，只在另一组地点持有，读到 $b=\pi Y$ 可能带来新信息。例如 $Y=(0,1,2)$ 时，未知的全排列可给出 6 种结果。这个计数仅说明动机。

::: info 手稿输入 · 反射下界
在[反射定理](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7845-L7904)规定的几何条件下，置换一侧与原向量一侧可以看作两张在若干点粘合的平面。沿共用的水平段展开，第二张平面上的 $(-1,1)$ 对应 $(-1,-1)$。若 $\pi$ 遍历所有置换，加入 $b$ 的增量记为 $C_n$，则对规定的 $T\ge1$，
$$
\begin{aligned}
\lim_{n\to\infty}\frac{C_n}{n\log q}
&\ge\int_{s>0,\ s<r\le Ts}(r-s)\,d\mu\\
&=\frac12\left(\sqrt2-\frac{T+1}{\sqrt{T^2+1}}\right).
\end{aligned}
$$
这里 $Y$ 的原始持有集合、置换的持有集合均受限制。任意摆放都能增值的说法会过强。
:::

有了 $b$ 的成本下界，怎样转给筛过的 $o$？原稿把 $b=u+a$ 拆成两组方向，并用两条分支实现乘法。先忽略方向筛选，逐坐标相乘时有
$$
\pi\big(Y\cdot(\pi^{-1}v)\big)-a\cdot v
=(\pi Y-a)\cdot v=u\cdot v.
$$
筛选后，手稿在一个按读取深度构造的商代数中证明相应的局部代表满足 $v_i^*\equiv (u^*)^i$。由于 $k$ 是 $q$ 的幂，剩余域里的 Frobenius 幂保留原值。还要控制被丢掉的余项，才能把这件事变成对 $o-b$ 的读取深度估计。这里的同余仅在指定的局部模型中使用。[局部代表与余项](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L9899-L9975)

### 从两次试读的差得到所需常数

下面把原稿探测用的小步长 $c$ 另写成 $\epsilon=B^{-60}$，避免与高度常数混淆。取 $\sigma=B^{-45}$，$\eta=B^{-2}$。令 $E(x)$ 表示同时做输入试读和深度为 $x$ 的输出试读所得的每通道增量。记 $\Gamma_+=\{s>0,\ r>s\}$，$D_+=(\log q)\int_{\Gamma_+}s\,d\mu$。$D_0$ 是两次试读中**完全相同**的径向加权积分常数。

手稿用反射下界减去补足剩余读数所需的成本，配合前面的局部深度估计，得到[两条试读估计](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L9403-L9516)
$$
\begin{aligned}
E(\epsilon)&\le\epsilon D_0+O_q(B^{-120}),\\
E(\epsilon(1+\sigma))&\ge\epsilon D_0
+\epsilon\sigma(D_+-O_q(\eta))\\
&\quad -O_q(B^{-120}).
\end{aligned}
$$
用第二条减第一条，方向是“下界减上界”。$\epsilon D_0$ 精确消失，除以 $\epsilon\sigma=B^{-105}$ 后误差是 $O_q(B^{-15})$。于是割线斜率至少为 $D_+-O_q(B^{-2})$。若一开始分别用近似值 $D_0=D_++O_q(\eta)$，除法后却可能出现 $\eta/\sigma=B^{43}$，会彻底淹没有用项。

凸性保证更远的割线斜率不会下降。把输入试读放到最后并减去其费用，接着将输出轮廓限制到 $\tau F$。原稿给出各坐标联合读取的下界，主项中每一份都是
$$
(\log q)\int_{\Gamma_+}\min\{\tau F,\tau s\}\,d\mu
\ge \tau\Delta\log q .
$$
因为 $\Omega\subset\Gamma_+$，且在 $\Omega$ 上 $F=s$。每通道误差 $O_q(\tau B^{-2}+\epsilon)=O_q(1/R)$。这才得到[单数字定理的第四项](/erh/digit#four)。[割线到有限读取的完整过渡](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L9517-L9612)

## 4　靠后的位如何补足标记 {#clock}

靠近 $N$ 时，若沿用 $m$ 个因子，整数可能太高。原稿先把幂的因子数降到 $q$，保住 $o$ 的读数，把所得信号和几何位置作为起点。再改变受测的 $z$，使标记达到 $m$。[两类幂次](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L8644-L8659) · [高位构造定理](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L10427-L10452)

### 角度如何记录每一步的水平位移

把其中一个因子分解成二进制位。对 $b\in\{0,1\}$，乘以 $b$ 的算子 $M$ 满足 $M^2=M$。重复乘法能产生许多因子，但要检测每步究竟贡献了多少水平动量。

**启发模型。** 令线性函数 $L$ 在起点 $P$ 为 1，在每次加入的 $Q$ 为 0。于是 $L(P+Q)=1$。比值 $t(P)=s(P)/L(P)$ 不随向量同比例缩放改变，所以只依赖方向，而
$$
t(P+Q)-t(P)=s(Q).
$$

<figure class="ill">
<svg viewBox="0 0 496 208" role="img" aria-label="三个方向射线在高度一处分别对应横坐标零点二、零点五、零点九，相邻差为零点三和零点四">
<path d="M46 175L134 61H266Z" fill="var(--tint)"/><path d="M46 175L266 61H442Z" fill="var(--orange)" opacity=".11"/>
<path d="M46 15V175H477" class="rule"/><path class="rule dash" d="M46 61H473"/>
<path class="rule" d="M134 61L46 175L266 61M46 175L442 61"/>
<path class="main" d="M134 61H266l-9 -6m9 6l-9 6"/><path class="alt" d="M266 61H442l-9 -6m9 6l-9 6"/>
<g text-anchor="middle"><text x="26" y="67">1</text><text x="134" y="42">0.2</text><text x="266" y="42">0.5</text><text x="442" y="42">0.9</text><text x="172" y="88" fill="var(--green)">+0.3</text><text x="300" y="88" fill="var(--orange)">+0.4</text><text x="23" y="21">L</text><text x="465" y="198">s</text></g>
</svg>
<figcaption>用起始向量固定高度 L = 1。沿水平线走时，仅看起点与终点的方向，便能读出每步走了多远。</figcaption>
</figure>

实际扇区有宽度，若 $P'=P+Q$，直接通分得到
$$
t(P')-t(P)=\frac{s(Q)}{L(P')}-\frac{s(P)L(Q)}{L(P')L(P)}.
$$
原稿证明，在能到达目标的路径上，受控扇区内的步长介于 $s(Q)/2$ 和 $2s(Q)$ 之间，另有很小的网格误差。小球中的步长另估。[位移比较与总位移下界](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11048-L11112)

### 手算 · 为什么能消掉只有一次有效乘法的项

把乘法按平均位移分组。窗口算子可能不交换，例如 $E_{21}E_{32}=0$，反过来 $E_{32}E_{21}=E_{31}$。手稿先做[有序分解](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L10063-L10102)，在这个固定顺序里，慢项系数 $S_n$、快窗口系数 $W_i$ 满足
$$
S_n=\sum_{i=0}^n\binom ni W_i M^{n-i},\qquad W_0=I .
$$
取要求至少 2 次的最小例子。由 $M^2=M$，
$$
\begin{aligned}
S_2&=M+2W_1M+W_2,\\
S_3&=M+3W_1M+3W_2M+W_3,\\
3S_2-2S_3&=M+3W_2-6W_2M-2W_3.
\end{aligned}
$$
$W_1$ 前的系数变成 $6-6=0$。移项后只剩慢项和至少 2 次的快窗口项。一般要求至少 $k$ 次时，选
$$
P(X)=\sum_{u=k}^{2k-1}\binom{2k-1}{u}X^u(1-X)^{2k-1-u}.
$$
每项都含 $X^k$，而 $1-P(X)$ 是二项式展开剩下的部分，每项都含 $(1-X)^k$。所以在 0 附近 $P$ 消去低阶项，在 1 附近 $P-1$ 消去低阶项。取 $k=2$ 恰得 $3X^2-2X^3$。这解释了上面的线性组合。[原稿的幂等算子恒等式](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L10233-L10292)

### 从窗口回到整数

此处 $k$ 改指需要的快窗口槽位数，取 $\lceil m(\log m)^3\rceil$。令 $v_0=1/(100qk)$。

1. **排除慢项。** 慢项总位移小于 $2kv_0=1/(50q)$，而到达目标至少要 $1/(3q)$，故慢项到不了。[阈值](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L10497-L10511) · [路径排除](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11114-L11126)
2. **留下足够多的标记。** 快窗口数与测试参数的倍增区间数各为 $O(\log m)$。由抽屉原理，至少有一个窗口足以给每个区间安排 $2m$ 个槽位。设 $r_0=\lfloor m^\xi\rfloor$，$\gamma=\beta_{r_0}$，给位 $b$ 添加独立辅助量 $A$，令 $L_A=\gamma b+A$。在测试处展开 $b=L_A/\gamma-A/\gamma$。若一项总共用了少于 $m$ 个辅助量，则每个区间至少保留 $m$ 个 $L_A/\gamma$。原稿用窗口消去规则排除过慢、过快的分量，保留下来的中间分量各给 1 个标记，且动量非零，可加到 $m$。[分配槽位](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L10647-L10683) · [排除两侧分量](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11128-L11170)
3. **减去其余项。** 含至少 $m$ 个辅助量的项组成校正。原稿证明它们合起来足够小，并且在低位副本给出辅助量后，利用窗口消去规则可在 $s_+$ 上免费读取。于是 $z=\beta_j o-\mathcal R$ 保持所需高度与读数。[高度控制](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L10787-L10869) · [校正可读性](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11397-L11425)

最后核对分母。测试处 $p\ne q$ 可以在共轭约化后除以 $h(\gamma)$。在 $\mathcal O_K/(\alpha^N)$ 不能这样做。真正落到整数中的系数是 $\beta_j/\gamma^{d_e}$，其中 $d_e\le2k$。由于
$$
\begin{aligned}
r_0d_e&\le2kr_0\\
&=O(m^{1+\xi}(\log m)^3)=o(N),
\end{aligned}
$$
而 $j\ge N/2$，其生成的理想为 $(\alpha^{j-r_0d_e})$，指数非负。所以先在数域得到一个代数整数，再对这个整数约化。[原稿区分的三种环境](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L10741-L10785)

本页手算了份额、割线误差、幂等恒等式与整性。反射定理、方向分拆、局部代表的深度估计及有序窗口的消去规则用的是手稿结果。回到[逐位进位表](/erh/carries)，下面只用单数字定理的四项承诺。
