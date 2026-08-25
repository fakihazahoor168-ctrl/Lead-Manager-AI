import { useState } from 'react';
import { createLead } from '../api';

function LeadForm({ onLeadCreated }) {
  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage('');
    try {
      await createLead({ firstname, lastname, email });
      setMessage('Lead added successfully!');
      setFirstname('');
      setLastname('');
      setEmail('');
      onLeadCreated();
    } catch (err) {
      console.error(err);
      setMessage('Failed to add lead.');
    }
    setSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} style={{
      marginBottom: '2rem',
      padding: '1rem',
      border: '1px solid #ccc',
      borderRadius: '8px'
    }}>
      <h3>Add New Lead</h3>
      <input
        placeholder="First name"
        value={firstname}
        onChange={e => setFirstname(e.target.value)}
        required
        style={{ marginRight: '0.5rem' }}
      />
      <input
        placeholder="Last name"
        value={lastname}
        onChange={e => setLastname(e.target.value)}
        style={{ marginRight: '0.5rem' }}
      />
      <input
        placeholder="Email"
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
        style={{ marginRight: '0.5rem' }}
      />
      <button type="submit" disabled={submitting}>
        {submitting ? 'Adding...' : 'Add Lead'}
      </button>
      {message && <p>{message}</p>}
    </form>
  );
}

export default LeadForm;