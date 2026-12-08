import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: "#03466F",
        ink: "#062B42",
        signal: "#F0891D",
        "signal-dark": "#C96A0A",
        paper: "#F4F7F9",
        steel: "#4F6676",
        line: "#D3DDE4",
      },
      fontFamily: {
        sans: ['"Archivo Variable"', "Arial", "sans-serif"],
      },
      backgroundColor: {
        primary: "#03466e",
        secondary: "#ed631d",
        hover: "#303f47"
      },
      textColor: {
        primary: "#03466e",
        secondary: "#ed631d",
        hover: "#303f47",
        serviceTitle: "#f7bb5d"
      },
      borderColor: {
        primary: "#03466e",
        secondary: "#ed631d",
        hover: "#303f47"
      },
      backgroundImage: {
        'bg-degil': "url('../assets/bg-degil.png')",
      }
    },
    screens: {
      'xs': '544px',
      'sm': '640px',
      'md': '768px',
      '2md': '860px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    }
  },
  plugins: [],
}
export default config
