/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FAF8F4',
          100: '#F4F1EA',
          200: '#E8E2D5',
          300: '#D6CEBD',
        },
        charcoal: {
          950: '#0D1916',
          900: '#12231F',
          800: '#1B322C',
          700: '#2E4740',
          500: '#5A6B65',
        },
        bronze: {
          400: '#DC855D',
          500: '#C86D44',
          600: '#A85430',
          50: '#FBF3EE',
          100: '#F6E2D7',
        },
        sage: {
          700: '#1F4E46',
          600: '#2A665C',
          50: '#EDF5F3',
        },
      },
      fontFamily: {
        sans: ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
        display: ['"El Messiri"', '"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 10px 30px -12px rgba(18, 35, 31, 0.08)',
        'elevated': '0 24px 50px -15px rgba(18, 35, 31, 0.16)',
      },
    },
  },
  plugins: [],
};
