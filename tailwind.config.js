/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#1F4035',
          50: '#EEF4F0',
          100: '#DDE8DE',
          600: '#315B4C',
          700: '#27503F',
          800: '#1F4035',
          900: '#162E26',
        },
        sage: {
          50: '#F3F7F2',
          100: '#E4EDE3',
          200: '#DDE8DE',
          300: '#C3D5C3',
          400: '#9DB9A0',
          500: '#7A9B80',
          600: '#315B4C',
          700: '#28493D',
        },
        ivory: '#FAF8F2',
        cream: '#F1EEE5',
        terracotta: {
          50: '#FBF1EA',
          100: '#F6E3D6',
          400: '#D6935F',
          500: '#C47B55',
          600: '#A9643F',
          700: '#8A5233',
        },
        ink: '#28332D',
        mutedtext: '#737D73',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        '7.5xl': '84rem',
      },
    },
  },
  plugins: [],
};
