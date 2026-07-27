/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#0A0C10",
        "circuit-teal": "#3DD6C4",
        "signal-violet": "#8B7CF6",
        paper: "#EDEFF3",
        "dim-slate": "#6B7280",
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(61, 214, 196, 0.2), 0 0 10px rgba(61, 214, 196, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(61, 214, 196, 0.6), 0 0 30px rgba(61, 214, 196, 0.4)' }
        }
      }
    },
  },
  plugins: [],
}
