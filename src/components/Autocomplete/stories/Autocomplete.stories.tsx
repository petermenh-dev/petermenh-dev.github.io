import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Box, Stack } from '@mui/material';
import Autocomplete from '../Autocomplete';
import type { AutocompleteOption, AutocompleteProps } from '../Autocomplete.types';

const options: AutocompleteOption[] = [
  { label: 'React', value: 'react' },
  { label: 'TypeScript', value: 'typescript' },
  { label: 'MUI', value: 'mui' },
  { label: 'Storybook', value: 'storybook' },
  { label: 'Vite', value: 'vite' },
];

const meta: Meta<AutocompleteProps> = {
  title: 'Components/Autocomplete',
  component: Autocomplete,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Autocomplete wrapper built on MUI Autocomplete with optional rounded styling.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    rounded: { control: 'boolean' },
    multiple: { control: 'boolean' },
    disableClearable: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
    label: { control: 'text' },
    placeholder: { control: 'text' },
  },
  args: {
    options,
    label: 'Skill',
    placeholder: 'Choose a skill',
  },
} satisfies Meta<typeof Autocomplete>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Rounded: Story = {
  args: {
    rounded: true,
  },
};

export const Multiple: Story = {
  args: {
    multiple: true,
    rounded: true,
    label: 'Tech stack',
  },
};

export const FilterRowExample: Story = {
  name: 'Filter Row Example',
  parameters: { layout: 'padded' },
  render: () => {
    const [value, setValue] = useState<AutocompleteOption | null>(options[0]);

    return (
      <Box sx={{ width: 420 }}>
        <Stack spacing={2}>
          <Autocomplete
            options={options}
            value={value}
            onChange={(_, next) => setValue(next as AutocompleteOption | null)}
            label="Primary technology"
            rounded
            fullWidth
          />
        </Stack>
      </Box>
    );
  },
};
