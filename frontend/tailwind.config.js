/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      },
      colors: {
        accent: '#00e5a0',
        accent2: '#3b82f6',
        accent3: '#f59e0b',
        surface: '#111827',
        surface2: '#1a2235',
        bg: '#0a0f1e'
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease forwards',
        'scale-in': 'scaleIn 0.35s cubic-bezier(.34,1.56,.64,1) forwards',
        'spin-slow': 'spin 4s linear infinite',
        float: 'float 3s ease-in-out infinite',
        shimmer: 'shimmer 1.5s infinite'
      },
      keyframes: {
        fadeUp: { from: { opacity: 0, transform: 'translateY(24px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        scaleIn: { from: { transform: 'scale(0.9)', opacity: 0 }, to: { transform: 'scale(1)', opacity: 1 } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-6px)' } },
        shimmer: { from: { backgroundPosition: '-200% 0' }, to: { backgroundPosition: '200% 0' } }
      }
    }
  },
  plugins: []
}
