<script setup>
import { computed, ref } from 'vue'
import { digitRows } from './math.mjs'
const q = ref(5)
const c = ref(2)
const reveal = ref(false)
const rows = computed(()=>digitRows(q.value,c.value,reveal.value))
function choose(v) { q.value=v; c.value=Math.min(v-1,c.value) }
</script>

<template>
  <figure class="lab digit">
    <div class="lab-controls">
      <button v-for="v in [3,5,7]" :key="v" :aria-pressed="v===q" @click="choose(v)">q = {{v}}</button>
      <button :aria-pressed="reveal" @click="reveal=!reveal">{{ reveal?'重新隐藏 b':'再给出 b = 1' }}</button>
    </div>
    <label class="slider">已知 c <input type="range" min="0" :max="q-1" v-model.number="c"/><b>{{c}}</b></label>
    <svg class="sketch" viewBox="0 0 532 170" role="img" aria-label="每条连线是一组可能的掩码和高位数字">
      <g v-for="i in q" :key="i" text-anchor="middle">
        <g v-for="(y,j) in [30,140]" :key="y">
          <circle :cx="90+(i-1)*390/(q-1)" :cy="y" r="19" fill="var(--tint)"/>
          <text :x="90+(i-1)*390/(q-1)" :y="y+6" fill="currentColor">{{i-1}}</text>
          <text v-if="i===1" x="33" :y="y+6" fill="currentColor" font-style="italic">{{j?'v':'b'}}</text>
        </g>
      </g>
      <g v-for="r in rows" :key="r.b" :stroke="reveal?'var(--orange)':'var(--green)'" stroke-width="2.5">
        <line :x1="90+r.b*390/(q-1)" :x2="90+r.v*390/(q-1)" y1="50" y2="120"/>
        <circle v-if="reveal" :cx="90+r.v*390/(q-1)" cy="140" r="19" fill="none"/>
      </g>
    </svg>
    <p class="result">高位 v 还剩 <strong>{{ rows.length }}</strong> 种可能，等概率时读出它可增加 <strong>{{Math.log2(rows.length).toFixed(3)}}</strong> 比特。</p>
    <figcaption>每条线满足 v ≡ b + c (mod q)。这里数的是候选数，实验没有计算论文中的泛函 J。</figcaption>
  </figure>
</template>
