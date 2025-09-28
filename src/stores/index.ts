import { configureStore } from '@reduxjs/toolkit';
import authSlice from './authSlice';
import marketplaceSlice from './marketplaceSlice';
import productSlice from './productSlice';
import orderSlice from './orderSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    marketplace: marketplaceSlice,
    product: productSlice,
    order: orderSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
