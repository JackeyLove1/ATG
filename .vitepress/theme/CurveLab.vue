<script setup>
import { computed, ref } from 'vue'
import { ellipticPoints } from './cases.mjs'
const p = ref(5)
const x = ref(2)
const data = computed(()=>ellipticPoints(p.value))
const selected = computed(()=>data.value.columns[x.value])
const step = computed(()=>312/(p.value-1))
function choose(v) {
  p.value=v
  x.value=Math.min(x.value,v-1)
}
</script>

<template>
  <figure class="lab curve-case">
    <div class="lab-controls" role="group" aria-label="选择素数">
      <button v-for="k in [3,5,7,11,13]" :key="k" :aria-pressed="p===k" @click="choose(k)">p = {{k}}</button>
    </div>
    <div class="readout" aria-live="polite">
      <span>仿射点<b>{{data.affine}}</b></span>
      <span>加无穷远点<b>{{data.total}}</b></span>
      <span>系数 aₚ<b class="hot">{{data.trace}}</b></span>
    </div>
    <svg class="sketch" viewBox="0 0 420 404" role="img"
      :aria-label="'模 '+p+' 的仿射解数为 '+data.affine+'。每列解数依次为 '+data.columns.map(c=>c.ys.length).join('、')">
      <rect :x="54+step*x-11" y="19" width="22" height="342" fill="var(--tint)" rx="6"/>
      <g v-for="({x:i}) in data.columns" :key="i" stroke="var(--mesh)">
        <line :x1="54+i*step" :x2="54+i*step" y1="24" y2="356"/>
        <line :y1="346-i*step" :y2="346-i*step" x1="44" x2="376"/>
      </g>
      <g fill="currentColor" text-anchor="middle">
        <text x="398" y="386">x</text><text x="18" y="17">y</text>
        <g v-for="col in data.columns" :key="col.x" :transform="'translate('+(54+step*col.x)+',0)'">
          <text y="386" :fill="col.x===x?'var(--orange)':'currentColor'">{{col.x}}</text>
          <circle v-for="y in col.ys" :key="y" :cy="346-step*y" :r="col.x===x?8:6" :fill="col.x===x?'var(--orange)':'var(--green)'"/>
        </g>
        <text v-for="{x:j} in data.columns" :key="j" x="18" :y="352-j*step">{{j}}</text>
      </g>
    </svg>
    <label class="slider">检查列 x<input type="range" min="0" :max="p-1" v-model.number="x"/><b>{{x}}</b></label>
    <p class="result" aria-live="polite">x³ − x ≡ {{selected.rhs}} (mod {{p}})，<strong>{{selected.ys.length ? 'y ∈ { '+selected.ys.join(', ')+' }' : '这一列无解'}}</strong></p>
    <figcaption>圆点表示仿射解，橙色突出当前列。无穷远点不在方格中，已计入总数。中心处欧拉因子的倒数为 {{data.total}}/{{p}}。</figcaption>
  </figure>
</template>

<style scoped>
.sketch { max-width: 410px }
</style>
