import React, { useEffect, useState } from 'react';
import { api } from '../api.js';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';


export default function DonorDetailPage() {
  const { id } = useParams();
  const [donor,setDonor] = useState(null);
  const [edit,setEdit] = useState(false);
  const [form,setForm] = useState({});
  const [error,setError] = useState('');
  const [saved,setSaved] = useState('');
  const { auth } = useAuth();
  const navigate = useNavigate();

  const canAdmin = auth.role === 'ADMIN';

  useEffect(() => {
    (async () => {
      try {
        const d = await api.getDonor(id);
        setDonor(d);
        setForm({ ...d });
      } catch (err) {
        setError(err.message);
      }
    })();
  }, [id]);

  const update = (k,v) => setForm(f => ({ ...f, [k]:v }));

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setSaved('');
    try {
      const payload = { ...form };
      await api.updateDonor(donor.id, payload);
      setSaved('Updated');
      setEdit(false);
      setDonor(payload);
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteDonor = async () => {
    if (!window.confirm('Delete donor?')) return;
    try {
      await api.deleteDonor(donor.id);
      navigate('/donors');
    } catch (err) {
      alert(err.message);
    }
  };

  if (error) return <div className="alert">{error}</div>;
  if (!donor) return <div className="card">Loading...</div>;

  return (
    <div className="card">
      <h2>Donor #{donor.id}</h2>
      {saved && <div className="alert success">{saved}</div>}
      {!edit && (
        <>
          <p><strong>Name:</strong> {donor.name}</p>
          <p><strong>Blood Group:</strong> {donor.bloodGroup}</p>
          <p><strong>City:</strong> {donor.city}</p>
          <p><strong>Phone:</strong> {donor.phone}</p>
          <p><strong>Availability:</strong> {donor.availability ? 'Available':'Unavailable'}</p>
          <p><strong>Last Donated:</strong> {donor.lastDonated || '-'}</p>
          {canAdmin && (
            <div className="actions">
              <button onClick={()=>setEdit(true)}>Edit</button>
              <button className="secondary" onClick={deleteDonor}>Delete</button>
            </div>
          )}
        </>
      )}
      {edit && (
        <form onSubmit={submit}>
          <div className="row">
            <div>
              <label>Name</label>
              <input value={form.name} onChange={e=>update('name',e.target.value)} required />
            </div>
            <div>
              <label>Blood Group</label>
              <select value={form.bloodGroup} onChange={e=>update('bloodGroup',e.target.value)} required>
                {bloodGroups.map(bg => <option key={bg}>{bg}</option>)}
              </select>
            </div>
            <div>
              <label>City</label>
              <input value={form.city} onChange={e=>update('city',e.target.value)} required />
            </div>
            <div>
              <label>Phone</label>
              <input value={form.phone} onChange={e=>update('phone',e.target.value)} required />
            </div>
            <div>
              <label>Availability</label>
              <select value={form.availability} onChange={e=>update('availability', e.target.value === 'true')}>
                <option value="true">Available</option>
                <option value="false">Unavailable</option>
              </select>
            </div>
            <div>
              <label>Last Donated</label>
              <input type="date"
                     value={form.lastDonated || ''}
                     onChange={e=>update('lastDonated',e.target.value)} />
            </div>
          </div>
          <div style={{ marginTop:'1rem' }}>
            <button type="submit">Save</button>
            <button type="button" className="secondary" onClick={()=>setEdit(false)}>Cancel</button>
          </div>
        </form>
      )}
    </div>
  );
}
import React, { useEffect, useState } from 'react';
import { api } from '../api.js';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

const bloodGroups = ['A+','A-','B+','B-','AB+','AB-','O+','O-'];

export default function DonorDetailPage() {
  const { id } = useParams();
  const [donor,setDonor] = useState(null);
  const [edit,setEdit] = useState(false);
  const [form,setForm] = useState({});
  const [error,setError] = useState('');
  const [saved,setSaved] = useState('');
  const { auth } = useAuth();
  const navigate = useNavigate();

  const canAdmin = auth.role === 'ADMIN';

  useEffect(() => {
    (async () => {
      try {
        const d = await api.getDonor(id);
        setDonor(d);
        setForm({ ...d });
      } catch (err) {
        setError(err.message);
      }
    })();
  }, [id]);

  const update = (k,v) => setForm(f => ({ ...f, [k]:v }));

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setSaved('');
    try {
      const payload = { ...form };
      await api.updateDonor(donor.id, payload);
      setSaved('Updated');
      setEdit(false);
      setDonor(payload);
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteDonor = async () => {
    if (!window.confirm('Delete donor?')) return;
    try {
      await api.deleteDonor(donor.id);
      navigate('/donors');
    } catch (err) {
      alert(err.message);
    }
  };

  if (error) return <div className="alert">{error}</div>;
  if (!donor) return <div className="card">Loading...</div>;

  return (
    <div className="card">
      <h2>Donor #{donor.id}</h2>
      {saved && <div className="alert success">{saved}</div>}
      {!edit && (
        <>
          <p><strong>Name:</strong> {donor.name}</p>
          <p><strong>Blood Group:</strong> {donor.bloodGroup}</p>
          <p><strong>City:</strong> {donor.city}</p>
          <p><strong>Phone:</strong> {donor.phone}</p>
          <p><strong>Availability:</strong> {donor.availability ? 'Available':'Unavailable'}</p>
          <p><strong>Last Donated:</strong> {donor.lastDonated || '-'}</p>
          {canAdmin && (
            <div className="actions">
              <button onClick={()=>setEdit(true)}>Edit</button>
              <button className="secondary" onClick={deleteDonor}>Delete</button>
            </div>
          )}
        </>
      )}
      {edit && (
        <form onSubmit={submit}>
          <div className="row">
            <div>
              <label>Name</label>
              <input value={form.name} onChange={e=>update('name',e.target.value)} required />
            </div>
            <div>
              <label>Blood Group</label>
              <select value={form.bloodGroup} onChange={e=>update('bloodGroup',e.target.value)} required>
                {bloodGroups.map(bg => <option key={bg}>{bg}</option>)}
              </select>
            </div>
            <div>
              <label>City</label>
              <input value={form.city} onChange={e=>update('city',e.target.value)} required />
            </div>
            <div>
              <label>Phone</label>
              <input value={form.phone} onChange={e=>update('phone',e.target.value)} required />
            </div>
            <div>
              <label>Availability</label>
              <select value={form.availability} onChange={e=>update('availability', e.target.value === 'true')}>
                <option value="true">Available</option>
                <option value="false">Unavailable</option>
              </select>
            </div>
            <div>
              <label>Last Donated</label>
              <input type="date"
                     value={form.lastDonated || ''}
                     onChange={e=>update('lastDonated',e.target.value)} />
            </div>
          </div>
          <div style={{ marginTop:'1rem' }}>
            <button type="submit">Save</button>
            <button type="button" className="secondary" onClick={()=>setEdit(false)}>Cancel</button>
          </div>
        </form>
      )}
    </div>
  );
}