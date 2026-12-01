import type { Config } from 'tailwindcss';
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#07070A',
        night: '#0E0E13',
        steel: '#17171F',
        fire: '#FF5A1F',
        ember: '#FF1F3D',
        volt: '#FFC21A',
        neon: '#FF2E88',
        bone: '#F4EFE8',
      },
      fontFamily: {
        display: ['Anton', 'Impact', 'Haettenschweiler', 'sans-serif'],
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        marquee: { to: { transform: 'translateX(-50%)' } },
        drift: { '0%,100%': { transform: 'translate(0,0) scale(1)' }, '50%': { transform: 'translate(6%,-4%) scale(1.15)' } },
        pulsering: { '0%': { transform: 'scale(1)', opacity: '0.7' }, '100%': { transform: 'scale(1.9)', opacity: '0' } },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        drift: 'drift 18s ease-in-out infinite',
        pulsering: 'pulsering 2.2s cubic-bezier(0.2,0.7,0.3,1) infinite',
      },
    },
  },
} satisfies Config;
