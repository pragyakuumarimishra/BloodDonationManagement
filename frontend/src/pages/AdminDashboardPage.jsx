import React, { useEffect, useState } from 'react';
import { api } from '../api.js';
import { useAuth } from '../hooks/useAuth.js';

export default function AdminDashboardPage() {
  const [donors,setDonors] = useState([]);
  const [stats,setStats] = useState(null);
  const [error,setError] = useState('');
  const { auth } = useAuth();

  useEffect(() => {
    (async () => {
      try {
        const list = await api.listDonors({});
        setDonors(list);
        const byBlood = {};
        list.forEach(d => {
          byBlood[d.bloodGroup] = (byBlood[d.bloodGroup] || 0) + 1;
        });
        const available = list.filter(d=>d.availability).length;
        setStats({
          total: list.length,
            available,
          unavailable: list.length - available,
          byBlood
        });
      } catch (err) {
        setError(err.message);
      }
    })();
  }, []);

  if (auth.role !== 'ADMIN') {
    return <div className="alert">Access denied</div>;
  }

  return (
    <div>
      <h2>Admin Dashboard</h2>
      {error && <div className="alert">{error}</div>}
      {!stats ? <div className="card">Loading...</div> : (
        <div className="card">
          <h3>Overview</h3>
          <p>Total Donors: {stats.total}</p>
          <p>Available: {stats.available} | Unavailable: {stats.unavailable}</p>
          <h4>By Blood Group</h4>
          <ul>
            {Object.entries(stats.byBlood).map(([bg,count]) => (
              <li key={bg}>{bg}: {count}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
import React, { useEffect, useState } from 'react';
import { api } from '../api.js';
import { useAuth } from '../hooks/useAuth.js';

export default function AdminDashboardPage() {
  const [donors,setDonors] = useState([]);
  const [stats,setStats] = useState(null);
  const [error,setError] = useState('');
  const { auth } = useAuth();

  useEffect(() => {
    (async () => {
      try {
        const list = await api.listDonors({});
        setDonors(list);
        const byBlood = {};
        list.forEach(d => {
          byBlood[d.bloodGroup] = (byBlood[d.bloodGroup] || 0) + 1;
        });
        const available = list.filter(d=>d.availability).length;
        setStats({
          total: list.length,
            available,
          unavailable: list.length - available,
          byBlood
        });
      } catch (err) {
        setError(err.message);
      }
    })();
  }, []);

  if (auth.role !== 'ADMIN') {
    return <div className="alert">Access denied</div>;
  }

  return (
    <div>
      <h2>Admin Dashboard</h2>
      {error && <div className="alert">{error}</div>}
      {!stats ? <div className="card">Loading...</div> : (
        <div className="card">
          <h3>Overview</h3>
          <p>Total Donors: {stats.total}</p>
          <p>Available: {stats.available} | Unavailable: {stats.unavailable}</p>
          <h4>By Blood Group</h4>
          <ul>
            {Object.entries(stats.byBlood).map(([bg,count]) => (
              <li key={bg}>{bg}: {count}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}