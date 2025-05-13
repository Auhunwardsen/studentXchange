import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ListingDetailPage from './pages/ListingDetailPage';
import ConfirmationPage from './pages/ConfirmationPage';
import AdminPage from './pages/AdminPage';
import AllListingsPage from './pages/AllListingsPage';
import CreateListingPage from './pages/CreateListingPage';
import './App.css';

function Navigation({ user, setUser }) {
  const navigate = useNavigate();

  useEffect(() => {
    const syncUser = () => {
      const stored = localStorage.getItem('user');
      setUser(stored ? JSON.parse(stored) : null);
    };

    syncUser();
    window.addEventListener('storage', syncUser);
    return () => window.removeEventListener('storage', syncUser);
  }, [setUser]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/listings" className="nav-link">Home</Link>

        {user && (
          <>
            <Link to="/create" className="nav-link">Create Listing</Link>
            {user.isAdmin ? (
              <Link to="/admin" className="nav-link">Admin</Link>
            ) : null}
          </>
        )}
      </div>

      <div className="nav-center">
        {user?.email && (
          <span className="nav-user">
            Logged in as: <strong>{user.email}</strong>
          </span>
        )}
      </div>

      <div className="nav-right">
        {!user ? (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/signup" className="nav-link">Signup</Link>
          </>
        ) : (
          <button onClick={handleLogout} className="nav-button">Logout</button>
        )}
      </div>
    </nav>
  );
}

function App() {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });

  return (
    <Router>
      <Navigation user={user} setUser={setUser} />
      <Routes>
        <Route path="/login" element={<LoginPage setUser={setUser} />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/listing/:id" element={<ListingDetailPage />} />
        <Route path="/confirm" element={<ConfirmationPage />} />
        <Route path="/admin" element={user?.isAdmin ? <AdminPage /> : <Navigate to="/login" />} />
        <Route path="/listings" element={<AllListingsPage />} />
        <Route path="/create" element={user ? <CreateListingPage user={user} /> : <Navigate to="/login" />} />
        <Route path="/" element={<AllListingsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
