import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f3f5ee', 100: '#e4eadb', 200: '#cdd8bd', 300: '#aebf98', 400: '#8aa273',
          500: '#6b8456', 600: '#566d44', 700: '#445637', 800: '#36452d', 900: '#2a3524', 950: '#171e13',
        },
        moss: {
          50: '#f6f5ea', 100: '#eae9d2', 200: '#d6d6ad', 300: '#bcbd86', 400: '#a0a465',
          500: '#848a4c', 600: '#686e3b', 700: '#51562f', 800: '#3f4326', 900: '#31341f', 950: '#1f2114',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
        oswald: ['var(--font-oswald)'],
        script: ['"Dancing Script"', 'cursive'],
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        'marquee-reverse': 'marquee-reverse 30s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
