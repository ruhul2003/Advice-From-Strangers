/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: '#F7F5FA',
          dark: '#18131E',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          dark: '#221B2B',
        },
        ink: {
          primary: '#30263A',
          secondary: '#5E516E',
          'dark-primary': '#F7F5FA',
          'dark-secondary': '#C4B9D2',
        },
        accent: {
          DEFAULT: '#88769F',
          hover: '#73618B',
          deep: '#30263A',
          soft: '#EAE5F0',
          'dark-DEFAULT': '#B5A3CC',
          'dark-hover': '#C6B6DA',
          'dark-soft': '#30263A',
        },
        hairline: {
          DEFAULT: '#E2DCEB',
          dark: '#382D44',
        },
        amberwarn: {
          DEFAULT: '#B07D3C',
          soft: '#F3EEF9',
          'dark-soft': '#2F243B',
        },
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Georgia', 'Cambria', 'serif'],
      },
      borderRadius: {
        card: '14px',
        btn: '10px',
      },
      boxShadow: {
        subtle: '0 1px 3px 0 rgba(17, 24, 39, 0.05), 0 1px 2px -1px rgba(17, 24, 39, 0.03)',
        elevated: '0 10px 28px -6px rgba(17, 24, 39, 0.09), 0 2px 6px -2px rgba(17, 24, 39, 0.04)',
      },
    },
  },
  plugins: [],
};
