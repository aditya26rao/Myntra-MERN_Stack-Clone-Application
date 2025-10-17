import { createSlice } from '@reduxjs/toolkit';

const itemsSlice = createSlice({
    name: 'items',
    initialState: [],
    reducers: {
    // ✅ Option 1: Replace entire array
    addInitialItems: (state, action) => {
      return action.payload; // replaces entire list (no mutation)
    },
    }
});

export const itemsActions = itemsSlice.actions;

export default itemsSlice;

