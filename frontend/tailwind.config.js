/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        terracotta: {
          50: '#FDF7F4',
          100: '#FAEEE8',
          200: '#F5D8CC',
          300: '#ECBCAB',
          400: '#DD957E',
          500: '#C85A32', // Primary Brand Terracotta
          600: '#B64A25',
          700: '#96391A',
          800: '#7A2F18',
          900: '#642918',
        },
        parchment: {
          50: '#FDFBF7',  // Primary App Background
          100: '#FAF6EE',
          200: '#F3ECDE',
          300: '#EADEC9',
          400: '#DCCAB0',
        },
        saffron: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#D97706', // Warm Indian Saffron
          600: '#B45309',
        },
        forest: {
          50: '#F0FDF4',
          600: '#2E7D32',
          700: '#1B5E20',
          800: '#194D25',
          900: '#0F3017', // Heritage Leaf Accent
        }
      },
      fontFamily: {
        serif: ['Merriweather', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'craft': '0 4px 20px -2px rgba(182, 74, 37, 0.08)',
        'craft-hover': '0 10px 25px -3px rgba(182, 74, 37, 0.16)',
      }
    },
  },
  plugins: [],
}
