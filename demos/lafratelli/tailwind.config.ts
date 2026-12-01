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
        // modelo "delivery noturno": vermelho vivo + amarelo de destaque
        fogo: { DEFAULT: '#D7263D', deep: '#A81B2E' },
        mel: { DEFAULT: '#F4B53F', soft: '#F8CB70' },
      },
      fontFamily: {
        serif: ['"Bodoni Moda Variable"', 'Didot', 'Georgia', 'serif'],
        script: ['Parisienne', 'cursive'],
        brush: ['"Kaushan Script"', 'cursive'],
        poster: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        sans: ['"Archivo Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
} satisfies Config;
