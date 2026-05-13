export const colors = {
  // Primary colors
  primary: '#0F3D56',
  secondary: '#27AE60',
  accent: '#F39C12',
  
  // Backgrounds
  background: '#FFFFFF',
  surface: '#F7FAFC',
  
  // Text colors
  foreground: '#102A43',
  foregroundSecondary: '#5C6B7A',
  foregroundTertiary: '#9BA1A6',
  
  // Borders
  border: '#E5E7EB',
  
  // Status colors
  statusPending: '#FEF3E2',
  statusPendingText: '#B8860B',
  statusAccepted: '#E8FCF8',
  statusAcceptedText: '#128579',
  statusRejected: '#FCE8E8',
  statusRejectedText: '#C41E3A',
  statusNegotiating: '#E8F0FC',
  statusNegotiatingText: '#1E40AF',
  
  // Semantic colors
  success: '#27AE60',
  warning: '#F39C12',
  error: '#E74C3C',
  info: '#3498DB',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 999,
};

export const typography = {
  h1: {
    fontSize: 28,
    fontWeight: '700' as const,
    lineHeight: 34,
  },
  h2: {
    fontSize: 24,
    fontWeight: '700' as const,
    lineHeight: 30,
  },
  h3: {
    fontSize: 20,
    fontWeight: '700' as const,
    lineHeight: 26,
  },
  body: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  bodySmall: {
    fontSize: 13,
    fontWeight: '400' as const,
    lineHeight: 18,
  },
  label: {
    fontSize: 12,
    fontWeight: '600' as const,
    lineHeight: 16,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
  },
};
