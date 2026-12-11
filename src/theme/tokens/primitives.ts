/**
 * Primitive design tokens.
 *
 * These values are the raw source-of-truth for the design system.
 * They are intentionally free of semantic or component meaning so they can be
 * safely reused across light/dark themes and future brand updates.
 */

export const primitiveColors = {
  white: '#ffffff',
  offWhite: '#f5f7f4',
  background: {
    light: '#f4fff2',
    dark: '#003633',
  },
  surface: {
    light: '#ffffff',
    dark: '#1a1f1b',
    mintTint: '#efffe9',
  },
  outline: {
    light: '#111111',
  },
  text: {
    darkContrast: '#091109',
    mutedDark: '#A7F3D0',
    mutedLight: '#36503a',
  },
  primary: {
    green: '#3fc443',
    greenDark: '#2e8e31',
    greenSoft: '#7dff81',
    greenHover: '#3fa85a',
    greenBright: '#6af06f',
    greenLink: '#1f6b35',
    greenLinkHover: '#2d9449',
  },
  neutral: {
    100: '#ffffff',
    500: '#666666',
    600: '#555555',
    700: '#444444',
    800: '#222222',
    900: '#111111',
  },
} as const;

export const primitiveTypography = {
  fontFamily: {
    sans: '"Arial", Helvetica, sans-serif',
    serif: 'Georgia, serif',
    mono: '"Courier New", monospace',
  },
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 20,
    xl: 24,
  },
  fontWeight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeight: {
    body: 1.6,
    heading: 1.2,
    tight: 1.1,
  },
  letterSpacing: {
    none: '0px',
    tight: '0.5px',
  },
} as const;

export const primitiveSpacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  6: 24,
  8: 32,
  12: 48,
} as const;

export const primitiveSizing = {
  control: {
    height: {
      sm: 32,
      md: 40,
      lg: 48,
    },
  },
  icon: {
    sm: 16,
    md: 20,
    lg: 24,
  },
} as const;

export const primitiveRadius = {
  none: '0px',
  sm: '4px',
  md: '8px',
  lg: '16px',
  xl: '24px',
  full: '9999px',
} as const;

export const primitiveBorder = {
  width: {
    0: '0px',
    1: '1px',
    2: '2px',
    3: '3px',
  },
  style: {
    solid: 'solid',
  },
} as const;

export const primitiveShadow = {
  none: 'none',
  sm: '0 1px 2px rgba(0, 0, 0, 0.08)',
  md: '0 4px 12px rgba(0, 0, 0, 0.12)',
  lg: '0 8px 24px rgba(0, 0, 0, 0.16)',
} as const;

export const primitiveMotion = {
  duration: {
    fast: 150,
    normal: 250,
    slow: 350,
  },
  easing: {
    standard: 'ease',
  },
} as const;

export const primitiveZIndex = {
  base: 0,
  appBar: 1100,
  drawer: 1200,
  modal: 1300,
  popover: 1400,
  tooltip: 1500,
} as const;

export const primitiveBreakpoints = {
  xs: 0,
  sm: 600,
  md: 900,
  lg: 1200,
  xl: 1536,
} as const;

export const primitiveOpacity = {
  disabled: 0.5,
  overlay: 0.75,
} as const;

export type PrimitiveColorToken = typeof primitiveColors;
export type PrimitiveTypographyToken = typeof primitiveTypography;
export type PrimitiveSpacingToken = typeof primitiveSpacing;
export type PrimitiveSizingToken = typeof primitiveSizing;
export type PrimitiveRadiusToken = typeof primitiveRadius;
export type PrimitiveBorderToken = typeof primitiveBorder;
export type PrimitiveShadowToken = typeof primitiveShadow;
export type PrimitiveMotionToken = typeof primitiveMotion;
export type PrimitiveZIndexToken = typeof primitiveZIndex;
export type PrimitiveBreakpointsToken = typeof primitiveBreakpoints;
export type PrimitiveOpacityToken = typeof primitiveOpacity;
