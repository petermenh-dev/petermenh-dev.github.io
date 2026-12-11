/**
 * Runtime theme customization settings: types, defaults, and named option lists.
 * All live theme changes flow through ThemeSettings.
 */

import {
  COLOR_BACKGROUND_DARK,
  COLOR_BACKGROUND_LIGHT,
  COLOR_PRIMARY_GREEN,
  COLOR_TEXT_DARK_CONTRAST,
} from './colors';

/** All editable theme settings available in the Theme Customizer sidebar. */
export interface ThemeSettings {
  /** MUI palette mode — determines light or dark baseline surfaces */
  mode: 'light' | 'dark';
  /** Primary accent color (hex) */
  primaryColor: string;
  /** Page background color (hex) */
  backgroundColor: string;
  /** Primary text color (hex) */
  textColor: string;
  /**
   * Border radius scale factor.
   * 0 = no rounding, 1 = default, 2 = rounder, 3 = very round.
   */
  borderRadiusScale: number;
  /** Font family name (from AVAILABLE_FONTS) */
  fontFamily: string;
  /** Base font size in px (12–20) */
  baseFontSize: number;
  /** MUI spacing base unit in px — affects all margin/padding/gap tokens */
  spacingScale: number;
  /** Applies a CSS color-inversion filter on top of the current palette */
  invertColors: boolean;
  /** Text color used on all buttons */
  buttonTextColor: string;
}

/** Default settings matching the current portfolio dark-mode theme. */
export const DEFAULT_SETTINGS: ThemeSettings = {
  mode: 'dark',
  primaryColor: COLOR_PRIMARY_GREEN,
  backgroundColor: COLOR_BACKGROUND_DARK,
  textColor: COLOR_BACKGROUND_LIGHT,
  borderRadiusScale: 1,
  fontFamily: 'Arial',
  baseFontSize: 16,
  spacingScale: 8,
  invertColors: false,
  buttonTextColor: COLOR_TEXT_DARK_CONTRAST,
};

/**
 * Background and text defaults applied automatically when switching to dark mode.
 * Resets any manual color overrides so the user starts from a sensible dark baseline.
 */
export const DARK_MODE_DEFAULTS: Pick<ThemeSettings, 'backgroundColor' | 'textColor' | 'buttonTextColor'> = {
  backgroundColor: COLOR_BACKGROUND_DARK,
  textColor: COLOR_BACKGROUND_LIGHT,
  buttonTextColor: COLOR_BACKGROUND_LIGHT,
};

/**
 * Background and text defaults applied automatically when switching back to light mode.
 */
export const LIGHT_MODE_DEFAULTS: Pick<ThemeSettings, 'backgroundColor' | 'textColor' | 'buttonTextColor'> = {
  backgroundColor: COLOR_BACKGROUND_LIGHT,
  textColor: COLOR_BACKGROUND_DARK,
  buttonTextColor: COLOR_TEXT_DARK_CONTRAST,
};

/** Curated list of font families available in the Theme Customizer. */
export const AVAILABLE_FONTS: string[] = [
  'Arial',
  'Georgia',
  'Verdana',
  'Trebuchet MS',
  'Courier New',
];
