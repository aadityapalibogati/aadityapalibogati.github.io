/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        /* "espresso" is the brand's DEEP NAVY token (kept from the original
           design system so every component class stays consistent). */
        espresso: {
          50: '#f4f7fb',
          100: '#e7edf6',
          200: '#ccd9ec',
          300: '#a6bcd9',
          400: '#7b96c1',
          500: '#5a77a8',
          600: '#465e8c',
          700: '#3a4d72',
          800: '#2c3c5b',
          900: '#1a2943',
          950: '#0b1728',
        },
        cream: {
          DEFAULT: '#faf6ef', /* warm ivory / beige-white */
          soft: '#f5efe4',
          deep: '#efe6d6',
        },
        caramel: {
          DEFAULT: '#b0824a', /* warm bronze */
          light: '#d3a86c',
          dark: '#8f6535',
        },
        gold: {
          DEFAULT: '#d4af37',
          light: '#ecd27e',
          dark: '#b08f2b',
        },
        mocha: '#1c2942',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        accent: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(11, 23, 40, 0.16)',
        card: '0 18px 50px -20px rgba(11, 23, 40, 0.35)',
        glow: '0 0 0 1px rgba(212, 175, 55, 0.35), 0 12px 40px -16px rgba(212, 175, 55, 0.55)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-16px) rotate(3deg)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-26px)' },
        },
        'dust-drift': {
          '0%': { transform: 'translate3d(0, -8vh, 0)', opacity: '0' },
          '12%': { opacity: '0.6' },
          '88%': { opacity: '0.45' },
          '100%': { transform: 'translate3d(34px, 108vh, 0)', opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 9s ease-in-out infinite',
        'dust-drift': 'dust-drift linear infinite',
        shimmer: 'shimmer 2.4s linear infinite',
        'pulse-ring': 'pulse-ring 1.8s ease-out infinite',
        wiggle: 'wiggle 2.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
