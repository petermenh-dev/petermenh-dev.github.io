import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Box, Stack } from '@mui/material';
import Select from '../Select';
import type { SelectProps } from '../Select.types';

const options = [
  { label: 'Light', value: 'light' },
  { label: 'Dark', value: 'dark' },
  { label: 'System', value: 'system' },
];

const meta: Meta<SelectProps> = {
  title: 'Components/Select',
  component: Select,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Select wrapper built on MUI Select with optional options mapping, label, helper text, and rounded styling.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    rounded: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
    label: { control: 'text' },
  },
  args: {
    label: 'Theme Mode',
    options,
    value: 'light',
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Rounded: Story = {
  args: {
    rounded: true,
  },
};

export const WithHelperText: Story = {
  args: {
    helperText: 'Choose how the app should render by default',
    rounded: true,
  },
};

export const ControlledExample: Story = {
  name: 'Controlled Example',
  parameters: { layout: 'padded' },
  render: () => {
    const [mode, setMode] = useState<string>('light');

    return (
      <Box sx={{ width: 320 }}>
        <Stack spacing={2}>
          <Select
            label="Theme Mode"
            options={options}
            value={mode}
            rounded
            fullWidth
            onChange={(event) => setMode(event.target.value)}
            helperText={`Current: ${mode}`}
          />
        </Stack>
      </Box>
    );
  },
};
