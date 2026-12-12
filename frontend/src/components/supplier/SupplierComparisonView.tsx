import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { api } from '../../services/api';
import { Product } from '../../types';
import { 
  GitCompare, 
  ShieldCheck, 
  Star, 
  MapPin, 
  Clock, 
  Truck, 
  Check, 
  ChevronRight, 
  Sparkles, 
  Info, 
  ShoppingCart 
} from 'lucide-react';

export const SupplierComparisonView: React.FC = () => {
  const { addToCart, setActiveView, showToast, products } = useStore();
  const [selectedProductId, setSelectedProductId] = useState<string>('prod-1');
  const [orderQuantity, setOrderQuantity] = useState<number>(50);
  const [computedQuotes, setComputedQuotes] = useState<any[]>([]);

  const product = products.find((p) => p.id === selectedProductId) || products[0];

  useEffect(() => {
    api.compareQuotes(selectedProductId, orderQuantity).then(res => {
      if (res?.quotes && res.quotes.length > 0) {
        setComputedQuotes(res.quotes);
      } else {
        setComputedQuotes(product?.quotes || []);
      }
    }).catch(() => {
      setComputedQuotes(product?.quotes || []);
    });
  }, [selectedProductId, orderQuantity, product]);

  const quotes = computedQuotes.length > 0 ? computedQuotes : (product?.quotes || []);

  const handleSelectQuote = (quote: any) => {
    addToCart(product, orderQuantity, quote.supplierId, 'platform');
    showToast(`Added ${orderQuantity} ${product.unit} from ${quote.supplierName} to order`);
  };

  return (
    <div className="py-6 px-4 sm:px-6 max-w-7xl mx-auto">
      
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-gray-500 mb-4">
        <button onClick={() => setActiveView('home')} className="hover:text-[#16324F]">Home</button>
        <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
        <span className="font-bold text-[#F28C28]">Supplier Price Comparison Engine</span>
      </nav>

      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#159D80] mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              Real-Time Yard Proximity & Freight Calculation
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-[#16324F] tracking-tight">
              Supplier Price & Freight Comparison Matrix
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-2xl">
              Compare identical branded materials across licensed local yards. We calculate unit material rates, transit fuel surcharge, and unloading demurrage to highlight true landed value.
            </p>
          </div>

          {/* Quantity Selector */}
          <div className="bg-[#F5F7FA] p-3 rounded-2xl border border-gray-200 flex items-center gap-3">
            <span className="text-xs font-bold text-gray-700">Simulate Batch:</span>
            <div className="flex items-center gap-1">
              {[20, 50, 100, 200, 500].map((q) => (
                <button
                  key={q}
                  onClick={() => setOrderQuantity(q)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    orderQuantity === q
                      ? 'bg-[#16324F] text-white shadow-xs'
                      : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {q} {product.unit.includes('tonne') ? 'T' : 'Bags'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product selector buttons */}
        <div className="mt-6 pt-4 border-t border-gray-100 flex items-center gap-2 overflow-x-auto hide-scrollbar">
          {products.filter((p: Product) => p.quotes && p.quotes.length > 0).map((p: Product) => (
            <button
              key={p.id}
              onClick={() => {
                setSelectedProductId(p.id);
                setOrderQuantity(p.id === 'prod-2' ? 2 : (p.id === 'prod-3' ? 1000 : 50));
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                selectedProductId === p.id
                  ? 'bg-[#F28C28] text-white border-[#F28C28] shadow-sm'
                  : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
              }`}
            >
              <img src={p.image} alt={p.name} className="w-6 h-6 rounded object-cover" />
              <span>{p.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {quotes.map((quote, index) => {
          const materialSubtotal = quote.unitPrice * orderQuantity;
          const totalEstimatedCost = materialSubtotal + quote.deliveryFee;
          const isBestValue = quote.tag === 'Best Value';

          return (
            <div
              key={index}
              className={`bg-white rounded-3xl p-6 border transition-all flex flex-col justify-between relative ${
                isBestValue
                  ? 'border-2 border-[#F28C28] shadow-xl ring-4 ring-orange-500/10'
                  : 'border-gray-200 shadow-sm hover:shadow-md'
              }`}
            >
              {isBestValue && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#F28C28] text-white text-[11px] font-extrabold uppercase px-4 py-1 rounded-full shadow-md flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Recommended: Best Landed Value</span>
                </div>
              )}

              <div>
                {/* Yard Name & Badge */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-extrabold text-base text-[#16324F] leading-tight">
                      {quote.supplierName}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-1">
                      <span className="flex items-center gap-1 text-gray-800 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        {quote.rating}
                      </span>
                      <span>•</span>
                      <span>{quote.reviewCount} reviews</span>
                    </div>
                  </div>

                  {quote.isVerified && (
                    <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-emerald-500" />
                      Verified
                    </span>
                  )}
                </div>

                {/* Tag pill */}
                {quote.tag && (
                  <div className="mb-4">
                    <span
                      className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                        quote.tag === 'Best Value'
                          ? 'bg-orange-100 text-[#F28C28]'
                          : quote.tag === 'Lowest Price'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-emerald-100 text-emerald-700'
                      }`}
                    >
                      {quote.tag}
                    </span>
                  </div>
                )}

                {/* Comparison Data Matrix */}
                <div className="space-y-3 bg-[#F5F7FA] p-4 rounded-2xl border border-gray-100 text-xs mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500">Unit Material Rate:</span>
                    <span className="font-bold text-[#16324F] text-sm">
                      ₹{quote.unitPrice.toLocaleString()} <span className="text-gray-400 font-normal text-xs">/{product.unit.split(' ')[1] || 'unit'}</span>
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-gray-500">Yard Proximity:</span>
                    <span className="font-semibold text-gray-700 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#F28C28]" />
                      {quote.distance} km from site
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-gray-500">Freight & Unloading:</span>
                    <span className="font-bold text-gray-800">
                      {quote.deliveryFee === 0 ? <span className="text-emerald-600">FREE</span> : `₹${quote.deliveryFee.toLocaleString()}`}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-gray-500">Site Transit Window:</span>
                    <span className="font-bold text-emerald-700 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {quote.deliveryWindow}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-gray-500">Assigned Fleet:</span>
                    <span className="font-medium text-gray-700 flex items-center gap-1">
                      <Truck className="w-3 h-3 text-gray-400" />
                      {quote.deliveryType}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-gray-500">Yard Stock Available:</span>
                    <span className="font-bold text-gray-800">
                      {quote.availableQty.toLocaleString()} {product.unit.split(' ')[1] || 'units'}
                    </span>
                  </div>

                  <div className="pt-3 border-t border-gray-200 flex justify-between items-baseline">
                    <span className="font-bold text-gray-800">
                      Total for {orderQuantity} units:
                    </span>
                    <span className="text-xl font-black text-[#16324F]">
                      ₹{totalEstimatedCost.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => handleSelectQuote(quote)}
                className={`w-full py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md active:scale-98 ${
                  isBestValue
                    ? 'bg-[#F28C28] hover:bg-[#D87518] text-white shadow-orange-500/20'
                    : 'bg-[#16324F] hover:bg-[#214467] text-white'
                }`}
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Select this Supplier ({orderQuantity} units)</span>
              </button>
            </div>
          );
        })}
      </div>

    </div>
  );
};
