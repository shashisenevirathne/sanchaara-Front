import { useTranslation } from 'react-i18next';
import { Container, Typography, Box } from '@mui/material';
import './About.css';

function About() {
  const { t } = useTranslation();

  return (
    <Box className="about-section">
      <Container className="about-container">
        <Typography variant="h2" className="about-title">
          {t('about')}
        </Typography>
        <Typography variant="body1" className="about-text">
      {t('aboutText')}
    </Typography>
      </Container>
    </Box>
  );
}

export default About;
