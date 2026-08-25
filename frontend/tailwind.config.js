/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ocean: {
          DEFAULT: '#0B3D3E',
          light: '#12595B',
          dark: '#072728',
        },
        sand: {
          DEFAULT: '#F3ECDC',
          light: '#FAF7EF',
          dark: '#E4D9BE',
        },
        coral: {
          DEFAULT: '#E8623D',
          light: '#F0855F',
          dark: '#C74A29',
        },
        amber: {
          DEFAULT: '#D9A441',
          light: '#E6BE6E',
        },
        ink: {
          DEFAULT: '#1B2A3C',
          light: '#3A4D63',
        },
        sage: {
          DEFAULT: '#8FA998',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Work Sans"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        'perforation': 'radial-gradient(circle, var(--tw-perf-color, #E4D9BE) 2px, transparent 2.5px)',
      },
      boxShadow: {
        ticket: '0 10px 30px -10px rgba(11, 61, 62, 0.25)',
      },
      borderRadius: {
        ticket: '18px',
      },
    },
  },
  plugins: [],
};
