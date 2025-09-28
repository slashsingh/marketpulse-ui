// Base API Types
export interface BaseApiResponse {
  success: boolean;
  message?: string;
  timestamp: string;
  requestId: string;
}

export interface ApiError {
  message: string;
  status: number;
  code?: string;
  details?: any;
  timestamp: string;
  requestId: string;
}

export interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface PaginatedApiResponse<T> extends BaseApiResponse {
  data: T[];
  pagination: PaginationMeta;
}

export interface SingleApiResponse<T> extends BaseApiResponse {
  data: T;
}

// Auth API Types
export interface LoginRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface LoginResponse {
  user: {
    id: string;
    email: string;
    name: string;
    avatar?: string;
    role: "admin" | "seller" | "manager";
    isEmailVerified: boolean;
    lastLoginAt: string;
    createdAt: string;
    updatedAt: string;
  };
  token: string;
  refreshToken: string;
  expiresIn: number;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  company?: string;
  phone?: string;
}

export interface RegisterResponse extends LoginResponse {}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface RefreshTokenResponse {
  token: string;
  refreshToken: string;
  expiresIn: number;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  newPassword: string;
}

export interface VerifyEmailRequest {
  token: string;
}

// Marketplace API Types
export interface MarketplaceConnectionRequest {
  apiKey: string;
  secretKey?: string;
  sellerId?: string;
  marketplaceId?: string;
  webhookUrl?: string;
  settings?: Record<string, any>;
}

export interface MarketplaceConnectionResponse {
  id: string;
  name: string;
  type: string;
  isConnected: boolean;
  connectedAt: string;
  lastSyncAt?: string;
  totalProducts: number;
  status: "active" | "inactive" | "error";
  error?: string;
}

export interface MarketplaceSyncResponse {
  syncedAt: string;
  itemsCount: number;
  newItems: number;
  updatedItems: number;
  errors: Array<{
    itemId: string;
    error: string;
  }>;
}

export interface MarketplaceStatsResponse {
  totalProducts: number;
  totalOrders: number;
  revenue: number;
  lastSync: string;
  growth: {
    products: number;
    orders: number;
    revenue: number;
  };
  topCategories: Array<{
    category: string;
    count: number;
    revenue: number;
  }>;
}

// Product API Types
export interface ProductCreateRequest {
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
  status: "draft" | "listed" | "sold" | "error";
  attributes?: Record<string, any>;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string[];
  };
}

export interface ProductUpdateRequest extends Partial<ProductCreateRequest> {
  id: string;
}

export interface ProductBulkUpdateRequest {
  updates: Array<{
    id: string;
    updates: Partial<ProductCreateRequest>;
  }>;
}

export interface ProductBulkUpdateResponse {
  updated: number;
  failed: number;
  errors: Array<{
    id: string;
    error: string;
  }>;
}

export interface ProductSyncRequest {
  marketplaceId: string;
  forceUpdate?: boolean;
}

export interface ProductSyncResponse {
  success: boolean;
  message: string;
  syncedAt: string;
  marketplaceProductId?: string;
}

export interface ProductAnalyticsResponse {
  views: number;
  sales: number;
  revenue: number;
  conversionRate: number;
  trends: Array<{
    date: string;
    value: number;
    type: "views" | "sales" | "revenue";
  }>;
  topKeywords: Array<{
    keyword: string;
    searches: number;
    position: number;
  }>;
  competitorAnalysis: Array<{
    competitor: string;
    price: number;
    rating: number;
    reviews: number;
  }>;
}

export interface ProductOptimizationRequest {
  optimizationType:
    | "pricing"
    | "description"
    | "title"
    | "category"
    | "keywords";
  constraints?: {
    minPrice?: number;
    maxPrice?: number;
    preserveKeywords?: string[];
  };
}

export interface ProductOptimizationResponse {
  optimized: boolean;
  suggestions: Array<{
    type: string;
    current: string;
    suggested: string;
    confidence: number;
    impact: "high" | "medium" | "low";
  }>;
  confidence: number;
  estimatedImpact: {
    views: number;
    sales: number;
    revenue: number;
  };
}

// Order API Types
export interface OrderStatusUpdateRequest {
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  trackingNumber?: string;
  notes?: string;
}

export interface OrderAnalyticsRequest {
  dateFrom?: string;
  dateTo?: string;
  marketplace?: string;
  groupBy?: "day" | "week" | "month";
}

export interface OrderAnalyticsResponse {
  totalOrders: number;
  totalRevenue: number;
  averageOrderValue: number;
  ordersByStatus: Record<string, number>;
  revenueByMarketplace: Record<string, number>;
  trends: Array<{
    date: string;
    orders: number;
    revenue: number;
  }>;
  topProducts: Array<{
    productId: string;
    productTitle: string;
    orders: number;
    revenue: number;
  }>;
  customerInsights: {
    newCustomers: number;
    returningCustomers: number;
    averageOrderFrequency: number;
  };
}

export interface OrderExportRequest {
  format: "csv" | "xlsx" | "pdf";
  dateFrom?: string;
  dateTo?: string;
  marketplace?: string;
  status?: string;
  includeCustomerData?: boolean;
}

export interface OrderExportResponse {
  downloadUrl: string;
  expiresAt: string;
  fileSize: number;
  recordCount: number;
}

// AI Insights API Types
export interface InsightGenerateRequest {
  type?: "pricing" | "description" | "category" | "inventory" | "trend";
  productId?: string;
  marketplaceId?: string;
  limit?: number;
  priority?: "high" | "medium" | "low";
}

export interface InsightGenerateResponse {
  insights: Array<{
    id: string;
    type: string;
    title: string;
    description: string;
    confidence: number;
    impact: "high" | "medium" | "low";
    actionRequired: boolean;
    createdAt: string;
    metadata?: Record<string, any>;
  }>;
  generatedAt: string;
  processingTime: number;
}

export interface InsightApplyRequest {
  action: "accept" | "reject" | "modify";
  modifications?: Record<string, any>;
  notes?: string;
}

export interface InsightApplyResponse {
  success: boolean;
  message: string;
  appliedAt: string;
  changes?: Record<string, any>;
}

export interface InsightStatsResponse {
  totalInsights: number;
  insightsByType: Record<string, number>;
  insightsByImpact: Record<string, number>;
  appliedInsights: number;
  pendingInsights: number;
  averageConfidence: number;
  topInsightTypes: Array<{
    type: string;
    count: number;
    averageConfidence: number;
  }>;
}

// Dashboard API Types
export interface DashboardStatsResponse {
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  connectedMarketplaces: number;
  pendingOrders: number;
  lowInventoryItems: number;
  recentActivity: Array<{
    id: string;
    type:
      | "product_created"
      | "order_received"
      | "marketplace_connected"
      | "insight_generated";
    message: string;
    timestamp: string;
    metadata?: Record<string, any>;
  }>;
  growth: {
    products: number;
    orders: number;
    revenue: number;
    period: string;
  };
  alerts: Array<{
    id: string;
    type: "warning" | "error" | "info";
    message: string;
    actionRequired: boolean;
    createdAt: string;
  }>;
}

export interface RevenueChartRequest {
  period?: "7d" | "30d" | "90d" | "1y";
  marketplace?: string;
  groupBy?: "day" | "week" | "month";
}

export interface RevenueChartResponse {
  data: Array<{
    date: string;
    revenue: number;
    orders: number;
    averageOrderValue: number;
  }>;
  summary: {
    totalRevenue: number;
    totalOrders: number;
    growth: number;
    bestDay: string;
    worstDay: string;
  };
}

export interface TopProductsRequest {
  limit?: number;
  period?: string;
  marketplace?: string;
  sortBy?: "sales" | "revenue" | "growth";
}

export interface TopProductsResponse {
  products: Array<{
    product: {
      id: string;
      title: string;
      image: string;
      category: string;
    };
    sales: number;
    revenue: number;
    growth: number;
    rank: number;
  }>;
  summary: {
    totalSales: number;
    totalRevenue: number;
    averageGrowth: number;
  };
}

export interface MarketplacePerformanceResponse {
  marketplaces: Array<{
    marketplace: {
      id: string;
      name: string;
      type: string;
      isConnected: boolean;
    };
    products: number;
    orders: number;
    revenue: number;
    growth: number;
    performance: {
      conversionRate: number;
      averageOrderValue: number;
      customerSatisfaction: number;
    };
  }>;
  summary: {
    totalProducts: number;
    totalOrders: number;
    totalRevenue: number;
    averageGrowth: number;
  };
}

// File Upload API Types
export interface FileUploadRequest {
  file: File;
  type: "product-image" | "document" | "bulk-import" | "export";
  metadata?: Record<string, any>;
}

export interface FileUploadResponse {
  url: string;
  filename: string;
  size: number;
  type: string;
  uploadedAt: string;
  metadata?: Record<string, any>;
}

export interface BulkImportRequest {
  file: File;
  marketplace?: string;
  options?: {
    skipDuplicates?: boolean;
    updateExisting?: boolean;
    validateOnly?: boolean;
  };
}

export interface BulkImportResponse {
  processed: number;
  successful: number;
  failed: number;
  errors: Array<{
    row: number;
    field: string;
    error: string;
    value?: any;
  }>;
  warnings: Array<{
    row: number;
    field: string;
    warning: string;
    suggestion?: string;
  }>;
  summary: {
    totalRows: number;
    processingTime: number;
    successRate: number;
  };
}

// Settings API Types
export interface SettingsResponse {
  general: {
    companyName: string;
    timezone: string;
    currency: string;
    language: string;
  };
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
    webhook: boolean;
    frequency: "immediate" | "daily" | "weekly";
    channels: string[];
  };
  integrations: {
    marketplaces: Record<string, any>;
    ai: Record<string, any>;
    analytics: Record<string, any>;
  };
  security: {
    twoFactorEnabled: boolean;
    sessionTimeout: number;
    allowedIPs: string[];
  };
}

export interface SettingsUpdateRequest {
  general?: Partial<SettingsResponse["general"]>;
  notifications?: Partial<SettingsResponse["notifications"]>;
  integrations?: Partial<SettingsResponse["integrations"]>;
  security?: Partial<SettingsResponse["security"]>;
}

// Webhook API Types
export interface WebhookRequest {
  url: string;
  events: string[];
  secret?: string;
  active: boolean;
}

export interface WebhookResponse {
  id: string;
  url: string;
  events: string[];
  active: boolean;
  createdAt: string;
  lastTriggeredAt?: string;
  secret?: string;
}

// Search API Types
export interface SearchRequest {
  query: string;
  type?: "products" | "orders" | "customers" | "all";
  filters?: Record<string, any>;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  page?: number;
  pageSize?: number;
}

export interface SearchResponse<T> {
  results: T[];
  total: number;
  page: number;
  pageSize: number;
  query: string;
  filters: Record<string, any>;
  suggestions: string[];
  facets: Record<
    string,
    Array<{
      value: string;
      count: number;
    }>
  >;
}
