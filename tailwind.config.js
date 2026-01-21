/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        amazon: {
          orange: '#FF9900',
          blue: '#146EB4',
          dark: '#131921',
          light: '#f0f0f0',
        },
      },
    },
  },
  plugins: [],
}
