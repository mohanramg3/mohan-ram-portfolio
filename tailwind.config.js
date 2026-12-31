/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0B0D12',
          surface: '#151923',
          border: '#29303B',
          text: '#E7EAF1',
          muted: '#A0A8B8',
        },
        light: {
          bg: '#F7F8FC',
          surface: '#FFFFFF',
          text: '#171923',
        },
        accent: {
          cyan: '#00E5FF',
          violet: '#A78BFA',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
