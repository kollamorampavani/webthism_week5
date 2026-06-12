import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container nav-content">
        <Link to="/" className="nav-logo">
          <span className="gradient-text">Dine</span>Flow
        </Link>
        <div className="nav-links">
          <Link to="/">Restaurants</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/admin" style={{ color: '#fcd34d' }}>Admin</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
