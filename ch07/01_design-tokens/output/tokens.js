/**
 * 디자인 토큰 — JavaScript ES6 모듈
 * 자동 생성: Style Dictionary
 * 소스: tokens.json → sd.config.json → output/tokens.js
 *
 * 사용 방법:
 *   import { colors, spacing, shadows } from './output/tokens.js';
 *   // React, Vue, Tailwind config 등에서 활용
 */

// ============================================
// PRIMITIVES
// ============================================

export const primitiveColors = {
  blue: {
    50:  '#EFF6FF',
    100: '#DBEAFE',
    200: '#BFDBFE',
    300: '#93C5FD',
    400: '#60A5FA',
    500: '#3B82F6',
    600: '#2563EB',
    700: '#1D4ED8',
    800: '#1E40AF',
    900: '#1E3A5F',
  },
  gray: {
    0:   '#FFFFFF',
    50:  '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },
  green: {
    100: '#D1FAE5',
    500: '#10B981',
    600: '#059669',
    700: '#047857',
    800: '#1A8754',
    900: '#146B43',
  },
  red: {
    100: '#FEE2E2',
    500: '#EF4444',
    600: '#DC2626',
  },
  yellow: {
    100: '#FEF3C7',
    500: '#F59E0B',
    600: '#D97706',
  },
};

export const primitiveSpacing = {
  0:  '0px',
  1:  '4px',
  2:  '8px',
  3:  '12px',
  4:  '16px',
  5:  '20px',
  6:  '24px',
  8:  '32px',
  10: '40px',
  12: '48px',
  16: '64px',
  20: '80px',
  24: '96px',
  30: '120px',
};

export const primitiveFontSize = {
  xs:   '12px',
  sm:   '14px',
  base: '16px',
  lg:   '18px',
  xl:   '20px',
  '2xl': '24px',
  '3xl': '30px',
  '4xl': '36px',
  '5xl': '48px',
};

export const primitiveBorderRadius = {
  none: '0px',
  sm:   '4px',
  md:   '8px',
  lg:   '12px',
  xl:   '16px',
  full: '9999px',
};

export const primitiveShadow = {
  sm:    '0 1px 2px rgba(0,0,0,0.05)',
  md:    '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)',
  lg:    '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)',
  xl:    '0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)',
  focus: '0 0 0 3px rgba(59,130,246,0.4)',
};

// ============================================
// SEMANTIC
// ============================================

export const colors = {
  primary:          primitiveColors.blue[900],
  primaryHover:     primitiveColors.blue[700],
  interactive:      primitiveColors.blue[500],
  surface:          primitiveColors.gray[0],
  background:       primitiveColors.gray[50],
  backgroundSubtle: primitiveColors.gray[100],
  textDefault:      primitiveColors.gray[900],
  textSubtle:       primitiveColors.gray[500],
  textDisabled:     primitiveColors.gray[400],
  textInverse:      primitiveColors.gray[0],
  border:           primitiveColors.gray[200],
  borderStrong:     primitiveColors.gray[400],
  success:          primitiveColors.green[600],
  successSubtle:    primitiveColors.green[100],
  error:            primitiveColors.red[600],
  errorSubtle:      primitiveColors.red[100],
  warning:          primitiveColors.yellow[600],
  warningSubtle:    primitiveColors.yellow[100],
  cta:              primitiveColors.green[800],
  ctaHover:         primitiveColors.green[900],
};

export const spacing = {
  xs:  primitiveSpacing[1],
  sm:  primitiveSpacing[2],
  md:  primitiveSpacing[4],
  lg:  primitiveSpacing[6],
  xl:  primitiveSpacing[8],
  '2xl': primitiveSpacing[12],
  '3xl': primitiveSpacing[16],
};

// ============================================
// COMPONENT
// ============================================

export const componentTokens = {
  button: {
    primaryBg:       colors.interactive,
    primaryHoverBg:  colors.primaryHover,
    primaryText:     colors.textInverse,
    secondaryBorder: colors.interactive,
    secondaryText:   colors.interactive,
    disabledBg:      primitiveColors.gray[200],
    disabledText:    colors.textDisabled,
    ctaBg:           colors.cta,
    ctaHoverBg:      colors.ctaHover,
    borderRadius:    primitiveBorderRadius.md,
  },
  input: {
    bg:            colors.surface,
    border:        colors.border,
    focusBorder:   colors.interactive,
    errorBorder:   colors.error,
    placeholder:   colors.textSubtle,
    text:          colors.textDefault,
    disabledBg:    colors.backgroundSubtle,
    borderRadius:  primitiveBorderRadius.md,
  },
  card: {
    bg:           colors.surface,
    border:       colors.border,
    shadow:       primitiveShadow.md,
    hoverShadow:  primitiveShadow.lg,
    borderRadius: primitiveBorderRadius.lg,
    padding:      spacing.lg,
  },
};

// ============================================
// Tailwind CSS config 연동용 (tailwind.config.js에서 사용)
// ============================================

export const tailwindTokens = {
  colors: {
    primary:     colors.primary,
    interactive: colors.interactive,
    surface:     colors.surface,
    background:  colors.background,
    text: {
      DEFAULT:  colors.textDefault,
      subtle:   colors.textSubtle,
      disabled: colors.textDisabled,
      inverse:  colors.textInverse,
    },
    border: {
      DEFAULT: colors.border,
      strong:  colors.borderStrong,
    },
    success: colors.success,
    error:   colors.error,
    warning: colors.warning,
    cta:     colors.cta,
  },
  spacing: primitiveSpacing,
  borderRadius: primitiveBorderRadius,
  boxShadow: primitiveShadow,
  fontSize: primitiveFontSize,
};

// Default export: 전체 토큰
export default {
  primitiveColors,
  primitiveSpacing,
  primitiveFontSize,
  primitiveBorderRadius,
  primitiveShadow,
  colors,
  spacing,
  componentTokens,
  tailwindTokens,
};
