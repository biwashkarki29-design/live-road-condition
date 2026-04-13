import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#041232',
          surface: '#111827',
          accent: '#b0a67d',
          danger: '#F97316',
        },
      },
    },
  },
  plugins: [],
};

export default config;
