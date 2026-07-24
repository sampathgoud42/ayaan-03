import { useEffect, useMemo, useRef, useState } from 'react'
import CanvasBoard from './CanvasBoard.jsx'

// ----------------------------------------------------------------- palettes
const PALETTES = [
  {
    id: 'portugal',
    name: 'Portugal Glory',
    emoji: '⚽',
    colors: [
      '#E11D2E', '#9A031E', '#0B7A3B', '#3FBF6F', '#FFD54A',
      '#FFB703', '#F3C89D', '#8B5A2B', '#FFFFFF', '#1B1B1F',
    ],
  },
  {
    id: 'spidey',
    name: 'Spidey Suit',
    emoji: '🕷',
    colors: [
      '#E23636', '#B11226', '#FF6B6B', '#1E44C9', '#14259E',
      '#0B1440', '#5B8DEF', '#C9D6EF', '#FFFFFF', '#111318',
    ],
  },
  {
    id: 'rainbow',
    name: 'Rainbow Magic',
    emoji: '🌈',
    colors: [
      '#FF4D4D', '#FF8A00', '#FFD400', '#7ED321', '#00B8A9',
      '#2D9CDB', '#5856D6', '#B620E0', '#FF5DA2', '#8D6E63',
      '#F3C89D', '#FFFFFF',
    ],
  },
]

// ------------------------------------------------------------------- icons
const Svg = ({ children, className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
    strokeLinecap="round" strokeLinejoin="round" className={className}>
    {children}
  </svg>
)
const IconFill = (p) => (
  <Svg {...p}>
    <path d="M8.5 2.5 18 12l-6.5 6.5a2.4 2.4 0 0 1-3.4 0L3.9 14.3a2.4 2.4 0 0 1 0-3.4L10.4 4.4" />
    <path d="M3.6 13h13.9" />
    <path d="M20.5 15.5c1 1.6 1.5 2.7 1.5 3.6a1.9 1.9 0 0 1-3.8 0c0-.9.7-2 2.3-3.6Z" fill="currentColor" stroke="none" />
  </Svg>
)
const IconBrush = (p) => (
  <Svg {...p}>
    <path d="M20.7 3.3c-2.6.6-7 4.6-9.4 7.8l1.6 1.6c3.2-2.4 7.2-6.8 7.8-9.4Z" />
    <path d="M10.2 12.2c-1.3-.3-2.9.2-3.8 1.4-1 1.4-.7 3.3-2.9 4.6 1.5 1 4.9 1.6 6.7-.2 1.1-1.1 1.5-2.6 1.2-3.9" />
  </Svg>
)
const IconEraser = (p) => (
  <Svg {...p}>
    <path d="m8 20 -4.3-4.3a2 2 0 0 1 0-2.8L13 3.6a2 2 0 0 1 2.8 0l4.6 4.6a2 2 0 0 1 0 2.8L11.3 20" />
    <path d="M6.4 11 13 17.6" />
    <path d="M8 20h13" />
  </Svg>
)
const IconUndo = (p) => (
  <Svg {...p}>
    <path d="M4 9h10a6 6 0 0 1 0 12h-3" />
    <path d="m8 5-4 4 4 4" />
  </Svg>
)
const IconRedo = (p) => (
  <Svg {...p}>
    <path d="M20 9H10a6 6 0 0 0 0 12h3" />
    <path d="m16 5 4 4-4 4" />
  </Svg>
)
const IconTrash = (p) => (
  <Svg {...p}>
    <path d="M4 6h16" />
    <path d="M9 6V4h6v2" />
    <path d="M6.5 6 8 20h8l1.5-14" />
  </Svg>
)
const IconSave = (p) => (
  <Svg {...p}>
    <path d="M12 3v11" />
    <path d="m7.5 10.5 4.5 4 4.5-4" />
    <path d="M4 17v2.5A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5V17" />
  </Svg>
)
const IconBack = (p) => (
  <Svg {...p}>
    <path d="m14 5-7 7 7 7" />
  </Svg>
)

// ------------------------------------------------------------ small pieces
function ToolButton({ active, onClick, label, children, danger = false }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className={
        'flex h-12 min-w-12 shrink-0 flex-col items-center justify-center rounded-2xl px-2 ' +
        'transition-all duration-200 active:translate-y-1 active:shadow-none ' +
        (active
          ? 'scale-105 bg-gradient-to-b from-pt-sun to-pt-gold text-pt-deep shadow-chunky-sm ring-2 ring-white/80 animate-wigglepop'
          : danger
            ? 'bg-white/15 text-white shadow-chunky-sm hover:bg-white/25'
            : 'bg-white/15 text-white shadow-chunky-sm hover:bg-white/25')
      }
    >
      {children}
      <span className="mt-0.5 text-[10px] font-bold leading-none">{label}</span>
    </button>
  )
}

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.7,
        dur: 2.4 + Math.random() * 1.6,
        color: ['#FFC300', '#E11D2E', '#0B7A3B', '#1E44C9', '#FFFFFF', '#FF5DA2'][i % 6],
        w: 8 + Math.random() * 8,
        h: 12 + Math.random() * 10,
        round: Math.random() > 0.5,
      })),
    []
  )
  return (
    <div className="pointer-events-none fixed inset-0 z-[70] overflow-hidden">
      {pieces.map((c, i) => (
        <span
          key={i}
          className="absolute top-0 animate-confetti"
          style={{
            left: `${c.left}%`,
            width: c.w,
            height: c.h,
            background: c.color,
            borderRadius: c.round ? '9999px' : '3px',
            animationDelay: `${c.delay}s`,
            animationDuration: `${c.dur}s`,
          }}
        />
      ))}
    </div>
  )
}

// ================================================================== studio
export default function ColoringStudio({ page, initialPaint, onOpenGallery }) {
  const [paletteId, setPaletteId] = useState('portugal')
  const [color, setColor] = useState('#E11D2E')
  const [tool, setTool] = useState('fill')
  const [size, setSize] = useState(16)
  const [canUndo, setCanUndo] = useState(false)
  const [canRedo, setCanRedo] = useState(false)
  const [saveData, setSaveData] = useState(null)
  const [askClear, setAskClear] = useState(false)
  const [boardSize, setBoardSize] = useState({ w: 0, h: 0 })

  const toolRef = useRef({ tool: 'fill', color: '#E11D2E', size: 16 })
  const apiRef = useRef(null)
  const stageRef = useRef(null)

  useEffect(() => {
    toolRef.current = { tool, color, size }
  }, [tool, color, size])

  // Fit the 1000x1250 board inside the stage area, preserving aspect.
  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const fit = () => {
      const pad = 8
      const aw = el.clientWidth - pad * 2
      const ah = el.clientHeight - pad * 2
      const s = Math.min(aw / 1000, ah / 1250)
      setBoardSize({ w: Math.max(0, Math.floor(1000 * s)), h: Math.max(0, Math.floor(1250 * s)) })
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    window.addEventListener('resize', fit)
    window.addEventListener('orientationchange', fit)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', fit)
      window.removeEventListener('orientationchange', fit)
    }
  }, [])

  const palette = PALETTES.find((p) => p.id === paletteId)
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)

  const handleSave = () => {
    const url = apiRef.current?.exportPNG()
    if (url) setSaveData(url)
  }

  const handleShare = async () => {
    try {
      const blob = await (await fetch(saveData)).blob()
      const file = new File([blob], `ayaan-${page.id}.png`, { type: 'image/png' })
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: "Ayaan's Masterpiece" })
      }
    } catch {
      /* user closed the sheet — fine */
    }
  }

  const canShare = typeof navigator !== 'undefined' && !!navigator.canShare

  return (
    <div className="h-app safe-top flex flex-col bg-gradient-to-b from-pt-wine via-pt-deep to-[#1a4a2e]">
      {/* ------------------------------------------------ header */}
      <header className="flex items-center gap-2 px-3 pb-1.5 pt-2">
        <button
          onClick={() => onOpenGallery(apiRef.current?.getPaintDataURL())}
          aria-label="Pick another picture"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white shadow-chunky-sm transition-all active:translate-y-1 active:shadow-none"
        >
          <Svg className="h-6 w-6">
            <rect x="3.5" y="3.5" width="7" height="7" rx="2" />
            <rect x="13.5" y="3.5" width="7" height="7" rx="2" />
            <rect x="3.5" y="13.5" width="7" height="7" rx="2" />
            <rect x="13.5" y="13.5" width="7" height="7" rx="2" />
          </Svg>
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-lg font-extrabold leading-tight text-white drop-shadow-sm">
            {page.title} {page.emoji}
          </h1>
          <p className="-mt-1 truncate text-[11px] font-semibold text-pt-sun/90">
            Ayaan&apos;s Hero Studio — let&apos;s color!
          </p>
        </div>
        <button
          onClick={() => apiRef.current?.undo()}
          disabled={!canUndo}
          aria-label="Undo"
          className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-white shadow-chunky-sm transition-all active:translate-y-1 active:shadow-none disabled:opacity-30 disabled:shadow-none"
        >
          <IconUndo className="h-6 w-6" />
        </button>
        <button
          onClick={() => apiRef.current?.redo()}
          disabled={!canRedo}
          aria-label="Redo"
          className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-white shadow-chunky-sm transition-all active:translate-y-1 active:shadow-none disabled:opacity-30 disabled:shadow-none"
        >
          <IconRedo className="h-6 w-6" />
        </button>
        <button
          onClick={handleSave}
          className="flex h-11 items-center gap-1.5 rounded-2xl bg-gradient-to-b from-pt-sun to-pt-gold px-3 font-extrabold text-pt-deep shadow-chunky-sm transition-all active:translate-y-1 active:shadow-none"
        >
          <IconSave className="h-5 w-5" />
          <span className="hidden text-sm sm:inline">Save</span>
        </button>
      </header>

      {/* ------------------------------------------------ canvas stage */}
      <main ref={stageRef} className="relative min-h-0 flex-1">
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="paper overflow-hidden rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.45)] ring-4 ring-white/25"
            style={{ width: boardSize.w, height: boardSize.h }}
          >
            {boardSize.w > 0 && (
              <CanvasBoard
                key={page.id}
                page={page}
                initialPaint={initialPaint}
                toolRef={toolRef}
                apiRef={apiRef}
                onHistoryChange={(u, r) => {
                  setCanUndo(u)
                  setCanRedo(r)
                }}
              />
            )}
          </div>
        </div>
      </main>

      {/* ------------------------------------------------ bottom panel */}
      <footer className="safe-bottom shrink-0 bg-black/25 px-2 pt-1.5 backdrop-blur-sm">
        {/* palette tabs */}
        <div className="flex justify-center gap-1.5 pb-1.5">
          {PALETTES.map((p) => (
            <button
              key={p.id}
              onClick={() => setPaletteId(p.id)}
              className={
                'rounded-full px-3 py-1 text-[11px] font-extrabold transition-all duration-200 ' +
                (paletteId === p.id
                  ? 'scale-105 bg-gradient-to-r from-pt-sun to-pt-gold text-pt-deep shadow-chunky-sm'
                  : 'bg-white/12 text-white/85 hover:bg-white/20')
              }
            >
              {p.emoji} {p.name}
            </button>
          ))}
        </div>

        {/* color chips */}
        <div className="scrollbar-hide -mx-2 flex items-center gap-2 overflow-x-auto px-3 pb-2">
          {palette.colors.map((c) => (
            <button
              key={c}
              onClick={() => setColor(c)}
              aria-label={`Color ${c}`}
              className={
                'h-10 w-10 shrink-0 rounded-full border-4 transition-all duration-200 ' +
                (color === c
                  ? 'scale-125 border-white shadow-glow'
                  : 'border-white/30 hover:scale-110')
              }
              style={{ background: c }}
            />
          ))}
          {/* custom rainbow picker */}
          <label
            aria-label="Custom color"
            className={
              'relative h-10 w-10 shrink-0 cursor-pointer rounded-full border-4 transition-all duration-200 ' +
              (!palette.colors.includes(color)
                ? 'scale-125 border-white shadow-glow'
                : 'border-white/30 hover:scale-110')
            }
            style={{
              background:
                'conic-gradient(#FF4D4D, #FF8A00, #FFD400, #7ED321, #00B8A9, #2D9CDB, #B620E0, #FF5DA2, #FF4D4D)',
            }}
          >
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
            <span className="absolute inset-0 flex items-center justify-center text-sm font-black text-white drop-shadow">
              +
            </span>
          </label>
        </div>

        {/* brush size (only for brush / eraser) */}
        <div
          className={
            'overflow-hidden transition-all duration-300 ' +
            (tool === 'fill' ? 'max-h-0 opacity-0' : 'max-h-12 opacity-100')
          }
        >
          <div className="flex items-center gap-3 px-2 pb-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-white/80" />
            <input
              type="range"
              min="6"
              max="56"
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="fat-slider w-full"
              aria-label="Brush size"
            />
            <span
              className="shrink-0 rounded-full border-2 border-white/70"
              style={{
                width: Math.max(10, size * 0.6),
                height: Math.max(10, size * 0.6),
                background: tool === 'eraser' ? '#fff' : color,
              }}
            />
          </div>
        </div>

        {/* tools */}
        <div className="flex items-stretch justify-center gap-2 pb-2">
          <ToolButton active={tool === 'fill'} onClick={() => setTool('fill')} label="Fill">
            <IconFill className="h-6 w-6" />
          </ToolButton>
          <ToolButton active={tool === 'brush'} onClick={() => setTool('brush')} label="Brush">
            <IconBrush className="h-6 w-6" />
          </ToolButton>
          <ToolButton active={tool === 'eraser'} onClick={() => setTool('eraser')} label="Eraser">
            <IconEraser className="h-6 w-6" />
          </ToolButton>
          <div className="mx-1 w-px bg-white/20" />
          <ToolButton onClick={() => setAskClear(true)} label="Clear" danger>
            <IconTrash className="h-6 w-6" />
          </ToolButton>
        </div>
      </footer>

      {/* ------------------------------------------------ clear confirm */}
      {askClear && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-6 backdrop-blur-sm">
          <div className="animate-pop-in w-full max-w-xs rounded-3xl bg-white p-5 text-center shadow-2xl">
            <div className="text-4xl">🧽</div>
            <h2 className="mt-2 text-xl font-extrabold text-pt-deep">Start fresh?</h2>
            <p className="mt-1 text-sm font-semibold text-gray-500">
              All the coloring will be wiped clean. You can still press Undo after!
            </p>
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => setAskClear(false)}
                className="flex-1 rounded-2xl bg-gray-200 py-3 font-extrabold text-gray-700 transition-all active:translate-y-1"
              >
                Keep it
              </button>
              <button
                onClick={() => {
                  apiRef.current?.clearAll()
                  setAskClear(false)
                }}
                className="flex-1 rounded-2xl bg-pt-red py-3 font-extrabold text-white shadow-chunky-sm transition-all active:translate-y-1 active:shadow-none"
              >
                Clear it!
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------ save modal */}
      {saveData && (
        <>
          <Confetti />
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm">
            <div className="animate-pop-in flex max-h-full w-full max-w-sm flex-col rounded-3xl bg-white p-4 shadow-2xl">
              <h2 className="text-center text-xl font-extrabold text-pt-deep">
                🏆 What a masterpiece!
              </h2>
              <div className="mt-3 min-h-0 flex-1 overflow-auto rounded-2xl border-4 border-pt-gold/60">
                <img src={saveData} alt="Your colored masterpiece" className="w-full" />
              </div>
              {isIOS && (
                <p className="mt-2 text-center text-[11px] font-bold text-gray-500">
                  Tip: press &amp; hold the picture → “Add to Photos” 📸
                </p>
              )}
              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => setSaveData(null)}
                  className="flex-1 rounded-2xl bg-gray-200 py-3 font-extrabold text-gray-700 transition-all active:translate-y-1"
                >
                  Back
                </button>
                {canShare && (
                  <button
                    onClick={handleShare}
                    className="flex-1 rounded-2xl bg-pt-green py-3 font-extrabold text-white shadow-chunky-sm transition-all active:translate-y-1 active:shadow-none"
                  >
                    Share
                  </button>
                )}
                <a
                  href={saveData}
                  download={`ayaan-${page.id}.png`}
                  className="flex flex-1 items-center justify-center rounded-2xl bg-gradient-to-b from-pt-sun to-pt-gold py-3 font-extrabold text-pt-deep shadow-chunky-sm transition-all active:translate-y-1 active:shadow-none"
                >
                  Download
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
