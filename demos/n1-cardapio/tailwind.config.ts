import type { Config } from 'tailwindcss';

/** Cardápio digital Pizzaria & Choperia Nº 1 — verde do logotipo sobre papel creme. */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        verde: { DEFAULT: '#1D3118', 2: '#26401F', claro: '#E7EDE3' },
        papel: { DEFAULT: '#F5F1E8', 2: '#EDE6D8' },
        tinta: { DEFAULT: '#1B1814', 2: '#4C463E', 3: '#857D72' },
        linha: '#E0D8C8',
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
        slab: ['"Roboto Slab Variable"', 'Georgia', 'serif'],
      },
    },
  },
} satisfies Config;
