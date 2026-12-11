import type { ThemeSettings } from './customization';

const DARK_TEXT = '#091109';
const LIGHT_TEXT = '#ffffff';

function normalizeHex(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) {
    return DARK_TEXT;
  }

  const withHash = trimmed.startsWith('#') ? trimmed : `#${trimmed}`;

  if (/^#[0-9a-fA-F]{3}$/.test(withHash)) {
    const expanded = withHash
      .slice(1)
      .split('')
      .map((char) => char + char)
      .join('');
    return `#${expanded}`.toLowerCase();
  }

  if (/^#[0-9a-fA-F]{6}$/.test(withHash)) {
    return withHash.toLowerCase();
  }

  return DARK_TEXT;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const normalized = normalizeHex(hex);
  const value = normalized.slice(1);

  return {
    r: Number.parseInt(value.slice(0, 2), 16),
    g: Number.parseInt(value.slice(2, 4), 16),
    b: Number.parseInt(value.slice(4, 6), 16),
  };
}

function linearizeChannel(channel: number): number {
  const sRGB = channel / 255;
  return sRGB <= 0.03928 ? sRGB / 12.92 : ((sRGB + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const red = linearizeChannel(r);
  const green = linearizeChannel(g);
  const blue = linearizeChannel(b);

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

export function getContrastRatio(foreground: string, background: string): number {
  const fgLuminance = relativeLuminance(foreground);
  const bgLuminance = relativeLuminance(background);
  const lighter = Math.max(fgLuminance, bgLuminance);
  const darker = Math.min(fgLuminance, bgLuminance);

  return (lighter + 0.05) / (darker + 0.05);
}

export function getAccessibleTextColor(background: string): string {
  return getContrastRatio(LIGHT_TEXT, background) >= getContrastRatio(DARK_TEXT, background)
    ? LIGHT_TEXT
    : DARK_TEXT;
}

export function getAccessibleButtonTextColor(background: string): string {
  return getAccessibleTextColor(background);
}

export function sanitizeThemeSettings(settings: ThemeSettings): ThemeSettings {
  const backgroundColor = normalizeHex(settings.backgroundColor);
  const textColor = getContrastRatio(settings.textColor, backgroundColor) >= 4.5
    ? normalizeHex(settings.textColor)
    : getAccessibleTextColor(backgroundColor);

  const primaryColor = normalizeHex(settings.primaryColor);
  const buttonTextColor = getContrastRatio(settings.buttonTextColor, primaryColor) >= 4.5
    ? normalizeHex(settings.buttonTextColor)
    : getAccessibleButtonTextColor(primaryColor);

  return {
    ...settings,
    backgroundColor,
    textColor,
    buttonTextColor,
  };
}
