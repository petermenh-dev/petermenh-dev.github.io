/**
 * Builds a complete MUI theme from runtime customization settings.
 * Called whenever settings change; the result is passed to ThemeProvider.
 */

import { createTheme } from '@mui/material/styles';
import type { ThemeSettings } from './customization';
import { resolveSemanticTokens } from './tokens';
import type { SemanticThemeTokens } from './tokens';
import {
  COLOR_BACKGROUND_DARK,
  COLOR_BACKGROUND_LIGHT,
  COLOR_NEUTRAL_100,
  COLOR_NEUTRAL_500,
  COLOR_NEUTRAL_600,
  COLOR_NEUTRAL_700,
  COLOR_NEUTRAL_800,
  COLOR_NEUTRAL_900,
  COLOR_OFF_WHITE,
  COLOR_OUTLINE_LIGHT,
  COLOR_SURFACE_DARK,
  COLOR_SURFACE_LIGHT,
  COLOR_TEXT_DARK_CONTRAST,
  COLOR_TEXT_MUTED_DARK,
  COLOR_TEXT_MUTED_LIGHT,
  COLOR_WHITE,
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

  const isDark = mode === 'dark';
  const semanticTokens = resolveSemanticTokens({
    mode,
    primaryColor,
    backgroundColor,
    textColor,
    buttonTextColor,
  });

  // Surface and outline colors derived from semantic token intent and palette mode
  const surfaceColor = isDark ? semanticTokens.color.bg.page.alternate : semanticTokens.color.bg.canvas.elevated;
  const outlineColor = semanticTokens.color.border.default;
  const secondaryMain = semanticTokens.color.action.secondary.default;
  const secondaryContrast = semanticTokens.color.action.secondary.text;

  // Border radius values scaled by the user's factor
  const baseRadius = Math.round(borderRadiusScale * 8);
  const customBorderRadius = {
    none: '0px',
    slightlyRound: `${Math.round(borderRadiusScale * 4)}px`,
    semiRound: `${Math.round(borderRadiusScale * 8)}px`,
    rounded: `${Math.round(borderRadiusScale * 16)}px`,
    veryRound: `${Math.round(borderRadiusScale * 40)}px`,
  };

  // The CSS filter for the invert-colors feature; hue-rotate keeps skin tones bearable
  const bodyFilter = invertColors ? 'invert(1) hue-rotate(180deg)' : 'none';

  return createTheme({
    semanticTokens,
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
      fontFamily: `"${fontFamily}", Helvetica, sans-serif`,
      fontSize: baseFontSize,
      h1: { fontWeight: 600 },
      h2: { fontWeight: 600 },
      h3: { fontWeight: 600 },
    },
    spacing: spacingScale,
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
            font-family: "${fontFamily}", Helvetica, sans-serif;
            background-color: ${backgroundColor};
            color: ${textColor};
            line-height: 1.6;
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
            font-weight: 600;
            line-height: 1.2;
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
            backgroundColor: semanticTokens.color.bg.canvas.elevated,
            color: semanticTokens.color.text.primary,
            borderBottom: `2px solid ${semanticTokens.color.border.default}`,
            boxShadow: 'none',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundColor: semanticTokens.color.bg.canvas.elevated,
            border: `2px solid ${semanticTokens.color.border.default}`,
            boxShadow: 'none',
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundColor: semanticTokens.color.bg.canvas.elevated,
            border: `2px solid ${semanticTokens.color.border.default}`,
            boxShadow: 'none',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderWidth: 2,
            borderStyle: 'solid',
            borderRadius: baseRadius,
            padding: '0.6em 1.2em',
            fontSize: '1em',
            fontWeight: 500,
            fontFamily: 'inherit',
            cursor: 'pointer',
            transition: 'background-color 0.25s, border-color 0.25s, color 0.25s',
            boxShadow: 'none',
            textTransform: 'none' as const,
            '&:focus, &:focus-visible': {
              outline: `3px solid ${semanticTokens.color.focus.ring}`,
              outlineOffset: 2,
            },
            '&:hover': {
              boxShadow: 'none',
            },
          },
          containedPrimary: {
            backgroundColor: semanticTokens.color.action.primary.default,
            borderColor: semanticTokens.color.border.default,
            color: semanticTokens.color.action.primary.text,
          },
          containedSecondary: {
            backgroundColor: semanticTokens.color.action.secondary.default,
            borderColor: semanticTokens.color.border.default,
            color: semanticTokens.color.action.secondary.text,
          },
          outlinedPrimary: {
            backgroundColor: semanticTokens.color.bg.canvas.elevated,
            borderColor: semanticTokens.color.border.default,
            color: semanticTokens.color.action.primary.text,
          },
          outlinedSecondary: {
            backgroundColor: semanticTokens.color.action.secondary.default,
            borderColor: semanticTokens.color.border.default,
            color: semanticTokens.color.action.secondary.text,
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            border: `1px solid ${outlineColor}`,
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            backgroundColor: semanticTokens.color.bg.canvas.elevated,
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: semanticTokens.color.border.default,
              borderWidth: 2,
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: semanticTokens.color.action.primary.default,
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: semanticTokens.color.action.primary.default,
            },
          },
        },
      },
    },
  });
}
