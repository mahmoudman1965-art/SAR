/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0d9488', // SAR primary teal
        secondary: '#0f766e', // SAR secondary teal
        'sar-dark': '#134e4a', // SAR dark teal
      },
    },
  },
  plugins: [],
}

