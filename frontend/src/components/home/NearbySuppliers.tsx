import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  MapPin, 
  ShieldCheck, 
  Star, 
  Clock, 
  Store
} from 'lucide-react';

export const NearbySuppliers: React.FC = () => {
  const { setActiveView, showToast, suppliers } = useStore();
  const [filterRadius, setFilterRadius] = useState<number>(50);

  const radiusOptions = [
    { label: 'All', value: 50 },
    { label: '5 km', value: 5 },
    { label: '10 km', value: 10 },
    { label: '20 km', value: 20 }
  ];

  const filteredSuppliers = suppliers.filter((s) => s.distance <= filterRadius);

  const handleViewStore = (supplier: any) => {
    showToast(`Showing products from ${supplier.name}`);
    setActiveView('catalog');
  };

  return (
    <section id="nearby-suppliers" className="py-5 pb-10 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-[#16324F]">
              Nearby Suppliers
            </h2>
            <p className="text-xs text-gray-500">
              Verified local building material stores near your site
            </p>
          </div>

          <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-gray-200 self-start">
            {radiusOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setFilterRadius(opt.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  filterRadius === opt.value
                    ? 'bg-[#16324F] text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredSuppliers.map((supplier) => (
            <div
              key={supplier.id}
              className="bg-white rounded-2xl border border-gray-200 hover:border-gray-300 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
            >
              <div className="relative h-32 bg-gray-100">
                <img
                  src={supplier.image}
                  alt={supplier.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                <div className="absolute top-2.5 left-2.5 bg-black/70 text-white px-2 py-0.5 rounded-md text-[11px] font-bold flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#F28C28]" />
                  <span>{supplier.distance} km</span>
                </div>

                {supplier.isVerified && (
                  <div className="absolute top-2.5 right-2.5 bg-emerald-500 text-white px-2 py-0.5 rounded-md text-[10px] font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Verified</span>
                  </div>
                )}

                <div className="absolute bottom-2 left-3 right-3 text-white">
                  <h3 className="font-bold text-sm line-clamp-1">{supplier.name}</h3>
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 font-bold text-gray-800">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{supplier.rating}</span>
                    <span className="text-gray-400 font-normal">({supplier.reviewCount})</span>
                  </div>

                  <span className="text-emerald-700 font-semibold flex items-center gap-1 text-[11px]">
                    <Clock className="w-3 h-3" />
                    {supplier.deliveryWindow}
                  </span>
                </div>

                <button
                  onClick={() => handleViewStore(supplier)}
                  className="w-full bg-gray-50 hover:bg-[#16324F] text-[#16324F] hover:text-white border border-gray-200 hover:border-[#16324F] py-2 px-3 rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <Store className="w-3.5 h-3.5" />
                  <span>View Store</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
