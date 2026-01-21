import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProductByIdAsync, fetchRecommendationsAsync } from '../redux/productSlice';
import { addToCart } from '../redux/cartSlice';
import { addToWishlist, removeFromWishlist } from '../redux/userSlice';
import ProductCard from '../components/ProductCard';

/**
 * Product Detail Page
 * Displays detailed information about a single product
 */
const ProductDetailPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { productId } = useParams();
  const { currentProduct, recommendations, loading } = useSelector(state => state.products);
  const wishlist = useSelector(state => state.user.wishlist);
  const [quantity, setQuantity] = React.useState(1);
  const [addedToCart, setAddedToCart] = React.useState(false);

  const isInWishlist = currentProduct && wishlist.some(item => item.id === currentProduct.id);

  useEffect(() => {
    if (productId) {
      dispatch(fetchProductByIdAsync(parseInt(productId)));
    }
  }, [productId, dispatch]);

  useEffect(() => {
    if (currentProduct) {
      dispatch(fetchRecommendationsAsync(currentProduct.id));
    }
  }, [currentProduct, dispatch]);

  const handleAddToCart = () => {
    if (currentProduct) {
      dispatch(addToCart({ ...currentProduct, quantity }));
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    }
  };

  const handleWishlistToggle = () => {
    if (isInWishlist) {
      dispatch(removeFromWishlist(currentProduct.id));
    } else {
      dispatch(addToWishlist(currentProduct));
    }
  };

  if (loading && !currentProduct) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amazon-orange"></div>
      </div>
    );
  }

  if (!currentProduct) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600">Product not found</p>
          <button
            onClick={() => navigate('/products')}
            className="mt-4 bg-amazon-orange text-white px-6 py-2 rounded"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  const discount = Math.round(((currentProduct.originalPrice - currentProduct.price) / currentProduct.originalPrice) * 100);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Breadcrumb */}
        <button
          onClick={() => navigate(-1)}
          className="text-amazon-blue hover:text-amazon-orange mb-6 font-semibold"
        >
          ← Back
        </button>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white rounded-lg p-8 mb-8">
          {/* Product Image */}
          <div className="flex flex-col items-center">
            <div className="relative w-full mb-4">
              <img
                src={currentProduct.image}
                alt={currentProduct.name}
                className="w-full h-96 object-cover rounded-lg"
              />
              {discount > 0 && (
                <div className="absolute top-4 right-4 bg-amazon-orange text-white px-3 py-1 rounded-lg font-bold">
                  -{discount}%
                </div>
              )}
            </div>
          </div>

          {/* Product Details */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {currentProduct.name}
            </h1>

            {/* Rating and Reviews */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center">
                <span className="text-yellow-400 text-2xl">★</span>
                <span className="text-xl font-bold text-gray-700 ml-1">
                  {currentProduct.rating}
                </span>
              </div>
              <a href="#reviews" className="text-amazon-blue hover:text-amazon-orange underline">
                {currentProduct.reviews} customer reviews
              </a>
            </div>

            {/* Price Section */}
            <div className="mb-6 pb-6 border-b-2">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-4xl font-bold text-amazon-orange">
                  ${currentProduct.price.toFixed(2)}
                </span>
                {currentProduct.originalPrice && (
                  <span className="text-2xl text-gray-500 line-through">
                    ${currentProduct.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
              <p className="text-sm text-green-600 font-semibold">
                You save ${(currentProduct.originalPrice - currentProduct.price).toFixed(2)}
              </p>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="font-bold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-700">{currentProduct.description}</p>
            </div>

            {/* Stock Status */}
            <div className="mb-6">
              <span className={`text-lg font-bold ${currentProduct.inStock ? 'text-green-600' : 'text-red-600'}`}>
                {currentProduct.inStock ? '✓ In Stock' : 'Out of Stock'}
              </span>
            </div>

            {/* Add to Cart and Wishlist */}
            {currentProduct.inStock && (
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <label className="font-semibold">Quantity:</label>
                    <select
                      value={quantity}
                      onChange={(e) => setQuantity(parseInt(e.target.value))}
                      className="px-3 py-2 border border-gray-300 rounded"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                        <option key={num} value={num}>{num}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-amazon-orange hover:bg-orange-600 text-white font-bold py-3 px-6 rounded text-lg transition-colors"
                  >
                    🛒 Add to Cart
                  </button>
                  <button
                    onClick={handleWishlistToggle}
                    className="px-6 py-3 border-2 border-gray-300 rounded font-bold hover:border-amazon-orange transition-colors"
                  >
                    {isInWishlist ? '❤️ Remove from Wishlist' : '🤍 Add to Wishlist'}
                  </button>
                </div>

                {addedToCart && (
                  <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
                    ✓ Added to cart successfully!
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Recommended Products */}
        {recommendations.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Recommended Products
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommendations.slice(0, 4).map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
