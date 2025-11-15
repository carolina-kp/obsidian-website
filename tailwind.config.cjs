/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        logo: ['"TAN Meringue"', 'serif'],
      },
      keyframes: {
        'bottle-float': {
          '0%': { transform: 'translateY(0) rotate(-3deg)' },
          '50%': { transform: 'translateY(-10px) rotate(3deg)' },
          '100%': { transform: 'translateY(0) rotate(-3deg)' }
        },
        'bottle-glow': {
          '0%, 100%': { opacity: '0.15', transform: 'scale(1)' },
          '50%': { opacity: '0.35', transform: 'scale(1.08)' }
        }
      },
      animation: {
        'bottle-float': 'bottle-float 7s ease-in-out infinite',
        'bottle-glow': 'bottle-glow 5s ease-in-out infinite'
      }
    },
  },
  plugins: [],
};

