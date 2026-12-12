export type DeviceMode = 'desktop' | 'tablet' | 'mobile' | 'triple';

export type ActiveView = 
  | 'home' 
  | 'catalog' 
  | 'product-detail' 
  | 'comparison' 
  | 'estimator'
  | 'checkout' 
  | 'customer-orders' 
  | 'supplier-portal' 
  | 'driver-portal' 
  | 'admin-portal';

export type UserRole = 'customer' | 'supplier' | 'driver' | 'admin';

export interface AuthUser {
  id: string;
  name: string;
  emailOrPhone: string;
  role: UserRole;
  phone?: string;
  gstin?: string;
}

export interface Category {
  id: string;
  name: string;
  tagline: string;
  image: string;
  itemCount: string;
  popularBrands: string[];
}

export interface SupplierQuote {
  supplierId: string;
  supplierName: string;
  isVerified: boolean;
  unitPrice: number;
  deliveryFee: number;
  distance: number; // in km
  deliveryWindow: string;
  rating: number;
  reviewCount: number;
  minOrderQty: number;
  availableQty: number;
  tag?: 'Best Value' | 'Lowest Price' | 'Fastest Delivery' | 'Top Supplier';
  deliveryType: 'Platform Truck' | 'Supplier Self' | 'Both Available';
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  mrp: number;
  unit: string; // e.g. "per bag", "per tonne", "per pc", "per cft", "per litre"
  image: string;
  gallery?: string[];
  supplierId: string;
  supplierName: string;
  supplierDistance: number;
  supplierRating: number;
  supplierReviewCount: number;
  isVerifiedSupplier: boolean;
  stock: number;
  moq: number; // minimum order quantity
  estimatedDelivery: string;
  deliveryType: 'platform' | 'supplier' | 'both';
  deliveryFee: number;
  rating: number;
  reviewsCount: number;
  specs: Record<string, string>;
  description: string;
  isTrending?: boolean;
  isQuickDelivery?: boolean;
  quotes?: SupplierQuote[];
}

export interface Supplier {
  id: string;
  name: string;
  rating: number;
  reviewCount: number;
  distance: number;
  location: string;
  isVerified: boolean;
  image: string;
  categories: string[];
  deliveryWindow: string;
  deliveryMethod: string;
  minOrder: string;
  activeFleet: string;
  openOrdersCount: number;
  totalRevenue: string;
  inventoryCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSupplierId: string;
  selectedDeliveryMethod: 'platform' | 'supplier';
}

export interface Order {
  id: string;
  createdAt: string;
  siteAddress: string;
  siteContact: string;
  items: CartItem[];
  status: 'placed' | 'confirmed' | 'preparing' | 'dispatched' | 'delivered';
  subtotal: number;
  deliveryFee: number;
  taxGst: number;
  total: number;
  paymentMethod: string;
  estimatedArrival: string;
  driverName?: string;
  driverPhone?: string;
  vehicleNumber?: string;
  vehicleType?: string;
  deliveryOtp?: string;
  timeline: {
    status: string;
    time: string;
    done: boolean;
    description: string;
  }[];
}

export interface ContractorReview {
  id: string;
  author: string;
  role: string;
  project: string;
  rating: number;
  content: string;
  date: string;
  verifiedSite: string;
  avatar: string;
}

export interface SiteMaterialEstimate {
  builtUpAreaSqFt: number;
  constructionQuality: 'Economy' | 'Standard' | 'Premium';
  cementBags: number;
  steelTonnes: number;
  sandCft: number;
  bricksPieces: number;
  paintLitres: number;
  estimatedBudgetMin: number;
  estimatedBudgetMax: number;
}
