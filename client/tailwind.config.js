export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#05080b',
        panel: '#08101a',
        accent: '#00f0ff',
        neon: '#00e5ff',
        border: '#13212b',
      },
      boxShadow: {
        glow: '0 0 40px rgba(0, 224, 255, 0.12)',
      },
    },
  },
  plugins: [],
};
