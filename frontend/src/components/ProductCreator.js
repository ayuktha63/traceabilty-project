import React, { useState } from 'react';
import axios from 'axios';

function ProductCreator({ onProductCreated }) {
  const [name, setName] = useState('');
<<<<<<< HEAD

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      alert('Product name is required.');
      return;
    }
    try {
      const response = await axios.post('http://localhost:3001/products', { name });
      onProductCreated(response.data);
      setName('');
    } catch (error) {
      console.error('Error creating product:', error);
      alert('Failed to create product. Check the backend server.');
=======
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
>>>>>>> restore-detached
    }
  };

  return (
<<<<<<< HEAD
    <div className="p-4">
      <h3 className="text-lg font-semibold text-white mb-3">Create Product</h3>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="relative">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Product Name (e.g., Gel Pen)"
            className="w-full p-2 bg-indigo-700 text-white border border-indigo-600 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
            title="Enter the product name (e.g., Gel Pen, Smartphone)"
          />
          <span className="absolute -top-6 left-2 text-sm text-indigo-200">Product Name</span>
        </div>
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white p-2 rounded hover:bg-indigo-500 transition"
        >
=======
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
>>>>>>> restore-detached
          Create Product
        </button>
      </form>
    </div>
  );
}

export default ProductCreator;