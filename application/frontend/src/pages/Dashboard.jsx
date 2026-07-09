import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Loader from '../components/Loader';
import authService from '../services/authService';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await authService.getProfile();
        setProfile(data.user);
      } catch (err) {
        setError('Could not load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const formatCurrency = (value) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value || 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-1">
          Welcome, {profile?.name || user?.name || 'there'} 👋
        </h1>
        <p className="text-gray-500 mb-8">Here's a quick overview of your account.</p>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm rounded-lg px-4 py-3 mb-6 border border-red-100">
            {error}
          </div>
        )}

        {loading ? (
          <Loader />
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <p className="text-sm text-gray-500 mb-1">Account Holder</p>
                <p className="text-xl font-semibold text-gray-800 truncate">{profile?.name}</p>
                <p className="text-xs text-gray-400 mt-1">{profile?.email}</p>
              </div>

              <div className="bg-gradient-to-br from-brand-500 to-brand-700 rounded-2xl shadow-sm p-6 text-white">
                <p className="text-sm text-brand-50 mb-1">Current Balance</p>
                <p className="text-3xl font-bold">{formatCurrency(profile?.balance)}</p>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <p className="text-sm text-gray-500 mb-1">Total Transactions</p>
                <p className="text-3xl font-bold text-gray-800">{profile?.totalTransactions ?? 0}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/transfer"
                className="flex-1 bg-brand-500 hover:bg-brand-600 transition-colors text-white text-center font-medium py-3 rounded-xl shadow-sm"
              >
                Transfer Money
              </Link>
              <Link
                to="/transactions"
                className="flex-1 bg-white hover:bg-gray-50 transition-colors text-gray-800 text-center font-medium py-3 rounded-xl border border-gray-200 shadow-sm"
              >
                View Transaction History
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
