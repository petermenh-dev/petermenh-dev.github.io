import React from 'react';
import {
  Appbar,
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Paper,
  Typography,
} from './components';
import Resume from './components/ResumeReact';
import ThemeCustomizerPanel, { THEME_CUSTOMIZER_STRIP_WIDTH } from './components/ThemeCustomizer';
import resumeHtmlImg from './assets/resume_img_html.jpeg';
import resumeReactImg from './assets/resume_img_react.jpeg';
import storybookImg from './assets/storybook_img.jpeg';

const storybookUrl = import.meta.env.DEV
  ? 'http://localhost:6006'
  : './storybook/';
const resumeUrl = './resume/index.html';

type PortfolioSectionId = 'design-system' | 'resume-html' | 'resume-react';

interface PortfolioSection {
  id: PortfolioSectionId;
  title: string;
  description: string;
  mediaImage: string;
  mediaAlt: string;
}

const PORTFOLIO_SECTIONS: PortfolioSection[] = [
  {
    id: 'design-system',
    title: 'Design System',
    description: 'Browse the Storybook component library and design tokens.',
    mediaImage: storybookImg,
    mediaAlt: 'UI sketches and design boards',
  },
  {
    id: 'resume-html',
    title: 'Resume (HTML)',
    description: 'View the standalone HTML resume version.',
    mediaImage: resumeHtmlImg,
    mediaAlt: 'Notebook with resume notes',
  },
  {
    id: 'resume-react',
    title: 'Resume (React)',
    description: 'Explore the React-based resume presentation.',
    mediaImage: resumeReactImg,
    mediaAlt: 'Developer workstation with code',
  },
];

export default function Home() {
  const [selectedSectionId, setSelectedSectionId] = React.useState<PortfolioSectionId | null>(null);

  const renderSectionContent = (sectionId: PortfolioSectionId) => {
    if (sectionId === 'design-system' && storybookUrl) {
      return (
        <Paper rounded elevation={3} noPadding sx={{ width: '100%', overflow: 'hidden' }}>
          <Box
            sx={{
              p: '0.85rem 1rem',
              fontWeight: 700,
              borderBottom: '2px solid',
              borderColor: 'divider',
              backgroundColor: 'background.paper',
            }}
          >
            Design System (Storybook)
          </Box>
          <iframe
            style={{ width: '100%', minHeight: 720, height: '80vh', border: 0, display: 'block', background: '#fff' }}
            src={storybookUrl}
            title="Design System Storybook"
          />
        </Paper>
      );
    }

    if (sectionId === 'design-system') {
      return (
        <Paper rounded elevation={3} sx={{ width: '100%', p: 2 }}>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Storybook is unavailable right now.
          </Typography>
        </Paper>
      );
    }

    if (sectionId === 'resume-html') {
      return (
        <Paper rounded elevation={3} noPadding sx={{ width: '100%', overflow: 'hidden' }}>
          <Box
            sx={{
              p: '0.85rem 1rem',
              fontWeight: 700,
              borderBottom: '2px solid',
              borderColor: 'divider',
              backgroundColor: 'background.paper',
            }}
          >
            Resume (HTML)
          </Box>
          <iframe
            style={{ width: '100%', minHeight: 720, height: '80vh', border: 0, display: 'block', background: '#fff' }}
            src={resumeUrl}
            title="Resume HTML"
          />
        </Paper>
      );
    }

    return <Resume />;
  };

  const selectedSection = PORTFOLIO_SECTIONS.find((section) => section.id === selectedSectionId);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: 'background.default',
      }}
    >
      <ThemeCustomizerPanel />
      {/* Main content column */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 0 }}>
        <Appbar
          position="static"
          title="Peter Menh"
          onTitleClick={() => { window.location.href = '/'; }}
        />
        <Box
          sx={{
            width: `min(1200px, calc(100vw - ${THEME_CUSTOMIZER_STRIP_WIDTH}px))`,
            maxWidth: '100%',
            boxSizing: 'border-box',
            px: { xs: 1, sm: 2 },
            mx: 'auto',
            mt: 2,
            pb: 3,
          }}
        >
          {!selectedSectionId && (
            <>
              <Paper rounded elevation={3} className="profile-card">
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    py: '2.5rem',
                  }}
                >
                  <Badge badgeContent={<span>New</span>} color="secondary" sx={{ mb: '0.5rem' }}>
                    <Avatar size="xlarge" bordered src="/avatar.png" alt="Peter Menh" />
                  </Badge>
                  <Typography variant="h4" sx={{ mt: '0.75rem', color: 'text.secondary', fontWeight: 700 }}>
                    Peter Menh
                  </Typography>
                  <Typography variant="body1" sx={{ mt: '0.5rem', mb: '1rem', textAlign: 'center', color: 'text.secondary' }}>
                    Full-Stack Developer · Design System Enthusiast · React/MUI Specialist
                  </Typography>
                </Box>
              </Paper>

              <Box
                sx={{
                  mt: 2,
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))',
                  gap: 8,
                  alignItems: 'stretch',
                }}
              >
                {PORTFOLIO_SECTIONS.map((section) => {
                  return (
                    <Card
                      key={section.id}
                      rounded
                      hoverable
                      elevationVariant="low"
                      sx={{
                        height: '100%',
                        borderRadius: '64px 0',
                        width: '100%',
                        minWidth: 0,
                      }}
                    >
                      <CardActionArea
                        onClick={() => setSelectedSectionId(section.id)}
                        aria-label={`Show ${section.title}`}
                      >
                        <CardMedia
                          component="img"
                          image={section.mediaImage}
                          alt={section.mediaAlt}
                          sx={{ height: { xs: 240, sm: 300 } }}
                        />
                        <CardContent>
                          <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.75 }}>
                            {section.title}
                          </Typography>
                          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            {section.description}
                          </Typography>
                        </CardContent>
                      </CardActionArea>
                    </Card>
                  );
                })}
              </Box>
            </>
          )}

          {selectedSectionId && selectedSection && (
            <Box sx={{ mt: 1 }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: { xs: 'flex-start', sm: 'center' },
                  justifyContent: 'space-between',
                  gap: 1,
                  mb: 2,
                  flexDirection: { xs: 'column', sm: 'row' },
                }}
              >
                <Button
                  variant="outlined"
                  onClick={() => setSelectedSectionId(null)}
                >
                  Back
                </Button>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                  {selectedSection.title}
                </Typography>
              </Box>

              {renderSectionContent(selectedSectionId)}
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}
