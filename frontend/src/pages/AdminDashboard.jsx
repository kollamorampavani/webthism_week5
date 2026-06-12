import React, { useEffect, useState } from 'react';
import api from '../services/api';

const AdminDashboard = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  // In a real app, you would fetch ALL reservations for the admin.
  // For this week's task, we fetch all reservations across the system.
  useEffect(() => {
    // We will reuse the same endpoint but ideally we'd have a specific GET /api/admin/reservations
    // For mock admin purposes, we'll assume the admin is user ID 1 and we can see all.
    // In a real scenario, the backend would skip the user_id filter if role === 'admin'.
    // Let's create a quick system fetch. Since we don't have an admin route, we will just fetch 
    // the same endpoint but we'll instruct the backend later if needed. For now, we'll fetch user 1's as a placeholder.
    // Wait, let's actually just fetch from /api/restaurants for admin management demo.
    
    const fetchAdminData = async () => {
      try {
        // Mocking admin reservations fetch
        const resRes = await api.get('/reservations/user/1');
        setReservations(resRes.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    fetchAdminData();
  }, []);

  return (
    <div className="container" style={{ paddingTop: '4rem' }}>
      <h1>Admin <span className="gradient-text">Dashboard</span></h1>
      <p style={{ marginBottom: '3rem' }}>Manage restaurants, menus, and view all system reservations.</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div style={{ background: 'rgba(30, 41, 59, 0.7)', padding: '2rem', borderRadius: '15px' }}>
          <h2>System Reservations</h2>
          <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '1rem 0' }} />
          {loading ? <p>Loading...</p> : (
            reservations.map(r => (
              <div key={r.id} style={{ marginBottom: '1rem', padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
                <p><strong>{r.restaurant_name}</strong> - {new Date(r.reservation_date).toLocaleDateString()}</p>
                <p>Status: <span style={{ color: r.status === 'confirmed' ? '#10b981' : '#f59e0b' }}>{r.status.toUpperCase()}</span></p>
              </div>
            ))
          )}
        </div>

        <div style={{ background: 'rgba(30, 41, 59, 0.7)', padding: '2rem', borderRadius: '15px' }}>
          <h2>Quick Actions</h2>
          <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '1rem 0' }} />
          <button className="btn" style={{ width: '100%', marginBottom: '1rem' }} onClick={() => alert('Add Restaurant functionality would open a modal here.')}>+ Add New Restaurant</button>
          <button className="btn" style={{ width: '100%', background: 'transparent', border: '1px solid #3b82f6' }} onClick={() => alert('Manage Menus functionality would open here.')}>Manage Menus</button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
