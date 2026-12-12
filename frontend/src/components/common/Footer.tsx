import React from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  HardHat, 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  CreditCard
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { setSelectedCategory, setActiveView, setIsAuthModalOpen } = useStore();

  return (
    <footer className="w-full bg-[#16324F] text-white pt-10 pb-6 border-t border-blue-900/60 mt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Clean 4-Column Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8 text-xs">
          
          {/* Brand Info */}
          <div className="col-span-2 md:col-span-1 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-[#F28C28] flex items-center justify-center text-white font-bold">
                <HardHat className="w-5 h-5" />
              </div>
              <span className="text-xl font-black tracking-tight">
                Build<span className="text-[#F28C28]">Kart</span>
              </span>
            </div>
            <p className="text-gray-300 text-[11px] leading-relaxed">
              Order construction materials directly from trusted local suppliers with fast site delivery.
            </p>
            <div className="space-y-1 text-gray-300 text-[11px]">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>1800-420-BUILD</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>support@buildkart.in</span>
              </div>
            </div>
          </div>

          {/* Shop Categories */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-sm text-white">Materials</h4>
            <ul className="space-y-1.5 text-gray-300 text-[11px]">
              <li>
                <button onClick={() => { setSelectedCategory('cement'); setActiveView('catalog'); }} className="hover:text-[#F28C28]">
                  Cement
                </button>
              </li>
              <li>
                <button onClick={() => { setSelectedCategory('steel'); setActiveView('catalog'); }} className="hover:text-[#F28C28]">
                  TMT Steel
                </button>
              </li>
              <li>
                <button onClick={() => { setSelectedCategory('sand'); setActiveView('catalog'); }} className="hover:text-[#F28C28]">
                  Sand & Aggregates
                </button>
              </li>
              <li>
                <button onClick={() => { setSelectedCategory('bricks'); setActiveView('catalog'); }} className="hover:text-[#F28C28]">
                  Bricks & Blocks
                </button>
              </li>
              <li>
                <button onClick={() => { setSelectedCategory('paints'); setActiveView('catalog'); }} className="hover:text-[#F28C28]">
                  Paints & Colors
                </button>
              </li>
            </ul>
          </div>

          {/* Easy Access */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-sm text-white">Quick Links</h4>
            <ul className="space-y-1.5 text-gray-300 text-[11px]">
              <li>
                <button onClick={() => setActiveView('catalog')} className="hover:text-[#F28C28]">
                  Browse All Materials
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('comparison')} className="hover:text-[#F28C28]">
                  Compare Prices
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('estimator')} className="hover:text-[#F28C28]">
                  Material Calculator
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('customer-orders')} className="hover:text-[#F28C28]">
                  Track Order
                </button>
              </li>
            </ul>
          </div>

          {/* Partner Portals */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-sm text-white">Partner Portals</h4>
            <ul className="space-y-1.5 text-gray-300 text-[11px]">
              <li>
                <button onClick={() => setIsAuthModalOpen(true)} className="hover:text-[#F28C28]">
                  Become a Supplier
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('supplier-portal')} className="hover:text-[#F28C28]">
                  Supplier Portal
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('driver-portal')} className="hover:text-[#F28C28]">
                  Driver App
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('admin-portal')} className="hover:text-[#F28C28]">
                  Admin Console
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-5 border-t border-blue-900/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-gray-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>© 2026 BuildKart. Verified Materials & GST Billing.</span>
          </div>

          <div className="flex items-center gap-2 text-gray-300">
            <CreditCard className="w-3.5 h-3.5 text-gray-400" />
            <span>UPI / Cards / NetBanking / Cash on Delivery</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
