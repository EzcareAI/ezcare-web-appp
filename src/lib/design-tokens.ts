// Design Tokens for EZCare AI
export const colors = {
  // Primary Brand Colors - More Vibrant
  primary: {
    50: '#E0F7FA',
    100: '#B2EBF2', 
    200: '#80DEEA',
    300: '#4DD0E1',
    400: '#26C6DA',
    500: '#00BCD4', // Main brand color - more vibrant
    600: '#00ACC1',
    700: '#0097A7',
    800: '#00838F',
    900: '#006064'
  },
  
  // Secondary Colors - More Vibrant
  secondary: {
    cyan: '#00E5FF',
    teal: '#1DE9B6',
    mint: '#64FFDA'
  },
  
  // Gradient Colors - More Vibrant
  gradient: {
    primary: 'linear-gradient(135deg, #00E5FF 0%, #1DE9B6 100%)',
    primaryReverse: 'linear-gradient(135deg, #1DE9B6 0%, #00E5FF 100%)',
    light: 'linear-gradient(135deg, #E0F7FA 0%, #B2EBF2 100%)',
    background: 'linear-gradient(135deg, #B2EBF2 0%, #80DEEA 50%, #4DD0E1 100%)'
  },
  
  // Background Colors - More Vibrant
  background: {
    primary: '#B2EBF2',
    secondary: '#E0F7FA',
    card: '#FFFFFF',
    overlay: 'rgba(255, 255, 255, 0.95)'
  },
  
  // Text Colors - Higher Contrast
  text: {
    primary: '#263238',
    secondary: '#37474F',
    tertiary: '#546E7A',
    white: '#FFFFFF',
    muted: '#78909C'
  },
  
  // Option Colors - More Vibrant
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
  
  // Status Colors - More Vibrant
  status: {
    success: '#4CAF50',
    warning: '#FF9800',
    error: '#F44336',
    info: '#2196F3'
  }
} as const;

export const typography = {
  fontFamily: {
    sans: ['Inter', 'system-ui', 'sans-serif'],
    display: ['Inter', 'system-ui', 'sans-serif']
  },
  
  fontSize: {
    xs: '0.75rem',     // 12px
    sm: '0.875rem',    // 14px  
    base: '1rem',      // 16px
    lg: '1.125rem',    // 18px
    xl: '1.25rem',     // 20px
    '2xl': '1.5rem',   // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem',  // 36px
    '5xl': '3rem'      // 48px
  },
  
  fontWeight: {
    normal: '400',
    medium: '500', 
    semibold: '600',
    bold: '700'
  },
  
  lineHeight: {
    tight: '1.25',
    normal: '1.5',
    relaxed: '1.75'
  }
} as const;

export const spacing = {
  xs: '0.5rem',    // 8px
  sm: '0.75rem',   // 12px
  md: '1rem',      // 16px
  lg: '1.5rem',    // 24px
  xl: '2rem',      // 32px
  '2xl': '3rem',   // 48px
  '3xl': '4rem',   // 64px
  '4xl': '6rem'    // 96px
} as const;

export const borderRadius = {
  sm: '0.375rem',  // 6px
  md: '0.5rem',    // 8px
  lg: '0.75rem',   // 12px
  xl: '1rem',      // 16px
  '2xl': '1.5rem', // 24px
  full: '9999px'
} as const;

export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
} as const;