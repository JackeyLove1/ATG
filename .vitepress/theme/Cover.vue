<script setup>
import { withBase } from 'vitepress'
import { chapters, cases } from '../course'
import HullLab from './HullLab.vue'
</script>

<template>
  <main class="cover">
    <section class="opening">
      <div class="intro">
        <div class="eyebrow">Arithmetic Tensor Geometry</div>
        <h1>算术张量几何</h1>
        <p>边长为 1 的等边三角形，三个顶点共享 1 比特，代价为什么是 1.5？从矩阵乘法出发，一步步读懂扩展黎曼猜想的证明思路。</p>
        <div class="actions">
          <a class="go" :href="withBase('/start/intro.html')">开始阅读 <span>→</span></a>
          <a class="try" :href="withBase('/lab.html')">交互实验 <span>↗</span></a>
        </div>
      </div>
      <HullLab cover/>
    </section>
    <div class="course-head" id="contents">
      <h2>课程目录</h2>
      <span>本科入门　/　{{chapters.length}} 章 · {{chapters.reduce((sum,c)=>sum+c.units.length,0)}} 节</span>
    </div>
    <div class="course">
      <div class="toc">
        <a v-for="(c,i) in chapters" :key="c.title" :href="withBase('/'+c.units[0][0]+'.html')">
          <span class="number">0{{i}}</span>
          <div><h3>{{c.title}}</h3><p>{{ c.lead }}</p></div>
          <span class="toc-arrow">↗</span>
        </a>
      </div>
      <aside class="key">
        <h3>阅读标记</h3>
        <p><b>手稿结论</b>附条件与原文定位，说明作者的主张。</p>
        <p><b>逐步推导</b>只用本页列出的前提，跟着算出结果。</p>
        <p><b>启发模型</b>用小例子看清思路，标出类比的边界。</p>
        <a :href="withBase('/erh/guide.html')">ERH 证明精读 <span>→</span></a>
        <a :href="withBase('/review.html')">数学审校与易错点 <span>→</span></a>
        <a :href="withBase('/sources.html')">查符号与原文 <span>→</span></a>
      </aside>
    </div>
    <div class="course-head cases-head">
      <h2>算例详解</h2>
      <span>动手计算　/　4 个实验</span>
    </div>
    <div class="case-grid">
      <a v-for="c in cases" :key="c.link" :href="withBase(c.link+'.html')">
        <span class="number">{{c.text[0]}}</span>
        <div><h3>{{c.question}}</h3><p>{{c.kind}}</p></div>
        <span class="toc-arrow">↗</span>
      </a>
    </div>
    <footer>ATG 讲义 <span>资料核对至 2026.12.21</span></footer>
  </main>
</template>
