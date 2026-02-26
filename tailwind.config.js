/** @type {import('tailwindcss').Config} */
const config = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx,html}'],
  theme: {
    extend: {
      colors: {
        brandInk: '#0f1b3d',
        brandMuted: '#5870a4',
        brandPrimary: '#2563eb',
        brandSecondary: '#0ea5e9',
        brandAccent: '#f59e0b',
        brandLine: '#d7e2ff',
        brandSoft: '#ecf4ff',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Manrope"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        soft: '0 18px 42px rgba(28, 63, 146, 0.12)',
      },
    },
  },
  plugins: [],
};

export default config;
