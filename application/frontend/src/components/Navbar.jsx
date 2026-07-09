import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center text-white font-bold">
              M
            </div>
            <span className="text-lg font-semibold text-gray-800">Cyberwing Banking</span>
          </Link>

          {user && (
            <div className="flex items-center gap-4 sm:gap-6">
              <Link
                to="/dashboard"
                className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors hidden sm:block"
              >
                Dashboard
              </Link>
              <Link
                to="/transfer"
                className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors hidden sm:block"
              >
                Transfer
              </Link>
              <Link
                to="/transactions"
                className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors hidden sm:block"
              >
                History
              </Link>
              <span className="text-sm text-gray-500 hidden md:block">Hi, {user.name?.split(' ')[0]}</span>
              <button
                onClick={handleLogout}
                className="text-sm font-medium bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Logout
              </button>
            </div>
          )}
        </div>

        {user && (
          <div className="flex sm:hidden justify-around border-t border-gray-100 py-2">
            <Link to="/dashboard" className="text-xs font-medium text-gray-600">Dashboard</Link>
            <Link to="/transfer" className="text-xs font-medium text-gray-600">Transfer</Link>
            <Link to="/transactions" className="text-xs font-medium text-gray-600">History</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
