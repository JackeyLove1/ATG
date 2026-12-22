# 从一段振荡到一组共用窗口

拿一把只有部分刻度透明的尺子去数素数。如果每次移动以后都能重画透明刻度，让结果偏大并不稀奇。算术上界需要更强的事实。**先把透明刻度焊死，再让尺子在一系列区间中任意移动，读数始终超过基准。**

先回忆[要得到的不等式](/erh/zeros#excess)。这页把伸缩 $s$ 写成 $\sigma$，免得与稍后的平面坐标混淆。记
$$
\begin{gathered}
b=\log q,\quad a=\tfrac12-\delta,\quad \xi=\delta/1000,\\
T=\log X,\quad t=T-\log\sigma .
\end{gathered}
$$
于是 $\log p-t=\log(\sigma p/X)$。乘法伸缩已经变成加法平移。这里 $T$ 只是一个实数。

## 1　先把素数换成带权读数

::: info 手稿输入 · 显式公式
对指定的共轭类 $C$，设 $F_C=\mathbf 1_C/|C|$。在未分歧素数处，$\lambda_C(p^\nu)=F_C(\operatorname{Frob}_p^\nu)$。对本页用的平滑权重，令 $\widehat W(z)=\int_{\mathbb R}W(v)e^{zv}\,dv$。把分歧处也按原稿的系数算入，有
$$
\begin{aligned}
&\sum_{p,\nu\ge1}\lambda_C(p^\nu)\frac{\log p}{p^\nu}
        W(\nu\log p-t)\\
&=\frac{\widehat W(0)}d +\mathcal R_W(t)\\
&\quad+\sum_{\rho}r_C(\rho)\widehat W(\rho-1)e^{(\rho-1)t}.
\end{aligned}
$$
这里 $p$ 遍历素数，$\rho$ 遍历不同的临界带零点。$r_C$ 是相应对数导数线性组合的留数，已经计入重数。分母中的 $p^\nu$ 把复变量平移了 1，所以指数是 $\rho-1$。[系数与留数](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1784-L1830) · [积分移线与误差](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1832-L1872)
:::

**手算 · 为什么可能需要换一类素数？** 如果主导的是实零点，令其重数为 $r>0$。恒等类给 $-r/d$。另一方面 $\sum_C|C|F_C=1$，这些对数导数按 $|C|$ 相加后，除去在此全纯的项，只剩 $-\zeta'_{\mathbb Q}/\zeta_{\mathbb Q}$。它在实区间 $(0,1)$ 无极点，因为
$$
\begin{gathered}
(1-2^{1-s})\zeta_{\mathbb Q}(s)\\
=(1-2^{-s})+(3^{-s}-4^{-s})+\cdots>0.
\end{gathered}
$$
所以 $\sum_C |C|r_C(\rho)=0$。假设是二次扩张，两个类大小都是 1，第一项为 $-r/2$，第二项必为 $+r/2$。这解释了为何要留着选择 $C$ 的自由。这里算的是**反设下的符号**。

## 2　怎样让一对零点超过其余各项

有一个右侧零点 $\rho_*$，取 $0<\delta<10^{-3}$ 使 $\Re\rho_*>\tfrac12+10\delta$。**不能预先挑一个“最靠右的零点”**，因为实部的上确界未必有零点达到。

把长为 $b$ 的区间指示函数和方差 $cT$ 的中心高斯密度卷积。也就是先给尺子加一个正态随机平移，再取平均。卷积的变换相乘，高斯的矩母函数给出
$$
\widehat W(z)=\left(\int_0^b e^{zv}\,dv\right)e^{cTz^2/2}.
$$
因此 $\widehat W(0)=b$。若 $\rho=\beta+i\gamma$，写 $w=t/T$，取绝对值时只保留指数的实部，
$$
\begin{aligned}
\Re((\rho-1)^2)&=(1-\beta)^2-\gamma^2,\\
f_\rho(w)&=(\beta-1)w+\frac c2\big((1-\beta)^2-\gamma^2\big).
\end{aligned}
$$
留数非零的项大小是某个常数乘 $e^{Tf_\rho(w)}$。区间给的因子不为零，因为 $|e^{b(\rho-1)}|<1$。

1. 取 $c>0$ 足够小，使 $f_{\rho_*}(1)>-1/2+9\delta$。同时要求 $\xi^2a^2/(18c)>3$，留待裁高斯尾部。
2. 不同零点的分数在 $w=1$ 对 $c$ 都是一次或常数函数。除相同或共轭外，两条图线最多相交一次。避开至多可数个 $c$ 即可消除并列。
3. 固定这个 $c$。当 $|\gamma|$ 足够大，$f_\rho(w)\le-c\gamma^2/4$ 在 1 附近一致成立。剩下的有限个候选中，胜者 $\rho_0$ 与其他候选有严格间隔。由连续性，对某个固定 $\epsilon>0$，在 $|w-1|\le\epsilon$ 上仍由它或它与共轭项主导，且分数至少 $-1/2+8\delta$。

原稿还用零点计数控制高频尾部**总和**，并把 $\mathcal R_W$ 控制在 $O(e^{-0.9T})$。逐项变小本身不足以估计无限和。[高斯筛选的完整估计](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1905-L1955)

## 3　保留符号为正的整段

主导零点若为实数，按上面的方法取留数为正的类。若为非实数，取恒等类，它的留数必不为零。共轭两项加起来是
$$
A_0 e^{Tf_{\rho_0}(w)}
 \cos(\theta_T-\gamma_0\log\sigma),\qquad A_0>0 .
$$
在 $|\log\sigma|\le\min(\xi\log m,\epsilon T)$ 内只收下余弦至少为 $1/2$ 的**完整区间**。每个区间长 $2\pi/(3|\gamma_0|)$，每个空隙长 $4\pi/(3|\gamma_0|)$。实零点情形可直接取其中完整的 $[2j,2j+1]$。从对数坐标变回去，得到 $\mathcal H$，有约 $\log m$ 个分量。[相位选择](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1957-L1975)

<figure class="ill">
<svg viewBox="0 0 540 210" role="img" aria-label="余弦曲线高于二分之一的两段涂绿，在对数伸缩轴上每段占三分之一个周期">
<rect x="80" y="18" width="80" height="151" fill="var(--tint)"/><rect x="320" y="18" width="80" height="151" fill="var(--tint)"/>
<path d="M16 88H520M16 58H520" class="rule dash"/>
<path d="M20 140 C41 121 56 88 60 88 C79 58 95 28 120 28 S161 58 180 88 S215 148 240 148 S281 118 300 88 S335 28 360 28 S401 58 420 88 S455 148 480 148 Q500 148 520 118" class="main"/>
<path d="M80 169H160M320 169H400" class="main" style="stroke-width:6"/>
<g text-anchor="middle"><text x="34" y="49">½</text><text x="120" y="197">保留</text><text x="360" y="197">保留</text><text x="242" y="120" fill="var(--orange)">舍去</text><text x="478" y="197">log σ →</text></g>
</svg>
<figcaption>相位示意。以周期为单位，每段保留中间的 1/3。即使尺度变化使波形左右平移，仍能在长窗口里选出许多完整段。</figcaption>
</figure>

## 4　把素数幂换回素数

把高斯在 $\pm(\xi/3)\log m$ 以外的部分截掉，再把剩下的密度归一化为总质量 1，卷积结果记作 $W_0$。原稿给出截断误差 $O(e^{-T})$。现在只有
$Xm^{-2\xi}\le p^\nu\le Xm^{2\xi}$ 可能出现。固定的分歧素数在 $\nu=1$ 时都退出了窗口。

- **去掉高次幂。** 在 $[Y,eY]$ 中，每个 $\nu\ge2$ 至多有 $\sqrt{eY}$ 个底数，指数只有 $O(\log Y)$ 个。每项至多是常数乘 $\log Y/Y$。由最小的 $Y=Xm^{-2\xi}$ 起按 $e$ 倍分段相加，得到 $O(X^{-1/2}m^\xi\log^2 X)$。
- **改权重。** $1/p-d_p=1/p^2$。把素数扩大到所有不小于 $Xm^{-2\xi}$ 的整数，尾和为 $O(X^{-1}m^{2\xi}\log X)$。

令 $E_X=X^{-1/2+7\delta}$。第一项误差除以 $E_X$ 至多为常数乘 $X^{a\xi-7\delta}\log^2 X\to0$，第二项更小。主导的正项至少为常数乘 $X^{-1/2+8\delta}$，还多出一个 $X^\delta$。所以平滑的素数和至少是 $b/d+E_X$。[截断与两项误差](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1977-L2003)

## 5　为什么能把小数权重换成一次选定的集合 {#trim}

把对数轴每隔 $b$ 卷成一圈。每个圆周位置 $v$ 都有许多代表 $v+kb$。长度为 $b$ 的区间平移后恰好铺满直线，端点的重复经连续密度平均后消失，因此
$$
\sum_{k\in\mathbb Z} W_0(v+kb)=1 .
$$
这组数可以当作**选哪一圈**的概率。举例说，某个位置在相邻三圈上的权重若为 $0.2,0.5,0.3$，就按这三个概率只选一个代表。固定抽签结果后，每个代表只有“选”或“没选”两种状态。

把圆周切成长度约 $m^{-8}$ 的格子。让切点独立地在网格间距的 $\pm1/10$ 内均匀抖动，再按每格中点的权重选一圈。选中的闭区间合起来是 $\log L$。两端各切去 $m^{-12}$ 得到 $\log L^\circ$。约有 $m^8$ 格，所以损失总长度为 $O(m^{-4})$。

还要核对[正则性中的间距](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1619-L1649)。在对数坐标里，相邻切点间距至少为原网格间距的 $0.8$ 倍。没有裁边时，正的空隙至少容得下一个格子。裁边后，新空隙至少为 $2m^{-12}$，到原集合外的距离至少为 $m^{-12}$。对数坐标的绝对值不超过 $\xi\log m$，取指数变回普通坐标时，距离至多缩小一个 $m^\xi$ 因子。因此长度和正间距仍有负幂下界，且 $O(m^{-4})$ 的对数长度损失最终小于 $m^{-3}$。[原稿的几何检查](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2017-L2034)

### 先在有限多个伸缩上试验

在 $\log\mathcal H$ 上取间距至多 $m^{-13}$ 的有限网格。验证网格点时，先把每格的两端**各切两倍**。对固定素数 $p$，令 $v_p=\log(\sigma p/X)$。

1. $v_p$ 离切点太近的概率为 $O(m^{-12}/m^{-8})=O(m^{-4})$。其余情形，中点与 $v_p$ 只差 $O(m^{-8})$，$W_0$ 有统一的斜率界。故入选概率为 $W_0(v_p)+O(m^{-4})$。
2. 记 $w_p=d_p\log p\,F_C(\operatorname{Frob}_p)$。用全体整数估计得到 $\sum w_p=O(\log^2m)$。由期望的线性性，双倍裁边后的和的期望至少为 $b/d+E_X-O(m^{-4}\log^2m)$。
3. **不能直接假设所有素数独立。** 将 $\log p$ 每隔至多 $b/2$ 分组，共 $M=O(\log m)$ 组。同组内投影到圆周仍保留距离。两个不同素数间距至少为 $1/(Xm^{2\xi})$，远大于 $m^{-8}$。它们依赖不同的局部切点和抽签变量，故组内可用独立有界变量的 Hoeffding 不等式。

设 $D=m^{-1+\xi}$。若总和比期望低超过 $D$，某组必须低超过 $D/M$。由 $\max w_p=O(m^{2\xi}\log m/X)$，
$$
\begin{aligned}
\sum w_p^2 &\le(\max w_p)\sum w_p\\
  &\ll m^{2\xi}\log^3 m/X,\\
\Pr(\text{失败})&\le M\exp\left(-\frac{2D^2}{M^2\sum w_p^2}\right)\\
&\le M\exp\left(-c_1\frac{X}{m^2\log^5m}\right).
\end{aligned}
$$
由于 $X/m^2\asymp X^{2\delta}$，乘上多项式个网格点后仍趋于零。这里只用“至少一次失败的概率不超过各次失败概率之和”，无需不同伸缩独立。又有 $D/E_X\ll X^{-6\delta+a\xi}\to0$，故足够大的 $X$ 使 $E_X$ 足以支付期望误差和两份 $D$。这样就能**固定一次抽签**，让所有网格点都达到 $b/d+D$。[共同选取与概率估计](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2005-L2085)

### 再从有限走向连续

<figure class="ill">
<svg viewBox="0 0 540 204" role="img" aria-label="一格长零点二，双倍裁边保留从零点零二到零点一八，向左移动零点零零六后仍在单倍裁边范围内">
<path class="rule" d="M40 37H500M40 31V43M500 31V43"/>
<path class="main" d="M63 84H477M63 77V91M477 77V91"/>
<path class="alt" d="M86 131H454M86 124V138M454 124V138"/>
<path class="rule dash" d="M63 93V177M86 138V177M477 93V177"/>
<path d="M86 151L72.2 175" class="main"/><circle cx="86" cy="151" r="4.5" fill="var(--orange)"/><circle cx="72.2" cy="175" r="4.5" fill="var(--green)"/>
<g text-anchor="middle"><text x="270" y="25">一格　[0, 0.20]</text><text x="270" y="73">单裁　[0.01, 0.19]</text><text x="270" y="120">双裁　[0.02, 0.18]</text><text x="292" y="180">0.020 − 0.006 = 0.014</text></g>
</svg>
<figcaption>手算示意。双裁时贴着左边界的点，平移 0.006 后仍在单裁区内。只验证单裁则可能丢掉靠边的素数。</figcaption>
</figure>

对任意伸缩，挑最近网格点。$\log\sigma$ 的改变量至多 $m^{-13}<m^{-12}$，每个 $v_p$ 平移相同的量。刚才双裁计入的点，在单裁时一个都不会丢。所有权重又都非负，因而
$$
\boxed{\ \forall\sigma\in\mathcal H,\qquad
S_C(X,\sigma;L^\circ)\ge\frac{\log q}{d}+m^{-1+\xi}\ } .
$$
这就是[原稿交给上界的结论](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2081-L2098)。下一步要让每个这样的素数在同一个张量上发挥 $m$ 次作用。先看[单输出增益的定义](/erh/upper#allowance)，再看[标记如何兑现](/erh/tags)。
