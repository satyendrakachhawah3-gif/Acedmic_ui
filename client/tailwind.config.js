/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#071B3A',
          950: '#040F21',
          900: '#071B3A',
          800: '#0C2854',
          700: '#133770',
          600: '#1C4B94',
        },
        royal: {
          DEFAULT: '#155EEF',
          50: '#EFF4FF',
          100: '#D1E0FF',
          200: '#B2CCFF',
          500: '#2970FF',
          600: '#155EEF',
          700: '#004EEB',
        },
        gold: {
          DEFAULT: '#D9A62E',
          50: '#FDF8EC',
          100: '#FAEECE',
          200: '#F4DA98',
          400: '#E5BC54',
          500: '#D9A62E',
          600: '#B8871B',
          700: '#926812',
        },
        ink: {
          DEFAULT: '#202938',
          muted: '#4B5565',
          subtle: '#697586',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 4px 24px -4px rgba(7, 27, 58, 0.08)',
        card: '0 10px 40px -12px rgba(7, 27, 58, 0.12)',
        glow: '0 0 40px -10px rgba(21, 94, 239, 0.35)',
        gold: '0 12px 32px -8px rgba(217, 166, 46, 0.35)',
      },
      backgroundImage: {
        'grid-navy':
          'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
        'grid-light':
          'linear-gradient(to right, rgba(7,27,58,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(7,27,58,0.04) 1px, transparent 1px)',
      },
      animation: {
        'ken-burns': 'kenBurns 22s ease-in-out infinite alternate',
        'float-slow': 'floatSlow 7s ease-in-out infinite',
      },
      keyframes: {
        kenBurns: {
          '0%': { transform: 'scale(1.0) translate3d(0, 0, 0)' },
          '100%': { transform: 'scale(1.09) translate3d(-1.5%, -1%, 0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
