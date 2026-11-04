/**
 * Component-level design tokens.
 *
 * These tokens map semantic intent into concrete values for the app's most
 * reused component surfaces, while keeping the runtime theme generation clearly
 * separated from the primitive and semantic layers.
 */

import type { SemanticThemeTokens } from './semantic';

export interface ComponentButtonTokenGroup {
  background: string;
  hoverBackground: string;
  border: string;
  text: string;
  radius: string;
  focusRing: string;
}

export interface ComponentSurfaceTokenGroup {
  background: string;
  border: string;
  text: string;
  radius: string;
  shadow: string;
}

export interface ComponentInputTokenGroup {
  background: string;
  border: string;
  focusBorder: string;
  text: string;
  radius: string;
}

export interface ComponentThemeTokens {
  appBar: {
    background: string;
    border: string;
    text: string;
    shadow: string;
  };
  card: ComponentSurfaceTokenGroup;
  panel: ComponentSurfaceTokenGroup;
  button: {
    primary: ComponentButtonTokenGroup;
    secondary: ComponentButtonTokenGroup;
  };
  input: ComponentInputTokenGroup;
}

export function resolveComponentTokens(semantic: SemanticThemeTokens): ComponentThemeTokens {
  return {
    appBar: {
      background: semantic.color.bg.canvas.elevated,
      border: semantic.color.border.default,
      text: semantic.color.text.primary,
      shadow: semantic.shadow.sm,
    },
    card: {
      background: semantic.color.bg.canvas.elevated,
      border: semantic.color.border.default,
      text: semantic.color.text.primary,
      radius: semantic.radius.lg,
      shadow: semantic.shadow.sm,
    },
    panel: {
      background: semantic.color.bg.page.alternate,
      border: semantic.color.border.subtle,
      text: semantic.color.text.primary,
      radius: semantic.radius.md,
      shadow: semantic.shadow.md,
    },
    button: {
      primary: {
        background: semantic.color.action.primary.default,
        hoverBackground: semantic.color.action.primary.hover,
        border: semantic.color.border.default,
        text: semantic.color.action.primary.text,
        radius: semantic.radius.md,
        focusRing: semantic.color.focus.ring,
      },
      secondary: {
        background: semantic.color.action.secondary.default,
        hoverBackground: semantic.color.action.secondary.hover,
        border: semantic.color.border.default,
        text: semantic.color.action.secondary.text,
        radius: semantic.radius.md,
        focusRing: semantic.color.focus.ring,
      },
    },
    input: {
      background: semantic.color.bg.canvas.elevated,
      border: semantic.color.border.default,
      focusBorder: semantic.color.action.primary.default,
      text: semantic.color.text.primary,
      radius: semantic.radius.md,
    },
  };
}
