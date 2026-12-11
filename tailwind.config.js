/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ibm: {
          50: '#edf5ff',
          500: '#0f62fe',
          700: '#0043ce',
          900: '#002d9c',
        },
        tealAccent: '#0d9488',
      },
      fontFamily: {
        sans: ['IBM Plex Sans', 'Outfit', 'DM Sans', 'ui-sans-serif', 'system-ui'],
        serif: ['Georgia', 'serif'],
      },
      boxShadow: {
        float: '0 18px 45px rgba(15, 98, 254, 0.12)',
      },
    },
  },
  plugins: [],
};
