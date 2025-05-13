import React from 'react';
import axios from 'axios';
import { useLocation, useHistory, Link } from 'react-router-dom';
import './ConfirmationPage.css';

export default function ConfirmationPage() {
  const history   = useHistory();
  const { state } = useLocation();
  const { listing } = state || {};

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
      // Call the backend purchase endpoint
      await axios.post(
        'http://localhost:3001/listings/purchase',
        { listingId: listing.id }
      );

      // Show success and return home
      alert(`✅ You’ve purchased "${listing.title}"!`);
      history.push('/');
    } catch (err) {
      console.error('Purchase error:', err);
      alert('❌ Purchase failed. Please try again.');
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
        <button onClick={() => history.goBack()}>Cancel</button>
      </div>
    </div>
  );
}
