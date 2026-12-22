算术张量几何 · ATG 讲义
=======================

本目录是独立的 VitePress 工程，请在这里运行 npm 命令。

在线阅读
--------
首页 https://jackeylove1.github.io/ATG/
第 3 章证明核对表 https://jackeylove1.github.io/ATG/erh/guide.html#review
源码 https://github.com/JackeyLove1/ATG
下载 https://github.com/JackeyLove1/ATG/releases/latest

GitHub Pages
------------
推送到 main 分支后，GitHub Actions 自动执行测试、构建和部署。
运行 npm run docs:pages 后可用 npm run test:pages 在本机检查 /ATG/ 下的链接和交互。
站点输出位于 .vitepress/dist-pages/，根路径版本和单文件版可独立构建。

单文件版
--------
npm run docs:single
npm run test:single

输出 .vitepress/share/ATG.html，包括讲义、公式、图表、字体和搜索索引。
请使用启用了 JavaScript 的新版浏览器。可以复制地址栏中带 ?page= 和 # 锚点的链接。
另有可选的 CML HTML 预览服务适配器。若拥有该服务的访问权限，可设置
CML_VIEWER_ORIGIN 为服务源地址，或在本地的 deploy/cml.local.json 中填写 origin 字段。
运行 npm run cml:share 会执行测试并上传单个 HTML，随后复查服务返回的文件。
本机的 .vitepress/share/release.json 保存上次发布的地址与 SHA-256。npm run test:cml 可复查该版本。
服务配置和发布记录仅保存在本机。

本地阅读
--------
已装好依赖时，运行 npm run docs:dev 并打开终端显示的本地地址。
只预览发布版本，可依次运行 npm run docs:build 和 npm run docs:preview。
服务器运行时按 Ctrl+C 退出。

在新机器上从锁文件安装
----------------------
npm ci
npm run docs:build

内容与实现
----------
.book/index.md                首页
.book/start/                  第 0 章，矩阵乘法与渐近谱
.book/basics/                 第 1 章，张量与乘积公式
.book/core/                   第 2 章，共享指标、软秩与两误差定理
.book/erh/                    第 3 章，扩展黎曼猜想的双边夹逼
.book/more/                   第 4 章，应用与形式化
.book/cases/                  A 局部损失、B 素数窗口、C 单输出增益、D 椭圆曲线点数
.book/lab.md                  4 个基础实验、4 个算例与 4 个 ERH 证明实验入口
.book/review.md               数学审校报告、勘误、复算对照与原稿定位
.book/sources.md              符号表、固定版本的原文及 Lean 链接
.vitepress/config.mts         数学公式、Mermaid、导航、大纲与本地搜索
.vitepress/course.ts          章节结构与链接
.vitepress/theme/             Vue 组件、交互数学和共享样式
.vitepress/dist/              静态构建输出

第 3 章阅读路径
----------------
从 /erh/guide.html 进入，#review 是按推理顺序排列的核对表。
原有 3 节主线仍在 zeros、upper、lower。首次阅读建议接着看 assembly 的逐项相减。
解析侧精读 windows 说明怎样把零点振荡变成在多种伸缩下有效的共同窗口。
算术上界按 tags、activation、stages、extraction 依次解释局部标记、汇总、三轮求和、插值。
几何下界按 aperture、digit、filter、carries、assembly 依次解释扇区、数字、方向筛选、两种进位与误差。
/review.html#erh 记录审校发现，/lab.html#erh 直接定位 4 个实验。

核对使用 openai/math 在提交 25d68c071b4859f800ddbe07a3d51f37830104d2 中的 ERH 手稿。
原稿在 preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex。
本轮核对的该文件 SHA-256 为 7231eac3da04b6f8792231b635667fc9b011441e90845778a89990e4068f2916。
站内引用固定到这个提交的 LaTeX 行号，阅读外部手稿不影响本地构建。

Markdown 放在 .book 下，避免被父站当作自己的页面。macOS Finder 使用 Command + Shift + . 显示点开头的目录。
复制工程时请同时复制 .book 和 .vitepress。无需复制 node_modules、.vitepress/cache、.vitepress/dist。
文中公式使用 markdown-it-mathjax3，Mermaid 代码块通过 beautiful-mermaid 在构建时渲染为 SVG。
站点字体、图表、公式与交互逻辑均为本地资源。阅读外部手稿链接需要联网。

验收
----
npm test
npm run docs:build
npm run test:site

数学测试使用 Node.js 内置测试工具。tests/math.test.mjs 核对几何宽度、投影、赋值和软最大值。
tests/cases.test.mjs 复算算例，包含模 3 消元、曲线直接枚举、素数区间端点、逐列取整与两种误差的适用范围。
tests/erh.test.mjs 独立复算标记斜率、切线、共同下标插值、支撑函数、角度积分、进位与相减的符号。
逐位分享在 9 对输入中逐一比对全部 729 个合法三元组，另以不交换的矩阵检验幂等恒等式。
整站测试使用 playwright-core 和本机 Chrome，
也可将 CHROME_BIN 指向可用的 Chromium 可执行文件。它从 .vitepress/dist 提供临时本地服务，
对照 Markdown 和实际解析的公式，检查 SSR 输出、SVG 字形、图表、内部链接、搜索、主题切换与交互。
浏览器检查包含 320、375、1024、1440 像素宽度和触屏拖动。第 3 章另测 960 和 1280 像素宽度、表格、图签和 4 个精读实验。测试完成后临时服务自动退出。
本工程不包含 OpenAI 的 Lean 证明库，以上检查不做 Lean 证明重放。

许可
----
本项目原创讲义和代码使用 MIT 许可证，详见 LICENSE。
引文、外部手稿、字体和第三方依赖沿用各自的许可。
