# Development Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The application will open at `http://localhost:3000`.

## File Organization

### `/src/components/` - Reusable UI Components
- **Header.jsx** - Main navigation bar with search and user menu
- **Footer.jsx** - Footer with links and information
- **ProductCard.jsx** - Product display card component
- **FilterSidebar.jsx** - Product filtering and sorting controls

### `/src/pages/` - Page Routes
- **HomePage.jsx** - Landing page with featured products
- **ProductListingPage.jsx** - All products with filters
- **ProductDetailPage.jsx** - Individual product details
- **ShoppingCartPage.jsx** - Shopping cart management
- **CheckoutPage.jsx** - Order checkout flow
- **LoginPage.jsx** - User authentication
- **WishlistPage.jsx** - Saved products
- **AccountPage.jsx** - User account information

### `/src/redux/` - State Management
- **store.js** - Redux store configuration
- **productSlice.js** - Product state and async actions
- **cartSlice.js** - Shopping cart state
- **userSlice.js** - User authentication and account state

### `/src/api/` - Data Layer
- **productApi.js** - Mock product data and API functions

## Available Scripts

```bash
# Development
npm run dev          # Start dev server with hot reload

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Testing (when configured)
npm test            # Run tests
```

## Component Usage Examples

### Adding a Product to Cart
```javascript
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

function MyComponent() {
  const dispatch = useDispatch();
  
  const handleAddToCart = () => {
    dispatch(addToCart({
      id: 1,
      name: 'Product Name',
      price: 99.99,
      quantity: 1,
    }));
  };
  
  return <button onClick={handleAddToCart}>Add to Cart</button>;
}
```

### Fetching Products
```javascript
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductsAsync } from '../redux/productSlice';

function MyComponent() {
  const dispatch = useDispatch();
  const { allProducts, loading } = useSelector(state => state.products);
  
  useEffect(() => {
    dispatch(fetchProductsAsync({}));
  }, [dispatch]);
  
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

## Styling with Tailwind CSS

The project uses Tailwind CSS for styling. Custom colors are defined in `tailwind.config.js`:

```javascript
// Amazon-inspired colors
amazon.orange: '#FF9900'
amazon.blue: '#146EB4'
amazon.dark: '#131921'
amazon.light: '#f0f0f0'

// Usage in components
<div className="bg-amazon-orange text-white p-4">
  Styled with Tailwind
</div>
```

## Adding New Features

### 1. Add a New Page
1. Create a new component in `/src/pages/`
2. Add a route in `/src/App.jsx`
3. Update navigation if needed

### 2. Add a New Redux Slice
1. Create a new slice in `/src/redux/`
2. Import it in `/src/redux/store.js`
3. Add it to the `configureStore` reducer

### 3. Add API Endpoints
1. Add functions to `/src/api/productApi.js`
2. Create async thunks in relevant Redux slices
3. Use them in components with `useDispatch` and `useSelector`

## Debugging

### Redux DevTools
Install the [Redux DevTools Chrome Extension](https://chrome.google.com/webstore/detail/redux-devtools/) to inspect state changes and actions.

### React DevTools
Install the [React Developer Tools Chrome Extension](https://chrome.google.com/webstore/detail/react-developer-tools/) to debug React components.

## Performance Optimization

### Code Splitting
React Router automatically handles code splitting for route-based components.

### Image Optimization
- Use Vite's image optimization
- Consider lazy loading for images
- Use appropriate image formats

## Environment Variables

Create a `.env` file in the project root:

```env
VITE_API_BASE_URL=http://localhost:5000
VITE_API_TIMEOUT=10000
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_BASE_URL;
```

## Common Issues & Solutions

### Issue: Hot reload not working
**Solution**: Restart the dev server with `npm run dev`

### Issue: Redux state not updating
**Solution**: Ensure you're using the correct dispatch and selector patterns

### Issue: Tailwind styles not applying
**Solution**: Verify the file is imported and rebuild with `npm run dev`

## Next Steps for Production

1. **Replace Mock API**: Connect to real backend endpoints
2. **Add Error Handling**: Implement proper error boundaries
3. **Add Loading States**: Better UX feedback during operations
4. **Implement Authentication**: Use JWT tokens or OAuth
5. **Add Testing**: Write unit and integration tests
6. **Optimize Bundle**: Analyze and reduce bundle size
7. **Set Up CI/CD**: Automate testing and deployment
8. **Add Monitoring**: Implement error tracking and analytics

## Resources

- [React Documentation](https://react.dev)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Vite Documentation](https://vitejs.dev)
- [React Router Documentation](https://reactrouter.com)
