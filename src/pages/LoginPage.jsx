import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login } from '../redux/userSlice';

/**
 * Login Page
 * User authentication page
 */
const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Basic validation
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email');
      return;
    }

    // Mock authentication
    dispatch(login({
      email,
      name: email.split('@')[0],
    }));

    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amazon-dark to-gray-900 flex items-center justify-center py-8">
      <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-center mb-8 text-amazon-dark">
          Sign In
        </h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-amazon-orange"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-amazon-orange"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-amazon-orange hover:bg-orange-600 text-white font-bold py-3 px-4 rounded transition-colors text-lg"
          >
            Sign In
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            New to AmazonRL?{' '}
            <button
              onClick={() => navigate('/signup')}
              className="text-amazon-blue hover:text-amazon-orange font-bold"
            >
              Create an account
            </button>
          </p>
        </div>

        <div className="mt-6 pt-6 border-t">
          <p className="text-xs text-gray-600 text-center">
            Demo Account: Use any email and password
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
