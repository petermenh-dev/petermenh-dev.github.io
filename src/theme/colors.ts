/**
 * Legacy compatibility layer for color tokens.
 *
 * The canonical primitive sources now live under src/theme/tokens/primitives.ts.
 * This file remains as a stable import surface while the migration to the token
 * architecture is underway.
 */

import { primitiveColors } from './tokens/primitives';

export { primitiveColors } from './tokens/primitives';

export const COLOR_WHITE = primitiveColors.white;
export const COLOR_OFF_WHITE = primitiveColors.offWhite;

export const COLOR_BACKGROUND_LIGHT = primitiveColors.background.light;
export const COLOR_BACKGROUND_DARK = primitiveColors.background.dark;

export const COLOR_SURFACE_LIGHT = primitiveColors.surface.light;
export const COLOR_SURFACE_DARK = primitiveColors.surface.dark;

export const COLOR_OUTLINE_LIGHT = primitiveColors.outline.light;
export const COLOR_TEXT_DARK_CONTRAST = primitiveColors.text.darkContrast;

export const COLOR_TEXT_MUTED_DARK = primitiveColors.text.mutedDark;
export const COLOR_TEXT_MUTED_LIGHT = primitiveColors.text.mutedLight;

export const COLOR_PRIMARY_GREEN = primitiveColors.primary.green;
export const COLOR_PRIMARY_GREEN_DARK = primitiveColors.primary.greenDark;
export const COLOR_PRIMARY_GREEN_SOFT = primitiveColors.primary.greenSoft;
export const COLOR_PRIMARY_GREEN_HOVER = primitiveColors.primary.greenHover;
export const COLOR_PRIMARY_GREEN_BRIGHT = primitiveColors.primary.greenBright;
export const COLOR_PRIMARY_GREEN_LINK = primitiveColors.primary.greenLink;
export const COLOR_PRIMARY_GREEN_LINK_HOVER = primitiveColors.primary.greenLinkHover;

export const COLOR_SURFACE_MINT_TINT = primitiveColors.surface.mintTint;

export const COLOR_NEUTRAL_100 = primitiveColors.neutral[100];
export const COLOR_NEUTRAL_900 = primitiveColors.neutral[900];
export const COLOR_NEUTRAL_700 = primitiveColors.neutral[700];
export const COLOR_NEUTRAL_600 = primitiveColors.neutral[600];
export const COLOR_NEUTRAL_500 = primitiveColors.neutral[500];
export const COLOR_NEUTRAL_800 = primitiveColors.neutral[800];
