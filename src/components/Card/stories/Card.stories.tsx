import type { Meta, StoryObj } from '@storybook/react-vite';
import Card from '../Card';
import { CardProps } from '../Card.types';
import CardActionArea from '../../CardActionArea';
import CardContent from '../../CardContent';
import CardMedia from '../../CardMedia';
import Button from '../../Button';
import Typography from '../../Typography';

const meta: Meta<CardProps> = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
The **Card** component is built on top of MUI Card.  
Customizable elevation, border radius, and hover effects.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    elevationVariant: {
      control: { type: 'select' },
      options: ['none', 'low', 'medium', 'high'],
      description: 'Custom elevation variant',
    },
    rounded: {
      control: 'boolean',
      description: 'Use theme border radius',
    },
    hoverable: {
      control: 'boolean',
      description: 'Apply hover effect',
    },
    children: {
      control: 'text',
      description: 'Card content',
    },
  },
  args: {
    children: 'Card Content',
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <div style={{ width: 400, height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        Default Card
      </div>
    ),
  },
};

export const Rounded: Story = {
  args: {
    rounded: true,
    children: <PortraitMockTemplate />,
  },
};

export const Hoverable: Story = {
  args: {
    hoverable: true,
    children: <PortraitMockTemplate />,
  },
};

export const LowElevation: Story = {
  args: {
    elevationVariant: 'low',
    children: <PortraitMockTemplate />,
  },
};

export const HighElevation: Story = {
  args: {
    elevationVariant: 'high',
    children: <PortraitMockTemplate />,
  },
};

export const Custom: Story = {
  args: {
    rounded: true,
    hoverable: true,
    elevationVariant: 'medium',
    children: <PortraitMockTemplate style={{ background: '#f9f9f9', border: '2px solid #1976d2', width: '320px', height: '480px' }} />,
  },
  parameters: {
    docs: {
      description: {
        story: `Portrait layout with mock data and placeholders.\n\nTODO: Replace icon, image, and icon row with custom components.\n\nYou can override styles using the style prop.`,
      },
    },
  },
};

export const MediaContentExample: Story = {
  args: {
    rounded: true,
    elevationVariant: 'low',
    children: (
      <div style={{ width: 360 }}>
        <CardMedia
          component="img"
          image="https://images.unsplash.com/photo-1520012218364-4b3f18b94adf?auto=format&fit=crop&w=900&q=80"
          alt="Mountain lake at sunrise"
          sx={{ height: 200 }}
        />
        <CardContent>
          <Typography variant="h6" component="h3" sx={{ mb: 1 }}>
            Mountain Retreat
          </Typography>
          <Typography colorVariant="secondary" variant="body2">
            A calm, scenic destination for weekend getaways with hiking, kayaking, and cozy cabins.
          </Typography>
        </CardContent>
      </div>
    ),
  },
  parameters: {
    docs: {
      description: {
        story: 'Example of CardMedia and CardContent composition for image-first cards.',
      },
    },
  },
};

export const ActionAreaExample: Story = {
  args: {
    rounded: true,
    elevationVariant: 'medium',
    children: (
      <div style={{ width: 360 }}>
        <CardActionArea>
          <CardMedia
            component="img"
            image="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80"
            alt="Forest path"
            sx={{ height: 180 }}
          />
          <CardContent>
            <Typography variant="h6" component="h3" sx={{ mb: 1 }}>
              Explore the Trail
            </Typography>
            <Typography colorVariant="secondary" variant="body2">
              Click anywhere in this area to trigger a primary card interaction.
            </Typography>
          </CardContent>
        </CardActionArea>
      </div>
    ),
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates CardActionArea wrapping CardMedia and CardContent for full-surface interaction.',
      },
    },
  },
};

export const MixedActionsExample: Story = {
  args: {
    rounded: true,
    hoverable: true,
    children: (
      <div style={{ width: 360 }}>
        <CardActionArea>
          <CardMedia
            component="img"
            image="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"
            alt="City skyline at dusk"
            sx={{ height: 160 }}
          />
          <CardContent sx={{ pb: 1 }}>
            <Typography variant="h6" component="h3" sx={{ mb: 1 }}>
              City Night Walk
            </Typography>
            <Typography colorVariant="secondary" variant="body2">
              Build rich cards by combining tappable surfaces with custom content and controls.
            </Typography>
          </CardContent>
        </CardActionArea>
        <CardContent sx={{ pt: 1 }}>
          <Button size="small" variant="text">
            Learn More
          </Button>
        </CardContent>
      </div>
    ),
  },
  parameters: {
    docs: {
      description: {
        story: 'A practical pattern with CardActionArea for primary interaction plus a secondary button action.',
      },
    },
  },
};

// Template for mock portrait layout
function PortraitMockTemplate({ style = {} }: { style?: React.CSSProperties }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        minWidth: 320,
        ...style,
      }}
    >
      {/* Top section: icon + text */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        {/* TODO: Replace with Icon component */}
        <div style={{ width: 32, height: 32, background: '#ccc', borderRadius: '50%' }} />
        <div>
          <strong>Jane Doe</strong>
          <div style={{ fontSize: '0.9rem', color: '#666' }}>Frontend Developer</div>
        </div>
      </div>
      {/* Image placeholder */}
      <div style={{ width: '100%', height: 120, background: '#e0e0e0', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* TODO: Replace with Image component */}
        <span style={{ color: '#888' }}>Image Placeholder</span>
      </div>
      {/* Text area */}
      <div style={{ fontSize: '1rem', color: '#333' }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque euismod, nisi vel consectetur cursus, nisl erat.
      </div>
      {/* Icon row */}
      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
        {/* TODO: Replace with IconButton components */}
        <div style={{ width: 24, height: 24, background: '#bbb', borderRadius: '50%' }} />
        <div style={{ width: 24, height: 24, background: '#bbb', borderRadius: '50%' }} />
        <div style={{ width: 24, height: 24, background: '#bbb', borderRadius: '50%' }} />
      </div>
    </div>
  );
}

