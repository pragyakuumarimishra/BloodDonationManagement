import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth.js';
import { useNavigate, Link } from 'react-router-dom';

export default function SignupPage() {
  const { signup } = useAuth();
  const [username,setUsername] = useState('');
  const [password,setPassword] = useState('');
  const [role,setRole] = useState('DONOR');
  const [error,setError] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await signup(username, password, role);
      navigate('/donors');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="card" style={{ maxWidth:520, margin:'2rem auto' }}>
      <h2>Signup</h2>
      {error && <div className="alert">{error}</div>}
      <form onSubmit={submit}>
        <div className="row">
          <div>
            <label>Username</label>
            <input value={username} onChange={e=>setUsername(e.target.value)} required />
          </div>
          <div>
            <label>Password</label>
            <input value={password} type="password" onChange={e=>setPassword(e.target.value)} required />
          </div>
          <div>
            <label>Role</label>
            <select value={role} onChange={e=>setRole(e.target.value)}>
              <option value="DONOR">Donor</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>
        </div>
        <div style={{ marginTop:'1rem' }}>
          <button type="submit">Create Account</button>
        </div>
      </form>
      <div style={{ marginTop:'0.75rem' }}>
        Already have an account? <Link to="/login">Login</Link>
      </div>
    </div>
  );
}
import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth.js';
import { useNavigate, Link } from 'react-router-dom';

export default function SignupPage() {
  const { signup } = useAuth();
  const [username,setUsername] = useState('');
  const [password,setPassword] = useState('');
  const [role,setRole] = useState('DONOR');
  const [error,setError] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await signup(username, password, role);
      navigate('/donors');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="card" style={{ maxWidth:520, margin:'2rem auto' }}>
      <h2>Signup</h2>
      {error && <div className="alert">{error}</div>}
      <form onSubmit={submit}>
        <div className="row">
          <div>
            <label>Username</label>
            <input value={username} onChange={e=>setUsername(e.target.value)} required />
          </div>
          <div>
            <label>Password</label>
            <input value={password} type="password" onChange={e=>setPassword(e.target.value)} required />
          </div>
          <div>
            <label>Role</label>
            <select value={role} onChange={e=>setRole(e.target.value)}>
              <option value="DONOR">Donor</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>
        </div>
        <div style={{ marginTop:'1rem' }}>
          <button type="submit">Create Account</button>
        </div>
      </form>
      <div style={{ marginTop:'0.75rem' }}>
        Already have an account? <Link to="/login">Login</Link>
      </div>
    </div>
  );
}