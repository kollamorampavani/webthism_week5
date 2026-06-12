import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

const RestaurantMenu = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState(null);
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bookingMessage, setBookingMessage] = useState('');
  
  // We are simulating a logged-in user with ID 1
  const SIMULATED_USER_ID = 1;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [restRes, menuRes] = await Promise.all([
          api.get(`/restaurants/${id}`),
          api.get(`/menus/restaurant/${id}`)
        ]);
        setRestaurant(restRes.data);
        setMenus(menuRes.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleBookTable = async () => {
    try {
      setBookingMessage('Booking...');
      // Set to tomorrow at 7 PM for 2 guests
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const dateStr = tomorrow.toISOString().split('T')[0];
      
      const response = await api.post('/reservations', {
        user_id: SIMULATED_USER_ID,
        restaurant_id: id,
        reservation_date: dateStr,
        reservation_time: '19:00',
        guests_count: 2
      });
      // Navigate to checkout with the newly created pending reservation ID
      navigate(`/checkout/${response.data.id}`);
    } catch (err) {
      setBookingMessage('Failed to initiate booking. Please try again.');
    }
  };

  if (loading) return <div className="loader">Loading menu...</div>;
  if (!restaurant) return <div className="loader" style={{ color: '#ef4444' }}>Restaurant not found.</div>;

  return (
    <div className="container">
      <div className="menu-header">
        <h1>{restaurant.name}</h1>
        <p>{restaurant.description}</p>
        <div style={{ marginTop: '2rem' }}>
          <button className="btn" onClick={handleBookTable}>Book a Table ($10 Fee)</button>
          {bookingMessage && <p style={{ marginTop: '1rem', color: '#ef4444' }}>{bookingMessage}</p>}
        </div>
      </div>

      <div className="menu-grid">
        {menus.length === 0 ? (
          <p>No menu items found for this restaurant.</p>
        ) : (
          menus.map((item) => (
            <div key={item.id} className="menu-item">
              <div className="menu-info">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <span className="tag" style={{ marginTop: '0.5rem' }}>{item.category}</span>
              </div>
              <div className="menu-price">${parseFloat(item.price).toFixed(2)}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RestaurantMenu;
