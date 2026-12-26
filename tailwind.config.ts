/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Lora"', 'Georgia', 'serif'],
        sans: ['"Be Vietnam Pro"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        paper: '#F8F7F2',
        surface: '#FFFFFF',
        ink: {
          DEFAULT: '#152238',
          muted: '#515E72',
          faint: '#8892A2',
        },
        line: '#D6D2C4',
        vermilion: {
          DEFAULT: '#B83227',
          soft: '#FBF0EE',
        },
        jade: {
          DEFAULT: '#1B6B4A',
          soft: '#ECF7F2',
        },
        cerulean: {
          DEFAULT: '#1D5B8C',
          soft: '#EEF5FB',
        },
        ochre: {
          DEFAULT: '#8F5B14',
          soft: '#FBF5E8',
        },
      },
    },
  },
  plugins: [],
};
