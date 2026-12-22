<script setup>
import LocalLab from '../../.vitepress/theme/LocalLab.vue'
</script>

# 从 5 到 25，模 5 的秩看不见什么？

给一把尺子只开一扇“模 5”的小窗，5 和 25 显示的都是 0。若还能看到模 25 的读数，就能把它们分开。我们用一张只有四个元素的表，算清这种区别怎样进入[张量乘积公式](/core/product)。

::: info 计算范围
采用[原稿的两行矩阵](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L959-L1006)，把其中的素数推广到任意正整数 $d$。两个因子相距 1，$\lambda=1$，本页均用自然对数。以下等式由[局部规则](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2259-L2339)直接算出。
:::

## 先找到藏在两行之间的倍数

定义 $M_d$，第二行减第一行，再用第二列减第一列。

$$
\begin{aligned}
M_d&=\begin{pmatrix}1&1\\1&1+d\end{pmatrix}
\longrightarrow\begin{pmatrix}1&1\\0&d\end{pmatrix}\\
&\longrightarrow\begin{pmatrix}1&0\\0&d\end{pmatrix}.
\end{aligned}
$$

这两步都是局部线性操作，反向只需要做加法，系数也是整数。因此在每个 $p$ 处都允许正反两向操作。单调性给出两个相反方向的不等式，于是 $H$ 与每一个允许的 $\mathcal P$ 在操作前后都**不变**。

## 三个量为什么不同

设 $a=v_p(d)$。把对角阵看成两个标量块的直和。

1. **特征零的几何值。** 两块都非零，所以 $H(1)=H(d)=0$。单位距离下做直和，
   $$
   H(M_d)=\log(e^0+e^0)=\log2.
   $$
2. **保留整除深度的局部值。** 标量规则给出 $\mathcal P(1)=0$ 和 $\mathcal P(d)=\log|d|_p=-a\log p$。因此
   $$
   \mathcal P(M_d)=\log(1+e^{-a\log p})=\log(1+p^{-a}).
   $$
   每个允许的局部泛函都给出这个数，故其上确界 $B_p(M_d)$ 也等于这个数。
3. **只读模 $p$ 的几何值。** 在剩余域里，对角元 $d$ 在 $a>0$ 时才消失。矩阵的秩依次为 2 或 1，故
   $$
   J(\overline{M_d})=
   \begin{cases}\log 2,&a=0,\\0,&a>0.\end{cases}
   $$

当 $a>0$，$0<p^{-a}<1$，于是 $J<B_p<H$。模秩看见“一行消失了”，局部值还知道这一行到底含有多少个 $p$。

<LocalLab />

先保持 $p=5$，在 $d=5$ 与 $d=25$ 之间切换。两者的第三行读数相同。中间一行从 $\log(6/5)$ 降为 $\log(26/25)$。所以乘积公式真正要加的量分别为

$$
\begin{aligned}
\log2-\log(6/5)&=\log(5/3),\\
\log2-\log(26/25)&=\log(25/13).
\end{aligned}
$$

改看 $p=7$，两种 $d$ 的三排读数都会重合。一般地，固定 $p$ 令 $d=p^a$，当 $a\to\infty$，本处损失趋向 $\log 2$。与非零标量 $p^a$ 的损失 $a\log p$ 相比，这里始终保留了另一个单位块。

## 再把所有素数合在一起

换成 $d=6$。只有 $p=2,3$ 有损失。逐处算完再相加，

$$
\begin{aligned}
\sum_p(H(M_6)-B_p(M_6))
&=\log(4/3)+\log(3/2)\\
&=\log 2\le\log\sqrt{52}.
\end{aligned}
$$

右端来自原矩阵的平方和 $1+1+1+7^2=52$。对角化后的平方和是 $1+6^2=37$。两个上界都成立，因为可以分别把乘积公式用在两个矩阵上。**整系数可逆操作保留这里的局部值，却未必保留欧氏范数。** 面板始终读取原矩阵的上界。

::: details 自测 · d = 12 时，为什么总损失比 d = 6 时大？
从 $6=2\cdot3$ 到 $12=2^2\cdot3$，只有 2 处的赋值增加。该处损失从 $\log(4/3)$ 增至 $\log(8/5)$，总损失变成 $\log(8/5)+\log(3/2)=\log(12/5)$。两张矩阵在每个素数处的模秩都相同。
:::

返回[第 2 章的张量乘积公式](/core/product)，或继续计算[单输出增益](/cases/output)。
