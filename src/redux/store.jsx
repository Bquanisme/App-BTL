import { configureStore } from '@reduxjs/toolkit';
import exampleReducer from './sliceExample';

export const store = configureStore({
  reducer: {
    example: exampleReducer,
  },
});
