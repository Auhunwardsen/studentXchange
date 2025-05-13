// frontend/src/pages/ListingDetailPage.jsx

import React, { useEffect, useState } from 'react';
import { useParams, useHistory, Link } from 'react-router-dom';
import axios from 'axios';
import './ListingDetailPage.css';

export default function ListingDetailPage() {
  const { id } = useParams();
  const history = useHistory();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState(null);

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

  if (loading) return <p>Loading listing…</p>;
  if (error)   return <p>{error}</p>;

  return (
    <div className="listing-detail-wrapper">
      <Link to="/" className="back-link">← Back to all listings</Link>

      <h1 className="detail-title">{listing.title}</h1>
      {listing.image && (
        <img
          src={listing.image.startsWith('http')
            ? listing.image
            : `http://localhost:3001${listing.image}`
          }
          alt={listing.title}
          className="detail-image"
        />
      )}
      <p className="detail-description">{listing.description}</p>
      <p className="detail-price">
        <strong>Price:</strong> ${Number(listing.price).toFixed(2)}
      </p>

      <button
        className="buy-now-button"
        onClick={() =>
          history.push({
            pathname: '/confirm',
            state: { listing }
          })
        }
      >
        Buy Now
      </button>
    </div>
  );
}
