/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          950: '#080A0F',
          900: '#0B0E14',
          850: '#0F131B',
          800: '#131720',
          750: '#171C26',
          700: '#1B2029',
          600: '#262B36',
          500: '#3A4152',
          400: '#5B6478',
          300: '#8B93A7',
          200: '#B8BFCE',
          100: '#E6E9EF',
        },
        accent: {
          DEFAULT: '#7C5CFF',
          soft: '#9B82FF',
          dim: '#3D2E80',
        },
        amber: {
          DEFAULT: '#FFB454',
          dim: '#5C4520',
        },
        mint: {
          DEFAULT: '#4ADE80',
          dim: '#1F4A34',
        },
        coral: {
          DEFAULT: '#FF6B6B',
          dim: '#4A2323',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(124,92,255,0.35), 0 0 24px rgba(124,92,255,0.25)',
        'glow-amber': '0 0 0 1px rgba(255,180,84,0.35), 0 0 24px rgba(255,180,84,0.2)',
        'glow-mint': '0 0 0 1px rgba(74,222,128,0.35), 0 0 24px rgba(74,222,128,0.2)',
        panel: '0 1px 0 0 rgba(255,255,255,0.03) inset, 0 20px 40px -20px rgba(0,0,0,0.6)',
      },
      backgroundImage: {
        grid: 'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
      },
      keyframes: {
        blink: { '0%,100%': { opacity: 1 }, '50%': { opacity: 0.2 } },
        rise: { '0%': { opacity: 0, transform: 'translateY(8px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
      },
      animation: {
        blink: 'blink 1.2s ease-in-out infinite',
        rise: 'rise 0.5s ease both',
      },
    },
  },
  plugins: [],
}
