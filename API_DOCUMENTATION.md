# API Documentation

## Mock API Functions

The application includes a mock API layer that simulates backend functionality. These functions are located in `src/api/productApi.js`.

### Product Data Structure

```javascript
{
  id: 1,
  name: "Product Name",
  price: 99.99,
  originalPrice: 129.99,
  rating: 4.5,
  reviews: 1200,
  category: "Electronics",
  image: "https://image-url.jpg",
  description: "Product description",
  inStock: true
}
```

## Available Endpoints

### 1. Fetch Products with Filters

**Function**: `fetchProducts(filters)`

**Parameters**:
```javascript
{
  category: "Electronics" | null,        // Filter by category
  minPrice: 0,                           // Minimum price
  maxPrice: 500,                         // Maximum price
  minRating: 4,                          // Minimum rating (1-5)
  sortBy: "popular"                      // Sort option
}
```

**Sort Options**:
- `"popular"` - Most reviewed products
- `"price-low"` - Lowest price first
- `"price-high"` - Highest price first
- `"rating"` - Highest rating first

**Returns**: Promise<Array> - Array of filtered products

**Example Usage**:
```javascript
import { fetchProducts } from '../api/productApi';

const products = await fetchProducts({
  category: 'Electronics',
  minPrice: 20,
  maxPrice: 200,
  sortBy: 'rating'
});
```

### 2. Fetch Single Product by ID

**Function**: `fetchProductById(productId)`

**Parameters**:
- `productId` (number) - ID of the product to fetch

**Returns**: Promise<Object> - Product object

**Example Usage**:
```javascript
import { fetchProductById } from '../api/productApi';

const product = await fetchProductById(1);
console.log(product.name); // "Wireless Headphones"
```

### 3. Get Recommended Products

**Function**: `fetchRecommendations(productId)`

**Parameters**:
- `productId` (number) - ID of the current product

**Returns**: Promise<Array> - Array of recommended products

**Example Usage**:
```javascript
import { fetchRecommendations } from '../api/productApi';

const recommendations = await fetchRecommendations(1);
// Returns other products in the same category
```

## Mock Data Categories

The mock API includes products in these categories:

- **Electronics**: Headphones, Smart Watches, Speakers
- **Accessories**: Cables, Cases, Screen Protectors

## Redux Integration

The Redux store integrates with the API through async thunks:

### Product State Management

```javascript
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductsAsync, setFilters } from '../redux/productSlice';

function MyComponent() {
  const dispatch = useDispatch();
  const { allProducts, loading, filters } = useSelector(state => state.products);
  
  // Update filters
  dispatch(setFilters({
    category: 'Electronics',
    minPrice: 50,
  }));
  
  // Fetch products with current filters
  dispatch(fetchProductsAsync(filters));
  
  if (loading) return <div>Loading...</div>;
  
  return (
    <div>
      {allProducts.map(product => (
        <div key={product.id}>{product.name}</div>
      ))}
    </div>
  );
}
```

## Implementing Real API Integration

### Step 1: Update productApi.js

Replace mock functions with real API calls using Axios:

```javascript
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const fetchProducts = async (filters = {}) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/products`, {
      params: filters,
      timeout: 10000,
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};

export const fetchProductById = async (productId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/products/${productId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching product:', error);
    throw error;
  }
};
```

### Step 2: Add Error Handling in Redux

Update productSlice.js to handle API errors:

```javascript
.addCase(fetchProductsAsync.rejected, (state, action) => {
  state.loading = false;
  state.error = action.error.message || 'Failed to fetch products';
})
```

### Step 3: Update Environment Variables

Create `.env` file:

```env
VITE_API_BASE_URL=https://api.example.com
VITE_API_TIMEOUT=15000
```

## Backend API Requirements

For the backend services, expect the following API structure:

### Products Endpoint

```
GET /api/products
Query Parameters:
  - category (string, optional)
  - minPrice (number, optional)
  - maxPrice (number, optional)
  - minRating (number, optional)
  - sortBy (string, optional)

Response:
[
  {
    "id": 1,
    "name": "Product Name",
    "price": 99.99,
    "originalPrice": 129.99,
    "rating": 4.5,
    "reviews": 1200,
    "category": "Electronics",
    "image": "https://image-url.jpg",
    "description": "Product description",
    "inStock": true
  }
]
```

### Product Detail Endpoint

```
GET /api/products/:id

Response:
{
  "id": 1,
  "name": "Wireless Headphones",
  "price": 79.99,
  "originalPrice": 129.99,
  "rating": 4.5,
  "reviews": 1200,
  "category": "Electronics",
  "image": "https://image-url.jpg",
  "description": "High-quality wireless headphones with noise cancellation",
  "inStock": true,
  "specifications": {
    "color": "Black",
    "connectivity": "Bluetooth 5.0",
    "batteryLife": "30 hours"
  }
}
```

### Recommendations Endpoint

```
GET /api/products/:id/recommendations

Response:
[
  // Array of similar products
]
```

## Authentication API (Future)

### Login Endpoint

```
POST /api/auth/login
Body:
{
  "email": "user@example.com",
  "password": "password123"
}

Response:
{
  "token": "jwt-token-here",
  "user": {
    "id": 1,
    "name": "User Name",
    "email": "user@example.com"
  }
}
```

## Cart API (Future)

### Add to Cart

```
POST /api/cart/items
Body:
{
  "productId": 1,
  "quantity": 2
}
```

### Update Cart Item

```
PUT /api/cart/items/:itemId
Body:
{
  "quantity": 3
}
```

### Remove from Cart

```
DELETE /api/cart/items/:itemId
```

## Order API (Future)

### Place Order

```
POST /api/orders
Body:
{
  "items": [
    { "productId": 1, "quantity": 2 }
  ],
  "shippingAddress": {
    "street": "123 Main St",
    "city": "City",
    "state": "State",
    "zip": "12345"
  },
  "paymentMethod": "credit_card"
}

Response:
{
  "orderId": "ORD-12345",
  "status": "pending",
  "totalAmount": 199.98,
  "createdAt": "2024-01-20T10:30:00Z"
}
```

## Error Handling

All API functions should handle errors gracefully:

```javascript
try {
  const data = await fetchProducts();
  // Process data
} catch (error) {
  if (error.response?.status === 404) {
    // Handle not found
  } else if (error.response?.status === 500) {
    // Handle server error
  } else {
    // Handle network or other errors
  }
}
```

## Performance Considerations

1. **Pagination**: Implement pagination for large product lists
2. **Caching**: Cache frequently accessed data
3. **Lazy Loading**: Load recommendations only when needed
4. **Debouncing**: Debounce search and filter operations
5. **Compression**: Use gzip compression for responses

## Testing the Mock API

```javascript
// In console or test file
import * as productApi from './src/api/productApi';

// Test fetching all products
productApi.fetchProducts().then(products => {
  console.log('All products:', products);
});

// Test with filters
productApi.fetchProducts({
  category: 'Electronics',
  minPrice: 50,
  maxPrice: 200
}).then(products => {
  console.log('Filtered products:', products);
});

// Test single product
productApi.fetchProductById(1).then(product => {
  console.log('Product details:', product);
});

// Test recommendations
productApi.fetchRecommendations(1).then(recommendations => {
  console.log('Recommendations:', recommendations);
});
```
