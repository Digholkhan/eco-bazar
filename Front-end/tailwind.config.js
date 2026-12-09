/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: { fontFamily: { sans: ['Poppins', 'sans-serif'] },
    colors: { brand: { DEFAULT: '#00b207', dark: '#2c742f', bright: '#20b526' }, ink: '#1a1a1a', soft: '#f2f2f2', line: '#e6e6e6', accent: '#ff8a00' } } },
  plugins: [],
};
