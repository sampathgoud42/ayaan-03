// ============================================================================
// Shared vector-art toolkit for all coloring pages.
// Every page draws on a 1000 x 1250 logical artboard.
// ============================================================================

export const ART_W = 1000
export const ART_H = 1250
export const LINE_COLOR = '#22223b'
export const FONT_STACK = '"Baloo 2", "Arial Rounded MT Bold", Arial, sans-serif'

export const P = (d, w = 4.5) => ({ d, w })

export function polar(cx, cy, r, deg) {
  const a = (deg * Math.PI) / 180
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
}

const f = (n) => Number(n.toFixed(1))

// ------------------------------------------------------------ basic shapes

export function starPath(cx, cy, R, rInner = null, points = 5, rotDeg = -90) {
  const r2 = rInner ?? R * 0.45
  let d = ''
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? R : r2
    const [x, y] = polar(cx, cy, r, rotDeg + (i * 180) / points)
    d += (i === 0 ? 'M ' : 'L ') + f(x) + ' ' + f(y) + ' '
  }
  return d + 'Z'
}

export function circlePath(cx, cy, r) {
  return (
    `M ${f(cx - r)} ${f(cy)} A ${f(r)} ${f(r)} 0 1 0 ${f(cx + r)} ${f(cy)} ` +
    `A ${f(r)} ${f(r)} 0 1 0 ${f(cx - r)} ${f(cy)} Z`
  )
}

export function ellipsePath(cx, cy, rx, ry) {
  const k = 0.5523
  return (
    `M ${f(cx - rx)} ${f(cy)} ` +
    `C ${f(cx - rx)} ${f(cy - ry * k)}, ${f(cx - rx * k)} ${f(cy - ry)}, ${f(cx)} ${f(cy - ry)} ` +
    `C ${f(cx + rx * k)} ${f(cy - ry)}, ${f(cx + rx)} ${f(cy - ry * k)}, ${f(cx + rx)} ${f(cy)} ` +
    `C ${f(cx + rx)} ${f(cy + ry * k)}, ${f(cx + rx * k)} ${f(cy + ry)}, ${f(cx)} ${f(cy + ry)} ` +
    `C ${f(cx - rx * k)} ${f(cy + ry)}, ${f(cx - rx)} ${f(cy + ry * k)}, ${f(cx - rx)} ${f(cy)} Z`
  )
}

export function roundRectPath(x, y, w, h, r) {
  return (
    `M ${f(x + r)} ${f(y)} L ${f(x + w - r)} ${f(y)} Q ${f(x + w)} ${f(y)} ${f(x + w)} ${f(y + r)} ` +
    `L ${f(x + w)} ${f(y + h - r)} Q ${f(x + w)} ${f(y + h)} ${f(x + w - r)} ${f(y + h)} ` +
    `L ${f(x + r)} ${f(y + h)} Q ${f(x)} ${f(y + h)} ${f(x)} ${f(y + h - r)} ` +
    `L ${f(x)} ${f(y + r)} Q ${f(x)} ${f(y)} ${f(x + r)} ${f(y)} Z`
  )
}

export function arcPath(cx, cy, r, a0, a1) {
  const [x0, y0] = polar(cx, cy, r, a0)
  const [x1, y1] = polar(cx, cy, r, a1)
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0
  return `M ${f(x0)} ${f(y0)} A ${f(r)} ${f(r)} 0 ${large} 1 ${f(x1)} ${f(y1)}`
}

// ---------------------------------------------------------------- the frame

export function framePaths() {
  return [
    P('M 56 16 L 944 16 Q 984 16 984 56 L 984 1194 Q 984 1234 944 1234 L 56 1234 Q 16 1234 16 1194 L 16 56 Q 16 16 56 16 Z', 7),
    P('M 76 44 L 924 44 Q 956 44 956 76 L 956 1174 Q 956 1206 924 1206 L 76 1206 Q 44 1206 44 1174 L 44 76 Q 44 44 76 44 Z', 5),
  ]
}

// ------------------------------------------------------------------ motifs

export function soccerBall(cx, cy, R) {
  const paths = [P(circlePath(cx, cy, R), 5.5)]
  const rp = R * 0.34
  let d = ''
  for (let i = 0; i < 5; i++) {
    const [x, y] = polar(cx, cy, rp, -90 + i * 72)
    d += (i === 0 ? 'M ' : 'L ') + f(x) + ' ' + f(y) + ' '
  }
  paths.push(P(d + 'Z', 4.5))
  for (let i = 0; i < 5; i++) {
    const ang = -90 + i * 72
    const [x1, y1] = polar(cx, cy, rp, ang)
    const [x2, y2] = polar(cx, cy, R * 0.78, ang)
    paths.push(P(`M ${f(x1)} ${f(y1)} L ${f(x2)} ${f(y2)}`, 4.5))
    for (const s of [-52, 52]) {
      const [hx, hy] = polar(x2, y2, R * 0.3, ang + s)
      paths.push(P(`M ${f(x2)} ${f(y2)} L ${f(hx)} ${f(hy)}`, 4))
    }
  }
  return paths
}

export function cornerWeb(cx, cy, startDeg, endDeg, size, rings = 3, spokes = 4) {
  const paths = []
  const angles = []
  for (let i = 0; i < spokes; i++) {
    const a = startDeg + ((endDeg - startDeg) * i) / (spokes - 1)
    angles.push(a)
    const [x, y] = polar(cx, cy, size, a)
    paths.push(P(`M ${cx} ${cy} L ${f(x)} ${f(y)}`, 4))
  }
  for (let ri = 1; ri <= rings; ri++) {
    const r = (size * ri) / rings
    let d = ''
    for (let i = 0; i < angles.length; i++) {
      const [x, y] = polar(cx, cy, r, angles[i])
      if (i === 0) d += `M ${f(x)} ${f(y)} `
      else {
        const midA = (angles[i - 1] + angles[i]) / 2
        const [mx, my] = polar(cx, cy, r * 0.86, midA)
        d += `Q ${f(mx)} ${f(my)} ${f(x)} ${f(y)} `
      }
    }
    paths.push(P(d, 4))
  }
  return paths
}

// Smooth closed outline around a polyline "limb" with per-point radii.
export function limbPath(pts, radii) {
  const n = pts.length
  const left = []
  const right = []
  for (let i = 0; i < n; i++) {
    const pPrev = pts[Math.max(0, i - 1)]
    const pNext = pts[Math.min(n - 1, i + 1)]
    let dx = pNext[0] - pPrev[0]
    let dy = pNext[1] - pPrev[1]
    const len = Math.hypot(dx, dy) || 1
    dx /= len
    dy /= len
    left.push([pts[i][0] - dy * radii[i], pts[i][1] + dx * radii[i]])
    right.push([pts[i][0] + dy * radii[i], pts[i][1] - dx * radii[i]])
  }
  const smooth = (arr) => {
    let d = `L ${f(arr[0][0])} ${f(arr[0][1])} `
    for (let i = 1; i < arr.length; i++) {
      const mx = (arr[i - 1][0] + arr[i][0]) / 2
      const my = (arr[i - 1][1] + arr[i][1]) / 2
      d += `Q ${f(arr[i - 1][0])} ${f(arr[i - 1][1])} ${f(mx)} ${f(my)} `
    }
    d += `L ${f(arr[arr.length - 1][0])} ${f(arr[arr.length - 1][1])} `
    return d
  }
  const end = n - 1
  const capDir = (i, j) => {
    let dx = pts[j][0] - pts[i][0]
    let dy = pts[j][1] - pts[i][1]
    const l = Math.hypot(dx, dy) || 1
    return [dx / l, dy / l]
  }
  const [sdx, sdy] = capDir(1, 0)
  const [edx, edy] = capDir(end - 1, end)
  let d = `M ${f(right[0][0])} ${f(right[0][1])} `
  d += `Q ${f(pts[0][0] + sdx * radii[0] * 1.45)} ${f(pts[0][1] + sdy * radii[0] * 1.45)} ${f(left[0][0])} ${f(left[0][1])} `
  d += smooth(left)
  d += `Q ${f(pts[end][0] + edx * radii[end] * 1.45)} ${f(pts[end][1] + edy * radii[end] * 1.45)} ${f(right[end][0])} ${f(right[end][1])} `
  d += smooth(right.slice().reverse())
  return d + 'Z'
}

export function cloudPath(cx, cy, s) {
  return (
    `M ${f(cx - 2.3 * s)} ${f(cy)} ` +
    `C ${f(cx - 2.6 * s)} ${f(cy - 1.1 * s)}, ${f(cx - 1.3 * s)} ${f(cy - 1.6 * s)}, ${f(cx - 0.9 * s)} ${f(cy - 0.9 * s)} ` +
    `C ${f(cx - 0.6 * s)} ${f(cy - 2.0 * s)}, ${f(cx + 0.6 * s)} ${f(cy - 2.0 * s)}, ${f(cx + 0.9 * s)} ${f(cy - 1.0 * s)} ` +
    `C ${f(cx + 1.5 * s)} ${f(cy - 1.6 * s)}, ${f(cx + 2.5 * s)} ${f(cy - 1.0 * s)}, ${f(cx + 2.3 * s)} ${f(cy)} ` +
    `Q ${f(cx)} ${f(cy + 0.5 * s)} ${f(cx - 2.3 * s)} ${f(cy)} Z`
  )
}

export function heartPath(cx, cy, s) {
  return (
    `M ${f(cx)} ${f(cy + s)} ` +
    `C ${f(cx - 1.3 * s)} ${f(cy + 0.1 * s)}, ${f(cx - 1.15 * s)} ${f(cy - 0.9 * s)}, ${f(cx - 0.5 * s)} ${f(cy - 0.9 * s)} ` +
    `C ${f(cx - 0.15 * s)} ${f(cy - 0.9 * s)}, ${f(cx)} ${f(cy - 0.6 * s)}, ${f(cx)} ${f(cy - 0.35 * s)} ` +
    `C ${f(cx)} ${f(cy - 0.6 * s)}, ${f(cx + 0.15 * s)} ${f(cy - 0.9 * s)}, ${f(cx + 0.5 * s)} ${f(cy - 0.9 * s)} ` +
    `C ${f(cx + 1.15 * s)} ${f(cy - 0.9 * s)}, ${f(cx + 1.3 * s)} ${f(cy + 0.1 * s)}, ${f(cx)} ${f(cy + s)} Z`
  )
}

export function boltPath(cx, cy, s) {
  return (
    `M ${f(cx + 0.1 * s)} ${f(cy - s)} L ${f(cx - 0.55 * s)} ${f(cy + 0.1 * s)} L ${f(cx - 0.12 * s)} ${f(cy + 0.1 * s)} ` +
    `L ${f(cx - 0.48 * s)} ${f(cy + s)} L ${f(cx + 0.45 * s)} ${f(cy - 0.15 * s)} L ${f(cx - 0.03 * s)} ${f(cy - 0.15 * s)} ` +
    `L ${f(cx + 0.32 * s)} ${f(cy - s)} Z`
  )
}

export function sunPaths(cx, cy, r, rays = 8) {
  const paths = [P(circlePath(cx, cy, r), 5)]
  for (let i = 0; i < rays; i++) {
    const ang = i * (360 / rays)
    const [x1, y1] = polar(cx, cy, r * 1.18, ang - 7)
    const [x2, y2] = polar(cx, cy, r * 1.18, ang + 7)
    const [xt, yt] = polar(cx, cy, r * 1.65, ang)
    paths.push(P(`M ${f(x1)} ${f(y1)} L ${f(xt)} ${f(yt)} L ${f(x2)} ${f(y2)} Z`, 4))
  }
  return paths
}

export function gearPaths(cx, cy, r, teeth = 8) {
  const step = 360 / teeth
  let d = ''
  for (let i = 0; i < teeth; i++) {
    const base = i * step
    const pts = [
      polar(cx, cy, r, base - step * 0.2),
      polar(cx, cy, r, base + step * 0.2),
      polar(cx, cy, r * 0.76, base + step * 0.3),
      polar(cx, cy, r * 0.76, base + step * 0.7),
    ]
    for (const [x, y] of pts) d += (d === '' ? 'M ' : 'L ') + f(x) + ' ' + f(y) + ' '
  }
  return [P(d + 'Z', 4), P(circlePath(cx, cy, r * 0.32), 4)]
}

export function fishPaths(cx, cy, s, flip = 1) {
  const paths = []
  paths.push(
    P(
      `M ${f(cx - 1.4 * s * flip)} ${f(cy)} Q ${f(cx - 0.3 * s * flip)} ${f(cy - 0.95 * s)} ${f(cx + 0.9 * s * flip)} ${f(cy - 0.15 * s)} ` +
      `Q ${f(cx - 0.3 * s * flip)} ${f(cy + 0.85 * s)} ${f(cx - 1.4 * s * flip)} ${f(cy)} Z`,
      4
    )
  )
  paths.push(
    P(
      `M ${f(cx + 0.85 * s * flip)} ${f(cy - 0.15 * s)} L ${f(cx + 1.5 * s * flip)} ${f(cy - 0.6 * s)} ` +
      `Q ${f(cx + 1.7 * s * flip)} ${f(cy - 0.05 * s)} ${f(cx + 1.45 * s * flip)} ${f(cy + 0.4 * s)} Z`,
      4
    )
  )
  paths.push(P(circlePath(cx - 0.85 * s * flip, cy - 0.12 * s, s * 0.11), 3.5))
  return paths
}

export function balloonPaths(cx, cy, r) {
  const paths = []
  paths.push(
    P(
      `M ${f(cx)} ${f(cy - r)} C ${f(cx + r * 1.05)} ${f(cy - r * 0.95)}, ${f(cx + r * 0.95)} ${f(cy + r * 0.5)}, ${f(cx)} ${f(cy + r)} ` +
      `C ${f(cx - r * 0.95)} ${f(cy + r * 0.5)}, ${f(cx - r * 1.05)} ${f(cy - r * 0.95)}, ${f(cx)} ${f(cy - r)} Z`,
      4.5
    )
  )
  paths.push(P(`M ${f(cx - 9)} ${f(cy + r + 14)} L ${f(cx)} ${f(cy + r)} L ${f(cx + 9)} ${f(cy + r + 14)} Z`, 4))
  paths.push(P(`M ${f(cx)} ${f(cy + r + 14)} C ${f(cx - 14)} ${f(cy + r + 50)}, ${f(cx + 14)} ${f(cy + r + 86)}, ${f(cx)} ${f(cy + r + 122)}`, 3.5))
  return paths
}

export function grassTufts(xs, y, s = 1) {
  return xs.map((x) =>
    P(
      `M ${f(x - 16 * s)} ${f(y)} Q ${f(x - 12 * s)} ${f(y - 26 * s)} ${f(x - 4 * s)} ${f(y)} ` +
      `Q ${f(x)} ${f(y - 34 * s)} ${f(x + 6 * s)} ${f(y)} ` +
      `Q ${f(x + 12 * s)} ${f(y - 22 * s)} ${f(x + 16 * s)} ${f(y)}`,
      4
    )
  )
}

export function sprinkleStars(spots) {
  return spots.map(([x, y, r]) => P(starPath(x, y, r), 4))
}

// ---------------------------------------------------------------- rendering

export function drawPage(ctx, page, scale = 1) {
  ctx.save()
  ctx.scale(scale, scale)
  ctx.strokeStyle = LINE_COLOR
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  for (const { d, w } of page.paths) {
    ctx.lineWidth = w
    ctx.stroke(new Path2D(d))
  }
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  for (const t of page.texts || []) {
    ctx.lineWidth = t.w
    ctx.font = `800 ${t.size}px ${FONT_STACK}`
    ctx.strokeText(t.text, t.x, t.y)
  }
  ctx.restore()
}

export function buildPageMask(page) {
  const off = document.createElement('canvas')
  off.width = ART_W
  off.height = ART_H
  const ctx = off.getContext('2d', { willReadFrequently: true })
  drawPage(ctx, page, 1)
  const img = ctx.getImageData(0, 0, ART_W, ART_H)
  const mask = new Uint8Array(ART_W * ART_H)
  const data = img.data
  for (let i = 0, p = 3; i < mask.length; i++, p += 4) {
    mask[i] = data[p]
  }
  return mask
}
