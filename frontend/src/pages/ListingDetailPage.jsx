import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import './ListingDetailPage.css';

export default function ListingDetailPage() {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`http://localhost:3001/listings/${id}`)
      .then(res => setListing(res.data))
      .catch(() => setError('Failed to load listing.'));
  }, [id]);

  if (error) return <p className="error-message">{error}</p>;
  if (!listing) return <p className="loading">Loading listing details...</p>;

  return (
    <div className="listing-detail-container">
      <div className="listing-detail-card">
        <div className="listing-image">Image Placeholder</div>
        <div className="listing-info">
          <h2>{listing.title}</h2>
          <p><strong>Description:</strong> {listing.description}</p>
          <p><strong>Price:</strong> ${Number(listing.price).toFixed(2)}</p>
          <p><strong>Seller Email:</strong> <a href={`mailto:${listing.seller_email}`}>{listing.seller_email}</a></p>
        </div>
        <Link to="/listings" className="back-link">← Back to Listings</Link>
      </div>
    </div>
  );
}
