import test from 'node:test'
import assert from 'node:assert/strict'
import { localMatrix, copyCosts, primeWindow, ellipticPoints } from '../.vitepress/theme/cases.mjs'

const near = (x,y) => assert.ok(Math.abs(x-y) < 1e-11, [x,y].join(' ≠ '))

test('case A: ranks, gaps, exact products for d = 5, 25, 6, 12',()=>{
  for (const [d,num,den] of [[1,1,1],[5,5,3],[25,25,13],[6,2,1],[12,12,5]]) {
    const m = localMatrix(d,5)
    near(m.total,Math.log(num/den))
    near(Math.exp(2*m.bound),3+(d+1)**2)
  }
  for(let d=1;d<=180;d++) {
    for(const p of [2,3,5,7,11]) {
      const m = localMatrix(d,p)
      assert.ok(m.J<=m.B && m.B<=m.H && m.total<=m.bound)
      // Direct determinant of the original matrix over the residue field.
      const det = (1+d)%p-1
      assert.equal(m.J,det===0 ? 0 : Math.log(2))
      assert.equal(d % (p**m.a),0)
      assert.notEqual(d % (p**(m.a+1)),0)
    }
  }
  assert.throws(()=>localMatrix(5,4),RangeError)
  assert.throws(()=>localMatrix(0,5),RangeError)
})

test('case B: exact closed endpoints, both classes, all 21 dilations',()=>{
  const primes=[3,5,7,11,13,17,19,23,29,31]
  for(let a=20;a<=40;a++) {
    const s=a/20
    const both=[1,3].map(c=>primeWindow(a,c))
    near(both[0].lo,7/s)
    near(both[1].hi,35/s)
    near(Math.log(both[0].hi/both[0].lo),2*both[0].baseline)
    const expected=primes.filter(p=>7/s<=p+1e-12 && p<=35/s+1e-12)
    const picked=both.flatMap(({terms})=>terms.map(t=>t.p)).sort((p,q)=>p-q)
    assert.deepEqual(picked,expected)
    near(both[0].sum+both[1].sum,expected.reduce((sum,p)=>sum+Math.log(p)/p-Math.log(p)/(p*p),0))
  }
  const left=primeWindow(20), right=primeWindow(40)
  assert.deepEqual(left.terms.map(t=>t.p),[7,11,19,23,31])
  assert.deepEqual(right.terms.map(t=>t.p),[7,11])
  near(left.sum,0.8208610653551643)
  near(right.sum,0.43644787517040967)
  assert.ok(left.sum>left.baseline && right.sum<right.baseline)
  assert.throws(()=>primeWindow(19),RangeError)
})

// Gaussian elimination in F_3 verifies the ranks independently of label counting.
function rank3(rows) {
  const m = rows.map(row=>[...row])
  let rank = 0
  for (let j=0;j<m[0].length && rank<m.length;j++) {
    const k = m.findIndex((row,i)=>i>=rank && row[j]!==0)
    if(k===-1) continue
    const pivot = m[k]
    m[k]=m[rank]
    m[rank]=pivot.map(a=>a*pivot[j]%3) // 1 and 2 are their own inverses
    for (let i=rank+1;i<m.length;i++) {
      const col=m[i][j]
      m[i]=m[i].map((v,l)=>(v+6-col*m[rank][l])%3)
    }
    rank++
  }
  return rank
}

test('case C: row reduction keeps exact integer labels distinct over F_3',()=>{
  for(const values of [[0,1,2,3,4,5,6,7,8],[0,3,6],[0,3],[0,0,1,1],[2,5,8,2,5]]) {
    for(let n=1;n<=3;n++) {
      const m=copyCosts(values,n)
      const low=values.map(v=>[0,1,2].map(t=>+(t===v%3)))
      const exact=values.map(v=>Array.from({length:27},(_,i)=>+(i===9*(v%3)+v)))
      assert.equal(m.r,rank3(low))
      assert.equal(m.s,rank3(exact))
      near(m.last-m.unused,n*m.excess)
      near(100*n*m.excess,Math.log(rank3(exact))-Math.log(3))
    }
  }
  assert.equal(copyCosts([0,3,6]).excess,0)
  assert.ok(copyCosts([0,3]).last>0 && copyCosts([0,3]).excess<0)
  assert.throws(()=>copyCosts([]), RangeError)
  assert.throws(()=>copyCosts([1],0), RangeError)
})

test('case D: direct double enumeration of the curve includes one point at infinity',()=>{
  for(const [p,total] of [[3,4],[5,8],[7,8],[11,12],[13,8]]) {
    const m=ellipticPoints(p)
    assert.equal(m.total,total)
    assert.equal(m.trace,p+1-total)
    for(let x=0;x<p;x++) {
      const roots=[]
      for(let y=0;y<p;y++) if((y*y-x**3+x)%p===0) roots.push(y)
      assert.deepEqual(m.columns[x].ys,roots)
    }
    near(1-m.trace/p+1/p,total/p)
  }
  assert.throws(()=>ellipticPoints(2),RangeError)
  assert.throws(()=>ellipticPoints(9),RangeError)
})

test('worked arithmetic: Vandermonde, the extra digit and the slope constant',()=>{
  let det=1
  for(let j=1;j<=4;j++) for(let i=0;i<j;i++) det*=j-i
  assert.equal(det,288)
  for(const p of [2,3]) {
    const floorSum=[1,2,3,4].reduce((t,j)=>t+Math.floor(j/p),0)
    assert.equal(floorSum,p===2?4:2)
    let actual=0
    for(let value=det;value%p===0;value/=p) actual++
    assert.equal(actual-floorSum,p===2?1:0)
    assert.equal(det%(p**floorSum),0)
  }
  const w=31-27*2, altered=31-27*2**3
  assert.equal(Math.abs(w-altered),162)
  assert.equal((w+81)%81,58)
  assert.equal((altered+243)%81,58)
  assert.notEqual((w+200)%5,(altered+200)%5)
  const delta=(3/Math.sqrt(10)-2/Math.sqrt(5))/2
  let approx=0
  for(let j=0;j<50000;j++) approx+=0.5*(1+(2+(j+0.5)/50000)**2)**(-1.5)/50000
  near(delta,approx)
  assert.equal(delta.toFixed(6),'0.027128')
})

test('two-error example: actual matrix entries, relative norm and first admissible n',()=>{
  let prev=Infinity, first
  for(let n=1;n<=7;n++){
    const size=2**n
    let normSq=0,residualSq=0
    for(let i=0;i<size;i++) for(let j=0;j<size;j++){
      const target=Number(i===j)
      const Z=i===0 && j===0 ? 1-size : i===0 && j===1 ? -0.5 : target
      const G=i===0 && j===0 ? size : 0
      const L=i===0 && j===1 ? 0.5 : 0
      assert.equal(Z+G+L,target)
      assert.ok(Number.isInteger(Z*2) && G%size===0)
      normSq+=target*target
      residualSq+=L*L
    }
    const relative=Math.sqrt(residualSq/normSq)
    near(relative,2**(-1-n/2))
    const eta=Math.log2(1+3*relative)+1/(1+n)
    assert.ok(eta<prev)
    if(eta<1 && !first)first=n
    if(n>=2 && n<=4)assert.equal(eta.toFixed(3),['1.141','0.864','0.659'][n-2])
    prev=eta
  }
  assert.equal(first,3)
})

test('tag example: every grid splitting with upper cap 2/5 has lower cap 1/5',()=>{
  const total=60
  const cap=2*total/5
  let min=total
  for(let x=0;x<=cap;x++) for(let y=0;y<=cap;y++) {
    const z=total-x-y
    if(z>cap)continue
    min=Math.min(min,x,y,z)
    assert.ok(x+y>=3*total/5 && x+y<=4*total/5)
  }
  assert.equal(min,total/5)
})

test('matrix example: swapping the output selector changes the trace',()=>{
  const product=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((acc,x,i)=>acc+x*B[i][j],0)))
  const AB=product([[1,2],[3,4]],[[2,1],[0,3]])
  assert.deepEqual(AB,[[2,7],[6,15]])
  const trace=M=>M[0][0]+M[1][1]
  assert.equal(trace(product(AB,[[0,0],[1,0]])),7)
  assert.equal(trace(product(AB,[[0,1],[0,0]])),6)
})
