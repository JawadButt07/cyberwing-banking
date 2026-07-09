import React from 'react';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: '⚡',
    title: 'Instant transfers',
    desc: 'Send money to any Cyberwing Banking user in seconds, any time of day.',
  },
  {
    icon: '🔒',
    title: 'Secure by design',
    desc: 'Passwords hashed with bcrypt, sessions protected with JWT auth.',
  },
  {
    icon: '📊',
    title: 'Clear history',
    desc: 'Track every transaction you have sent and received in one place.',
  },
];

const Landing = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top nav */}
      <nav className="border-b border-gray-100 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center text-white font-bold">
              M
            </div>
            <span className="text-lg font-semibold text-gray-800">Cyberwing Banking</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors px-3 py-2"
            >
              Log in
            </Link>
            <Link
              to="/register"
              className="text-sm font-medium bg-brand-500 text-white px-4 py-2 rounded-lg hover:bg-brand-600 transition-colors"
            >
              Get started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28 text-center">
        <span className="inline-block bg-brand-50 text-brand-600 text-xs font-medium px-3 py-1 rounded-full mb-5">
          A simpler way to bank
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight max-w-2xl mx-auto">
          Banking made simple, secure, and fast
        </h1>
        <p className="text-gray-500 text-lg mt-5 max-w-xl mx-auto">
          Open an account in seconds, send money instantly, and keep track of
          every transaction — all from one clean dashboard.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
          <Link
            to="/register"
            className="w-full sm:w-auto bg-brand-500 hover:bg-brand-600 transition-colors text-white font-medium px-6 py-3 rounded-xl shadow-sm"
          >
            Create free account
          </Link>
          <Link
            to="/login"
            className="w-full sm:w-auto bg-white hover:bg-gray-50 transition-colors text-gray-800 font-medium px-6 py-3 rounded-xl border border-gray-200"
          >
            I already have an account
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center sm:text-left"
            >
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-gray-800 mb-1">{f.title}</h3>
              <p className="text-sm text-gray-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-6">
        <p className="text-center text-xs text-gray-400">
          Cyberwing Banking — a demo full-stack banking app. Not a real financial institution.
        </p>
      </footer>
    </div>
  );
};

export default Landing;
