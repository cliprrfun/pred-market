/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        ink: {
          950: '#07060F',
          900: '#0B0918',
          800: '#120F24',
          700: '#1A1633',
        },
        mint: {
          300: '#6FF4D1',
          400: '#43F5C3',
          500: '#22D3A8',
        },
        grape: {
          400: '#B879FF',
          500: '#A855F7',
          600: '#8B3FE0',
        },
      },
      animation: {
        'float-slow': 'float 18s ease-in-out infinite',
        'float-slower': 'float 26s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3.5s ease-in-out infinite',
        'marquee': 'marquee 40s linear infinite',
        'tremor': 'tremor 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(40px, -30px) scale(1.05)' },
          '66%': { transform: 'translate(-30px, 20px) scale(0.97)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.7' },
          '50%': { opacity: '1' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        tremor: {
          '0%, 100%': { transform: 'scaleY(1)', opacity: '0.4' },
          '50%': { transform: 'scaleY(1.6)', opacity: '0.9' },
        },
      },
    },
  },
  plugins: [],
}
