# RL-E-commerce-Recommendation

A modern, responsive e-commerce platform front-end application built with React, Redux, and Tailwind CSS. This application mimics the functionality and design of Amazon's UI with AI-powered recommendations capabilities.

## 🎯 Project Overview

This project is a comprehensive front-end e-commerce platform that includes:

- **Responsive Design**: Mobile-friendly interface using Tailwind CSS
- **Product Management**: Product listing, filtering, and detailed views
- **Shopping Cart**: Full cart functionality with quantity management
- **User Authentication**: Login and account management
- **Wishlist**: Save favorite products
- **State Management**: Redux for centralized state management
- **Mock API**: Simulated backend data for development

## 📋 Features Implemented

### ✅ Home Page
- Featured products section
- Search functionality
- Navigation menu with categories
- Sign-in and account management links
- Category showcase

### ✅ Product Listing Page
- Grid layout for products
- Multiple filter options:
  - Category filtering
  - Price range filtering
  - Minimum rating filtering
- Sorting options:
  - Most Popular
  - Price: Low to High
  - Price: High to Low
  - Highest Rated

### ✅ Product Detail Page
- High-resolution product images
- Detailed product information
- Customer reviews and ratings
- Add to cart functionality with quantity selector
- Recommended products based on category
- Wishlist integration

### ✅ Shopping Cart
- List of selected products
- Quantity adjustment
- Item removal
- Subtotal calculation
- Tax estimation
- Coupon code support
- Checkout button

### ✅ User Account
- User authentication (Login/Signup)
- Account information display
- Order history
- Personal information management

### ✅ Wishlist
- Save favorite products
- Remove items from wishlist
- Quick add to cart from wishlist

### ✅ Checkout
- Shipping address form
- Payment information collection
- Final order summary
- Order confirmation

## 🛠️ Tech Stack

- **React 18.2**: UI library
- **Redux/Redux Toolkit**: State management
- **React Router v6**: Client-side routing
- **Tailwind CSS**: Utility-first CSS framework
- **Vite**: Build tool and dev server
- **Axios**: HTTP client (ready for integration)

## 📦 Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Header.jsx       # Navigation header
│   ├── Footer.jsx       # Footer component
│   ├── ProductCard.jsx  # Product card component
│   └── FilterSidebar.jsx # Filter controls
├── pages/               # Page components (routes)
│   ├── HomePage.jsx
│   ├── ProductListingPage.jsx
│   ├── ProductDetailPage.jsx
│   ├── ShoppingCartPage.jsx
│   ├── CheckoutPage.jsx
│   ├── LoginPage.jsx
│   ├── WishlistPage.jsx
│   └── AccountPage.jsx
├── redux/               # Redux state management
│   ├── store.js         # Redux store configuration
│   ├── productSlice.js  # Product state slice
│   ├── cartSlice.js     # Cart state slice
│   └── userSlice.js     # User state slice
├── api/                 # API integration
│   └── productApi.js    # Mock product API
├── App.jsx              # Main app component
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd RL-E-commerce-Recommendation
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - The application will automatically open at `http://localhost:3000`
   - Or manually navigate to `http://localhost:3000` in your browser

### Build for Production

```bash
npm run build
```

The production build will be created in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Styling & Design

The application uses **Tailwind CSS** with a custom Amazon-inspired color scheme:

- **Primary Orange**: `#FF9900` (buttons, highlights)
- **Primary Blue**: `#146EB4` (secondary navigation)
- **Dark Background**: `#131921` (header, footer)
- **Light Background**: `#f0f0f0` (content areas)

## 💾 State Management

### Redux Store Structure

```javascript
{
  products: {
    allProducts: [],
    currentProduct: null,
    recommendations: [],
    loading: false,
    error: null,
    filters: {
      category: null,
      minPrice: null,
      maxPrice: null,
      minRating: null,
      sortBy: 'popular'
    }
  },
  cart: {
    items: [],
    totalItems: 0,
    totalPrice: 0
  },
  user: {
    isAuthenticated: false,
    user: null,
    orders: [],
    addresses: [],
    wishlist: []
  }
}
```

## 🔌 API Integration

The application includes mock API functions in `src/api/productApi.js`:

- `fetchProducts(filters)` - Fetch products with optional filters
- `fetchProductById(productId)` - Fetch single product details
- `fetchRecommendations(productId)` - Get recommended products

These can be easily replaced with real API calls to your backend.

## 🔐 Authentication

Currently uses mock authentication. To integrate with a real backend:

1. Update `LoginPage.jsx` to make API calls
2. Store JWT tokens in localStorage or Redux
3. Add authentication middleware to protected routes

## 🚀 Features Ready for Enhancement

- **Backend Integration**: Connect to real API endpoints
- **Payment Gateway**: Integrate Stripe or PayPal
- **Advanced Recommendations**: Implement RL algorithms for personalized recommendations
- **Product Reviews**: Add user review system
- **Inventory Management**: Real-time inventory tracking
- **Email Notifications**: Order confirmation emails
- **Analytics**: User behavior tracking

## 📝 Code Comments

All components and functions include JSDoc comments explaining their purpose and usage. For example:

```javascript
/**
 * ProductCard Component
 * Displays a single product with details and action buttons
 */
const ProductCard = ({ product }) => {
  // Component code...
};
```

## 🧪 Testing

To add testing, consider using:
- **Vitest** for unit tests
- **React Testing Library** for component tests
- **Cypress** for E2E tests

## 📄 License

This project is part of the RL-E-commerce-Recommendation initiative.

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## 📞 Support

For issues or questions, please refer to the project documentation or contact the development team.

---

**Note**: This is a frontend-only implementation. A separate repository will be created for backend services, which will handle data fetching, user authentication, and payment processing. 