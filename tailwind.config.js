/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Identité AutoPrestige : NOIR graphite (surfaces) + ROUGE sportif + texte clair + chrome
        // "cream" = surfaces sombres ; "ink" = texte clair ; "orange" = rouge ; "gold" = chrome
        orange: { DEFAULT: '#e11d2a', light: '#ff4954', deep: '#b3121d', soft: '#ff8b92' },
        ink: { DEFAULT: '#eef1f5', 900: '#ffffff', 800: '#dfe3ea', 700: '#c4cad4', 500: '#8b93a1' },
        cream: { DEFAULT: '#0f1115', 100: '#171a20', 200: '#1e222a', 300: '#2c323c' },
        gold: { DEFAULT: '#b9bec9', soft: '#e2e6ec' },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Outfit"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { luxe: '0.32em' },
      boxShadow: {
        soft: '0 30px 70px -28px rgba(0,0,0,0.7)',
        card: '0 18px 44px -20px rgba(0,0,0,0.6)',
        glow: '0 20px 70px -18px rgba(225,29,42,0.5)',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        reveal: { from: { opacity: '0', transform: 'translateY(28px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
}
