// x = k / D, so both terms of the inequality have been divided by D > 0.
export function tangentAt(rate, x) {
  const contact = Math.exp(-rate)
  const curve = x === 0 ? 0 : x * (1 - Math.log(x))
  const line = rate * x + contact
  return { contact, curve, line, gap: Math.max(0, line - curve) }
}

// Finite differences at 1, 2, 3 give the leading coefficient for degree <= 2.
export function productSample(z1, z2, w1 = 2, w2 = 3) {
  const samples = [1, 2, 3].map(c => {
    const value = (z1 + c * w1) * (z2 + c * w2)
    return value === 0 ? 0 : value // represent integer zero identically for either sign of the other factor
  })
  const differences = [samples[1] - samples[0], samples[2] - samples[1]]
  return { samples, differences, top: (differences[1] - differences[0]) / 2 }
}

// Restriction to P = (1, slope), so h and each of the three support functions
// are already divided by s. Negative projections clip at the origin.
export function sectorProfile(slope, L) {
  // Group products before subtracting so the UI presets meet the strict 3/4 threshold exactly.
  const a = 2 * L - L * slope
  const b = L * slope - 3 * L
  const h = Math.max(0, a, b)
  const supports = [1, Math.max(0, 2 - a), Math.max(0, 2 - b)]
  return { h, supports, F: Math.min(...supports), held: h > 3/4 }
}

const mod3 = k => ((k % 3) + 3) % 3
const sum = a => a.reduce((acc, v) => acc + v, 0)

// Arithmetic in the Q, q = 3, m = 1, N = 3 example, with z_j = 3^j o_j.
// Fix two digits in each row. Solve for the third so the required congruence holds.
export function splitDigits(o1, o2) {
  const y = 5
  let w = y
  const shares = [2, 2, 1]
  const rows = [o1, o2].map((o, i) => {
    const power = 3 ** (i + 1)
    const carry = (w - sum(shares)) / power
    const [a, b] = i === 0 ? [2, 1] : [1, 2]
    const residue = mod3(carry - o)
    const digits = [a, b, mod3(residue - a - b)]
    const before = shares.slice()
    digits.forEach((u, k) => { shares[k] += power * u })
    w -= power * o
    return { carry, o, power, residue, digits, before, after: shares.slice() }
  })
  return { rows, w, shares, finalCarry: (w - sum(shares)) / 27 }
}
