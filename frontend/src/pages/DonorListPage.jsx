import React, { useEffect, useState, useCallback } from 'react';
import { api } from '../api.js';
import DonorSearchForm from '../components/DonorSearchForm.jsx';
import DonorTable from '../components/DonorTable.jsx';
import { useAuth } from '../hooks/useAuth.js';

export default function DonorListPage() {
  const [donors,setDonors] = useState([]);
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState('');
  const { auth } = useAuth();

  const load = useCallback(async (filters={}) => {
    setLoading(true);
    setError('');
    try {
      const data = await api.listDonors(filters);
      setDonors(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  },[]);

  useEffect(() => { load(); }, [load]);

  const onDelete = async (d) => {
    if (!window.confirm(`Delete donor ${d.name}?`)) return;
    try {
      await api.deleteDonor(d.id);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const onToggleAvailability = async (d) => {
    try {
      await api.setAvailability(d.id, !d.availability);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
      <DonorSearchForm onSearch={load} />
      {error && <div className="alert">{error}</div>}
      {loading ? <div className="card">Loading...</div> : (
        <DonorTable
          donors={donors}
          canModify={auth.role === 'ADMIN'}
          onDelete={onDelete}
          onToggleAvailability={onToggleAvailability}
        />
      )}
    </>
  );
}
import React, { useEffect, useState, useCallback } from 'react';
import { api } from '../api.js';
import DonorSearchForm from '../components/DonorSearchForm.jsx';
import DonorTable from '../components/DonorTable.jsx';
import { useAuth } from '../hooks/useAuth.js';

export default function DonorListPage() {
  const [donors,setDonors] = useState([]);
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState('');
  const { auth } = useAuth();

  const load = useCallback(async (filters={}) => {
    setLoading(true);
    setError('');
    try {
      const data = await api.listDonors(filters);
      setDonors(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  },[]);

  useEffect(() => { load(); }, [load]);

  const onDelete = async (d) => {
    if (!window.confirm(`Delete donor ${d.name}?`)) return;
    try {
      await api.deleteDonor(d.id);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const onToggleAvailability = async (d) => {
    try {
      await api.setAvailability(d.id, !d.availability);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
      <DonorSearchForm onSearch={load} />
      {error && <div className="alert">{error}</div>}
      {loading ? <div className="card">Loading...</div> : (
        <DonorTable
          donors={donors}
          canModify={auth.role === 'ADMIN'}
          onDelete={onDelete}
          onToggleAvailability={onToggleAvailability}
        />
      )}
    </>
  );
}