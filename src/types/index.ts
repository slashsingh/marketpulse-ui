export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'admin' | 'seller' | 'manager';
}

export interface Marketplace {
  id: string;
  name: string;
  type: 'amazon' | 'ebay' | 'shopify' | 'etsy' | 'walmart' | 'other';
  isConnected: boolean;
  apiKey?: string;
  lastSync?: Date;
  totalProducts?: number;
  status: 'active' | 'inactive' | 'error';
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  images: string[];
  category: string;
  sku: string;
  inventory: number;
  sourceMarketplace: string;
  targetMarketplaces: string[];
  status: 'draft' | 'listed' | 'sold' | 'error';
  aiOptimized?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Order {
  id: string;
  productId: string;
  productTitle: string;
  quantity: number;
  totalAmount: number;
  currency: string;
  customerEmail: string;
  customerName: string;
  marketplace: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  orderDate: Date;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
}

export interface AIInsight {
  id: string;
  type: 'pricing' | 'description' | 'category' | 'inventory' | 'trend';
  title: string;
  description: string;
  confidence: number;
  impact: 'high' | 'medium' | 'low';
  actionRequired: boolean;
  createdAt: Date;
}

export interface DashboardStats {
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  connectedMarketplaces: number;
  pendingOrders: number;
  lowInventoryItems: number;
}
