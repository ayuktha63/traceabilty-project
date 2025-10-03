<<<<<<< HEAD
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AdminDashboard from './components/AdminDashboard';
import TracePage from './components/TracePage';
import SimulationPage from './components/SimulationPage';
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<AdminDashboard />} />
          <Route path="/trace" element={<TracePage />} />
          <Route path="/simulate" element={<SimulationPage />} />
        </Routes>
=======
import React, { useEffect, useState, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import axios from 'axios';
import Sidebar from './components/Sidebar';
import StageSlider from './components/StageSlider';
import TracePage from './components/TracePage';
import SimulatePage from './components/SimulatePage';
import AlertsPage from './components/AlertsPage';
import AlertsBell from './components/AlertsBell';

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const adminRef = useRef(null);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:3001/products');
      setProducts(res.data);
    } catch (err) {
      console.error("Failed to fetch products", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleProductSelect = (product) => {
    setSelectedProduct(product);
    adminRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNewProduct = (product) => {
    setSelectedProduct(product);
    fetchProducts();
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(`http://localhost:3001/products/${id}`);
        if (selectedProduct?.id === id) setSelectedProduct(null);
        fetchProducts();
      } catch (err) {
        console.error('Failed to delete product', err);
        alert('Failed to delete product.');
      }
    }
  };

  return (
    <Router>
      <div className="flex h-screen">
        <Sidebar onProductCreated={handleNewProduct} />
        <main className="flex-1 p-6 overflow-y-auto ml-16 relative">
          <AlertsBell className="absolute top-6 right-800 z-20" />
          <h1 className="text-3xl font-bold mb-6">Product Traceability System</h1>
          <Routes>
            <Route
              path="/admin"
              element={
                <div ref={adminRef}>
                  <h2 className="text-2xl font-semibold mb-4">Admin Panel</h2>
                  {selectedProduct ? (
                    <StageSlider product={selectedProduct} />
                  ) : (
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Select a Product</h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {products.map((product) => (
                          <li
                            key={product.id}
                            className="p-4 bg-gray-50 rounded-lg shadow-sm hover:shadow-md cursor-pointer transition flex justify-between"
                            onClick={() => handleProductSelect(product)}
                          >
                            <div>
                              <span className="font-medium">{product.name}</span>
                              <br />
                              <span className="text-sm text-gray-500">Trace ID: {product.trace_id}</span>
                            </div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteProduct(product.id);
                              }}
                              className="text-red-500 hover:text-red-700"
                              title="Delete"
                            >
                              ✕
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              }
            />
            <Route path="/trace" element={<TracePage />} />
            <Route path="/alerts" element={<AlertsPage />} />
            <Route path="/simulate" element={<SimulatePage />} />
            <Route path="/" element={<div>Please select a page from the sidebar.</div>} />
          </Routes>
        </main>
>>>>>>> restore-detached
      </div>
    </Router>
  );
}

export default App;