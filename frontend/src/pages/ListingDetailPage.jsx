import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './ListingDetailPage.css';

export default function ListingDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [listing, setListing] = useState(null);
  const [error, setError] = useState('');
  const [flagSuccess, setFlagSuccess] = useState(false);
  const [flagError, setFlagError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchListing() {
      try {
        const res = await axios.get(`http://localhost:3001/listings/${id}`);
        setListing(res.data);
      } catch (err) {
        console.error('Failed to fetch listing', err);
        setError('Could not load listing.');
      } finally {
        setLoading(false);
      }
    }
    fetchListing();
  }, [id]);

  const handleFlag = async () => {
    try {
      await axios.post(`http://localhost:3001/listings/${id}/flag`);
      setFlagSuccess(true);
      setFlagError('');
    } catch {
      setFlagError('Failed to flag listing.');
      setFlagSuccess(false);
    }
  };

  const handlePurchase = () => {
    navigate('/confirm', { state: { listing } });
  };

  if (error) return <p className="error-message">{error}</p>;
  if (loading) return <p className="loading">Loading listing details...</p>;

  return (
    <div className="listing-detail-container">
      <div className="listing-detail-card">

        <div className="listing-image" style={{
          width: '100%',
          maxWidth: '400px',
          height: '300px',
          margin: '0 auto 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f0f0f0',
          borderRadius: '8px',
          overflow: 'hidden'
        }}>
          {listing.image_url ? (
            <img
              src={`http://localhost:3001${listing.image_url}`}
              alt="Listing"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain'
              }}
            />
          ) : (
            <span>No image available</span>
          )}
        </div>

        <div className="listing-info">
          <h2>{listing.title}</h2>
          <p><strong>Description:</strong> {listing.description}</p>
          <p><strong>Price:</strong> ${Number(listing.price).toFixed(2)}</p>
          <p><strong>Seller Email:</strong> <a href={`mailto:${listing.seller_email}`}>{listing.seller_email}</a></p>
        </div>

        <div style={{ marginTop: '24px' }}>
          <button className="flag-button" onClick={handleFlag}>
            Flag Listing
          </button>
          {flagSuccess && <p className="success-message">Listing flagged for review.</p>}
          {flagError && <p className="error-message">{flagError}</p>}
        </div>

        <div style={{ marginTop: '32px', textAlign: 'center' }}>
          <Link to="/listings" className="back-link">Back to Listings</Link>
          <button
            onClick={handlePurchase}
            style={{
              display: 'block',
              margin: '20px auto 0',
              padding: '10px 20px',
              backgroundColor: '#007bff',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            Purchase
          </button>
        </div>

      </div>
    </div>
  );
}
