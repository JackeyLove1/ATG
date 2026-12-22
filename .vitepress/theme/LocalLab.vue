<script setup>
import { ref, computed } from 'vue'
import { localMatrix } from './cases.mjs'

const d = ref(5)
const p = ref(5)
const stats = computed(() => localMatrix(d.value, p.value))
const readings = computed(() => [
  { label:'几何 H', value: stats.value.H },
  { label:'局部 Bₚ', value: stats.value.B },
  { label:'约化 J', value: stats.value.J }
])
const bar = v => 268 * v / Math.log(2)
</script>

<template>
  <figure class="lab local-case">
    <div class="lab-controls" role="group" aria-label="矩阵行列式">
      <strong>行列式 d</strong>
      <button v-for="k in [1,5,25,6,12]" :key="k" :aria-pressed="k===d" @click="d=k">{{k}}</button>
    </div>
    <div class="lab-controls" role="group" aria-label="局部素数">
      <strong>素数 p</strong>
      <button v-for="k in [2,3,5,7]" :key="k" :aria-pressed="k===p" @click="p=k">{{k}}</button>
    </div>
    <div class="readout" aria-live="polite">
      <span>右下角 1 + d<b>{{d+1}}</b></span>
      <span>赋值 vₚ(d)<b>{{stats.a}}</b></span>
      <span>本处损失<b class="hot">{{stats.gap.toFixed(4)}}</b></span>
    </div>
    <svg class="sketch" viewBox="0 0 480 196" role="img"
      :aria-label="'几何值、局部值、约化值各为 '+readings.map(r=>r.value.toFixed(4)).join('、')">
      <g v-for="(item,i) in readings" :key="item.label" :transform="'translate(0,'+(20+i*52)+')'">
        <text x="6" y="16" fill="currentColor">{{item.label}}</text>
        <rect x="102" y="0" width="268" height="21" fill="var(--mesh)" rx="3"/>
        <rect x="102" y="0" :width="bar(item.value)" height="21" fill="var(--green)" rx="3"/>
        <rect v-if="i===1" :x="102+bar(item.value)" y="0" :width="bar(stats.gap)" height="21" fill="var(--orange)" rx="3"/>
        <text x="471" y="17" text-anchor="end" fill="currentColor" font-family="Plex">{{item.value.toFixed(4)}}</text>
      </g>
      <path class="axis" d="M102 160H370 M102 155V165 M370 155V165"/>
      <g text-anchor="middle" fill="currentColor"><text x="102" y="186">0</text><text x="370" y="186">log 2</text></g>
    </svg>
    <p class="result">各处损失之和 <strong>{{stats.total.toFixed(4)}}</strong> ≤ 整体上界 {{stats.bound.toFixed(4)}}</p>
    <figcaption>绿色表示每把尺子的读数。中排橙段是 H − Bₚ，底排灰段是 H − J。下方求和取遍所有素数，切换 p 只改变当前观察的位置。</figcaption>
  </figure>
</template>

<style scoped>
.lab-controls strong { min-width: 4.8em; font-size: 14px }
.lab-controls button { min-width: 32px }
.local-case .lab-controls + .lab-controls { margin: -6px 0 26px }
.local-case .sketch { margin-top: 12px }
</style>
