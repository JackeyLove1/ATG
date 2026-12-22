<script setup>
import { ref, computed } from 'vue'
import { primeWindow } from './cases.mjs'
const step = ref(20), residue = ref(3)
const data = computed(()=>primeWindow(step.value,residue.value))
const x = t => 19 + 14*t
</script>

<template>
  <figure class="lab window-case">
    <div class="lab-controls" role="group" aria-label="选择 Frobenius 类">
      <button :aria-pressed="residue===3" @click="residue=3">共轭 · 余 3</button>
      <button :aria-pressed="residue===1" @click="residue=1">恒等 · 余 1</button>
    </div>
    <div class="readout" aria-live="polite">
      <span>加权和<b>{{data.sum.toFixed(5)}}</b></span>
      <span>基准<b>{{data.baseline.toFixed(5)}}</b></span>
      <span>差额<b class="hot">{{(data.sum-data.baseline).toFixed(5)}}</b></span>
    </div>
    <svg viewBox="0 0 544 210" class="sketch" role="img" :aria-label="'入选素数为 '+data.terms.map(t=>t.p).join('、')">
      <rect :x="x(data.lo)" :width="x(data.hi)-x(data.lo)" y="19" height="145" fill="var(--tint)"/>
      <g v-for="c in [data.lo,data.hi]" :key="c">
        <line :x1="x(c)" :x2="x(c)" y1="19" y2="128" stroke="var(--green)" stroke-width="2"/>
        <line :x1="x(c)" :x2="x(c)" y1="163" y2="176" stroke="var(--green)" stroke-width="1.5"/>
        <text :x="x(c)" y="198" fill="var(--green)" text-anchor="middle">{{ c.toFixed(2) }}</text>
      </g>
      <path class="axis" d="M19 127H522"/>
      <g v-for="{p,inside,belongs,weight} in data.dots" :key="p" :transform="'translate('+x(p)+',127)'"
        :style="{color:belongs?(inside?'var(--orange)':'var(--muted)'):'var(--muted)'}">
        <rect v-if="belongs && inside" :y="-weight*340" x="-5" width="10" :height="weight*340" rx="2" fill="currentColor"/>
        <circle v-else r="4" stroke="currentColor" :fill="belongs?'currentColor':'var(--paper)'"/>
        <text y="26" text-anchor="middle" fill="currentColor">{{p}}</text>
      </g>
    </svg>
    <label class="slider">伸缩 s<input v-model.number="step" type="range" min="20" max="40" step="1"/><b>{{(step/20).toFixed(2)}}</b></label>
    <div class="terms"><span v-for="t in data.terms" :key="t.p">p = {{t.p}}　+{{t.weight.toFixed(4)}}</span></div>
    <figcaption>绿带是闭区间 [7/s, 35/s]。橙柱的高度等于入选素数的权重乘同一个比例。灰色实心点属于所选类却在区间外，空心点属于另一类。先求和再舍入。</figcaption>
  </figure>
</template>

<style scoped>
.window-case .readout b { font-size: clamp(15px, 4vw, 20px) }
</style>
