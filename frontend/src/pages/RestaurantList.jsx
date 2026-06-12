import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const RestaurantList = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await api.get('/restaurants');
        setRestaurants(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch restaurants. Is the backend running?');
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  if (loading) return <div className="loader">Loading amazing restaurants...</div>;
  if (error) return <div className="loader" style={{ color: '#ef4444' }}>{error}</div>;

  return (
    <div>
      <section className="hero container">
        <h1>Discover <span className="gradient-text">Exceptional</span> Dining</h1>
        <p>Explore the best restaurants in your area and reserve your table in seconds.</p>
      </section>

      <div className="container">
        <div className="restaurant-grid">
          {restaurants.length === 0 ? (
            <p>No restaurants found. Add some using Postman!</p>
          ) : (
            restaurants.map((restaurant) => (
              <Link to={`/restaurant/${restaurant.id}`} key={restaurant.id} className="restaurant-card">
                <h2>{restaurant.name}</h2>
                <p>{restaurant.description}</p>
                <p><strong>📍</strong> {restaurant.address}</p>
                {restaurant.phone && <p><strong>📞</strong> {restaurant.phone}</p>}
                <span className="tag">View Menu & Book</span>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default RestaurantList;
