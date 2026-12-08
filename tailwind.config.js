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
      // Type system: Collletttivo trio, self-hosted (src/fonts.css, licences in src/assets/fonts).
      fontFamily: {
        display: ['"Mazius Display"', 'Georgia', '"Times New Roman"', 'serif'],
        sans: ['Ronzino', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        mono: ['"Necto Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        paper: '#F4F2ED',
        ink: { DEFAULT: '#151515', soft: '#4A4843', mute: '#7A766E' },
        rule: '#D8D3C9',
        accent: { DEFAULT: '#C8361B', dark: '#A52B14' },
      },
    },
    // Modular scale, ratio 1.25 (major third) from a 17px body. Replaces Tailwind's
    // default sizes so existing text-* classes snap onto the scale.
    // Each step: [size, { lineHeight, letterSpacing }]. Leading tightens as size grows.
    fontSize: {
      xs: ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.02em' }], //  12px  mono metadata, captions
      sm: ['0.875rem', { lineHeight: '1.5' }], //                          14px  secondary text
      base: ['1.0625rem', { lineHeight: '1.6' }], //                       17px  body
      lg: ['1.3125rem', { lineHeight: '1.45' }], //                        21px  lead paragraph, h4
      xl: ['1.625rem', { lineHeight: '1.25', letterSpacing: '-0.005em' }], // 26px  h3
      '2xl': ['2.0625rem', { lineHeight: '1.15', letterSpacing: '-0.01em' }], // 33px
      '3xl': ['2.5625rem', { lineHeight: '1.1', letterSpacing: '-0.01em' }], //  41px  h2
      '4xl': ['3.1875rem', { lineHeight: '1.05', letterSpacing: '-0.015em' }], // 51px
      '5xl': ['4rem', { lineHeight: '1', letterSpacing: '-0.02em' }], //          64px
      '6xl': ['5rem', { lineHeight: '0.95', letterSpacing: '-0.02em' }], //       80px
      // Fluid sizes for the few places that should be set really large.
      'display-sm': ['clamp(2.5625rem, 1.6rem + 3.2vw, 4rem)', { lineHeight: '1', letterSpacing: '-0.02em' }],
      display: ['clamp(3.1875rem, 1.2rem + 7vw, 8rem)', { lineHeight: '0.92', letterSpacing: '-0.025em' }],
    },
  },
  plugins: [],
};
