import { useState, useEffect } from 'react';
import './index.css';
import { cities } from './data/cities';

export default function App() {
  const [selectedCity, setSelectedCity] = useState(null);
  const [view, setView] = useState('home'); // 'home' | 'detail' | 'watchlist'

  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [wishlist, setWishlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem('wishlist')) || []; } catch { return []; }
  });
  const [likes, setLikes] = useState(() => {
    try { return JSON.parse(localStorage.getItem('likes')) || {}; } catch { return {}; }
  });
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCities = cities.filter(city => 
    city.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    city.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => { localStorage.setItem('wishlist', JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { localStorage.setItem('likes', JSON.stringify(likes)); }, [likes]);

  const toggleWishlist = (e, cityId) => {
    e.stopPropagation();
    setWishlist(prev => prev.includes(cityId) ? prev.filter(id => id !== cityId) : [...prev, cityId]);
  };

  const toggleLike = (e, itemId) => {
    e.stopPropagation();
    setLikes(prev => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  const openCity = (city) => {
    window.scrollTo(0, 0);
    setSelectedCity(city);
    setView('detail');
  };

  const goHome = () => {
    setSelectedCity(null);
    setView('home');
    window.scrollTo(0, 0);
  };

  const goWatchlist = () => {
    setSelectedCity(null);
    setView('watchlist');
    window.scrollTo(0, 0);
  };

  // Build watchlist data
  const watchlistCities = cities.filter(c => wishlist.includes(c.id));
  const likedItems = [];
  cities.forEach(city => {
    city.places.forEach((place, i) => {
      const id = `${city.id}-place-${i}`;
      if (likes[id]) likedItems.push({ ...place, cityName: city.name, type: 'Place', itemId: id });
    });
    city.foods.forEach((food, i) => {
      const id = `${city.id}-food-${i}`;
      if (likes[id]) likedItems.push({ ...food, cityName: city.name, type: 'Food', itemId: id });
    });
  });

  const totalSaved = wishlist.length + Object.values(likes).filter(Boolean).length;

  return (
    <div className="app-container">

      {/* ── NAVBAR ── */}
      <nav className="navbar">
        <div className="nav-logo" onClick={goHome}>🌍 TravelGuide</div>
        <div className="nav-links">
          <button
            className={`nav-link ${view === 'home' || view === 'detail' ? 'active' : ''}`}
            onClick={goHome}
          >
            Explore
          </button>
          <button
            className={`nav-link watchlist-nav ${view === 'watchlist' ? 'active' : ''}`}
            onClick={goWatchlist}
          >
            ❤️ Watch List
            {totalSaved > 0 && <span className="nav-badge">{totalSaved}</span>}
          </button>
        </div>
        <button
          className="theme-toggle"
          onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
          title="Toggle theme"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </nav>

      {/* ── HOME VIEW ── */}
      {view === 'home' && (
        <>
          <header className="app-header">
            <h1 className="app-title">Explore The World</h1>
            <p className="app-subtitle">
              Your guide to the world's greatest destinations — handpicked places, hidden gems and unforgettable flavours, all in one place.
            </p>
            <div className="search-container">
              <input
                type="text"
                placeholder="Search for a city or country..."
                className="search-input"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
          </header>
          <main className="container">
            <div className="city-grid">
              {filteredCities.map(city => (
                <div key={city.id} className="city-card" onClick={() => openCity(city)}>
                  <img
                    loading="lazy"
                    src={city.cardImage}
                    alt={city.name}
                    className="city-card-img"
                    onLoad={e => e.target.classList.add('img-loaded')}
                    onError={e => { e.target.classList.add('img-loaded'); e.target.src = 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800'; }}
                  />
                  <div className="city-card-overlay">
                    <button
                      className={`heart-btn wishlist-btn ${wishlist.includes(city.id) ? 'active' : ''}`}
                      onClick={e => toggleWishlist(e, city.id)}
                      title={wishlist.includes(city.id) ? 'Remove from Watch List' : 'Add to Watch List'}
                    >
                      {wishlist.includes(city.id) ? '❤️' : '🤍'}
                    </button>
                    <span className="city-card-country">{city.country}</span>
                    <h2 className="city-card-title">{city.name}</h2>
                    <p className="city-card-desc">{city.description}</p>
                  </div>
                </div>
              ))}
            </div>
            {filteredCities.length === 0 && (
              <div className="no-results">
                <span className="no-results-icon">🔍</span>
                <h3>No destinations found</h3>
                <p>Try searching for a different city or country.</p>
                <button className="btn-primary" onClick={() => setSearchQuery('')}>Clear Search</button>
              </div>
            )}
          </main>
        </>
      )}

      {/* ── DETAIL VIEW ── */}
      {view === 'detail' && selectedCity && (
        <div className="city-details">
          <section className="hero-section">
            <img
              loading="lazy"
              src={selectedCity.heroImage}
              alt={selectedCity.name}
              className="hero-bg"
              onLoad={e => e.target.classList.add('img-loaded')}
              onError={e => { e.target.classList.add('img-loaded'); e.target.src = 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1600'; }}
            />
            <div className="hero-content">
              <button className="hero-back-btn" onClick={goHome}>← All Destinations</button>
              <span className="hero-country">{selectedCity.country}</span>
              <h1 className="hero-title">{selectedCity.name}</h1>
              <p className="hero-desc">{selectedCity.description}</p>
              <button
                className={`hero-watchlist-btn ${wishlist.includes(selectedCity.id) ? 'in-list' : ''}`}
                onClick={e => toggleWishlist(e, selectedCity.id)}
              >
                {wishlist.includes(selectedCity.id) ? '❤️ In Watch List' : '🤍 Add to Watch List'}
              </button>
            </div>
          </section>
          <main className="details-content container">
            <h2 className="section-header">🗺️ Places to Visit</h2>
            <div className="items-grid">
              {selectedCity.places.map((place, index) => {
                const itemId = `${selectedCity.id}-place-${index}`;
                return (
                  <div key={index} className="item-card">
                    <div className="item-img-wrapper">
                      <img
                        loading="lazy"
                        src={place.image}
                        alt={place.name}
                        className="item-img"
                        onLoad={e => e.target.classList.add('img-loaded')}
                        onError={e => { e.target.classList.add('img-loaded'); e.target.src = 'https://images.unsplash.com/photo-1488085061387-422e29b40080?q=80&w=800'; }}
                      />
                      <button
                        className={`heart-btn item-like-btn ${likes[itemId] ? 'active' : ''}`}
                        onClick={e => toggleLike(e, itemId)}
                        title={likes[itemId] ? 'Unlike' : 'Like'}
                      >
                        {likes[itemId] ? '❤️' : '🤍'}
                      </button>
                    </div>
                    <div className="item-info">
                      <h3 className="item-title">{place.name}</h3>
                      <p className="item-desc">{place.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <h2 className="section-header">🍽️ Local Cuisine</h2>
            <div className="items-grid">
              {selectedCity.foods.map((food, index) => {
                const itemId = `${selectedCity.id}-food-${index}`;
                return (
                  <div key={index} className="item-card">
                    <div className="item-img-wrapper">
                      <img
                        loading="lazy"
                        src={food.image}
                        alt={food.name}
                        className="item-img"
                        onLoad={e => e.target.classList.add('img-loaded')}
                        onError={e => { e.target.classList.add('img-loaded'); e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800'; }}
                      />
                      <button
                        className={`heart-btn item-like-btn ${likes[itemId] ? 'active' : ''}`}
                        onClick={e => toggleLike(e, itemId)}
                        title={likes[itemId] ? 'Unlike' : 'Like'}
                      >
                        {likes[itemId] ? '❤️' : '🤍'}
                      </button>
                    </div>
                    <div className="item-info">
                      <h3 className="item-title">{food.name}</h3>
                      <p className="item-desc">{food.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </main>
        </div>
      )}

      {/* ── WATCH LIST VIEW ── */}
      {view === 'watchlist' && (
        <div className="watchlist-view">
          <header className="wl-header">
            <h1 className="wl-title">❤️ My Watch List</h1>
            <p className="wl-subtitle">
              {totalSaved === 0
                ? 'Start exploring and save the destinations you love!'
                : `You have ${wishlist.length} destination${wishlist.length !== 1 ? 's' : ''} and ${Object.values(likes).filter(Boolean).length} liked item${Object.values(likes).filter(Boolean).length !== 1 ? 's' : ''} saved.`
              }
            </p>
          </header>
          <main className="container">
            {totalSaved === 0 ? (
              <div className="empty-state">
                <span className="empty-icon">🗺️</span>
                <h3>Your Watch List is empty</h3>
                <p>Click the 🤍 heart on any city card to add it here. Like places and foods to save them too!</p>
                <button className="btn-primary" onClick={goHome}>Start Exploring</button>
              </div>
            ) : (
              <>
                {watchlistCities.length > 0 && (
                  <>
                    <h2 className="section-header">🌍 Saved Destinations ({watchlistCities.length})</h2>
                    <div className="city-grid">
                      {watchlistCities.map(city => (
                        <div key={city.id} className="city-card" onClick={() => openCity(city)}>
                          <img
                            loading="lazy"
                            src={city.cardImage}
                            alt={city.name}
                            className="city-card-img"
                            onLoad={e => e.target.classList.add('img-loaded')}
                            onError={e => { e.target.classList.add('img-loaded'); e.target.src = 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800'; }}
                          />
                          <div className="city-card-overlay">
                            <button
                              className="heart-btn wishlist-btn active"
                              onClick={e => toggleWishlist(e, city.id)}
                              title="Remove from Watch List"
                            >❤️</button>
                            <span className="city-card-country">{city.country}</span>
                            <h2 className="city-card-title">{city.name}</h2>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {likedItems.length > 0 && (
                  <>
                    <h2 className="section-header" style={{ marginTop: '60px' }}>👍 Liked Places &amp; Foods ({likedItems.length})</h2>
                    <div className="items-grid">
                      {likedItems.map(item => (
                        <div key={item.itemId} className="item-card">
                          <div className="item-img-wrapper">
                            <img
                              loading="lazy"
                              src={item.image}
                              alt={item.name}
                              className="item-img"
                              onLoad={e => e.target.classList.add('img-loaded')}
                              onError={e => { e.target.classList.add('img-loaded'); e.target.src = 'https://images.unsplash.com/photo-1488085061387-422e29b40080?q=80&w=800'; }}
                            />
                            <span className="item-type-badge">{item.type}</span>
                            <button
                              className="heart-btn item-like-btn active"
                              onClick={e => toggleLike(e, item.itemId)}
                              title="Remove like"
                            >❤️</button>
                          </div>
                          <div className="item-info">
                            <span className="item-city-tag">{item.cityName}</span>
                            <h3 className="item-title">{item.name}</h3>
                            <p className="item-desc">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </>
            )}
          </main>
        </div>
      )}
    </div>
  );
}
