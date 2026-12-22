<script setup>
import { computed, ref } from 'vue'
import { productSample } from './erh.mjs'
const first = ref(1), second = ref(4)
const data = computed(() => productSample(first.value, second.value))
</script>

<template>
  <figure class="lab interpolation">
    <div class="readout" aria-live="polite">
      <span>常数项<b>{{ first * second }}</b></span>
      <span>一次项系数<b>{{ 3 * first + 2 * second }}</b></span>
      <span>二次项系数<b class="hot">{{ data.top }}</b></span>
    </div>
    <svg class="sketch" viewBox="0 -6 456 214" role="img" aria-label="上排三个多项式取样值相邻作差得到中排，再作差得到底排的二次项系数的两倍">
      <g fill="none" stroke="var(--muted)" stroke-width="1.5">
        <path d="M58 57l85 49 85-49 85 49 85-49M143 115l85 58 85-58"/>
      </g>
      <g fill="var(--ink)" text-anchor="middle" font-size="17">
        <g v-for="(v,i) of data.samples" :key="i" :transform="'translate('+(58+170*i)+',0)'">
          <text y="17">c = {{i+1}}</text>
          <rect x="-49" y="29" width="98" height="40" rx="7" fill="var(--tint)"/>
          <text y="55">{{ v }}</text>
        </g>
        <g v-for="(v,i) of data.differences" :key="'d'+i" :transform="'translate('+(143+170*i)+',0)'">
          <rect x="-43" y="91" width="86" height="38" rx="7" fill="var(--tint)"/>
          <text y="116">{{ v }}</text>
        </g>
        <rect x="181" y="157" width="94" height="39" stroke="var(--orange)" fill="var(--paper)" rx="7" stroke-width="1.8"/>
        <text x="228" y="183" fill="var(--orange)">{{ data.top * 2 }}</text>
        <text x="347" y="183">÷ 2 = {{ data.top }}</text>
      </g>
    </svg>
    <label class="slider">平移量 z₁<input type="range" min="-6" max="9" v-model.number="first"/><b>{{first}}</b></label>
    <label class="slider">平移量 z₂<input type="range" min="-6" max="9" v-model.number="second"/><b>{{second}}</b></label>
    <div class="lab-controls">
      <button @click="first=1;second=4">还原</button>
      <button @click="first=-2;second=-6">让两个取样值为零</button>
    </div>
    <figcaption>固定 w₁ = 2、w₂ = 3。上排在同一个 c 处相乘。沿线从上到下，每次用右数减左数，最下排再除以 2。试把前两个取样值同时调为 0。</figcaption>
  </figure>
</template>
