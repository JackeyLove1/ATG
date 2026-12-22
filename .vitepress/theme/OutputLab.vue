<script setup>
import { computed, ref } from 'vue'
import { copyCosts } from './cases.mjs'
const choices = [
  { label: '0 到 8', y: [0,1,2,3,4,5,6,7,8] },
  { label: '0, 3, 6', y: [0,3,6] },
  { label: '0, 3', y: [0,3] },
  { label: '0, 0, 1, 1', y: [0,0,1,1] }
]
const idx = ref(0)
const n = ref(1)
const values = computed(() => choices[idx.value].y)
const data = computed(() => copyCosts(values.value,n.value))
// Permuting rows does not change rank. Group equal residues to keep wires disjoint.
const rows = computed(()=>values.value.map((v,i)=>({v, i, r:data.value.low[i]}))
  .sort((a,b)=>a.r-b.r || a.v-b.v))
const x = i => 227+(i-(rows.value.length-1)/2)*44
function centers(name) {
  const groups=new Map()
  rows.value.forEach((row,i)=>{
    const key=row[name]
    if (!groups.has(key)) groups.set(key,[])
    groups.get(key).push(x(i))
  })
  return new Map([...groups].map(([k,coordinates])=>[k,(coordinates[0]+coordinates.at(-1))/2]))
}
const all = computed(()=>centers('v'))
const cols = computed(()=>centers('r'))
</script>

<template>
  <figure class="lab copy-case">
    <div class="lab-controls" role="group" aria-label="输出取值列表">
      <button v-for="({label},i) in choices" :key="i" :aria-pressed="i===idx" @click="idx=i">{{label}}</button>
    </div>
    <svg class="sketch" viewBox="0 0 454 266" role="img"
      :aria-label="values.length+' 行输入，低位有 '+data.r+' 个不同标签，精确值有 '+data.s+' 个不同标签。'">
      <g fill="currentColor" text-anchor="middle">
        <text x="227" y="20">精确读数 y · {{data.s}} 个不同值</text>
        <text x="227" y="257">低位 y mod 3 · {{data.r}} 个不同值</text>
      </g>
      <g v-for="(row,i) in rows" :key="row.i">
        <path :d="'M'+x(i)+' 111 L'+all.get(row.v)+' 55'" stroke="var(--green)" stroke-width="1.8" fill="none"/>
        <path :d="'M'+x(i)+' 121 Q'+x(i)+' 168 '+cols.get(row.r)+' 215'" stroke="var(--orange)" stroke-width="1.5" fill="none"/>
        <circle :cx="x(i)" cy="116" r="15" fill="var(--panel)" stroke="var(--muted)"/>
        <text :x="x(i)" y="122" text-anchor="middle" fill="currentColor">{{row.i+1}}</text>
      </g>
      <g v-for="(labels,b) in [all,cols]" :key="b" :style="{color:b?'var(--orange)':'var(--green)'}">
        <g v-for="[v,cx] in labels" :key="v" :transform="'translate('+cx+','+(b?215:55)+')'">
          <rect x="-17" y="-16" rx="6" width="34" height="32" fill="var(--paper)" stroke="currentColor" stroke-width="2"/>
          <text y="6" text-anchor="middle" fill="currentColor" font-family="Plex">{{v}}</text>
        </g>
      </g>
    </svg>
    <div class="lab-controls" role="group" aria-label="相同输出的通道数">
      <span>通道数</span>
      <button v-for="k in [1,2,3]" :key="k" :aria-pressed="k===n" @click="n=k">{{k}} 条</button>
    </div>
    <div class="readout" aria-live="polite">
      <span>最后的增量<b>{{ data.last.toFixed(5) }}</b></span>
      <span>未用补贴<b>{{ data.unused.toFixed(5) }}</b></span>
      <span>每通道 e(T)<b class="hot">{{data.excess.toFixed(5)}}</b></span>
    </div>
    <figcaption>圆点标出原始行号 a，按余数分组排列。沿绿线读精确值，沿橙线读模 3 的余数。多个通道在同一点重复读同一函数，合并后的精确标签数量不变。图中连线仅表示对应关系。</figcaption>
  </figure>
</template>

<style scoped>
.copy-case .sketch { max-width: 480px }
.copy-case svg text { paint-order: stroke; stroke:var(--paper); stroke-width: 4; stroke-linejoin: round }
.copy-case .readout b { font-size: clamp(16px, 4vw, 20px) }
</style>
