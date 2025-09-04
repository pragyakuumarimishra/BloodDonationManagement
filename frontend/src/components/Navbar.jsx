import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

export default function Navbar() {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav>
      <Link to="/donors"><strong>Blood Donation</strong></Link>
      {auth?.token && (
        <>
          <Link to="/donors">Donors</Link>
          <Link to="/donors/new">Add Donor</Link>
          {auth.role === 'ADMIN' && <Link to="/admin">Admin</Link>}
          <span style={{ marginLeft: 'auto', fontSize:'0.9rem' }}>
            {auth.username} ({auth.role})
          </span>
          <button className="secondary" onClick={handleLogout}>Logout</button>
        </>
      )}
      {!auth?.token && (
        <span style={{ marginLeft: 'auto' }}>
          <Link to="/login">Login</Link> | <Link to="/signup">Signup</Link>
        </span>
      )}
    </nav>
  );
}
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

export default function Navbar() {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav>
      <Link to="/donors"><strong>Blood Donation</strong></Link>
      {auth?.token && (
        <>
          <Link to="/donors">Donors</Link>
          <Link to="/donors/new">Add Donor</Link>
          {auth.role === 'ADMIN' && <Link to="/admin">Admin</Link>}
          <span style={{ marginLeft: 'auto', fontSize:'0.9rem' }}>
            {auth.username} ({auth.role})
          </span>
          <button className="secondary" onClick={handleLogout}>Logout</button>
        </>
      )}
      {!auth?.token && (
        <span style={{ marginLeft: 'auto' }}>
          <Link to="/login">Login</Link> | <Link to="/signup">Signup</Link>
        </span>
      )}
    </nav>
  );
}