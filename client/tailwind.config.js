/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#F6F2EC',
          stone: '#EFE8DE',
          sage: '#F2E5DA',
          green: '#9C522B',
          'green-dark': '#7E3F1E',
          'green-light': '#B86A40',
          orange: '#9C522B',
          'orange-dark': '#7E3F1E',
          amber: '#D99B52',
          ink: '#1E1814',
          dark: '#241913',
          muted: '#6B6057',
          border: '#E6DDD1',
          surface: '#FAF8F4',
        },
      },
      fontFamily: {
        display: ['Oswald', 'Poppins', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'system-ui', 'sans-serif'],
        body: ['Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 12px rgba(36, 25, 19, 0.05)',
        'card-hover': '0 16px 34px -12px rgba(36, 25, 19, 0.14)',
        float: '0 16px 36px -10px rgba(36, 25, 19, 0.16)',
      },
    },
  },
  plugins: [],
};
