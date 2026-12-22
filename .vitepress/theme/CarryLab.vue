<script setup>
import { computed, ref } from 'vue'
import { splitDigits } from './erh.mjs'
const digits = ref([2, 1])
const data = computed(() => splitDigits(...digits.value))
const list = v => v.join(' + ')
const total = v => v.reduce((a,b) => a + b, 0)
const mod = v => (v%3+3)%3
const signed = v => v<0?'(' + v + ')':v
</script>

<template>
  <figure class="lab carry">
    <div class="readout" aria-live="polite">
      <span>C₁ 模 3<b>{{mod(data.rows[0].carry)}}</b></span>
      <span>C₂ 模 3<b>{{mod(data.rows[1].carry)}}</b></span>
      <span>整数进位 C<b class="hot">{{data.finalCarry}}</b></span>
    </div>
    <div class="lab-controls" v-for="(_,j) in digits" :key="j" role="group" :aria-label="'第 '+(j+1)+' 位'">
      <span>{{j===0?'数字 o₁':'数字 o₂'}}</span>
      <button v-for="v in [0,1,2]" :key="v" :aria-pressed="digits[j]===v" @click="digits[j]=v">{{v}}</button>
    </div>
    <div class="digits-grid">
      <span>位权</span><span>第 1 份</span><span>第 2 份</span><span>第 3 份</span><span>和模 3</span>
      <b>1</b><b>2</b><b>2</b><b>1</b><b>2</b>
      <template v-for="row in data.rows" :key="row.power">
        <b>{{ row.power }}</b>
        <b v-for="(u,i) in row.digits" :key="i" :class="{auto:i===2}">{{u}}</b>
        <b>{{row.residue}}</b>
      </template>
      <span>整份</span><b v-for="(u,i) in data.shares" :key="i">{{u}}</b><span>—</span>
    </div>
    <p class="step">C₁ 取余前为 (5 − 5) ÷ 3 = 0。</p>
    <p class="step">C₂ 取余前为 (5 − 3 × {{digits[0]}} − {{total(data.rows[1].before)}}) ÷ 9 = {{data.rows[1].carry}}。</p>
    <p class="step">w′ 取整数值 5 − 3 × {{digits[0]}} − 9 × {{digits[1]}} = {{data.w}}。</p>
    <div class="identity" aria-live="polite">{{data.w}} = {{list(data.shares)}} + 27 × {{signed(data.finalCarry)}}</div>
    <div class="lab-controls">
      <button @click="digits=[2,1]">还原</button>
      <button @click="digits[1]=(digits[1]+1)%3">只改最后一位</button>
    </div>
    <figcaption>按列从上到下，用每行的位权乘对应数字，再相加得到整份。橙格自动补足当前同余式。只改最后一位，观察 C₂ 和整数进位 C 各自是否改变。</figcaption>
  </figure>
</template>

<style scoped>
.carry .lab-controls{margin:10px 0}
.carry .lab-controls button{min-width:36px}
.digits-grid{display:grid;grid-template-columns:repeat(5,1fr);align-items:stretch;text-align:center;margin:18px 0;line-height:1.6}
.digits-grid>*{border-bottom:1px solid var(--mesh);padding:6px 0}
.digits-grid span{font-size:13px;color:var(--muted)}
.digits-grid b{font:16px/1.5 Plex,monospace}
.digits-grid .auto{color:var(--orange);background:var(--panel)}
.digits-grid>*:nth-child(5n){color:var(--green)}
.digits-grid>*:nth-last-child(-n+5){background:var(--tint);border:0}
.carry p.step {margin:5px 0;font-size:14px;line-height:1.7}
.identity{font:14px/1.65 Plex,monospace;color:var(--green);padding:8px 0;overflow-wrap:anywhere}
@media (max-width:480px){.digits-grid span{font-size:12px}.identity{font-size:13px}}
</style>
