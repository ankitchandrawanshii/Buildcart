import React, { useState, useEffect, useRef } from 'react';
import { 
  Truck, 
  MapPin, 
  Phone, 
  MessageSquare, 
  CheckCircle2, 
  Clock, 
  Copy, 
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

// Route waypoints
const ROUTE_POINTS = [
  { x: 50, y: 290, name: 'Deccan Silo Yard Depot', type: 'yard' },
  { x: 150, y: 240, name: 'Weighbridge Checkpoint', type: 'checkpoint' },
  { x: 280, y: 190, name: 'Ring Road Highway', type: 'checkpoint' },
  { x: 420, y: 130, name: 'Indiranagar Flyover', type: 'checkpoint' },
  { x: 540, y: 80, name: 'Your Construction Site', type: 'site' }
];

export const InteractiveGpsMap: React.FC = () => {
  const [progress, setProgress] = useState(55); // 0 to 100%
  const [copiedOtp, setCopiedOtp] = useState(false);
  const [showCallModal, setShowCallModal] = useState(false);
  const [showWhatsappModal, setShowWhatsappModal] = useState(false);
  const [etaMinutes, setEtaMinutes] = useState(14);

  const requestRef = useRef<number | null>(null);

  // Smooth continuous animation for realistic live movement
  useEffect(() => {
    let lastTime = performance.now();

    const animate = (time: number) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;

      setProgress((prev) => {
        if (prev >= 100) return 100;
        // Slow realistic progress
        return prev + delta * 0.4;
      });

      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  // Calculate truck coordinates on route
  const getCoordinatesAtProgress = (pct: number) => {
    const totalSegments = ROUTE_POINTS.length - 1;
    const segmentIndex = Math.min(
      totalSegments - 1,
      Math.floor((pct / 100) * totalSegments)
    );
    const segmentProgress = ((pct / 100) * totalSegments) - segmentIndex;

    const p1 = ROUTE_POINTS[segmentIndex];
    const p2 = ROUTE_POINTS[segmentIndex + 1];

    const x = p1.x + (p2.x - p1.x) * segmentProgress;
    const y = p1.y + (p2.y - p1.y) * segmentProgress;

    const angleRad = Math.atan2(p2.y - p1.y, p2.x - p1.x);
    const angleDeg = (angleRad * 180) / Math.PI;

    return { x, y, angle: angleDeg };
  };

  const truckPos = getCoordinatesAtProgress(progress);
  const distanceKmRemaining = ((1 - progress / 100) * 8.6).toFixed(1);

  const handleCopyOtp = () => {
    navigator.clipboard?.writeText('4829');
    setCopiedOtp(true);
    setTimeout(() => setCopiedOtp(false), 2000);
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-200 shadow-lg overflow-hidden">
      
      {/* 1. Main Status Banner (Super clear like Blinkit / Zomato) */}
      <div className="bg-gradient-to-r from-[#16324F] to-[#214467] text-white p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-[#F28C28] flex items-center justify-center text-white shadow-md">
                <Truck className="w-7 h-7" />
              </div>
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-white animate-ping"></span>
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 text-xs font-bold px-2.5 py-0.5 rounded-full mb-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                On the way to your site
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                Arriving in ~{progress >= 100 ? '0' : etaMinutes} mins
              </h2>
              <p className="text-xs text-gray-300 mt-0.5">
                {progress >= 100 ? 'Truck has arrived at Site Gate #2' : `${distanceKmRemaining} km away • Tata 407 (KA 03 D 7419)`}
              </p>
            </div>
          </div>

          {/* Prominent, easy-to-understand Security OTP Box */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 sm:px-5 sm:py-3 border border-white/20 flex items-center justify-between sm:justify-start gap-4">
            <div>
              <div className="text-[11px] text-gray-300 font-semibold uppercase tracking-wider">
                Gate Security OTP
              </div>
              <div className="text-2xl font-black text-[#F28C28] tracking-widest mt-0.5">
                4 8 2 9
              </div>
              <div className="text-[10px] text-gray-300">
                Share with driver after unloading
              </div>
            </div>

            <button
              onClick={handleCopyOtp}
              className="bg-white text-[#16324F] hover:bg-gray-100 px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1 shadow-sm transition-all"
            >
              {copiedOtp ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* 2. Visual Live Map Canvas */}
      <div className="relative w-full h-[280px] sm:h-[340px] bg-[#EEF4F9] overflow-hidden select-none">
        
        <svg viewBox="0 0 600 340" className="w-full h-full">
          {/* Subtle street grid pattern */}
          <defs>
            <pattern id="streetGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#DCE6EF" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#streetGrid)" />

          {/* Decorative City Lake */}
          <path d="M 220,40 Q 290,20 330,70 T 380,100 Q 320,130 250,110 Z" fill="#D2E4F2" />
          <text x="280" y="80" fill="#7C9DB6" fontSize="10" fontWeight="bold">City Reservoir</text>

          {/* Background Secondary Roads */}
          <path d="M 0,160 Q 250,180 600,140" fill="none" stroke="#CAD8E4" strokeWidth="6" />
          <path d="M 200,0 Q 220,170 260,340" fill="none" stroke="#CAD8E4" strokeWidth="6" />
          <path d="M 420,0 Q 440,170 480,340" fill="none" stroke="#CAD8E4" strokeWidth="6" />

          {/* Main Delivery Highway Route */}
          <path
            d="M 50,290 Q 150,240 280,190 T 540,80"
            fill="none"
            stroke="#B8CDDC"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Travelled Route Highlight */}
          <path
            d="M 50,290 Q 150,240 280,190 T 540,80"
            fill="none"
            stroke="#F28C28"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="8 6"
            className="animate-pulse"
          />

          {/* Destination Pin (Your Site) */}
          <g transform="translate(540, 80)">
            <circle cx="0" cy="0" r="22" fill="#F28C28" opacity="0.2" className="animate-ping" />
            <circle cx="0" cy="0" r="14" fill="#F28C28" />
            <circle cx="0" cy="0" r="6" fill="#FFFFFF" />
            {/* Label */}
            <rect x="-65" y="-38" width="130" height="24" rx="6" fill="#16324F" />
            <text x="0" y="-22" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">
              🏗️ Your Construction Site
            </text>
          </g>

          {/* Origin Pin (Supplier Depot) */}
          <g transform="translate(50, 290)">
            <circle cx="0" cy="0" r="10" fill="#159D80" stroke="#FFFFFF" strokeWidth="3" />
            <rect x="-45" y="14" width="90" height="20" rx="5" fill="#FFFFFF" stroke="#D1D9E0" strokeWidth="1" />
            <text x="0" y="28" textAnchor="middle" fill="#16324F" fontSize="9" fontWeight="bold">
              🏭 Supplier Yard
            </text>
          </g>

          {/* Moving Delivery Truck */}
          <g transform={`translate(${truckPos.x}, ${truckPos.y})`}>
            {/* Pulse */}
            <circle cx="0" cy="0" r="18" fill="#F28C28" opacity="0.3" className="animate-ping" />
            
            {/* Truck Icon */}
            <g transform={`rotate(${truckPos.angle})`}>
              <rect x="-14" y="-8" width="28" height="16" rx="4" fill="#16324F" stroke="#FFFFFF" strokeWidth="2" />
              <rect x="5" y="-6" width="6" height="12" rx="1.5" fill="#F28C28" />
              <line x1="-8" y1="-5" x2="-8" y2="5" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.6" />
            </g>

            {/* Bubble above truck */}
            <g transform="translate(0, -28)">
              <rect x="-45" y="-10" width="90" height="20" rx="6" fill="#16324F" stroke="#F28C28" strokeWidth="1.5" />
              <text x="0" y="4" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="bold">
                🚚 Delivery Truck
              </text>
            </g>
          </g>
        </svg>

        {/* Simple live status badge */}
        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-md border border-gray-200 text-xs font-bold text-[#16324F] flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Live GPS: Outer Ring Road</span>
        </div>
      </div>

      {/* 3. Driver Contact & Actions (Super friendly & simple) */}
      <div className="p-5 sm:p-6 bg-white flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Driver Profile */}
        <div className="flex items-center gap-3.5 w-full sm:w-auto">
          <div className="w-13 h-13 rounded-2xl bg-[#16324F] text-white flex items-center justify-center font-black text-lg shadow-sm border-2 border-orange-400">
            RK
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base text-[#16324F]">Ramesh Kumar</span>
              <span className="text-amber-500 font-bold text-xs">★ 4.9</span>
            </div>
            <div className="text-xs text-gray-500 mt-0.5">
              Tata 407 Platform Lorry • <strong>KA 03 D 7419</strong>
            </div>
          </div>
        </div>

        {/* 2 Big Action Buttons */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={() => setShowCallModal(true)}
            className="flex-1 sm:flex-initial bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
          >
            <Phone className="w-4 h-4" />
            <span>Call Driver</span>
          </button>

          <button
            onClick={() => setShowWhatsappModal(true)}
            className="flex-1 sm:flex-initial bg-[#25D366] hover:bg-[#20ba59] text-white px-5 py-3 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
          >
            <MessageSquare className="w-4 h-4" />
            <span>WhatsApp Instructions</span>
          </button>
        </div>

      </div>

      {/* 4. 4 Simple Order Progress Steps */}
      <div className="bg-[#F8FAFC] p-4 sm:p-5 border-t border-gray-200">
        <div className="grid grid-cols-4 gap-2 text-center text-xs">
          
          <div className="flex flex-col items-center">
            <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold mb-1">
              ✓
            </div>
            <span className="font-bold text-gray-800 text-[11px]">Order Placed</span>
            <span className="text-[10px] text-gray-400">10:15 AM</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold mb-1">
              ✓
            </div>
            <span className="font-bold text-gray-800 text-[11px]">Loaded at Yard</span>
            <span className="text-[10px] text-gray-400">10:30 AM</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-7 h-7 rounded-full bg-[#F28C28] text-white flex items-center justify-center text-xs font-bold mb-1 animate-pulse">
              🚚
            </div>
            <span className="font-extrabold text-[#F28C28] text-[11px]">On the Way</span>
            <span className="text-[10px] text-gray-500">~14 mins left</span>
          </div>

          <div className="flex flex-col items-center opacity-50">
            <div className="w-7 h-7 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center text-xs font-bold mb-1">
              4
            </div>
            <span className="font-medium text-gray-600 text-[11px]">Delivered</span>
            <span className="text-[10px] text-gray-400">Gate #2</span>
          </div>

        </div>
      </div>

      {/* Driver Call Modal */}
      {showCallModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-sm">
              <Phone className="w-7 h-7" />
            </div>
            <div>
              <h4 className="font-black text-lg text-[#16324F]">Call Driver Ramesh Kumar</h4>
              <p className="text-xs text-gray-500 mt-0.5">Tata 407 Platform Lorry (KA 03 D 7419)</p>
              <div className="text-2xl font-black text-emerald-600 mt-2">+91 94481 77312</div>
            </div>
            <div className="flex gap-2 pt-2">
              <a
                href="tel:+919448177312"
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl font-bold text-xs"
              >
                Call Now
              </a>
              <button
                onClick={() => setShowCallModal(false)}
                className="px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* WhatsApp Modal */}
      {showWhatsappModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
              <div className="w-10 h-10 rounded-xl bg-[#25D366] text-white flex items-center justify-center">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-base text-[#16324F]">Send Site Instructions</h4>
                <p className="text-xs text-gray-500">Quick message to driver via WhatsApp</p>
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 p-3.5 rounded-2xl text-xs text-gray-800 space-y-1 font-sans">
              <div className="font-bold text-emerald-900">Hello Ramesh,</div>
              <div>Please enter through <strong>Gate #2</strong> near the tower crane.</div>
              <div>Security verification OTP is <strong>4829</strong>.</div>
            </div>

            <div className="flex gap-2 pt-2">
              <a
                href={`https://wa.me/919448177312?text=${encodeURIComponent(
                  'Hello Ramesh, please enter Indiranagar Site via Gate #2. Security verification OTP is 4829.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-[#25D366] hover:bg-[#20ba59] text-white py-2.5 rounded-xl font-bold text-xs text-center"
              >
                Send via WhatsApp
              </a>
              <button
                onClick={() => setShowWhatsappModal(false)}
                className="px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
