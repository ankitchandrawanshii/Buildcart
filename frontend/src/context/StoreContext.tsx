import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, Order, DeviceMode, ActiveView, UserRole, Supplier, Category, AuthUser } from '../types';
import { PRODUCTS, SUPPLIERS, CATEGORIES, DEFAULT_ACTIVE_ORDER } from '../data/mockData';
import { api } from '../services/api';

interface StoreContextType {
  deviceMode: DeviceMode;
  setDeviceMode: (mode: DeviceMode) => void;
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  selectedCategory: string | null;
  setSelectedCategory: (cat: string | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedLocation: string;
  setSelectedLocation: (loc: string) => void;
  deliveryRadius: number;
  setDeliveryRadius: (km: number) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  // Auth state
  currentUser: AuthUser | null;
  authToken: string | null;
  authPromptReason: string | null;
  authDefaultRole: UserRole;
  loginUser: (user: AuthUser, token: string) => void;
  logoutUser: () => void;
  openAuthModal: (reason?: string, preferredRole?: UserRole) => void;
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, supplierId?: string, deliveryMethod?: 'platform' | 'supplier') => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartItemCount: number;
  cartDeliveryFee: number;
  cartTax: number;
  cartGrandTotal: number;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  activeOrder: Order;
  setActiveOrder: React.Dispatch<React.SetStateAction<Order>>;
  activeProductModal: Product | null;
  setActiveProductModal: (prod: Product | null) => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  showToast: (message: string) => void;
  toastMessage: string | null;
  // Backend data & status
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  suppliers: Supplier[];
  categories: Category[];
  refreshData: () => Promise<void>;
  isBackendConnected: boolean;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const TOKEN_KEY = 'buildkart_token';
const USER_KEY = 'buildkart_user';

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [deviceMode, setDeviceMode] = useState<DeviceMode>('desktop');
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedLocation, setSelectedLocation] = useState<string>('Site #42, Indiranagar, Bengaluru / 560038');
  const [deliveryRadius, setDeliveryRadius] = useState<number>(10);
  const [userRole, setUserRole] = useState<UserRole>('customer');
  const [activeOrder, setActiveOrder] = useState<Order>(DEFAULT_ACTIVE_ORDER);
  const [activeProductModal, setActiveProductModal] = useState<Product | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authPromptReason, setAuthPromptReason] = useState<string | null>(null);
  const [authDefaultRole, setAuthDefaultRole] = useState<UserRole>('customer');
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Auth state restored from localStorage
  const [authToken, setAuthToken] = useState<string | null>(() => {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  });
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  // Live state from backend
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [suppliers, setSuppliers] = useState<Supplier[]>(SUPPLIERS);
  const [categories, setCategories] = useState<Category[]>(CATEGORIES);
  const [isBackendConnected, setIsBackendConnected] = useState<boolean>(false);

  const [cart, setCart] = useState<CartItem[]>([
    {
      product: PRODUCTS[0],
      quantity: 50,
      selectedSupplierId: 'sup-1',
      selectedDeliveryMethod: 'platform'
    },
    {
      product: PRODUCTS[7],
      quantity: 4,
      selectedSupplierId: 'sup-1',
      selectedDeliveryMethod: 'platform'
    }
  ]);

  const [wishlist, setWishlist] = useState<string[]>(['prod-1', 'prod-2']);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const loginUser = (user: AuthUser, token: string) => {
    setCurrentUser(user);
    setAuthToken(token);
    setUserRole(user.role);
    setAuthPromptReason(null);
    try {
      localStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    } catch {}
  };

  const logoutUser = () => {
    setCurrentUser(null);
    setAuthToken(null);
    setUserRole('customer');
    try {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    } catch {}
    if (['supplier-portal', 'driver-portal', 'admin-portal'].includes(activeView)) {
      setActiveView('home');
    }
    showToast('Signed out successfully');
  };

  const openAuthModal = (reason?: string, preferredRole: UserRole = 'customer') => {
    setAuthPromptReason(reason || null);
    setAuthDefaultRole(preferredRole);
    setIsAuthModalOpen(true);
  };

  const refreshData = async () => {
    try {
      const health = await api.checkHealth();
      if (health.status === 'online') {
        setIsBackendConnected(true);
        const [prodRes, supRes, catRes, orderRes] = await Promise.all([
          api.getProducts(),
          api.getSuppliers(),
          api.getCategories(),
          api.getOrders()
        ]);
        if (prodRes?.products) setProducts(prodRes.products);
        if (supRes?.suppliers) setSuppliers(supRes.suppliers);
        if (catRes?.categories) setCategories(catRes.categories);
        if (orderRes && orderRes.length > 0) setActiveOrder(orderRes[0]);

        // Verify persisted auth session if token exists
        const storedToken = localStorage.getItem(TOKEN_KEY);
        if (storedToken) {
          try {
            const meRes = await api.getMe();
            if (meRes?.user) {
              setCurrentUser(meRes.user);
              setUserRole(meRes.user.role);
            }
          } catch (err: any) {
            if (err?.status === 401 || err?.status === 403) {
              localStorage.removeItem(TOKEN_KEY);
              localStorage.removeItem(USER_KEY);
              setCurrentUser(null);
              setAuthToken(null);
            }
          }
        }
      } else {
        setIsBackendConnected(false);
      }
    } catch {
      setIsBackendConnected(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  const addToCart = (
    product: Product,
    quantity = 1,
    supplierId?: string,
    deliveryMethod: 'platform' | 'supplier' = 'platform'
  ) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          product,
          quantity: Math.max(quantity, product.moq || 1),
          selectedSupplierId: supplierId || product.supplierId,
          selectedDeliveryMethod: deliveryMethod
        }
      ];
    });
    showToast(`Added ${quantity} ${product.unit} of ${product.name} to cart`);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    showToast('Item removed from cart');
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        showToast('Removed from site wishlist');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Saved to site wishlist');
        return [...prev, productId];
      }
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartDeliveryFee = cart.length > 0 ? 450 : 0;
  const cartTax = Math.round(cartTotal * 0.18);
  const cartGrandTotal = cartTotal + cartDeliveryFee + cartTax;

  return (
    <StoreContext.Provider
      value={{
        deviceMode,
        setDeviceMode,
        activeView,
        setActiveView,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        selectedLocation,
        setSelectedLocation,
        deliveryRadius,
        setDeliveryRadius,
        userRole,
        setUserRole,
        currentUser,
        authToken,
        authPromptReason,
        authDefaultRole,
        loginUser,
        logoutUser,
        openAuthModal,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartTotal,
        cartItemCount,
        cartDeliveryFee,
        cartTax,
        cartGrandTotal,
        wishlist,
        toggleWishlist,
        isWishlisted,
        activeOrder,
        setActiveOrder,
        activeProductModal,
        setActiveProductModal,
        isAuthModalOpen,
        setIsAuthModalOpen,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        showToast,
        toastMessage,
        products,
        setProducts,
        suppliers,
        categories,
        refreshData,
        isBackendConnected
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
