// Scanline flood fill against a paint layer, using the line-art alpha mask as
// walls. Colors slightly "bleed" under the lines so no white halo is left
// around antialiased edges. Operates on raw RGBA data for speed.

const WALL_ALPHA = 84

function hexToRgba(hex) {
  let h = hex.replace('#', '')
  if (h.length === 3) h = h.split('').map((c) => c + c).join('')
  const n = parseInt(h, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 255]
}

/**
 * @param {ImageData} img   paint layer pixels (mutated in place)
 * @param {Uint8Array} mask line-art alpha at the same dimensions
 * @param {number} sx seed x
 * @param {number} sy seed y
 * @param {string} hex fill color
 * @returns {boolean} whether anything changed
 */
export function floodFill(img, mask, sx, sy, hex, tolerance = 60) {
  const { width: w, height: h, data } = img
  sx = Math.round(sx)
  sy = Math.round(sy)
  if (sx < 0 || sy < 0 || sx >= w || sy >= h) return false
  const seedIdx = sy * w + sx
  if (mask[seedIdx] > WALL_ALPHA) return false // tapped on a line

  const [fr, fg, fb, fa] = hexToRgba(hex)
  const p0 = seedIdx * 4
  const sr = data[p0]
  const sg = data[p0 + 1]
  const sb = data[p0 + 2]
  const sa = data[p0 + 3]

  // Already exactly this color? nothing to do.
  if (sr === fr && sg === fg && sb === fb && sa === 255) return false

  const tolSq = tolerance * tolerance

  const matches = (i) => {
    const p = i * 4
    const a = data[p + 3]
    if (sa < 40) {
      // seed was (nearly) empty paper: match other empty-ish pixels
      return a < 40
    }
    if (a < 40) return false
    const dr = data[p] - sr
    const dg = data[p + 1] - sg
    const db = data[p + 2] - sb
    const da = a - sa
    return dr * dr + dg * dg + db * db + da * da * 0.25 <= tolSq
  }

  const paint = (i) => {
    const p = i * 4
    data[p] = fr
    data[p + 1] = fg
    data[p + 2] = fb
    data[p + 3] = fa
  }

  const visited = new Uint8Array(w * h)
  const stack = [seedIdx]
  visited[seedIdx] = 1
  let painted = 0

  while (stack.length) {
    const idx = stack.pop()
    const y = (idx / w) | 0
    let x = idx - y * w

    // walk left to span start
    let xl = x
    while (xl > 0) {
      const i = idx - (x - xl) - 1
      if (mask[i] > WALL_ALPHA || !matches(i)) break
      xl--
    }
    let xr = x
    while (xr < w - 1) {
      const i = idx + (xr - x) + 1
      if (mask[i] > WALL_ALPHA || !matches(i)) break
      xr++
    }

    const rowBase = y * w
    for (let xi = xl; xi <= xr; xi++) {
      const i = rowBase + xi
      paint(i)
      visited[i] = 1
      painted++
      // bleed color under the bordering wall pixels (up/down handled below)
      if (xi === xl && xl > 0 && mask[i - 1] > WALL_ALPHA) paint(i - 1)
      if (xi === xr && xr < w - 1 && mask[i + 1] > WALL_ALPHA) paint(i + 1)

      for (const ny of [y - 1, y + 1]) {
        if (ny < 0 || ny >= h) continue
        const ni = ny * w + xi
        if (visited[ni]) continue
        if (mask[ni] > WALL_ALPHA) {
          paint(ni) // bleed under line
          visited[ni] = 1
        } else if (matches(ni)) {
          visited[ni] = 1
          stack.push(ni)
        }
      }
    }
  }

  return painted > 0
}
