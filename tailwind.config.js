/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Instrument Serif', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        background: 'hsl(201, 100%, 13%)',
        foreground: 'hsl(0, 0%, 100%)',
        muted: 'hsl(0, 0%, 10%)',
        'muted-foreground': 'hsl(240, 4%, 66%)',
        border: 'hsl(0, 0%, 18%)',
      },
    },
  },
  plugins: [],
}
