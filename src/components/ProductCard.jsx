import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { addToWishlist, removeFromWishlist } from '../redux/userSlice';

/**
 * ProductCard Component
 * Displays a single product with details and action buttons
 */
const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const [quantity, setQuantity] = useState(1);
  const wishlist = useSelector(state => state.user.wishlist);
  const isInWishlist = wishlist.some(item => item.id === product.id);

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity }));
    setQuantity(1);
  };

  const handleWishlistToggle = () => {
    if (isInWishlist) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(addToWishlist(product));
    }
  };

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
      {/* Product Image */}
      <div className="relative h-48 bg-gray-100 overflow-hidden group">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {discount > 0 && (
          <div className="absolute top-2 right-2 bg-amazon-orange text-white px-2 py-1 rounded text-sm font-bold">
            -{discount}%
          </div>
        )}
        <button
          onClick={handleWishlistToggle}
          className="absolute top-2 left-2 bg-white rounded-full p-2 hover:bg-gray-100 transition-colors"
        >
          {isInWishlist ? (
            <span className="text-red-500">❤️</span>
          ) : (
            <span className="text-gray-400">🤍</span>
          )}
        </button>
      </div>

      {/* Product Details */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 truncate">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center mb-2">
          <span className="text-yellow-400 mr-1">★</span>
          <span className="text-sm font-semibold text-gray-700">
            {product.rating}
          </span>
          <span className="text-xs text-gray-500 ml-1">
            ({product.reviews} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="mb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-amazon-orange">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>

        {/* Stock Status */}
        <div className="mb-3">
          <span className={`text-sm font-semibold ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
            {product.inStock ? '✓ In Stock' : 'Out of Stock'}
          </span>
        </div>

        {/* Quantity and Add to Cart */}
        {product.inStock && (
          <div className="flex gap-2">
            <input
              type="number"
              min="1"
              max="10"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-16 px-2 py-2 border border-gray-300 rounded text-center"
            />
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-amazon-orange hover:bg-orange-600 text-white font-bold py-2 px-4 rounded transition-colors"
            >
              Add to Cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
