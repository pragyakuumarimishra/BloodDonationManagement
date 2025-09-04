import React from 'react';
import { Link } from 'react-router-dom';

export default function DonorTable({ donors, onDelete, onToggleAvailability, canModify }) {
  return (
    <div className="table-wrapper card">
      <h3 style={{ marginTop:0 }}>Results ({donors.length})</h3>
      <table>
        <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Blood</th>
          <th>City</th>
          <th>Phone</th>
          <th>Available</th>
          <th>Last Donated</th>
          <th>Actions</th>
        </tr>
        </thead>
        <tbody>
        {donors.map(d => (
          <tr key={d.id}>
            <td>{d.id}</td>
            <td><Link to={`/donors/${d.id}`}>{d.name}</Link></td>
            <td>{d.bloodGroup}</td>
            <td>{d.city}</td>
            <td>{d.phone}</td>
            <td>
              <span className={`badge ${d.availability ? 'available':'unavailable'}`}>
                {d.availability ? 'Yes':'No'}
              </span>
            </td>
            <td>{d.lastDonated || '-'}</td>
            <td className="actions">
              {canModify && (
                <>
                  <button type="button"
                          onClick={() => onToggleAvailability(d)}
                          title="Toggle availability">
                    {d.availability ? 'Mark Unavail' : 'Mark Avail'}
                  </button>
                  <button type="button"
                          className="secondary"
                          onClick={() => onDelete(d)}>
                    Delete
                  </button>
                </>
              )}
            </td>
          </tr>
        ))}
        {donors.length === 0 && (
          <tr><td colSpan="8">No donors found.</td></tr>
        )}
        </tbody>
      </table>
    </div>
  );
}
import React from 'react';
import { Link } from 'react-router-dom';

export default function DonorTable({ donors, onDelete, onToggleAvailability, canModify }) {
  return (
    <div className="table-wrapper card">
      <h3 style={{ marginTop:0 }}>Results ({donors.length})</h3>
      <table>
        <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Blood</th>
          <th>City</th>
          <th>Phone</th>
          <th>Available</th>
          <th>Last Donated</th>
          <th>Actions</th>
        </tr>
        </thead>
        <tbody>
        {donors.map(d => (
          <tr key={d.id}>
            <td>{d.id}</td>
            <td><Link to={`/donors/${d.id}`}>{d.name}</Link></td>
            <td>{d.bloodGroup}</td>
            <td>{d.city}</td>
            <td>{d.phone}</td>
            <td>
              <span className={`badge ${d.availability ? 'available':'unavailable'}`}>
                {d.availability ? 'Yes':'No'}
              </span>
            </td>
            <td>{d.lastDonated || '-'}</td>
            <td className="actions">
              {canModify && (
                <>
                  <button type="button"
                          onClick={() => onToggleAvailability(d)}
                          title="Toggle availability">
                    {d.availability ? 'Mark Unavail' : 'Mark Avail'}
                  </button>
                  <button type="button"
                          className="secondary"
                          onClick={() => onDelete(d)}>
                    Delete
                  </button>
                </>
              )}
            </td>
          </tr>
        ))}
        {donors.length === 0 && (
          <tr><td colSpan="8">No donors found.</td></tr>
        )}
        </tbody>
      </table>
    </div>
  );
}