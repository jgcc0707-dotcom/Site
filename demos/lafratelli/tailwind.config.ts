import type { Config } from 'tailwindcss';

/**
 * Identidade La Fratelli, extraída do cardápio oficial:
 * fundo vinho, tipografia serifada em caixa-alta, descrições em itálico,
 * molduras de filete branco e a bandeira italiana como assinatura.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        vinho: { DEFAULT: '#761526', deep: '#5B0F1C', ink: '#2A070D' },
        paper: { DEFAULT: '#F5EFE6', 2: '#EBE3D6' },
        ink: { DEFAULT: '#140B0C', soft: '#3A2A2B' },
        bandeira: { verde: '#0E8C4A', branco: '#F7F4EE', vermelho: '#CD2C37' },
      },
      fontFamily: {
        serif: ['"Libre Baskerville"', '"Times New Roman"', 'Georgia', 'serif'],
        script: ['Parisienne', 'cursive'],
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { label: '0.18em' },
    },
  },
} satisfies Config;
