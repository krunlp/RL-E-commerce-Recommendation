import { createSlice } from '@reduxjs/toolkit';

/**
 * User slice for Redux state management
 */

const initialState = {
  isAuthenticated: false,
  user: null,
  orders: [],
  addresses: [],
  wishlist: [],
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login: (state, action) => {
      state.isAuthenticated = true;
      state.user = action.payload;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
    },
    addAddress: (state, action) => {
      state.addresses.push(action.payload);
    },
    removeAddress: (state, action) => {
      state.addresses = state.addresses.filter(addr => addr.id !== action.payload);
    },
    addToWishlist: (state, action) => {
      if (!state.wishlist.find(item => item.id === action.payload.id)) {
        state.wishlist.push(action.payload);
      }
    },
    removeFromWishlist: (state, action) => {
      state.wishlist = state.wishlist.filter(item => item.id !== action.payload);
    },
    addOrder: (state, action) => {
      state.orders.push({
        ...action.payload,
        orderDate: new Date().toISOString(),
        orderId: `ORD-${Date.now()}`,
      });
    },
  },
});

export const {
  login,
  logout,
  addAddress,
  removeAddress,
  addToWishlist,
  removeFromWishlist,
  addOrder,
} = userSlice.actions;

export default userSlice.reducer;
