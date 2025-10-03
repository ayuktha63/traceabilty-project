import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MenuIcon, PackageIcon, SearchIcon, BarChartIcon, BellIcon } from 'lucide-react';
import ProductCreator from './ProductCreator';

const Sidebar = ({ onProductCreated }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <aside
      className={`bg-indigo-800 text-white transition-all duration-300 ${isOpen ? 'w-64' : 'w-16'} 
        fixed h-full flex flex-col items-center py-6 shadow-lg z-10`}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <div className="flex items-center mb-8">
        <MenuIcon className="w-8 h-8" />
        {isOpen && <span className="ml-2 text-xl font-bold">Traceability</span>}
      </div>

      <nav className="flex-1 w-full">
        <ul className="space-y-2">
          <li>
            <button
              onClick={() => navigate('/admin')}
              className="flex items-center w-full p-3 hover:bg-indigo-700 rounded"
            >
              <PackageIcon className="w-6 h-6" />
              {isOpen && <span className="ml-3">Admin</span>}
            </button>
          </li>
          <li>
            <button
              onClick={() => navigate('/trace')}
              className="flex items-center w-full p-3 hover:bg-indigo-700 rounded"
            >
              <SearchIcon className="w-6 h-6" />
              {isOpen && <span className="ml-3">Trace</span>}
            </button>
          </li>
           <li>
            <button
              onClick={() => navigate('/alerts')}
              className="flex items-center w-full p-3 hover:bg-indigo-700 rounded"
            >
              <BellIcon className="w-6 h-6" />
              {isOpen && <span className="ml-3">Alerts</span>}
            </button>
          </li>
          <li>
            <button
              onClick={() => navigate('/simulate')}
              className="flex items-center w-full p-3 hover:bg-indigo-700 rounded"
            >
              <BarChartIcon className="w-6 h-6" />
              {isOpen && <span className="ml-3">Simulate</span>}
            </button>
          </li>
        </ul>
      </nav>
      {isOpen && (
        <div className="mt-auto w-full px-4">
          <ProductCreator onProductCreated={onProductCreated} />
        </div>
      )}
    </aside>
  );
};

export default Sidebar;