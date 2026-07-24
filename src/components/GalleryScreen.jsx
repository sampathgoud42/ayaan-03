import { useEffect, useRef } from 'react'
import { PAGES } from '../lib/artworks.js'
import { ART_W, ART_H, drawPage } from '../lib/artlib.js'

// One gallery tile: renders the page's line art (plus any saved coloring)
// onto a small canvas.
function PageThumb({ page, savedPaint }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const scale = 180 / ART_W
    canvas.width = 180
    canvas.height = Math.round(ART_H * scale)
    const ctx = canvas.getContext('2d')

    const render = () => {
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      if (savedPaint) {
        const img = new Image()
        img.onload = () => {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
          drawPage(ctx, page, scale)
        }
        img.src = savedPaint
      } else {
        drawPage(ctx, page, scale)
      }
    }
    render()
    if (document.fonts?.ready) document.fonts.ready.then(render)
  }, [page, savedPaint])

  return <canvas ref={ref} className="w-full rounded-xl" />
}

export default function GalleryScreen({ paintStore, currentId, onPick, onBack, leaving }) {
  return (
    <div
      className={
        'h-app safe-top flex flex-col bg-gradient-to-b from-pt-wine via-pt-deep to-[#0E3B22] transition-all duration-500 ' +
        (leaving ? 'opacity-0' : 'opacity-100')
      }
    >
      <header className="flex items-center gap-3 px-4 pb-2 pt-3">
        <button
          onClick={onBack}
          aria-label="Back to welcome"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white shadow-chunky-sm transition-all active:translate-y-1 active:shadow-none"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
            <path d="m14 5-7 7 7 7" />
          </svg>
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="text-xl font-extrabold leading-tight text-white drop-shadow-sm">
            Pick a Picture! 🎨
          </h1>
          <p className="-mt-0.5 text-[11px] font-semibold text-pt-sun/90">
            20 hero pages to color, Ayaan!
          </p>
        </div>
      </header>

      <div className="scrollbar-hide min-h-0 flex-1 overflow-y-auto px-3 pb-6">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {PAGES.map((page, i) => {
            const started = paintStore.has(page.id)
            const active = page.id === currentId
            return (
              <button
                key={page.id}
                onClick={() => onPick(page.id)}
                className={
                  'animate-pop-in rounded-2xl bg-white p-2 text-left shadow-chunky-sm transition-all duration-200 hover:scale-[1.03] active:translate-y-1 active:shadow-none ' +
                  (active ? 'ring-4 ring-pt-gold' : 'ring-1 ring-black/10')
                }
                style={{ animationDelay: `${Math.min(i * 0.03, 0.5)}s` }}
              >
                <div className="relative">
                  <PageThumb page={page} savedPaint={paintStore.get(page.id)} />
                  {started && (
                    <span className="absolute right-1 top-1 rounded-full bg-pt-green px-2 py-0.5 text-[10px] font-black text-white shadow">
                      ✓ started
                    </span>
                  )}
                </div>
                <div className="mt-1.5 flex items-center justify-between px-1">
                  <span className="truncate text-sm font-extrabold text-pt-deep">
                    {page.title}
                  </span>
                  <span className="text-base">{page.emoji}</span>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
