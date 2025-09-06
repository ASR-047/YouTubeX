/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // Enable class-based dark mode
  content: [
    './index.html',
    './src/**/*.{js,jsx}', // Tailwind will scan these files for class names
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
