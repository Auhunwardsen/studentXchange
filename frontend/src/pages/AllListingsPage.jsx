import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './AllListingsPage.css';

export default function AllListingsPage() {
  const [listings, setListings] = useState([]);
  const [search, setSearch] = useState('');
  const [input, setInput] = useState('');

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const url = search
          ? `http://localhost:3001/listings?search=${encodeURIComponent(search)}`
          : 'http://localhost:3001/listings';
        const res = await axios.get(url);
        setListings(res.data);
      } catch (err) {
        console.error('Failed to fetch listings', err);
      }
    };

    fetchListings();
  }, [search]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearch(input.trim());
  };

  return (
    <div className="all-listings-wrapper">
      <div className="all-listings-header">
        <h2>All Listings</h2>
      </div>

      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          name="searchInput"
          placeholder="Search listings..."
          className="search-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className="search-button">Search</button>
      </form>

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
