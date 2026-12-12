import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  MapPin, 
  Search, 
  ShoppingCart, 
  User, 
  ChevronDown, 
  HardHat, 
  Truck, 
  Home,
  Grid,
  Calculator,
  GitCompare,
  Store,
  Shield,
  LogOut
} from 'lucide-react';

export const Header: React.FC = () => {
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
    activeView,
    setActiveView,
    setSelectedCategory
  } = useStore();

  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);

  const popularSites = [
    'Site #42, Indiranagar, Bengaluru / 560038',
    'Prestige Tech Park Site #12, Marathahalli / 560103',
    'Sobha Royal Heights Gate 2, Whitefield / 560066',
    'Sarjapur Villa Enclave Lot 88 / 562125',
    'Hebbal Flyover Commercial Site #4 / 560024'
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveView('catalog');
  };

  const navTabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'catalog', label: 'All Materials', icon: Grid },
    { id: 'comparison', label: 'Compare Prices', icon: GitCompare },
    { id: 'estimator', label: 'Calculator', icon: Calculator },
    { id: 'customer-orders', label: 'Track Order', icon: Truck, live: true }
  ] as const;

  const userInitials = currentUser?.name
    ? currentUser.name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
    : '';

  return (
    <header className="w-full bg-[#16324F] text-white shadow-md">
      {/* Main Bar */}
      <div className="py-3 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Logo & Delivery Location */}
          <div className="flex items-center gap-4 lg:gap-6 shrink-0">
            <button 
              onClick={() => { setActiveView('home'); setSelectedCategory(null); }}
              className="flex items-center gap-2.5 text-left focus:outline-none group"
            >
              <div className="w-9 h-9 rounded-xl bg-[#F28C28] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                <HardHat className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-black tracking-tight text-white">
                  Build<span className="text-[#F28C28]">Kart</span>
                </span>
              </div>
            </button>

            {/* Simple Location Selector */}
            <div className="relative">
              <button
                onClick={() => setIsLocationDropdownOpen(!isLocationDropdownOpen)}
                className="flex items-center gap-2 bg-[#214467]/70 hover:bg-[#214467] px-3 py-2 rounded-xl text-left border border-blue-400/20 transition-all text-xs"
              >
                <MapPin className="w-4 h-4 text-[#F28C28] shrink-0" />
                <div className="max-w-[160px] hidden lg:block">
                  <div className="text-[10px] text-gray-300 leading-none">Deliver to</div>
                  <div className="font-semibold text-white truncate text-xs mt-0.5">
                    {selectedLocation.split(',')[1]?.trim() || selectedLocation.split(',')[0]}
                  </div>
                </div>
                <span className="lg:hidden font-semibold text-white">Location</span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400 shrink-0" />
              </button>

              {isLocationDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-72 bg-white text-gray-800 rounded-2xl shadow-2xl border border-gray-200 z-50 p-2.5 space-y-1">
                  <div className="text-[11px] font-bold text-[#16324F] px-2 py-1">
                    Choose Delivery Location
                  </div>
                  {popularSites.map((site, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setSelectedLocation(site);
                        setIsLocationDropdownOpen(false);
                      }}
                      className={`w-full text-left p-2 rounded-xl text-xs transition-colors flex items-start gap-2 ${
                        selectedLocation === site ? 'bg-orange-50 text-[#F28C28] font-bold' : 'hover:bg-gray-100 text-gray-700'
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#F28C28] shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{site}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Clean Search Bar */}
          <form 
            onSubmit={handleSearchSubmit} 
            className="flex-1 max-w-xl flex items-center bg-white rounded-xl overflow-hidden shadow-inner"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cement, steel, sand, bricks, paint..."
              className="w-full px-4 py-2.5 text-xs sm:text-sm text-gray-800 placeholder-gray-400 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-[#F28C28] hover:bg-[#D87518] text-white px-4 py-2.5 flex items-center justify-center transition-colors font-semibold text-xs gap-1.5"
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">Search</span>
            </button>
          </form>

          {/* Right: Account Dropdown & Cart */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="relative">
              {currentUser ? (
                <button
                  onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-[#214467]/80 hover:bg-[#214467] border border-blue-400/20 transition-colors text-xs font-semibold"
                >
                  <div className="w-7 h-7 rounded-lg bg-[#159D80] text-white flex items-center justify-center font-extrabold text-[11px]">
                    {userInitials}
                  </div>
                  <div className="hidden sm:block text-left max-w-[110px]">
                    <div className="truncate font-bold text-white leading-tight">{currentUser.name.split(' ')[0]}</div>
                    <div className="text-[10px] text-emerald-300 capitalize leading-none">{currentUser.role}</div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-300" />
                </button>
              ) : (
                <button
                  onClick={() => openAuthModal()}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-gray-200 hover:text-white bg-[#214467]/70 hover:bg-[#214467] border border-blue-400/20 transition-colors text-xs font-bold"
                >
                  <User className="w-4 h-4 text-[#F28C28]" />
                  <span>Sign In</span>
                </button>
              )}

              {isAccountMenuOpen && currentUser && (
                <div className="absolute right-0 top-full mt-2 w-60 bg-white text-gray-800 rounded-2xl shadow-2xl border border-gray-200 z-50 p-2 space-y-1 text-xs">
                  <div className="px-3 py-2 bg-gray-50 rounded-xl border border-gray-100 mb-1">
                    <div className="font-extrabold text-[#16324F] truncate">{currentUser.name}</div>
                    <div className="text-[11px] text-gray-500 truncate">{currentUser.emailOrPhone}</div>
                    <span className="inline-block mt-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                      {currentUser.role} Account
                    </span>
                  </div>

                  <button
                    onClick={() => { setIsAccountMenuOpen(false); setActiveView('customer-orders'); }}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-gray-100 font-semibold flex items-center gap-2"
                  >
                    <Truck className="w-4 h-4 text-emerald-600" />
                    <span>My Orders & Tracking</span>
                  </button>

                  <div className="border-t border-gray-100 my-1 pt-1 px-2 text-[10px] font-bold text-gray-400 uppercase">
                    Partner Portals
                  </div>
                  <button
                    onClick={() => { setIsAccountMenuOpen(false); setActiveView('supplier-portal'); }}
                    className="w-full text-left px-3 py-1.5 rounded-xl hover:bg-gray-100 text-gray-700 flex items-center gap-2"
                  >
                    <Store className="w-3.5 h-3.5 text-[#F28C28]" />
                    <span>Supplier Portal</span>
                  </button>
                  <button
                    onClick={() => { setIsAccountMenuOpen(false); setActiveView('driver-portal'); }}
                    className="w-full text-left px-3 py-1.5 rounded-xl hover:bg-gray-100 text-gray-700 flex items-center gap-2"
                  >
                    <Truck className="w-3.5 h-3.5 text-blue-600" />
                    <span>Driver App</span>
                  </button>
                  <button
                    onClick={() => { setIsAccountMenuOpen(false); setActiveView('admin-portal'); }}
                    className="w-full text-left px-3 py-1.5 rounded-xl hover:bg-gray-100 text-gray-700 flex items-center gap-2"
                  >
                    <Shield className="w-3.5 h-3.5 text-purple-600" />
                    <span>Admin Console</span>
                  </button>

                  <div className="border-t border-gray-100 pt-1 mt-1">
                    <button
                      onClick={() => { setIsAccountMenuOpen(false); logoutUser(); }}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-red-50 text-red-600 font-bold flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Cart Trigger */}
            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="flex items-center gap-2 bg-[#F28C28] hover:bg-[#D87518] text-white px-4 py-2 rounded-xl shadow-md transition-all font-bold text-xs"
            >
              <div className="relative">
                <ShoppingCart className="w-4 h-4" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#16324F] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-extrabold border border-white">
                    {cartItemCount}
                  </span>
                )}
              </div>
              <span>Cart</span>
            </button>
          </div>

        </div>
      </div>

      {/* Simple 5-Button Navigation Strip */}
      <div className="bg-[#11263c] border-t border-[#214467]/70 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center gap-1 sm:gap-2 overflow-x-auto hide-scrollbar py-1.5 text-xs">
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeView === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  if (tab.id === 'catalog') setSelectedCategory(null);
                  setActiveView(tab.id);
                }}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg whitespace-nowrap font-semibold transition-all ${
                  isActive
                    ? 'bg-[#F28C28] text-white shadow-xs'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                {'live' in tab && tab.live && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
