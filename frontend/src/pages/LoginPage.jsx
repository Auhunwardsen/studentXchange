import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './LoginSignup.css';

export default function LoginPage({ setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    try {
      const res = await axios.post('http://localhost:3001/auth/login', {
        email,
        password,
      });

      localStorage.setItem('user', JSON.stringify(res.data));
      setUser(res.data);

      navigate(res.data.isAdmin ? '/admin' : '/listings');
    } catch (err) {
      setError('Login failed. Check your credentials.');
    }
  };

  return (
    <div className="page-container">
      <div className="form-box">
        <h2>Login</h2>
        <form onSubmit={handleLogin} className="form-fields">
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

          <button type="submit" disabled={!email || !password}>
            Login
          </button>
        </form>

        {error && <p className="error-message">{error}</p>}

        <p className="form-footer">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
