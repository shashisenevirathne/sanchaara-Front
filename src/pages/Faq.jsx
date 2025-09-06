import { useTranslation } from 'react-i18next';
import { Container, Typography, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

function Faq() {
  const { t } = useTranslation();
  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4">{t('Frequently Asked Questions (FAQs)')}</Typography>
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>1.What is Sanchaara?</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>A digital travel guide for Sri Lanka.</Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion>
  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
    <Typography>2.How do I submit a review?</Typography>
  </AccordionSummary>
  <AccordionDetails>
    <Typography>
      Login to your account and navigate to the Reviews page of the place you visited. Fill in your rating and comment, then click submit.
    </Typography>
  </AccordionDetails>
</Accordion>

<Accordion>
  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
    <Typography>3.How can I find a place on the map?</Typography>
  </AccordionSummary>
  <AccordionDetails>
    <Typography>
      Go to the Place Details page and click on the "View on Map" button. The location will open on Google Maps.
    </Typography>
  </AccordionDetails>
</Accordion>

<Accordion>
  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
    <Typography>4.Can I see translations of place information?</Typography>
  </AccordionSummary>
  <AccordionDetails>
    <Typography>
      Yes. Sanchaara supports multiple languages. You can switch your preferred language from the top menu, and all place information will be displayed accordingly.
    </Typography>
  </AccordionDetails>
</Accordion>

<Accordion>
  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
    <Typography>5.How does the chatbot help me?</Typography>
  </AccordionSummary>
  <AccordionDetails>
    <Typography>
      The rule-based chatbot provides quick place information and suggests attractions based on predefined categories and filters.
    </Typography>
  </AccordionDetails>
</Accordion>

<Accordion>
  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
    <Typography>6.Do I need an account to use Sanchaara?</Typography>
  </AccordionSummary>
  <AccordionDetails>
    <Typography>
      You can view places without an account, but submitting reviews or using personalized features requires login.
    </Typography>
  </AccordionDetails>
</Accordion>
    </Container>
  );
}

export default Faq;