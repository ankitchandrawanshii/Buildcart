import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingCart, 
  Truck, 
  ShieldCheck, 
  ArrowRight,
  Info,
  Tag
} from 'lucide-react';
import { CheckoutModal } from './CheckoutModal';

export const CartDrawer: React.FC = () => {
  const { 
    isCartDrawerOpen, 
    setIsCartDrawerOpen, 
    cart, 
    updateCartQuantity, 
    removeFromCart, 
    cartTotal, 
    cartDeliveryFee, 
    cartTax, 
    cartGrandTotal,
    clearCart,
    setActiveView,
    currentUser,
    openAuthModal
  } = useStore();

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(0);

  if (!isCartDrawerOpen) return null;

  // Group items by supplier
  const supplierGroups = cart.reduce((acc, item) => {
    const sName = item.product.supplierName;
    if (!acc[sName]) acc[sName] = [];
    acc[sName].push(item);
    return acc;
  }, {} as Record<string, typeof cart>);

  const supplierCount = Object.keys(supplierGroups).length;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === 'BUILDFIRST' || couponCode.toUpperCase() === 'CONSTRUCTION500') {
      setDiscountApplied(500);
    } else {
      alert('Invalid coupon. Try BUILDFIRST for ₹500 OFF!');
    }
  };

  const finalTotal = Math.max(0, cartGrandTotal - discountApplied);

  return (
    <>
      <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end animate-fadeIn">
        <div className="w-full max-w-lg bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto">
          
          {/* Top Header */}
          <div className="p-4 sm:p-5 border-b border-gray-200 flex items-center justify-between bg-[#16324F] text-white">
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-[#F28C28]" />
              <h2 className="font-extrabold text-base">Your Site Procurement Cart</h2>
              <span className="bg-[#F28C28] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {cart.length} items
              </span>
            </div>

            <button
              onClick={() => setIsCartDrawerOpen(false)}
              className="p-1.5 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items Area */}
          <div className="p-4 sm:p-5 flex-1 overflow-y-auto space-y-6">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <div className="w-16 h-16 rounded-full bg-gray-100 text-gray-400 mx-auto flex items-center justify-center">
                  <ShoppingCart className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-[#16324F] text-base">Your site cart is empty</h3>
                <p className="text-xs text-gray-500 max-w-xs mx-auto">
                  Add cement bags, TMT steel, sand, or paints from verified local yards to start procurement.
                </p>
                <button
                  onClick={() => { setIsCartDrawerOpen(false); setActiveView('catalog'); }}
                  className="bg-[#F28C28] text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-sm"
                >
                  Explore Building Materials
                </button>
              </div>
            ) : (
              <>
                {/* Notice for multiple suppliers */}
                {supplierCount > 1 && (
                  <div className="bg-blue-50 border border-blue-200 p-3 rounded-xl flex items-start gap-2.5 text-xs text-blue-900">
                    <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">Multi-Supplier Split Shipment:</span> Your materials are sourced from {supplierCount} different yards. They will arrive in separate optimized vehicle dispatches.
                    </div>
                  </div>
                )}

                {/* Grouped by Supplier */}
                {Object.entries(supplierGroups).map(([supplierName, items], sIdx) => (
                  <div key={sIdx} className="bg-gray-50 border border-gray-200 rounded-2xl p-4 space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                      <div className="flex items-center gap-1.5">
                        <Truck className="w-4 h-4 text-[#F28C28]" />
                        <span className="font-extrabold text-xs text-[#16324F]">{supplierName}</span>
                      </div>
                      <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                        Dispatch Batch #{sIdx + 1}
                      </span>
                    </div>

                    {/* Items for this supplier */}
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div key={item.product.id} className="bg-white p-3 rounded-xl border border-gray-200/80 flex items-center gap-3">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-14 h-14 object-cover rounded-lg bg-gray-100 shrink-0"
                          />

                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-xs text-[#16324F] truncate">{item.product.name}</h4>
                            <div className="text-[11px] text-gray-500">
                              ₹{item.product.price.toLocaleString()} / {item.product.unit}
                            </div>
                            <div className="font-black text-xs text-[#16324F] mt-0.5">
                              Subtotal: ₹{(item.product.price * item.quantity).toLocaleString()}
                            </div>
                          </div>

                          {/* Stepper & Trash */}
                          <div className="flex flex-col items-end gap-1.5 shrink-0">
                            <button
                              onClick={() => removeFromCart(item.product.id)}
                              className="text-gray-400 hover:text-red-500 p-1"
                              title="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>

                            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-gray-50">
                              <button
                                onClick={() => updateCartQuantity(item.product.id, item.quantity - 5)}
                                className="px-1.5 py-0.5 hover:bg-gray-200 text-gray-600"
                              >
                                <Minus className="w-2.5 h-2.5" />
                              </button>
                              <span className="px-2 text-xs font-bold text-[#16324F]">{item.quantity}</span>
                              <button
                                onClick={() => updateCartQuantity(item.product.id, item.quantity + 5)}
                                className="px-1.5 py-0.5 hover:bg-gray-200 text-gray-600"
                              >
                                <Plus className="w-2.5 h-2.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Coupon Code Input */}
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Coupon Code (e.g. BUILDFIRST)"
                      className="w-full bg-gray-50 border border-gray-200 text-xs rounded-xl pl-9 pr-3 py-2.5 focus:outline-none uppercase font-semibold text-gray-800"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-[#16324F] text-white text-xs px-4 py-2.5 rounded-xl font-bold hover:bg-[#214467]"
                  >
                    Apply
                  </button>
                </form>

                {discountApplied > 0 && (
                  <div className="text-xs text-emerald-600 font-bold bg-emerald-50 p-2 rounded-lg border border-emerald-200 flex justify-between">
                    <span>Coupon BUILDFIRST applied:</span>
                    <span>-₹{discountApplied}</span>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Bottom Summary & Checkout Button */}
          {cart.length > 0 && (
            <div className="p-4 sm:p-5 border-t border-gray-200 bg-gray-50 space-y-3">
              <div className="space-y-1.5 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span>Materials Subtotal:</span>
                  <span className="font-semibold text-gray-800">₹{cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Site Freight & Unloading:</span>
                  <span className="font-semibold text-gray-800">₹{cartDeliveryFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST Tax (18% Construction Standard):</span>
                  <span className="font-semibold text-gray-800">₹{cartTax.toLocaleString()}</span>
                </div>
                {discountApplied > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Discount:</span>
                    <span>-₹{discountApplied.toLocaleString()}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-gray-200 flex justify-between items-baseline text-sm">
                  <span className="font-black text-[#16324F]">Grand Landed Total:</span>
                  <span className="text-xl font-black text-[#16324F]">₹{finalTotal.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  if (!currentUser) {
                    openAuthModal('Please sign in or create an account to place your order.', 'customer');
                    return;
                  }
                  setIsCheckoutOpen(true);
                }}
                className="w-full bg-[#F28C28] hover:bg-[#D87518] text-white py-3 px-4 rounded-xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-500/25 transition-all"
              >
                <span>{currentUser ? 'Proceed to Checkout' : 'Sign In to Checkout'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>

      {/* Checkout Flow Modal */}
      {isCheckoutOpen && (
        <CheckoutModal
          finalTotal={finalTotal}
          onClose={() => setIsCheckoutOpen(false)}
        />
      )}
    </>
  );
};
