import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        emerald: {
          bg: '#0f1a12',
          surface: '#162a1c',
          accent: '#22c55e',
          muted: '#86efac',
          pain: '#f87171',
          border: '#22c55e22',
        },
        clinical: {
          bg: '#f4f7f9',
          surface: '#e8f5ee',
          accent: '#15803d',
          muted: '#1a5c35',
          pain: '#f87171',
          border: '#a7f3c0',
        },
      },
    },
  },
  plugins: [],
}

export default config
