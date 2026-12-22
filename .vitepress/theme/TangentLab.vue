<script setup>
import { computed, ref } from 'vue'
import { tangentAt } from './erh.mjs'
const rate = ref(1)
const fraction = ref(0.7)
const hit = ref(false)
const x = computed(() => hit.value ? Math.exp(-rate.value) : fraction.value)
const stats = computed(() => tangentAt(rate.value, x.value))
const px = x => 45 + 401 * x
const py = y => 244 - 194 * y
const graph = Array.from({ length: 201 }, (_, i) => [px(i/200), py(tangentAt(0, i/200).curve)].join(',')).join(' ')
const limit = computed(() => Math.min(1, (1.155 - stats.value.contact) / (rate.value || 1e-6)))
const show = v => v.toFixed(4)
</script>

<template>
  <figure class="lab tangent">
    <div class="readout" aria-live="polite">
      <span>切点横坐标<b>{{ show(stats.contact) }}</b></span>
      <span>曲线高度<b>{{ show(stats.curve) }}</b></span>
      <span>切线高出<b class="hot">{{ show(stats.gap) }}</b></span>
    </div>
    <svg class="sketch" viewBox="0 0 492 284" role="img" aria-label="绿色是凹曲线，橙色是它的切线，虚线标出所选使用比例。超出上边界的切线部分省去">
      <path class="axis" d="M45 15V244H459"/>
      <path class="axis" stroke-dasharray="3 5" opacity=".4" d="M45 50H446V244"/>
      <g fill="currentColor" text-anchor="middle"><text x="23" y="56">1</text><text x="36" y="266">0</text><text x="446" y="266">1</text><text x="245" y="277">使用比例 x</text></g>
      <polyline :points="graph" fill="none" stroke="var(--green)" stroke-width="3.2"/>
      <line x1="45" :x2="px(limit)" :y1="py(stats.contact)" :y2="py(tangentAt(rate,limit).line)" stroke="var(--orange)" stroke-width="2.5"/>
      <circle :cx="px(stats.contact)" :cy="py(tangentAt(rate,stats.contact).curve)" r="5.5" fill="var(--orange)"/>
      <line :x1="px(x)" :x2="px(x)" y1="244" :y2="py(Math.min(1.155,stats.line))" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/>
      <circle :cx="px(x)" :cy="py(stats.curve)" r="5.5" fill="var(--green)" stroke="var(--paper)" stroke-width="1.5"/>
      <circle v-if="x<=limit" :cx="px(x)" :cy="py(stats.line)" r="4.2" fill="var(--orange)"/>
      <path v-else :d="'M'+px(x)+' 31l0 -11m-5 6l5 -6l5 6'" stroke="var(--orange)" fill="none" stroke-width="2"/>
    </svg>
    <label class="slider">斜率 R<input type="range" min="0" max="4" step="0.05" v-model.number="rate"/><b>{{ rate.toFixed(2) }}</b></label>
    <label class="slider">比例 x<input type="range" min="0" max="1" step="0.001" :value="x" @input="fraction=+$event.target.value;hit=false"/><b>{{ x.toFixed(3) }}</b></label>
    <div class="lab-controls">
      <button :aria-pressed="hit" @click="hit=true">跟随切点</button>
      <button @click="hit=false;fraction=.7;rate=1">还原</button>
    </div>
    <figcaption>绿线是二项式代价的上界，橙线是可调的切线。选择“跟随切点”，再调大斜率，观察恰好取等号的位置。箭头表示切线已高出绘图区。</figcaption>
  </figure>
</template>
