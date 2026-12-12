import React from 'react';
import { useStore } from '../context/StoreContext';
import { HeroSection } from './home/HeroSection';
import { CategoryGrid } from './home/CategoryGrid';
import { TrendingProducts } from './home/TrendingProducts';
import { NearbySuppliers } from './home/NearbySuppliers';
import { CostEstimator } from './home/CostEstimator';
import { ProductCatalog } from './shop/ProductCatalog';
import { SupplierComparisonView } from './supplier/SupplierComparisonView';
import { CustomerDashboard } from './dashboards/CustomerDashboard';
import { SupplierDashboard } from './dashboards/SupplierDashboard';
import { DeliveryDashboard } from './dashboards/DeliveryDashboard';
import { AdminDashboard } from './dashboards/AdminDashboard';
import { Lock, ArrowLeft, LogIn } from 'lucide-react';
import { UserRole } from '../types';

const ProtectedPortal: React.FC<{
  allowedRoles: UserRole[];
  preferredRole: UserRole;
  portalName: string;
  children: React.ReactNode;
}> = ({ allowedRoles, preferredRole, portalName, children }) => {
  const { currentUser, openAuthModal, setActiveView } = useStore();

  if (currentUser && allowedRoles.includes(currentUser.role)) {
    return <>{children}</>;
  }

  return (
    <div className="py-12 px-4 sm:px-6 max-w-lg mx-auto">
      <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-lg text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-orange-50 text-[#F28C28] mx-auto flex items-center justify-center border border-orange-200">
          <Lock className="w-7 h-7" />
        </div>
        <div>
          <h2 className="text-xl font-black text-[#16324F]">Sign In Required</h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            {currentUser
              ? `You are signed in as "${currentUser.role}". Please sign in with a ${preferredRole} account to access the ${portalName}.`
              : `Please sign in with a verified ${preferredRole} account to access the ${portalName}.`}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
          <button
            onClick={() => openAuthModal(`Sign in as ${preferredRole} to access ${portalName}.`, preferredRole)}
            className="flex-1 bg-[#F28C28] hover:bg-[#D87518] text-white py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign In to {portalName}</span>
          </button>

          <button
            onClick={() => setActiveView('home')}
            className="px-4 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back Home</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export const MainContentRenderer: React.FC<{ isMobileView?: boolean }> = () => {
  const { activeView, setActiveView } = useStore();

  switch (activeView) {
    case 'catalog':
      return <ProductCatalog />;
    case 'comparison':
      return <SupplierComparisonView />;
    case 'estimator':
      return (
        <div className="py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-2">
            <button
              onClick={() => setActiveView('home')}
              className="text-xs font-bold text-[#16324F] hover:text-[#F28C28] flex items-center gap-1"
            >
              ← Back to Home
            </button>
          </div>
          <CostEstimator />
        </div>
      );
    case 'customer-orders':
      return <CustomerDashboard />;
    case 'supplier-portal':
      return (
        <ProtectedPortal allowedRoles={['supplier', 'admin']} preferredRole="supplier" portalName="Supplier Portal">
          <SupplierDashboard />
        </ProtectedPortal>
      );
    case 'driver-portal':
      return (
        <ProtectedPortal allowedRoles={['driver', 'admin']} preferredRole="driver" portalName="Driver App">
          <DeliveryDashboard />
        </ProtectedPortal>
      );
    case 'admin-portal':
      return (
        <ProtectedPortal allowedRoles={['admin']} preferredRole="admin" portalName="Admin Console">
          <AdminDashboard />
        </ProtectedPortal>
      );
    case 'home':
    default:
      return (
        <div className="space-y-2">
          <HeroSection />
          <CategoryGrid />
          <TrendingProducts />
          <NearbySuppliers />
        </div>
      );
  }
};
