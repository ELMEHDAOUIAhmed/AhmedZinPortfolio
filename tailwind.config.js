/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-in-left': 'slideInLeft 0.8s ease-out',
        'slide-in-right': 'slideInRight 0.8s ease-out',
        'liquid-glass': 'liquidGlass 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        liquidGlass: {
          '0%, 100%': {
            transform: 'translateY(0px) rotate(0deg)',
            borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
          },
          '50%': {
            transform: 'translateY(-20px) rotate(180deg)',
            borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%',
          },
        },
        pulseGlow: {
          '0%, 100%': {
            boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)',
          },
          '50%': {
            boxShadow: '0 0 40px rgba(59, 130, 246, 0.6)',
          },
        },
      },
      // Type system: Collletttivo trio, self-hosted (src/fonts.css, licences in src/assets/fonts).
      fontFamily: {
        display: ['"Mazius Display"', 'Georgia', '"Times New Roman"', 'serif'],
        sans: ['Ronzino', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        mono: ['"Necto Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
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