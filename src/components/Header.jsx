import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/userSlice';

/**
 * Navigation Header Component
 * Main navigation bar with search and user account menu
 */
const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cart = useSelector(state => state.cart);
  const user = useSelector(state => state.user);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [showMenu, setShowMenu] = React.useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    setShowMenu(false);
    navigate('/');
  };

  return (
    <header className="bg-amazon-dark text-white sticky top-0 z-50 shadow-lg">
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between px-6 py-3 gap-4">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <div className="text-2xl font-bold text-amazon-orange">
            AmazonRL
          </div>
        </Link>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex-grow max-w-2xl">
          <div className="flex">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="flex-grow px-4 py-2 rounded-l text-black outline-none"
            />
            <button
              type="submit"
              className="bg-amazon-orange hover:bg-orange-600 px-6 py-2 rounded-r font-bold transition-colors"
            >
              🔍
            </button>
          </div>
        </form>

        {/* Right Navigation */}
        <div className="flex items-center gap-6">
          {/* Account Menu */}
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="hover:text-amazon-orange transition-colors"
            >
              👤 Account
            </button>
            {showMenu && (
              <div className="absolute right-0 mt-2 bg-white text-black rounded shadow-lg py-2 w-48">
                {user.isAuthenticated ? (
                  <>
                    <div className="px-4 py-2 border-b">
                      <p className="font-semibold">{user.user?.name}</p>
                      <p className="text-sm text-gray-600">{user.user?.email}</p>
                    </div>
                    <Link to="/account" className="block px-4 py-2 hover:bg-gray-100">
                      My Account
                    </Link>
                    <Link to="/orders" className="block px-4 py-2 hover:bg-gray-100">
                      Orders
                    </Link>
                    <Link to="/wishlist" className="block px-4 py-2 hover:bg-gray-100">
                      Wishlist
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 border-t"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="block px-4 py-2 hover:bg-gray-100">
                      Sign In
                    </Link>
                    <Link to="/signup" className="block px-4 py-2 hover:bg-gray-100">
                      Create Account
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Cart */}
          <Link to="/cart" className="relative hover:text-amazon-orange transition-colors">
            <div>🛒 Cart</div>
            {cart.totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-amazon-orange text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                {cart.totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Categories Bar */}
      <div className="bg-amazon-blue text-white px-6 py-2 flex gap-6 overflow-x-auto">
        <Link to="/products?category=Electronics" className="hover:text-amazon-orange transition-colors whitespace-nowrap">
          Electronics
        </Link>
        <Link to="/products?category=Accessories" className="hover:text-amazon-orange transition-colors whitespace-nowrap">
          Accessories
        </Link>
        <Link to="/deals" className="hover:text-amazon-orange transition-colors whitespace-nowrap">
          Deals
        </Link>
        <Link to="/" className="hover:text-amazon-orange transition-colors whitespace-nowrap">
          Today's Deals
        </Link>
      </div>
    </header>
  );
};

export default Header;
