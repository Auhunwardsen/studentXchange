import { useEffect, useState } from 'react';
import axios from 'axios';
import './AdminPage.css';

export default function AdminPage() {
  const [listings, setListings] = useState([]);

  useEffect(() => {
    fetchListings();
  }, []);

  const fetchListings = async () => {
    try {
      const res = await axios.get('http://localhost:3001/listings');
      setListings(res.data);
    } catch (err) {
      console.error('Failed to fetch listings:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this listing?')) {
      try {
        await axios.delete(`http://localhost:3001/listings/${id}`);
        fetchListings();
      } catch (err) {
        console.error('Failed to delete listing:', err);
      }
    }
  };

  return (
    <div className="page-container">
      <h2>Admin Moderation Page</h2>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Seller</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {listings.map((listing) => (
            <tr key={listing.id}>
              <td>{listing.title}</td>
              <td>{listing.seller_email}</td>
              <td>${listing.price}</td>
              <td>
                <button className="delete-button" onClick={() => handleDelete(listing.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
