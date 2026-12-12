import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS } from '../../data/mockData';
import { Product } from '../../types';
import { api } from '../../services/api';
import { InteractiveGpsMap } from '../common/InteractiveGpsMap';
import { 
  Truck, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  FileText, 
  Heart, 
  Package, 
  RotateCw, 
  User, 
  Building, 
  Key 
} from 'lucide-react';

export const CustomerDashboard: React.FC = () => {
  const { activeOrder, setActiveOrder, wishlist, showToast, currentUser } = useStore();
  const [activeTab, setActiveTab] = useState<'tracking' | 'history' | 'addresses' | 'wishlist'>('tracking');

  // Interactive timeline step progress simulation
  const handleAdvanceOrder = async () => {
    try {
      const updated = await api.updateOrderStatus(activeOrder.id);
      setActiveOrder(updated);
      showToast(`Order #${updated.id} status updated to: ${updated.status.toUpperCase()} via API`);
    } catch {
      setActiveOrder((prev) => {
        const nextStatusMap: Record<string, 'placed' | 'confirmed' | 'preparing' | 'dispatched' | 'delivered'> = {
          'placed': 'confirmed',
          'confirmed': 'preparing',
          'preparing': 'dispatched',
          'dispatched': 'delivered',
          'delivered': 'delivered'
        };
        const nextStatus = nextStatusMap[prev.status] || 'delivered';

        const updatedTimeline = prev.timeline.map((step, idx) => {
          if (nextStatus === 'confirmed' && idx <= 1) return { ...step, done: true };
          if (nextStatus === 'preparing' && idx <= 2) return { ...step, done: true };
          if (nextStatus === 'dispatched' && idx <= 3) return { ...step, done: true };
          if (nextStatus === 'delivered') return { ...step, done: true };
          return step;
        });

        showToast(`Order #${prev.id} status updated to: ${nextStatus.toUpperCase()}`);

        return {
          ...prev,
          status: nextStatus,
          timeline: updatedTimeline
        };
      });
    }
  };

  const wishlistedProducts = PRODUCTS.filter((p: Product) => wishlist.includes(p.id));

  return (
    <div className="py-6 px-4 sm:px-6 max-w-7xl mx-auto">
      
      {/* Dashboard Header */}
      <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#16324F] to-[#214467] text-white flex items-center justify-center font-bold text-xl shadow-md">
            {(currentUser?.name || 'Guest User').split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-[#16324F]">
                {currentUser?.name || 'Guest Customer'}
              </h1>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                {currentUser ? 'Signed In' : 'Guest View'}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5">
              {currentUser?.emailOrPhone || 'Sign in to save orders to your account'}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1.5 bg-[#F5F7FA] p-1 rounded-2xl border border-gray-200 text-xs font-bold overflow-x-auto">
          <button
            onClick={() => setActiveTab('tracking')}
            className={`px-3.5 py-2 rounded-xl transition-all ${
              activeTab === 'tracking' ? 'bg-[#16324F] text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Live Tracking
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-3.5 py-2 rounded-xl transition-all ${
              activeTab === 'history' ? 'bg-[#16324F] text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Order History
          </button>
          <button
            onClick={() => setActiveTab('addresses')}
            className={`px-3.5 py-2 rounded-xl transition-all ${
              activeTab === 'addresses' ? 'bg-[#16324F] text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Saved Addresses
          </button>
          <button
            onClick={() => setActiveTab('wishlist')}
            className={`px-3.5 py-2 rounded-xl transition-all ${
              activeTab === 'wishlist' ? 'bg-[#16324F] text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Wishlist ({wishlist.length})
          </button>
        </div>
      </div>

      {/* Main Tab Content */}
      {activeTab === 'tracking' && (
        <div className="space-y-6">
          
          {/* Active Order Card */}
          <div className="bg-white rounded-3xl p-5 sm:p-7 border border-gray-200 shadow-md space-y-6">
            
            {/* Top Bar of Order */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-100 gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-[#F28C28] uppercase tracking-wider">
                    Site Delivery in Progress
                  </span>
                  <span className="text-xs text-gray-400">•</span>
                  <span className="text-xs text-gray-500">{activeOrder.createdAt}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-[#16324F]">
                  Order #{activeOrder.id}
                </h2>
              </div>

              <div className="text-left sm:text-right">
                <div className="text-xs text-gray-500">Delivery To:</div>
                <div className="font-bold text-sm text-[#16324F]">Indiranagar Site #42, Gate 2</div>
              </div>
            </div>

            {/* Live Interactive GPS Map & Real-time Delivery Tracker */}
            <InteractiveGpsMap />

            {/* Site Address & Payment Summary */}
            <div className="bg-[#F8FAFC] p-4 sm:p-5 rounded-2xl border border-gray-200 text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                <span className="font-extrabold text-sm text-[#16324F] flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#F28C28]" />
                  Delivery & Site Contact
                </span>
                <span className="text-emerald-700 font-bold bg-emerald-100 px-2.5 py-0.5 rounded-full text-[11px]">
                  ✓ Verified Site Gate
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 text-gray-700">
                <div>
                  <div className="font-bold text-[#16324F] text-xs">Site Location:</div>
                  <div className="mt-0.5 text-gray-600">{activeOrder.siteAddress}</div>
                  <div className="mt-1 text-gray-500">Contact: {activeOrder.siteContact}</div>
                </div>

                <div className="sm:text-right">
                  <div className="text-gray-500">Payment Status:</div>
                  <div className="font-bold text-[#16324F] mt-0.5">{activeOrder.paymentMethod}</div>
                  <div className="mt-1 text-base font-black text-[#16324F]">
                    Total Amount: ₹{activeOrder.total.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>

            {/* Order Items List */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="font-extrabold text-sm text-[#16324F] mb-3">
                Materials in this Delivery ({activeOrder.items.length})
              </h3>
              <div className="space-y-2">
                {activeOrder.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-gray-50 p-3 rounded-xl border border-gray-200 text-xs">
                    <div className="flex items-center gap-3">
                      <img src={item.product.image} alt={item.product.name} className="w-10 h-10 object-cover rounded-lg" />
                      <div>
                        <h4 className="font-bold text-[#16324F]">{item.product.name}</h4>
                        <div className="text-gray-500">Yard: {item.product.supplierName}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-[#16324F]">{item.quantity} {item.product.unit}</div>
                      <div className="text-gray-500">₹{(item.product.price * item.quantity).toLocaleString()}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* Wishlist Tab */}
      {activeTab === 'wishlist' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm">
          <h2 className="text-xl font-black text-[#16324F] mb-4">Saved Site Materials</h2>
          {wishlistedProducts.length === 0 ? (
            <div className="text-center py-12 text-gray-500 text-xs">No materials saved yet.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {wishlistedProducts.map((p: Product) => (
                <div key={p.id} className="border border-gray-200 rounded-2xl p-4 flex gap-3">
                  <img src={p.image} alt={p.name} className="w-16 h-16 object-cover rounded-xl" />
                  <div className="flex-1">
                    <h3 className="font-bold text-xs text-[#16324F] line-clamp-1">{p.name}</h3>
                    <div className="font-black text-sm text-[#F28C28] mt-1">₹{p.price.toLocaleString()}</div>
                    <div className="text-[10px] text-gray-400">{p.supplierName}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Past Orders Tab */}
      {activeTab === 'history' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm">
          <h2 className="text-xl font-black text-[#16324F] mb-4">Order History & Invoices</h2>
          <div className="space-y-3">
            {[
              { id: 'BK-2026-7814', date: 'Oct 12, 2026', items: '200 Bags UltraTech PPC Cement', total: '₹77,000', status: 'Delivered' },
              { id: 'BK-2026-6921', date: 'Oct 04, 2026', items: '5 Tonnes Tata Tiscon 550D TMT', total: '₹3,22,500', status: 'Delivered' },
              { id: 'BK-2026-5128', date: 'Sep 26, 2026', items: '2 Tippers M-Sand Zone II (30 Tonnes)', total: '₹43,500', status: 'Delivered' }
            ].map((ord, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-200 text-xs">
                <div>
                  <div className="font-extrabold text-[#16324F]">Order #{ord.id}</div>
                  <div className="text-gray-500 text-[11px]">{ord.items} • {ord.date}</div>
                </div>
                <div className="text-right flex items-center gap-4">
                  <div>
                    <div className="font-black text-[#16324F]">{ord.total}</div>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                      {ord.status}
                    </span>
                  </div>
                  <button className="text-[#F28C28] font-bold hover:underline flex items-center gap-1 text-[11px]">
                    <FileText className="w-3.5 h-3.5" /> PDF Invoice
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Saved Sites Tab */}
      {activeTab === 'addresses' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm">
          <h2 className="text-xl font-black text-[#16324F] mb-4">Construction Sites & Gate Access</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 border-2 border-[#F28C28] bg-orange-50/40 rounded-2xl">
              <div className="flex justify-between font-bold text-[#16324F] mb-1">
                <span>Site #42 (Primary)</span>
                <span className="text-[#F28C28] text-[10px] uppercase font-extrabold">Active Site</span>
              </div>
              <p className="text-gray-600 mb-2">12th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru - 560038</p>
              <div className="text-gray-500 text-[11px]">Supervisor: Murthy (+91 98450 12398)</div>
            </div>

            <div className="p-4 border border-gray-200 bg-white rounded-2xl">
              <div className="flex justify-between font-bold text-[#16324F] mb-1">
                <span>Whitefield Tower Site</span>
                <span className="text-gray-400 text-[10px]">Gate #2</span>
              </div>
              <p className="text-gray-600 mb-2">Near ITPL Main Road, Whitefield, Bengaluru - 560066</p>
              <div className="text-gray-500 text-[11px]">Supervisor: Anand (+91 94480 88214)</div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
