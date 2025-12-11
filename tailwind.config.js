/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#590df2",
        "primary-hover": "#4a0bcc",
        "accent-neon": "#00f0ff",
        "background-light": "#f6f5f8",
        "background-dark": "#161022",
        "surface-dark": "#1e1b2e",
      },
      fontFamily: {
        "display": ["Inter", "sans-serif"]
      },
      backgroundImage: {
        'gradient-mesh': 'radial-gradient(at 0% 0%, rgba(89, 13, 242, 0.15) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(0, 240, 255, 0.1) 0px, transparent 50%)',
      },
      boxShadow: {
        'neon': '0 0 20px rgba(89, 13, 242, 0.3)',
        'neon-hover': '0 0 30px rgba(89, 13, 242, 0.5)',
      }
    },
  },
  plugins: [],
}
