/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'neon-cyan': '#00f0ff',
        'neon-purple': '#b24bff',
        'neon-pink': '#ff2a6d',
        'neon-green': '#39ff14',
        'neon-yellow': '#ffd700',
        'dark-bg': '#07070e',
        'dark-card': '#0f0f1a',
        'dark-card-hover': '#161625',
        'dark-border': '#1e1e2e',
        'dark-border-light': '#2a2a40',
        'text-main': '#e2e2f0',
        'text-muted': '#8b8ba3',
        'text-dim': '#5a5a75',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      animation: {
        'slide-in': 'slideIn 0.45s ease-out both',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
      },
      keyframes: {
        slideIn: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 8px rgba(0, 240, 255, 0.25)' },
          '50%': { boxShadow: '0 0 20px rgba(0, 240, 255, 0.55)' },
        },
      },
    },
  },
  plugins: [],
}
