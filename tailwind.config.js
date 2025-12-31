/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Fredoka', 'sans-serif'],
      },
      colors: {
        mimo: {
          bg: '#2D1B69', // Deep purple/indigo background
          panel: 'rgba(45, 27, 105, 0.6)', // Glassy panel
          primary: '#FF0080', // Vibrant pink/magenta for buttons (Gamified)
          primaryHover: '#D9006C',
          accent: '#00F0FF', // Cyberpunk cyan for accents
          text: '#FFFFFF',
          muted: '#B8B8D0',
          success: '#00E676', // Bright green
          error: '#FF1744', // Bright red
        }
      },
      backgroundImage: {
        'mimo-gradient': 'linear-gradient(135deg, #2D1B69 0%, #1A103C 100%)', // Richer purple gradient
        'glass-gradient': 'linear-gradient(180deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.0) 100%)',
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
