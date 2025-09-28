import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type AxiosError,
  type InternalAxiosRequestConfig,
} from "axios";

// ----------------------
// API Response Types
// ----------------------
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
  status: number;
}

export interface ApiError {
  message: string;
  status: number;
  code?: string;
  details?: unknown;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

// ----------------------
// Refresh token response type
// ----------------------
interface RefreshTokenResponse {
  token: string;
  refreshToken: string;
}

// ----------------------
// API Client Configuration
// ----------------------
export interface ApiClientConfig {
  baseURL: string;
  timeout: number;
  retryAttempts: number;
  retryDelay: number;
  enableLogging: boolean;
}

const defaultConfig: ApiClientConfig = {
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3001/api",
  timeout: parseInt(import.meta.env.VITE_API_TIMEOUT || "10000", 10),
  retryAttempts: parseInt(import.meta.env.VITE_API_RETRY_ATTEMPTS || "3", 10),
  retryDelay: 1000,
  enableLogging: import.meta.env.VITE_DEBUG === "true",
};

// ----------------------
// ApiClient Class
// ----------------------
export class ApiClient {
  private client: AxiosInstance;
  private config: ApiClientConfig;
  private tokenStorageKey: string;
  private refreshTokenStorageKey: string;

  constructor(config: Partial<ApiClientConfig> = {}) {
    this.config = { ...defaultConfig, ...config };
    this.tokenStorageKey =
      import.meta.env.VITE_TOKEN_STORAGE_KEY || "mpulse_token";
    this.refreshTokenStorageKey =
      import.meta.env.VITE_REFRESH_TOKEN_KEY || "mpulse_refresh_token";

    this.client = this.createAxiosInstance();
    this.setupInterceptors();
  }

  // ----------------------
  // Axios instance creation
  // ----------------------
  private createAxiosInstance(): AxiosInstance {
    return axios.create({
      baseURL: this.config.baseURL,
      timeout: this.config.timeout,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });
  }

  // ----------------------
  // Interceptors
  // ----------------------
  private setupInterceptors(): void {
    // Request interceptor
    this.client.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        const token = this.getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        config.headers["X-Request-ID"] = this.generateRequestId();

        if (this.config.enableLogging) {
          console.log(
            `🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`,
            {
              headers: config.headers as Record<string, string>,
              data: config.data,
              params: config.params,
            }
          );
        }

        return config;
      },
      (error: AxiosError<ApiError>) => {
        if (this.config.enableLogging) {
          console.error("❌ Request Error:", error);
        }
        return Promise.reject(this.handleError(error));
      }
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response: AxiosResponse) => {
        if (this.config.enableLogging) {
          console.log(
            `✅ API Response: ${response.config.method?.toUpperCase()} ${
              response.config.url
            }`,
            {
              status: response.status,
              data: response.data,
            }
          );
        }
        return response;
      },
      async (error: AxiosError<ApiError>) => {
        const originalRequest = error.config as InternalAxiosRequestConfig & {
          _retry?: boolean;
        };

        // Handle 401 - try refreshing token
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;
          try {
            await this.refreshToken();
            const token = this.getToken();
            if (token) {
              originalRequest.headers.Authorization = `Bearer ${token}`;
            }
            return this.client(originalRequest);
          } catch {
            this.clearTokens();
            this.redirectToLogin();
            return Promise.reject(this.handleError(error));
          }
        }

        if (this.config.enableLogging) {
          console.error("❌ API Error:", {
            status: error.response?.status,
            message: error.message,
            data: error.response?.data,
            url: error.config?.url,
          });
        }

        return Promise.reject(this.handleError(error));
      }
    );
  }

  // ----------------------
  // Token management
  // ----------------------
  private getToken(): string | null {
    if (typeof window === "undefined") return null;
    return sessionStorage.getItem(this.tokenStorageKey);
  }

  private getRefreshToken(): string | null {
    if (typeof window === "undefined") return null;
    return sessionStorage.getItem(this.refreshTokenStorageKey);
  }

  private setTokens(token: string, refreshToken?: string): void {
    if (typeof window === "undefined") return;
    sessionStorage.setItem(this.tokenStorageKey, token);
    if (refreshToken) {
      sessionStorage.setItem(this.refreshTokenStorageKey, refreshToken);
    }
  }

  private clearTokens(): void {
    if (typeof window === "undefined") return;
    sessionStorage.removeItem(this.tokenStorageKey);
    sessionStorage.removeItem(this.refreshTokenStorageKey);
  }

  private async refreshToken(): Promise<void> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) throw new Error("No refresh token available");

    const response = await axios.post<RefreshTokenResponse>(
      `${this.config.baseURL}/auth/refresh`,
      { refreshToken }
    );

    const { token, refreshToken: newRefreshToken } = response.data;
    this.setTokens(token, newRefreshToken);
  }

  private redirectToLogin(): void {
    if (typeof window !== "undefined") {
      window.location.href = "/login";
    }
  }

  private generateRequestId(): string {
    return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // ----------------------
  // Error handler
  // ----------------------
  private handleError(error: AxiosError<ApiError>): ApiError {
    if (error.response?.data) return error.response.data;
    if (error.request) return { message: "Network error", status: 0 };
    return { message: error.message, status: 500 };
  }

  // ----------------------
  // Public API methods
  // ----------------------
  public async get<T>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const response = await this.client.get<T>(url, config);
    return { data: response.data, success: true, status: response.status };
  }

  public async post<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const response = await this.client.post<T>(url, data, config);
    return { data: response.data, success: true, status: response.status };
  }

  public async put<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const response = await this.client.put<T>(url, data, config);
    return { data: response.data, success: true, status: response.status };
  }

  public async patch<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const response = await this.client.patch<T>(url, data, config);
    return { data: response.data, success: true, status: response.status };
  }

  public async delete<T>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const response = await this.client.delete<T>(url, config);
    return { data: response.data, success: true, status: response.status };
  }

  // ----------------------
  // Utilities
  // ----------------------
  public setAuthToken(token: string): void {
    this.setTokens(token);
  }

  public clearAuthToken(): void {
    this.clearTokens();
  }

  public isAuthenticated(): boolean {
    return !!this.getToken();
  }

  public getBaseURL(): string {
    return this.config.baseURL;
  }

  public updateConfig(newConfig: Partial<ApiClientConfig>): void {
    this.config = { ...this.config, ...newConfig };
    this.client.defaults.baseURL = this.config.baseURL;
    this.client.defaults.timeout = this.config.timeout;
  }
}

// ----------------------
// Export default instance
// ----------------------
const apiClient = new ApiClient();
export default apiClient as ApiClient;
