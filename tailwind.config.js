/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Clash Display', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        body: ['Satoshi', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        forest: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        urban: {
          grey: '#6b7280',
          heat: '#ef4444',
          cool: '#38bdf8',
          glow: '#a3e635',
        },
      },
      boxShadow: {
        'card': '0 4px 24px -4px rgba(0,0,0,0.12), 0 8px 16px -8px rgba(0,0,0,0.08)',
        'card-hover': '0 12px 40px -8px rgba(0,0,0,0.2), 0 16px 24px -12px rgba(0,0,0,0.12)',
        'glow': '0 0 40px rgba(163, 230, 53, 0.4)',
        'glow-strong': '0 0 60px rgba(163, 230, 53, 0.6)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
