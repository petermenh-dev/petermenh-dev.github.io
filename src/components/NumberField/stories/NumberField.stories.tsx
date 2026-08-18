import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Box, Stack } from '@mui/material';
import NumberField from '../NumberField';
import type { NumberFieldProps } from '../NumberField.types';

const meta: Meta<NumberFieldProps> = {
  title: 'Components/NumberField',
  component: NumberField,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'NumberField wrapper built on MUI TextField with number-specific props and rounded option.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    rounded: { control: 'boolean' },
    min: { control: 'number' },
    max: { control: 'number' },
    step: { control: 'number' },
    label: { control: 'text' },
    fullWidth: { control: 'boolean' },
  },
  args: {
    label: 'Quantity',
    min: 0,
    max: 100,
    step: 1,
  },
} satisfies Meta<typeof NumberField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Rounded: Story = {
  args: {
    rounded: true,
  },
};

export const Decimal: Story = {
  args: {
    label: 'Price',
    step: 0.25,
    min: 0,
    max: 1000,
  },
};

export const ControlledExample: Story = {
  name: 'Controlled Example',
  parameters: { layout: 'padded' },
  render: () => {
    const [value, setValue] = useState<number>(8);

    return (
      <Box sx={{ width: 320 }}>
        <Stack spacing={2}>
          <NumberField
            label="Spacing Scale"
            rounded
            fullWidth
            value={value}
            min={4}
            max={24}
            step={1}
            onChange={(event) => setValue(Number(event.target.value))}
            helperText="Controls base spacing unit in pixels"
          />
        </Stack>
      </Box>
    );
  },
};
