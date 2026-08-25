import { useEffect, useState } from 'react';
import { fetchLeads, generateReply } from './api';
import LeadForm from './components/LeadForm';
import './App.css';

function App() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [drafts, setDrafts] = useState({});
  const [generating, setGenerating] = useState({});

  const loadLeads = () => {
    setLoading(true);
    fetchLeads()
      .then(data => {
        setLeads(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError('Could not load leads');
        setLoading(false);
      });
  };

  useEffect(() => {
    loadLeads();
  }, []);

  const statusColor = {
    urgent: '#ff4d4f',
    warning: '#faad14',
    ok: '#52c41a'
  };

  const handleGenerate = async (lead) => {
    setGenerating(prev => ({ ...prev, [lead.id]: true }));
    try {
      const draft = await generateReply(lead);
      setDrafts(prev => ({ ...prev, [lead.id]: draft }));
    } catch (err) {
      console.error(err);
      setDrafts(prev => ({ ...prev, [lead.id]: 'Failed to generate reply.' }));
    }
    setGenerating(prev => ({ ...prev, [lead.id]: false }));
  };

  if (loading) return <p>Loading leads...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Lead Manager Dashboard</h1>

      <LeadForm onLeadCreated={loadLeads} />

      {leads.map(lead => (
        <div
          key={lead.id}
          style={{
            border: `2px solid ${statusColor[lead.status]}`,
            borderRadius: '8px',
            padding: '1rem',
            marginBottom: '1rem'
          }}
        >
          <h3>{lead.firstname} {lead.lastname}</h3>
          <p>{lead.email}</p>
          <p>Last contacted: {new Date(lead.lastModified).toLocaleString()}</p>
          <span style={{
            background: statusColor[lead.status],
            color: 'white',
            padding: '2px 10px',
            borderRadius: '12px',
            fontSize: '0.8rem'
          }}>
            {lead.status.toUpperCase()}
          </span>

          {lead.status !== 'ok' && (
            <div style={{ marginTop: '1rem' }}>
              <button
                onClick={() => handleGenerate(lead)}
                disabled={generating[lead.id]}
              >
                {generating[lead.id] ? 'Generating...' : 'Generate AI Reply'}
              </button>

              {drafts[lead.id] && (
                <div style={{
                  marginTop: '0.5rem',
                  background: '#f6f6f6',
                  padding: '1rem',
                  borderRadius: '6px',
                  whiteSpace: 'pre-wrap'
                }}>
                  {drafts[lead.id]}
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default App;