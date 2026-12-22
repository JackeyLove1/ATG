<script setup>
import ApertureLab from '../../.vitepress/theme/ApertureLab.vue'
</script>

# 让三份共享只在指定方向起作用

如果直接把 $y$ 放在远端，最后在近处再读一次不会增加费用。换个思路。让远处的三个人各拿一份数字。要知道总和必须让三份都发挥作用，于是读数由三人中投影最短的那一个限制。手稿正靠这个最小值，给最后一次读数留出一个角度范围。

## 1　三份共享到底在张量中做了什么

设 $G$ 是有限交换群，$x$ 是每行上的一个群元素。给这行添加**所有**满足 $u_1+u_2+u_3=x$ 的三元组，在原点保存整个元组，在每个 $K_i$ 的各顶点分别保存 $u_i$。原有的中心标签仍在。这里的 $K_i$ 是这次共享所用的 3 个位置集合。

**手算。** 取 $G=\mathbb Z/3\mathbb Z$，$x=1$。任给前两份，第三份被唯一确定，所以有 $3^2=9$ 个三元组。表中填第三份。

| $u_1$ 与 $u_2$ | 0 | 1 | 2 |
| --- | --- | --- | --- |
| 0 | 1 | 0 | 2 |
| 1 | 0 | 2 | 1 |
| 2 | 2 | 1 | 0 |

将 $x$ 改为 0 也有 9 个元组。可见共享本身就会增加标签。用 $x=0$ 在单位张量上作同样的操作，把它的代价记作基准。以后说“归一化读取增量”，指新增的泛函值减去这笔基准。

::: info 手稿输入 · 有限读取的几何规则
记 $h_{K_i}(P)=\max_{V\in K_i}V\cdot P$。上述读取的轮廓、基准分别是
$$
\begin{gathered}
F(P)=\min_i h_{K_i}(P),\\
B_0(G)=(\log|G|)\int\Big(\sum_i h_{K_i}-F\Big)\,d\mu .
\end{gathered}
$$
归一化增量非负，固定信号时只依赖于 $F$，对各读取的非负缩放系数联合凸。把轮廓从 $F$ 换为 $\widetilde F$，增量增加至多 $(\log|G|)\int(\widetilde F-F)_+\,d\mu$。这些是张量泛函的定理，不能只靠数出 9 个元组就推出。[定义](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L3191-L3219) · [几何规则](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L3251-L3268)
:::

小心把“投影的最小值”误认成“交集的投影”。从原点分别向右、向上各伸一条单位线段，在 $P=(1,1)$ 上两段投影的最大值都是 1，较小者也是 1。但它们仅在原点相交，交集的支撑函数是 0。

## 2　怎样从位置算出轮廓 {#plot}

令 $D=(1,0)$，$L_0=m^{10}$。持有原输出的三角形为
$$
\begin{gathered}
a=L_0(2,-1),\quad b=L_0(-3,1),\\
K_y=\operatorname{conv}\{O,a,b\}.
\end{gathered}
$$
将 $a,b$ 分别关于 $D$ 作点对称，得到 $2D-a,2D-b$。放置三份共享的位置是从 $O$ 通向 $D,2D-a,2D-b$ 的 3 条线段。

<figure class="ill">
<svg viewBox="0 0 526 250" role="img" aria-label="位置平面上，绿色三角形持有输出，三条橙线放置三份共享。顶点 a b 关于 D 作点对称得到另两个端点">
<path d="M43 141H482M252 32V222" class="rule" opacity=".55"/>
<path d="M108 93L444 189M204 93L348 189" class="rule dash"/>
<path d="M252 141L108 93L348 189Z" fill="var(--tint)" stroke="var(--green)" stroke-width="2.8"/>
<path d="M252 141L204 93M252 141L444 189M252 141H276" class="alt"/>
<g fill="var(--orange)"><circle cx="204" cy="93" r="5"/><circle cx="444" cy="189" r="5"/><circle cx="276" cy="141" r="5"/></g>
<g fill="var(--green)"><circle cx="252" cy="141" r="5"/><circle cx="108" cy="93" r="5"/><circle cx="348" cy="189" r="5"/></g>
<g text-anchor="middle"><text x="108" y="77">b</text><text x="348" y="216">a</text><text x="196" y="77" fill="var(--orange)">2D − a</text><text x="450" y="216" fill="var(--orange)">2D − b</text><text x="240" y="176">O</text><text x="290" y="128">D</text><text x="390" y="40">位置平面</text></g>
</svg>
<figcaption>为看清反射关系，这张位置图取 L₀ = 2。虚线的中点都是 D。下图改在方向平面上读数，使用更大的 L₀。</figcaption>
</figure>

取 $P=(s,r)$ 且 $s>0$，设斜率 $t=r/s$。除以 $s$ 后，$a,b$ 的投影分别为 $L_0(2-t),L_0(t-3)$。三角形还包括原点，因此
$$
h=\frac{h_{K_y}(P)}s=L_0\max(0,2-t,t-3).
$$
线段 $[O,V]$ 的支撑函数为 $(V\cdot P)_+$。所以三条线段给出的投影除以 $s$ 分别是 $1$、$(2-L_0(2-t))_+$ 与 $(2-L_0(t-3))_+$。后两项取最小值相当于先取较大投影再从 2 减去。第一条把结果封顶为 1。若原先两个投影都为负，加入 0 不影响封顶结果。于是
$$
\boxed{\quad F(P)/s=\min\{1,(2-h)_+\}.\quad}
$$
若 $s\le0$，第一条线段已给出 0，所以 $F=0$。[原稿的反射与轮廓](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7146-L7173)

<ApertureLab />

### 手算 · 临界点究竟由谁负责

固定 $s=1,L_0=20$。

| $t$ | $h$ | $F$ | 能用的条件 |
| --- | --- | --- | --- |
| $2.5$ | 0 | 1 | 需用共享和进位 |
| $1.9625$ | $0.75$ | 1 | 检验用严格大于，仍需共享 |
| $3.075$ | $1.5$ | $0.5$ | 原有副本已超过门槛 |
| $3.2$ | 4 | 0 | 原有副本已超过门槛 |

关键是 $h\le3/4$ 时一定有 $F=1$。原有副本不够远的方向，三份共享都足够远。

## 3　扇区外到底损失多少

令 $\Omega$ 是 $s>0$ 且 $2\le t\le3$ 的扇区，$\Omega^+$ 把区间扩大到 $[1.9,3.1]$。在 $\Omega$ 上，旧输出的支撑函数为 0，$F=s$。因此这里是最终副本能够贡献额外收益的地方。

单位圆上 $s=\cos\theta$，$t=\tan\theta$，$d\mu=d\theta/2$。故 $s=1/\sqrt{1+t^2}$，$d\theta=dt/(1+t^2)$。换元得到
$$
\Delta=\int_\Omega s\,d\mu
=\frac12\int_2^3\frac{dt}{(1+t^2)^{3/2}}
\approx0.027128 .
$$
令 $I_F=\int F\,d\mu$。要在扇区外仍有 $F>0$，必须 $h<2$，即斜率离 $[2,3]$ 的距离小于 $2/L_0$。两侧合计长度至多 $4/L_0$，且换元后的密度至多 $1/2$。所以
$$
0\le I_F-\Delta\le2/L_0=2m^{-10}.
$$
对充分大的 $m$，过渡带落在 $\Omega^+$ 内。后面即使把损失乘上 $N=\lfloor m^{1+2\xi}\rfloor$，也只有 $O(m^{-9+2\xi})$。[扇区的要求](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7016-L7035)

## 4　从三条线段回到整数等式 {#identity}

在 $\mathbb Q$ 中可以把 $q^j$ 当位权。一般数域选择 $(\beta_j)=(\alpha^j)$，并让每个嵌入都满足 $|\iota(\beta_j)|\asymp_K q^{j/d}$。做法是用单位调整各个嵌入的对数大小，素理想的幂不变。这也给出各余类的一套大小为 $O_K(q^{j/d})$ 的代表元。**不要求 $\beta_j=\beta_1^j$。** [原稿的平衡生成元与代表](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2130-L2166)

每条通道各引入在 $K_y$ 上持有的两块独立标签 $Y_0,Y_1$。它们分别遍历模 $\alpha^m,\alpha^A$ 的代表，$A=\lfloor\sqrt{\log m}\rfloor$。定义
$$
y=Y_0+\beta_mY_1,\qquad
w=y-\sum_{j=m}^{N-1}z_j .
$$
这里 $z_j$ 来自[单数字构造](/erh/digit)。此处 $w$ 是要共享的差，已与上界用于插值的记号分开。给了精确 $y$，先模 $\alpha^m$ 取代表就得到 $Y_0$，再用 $(y-Y_0)/\beta_m$ 还原 $Y_1$。

在 $G=\mathcal O_K/(\alpha^N)$ 上共享 $w$ 的余类。把三份提升成先前选定的代表 $U_1,U_2,U_3$，并在 $D$ 处另放一个整数进位
$$
C=\frac{w-U_1-U_2-U_3}{\beta_N}.
$$
分子属于理想 $(\alpha^N)=(\beta_N)$，故 $C\in\mathcal O_K$。它保证下面在整数环里**精确**成立，
$$
\boxed{\quad y=U_1+U_2+U_3+\beta_N C+\sum_{j=m}^{N-1}z_j.\quad}
$$

只知道模 $\alpha^N$ 的等式时，在另一个素数 $p$ 上方取余可能失效。比如 $17\equiv8\bmod 9$，但模 5 分别等于 2 和 3。保留 $17=8+9\cdot1$ 才能在模 5 时也用原等式。[原稿的输出与进位](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7203-L7222)

## 5　逐项核对可容许性

- **高度。** 记 $c=(\log q)/d$。由代表元大小，$|\iota(y)|\le C_K(e^{cm}+e^{c(m+A)})$，所以对数至多 $cm+cA+O_K(1)$。其中 $cA+O_K(1)=o(\log m)$。固定 $q$ 在此处很重要。
- **方向预算。** 每位的预算至多 $nm^{1+10\xi}$，位数少于 $N$，合计至多 $nm^{2+12\xi}\le nm^{2+50\xi}$。每条通道的低位信号数乘上 $N$ 仍满足准多项式界。
- **测试。** 固定任意容许的处、参数、代数和 $s(P)=1$ 的目标。若 $h_{K_y}(P)>3/4$，已有副本使 $h(y)$ 直接通过 $m$。垂直坐标趋向正负无穷时，两顶点一上一下，也由这一分支负责。
- **测试的另一分支。** 若 $h_{K_y}(P)\le3/4$，则 $P\in\Omega^+$ 且 $F=1$。三条线段的远端以及 $D$ 的投影均至少为 1，所以各 $h(U_i)$ 和 $h(\beta_N C)$ 通过 $m$。各 $h(z_j)$ 也必须在这组方向通过 $m$，这正是下一页所用定理的要求。给整数等式先施加 $h$，再在测试处约化，按加法规则得到 $h(y)$ 通过 $m$。无需假定 $h$ 固定理想 $(\alpha)$。

至此可以看出，三份共享的作用是把**全方向**的重数检验缩小为单数字构造只需处理的扇区。还需证明各个数字贡献的信息在共享以后仍然存在。[原稿的可容许性检验](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7224-L7247) · [下一步的四项条件](/erh/digit)
