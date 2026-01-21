import React from 'react';
import { useSelector, useNavigate } from 'react-redux';

/**
 * Checkout Page
 * Final checkout and order confirmation
 */
const CheckoutPage = () => {
  const navigate = useNavigate();
  const cart = useSelector(state => state.cart);
  const user = useSelector(state => state.user);
  const [orderPlaced, setOrderPlaced] = React.useState(false);

  if (!user.isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <button
          onClick={() => navigate('/login')}
          className="bg-amazon-orange text-white px-6 py-2 rounded"
        >
          Sign In
        </button>
      </div>
    );
  }

  if (cart.items.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <button
          onClick={() => navigate('/cart')}
          className="bg-amazon-orange text-white px-6 py-2 rounded"
        >
          Back to Cart
        </button>
      </div>
    );
  }

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-8">
        <div className="bg-white rounded-lg shadow-lg p-12 text-center max-w-md">
          <div className="text-6xl mb-4">✓</div>
          <h1 className="text-3xl font-bold text-green-600 mb-4">Order Confirmed!</h1>
          <p className="text-gray-600 mb-6">
            Thank you for your purchase. Your order has been successfully placed.
          </p>
          <button
            onClick={() => navigate('/')}
            className="bg-amazon-orange text-white px-8 py-3 rounded font-bold hover:bg-orange-600 transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Shipping & Payment */}
          <div className="md:col-span-2 space-y-6">
            {/* Shipping Address */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Shipping Address</h2>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  defaultValue={user.user?.name}
                  className="w-full px-4 py-2 border border-gray-300 rounded"
                />
                <input
                  type="email"
                  placeholder="Email"
                  defaultValue={user.user?.email}
                  className="w-full px-4 py-2 border border-gray-300 rounded"
                />
                <input
                  type="text"
                  placeholder="Address"
                  className="w-full px-4 py-2 border border-gray-300 rounded"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="City"
                    className="px-4 py-2 border border-gray-300 rounded"
                  />
                  <input
                    type="text"
                    placeholder="ZIP Code"
                    className="px-4 py-2 border border-gray-300 rounded"
                  />
                </div>
              </div>
            </div>

            {/* Payment Information */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Payment Method</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <input type="radio" name="payment" id="card" defaultChecked />
                  <label htmlFor="card" className="font-semibold">Credit Card</label>
                </div>
                <input
                  type="text"
                  placeholder="Card Number"
                  className="w-full px-4 py-2 border border-gray-300 rounded"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className="px-4 py-2 border border-gray-300 rounded"
                  />
                  <input
                    type="text"
                    placeholder="CVV"
                    className="px-4 py-2 border border-gray-300 rounded"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-24 h-fit">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>

              <div className="space-y-3 mb-6">
                {cart.items.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-600">{item.name} x {item.quantity}</span>
                    <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-2 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>${cart.totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping:</span>
                  <span className="text-green-600">FREE</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax:</span>
                  <span>${(cart.totalPrice * 0.08).toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t pt-2 font-bold text-lg">
                  <span>Total:</span>
                  <span className="text-amazon-orange">${(cart.totalPrice * 1.08).toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handlePlaceOrder}
                className="w-full bg-amazon-orange hover:bg-orange-600 text-white font-bold py-3 px-4 rounded transition-colors"
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
