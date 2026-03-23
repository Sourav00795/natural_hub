import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product } from '../../constants';

interface ProductState {
  items: Product[];
  filteredItems: Product[];
  loading: boolean;
  searchQuery: string;
}

const initialState: ProductState = {
  items: [],
  filteredItems: [],
  loading: false,
  searchQuery: '',
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.items = action.payload;
      state.filteredItems = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      const query = action.payload.toLowerCase();
      state.filteredItems = state.items.filter(item => 
        item.name.toLowerCase().includes(query) || 
        item.benefit.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    },
    filterByCategory: (state, action: PayloadAction<string>) => {
      if (action.payload === 'All') {
        state.filteredItems = state.items;
      } else {
        state.filteredItems = state.items.filter(item => item.category === action.payload);
      }
    },
  },
});

export const { setProducts, setSearchQuery, filterByCategory } = productSlice.actions;
export default productSlice.reducer;
