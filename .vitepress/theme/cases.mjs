import { valuationRows } from './math.mjs'

function requirePrime(p) {
  const rows = valuationRows(p)
  if (rows.length !== 1 || rows[0].exponent !== 1) {
    throw RangeError('p 必须是素数')
  }
}

// The two legs are one unit apart. Natural logarithms and λ = 1.
export function localMatrix(d, p) {
  requirePrime(p)
  const rows = valuationRows(d)
  const a = rows.find(t => t.p === p)?.exponent ?? 0
  const H = Math.log(2)
  const J = a === 0 ? H : 0
  const B = Math.log1p(p ** -a)
  const terms = rows.map(({p, exponent}) => ({
    p, gap: H - Math.log1p(p ** -exponent)
  }))
  const total = terms.reduce((s,t) => s + t.gap, 0)
  return { a, H, J, B, gap: H-B, terms, total, bound: Math.log(Math.hypot(Math.sqrt(3), d+1)) }
}

// Q, q = α = 3. One low signal and n identical exact copies at D/100.
// Labels (even when equal modulo 3) name columns, not field coefficients.
export function copyCosts(values, n = 1) {
  if (!values.length || !values.every(Number.isSafeInteger) || !Number.isSafeInteger(n) || n < 1)
    throw RangeError('输入须为非空整数列表，通道数须为正整数')
  const low = values.map(v => ((v % 3) + 3) % 3)
  const r = new Set(low).size, s = new Set(values).size
  const last = Math.log(s / r) / 100
  const unused = Math.log(3 / r) / 100
  return { low, r, s, last, unused, excess: Math.log(s / 3) / (100 * n) }
}

// X = 7, q = 5, L = [1,5]. s = a/20 with integer a.
// Use integer comparisons at the window edges. 2 ramifies and is excluded.
const oddPrimes = Array.from({length:33}, (_,i)=>i+3).filter(p=>{
  for (let d=2; d*d<=p; ++d) if (p%d===0) return false
  return true
})
export function primeWindow(a, residue = 3) {
  if (!Number.isInteger(a) || a<20 || a>40 || ![1,3].includes(residue))
    throw RangeError('参数须满足 20 ≤ 20s ≤ 40 且类别为 1 或 3 模 4')
  const dots = oddPrimes.map(p=>({
    p, belongs:p%4===residue, inside:140<=p*a && p*a<=700,
    weight:(p-1)*Math.log(p)/(p*p)
  }))
  const terms = dots.filter(t=>t.belongs && t.inside)
  return {lo:140/a, hi:700/a, dots, terms, sum:terms.reduce((s,t)=>s+t.weight,0), baseline: Math.log(5)/2}
}

// Count affine points, then add the single point at infinity.
export function ellipticPoints(p) {
  requirePrime(p)
  if (p===2) throw RangeError('这张曲线在模 2 下不光滑')
  const field = Array.from({length:p},(_,v)=>v)
  const roots = field.map(()=>[])
  for (const y of field) roots[(y*y)%p].push(y)
  const columns = field.map(x=>{
    const rhs=(x*x*x-x)%p
    return {x,rhs,ys:roots[rhs]}
  })
  const affine = columns.reduce((n,c)=>n+c.ys.length,0)
  return {columns, affine, total: affine+1, trace:p-affine}
}
