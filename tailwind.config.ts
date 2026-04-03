import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        app: '#07111F',
        surface: {
          1: '#0C1728',
          2: '#122033',
          3: '#17283F',
          4: '#1B3150',
        },
        accent: {
          DEFAULT: '#24D6FF',
          soft: 'rgba(36, 214, 255, 0.14)',
          border: 'rgba(36, 214, 255, 0.28)',
        },
        text: {
          primary: '#EAF4FF',
          secondary: '#AFC4DA',
          muted: '#7C93AD',
        },
        success: '#20D39B',
        warning: '#FFB54D',
        danger: '#FF6B7A',
        info: '#66A8FF',
        pending: '#A38BFF',
      },
      boxShadow: {
        panel: '0 10px 30px rgba(0,0,0,0.24)',
        accent: '0 12px 40px rgba(36,214,255,0.15)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
