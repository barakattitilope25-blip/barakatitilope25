/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6', // Blue accent
        cyan: {
          400: '#22d3ee', // Cyan for logo - exact match to Sam's
        },
        dark: {
          900: '#0a0a0b', // Very dark, almost black - Sam's exact background
          800: '#18181b', // Slightly lighter for cards
          700: '#27272a', // Even lighter for borders
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backdropBlur: {
        'xl': '20px',
      },
      screens: {
        'xs': '375px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
        // Height-based breakpoints
        'h-sm': { 'raw': '(max-height: 700px)' },
        'h-md': { 'raw': '(min-height: 701px) and (max-height: 900px)' },
        'h-lg': { 'raw': '(min-height: 901px)' },
      },
    },
  },
  plugins: [],
}
