import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Product } from '../../types';
import { 
  X, 
  Star, 
  MapPin, 
  Truck, 
  ShieldCheck, 
  Clock, 
  Plus, 
  Minus, 
  ShoppingCart, 
  FileText, 
  Check, 
  Sparkles,
  GitCompare,
  ArrowRight
} from 'lucide-react';

export const ProductDetailModal: React.FC = () => {
  const { 
    activeProductModal, 
    setActiveProductModal, 
    addToCart, 
    setIsCartDrawerOpen, 
    setActiveView 
  } = useStore();

  if (!activeProductModal) return null;

  const product = activeProductModal;
  const [selectedQty, setSelectedQty] = useState<number>(product.moq || 20);
  const [selectedDeliveryMethod, setSelectedDeliveryMethod] = useState<'platform' | 'supplier'>('platform');
  const [activeTab, setActiveTab] = useState<'specs' | 'suppliers' | 'documents'>('specs');

  const handleAddToCart = () => {
    addToCart(product, selectedQty, product.supplierId, selectedDeliveryMethod);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedQty, product.supplierId, selectedDeliveryMethod);
    setActiveProductModal(null);
    setIsCartDrawerOpen(true);
  };

  const deliveryCharge = selectedDeliveryMethod === 'platform' ? 450 : 700;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-gray-200 relative text-gray-800">
        
        {/* Close Button */}
        <button
          onClick={() => setActiveProductModal(null)}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 border border-gray-200 text-gray-500 hover:text-black flex items-center justify-center shadow-sm transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
            
            {/* Left: Gallery */}
            <div className="md:col-span-5 space-y-3">
              <div className="rounded-2xl overflow-hidden bg-gray-100 border border-gray-200 h-64 sm:h-80 relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-[#159D80] text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-xs">
                  BIS Certified
                </div>
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-3 gap-2">
                <div className="h-16 rounded-xl border-2 border-[#F28C28] overflow-hidden">
                  <img src={product.image} alt="Thumbnail 1" className="w-full h-full object-cover" />
                </div>
                <div className="h-16 rounded-xl border border-gray-200 overflow-hidden bg-gray-50 flex items-center justify-center text-gray-400 text-[10px] text-center p-1">
                  Mill Test Cert PDF
                </div>
                <div className="h-16 rounded-xl border border-gray-200 overflow-hidden bg-gray-50 flex items-center justify-center text-gray-400 text-[10px] text-center p-1">
                  Batch Seal Photo
                </div>
              </div>
            </div>

            {/* Right: Info & Actions */}
            <div className="md:col-span-7 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-extrabold text-[#F28C28] uppercase tracking-wider">
                    {product.brand}
                  </span>
                  <div className="flex items-center gap-1 font-semibold text-gray-700">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span>{product.rating}</span>
                    <span className="text-gray-400">({product.reviewsCount} reviews)</span>
                  </div>
                </div>

                <h2 className="text-xl sm:text-2xl font-black text-[#16324F] leading-snug">
                  {product.name}
                </h2>

                {/* Price Display */}
                <div className="flex items-baseline gap-2 pt-2">
                  <span className="text-3xl font-black text-[#16324F]">
                    ₹{product.price.toLocaleString()}
                  </span>
                  <span className="text-sm text-gray-400 line-through">
                    ₹{product.mrp.toLocaleString()}
                  </span>
                  <span className="text-sm font-semibold text-gray-600">
                    / {product.unit}
                  </span>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                    GST Included
                  </span>
                </div>

                {/* Supplier & Yard info */}
                <div className="bg-gray-50 rounded-2xl p-3.5 border border-gray-200 space-y-2 mt-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 font-medium">Dispatched from Yard:</span>
                    <span className="font-bold text-[#16324F] flex items-center gap-1">
                      {product.supplierName}
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-gray-600">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#F28C28]" />
                      Distance to your site: {product.supplierDistance} km
                    </span>
                    <span className="flex items-center gap-1 text-emerald-700 font-bold">
                      <Clock className="w-3.5 h-3.5" />
                      {product.estimatedDelivery}
                    </span>
                  </div>
                </div>

                {/* Delivery Method Selector */}
                <div className="mt-3">
                  <label className="block text-xs font-bold text-[#16324F] mb-1.5 uppercase">
                    Select Delivery Logistics
                  </label>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      onClick={() => setSelectedDeliveryMethod('platform')}
                      className={`p-2.5 rounded-xl border text-left transition-all ${
                        selectedDeliveryMethod === 'platform'
                          ? 'border-[#159D80] bg-emerald-50/60 text-[#16324F] font-bold shadow-xs'
                          : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-1 text-[#159D80]">
                        <Truck className="w-3.5 h-3.5" />
                        <span>Platform Fleet (Express)</span>
                      </div>
                      <div className="text-[11px] text-gray-500 mt-0.5">Live GPS • ₹450 flat fee</div>
                    </button>

                    <button
                      onClick={() => setSelectedDeliveryMethod('supplier')}
                      className={`p-2.5 rounded-xl border text-left transition-all ${
                        selectedDeliveryMethod === 'supplier'
                          ? 'border-[#159D80] bg-emerald-50/60 text-[#16324F] font-bold shadow-xs'
                          : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-1 text-[#16324F]">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Supplier Transport</span>
                      </div>
                      <div className="text-[11px] text-gray-500 mt-0.5">Yard Lorry • Scheduled slot</div>
                    </button>
                  </div>
                </div>

                {/* Quantity Selector & Live Total */}
                <div className="flex items-center justify-between gap-4 pt-3 mt-3 border-t border-gray-100">
                  <div>
                    <label className="block text-[11px] text-gray-500 font-medium mb-1">
                      Order Quantity (Min: {product.moq}):
                    </label>
                    <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden bg-white">
                      <button
                        onClick={() => setSelectedQty((q) => Math.max(product.moq || 1, q - 5))}
                        className="px-3 py-2 hover:bg-gray-100 text-gray-600"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-4 py-2 font-black text-sm text-[#16324F] min-w-14 text-center">
                        {selectedQty}
                      </span>
                      <button
                        onClick={() => setSelectedQty((q) => q + 5)}
                        className="px-3 py-2 hover:bg-gray-100 text-gray-600"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-[11px] text-gray-500">Material Subtotal:</div>
                    <div className="text-2xl font-black text-[#16324F]">
                      ₹{(product.price * selectedQty).toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-3">
                  <button
                    onClick={handleAddToCart}
                    className="bg-[#16324F] hover:bg-[#214467] text-white py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Site Cart</span>
                  </button>

                  <button
                    onClick={handleBuyNow}
                    className="bg-[#F28C28] hover:bg-[#D87518] text-white py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-orange-500/20"
                  >
                    <span>Instant Site Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>

          </div>

          {/* Bottom Tabs: Specs & Quotes Table */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex items-center gap-6 border-b border-gray-200 mb-4 text-xs font-bold">
              <button
                onClick={() => setActiveTab('specs')}
                className={`pb-2 transition-colors border-b-2 ${
                  activeTab === 'specs' ? 'border-[#F28C28] text-[#F28C28]' : 'border-transparent text-gray-500 hover:text-gray-800'
                }`}
              >
                Technical Specifications
              </button>
              <button
                onClick={() => setActiveTab('suppliers')}
                className={`pb-2 transition-colors border-b-2 flex items-center gap-1 ${
                  activeTab === 'suppliers' ? 'border-[#F28C28] text-[#F28C28]' : 'border-transparent text-gray-500 hover:text-gray-800'
                }`}
              >
                <GitCompare className="w-3.5 h-3.5" />
                Multi-Supplier Price Table ({product.quotes?.length || 1})
              </button>
            </div>

            {activeTab === 'specs' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {Object.entries(product.specs).map(([key, val]) => (
                  <div key={key} className="bg-gray-50 p-2.5 rounded-xl border border-gray-100 flex justify-between">
                    <span className="text-gray-500 font-medium">{key}:</span>
                    <span className="font-bold text-[#16324F]">{val}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-gray-50 text-gray-500 uppercase font-semibold">
                    <tr>
                      <th className="p-2.5">Supplier Yard</th>
                      <th className="p-2.5">Distance</th>
                      <th className="p-2.5">Unit Price</th>
                      <th className="p-2.5">Freight</th>
                      <th className="p-2.5">Lead Time</th>
                      <th className="p-2.5">Total ({selectedQty} {product.unit.split(' ')[1] || 'units'})</th>
                      <th className="p-2.5">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {(product.quotes || []).map((q, idx) => (
                      <tr key={idx} className="hover:bg-gray-50">
                        <td className="p-2.5 font-bold text-[#16324F]">
                          {q.supplierName}
                          {q.tag && <span className="ml-1.5 text-[10px] bg-orange-100 text-[#F28C28] px-1.5 py-0.5 rounded font-extrabold">{q.tag}</span>}
                        </td>
                        <td className="p-2.5 text-gray-600">{q.distance} km</td>
                        <td className="p-2.5 font-bold">₹{q.unitPrice.toLocaleString()}</td>
                        <td className="p-2.5 text-gray-600">₹{q.deliveryFee}</td>
                        <td className="p-2.5 text-emerald-700 font-medium">{q.deliveryWindow}</td>
                        <td className="p-2.5 font-extrabold text-[#16324F]">₹{(q.unitPrice * selectedQty + q.deliveryFee).toLocaleString()}</td>
                        <td className="p-2.5">
                          <button
                            onClick={() => {
                              addToCart(product, selectedQty, q.supplierId, 'platform');
                              setActiveProductModal(null);
                            }}
                            className="bg-[#159D80] text-white px-2.5 py-1 rounded-lg font-bold text-[11px]"
                          >
                            Select
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
