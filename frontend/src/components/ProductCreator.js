import React, { useState } from 'react';
import axios from 'axios';

function ProductCreator({ onProductCreated }) {
  const [name, setName] = useState('');
  const [traceabilityParam, setTraceabilityParam] = useState('');
  const [includeRecycling, setIncludeRecycling] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:3001/products', {
        name,
        traceability_param: traceabilityParam,
        includeRecycling
      });
      onProductCreated(response.data);
      setName('');
      setTraceabilityParam('');
      setIncludeRecycling(false);
    } catch (error) {
      console.error('Error creating product:', error);
    }
  };

  return (
    <div className="mb-6 p-4 border rounded">
      <h3 className="text-xl font-semibold mb-2">Create Product</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Product Name (e.g., Gel Pen)"
          className="w-full p-2 border rounded text-black"
          required
        />
        <input
          type="text"
          value={traceabilityParam}
          onChange={(e) => setTraceabilityParam(e.target.value)}
          placeholder="Traceability Parameter (e.g., Cost)"
          className="w-full p-2 border rounded text-black"
          required
        />
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={includeRecycling}
            onChange={(e) => setIncludeRecycling(e.target.checked)}
            className="h-4 w-4"
          />
          <span>Include Return / Recycling Stage</span>
        </label>
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Create Product
        </button>
      </form>
    </div>
  );
}

export default ProductCreator;