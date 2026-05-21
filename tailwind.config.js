/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        'slt-primary': '#0A4DA2',
        'slt-dark': '#072F6B',
        'slt-cyan': '#00AEEF',
        'slt-teal': '#00C2A8',
        'slt-bg': '#EFF6FF',
        'slt-border': '#C3D9F0',
      },
      backgroundImage: {
        'step-1': 'linear-gradient(160deg, #EEF6FF 0%, #DCF1FD 50%, #C7E8FB 100%)',
        'step-2': 'linear-gradient(160deg, #E8F5FD 0%, #C8E8F8 50%, #A8D8F5 100%)',
        'step-3': 'linear-gradient(160deg, #E4F6FB 0%, #B8E4F5 50%, #92D3F0 100%)',
        'step-4': 'linear-gradient(160deg, #EAF9FF 0%, #C4EEFB 50%, #9DE3F8 100%)',
        'step-5': 'linear-gradient(160deg, #EDF7FF 0%, #CCEEFF 50%, #A8DFFB 100%)',
        'step-6': 'linear-gradient(160deg, #EBF7FF 0%, #C7EAF9 50%, #99D3F3 100%)',
      },
    },
  },
  plugins: [],
}
