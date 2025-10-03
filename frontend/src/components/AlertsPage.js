import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function AlertsPage() {
  // State for rules
  const [rules, setRules] = useState([]);
  const [ruleName, setRuleName] = useState('');
  const [stageName, setStageName] = useState('Transportation / Distribution');
  const [operator, setOperator] = useState('GREATER_THAN');
  const [threshold, setThreshold] = useState('');
  const [recipient, setRecipient] = useState('');
  const [error, setError] = useState('');

  // State for alerts
  const [alerts, setAlerts] = useState([]);
  const [view, setView] = useState('rules'); // 'rules' or 'alerts'
  const navigate = useNavigate();

  const defaultStages = [
    'Raw Material Sourcing',
    'Manufacturing',
    'Processing / Assembling',
    'Packaging',
    'Transportation / Distribution',
    'Retail / Sales',
    'Customer / End-User',
    'Return / Recycling'
  ];

  const fetchRules = async () => {
    try {
      const response = await axios.get('http://localhost:3001/rules');
      setRules(response.data);
    } catch (err) {
      console.error('Error fetching rules:', err);
      setError('Failed to fetch rules.');
    }
  };

  const fetchAlerts = async () => {
    try {
      const response = await axios.get('http://localhost:3001/alerts');
      setAlerts(response.data);
    } catch (err) {
      console.error('Error fetching alerts:', err);
      setError('Failed to fetch alerts.');
    }
  };

  useEffect(() => {
    if (view === 'rules') {
      fetchRules();
    } else {
      fetchAlerts();
    }
  }, [view]);

  const handleRuleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!ruleName || !stageName || !operator || !threshold || !recipient) {
      setError('All fields are required.');
      return;
    }
    try {
      await axios.post('http://localhost:3001/rules', {
        rule_name: ruleName,
        stage_name: stageName,
        operator,
        threshold: parseFloat(threshold),
        recipient
      });
      setRuleName('');
      setStageName('Transportation / Distribution');
      setOperator('GREATER_THAN');
      setThreshold('');
      setRecipient('');
      fetchRules();
    } catch (err) {
      console.error('Error creating rule:', err);
      setError('Failed to create rule.');
    }
  };

  const handleRuleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this rule?')) {
      try {
        await axios.delete(`http://localhost:3001/rules/${id}`);
        fetchRules();
      } catch (err) {
        console.error('Error deleting rule:', err);
        setError('Failed to delete rule.');
      }
    }
  };

  const handlePassAlert = async (id) => {
    if (window.confirm('Are you sure you want to pass and clear this alert? This action is permanent.')) {
      try {
        await axios.delete(`http://localhost:3001/alerts/${id}`);
        fetchAlerts();
      } catch (err) {
        console.error('Error passing alert:', err);
        setError('Failed to pass the alert.');
      }
    }
  };

  return (
    <div>
      <div className="flex border-b mb-6">
        <button onClick={() => setView('rules')} className={`px-4 py-2 transition-colors ${view === 'rules' ? 'border-b-2 border-indigo-600 font-semibold text-indigo-600' : 'text-gray-500'}`}>
          Rule Management
        </button>
        <button onClick={() => setView('alerts')} className={`px-4 py-2 transition-colors ${view === 'alerts' ? 'border-b-2 border-indigo-600 font-semibold text-indigo-600' : 'text-gray-500'}`}>
          Alert History
        </button>
      </div>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      {view === 'rules' && (
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Create Alert Rule</h2>
            <form onSubmit={handleRuleSubmit} className="p-6 bg-white rounded-lg shadow space-y-4 max-w-2xl">
              <input type="text" value={ruleName} onChange={(e) => setRuleName(e.target.value)} placeholder="Rule Name (e.g., High Cost Alert)" className="w-full p-2 border rounded" required />
              <select value={stageName} onChange={(e) => setStageName(e.target.value)} className="w-full p-2 border rounded">
                {defaultStages.map(stage => <option key={stage} value={stage}>{stage}</option>)}
              </select>
              <div className="flex gap-4">
                <select value={operator} onChange={(e) => setOperator(e.target.value)} className="w-full p-2 border rounded">
                  <option value="GREATER_THAN">Greater Than</option>
                  <option value="LESS_THAN">Less Than</option>
                  <option value="EQUALS">Equals</option>
                </select>
                <input type="number" value={threshold} onChange={(e) => setThreshold(e.target.value)} placeholder="Threshold Value (e.g., 12)" className="w-full p-2 border rounded" step="0.01" required />
              </div>
              <input type="text" value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="Recipient (e.g., Logistics Manager)" className="w-full p-2 border rounded" required />
              <button type="submit" className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Create Rule</button>
            </form>
          </div>
          <div>
            <h2 className="text-2xl font-semibold mb-4">Active Rules</h2>
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <ul className="divide-y divide-gray-200">
                {rules.length > 0 ? rules.map(rule => (
                  <li key={rule.id} className="p-4 flex justify-between items-center">
                    <div>
                      <p className="font-semibold">{rule.rule_name}</p>
                      <p className="text-sm text-gray-600">
                        IF Stage <span className="font-mono">'{rule.stage_name}'</span> value is <span className="font-mono">{rule.operator.replace('_', ' ')} {rule.threshold}</span>,
                        THEN alert <span className="font-mono">'{rule.recipient}'</span>.
                      </p>
                    </div>
                    <button onClick={() => handleRuleDelete(rule.id)} className="text-red-500 hover:text-red-700 font-bold" title="Delete Rule">✕</button>
                  </li>
                )) : <p className="p-4 text-gray-500">No rules created yet.</p>}
              </ul>
            </div>
          </div>
        </div>
      )}

      {view === 'alerts' && (
        <div>
          <h2 className="text-2xl font-semibold mb-4">Triggered Alert History</h2>
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <ul className="divide-y divide-gray-200">
              {alerts.length > 0 ? alerts.map(alert => (
                <li key={alert.id} className={`p-4 flex justify-between items-center ${alert.is_read ? 'bg-gray-50' : 'bg-yellow-50'}`}>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <p className={`font-semibold ${!alert.is_read && 'text-yellow-800'}`}>{alert.rule_name}</p>
                      <span className={`text-xs px-2 py-1 rounded-full ${alert.is_read ? 'bg-gray-200 text-gray-700' : 'bg-yellow-200 text-yellow-800'}`}>
                        {alert.is_read ? 'Read' : 'Unread'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 my-1">{alert.message}</p>
                    <p className="text-xs text-gray-400">{new Date(alert.timestamp).toLocaleString()}</p>
                  </div>
                  <div className="ml-4 flex flex-col items-end gap-2">
                    <button onClick={() => navigate(`/trace?traceId=${alert.product_trace_id}`)} className="text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded hover:bg-indigo-200">View Product</button>
                    <button onClick={() => handlePassAlert(alert.id)} className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded hover:bg-green-200">Pass</button>
                  </div>
                </li>
              )) : <p className="p-4 text-gray-500">No alerts have been triggered yet.</p>}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default AlertsPage;