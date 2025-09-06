import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { Container, TextField, Button, Typography, Table, TableBody, TableCell, TableHead, TableRow, Box, Tab, Tabs, Paper } from '@mui/material';
import './Admin.css';

function Admin() {
  const { t } = useTranslation();
  const [places, setPlaces] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [messages, setMessages] = useState([]);
  const [form, setForm] = useState({ id: '', name: '', description: '', location: '', category: '', image_url: '' });
  const [tab, setTab] = useState(0);

  useEffect(() => {
    fetchPlaces();
    fetchReviews();
    fetchMessages();
  }, []);

  const fetchPlaces = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/places', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPlaces(response.data);
    } catch (err) {
      console.error('Places fetch error:', err.response?.status, err.response?.data);
    }
  };

  const fetchReviews = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/reviews', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setReviews(response.data);
    } catch (err) {
      console.error('Reviews fetch error:', err.response?.status, err.response?.data);
    }
  };

  const fetchMessages = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/messages', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessages(response.data);
    } catch (err) {
      console.error('Messages fetch error:', err.response?.status, err.response?.data);
    }
  };

  const handlePlaceSubmit = async () => {
    const token = localStorage.getItem('token');
    try {
      if (form.id) {
        await axios.put(`/api/admin/places/${form.id}`, form, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        await axios.post('/api/admin/places', form, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
      fetchPlaces();
      setForm({ id: '', name: '', description: '', location: '', category: '', image_url: '' });
    } catch (err) {
      alert('Error: ' + err.response?.data?.error || 'Something went wrong');
    }
  };

  const handleEditPlace = (place) => {
    setForm({ id: place.id, name: place.name, description: place.description, location: place.location, category: place.category, image_url: place.image_url });
  };

  const handleDeletePlace = async (id) => {
    const token = localStorage.getItem('token');
    try {
      await axios.delete(`/api/admin/places/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchPlaces();
    } catch (err) {
      alert('Error: ' + err.response?.data?.error || 'Something went wrong');
    }
  };

  const handleTabChange = (event, newValue) => {
    setTab(newValue);
  };

  return (
    <Container className="admin-container">
      <Typography variant="h4">{t('adminDashboard')}</Typography>
      <Paper className="admin-paper">
        <Tabs className="admin-tabs" value={tab} onChange={handleTabChange} aria-label="admin tabs">
          <Tab label={t('places')} />
          <Tab label={t('reviews')} />
          <Tab label={t('messages')} />
        </Tabs>
        {tab === 0 && (
          <>
            <Box className="admin-form">
              <TextField label={t('name')} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} fullWidth />
              <TextField label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} fullWidth />
              <TextField label="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} fullWidth />
              <TextField label="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} fullWidth />
              <TextField label="Image URL" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} fullWidth />
              <Button variant="contained" onClick={handlePlaceSubmit}>{form.id ? t('update') : t('addPlace')}</Button>
            </Box>
            <Table className="admin-table">
              <TableHead>
                <TableRow>
                  <TableCell>{t('name')}</TableCell>
                  <TableCell>Location</TableCell>
                  <TableCell>Category</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {places.map(place => (
                  <TableRow key={place.id}>
                    <TableCell>{place.name}</TableCell>
                    <TableCell>{place.location}</TableCell>
                    <TableCell>{place.category}</TableCell>
                    <TableCell>
                      <Button variant="contained" onClick={() => handleEditPlace(place)}>{t('update')}</Button>
                      <Button variant="contained" color="error" onClick={() => handleDeletePlace(place.id)}>{t('delete')}</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </>
        )}
        {tab === 1 && (
          <Table className="admin-table">
            <TableHead>
              <TableRow>
                <TableCell>{t('username')}</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Rating</TableCell>
                <TableCell>Comment</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {Object.keys(reviews.reduce((acc, review) => {
                if (!acc[review.username]) acc[review.username] = [];
                acc[review.username].push(review);
                return acc;
              }, {})).length ? (
                Object.entries(reviews.reduce((acc, review) => {
                  if (!acc[review.username]) acc[review.username] = [];
                  acc[review.username].push(review);
                  return acc;
                }, {})).map(([username, userReviews]) => (
                  userReviews.map((review, index) => (
                    <TableRow key={review.id}>
                      {index === 0 && (
                        <TableCell rowSpan={userReviews.length}>{username}</TableCell>
                      )}
                      {index === 0 && (
                        <TableCell rowSpan={userReviews.length}>{review.email}</TableCell>
                      )}
                      <TableCell>{review.rating}/5</TableCell>
                      <TableCell>{review.comment}</TableCell>
                    </TableRow>
                  ))
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4}>{t('noReviews')}</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
        {tab === 2 && (
          <Table className="admin-table">
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Message</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {messages.length > 0 ? (
                messages.map(message => (
                  <TableRow key={message.id}>
                    <TableCell>{message.name}</TableCell>
                    <TableCell>{message.email}</TableCell>
                    <TableCell>{message.message}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3}>{t('noMessages')}</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </Paper>
    </Container>
  );
}

export default Admin;