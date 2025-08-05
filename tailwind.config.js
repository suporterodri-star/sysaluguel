module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4f46e5',
          dark: '#4338ca'
        }
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms')
  ],
}