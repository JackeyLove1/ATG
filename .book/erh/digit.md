# 每一位要通过哪些检验

假设你能造一个整数，满足算术侧的全部局部要求。若它的每一位早就被远处的副本读到了，下界仍可能是 0。现在反过来，随便选一个新数字可以带来新信息，却很难通过所有局部测试。

手稿把同一个位置的任务分给两个信号。$z_j$ 负责标记，$o_j$ 负责读数。只有把二者的差处理好，才能在不同步骤里换用合适的信号。

## 1　有多少位，位权是什么

固定 $c=(\log q)/d$，$A=\lfloor\sqrt{\log m}\rfloor$，$N=\lfloor m^{1+2\xi}\rfloor$。这里 $N$ 是共享的总位数。位置从 0 起数，$j$ 的范围是 $m\le j<N$。虽然输出 $y$ 只需 $m+A$ 位，共享的差可以有更多位。原因是最后还有一次除以 $\beta_N$ 的操作，放大 $N$ 能把早期信号的高度误差压小。

为什么可以像普通整数那样谈“下一位”？由于 $q$ 在 $K$ 完全分裂，$(\alpha)$ 上的分歧指数和剩余次数都为 1。在整数中，能被 $\alpha^j$ 整除的恰是 $q^j$ 的倍数。故自然映射的核在取商后只剩 0。两边都有 $q^j$ 个元素，于是
$$
\mathbb Z/q^j\mathbb Z\ \simeq\ \mathcal O_K/(\alpha^j).
$$
加法群是循环群。位权用[平衡生成元](/erh/aperture#identity) $\beta_j$。乘 $\beta_j$ 将 $\mathcal O_K/(\alpha)$ 一一送到 $(\alpha^j)/(\alpha^{j+1})$，因为 $\beta_j u$ 被 $\alpha^{j+1}$ 整除恰好要求 $u$ 被 $\alpha$ 整除。[原稿的数字模型](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6895-L6916)

<figure class="ill">
<svg viewBox="0 0 546 197" role="img" aria-label="输出块由低 m 位和额外 A 位组成。被共享的差延伸到第 N 位，构造需覆盖从 m 到 N 减一">
<g stroke="var(--green)" fill="var(--tint)"><rect x="42" y="37" width="211" height="40"/><rect x="253" y="37" width="82" height="40"/><rect x="42" y="113" width="211" height="40"/></g>
<rect x="253" y="113" width="249" height="40" fill="var(--panel)" stroke="var(--orange)"/>
<path d="M253 20V170M335 20V109M502 86V170" class="rule dash"/>
<g text-anchor="middle"><text x="148" y="63">Y₀</text><text x="294" y="63">Y₁</text><text x="148" y="139">低 m 位</text><text x="378" y="139" fill="var(--orange)">每位各造一对信号</text><text x="42" y="186">0</text><text x="253" y="186">m</text><text x="335" y="18">m + A</text><text x="502" y="186">N</text><text x="97" y="21">输出 y</text><text x="114" y="104">整理后的共享值</text></g>
</svg>
<figcaption>示意位数，沿横轴从低位走向高位。橙框包括 Y₁ 之后的辅助位置。它们也要估算成本和读数。</figcaption>
</figure>

## 2　单数字定理的四项承诺 {#four}

这里的“电路”是一组按规定顺序生成的标签、局部副本和信号。对第 $j$ 位，原始张量记作 $T_j$，加低位副本后记作 $T_{j*}$，相应补贴为 $B_j$。$F$ 是上一页构造的读取轮廓。一个电路有 $n$ 条通道，$z_j,o_j$ 各是一列长为 $n$ 的信号。

::: info 手稿输入 · 单数字定理
对充分大的固定 $q$、正则数据和充分大的 $X$，每个 $j$、每个符合[扇区条件](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7016-L7035)的 $F$，都存在满足下面四项以及大小、复杂度与预算限制的电路。[完整定义与定理](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7069-L7133)
:::

**① 标记。** 在每个[重数测试](/erh/tags#test)中，$h(z_j)$ 对 $\Omega^+$ 中 $s=1$ 的每个动量都通过 $m$。由[三份共享与整数进位](/erh/aperture#identity)可把这一步用于精确的 $y$。

**② 初始比较。** 低位一加完就要有
$$
J(T_{j*})\ge H(T_j)+B_j-nb_j,\qquad b_j=O(1/R).
$$
$R$ 是构造精度。若 $H(T_j)=100$、低位补贴为 8、$J(T_{j*})=107.8$，已经损失了 $0.2$。有 10 条通道就要把每条的 $0.02$ 记入 $b_j$。这个小算例说明需要跟踪的差，实际构造还要使其随精度减小。

**③ 免增量的校正。** 在 $T_{j*}$ 中，
$$
z_j-\beta_j o_j\pmod{\alpha^N}
$$
要能在 $F$ 上按[已知量规则](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L3510-L3528)推出。这样额外读取时，扣基准后的 $J$ 增量为 0。只要保留原来的副本及逐行恒等式，这个保证在添加其他位和进位后仍然有效。

举例说，若 $\beta_j=9$、$o_j=2$、$z_j=22$，模 27 的差为 4。若已有副本在相应轮廓上给出这个 4，读 22 和读 18 就能相互换算。复杂情形中差可以随行变化，所以要逐行证明能免费读取。仅知道 $z_j\equiv\beta_j o_j\bmod\alpha$，无法在模 $\alpha^N$ 下作这项替换。

**④ 余数读值。** 在这一位自己的 $T_{j*}$ 上，把 $o_j\bmod\alpha$ 以小轮廓 $\tau F$ 联合读出。扣掉基准后的增量 $\mathcal R_j(\tau)$ 满足
$$
\mathcal R_j(\tau)\ge n\big(\tau\Delta\log q-\varepsilon_j\big),
\qquad \varepsilon_j=O(1/R).
$$
由[有限读取的上界](/erh/aperture)，这份读数最多值 $n\tau I_F\log q$。$\Delta$ 与 $I_F$ 很接近，所以要求是几乎拿到整个可用增量。此条只在**本位自身的环境里**保证。它在带有进位时怎样仍然可用，需要[独立性和凸性](/erh/carries)另证。

## 3　同一位上的四个要求怎样分工

~~~mermaid
flowchart TD
  S["独立标签与受控置换"] --> P["按方向筛选乘法项"]
  S --> H["初始费用比较"]
  P --> O["o 保留读数"]
  P --> Z["z 通过 m 阶检验"]
  O --> C["差值能免费读取"]
  Z --> C
~~~

原稿在构造时逐步比较两种泛函。如果某一步的两种费用在每个保留输入的环境里都落在 $[b,b+\epsilon]$，差就至多为 $\epsilon$。多步相加，比较误差至多为各项 $\epsilon$ 的和。这也允许把一次读取移到构造步骤之前，再估算前后差别。[原稿的逐步比较](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7043-L7067)

### 为何各位的通道数能够统一

若某一位有 2 条通道，另一位有 3 条，第一位取 3 份独立副本，第二位取 2 份，就能都变成 6 条。类似地，对有限多个位置取一个公倍数。每一位先把电路完整复制，读数和两种泛函随独立张量积相加，除以通道数后原界不变。

独立指标签集合取完整的笛卡尔积，每个电路中的标签只依赖自己那一份。**没有要求同一电路内部的各条通道彼此独立。** 组合后的任一重数测试经投影都能诱导各原电路的测试，所以原证书继续成立。[原稿对齐通道的步骤](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7175-L7201)

## 4　为什么有两套精度

| 位置 | 精度 $R$ | $z_j$ 的对数高度上界 |
| --- | --- | --- |
| 靠前的 $j<N/2$ | $m^{100}$ | $cj+m\,\operatorname{polylog}(m)$ |
| 靠后的 $j\ge N/2$ | $(N-j+\log m)^{20}$ | $cj+\operatorname{polylog}(R)$ |

$\operatorname{polylog}(x)$ 表示至多为 $C(1+\log x)^C$，常数固定。前一类数字离 $N$ 远，在[整数进位](/erh/assembly#carry-size)里可以容忍更高的中间值。后一类数字离 $N$ 近，必须压低高度。两类都使用算术上界定义的低位信号。

每一位都取 $\tau=R^{-1/2}$。原因是以后把小轮廓的估计放大到 $F$ 时，误差会除以 $\tau$，变成 $O(1/(R\tau))$。读出辅助进位另费 $O(\tau)$。两项同阶时，$\tau^2=1/R$。例如 $R=10^4$ 时，$\tau=0.01$，两项的尺度都是 $0.01$。若改成 $\tau=0.0001$，第二项虽低，第一项却扩大到 1。[精度与高度的选择](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6982-L7015)

接下来的[方向筛选与高位校正](/erh/filter)拆开单数字定理中最难的几个动作。想先验算整个证明如何闭合，可以直接跳到[两种进位与凸性](/erh/carries)。
