/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#0F5E2E',
        primary: '#0F5E2E',
        sage: '#2E8B57',
        secondary: '#2E8B57',
        sprout: '#65B449',
        limefield: '#8AD16E',
        mint: '#DFF2DB',
        cream: '#FFF7EB',
        surface: '#FFF7EB',
        amberfrost: '#FEC84B',
        coral: '#E8503E',
        frostbg: '#FAFCF9',
        ink: '#132A1C',
        pine: '#0A361C',
      },
      fontFamily: {
        display: ['Poppins', 'Noto Sans Devanagari', 'sans-serif'],
        sans: ['Inter', 'Noto Sans Devanagari', 'sans-serif'],
        hindi: ['Noto Sans Devanagari', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 22px -10px rgba(15, 94, 46, 0.2), 0 2px 6px rgba(19, 42, 28, 0.04)',
        card: '0 10px 30px -16px rgba(15, 94, 46, 0.12), 0 1px 4px rgba(19, 42, 28, 0.03)',
        phone: '0 28px 60px -22px rgba(10, 54, 28, 0.28), 0 8px 20px -10px rgba(15, 94, 46, 0.12)',
      },
    },
  },
  plugins: [],
};
