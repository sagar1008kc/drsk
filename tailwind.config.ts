import type { Config } from 'tailwindcss';

/** The main page is cream with rust. The portfolio starts as night with amber and goes on in fog, a light gray. */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#12151b', soft: '#454e5a' },
        cream: { DEFAULT: '#f7f8f3', line: '#dcddd4' },
        rust: '#c2503a',
        moss: '#565d56',
        fog: { DEFAULT: '#eaecee', line: '#c9cdd2' },
        night: { DEFAULT: '#0f1217', soft: '#a9b2be' },
        amber: '#ffb84d',
      },
      fontFamily: { sans: ['var(--font-sans)', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
};

export default config;
