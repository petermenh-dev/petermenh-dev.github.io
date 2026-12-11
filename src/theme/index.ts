/**
 * Theme barrel — re-exports everything needed by the rest of the app.
 * Theme creation is owned by buildTheme(); runtime and Storybook share that
 * single canonical factory.
 */

export type { ThemeSettings } from './customization';
export {
  AVAILABLE_FONTS,
  DEFAULT_SETTINGS,
  DARK_MODE_DEFAULTS,
  LIGHT_MODE_DEFAULTS,
} from './customization';
export { buildTheme } from './buildTheme';
export {
  ThemeCustomizationProvider,
  useThemeCustomization,
} from './ThemeCustomizationProvider';
