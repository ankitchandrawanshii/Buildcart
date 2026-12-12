import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS } from '../../data/mockData';
import { 
  GitCompare, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Star, 
  Truck, 
  ShieldCheck, 
  Sparkles,
  ArrowRight,
  TrendingDown
} from 'lucide-react';

export const MaterialComparison: React.FC = () => {
  const { addToCart, setActiveView } = useStore();
  const [selectedProductId, setSelectedProductId] = useState<string>('prod-1');
  const [compareQty, setCompareQty] = useState<number>(50);

  const selectedProduct = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];
  const quotes = selectedProduct.quotes || [];

  const handleSelectQuote = (quote: any) => {
    addToCart(selectedProduct, compareQty, quote.supplierId, 'platform');
  };

  return (
    <section className="py-6 sm:py-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Container with distinct border & shadow matching reference image */}
        <div className="bg-white rounded-2xl md:rounded-3xl border border-blue-900/10 shadow-lg p-5 sm:p-8">
          
          {/* Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 pb-6 border-b border-gray-100">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F28C28] uppercase tracking-wider mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                Live Quote Intelligence
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-[#16324F] tracking-tight">
                Commercial Materials Comparison
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                Compare verified local depot quotes side-by-side with transparent freight & delivery windows
              </p>
            </div>

            {/* Quantity Controller for Comparison */}
            <div className="flex items-center gap-3 bg-gray-50 p-2 rounded-xl border border-gray-200">
              <span className="text-xs font-semibold text-gray-600">Simulate Batch:</span>
              <div className="flex items-center gap-1.5">
                {[25, 50, 100, 250].map((q) => (
                  <button
                    key={q}
                    onClick={() => setCompareQty(q)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                      compareQty === q
                        ? 'bg-[#16324F] text-white shadow-xs'
                        : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                    }`}
                  >
                    {q} {selectedProduct.unit.includes('tonne') ? 'T' : 'Bags'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Product Pill Selector */}
          <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar pb-3 mb-6">
            {PRODUCTS.filter((p) => p.quotes && p.quotes.length > 0).map((prod) => (
              <button
                key={prod.id}
                onClick={() => {
                  setSelectedProductId(prod.id);
                  setCompareQty(prod.id === 'prod-2' ? 2 : (prod.id === 'prod-3' ? 1000 : 50));
                }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                  selectedProductId === prod.id
                    ? 'bg-[#16324F] text-white border-[#16324F] shadow-sm'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                <img src={prod.image} alt={prod.name} className="w-5 h-5 rounded-md object-cover" />
                <span>{prod.name.split(' ')[0]} {prod.name.split(' ')[1]}</span>
                <span className="text-[10px] opacity-75">({prod.quotes?.length} Yards)</span>
              </button>
            ))}
          </div>

          {/* 3-Column Supplier Matrix from Reference Image */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            {quotes.map((quote, idx) => {
              const itemTotal = quote.unitPrice * compareQty;
              const grandQuoteTotal = itemTotal + quote.deliveryFee;
              const isBest = quote.tag === 'Best Value';

              return (
                <div
                  key={idx}
                  className={`rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-all relative ${
                    isBest
                      ? 'bg-gradient-to-b from-orange-50/50 via-white to-white border-2 border-[#F28C28] shadow-md'
                      : 'bg-white border border-gray-200 hover:border-gray-300 shadow-xs'
                  }`}
                >
                  {/* Tag badge */}
                  {quote.tag && (
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                          quote.tag === 'Best Value'
                            ? 'bg-[#F28C28] text-white'
                            : quote.tag === 'Lowest Price'
                            ? 'bg-blue-600 text-white'
                            : 'bg-[#159D80] text-white'
                        }`}
                      >
                        {quote.tag}
                      </span>
                      <span className="text-xs text-gray-400 font-medium">
                        Stock: {quote.availableQty.toLocaleString()} units
                      </span>
                    </div>
                  )}

                  {/* Supplier Header */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-extrabold text-sm text-[#16324F] line-clamp-1">
                        {quote.supplierName}
                      </h4>
                      {quote.isVerified && (
                        <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 ml-1" />
                      )}
                    </div>

                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1 font-semibold text-gray-800">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        {quote.rating} <span className="font-normal text-gray-400">({quote.reviewCount})</span>
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-gray-600">
                        <MapPin className="w-3.5 h-3.5 text-[#F28C28]" />
                        {quote.distance} km
                      </span>
                    </div>
                  </div>

                  {/* Pricing Breakdown Rows */}
                  <div className="space-y-2 bg-gray-50 p-3 rounded-xl border border-gray-100 text-xs mb-4">
                    <div className="flex justify-between items-center text-gray-600">
                      <span>Unit Material Price:</span>
                      <span className="font-bold text-[#16324F] text-sm">
                        ₹{quote.unitPrice.toLocaleString()} <span className="text-[11px] font-normal text-gray-500">/{selectedProduct.unit.split(' ')[1] || 'unit'}</span>
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-gray-600">
                      <span>Transport Freight:</span>
                      <span className="font-semibold text-gray-700">
                        {quote.deliveryFee === 0 ? (
                          <span className="text-emerald-600 font-bold">FREE Delivery</span>
                        ) : (
                          `₹${quote.deliveryFee.toLocaleString()}`
                        )}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-gray-600">
                      <span>Delivery Time:</span>
                      <span className="font-semibold text-emerald-700 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {quote.deliveryWindow}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-gray-600">
                      <span>Vehicle Fleet:</span>
                      <span className="font-medium text-gray-700 flex items-center gap-1">
                        <Truck className="w-3 h-3 text-gray-500" />
                        {quote.deliveryType}
                      </span>
                    </div>

                    <div className="pt-2 border-t border-gray-200 flex justify-between items-baseline">
                      <span className="font-bold text-gray-800">
                        Total for {compareQty} units:
                      </span>
                      <span className="text-base font-black text-[#16324F]">
                        ₹{grandQuoteTotal.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Selection Button */}
                  <button
                    onClick={() => handleSelectQuote(quote)}
                    className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-98 ${
                      isBest
                        ? 'bg-[#F28C28] hover:bg-[#D87518] text-white shadow-md shadow-orange-500/20'
                        : 'bg-[#16324F] hover:bg-[#214467] text-white'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Select & Add to Order</span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Bottom Note */}
          <div className="mt-5 p-3 rounded-xl bg-blue-50/60 border border-blue-100 flex flex-wrap items-center justify-between text-xs text-[#16324F] gap-2">
            <span className="flex items-center gap-1.5 font-medium">
              <TrendingDown className="w-4 h-4 text-emerald-600" />
              BuildKart automatically evaluates site proximity, live traffic, and bulk discounts to surface the true Lowest Total Landed Cost.
            </span>
            <button
              onClick={() => setActiveView('comparison')}
              className="text-[#F28C28] font-bold hover:underline flex items-center gap-1"
            >
              Open Full Comparison Matrix
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
