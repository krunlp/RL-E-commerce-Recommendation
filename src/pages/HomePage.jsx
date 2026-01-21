import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductsAsync } from '../redux/productSlice';
import ProductCard from '../components/ProductCard';

/**
 * Home Page
 * Main landing page with featured products
 */
const HomePage = () => {
  const dispatch = useDispatch();
  const { allProducts } = useSelector(state => state.products);

  useEffect(() => {
    // Fetch products on mount
    dispatch(fetchProductsAsync({}));
  }, [dispatch]);

  // Get featured products (first 6)
  const featuredProducts = allProducts.slice(0, 6);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-amazon-blue to-amazon-dark text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Welcome to AmazonRL
          </h1>
          <p className="text-xl mb-6 max-w-2xl">
            Your trusted online shopping destination with AI-powered recommendations powered by Reinforcement Learning
          </p>
          <Link
            to="/products"
            className="inline-block bg-amazon-orange hover:bg-orange-600 text-white font-bold py-3 px-8 rounded text-lg transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      </div>

      {/* Featured Products Section */}
      <div className="py-12 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Featured Products
          </h2>

          {featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-amazon-orange"></div>
              <p className="mt-4 text-gray-600">Loading featured products...</p>
            </div>
          )}

          <div className="text-center">
            <Link
              to="/products"
              className="inline-block text-amazon-blue hover:text-amazon-orange font-bold text-lg"
            >
              View All Products →
            </Link>
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Shop by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              to="/products?category=Electronics"
              className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-12 rounded-lg hover:shadow-lg transition-shadow"
            >
              <h3 className="text-2xl font-bold mb-2">Electronics</h3>
              <p className="mb-4">Headphones, Smartwatches, Speakers</p>
              <span className="text-sm font-semibold">Browse →</span>
            </Link>
            <Link
              to="/products?category=Accessories"
              className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-12 rounded-lg hover:shadow-lg transition-shadow"
            >
              <h3 className="text-2xl font-bold mb-2">Accessories</h3>
              <p className="mb-4">Cables, Cases, Screen Protectors</p>
              <span className="text-sm font-semibold">Browse →</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="bg-amazon-dark text-white py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl mb-3">🚚</div>
            <h3 className="text-xl font-bold mb-2">Free Shipping</h3>
            <p className="text-gray-400">On orders over $50</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-3">✓</div>
            <h3 className="text-xl font-bold mb-2">100% Authentic</h3>
            <p className="text-gray-400">All products guaranteed authentic</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-3">🤖</div>
            <h3 className="text-xl font-bold mb-2">Smart Recommendations</h3>
            <p className="text-gray-400">AI-powered personalized suggestions</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
