import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateQuantity, removeFromCart, clearCart, addToCart } from '../redux/cartSlice';
import { useNavigate } from 'react-router-dom';
import { addOrder } from '../redux/userSlice';

/**
 * Shopping Cart Page
 * Displays shopping cart items and checkout functionality
 */
const ShoppingCartPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cart = useSelector(state => state.cart);
  const isAuthenticated = useSelector(state => state.user.isAuthenticated);
  const [couponCode, setCouponCode] = React.useState('');

  const handleQuantityChange = (productId, quantity) => {
    if (quantity > 0 && quantity <= 10) {
      dispatch(updateQuantity({ id: productId, quantity }));
    }
  };

  const handleRemoveItem = (productId) => {
    dispatch(removeFromCart(productId));
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { returnTo: '/checkout' } });
    } else {
      // Create order and proceed to checkout
      dispatch(addOrder({
        items: cart.items,
        totalPrice: cart.totalPrice,
        status: 'pending',
      }));
      navigate('/checkout');
    }
  };

  const applyCoupon = () => {
    // Dummy coupon validation
    if (couponCode.toUpperCase() === 'SAVE10') {
      alert('Coupon applied! 10% off');
    } else {
      alert('Invalid coupon code');
    }
  };

  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>
          <div className="bg-white rounded-lg p-12 text-center">
            <p className="text-xl text-gray-600 mb-6">Your cart is empty</p>
            <button
              onClick={() => navigate('/products')}
              className="bg-amazon-orange text-white px-8 py-3 rounded font-bold hover:bg-orange-600 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              {cart.items.map((item, index) => (
                <div key={item.id} className={`p-6 flex gap-6 ${index > 0 ? 'border-t' : ''}`}>
                  {/* Product Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded cursor-pointer hover:opacity-80"
                    onClick={() => navigate(`/product/${item.id}`)}
                  />

                  {/* Product Details */}
                  <div className="flex-grow">
                    <h3 className="font-bold text-lg text-gray-900 cursor-pointer hover:text-amazon-orange"
                      onClick={() => navigate(`/product/${item.id}`)}
                    >
                      {item.name}
                    </h3>
                    <p className="text-2xl font-bold text-amazon-orange mt-2">
                      ${item.price.toFixed(2)}
                    </p>

                    {/* Quantity Selector */}
                    <div className="mt-4 flex items-center gap-3">
                      <label className="text-sm font-semibold">Quantity:</label>
                      <select
                        value={item.quantity}
                        onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value))}
                        className="px-3 py-1 border border-gray-300 rounded"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                          <option key={num} value={num}>{num}</option>
                        ))}
                      </select>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      className="mt-4 text-red-600 hover:text-red-800 font-semibold text-sm"
                    >
                      Remove from Cart
                    </button>
                  </div>

                  {/* Subtotal */}
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Subtotal</p>
                    <p className="text-2xl font-bold text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Continue Shopping */}
            <button
              onClick={() => navigate('/products')}
              className="mt-6 text-amazon-blue hover:text-amazon-orange font-bold"
            >
              ← Continue Shopping
            </button>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-24 h-fit">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h3>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal ({cart.totalItems} items):</span>
                  <span className="font-semibold">${cart.totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping:</span>
                  <span className="font-semibold text-green-600">FREE</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax:</span>
                  <span className="font-semibold">${(cart.totalPrice * 0.08).toFixed(2)}</span>
                </div>
              </div>

              {/* Coupon Code */}
              <div className="mb-6 pb-6 border-b">
                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                  Coupon Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Enter code"
                    className="flex-grow px-3 py-2 border border-gray-300 rounded text-sm"
                  />
                  <button
                    onClick={applyCoupon}
                    className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded font-semibold text-sm transition-colors"
                  >
                    Apply
                  </button>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center mb-6 pb-6 border-b">
                <span className="text-lg font-bold">Total:</span>
                <span className="text-2xl font-bold text-amazon-orange">
                  ${(cart.totalPrice * 1.08).toFixed(2)}
                </span>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleCheckout}
                className="w-full bg-amazon-orange hover:bg-orange-600 text-white font-bold py-3 px-4 rounded transition-colors mb-3"
              >
                Proceed to Checkout
              </button>

              <button
                onClick={() => dispatch(clearCart())}
                className="w-full bg-red-200 hover:bg-red-300 text-red-800 font-bold py-2 px-4 rounded transition-colors text-sm"
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCartPage;
