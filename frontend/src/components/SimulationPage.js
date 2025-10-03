import React, { useState, useEffect } from 'react';
import axios from 'axios';

function SimulationPage() {
  const [products, setProducts] = useState([]);
  const [selectedTraceId, setSelectedTraceId] = useState('');
  const [fieldName, setFieldName] = useState('');
  const [additionalValue, setAdditionalValue] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://localhost:3001/products');
        setProducts(res.data);
      } catch (err) {
        console.error('Failed to fetch products', err);
        setError('Failed to load products.');
      }
    };
    fetchProducts();
  }, []);

  const handleSimulate = async (e) => {
    e.preventDefault();
    if (!selectedTraceId || !fieldName.trim() || !additionalValue) {
      setError('Please select a product, enter a field name, and additional value.');
      return;
    }
    setError('');
    setSuccess('');
    try {
      await axios.post(`http://localhost:3001/simulate/${selectedTraceId}`, {
        field_name: fieldName,
        additional_value: parseFloat(additionalValue) || 0,
      });
      setSuccess('Simulation saved! Check the Trace Page for results.');
      setFieldName('');
      setAdditionalValue('');
    } catch (error) {
      console.error('Error saving simulation:', error);
      setError('Failed to save simulation. Please try again.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <h3 className="text-2xl font-bold text-indigo-700 mb-6 text-center">Simulate Changes</h3>

      {error && <p className="text-red-500 text-center mb-4">{error}</p>}
      {success && <p className="text-green-500 text-center mb-4">{success}</p>}

      <form onSubmit={handleSimulate} className="space-y-4">
        <div className="relative">
          <select
            value={selectedTraceId}
            onChange={(e) => setSelectedTraceId(e.target.value)}
            className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">Select a Product</option>
            {products.map((product) => (
              <option key={product.id} value={product.trace_id}>
                {product.name} ({product.trace_id})
              </option>
            ))}
          </select>
          <span className="absolute -top-6 left-2 text-sm text-gray-600">Product</span>
        </div>
        <div className="relative">
          <input
            type="text"
            value={fieldName}
            onChange={(e) => setFieldName(e.target.value)}
            placeholder="Field Name (e.g., Cost)"
            className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
            title="Enter the field to simulate (e.g., Cost, Time)"
          />
          <span className="absolute -top-6 left-2 text-sm text-gray-600">Field Name</span>
        </div>
        <div className="relative">
          <input
            type="number"
            value={additionalValue}
            onChange={(e) => setAdditionalValue(e.target.value)}
            placeholder="Additional Value (e.g., 1.00)"
            className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
            title="Enter the additional value to simulate (e.g., 1.00)"
          />
          <span className="absolute -top-6 left-2 text-sm text-gray-600">Additional Value</span>
        </div>
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700 transition"
        >
          Save Simulation
        </button>
      </form>
    </div>
  );
}

export default SimulationPage;