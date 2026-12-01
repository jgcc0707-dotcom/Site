import type { Config } from 'tailwindcss';
// Paleta extraída do cardápio do Astrud
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Identidade principal (logo e posts do Instagram @astrudpp)
        forest: { DEFAULT: '#15402F', deep: '#0B2A1E', night: '#061A12', light: '#245C44' },
        tangerine: { DEFAULT: '#F78D1F', deep: '#D9740E', soft: '#FBB566' },
        // Campanha Happy Wine (cardápio arlequim)
        cream: { DEFAULT: '#FBF5E6', 2: '#F3EAD3', 3: '#EBDDBC' },
        navy: { DEFAULT: '#16337A', deep: '#0F2457', ink: '#0B1A40' },
        crimson: { DEFAULT: '#E2283E', deep: '#B81D30' },
        sky: '#3E9BDB',
        sun: '#F6C445',
        gold: { DEFAULT: '#C99A3B', soft: '#E3BE6E', dark: '#9C7424' },
      },
      fontFamily: {
        logo: ['"Gilda Display"', 'Georgia', 'serif'],
        menu: ['Marcellus', 'Georgia', 'serif'],
        slab: ['Ultra', 'Rockwell', 'Georgia', 'serif'],
        serif: ['"Crimson Pro Variable"', 'Georgia', 'serif'],
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
} satisfies Config;
