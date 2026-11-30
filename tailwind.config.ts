import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111111',
        graphite: { DEFAULT: '#202020', 2: '#2a2a2a', 3: '#353535' },
        wine: { DEFAULT: '#791F2B', deep: '#5c1520', bright: '#9a2a39' },
        gold: { DEFAULT: '#C6A36A', soft: '#d9bf92', dim: '#8f7449' },
        cream: { DEFAULT: '#F3EBDD', 2: '#e8ddca', muted: '#b9b1a3' },
      },
      fontFamily: {
        display: ['"Bodoni Moda Variable"', '"Bodoni Fallback"', 'serif'],
        sans: ['"Manrope Variable"', '"Manrope Fallback"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        eyebrow: ['0.72rem', { lineHeight: '1', letterSpacing: '0.32em' }],
      },
      maxWidth: { content: '86rem' },
      transitionTimingFunction: { lux: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        shimmer: { '100%': { transform: 'translateX(100%)' } },
        rise: { from: { transform: 'translateY(105%)' }, to: { transform: 'translateY(0)' } },
        'fade-up': { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        shimmer: 'shimmer 1.6s infinite',
        rise: 'rise 1.1s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-up': 'fade-up 1s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 1.2s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
} satisfies Config;
