import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import StageSlider from './StageSlider';
import ProductCreator from './ProductCreator';
import { MenuIcon, PackageIcon, SearchIcon, BarChartIcon } from 'lucide-react';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:3001/products');
      setProducts(res.data);
    } catch (err) {
      console.error('Failed to fetch products', err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleNewProduct = (product) => {
    setSelected(product);
    fetchProducts();
  };

  return (
    <div className="flex min-h-screen">
      <aside
        className={`bg-indigo-800 text-white transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-16'
          } hover:w-64 fixed h-full flex flex-col items-center py-6 shadow-lg z-10`}
        onMouseEnter={() => setIsSidebarOpen(true)}
        onMouseLeave={() => setIsSidebarOpen(false)}
      >
        <div className="flex items-center mb-8">
          <MenuIcon className="w-8 h-8" />
          {isSidebarOpen && <span className="ml-2 text-xl font-bold">Traceability</span>}
        </div>
        <nav className="flex-1 w-full">
          <ul className="space-y-2">
            <li>
              <button
                onClick={() => navigate('/')}
                className="flex items-center w-full p-3 hover:bg-indigo-700 rounded"
              >
                <PackageIcon className="w-6 h-6" />
                {isSidebarOpen && <span className="ml-3">Products</span>}
              </button>
            </li>
            <li>
              <button
                onClick={() => navigate('/trace')}
                className="flex items-center w-full p-3 hover:bg-indigo-700 rounded"
              >
                <SearchIcon className="w-6 h-6" />
                {isSidebarOpen && <span className="ml-3">Trace</span>}
              </button>
            </li>
            <li>
              <button
                onClick={() => navigate('/simulate')}
                className="flex items-center w-full p-3 hover:bg-indigo-700 rounded"
              >
                <BarChartIcon className="w-6 h-6" />
                {isSidebarOpen && <span className="ml-3">Simulate</span>}
              </button>
            </li>
          </ul>
        </nav>
        <div className="mt-auto w-full px-4">
          {isSidebarOpen && <ProductCreator onProductCreated={handleNewProduct} />}
        </div>
      </aside>
      <main className={`flex-1 p-8 transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-16'}`}>
        <h2 className="text-3xl font-bold text-indigo-700 mb-6">Admin Dashboard</h2>
        <div className="bg-white p-6 rounded-lg shadow">
          {selected ? (
            <StageSlider product={selected} onStageAdded={fetchProducts} />
          ) : (
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Select a Product</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map((product) => (
                  <li
                    key={product.id}
                    className="p-4 bg-gray-50 rounded-lg shadow-sm hover:shadow-md cursor-pointer transition"
                    onClick={() => setSelected(product)}
                  >
                    <span className="font-medium">{product.name}</span>
                    <br />
                    <span className="text-sm text-gray-500">Trace ID: {product.trace_id}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;