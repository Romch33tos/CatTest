/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Nunito', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
      colors: {
        cream: '#fff7ef',
        peach: {
          DEFAULT: '#ffd9c2',
          dark: '#f5a97f',
        },
        lavender: {
          DEFAULT: '#e6dcff',
          dark: '#a78bfa',
        },
        ink: '#4a3f3a',
        muted: '#8c7b72',
      },
      boxShadow: {
        card: '0 18px 40px rgba(149, 117, 99, 0.14)',
        soft: '0 10px 26px rgba(149, 117, 99, 0.10)',
      },
      borderRadius: {
        card: '28px',
      },
      keyframes: {
        screenIn: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        gentleSway: {
          '0%, 100%': { transform: 'rotate(-4deg) translateY(0)' },
          '50%': { transform: 'rotate(4deg) translateY(-3px)' },
        },
        imageSoftIn: {
          from: { opacity: '0', transform: 'scale(0.985)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        pawFall: {
          to: { transform: 'translateY(110vh) rotate(360deg)', opacity: '0.2' },
        },
        floatyUp: {
          '0%': { transform: 'translateY(20vh) translateX(0) rotate(0deg)', opacity: '0' },
          '15%': { opacity: '0.55' },
          '85%': { opacity: '0.35' },
          '100%': { transform: 'translateY(-110vh) translateX(20px) rotate(18deg)', opacity: '0' },
        },
      },
      animation: {
        screenIn: 'screenIn 0.6s cubic-bezier(0.33, 1, 0.68, 1)',
        gentleSway: 'gentleSway 3.6s ease-in-out infinite',
        imageSoftIn: 'imageSoftIn 0.9s cubic-bezier(0.33, 1, 0.68, 1)',
        pawFall: 'pawFall linear forwards',
      },
    },
  },
  plugins: [],
}
