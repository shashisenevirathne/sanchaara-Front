import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { TextField, Button, Typography, Box } from '@mui/material';
import './Login.css';

function Login({ setIsLoggedIn }) {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email || !password) return alert(t('allFieldsRequired'));
    try {
      const response = await axios.post('/api/auth/login', { email, password });
      localStorage.setItem('authToken', response.data.token); // important
      setIsLoggedIn(true);
      navigate('/');
    } catch (err) {
      alert(t('loginFailed', { error: err.response?.data?.error || 'Unknown error' }));
    }
  };

  return (
    <div className="login-section">
      <Box className="login-container">
        <Typography variant="h4">{t('login')}</Typography>

        <TextField
          fullWidth
          label={t('email')}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <TextField
          fullWidth
          label={t('password')}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button fullWidth variant="contained" onClick={handleLogin}>
          {t('login')}
        </Button>

        <Typography
          variant="body2"
          style={{ marginTop: '15px', color: '#fff', textAlign: 'center' }}
        >
          {t('noAccount')}{' '}
          <Link to="/register" style={{ color: '#FFD700', fontWeight: 600 }}>
            {t('register')}
          </Link>
        </Typography>
      </Box>
    </div>
  );
}

export default Login;
