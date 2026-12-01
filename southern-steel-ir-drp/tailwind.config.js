// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        navy: {
          950: '#040814',
          900: '#070D1F',
          800: '#0D1733',
        },
      },
      boxShadow: {
        'glow-blue': '0 0 24px rgba(59, 130, 246, 0.25)',
        'glow-cyan': '0 0 24px rgba(6, 182, 212, 0.25)',
        'glow-red': '0 0 24px rgba(239, 68, 68, 0.3)',
      },
    },
  },
  plugins: [],
};
