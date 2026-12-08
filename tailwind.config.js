/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Flat palette: paper, ink, one accent. Everything else is a step of ink.
        paper: '#F4F2ED',
        ink: {
          DEFAULT: '#151515',
          soft: '#4A4843',
          mute: '#7A766E',
        },
        rule: '#D8D3C9',
        accent: {
          DEFAULT: '#C8361B',
          dark: '#A52B14',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
