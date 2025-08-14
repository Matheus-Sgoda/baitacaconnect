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
        // Paleta Mata Atlântica - cores principais
        'primary': '#283618',      // Verde Escuro
        'background': '#FEFAE0',   // Bege / Areia
        'secondary': '#606C38',    // Verde Oliva
        'accent': '#BC6C25',       // Laranja Queimado
        'text-main': '#2B2B2B',    // Cinza Escuro
        
        // Alias para compatibilidade
        'mata-primary': '#283618',
        'mata-background': '#FEFAE0',
        'mata-secondary': '#606C38',
        'mata-accent': '#BC6C25',
        'mata-text': '#2B2B2B',
      },
      backgroundColor: {
        DEFAULT: '#FEFAE0',      // Cor de fundo padrão (background)
        'primary': '#283618',
        'secondary': '#606C38',
        'accent': '#BC6C25',
      },
      textColor: {
        DEFAULT: '#2B2B2B',      // Cor de texto padrão
        'primary': '#283618',
        'secondary': '#606C38',
        'accent': '#BC6C25',
        'main': '#2B2B2B',
      },
      borderColor: {
        DEFAULT: '#606C38',
        'primary': '#283618',
        'secondary': '#606C38',
        'accent': '#BC6C25',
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