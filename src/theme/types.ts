// src/theme/types.ts
import { Theme } from '@mui/material/styles';

export interface CustomTheme extends Theme {
  customBorderRadius: {
    none: string;
    slightlyRound: string;
    semiRound: string;
    rounded: string;
    veryRound: string;
  };
  componentTokens: {
    appBar: {
      background: string;
      border: string;
      text: string;
      shadow: string;
    };
    card: {
      background: string;
      border: string;
      text: string;
      radius: string;
      shadow: string;
    };
    panel: {
      background: string;
      border: string;
      text: string;
      radius: string;
      shadow: string;
    };
    button: {
      primary: {
        background: string;
        hoverBackground: string;
        border: string;
        text: string;
        radius: string;
        focusRing: string;
      };
      secondary: {
        background: string;
        hoverBackground: string;
        border: string;
        text: string;
        radius: string;
        focusRing: string;
      };
    };
    input: {
      background: string;
      border: string;
      focusBorder: string;
      text: string;
      radius: string;
    };
  };
}

// Type guard to check if theme has custom properties
export const isCustomTheme = (theme: Theme): theme is CustomTheme => {
  return 'customBorderRadius' in theme;
};