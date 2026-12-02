import type { Config } from 'tailwindcss';

/**
 * Identidade La Fratelli Pizza (Instagram @lafratelli.pizza):
 * vinho do selo, creme do letreiro e dourado dos destaques, sobre um fundo noite avinhado.
 * Layout no modelo escolhido pelo cliente.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        noite: { DEFAULT: '#170A0D', 2: '#221014', 3: '#2D161B', line: '#45232B' },
        vinho: { DEFAULT: '#9E2536', deep: '#7C1B2B', selo: '#8E2433', vivo: '#DB4A5E' },
        ouro: { DEFAULT: '#EFBF6E', soft: '#F6D49A' },
        creme: { DEFAULT: '#F7E8D0' },
        bandeira: { verde: '#0E8C4A', branco: '#F7F4EE', vermelho: '#CD2C37' },
      },
      fontFamily: {
        // letreiro do logotipo: serifada pesada e arredondada
        display: ['"Fraunces Variable"', 'Georgia', 'serif'],
        brush: ['"Kaushan Script"', 'cursive'],
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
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
