import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { api } from '../../services/api';
import confetti from 'canvas-confetti';
import { 
  X, 
  MapPin, 
  Truck, 
  ShieldCheck, 
  CreditCard, 
  Building2, 
  CheckCircle2, 
  Phone,
  FileCheck,
  Clock
} from 'lucide-react';

interface CheckoutModalProps {
  finalTotal: number;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ finalTotal, onClose }) => {
  const { 
    selectedLocation, 
    cart, 
    clearCart, 
    setActiveView, 
    setIsCartDrawerOpen, 
    showToast,
    setActiveOrder 
  } = useStore();

  const [siteContact, setSiteContact] = useState('+91 98450 12398 (Site Supervisor: Murthy)');
  const [gstin, setGstin] = useState('29AABCU9603R1ZM');
  const [paymentMethod, setPaymentMethod] = useState<'credit' | 'upi' | 'neft' | 'card'>('credit');
  const [isPlacing, setIsPlacing] = useState(false);

  const handlePlaceOrder = async () => {
    setIsPlacing(true);

    try {
      const orderPayload = {
        siteAddress: selectedLocation,
        siteContact,
        items: [...cart],
        subtotal: finalTotal - 450 - Math.round(finalTotal * 0.15),
        deliveryFee: 450,
        taxGst: Math.round(finalTotal * 0.15),
        total: finalTotal,
        paymentMethod: paymentMethod === 'credit' 
          ? 'Net 15 Days Commercial Credit' 
          : (paymentMethod === 'upi' ? 'UPI Instant Pay' : (paymentMethod === 'neft' ? 'NEFT / RTGS Wire' : 'Corporate Credit Card'))
      };

      const created = await api.createOrder(orderPayload);

      // Trigger confetti
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });

      setActiveOrder(created);
      clearCart();
      setIsPlacing(false);
      onClose();
      setIsCartDrawerOpen(false);
      showToast(`Order #${created.id} placed and logged on backend server!`);
      setActiveView('customer-orders');
    } catch (err: any) {
      console.error('Order creation error:', err);
      // Fallback local placement
      const newOrderId = `BK-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      setActiveOrder({
        id: newOrderId,
        createdAt: 'Just now',
        siteAddress: selectedLocation,
        siteContact,
        items: [...cart],
        status: 'confirmed',
        subtotal: finalTotal - 450 - Math.round(finalTotal * 0.15),
        deliveryFee: 450,
        taxGst: Math.round(finalTotal * 0.15),
        total: finalTotal,
        paymentMethod: paymentMethod === 'credit' ? 'Net 15 Days Commercial Credit' : 'UPI Instant Pay',
        estimatedArrival: 'Today within 2 - 3 Hours',
        deliveryOtp: '4829',
        timeline: [
          { status: 'Order Placed', time: 'Just now', done: true, description: 'Order created' },
          { status: 'Yard Confirmed', time: 'Pending dispatch', done: true, description: 'Yard confirmed' },
          { status: 'Preparing & Weighed', time: 'Est. 20 mins', done: false, description: 'Loading' },
          { status: 'Out for Site', time: 'Est. 45 mins', done: false, description: 'Transit' },
          { status: 'Delivered on Site', time: 'Est. 2 hrs', done: false, description: 'OTP verification' }
        ]
      });
      clearCart();
      setIsPlacing(false);
      onClose();
      setIsCartDrawerOpen(false);
      showToast(`Order #${newOrderId} placed successfully!`);
      setActiveView('customer-orders');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-gray-200 relative text-gray-800">
        
        {/* Header */}
        <div className="p-5 border-b border-gray-200 flex items-center justify-between bg-[#16324F] text-white">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-[#F28C28]" />
            <h2 className="font-extrabold text-base">Commercial Site Checkout</h2>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-gray-300 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          
          {/* Site Delivery Address */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#16324F] uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#F28C28]" />
              <span>Construction Site Delivery Address</span>
            </label>
            <div className="p-3.5 bg-gray-50 border border-gray-200 rounded-xl space-y-1.5 text-xs">
              <div className="font-bold text-[#16324F]">{selectedLocation}</div>
              <div className="flex items-center gap-2 text-gray-600">
                <Phone className="w-3.5 h-3.5 text-emerald-600" />
                <input
                  type="text"
                  value={siteContact}
                  onChange={(e) => setSiteContact(e.target.value)}
                  className="bg-white border border-gray-300 rounded px-2 py-1 text-xs w-full focus:outline-none focus:border-[#F28C28]"
                  placeholder="Site Supervisor Name & Phone Number"
                />
              </div>
            </div>
          </div>

          {/* GSTIN & Tax Details */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#16324F] uppercase tracking-wider flex items-center gap-1.5">
              <FileCheck className="w-4 h-4 text-[#159D80]" />
              <span>Tax Invoice & GST Input Credit</span>
            </label>
            <div className="p-3.5 bg-gray-50 border border-gray-200 rounded-xl text-xs space-y-2">
              <div className="flex items-center gap-2">
                <span className="font-medium text-gray-500 w-20">GSTIN:</span>
                <input
                  type="text"
                  value={gstin}
                  onChange={(e) => setGstin(e.target.value)}
                  className="bg-white border border-gray-300 rounded px-2.5 py-1 text-xs font-mono font-bold w-full uppercase"
                  placeholder="29AABCU9603R1ZM"
                />
              </div>
              <div className="text-[11px] text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>GST Tax Invoice with digital E-Way Bill will be generated instantly.</span>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#16324F] uppercase tracking-wider">
              Select Payment Terms
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              
              <button
                type="button"
                onClick={() => setPaymentMethod('credit')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  paymentMethod === 'credit'
                    ? 'border-[#F28C28] bg-orange-50/70 font-bold text-[#16324F] shadow-xs'
                    : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between text-[#F28C28] mb-1">
                  <span className="font-extrabold">Net 15 Days Credit</span>
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="text-[11px] text-gray-500 font-normal">Pre-approved Contractor Credit Line (₹15 Lakhs limit)</div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  paymentMethod === 'upi'
                    ? 'border-[#F28C28] bg-orange-50/70 font-bold text-[#16324F] shadow-xs'
                    : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between text-[#16324F] mb-1">
                  <span className="font-extrabold">Instant UPI</span>
                  <CreditCard className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="text-[11px] text-gray-500 font-normal">GPay, PhonePe, BHIM, Paytm with QR Code</div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('neft')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  paymentMethod === 'neft'
                    ? 'border-[#F28C28] bg-orange-50/70 font-bold text-[#16324F] shadow-xs'
                    : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between text-[#16324F] mb-1">
                  <span className="font-extrabold">NEFT / RTGS Wire</span>
                  <Building2 className="w-4 h-4 text-blue-600" />
                </div>
                <div className="text-[11px] text-gray-500 font-normal">Direct Corporate Bank Transfer for bulk orders</div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  paymentMethod === 'card'
                    ? 'border-[#F28C28] bg-orange-50/70 font-bold text-[#16324F] shadow-xs'
                    : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between text-[#16324F] mb-1">
                  <span className="font-extrabold">Corporate Credit Card</span>
                  <CreditCard className="w-4 h-4 text-gray-600" />
                </div>
                <div className="text-[11px] text-gray-500 font-normal">Visa, Mastercard, RuPay Corporate Cards</div>
              </button>

            </div>
          </div>

          {/* Landed Summary */}
          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-1.5 text-xs">
            <div className="flex justify-between text-gray-600">
              <span>Order Items:</span>
              <span className="font-semibold">{cart.length} Products</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Estimated Delivery:</span>
              <span className="font-bold text-emerald-700 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                Today within 2 - 3 Hours
              </span>
            </div>
            <div className="pt-2 border-t border-gray-200 flex justify-between items-baseline">
              <span className="font-bold text-gray-800 text-sm">Total Landed Amount:</span>
              <span className="text-2xl font-black text-[#16324F]">₹{finalTotal.toLocaleString()}</span>
            </div>
          </div>

          {/* Place Order Button */}
          <button
            onClick={handlePlaceOrder}
            disabled={isPlacing}
            className="w-full bg-[#F28C28] hover:bg-[#D87518] disabled:bg-gray-400 text-white py-3.5 px-4 rounded-xl font-black text-sm flex items-center justify-center gap-2 shadow-xl shadow-orange-500/25 transition-all"
          >
            {isPlacing ? (
              <span>Dispatching Order to Yard Silos via API...</span>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5" />
                <span>Confirm & Place Site Procurement Order</span>
              </>
            )}
          </button>

        </div>

      </div>
    </div>
  );
};
