<script setup>
import HullLab from '../../.vitepress/theme/HullLab.vue'
</script>

# 平面上的共享指标

拉一根橡皮筋围住图钉。若多加一枚图钉恰好在内部，橡皮筋不会动。若新图钉在外面，橡皮筋就要绕路。ATG 给“再让一个地点看到同一个标签”定价，恰好也有这种现象。

## 固定张量，移动位置

一个放置张量由 $T\in V_1\otimes\cdots\otimes V_k$ 和一列点 $x_i\in\mathbb R^2$ 组成。点标记的是**因子** $V_i$，并非数组元素 $T_{i_1\dots i_k}$。同一地点的因子可以先合并，再一起做局部线性操作。

在有限非空点集 $S$ 上，给定正整数 $r$，共享一个有 $r$ 种取值的标签对应

$$
D_S(r)=\sum_{j=1}^r\bigotimes_{x\in S}e^{(x)}_j.
$$

不同地点各有一份基，所有因子共同使用同一个 $j$。当 $S$ 只有两个点，这就是单位矩阵，也叫一条线（wire）。

::: tip 手稿结论 · 共享代价
用 $\operatorname{conv}S$ 表示覆盖这些点的最小凸集，也叫凸包（convex hull）。凸集的意思是任取属于它的两点，连接它们的整条线段都留在集合里。记 $W(S)=\tfrac12\operatorname{Per}(\operatorname{conv} S)$。在[欧几里得张量几何](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/build/main.tex)及 [ATG 的平面归一化](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex#L213-L251)下，存在满足谱点规则的相容系统。这里要求单位长度的二值线取值 1，任意二值线取值为它的长度，加入或删去一维的单位因子不改变取值。除了局部单调性，还要满足张量积与直和规则，详见[下一节](/core/soft)。所有这些系统对共享标签都给出

$$
H_2(D_S(r))=W(S)\log_2 r.
$$

一点的周长为 0。两点或共线情形把线段来回走一遍，周长为端点距离的 2 倍。下标 2 表示使用比特。独立共享指标做张量积时，代价相加。
:::

“存在相容系统”是深的部分。下面用初等几何证明为什么手稿中出现的方向积分可以换成半周长。

## 用所有方向的投影算周长

把一束平行光照向多边形，观察它在一条直线上的影子。取单位向量 $u_\theta=(\cos\theta,\sin\theta)$，投影坐标就是点积 $x\cdot u_\theta$。最大投影叫作**支撑函数**，影子长度是最大值减去最小值。

$$
\begin{aligned}
h_S(u)&=\max_{x\in S} x\cdot u,\\
b(\theta)&=h_S(u_\theta)+h_S(-u_\theta).
\end{aligned}
$$

第二行用了 $\min x\cdot u=-\max x\cdot(-u)$。内部点的投影处在端点之间，取凸包不影响 $b$。

<figure class="ill">
<svg viewBox="0 0 550 267" role="img" aria-label="凸多边形的上下两条边界链各覆盖一次水平投影，合计为投影长度两倍">
<path d="M53 115 172 34 353 53 481 149 260 195Z" fill="var(--tint)"/>
<path class="main" d="M53 115 172 34 353 53 481 149"/>
<path class="alt" d="M53 115 260 195 481 149"/>
<path class="rule dash" d="M53 11V231M481 11V231M172 34V222M353 53V222M260 195V222"/>
<path class="rule" d="M18 222H527l-8-5m8 5-8 5 M53 217v10m428-10v10"/>
<circle cx="282" cy="130" r="5" fill="var(--green)"/>
<g text-anchor="middle"><text x="261" y="26" fill="var(--green)">上边界链</text><text x="370" y="204" class="hot">下边界链</text><text x="276" y="250">影子长度 b(θ)</text><text x="527" y="207" font-style="italic">u</text><text x="316" y="135" class="small">内点</text></g>
</svg>
<figcaption>沿两条边界链分别从最左走到最右，投影都恰好走过一段影长。竖直的边投影为零，不影响等式。</figcaption>
</figure>

**第 1 步**　设第 $j$ 条边长为 $\ell_j$，与横轴夹角为 $\alpha_j$。这条边投到方向 $u_\theta$ 上，长度为 $\ell_j|\cos(\theta-\alpha_j)|$。由于凸性，沿边界一圈恰把影子走过两次，故

$$
2b(\theta)=\sum_j\ell_j|\cos(\theta-\alpha_j)|.
$$

**第 2 步**　从 0 转到 $\pi$。绝对余弦以 $\pi$ 为周期，任意长为 $\pi$ 的区间上，积分都是 $\int_{-\pi/2}^{\pi/2}\cos t\,dt=2$。两边积分，约去 2 得到 $\int_0^\pi b(\theta)\,d\theta=\sum_j\ell_j$。

**第 3 步**　把相反方向配成对。ERH 稿取 $d\mu=d\theta/2$，因而

$$
\begin{aligned}
\int_0^{2\pi} h_S(u_\theta)\,\frac{d\theta}{2}
&=\frac12\int_0^\pi b(\theta)\,d\theta\\
&=\frac12\sum_j\ell_j=W(S).
\end{aligned}
$$

这个归一化让单位线段的宽度为 1。在半圈上取影长的算术平均则为 $\frac1\pi\int_0^\pi b(\theta)\,d\theta=2W(S)/\pi$。例如单位线段的平均影长是 $2/\pi$，与归一化的 $W=1$ 不同。[原稿中的宽度约定](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2244-L2258)

## 把第四个点拖出围栏

先看等边三角形。让 D 留在内部，移动它时观察共享代价。再把它拖出一条边，注意周长从哪一刻开始变。最后切到“共线”，看读数能否回到 1。打开“观察投影”，把角度从 0° 调到 90°。水平线段投影到竖直方向时影长变成 0，而对所有方向积分得到的半周长不变。

<HullLab />

在单位等边三角形上，$r=2$ 时 $W=3/2$，而 $r=8$ 时 $\log_2 r=3$，所以代价为 $4.5$。若某个线网经局部限制精确生成目标，由单调性，线网代价**至少**为 $W(S)\log_2 r$。这个公式给出共享张量的确切值，面板只显示四舍五入后的近似值。能否用某个线网达到下界是另一个问题。

## 一次绕行多付多少

原本只有 A、B 共享。增加 C 后，半周长增量也就是每比特多出的代价，等于

$$
\begin{aligned}
&\frac{|AB|+|BC|+|CA|}{2}-|AB|\\
&\qquad=\frac{|BC|+|CA|-|AB|}{2}.
\end{aligned}
$$

由三角不等式它非负。若 C 在 AB 线段上，绕路长度为 0。若三边都为 1，多付 $1/2$。这也解释了首页交互图中 C 点对读数的影响。

更一般地，增加一个点 $V$，新的最大投影是 $\max\{h_S(u),V\cdot u\}$，减去旧值便留下正部 $(V\cdot u-h_S(u))_+$。这里 $a_+=\max\{a,0\}$。对方向积分，得到

$$
\begin{aligned}
&W(S\cup\{V\})-W(S)\\
&\qquad=\int(V\cdot u-h_S(u))_+\,d\mu(u).
\end{aligned}
$$

把它记住。[第 3 章的低位补贴](/erh/upper#allowance)正用这笔增量扣除已经计过的共享成本。

::: details 自测 · 边长 1 的正方形四角共享一个四值标签，代价是多少？
周长是 4，半周长是 2，$\log_2 4=2$，故代价为 4。再让正方形的中心也读取同一个标签，代价依旧是 4。让中心和一个角另共享一个独立比特，则需额外加上它们之间的距离 $\sqrt2/2$。
:::
