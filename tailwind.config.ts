import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'neo-cyan': '#00D9FF',
        'neo-yellow': '#FFD600',
        'neo-pink': '#FF00FF',
        'neo-black': '#000000',
        'neo-white': '#FFFFFF',
        'neo-grid': '#F5F5F5',
      },
      boxShadow: {
        'brutalist': '8px 8px 0px 0px #000000',
        'brutalist-sm': '4px 4px 0px 0px #000000',
        'brutalist-lg': '12px 12px 0px 0px #000000',
        'brutalist-hover': '4px 4px 0px 0px #000000',
      },
      fontFamily: {
        'space': ['var(--font-space-grotesk)', 'Arial Black', 'sans-serif'],
      },
      borderWidth: {
        '3': '3px',
        '4': '4px',
        '6': '6px',
      },
      animation: {
        'bounce-subtle': 'bounce-subtle 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        'bounce-subtle': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(2deg)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
