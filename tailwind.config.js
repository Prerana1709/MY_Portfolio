/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0f2557',
          light: '#1a3a7e',
          dark: '#091840',
        },
        accent: {
          DEFAULT: '#1d6be5',
          light: '#4d8ef0',
          dark: '#1558c0',
        },
        surface: {
          DEFAULT: '#ffffff',
          alt: '#f1f5f9',
          border: '#e2e8f0',
          card: '#ffffff',
        },
        text: {
          primary: '#0f2557',
          body: '#374151',
          muted: '#6b7280',
          light: '#94a3b8',
        },
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        corporate: '-0.025em',
        tight2: '-0.04em',
        widest2: '0.15em',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'fade-in': 'fadeIn 0.4s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(15,37,87,0.06), 0 1px 2px -1px rgba(15,37,87,0.06)',
        'card-md': '0 4px 6px -1px rgba(15,37,87,0.07), 0 2px 4px -2px rgba(15,37,87,0.07)',
        'card-lg': '0 10px 15px -3px rgba(15,37,87,0.08), 0 4px 6px -4px rgba(15,37,87,0.08)',
        'card-hover': '0 20px 25px -5px rgba(29,107,229,0.10), 0 8px 10px -6px rgba(29,107,229,0.08)',
        'accent': '0 0 0 3px rgba(29,107,229,0.15)',
      },
    },
  },
  plugins: [],
}
