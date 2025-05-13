import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import './ConfirmationPage.css';

export default function ConfirmationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const listing = location?.state?.listing;

  if (!listing) {
    return (
      <div className="confirmation-wrapper">
        <p>
          No listing selected. <Link to="/">Go back to listings.</Link>
        </p>
      </div>
    );
  }

  const handleConfirm = async () => {
    try {
      // Replace with real API call later
      alert(`You’ve purchased "${listing.title}" for $${Number(listing.price).toFixed(2)}!`);
      navigate('/');
    } catch (err) {
      console.error('Purchase error:', err);
      alert('Purchase failed. Please try again.');
    }
  };

  return (
    <div className="confirmation-wrapper">
      <h1>Confirm Purchase</h1>
      <p>
        Are you sure you want to buy <strong>{listing.title}</strong> for{' '}
        <strong>${Number(listing.price).toFixed(2)}</strong>?
      </p>
      <div className="confirmation-buttons">
        <button onClick={handleConfirm}>Yes, Confirm</button>
        <button onClick={() => navigate(-1)}>Cancel</button>
      </div>
    </div>
  );
}
