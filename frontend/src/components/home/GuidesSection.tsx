import React from 'react';
import { BookOpen, ArrowRight, Clock } from 'lucide-react';

export const GuidesSection: React.FC = () => {
  const articles = [
    {
      title: 'TMT Steel Bar Selection: Fe 500D vs Fe 550D for High-Rise Structures',
      category: 'Structural Engineering',
      readTime: '4 min read',
      image: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80',
      description: 'Understanding yield stress, elongation percentage, and seismic ductility factors for multistory residential towers.'
    },
    {
      title: 'Monsoon Waterproofing Checklist: Sunken Slabs, Terrace & Basements',
      category: 'Chemicals & Protection',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80',
      description: 'Best practices for 2K polymer modified elastomeric coatings and crystalline injections to prevent efflorescence.'
    },
    {
      title: 'On-Site Sand Quality Testing: Field Silt Jar Test in 15 Minutes',
      category: 'Material Testing',
      readTime: '3 min read',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
      description: 'Step-by-step method to ensure river sand or manufactured M-sand has under 5% silt content before batching.'
    }
  ];

  return (
    <section className="py-6 sm:py-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F28C28] uppercase tracking-wider mb-1">
              <BookOpen className="w-3.5 h-3.5" />
              BuildKart Site Academy
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#16324F] tracking-tight">
              Construction Insights & Field Guides
            </h2>
          </div>

          <button className="text-xs sm:text-sm font-bold text-[#F28C28] hover:text-[#D87518] flex items-center gap-1">
            <span>Read All Guides</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3 Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {articles.map((art, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-200/90 overflow-hidden shadow-xs hover:shadow-lg transition-all group flex flex-col justify-between"
            >
              <div className="relative h-44 overflow-hidden bg-gray-100">
                <img
                  src={art.image}
                  alt={art.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-2.5 left-2.5 bg-black/70 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded">
                  {art.category}
                </span>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 text-[11px] text-gray-400 mb-2">
                    <Clock className="w-3 h-3" />
                    <span>{art.readTime}</span>
                  </div>

                  <h3 className="font-extrabold text-sm text-[#16324F] group-hover:text-[#F28C28] transition-colors line-clamp-2 mb-1.5">
                    {art.title}
                  </h3>

                  <p className="text-xs text-gray-500 line-clamp-2">
                    {art.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-100 mt-3 flex items-center text-xs font-bold text-[#159D80]">
                  <span>Read Full Technical Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
