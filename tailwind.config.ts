import type { Config } from 'tailwindcss';

/** Two rooms: a silver one for the books, and a night one for the terminal, lit by amber. */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        silver: { DEFAULT: '#ccd3da', deep: '#aab4be' },
        ink: { DEFAULT: '#12151b', soft: '#454e5a' },
        paper: '#f7f8fa',
        night: { DEFAULT: '#0f1217', up: '#191e26', line: '#313945', soft: '#a9b2be' },
        amber: '#ffb84d',
      },
      fontFamily: { sans: ['var(--font-sans)', 'system-ui', 'sans-serif'], mono: ['var(--font-mono)', 'ui-monospace', 'monospace'] },
      maxWidth: { page: '88rem' },
    },
  },
  plugins: [],
};

export default config;
