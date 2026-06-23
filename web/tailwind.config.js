/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#EFF4FF',
          100: '#DBE4FE',
          200: '#BFCFFC',
          300: '#93B2F8',
          400: '#6B8EF2',
          500: '#4F6DFF',
          600: '#3B5BDB',
          700: '#1E3A8A',
          800: '#1A327A',
          900: '#162A66',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
      borderRadius: {
        'vn': '16px',
      },
      boxShadow: {
        'vn-card': '0 1px 3px rgba(30, 58, 138, 0.04), 0 4px 16px rgba(30, 58, 138, 0.06)',
        'vn-card-hover': '0 4px 12px rgba(30, 58, 138, 0.08), 0 8px 28px rgba(30, 58, 138, 0.10)',
        'vn-overlay': '0 12px 40px rgba(30, 58, 138, 0.18)',
        'vn-button': '0 2px 8px rgba(30, 58, 138, 0.20)',
      },
    },
  },
  plugins: [],
};
