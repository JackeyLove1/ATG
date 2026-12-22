# 怎样审读 Lean 4 证明

想象一场考试，出题人用自然语言写题，另一人把题目录入机器，答题者提交推导。哪怕每一步推导都正确，录入时若把“任意数域”变成“有理数域”，答对的也只是特例。形式化验证因此有两个要分别检查的问题。

## 内核到底检查什么

在 Lean 里，命题可以看成一种类型。给出该命题的证明，就是构造一个具有这种类型的项。自动化策略可以搜索证明，也可以由 AI 写出策略。最后，**内核按类型规则检查生成的证明项**。在信任内核、基础公理和输入定义的前提下，已核验的每一个依赖都能被后面的推导复用。

用一个简单命题感受这种分工。假设整数 $n,k$ 满足 $n=2k$，要证明 $n^2$ 为偶数。先把目标写成“存在整数 $m$，使 $n^2=2m$”。选择 $m=2k^2$，计算

$$
n^2=(2k)^2=4k^2=2(2k^2)=2m.
$$

**找出** $m$ 需要思考，**检查**它是否属于整数、等式链每一步是否成立，则可以遵守明确规则。这是对构造和核验的数学类比，这里没有展示假想的 Lean 程序。

~~~mermaid
flowchart TD
  A[数学家要回答的问题] --> B[核对定义与量词]
  B --> C[形式化目标]
  D[构造证明策略] --> E[生成证明项]
  E --> F[内核检查依赖]
  C --> G[比较目标与已证陈述]
  F --> G
  G --> H[确认命题及公理范围]
~~~

### “编译没有报错”为什么还不够

Lean 允许声明公理，也允许在开发时暂时承认未完成的结论。使用 `sorry` 的声明可能只产生警告。判断一个最终结论是否闭合，需要沿着它实际依赖的证明检查公理，而非只数行数或看退出码。Lean 提供 `#print axioms` 查看声明所依赖的公理。检查过程还应固定工具链、库版本和目标名称，必要时导出证明，交给额外的检查器重放。

[Lean 官方的公理说明](https://lean-lang.org/doc/reference/latest/Axioms/)和[证明验证指南](https://lean-lang.org/doc/reference/latest/ValidatingProofs/)分别解释公理依赖、目标对比和内核重放。

## 实例，ERH 中的 ζ 究竟指什么

在[公开挑战文件](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/lean/ComparatorChallenges/ExtendedRiemannHypothesis.lean#L91-L113)中，关于 Dedekind 函数的定义特意分了两步。先给出条件 $\operatorname{IsDedekindZeta}(K,Z)$，要求

1. $Z$ 在 $\mathbb C\setminus\{1\}$ 上复可微。
2. 对每个 $\Re s>1$ 的 $s$，$Z(s)$ 等于数域 $K$ 的 Dedekind 级数。

然后才对所有这样的 $Z$ 和所有 $s$ 陈述

$$
0<\Re s<1\ \land\ Z(s)=0\quad\Longrightarrow\quad\Re s=1/2.
$$

最后的定理还量化了**每一个数域**。为什么不直接调用一个名字看上去像 ζ 的库函数？挑战文件的注释指出，该版本库里的函数只代表 Dirichlet 级数，在不收敛的区域会给出约定值。若把那个值当成解析延拓，临界带里的“零点”就失去了预期含义。

### 检查是否只是空真

“每个满足条件的 $Z$ 都有性质 P”在根本没有这种 $Z$ 时也会成立。要和通常的数学命题接轨，还应确认延拓存在，并且与标准延拓一致。

[解答模块的末段](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/FormalConjectures.lean#L220-L264)先将数域实现为复数的子域，取得带临界线结论的延拓，再用解析函数的唯一性把任意候选 $Z$ 与之对应。在 $\Re s>1$ 上二者相等。去掉单点 1 的复平面仍连通，所以延拓在该区域处处相同。临界带中的 $s$ 不等于 1，这正好允许最后一步传递零点结论。函数在 1 处专门填入哪个值不影响结论，因为条件和待检验的零点都避开了 1。

<figure class="ill">
<svg viewBox="0 0 550 198" role="img" aria-label="在实部大于一的区域核对级数，借助解析延拓唯一性把等式传到临界带">
<rect x="292" y="16" width="235" height="144" rx="5" fill="var(--tint)"/>
<path class="rule" d="M16 126H534M292 14V116M292 136V169"/>
<circle cx="292" cy="126" r="6" fill="var(--paper)" stroke="var(--orange)" stroke-width="2.5"/>
<path class="alt dash" d="M110 16V160"/>
<path class="main" d="M412 79Q309 24 125 80l9-9m-9 9 13 3"/>
<text x="314" y="110">级数给出相同的值</text><text x="154" y="36">唯一延拓</text><text x="20" y="108">检查零点</text>
<text x="94" y="184">1/2</text><text x="286" y="184">1</text><text x="437" y="184">Re s &gt; 1</text>
</svg>
<figcaption>被挖掉的点是 s = 1，去掉这一点不妨碍从右边的收敛区域走到左边的临界带。</figcaption>
</figure>

::: details 用一个反例检查“在右半平面相等”是否足够
把 $\Re s>1$ 的级数值原样保留，在其余地方全填 0。这个函数也满足第二条，但会把 $s=1/4$ 错判为零点。它不可能在去掉 1 的复平面上全纯。若全纯，则因在一个开集上恒为零，由唯一性定理处处为零，而 $Z(2)=\sum_{n\ge1}1/n^2>0$（取 $K=\mathbb Q$）。这就是必须同时检查第一条的理由。
:::

## 挑战、解答和配置分开看

| 打开哪份材料 | 重点核对 |
| --- | --- |
| [挑战文件](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/lean/ComparatorChallenges/ExtendedRiemannHypothesis.lean#L91-L113) | 这是待证目标。结尾用 `sorry` 留出待解部分符合这个文件的用途。 |
| [解答文件](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/FormalConjectures.lean#L242-L264) | 找到实际定理 `extended_riemann_hypothesis`，再沿着它调用的结果读下去。 |
| [比较配置](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/lean/ComparatorChallenges/ExtendedRiemannHypothesis.json) | 确认挑战和解答来自不同模块，检查目标列表和公理白名单。 |
| [Comparator 说明](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/lean/ComparatorChallenges/README.md) | 了解怎样构建和比较两个模块，另查实际运行记录。 |

这一版 ERH 比较配置列出的允许公理为 `propext`、`Quot.sound`、`Classical.choice`，分别涉及命题外延性、商类型与经典选择。配置声明允许哪些公理，实际依赖哪些公理要由检查结果确认。同样，在挑战文件里发现一个 `sorry`，不能据此断定解答使用了它。

::: warning 资料范围 · 这套讲义核对了什么
这里核对了公开文本、配置、目标与解答入口，没有在本机重编整套 OpenAI Lean 库，也没有独立重放其全部证明。网站构建测试检查页面、数学排版与交互。形式化覆盖范围按下列发布者说明转述。
:::

### 在本页实际比对了哪些行

[挑战的定义和定理](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/lean/ComparatorChallenges/ExtendedRiemannHypothesis.lean#L98-L112)与[解答中的定义和定理](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/FormalConjectures.lean#L220-L262)都使用同样的延拓条件、开区间、零点前提与等号。解答另用数域同构转移 Dirichlet 级数，再调用临界线结果。这次比较核对的是陈述和最后的推理连接。要验证被调用结果的每个证明项，仍需按相应版本构建并检查依赖。

## 哪些结论有对应的形式化目标

- [ERH 说明](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/lean/docs/384.md)列出任意数域的 Dedekind 零点命题，以及经典 RH 等结果。
- [BSD 说明](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/lean/docs/386.md)区分了 $\mathbb Q$ 上椭圆曲线的秩等式、函数域上的完整公式和更高对称幂的命题。更高对称幂的推广不在该份形式化的覆盖内。
- [丢番图问题说明](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/lean/docs/383.md)列出整数 abc 的不等式和有界次数下的 Vojta 截断高度不等式等目标。
- [超越数说明](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/lean/docs/382.md)列出复 Schanuel 和 $e,\pi$ 代数独立性的目标，也明确说明 Comparator 陈述没有覆盖一般张量界、Hodge 过滤的全局比较等全部中间结果。

**能核验一个终点，不代表原稿每一段都以同一条路线形式化了。** 读新结果时，先看准确目标，再核实依赖，最后比对自然语言。

::: details 自测 · 若把临界带条件误写成 1 小于实部小于 0，会发生什么？
没有复数同时满足这两个条件。于是“所有满足条件的零点都在临界线”无需任何零点理论就为真。内核可以正确检查这样一个命题，只有审查陈述才能发现它偏离了原问题。
:::

读完可以回到[实验页](/lab)，试着解释为什么凸包的一个内点、取模后的一个标签和一个省略的量词会分别改变或保留结论。
