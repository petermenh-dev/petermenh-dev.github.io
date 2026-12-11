/**
 * Builds a complete MUI theme from runtime customization settings.
 * Called whenever settings change; the result is passed to ThemeProvider.
 */

import { createTheme } from '@mui/material/styles';
import type { ThemeSettings } from './customization';
import { resolveComponentTokens, resolveSemanticTokens } from './tokens';
import type { ComponentThemeTokens, SemanticThemeTokens } from './tokens';
import {
  COLOR_NEUTRAL_100,
  COLOR_NEUTRAL_500,
  COLOR_NEUTRAL_600,
  COLOR_NEUTRAL_700,
  COLOR_NEUTRAL_800,
  COLOR_NEUTRAL_900,
} from './colors';

// Extend MUI theme types to include our custom border radius tokens.
declare module '@mui/material/styles' {
  interface Theme {
    customBorderRadius: {
      none: string;
      slightlyRound: string;
      semiRound: string;
      rounded: string;
      veryRound: string;
    };
    semanticTokens: SemanticThemeTokens;
    componentTokens: ComponentThemeTokens;
  }

  interface ThemeOptions {
    customBorderRadius?: {
      none?: string;
      slightlyRound?: string;
      semiRound?: string;
      rounded?: string;
      veryRound?: string;
    };
    semanticTokens?: SemanticThemeTokens;
    componentTokens?: ComponentThemeTokens;
  }
}

/**
 * Derives a full MUI theme object from user-controlled settings.
 * All color, radius, typography, and spacing tokens come from settings.
 */
export function buildTheme(settings: ThemeSettings) {
  const {
    mode,
    primaryColor,
    backgroundColor,
    textColor,
    borderRadiusScale,
    fontFamily,
    baseFontSize,
    spacingScale,
    invertColors,
    buttonTextColor,
  } = settings;

  const semanticTokens = resolveSemanticTokens({
    mode,
    primaryColor,
    backgroundColor,
    textColor,
    buttonTextColor,
    fontFamily,
    baseFontSize,
    spacingScale,
    borderRadiusScale,
  });
  const componentTokens = resolveComponentTokens(semanticTokens);

  // Surface and outline colors derived from semantic token intent and palette mode
  const secondaryMain = semanticTokens.color.action.secondary.default;
  const secondaryContrast = semanticTokens.color.action.secondary.text;

  // Border radius values scaled by the semantic runtime configuration.
  const baseRadius = Math.round(semanticTokens.runtime.borderRadiusScale * 8);
  const customBorderRadius = {
    none: semanticTokens.radius.none,
    slightlyRound: `${Math.round(semanticTokens.runtime.borderRadiusScale * 4)}px`,
    semiRound: `${Math.round(semanticTokens.runtime.borderRadiusScale * 8)}px`,
    rounded: `${Math.round(semanticTokens.runtime.borderRadiusScale * 16)}px`,
    veryRound: `${Math.round(semanticTokens.runtime.borderRadiusScale * 40)}px`,
  };

  // The CSS filter for the invert-colors feature; hue-rotate keeps skin tones bearable
  const bodyFilter = invertColors ? 'invert(1) hue-rotate(180deg)' : 'none';

  return createTheme({
    semanticTokens,
    componentTokens,
    palette: {
      mode,
      primary: {
        main: semanticTokens.color.action.primary.default,
        contrastText: semanticTokens.color.action.primary.text,
      },
      secondary: {
        main: secondaryMain,
        contrastText: secondaryContrast,
      },
      text: {
        primary: semanticTokens.color.text.primary,
        secondary: semanticTokens.color.text.secondary,
      },
      background: {
        default: semanticTokens.color.bg.canvas.default,
        paper: semanticTokens.color.bg.canvas.elevated,
      },
      divider: semanticTokens.color.border.default,
    },
    typography: {
      fontFamily: semanticTokens.type.family.sans,
      fontSize: semanticTokens.type.body.size,
      h1: { fontWeight: semanticTokens.type.heading.weight },
      h2: { fontWeight: semanticTokens.type.heading.weight },
      h3: { fontWeight: semanticTokens.type.heading.weight },
    },
    spacing: semanticTokens.runtime.spacingScale,
    shape: {
      borderRadius: baseRadius,
    },
    customBorderRadius,
    components: {
      MuiCssBaseline: {
        styleOverrides: `
          :root {
            --color-neutral-100: ${COLOR_NEUTRAL_100};
            --color-neutral-900: ${COLOR_NEUTRAL_900};
            --color-neutral-800: ${COLOR_NEUTRAL_800};
            --color-neutral-700: ${COLOR_NEUTRAL_700};
            --color-neutral-600: ${COLOR_NEUTRAL_600};
            --color-neutral-500: ${COLOR_NEUTRAL_500};
            --color-background-default: ${semanticTokens.color.bg.canvas.default};
            --color-text-primary: ${semanticTokens.color.text.primary};
            --color-surface: ${semanticTokens.color.bg.canvas.elevated};
            --color-outline: ${semanticTokens.color.border.default};
            --color-primary-main: ${semanticTokens.color.action.primary.default};
            --color-secondary-main: ${semanticTokens.color.action.secondary.default};
            --color-secondary-contrast: ${semanticTokens.color.action.secondary.text};
          }
          html {
            font-synthesis: none;
            text-rendering: optimizeLegibility;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
          }
          *, *::before, *::after {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
          }
          body {
            font-family: ${semanticTokens.type.family.sans};
            background-color: ${semanticTokens.color.bg.canvas.default};
            color: ${semanticTokens.color.text.primary};
            line-height: ${semanticTokens.type.body.lineHeight};
            min-width: 320px;
            min-height: 100vh;
            overflow-y: scroll;
            filter: ${bodyFilter};
          }
          a {
            color: ${primaryColor};
            text-decoration: none;
          }
          a:hover {
            opacity: 0.8;
          }
          img {
            max-width: 100%;
            display: block;
          }
          h1, h2, h3, h4, h5, h6 {
            font-weight: ${semanticTokens.type.heading.weight};
            line-height: ${semanticTokens.type.heading.lineHeight};
          }
          h1 {
            font-size: 3.2em;
            line-height: 1.1;
          }
          .container {
            width: 90%;
            max-width: 1200px;
            margin: 0 auto;
          }
        `,
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: componentTokens.appBar.background,
            color: componentTokens.appBar.text,
            borderBottom: `2px solid ${componentTokens.appBar.border}`,
            boxShadow: componentTokens.appBar.shadow,
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundColor: componentTokens.panel.background,
            border: `2px solid ${componentTokens.panel.border}`,
            boxShadow: componentTokens.panel.shadow,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundColor: componentTokens.card.background,
            border: `2px solid ${componentTokens.card.border}`,
            boxShadow: componentTokens.card.shadow,
            borderRadius: componentTokens.card.radius,
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderWidth: Number.parseInt(semanticTokens.border.width[2], 10),
            borderStyle: semanticTokens.border.style.solid,
            borderRadius: componentTokens.button.primary.radius,
            padding: '0.6em 1.2em',
            fontSize: '1em',
            fontWeight: semanticTokens.type.label.weight,
            fontFamily: 'inherit',
            cursor: 'pointer',
            transition: `background-color ${semanticTokens.motion.duration.normal}ms ${semanticTokens.motion.easing.standard}, border-color ${semanticTokens.motion.duration.normal}ms ${semanticTokens.motion.easing.standard}, color ${semanticTokens.motion.duration.normal}ms ${semanticTokens.motion.easing.standard}`,
            boxShadow: semanticTokens.shadow.none,
            textTransform: 'none' as const,
            '&:focus, &:focus-visible': {
              outline: `3px solid ${componentTokens.button.primary.focusRing}`,
              outlineOffset: 2,
            },
            '&:hover': {
              boxShadow: semanticTokens.shadow.none,
            },
          },
          containedPrimary: {
            backgroundColor: componentTokens.button.primary.background,
            borderColor: componentTokens.button.primary.border,
            color: componentTokens.button.primary.text,
          },
          containedSecondary: {
            backgroundColor: componentTokens.button.secondary.background,
            borderColor: componentTokens.button.secondary.border,
            color: componentTokens.button.secondary.text,
          },
          outlinedPrimary: {
            backgroundColor: componentTokens.card.background,
            borderColor: componentTokens.button.primary.border,
            color: componentTokens.button.primary.text,
          },
          outlinedSecondary: {
            backgroundColor: componentTokens.button.secondary.background,
            borderColor: componentTokens.button.secondary.border,
            color: componentTokens.button.secondary.text,
          },
        },
      },
      MuiButtonBase: {
        styleOverrides: {
          root: {
            '&:focus-visible': {
              outline: `3px solid ${componentTokens.button.primary.focusRing}`,
              outlineOffset: 2,
            },
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            '&:focus-visible': {
              outline: `3px solid ${componentTokens.button.primary.focusRing}`,
              outlineOffset: 2,
            },
          },
        },
      },
      MuiToggleButton: {
        styleOverrides: {
          root: {
            '&.Mui-focusVisible': {
              outline: `3px solid ${componentTokens.button.primary.focusRing}`,
              outlineOffset: 2,
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            border: `1px solid ${componentTokens.button.primary.border}`,
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            backgroundColor: componentTokens.input.background,
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: componentTokens.input.border,
              borderWidth: 2,
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: componentTokens.input.focusBorder,
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: componentTokens.input.focusBorder,
            },
            '&.Mui-focused': {
              boxShadow: `0 0 0 3px ${componentTokens.button.primary.focusRing}33`,
            },
          },
        },
      },
    },
  });
}
