import type { Config } from 'tailwindcss';

/**
 * Layout no modelo escolhido pelo cliente (pizzaria noturna: preto, vermelho e amarelo),
 * com o logotipo e as cores da bandeira da La Fratelli preservados.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        carvao: { DEFAULT: '#0A0A0A', 2: '#131313', 3: '#1C1C1C', line: '#2B2B2B' },
        fogo: { DEFAULT: '#E0262E', deep: '#B71C22' },
        mel: { DEFAULT: '#F6A821', soft: '#FFBE45' },
        bandeira: { verde: '#0E8C4A', branco: '#F7F4EE', vermelho: '#CD2C37' },
      },
      fontFamily: {
        impact: ['Anton', 'Impact', 'sans-serif'],
        display: ['"Oswald Variable"', 'Oswald', 'sans-serif'],
        brush: ['"Kaushan Script"', 'cursive'],
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
        // logotipo da La Fratelli
        serif: ['"Libre Baskerville"', '"Times New Roman"', 'serif'],
        script: ['Parisienne', 'cursive'],
      },
      keyframes: {
        ember: {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '0' },
          '15%': { opacity: '1' },
          '100%': { transform: 'translateY(-60vh) translateX(4vw) scale(0.3)', opacity: '0' },
        },
      },
      animation: { ember: 'ember linear infinite' },
    },
  },
} satisfies Config;
