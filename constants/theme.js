// AI Tutor Design System
// Premium dark theme with vibrant gradients

export const colors = {
  // Core background colors
  background: {
    primary: '#0a0a1a',
    secondary: '#12122a',
    tertiary: '#1a1a3a',
    card: 'rgba(255, 255, 255, 0.05)',
    cardHover: 'rgba(255, 255, 255, 0.08)',
  },
  
  // Text colors
  text: {
    primary: '#ffffff',
    secondary: 'rgba(255, 255, 255, 0.7)',
    tertiary: 'rgba(255, 255, 255, 0.5)',
    inverse: '#0a0a1a',
  },
  
  // Accent gradients for courses
  gradients: {
    purple: ['#667eea', '#764ba2'],
    blue: ['#4facfe', '#00f2fe'],
    orange: ['#f093fb', '#f5576c'],
    green: ['#11998e', '#38ef7d'],
    pink: ['#ee0979', '#ff6a00'],
    cyan: ['#00c6fb', '#005bea'],
    gold: ['#f2994a', '#f2c94c'],
    red: ['#ff416c', '#ff4b2b'],
  },
  
  // Semantic colors
  success: '#38ef7d',
  error: '#ff4b2b',
  warning: '#f2c94c',
  info: '#4facfe',
  
  // UI elements
  border: 'rgba(255, 255, 255, 0.1)',
  divider: 'rgba(255, 255, 255, 0.05)',
  overlay: 'rgba(0, 0, 0, 0.5)',
};

export const typography = {
  fontFamily: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
  },
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
  },
  fontWeight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
  '6xl': 64,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  full: 9999,
};

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 8,
  },
  glow: (color) => ({
    shadowColor: color,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  }),
};

// Course-specific theme mappings
export const courseThemes = {
  'intro-to-ai': { gradient: 'purple', icon: 'brain' },
  'machine-learning': { gradient: 'blue', icon: 'trending-up' },
  'deep-learning': { gradient: 'orange', icon: 'layers' },
  'nlp': { gradient: 'green', icon: 'message-circle' },
  'computer-vision': { gradient: 'pink', icon: 'eye' },
  'reinforcement-learning': { gradient: 'cyan', icon: 'target' },
  'generative-ai': { gradient: 'gold', icon: 'zap' },
  'ai-ethics': { gradient: 'red', icon: 'shield' },
};
