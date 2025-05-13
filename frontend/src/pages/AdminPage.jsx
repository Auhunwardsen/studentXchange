import { useEffect, useState } from 'react';
import axios from 'axios';
import './AdminPage.css';

export default function AdminPage() {
  const [listings, setListings] = useState([]);
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [editingListingId, setEditingListingId] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [sellerEmail, setSellerEmail] = useState('');
  const [updateMessage, setUpdateMessage] = useState('');
  const [view, setView] = useState('listings');

  useEffect(() => {
    fetchListings();
    fetchUsers();
  }, []);

  const fetchListings = async () => {
    try {
      const res = await axios.get('http://localhost:3001/listings');
      setListings(res.data);
    } catch (err) {
      console.error('Failed to fetch listings:', err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get('http://localhost:3001/admin/users');
      setUsers(res.data);
    } catch (err) {
      console.error('Failed to fetch users:', err);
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

  const handleClearFlag = async (id) => {
    try {
      await axios.post(`http://localhost:3001/listings/${id}/clear-flag`);
      fetchListings();
    } catch (err) {
      console.error('Failed to clear flag:', err);
    }
  };

  const startEditUser = (user) => {
    setEditingUser(user.id);
    setEmail(user.email);
    setPassword('');
    setUpdateMessage('');
  };

  const handleUserUpdate = async () => {
    try {
      await axios.put(`http://localhost:3001/admin/users/${editingUser}`, {
        email,
        password
      });
      setUpdateMessage('User updated successfully!');
      setEditingUser(null);
      fetchUsers();
    } catch (err) {
      setUpdateMessage('Failed to update user');
      console.error(err);
    }
  };

  const startEditListing = (listing) => {
    setEditingListingId(listing.id);
    setTitle(listing.title);
    setPrice(listing.price);
    setSellerEmail(listing.seller_email);
    setUpdateMessage('');
  };

  const handleListingUpdate = async () => {
    try {
      await axios.put(`http://localhost:3001/listings/${editingListingId}`, {
        title,
        price,
        seller_email: sellerEmail
      });
      setUpdateMessage('Listing updated successfully!');
      setEditingListingId(null);
      fetchListings();
    } catch (err) {
      setUpdateMessage('Failed to update listing');
      console.error(err);
    }
  };

  return (
    <div className="page-container">
      <div className="admin-header">
        <h2 className="admin-title">Admin Moderation Page</h2>
        <div className="view-toggle-buttons">
          <button onClick={() => setView('listings')} className={view === 'listings' ? 'active' : ''}>Listings</button>
          <button onClick={() => setView('users')} className={view === 'users' ? 'active' : ''}>User Accounts</button>
          <button onClick={() => setView('review')} className={view === 'review' ? 'active' : ''}>Review</button>
        </div>
      </div>

      {view === 'listings' && (
        <div className="admin-panel">
          <h3 className="section-title">Listings</h3>
          <button onClick={fetchListings} className="refresh-button">Refresh Listings</button>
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
                    <button className="edit-button" onClick={() => startEditListing(listing)}>Edit</button>
                    <button className="delete-button" onClick={() => handleDelete(listing.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {editingListingId && (
            <div className="edit-form">
              <h4>Editing Listing ID #{editingListingId}</h4>
              <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
              <input type="text" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} />
              <input type="email" placeholder="Seller Email" value={sellerEmail} onChange={(e) => setSellerEmail(e.target.value)} />
              <button onClick={handleListingUpdate}>Update Listing</button>
              {updateMessage && <p>{updateMessage}</p>}
            </div>
          )}
        </div>
      )}

      {view === 'users' && (
        <div className="admin-panel">
          <h3 className="section-title">User Accounts</h3>
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Email</th>
                <th>Admin?</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.email}</td>
                  <td>{user.isAdmin ? 'Yes' : 'No'}</td>
                  <td>
                    <button className="edit-button" onClick={() => startEditUser(user)}>Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {editingUser && (
            <div className="edit-form">
              <h4>Editing User ID #{editingUser}</h4>
              <input type="email" placeholder="New email" value={email} onChange={(e) => setEmail(e.target.value)} />
              <input type="password" placeholder="New password (optional)" value={password} onChange={(e) => setPassword(e.target.value)} />
              <button onClick={handleUserUpdate}>Update</button>
              {updateMessage && <p>{updateMessage}</p>}
            </div>
          )}
        </div>
      )}

      {view === 'review' && (
        <div className="admin-panel">
          <h3 className="section-title">Flagged Listings</h3>
          <button onClick={fetchListings} className="refresh-button">Refresh</button>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Seller</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {listings.filter(l => l.isFlagged).map((listing) => (
                <tr key={listing.id}>
                  <td>{listing.title}</td>
                  <td>{listing.seller_email}</td>
                  <td>
                    <a
                      className="view-button"
                      href={`/listing/${listing.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View
                    </a>
                    <button className="clear-flag-button" onClick={() => handleClearFlag(listing.id)}>Clear Flag</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
