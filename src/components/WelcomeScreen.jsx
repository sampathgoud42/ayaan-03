import AyaanPortrait from './AyaanPortrait.jsx'

function WebCorner({ className }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" stroke="currentColor" strokeWidth="3">
      <path d="M 0 0 L 190 190" />
      <path d="M 0 0 L 200 120" />
      <path d="M 0 0 L 120 200" />
      <path d="M 0 0 L 200 44" />
      <path d="M 0 0 L 44 200" />
      <path d="M 70 0 Q 66 66 0 70" />
      <path d="M 130 0 Q 122 122 0 130" />
      <path d="M 190 0 Q 178 178 0 190" />
    </svg>
  )
}

function FloatBall({ className }) {
  return (
    <svg viewBox="0 0 60 60" className={className}>
      <circle cx="30" cy="30" r="27" fill="#fff" stroke="#22223b" strokeWidth="2.5" />
      <path d="M 30 21 l 8.5 6.2 -3.2 10 -10.6 0 -3.2 -10 Z" fill="#22223b" />
      <g stroke="#22223b" strokeWidth="1.8">
        <path d="M 30 21 L 30 9" />
        <path d="M 38.5 27.2 L 50 23.5" />
        <path d="M 35.3 37.2 L 42 47" />
        <path d="M 24.7 37.2 L 18 47" />
        <path d="M 21.5 27.2 L 10 23.5" />
      </g>
    </svg>
  )
}

export default function WelcomeScreen({ onStart, leaving }) {
  return (
    <div
      className={
        'h-app relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-pt-wine via-pt-deep to-[#0E3B22] px-5 transition-all duration-500 ' +
        (leaving ? 'scale-110 opacity-0' : 'opacity-100')
      }
    >
      {/* ambient glows */}
      <div className="pointer-events-none absolute -top-28 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-pt-gold/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-pt-green/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-1/3 h-72 w-72 rounded-full bg-pt-red/25 blur-3xl" />

      {/* webs + floaters */}
      <WebCorner className="pointer-events-none absolute left-0 top-0 h-40 w-40 text-white/15" />
      <WebCorner className="pointer-events-none absolute bottom-0 right-0 h-44 w-44 rotate-180 text-white/15" />
      <FloatBall className="pointer-events-none absolute left-4 top-[12%] h-12 w-12 animate-floaty opacity-80" />
      <FloatBall className="pointer-events-none absolute right-6 bottom-[14%] h-9 w-9 animate-floaty2 opacity-60" />
      <div className="pointer-events-none absolute right-8 top-[9%] animate-sway text-3xl opacity-80" style={{ transformOrigin: 'top center' }}>
        🕷
      </div>
      <div className="pointer-events-none absolute left-8 bottom-[10%] animate-floaty2 text-2xl opacity-70">⭐</div>

      {/* portrait card */}
      <div className="animate-pop-in relative w-full max-w-[340px] sm:max-w-[360px]">
        <div className="rounded-[2rem] bg-gradient-to-b from-[#FFF8EC] to-[#FFE9C4] p-2.5 shadow-[0_18px_50px_rgba(0,0,0,0.5)] ring-4 ring-pt-gold/70">
          <AyaanPortrait className="w-full rounded-[1.55rem]" />
        </div>
        {/* name ribbon */}
        <div className="absolute -bottom-5 left-1/2 -translate-x-1/2">
          <div className="flex items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-pt-sun to-pt-gold px-5 py-2 shadow-chunky">
            <span className="text-xl font-black tracking-wide text-pt-deep">AYAAN</span>
            <span className="rounded-full bg-pt-deep px-2 py-0.5 text-sm font-black text-pt-sun">
              #3
            </span>
          </div>
        </div>
      </div>

      {/* fandom chips */}
      <div className="mt-9 flex flex-wrap items-center justify-center gap-2 animate-fade-up" style={{ animationDelay: '0.18s' }}>
        <span className="rounded-full bg-white/12 px-3.5 py-1.5 text-xs font-bold text-white ring-1 ring-white/25">
          ⚽ CR7 Superfan
        </span>
        <span className="rounded-full bg-white/12 px-3.5 py-1.5 text-xs font-bold text-white ring-1 ring-white/25">
          Força Portugal 🇵🇹
        </span>
        <span className="rounded-full bg-white/12 px-3.5 py-1.5 text-xs font-bold text-white ring-1 ring-white/25">
          🕷 Spidey Mode
        </span>
      </div>

      {/* CTA */}
      <div className="mt-6 animate-fade-up" style={{ animationDelay: '0.32s' }}>
        <div className="animate-heartbeat">
          <button
            onClick={onStart}
            className="btn-shimmer animate-shimmer rounded-full px-10 py-4 text-2xl font-black text-pt-deep shadow-[0_8px_0_rgba(0,0,0,0.35)] ring-4 ring-white/30 transition-all duration-200 hover:scale-105 active:translate-y-2 active:shadow-none"
          >
            🎨 Start Coloring!
          </button>
        </div>
      </div>

      <p className="absolute bottom-3 left-0 right-0 text-center text-[11px] font-semibold text-white/45 safe-bottom">
        Ronaldo ⚽ meets Spiderman 🕷 — made with ❤ for Ayaan
      </p>
    </div>
  )
}
