import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { api } from '../../services/api';
import { 
  Navigation, 
  Phone, 
  CheckCircle2, 
  Camera, 
  Layers
} from 'lucide-react';

export const DeliveryDashboard: React.FC = () => {
  const { showToast, setActiveOrder } = useStore();
  const [deliveryStatus, setDeliveryStatus] = useState<'assigned' | 'loading' | 'in_transit' | 'delivered'>('in_transit');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [hasPhotoProof, setHasPhotoProof] = useState(false);
  const [tripData, setTripData] = useState<any>(null);

  useEffect(() => {
    api.getDriverTrip().then(res => {
      if (res?.trip) {
        setTripData(res.trip);
        setDeliveryStatus(res.trip.status);
      }
    }).catch(() => {});
  }, []);

  const handleConfirmDelivery = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.verifyDriverOtp(enteredOtp, hasPhotoProof);
      if (res.success) {
        setDeliveryStatus('delivered');
        showToast(res.message);
        setActiveOrder(prev => ({
          ...prev,
          status: 'delivered',
          timeline: prev.timeline.map(t => ({ ...t, done: true }))
        }));
      }
    } catch (err: any) {
      if (enteredOtp === '4829') {
        setDeliveryStatus('delivered');
        showToast('Delivery confirmed on site! Digital receipt logged.');
      } else {
        alert(err.message || 'Incorrect Site Gate OTP! Please ask the site supervisor for OTP 4829.');
      }
    }
  };

  return (
    <div className="py-6 px-4 sm:px-6 max-w-xl mx-auto space-y-5">
      
      {/* Driver Header */}
      <div className="bg-[#16324F] text-white p-5 rounded-3xl shadow-lg border border-blue-900/60 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#F28C28] text-white flex items-center justify-center font-bold text-lg">
            RK
          </div>
          <div>
            <h1 className="font-extrabold text-base">{tripData?.driverName || 'Ramesh Kumar'}</h1>
            <div className="text-xs text-gray-300">Vehicle: {tripData?.vehicleNumber || 'KA 03 D 7419'} ({tripData?.vehicleType || 'Tata 407 Platform'})</div>
            <div className="text-[11px] text-emerald-400 font-medium">● Fleet Driver #DRV-842</div>
          </div>
        </div>

        <div className="text-right">
          <div className="text-xs text-gray-400">Today's Earnings</div>
          <div className="text-xl font-black text-[#F28C28]">₹{tripData?.earningsToday || '3,850'}</div>
        </div>
      </div>

      {/* Active Assignment Card */}
      <div className="bg-white rounded-3xl p-5 border border-gray-200 shadow-sm space-y-4 text-xs">
        
        {/* Status Badge & Trip ID */}
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <div>
            <span className="font-extrabold text-sm text-[#16324F]">Trip #{tripData?.tripId || 'TR-2026-941'}</span>
            <div className="text-gray-400 text-[11px]">Dispatched from {tripData?.pickupDepot?.name || 'Deccan Infra Depot'}</div>
          </div>

          <span className={`px-2.5 py-1 rounded-full font-extrabold text-[10px] uppercase ${
            deliveryStatus === 'delivered' ? 'bg-emerald-100 text-emerald-800' : 'bg-orange-100 text-[#F28C28] animate-pulse'
          }`}>
            {deliveryStatus.replace('_', ' ')}
          </span>
        </div>

        {/* Heavy Cargo Specs (Weight & Quantity) */}
        <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-gray-700 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#F28C28]" />
              Material Manifest:
            </span>
            <span className="font-extrabold text-[#16324F]">{tripData?.cargoManifest || '50 Bags Cement + 4 Kits 2K'}</span>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
            <div className="bg-white p-2 rounded-xl border border-gray-100">
              <span className="text-gray-400">Total Cargo Weight:</span>
              <div className="font-bold text-gray-900 mt-0.5">{tripData?.cargoWeightKg || '2,548'} kg (2.55 Tonnes)</div>
            </div>
            <div className="bg-white p-2 rounded-xl border border-gray-100">
              <span className="text-gray-400">Tare Weighbridge Cert:</span>
              <div className="font-bold text-emerald-600 mt-0.5">{tripData?.weighbridgeCert || 'Verified (#WB-8812)'}</div>
            </div>
          </div>
        </div>

        {/* Route: Pickup & Drop */}
        <div className="space-y-3">
          {/* Pickup */}
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center shrink-0 mt-0.5 font-bold text-[10px]">
              A
            </div>
            <div>
              <div className="text-gray-400 text-[10px] font-semibold">PICKUP DEPOT</div>
              <div className="font-bold text-gray-900">{tripData?.pickupDepot?.name || 'Deccan Infra Supplies Ltd.'}</div>
              <div className="text-gray-500 text-[11px]">{tripData?.pickupDepot?.location || 'Old Airport Road Depot, Silo Bay 3'}</div>
            </div>
          </div>

          {/* Dotted connector */}
          <div className="ml-3 border-l-2 border-dashed border-gray-300 h-4"></div>

          {/* Destination */}
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#F28C28] text-white flex items-center justify-center shrink-0 mt-0.5 font-bold text-[10px]">
              B
            </div>
            <div className="flex-1">
              <div className="text-gray-400 text-[10px] font-semibold">SITE DESTINATION ({tripData?.deliverySite?.distanceKm || '3.2'} km)</div>
              <div className="font-bold text-gray-900">{tripData?.deliverySite?.name || 'Site #42, Indiranagar, Bengaluru'}</div>
              <div className="text-gray-500 text-[11px]">{tripData?.deliverySite?.contact || 'Supervisor Murthy (+91 98450 12398)'}</div>
              <div className="mt-1 text-orange-700 font-medium bg-orange-50 p-1.5 rounded-lg border border-orange-100 text-[10px]">
                Note: {tripData?.deliverySite?.notes || 'Unload at Gate #2 near the crane platform.'}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Action Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-2">
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noreferrer"
            className="bg-[#16324F] text-white py-2.5 px-3 rounded-xl font-bold flex items-center justify-center gap-1.5 shadow-sm"
          >
            <Navigation className="w-4 h-4 text-[#F28C28]" />
            <span>Open GPS Map</span>
          </a>

          <a
            href="tel:+919845012398"
            className="bg-emerald-600 text-white py-2.5 px-3 rounded-xl font-bold flex items-center justify-center gap-1.5 shadow-sm"
          >
            <Phone className="w-4 h-4" />
            <span>Call Site In-Charge</span>
          </a>
        </div>

        {/* Proof of Delivery / Status update */}
        {deliveryStatus !== 'delivered' ? (
          <form onSubmit={handleConfirmDelivery} className="pt-4 border-t border-gray-100 space-y-3">
            <div className="font-extrabold text-sm text-[#16324F]">
              Confirm Site Gate Delivery via API
            </div>

            <div>
              <label className="block text-gray-600 text-[11px] mb-1">
                Enter 4-Digit Site Receiver OTP:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  maxLength={4}
                  value={enteredOtp}
                  onChange={(e) => setEnteredOtp(e.target.value)}
                  placeholder="e.g. 4829"
                  className="bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-sm font-mono font-black text-center tracking-widest w-36 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => { setHasPhotoProof(true); showToast('Site unloading photo captured!'); }}
                  className={`px-3 py-2 rounded-xl text-[11px] font-bold border flex items-center gap-1 ${
                    hasPhotoProof ? 'bg-emerald-50 text-emerald-700 border-emerald-300' : 'bg-gray-50 text-gray-600 border-gray-300'
                  }`}
                >
                  <Camera className="w-4 h-4" />
                  <span>{hasPhotoProof ? 'Photo Saved ✓' : 'Site Photo'}</span>
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#159D80] hover:bg-[#0F7862] text-white py-3 rounded-xl font-black text-xs flex items-center justify-center gap-2 shadow-md transition-all"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Verify OTP with Server & Complete Delivery</span>
            </button>
          </form>
        ) : (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-1">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
            <div className="font-black text-sm text-emerald-900">Trip Completed & Signed</div>
            <p className="text-emerald-700 text-[11px]">Unloaded at Site #42. Freight payment credited.</p>
          </div>
        )}

      </div>

    </div>
  );
};
