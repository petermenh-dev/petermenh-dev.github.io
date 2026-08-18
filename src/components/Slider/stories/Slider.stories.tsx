import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import Slider from '../Slider';
import type { SliderProps } from '../Slider.types';

const meta: Meta<SliderProps> = {
  title: 'Components/Slider',
  component: Slider,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Slider wrapper built on MUI Slider with an optional value label toggle.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    showValueLabel: { control: 'boolean' },
    min: { control: 'number' },
    max: { control: 'number' },
    step: { control: 'number' },
  },
  args: {
    min: 0,
    max: 100,
    step: 1,
    defaultValue: 40,
  },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Box sx={{ width: 320, px: 1 }}>
      <Slider {...args} />
    </Box>
  ),
};

export const WithValueLabel: Story = {
  render: (args) => (
    <Box sx={{ width: 320, px: 1 }}>
      <Slider {...args} showValueLabel defaultValue={60} />
    </Box>
  ),
};

export const Range: Story = {
  render: (args) => (
    <Box sx={{ width: 320, px: 1 }}>
      <Slider {...args} defaultValue={[20, 80]} showValueLabel />
    </Box>
  ),
};

export const ControlledExample: Story = {
  name: 'Controlled Example',
  parameters: { layout: 'padded' },
  render: () => {
    const [value, setValue] = useState<number>(16);

    return (
      <Box sx={{ width: 360 }}>
        <Stack spacing={2}>
          <Typography variant="body2">Spacing scale: {value}px</Typography>
          <Slider
            value={value}
            min={4}
            max={24}
            step={1}
            showValueLabel
            onChange={(_, next) => setValue(next as number)}
          />
        </Stack>
      </Box>
    );
  },
};
