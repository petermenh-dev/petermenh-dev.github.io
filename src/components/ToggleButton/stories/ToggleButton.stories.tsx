import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Box, Stack, ToggleButtonGroup, Typography } from '@mui/material';
import ToggleButton from '../ToggleButton';
import type { ToggleButtonProps } from '../ToggleButton.types';

const meta: Meta<ToggleButtonProps> = {
  title: 'Components/ToggleButton',
  component: ToggleButton,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'ToggleButton wrapper built on MUI ToggleButton with optional rounded styling.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    rounded: { control: 'boolean' },
    selected: { control: 'boolean' },
    disabled: { control: 'boolean' },
    value: { control: 'text' },
  },
  args: {
    value: 'grid',
    children: 'Grid View',
  },
} satisfies Meta<typeof ToggleButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Selected: Story = {
  args: {
    selected: true,
    children: 'Selected',
  },
};

export const Rounded: Story = {
  args: {
    rounded: true,
    children: 'Rounded Toggle',
  },
};

export const GroupExample: Story = {
  name: 'Group Example',
  parameters: { layout: 'padded' },
  render: () => {
    const [view, setView] = useState<string>('grid');

    return (
      <Box sx={{ width: 360 }}>
        <Stack spacing={1.5}>
          <ToggleButtonGroup
            exclusive
            value={view}
            onChange={(_, next) => {
              if (next !== null) {
                setView(next);
              }
            }}
            aria-label="View mode"
          >
            <ToggleButton value="grid" rounded>
              Grid
            </ToggleButton>
            <ToggleButton value="list" rounded>
              List
            </ToggleButton>
            <ToggleButton value="compact" rounded>
              Compact
            </ToggleButton>
          </ToggleButtonGroup>
          <Typography variant="body2">Current view: {view}</Typography>
        </Stack>
      </Box>
    );
  },
};
