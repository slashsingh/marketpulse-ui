import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { Marketplace } from '../types';

interface MarketplaceState {
  marketplaces: Marketplace[];
  isLoading: boolean;
  error: string | null;
}

const initialState: MarketplaceState = {
  marketplaces: [],
  isLoading: false,
  error: null,
};

// Mock data
const mockMarketplaces: Marketplace[] = [
  {
    id: '1',
    name: 'Amazon',
    type: 'amazon',
    isConnected: true,
    totalProducts: 150,
    status: 'active',
    lastSync: new Date(),
  },
  {
    id: '2',
    name: 'eBay',
    type: 'ebay',
    isConnected: false,
    totalProducts: 0,
    status: 'inactive',
  },
  {
    id: '3',
    name: 'Shopify Store',
    type: 'shopify',
    isConnected: true,
    totalProducts: 89,
    status: 'active',
    lastSync: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
  },
];

export const fetchMarketplaces = createAsyncThunk(
  'marketplace/fetchMarketplaces',
  async () => {
    // Mock API call
    return new Promise<Marketplace[]>((resolve) => {
      setTimeout(() => resolve(mockMarketplaces), 800);
    });
  }
);

export const connectMarketplace = createAsyncThunk(
  'marketplace/connect',
  async ({ id, apiKey }: { id: string; apiKey: string }) => {
    // Mock API call
    return new Promise<{ id: string; apiKey: string }>((resolve) => {
      setTimeout(() => resolve({ id, apiKey }), 1000);
    });
  }
);

export const disconnectMarketplace = createAsyncThunk(
  'marketplace/disconnect',
  async (id: string) => {
    // Mock API call
    return new Promise<string>((resolve) => {
      setTimeout(() => resolve(id), 500);
    });
  }
);

const marketplaceSlice = createSlice({
  name: 'marketplace',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch marketplaces
      .addCase(fetchMarketplaces.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMarketplaces.fulfilled, (state, action) => {
        state.isLoading = false;
        state.marketplaces = action.payload;
      })
      .addCase(fetchMarketplaces.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch marketplaces';
      })
      // Connect marketplace
      .addCase(connectMarketplace.fulfilled, (state, action) => {
        const marketplace = state.marketplaces.find(m => m.id === action.payload.id);
        if (marketplace) {
          marketplace.isConnected = true;
          marketplace.status = 'active';
          marketplace.apiKey = action.payload.apiKey;
        }
      })
      // Disconnect marketplace
      .addCase(disconnectMarketplace.fulfilled, (state, action) => {
        const marketplace = state.marketplaces.find(m => m.id === action.payload);
        if (marketplace) {
          marketplace.isConnected = false;
          marketplace.status = 'inactive';
          marketplace.apiKey = undefined;
        }
      });
  },
});

export const { clearError } = marketplaceSlice.actions;
export default marketplaceSlice.reducer;
