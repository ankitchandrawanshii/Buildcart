import React from 'react';
import { CONTRACTOR_REVIEWS } from '../../data/mockData';
import { Star, ShieldCheck, Quote, HardHat } from 'lucide-react';

export const ContractorReviews: React.FC = () => {
  return (
    <section className="py-6 sm:py-8 px-4 sm:px-6 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#159D80] mb-1">
            <ShieldCheck className="w-4 h-4" />
            Verified Construction Site Feedback
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#16324F] tracking-tight">
            Trusted by Top Builders & Civil Engineers
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Over 2,400+ active construction projects across Bengaluru procure weekly via BuildKart
          </p>
        </div>

        {/* 3 Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {CONTRACTOR_REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-200/90 shadow-xs flex flex-col justify-between hover:shadow-lg transition-shadow"
            >
              <div>
                {/* Rating & Date */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-0.5">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] text-gray-400 font-medium">
                    {review.date}
                  </span>
                </div>

                {/* Content */}
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed mb-4 italic">
                  "{review.content}"
                </p>
              </div>

              {/* Author footer */}
              <div className="pt-3 border-t border-gray-100 flex items-center gap-3">
                <img
                  src={review.avatar}
                  alt={review.author}
                  className="w-10 h-10 rounded-full object-cover border border-gray-200"
                />
                <div>
                  <h4 className="font-extrabold text-xs text-[#16324F]">
                    {review.author}
                  </h4>
                  <div className="text-[11px] text-gray-500">
                    {review.role} • <span className="text-gray-700 font-medium">{review.project}</span>
                  </div>
                  <div className="text-[10px] text-emerald-600 font-semibold flex items-center gap-0.5 mt-0.5">
                    <ShieldCheck className="w-3 h-3 text-emerald-500" />
                    <span>{review.verifiedSite}</span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
