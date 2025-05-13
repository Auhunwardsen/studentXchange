import React, { useState } from 'react';
import axios from 'axios';
import { useLocation, useHistory, Link } from 'react-router-dom';
import './ConfirmationPage.css';

export default function ConfirmationPage() {
  const history   = useHistory();
  const { state } = useLocation();
  const { listing } = state || {};

  // form state
  const [buyerName,  setBuyerName]  = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [message,    setMessage]    = useState('');
  const [error,      setError]      = useState('');
  const [confirmed,  setConfirmed]  = useState(false);

  if (!listing) {
    return (
      <div className="confirmation-wrapper">
        <p>No listing selected. <Link to="/">Go back to listings.</Link></p>
      </div>
    );
  }

  const handleConfirm = async () => {
    // simple validation
    if (!buyerName.trim() || !buyerEmail.trim()) {
      setError('Please enter your name and email.');
      return;
    }

    try {
      // Send buyer info along with listingId
      await axios.post(
        'http://localhost:3001/listings/purchase',
        {
          listingId:   listing.id,
          buyerName,
          buyerEmail,
          buyerPhone,
          message,
        }
      );

      setConfirmed(true);
    } catch (err) {
      console.error('Purchase error:', err);
      setError('Purchase failed. Please try again.');
    }
  };

  // Once confirmed, show receipt
  if (confirmed) {
    const purchaseDate = new Date().toLocaleString();
    return (
      <div className="confirmation-wrapper">
        <h1>Purchase Receipt</h1>
        <p><strong>Listing:</strong> {listing.title}</p>
        <p><strong>Price:</strong> ${Number(listing.price).toFixed(2)}</p>
        <hr />
        <p><strong>Your Name:</strong> {buyerName}</p>
        <p><strong>Your Email:</strong> {buyerEmail}</p>
        {buyerPhone && <p><strong>Your Phone:</strong> {buyerPhone}</p>}
        {message    && <p><strong>Your Message:</strong> {message}</p>}
        <hr />
        <p><strong>Seller Contact:</strong> {listing.seller_email}</p>
        <p><strong>Date:</strong> {purchaseDate}</p>
        <button onClick={() => history.push('/')}>Back to Listings</button>
      </div>
    );
  }

  // Before confirmation, show form
  return (
    <div className="confirmation-wrapper">
      <h1>Confirm Purchase</h1>
      <p>
        Are you sure you want to buy <strong>{listing.title}</strong> for{' '}
        <strong>${Number(listing.price).toFixed(2)}</strong>?
      </p>

      {error && <p className="error">{error}</p>}

      <div className="contact-form">
        <label>
          Your Name *
          <input
            type="text"
            value={buyerName}
            onChange={e => setBuyerName(e.target.value)}
          />
        </label>

        <label>
          Your Email *
          <input
            type="email"
            value={buyerEmail}
            onChange={e => setBuyerEmail(e.target.value)}
          />
        </label>

        <label>
          Your Phone (optional)
          <input
            type="tel"
            value={buyerPhone}
            onChange={e => setBuyerPhone(e.target.value)}
          />
        </label>

        <label>
          Message to Seller (optional)
          <textarea
            rows={3}
            value={message}
            onChange={e => setMessage(e.target.value)}
          />
        </label>
      </div>

      <div className="confirmation-buttons">
        <button onClick={handleConfirm}>Yes, Confirm</button>
        <button onClick={() => history.goBack()}>Cancel</button>
      </div>
    </div>
  );
}
