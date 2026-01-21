import React from 'react';
import { useSelector, useNavigate } from 'react-router-dom';

/**
 * User Account Page
 * Displays user account information
 */
const AccountPage = () => {
  const navigate = useNavigate();
  const user = useSelector(state => state.user);

  if (!user.isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">Please log in to view your account</p>
          <button
            onClick={() => navigate('/login')}
            className="bg-amazon-orange text-white px-6 py-2 rounded font-bold"
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Account</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Account Info */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Account Info</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Name</p>
                  <p className="font-semibold text-gray-900">{user.user?.name || 'User'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-semibold text-gray-900">{user.user?.email}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Order History */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Order History</h3>
              {user.orders.length === 0 ? (
                <p className="text-gray-600">No orders yet</p>
              ) : (
                <div className="space-y-4">
                  {user.orders.map((order, index) => (
                    <div key={index} className="border-b pb-4">
                      <p className="font-semibold">{order.orderId}</p>
                      <p className="text-sm text-gray-600">
                        Placed: {new Date(order.orderDate).toLocaleDateString()}
                      </p>
                      <p className="text-lg font-bold text-amazon-orange">
                        ${order.totalPrice.toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
