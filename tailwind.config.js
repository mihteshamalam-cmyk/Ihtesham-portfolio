/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#03001e',      // deep space dark background
          dark: '#050510',    // glass dark backing
          blue: '#00f0ff',    // cyan neon glow
          purple: '#bd00ff',  // purple violet neon glow
          magenta: '#ff007f', // hot pink accent
          green: '#39ff14',   // neon green matrix accent
          grid: 'rgba(0, 240, 255, 0.05)',
        }
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-medium': 'float 5s ease-in-out infinite',
        'float-fast': 'float 3s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'matrix-scan': 'scanlines 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-15px) rotate(2deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.8', filter: 'drop-shadow(0 0 2px #00f0ff)' },
          '50%': { opacity: '1', filter: 'drop-shadow(0 0 15px #00f0ff)' },
        }
      }
    },
  },
  plugins: [],
}
