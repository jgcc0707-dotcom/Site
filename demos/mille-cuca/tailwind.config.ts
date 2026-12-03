import type { Config } from 'tailwindcss';
/** Mille Cuca: laranja da marca, verde-escuro, creme e chocolate. Layout inspirado em cafeterias editoriais. */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        laranja: { DEFAULT: '#EE6F1C', deep: '#C9560D', soft: '#FDE7D6' },
        verde: { DEFAULT: '#1E4630', deep: '#143322', soft: '#E3ECE5' },
        creme: { DEFAULT: '#F6EEE3', 2: '#EFE3D3', 3: '#E6D6C1' },
        choco: { DEFAULT: '#4B2E21', 2: '#6E4B3A', 3: '#9A7B6B' },
        linha: '#E2D3BF',
      },
      fontFamily: {
        serif: ['"Playfair Display Variable"', 'Georgia', 'serif'],
        sans: ['"Manrope Variable"', 'system-ui', 'sans-serif'],
        script: ['Yellowtail', 'cursive'],
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
      },
      boxShadow: { card: '0 1px 2px rgba(75,46,33,.05), 0 14px 30px -22px rgba(75,46,33,.35)', lift: '0 2px 6px rgba(75,46,33,.06), 0 26px 50px -26px rgba(75,46,33,.5)' },
      keyframes: {
        rise: { from: { opacity: '0', transform: 'translateY(14px)' }, to: { opacity: '1', transform: 'none' } },
        pop: { '0%': { transform: 'scale(.6)' }, '60%': { transform: 'scale(1.2)' }, '100%': { transform: 'scale(1)' } },
        swap: { from: { opacity: '0', transform: 'translateY(.35em)', filter: 'blur(6px)' }, to: { opacity: '1', transform: 'none', filter: 'none' } },
        cue: { '0%,100%': { transform: 'translateY(0)', opacity: '.4' }, '50%': { transform: 'translateY(6px)', opacity: '1' } },
        pulseRing: { '0%': { boxShadow: '0 0 0 0 rgba(238,111,28,.55)' }, '100%': { boxShadow: '0 0 0 14px rgba(238,111,28,0)' } },
      },
      animation: { rise: 'rise .7s cubic-bezier(.2,.8,.2,1) both', pop: 'pop .35s ease-out', ring: 'pulseRing 1.4s ease-out infinite', swap: 'swap .55s cubic-bezier(.2,.8,.2,1) both', cue: 'cue 1.8s ease-in-out infinite' },
    },
  },
} satisfies Config;
