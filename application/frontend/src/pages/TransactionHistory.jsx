import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Loader from '../components/Loader';
import authService from '../services/authService';
import { useAuth } from '../context/AuthContext';

const TransactionHistory = () => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const data = await authService.getTransactions();
        setTransactions(data.transactions);
      } catch (err) {
        setError('Could not load transaction history');
      } finally {
        setLoading(false);
      }
    };
    fetchTransactions();
  }, []);

  const formatCurrency = (value) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value || 0);

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleString('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-1">Transaction History</h1>
        <p className="text-gray-500 mb-6">All your incoming and outgoing transfers.</p>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm rounded-lg px-4 py-3 mb-6 border border-red-100">
            {error}
          </div>
        )}

        {loading ? (
          <Loader />
        ) : transactions.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-10 text-center text-gray-500">
            No transactions yet. Start by transferring money!
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="hidden sm:grid grid-cols-4 gap-4 px-6 py-3 bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wide">
              <span>Type</span>
              <span>Party</span>
              <span>Amount</span>
              <span>Date</span>
            </div>
            <ul className="divide-y divide-gray-100">
              {transactions.map((tx) => {
                const isSent = tx.sender_email === user?.email || tx.sender_id === user?.id;
                return (
                  <li
                    key={tx.id}
                    className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 px-6 py-4 items-center"
                  >
                    <span
                      className={`inline-flex w-fit items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        isSent ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-700'
                      }`}
                    >
                      {isSent ? 'Sent' : 'Received'}
                    </span>
                    <span className="text-sm text-gray-700 truncate">
                      {isSent ? tx.receiver_name : tx.sender_name}
                    </span>
                    <span
                      className={`text-sm font-semibold ${
                        isSent ? 'text-red-600' : 'text-green-700'
                      }`}
                    >
                      {isSent ? '-' : '+'}
                      {formatCurrency(tx.amount)}
                    </span>
                    <span className="text-sm text-gray-500 col-span-2 sm:col-span-1">
                      {formatDate(tx.transaction_date)}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionHistory;
