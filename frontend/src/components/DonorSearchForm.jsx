import React, { useState } from 'react';


export default function DonorSearchForm({ onSearch, initial = {} }) {
  const [bloodGroup, setBloodGroup] = useState(initial.bloodGroup || '');
  const [city, setCity] = useState(initial.city || '');
  const [availability, setAvailability] = useState(initial.availability ?? '');

  const submit = (e) => {
    e.preventDefault();
    onSearch({ bloodGroup, city, availability });
  };

  const reset = () => {
    setBloodGroup('');
    setCity('');
    setAvailability('');
    onSearch({});
  };

  return (
    <form onSubmit={submit} className="card">
      <h3>Search Donors</h3>
      <div className="filter-bar">
        <select value={bloodGroup} onChange={e => setBloodGroup(e.target.value)}>
          <option value="">Blood Group</option>
          {bloodGroups.map(bg => <option key={bg}>{bg}</option>)}
        </select>
        <input
          placeholder="City"
          value={city}
          onChange={e => setCity(e.target.value)}
        />
        <select value={availability} onChange={e => setAvailability(e.target.value)}>
          <option value="">Availability</option>
          <option value="true">Available</option>
            <option value="false">Unavailable</option>
        </select>
        <button type="submit">Filter</button>
        <button type="button" className="secondary" onClick={reset}>Clear</button>
      </div>
    </form>
  );
}
import React, { useState } from 'react';

const bloodGroups = ['A+','A-','B+','B-','AB+','AB-','O+','O-'];

export default function DonorSearchForm({ onSearch, initial = {} }) {
  const [bloodGroup, setBloodGroup] = useState(initial.bloodGroup || '');
  const [city, setCity] = useState(initial.city || '');
  const [availability, setAvailability] = useState(initial.availability ?? '');

  const submit = (e) => {
    e.preventDefault();
    onSearch({ bloodGroup, city, availability });
  };

  const reset = () => {
    setBloodGroup('');
    setCity('');
    setAvailability('');
    onSearch({});
  };

  return (
    <form onSubmit={submit} className="card">
      <h3>Search Donors</h3>
      <div className="filter-bar">
        <select value={bloodGroup} onChange={e => setBloodGroup(e.target.value)}>
          <option value="">Blood Group</option>
          {bloodGroups.map(bg => <option key={bg}>{bg}</option>)}
        </select>
        <input
          placeholder="City"
          value={city}
          onChange={e => setCity(e.target.value)}
        />
        <select value={availability} onChange={e => setAvailability(e.target.value)}>
          <option value="">Availability</option>
          <option value="true">Available</option>
            <option value="false">Unavailable</option>
        </select>
        <button type="submit">Filter</button>
        <button type="button" className="secondary" onClick={reset}>Clear</button>
      </div>
    </form>
  );
}