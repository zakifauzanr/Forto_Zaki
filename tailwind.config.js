/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mist: '#0A101C',
        panel: '#111A2B',
        panel2: '#18243A',
        ink: '#F4F7FC',
        accent: '#5B9BFF',
        primary: '#2563EB',
        'primary-dark': '#1D4ED8',
        grape: '#8BB4FF',
      },
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Anton', 'Impact', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
      },
    },
  },
  plugins: [],
}
