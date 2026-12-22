<script setup>
import { computed, ref } from 'vue'
import { valuationRows } from './math.mjs'
const n = ref(72)
const rows = computed(()=>valuationRows(n.value))
const width = w => 424*w/Math.log(n.value)
const colors = ['var(--green)','var(--orange)','var(--indigo)','var(--gold)']
const format = x => x.toFixed(4)
</script>

<template>
  <figure class="lab prime">
    <label class="slider">正整数 n <input type="range" v-model.number="n" min="1" max="999"/><b>{{ n }}</b></label>
    <div class="lab-controls">
      <button v-for="v in [1,64,72,97,210]" :key="v" @click="n=v">n = {{v}}</button>
    </div>
    <svg class="sketch" viewBox="0 0 552 146" role="img" aria-label="同宽的两根条形，上方是自然对数，下方是素数的贡献分段">
      <g fill="currentColor" font-size="16"><text x="4" y="39">整体</text><text x="4" y="102">局部</text></g>
      <g fill="var(--mesh)"><rect x="76" y="16" width="424" height="34"/><rect x="76" y="79" width="424" height="34"/></g>
      <rect v-if="n>1" x="76" y="16" width="424" height="34" fill="var(--ink)"/>
      <text text-anchor="middle" x="288" y="39" :fill="n===1?'currentColor':'var(--paper)'">ln {{n}} = {{format(Math.log(n))}}</text>
      <g v-for="({p,weight},i) in rows" :key="p" :transform="'translate('+(76+rows.slice(0,i).reduce((s,r)=>s+width(r.weight),0))+',0)'">
        <rect y="79" :width="width(weight)" height="34" :fill="colors[i]"/>
        <text y="102" :x="width(weight)/2" text-anchor="middle" fill="var(--paper)">{{p}}</text>
      </g>
      <text v-if="n===1" text-anchor="middle" x="288" y="102" fill="currentColor">0</text>
      <path d="M76 54v21 M500 54v21" stroke="currentColor" opacity=".6" stroke-dasharray="3 3"/>
    </svg>
    <div class="terms">
      <span v-for="({p,exponent,weight},i) in rows" :key="p" :style="{borderColor:colors[i]}">{{exponent}} × ln {{p}} ≈ {{format(weight)}}</span>
      <span v-if="n===1">1 没有素因子，空和等于 0。</span>
    </div>
    <figcaption>下方颜色块标出素数 p，宽度按 vₚ(n) ln p 分配。为便于比较，非零总量都拉伸到满宽，数值显示到小数点后 4 位。</figcaption>
  </figure>
</template>
