import type { Config } from 'tailwindcss';

/** Cardápio digital Brasita — vinho e mostarda da marca, interface clara de app de pedido. */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        fundo: '#F5F0E8',
        tinta: { DEFAULT: '#1A0F0E', 2: '#4A3D3B', 3: '#857876' },
        linha: '#E7DDD0',
        vinho: { DEFAULT: '#7F0416', deep: '#5A0310', soft: '#F7E7E8' },
        mostarda: { DEFAULT: '#F2B632', soft: '#FCEFCB' },
        aberto: '#1E7F48',
      },
      fontFamily: {
        sans: ['"Schibsted Grotesk Variable"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      boxShadow: { barra: '0 -1px 0 #E7DDD0, 0 -8px 24px -12px rgba(26,15,14,0.18)' },
    },
  },
} satisfies Config;
