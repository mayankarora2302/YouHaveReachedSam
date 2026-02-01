import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cherry Blossom Season Palette
        cream: {
          50: '#FFFEFB',
          100: '#FFF8F0',
          200: '#FFF2E6',
          300: '#FFEBD9',
          400: '#FFE4CC',
          500: '#FFDDBF',
        },
        blush: {
          50: '#FFF8FA',
          100: '#FFECF1',
          200: '#FFD6E3',
          300: '#FFC0D5',
          400: '#FFAAC7',
          500: '#FF94B9',
          600: '#FF7EAB',
        },
        sakura: {
          50: '#FFF5F8',
          100: '#FFE8F0',
          200: '#FFD1E1',
          300: '#FFB7C5',
          400: '#FF9DB0',
          500: '#FF839B',
          600: '#FF6986',
        },
        sage: {
          50: '#F8FAF8',
          100: '#EDF2ED',
          200: '#D8E5D8',
          300: '#C3D8C3',
          400: '#AECBAE',
          500: '#99BE99',
        },
        spring: {
          50: '#F9FDF9',
          100: '#F0FAF0',
          200: '#E1F5E1',
          300: '#C8ECC8',
          400: '#AFE3AF',
          500: '#96DA96',
        },
        slate: {
          50: '#F9FAFB',
          100: '#EDF0F2',
          200: '#E2E6E9',
          300: '#D4DAE0',
          400: '#B8C1CA',
          500: '#7A8591',
          600: '#5A6570',
          700: '#3E4752',
          800: '#252D36',
          900: '#1A2028',
        },
        neon: {
          pink: '#FF6EC7',
          blue: '#6EC7FF',
          purple: '#B76EFF',
          yellow: '#FFE96E',
        },
        signal: {
          weak: '#808080',
          medium: '#FFB347',
          strong: '#7FFF00',
        },
      },
      fontFamily: {
        typewriter: ['Courier Prime', 'Courier New', 'monospace'],
        handwritten: ['Indie Flower', 'cursive'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'glitch': 'glitch 0.3s cubic-bezier(.25, .46, .45, .94) both infinite',
        'static': 'static 0.1s steps(10) infinite',
        'fade-in': 'fadeIn 1s ease-in',
        'fade-out': 'fadeOut 1s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'typewriter': 'typewriter 3s steps(40) 1s forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'flip': 'flip 0.6s ease-in-out',
        'cherry-blossom-gradient': 'cherryBlossomGradient 15s ease infinite',
      },
      keyframes: {
        glitch: {
          '0%, 100%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
        },
        static: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        typewriter: {
          '0%': { width: '0' },
          '100%': { width: '100%' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        flip: {
          '0%': { transform: 'rotateY(0deg)' },
          '100%': { transform: 'rotateY(180deg)' },
        },
        cherryBlossomGradient: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'film-grain': 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")',
      },
      boxShadow: {
        'polaroid': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        'neon-pink': '0 0 10px theme("colors.neon.pink"), 0 0 20px theme("colors.neon.pink")',
        'neon-blue': '0 0 10px theme("colors.neon.blue"), 0 0 20px theme("colors.neon.blue")',
      },
      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [],
};

export default config;
