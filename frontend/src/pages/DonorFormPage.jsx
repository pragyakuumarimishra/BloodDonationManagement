import React, { useState } from 'react';
import { api } from '../api.js';
import { useNavigate } from 'react-router-dom';


export default function DonorFormPage() {
  const [form,setForm] = useState({
    name:'', bloodGroup:'', city:'', phone:'', lastDonated:''
  });
  const [error,setError] = useState('');
  const [success,setSuccess] = useState('');
  const navigate = useNavigate();

  const update = (k,v) => setForm(f => ({ ...f, [k]:v }));

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    try {
      const payload = { ...form };
      if (!payload.lastDonated) delete payload.lastDonated;
      await api.createDonor(payload);
      setSuccess('Donor created');
      setTimeout(()=>navigate('/donors'),800);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="card">
      <h2>Create Donor</h2>
      {error && <div className="alert">{error}</div>}
      {success && <div className="alert success">{success}</div>}
      <form onSubmit={submit}>
        <div className="row">
          <div>
            <label>Name</label>
            <input value={form.name} onChange={e=>update('name',e.target.value)} required />
          </div>
          <div>
            <label>Blood Group</label>
            <select value={form.bloodGroup} required onChange={e=>update('bloodGroup',e.target.value)}>
              <option value="">Select</option>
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
            <label>Last Donated (optional)</label>
            <input type="date" value={form.lastDonated} onChange={e=>update('lastDonated',e.target.value)} />
          </div>
        </div>
        <div style={{ marginTop:'1rem' }}>
          <button type="submit">Save</button>
        </div>
      </form>
    </div>
  );
}
import React, { useState } from 'react';
import { api } from '../api.js';
import { useNavigate } from 'react-router-dom';

const bloodGroups = ['A+','A-','B+','B-','AB+','AB-','O+','O-'];

export default function DonorFormPage() {
  const [form,setForm] = useState({
    name:'', bloodGroup:'', city:'', phone:'', lastDonated:''
  });
  const [error,setError] = useState('');
  const [success,setSuccess] = useState('');
  const navigate = useNavigate();

  const update = (k,v) => setForm(f => ({ ...f, [k]:v }));

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    try {
      const payload = { ...form };
      if (!payload.lastDonated) delete payload.lastDonated;
      await api.createDonor(payload);
      setSuccess('Donor created');
      setTimeout(()=>navigate('/donors'),800);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="card">
      <h2>Create Donor</h2>
      {error && <div className="alert">{error}</div>}
      {success && <div className="alert success">{success}</div>}
      <form onSubmit={submit}>
        <div className="row">
          <div>
            <label>Name</label>
            <input value={form.name} onChange={e=>update('name',e.target.value)} required />
          </div>
          <div>
            <label>Blood Group</label>
            <select value={form.bloodGroup} required onChange={e=>update('bloodGroup',e.target.value)}>
              <option value="">Select</option>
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
            <label>Last Donated (optional)</label>
            <input type="date" value={form.lastDonated} onChange={e=>update('lastDonated',e.target.value)} />
          </div>
        </div>
        <div style={{ marginTop:'1rem' }}>
          <button type="submit">Save</button>
        </div>
      </form>
    </div>
  );
}