import { Product, Supplier, Order } from '../types';
import { PRODUCTS, SUPPLIERS, CATEGORIES, DEFAULT_ACTIVE_ORDER } from '../data/mockData';

const rawApiUrl = (import.meta.env.VITE_API_URL as string | undefined)?.trim();
const API_BASE = rawApiUrl
  ? rawApiUrl.replace(/\/+$/, '').endsWith('/api')
    ? rawApiUrl.replace(/\/+$/, '')
    : `${rawApiUrl.replace(/\/+$/, '')}/api`
  : '/api';

async function fetchJson<T>(url: string, options?: RequestInit, fallback?: T): Promise<T> {
  try {
    const token = typeof window !== 'undefined' ? localStorage.getItem('buildkart_token') : null;
    const res = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options?.headers || {})
      }
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      const err: any = new Error(data?.message || `API error ${res.status}: ${res.statusText}`);
      err.status = res.status;
      throw err;
    }
    return data as T;
  } catch (err) {
    if (fallback !== undefined) {
      console.warn(`[API Fallback] ${url} failed, using local fallback state:`, err);
      return fallback;
    }
    throw err;
  }
}

export const api = {
  // Health
  checkHealth: async () => {
    return fetchJson<{ status: string; service: string }>(`${API_BASE}/health`, undefined, {
      status: 'offline-mode',
      service: 'BuildKart (Local Fallback)'
    });
  },

  // Products
  getProducts: async (params?: {
    category?: string | null;
    brand?: string;
    search?: string;
    maxDistance?: number;
    inStock?: boolean;
    sort?: string;
  }): Promise<{ products: Product[]; count: number }> => {
    const query = new URLSearchParams();
    if (params?.category && params.category !== 'all') query.set('category', params.category);
    if (params?.brand && params.brand !== 'all') query.set('brand', params.brand);
    if (params?.search) query.set('search', params.search);
    if (params?.maxDistance) query.set('maxDistance', params.maxDistance.toString());
    if (params?.inStock) query.set('inStock', 'true');
    if (params?.sort) query.set('sort', params.sort);

    const url = `${API_BASE}/products${query.toString() ? `?${query.toString()}` : ''}`;
    return fetchJson<{ products: Product[]; count: number }>(
      url,
      undefined,
      { products: PRODUCTS, count: PRODUCTS.length }
    );
  },

  getProductById: async (id: string): Promise<Product | null> => {
    const fallback = PRODUCTS.find(p => p.id === id) || null;
    const res = await fetchJson<{ success: boolean; product: Product }>(
      `${API_BASE}/products/${id}`,
      undefined,
      { success: true, product: fallback as Product }
    );
    return res.product;
  },

  createProduct: async (productData: Partial<Product>): Promise<Product> => {
    const res = await fetchJson<{ success: boolean; product: Product }>(
      `${API_BASE}/products`,
      {
        method: 'POST',
        body: JSON.stringify(productData)
      }
    );
    return res.product;
  },

  // Categories
  getCategories: async () => {
    return fetchJson<{ success: boolean; categories: typeof CATEGORIES }>(
      `${API_BASE}/categories`,
      undefined,
      { success: true, categories: CATEGORIES }
    );
  },

  // Suppliers
  getSuppliers: async (maxDistance?: number) => {
    const url = `${API_BASE}/suppliers${maxDistance ? `?maxDistance=${maxDistance}` : ''}`;
    return fetchJson<{ success: boolean; count: number; suppliers: Supplier[] }>(
      url,
      undefined,
      { success: true, count: SUPPLIERS.length, suppliers: SUPPLIERS }
    );
  },

  updateSupplierSettings: async (supplierId: string, settings: {
    deliveryRadius?: number;
    flatFreightFee?: number;
    supplierDeliveryEnabled?: boolean;
  }) => {
    return fetchJson<{ success: boolean; supplier: Supplier }>(
      `${API_BASE}/suppliers/${supplierId}/settings`,
      {
        method: 'PUT',
        body: JSON.stringify(settings)
      }
    );
  },

  // Quotes & Comparison
  compareQuotes: async (productId: string, quantity: number) => {
    return fetchJson<{
      success: boolean;
      productId: string;
      productName: string;
      simulatedQty: number;
      quotes: any[];
    }>(
      `${API_BASE}/quotes/compare`,
      {
        method: 'POST',
        body: JSON.stringify({ productId, quantity })
      }
    );
  },

  requestBulkQuote: async (data: {
    contractorName: string;
    phone: string;
    materialName: string;
    quantity: string;
    siteLocation: string;
  }) => {
    return fetchJson<{ success: boolean; message: string; quoteRequest: any }>(
      `${API_BASE}/quotes/request-bulk`,
      {
        method: 'POST',
        body: JSON.stringify(data)
      }
    );
  },

  // Orders
  getOrders: async (): Promise<Order[]> => {
    const res = await fetchJson<{ success: boolean; orders: Order[] }>(
      `${API_BASE}/orders`,
      undefined,
      { success: true, orders: [DEFAULT_ACTIVE_ORDER] }
    );
    return res.orders;
  },

  createOrder: async (orderData: Partial<Order>): Promise<Order> => {
    const res = await fetchJson<{ success: boolean; order: Order }>(
      `${API_BASE}/orders`,
      {
        method: 'POST',
        body: JSON.stringify(orderData)
      }
    );
    return res.order;
  },

  updateOrderStatus: async (orderId: string, status?: string): Promise<Order> => {
    const res = await fetchJson<{ success: boolean; order: Order }>(
      `${API_BASE}/orders/${orderId}/status`,
      {
        method: 'PATCH',
        body: JSON.stringify({ status })
      }
    );
    return res.order;
  },

  // Driver Fleet
  getDriverTrip: async () => {
    return fetchJson<{ success: boolean; trip: any }>(`${API_BASE}/driver/trip`);
  },

  updateDriverTelemetry: async (telemetry: { progressPercent?: number; speedKmH?: number; etaMinutes?: number; status?: string }) => {
    return fetchJson<{ success: boolean; trip: any }>(
      `${API_BASE}/driver/telemetry`,
      {
        method: 'POST',
        body: JSON.stringify(telemetry)
      }
    );
  },

  verifyDriverOtp: async (otp: string, photoCaptured = false) => {
    return fetchJson<{ success: boolean; message: string; trip: any }>(
      `${API_BASE}/driver/verify-otp`,
      {
        method: 'POST',
        body: JSON.stringify({ otp, photoCaptured })
      }
    );
  },

  // Admin Oversight
  getAdminMetrics: async () => {
    return fetchJson<{ success: boolean; metrics: any }>(`${API_BASE}/admin/metrics`);
  },

  getPendingSuppliers: async () => {
    return fetchJson<{ success: boolean; count: number; pendingSuppliers: any[] }>(
      `${API_BASE}/admin/pending-suppliers`
    );
  },

  approveSupplier: async (id: string) => {
    return fetchJson<{ success: boolean; message: string }>(
      `${API_BASE}/admin/suppliers/${id}/approve`,
      { method: 'POST' }
    );
  },

  rejectSupplier: async (id: string) => {
    return fetchJson<{ success: boolean; message: string }>(
      `${API_BASE}/admin/suppliers/${id}/reject`,
      { method: 'POST' }
    );
  },

  // Civil Estimator
  calculateEstimate: async (areaSqFt: number, grade: 'Standard' | 'Premium') => {
    return fetchJson<{ success: boolean; calculation: any }>(
      `${API_BASE}/estimator/calculate`,
      {
        method: 'POST',
        body: JSON.stringify({ areaSqFt, grade })
      }
    );
  },

  // Auth
  login: async (emailOrPhone: string, password: string) => {
    return fetchJson<{ success: boolean; token: string; user: any; message: string }>(
      `${API_BASE}/auth/login`,
      {
        method: 'POST',
        body: JSON.stringify({ emailOrPhone, password })
      }
    );
  },

  register: async (data: {
    name: string;
    emailOrPhone: string;
    password: string;
    role: string;
    phone?: string;
    gstin?: string;
  }) => {
    return fetchJson<{ success: boolean; token: string; user: any; message: string }>(
      `${API_BASE}/auth/register`,
      {
        method: 'POST',
        body: JSON.stringify(data)
      }
    );
  },

  getMe: async () => {
    return fetchJson<{ success: boolean; user: any }>(`${API_BASE}/auth/me`);
  }
};
