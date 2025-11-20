/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './features/**/*.{js,ts,jsx,tsx,mdx}',
    './core/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/ui/src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['var(--font-poppins)', 'Poppins', 'sans-serif'],
      },
      fontSize: {
        // Headers
        'headline': ['24px', { lineHeight: '32px', fontWeight: '700' }],
        'subtitle1': ['14px', { lineHeight: '16px', fontWeight: '700' }],
        'subtitle2': ['12px', { lineHeight: '16px', fontWeight: '700' }],
        'subtitle3': ['10px', { lineHeight: '16px', fontWeight: '700' }],
        // Body
        'caption': ['8px', { lineHeight: '12px', fontWeight: '400' }],
        'body1': ['14px', { lineHeight: '16px', fontWeight: '400' }],
        'body2': ['12px', { lineHeight: '16px', fontWeight: '400' }],
        'body3': ['10px', { lineHeight: '16px', fontWeight: '400' }],
      },
      colors: {
        // Identity
        primary: {
          DEFAULT: '#DC0A2D',
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#DC0A2D',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
        },
        // Pokemon Types
        pokemon: {
          bug: '#A7B723',
          dark: '#75574C',
          dragon: '#7037FF',
          electric: '#F9CF30',
          fairy: '#E69EAC',
          fighting: '#C12239',
          fire: '#F57D31',
          flying: '#A891EC',
          ghost: '#70559B',
          normal: '#AAA67F',
          grass: '#74CB48',
          ground: '#DEC16B',
          ice: '#9AD6DF',
          poison: '#A43E9E',
          psychic: '#FB5584',
          rock: '#B69E31',
          steel: '#B7B9D0',
          water: '#6493EB',
        },
        // Grayscale
        gray: {
          dark: '#212121',
          medium: '#666666',
          light: '#E0E0E0',
          background: '#EFEFEF',
          white: '#FFFFFF',
        },
      },
      boxShadow: {
        // Drop Shadows
        'drop-2dp': '0px 1px 3px 1px #00000033',
        'drop-6dp': '0px 3px 12px 3px #00000033',
        // Inner Shadow
        'inner-2dp': '0px 1px 3px 1px #00000040 inset',
      },
    },
  },
  plugins: [],
};

