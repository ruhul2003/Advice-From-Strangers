/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: '#FAF9F6',
          dark: '#141513',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          dark: '#1C1D1A',
        },
        ink: {
          primary: '#20211F',
          secondary: '#777873',
          'dark-primary': '#F2F1EC',
          'dark-secondary': '#9D9E96',
        },
        sage: {
          DEFAULT: '#687B63',
          hover: '#576852',
          soft: '#EEF1EA',
          'dark-DEFAULT': '#82997B',
          'dark-hover': '#93AA8C',
          'dark-soft': '#242922',
        },
        hairline: {
          DEFAULT: '#EAE9E4',
          dark: '#2B2C27',
        },
        amberwarn: {
          DEFAULT: '#D69B54',
          soft: '#FDF6EC',
          'dark-soft': '#2D2418',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', 'serif'],
      },
      borderRadius: {
        card: '14px',
        btn: '10px',
      },
      boxShadow: {
        subtle: '0 1px 3px 0 rgba(32, 33, 31, 0.04), 0 1px 2px -1px rgba(32, 33, 31, 0.03)',
        elevated: '0 8px 24px -6px rgba(32, 33, 31, 0.07), 0 2px 6px -2px rgba(32, 33, 31, 0.04)',
      },
    },
  },
  plugins: [],
};
