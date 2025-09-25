import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        caveat: ['var(--font-caveat)'],
        'dancing-script': ['var(--font-dancing-script)'],
        pacifico: ['var(--font-pacifico)'],
      },
    },
  },
  plugins: [],
}
export default config
