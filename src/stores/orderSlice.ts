import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { Order } from '../types';

interface OrderState {
  orders: Order[];
  isLoading: boolean;
  error: string | null;
  totalCount: number;
  currentPage: number;
  pageSize: number;
}

const initialState: OrderState = {
  orders: [],
  isLoading: false,
  error: null,
  totalCount: 0,
  currentPage: 1,
  pageSize: 20,
};

// Mock data
const mockOrders: Order[] = [
  {
    id: '1',
    productId: '1',
    productTitle: 'Wireless Bluetooth Headphones',
    quantity: 2,
    totalAmount: 199.98,
    currency: 'USD',
    customerEmail: 'customer@example.com',
    customerName: 'Jane Smith',
    marketplace: 'amazon',
    status: 'processing',
    orderDate: new Date(),
    shippingAddress: {
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA',
    },
  },
  {
    id: '2',
    productId: '2',
    productTitle: 'Smart Fitness Watch',
    quantity: 1,
    totalAmount: 199.99,
    currency: 'USD',
    customerEmail: 'john@example.com',
    customerName: 'John Doe',
    marketplace: 'ebay',
    status: 'shipped',
    orderDate: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    shippingAddress: {
      street: '456 Oak Ave',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90210',
      country: 'USA',
    },
  },
];

export const fetchOrders = createAsyncThunk(
  'order/fetchOrders',
  async ({  }: { page?: number; pageSize?: number } = {}) => {
    // Mock API call
    return new Promise<{ orders: Order[]; totalCount: number }>((resolve) => {
      setTimeout(() => {
        resolve({
          orders: mockOrders,
          totalCount: mockOrders.length,
        });
      }, 800);
    });
  }
);

export const updateOrderStatus = createAsyncThunk(
  'order/updateStatus',
  async ({ id, status }: { id: string; status: Order['status'] }) => {
    // Mock API call
    return new Promise<{ id: string; status: Order['status'] }>((resolve) => {
      setTimeout(() => {
        resolve({ id, status });
      }, 500);
    });
  }
);

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setPage: (state, action) => {
      state.currentPage = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch orders
      .addCase(fetchOrders.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orders = action.payload.orders;
        state.totalCount = action.payload.totalCount;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch orders';
      })
      // Update order status
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const order = state.orders.find(o => o.id === action.payload.id);
        if (order) {
          order.status = action.payload.status;
        }
      });
  },
});

export const { clearError, setPage } = orderSlice.actions;
export default orderSlice.reducer;
