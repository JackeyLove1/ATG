# 把两笔账相减，余下哪一项？

两边都读了许多共享标签。若一边读了 $N$ 位，另一边只证明读到了 $N/2$ 位，缺的那一半足以淹没最终的 $A$ 位。原稿坚持把[逐位读数](/erh/carries)算到相同的首项常数，正是为了让相减以后的误差足够小。

先把最终位置一般地写成 $vD$，记
$$
e_v(T)=\frac{J(T^+)-H(T)-\mathcal B_{\rm low}}n .
$$
读到最后再取 $v=1/100$。$H$ 作用于特征零下的原张量，$J$ 作用于约化后增加副本的张量。$n$ 是共同的输出通道数。所有求和指标 $j$ 都从 $m$ 到 $N-1$。

## 1　需要哪一侧的什么界

要使 $J-H$ 尽可能有保证地大，就用 **$J$ 的下界减 $H$ 的上界**。例如 $J\ge104,H\le100$ 确保 $J-H\ge4$，而 $J\ge104,H\ge100$ 完全可能出现 $H=200$。

两项可以预先写在相同位置。独立标签 $Y_0,Y_1$ 的初始费用是
$$
P_0=n(m+A)(\log q)W(K_y).
$$
这是因为它们分别有 $q^m,q^A$ 种取值，每条通道都放在同一三角形上。再令 $\mathcal B$ 为三份共享在全部通道上的[基准](/erh/aperture)。对角标签公式与共享基准公式在两个域上一致。注意 $\mathcal B$ 和低位副本补贴 $\mathcal B_{\rm low}=\sum_jB_j$ 是两笔不同的费用。

### 原张量一侧

- 将 $w\bmod\alpha^N$ 的读取轮廓从 0 增加到 $F$，每条通道增加至多 $\log(q^N)\int F\,d\mu=N I_F\log q$。
- 在 $D$ 另放整数进位 $C$。令 $\mathcal C$ 是能容纳一条通道所有可能进位值的集合。原点到 $D$ 的距离为 1，故每条通道至多多花 $\log|\mathcal C|$。

加上各数字电路的初始费用和公共项，[原稿的特征零上界](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7314-L7327)为
$$
\begin{aligned}
H(T)\le{}&\sum_j H(T_j)+P_0+\mathcal B\\
&+nN I_F\log q+n\log|\mathcal C|.
\end{aligned}
$$

### 扩充张量一侧

先删远端进位副本，最终输出只留 $Y_1$。低位副本加在各自的数字电路上，变为 $T_{j*}$。在读取差以前，$Y_1$ 还是独立标签，将它从 $K_y$ 扩展到 $vD$，由半周长增量得到
$$
nA\log q\int(vs-h_{K_y})_+\,d\mu
\ \ge\ nAv\Delta\log q .
$$
因为在 $\Omega$ 内 $h_{K_y}=0$，而 $\int_\Omega s\,d\mu=\Delta$。还要在已经给出 $Y_1$ 的情况下估计共享费用。采用[带进位的逐位下界](/erh/carries#convex)，缩写
$$
E_j=\varepsilon_j/\tau_j+\tau_j I_F\log q.
$$
于是
$$
\begin{aligned}
J(T^+)\ge{}&\sum_j J(T_{j*})+P_0+\mathcal B\\
&+nN\Delta\log q-n\sum_j E_j\\
&+nAv\Delta\log q .
\end{aligned}
$$
这里[先保留 $Y_1$ 再估算共享](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7329-L7353)很关键。若直接把给出 $Y_1$ 前后的两份收益相加，就可能把同一段信息算两遍。

## 2　逐项相减 {#subtract}

为方便看清正负号，**表内每项已经除以 $n$**。把每位初始比较 $J(T_{j*})\ge H(T_j)+B_j-nb_j$ 也代入。记 $Q=\log q$。

| 来源 | $J$ 侧可保证 | $H$ 侧至多 | 相减后 |
| --- | --- | --- | --- |
| 两块独立标签 | $P_0/n$ | $P_0/n$ | 0 |
| 共享基准 | $\mathcal B/n$ | $\mathcal B/n$ | 0 |
| 电路及低位 | $\sum_j(H(T_j)+B_j)/n-\sum_j b_j$ | $\sum_j H(T_j)/n$ | 扣补贴后为 $-\sum_j b_j$ |
| 共享增量 | $N\Delta Q-\sum_j E_j$ | $N I_F Q$ | $-N(I_F-\Delta)Q-\sum_j E_j$ |
| 整数进位 | 已删副本 | $\log\lvert\mathcal C\rvert$ | $-\log\lvert\mathcal C\rvert$ |
| 最终位置 | $vA\Delta Q$ | 0 | $+vA\Delta Q$ |

例如电路这一行，先用初始比较对每个 $j$ 作差，得到 $J(T_{j*})-H(T_j)\ge B_j-nb_j$。累加以后减掉 $\mathcal B_{\rm low}=\sum_jB_j$，再除以 $n$，刚好剩 $-\sum_j b_j$。整张表合起来就是[原稿的合并估计](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7290-L7312)和[相减步骤](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7417-L7434)，
$$
\begin{aligned}
e_v(T)\ge{}&vA\Delta\log q\\
&-N(I_F-\Delta)\log q\\
&-\log|\mathcal C|\\
&-\sum_j\big(b_j+\varepsilon_j/\tau_j+\tau_j I_F\log q\big).
\end{aligned}
$$

<figure class="ill">
<svg viewBox="0 0 536 238" role="img" aria-label="共享费用中，两侧相同的主项抵消，H 侧多出方向损失。J 侧的最终副本费用保留，以支付三类误差。">
<g fill="var(--tint)" stroke="var(--green)"><rect x="66" y="25" width="278" height="39" rx="3"/><rect x="66" y="79" width="278" height="39" rx="3"/></g>
<rect x="344" y="25" width="46" height="39" fill="var(--orange)" opacity=".65"/><rect x="344" y="79" width="157" height="39" fill="var(--green)" rx="3"/>
<path class="rule dash" d="M344 17V135"/><path class="alt" d="M69 161H198M216 161H345M363 161H492"/>
<g text-anchor="middle"><text x="34" y="51">H</text><text x="34" y="105">J</text><text x="202" y="51">共同的共享主项</text><text x="202" y="105">共同的共享主项</text><text x="423" y="105" fill="var(--paper)">最终副本</text><text x="451" y="51" fill="var(--orange)">外侧</text><text x="133" y="187">方向损失</text><text x="280" y="187">整数进位</text><text x="427" y="187">逐位误差</text><text x="275" y="224">相减后从最终副本的收益中扣除</text></g>
</svg>
<figcaption>示意同一通道上的收支。图中只把共享部分的主项对齐，误差与小量未按实际比例绘制。只有方向损失直接乘上 N。</figcaption>
</figure>

### 手算 · 为什么不能只说每一位误差都趋零

设一共有 $M$ 位，若每位损失为 $M^{-1/2}$，单独看它确实趋于 0。但总共损失 $M^{1/2}$，可能把缓慢增长的额外信息全部吃掉。在这里我们需要直接估计**误差之和**。

## 3　三个区间分别用什么精度

$\xi>0$ 固定，$N=\lfloor m^{1+2\xi}\rfloor$。设
$$
\begin{gathered}
L_*=\left\lceil e^{(\log\log m)^2}\right\rceil,\\
j_1=m,\quad j_2=\lceil N/2\rceil,\quad j_3=N-L_* .
\end{gathered}
$$
这里 $N/m\to\infty$，而 $\log L_*/\log m\to0$，所以这些分界对充分大的 $m$ 严格递增。$L_*$ 比任何固定的 $\log m$ 的幂增长都快，又比 $m$ 的任意固定正次幂增长得慢。

每段只在起点 $j_i$ 用一次单数字定理。该段其余位置取电路的全新独立副本，保持 $o$ 和低位数据，改用
$$
z_j=(\beta_j/\beta_{j_i})z.
$$
这个乘子生成 $(\alpha^{j-j_i})$，因此是代数整数。它在测试处施加 $h$ 后再约化只是一个标量，即使为零也通过测试。校正恒等式同乘它即可，余数读取及初始比较未变。所以使用的是**该段起点的精度**，并非各位置都重新算一遍。[原稿的分段复用](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7436-L7472)

令 $H_j$ 表示 $z_j$ 的对数高度超过 $cj$ 的部分，$c=(\log q)/d$。

| 区间 | $\tau_j=R^{-1/2}$ 的上界量级 | $H_j$ 的上界量级 |
| --- | --- | --- |
| $[m,j_2)$ | $m^{-50}$ | $m\operatorname{polylog}(m)$ |
| $[j_2,j_3)$ | $N^{-10}$ | $\operatorname{polylog}(m)$ |
| $[j_3,N)$ | $L_*^{-10}$ | $\operatorname{polylog}(L_*+\log m)$ |

$R$ 越大，误差越小，但高度上界可能越大。靠后的数字除以位权后留存得最多，因此最后一段反而选用较低的精度。

**逐位误差。** 因 $b_j,\varepsilon_j=O(1/R)$、$I_F\le1$，且 $1/(R\tau_j)=\tau_j$，每项至多是固定常数乘 $\tau_j$。前两段各少于 $N$ 位，最后一段有 $L_*$ 位，故
$$
\begin{aligned}
\sum_j (b_j+E_j)&=O(Nm^{-50}+N^{-9}+L_*^{-9})\\
&=o(1).
\end{aligned}
$$

**方向损失。** 用[扇区两侧的长度](/erh/aperture)与固定的 $q$，
$$
0\le N(I_F-\Delta)\log q
\le 2m^{-9+2\xi}\log q=o(1).
$$
这两项都比需要的 $o(A)$ 更小。[原稿的误差和](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7473-L7484)

## 4　为何整数进位也付得起 {#carry-size}

回到可容许性检验时的整数进位，取任一个复嵌入，
$$
C=\frac{y-\sum_j z_j-\sum_{i=1}^3 U_i}{\beta_N}.
$$
因 $|\iota(\beta_N)|\asymp_K e^{cN}$，每个 $z_j$ 的贡献至多为常数乘 $e^{-c(N-j)+H_j}$。可以把 $N-j$ 看作这一位距离截断点还有多远。

1. **前段。** $N-j\ge N/2$，总贡献至多
   $$
   O_K\!\left(Ne^{-cN/2+m\operatorname{polylog}(m)}\right)=o(1).
   $$
   因为 $N/m$ 的增长是 $m$ 的固定正幂，胜过任何固定的对数幂。
2. **中段。** 写 $r=N-j$，把有限和延长为等比级数，至多
   $$
   O_K\!\left(e^{\operatorname{polylog}(m)}
       \frac{e^{-cL_*}}{1-e^{-c}}\right)=o(1).
   $$
   原因是 $L_*$ 最终大于任何固定的对数幂。
3. **末段。** 由 $L_*$ 的定义，$\log(L_*+\log m)$ 至多是 $(1+\log\log m)^2$ 的固定倍数。所以 $H_j\le C_1(1+\log\log m)^{C_2}$。求和时 $\sum_{r\ge1}e^{-cr}$ 有界。于是末段的贡献可以长大，但取对数后至多为 $O((1+\log\log m)^{C_2})$。

$y$ 只有 $m+A$ 位，除以 $\beta_N$ 后趋于 0。三份 $U_i$ 各是先前选定的模 $\alpha^N$ 代表，除完各是 $O_K(1)$。于是整数进位在每个嵌入下的绝对值至多为 $e^{H_C}$，其中 $H_C=O((1+\log\log m)^{C_2})$，取 $H_C\ge0$。

**从高度到取值数还差一步。** 固定整数基后，所有整数坐标绝对值至多为 $C_K e^{H_C}$。每个坐标最多有 $2\lfloor C_K e^{H_C}\rfloor+1$ 个选择，总共只有固定的 $d$ 个坐标。取对数得到
$$
\begin{aligned}
\log|\mathcal C|&\le d\log(2C_K e^{H_C}+1)\\
&=O_K(1+H_C)=o(A).
\end{aligned}
$$
最后一个极限可令 $u=\log\log m$，于是 $\sqrt{\log m}=e^{u/2}$，必然快于 $(1+u)^{C_2}$。这里要求的是相对 $A$ 小，没有要求进位的取值数趋于 1。[进位与格点计数](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7486-L7509)

## 5　矛盾在同一族上发生 {#finish}

取 $v=1/100$。现在有充分大的固定 $q$、相容的 $H,J$ 和同一份正则数据。若存在偏离临界线的零点，[解析侧](/erh/windows)给出带持续过剩的正则数据，$q$ 可以超过几何构造的门槛。几何构造只需要这些数据的正则性。

- [几何构造](/erh/aperture#identity)给出一个满足重数和预算要求的可容许族。由上面的相减，$e(T)\ge A\Delta\log q/100-o(A)$。
- [算术上界](/erh/extraction)覆盖所有可容许族，包括刚刚构造的这一族，所以 $\limsup e(T)\le0$。

令 $c_*=\Delta\log q/100>0$。下界误差除以 $A$ 趋于 0，于是充分大时 $e(T)\ge c_* A/2$。$A=\lfloor\sqrt{\log m}\rfloor$ 趋向无穷，故最终 $e(T)>1$。上界却要求最终 $e(T)<1$。这就排除了最初的反设。于是对每个数域，Dedekind ζ 函数在开临界带内的零点都必须在实部为 $1/2$ 的直线上。

::: tip 对照手稿的最后一句推理
[原稿最终合并](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11427-L11454)把两个已证明的条件结论应用于同一组数据、同一对泛函、同一个可容许族。矛盾依靠上极限的单侧约束，无需声称每个合格张量的超额都收敛到 0。
:::

回到[逐步核对表](/erh/guide#review)，可以从任意一行回查上面使用的结论、它的前提及原始出处。
