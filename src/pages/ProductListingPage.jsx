import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductsAsync } from '../redux/productSlice';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';

/**
 * Product Listing Page
 * Displays all products with filtering and sorting options
 */
const ProductListingPage = () => {
  const dispatch = useDispatch();
  const { allProducts, loading, filters } = useSelector(state => state.products);
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    // Fetch products on component mount and when filters change
    dispatch(fetchProductsAsync(filters));
  }, [dispatch, filters]);

  useEffect(() => {
    setFilteredProducts(allProducts);
  }, [allProducts]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            {filters.category ? `${filters.category} Products` : 'All Products'}
          </h1>
          <p className="text-gray-600 mt-2">
            Showing {filteredProducts.length} results
          </p>
        </div>

        {/* Main Content */}
        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <div className="w-64 flex-shrink-0">
            <FilterSidebar />
          </div>

          {/* Products Grid */}
          <div className="flex-grow">
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amazon-orange"></div>
                </div>
                <p className="mt-4 text-gray-600">Loading products...</p>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg">
                <p className="text-lg text-gray-600">No products found matching your criteria.</p>
                <p className="text-sm text-gray-500 mt-2">Try adjusting your filters.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductListingPage;
