import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Paleta extraída do logotipo da Tramonti
        ink: '#121110',
        graphite: { DEFAULT: '#1d1a19', 2: '#282423', 3: '#34302e' },
        brand: { DEFAULT: '#9E1B2B', deep: '#7A1220', bright: '#B8243A', brick: '#6E0F1B' }, // vermelho do painel
        basil: { DEFAULT: '#1F4A33', light: '#2E6B4A', bright: '#3F8A5E' }, // verde da moldura
        flame: { DEFAULT: '#E6C84F', soft: '#F0DA82', dim: '#A88F2C' }, // amarelo da chama
        cream: { DEFAULT: '#F5EEE2', 2: '#EADFCC', muted: '#b9b1a3' },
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
