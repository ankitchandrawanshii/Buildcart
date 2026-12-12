import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  MapPin, 
  Clock, 
  Heart, 
  ShoppingCart, 
  Plus, 
  Minus, 
  ArrowRight
} from 'lucide-react';

export const TrendingProducts: React.FC = () => {
  const { 
    addToCart, 
    toggleWishlist, 
    isWishlisted, 
    setActiveProductModal,
    setActiveView,
    products
  } = useStore();

  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const getQty = (id: string, moq: number) => quantities[id] || moq || 1;

  const handleQtyChange = (id: string, delta: number, moq: number) => {
    const current = getQty(id, moq);
    const newQty = Math.max(moq || 1, current + delta);
    setQuantities((prev) => ({ ...prev, [id]: newQty }));
  };

  const trendingList = products.filter((p) => p.isTrending).slice(0, 8);

  return (
    <section className="py-5 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-[#16324F]">
              Popular Materials
            </h2>
            <p className="text-xs text-gray-500">
              Fast delivery from verified local suppliers
            </p>
          </div>

          <button
            onClick={() => setActiveView('catalog')}
            className="text-xs sm:text-sm font-bold text-[#F28C28] hover:text-[#D87518] flex items-center gap-1"
          >
            <span>Browse All</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {trendingList.map((product) => {
            const currentQty = getQty(product.id, product.moq);
            const wish = isWishlisted(product.id);

            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-gray-200 hover:border-gray-300 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between overflow-hidden group"
              >
                {/* Clean Image */}
                <div className="relative w-full h-44 bg-gray-100 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 cursor-pointer"
                    onClick={() => setActiveProductModal(product)}
                  />

                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-gray-400 hover:text-red-500 shadow-xs"
                    title="Save to Wishlist"
                  >
                    <Heart className={`w-4 h-4 ${wish ? 'fill-red-500 text-red-500' : ''}`} />
                  </button>
                </div>

                {/* Clean Card Body */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="text-[11px] font-bold text-[#F28C28] uppercase">
                      {product.brand}
                    </div>

                    <h3 
                      onClick={() => setActiveProductModal(product)}
                      className="font-bold text-sm text-[#16324F] hover:text-[#F28C28] line-clamp-2 cursor-pointer mt-0.5"
                    >
                      {product.name}
                    </h3>

                    <div className="flex items-center gap-3 text-[11px] text-gray-500 mt-1.5">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-gray-400" />
                        {product.supplierDistance} km
                      </span>
                      <span className="flex items-center gap-1 text-emerald-600 font-medium">
                        <Clock className="w-3 h-3" />
                        {product.estimatedDelivery}
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline gap-1.5 mb-2.5">
                      <span className="text-lg font-black text-[#16324F]">
                        ₹{product.price.toLocaleString()}
                      </span>
                      <span className="text-xs text-gray-500">
                        / {product.unit}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center border border-gray-200 rounded-xl bg-gray-50">
                        <button
                          onClick={() => handleQtyChange(product.id, -1, product.moq)}
                          className="p-2 text-gray-600 hover:bg-gray-200 rounded-l-xl"
                          title="Decrease"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-bold text-[#16324F] min-w-7 text-center">
                          {currentQty}
                        </span>
                        <button
                          onClick={() => handleQtyChange(product.id, 1, product.moq)}
                          className="p-2 text-gray-600 hover:bg-gray-200 rounded-r-xl"
                          title="Increase"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => addToCart(product, currentQty)}
                        className="flex-1 bg-[#F28C28] hover:bg-[#D87518] text-white py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs transition-all"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        <span>Add to Cart</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
