<script setup>
import { ref, computed } from 'vue'
import { soft } from './math.mjs'
const w = ref(1)
const b = ref(1)
const max = computed(()=>Math.max(1,b.value))
const value = computed(()=>soft([1,b.value],w.value))
const top = computed(()=>max.value+w.value*Math.log(2))
const path = computed(()=>Array.from({length:101},(_,i)=>
  (i?'L':'M')+(52+i*4.4)+','+(206-42*soft([1,b.value],i/50))).join(' '))
</script>

<template>
  <figure class="lab">
    <div class="readout">
      <span>最大值 <b>{{max.toFixed(3)}}</b></span>
      <span>软最大值 <b class="hot">{{value.toFixed(3)}}</b></span>
      <span>上界 <b>{{top.toFixed(3)}}</b></span>
    </div>
    <svg class="sketch" viewBox="0 0 548 250" role="img" aria-label="横轴为宽度，纵轴为成本。实线的软最大值处于两条虚线之间。">
      <g v-for="i in 4" :key="i">
        <line x1="52" x2="492" :y1="206-42*i" :y2="206-42*i" stroke="var(--mesh)"/>
        <text x="28" :y="211-42*i" fill="currentColor">{{i}}</text>
      </g>
      <path d="M52 10V206H506" class="axis"/>
      <g text-anchor="middle" fill="currentColor">
        <text v-for="i in [0,1,2]" :key="i" :x="52+i*220" y="231">{{i}}</text>
        <text x="526" y="211">w</text>
      </g>
      <g stroke="var(--green)" stroke-dasharray="6 5" stroke-width="1.8">
        <line x1="52" x2="492" :y1="206-42*max" :y2="206-42*max"/>
        <line x1="52" x2="492" :y1="206-42*max" :y2="206-42*(max+2*Math.log(2))"/>
      </g>
      <path :d="path" stroke="var(--orange)" stroke-width="3" fill="none"/>
      <line :x1="52+220*w" :x2="52+220*w" :y1="206-42*value" y2="206" stroke="var(--orange)" stroke-dasharray="3 3"/>
      <circle :cx="52+220*w" :cy="206-42*value" r="6" fill="var(--orange)"/>
    </svg>
    <label class="slider">温度 w <input type="range" v-model.number="w" min="0" max="2" step=".02"/><b>{{ w.toFixed(2) }}</b></label>
    <label class="slider">第二块 c₂ <input type="range" v-model.number="b" min="0" max="3" step=".05"/><b>{{b.toFixed(2)}}</b></label>
    <figcaption>固定 c₁ = 1。橙线是自然对数版软最大值，两条虚线是最大值和上界。这里单独实验合并公式，移动真实张量的位置还可能改变两块的代价。</figcaption>
  </figure>
</template>
