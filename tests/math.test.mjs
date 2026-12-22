import test from 'node:test'
import assert from 'node:assert/strict'
import { hull, unit, perimeter, projection, soft, triangle, digitRows, valuationRows } from '../.vitepress/theme/math.mjs'

const near = (x,y,eps=1e-10) => assert.ok(Math.abs(x-y)<eps, [x,y].join(' ≠ '))

test('one point, repeated points and a segment use the correct perimeter conventions',()=>{
  near(perimeter(hull([[0,0],[0,0]])),0)
  near(perimeter(hull([[0,0],[3,4],[1.5,2],[3,4]])),10)
  near(perimeter(hull([[0,0],[1,1],[0,1],[1,0],[.5,.5]])),4)
})

test('moving an interior point leaves cost unchanged until it crosses an edge',()=>{
  near(perimeter(hull([...triangle(), [270,190]]))/unit,3)
  near(perimeter(hull([...triangle(), [270,278]]))/unit,3)
  assert.ok(perimeter(hull([...triangle(), [270,290]]))>3*unit)
})

test('the integral of directional projection lengths is the convex perimeter',()=>{
  const points = [...triangle(),[472,226],[223,57],[145,100]]
  const n = 20000
  let sum = 0
  for (let k=0;k<n;k++) {
    const angle = Math.PI*k/n
    const proj = points.map(([x,y])=>x*Math.cos(angle)+y*Math.sin(angle))
    sum+=Math.max(...proj)-Math.min(...proj)
  }
  near(Math.PI*sum/n, perimeter(hull(points)), 0.0001)
})

test('projection supports enclose every point with the correct width',()=>{
  const segment = [[140,180],[400,180],[310,180],[215,180]]
  near(projection(segment,0).span,1)
  near(projection(segment,90).span,0)
  near(projection(segment,180).span,1)
  const points=[...triangle(),[270,190]]
  let sum=0
  for(let deg=0;deg<180;deg++) {
    const {span,lines}=projection(points,deg)
    sum+=span
    for(const {x1,y1,x2,y2} of lines) {
      const signed=points.map(([x,y])=>(x-x1)*(y2-y1)-(y-y1)*(x2-x1))
      assert.ok(Math.max(...signed)<1e-6 || Math.min(...signed)>-1e-6)
    }
  }
  near(sum*Math.PI/360,1.5,0.0001)
})

test('soft maximum agrees with direct sum, has a stable zero limit and respects bounds',()=>{
  near(soft([2*Math.log(2),2*Math.log(3)],2),2*Math.log(5))
  near(soft([3,1],0),3)
  near(soft([1000,-900,0],0.00001),1000)
  near(soft([1,1],2),1+2*Math.log(2))
  for(let i=0;i<=200;i++) {
    const w=i/100
    const x=soft([1, 2.5, -1],w)
    assert.ok(x>=2.5 && x<=2.5+w*Math.log(3))
  }
})

test('all positive integers in the experiment obey the product formula',()=>{
  for(let i=1;i<=999;i++) {
    const rows=valuationRows(i)
    near(rows.reduce((total,{weight})=>total+weight,0),Math.log(i))
    assert.equal(rows.reduce((n,{p,exponent})=>n*p**exponent,1),i)
    assert.ok(rows.length<=4)
  }
  assert.throws(()=>valuationRows(0), RangeError)
})

test('the masked digit retains every possible value until b is revealed',()=>{
  for(const q of [3,5,7]) for(let c=0;c<q;c++) {
    const rows=digitRows(q,c,false)
    assert.equal(rows.length,q)
    assert.equal(new Set(rows.map(r=>r.b)).size,q)
    assert.equal(new Set(rows.map(r=>r.v)).size,q)
    for(const r of rows) assert.equal((r.v-r.b+q)%q,c)
    assert.deepEqual(digitRows(q,c,true),[{v:(c+1)%q,b:1}])
  }
})
