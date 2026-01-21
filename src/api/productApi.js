// Mock data API for products
export const mockProducts = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 79.99,
    originalPrice: 129.99,
    rating: 4.5,
    reviews: 1200,
    category: "Electronics",
    image: "https://via.placeholder.com/300x300?text=Wireless+Headphones",
    description: "High-quality wireless headphones with noise cancellation",
    inStock: true,
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 199.99,
    originalPrice: 299.99,
    rating: 4.7,
    reviews: 890,
    category: "Electronics",
    image: "https://via.placeholder.com/300x300?text=Smart+Watch",
    description: "Advanced fitness tracking and notifications",
    inStock: true,
  },
  {
    id: 3,
    name: "USB-C Cable",
    price: 12.99,
    originalPrice: 19.99,
    rating: 4.3,
    reviews: 3400,
    category: "Accessories",
    image: "https://via.placeholder.com/300x300?text=USB-C+Cable",
    description: "Durable 6ft USB-C charging cable",
    inStock: true,
  },
  {
    id: 4,
    name: "Phone Case",
    price: 24.99,
    originalPrice: 34.99,
    rating: 4.6,
    reviews: 2100,
    category: "Accessories",
    image: "https://via.placeholder.com/300x300?text=Phone+Case",
    description: "Protective phone case with premium finish",
    inStock: true,
  },
  {
    id: 5,
    name: "Portable Speaker",
    price: 59.99,
    originalPrice: 89.99,
    rating: 4.4,
    reviews: 1500,
    category: "Electronics",
    image: "https://via.placeholder.com/300x300?text=Portable+Speaker",
    description: "Waterproof Bluetooth speaker",
    inStock: true,
  },
  {
    id: 6,
    name: "Screen Protector",
    price: 9.99,
    originalPrice: 14.99,
    rating: 4.2,
    reviews: 2800,
    category: "Accessories",
    image: "https://via.placeholder.com/300x300?text=Screen+Protector",
    description: "Tempered glass screen protector",
    inStock: true,
  },
];

/**
 * Fetch products with optional filters
 * @param {Object} filters - Filter options (category, minPrice, maxPrice, sortBy)
 * @returns {Promise<Array>} Filtered products
 */
export const fetchProducts = async (filters = {}) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...mockProducts];

      if (filters.category) {
        filtered = filtered.filter(p => p.category === filters.category);
      }

      if (filters.minPrice) {
        filtered = filtered.filter(p => p.price >= filters.minPrice);
      }

      if (filters.maxPrice) {
        filtered = filtered.filter(p => p.price <= filters.maxPrice);
      }

      if (filters.minRating) {
        filtered = filtered.filter(p => p.rating >= filters.minRating);
      }

      if (filters.sortBy === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
      } else if (filters.sortBy === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
      } else if (filters.sortBy === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
      } else if (filters.sortBy === 'popular') {
        filtered.sort((a, b) => b.reviews - a.reviews);
      }

      resolve(filtered);
    }, 300); // Simulate network delay
  });
};

/**
 * Fetch product details by ID
 * @param {number} productId - Product ID
 * @returns {Promise<Object>} Product details
 */
export const fetchProductById = async (productId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const product = mockProducts.find(p => p.id === productId);
      if (product) {
        resolve(product);
      } else {
        reject(new Error('Product not found'));
      }
    }, 200);
  });
};

/**
 * Get recommended products based on current product
 * @param {number} productId - Current product ID
 * @returns {Promise<Array>} Recommended products
 */
export const fetchRecommendations = async (productId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const product = mockProducts.find(p => p.id === productId);
      if (product) {
        const recommendations = mockProducts.filter(
          p => p.category === product.category && p.id !== productId
        );
        resolve(recommendations);
      } else {
        resolve([]);
      }
    }, 300);
  });
};
