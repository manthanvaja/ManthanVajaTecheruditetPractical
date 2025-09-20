import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Event {
  id: number;
  name: string;
  date_start: string;
  date_end: string;
  location: string;
  price_from: number;
  price_to: number;
  type: string;
  styles: string[];
  image: string;
}

interface FavoritesState {
  favorites: Event[];
}

const initialState: FavoritesState = {
  favorites: [],
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite: (state, action: PayloadAction<Event>) => {
      if (!state.favorites.find(item => item.id === action.payload.id)) {
        state.favorites.push(action.payload);
      }
    },
    removeFavorite: (state, action: PayloadAction<number>) => {
      state.favorites = state.favorites.filter(
        item => item.id !== action.payload,
      );
    },
  },
});

export const { addFavorite, removeFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
