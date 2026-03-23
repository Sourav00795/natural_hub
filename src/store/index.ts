import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product } from '../constants';

interface CartItem extends Product {
  quantity: number;
}

interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  role: 'customer' | 'admin';
  orders?: any[];
}

interface AppState {
  cart: CartItem[];
  wishlist: string[]; // IDs of products
  user: User | null;
}

const initialState: AppState = {
  cart: JSON.parse(localStorage.getItem('cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('wishlist') || '[]'),
  user: JSON.parse(localStorage.getItem('user') || 'null'),
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const existing = state.cart.find(item => item.id === action.payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.cart.push({ ...action.payload, quantity: 1 });
      }
      localStorage.setItem('cart', JSON.stringify(state.cart));
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.cart = state.cart.filter(item => item.id !== action.payload);
      localStorage.setItem('cart', JSON.stringify(state.cart));
    },
    updateQuantity: (state, action: PayloadAction<{ id: string; quantity: number }>) => {
      const item = state.cart.find(item => item.id === action.payload.id);
      if (item) {
        item.quantity = Math.max(1, action.payload.quantity);
      }
      localStorage.setItem('cart', JSON.stringify(state.cart));
    },
    toggleWishlist: (state, action: PayloadAction<string>) => {
      const index = state.wishlist.indexOf(action.payload);
      if (index >= 0) {
        state.wishlist.splice(index, 1);
      } else {
        state.wishlist.push(action.payload);
      }
      localStorage.setItem('wishlist', JSON.stringify(state.wishlist));
    },
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
      localStorage.setItem('user', JSON.stringify(state.user));
    },
    clearCart: (state) => {
      state.cart = [];
      localStorage.setItem('cart', JSON.stringify(state.cart));
    }
  },
});

export const { addToCart, removeFromCart, updateQuantity, toggleWishlist, setUser, clearCart } = appSlice.actions;

export const store = configureStore({
  reducer: {
    app: appSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
