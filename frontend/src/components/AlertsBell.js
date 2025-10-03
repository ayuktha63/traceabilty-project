import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { BellIcon } from 'lucide-react';

function AlertsBell({ className }) {
  const [alerts, setAlerts] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const fetchAlerts = async () => {
    try {
      const res = await axios.get('http://localhost:3001/alerts?read=false');
      setAlerts(res.data);
    } catch (err) {
      console.error("Failed to fetch alerts", err);
    }
  };

  useEffect(() => {
    fetchAlerts();
    const interval = setInterval(fetchAlerts, 10000); // Poll every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const handleAlertClick = async (alert) => {
    try {
      await axios.put(`http://localhost:3001/alerts/${alert.id}/read`);
      navigate(`/trace?traceId=${alert.product_trace_id}`);
      setIsOpen(false);
      fetchAlerts(); // Refresh alerts list immediately after one is read
    } catch (err) {
      console.error("Failed to mark alert as read or navigate", err);
    }
  };

  return (
    <div className={`relative ${className || ''}`}>
      <button
  onClick={() => setIsOpen(!isOpen)}
  className="fixed top-6 right-6 z-50"
>
  <BellIcon className="w-6 h-6 text-yellow-300 hover:text-yellow-400" />
  {alerts.length > 0 && (
    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
      {alerts.length}
    </span>
  )}
</button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 max-h-96 overflow-y-auto bg-white rounded-md shadow-lg z-20 text-black p-2">
          <h4 className="text-sm font-bold p-2 border-b">Notifications</h4>
          {alerts.length > 0 ? (
            <ul>
              {alerts.map(alert => (
                <li key={alert.id} className="border-b last:border-b-0">
                  <button
                    onClick={() => handleAlertClick(alert)}
                    className="w-full text-left p-2 hover:bg-gray-100 rounded"
                  >
                    <p className="text-sm font-semibold">{alert.rule_name}</p>
                    <p className="text-xs text-gray-600">{alert.message}</p>
                    <p className="text-xs text-gray-400 text-right">{new Date(alert.timestamp).toLocaleString()}</p>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-center text-sm text-gray-500 p-4">No new notifications.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default AlertsBell;