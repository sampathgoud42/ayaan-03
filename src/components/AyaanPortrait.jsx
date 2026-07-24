// Ghibli-style illustrated portrait of Ayaan — soft warm light, big kind eyes,
// bowl-cut fringe like the reference photo, Portugal #3 kit, his two fandoms
// tucked into the scene (a football and a tiny swinging Spidey).
export default function AyaanPortrait({ className = '' }) {
  return (
    <svg viewBox="0 0 460 520" className={className} role="img" aria-label="Illustration of Ayaan in his number 3 Portugal jersey">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9ED4F2" />
          <stop offset="55%" stopColor="#CBE9F5" />
          <stop offset="100%" stopColor="#FFE9C4" />
        </linearGradient>
        <radialGradient id="sunglow" cx="50%" cy="42%" r="55%">
          <stop offset="0%" stopColor="#FFE9A8" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#FFDD8A" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#FFDD8A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pitch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8FD173" />
          <stop offset="100%" stopColor="#3E9B4F" />
        </linearGradient>
        <linearGradient id="jersey" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E02535" />
          <stop offset="100%" stopColor="#9E0E20" />
        </linearGradient>
        <linearGradient id="hair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3A2718" />
          <stop offset="100%" stopColor="#1E1310" />
        </linearGradient>
      </defs>

      {/* sky */}
      <rect width="460" height="520" fill="url(#sky)" />
      <circle cx="230" cy="210" r="180" fill="url(#sunglow)" />

      {/* clouds */}
      <g fill="#FFFFFF" opacity="0.9">
        <ellipse cx="78" cy="72" rx="34" ry="14" />
        <ellipse cx="102" cy="62" rx="26" ry="12" />
        <ellipse cx="58" cy="62" rx="18" ry="10" />
        <ellipse cx="368" cy="48" rx="30" ry="12" />
        <ellipse cx="390" cy="40" rx="20" ry="10" />
      </g>

      {/* sparkles */}
      <g fill="#FFC300">
        <path d="M 60 150 l 4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4 Z" opacity="0.9" />
        <path d="M 142 96 l 3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 Z" opacity="0.75" />
        <path d="M 332 128 l 3.5 8 8 3.5 -8 3.5 -3.5 8 -3.5 -8 -8 -3.5 8 -3.5 Z" opacity="0.85" />
        <path d="M 412 216 l 3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 Z" opacity="0.7" />
        <path d="M 44 268 l 2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5 Z" opacity="0.7" />
      </g>

      {/* tiny swinging Spidey (top right) */}
      <g>
        <line x1="404" y1="0" x2="404" y2="74" stroke="#E8EDF7" strokeWidth="2.5" />
        <circle cx="404" cy="84" r="9" fill="#D42B2B" />
        <ellipse cx="400.5" cy="83" rx="3.2" ry="4.2" fill="#FFFFFF" />
        <ellipse cx="407.5" cy="83" rx="3.2" ry="4.2" fill="#FFFFFF" />
        <rect x="396" y="92" width="16" height="20" rx="7" fill="#D42B2B" />
        <path d="M 397 108 C 390 114, 388 122, 390 128" stroke="#1E44C9" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M 410 110 C 415 117, 415 124, 412 130" stroke="#1E44C9" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M 396 96 C 390 92, 388 86, 390 80" stroke="#D42B2B" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M 412 98 C 418 96, 421 91, 421 86" stroke="#D42B2B" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>

      {/* pitch hills + little goal */}
      <path d="M 0 356 Q 120 322 260 348 Q 380 368 460 344 L 460 520 L 0 520 Z" fill="url(#pitch)" opacity="0.85" />
      <path d="M 0 396 Q 150 362 300 392 Q 400 410 460 396 L 460 520 L 0 520 Z" fill="url(#pitch)" />
      <g stroke="#FFFFFF" strokeWidth="4" opacity="0.9">
        <line x1="52" y1="352" x2="52" y2="312" />
        <line x1="118" y1="352" x2="118" y2="312" />
        <line x1="50" y1="312" x2="120" y2="312" />
      </g>
      <g stroke="#FFFFFF" strokeWidth="1" opacity="0.35">
        <line x1="58" y1="318" x2="58" y2="350" />
        <line x1="70" y1="318" x2="70" y2="352" />
        <line x1="82" y1="318" x2="82" y2="352" />
        <line x1="94" y1="318" x2="94" y2="352" />
        <line x1="106" y1="318" x2="106" y2="351" />
        <line x1="54" y1="322" x2="117" y2="322" />
        <line x1="54" y1="334" x2="118" y2="334" />
        <line x1="54" y1="345" x2="118" y2="345" />
      </g>

      {/* ------------------------------------------------------- Ayaan */}
      {/* neck */}
      <rect x="212" y="292" width="36" height="52" rx="14" fill="#E8B685" />
      <rect x="212" y="292" width="36" height="26" rx="12" fill="#D9A470" opacity="0.6" />

      {/* jersey */}
      <path
        d="M 108 520 C 108 448 140 398 192 379 C 208 373 214 368 216 342 L 244 342 C 246 368 252 373 268 379 C 320 398 352 448 352 520 Z"
        fill="url(#jersey)"
      />
      {/* sleeve seams */}
      <path d="M 148 520 C 146 462 152 424 170 400" stroke="#7A0C1B" strokeWidth="4" fill="none" opacity="0.55" />
      <path d="M 312 520 C 314 462 308 424 290 400" stroke="#7A0C1B" strokeWidth="4" fill="none" opacity="0.55" />
      {/* green collar */}
      <path d="M 188 352 Q 230 388 272 352 L 280 368 Q 230 406 180 368 Z" fill="#0B7A3B" />
      <path d="M 188 352 Q 230 388 272 352" stroke="#06532C" strokeWidth="3" fill="none" />
      {/* crest + tiny spider — his two teams */}
      <g>
        <circle cx="164" cy="424" r="15" fill="#FFC300" stroke="#0B7A3B" strokeWidth="3.5" />
        <path d="M 164 416 l 2.6 5.4 5.9 .9 -4.3 4.2 1 5.9 -5.2 -2.8 -5.2 2.8 1 -5.9 -4.3 -4.2 5.9 -.9 Z" fill="#9E0E20" />
      </g>
      <g stroke="#16090B" strokeWidth="2.2" strokeLinecap="round">
        <ellipse cx="298" cy="424" rx="5" ry="7.5" fill="#16090B" />
        <line x1="294" y1="419" x2="286" y2="412" />
        <line x1="293" y1="425" x2="284" y2="424" />
        <line x1="294" y1="430" x2="287" y2="437" />
        <line x1="302" y1="419" x2="310" y2="412" />
        <line x1="303" y1="425" x2="312" y2="424" />
        <line x1="302" y1="430" x2="309" y2="437" />
      </g>
      {/* the number 3 */}
      <text
        x="230"
        y="486"
        textAnchor="middle"
        fontFamily='"Baloo 2", "Arial Rounded MT Bold", Arial, sans-serif'
        fontWeight="800"
        fontSize="92"
        fill="#FFC300"
        stroke="#7A0C1B"
        strokeWidth="5"
        paintOrder="stroke"
      >
        3
      </text>

      {/* ears */}
      <ellipse cx="149" cy="234" rx="13" ry="17" fill="#E8B685" />
      <ellipse cx="311" cy="234" rx="13" ry="17" fill="#E8B685" />
      <path d="M 145 230 Q 149 236 146 241" stroke="#C98B5E" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M 315 230 Q 311 236 314 241" stroke="#C98B5E" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* face */}
      <ellipse cx="230" cy="226" rx="80" ry="84" fill="#EDBE93" />
      {/* soft jaw shading */}
      <path d="M 160 262 Q 230 330 300 262 Q 292 306 230 312 Q 168 306 160 262 Z" fill="#E2AF80" opacity="0.35" />

      {/* hair — bowl cut with straight fringe */}
      <path
        d="M 148 252 C 140 168 172 106 230 103 C 288 106 320 168 312 252
           L 303 256 C 303 236 302 222 298 214
           Q 286 200 270 206 Q 254 212 242 203 Q 230 196 216 204 Q 200 212 186 204 Q 170 198 162 214
           C 158 222 157 236 157 256 Z"
        fill="url(#hair)"
      />
      {/* hair shine + warm rim light */}
      <path d="M 172 150 C 186 126 208 114 228 112" stroke="#5A4130" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.8" />
      <path d="M 288 148 C 296 162 300 178 301 194" stroke="#C97B4A" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.55" />

      {/* brows */}
      <path d="M 184 216 Q 198 208 213 213" stroke="#241610" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      <path d="M 247 213 Q 262 208 276 216" stroke="#241610" strokeWidth="5.5" strokeLinecap="round" fill="none" />

      {/* big Ghibli eyes */}
      <g>
        <ellipse cx="199" cy="242" rx="15" ry="17" fill="#FFFFFF" />
        <circle cx="199" cy="244" r="10.5" fill="#5B3A1E" />
        <circle cx="199" cy="244" r="5.6" fill="#1C0F08" />
        <circle cx="195.5" cy="239.5" r="3.6" fill="#FFFFFF" />
        <circle cx="202.5" cy="248" r="1.7" fill="#FFFFFF" opacity="0.9" />
        <path d="M 184 234 Q 199 224 214 234" stroke="#241610" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M 187 258 Q 199 263 211 258" stroke="#D9A470" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.8" />
      </g>
      <g>
        <ellipse cx="261" cy="242" rx="15" ry="17" fill="#FFFFFF" />
        <circle cx="261" cy="244" r="10.5" fill="#5B3A1E" />
        <circle cx="261" cy="244" r="5.6" fill="#1C0F08" />
        <circle cx="257.5" cy="239.5" r="3.6" fill="#FFFFFF" />
        <circle cx="264.5" cy="248" r="1.7" fill="#FFFFFF" opacity="0.9" />
        <path d="M 246 234 Q 261 224 276 234" stroke="#241610" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M 249 258 Q 261 263 273 258" stroke="#D9A470" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.8" />
      </g>

      {/* nose + smile + blush */}
      <path d="M 230 262 Q 226 272 231 276" stroke="#C98B5E" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M 211 289 Q 230 304 249 289" stroke="#A8543C" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M 222 300 Q 230 306 238 300" stroke="#A8543C" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.5" />
      <ellipse cx="170" cy="270" rx="14" ry="8" fill="#F08E77" opacity="0.4" />
      <ellipse cx="290" cy="270" rx="14" ry="8" fill="#F08E77" opacity="0.4" />

      {/* football in front */}
      <ellipse cx="88" cy="506" rx="44" ry="9" fill="#1E5B2E" opacity="0.4" />
      <circle cx="88" cy="466" r="46" fill="#FFFFFF" stroke="#2E2E38" strokeWidth="3" />
      <path d="M 88 452 l 13 9.5 -5 15 -16 0 -5 -15 Z" fill="#2E2E38" />
      <g stroke="#2E2E38" strokeWidth="2.2" fill="none">
        <path d="M 88 452 L 88 432" />
        <path d="M 101 461 L 119 456" />
        <path d="M 96 476 L 108 490" />
        <path d="M 80 476 L 68 490" />
        <path d="M 75 461 L 57 456" />
        <path d="M 70 430 Q 78 424 88 432 Q 98 424 106 430" />
      </g>

      {/* foreground grass blades */}
      <g fill="#2F8542">
        <path d="M 0 520 Q 8 496 14 520 Z" />
        <path d="M 16 520 Q 26 490 34 520 Z" />
        <path d="M 36 520 Q 44 500 52 520 Z" />
        <path d="M 408 520 Q 418 492 428 520 Z" />
        <path d="M 428 520 Q 438 500 448 520 Z" />
      </g>
    </svg>
  )
}
