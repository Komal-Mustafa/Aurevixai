import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#6B1F3A',
          dark: '#3B1020',
          light: '#8B2F4A',
          50: '#FDF2F4',
          100: '#F9E0E6',
          200: '#F0B8C6',
          300: '#E08CA3',
          400: '#C45474',
          500: '#6B1F3A',
          600: '#5A1A31',
          700: '#3B1020',
          800: '#2A0B17',
          900: '#1A060E',
        },
        cream: {
          DEFAULT: '#F8F1E7',
          50: '#FEFCF9',
          100: '#FBF7F0',
          200: '#F8F1E7',
          300: '#F0E4D0',
          400: '#E5D3B3',
        },
        gold: {
          DEFAULT: '#C9A227',
          light: '#D4B84A',
          dark: '#A8861F',
          50: '#FBF5E0',
          100: '#F5E8B8',
          200: '#EDDA8E',
          300: '#D4B84A',
          400: '#C9A227',
          500: '#A8861F',
        },
        'dark-text': '#1A1A1A',
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'slide-down': 'slideDown 0.5s ease-out forwards',
        'slide-left': 'slideLeft 0.6s ease-out forwards',
        'slide-right': 'slideRight 0.6s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
        'bounce-gentle': 'bounceGentle 2s ease-in-out infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideLeft: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(107, 31, 58, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(107, 31, 58, 0.6)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      backgroundImage: {
        'burgundy-gradient': 'linear-gradient(135deg, #3B1020 0%, #6B1F3A 50%, #3B1020 100%)',
        'burgundy-radial': 'radial-gradient(ellipse at center, #6B1F3A 0%, #3B1020 70%)',
        'gold-gradient': 'linear-gradient(90deg, #C9A227, #D4B84A, #C9A227)',
        'cream-gradient': 'linear-gradient(180deg, #F8F1E7 0%, #FFFFFF 100%)',
        'hero-gradient': 'linear-gradient(135deg, #1A060E 0%, #3B1020 30%, #6B1F3A 60%, #3B1020 100%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(107,31,58,0.1) 0%, rgba(59,16,32,0.05) 100%)',
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(0, 0, 0, 0.08)',
        'glass-lg': '0 16px 48px rgba(0, 0, 0, 0.12)',
        'burgundy': '0 4px 24px rgba(107, 31, 58, 0.25)',
        'gold': '0 4px 24px rgba(201, 162, 39, 0.25)',
        'card-hover': '0 20px 60px rgba(107, 31, 58, 0.15)',
      },
    },
  },
  plugins: [],
};

export default config;
