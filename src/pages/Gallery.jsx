import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import './Gallery.css';

function Gallery() {
  const { t } = useTranslation();
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    axios.get('/api/places')
      .then(res => setPlaces(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <section className="gallery-section">
      <h1 className="gallery-title">{t('gallery')}</h1>
      <div className="gallery-container">
        {places.map(place => (
          <div key={place.id} className="gallery-card">
            <img
              src={place.image_url || 'https://via.placeholder.com/250'}
              alt={place.name}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
