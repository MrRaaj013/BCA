/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        obsidian: '#050508',
        surface: '#0c0c14',
        neon: {
          purple: '#8b5cf6',
          violet: '#a855f7',
          blue: '#3b82f6',
          electric: '#38bdf8',
        },
      },
      boxShadow: {
        'neon-purple': '0 0 24px rgba(139, 92, 246, 0.35), 0 0 60px rgba(139, 92, 246, 0.12)',
        'neon-blue': '0 0 24px rgba(56, 189, 248, 0.3), 0 0 60px rgba(59, 130, 246, 0.12)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
      },
      animation: {
        'cloud-drift-slow': 'cloudDriftLeft 75s linear infinite',
        'cloud-drift-reverse': 'cloudDriftRight 90s linear infinite',
        'cloud-float': 'cloudFloat 14s ease-in-out infinite',
      },
      keyframes: {
        cloudDriftLeft: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
        cloudDriftRight: {
          '0%': { transform: 'translate3d(-50%, 0, 0)' },
          '100%': { transform: 'translate3d(0, 0, 0)' },
        },
        cloudFloat: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(12px, -10px, 0)' },
        },
      },
    },
  },
  plugins: [],
};
