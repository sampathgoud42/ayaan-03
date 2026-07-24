import { useEffect, useRef } from 'react'
import { ART_W, ART_H, drawPage, buildPageMask } from '../lib/artlib.js'
import { floodFill } from '../lib/floodFill.js'

const MAX_UNDO = 14

// The coloring surface for one page: a paint canvas below (logical resolution,
// fast fills) and a crisp line-art canvas above. All input lands on a
// transparent overlay. Remounted (via key) whenever the page changes.
export default function CanvasBoard({ page, initialPaint, toolRef, apiRef, onHistoryChange }) {
  const paintRef = useRef(null)
  const linesRef = useRef(null)
  const overlayRef = useRef(null)
  const maskRef = useRef(null)
  const undoRef = useRef([])
  const redoRef = useRef([])
  const strokeRef = useRef(null)

  const reportHistory = () => {
    onHistoryChange?.(undoRef.current.length > 0, redoRef.current.length > 0)
  }

  useEffect(() => {
    const paint = paintRef.current
    const lines = linesRef.current
    paint.width = ART_W
    paint.height = ART_H

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    lines.width = Math.round(ART_W * dpr)
    lines.height = Math.round(ART_H * dpr)
    const lctx = lines.getContext('2d')

    const renderLines = () => {
      lctx.clearRect(0, 0, lines.width, lines.height)
      drawPage(lctx, page, dpr)
    }
    renderLines()
    maskRef.current = buildPageMask(page)

    // restore previous coloring for this page, if any
    if (initialPaint) {
      const img = new Image()
      img.onload = () => {
        paint.getContext('2d', { willReadFrequently: true }).drawImage(img, 0, 0, ART_W, ART_H)
      }
      img.src = initialPaint
    }

    // re-render once the display font arrives so bubble text uses Baloo 2
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        renderLines()
        maskRef.current = buildPageMask(page)
      })
    }
  }, [])

  // ------------------------------------------------------------------ input
  useEffect(() => {
    const overlay = overlayRef.current
    const paint = paintRef.current
    const pctx = paint.getContext('2d', { willReadFrequently: true })

    const toArt = (e) => {
      const r = overlay.getBoundingClientRect()
      return {
        x: ((e.clientX - r.left) / r.width) * ART_W,
        y: ((e.clientY - r.top) / r.height) * ART_H,
      }
    }

    const snapshot = () => {
      const img = pctx.getImageData(0, 0, ART_W, ART_H)
      undoRef.current.push(img)
      if (undoRef.current.length > MAX_UNDO) undoRef.current.shift()
      redoRef.current = []
    }

    const drawDot = (x, y, size, erase, color) => {
      pctx.save()
      pctx.globalCompositeOperation = erase ? 'destination-out' : 'source-over'
      pctx.fillStyle = erase ? '#000' : color
      pctx.beginPath()
      pctx.arc(x, y, size / 2, 0, Math.PI * 2)
      pctx.fill()
      pctx.restore()
    }

    const onDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return
      const tool = toolRef.current
      const { x, y } = toArt(e)
      try {
        overlay.setPointerCapture(e.pointerId)
      } catch {
        /* synthetic or already-released pointer — fine */
      }

      if (tool.tool === 'fill') {
        snapshot()
        const img = pctx.getImageData(0, 0, ART_W, ART_H)
        const changed = floodFill(img, maskRef.current, x, y, tool.color)
        if (changed) {
          pctx.putImageData(img, 0, 0)
        } else {
          undoRef.current.pop()
        }
        reportHistory()
        return
      }

      snapshot()
      reportHistory()
      const erase = tool.tool === 'eraser'
      drawDot(x, y, tool.size, erase, tool.color)
      strokeRef.current = {
        erase,
        size: tool.size,
        color: tool.color,
        last: { x, y },
        mid: { x, y },
        pointerId: e.pointerId,
      }
    }

    const onMove = (e) => {
      const s = strokeRef.current
      if (!s || e.pointerId !== s.pointerId) return
      const { x, y } = toArt(e)
      const mid = { x: (s.last.x + x) / 2, y: (s.last.y + y) / 2 }
      pctx.save()
      pctx.globalCompositeOperation = s.erase ? 'destination-out' : 'source-over'
      pctx.strokeStyle = s.erase ? '#000' : s.color
      pctx.lineWidth = s.size
      pctx.lineCap = 'round'
      pctx.lineJoin = 'round'
      pctx.beginPath()
      pctx.moveTo(s.mid.x, s.mid.y)
      pctx.quadraticCurveTo(s.last.x, s.last.y, mid.x, mid.y)
      pctx.stroke()
      pctx.restore()
      s.last = { x, y }
      s.mid = mid
    }

    const endStroke = (e) => {
      const s = strokeRef.current
      if (!s || (e && e.pointerId !== s.pointerId)) return
      strokeRef.current = null
    }

    overlay.addEventListener('pointerdown', onDown)
    overlay.addEventListener('pointermove', onMove)
    overlay.addEventListener('pointerup', endStroke)
    overlay.addEventListener('pointercancel', endStroke)
    const stopTouch = (e) => e.preventDefault()
    overlay.addEventListener('touchstart', stopTouch, { passive: false })
    overlay.addEventListener('touchmove', stopTouch, { passive: false })

    return () => {
      overlay.removeEventListener('pointerdown', onDown)
      overlay.removeEventListener('pointermove', onMove)
      overlay.removeEventListener('pointerup', endStroke)
      overlay.removeEventListener('pointercancel', endStroke)
      overlay.removeEventListener('touchstart', stopTouch)
      overlay.removeEventListener('touchmove', stopTouch)
    }
  }, [])

  // ------------------------------------------------------------------- API
  useEffect(() => {
    const paint = paintRef.current
    const pctx = paint.getContext('2d', { willReadFrequently: true })

    apiRef.current = {
      undo() {
        if (!undoRef.current.length) return
        redoRef.current.push(pctx.getImageData(0, 0, ART_W, ART_H))
        pctx.putImageData(undoRef.current.pop(), 0, 0)
        reportHistory()
      },
      redo() {
        if (!redoRef.current.length) return
        undoRef.current.push(pctx.getImageData(0, 0, ART_W, ART_H))
        pctx.putImageData(redoRef.current.pop(), 0, 0)
        reportHistory()
      },
      clearAll() {
        undoRef.current.push(pctx.getImageData(0, 0, ART_W, ART_H))
        if (undoRef.current.length > MAX_UNDO) undoRef.current.shift()
        redoRef.current = []
        pctx.clearRect(0, 0, ART_W, ART_H)
        reportHistory()
      },
      getPaintDataURL() {
        return paint.toDataURL('image/png')
      },
      exportPNG() {
        const scale = 1.6
        const out = document.createElement('canvas')
        out.width = Math.round(ART_W * scale)
        out.height = Math.round(ART_H * scale)
        const octx = out.getContext('2d')
        octx.fillStyle = '#ffffff'
        octx.fillRect(0, 0, out.width, out.height)
        octx.imageSmoothingEnabled = true
        octx.imageSmoothingQuality = 'high'
        octx.drawImage(paint, 0, 0, out.width, out.height)
        drawPage(octx, page, scale)
        return out.toDataURL('image/png')
      },
    }
  }, [page])

  return (
    <div className="relative h-full w-full">
      <canvas ref={paintRef} className="absolute inset-0 h-full w-full rounded-2xl" />
      <canvas ref={linesRef} className="pointer-events-none absolute inset-0 h-full w-full" />
      <div ref={overlayRef} className="canvas-touch no-select absolute inset-0 cursor-crosshair" />
    </div>
  )
}
