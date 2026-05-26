/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF8F3',
        sage: '#849474',
        blush: '#D7817C',
        brown: '#384034',
        card: '#FFFCF8',
        border: '#EBE2D7',
        'sage-dark': '#738263',
        'sage-light': '#B9C1AC',
        'blush-light': '#E7B0A9',
        'brown-light': '#736D64',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
    },
  },
  plugins: [],
}
