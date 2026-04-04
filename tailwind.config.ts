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
          DEFAULT: '#0F172A',
          surface: '#111827',
          accent: '#FACC15',
          danger: '#F97316',
        },
      },
    },
  },
  plugins: [],
};

export default config;
