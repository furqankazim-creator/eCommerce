/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#FFFFFF',
          stone: '#F4F5F2',
          sage: '#F7F9F2',
          lime: '#C8F558',
          emerald: '#53C66E',
          peach: '#DC8B52',
          ink: '#0E0E0E',
          dark: '#0E0E0E',
          muted: '#555555',
          border: '#E5E7E2',
          surface: '#FFFFFF',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Poppins', 'system-ui', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'Poppins', 'system-ui', 'sans-serif'],
        body: ['Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 0 #0E0E0E',
        'card-hover': '0 7px 0 #0E0E0E',
        float: '0 14px 30px -10px rgba(14, 14, 14, 0.16)',
      },
    },
  },
  plugins: [],
};
