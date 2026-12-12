import React from 'react';
import { useStore } from '../../context/StoreContext';
import { ArrowRight } from 'lucide-react';

export const CategoryGrid: React.FC = () => {
  const { setSelectedCategory, setActiveView, categories } = useStore();

  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setActiveView('catalog');
  };

  return (
    <section className="py-5 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg sm:text-xl font-black text-[#16324F]">
            Shop by Category
          </h2>

          <button
            onClick={() => { setSelectedCategory(null); setActiveView('catalog'); }}
            className="text-xs sm:text-sm font-bold text-[#F28C28] hover:text-[#D87518] flex items-center gap-1"
          >
            <span>See All</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              className="group bg-white rounded-2xl p-2.5 border border-gray-200 hover:border-[#F28C28] shadow-xs hover:shadow-md transition-all text-center"
            >
              <div className="w-full h-24 rounded-xl overflow-hidden bg-gray-100 mb-2">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="font-bold text-xs sm:text-sm text-[#16324F] group-hover:text-[#F28C28] truncate px-1">
                {category.name}
              </div>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};
