import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  MapPin, 
  Search, 
  ShoppingCart, 
  HardHat, 
  ChevronDown,
  User,
  Store,
  Truck,
  Shield,
  Calculator,
  LogOut
} from 'lucide-react';

export const MobileHeader: React.FC = () => {
  const { 
    selectedLocation, 
    setSelectedLocation,
    searchQuery, 
    setSearchQuery,
    cartItemCount,
    setIsCartDrawerOpen,
    openAuthModal,
    currentUser,
    logoutUser,
    setActiveView
  } = useStore();

  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const sites = [
    'Site #42, Indiranagar, Bengaluru / 560038',
    'Prestige Tech Park Site #12, Marathahalli / 560103',
    'Sobha Royal Heights Gate 2, Whitefield / 560066',
    'Sarjapur Villa Enclave Lot 88 / 562125'
  ];

  const userInitials = currentUser?.name
    ? currentUser.name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
    : '';

  return (
    <header className="w-full bg-[#16324F] text-white sticky top-0 z-40 shadow-md">
      {/* Top row: Brand, Location, Account & Cart */}
      <div className="px-3 py-2 flex items-center justify-between gap-2 border-b border-blue-900/40">
        <div className="flex items-center gap-2.5 min-w-0">
          <button 
            onClick={() => setActiveView('home')}
            className="flex items-center gap-1.5 text-left shrink-0"
          >
            <div className="w-7 h-7 rounded-lg bg-[#F28C28] flex items-center justify-center text-white shadow-sm">
              <HardHat className="w-4 h-4" />
            </div>
            <span className="text-base font-black tracking-tight text-white">
              Build<span className="text-[#F28C28]">Kart</span>
            </span>
          </button>

          <button 
            onClick={() => { setIsLocationOpen(!isLocationOpen); setIsMenuOpen(false); }}
            className="flex items-center gap-1 bg-[#214467]/70 px-2 py-1 rounded-lg text-[11px] truncate max-w-[135px]"
          >
            <MapPin className="w-3 h-3 text-[#F28C28] shrink-0" />
            <span className="truncate text-gray-100">
              {selectedLocation.split(',')[1]?.trim() || 'Indiranagar'}
            </span>
            <ChevronDown className="w-3 h-3 text-gray-400 shrink-0" />
          </button>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {currentUser ? (
            <button
              onClick={() => { setIsMenuOpen(!isMenuOpen); setIsLocationOpen(false); }}
              className="px-2 py-1 rounded-lg bg-[#159D80] text-white text-[11px] font-extrabold"
              title="Account Menu"
            >
              {userInitials}
            </button>
          ) : (
            <button
              onClick={() => { setIsMenuOpen(!isMenuOpen); setIsLocationOpen(false); }}
              className="p-1.5 rounded-lg bg-[#214467] text-gray-200"
              title="Sign In & Menu"
            >
              <User className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={() => setIsCartDrawerOpen(true)}
            className="relative p-1.5 rounded-lg bg-[#F28C28] text-white flex items-center justify-center"
            title="Cart"
          >
            <ShoppingCart className="w-4 h-4" />
            {cartItemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#0F2338] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold border border-white">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Location Dropdown */}
      {isLocationOpen && (
        <div className="bg-white text-gray-800 p-2.5 text-xs border-b border-gray-200 shadow-xl space-y-1">
          <div className="font-bold text-gray-500 text-[10px] px-1 uppercase">Deliver to:</div>
          {sites.map((site, idx) => (
            <button
              key={idx}
              onClick={() => {
                setSelectedLocation(site);
                setIsLocationOpen(false);
              }}
              className={`w-full text-left p-2 rounded-lg text-xs flex items-center gap-2 ${
                selectedLocation === site ? 'bg-orange-50 text-[#F28C28] font-bold' : 'hover:bg-gray-100'
              }`}
            >
              <MapPin className="w-3.5 h-3.5 text-[#F28C28] shrink-0" />
              <span className="truncate">{site}</span>
            </button>
          ))}
        </div>
      )}

      {/* Account & Quick Access Menu */}
      {isMenuOpen && (
        <div className="bg-white text-gray-800 p-2.5 text-xs border-b border-gray-200 shadow-xl space-y-1">
          {currentUser ? (
            <div className="p-2 bg-gray-50 rounded-lg border border-gray-100 mb-1">
              <div className="font-bold text-[#16324F]">{currentUser.name}</div>
              <div className="text-[11px] text-gray-500">{currentUser.emailOrPhone} • <span className="capitalize font-semibold text-emerald-700">{currentUser.role}</span></div>
            </div>
          ) : (
            <button
              onClick={() => { setIsMenuOpen(false); openAuthModal(); }}
              className="w-full text-left p-2 rounded-lg hover:bg-orange-50 font-bold text-[#16324F] flex items-center gap-2"
            >
              <User className="w-4 h-4 text-[#F28C28]" />
              <span>Sign In / Register</span>
            </button>
          )}
          <button
            onClick={() => { setIsMenuOpen(false); setActiveView('estimator'); }}
            className="w-full text-left p-2 rounded-lg hover:bg-gray-100 font-semibold flex items-center gap-2"
          >
            <Calculator className="w-4 h-4 text-emerald-600" />
            <span>Material Calculator</span>
          </button>
          <div className="border-t border-gray-100 pt-1 mt-1 text-[10px] font-bold text-gray-400 px-2 uppercase">
            Partner Portals
          </div>
          <button
            onClick={() => { setIsMenuOpen(false); setActiveView('supplier-portal'); }}
            className="w-full text-left p-2 rounded-lg hover:bg-gray-100 flex items-center gap-2"
          >
            <Store className="w-4 h-4 text-[#F28C28]" />
            <span>Supplier Portal</span>
          </button>
          <button
            onClick={() => { setIsMenuOpen(false); setActiveView('driver-portal'); }}
            className="w-full text-left p-2 rounded-lg hover:bg-gray-100 flex items-center gap-2"
          >
            <Truck className="w-4 h-4 text-blue-600" />
            <span>Driver App</span>
          </button>
          <button
            onClick={() => { setIsMenuOpen(false); setActiveView('admin-portal'); }}
            className="w-full text-left p-2 rounded-lg hover:bg-gray-100 flex items-center gap-2"
          >
            <Shield className="w-4 h-4 text-purple-600" />
            <span>Admin Console</span>
          </button>
          {currentUser && (
            <button
              onClick={() => { setIsMenuOpen(false); logoutUser(); }}
              className="w-full text-left p-2 rounded-lg hover:bg-red-50 text-red-600 font-bold flex items-center gap-2 border-t border-gray-100 mt-1 pt-2"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          )}
        </div>
      )}

      {/* Search Bar */}
      <div className="px-3 py-2 bg-[#16324F]">
        <div className="flex items-center bg-white rounded-xl overflow-hidden shadow-inner">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && setActiveView('catalog')}
            placeholder="Search cement, steel, bricks, sand..."
            className="w-full px-3 py-2 text-xs text-gray-800 placeholder-gray-400 focus:outline-none"
          />
          <button
            onClick={() => setActiveView('catalog')}
            className="bg-[#F28C28] text-white px-3.5 py-2"
          >
            <Search className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
