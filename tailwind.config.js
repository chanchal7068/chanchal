/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Geomatrix', 'sans-serif'],
        body: ['Geomatrix', 'sans-serif'],
        mono: ['Geomatrix', 'sans-serif'],
      },
      colors: {
        cream: '#F5F0E8',
        charcoal: '#1A1A1A',
        gold: '#C9A84C',
        'gold-light': '#E8C97A',
        'gold-dark': '#9A7A2E',
        muted: '#6B6B6B',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'fade-up': 'fadeUp 0.8s ease forwards',
        'line-draw': 'lineDraw 1.5s ease forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(40px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        lineDraw: {
          from: { strokeDashoffset: '1000' },
          to: { strokeDashoffset: '0' },
        }
      }
    },
  },
  plugins: [],
}
