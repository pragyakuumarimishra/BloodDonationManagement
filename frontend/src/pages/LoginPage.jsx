import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth.js';
import { useNavigate, Link } from 'react-router-dom';

export default function LoginPage() {
  const { login } = useAuth();
  const [username,setUsername] = useState('');
  const [password,setPassword] = useState('');
  const [error,setError] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(username, password);
      navigate('/donors');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="card" style={{ maxWidth:480, margin:'2rem auto' }}>
      <h2>Login</h2>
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
        </div>
        <div style={{ marginTop:'1rem' }}>
          <button type="submit">Login</button>
        </div>
      </form>
      <div style={{ marginTop:'0.75rem' }}>
        No account? <Link to="/signup">Signup</Link>
      </div>
    </div>
  );
}
import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth.js';
import { useNavigate, Link } from 'react-router-dom';

export default function LoginPage() {
  const { login } = useAuth();
  const [username,setUsername] = useState('');
  const [password,setPassword] = useState('');
  const [error,setError] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(username, password);
      navigate('/donors');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="card" style={{ maxWidth:480, margin:'2rem auto' }}>
      <h2>Login</h2>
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
        </div>
        <div style={{ marginTop:'1rem' }}>
          <button type="submit">Login</button>
        </div>
      </form>
      <div style={{ marginTop:'0.75rem' }}>
        No account? <Link to="/signup">Signup</Link>
      </div>
    </div>
  );
}