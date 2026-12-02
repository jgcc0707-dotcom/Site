import type { Config } from 'tailwindcss';

/** A cor da marca vem das configurações da loja (variável CSS --brand), editável no painel. */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: 'rgb(var(--brand) / <alpha-value>)', deep: 'rgb(var(--brand-deep) / <alpha-value>)', soft: 'rgb(var(--brand-soft) / <alpha-value>)' },
        accent: { DEFAULT: '#F2B632', soft: '#FCEFCB' },
        paper: { DEFAULT: '#F6F1EA', 2: '#EFE7DC' },
        ink: { DEFAULT: '#1A0F0E', 2: '#4A3D3B', 3: '#857876' },
        line: '#E6DCCF',
        ok: '#1E7F48',
      },
      fontFamily: {
        sans: ['"Schibsted Grotesk Variable"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(26,15,14,0.04), 0 8px 24px -16px rgba(26,15,14,0.18)',
        lift: '0 2px 4px rgba(26,15,14,0.05), 0 18px 40px -18px rgba(26,15,14,0.35)',
        bar: '0 -1px 0 #E6DCCF, 0 -10px 30px -16px rgba(26,15,14,0.25)',
      },
      keyframes: {
        pop: { '0%': { transform: 'scale(.6)' }, '60%': { transform: 'scale(1.2)' }, '100%': { transform: 'scale(1)' } },
        shimmer: { '100%': { transform: 'translateX(100%)' } },
        rise: { from: { opacity: '0', transform: 'translateY(10px)' }, to: { opacity: '1', transform: 'none' } },
      },
      animation: { pop: 'pop .35s ease-out', rise: 'rise .5s cubic-bezier(.2,.8,.2,1) both' },
    },
  },
} satisfies Config;
