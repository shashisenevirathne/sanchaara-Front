import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  const { t } = useTranslation();

  return (
    <div className="full-width-container">
      <div className="content-wrapper">
        {/* Hero Section */}
        <div className="hero-section centered-content">
          <div className="fade-in">
            <h1>{t('welcome')}</h1>
            <p className="text-secondary mt-2">{t('Your Digital Travel Guide') || 'Your Digital Travel Guide'}</p>
          </div>
        </div>

        {/* Quick Actions Grid */}
        <div className="grid grid-3 mt-4 centered-content">
          <div className="card text-center">
            <h3 className="text-primary mb-2">{t('places')}</h3>
            <p className="text-secondary mb-3">{t('Explore top destinations in Sri Lanka') || 'Explore top destinations in Sri Lanka'}</p>
            <Link to="/places">
              <button className="outline-button">{t('View Places') || 'View Places'}</button>
            </Link>
          </div>
          <div className="card text-center">
            <h3 className="text-primary mb-2">{t('cultural')}</h3>
            <p className="text-secondary mb-3">{t('Discover ancient temples and historical sites')}</p>
            <Link to="/culture">
              <button className="outline-button">{t('Explore')}</button>
            </Link>
          </div>
          <div className="card text-center">
            <h3 className="text-primary mb-2">{t('nature')}</h3>
            <p className="text-secondary mb-3">{t('Experience beaches, mountains, and wildlife')}</p>
            <Link to="/nature">
              <button className="outline-button">{t('Discover')}</button>
            </Link>
          </div>
        </div>

        {/* Featured Destinations */}
        <div className="mt-4 centered-content">
          <h2 className="text-center mb-3">{t('featuredDestinations')}</h2>
          <div className="grid grid-3">
            <div className="card">
              <h4 className="text-primary mb-2">{t('sigiriyaTitle')}</h4>
              <p className="text-secondary">{t('sigiriyaDesc')}</p>
            </div>
            <div className="card">
              <h4 className="text-primary mb-2">{t('toothTempleTitle')}</h4>
              <p className="text-secondary">{t('toothTempleDesc')}</p>
            </div>
            <div className="card">
              <h4 className="text-primary mb-2">{t('galleFortTitle')}</h4>
              <p className="text-secondary">{t('galleFortDesc')}</p>
            </div>
          </div>
        </div>

        {/* Travel Tips */}
        <div className="mt-4 centered-content">
          <h2 className="text-center mb-3">{t('travelTips')}</h2>
          <div className="grid">
            <div className="card">
              <h4 className="text-primary mb-2">{t('bestTime')}</h4>
              <p className="text-secondary">{t('bestTimeDesc')}</p>
            </div>
            <div className="card">
              <h4 className="text-primary mb-2">{t('gettingAround')}</h4>
              <p className="text-secondary">{t('gettingAroundDesc')}</p>
            </div>
            <div className="card">
              <h4 className="text-primary mb-2">{t('localCuisine')}</h4>
              <p className="text-secondary">{t('localCuisineDesc')}</p>
            </div>
            <div className="card">
              <h4 className="text-primary mb-2">{t('currency')}</h4>
              <p className="text-secondary">{t('currencyDesc')}</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-4 p-4 centered-content">
          <h2 className="text-primary mb-2">{t('exploreSriLanka')}</h2>
          <p className="text-secondary mb-3">{t('startJourney')}</p>
          <Link to="/places">
            <button>{t('discoverPlaces')}</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
