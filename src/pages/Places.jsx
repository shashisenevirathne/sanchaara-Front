import { useEffect, useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { TextField, Button, Typography } from '@mui/material';
import './Places.css';

function Places() {
  const { t, i18n } = useTranslation();
  const [places, setPlaces] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(t('all')); // Use translated 'All'
  const [name, setName] = useState('');

  // Fetch categories
  const fetchCategories = useCallback(async () => {
    try {
      const response = await axios.get('/api/places/categories');
      // Translate categories here if needed
      setCategories([t('all'), ...response.data]);
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  }, [t]);

  // Fetch places (optionally by category)
  const fetchPlaces = useCallback(async (category = null) => {
    try {
      const params = { lang: i18n.language };
      if (category && category !== t('all')) params.category = category;

      const response = await axios.get('/api/places', { params });
      const updatedPlaces = response.data.map(place => ({
        ...place,
        maplocation: place.images || null
      }));
      setPlaces(updatedPlaces);
    } catch (err) {
      console.error('Error fetching places:', err);
    }
  }, [i18n.language, t]);

  useEffect(() => {
    fetchCategories();
    fetchPlaces();
  }, [fetchCategories, fetchPlaces]);

  // Handle category click
  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    fetchPlaces(category);
  };

  // Handle search by name
  const handleSearch = () => {
    let filtered = [...places];
    if (name.trim()) {
      filtered = filtered.filter(place =>
        (place.translated_name || place.name)
          .toLowerCase()
          .includes(name.toLowerCase())
      );
    }
    setPlaces(filtered);
  };

  return (
    <div className="container">
      <Typography className="page-title">{t('places')}</Typography>

      {/* Search */}
      <div className="input-group">
        <TextField
          className="text-field"
          label={t('name')}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Button
          className="search-button"
          variant="contained"
          onClick={handleSearch}
        >
          {t('search')}
        </Button>
      </div>

      {/* Category Buttons */}
      <div className="category-buttons">
        {categories.length ? (
          categories.map(category => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'contained' : 'outlined'}
              onClick={() => handleCategoryClick(category)}
            >
              {t(category.toLowerCase()) || category}
            </Button>
          ))
        ) : (
          <Typography style={{ color: '#fff' }}>{t('loadingCategories')}</Typography>
        )}
      </div>

      {/* Places Grid */}
      <div className="image-grid">
        {places.length ? (
          places.map(place => (
            <div key={place.id} className="image-container">
              {place.image_url ? (
                <img
                  src={place.image_url}
                  alt={`${place.name}`}
                  className="image-item"
                />
              ) : (
                <div className="no-image">{t('noImage')}</div>
              )}

              <div className="image-caption">
                <span className="caption-name">{place.translated_name || place.name}</span>
                <span className="caption-category">{t(place.category.toLowerCase()) || place.category}</span>
                <p className="caption-description">{place.description}</p>

                {place.maplocation && (
                  <a
                    href={place.maplocation}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="map-button"
                  >
                    {t('viewOnMap')}
                  </a>
                )}
              </div>
            </div>
          ))
        ) : (
          <Typography className="no-places">{t('noPlaces')}</Typography>
        )}
      </div>
    </div>
  );
}

export default Places;
