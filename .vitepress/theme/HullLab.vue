<script setup>
import { ref, computed } from 'vue'
import { triangle, length, hull, perimeter, unit, projection } from './math.mjs'

const props = defineProps({ cover: Boolean })
const points = ref(props.cover ? triangle() : [...triangle(),[270,190]])
const bits = ref(1)
const showProjection = ref(false)
const angle = ref(0)
const projected = computed(() => projection(points.value,angle.value))
const samples = computed(() => Array.from({length:181},(_,i)=>projection(points.value,i).span))
const integral = computed(() => Math.PI / 360 * samples.value.slice(0,180).reduce((s,w)=>s+w,0))
const peak = computed(() => Math.max(...samples.value,0.01))
const height = w => 110 - 92 * w / peak.value
const trace = computed(() => samples.value.map((w,i)=>(14+2.6*i)+','+height(w)).join(' '))
const drag = ref(-1)
const svg = ref(null)
const ring = computed(() => hull(points.value))
const perimeterValue = computed(() => perimeter(ring.value)/unit)
const width = computed(() => perimeterValue.value/2)
const cost = computed(() => width.value * bits.value)
const shape = computed(() => ring.value.map(p=>p.join(',')).join(' '))
const gridId = props.cover ? 'cover' : 'lab'
const names = 'ABCD'
const presets = {
  '等边三角形': () => [...triangle(),[270,190]],
  '正方形': () => [[140,296],[400,296],[400,36],[140,36]],
  '共线': () => [[140,180],[400,180],[310,180],[215,180]]
}

function reset() {
  points.value = props.cover ? triangle() : presets['等边三角形']()
  bits.value = 1
  angle.value = 0
  showProjection.value = false
}
function move(i,x,y) {
  points.value[i] = [Math.max(32,Math.min(508,x)), Math.max(34,Math.min(300,y))]
}
function down(e,i) {
  if (drag.value !== -1 || e.button !== 0) return
  svg.value.setPointerCapture(e.pointerId)
  drag.value = i
}
function slide(e) {
  if (drag.value < 0 || !svg.value.hasPointerCapture(e.pointerId)) return
  const pt = new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.value.getScreenCTM().inverse())
  move(drag.value,pt.x,pt.y)
}
function key(e,i) {
  const offset = { ArrowDown:[0,1], ArrowUp:[0,-1], ArrowLeft:[-1,0], ArrowRight:[1,0] }[e.key]
  if (!offset) return
  e.preventDefault()
  move(i,points.value[i][0]+offset[0]*5,points.value[i][1]+offset[1]*5)
}
function edgeLabel(i) {
  const [x,y]=points.value[2]
  const [u,v]=points.value[i]
  return {x:(x+u)/2+(i?1:-1)*24,y:(y+v)/2-7}
}
</script>

<template>
  <figure :class="['hull-lab', cover ? 'cover-lab' : 'lab']">
    <div class="readout" v-if="!cover">
      <span>凸包周长 <b>{{ perimeterValue.toFixed(3) }}</b></span>
      <span>半周长 W <b>{{ width.toFixed(3) }}</b></span>
      <span>共享代价 <b class="hot">{{ cost.toFixed(3) }}</b></span>
    </div>
    <svg class="plane" ref="svg" viewBox="0 0 540 342" role="group" aria-label="张量因子的平面位置。拖动带圆环的点或聚焦后用方向键移动。"
      @pointermove="slide" @lostpointercapture="drag=-1" @pointercancel="drag=-1">
      <defs>
        <pattern :id="gridId+'-grid'" width="26" height="26" x="10" y="18" patternUnits="userSpaceOnUse">
          <path d="M26 0H0V26" fill="none" stroke="var(--mesh)" stroke-width="1.2"/>
        </pattern>
        <pattern :id="gridId+'-lines'" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <path d="M0 0V7" stroke="var(--green)" opacity=".26" stroke-width="1.5"/>
        </pattern>
        <clipPath :id="gridId+'-clip'"><rect width="540" height="342"/></clipPath>
      </defs>
      <rect width="540" height="342" :fill="'url(#'+gridId+'-grid)'"/>
      <g v-if="cover" class="drafting" fill="none" stroke="var(--green)">
        <path d="M140 6V326 M400 6V326 M48 278H492 M270 12V310" opacity=".25" stroke-dasharray="4 5"/>
        <path d="M141 302h258m-259 -5v10m260 -10v10m-265 0 10 -10m250 10 10 -10"/>
        <path d="M140 278 A260 260 0 0 1 359 21 M400 278 A260 260 0 0 0 181 21" stroke-dasharray="3 5" opacity=".5"/>
        <path d="M17 29h20m-10 -10v20 m476 0v-20m-10 10h20 M17 313h20m-10 -10v20 m476 0v-20m-10 10h20" opacity=".5"/>
      </g>
      <polygon :points="shape" fill="var(--green)" fill-opacity=".11" />
      <polygon :points="shape" :fill="'url(#'+gridId+'-lines)'" stroke="var(--green)" stroke-linejoin="round" stroke-width="2.6"/>
      <g v-if="showProjection" :clip-path="'url(#'+gridId+'-clip)'" pointer-events="none">
        <line v-for="(side,i) in projected.lines" :key="i" v-bind="side"
          stroke="var(--orange)" stroke-dasharray="7 5" stroke-width="2.3"/>
      </g>
      <g v-if="cover" class="lengths" text-anchor="middle">
        <text x="270" y="324">1.00</text>
        <template v-for="i in [0,1]" :key="i">
          <text v-if="length(points[i],points[2])>95" v-bind="edgeLabel(i)">{{ (length(points[i],points[2])/unit).toFixed(2) }}</text>
        </template>
      </g>
      <g v-for="([x,y],i) in points" :key="i" :transform="'translate('+x+' '+y+')'">
        <text class="point-label" :x="i===0?-19:i===1?19:0" :y="i<2?6:-18" text-anchor="middle">{{ names[i] }}</text>
        <circle v-if="cover && i<2" r="6.7" fill="var(--green)" stroke="var(--paper)" stroke-width="2"/>
        <g v-else class="handle" :class="{active:drag===i,highlight:cover || i===3}" tabindex="0" role="button"
          :aria-label="names[i]+' 点，方向键移动，回车复位'" @keydown="key($event,i)" @keydown.enter="reset" @keydown.space.prevent="reset" @touchstart.prevent @pointerdown.prevent="down($event,i)">
          <circle r="23" fill="transparent"/>
          <circle class="halo" r="14" fill="currentColor" fill-opacity=".13" stroke="currentColor" stroke-width="1"/>
          <circle r="7.4" fill="currentColor" stroke="var(--paper)" stroke-width="2.5"/>
        </g>
      </g>
      <g v-if="!cover" class="lengths">
        <path d="M20 316v8m0-4h65m0-4v8" fill="none" stroke="currentColor"/>
        <text x="94" y="325">0.25</text>
      </g>
    </svg>
    <div v-if="cover" class="cover-meta">
      <span class="drag-hint"><i></i>拖动 C 点</span>
      <span>共享代价 <strong>{{ cost.toFixed(3) }}</strong></span>
      <button class="reset" @click="reset" aria-label="重置三角形">
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 8a7 7 0 1 1 1 6 M3 2v6h6"/></svg>重置
      </button>
    </div>
    <template v-else>
      <div class="lab-controls">
        <button v-for="(make,name) in presets" :key="name" @click="points=make()">{{name}}</button>
        <button :aria-pressed="showProjection" @click="showProjection=!showProjection">{{showProjection?'收起投影':'观察投影'}}</button>
        <button @click="reset">重置</button>
      </div>
      <label class="slider">共享位数 <input type="range" v-model.number="bits" min="1" max="8"/><b>{{bits}} bit</b></label>
      <div v-if="showProjection" class="projection">
        <label class="slider">投影角 θ <input type="range" min="0" max="180" v-model.number="angle"/><b>{{ angle }}°</b></label>
        <svg viewBox="0 0 500 146" role="img" aria-label="投影长度随角度变化的曲线，图上橙点对应当前方向">
          <polygon :points="'14,110 '+trace+' 482,110'" fill="var(--tint)"/>
          <path d="M14 110H482 M14 6V110" stroke="currentColor" fill="none"/>
          <polyline :points="trace" stroke="var(--green)" fill="none" stroke-width="2"/>
          <line :x1="14+angle*2.6" :x2="14+angle*2.6" :y1="height(projected.span)" y2="110" stroke="var(--orange)" stroke-dasharray="4 3"/>
          <circle :cx="14+angle*2.6" :cy="height(projected.span)" r="5.5" fill="var(--orange)"/>
          <g font-size="16" fill="currentColor">
            <text x="9" y="134">0°</text><text x="248" text-anchor="middle" y="134">90°</text>
            <text x="486" text-anchor="end" y="134">180°</text>
          </g>
        </svg>
        <div class="projection-data">
          <span>影长 b(θ) = <b>{{projected.span.toFixed(4)}}</b></span>
          <span>半周长估计 ≈ <b>{{integral.toFixed(4)}}</b></span>
        </div>
        <p>两条橙色虚线间的垂直距离就是影长。下图画出影长随角度的变化，每隔 1° 采一次样，用弧度作积分步长，曲线下面积的一半近似 W。</p>
      </div>
      <figcaption>拖动任一点，或聚焦后用方向键微调。{{ring.length}} 个极点决定凸包。共享一个有 {{2**bits}} 种取值的标签时，精确生成该张量的线网成本下界约为 <strong>{{ cost.toFixed(3) }}</strong> 比特·长度。</figcaption>
    </template>
  </figure>
</template>
