/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: { 50: '#fef2f2', 100: '#fde6e6', 200: '#fbd0d0', 300: '#f7a8a8', 400: '#f17575', 500: '#e74848', 600: '#d42626', 700: '#b21c1c', 800: '#941a1a', 900: '#7c1c1c', 950: '#440b0b' },
        gold: { 50: '#fffdf0', 100: '#fff9d4', 200: '#fff0a3', 300: '#ffe266', 400: '#ffd033', 500: '#d4af37', 600: '#b8860b', 700: '#8b6508', 800: '#73520c', 900: '#624410', 950: '#382305' },
        cream: { 50: '#fffefb', 100: '#fff8dc', 200: '#fff3c4', 300: '#ffe8a0', 400: '#ffd86b', 500: '#ffc93c', 600: '#e6a800', 700: '#bf8300', 800: '#996800', 900: '#7d5500' },
        silk: { 50: '#fdf8f0', 100: '#f5e6d0', 200: '#eace9e', 300: '#ddb06a', 400: '#d49544', 500: '#c47d2e', 600: '#a86325', 700: '#8b4c21', 800: '#723e21', 900: '#5f351f' },
        maroon: { 50: '#fef2f2', 100: '#fde1e1', 200: '#fcc8c8', 300: '#f9a3a3', 400: '#f46e6e', 500: '#ea4444', 600: '#d72626', 700: '#b51c1c', 800: '#961a1a', 900: '#8B0000', 950: '#4a0808' },
        neon: { pink: '#FF10F0', purple: '#BF40BF', blue: '#40E0D0', green: '#39FF14' },
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delay': 'float 6s ease-in-out 2s infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'particle': 'particle 8s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.5s ease-out',
        'fade-in': 'fadeIn 0.6s ease-out',
        'morph': 'morph 8s ease-in-out infinite',
        'gradient': 'gradient 6s ease infinite',
        'spin-slow': 'spin 12s linear infinite',
        'bounce-soft': 'bounceSoft 2s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        float: { '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' }, '50%': { transform: 'translateY(-20px) rotate(2deg)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        particle: { '0%': { transform: 'translateY(100vh) rotate(0deg)', opacity: 1 }, '100%': { transform: 'translateY(-100vh) rotate(720deg)', opacity: 0 } },
        glow: { '0%': { boxShadow: '0 0 5px rgba(212,175,55,0.3), 0 0 10px rgba(212,175,55,0.1)' }, '100%': { boxShadow: '0 0 20px rgba(212,175,55,0.6), 0 0 40px rgba(212,175,55,0.2)' } },
        slideUp: { '0%': { transform: 'translateY(30px)', opacity: 0 }, '100%': { transform: 'translateY(0)', opacity: 1 } },
        fadeIn: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        morph: { '0%, 100%': { borderRadius: '60% 40% 30% 70%/60% 30% 70% 40%' }, '50%': { borderRadius: '30% 60% 70% 40%/50% 60% 30% 60%' } },
        gradient: { '0%, 100%': { backgroundPosition: '0% 50%' }, '50%': { backgroundPosition: '100% 50%' } },
        bounceSoft: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        pulseGlow: { '0%, 100%': { opacity: 0.4, transform: 'scale(1)' }, '50%': { opacity: 0.8, transform: 'scale(1.05)' } },
      },
      backgroundImage: {
        'silk-gradient': 'linear-gradient(135deg, #8B0000 0%, #DC143C 50%, #8B0000 100%)',
        'gold-gradient': 'linear-gradient(135deg, #B8860B 0%, #FFD700 50%, #B8860B 100%)',
        'hero-gradient': 'linear-gradient(135deg, #1a0000 0%, #3a0000 30%, #8B0000 60%, #5c0000 100%)',
        'genz-gradient': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'neon-gradient': 'linear-gradient(135deg, #FF10F0 0%, #40E0D0 50%, #FFD700 100%)',
        'glass': 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
      },
      backdropBlur: { xs: '2px' },
    }
  },
  plugins: [],
}
