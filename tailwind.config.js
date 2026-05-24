/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          950: '#09090b',
          900: '#121214',
          800: '#1a1a1e',
          700: '#27272a',
          600: '#3f3f46',
          500: '#71717a',
        },
        gold: {
          50: '#fdfdf2',
          100: '#fcf8d4',
          200: '#faf0a2',
          300: '#f6e264',
          400: '#efca2c',
          500: '#d9a614', // Core premium gold
          600: '#b8810b',
          700: '#94610b',
          800: '#764a0f',
          900: '#623d12',
          950: '#382006',
        },
        emerald: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981', // core emerald
          600: '#059669',
          700: '#047857',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        }
      }
    },
  },
  plugins: [],
}
