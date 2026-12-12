import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { api } from '../../services/api';
import { 
  Calculator, 
  ArrowRight
} from 'lucide-react';

export const CostEstimator: React.FC = () => {
  const { setActiveView, showToast } = useStore();
  const [areaSqFt, setAreaSqFt] = useState<number>(1500);
  const [qualityGrade, setQualityGrade] = useState<'Standard' | 'Premium'>('Standard');
  const [calc, setCalc] = useState<any>(null);

  useEffect(() => {
    api.calculateEstimate(areaSqFt, qualityGrade).then(res => {
      if (res?.calculation) setCalc(res.calculation);
    }).catch(() => {});
  }, [areaSqFt, qualityGrade]);

  const multiplier = qualityGrade === 'Premium' ? 1.15 : 1.0;
  const estimatedCementBags = calc?.cementBags ?? Math.round(areaSqFt * 0.42 * multiplier);
  const estimatedSteelTonnes = calc?.steelTonnes ?? Number((areaSqFt * 0.0036 * multiplier).toFixed(1));
  const estimatedSandCft = calc?.sandCft ?? Math.round(areaSqFt * 1.85 * multiplier);
  const estimatedBricks = calc?.bricksPieces ?? Math.round(areaSqFt * 16 * multiplier);

  const totalMinBudget = calc?.estimatedBudgetMin ?? Math.round((estimatedCementBags * 385 + estimatedSteelTonnes * 64500 + Math.round((estimatedSandCft / 25) * 1450) + estimatedBricks * 9.5) * 0.95);
  const totalMaxBudget = calc?.estimatedBudgetMax ?? Math.round((estimatedCementBags * 385 + estimatedSteelTonnes * 64500 + Math.round((estimatedSandCft / 25) * 1450) + estimatedBricks * 9.5) * 1.05);

  const handleCreateBOQ = () => {
    showToast(`Site BOQ generated for ${areaSqFt} sq.ft (${qualityGrade} Grade). Routing to quotation engine.`);
    setActiveView('comparison');
  };

  return (
    <section className="py-6 sm:py-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        
        <div className="bg-[#16324F] rounded-2xl md:rounded-3xl p-6 sm:p-8 lg:p-10 text-white shadow-xl border border-blue-900/50">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Inputs */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-1.5 bg-[#F28C28]/20 text-orange-300 border border-[#F28C28]/30 px-3 py-1 rounded-full text-xs font-bold">
                <Calculator className="w-3.5 h-3.5" />
                <span>Civil Engineering Site Estimator</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                Estimate your site material needs in seconds
              </h2>

              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                Enter your project’s planned built-up slab area to compute accurate structural quantities for cement, TMT rebars, sand, and bricks based on NBC (National Building Code) thumb rules.
              </p>

              {/* Input Area Slider & Numbers */}
              <div className="space-y-4 pt-2">
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold mb-2">
                    <span className="text-gray-200">Built-Up Area (sq. ft):</span>
                    <span className="text-[#F28C28] text-base font-extrabold">{areaSqFt.toLocaleString()} sq.ft</span>
                  </div>
                  <input
                    type="range"
                    min={500}
                    max={10000}
                    step={100}
                    value={areaSqFt}
                    onChange={(e) => setAreaSqFt(Number(e.target.value))}
                    className="w-full h-2 bg-[#214467] rounded-lg appearance-none cursor-pointer accent-[#F28C28]"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                    <span>500 sq.ft (Single floor)</span>
                    <span>2,500 sq.ft (Duplex)</span>
                    <span>10,000 sq.ft (Apartment)</span>
                  </div>
                </div>

                {/* Construction Grade Selector */}
                <div>
                  <label className="block text-xs font-semibold text-gray-200 mb-2">
                    Construction Specification:
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setQualityGrade('Standard')}
                      className={`p-2.5 rounded-xl text-xs font-bold transition-all border text-left ${
                        qualityGrade === 'Standard'
                          ? 'bg-[#F28C28] text-white border-[#F28C28]'
                          : 'bg-[#214467]/50 text-gray-300 border-blue-400/20 hover:bg-[#214467]'
                      }`}
                    >
                      <div>Standard Residential</div>
                      <div className="text-[10px] opacity-80 font-normal">Fe500D TMT, PPC Cement</div>
                    </button>

                    <button
                      onClick={() => setQualityGrade('Premium')}
                      className={`p-2.5 rounded-xl text-xs font-bold transition-all border text-left ${
                        qualityGrade === 'Premium'
                          ? 'bg-[#F28C28] text-white border-[#F28C28]'
                          : 'bg-[#214467]/50 text-gray-300 border-blue-400/20 hover:bg-[#214467]'
                      }`}
                    >
                      <div>Heavy Structural / Commercial</div>
                      <div className="text-[10px] opacity-80 font-normal">Fe550D TMT, High-Strength Silo</div>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Result Card (White Clean Card from image) */}
            <div className="lg:col-span-6 bg-white text-gray-800 rounded-2xl p-5 sm:p-6 shadow-2xl border border-gray-100">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
                <div>
                  <h3 className="font-extrabold text-sm text-[#16324F]">
                    Computed Material Quantities
                  </h3>
                  <p className="text-[11px] text-gray-400">
                    Sufficient for RCC Foundation, Beams, Slabs & Masonry
                  </p>
                </div>
                <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                  IS 456 Standards
                </span>
              </div>

              {/* Computed 4 metrics */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-gray-50 p-3 rounded-xl border border-gray-200/80">
                  <div className="text-[11px] text-gray-500 font-medium">Cement Bags</div>
                  <div className="text-xl font-black text-[#16324F] mt-0.5">
                    ~{estimatedCementBags.toLocaleString()} <span className="text-xs font-normal text-gray-400">bags</span>
                  </div>
                  <div className="text-[10px] text-gray-400 mt-0.5">50kg PPC/OPC</div>
                </div>

                <div className="bg-gray-50 p-3 rounded-xl border border-gray-200/80">
                  <div className="text-[11px] text-gray-500 font-medium">TMT Steel</div>
                  <div className="text-xl font-black text-[#16324F] mt-0.5">
                    ~{estimatedSteelTonnes} <span className="text-xs font-normal text-gray-400">Tonnes</span>
                  </div>
                  <div className="text-[10px] text-gray-400 mt-0.5">8mm to 25mm Rebars</div>
                </div>

                <div className="bg-gray-50 p-3 rounded-xl border border-gray-200/80">
                  <div className="text-[11px] text-gray-500 font-medium">M-Sand / Aggregates</div>
                  <div className="text-xl font-black text-[#16324F] mt-0.5">
                    ~{estimatedSandCft.toLocaleString()} <span className="text-xs font-normal text-gray-400">cft</span>
                  </div>
                  <div className="text-[10px] text-gray-400 mt-0.5">Zone II Concreting</div>
                </div>

                <div className="bg-gray-50 p-3 rounded-xl border border-gray-200/80">
                  <div className="text-[11px] text-gray-500 font-medium">Bricks / AAC Blocks</div>
                  <div className="text-xl font-black text-[#16324F] mt-0.5">
                    ~{estimatedBricks.toLocaleString()} <span className="text-xs font-normal text-gray-400">pcs</span>
                  </div>
                  <div className="text-[10px] text-gray-400 mt-0.5">Standard 9x4x3"</div>
                </div>
              </div>

              {/* Estimated Budget Summary */}
              <div className="bg-orange-50/70 p-3.5 rounded-xl border border-orange-200/60 mb-4">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-semibold text-gray-700">Estimated Raw Materials Landed Cost:</span>
                  <span className="text-xs text-emerald-600 font-bold">Includes Freight</span>
                </div>
                <div className="text-2xl font-black text-[#16324F]">
                  ₹{totalMinBudget.toLocaleString()} - ₹{totalMaxBudget.toLocaleString()}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={handleCreateBOQ}
                className="w-full bg-[#F28C28] hover:bg-[#D87518] text-white py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all active:scale-98"
              >
                <span>Request Consolidated Site Quote (BOQ)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
