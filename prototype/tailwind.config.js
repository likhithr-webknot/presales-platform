/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#07111F',
        shell: '#0B1730',
        panel: '#10203E',
        elevated: '#14284C',
        subtle: '#182F54',
        line: '#24436E',
        strong: '#2E5C92',
        ink: '#EAF5FF',
        muted: '#9FB6D4',
        faint: '#7590B3',
        accent: '#25D0FF',
        success: '#27D980',
        warning: '#FFB648',
        danger: '#FF6B8A',
        info: '#6F8CFF',
      },
      boxShadow: {
        panel: '0 12px 48px rgba(0,0,0,0.28)',
        glow: '0 0 0 1px rgba(37,208,255,0.4), 0 0 24px rgba(37,208,255,0.14)',
      },
      borderRadius: {
        xl2: '20px',
      },
      fontFamily: {
        sans: ['Space Grotesk', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
