// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Adjust based on your Vite project
  ],
  theme: {
    extend: {
      colors: {
        'indigo-mist': {
          '50':  '#f5f6ff',
          '100': '#e0e4ff',
          '200': '#c5cdff',
          '300': '#a0aeff',
          '400': '#7b8eff',
          '500': '#566eff',
          '600': '#3f56e0',
          '700': '#3346b4',
          '800': '#2c3a8c',
          '900': '#242f6f',
          '950': '#1b214f',
        },
        'sky-glow': {
          '50':  '#ecfeff',
          '100': '#cffafe',
          '200': '#a5f3fc',
          '300': '#67e8f9',
          '400': '#22d3ee',
          '500': '#06b6d4', // Primary button
          '600': '#0891b2',
          '700': '#0e7490',
          '800': '#155e75',
          '900': '#164e63',
          '950': '#083344',
        },
      },
    },
  },
  plugins: [],
}
