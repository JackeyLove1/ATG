export const unit = 260
export const triangle = () => [[140, 278], [400, 278], [270, 278 - unit * Math.sqrt(3) / 2]]
export const length = (a,b) => Math.hypot(a[0]-b[0], a[1]-b[1])
const cross = (a,b,c) => (b[0]-a[0])*(c[1]-a[1]) - (b[1]-a[1])*(c[0]-a[0])

// Andrew's monotone chain. Interior points on an edge do not affect length.
export function hull(points) {
  const sorted = [...points].sort(([x,y],[u,v]) => x-u || y-v)
    .filter((p,i,a) => !i || length(p,a[i-1]) > 0)
  if (sorted.length < 3) return sorted
  function chain(src) {
    const edge = []
    for (const p of src) {
      while (edge.length > 1 && cross(edge.at(-2),edge.at(-1),p) <= 0) edge.pop()
      edge.push(p)
    }
    return edge.slice(0,-1)
  }
  return chain(sorted).concat(chain(sorted.reverse()))
}

// Closing a two-point polygon counts its only edge twice.
export function perimeter(boundary) {
  return boundary.reduce((sum,p,i) => sum+length(p,boundary[(i+1)%boundary.length]),0)
}

// World-space y increases upwards, whereas the SVG y coordinate increases downwards.
export function projection(points, degrees) {
  const a = degrees * Math.PI / 180
  const ux = Math.cos(a), uy = -Math.sin(a)
  const dots = points.map(([x,y])=>x*ux+y*uy)
  const low = Math.min(...dots), high = Math.max(...dots)
  const lines = [low,high].map(d => {
    const [x,y] = points[dots.indexOf(d)]
    return {x1:x+700*uy, y1:y-700*ux, x2:x-700*uy, y2:y+700*ux}
  })
  return {span:(high-low)/unit, lines}
}

export function soft(costs, w) {
  const max = Math.max(...costs)
  if (w === 0 || !Number.isFinite(max)) return max
  return max + w*Math.log(costs.reduce((sum,c) => sum+Math.exp((c-max)/w),0))
}

export function valuationRows(n) {
  if (!Number.isSafeInteger(n) || n < 1) throw RangeError('需要正整数')
  const rows = []
  let rest = n
  for (let p=2;p*p<=rest;p++) {
    if (rest%p) continue
    let exponent = 0
    while (rest%p===0) { rest/=p; exponent++ }
    rows.push({p,exponent,weight:exponent*Math.log(p)})
  }
  if (rest>1) rows.push({p:rest,exponent:1,weight:Math.log(rest)})
  return rows
}

export function digitRows(q, c, reveal) {
  const rows = Array.from({length:q},(_,v)=>({v,b:(v-c+q)%q}))
  return reveal ? rows.filter(r=>r.b===1) : rows
}
