import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { TextField, Button, Typography, Box, Snackbar, Alert } from '@mui/material';
import './Register.css';

function Register({ setIsLoggedIn }) {
  const { t } = useTranslation();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState(false);

  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const navigate = useNavigate();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleRegister = async () => {
    if (!username || !email || !password) {
      setSnackbar({ open: true, message: t('allFieldsRequired'), severity: 'error' });
      return;
    }

    if (!emailRegex.test(email)) {
      setEmailError(true);
      return;
    } else setEmailError(false);

    try {
      const response = await axios.post('/api/auth/register', { username, email, password });
      localStorage.setItem('authToken', response.data.token);
      setIsLoggedIn(true);

      setSnackbar({ open: true, message: t('registerSuccess', { username }), severity: 'success' });
      setTimeout(() => navigate('/'), 1500); // redirect after 1.5s to show snackbar
    } catch (err) {
      setSnackbar({
        open: true,
        message: t('registerFailed', { error: err.response?.data?.error || 'Unknown error' }),
        severity: 'error'
      });
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <div className="register-section">
      <Box className="register-container">
        <Typography variant="h4" className="register-title">{t('register')}</Typography>
        <TextField
          fullWidth
          label={t('name')}
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <TextField
          fullWidth
          label={t('email')}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={emailError}
          helperText={emailError ? t('invalidEmail') : ''}
        />
        <TextField
          fullWidth
          label={t('password')}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button fullWidth variant="contained" onClick={handleRegister}>
          {t('register')}
        </Button>
      </Box>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </div>
  );
}

export default Register;
