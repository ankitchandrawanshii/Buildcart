import React from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  MapPin, 
  ArrowRight,
  ShoppingBag,
  GitCompare,
  Calculator,
  Truck
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { 
    selectedLocation, 
    setSelectedLocation,
    setActiveView,
    setSelectedCategory
  } = useStore();

  const handleShopSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSelectedCategory(null);
    setActiveView('catalog');
  };

  const quickActions = [
    {
      title: 'Shop Materials',
      desc: 'Cement, steel, sand & bricks',
      icon: ShoppingBag,
      color: 'bg-orange-50 text-[#F28C28]',
      action: () => { setSelectedCategory(null); setActiveView('catalog'); }
    },
    {
      title: 'Compare Prices',
      desc: 'Best rates from local yards',
      icon: GitCompare,
      color: 'bg-blue-50 text-[#16324F]',
      action: () => setActiveView('comparison')
    },
    {
      title: 'Material Calculator',
      desc: 'Estimate bags & steel needed',
      icon: Calculator,
      color: 'bg-emerald-50 text-[#159D80]',
      action: () => setActiveView('estimator')
    },
    {
      title: 'Track Live Order',
      desc: 'See truck location & OTP',
      icon: Truck,
      color: 'bg-purple-50 text-purple-600',
      action: () => setActiveView('customer-orders')
    }
  ];

  return (
    <section className="pt-5 pb-4 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-5">
        
        {/* Clean, Friendly Hero Card */}
        <div className="bg-[#16324F] rounded-2xl md:rounded-3xl shadow-lg overflow-hidden text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-6 sm:p-8 lg:p-10">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-4">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
                Building Materials, <br />
                <span className="text-[#F28C28]">Delivered to Your Site.</span>
              </h1>

              <p className="text-gray-300 text-sm sm:text-base max-w-lg">
                Order certified cement, TMT steel, sand, bricks & paint from verified nearby suppliers at transparent prices.
              </p>

              {/* Simple Site Input + Shop Button */}
              <form onSubmit={handleShopSubmit} className="flex flex-col sm:flex-row gap-2.5 max-w-xl pt-2">
                <div className="relative flex-1">
                  <MapPin className="w-4 h-4 text-[#F28C28] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    placeholder="Enter delivery location or PIN code..."
                    className="w-full bg-white text-gray-800 placeholder-gray-400 text-xs sm:text-sm rounded-xl pl-10 pr-4 py-3.5 focus:outline-none shadow-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#F28C28] hover:bg-[#D87518] text-white px-6 py-3.5 rounded-xl font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <span>Shop Materials</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* Clean Visual Photo (No noisy overlays) */}
            <div className="lg:col-span-5 hidden sm:block">
              <div className="rounded-2xl overflow-hidden shadow-xl border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1541888946425-d0fbb1861564?auto=format&fit=crop&w=900&q=80"
                  alt="Construction materials ready for site delivery"
                  className="w-full h-56 lg:h-72 object-cover"
                />
              </div>
            </div>

          </div>
        </div>

        {/* 4 Easy-Access Shortcut Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {quickActions.map((item, idx) => {
            const Icon = item.icon;
            return (
              <button
                key={idx}
                onClick={item.action}
                className="bg-white hover:border-[#F28C28] border border-gray-200 rounded-2xl p-4 text-left flex items-center gap-3.5 shadow-xs hover:shadow-md transition-all group"
              >
                <div className={`w-11 h-11 rounded-xl ${item.color} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-sm text-[#16324F] group-hover:text-[#F28C28] transition-colors truncate">
                    {item.title}
                  </div>
                  <div className="text-xs text-gray-500 truncate mt-0.5">
                    {item.desc}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
};
