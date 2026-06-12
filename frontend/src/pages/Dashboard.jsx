import React, { useEffect, useState } from 'react';
import api from '../services/api';

const Dashboard = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // We are simulating a logged-in user with ID 1
  const SIMULATED_USER_ID = 1;

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const response = await api.get(`/reservations/user/${SIMULATED_USER_ID}`);
        setReservations(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch reservations.');
        setLoading(false);
      }
    };
    fetchReservations();
  }, []);

  if (loading) return <div className="loader">Loading your dashboard...</div>;
  if (error) return <div className="loader" style={{ color: '#ef4444' }}>{error}</div>;

  return (
    <div className="container" style={{ paddingTop: '4rem' }}>
      <div style={{ marginBottom: '3rem' }}>
        <h1>My <span className="gradient-text">Reservations</span></h1>
        <p>Manage your upcoming dining experiences.</p>
      </div>

      <div className="restaurant-grid">
        {reservations.length === 0 ? (
          <p>You have no reservations yet. Go book a table!</p>
        ) : (
          reservations.map((res) => (
            <div key={res.id} className="restaurant-card" style={{ borderLeft: `4px solid ${res.status === 'pending' ? '#f59e0b' : '#10b981'}` }}>
              <h2>{res.restaurant_name}</h2>
              <p><strong>📍</strong> {res.restaurant_address}</p>
              <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '10px' }}>
                <p><strong>📅 Date:</strong> {new Date(res.reservation_date).toLocaleDateString()}</p>
                <p><strong>⏰ Time:</strong> {res.reservation_time}</p>
                <p><strong>👥 Guests:</strong> {res.guests_count}</p>
                <span className="tag" style={{ background: res.status === 'pending' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(16, 185, 129, 0.2)', color: res.status === 'pending' ? '#fcd34d' : '#6ee7b7' }}>
                  {res.status.toUpperCase()}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
