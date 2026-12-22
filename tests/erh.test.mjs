import test from 'node:test'
import assert from 'node:assert/strict'
import { tangentAt, productSample, sectorProfile, splitDigits } from '../.vitepress/theme/erh.mjs'

const near = (x, y, tol = 1e-11) => assert.ok(Math.abs(x - y) <= tol, [x, y].join(' ≠ '))
const mod = (n,q) => ((n%q)+q)%q
const sum = seq => seq.reduce((x,y) => x+y,0)

test('Frobenius correction: the common valuation slope begins at j=2', () => {
  assert.equal((2 ** 5 - 2) % 5, 0)
  assert.notEqual(2 % 5, 0)
  near(25/4-2, 4.25)
  for (const p of [2,3,5,7,11,13,19]) {
    const d = (p-1)/p**2
    assert.ok(p*d < 1 && 1/(p-1) > d)
    for (let j=2; j<=7; j++) {
      const bound = (p**j-1)/(p-1)-j
      const gap = bound - (p-1)*p**(j-2)
      assert.equal(gap === 0, j === 2)
      assert.ok(bound / p**j >= d-1e-14)
      for (let r=1; r<60; r++) {
        let factorialValuation=0
        for(let i=1; i<=r; i++) for(let k=i; k%p===0; k/=p) factorialValuation++
        const actualScaled = r*(p**j-j*(p-1)) - (p-1)*factorialValuation
        assert.ok(actualScaled >= r*(p-1)*bound)
      }
    }
  }
})

test('Two-copy activation is 3/2 with degree bound 5/2, not a probability', () => {
  const bits = v => v.toString(2).split('1').length-1
  let all=0, legal=0
  for(let v=0; v<32; v++) {
    if (bits(v)!==3) continue
    all++
    if (bits(v&7)===2 && bits(v>>3)===1) legal++
  }
  assert.deepEqual([legal,all],[6,10])
  const k = ((3+1-2)+(2+0-1))/2
  assert.equal(k,1.5)
  assert.equal(k/((3+2)/2),0.6)
})

test('The tangent dominates the binomial bound, with equality at exp(-R)', () => {
  for(let j=0; j<=80; j++) {
    const rate = j/20
    for (let i=0; i<=1000; i++) {
      const x=i/1000
      const {contact,curve,line,gap} = tangentAt(rate,x)
      assert.ok(line+1e-13>=curve)
      near(curve,x===0?0:x*Math.log(Math.E/x))
      near(line,rate*x+Math.exp(-rate))
      near(-Math.log(contact),rate)
      near(gap,line-curve)
    }
    const equal=tangentAt(rate,Math.exp(-rate))
    near(equal.line,equal.curve)
  }
  near((2+100*Math.exp(-5))/5,0.5347589399817093)
})

test('The scales used in the three stages satisfy the required strict gaps', () => {
  for (const delta of [0.0009,0.0001,0.000001]) {
    const xi = delta/1000
    const a = 1/2-delta
    assert.ok(a*xi < 6*delta && (2+60*xi)*a < 1 && 1/a+2*xi < 8)
  }
  assert.ok(1.1/2 < .75 && .8/2 > 1.1/5 && .8/5 > 1.1/16 && .8/16 > .01)
  for (const m of [10,100,1000]) {
    const kappa = .004
    const C0 = 13/kappa
    const surplus = kappa*C0/2*Math.log(m)
    assert.ok(Math.exp(-surplus/2) < m**(-3))
  }
})

test('One shared index: exact recovery including zero samples and all ordered labels', () => {
  assert.deepEqual(productSample(1,4), {samples:[21,50,91],differences:[29,41],top:6})
  assert.deepEqual(productSample(-2,-6).samples,[0,0,12])
  for(let z1=-6; z1<=9; z1++) for(let z2=-6; z2<=9; z2++) {
    for (const w1 of [0,2,3]) for(const w2 of [0,2,3]) {
      const { top, samples } = productSample(z1,z2,w1,w2)
      assert.equal(top,w1*w2)
      for(let i=0;i<3;i++) assert.equal(samples[i],z1*z2+(i+1)*(z1*w2+z2*w1)+(i+1)**2*top)
      if(w1 && w2) assert.equal(3*w2-6-top+2*w1, +(w1===2 && w2===3))
    }
  }
})

test('Three projections agree with the lower envelope, including the exact 3/4 boundary', () => {
  for (const L of [20,40,80]) {
    for(let tick=14400; tick<=25600; tick++) {
      const t = tick/8000
      const {h,F,held,supports}=sectorProfile(t,L)
      const a = L*(16000-tick), b = L*(tick-24000)
      const peak = Math.max(0,a,b)
      near(h,peak/8000)
      near(F,Math.min(1,Math.max(0,2-peak/8000)))
      assert.equal(held,peak>6000)
      if(!held) assert.ok(supports.every(v=>v>=1-1e-12))
      if(t>=2 && t<=3) assert.ok(h===0 && F===1)
      if(t<1.9 || t>3.1) near(F,0)
    }
    for(const t of [2-.75/L,3+.75/L]) {
      const row=sectorProfile(t,L)
      assert.equal(row.held,false)
      assert.equal(row.h,.75)
      assert.equal(row.F,1)
    }
  }
})

test('Integrating in angle recovers Delta and bounds both tails', () => {
  const delta = (3/Math.sqrt(10)-2/Math.sqrt(5))/2
  near(delta,0.027128,5e-7)
  const steps = 100000
  for (const L of [20,40,80]) {
    let mass=0
    for(let i=0;i<steps;i++) {
      const theta = ((i+.5)/steps-.5)*Math.PI
      const s = Math.cos(theta), r = Math.sin(theta)
      mass+= Math.max(0,Math.min(s,2*s-L*(2*s-r),2*s-L*(r-3*s)))*Math.PI/(2*steps)
    }
    assert.ok(mass>=delta && mass-delta<=2/L)
  }
})


test('The nine carried-digit examples satisfy the exact integer identity', () => {
  const first=splitDigits(2,1), last=splitDigits(2,2)
  assert.deepEqual(first.shares,[17,23,4])
  assert.deepEqual(last.shares,[17,23,22])
  assert.equal(first.rows[1].carry,-2)
  assert.deepEqual([first.finalCarry,last.finalCarry],[-2,-3])
  for(let a=0; a<3; a++) for (let b=0; b<3; b++) {
    const {w, shares, rows, finalCarry} = splitDigits(a,b)
    assert.equal(w,5-3*a-9*b)
    assert.equal(w,sum(shares)+27*finalCarry)
    assert.ok(Number.isInteger(finalCarry))
    assert.equal(rows[0].carry,0)
    assert.equal(rows[1].carry,splitDigits(a,0).rows[1].carry)
    for(const row of rows) {
      assert.ok(row.digits.every(v=>Number.isInteger(v) && v>=0 && v<3))
      assert.ok(Number.isInteger(row.carry))
      assert.equal(mod(sum(row.digits),3),mod(row.carry-row.o,3))
      assert.equal(mod(sum(row.digits),3),row.residue)
    }
  }
})

test('All 729 triples for each of nine values match the successive congruences bijectively', () => {
  for(let o1=0; o1<3; o1++) for(let o2=0; o2<3; o2++) {
    const w=5-3*o1-9*o2
    // Direct enumeration of the group mask, independent of the lab's choice of shares.
    const direct = new Set()
    for(let a=0; a<27; a++) for(let b=0; b<27; b++) for(let c=0; c<27; c++) {
      if(mod(a+b+c-w,27)===0) direct.add([a,b,c].join(','))
    }
    const sequential=new Set()
    function extend(shares, j) {
      if(j===3) { sequential.add(shares.join(',')); return }
      const place=3**j
      const prefix=5-(j>1?3*o1:0)
      const incoming=(prefix-sum(shares))/place
      assert.ok(Number.isInteger(incoming))
      const target=incoming-[0,o1,o2][j]
      for(let a=0; a<3; a++) for(let b=0; b<3; b++) {
        extend([shares[0]+a*place,shares[1]+b*place,shares[2]+mod(target-a-b,3)*place],j+1)
      }
    }
    extend([0,0,0],0)
    assert.equal(direct.size,729)
    assert.deepEqual(sequential,direct)
  }
})

test('Degree-two bit identity cancels the W1 term without commuting M and W2', () => {
  const M=[1,1,0,0], W1=[1,-1,2,4], W2=[0,1,1,2], W3=[-5,3,1,0]
  const mul=([a,b,c,d],[e,f,g,h])=>[a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h]
  const add=(...terms)=>[0,1,2,3].map(i=>sum(terms.map(([k,A])=>k*A[i])))
  assert.deepEqual(mul(M,M),M)
  assert.notDeepEqual(mul(W2,M),mul(M,W2))
  const S2=add([1,M],[2,mul(W1,M)],[1,W2])
  const S3=add([1,M],[3,mul(W1,M)],[3,mul(W2,M)],[1,W3])
  assert.deepEqual(add([3,S2],[-2,S3],[6,mul(W2,M)],[-3,W2],[2,W3]),M)
})

test('The assembly formula subtracts the exact common terms once, with signs and lane count intact', () => {
  const P0=128, baseline=32, initial=[3,8,2], allowance=[.2,.1,.4], n=7
  const cost=.1, F=.031, delta=.027, N=11, extra=4, v=.01, Q=Math.log(101)
  const b=[.01,.003,.033], errors=[.00052,.00067,.00031]
  const H=sum(initial)+P0+baseline+n*N*F*Q+n*cost
  const J=sum(initial)+sum(allowance)-n*sum(b)+P0+baseline+n*N*delta*Q-n*sum(errors)+n*extra*v*delta*Q
  near((J-H-sum(allowance))/n, v*extra*delta*Q-N*(F-delta)*Q-cost-sum(b)-sum(errors))
})
