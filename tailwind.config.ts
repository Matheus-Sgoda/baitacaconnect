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
        primary: '#283618',      // Verde Escuro
        background: '#FEFAE0',   // Bege / Areia
        secondary: '#606C38',    // Verde Oliva
        accent: '#BC6C25',       // Laranja Queimado
        'text-main': '#2B2B2B',  // Cinza Escuro
      },
      backgroundColor: {
        DEFAULT: '#FEFAE0',      // Cor de fundo padrão (background)
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
export default config