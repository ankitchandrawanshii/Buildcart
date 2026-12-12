import React from 'react';
import { useStore } from '../../context/StoreContext';
import { Shield, Truck, Store, HardHat, Sparkles } from 'lucide-react';
import { UserRole } from '../../types';

export const DeviceBar: React.FC = () => {
  const { 
    userRole, 
    setUserRole, 
    activeView, 
    setActiveView,
    isBackendConnected
  } = useStore();

  const roleButtons: { role: UserRole; label: string; icon: React.ReactNode }[] = [
    { role: 'customer', label: 'Site Contractor', icon: <HardHat className="w-3.5 h-3.5" /> },
    { role: 'supplier', label: 'Supplier Hub', icon: <Store className="w-3.5 h-3.5" /> },
    { role: 'driver', label: 'Delivery Driver', icon: <Truck className="w-3.5 h-3.5" /> },
    { role: 'admin', label: 'Admin Portal', icon: <Shield className="w-3.5 h-3.5" /> }
  ];

  return (
    <aside aria-label="BuildKart Control Panel" className="sticky top-0 z-50 bg-[#0F2338] text-white border-b border-[#214467] px-3 sm:px-4 py-1.5 sm:py-2 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 text-xs">
        
        {/* Left: Brand & Live API Status */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 font-bold tracking-tight text-xs sm:text-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F28C28] animate-pulse"></span>
            <span className="text-[#F28C28]">BuildKart</span>
            <span className="text-gray-400 font-normal text-[11px] hidden sm:inline">| Construction Marketplace</span>
          </div>

          <div className="flex items-center gap-1.5 bg-[#16324F] px-2 py-0.5 sm:px-2.5 sm:py-1 rounded text-gray-300 text-[10px] sm:text-[11px] border border-blue-900/50">
            <span className={isBackendConnected ? "text-emerald-400 font-semibold" : "text-amber-400 font-semibold"}>
              ● {isBackendConnected ? 'API Connected' : 'Live Engine'}
            </span>
            <span className="text-gray-500 hidden md:inline">|</span>
            <span className="hidden md:inline text-gray-400">Auto-Fluid Responsive UI</span>
          </div>
        </div>

        {/* Center / Right: Quick Navigation Views */}
        <div className="flex items-center gap-2">
          {/* Quick Views (Tablet & Desktop) */}
          <div className="hidden md:flex items-center gap-1 text-[11px]">
            <button
              onClick={() => setActiveView('home')}
              className={`px-2.5 py-1 rounded transition-colors ${
                activeView === 'home' ? 'bg-white/20 text-white font-semibold' : 'text-gray-300 hover:text-white'
              }`}
            >
              Marketplace
            </button>
            <button
              onClick={() => setActiveView('catalog')}
              className={`px-2.5 py-1 rounded transition-colors ${
                activeView === 'catalog' ? 'bg-white/20 text-white font-semibold' : 'text-gray-300 hover:text-white'
              }`}
            >
              Catalog
            </button>
            <button
              onClick={() => setActiveView('comparison')}
              className={`px-2.5 py-1 rounded transition-colors ${
                activeView === 'comparison' ? 'bg-white/20 text-white font-semibold' : 'text-gray-300 hover:text-white'
              }`}
            >
              Comparison Hub
            </button>
            <button
              onClick={() => setActiveView('customer-orders')}
              className={`px-2.5 py-1 rounded transition-colors flex items-center gap-1 ${
                activeView === 'customer-orders' ? 'bg-[#159D80] text-white font-semibold' : 'text-emerald-400 hover:text-emerald-300'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              Live Order
            </button>
          </div>

          {/* Role selector dropdown/pills */}
          <div className="flex items-center gap-1 bg-[#16324F] p-0.5 rounded-lg border border-[#214467]">
            {roleButtons.map((r) => {
              const isSelected = userRole === r.role;
              return (
                <button
                  key={r.role}
                  onClick={() => {
                    setUserRole(r.role);
                    if (r.role === 'supplier') setActiveView('supplier-portal');
                    else if (r.role === 'driver') setActiveView('driver-portal');
                    else if (r.role === 'admin') setActiveView('admin-portal');
                    else if (r.role === 'customer') setActiveView('home');
                  }}
                  className={`flex items-center gap-1 px-1.5 sm:px-2 py-1 rounded text-[10px] sm:text-[11px] transition-all ${
                    isSelected
                      ? 'bg-[#159D80] text-white font-medium shadow-sm'
                      : 'text-gray-400 hover:text-gray-200'
                  }`}
                  title={`Switch active persona to ${r.label}`}
                >
                  {r.icon}
                  <span className="hidden sm:inline">{r.label}</span>
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </aside>
  );
};
