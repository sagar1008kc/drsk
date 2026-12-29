import type { Config } from 'tailwindcss';

/** The main page is cream with rust, the portfolio is night with amber. */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        silver: { DEFAULT: '#ccd3da', deep: '#aab4be' },
        ink: { DEFAULT: '#12151b', soft: '#454e5a' },
        cream: { DEFAULT: '#f7f8f3', line: '#dcddd4' },
        rust: '#c2503a',
        moss: '#565d56',
        paper: '#f7f8fa',
        night: { DEFAULT: '#0f1217', up: '#191e26', line: '#313945', soft: '#a9b2be' },
        amber: '#ffb84d',
      },
      fontFamily: { sans: ['var(--font-sans)', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
};

export default config;
