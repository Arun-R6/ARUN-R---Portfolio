/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#030014',
          card: 'rgba(10, 5, 30, 0.7)',
          border: 'rgba(255, 255, 255, 0.08)',
          glow: '#1f1544',
          accent: '#7c3aed',
        },
        neon: {
          purple: '#a855f7',
          cyan: '#06b6d4',
          emerald: '#10b981',
          blue: '#3b82f6',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-slow': 'glow 4s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 10px rgba(168, 85, 247, 0.1), 0 0 20px rgba(6, 182, 212, 0.1)' },
          '100%': { boxShadow: '0 0 25px rgba(168, 85, 247, 0.35), 0 0 40px rgba(6, 182, 212, 0.25)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        }
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(3, 0, 20, 0.45)',
        'glass-neon': '0 8px 32px 0 rgba(124, 58, 237, 0.15)',
        'neon-purple': '0 0 20px rgba(168, 85, 247, 0.45)',
        'neon-cyan': '0 0 20px rgba(6, 182, 212, 0.45)',
        'neon-emerald': '0 0 20px rgba(16, 185, 129, 0.45)',
      },
    },
  },
  plugins: [],
}
