import React from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  Home, 
  Grid, 
  GitCompare, 
  Truck, 
  ShoppingCart 
} from 'lucide-react';

export const BottomNav: React.FC = () => {
  const { activeView, setActiveView, cartItemCount, setIsCartDrawerOpen } = useStore();

  const navItems = [
    { view: 'home', label: 'Home', icon: Home },
    { view: 'catalog', label: 'Shop', icon: Grid },
    { view: 'comparison', label: 'Compare', icon: GitCompare },
    { view: 'customer-orders', label: 'Track', icon: Truck, badge: 'Live' },
    { view: 'cart', label: 'Cart', icon: ShoppingCart, count: cartItemCount }
  ];

  return (
    <nav aria-label="Mobile Navigation" className="sticky bottom-0 z-40 bg-white border-t border-gray-200 shadow-lg px-2 py-1.5 flex items-center justify-around">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeView === item.view;

        return (
          <button
            key={item.label}
            onClick={() => {
              if (item.view === 'cart') {
                setIsCartDrawerOpen(true);
              } else {
                setActiveView(item.view as any);
              }
            }}
            className={`flex flex-col items-center justify-center py-1 px-2 relative transition-all ${
              isActive ? 'text-[#F28C28] font-bold' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            <div className="relative">
              <Icon className="w-5 h-5" />
              {item.count && item.count > 0 ? (
                <span className="absolute -top-1.5 -right-2 bg-[#F28C28] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {item.count}
                </span>
              ) : null}
              {item.badge ? (
                <span className="absolute -top-1 -right-2 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white animate-ping"></span>
              ) : null}
            </div>
            <span className="text-[10px] mt-0.5">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
