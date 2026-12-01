import type { Config } from 'tailwindcss';
// Identidade da Brasita (logo e site atual): vinho, vermelho, amarelo, quase-preto e creme
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        wine: { DEFAULT: '#7F0416', deep: '#5A0310', red: '#A3121F' },
        ink: { DEFAULT: '#140807', 2: '#1F0D0B', 3: '#2A110F' },
        mustard: { DEFAULT: '#F2B632', soft: '#F7CB63' },
        paper: { DEFAULT: '#F3EDE4', 2: '#E9E0D2' },
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Schibsted Grotesk Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
} satisfies Config;
