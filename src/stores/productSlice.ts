import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { Product } from '../types';

interface ProductState {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  totalCount: number;
  currentPage: number;
  pageSize: number;
}

const initialState: ProductState = {
  products: [],
  isLoading: false,
  error: null,
  totalCount: 0,
  currentPage: 1,
  pageSize: 20,
};

// Mock data
const mockProducts: Product[] = [
  {
    id: '1',
    title: 'Wireless Bluetooth Headphones',
    description: 'High-quality wireless headphones with noise cancellation',
    price: 99.99,
    currency: 'USD',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'],
    category: 'Electronics',
    sku: 'WBH-001',
    inventory: 50,
    sourceMarketplace: 'amazon',
    targetMarketplaces: ['ebay', 'shopify'],
    status: 'listed',
    aiOptimized: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    title: 'Smart Fitness Watch',
    description: 'Track your fitness goals with this advanced smartwatch',
    price: 199.99,
    currency: 'USD',
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400'],
    category: 'Electronics',
    sku: 'SFW-002',
    inventory: 25,
    sourceMarketplace: 'shopify',
    targetMarketplaces: ['amazon'],
    status: 'draft',
    aiOptimized: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export const fetchProducts = createAsyncThunk(
  'product/fetchProducts',
  async ({  }: { page?: number; pageSize?: number } = {}) => {
    // Mock API call
    return new Promise<{ products: Product[]; totalCount: number }>((resolve) => {
      setTimeout(() => {
        resolve({
          products: mockProducts,
          totalCount: mockProducts.length,
        });
      }, 800);
    });
  }
);

export const createProduct = createAsyncThunk(
  'product/create',
  async (productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    // Mock API call
    return new Promise<Product>((resolve) => {
      setTimeout(() => {
        const newProduct: Product = {
          ...productData,
          id: Date.now().toString(),
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        resolve(newProduct);
      }, 1000);
    });
  }
);

export const updateProduct = createAsyncThunk(
  'product/update',
  async ({ id, updates }: { id: string; updates: Partial<Product> }) => {
    // Mock API call
    return new Promise<Product>((resolve) => {
      setTimeout(() => {
        const updatedProduct = mockProducts.find(p => p.id === id);
        if (updatedProduct) {
          resolve({ ...updatedProduct, ...updates, updatedAt: new Date() });
        }
      }, 800);
    });
  }
);

const productSlice = createSlice({
  name: 'product',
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
      // Fetch products
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products = action.payload.products;
        state.totalCount = action.payload.totalCount;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch products';
      })
      // Create product
      .addCase(createProduct.fulfilled, (state, action) => {
        state.products.unshift(action.payload);
        state.totalCount += 1;
      })
      // Update product
      .addCase(updateProduct.fulfilled, (state, action) => {
        const index = state.products.findIndex(p => p.id === action.payload.id);
        if (index !== -1) {
          state.products[index] = action.payload;
        }
      });
  },
});

export const { clearError, setPage } = productSlice.actions;
export default productSlice.reducer;
