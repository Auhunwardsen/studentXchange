
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ListingCard from '../components/ListingCard'; // adjust path if needed

export default function AllListingsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [listings,   setListings]   = useState([]);

  useEffect(() => {
    async function fetchListings() {
      try {
        // Hit backend with optional ?search= term
        const res = await axios.get(
          `/api/listings?search=${encodeURIComponent(searchTerm)}`
        );
        setListings(res.data);
      } catch (err) {
        console.error('Error fetching listings:', err);
      }
    }
    fetchListings();
  }, [searchTerm]);

  return (
    <div className="all-listings-page">
      <h1>Browse Listings</h1>

      <input
        type="text"
        placeholder="Search by title or description…"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        className="search-input"
        style={{ padding: '0.5rem', width: '100%', maxWidth: '400px', marginBottom: '1rem' }}
      />

      <div className="listings-grid">
        {listings.length > 0 ? (
          listings.map(item => (
            <ListingCard
              key={item.id || item._id}
              listing={item}
            />
          ))
        ) : (
          <p>No listings found.</p>
        )}
      </div>
    </div>
  );
}
