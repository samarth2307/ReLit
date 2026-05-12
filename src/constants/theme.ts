export const Colors = {
  // Primary palette — burgundy/mauve
  primary: '#723652',
  primaryDark: '#5a2a40',
  primaryMid: '#8e4d6a',
  primaryLight: 'rgba(114,54,82,0.1)',
  primaryGlow: 'rgba(114,54,82,0.4)',

  // Secondary palette — amber
  secondary: '#753a00',
  secondaryMid: '#984e02',
  secondaryLight: 'rgba(117,58,0,0.05)',

  // Accent
  accentPink: '#fdf2f8',
  accentOrange: '#ffdcc5',

  // Backgrounds
  background: '#f8f9fb',
  white: '#ffffff',
  cardBg: 'rgba(255,255,255,0.7)',
  cardBgDark: 'rgba(255,255,255,0.8)',
  navBg: 'rgba(255,255,255,0.8)',
  headerBg: 'rgba(255,255,255,0.7)',

  // Text
  textPrimary: '#191c1e',
  textSecondary: '#514348',
  textMuted: '#94a3b8',
  textLight: '#64748b',
  textWhite: '#ffffff',
  textWhiteDim: 'rgba(255,255,255,0.7)',

  // Borders
  borderLight: 'rgba(255,255,255,0.5)',
  borderLighter: 'rgba(255,255,255,0.4)',
  borderWhite: 'rgba(255,255,255,0.2)',
  borderPrimary: 'rgba(213,193,199,0.1)',

  // Utility
  gray: '#e7e8ea',
  grayMid: '#edeef0',
  grayDark: '#cbd5e1',
  divider: '#e2e8f0',
  placeholder: 'rgba(131,115,120,0.6)',
};

export const Gradients = {
  primary: ['#723652', '#8e4d6a'] as const,
  primaryLR: ['#723652', '#994345', '#8e4d6a'] as const,
  secondary: ['#753a00', '#984e02'] as const,
  heroCard: ['#753a00', '#984e02'] as const,
  researcherCard: ['#723652', '#8e4d6a'] as const,
  overlay: ['rgba(114,54,82,0)', 'rgba(114,54,82,0.4)'] as const,
  radialPink: 'rgba(253,242,248,1)',
  radialOrange: 'rgba(255,247,237,1)',
};

export const Typography = {
  // Manrope headings
  h1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 36, letterSpacing: -1.8 },
  h2: { fontFamily: 'Manrope_800ExtraBold', fontSize: 30, letterSpacing: -1.5 },
  h3: { fontFamily: 'Manrope_700Bold', fontSize: 24 },
  h4: { fontFamily: 'Manrope_700Bold', fontSize: 20 },
  h5: { fontFamily: 'Manrope_700Bold', fontSize: 18 },
  h6: { fontFamily: 'Manrope_700Bold', fontSize: 16 },
  display: { fontFamily: 'Manrope_800ExtraBold', fontSize: 48, letterSpacing: -2.4 },
  metricLg: { fontFamily: 'Manrope_800ExtraBold', fontSize: 24 },

  // Inter body
  bodyLg: { fontFamily: 'Inter_400Regular', fontSize: 16, lineHeight: 26 },
  body: { fontFamily: 'Inter_400Regular', fontSize: 14, lineHeight: 20 },
  bodySm: { fontFamily: 'Inter_400Regular', fontSize: 12, lineHeight: 16 },
  bodyMd: { fontFamily: 'Inter_500Medium', fontSize: 16 },
  label: { fontFamily: 'Inter_600SemiBold', fontSize: 12, letterSpacing: 1.2, textTransform: 'uppercase' as const },
  labelSm: { fontFamily: 'Inter_600SemiBold', fontSize: 10, letterSpacing: 1, textTransform: 'uppercase' as const },
  btnLabel: { fontFamily: 'Inter_600SemiBold', fontSize: 16 },
  btnSm: { fontFamily: 'Inter_600SemiBold', fontSize: 14 },
  caption: { fontFamily: 'Inter_500Medium', fontSize: 14, letterSpacing: 0.35 },
  captionSm: { fontFamily: 'Inter_500Medium', fontSize: 12 },
  placeholder: { fontFamily: 'Inter_500Medium', fontSize: 16 },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 48,
  huge: 64,
  pagePadding: 24,
  topPad: 96,
  bottomPad: 128,
};

export const Radius = {
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
  xxxl: 48,
  full: 9999,
};

export const Shadows = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 30,
    elevation: 3,
  },
  cardMd: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 40,
    elevation: 5,
  },
  nav: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.08,
    shadowRadius: 40,
    elevation: 10,
  },
  glow: {
    shadowColor: '#723652',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 6,
  },
  button: {
    shadowColor: '#723652',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 4,
  },
};
