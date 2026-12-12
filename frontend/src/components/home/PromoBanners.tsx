import React from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  Zap, 
  Truck, 
  Clock, 
  ShieldAlert, 
  ArrowRight, 
  Layers, 
  FileSpreadsheet, 
  Building2 
} from 'lucide-react';

export const PromoBanners: React.FC = () => {
  const { setActiveView, setSelectedCategory, showToast } = useStore();

  const handleBulkQuoteModal = () => {
    showToast('Bulk Quotation Desk opened. Dedicated site manager assigned.');
    setActiveView('comparison');
  };

  return (
    <section className="py-6 sm:py-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        
        {/* Banner 1: Quick Delivery */}
        <div className="bg-gradient-to-br from-emerald-900 to-[#16324F] rounded-2xl md:rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-lg border border-emerald-500/20 flex flex-col justify-between group">
          <div className="absolute -right-6 -bottom-6 w-40 h-40 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none"></div>

          <div>
            <div className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-bold mb-4">
              <Zap className="w-3.5 h-3.5 fill-emerald-300" />
              <span>Express Site Delivery • Under 3 Hours</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
              Need urgent materials on site today?
            </h3>

            <p className="text-gray-300 text-xs sm:text-sm mb-6 leading-relaxed max-w-md">
              Order small batches, waterproofing kits, CPVC fittings, drill bits, and urgent cement bags. Dispatched instantly from our closest micro-fulfillment depot.
            </p>

            <div className="grid grid-cols-3 gap-2 mb-6 text-center text-xs">
              <div className="bg-white/10 rounded-xl p-2.5 backdrop-blur-xs">
                <Clock className="w-4 h-4 mx-auto mb-1 text-emerald-400" />
                <div className="font-bold text-white">90 - 180 Mins</div>
                <div className="text-[10px] text-gray-300">Transit Time</div>
              </div>
              <div className="bg-white/10 rounded-xl p-2.5 backdrop-blur-xs">
                <Truck className="w-4 h-4 mx-auto mb-1 text-emerald-400" />
                <div className="font-bold text-white">Electric Fleet</div>
                <div className="text-[10px] text-gray-300">Zero Emissions</div>
              </div>
              <div className="bg-white/10 rounded-xl p-2.5 backdrop-blur-xs">
                <ShieldAlert className="w-4 h-4 mx-auto mb-1 text-emerald-400" />
                <div className="font-bold text-white">No Site Delay</div>
                <div className="text-[10px] text-gray-300">Live Driver GPS</div>
              </div>
            </div>
          </div>

          <button
            onClick={() => { setSelectedCategory(null); setActiveView('catalog'); }}
            className="self-start bg-[#159D80] hover:bg-[#0F7862] text-white px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 shadow-md transition-all group-hover:scale-105"
          >
            <span>Shop Quick Delivery</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Banner 2: Bulk Construction Orders */}
        <div className="bg-gradient-to-br from-[#16324F] to-[#0D2034] rounded-2xl md:rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-lg border border-orange-500/20 flex flex-col justify-between group">
          <div className="absolute -right-6 -bottom-6 w-40 h-40 bg-orange-500/10 rounded-full blur-2xl pointer-events-none"></div>

          <div>
            <div className="inline-flex items-center gap-1.5 bg-[#F28C28]/20 text-orange-300 border border-[#F28C28]/30 px-3 py-1 rounded-full text-xs font-bold mb-4">
              <Building2 className="w-3.5 h-3.5" />
              <span>Full Truckloads & Project Procurement</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
              Commercial Bulk Construction Quotes
            </h3>

            <p className="text-gray-300 text-xs sm:text-sm mb-6 leading-relaxed max-w-md">
              Save big on 10+ tonnes of TMT steel, 500+ bags of cement, and multi-tipper aggregates. Direct factory pricing, mill test certificates, and customized GST billing.
            </p>

            <div className="grid grid-cols-3 gap-2 mb-6 text-center text-xs">
              <div className="bg-white/10 rounded-xl p-2.5 backdrop-blur-xs">
                <Layers className="w-4 h-4 mx-auto mb-1 text-[#F28C28]" />
                <div className="font-bold text-white">Full Truckload</div>
                <div className="text-[10px] text-gray-300">Trailer & Tipper</div>
              </div>
              <div className="bg-white/10 rounded-xl p-2.5 backdrop-blur-xs">
                <FileSpreadsheet className="w-4 h-4 mx-auto mb-1 text-[#F28C28]" />
                <div className="font-bold text-white">BOQ Upload</div>
                <div className="text-[10px] text-gray-300">Direct Quote</div>
              </div>
              <div className="bg-white/10 rounded-xl p-2.5 backdrop-blur-xs">
                <Building2 className="w-4 h-4 mx-auto mb-1 text-[#F28C28]" />
                <div className="font-bold text-white">Net 15/30 Days</div>
                <div className="text-[10px] text-gray-300">Verified Credit</div>
              </div>
            </div>
          </div>

          <button
            onClick={handleBulkQuoteModal}
            className="self-start bg-[#F28C28] hover:bg-[#D87518] text-white px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 shadow-md transition-all group-hover:scale-105"
          >
            <span>Request Bulk Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
