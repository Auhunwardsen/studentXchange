import { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './LoginSignup.css';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    try {
      await axios.post('http://localhost:3001/auth/signup', { email, password });
      setSuccess(true);
      setEmail('');
      setPassword('');
    } catch {
      setError('Signup failed. Try a different email.');
    }
  };

  return (
    <div className="page-container">
      <div className="form-box">
        <h2>Signup</h2>
        <form onSubmit={handleSignup} className="form-fields">
          <label>Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" disabled={!email || !password}>Signup</button>
        </form>

        {success && <p className="success-message">Signup successful!</p>}
        {error && <p className="error-message">{error}</p>}

        <p className="form-footer">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}
