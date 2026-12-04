/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFCFA',
          100: '#F7F4EE',
          200: '#EDE7DC',
          300: '#DDD3C2',
        },
        charcoal: {
          950: '#161A1E',
          900: '#1F242A',
          800: '#2E353E',
          700: '#454E59',
          500: '#6B7480',
        },
        bronze: {
          400: '#C88D48',
          500: '#AD722F',
          600: '#8F5B20',
          50: '#FAF4EC',
          100: '#F3E5D2',
        },
        sage: {
          700: '#264E4A',
          600: '#2F625D',
          50: '#EEF5F4',
        },
      },
      fontFamily: {
        sans: ['"Cairo"', '"Tajawal"', 'system-ui', 'sans-serif'],
        display: ['"Cairo"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 10px 30px -10px rgba(31, 36, 42, 0.08)',
        'elevated': '0 20px 45px -15px rgba(31, 36, 42, 0.14)',
      },
    },
  },
  plugins: [],
};
