import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFilters, fetchProductsAsync } from '../redux/productSlice';

/**
 * FilterSidebar Component
 * Displays product filters and sorting options
 */
const FilterSidebar = ({ onApplyFilters }) => {
  const dispatch = useDispatch();
  const currentFilters = useSelector(state => state.products.filters);
  const [localFilters, setLocalFilters] = useState(currentFilters);

  const handleFilterChange = (filterName, value) => {
    setLocalFilters({
      ...localFilters,
      [filterName]: value,
    });
  };

  const handleApplyFilters = () => {
    dispatch(setFilters(localFilters));
    dispatch(fetchProductsAsync(localFilters));
    onApplyFilters?.();
  };

  const handleResetFilters = () => {
    const resetFilters = {
      category: null,
      minPrice: null,
      maxPrice: null,
      minRating: null,
      sortBy: 'popular',
    };
    setLocalFilters(resetFilters);
    dispatch(setFilters(resetFilters));
    dispatch(fetchProductsAsync(resetFilters));
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 h-fit sticky top-24">
      <h3 className="text-xl font-bold mb-6">Filters & Sorting</h3>

      {/* Sorting */}
      <div className="mb-6">
        <h4 className="font-semibold mb-3">Sort By</h4>
        <select
          value={localFilters.sortBy}
          onChange={(e) => handleFilterChange('sortBy', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-amazon-orange"
        >
          <option value="popular">Most Popular</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </div>

      {/* Price Range */}
      <div className="mb-6 pb-6 border-b">
        <h4 className="font-semibold mb-3">Price Range</h4>
        <div className="space-y-2">
          <input
            type="number"
            placeholder="Min Price"
            value={localFilters.minPrice || ''}
            onChange={(e) => handleFilterChange('minPrice', e.target.value ? parseFloat(e.target.value) : null)}
            className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
          />
          <input
            type="number"
            placeholder="Max Price"
            value={localFilters.maxPrice || ''}
            onChange={(e) => handleFilterChange('maxPrice', e.target.value ? parseFloat(e.target.value) : null)}
            className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
          />
        </div>
      </div>

      {/* Rating */}
      <div className="mb-6 pb-6 border-b">
        <h4 className="font-semibold mb-3">Customer Reviews</h4>
        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map(rating => (
            <label key={rating} className="flex items-center cursor-pointer hover:bg-gray-100 p-2 rounded">
              <input
                type="radio"
                name="rating"
                value={rating}
                checked={localFilters.minRating === rating}
                onChange={() => handleFilterChange('minRating', rating)}
                className="mr-2"
              />
              <span className="text-yellow-400">{'★'.repeat(rating)}</span>
              <span className="text-gray-600 text-sm ml-1">& Up</span>
            </label>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2">
        <button
          onClick={handleApplyFilters}
          className="flex-1 bg-amazon-orange hover:bg-orange-600 text-white font-bold py-2 px-4 rounded transition-colors"
        >
          Apply
        </button>
        <button
          onClick={handleResetFilters}
          className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded transition-colors"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default FilterSidebar;
