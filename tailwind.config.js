/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eef2ff',
          100: '#dfe6ff',
          200: '#c4d0ff',
          300: '#9db1ff',
          400: '#7289fb',
          500: '#4c63f2',
          600: '#3a4ce6',
          700: '#2f3cca',
          800: '#2a35a4',
          900: '#1b245e',
          950: '#0b1230',
        },
        royal: {
          50: '#f3f1ff',
          100: '#ebe6ff',
          200: '#d9d0ff',
          300: '#bdabff',
          400: '#9b7dff',
          500: '#7c4dff',
          600: '#6d2ff5',
          700: '#5f1fe0',
          800: '#4f1bb8',
          900: '#421a95',
        },
        gold: {
          300: '#fcd97f',
          400: '#f9c74f',
          500: '#f5b942',
          600: '#e09e22',
        },
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 30px -12px rgba(11, 18, 48, 0.35)',
        glow: '0 0 40px -8px rgba(124, 77, 255, 0.55)',
      },
      keyframes: {
        floaty: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
        pop: {
          '0%': { transform: 'scale(0.6)', opacity: '0' },
          '70%': { transform: 'scale(1.08)', opacity: '1' },
          '100%': { transform: 'scale(1)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(24px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        drawline: {
          '0%': { strokeDashoffset: '400' },
          '100%': { strokeDashoffset: '0' },
        },
        confetti: {
          '0%': { transform: 'translateY(0) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(220px) rotate(540deg)', opacity: '0' },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        shimmer: 'shimmer 1.6s linear infinite',
        pop: 'pop .45s cubic-bezier(.2,.9,.3,1.4) both',
        slideUp: 'slideUp .5s ease both',
        drawline: 'drawline 1.4s ease forwards',
        confetti: 'confetti 1.4s ease-in forwards',
      },
    },
  },
  plugins: [],
};
