<script setup>
import { computed, ref } from 'vue'
import { sectorProfile } from './erh.mjs'
const L = ref(20)
const tick = ref(20000)
const t = computed(() => tick.value/8000)
const state = computed(() => sectorProfile(t.value,L.value))
const x = t => 52 + (t-1.8)*320
const y = v => 212 - 80 * v
const knots = computed(() => [1.8,2-2/L.value,2-1/L.value,2,3,3+1/L.value,3+2/L.value,3.2])
const profile = computed(() => knots.value.map(t => [x(t),y(sectorProfile(t,L.value).F)].join(',')).join(' '))
const height = computed(() => [2-2.35/L.value,2,3,3+2.35/L.value].map(t => [x(t),y(sectorProfile(t,L.value).h)].join(',')).join(' '))
const format = v => String(+v.toFixed(6))
</script>

<template>
  <figure class="lab aperture">
    <div class="readout" aria-live="polite">
      <span>斜率 t<b>{{format(t)}}</b></span>
      <span>旧投影 h / s<b class="hot">{{format(state.h)}}</b></span>
      <span>共同轮廓 F / s<b>{{format(state.F)}}</b></span>
    </div>
    <svg class="sketch" viewBox="0 0 542 274" role="img" aria-label="指定扇区内橙色旧投影为零，绿色共享轮廓为一。在虚线门槛以下，三份共享始终可用。">
      <rect :x="x(2)" y="17" :width="x(3)-x(2)" height="195" fill="var(--tint)"/>
      <path class="axis" d="M52 17V212H514"/>
      <path d="M52 152H506" stroke="currentColor" stroke-width="1" stroke-dasharray="4 5"/>
      <polyline :points="height" stroke="var(--orange)" stroke-width="3" fill="none"/>
      <polyline :points="profile" stroke="var(--green)" stroke-width="3" fill="none"/>
      <line :x1="x(t)" :x2="x(t)" y1="17" y2="212" stroke="currentColor" stroke-dasharray="4 4" stroke-width="1.6"/>
      <circle :cx="x(t)" :cy="y(state.F)" r="5.5" fill="var(--green)" stroke="var(--paper)" stroke-width="1.5"/>
      <circle v-if="state.h<=2.35" :cx="x(t)" :cy="y(state.h)" r="5.5" fill="var(--orange)" stroke="var(--paper)" stroke-width="1.5"/>
      <path v-else :d="'M'+x(t)+' 39v-16m-6 6l6 -6l6 6'" stroke="var(--orange)" fill="none" stroke-width="2.8"/>
      <g text-anchor="middle" fill="currentColor">
        <text x="32" y="219">0</text><text x="23" y="161">¾</text><text x="32" y="130">1</text><text x="32" y="59">2</text>
        <text v-for="u in [1.8,2,2.5,3,3.2]" :key="u" :x="x(u)" y="239">{{u}}</text>
        <text x="276" y="60">Ω　斜率从 2 到 3</text>
        <text x="276" y="102" fill="var(--green)">三份共享都能到达</text>
        <text x="276" y="190" fill="var(--orange)">原输出投影为 0</text>
        <text x="276" y="268">方向斜率 t</text>
      </g>
    </svg>
    <label class="slider position">方向 t<input type="range" min="14400" max="25600" step="1" v-model.number="tick" :aria-valuetext="format(t)"/><b>{{format(t)}}</b></label>
    <div class="lab-controls">
      <button v-for="v in [20,40,80]" :key="v" :aria-pressed="L===v" @click="L=v">L₀ = {{v}}</button>
    </div>
    <div class="lab-controls">
      <button @click="tick=20000">扇区内</button>
      <button @click="tick=16000-6000/L">恰好 ¾</button>
      <button @click="tick=24000+12000/L">外侧斜坡</button>
      <button @click="tick=25600">远离扇区</button>
    </div>
    <p class="result" aria-live="polite">
      <strong>{{ state.held ? '原有副本足够' : '用三份共享和进位' }}</strong>
      {{ state.held ? '旧投影严格超过 ¾，可以直接通过。' : '旧投影没有严格超过 ¾。此时 F / s = 1，三个端点都够远。' }}
    </p>
    <figcaption>固定 s = 1。橙线超出绘图区时用箭头表示。试增大 L₀，观察扇区外绿线的两段斜坡如何收窄。这里用小数值放大了过渡区域。</figcaption>
  </figure>
</template>

<style scoped>
.position {grid-template-columns:60px 1fr 82px}
.position b {font-size:14px}
@media (max-width:480px){.aperture .readout b{font-size:14px}.position{grid-template-columns:46px 1fr 72px;gap:5px}}
</style>
