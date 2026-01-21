import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromWishlist, addToCart } from '../redux/cartSlice';
import { useNavigate } from 'react-router-dom';

/**
 * Wishlist Page
 * Displays user's wishlist items
 */
const WishlistPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const wishlist = useSelector(state => state.user.wishlist);

  const handleAddToCart = (product) => {
    dispatch(addToCart({ ...product, quantity: 1 }));
  };

  const handleRemove = (productId) => {
    dispatch(removeFromWishlist(productId));
  };

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Wishlist</h1>
          <div className="bg-white rounded-lg p-12 text-center">
            <p className="text-xl text-gray-600 mb-6">Your wishlist is empty</p>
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
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Wishlist</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlist.map(product => (
            <div key={product.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover cursor-pointer hover:opacity-80"
                onClick={() => navigate(`/product/${product.id}`)}
              />
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-900 truncate">{product.name}</h3>
                <div className="flex items-center mb-3 mt-2">
                  <span className="text-yellow-400">★</span>
                  <span className="text-sm text-gray-700 ml-1">{product.rating}</span>
                </div>
                <p className="text-2xl font-bold text-amazon-orange mb-4">
                  ${product.price.toFixed(2)}
                </p>
                <div className="space-y-2">
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="w-full bg-amazon-orange hover:bg-orange-600 text-white font-bold py-2 px-4 rounded transition-colors"
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={() => handleRemove(product.id)}
                    className="w-full bg-red-100 hover:bg-red-200 text-red-600 font-bold py-2 px-4 rounded transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;
