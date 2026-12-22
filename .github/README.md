# 算术张量几何 · ATG

[在线阅读](https://jackeylove1.github.io/ATG/) · [第 3 章证明核对表](https://jackeylove1.github.io/ATG/erh/guide.html#review) · [交互实验](https://jackeylove1.github.io/ATG/lab.html) · [下载离线版与完整工程](https://github.com/JackeyLove1/ATG/releases/latest)

边长为 1 的等边三角形上，3 个顶点共享 1 比特，几何代价为什么是 1.5？从移动一个顶点开始，观察凸包半周长，再沿着同一条线索读到张量乘积公式和扩展黎曼猜想（ERH）的两条界。

[![交互讲义首页，拖动三角形的顶点 C 就能观察共享代价的变化](./cover.png)](https://jackeylove1.github.io/ATG/)

## 从哪里读起

本讲义面向学过微积分、线性代数、初等数论和概率论的本科生。全站有 5 章、4 个独立算例和 12 个交互实验。

| 章节 | 想弄清的问题 |
| --- | --- |
| [0 · 从矩阵乘法到数论](https://jackeylove1.github.io/ATG/start/intro.html) | 一次乘法怎样变成一个简单张量？ |
| [1 · 张量与两把尺子](https://jackeylove1.github.io/ATG/basics/rank.html) | 一个整数的大小与整除性怎样互相制约？ |
| [2 · 共享指标与软秩](https://jackeylove1.github.io/ATG/core/hull.html) | 在平面上移动因子，信息代价如何改变？ |
| [3 · ERH 证明导读](https://jackeylove1.github.io/ATG/erh/guide.html) | 算术上界和几何下界怎样作用在同一个张量族上？ |
| [4 · 更多猜想与形式化](https://jackeylove1.github.io/ATG/more/frontiers.html) | 怎样核对论文主张、形式化命题和验证范围？ |

精读第 3 章时，建议同时打开[算术上界](https://jackeylove1.github.io/ATG/erh/upper.html)、[几何下界](https://jackeylove1.github.io/ATG/erh/lower.html)和[逐项相减](https://jackeylove1.github.io/ATG/erh/assembly.html#subtract)，对照同一组参数和量词。

这是独立编写的中文导读。文中区分手稿结论、逐步推导和启发模型。[数学审校](https://jackeylove1.github.io/ATG/review.html)记录易错点，[原文索引](https://jackeylove1.github.io/ATG/sources.html)给出固定版本的论文与形式化材料。项目测试覆盖算例和网页行为，未在本仓库中重放 Lean 证明。

## 本地运行

建议使用 Node.js 24。克隆仓库后在根目录运行以下命令。

```sh
npm ci
npm run docs:dev
```

| 命令 | 用途 |
| --- | --- |
| `npm test` | 复算算例、上下界中的局部计算和交互实验数据 |
| `npm run docs:build` 和 `npm run docs:preview` | 构建并预览静态网站 |
| `npm run test:site` | 用本机 Chrome 核对公式、导航、搜索和交互 |
| `npm run docs:pages` 和 `npm run test:pages` | 在本机复查 GitHub Pages 的 `/ATG/` 路径 |
| `npm run docs:single` 和 `npm run test:single` | 生成并检查 `.vitepress/share/ATG.html` |

正文在 `.book/`，主题和交互组件在 `.vitepress/theme/`。推送到 `main` 后，GitHub Actions 会测试并发布静态站点。更多细节见 [README.txt](../README.txt)。

## 许可

原创讲义和代码使用 [MIT 许可证](../LICENSE)。外部论文、引用及第三方软件和字体保留各自的许可，详见[第三方声明](../.book/public/third-party.txt)。
