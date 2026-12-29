import type { Config } from 'tailwindcss';

/** One color: the teal of the logo and of the portrait. Everything else is ink and paper. */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        field: { DEFAULT: '#08696a', deep: '#054c4d', bright: '#08918d' },
        ink: { DEFAULT: '#0c1f20', soft: '#475b5c' },
        paper: { DEFAULT: '#ffffff', dim: '#eef4f3' },
        rule: '#cbd9d8',
      },
      fontFamily: { sans: ['var(--font-sans)', 'system-ui', 'sans-serif'] },
      maxWidth: { page: '88rem' },
    },
  },
  plugins: [],
};

export default config;
