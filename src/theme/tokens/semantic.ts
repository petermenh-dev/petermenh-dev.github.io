/**
 * Semantic tokens for the runtime theme.
 *
 * These tokens express intent and behavior rather than raw values. They are the
 * bridge between primitive tokens and the component/system layer.
 */

import {
  primitiveBorder,
  primitiveBreakpoints,
  primitiveColors,
  primitiveMotion,
  primitiveRadius,
  primitiveShadow,
  primitiveSpacing,
  primitiveTypography,
  primitiveZIndex,
} from './primitives';

export type SemanticMode = 'light' | 'dark';

export interface SemanticColorTokens {
  bg: {
    canvas: {
      default: string;
      elevated: string;
      muted: string;
    };
    page: {
      default: string;
      alternate: string;
    };
  };
  text: {
    primary: string;
    secondary: string;
    inverse: string;
    muted: string;
  };
  border: {
    default: string;
    subtle: string;
    strong: string;
  };
  action: {
    primary: {
      default: string;
      hover: string;
      active: string;
      text: string;
    };
    secondary: {
      default: string;
      hover: string;
      text: string;
    };
  };
  focus: {
    ring: string;
  };
  state: {
    disabled: string;
    hover: string;
    selected: string;
  };
  feedback: {
    success: string;
    warning: string;
    error: string;
  };
}

export interface SemanticSpacingTokens {
  layout: {
    section: number;
    content: number;
  };
  component: {
    gap: number;
    padding: number;
  };
}

export interface SemanticTypographyTokens {
  family: {
    sans: string;
    serif: string;
    mono: string;
  };
  body: {
    size: number;
    lineHeight: number;
    weight: number;
  };
  heading: {
    size: number;
    lineHeight: number;
    weight: number;
  };
  label: {
    size: number;
    weight: number;
    letterSpacing: string;
  };
}

export interface SemanticThemeTokens {
  mode: SemanticMode;
  color: SemanticColorTokens;
  spacing: SemanticSpacingTokens;
  type: SemanticTypographyTokens;
  runtime: {
    fontFamily: string;
    baseFontSize: number;
    spacingScale: number;
    borderRadiusScale: number;
  };
  radius: typeof primitiveRadius;
  border: typeof primitiveBorder;
  shadow: typeof primitiveShadow;
  motion: typeof primitiveMotion;
  zIndex: typeof primitiveZIndex;
  breakpoint: typeof primitiveBreakpoints;
}

export function resolveSemanticTokens(config: {
  mode: SemanticMode;
  primaryColor: string;
  backgroundColor: string;
  textColor: string;
  buttonTextColor: string;
  fontFamily?: string;
  baseFontSize?: number;
  spacingScale?: number;
  borderRadiusScale?: number;
}): SemanticThemeTokens {
  const {
    mode,
    primaryColor,
    backgroundColor,
    textColor,
    buttonTextColor,
    fontFamily = 'Arial',
    baseFontSize = primitiveTypography.fontSize.md,
    spacingScale = 8,
    borderRadiusScale = 1,
  } = config;
  const isDark = mode === 'dark';

  const color: SemanticColorTokens = {
    bg: {
      canvas: {
        default: backgroundColor,
        elevated: isDark ? primitiveColors.surface.dark : primitiveColors.white,
        muted: isDark ? primitiveColors.background.dark : primitiveColors.background.light,
      },
      page: {
        default: backgroundColor,
        alternate: isDark ? primitiveColors.surface.dark : primitiveColors.surface.light,
      },
    },
    text: {
      primary: textColor,
      secondary: isDark ? primitiveColors.text.mutedDark : primitiveColors.text.mutedLight,
      inverse: isDark ? primitiveColors.text.darkContrast : primitiveColors.white,
      muted: isDark ? primitiveColors.text.mutedDark : primitiveColors.text.mutedLight,
    },
    border: {
      default: isDark ? primitiveColors.offWhite : primitiveColors.outline.light,
      subtle: isDark ? primitiveColors.neutral[700] : primitiveColors.neutral[500],
      strong: isDark ? primitiveColors.white : primitiveColors.neutral[900],
    },
    action: {
      primary: {
        default: primaryColor,
        hover: primaryColor,
        active: primaryColor,
        text: buttonTextColor,
      },
      secondary: {
        default: isDark ? primitiveColors.background.light : primitiveColors.background.dark,
        hover: isDark ? primitiveColors.background.light : primitiveColors.background.dark,
        text: buttonTextColor,
      },
    },
    focus: {
      ring: primaryColor,
    },
    state: {
      disabled: primitiveColors.neutral[500],
      hover: primaryColor,
      selected: primaryColor,
    },
    feedback: {
      success: primitiveColors.primary.green,
      warning: primitiveColors.primary.greenBright,
      error: primitiveColors.primary.greenDark,
    },
  };

  const spacingScaleRatio = spacingScale / 8;
  const spacing: SemanticSpacingTokens = {
    layout: {
      section: Math.round(primitiveSpacing[6] * spacingScaleRatio),
      content: Math.round(primitiveSpacing[4] * spacingScaleRatio),
    },
    component: {
      gap: Math.round(primitiveSpacing[2] * spacingScaleRatio),
      padding: Math.round(primitiveSpacing[4] * spacingScaleRatio),
    },
  };

  const type: SemanticTypographyTokens = {
    family: {
      sans: `"${fontFamily}", Helvetica, sans-serif`,
      serif: primitiveTypography.fontFamily.serif,
      mono: primitiveTypography.fontFamily.mono,
    },
    body: {
      size: baseFontSize,
      lineHeight: primitiveTypography.lineHeight.body,
      weight: primitiveTypography.fontWeight.regular,
    },
    heading: {
      size: primitiveTypography.fontSize.xl,
      lineHeight: primitiveTypography.lineHeight.heading,
      weight: primitiveTypography.fontWeight.semibold,
    },
    label: {
      size: primitiveTypography.fontSize.sm,
      weight: primitiveTypography.fontWeight.medium,
      letterSpacing: primitiveTypography.letterSpacing.tight,
    },
  };

  return {
    mode,
    color,
    spacing,
    type,
    runtime: {
      fontFamily,
      baseFontSize,
      spacingScale,
      borderRadiusScale,
    },
    radius: primitiveRadius,
    border: primitiveBorder,
    shadow: primitiveShadow,
    motion: primitiveMotion,
    zIndex: primitiveZIndex,
    breakpoint: primitiveBreakpoints,
  };
}

export const semanticThemeTokensByMode = {
  light: resolveSemanticTokens({
    mode: 'light',
    primaryColor: primitiveColors.primary.green,
    backgroundColor: primitiveColors.background.light,
    textColor: primitiveColors.background.dark,
    buttonTextColor: primitiveColors.text.darkContrast,
  }),
  dark: resolveSemanticTokens({
    mode: 'dark',
    primaryColor: primitiveColors.primary.green,
    backgroundColor: primitiveColors.background.dark,
    textColor: primitiveColors.background.light,
    buttonTextColor: primitiveColors.background.light,
  }),
} as const;
