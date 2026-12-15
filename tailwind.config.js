/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#EEF2F7',
          100: '#DAE2EE',
          200: '#B5C5DC',
          300: '#89A3C7',
          400: '#5D7EAD',
          500: '#355A8E',
          600: '#244270',
          700: '#172B4D',
          800: '#11203B',
          900: '#0B1629',
        },
        accent: {
          50: '#FFF6ED',
          100: '#FFEAD5',
          200: '#FDD2AA',
          300: '#FBB374',
          400: '#F79D45',
          500: '#F28C28',
          600: '#D97212',
          700: '#B4570B',
          800: '#8F440D',
          900: '#73380E',
        },
        brand: {
          50: '#EEF2F7',
          100: '#DAE2EE',
          500: '#F28C28',
          600: '#172B4D',
          700: '#11203B',
          800: '#0B1629',
          900: '#070E1C',
        }
      },
      fontFamily: {
        heading: ['Manrope', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
        serif: ['"Noto Serif"', 'Georgia', 'serif']
      }
    },
  },
  plugins: [],
}
