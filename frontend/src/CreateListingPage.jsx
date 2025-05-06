import { useState, useEffect } from 'react';
import axios from 'axios';
import './LoginSignup.css';

export default function CreateListingPage({ user }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [email, setEmail] = useState(user?.email || '');
  const [imageFile, setImageFile] = useState(null);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user?.email) {
      setEmail(user.email); // prefill on mount if not already
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess(false);
    setError('');

    if (!title || !description || !price || !email) {
      setError('Please fill in all required fields.');
      return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('price', price);
    formData.append('seller_email', email);
    if (imageFile) formData.append('image', imageFile);

    try {
      await axios.post('http://localhost:3001/listings', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setSuccess(true);
      setTitle('');
      setDescription('');
      setPrice('');
      setImageFile(null);
    } catch (err) {
      setError('Failed to create listing.');
    }
  };

  return (
    <div className="page-container">
      <div className="form-box">
        <h2>Create Listing</h2>
        <form onSubmit={handleSubmit} className="form-fields">
          <label>Title</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Listing Title" />

          <label>Description</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} required placeholder="Add Description" />

          <label>Price ($)</label>
          <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required placeholder="Set Price" />

          <label>Seller Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="Enter your email" />

          <label>Image (optional)</label>
          <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} />

          <button type="submit">Submit</button>
        </form>

        {success && <p className="success-message">Listing created successfully!</p>}
        {error && <p className="error-message">{error}</p>}
      </div>
    </div>
  );
}
