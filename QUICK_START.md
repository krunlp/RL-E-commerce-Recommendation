# Quick Start Guide

## Installation & Launch (2 minutes)

### 1. Install Dependencies
```bash
cd /workspaces/RL-E-commerce-Recommendation
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```

The application will automatically open at `http://localhost:3000`

## 🎯 What's Included

### ✅ Complete E-Commerce Features
- **8 Different Pages**: Home, Products, Product Details, Cart, Checkout, Account, Wishlist, Login
- **Full Shopping Flow**: Browse → Add to Cart → Checkout → Order Confirmation
- **Product Management**: Filtering, Sorting, Search, Recommendations
- **User Features**: Login, Account Info, Order History, Wishlist
- **Cart Management**: Add/Remove items, Quantity adjustment, Price calculation

### ✅ Professional UI
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **Amazon-inspired Theme**: Professional color scheme and layout
- **Interactive Components**: Hover effects, animations, loading states
- **Tailwind CSS**: Modern, utility-first styling

### ✅ State Management
- **Redux Store**: Centralized state for products, cart, and user
- **Redux Toolkit**: Simplified Redux with slices and async thunks
- **React Router**: Client-side routing with 8 routes

## 📁 Project Structure at a Glance

```
src/
├── pages/           # 8 page components (routes)
├── components/      # 4 reusable components
├── redux/           # State management (4 slices)
├── api/             # Mock API with product data
├── App.jsx          # Main app with routing
├── main.jsx         # Entry point
└── index.css        # Global styles
```

## 🔑 Key Files to Know

| File | Purpose |
|------|---------|
| `src/App.jsx` | Routes setup |
| `src/redux/store.js` | Redux configuration |
| `src/api/productApi.js` | Mock product data |
| `tailwind.config.js` | Design tokens |
| `package.json` | Dependencies |

## 🎮 Try These Features

### 1. Browse Products
- Go to Home (automatic)
- Click "Start Shopping"
- See featured products

### 2. Filter & Sort
- Go to Products page
- Use sidebar filters:
  - Filter by category
  - Filter by price range
  - Filter by rating
  - Sort by popularity, price, or rating

### 3. Add to Cart
- Click on any product
- Adjust quantity
- Click "Add to Cart"
- See cart count update in header

### 4. Manage Wishlist
- Add products to wishlist ❤️
- View wishlist page
- Move items to cart from wishlist

### 5. Checkout
- Click cart icon
- Review items
- Click "Proceed to Checkout"
- Sign in (use any email/password for demo)
- Fill shipping and payment
- Place order

### 6. View Account
- Sign in first
- Click Account in header
- See order history

## 🛠️ Common Tasks

### Modify Product Data
Edit `src/api/productApi.js`:
```javascript
export const mockProducts = [
  {
    id: 1,
    name: "Your Product",
    price: 99.99,
    // ... other fields
  }
];
```

### Add New Page/Route
1. Create component in `src/pages/YourPage.jsx`
2. Add to `src/App.jsx`:
```javascript
<Route path="/your-page" element={<YourPage />} />
```
3. Link in Header or other components

### Change Colors/Theme
Edit `tailwind.config.js`:
```javascript
amazon: {
  orange: '#FF9900',    // Change these
  blue: '#146EB4',
  // ...
}
```

### Access Redux State
```javascript
import { useSelector } from 'react-redux';

function MyComponent() {
  const cart = useSelector(state => state.cart);
  const products = useSelector(state => state.products);
  const user = useSelector(state => state.user);
  
  return <div>{cart.totalItems} items</div>;
}
```

### Dispatch Actions
```javascript
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

function MyComponent() {
  const dispatch = useDispatch();
  
  const handleClick = () => {
    dispatch(addToCart({
      id: 1,
      name: "Product",
      price: 99.99,
      quantity: 1
    }));
  };
  
  return <button onClick={handleClick}>Add</button>;
}
```

## 📊 Redux State Overview

```javascript
// The complete app state
{
  products: {
    allProducts: [],     // All products
    currentProduct: null, // Current viewing product
    recommendations: [], // Recommended products
    loading: false,      // Loading state
    error: null,         // Error messages
    filters: {           // Current filters
      category: null,
      minPrice: null,
      maxPrice: null,
      minRating: null,
      sortBy: 'popular'
    }
  },
  
  cart: {
    items: [],          // Cart items
    totalItems: 0,      // Total quantity
    totalPrice: 0       // Total price
  },
  
  user: {
    isAuthenticated: false, // Login status
    user: null,             // User info
    orders: [],             // Order history
    addresses: [],          // Saved addresses
    wishlist: []            // Wishlist items
  }
}
```

## 🔄 Data Flow

```
User Action (click button)
        ↓
Component Handler (onClick)
        ↓
Redux Dispatch (dispatch action)
        ↓
Redux Reducer/Thunk (update state)
        ↓
Selector (component gets state)
        ↓
Component Re-render (UI updates)
```

## 📝 Code Comments

All code includes JSDoc comments explaining what each part does. Example:

```javascript
/**
 * ProductCard Component
 * Displays a single product with image, price, and add to cart
 * @param {Object} product - Product data
 * @returns {JSX.Element}
 */
const ProductCard = ({ product }) => {
  // Component code
};
```

## 🚀 Next Steps

### For Learning:
1. Open `src/pages/HomePage.jsx` - See how pages are structured
2. Open `src/redux/cartSlice.js` - Learn Redux patterns
3. Open `src/api/productApi.js` - Understand data layer
4. Check components in `src/components/` - Reusable UI

### For Customization:
1. Update mock products with your data
2. Change colors and branding in Tailwind config
3. Add your logo in Header component
4. Customize product categories
5. Add new filter options

### For Backend Integration:
1. Replace mock API with real endpoints
2. Add authentication with JWT
3. Connect to real product database
4. Implement payment gateway
5. Add order management backend

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 3000 in use | Kill process or change port in `vite.config.js` |
| Styles not showing | Make sure `index.css` is imported in `main.jsx` |
| Redux not updating | Check you're using `useDispatch` and `useSelector` correctly |
| Routes not working | Verify routes in `App.jsx` match component paths |
| Images not loading | Check image URLs in `productApi.js` |

## 📚 Resources

- [React Docs](https://react.dev)
- [Redux Toolkit Docs](https://redux-toolkit.js.org)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Docs](https://vitejs.dev)
- [React Router Docs](https://reactrouter.com)

## 💡 Pro Tips

1. **Use React DevTools**: Install extension to see component tree
2. **Use Redux DevTools**: Monitor all Redux actions and state changes
3. **Open Network Tab**: See mock API delays and responses
4. **Hot Reload**: Changes auto-refresh without page reload
5. **Console Logs**: Add `console.log()` to debug state

## 🎓 Learning Path

1. ✅ **Week 1**: Understand React components and JSX
2. ✅ **Week 2**: Learn Redux state management basics
3. ✅ **Week 3**: Master React Router for navigation
4. ✅ **Week 4**: Add real backend API integration

Happy coding! 🎉
