/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#07090D',
          900: '#0D1117',
          800: '#161C26',
          700: '#1F2937',
        },
        aluminum: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
        },
        gold: {
          400: '#E5BE67',
          500: '#D4A853',
          600: '#B88933',
        },
      },
      fontFamily: {
        sans: ['"Cairo"', '"Tajawal"', 'system-ui', 'sans-serif'],
        display: ['"Cairo"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-gold': '0 0 30px -5px rgba(212, 168, 83, 0.3)',
        'card-dark': '0 20px 40px -15px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
};
