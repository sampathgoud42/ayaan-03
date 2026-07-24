/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'pt-red': '#C1121F',
        'pt-deep': '#7A0C1B',
        'pt-wine': '#4A0410',
        'pt-green': '#046A38',
        'pt-leaf': '#0B8A4B',
        'pt-gold': '#FFC300',
        'pt-sun': '#FFD54A',
        'spidey-red': '#E23636',
        'spidey-blue': '#1E44C9',
        'spidey-navy': '#0B1440',
      },
      fontFamily: {
        display: ['"Baloo 2"', 'ui-rounded', '"Comic Sans MS"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        chunky: '0 6px 0 rgba(0,0,0,0.25)',
        'chunky-sm': '0 4px 0 rgba(0,0,0,0.22)',
        glow: '0 0 24px rgba(255,195,0,0.55)',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(4deg)' },
        },
        floaty2: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(10px) rotate(-5deg)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        wigglepop: {
          '0%': { transform: 'scale(1) rotate(0deg)' },
          '30%': { transform: 'scale(1.18) rotate(-6deg)' },
          '60%': { transform: 'scale(1.08) rotate(5deg)' },
          '100%': { transform: 'scale(1) rotate(0deg)' },
        },
        'pop-in': {
          '0%': { transform: 'scale(0.6) translateY(24px)', opacity: '0' },
          '70%': { transform: 'scale(1.05) translateY(-4px)', opacity: '1' },
          '100%': { transform: 'scale(1) translateY(0)', opacity: '1' },
        },
        'fade-up': {
          '0%': { transform: 'translateY(18px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        heartbeat: {
          '0%, 100%': { transform: 'scale(1)' },
          '12%': { transform: 'scale(1.06)' },
          '24%': { transform: 'scale(1)' },
          '36%': { transform: 'scale(1.05)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        confetti: {
          '0%': { transform: 'translateY(-10vh) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(110vh) rotate(720deg)', opacity: '0.6' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-4deg)' },
          '50%': { transform: 'rotate(5deg)' },
        },
      },
      animation: {
        floaty: 'floaty 5.5s ease-in-out infinite',
        floaty2: 'floaty2 6.5s ease-in-out infinite',
        'spin-slow': 'spin-slow 16s linear infinite',
        wigglepop: 'wigglepop 0.45s ease-out',
        'pop-in': 'pop-in 0.5s cubic-bezier(0.22, 1.4, 0.36, 1) both',
        'fade-up': 'fade-up 0.55s ease-out both',
        heartbeat: 'heartbeat 2.4s ease-in-out infinite',
        shimmer: 'shimmer 2.8s linear infinite',
        confetti: 'confetti 3.2s ease-in forwards',
        sway: 'sway 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
