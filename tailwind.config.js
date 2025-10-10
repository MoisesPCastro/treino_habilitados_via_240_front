/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0047AB',
          light: '#1E90FF',
          dark: '#002D73',
        },
        secondary: {
          DEFAULT: '#00AEEF',
          light: '#33CFFF',
          dark: '#0086B3',
        },
        accent: '#FFC107',
        neutral: '#1E1E1E',
        background: '#F7F9FB',
      },
      fontSize: {
        sm: '0.875rem',
        md: '1rem',
        lg: '1.25rem',
      },
      spacing: {
        sm: '0.5rem',
        md: '1rem',
        lg: '1.5rem',
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
      },
    },
  },
  plugins: [],
}
