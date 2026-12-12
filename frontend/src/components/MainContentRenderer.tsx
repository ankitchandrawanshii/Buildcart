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
      return <SupplierDashboard />;
    case 'driver-portal':
      return <DeliveryDashboard />;
    case 'admin-portal':
      return <AdminDashboard />;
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
