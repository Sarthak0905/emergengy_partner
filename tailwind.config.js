/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // new brand palette for redesigned UI
        primary: '#6C5B7B',      // deep purple
        secondary: '#F67280',    // coral pink
        accent: '#355C7D',       // muted blue
        background: '#F8F9FA',   // very light gray
        darkbg: '#1A1A2E',       // dark navy
        text: '#333333',         // default text
      },
      boxShadow: {
        soft: '0 12px 28px rgba(0,0,0,0.12)',
        md: '0 4px 6px rgba(0,0,0,0.1)',
      },
      borderRadius: {
        '2xl': '1rem',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      screens: {
        xs: '480px',
      },
    },
  },
  plugins: [],
};