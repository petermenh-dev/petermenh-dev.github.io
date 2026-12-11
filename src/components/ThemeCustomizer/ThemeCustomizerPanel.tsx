/**
 * Floating left sidebar for live theme customization.
 * Always visible as a 56px toggle strip; expands to full panel on demand.
 * No backdrop — clicking outside does not collapse it.
 */

import React from 'react';
import {
  Box,
  IconButton,
  ToggleButtonGroup,
  Tooltip,
  Typography,
} from '@mui/material';
import Autocomplete from '../Autocomplete';
import NumberField from '../NumberField';
import Slider from '../Slider';
import Switch from '../Switch';
import TextField from '../TextField';
import ToggleButton from '../ToggleButton';
import PaletteIcon from '@mui/icons-material/Palette';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { useThemeCustomization } from '../../theme/ThemeCustomizationProvider';
import { AVAILABLE_FONTS } from '../../theme/customization';

export const THEME_CUSTOMIZER_STRIP_WIDTH = 56;
const PANEL_WIDTH = 280; // expanded panel portion (total visible = STRIP_WIDTH + PANEL_WIDTH)
const HEX_REGEX = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

function normalizeHex(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) {
    return null;
  }

  const withHash = trimmed.startsWith('#') ? trimmed : `#${trimmed}`;
  if (!HEX_REGEX.test(withHash)) {
    return null;
  }

  return withHash.toLowerCase();
}

function getStepPrecision(step: number): number {
  const stepText = String(step);
  const dotIndex = stepText.indexOf('.');
  return dotIndex === -1 ? 0 : stepText.length - dotIndex - 1;
}

function normalizeNumberInput(
  input: string,
  min: number,
  max: number,
  step: number,
): number | null {
  const trimmed = input.trim();
  if (!trimmed) {
    return null;
  }

  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed)) {
    return null;
  }

  const clamped = Math.min(max, Math.max(min, parsed));
  const snapped = Math.round((clamped - min) / step) * step + min;
  const precision = getStepPrecision(step);

  return Number(snapped.toFixed(precision));
}

// ─── Internal layout helpers ──────────────────────────────────────────────────

/** Consistent labeled wrapper for each control row. */
function ControlRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Box sx={{ mb: 3 }}>
      <Typography
        variant="caption"
        sx={{
          display: 'block',
          fontWeight: 600,
          mb: 1,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          color: 'text.secondary',
        }}
      >
        {label}
      </Typography>
      {children}
    </Box>
  );
}

/** Color picker paired with a validated hex text input. */
function ColorControl({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (hex: string) => void;
}) {
  const [localValue, setLocalValue] = React.useState(value);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    setLocalValue(value);
  }, [value]);

  React.useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleColorPickerChange = (hex: string) => {
    setLocalValue(hex);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    // Avoid re-rendering the full theme tree for every dragged pixel.
    timerRef.current = setTimeout(() => {
      onChange(hex);
    }, 30);
  };

  const handleTextBlur = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (localValue.trim() === '') {
      setLocalValue(value);
      return;
    }

    const normalized = normalizeHex(localValue);
    if (!normalized) {
      setLocalValue(value);
      return;
    }

    setLocalValue(normalized);
    onChange(normalized);
  };

  return (
    <ControlRow label={label}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box
          component="input"
          type="color"
          value={localValue}
          aria-label={`${label} color`}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleColorPickerChange(e.target.value)}
          sx={{
            width: 40,
            height: 40,
            border: '2px solid',
            borderColor: 'divider',
            borderRadius: 1,
            cursor: 'pointer',
            padding: 0,
            backgroundColor: 'transparent',
            '&:focus-visible': {
              outline: '3px solid',
              outlineColor: 'primary.main',
              outlineOffset: 2,
            },
          }}
        />
        <TextField
          size="small"
          fullWidth
          rounded
          value={localValue}
          placeholder="#rrggbb"
          aria-label={`${label} hex value`}
          inputProps={{ 'aria-label': `${label} hex value`, 'inputMode': 'text' }}
          onChange={(e) => setLocalValue(e.target.value)}
          onBlur={handleTextBlur}
          error={localValue.trim() !== '' && normalizeHex(localValue) === null}
          helperText="Hex color"
        />
      </Box>
    </ControlRow>
  );
}

/** Reusable expandable section component */
function ExpandableSection({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const sectionId = React.useMemo(() => `theme-section-${title.toLowerCase().replace(/\s+/g, '-')}`, [title]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setOpen((current) => !current);
    }
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Box
        component="button"
        type="button"
        aria-expanded={open}
        aria-controls={sectionId}
        sx={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          mb: open ? 2 : 0,
          background: 'transparent',
          border: 'none',
          padding: 0,
          textAlign: 'left',
          color: 'inherit',
          '&:focus-visible': {
            outline: '3px solid',
            outlineColor: 'primary.main',
            outlineOffset: 2,
            borderRadius: 1,
          },
        }}
        onClick={() => setOpen(!open)}
        onKeyDown={handleKeyDown}
      >
        <Typography
          variant="subtitle1"
          sx={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}
        >
          {title}
        </Typography>
        {open ? <ExpandLessIcon /> : <ExpandMoreIcon />}
      </Box>
      {open && <Box id={sectionId}>{children}</Box>}
    </Box>
  );
}

// ─── Panel ────────────────────────────────────────────────────────────────────

export default function ThemeCustomizerPanel() {
  const [expanded, setExpanded] = React.useState(false);
  const { settings, updateSetting, resetSettings } = useThemeCustomization();
  const fontOptions = React.useMemo(
    () => AVAILABLE_FONTS.map((font) => ({ label: font, value: font })),
    [],
  );

  const selectedFontOption = React.useMemo(
    () => fontOptions.find((option) => option.value === settings.fontFamily) ?? fontOptions[0],
    [fontOptions, settings.fontFamily],
  );

  const [borderRadiusInput, setBorderRadiusInput] = React.useState(String(settings.borderRadiusScale));
  const [fontSizeInput, setFontSizeInput] = React.useState(String(settings.baseFontSize));
  const [spacingInput, setSpacingInput] = React.useState(String(settings.spacingScale));

  React.useEffect(() => {
    setBorderRadiusInput(String(settings.borderRadiusScale));
  }, [settings.borderRadiusScale]);

  React.useEffect(() => {
    setFontSizeInput(String(settings.baseFontSize));
  }, [settings.baseFontSize]);

  React.useEffect(() => {
    setSpacingInput(String(settings.spacingScale));
  }, [settings.spacingScale]);

  const commitBorderRadiusInput = () => {
    const normalized = normalizeNumberInput(borderRadiusInput, 0, 3, 0.25);
    if (normalized === null) {
      setBorderRadiusInput(String(settings.borderRadiusScale));
      return;
    }

    updateSetting('borderRadiusScale', normalized);
    setBorderRadiusInput(String(normalized));
  };

  const commitFontSizeInput = () => {
    const normalized = normalizeNumberInput(fontSizeInput, 12, 20, 1);
    if (normalized === null) {
      setFontSizeInput(String(settings.baseFontSize));
      return;
    }

    updateSetting('baseFontSize', normalized);
    setFontSizeInput(String(normalized));
  };

  const commitSpacingInput = () => {
    const normalized = normalizeNumberInput(spacingInput, 4, 16, 2);
    if (normalized === null) {
      setSpacingInput(String(settings.spacingScale));
      return;
    }

    updateSetting('spacingScale', normalized);
    setSpacingInput(String(normalized));
  };

  return (
    <Box
      sx={{
        position: 'sticky',
        top: 0,
        left: 0,
        height: '100vh',
        display: 'flex',
        flexShrink: 0,
        alignSelf: 'flex-start',
        width: expanded ? THEME_CUSTOMIZER_STRIP_WIDTH + PANEL_WIDTH : THEME_CUSTOMIZER_STRIP_WIDTH,
        transition: 'width 0.25s ease, box-shadow 0.25s ease',
        boxShadow: expanded ? 4 : 1,
        zIndex: 100,
      }}
    >
      {/* ── Toggle strip — always visible at 56px ── */}
      <Box
        sx={{
          width: THEME_CUSTOMIZER_STRIP_WIDTH,
          flexShrink: 0,
          backgroundColor: 'background.paper',
          borderRight: '1px solid',
          borderColor: 'divider',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          pt: 1,
        }}
      >
        <Tooltip title={expanded ? 'Collapse' : 'Customize Theme'} placement="right">
          <IconButton
            onClick={() => setExpanded(v => !v)}
            aria-label={expanded ? 'Collapse theme customizer' : 'Open theme customizer'}
          >
            {expanded ? <ChevronLeftIcon /> : <PaletteIcon />}
          </IconButton>
        </Tooltip>
      </Box>

      {/* ── Sliding controls panel ── */}
      <Box
        sx={{
          width: expanded ? PANEL_WIDTH : 0,
          overflow: 'hidden',
          transition: 'width 0.25s ease',
          backgroundColor: 'background.paper',
          borderRight: '1px solid',
          borderColor: 'divider',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Box sx={{ width: PANEL_WIDTH, display: 'flex', flexDirection: 'column', height: '100%' }}>

          {/* Header */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              px: 2,
              py: 1,
              borderBottom: '1px solid',
              borderColor: 'divider',
              backgroundColor: 'background.paper',
              position: 'sticky',
              top: 0,
              zIndex: 1,
              flexShrink: 0,
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
              Theme Settings
            </Typography>
            <Tooltip title="Reset all to defaults">
              <IconButton size="small" onClick={resetSettings} aria-label="Reset theme to defaults">
                <RestartAltIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>

          {/* Scrollable controls */}
          <Box sx={{ p: 2.5, overflowY: 'auto', flex: 1 }}>

            <ExpandableSection title="Global">
              <ControlRow label="Color Mode">
                <ToggleButtonGroup
                  value={settings.mode}
                  exclusive
                  onChange={(_, value: 'light' | 'dark') => {
                    if (value) updateSetting('mode', value);
                  }}
                  size="small"
                  fullWidth
                  aria-label="Color mode"
                >
                  <ToggleButton value="light" aria-label="Light mode">☀ Light</ToggleButton>
                  <ToggleButton value="dark" aria-label="Dark mode">🌙 Dark</ToggleButton>
                </ToggleButtonGroup>
              </ControlRow>
              <ColorControl
                label="Primary Color"
                value={settings.primaryColor}
                onChange={v => updateSetting('primaryColor', v)}
              />
              <ColorControl
                label="Background Color"
                value={settings.backgroundColor}
                onChange={v => updateSetting('backgroundColor', v)}
              />
              <ColorControl
                label="Text Color"
                value={settings.textColor}
                onChange={v => updateSetting('textColor', v)}
              />
              <ControlRow label="Border Radius">
                <NumberField
                  size="small"
                  fullWidth
                  rounded
                  label="Scale (0 - 3)"
                  value={borderRadiusInput}
                  min={0}
                  max={3}
                  step={0.25}
                  onChange={(event) => setBorderRadiusInput(event.target.value)}
                  onBlur={commitBorderRadiusInput}
                  sx={{ mb: 1.5 }}
                />
                <Slider
                  value={settings.borderRadiusScale}
                  onChange={(_, value) => {
                    const nextValue = value as number;
                    updateSetting('borderRadiusScale', nextValue);
                    setBorderRadiusInput(String(nextValue));
                  }}
                  min={0}
                  max={3}
                  step={0.25}
                  marks={[
                    { value: 0, label: 'None' },
                    { value: 1, label: 'Default' },
                    { value: 3, label: 'Round' },
                  ]}
                  aria-label="Border radius scale"
                />
              </ControlRow>
            </ExpandableSection>

            <ExpandableSection title="Button">
              <ColorControl
                label="Button Text Color"
                value={settings.buttonTextColor}
                onChange={v => updateSetting('buttonTextColor', v)}
              />
            </ExpandableSection>

            <ExpandableSection title="Typography">
              <ControlRow label="Font Family">
                <Autocomplete
                  size="small"
                  fullWidth
                  rounded
                  disableClearable
                  label="Font"
                  options={fontOptions}
                  value={selectedFontOption}
                  onChange={(_, option) => {
                    const selected = option as { label: string; value: string } | null;
                    if (selected) {
                      updateSetting('fontFamily', selected.value);
                    }
                  }}
                />
              </ControlRow>
              <ControlRow label={`Base Font Size: ${settings.baseFontSize}px`}>
                <NumberField
                  size="small"
                  fullWidth
                  rounded
                  label="Base Font Size"
                  value={fontSizeInput}
                  min={12}
                  max={20}
                  step={1}
                  onChange={(event) => setFontSizeInput(event.target.value)}
                  onBlur={commitFontSizeInput}
                  sx={{ mb: 1.5 }}
                />
                <Slider
                  value={settings.baseFontSize}
                  onChange={(_, value) => {
                    const nextValue = value as number;
                    updateSetting('baseFontSize', nextValue);
                    setFontSizeInput(String(nextValue));
                  }}
                  min={12}
                  max={20}
                  step={1}
                  marks={[
                    { value: 12, label: '12' },
                    { value: 16, label: '16' },
                    { value: 20, label: '20' },
                  ]}
                  aria-label="Base font size"
                />
              </ControlRow>
              <ControlRow label={`Spacing Unit: ${settings.spacingScale}px`}>
                <NumberField
                  size="small"
                  fullWidth
                  rounded
                  label="Spacing Unit"
                  value={spacingInput}
                  min={4}
                  max={16}
                  step={2}
                  onChange={(event) => setSpacingInput(event.target.value)}
                  onBlur={commitSpacingInput}
                  sx={{ mb: 1.5 }}
                />
                <Slider
                  value={settings.spacingScale}
                  onChange={(_, value) => {
                    const nextValue = value as number;
                    updateSetting('spacingScale', nextValue);
                    setSpacingInput(String(nextValue));
                  }}
                  min={4}
                  max={16}
                  step={2}
                  marks={[
                    { value: 4, label: '4' },
                    { value: 8, label: '8' },
                    { value: 16, label: '16' },
                  ]}
                  aria-label="Spacing scale"
                />
              </ControlRow>
            </ExpandableSection>

            <ExpandableSection title="Advanced">
              <ControlRow label="Invert Colors">
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Switch
                    checked={settings.invertColors}
                    onChange={e => updateSetting('invertColors', e.target.checked)}
                    inputProps={{ 'aria-label': 'Invert colors' }}
                  />
                  <Typography variant="body2" color="text.secondary">
                    {settings.invertColors ? 'On' : 'Off'}
                  </Typography>
                </Box>
              </ControlRow>
            </ExpandableSection>

          </Box>
        </Box>
      </Box>
    </Box>
  );
}
