import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './AllListingsPage.css';

export default function AllListingsPage() {
  const [listings, setListings] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3001/listings')
      .then(res => setListings(res.data))
      .catch(err => console.error('Failed to fetch listings', err));
  }, []);

  return (
    <div className="all-listings-wrapper">
      <div className="all-listings-header">
        <h2>All Listings</h2>
      </div>

      {listings.length === 0 ? (
        <p style={{ textAlign: 'center' }}>No listings available.</p>
      ) : (
        <div className="listing-grid">
          {listings.map((listing) => (
            <div key={listing.id} className="listing-card">
              {listing.image_url && (
                <img
                  src={`http://localhost:3001${listing.image_url}`}
                  alt="Thumbnail"
                  style={{ width: '100%', height: '160px', objectFit: 'cover', marginBottom: '8px' }}
                />
              )}
              <Link to={`/listing/${listing.id}`} className="listing-title">
                {listing.title}
              </Link>
              <p><strong>Price:</strong> ${Number(listing.price).toFixed(2)}</p>
              <p className="listing-email">{listing.seller_email}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
