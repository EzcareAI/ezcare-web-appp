/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#E0F7FA',
          100: '#B2EBF2', 
          200: '#80DEEA',
          300: '#4DD0E1',
          400: '#26C6DA',
          500: '#00BCD4',
          600: '#00ACC1',
          700: '#0097A7',
          800: '#00838F',
          900: '#006064'
        },
        secondary: {
          cyan: '#00E5FF',
          teal: '#1DE9B6',
          mint: '#64FFDA'
        },
        background: {
          primary: '#B2EBF2',
          secondary: '#E0F7FA',
          card: '#FFFFFF',
          overlay: 'rgba(255, 255, 255, 0.95)'
        },
        text: {
          primary: '#263238',
          secondary: '#37474F',
          tertiary: '#546E7A',
          white: '#FFFFFF',
          muted: '#78909C'
        },
        options: {
          female: {
            bg: '#FCE4EC',
            icon: '#E91E63',
            text: '#AD1457'
          },
          male: {
            bg: '#E3F2FD', 
            icon: '#2196F3',
            text: '#1565C0'
          },
          other: {
            bg: '#F3E5F5',
            icon: '#9C27B0', 
            text: '#7B1FA2'
          }
        },
        status: {
          success: '#4CAF50',
          warning: '#FF9800',
          error: '#F44336',
          info: '#2196F3'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif']
      },
      fontSize: {
        xs: '0.75rem',
        sm: '0.875rem',
        base: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
        '2xl': '1.5rem',
        '3xl': '1.875rem',
        '4xl': '2.25rem',
        '5xl': '3rem'
      },
      spacing: {
        xs: '0.5rem',
        sm: '0.75rem',
        md: '1rem',
        lg: '1.5rem',
        xl: '2rem',
        '2xl': '3rem',
        '3xl': '4rem',
        '4xl': '6rem'
      },
      borderRadius: {
        sm: '0.375rem',
        md: '0.5rem',
        lg: '0.75rem',
        xl: '1rem',
        '2xl': '1.5rem',
        full: '9999px'
      },
      boxShadow: {
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #00E5FF 0%, #1DE9B6 100%)',
        'gradient-primary-reverse': 'linear-gradient(135deg, #1DE9B6 0%, #00E5FF 100%)',
        'gradient-light': 'linear-gradient(135deg, #E0F7FA 0%, #B2EBF2 100%)',
        'gradient-background': 'linear-gradient(135deg, #B2EBF2 0%, #80DEEA 50%, #4DD0E1 100%)'
      }
    },
  },
  plugins: [],
}