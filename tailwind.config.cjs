module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        'brand-yellow': '#ffe700',
        'brand-blue': '#2358ff',
        'subtle-black': '#0a0a0a'
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica Neue", "Arial"],
      }
    }
  },
  plugins: [],
}
