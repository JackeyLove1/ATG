# 三轮探测怎样控制总费用

先想一个具体困难。某个读数在一小段频率上很便宜，最后却要把它作为完整标签交出去。只在已经便宜的那一段多读几次，没有填上频率之间的空隙。手稿先把优势传给更小的频率，再把许多小段拼成对所有频率都够用的覆盖。

这里的“低位探测器”读取 $x_i$，“高位探测器”读取 $w=h(y)$。每一批高位探测器每条输出通道装一个，所以每批恰有 $n$ 个。[原稿总览](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6227-L6262)

## 1　先算低位的两种费用

### 低位本身增加多少压力

低位副本位于 $V_i=v_iD$，$D=(1,0)$。在指定频带 $S_i$ 上要读到 $V_i\cdot P=v_i s$。给每个中心 $a\in S_i$ 附近放一个很窄的三角形，
$$
W_a(s)=(1+\eta)v_i s-\frac{v_i}{\eta}|s-a|.
$$
若 $|1-a/s|\le\eta^2$，则 $W_a(s)/s\ge(1+\eta)v_i-v_i\eta=v_i$。原稿用半径 $\rho=\eta^3$ 的对数网格选中心，保证连频带外的一点余量也被覆盖。读同一信号时取这些轮廓的最大值，避免对重叠部分重复收费。

旧读数是 $h_{K_i}(P)$。极限压力的积分上界只用到新轮廓超过它的正部。为了看清系数，先忽略略微加高、加宽的误差。令 $U_i(P)=(v_i s-h_{K_i}(P))_+$，它随向量长度成正比。令 $P=r\theta$，其中 $\theta$ 是单位向量。在 $s(\theta)>0$ 时，$s=r s(\theta)$，所以 $dr/r=ds/s$。原稿的积分测度径向部分为 $dr/r^2$，乘上 $U_i(r\theta)=rU_i(\theta)$ 后得到
$$
\int_{s(P)\in S_i} U_i\,d\Lambda
 =\int U_i(\theta)\,d\mu(\theta)\underbrace{\int_{S_i}\frac{ds}{s}}_{\log q}.
$$
方向测度是单位圆上的半个弧长测度。由[半周长公式](/core/hull)，方向积分恰是把 $V_i$ 补进 $K_i$ 的半周长增量。比如 $K_i=\{O\}$，$v_i=2$，$S_i=[3,3q]$，径向积分是 $\log q$，方向积分是 $2\int(\cos\theta)_+\,d\theta/2=2$。这个信号的补贴就为 $2\log q$。

原稿选 $\eta=\exp(-(\log m)^{A_0})$，$A_0$ 大过固定的复杂度指数。若 $S_i$ 有 $J_i$ 段，微调的误差为 $O(\eta v_i(\log q+J_i))$。由各项的准多项式界，即不超过 $\exp((\log m)^{O(1)})$ 的量级，总误差是 $o(n)$。所以**低位压力增加至多 $\mathcal B_{\rm low}+o(n)$**。[低位轮廓及积分](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6263-L6304)

### 高位加入时，旧探测器还占多少无穷处费用

[激活不等式](/erh/activation#sum)还要一个 $U$，控制旧探测器在新方案里的高度和二项式项。这个量与上面扣除的补贴用途不同。

令 $s_i>0$ 为 $S_i$ 的一个下界，$h_i$ 为 $x_i$ 的非负对数高度界。把同一信号的所有三角形一起抬高 $\epsilon$，最高的一条也只抬高 $\epsilon$。只有 $s\ge s_i/2$ 且 $2v_i s\ge h_{K_i}$ 的地方可能增加读数。沿一条方向射线，积分下限为 $r=s_i/(2s(\theta))$，积分 $dr/r^2$ 得 $2s(\theta)/s_i$。将增加量除以 $\epsilon$ 后，就能控制该信号的总激活量。叠加得到
$$
\begin{aligned}
\sum_{\rm low}(1+h_i)\bar k
&\le 2\sum_i\frac{1+h_i}{s_i}
 \int_{\{s>0,\ 2v_i s\ge h_{K_i}\}}s\,d\mu\\
&\le 2n m^{2+50\xi}.
\end{aligned}
$$
最后一步正是[可容许性中的方向预算](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2760-L2784)。给二项式项用[切线界](/erh/activation#tangent)，选 $R$ 为 $\log m$ 的足够高固定次幂，使 $e^{-R}\sum\overline{D_f}=o(n)$。因 $2(1+R)=o(m^{10\xi})$，可以取
$$
U_{\rm low}=n m^{2+60\xi}.
$$
这是下一步要乘上一个很小的尺度才会消失的量。[无穷处估计](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6306-L6340)

## 2　高位探测器做成什么形状

把一批的中心尺度写成 $S$，深度写成 $a$。每个轮廓的非负部分位于 $(S/2,2S)$ 内。有一个固定的 $r_1>0$，使它满足
$$
\begin{aligned}
W(s)&<1.1a s &&(s>0),\\
W(s)&>0.8a s &&(|\log(s/S)|\le r_1).
\end{aligned}
$$
后一小段叫核心区。峰高 $P_W\ll S$。由次数界，若第一条折线在 $s\le S/2$ 时为负且低于第二条，便有 $\overline{D_f}\le2/S$。一大一小，相乘为常数量级。

要让一个素数管住一整片，还要把每片的活跃范围切短。原稿从 $S(ax-C|x-1|)$ 出发，$x=s/S$。给两条直线分别加一点正二次项，再用密集切线的最大值近似。抛物线与切线的差正比于到切点距离的平方，所以只有附近的切线能取到最大值。小幅独立调节截距可同时保留严格间隔、选择可微点。[构造细节](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6417-L6449)

| 轮次 | 深度 $a$ | 批数 | 每次使用扣掉高度后还剩的量 $r$ |
| --- | --- | --- | --- |
| 1 | $1/2$ | $\asymp\log m$ | $m^\xi/2$ |
| 2 | $1/5$ | $\lceil C_0\log m\rceil$ | 至少为正常数乘 $\log m$ |
| 3 | $1/16$ | $O(m^2)$ | 至少为 $(\kappa C_0/2)\log m$ |

## 3　第一轮，全部一起比较 {#first}

对 $X^{-1}\mathcal H$ 的每个区间，取其对数中点作为一批的中心。全部批次作为**同一组**加入低位系统。对每片的任一活跃点 $s$，伸缩 $\sigma=Xs$ 仍在 $\mathcal H$。代回[共同窗口不等式](/erh/windows#trim)恰好得到
$$
\sigma p/X=ps\in L^\circ,\qquad p\ge X/m^{2\xi}.
$$
后一个不等式来自 $ps\ge m^{-\xi}$ 与 $s\le m^\xi/X$。因此达到测试门槛 $X/m^{5\xi}$。把活跃集合的对数直径压到 $\rho/2$ 以下，同一个 $p$ 能覆盖它的闭邻域。[重数证书](/erh/tags#test)高于 $0.75s$，第一轮轮廓低于 $1.1s/2=0.55s$，所以这整片都能取 $m$ 个标记。

每次使用的节省至少为 $m(\log q)/d+m^\xi$，而输出高度至多 $m(\log q)/d+o(\log m)$。两项相减，充分大时至少还有 $r=m^\xi/2$。代入上一页的两条界，
$$
B_1\ll \frac{m^\xi}{Xr}
\left(nm^{2+60\xi}+e^{-r/2}nXm^\xi\log m\right).
$$
逐项核对。最大峰高至多为常数乘 $m^\xi/X$。最小中心至少为 $m^{-\xi}/X$，故每个次数界至多 $2Xm^\xi$，乘 $n$ 和批数得到括号的第二项。第一项除以 $n$ 只剩 $O(m^{2+60\xi}/X)$，因为
$$
(2+60\xi)(1/2-\delta)
=1-2\delta+30\xi-60\xi\delta<1 .
$$
第二项除以 $n$ 至多为常数乘 $e^{-m^\xi/4}m^\xi\log m$，也趋于 0。所以 $B_1=o(n)$。[第一轮原稿](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6451-L6478)

## 4　后两轮，先固定旧系统再选新尺度 {#later}

第一轮已经给了许多核心区。假设前一轮有 $B_0$ 个互不相交的核心区。现在**固定 $m$ 和前面所有读数**，把新一批的中心 $S$ 选得足够小。对一片先取一个活跃点 $s$，使用两组互不相交的素数。

<figure class="ill">
<svg viewBox="0 0 544 203" role="img" aria-label="在对数 ps 轴上，左侧是前一轮若干很小的核心，右侧是裁边后的窗口，两者不相交">
<path class="rule" d="M19 117H525l-8 -5m8 5l-8 5"/>
<g fill="var(--tint)" stroke="var(--green)"><rect x="35" y="62" width="39" height="54" rx="2"/><rect x="99" y="62" width="39" height="54" rx="2"/><rect x="163" y="62" width="39" height="54" rx="2"/></g>
<path d="M45 108H64M109 108H128M173 108H192" class="main" style="stroke-width:5"/>
<path class="alt" d="M321 108H370M393 108H421M448 108H505" style="stroke-width:5"/>
<g fill="currentColor" text-anchor="middle"><text x="118" y="37">上一轮的核心区</text><text x="414" y="37">共同窗口</text><text x="414" y="79">L°</text><text x="122" y="151" fill="var(--green)">完全分裂 · 标记 1</text><text x="414" y="151" fill="var(--orange)">指定的处 · 标记 m</text><text x="272" y="192">横轴为 log(ps)</text></g>
</svg>
<figcaption>左侧绿色粗线只取每个核心区中间的一半，给整片留余量。右侧保住主项。两侧不相交，所以可以把贡献相加。</figcaption>
</figure>

**右侧恢复主项。** 取 $ps\in L^\circ$ 且满足指定 Frobenius 条件的处，每个仍有 $m$ 个标记。这里用固定数域的 Chebotarev 素数定理。对固定 $0<A<B$，当 $s\downarrow0$，在 $A\le ps\le B$ 内，加权和趋于
$$
\frac1d\int_{A/s}^{B/s}\frac{du}{u}=\frac{\log(B/A)}d.
$$
这是把素数定理分部求和后的极限，$1/p^2$ 那一项趋于零。$L^\circ$ 的对数长度至少为 $\log q-m^{-3}$。乘 $m$ 后裁边损失至多 $m^{-2}/d$。再把极限误差控制得足够小，就得到至少 $m(\log q)/d-1$。

**左侧获得余量。** 取 $ps$ 在某个旧核心区的半径减半部分，且 $p$ 完全分裂。此时 $w^p\equiv w$，上一轮给出的实际读数 $W_{\rm old}$ 产生标记 1，
$$
\frac{W_{\rm old}(ps)}{p}>0.8a_{\rm old}s>1.1a s>W(s).
$$
代入核对，两次传递分别要求 $0.4>0.22$、$0.16>0.06875$，都成立。半径减半后每段对数长度为 $r_1$。完全分裂素数密度为 $1/d$，其上所有处权重和为 1，所以每段的极限贡献为 $r_1/d$。留一半作误差余量，取 $\kappa=r_1/(2d)$，合计至少 $\kappa B_0$。

旧核心所在尺度至多为常数乘 $m^\xi/X$，而 $\min L^\circ\ge m^{-\xi}$。两者之比趋于 0，不会重复计算。活跃片的对数直径取小于 $\min(\rho,r_1)/2$，确保闭邻域内也可用同一批素数。[两组素数的原始估计](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6480-L6522)

### 每批都能把前面留下的费用压小

总节省至少为 $m(\log q)/d-1+\kappa B_0$。已知 $B_0\gg\log m$，故扣除高度里的 $o(\log m)$ 和常数 1 后，仍可取余量 $r=\kappa B_0/2$。先用旧探测器的高度和截止尺度给出有限的 $U$，例如对每个旧探测器以 $(1+h_z)/s_0$ 估算，其中 $s_0$ 是其低端截止界。这一步用切线斜率 0 和 $\overline{D_f}\le1/s_0$。[旧费用可预先固定的理由](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6214-L6226)

每批只有 $n$ 个新探测器，峰高 $O(S)$，总次数上限 $2n/S$。所以
$$
\begin{aligned}
B_{\rm batch}
&\ll \frac S r\left(U+e^{-r/2}\frac{2n}{S}\right)\\
&\ll \frac{SU+n e^{-r/2}}r .
\end{aligned}
$$
等知道了 $U$ 再挑 $S\le n e^{-r/2}/(1+U)$，第一项就不超过第二项。于是每批花费 $O(ne^{-r/2}/r)$。[逐批选尺度](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6524-L6534)

- **第二轮。** 第一轮核心数至少为常数乘 $\log m$，所以 $r\ge c_2\log m$，其中 $c_2>0$。取 $\lceil C_0\log m\rceil$ 个互不相交的新核心，固定 $C_0$。相加至多为常数乘 $n(\log m)m^{-c_2/2}/\log m=o(n)$。
- **第三轮。** 此时 $r\ge(\kappa C_0/2)\log m$。选 $C_0>12/\kappa$ 就有 $e^{-r/2}\le m^{-3}$。即使加 $O(m^2)$ 批，总量也仅为 $O(n/(m\log m))=o(n)$。

## 5　为什么第三轮要这么多批

取完全分裂的辅助素数 $\ell$，令 $m^2\le\log\ell\le2m^2$。需要的是每个 $s>0$ 乘上某个 $\ell$ 的整数次幂后，都进入某个第三轮核心。取对数便是用半径 $r_1$ 的小段盖住周长 $\log\ell$ 的圆，所以 $O(m^2)$ 段够用。

**手算 · 覆盖与压低尺度能否兼得？** 把一圈长度暂设为 12，中心取 1、3、5、7、9、11，每段半径 1。例如中心 5 可以改用 $5-12=-7$，还可以改用 $5-120=-115$。它们盖住圆上同一段，实际尺度则从 $e^5$ 降到 $e^{-115}$。同样，每批可在前一批选完后向左移动足够多圈。对固定 $m$，这只是有限次选择，无需对增长中的数域族使用一致的素数定理。[周期覆盖原稿](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6536-L6557)

至此，**仍保留所有探测器**时，归一化 $H$ 压力至多是
$$
H(T)+\mathcal B_{\rm low}+o(n).
$$
现在只有对幂次和读数位置的控制，尚未获得精确输出的基向量。下一页用[两次插值](/erh/extraction)完成这一步。
