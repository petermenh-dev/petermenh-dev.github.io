import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import Switch from '../Switch';
import type { SwitchProps } from '../Switch.types';

const meta: Meta<SwitchProps> = {
  title: 'Components/Switch',
  component: Switch,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Switch wrapper built on MUI Switch with optional label support.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    label: { control: 'text' },
    labelPlacement: {
      control: { type: 'select' },
      options: ['end', 'start', 'top', 'bottom'],
    },
  },
  args: {
    label: 'Enable notifications',
    defaultChecked: true,
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = {
  args: {
    disabled: true,
    checked: false,
  },
};

export const LabelStart: Story = {
  args: {
    labelPlacement: 'start',
    label: 'Dark mode',
    defaultChecked: false,
  },
};

export const ControlledExample: Story = {
  name: 'Controlled Example',
  parameters: { layout: 'padded' },
  render: () => {
    const [checked, setChecked] = useState<boolean>(false);

    return (
      <Box sx={{ width: 320 }}>
        <Stack spacing={1.5}>
          <Switch
            checked={checked}
            onChange={(event) => setChecked(event.target.checked)}
            label="Use compact layout"
          />
          <Typography variant="body2">Compact layout: {checked ? 'Enabled' : 'Disabled'}</Typography>
        </Stack>
      </Box>
    );
  },
};
