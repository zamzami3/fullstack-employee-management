/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        sidebar: '#1E293B',
        bodysoft: '#F1F5F9',
        'bodysoft-alt': '#F1F0E8',
        tablehead: '#89A8B2',
        textmain: '#334155',
        hadirBg: '#D1FAE5',
        hadirText: '#065F46',
        alpaBg: '#FEE2E2',
        alpaText: '#991B1B',
        cutiBg: '#DBEAFE',
        cutiText: '#1E40AF',
        primaryBlue: '#2563EB'
      }
    },
  },
  plugins: [],
}

