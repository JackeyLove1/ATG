<script setup>
import CarryLab from '../../.vitepress/theme/CarryLab.vue'
</script>

# 两种进位，为什么要先删掉一种？

做竖式减法，轮到第 2 位时，低位借走了多少已经确定。可整笔交易最后剩多少，要等所有位都算完才能知道。这两个数在原稿中分别叫 $C_j$ 和 $C$。它们的依赖关系不同。

| 符号 | 取值 | 可能依赖什么 | 证明中的作用 |
| --- | --- | --- | --- |
| $C$ | 代数整数 | 全部数字与三份完整标签 | 补成精确整数等式，用于通过重数测试 |
| $C_j$ | 模 $\alpha$ 的余类 | 两块输出与第 $j$ 位之前的信号及份额 | 逐位读取时，证明新位还有增量 |

## 1　先减信息，再换一种读法

现在要给 $J(T^+)$ 找**下界**。在 $D$ 忘掉整数进位 $C$ 的副本，在 $D/100$ 从精确 $y$ 只解出 $Y_1$。这些局部映射只能让 $J$ 变小。中心仍有完整标签，且在已经完成的可容许性检验中，$C$ 的副本一直都在。若不先删它，后面的独立性就没有保证。[原稿的读取顺序](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7328-L7340)

原先三份共享的值与接下来想读的值分别为
$$
\begin{aligned}
w&=y-\sum_{j=m}^{N-1}z_j,\\
w'&=y-\sum_{j=m}^{N-1}\beta_j o_j\pmod{\alpha^N}.
\end{aligned}
$$
为什么可以替换？因为 $w'-w=\sum_j(z_j-\beta_j o_j)$ 在轮廓 $F$ 上已知。由[免增量校正](/erh/digit#four)，它在其他位和 $Y_1$ 的副本存在时仍然可读。

令 $\operatorname{inc}(x)$ 表示这里读取 $x$ 的归一化增量。若先读 $w$，则由已知的差再读 $w'$ 免费。交换次序也成立。把两次读取都加到同一基础张量上，两种次序终点相同，基准之和也相同。因此
$$
\operatorname{inc}(w)+0=\operatorname{inc}(w,w')
=\operatorname{inc}(w')+0.
$$
这是**两种读取的增量相同**。没有把整数等式里的 $z_j$ 擅自替换成 $\beta_j o_j$。[原稿的已知差替换](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7341-L7353)

## 2　从一个大同余式拆出每一列 {#column}

从现在起把三份重新记作 $U_i$，它们是对 $w'$ 的一次读取中的份额。每份可以唯一拆成
$$
U_i\equiv U_i^{(0)}+\sum_{j=m}^{N-1}\beta_j u_{i,j}
                   \pmod{\alpha^N}.
$$
先取模 $\alpha^m$ 的代表 $U_i^{(0)}$，把它从 $U_i$ 中减去。余下部分可除以 $\beta_m$，再模 $\alpha$ 得第一位 $u_{i,m}$。减掉 $\beta_m u_{i,m}$，余下部分就能被 $\beta_{m+1}$ 整除。重复到最后。**用的是理想间的包含关系**，没有要求 $\beta_{j+1}=\alpha\beta_j$。

记 $U_i^{(<j)}$ 为截在第 $j$ 位之前的和。最初 $\sum_i U_i^{(0)}\equiv Y_0\bmod\alpha^m$。到了第 $j$ 位，只保留到模 $\alpha^{j+1}$，更高位都消失，故
$$
\begin{gathered}
\sum_i U_i^{(<j)}+\beta_j\sum_i u_{i,j}\\
\equiv y-\sum_{m\le k<j}\beta_k o_k-\beta_j o_j
\pmod{\alpha^{j+1}}.
\end{gathered}
$$
前面各位已满足同余式，因而下面的分子属于 $(\alpha^j)$。先在整数环里做精确除法，再取余，
$$
\begin{aligned}
D_j &= y-\sum_{m\le k<j}\beta_k o_k-\sum_i U_i^{(<j)},\\
C_j &\equiv D_j/\beta_j\pmod{\alpha},\\
\sum_i u_{i,j}&\equiv C_j-o_j\pmod{\alpha}.
\end{aligned}
$$
这一步把模数降成 $(\alpha)$，因为 $(\alpha^{j+1})/(\beta_j)$ 作为分式理想等于 $(\alpha)$。在 $j=m$ 时尤其容易漏掉一项，
$$
C_m\equiv Y_1+\frac{Y_0-\sum_i U_i^{(0)}}{\beta_m}\pmod\alpha .
$$
低位的三份代表之和可以比 $Y_0$ 多出整倍位权。即使 $Y_1$ 已经给出，也不能把 $C_m$ 一律写成 $Y_1$。[原稿的连续同余式](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7355-L7389)

## 3　手算一次完整的三进制共享 {#calculator}

::: warning 算术模型 · 仅演示进位
取 $K=\mathbb Q$，用三进制，$m=1,N=3$。人为给 $Y_0=2,Y_1=1$，于是 $y=2+3=5$。再令 $z_j=3^j o_j$ 使校正项为 0。采用普通非负余数作为代表。这里的位数和素数只为演算，未套用原稿的大参数关系，也没有构造单数字电路。
:::

<CarryLab />

还原到 $o_1=2,o_2=1$，按行核对。

1. **个位。** 取 $(2,2,1)$，总和 $5\equiv2\bmod3$。$C_1=1+(2-5)/3=0$，与 $Y_1=1$ 不同。
2. **权重 3。** 目标为 $C_1-o_1=0-2\equiv1$。取 $(2,1,1)$，和为 4。累加后 3 份是 $(8,5,4)$，总和为 17。
3. **权重 9。** 先算分子 $5-3\cdot2-17=-18$，除以 9 得 $-2$，所以 $C_2\equiv1\bmod3$。新目标 $C_2-o_2\equiv0$。取 $(1,2,0)$，得到 $(17,23,4)$，总和为 44。
4. **检查精确等式。** $w=5-6-9=-10$，所以 $C=(-10-44)/27=-2$。代回 $17+23+4+27(-2)=-10$。

保持前两行，令 $o_2=2$。$C_2$ 的分子没有 $o_2$，所以仍是 $1\bmod3$。最后一行变成 $(1,2,2)$，整份变成 $(17,23,22)$。现在 $w=-19$，$C=(-19-62)/27=-3$。由此可以直接看见，保留 $C$ 可能让本应独立的两部分产生联系。

实验每次展示一种选择。正式张量会枚举满足该列同余式的**全部**三元组。每列自由选择前两份，最后一份唯一确定。上面的 3 位情形一共有 $9^3=729=27^2$ 种，恰好与一次性共享模 27 的总数相同。逐位拆分是本地双射，基准也能相加，因为 $\log(q^m)+(N-m)\log q=N\log q$。

## 4　为什么进位不会吃掉全部增量 {#convex}

轮到第 $j$ 位之前，已经用过的份额和信号全部来自先前的部分。$T_{j*}$ 仍是独立的张量因子。于是可把新位 $o=o_j\bmod\alpha$ 与进位 $u=C_j$ 看成**两个独立环境中的向量**。同一向量的各分量可以相互依赖。要读的是 $u-o$。

### 先在小尺度借用进位

加一个轮廓为 $\tau F$ 的辅助读取，先得到 $u$。在这个环境中，把读取 $u-o$ 于 $tF$ 的归一化增量记作 $D(t)$。当 $t=\tau$ 时，若先有 $o$，借助 $u$ 能免费读出 $u-o$。反过来先有 $u-o$ 也能免费读出 $o$。如同第 1 步那样交换次序，两种增量相等。

因为 $o$ 的整个电路与 $u$ 所在的环境独立，加了对 $u$ 的辅助读取也不改变单独读取 $o$ 的增量。使用[单数字下界](/erh/digit#four)，
$$
D(\tau)=\mathcal R_j(\tau)\ge n(\tau\Delta\log q-\varepsilon_j).
$$

### 利用凸性把小读数放大

$D$ 凸且 $D(0)=0$。把 $\tau$ 写成 $(1-\tau)\cdot0+\tau\cdot1$，由凸函数定义，
$$
\begin{aligned}
D(\tau)&\le(1-\tau)D(0)+\tau D(1)=\tau D(1),\\
D(1)&\ge D(\tau)/\tau
\ge n(\Delta\log q-\varepsilon_j/\tau).
\end{aligned}
$$

<figure class="ill">
<svg viewBox="0 0 498 254" role="img" aria-label="示例凸函数 D(t) 等于 t 平方。半处的值为四分之一，从原点作割线，延长到一处得到二分之一，低于真实函数值一">
<path class="rule" d="M57 16V209H466"/>
<path d="M57 209Q243 209 429 27" class="main"/>
<path class="alt" d="M57 209L429 118"/>
<path class="rule dash" d="M243 209V163.5H57M429 209V27H57M57 118H429"/>
<circle cx="243" cy="163.5" r="5" fill="var(--orange)"/><circle cx="429" cy="118" r="5" fill="var(--orange)"/><circle cx="429" cy="27" r="5" fill="var(--green)"/>
<g text-anchor="middle"><text x="44" y="233">0</text><text x="243" y="234">½</text><text x="429" y="234">1</text><text x="32" y="33">1</text><text x="32" y="124">½</text><text x="32" y="169">¼</text><text x="245" y="53" fill="var(--green)">D(t) = t²</text><text x="357" y="153" fill="var(--orange)">割线延长</text></g>
</svg>
<figcaption>用 D(t) = t² 验证方向。在 1/2 处观察到 1/4，只能保证 D(1) 至少为 1/2。实际为 1，确实满足下界。真实增量不要求是二次函数。</figcaption>
</figure>

### 把借来的进位还回去

令单独读 $u-o$ 于 $F$ 的增量为 $L$，辅助读取在它之前和之后的费用分别为 $a_0,a_1$。两种顺序给同一个联合读取，
$$
a_0+D(1)=L+a_1,\qquad L=D(1)+a_0-a_1 .
$$
归一化增量非负，所以 $a_0\ge0$。每条通道读取 $q$ 值的 $u$，由轮廓上界 $a_1\le n\tau I_F\log q$。于是
$$
\boxed{\ \frac Ln\ge
\Delta\log q-\frac{\varepsilon_j}{\tau}-\tau I_F\log q.\ }
$$
这就是[原稿带进位读取的引理及其证明](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7250-L7288)。$\varepsilon_j/\tau$ 来自放大，$\tau I_F\log q$ 来自移除辅助读取。删掉任何一项都会使账目失真。

## 5　总共读了多少位

最低的 $m$ 位是独立的 $Y_0$。原稿用对角标签读取公式把 $-Y_0$ 当作第 4 份，归一化增量为
$$
\begin{gathered}
nm\log q\int\big(F-\min(F,h_{K_y})\big)\,d\mu\\
\ge nm\Delta\log q .
\end{gathered}
$$
在 $\Omega$ 上 $F=s$ 而 $h_{K_y}=0$，外面被积函数非负。后面还有 $N-m$ 位，每位使用刚得到的式子。因 $m+(N-m)=N$，总的共享增量至少为
$$
nN\Delta\log q
-n\sum_{j=m}^{N-1}\left(\varepsilon_j/\tau_j+\tau_j I_F\log q\right).
$$
[原稿的总和](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7390-L7415)正好可以拿去抵消 $H$ 侧为 $N$ 位共享付出的代价。下一页[逐项相减](/erh/assembly#subtract)。
