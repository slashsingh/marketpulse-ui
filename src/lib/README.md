# API Client Documentation

A comprehensive, TypeScript-first API client built with Axios for the MarketPulse AI application. This client provides automatic JWT token management, error handling, retry logic, and React hooks for easy integration.

## Features

- 🔐 **Automatic JWT Token Management** - Handles token storage, refresh, and injection
- 🔄 **Auto-retry Logic** - Configurable retry attempts for failed requests
- 📝 **TypeScript Support** - Full type safety with comprehensive interfaces
- ⚛️ **React Hooks** - Easy-to-use hooks for API integration
- 🚨 **Error Handling** - Centralized error handling with custom error types
- 📊 **Request/Response Logging** - Debug-friendly logging in development
- 🔄 **Token Refresh** - Automatic token refresh on 401 errors
- 📄 **Pagination Support** - Built-in pagination handling
- 📁 **File Upload** - Support for file uploads with progress tracking
- 🔄 **Real-time Polling** - Hooks for real-time data updates

## Quick Start

### 1. Basic Usage

```typescript
import { apiClient } from "@/lib/api-client";

// Make a GET request
const response = await apiClient.get("/products");
console.log(response.data);

// Make a POST request
const newProduct = await apiClient.post("/products", {
  title: "New Product",
  price: 99.99,
});
```

### 2. Using React Hooks

```typescript
import { useProducts, useCreateProduct } from "@/hooks/useApiServices";

function ProductsPage() {
  const products = useProducts({ page: 1, pageSize: 10 });
  const createProduct = useCreateProduct();

  const handleCreate = async (productData) => {
    const result = await createProduct.submit(productData);
    if (result) {
      console.log("Product created:", result);
    }
  };

  if (products.loading) return <div>Loading...</div>;
  if (products.error) return <div>Error: {products.error.message}</div>;

  return (
    <div>
      {products.data?.data.map((product) => (
        <div key={product.id}>{product.title}</div>
      ))}
    </div>
  );
}
```

## API Client Configuration

### Environment Variables

The API client uses the following environment variables:

```env
VITE_API_BASE_URL=http://localhost:3001/api
VITE_API_TIMEOUT=10000
VITE_API_RETRY_ATTEMPTS=3
VITE_TOKEN_STORAGE_KEY=mpulse_token
VITE_REFRESH_TOKEN_KEY=mpulse_refresh_token
VITE_DEBUG=true
```

### Custom Configuration

```typescript
import { ApiClient } from "@/lib/api-client";

const customClient = new ApiClient({
  baseURL: "https://api.example.com",
  timeout: 15000,
  retryAttempts: 5,
  enableLogging: true,
});
```

## Authentication

### Automatic Token Management

The API client automatically handles JWT tokens:

```typescript
// Set token after login
apiClient.setAuthToken("your-jwt-token");

// Check if authenticated
const isAuth = apiClient.isAuthenticated();

// Clear token on logout
apiClient.clearAuthToken();
```

### Token Refresh

The client automatically refreshes tokens when they expire:

```typescript
// This happens automatically - no manual intervention needed
// When a 401 error occurs, the client will:
// 1. Try to refresh the token using the refresh token
// 2. Retry the original request with the new token
// 3. If refresh fails, redirect to login page
```

## API Services

### Available Services

- **AuthApiService** - Authentication and user management
- **MarketplaceApiService** - Marketplace connections and sync
- **ProductApiService** - Product CRUD operations
- **OrderApiService** - Order management and analytics
- **AIInsightsApiService** - AI-powered insights
- **DashboardApiService** - Dashboard data and statistics
- **FileUploadApiService** - File uploads and bulk operations
- **SettingsApiService** - Application settings

### Using Services Directly

```typescript
import { apiServices } from "@/lib/api-services";

// Get all products
const products = await apiServices.product.getProducts();

// Create a new product
const newProduct = await apiServices.product.createProduct({
  title: "New Product",
  price: 99.99,
  // ... other fields
});

// Get marketplace stats
const stats = await apiServices.marketplace.getMarketplaceStats(
  "marketplace-id"
);
```

## React Hooks

### Generic Hooks

#### `useApi<T>(apiFunction, options)`

A generic hook for any API call:

```typescript
const { data, loading, error, execute } = useApi(
  () => apiClient.get("/products"),
  { immediate: true }
);
```

#### `usePaginatedApi<T>(apiFunction, options)`

For paginated data:

```typescript
const { data, pagination, loadPage, searchData, applyFilters } =
  usePaginatedApi((params) => apiClient.get("/products", { params }), {
    page: 1,
    pageSize: 20,
  });
```

#### `useApiForm<T>(apiFunction, options)`

For form submissions:

```typescript
const { submit, loading, error, success } = useApiForm((data) =>
  apiClient.post("/products", data)
);

// Usage
const handleSubmit = async (formData) => {
  const result = await submit(formData);
  if (result) {
    // Handle success
  }
};
```

### Service-Specific Hooks

#### Authentication Hooks

```typescript
import { useLogin, useRegister, useProfile } from "@/hooks/useApiServices";

function LoginForm() {
  const login = useLogin();

  const handleSubmit = async (credentials) => {
    const result = await login.submit(credentials);
    if (result) {
      // Handle successful login
    }
  };
}
```

#### Product Hooks

```typescript
import {
  useProducts,
  useCreateProduct,
  useUpdateProduct,
} from "@/hooks/useApiServices";

function ProductsPage() {
  const products = useProducts({ page: 1, pageSize: 10 });
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();

  // Use the hooks...
}
```

#### Dashboard Hooks

```typescript
import { useDashboardStats, useRevenueChart } from "@/hooks/useApiServices";

function Dashboard() {
  // Real-time polling every 30 seconds
  const stats = useDashboardStats();
  const revenue = useRevenueChart({ period: "30d" });

  // Use the data...
}
```

## Error Handling

### Error Types

```typescript
interface ApiError {
  message: string;
  status: number;
  code?: string;
  details?: any;
  timestamp: string;
  requestId: string;
}
```

### Error Handling in Components

```typescript
function MyComponent() {
  const { data, loading, error } = useProducts();

  if (error) {
    return (
      <div className="error">
        <h3>Error {error.status}</h3>
        <p>{error.message}</p>
        {error.details && <pre>{JSON.stringify(error.details, null, 2)}</pre>}
      </div>
    );
  }

  // Rest of component...
}
```

### Global Error Handling

```typescript
import { useApiError } from "@/hooks/useApiServices";

function App() {
  const { error, clearError, handleError } = useApiError();

  // Handle global errors
  useEffect(() => {
    if (error) {
      // Show global error notification
      showNotification(error, "error");
    }
  }, [error]);
}
```

## File Uploads

### Basic File Upload

```typescript
import { useFileUpload } from "@/hooks/useApiServices";

function FileUploadComponent() {
  const fileUpload = useFileUpload();

  const handleFileSelect = async (file: File) => {
    const result = await fileUpload.upload(file, "product-image");
    if (result) {
      console.log("File uploaded:", result.url);
    }
  };

  return (
    <input
      type="file"
      onChange={(e) => handleFileSelect(e.target.files[0])}
      disabled={fileUpload.loading}
    />
  );
}
```

### Bulk Import

```typescript
import { useBulkImport } from "@/hooks/useApiServices";

function BulkImportComponent() {
  const bulkImport = useBulkImport();

  const handleBulkImport = async (file: File) => {
    const result = await bulkImport.submit({
      file,
      marketplace: "amazon",
      options: { skipDuplicates: true },
    });

    if (result) {
      console.log(
        `Processed: ${result.processed}, Success: ${result.successful}, Failed: ${result.failed}`
      );
    }
  };
}
```

## Real-time Data

### Polling

```typescript
import { useApiPolling } from "@/hooks/useApi";

function RealTimeComponent() {
  const { data, loading, startPolling, stopPolling } = useApiPolling(
    () => apiClient.get("/dashboard/stats"),
    {
      interval: 5000, // Poll every 5 seconds
      enabled: true,
    }
  );

  return (
    <div>
      <button onClick={startPolling}>Start Polling</button>
      <button onClick={stopPolling}>Stop Polling</button>
      {/* Display data */}
    </div>
  );
}
```

## TypeScript Support

### Type Safety

All API responses are fully typed:

```typescript
import type { Product, ApiResponse, PaginatedResponse } from "@/types";

// Typed API call
const response: ApiResponse<Product> = await apiClient.get("/products/1");

// Typed hook
const { data } = useApi<Product>(() => apiClient.get("/products/1"));
// data is typed as Product | null
```

### Custom Types

Define custom types for your API responses:

```typescript
interface CustomResponse {
  customField: string;
  data: any[];
}

const { data } = useApi<CustomResponse>(() =>
  apiClient.get("/custom-endpoint")
);
```

## Best Practices

### 1. Use Hooks for UI Components

```typescript
// ✅ Good - Use hooks for UI components
function ProductList() {
  const products = useProducts();
  // Component logic...
}

// ❌ Avoid - Direct API calls in components
function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    apiClient.get("/products").then((response) => {
      setProducts(response.data);
    });
  }, []);
}
```

### 2. Handle Loading and Error States

```typescript
function MyComponent() {
  const { data, loading, error } = useProducts();

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;

  return <div>{/* Render data */}</div>;
}
```

### 3. Use Form Hooks for Form Submissions

```typescript
function ProductForm() {
  const createProduct = useCreateProduct();

  const handleSubmit = async (formData) => {
    const result = await createProduct.submit(formData);
    if (result) {
      // Handle success
      navigate("/products");
    }
  };
}
```

### 4. Implement Proper Error Boundaries

```typescript
class ApiErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />;
    }

    return this.props.children;
  }
}
```

## Troubleshooting

### Common Issues

1. **Token not being sent**

   - Check if `apiClient.setAuthToken()` was called
   - Verify token is stored in sessionStorage

2. **401 errors not refreshing token**

   - Ensure refresh token endpoint is implemented
   - Check refresh token is stored correctly

3. **CORS errors**

   - Verify API server CORS configuration
   - Check `VITE_CORS_ORIGIN` environment variable

4. **Type errors**
   - Ensure all API response types are properly defined
   - Check TypeScript configuration

### Debug Mode

Enable debug logging:

```env
VITE_DEBUG=true
```

This will log all requests and responses to the console.

## Examples

See `/src/examples/ApiClientUsage.tsx` for comprehensive usage examples including:

- Basic API client usage
- Login forms
- Product lists with pagination
- File uploads
- Error handling
- Real-time data polling

## Migration Guide

### From Fetch to API Client

```typescript
// Before (using fetch)
const response = await fetch("/api/products", {
  headers: {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  },
});
const data = await response.json();

// After (using API client)
const { data } = await apiClient.get("/products");
```

### From Axios to API Client

```typescript
// Before (using Axios directly)
const response = await axios.get("/api/products", {
  headers: { Authorization: `Bearer ${token}` },
});

// After (using API client)
const { data } = await apiClient.get("/products");
```

The API client provides a more consistent, type-safe, and feature-rich interface compared to using Axios or fetch directly.
