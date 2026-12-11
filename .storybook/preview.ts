import type { Preview } from '@storybook/react-vite'
import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { DEFAULT_SETTINGS } from '../src/theme/customization';
import { buildTheme } from '../src/theme/buildTheme';

const theme = buildTheme(DEFAULT_SETTINGS);

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: 'todo'
    },
    options: {
      storySort: {
        method: 'alphabetical',
        order: [],
      },
    },
  },
  decorators: [
    (Story) => React.createElement(ThemeProvider, { theme }, React.createElement(Story)),
  ],
};

export default preview;