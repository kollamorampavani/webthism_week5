import React from 'react';
import { useLocation, Link } from 'react-router-dom';

const Confirmation = () => {
  const location = useLocation();
  const emailPreview = location.state?.emailPreview;

  return (
    <div className="container" style={{ paddingTop: '6rem', textAlign: 'center', maxWidth: '600px' }}>
      <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.5)', padding: '3rem', borderRadius: '20px' }}>
        <h1 style={{ color: '#34d399', fontSize: '3rem', marginBottom: '1rem' }}>🎉 Success!</h1>
        <h2 style={{ marginBottom: '2rem' }}>Your table is confirmed.</h2>
        
        <p style={{ color: '#cbd5e1', marginBottom: '2rem' }}>
          We've successfully processed your payment. An email confirmation has been sent to your inbox.
        </p>

        {emailPreview && (
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '10px', marginBottom: '2rem' }}>
            <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>🔧 <strong>Developer Mode:</strong></p>
            <a href={emailPreview} target="_blank" rel="noreferrer" style={{ color: '#60a5fa' }}>
              View Test Email Receipt (Ethereal)
            </a>
          </div>
        )}

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/dashboard" className="btn" style={{ background: 'transparent', border: '1px solid #3b82f6' }}>
            View Dashboard
          </Link>
          <Link to="/" className="btn">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Confirmation;
