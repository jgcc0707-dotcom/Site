import type { Config } from 'tailwindcss';
// Direção de arte La Fratelli: preto profundo, creme, vermelho italiano (pontual, o vinho do cardápio) e dourado discreto
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        noir: { DEFAULT: '#0E0C0B', 2: '#181513', 3: '#24201D' },
        cream: { DEFAULT: '#F4EDE2', 2: '#EAE0D0', 3: '#D9CCB7' },
        rosso: { DEFAULT: '#7A1A26', bright: '#9E2432' },
        oro: { DEFAULT: '#B89A63', soft: '#D4BC8E' },
      },
      fontFamily: {
        serif: ['"Bodoni Moda Variable"', 'Didot', 'Georgia', 'serif'],
        script: ['Parisienne', 'cursive'],
        sans: ['"Archivo Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
} satisfies Config;
