/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          primary: '#050B12',
          secondary: '#07111A',
        },
        panel: '#111827',
        accent: {
          primary: '#39C6E0',
          secondary: '#A6E6F2',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#BFC7CD',
        },
        border: 'rgba(57,198,224,0.25)',
        status: {
          success: '#2DD4BF',
          warning: '#F59E0B',
          critical: '#EF4444',
        }
      },
      fontFamily: {
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(0%)' },
          '100%': { transform: 'translateY(50%)' },
        },
        'pulse-left': {
          '0%': { transform: 'translateX(0)', opacity: '1' },
          '100%': { transform: 'translateX(-160px)', opacity: '0' },
        },
        'pulse-right': {
          '0%': { transform: 'translateX(0)', opacity: '1' },
          '100%': { transform: 'translateX(160px)', opacity: '0' },
        }
      }
    },
  },
  plugins: [],
}
