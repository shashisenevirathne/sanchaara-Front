import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Container, TextField, Button, Typography, Box } from '@mui/material';
import axios from 'axios';

function Contact() {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async () => {
    try {
      await axios.post('/api/messages', { name, email, message });
      alert('Message sent successfully!');
      setName('');
      setEmail('');
      setMessage('');
    } catch (error) {
      alert('Failed to send message. Please try again.');
    }
  };

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4">{t('contact')}</Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, my: 2 }}>
        <TextField label={t('name')} value={name} onChange={(e) => setName(e.target.value)} />
        <TextField label={t('email')} value={email} onChange={(e) => setEmail(e.target.value)} />
        <TextField
          label="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          multiline
          rows={4}
        />
        <Button variant="contained" onClick={handleSubmit}>{t('submit')}</Button>
      </Box>
    </Container>
  );
}

export default Contact;