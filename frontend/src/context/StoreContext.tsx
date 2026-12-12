import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import { useUser, useAuth, useClerk } from '@clerk/react';
import { Product, CartItem, Order, DeviceMode, ActiveView, UserRole, Supplier, Category, AuthUser } from '../types';
import { PRODUCTS, SUPPLIERS, CATEGORIES, DEFAULT_ACTIVE_ORDER } from '../data/mockData';
import { api, setAuthTokenGetter } from '../services/api';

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
  // Clerk Auth state
  currentUser: AuthUser | null;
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
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  suppliers: Supplier[];
  categories: Category[];
  refreshData: () => Promise<void>;
  isBackendConnected: boolean;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user: clerkUser, isSignedIn } = useUser();
  const { getToken, signOut } = useAuth();
  const { openSignIn } = useClerk();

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
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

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

  useEffect(() => {
    setAuthTokenGetter(async () => {
      try {
        return await getToken();
      } catch {
        return null;
      }
    });
  }, [getToken]);

  const currentUser: AuthUser | null = useMemo(() => {
    if (!isSignedIn || !clerkUser) return null;
    const fullName = `${clerkUser.firstName || ''} ${clerkUser.lastName || ''}`.trim();
    return {
      id: clerkUser.id,
      name: fullName || clerkUser.username || clerkUser.primaryEmailAddress?.emailAddress?.split('@')[0] || 'BuildKart Customer',
      emailOrPhone:
        clerkUser.primaryEmailAddress?.emailAddress ||
        clerkUser.primaryPhoneNumber?.phoneNumber ||
        '',
      role: 'customer'
    };
  }, [isSignedIn, clerkUser]);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const logoutUser = async () => {
    try {
      await signOut();
      showToast('Signed out successfully');
    } catch {}
  };

  const openAuthModal = (reason?: string) => {
    if (reason) showToast(reason);
    openSignIn();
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
