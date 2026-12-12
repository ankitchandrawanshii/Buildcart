import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS, CATEGORIES } from '../../data/mockData';
import { Product } from '../../types';
import { 
  Filter, 
  Grid3X3, 
  List, 
  Star, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Heart, 
  ShoppingCart, 
  ChevronRight, 
  Search, 
  SlidersHorizontal,
  Plus,
  Minus,
  Sparkles,
  GitCompare
} from 'lucide-react';

export const ProductCatalog: React.FC = () => {
  const { 
    selectedCategory, 
    setSelectedCategory, 
    searchQuery, 
    setSearchQuery,
    addToCart, 
    toggleWishlist, 
    isWishlisted,
    setActiveProductModal,
    setActiveView,
    products,
    categories
  } = useStore();

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<string>('relevance');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [maxDistance, setMaxDistance] = useState<number>(25);
  const [deliveryTypeFilter, setDeliveryTypeFilter] = useState<string>('all');
  const [inStockOnly, setInStockOnly] = useState<boolean>(true);
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const getQty = (id: string, moq: number) => quantities[id] || moq || 1;

  const handleQtyChange = (id: string, delta: number, moq: number) => {
    const current = getQty(id, moq);
    const newQty = Math.max(moq || 1, current + delta);
    setQuantities((prev) => ({ ...prev, [id]: newQty }));
  };

  // Filter products
  const filteredProducts = products.filter((product) => {
    // Category match
    if (selectedCategory && product.category !== selectedCategory) {
      return false;
    }
    // Search query match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = product.name.toLowerCase().includes(q);
      const matchBrand = product.brand.toLowerCase().includes(q);
      const matchCat = product.category.toLowerCase().includes(q);
      if (!matchName && !matchBrand && !matchCat) return false;
    }
    // Brand filter
    if (selectedBrand !== 'all' && product.brand !== selectedBrand) {
      return false;
    }
    // Distance filter
    if (product.supplierDistance > maxDistance) {
      return false;
    }
    // Delivery type filter
    if (deliveryTypeFilter !== 'all' && product.deliveryType !== 'both' && product.deliveryType !== deliveryTypeFilter) {
      return false;
    }
    // Stock filter
    if (inStockOnly && product.stock <= 0) {
      return false;
    }
    return true;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'distance') return a.supplierDistance - b.supplierDistance;
    return 0; // relevance
  });

  const allBrands = Array.from(new Set(products.map((p) => p.brand)));

  return (
    <div className="py-6 px-4 sm:px-6 max-w-7xl mx-auto">
      
      {/* 1. Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-gray-500 mb-4">
        <button onClick={() => setActiveView('home')} className="hover:text-[#16324F]">Home</button>
        <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
        <button onClick={() => setSelectedCategory(null)} className="hover:text-[#16324F]">Building Materials Catalog</button>
        {selectedCategory && (
          <>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="font-bold text-[#F28C28] capitalize">{selectedCategory}</span>
          </>
        )}
      </nav>

      {/* 2. Page Title & Count */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#16324F] tracking-tight">
            {selectedCategory ? `${selectedCategory.toUpperCase()} Materials` : 'All Construction Materials'}
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Showing <span className="font-bold text-[#16324F]">{sortedProducts.length}</span> verified products available for site dispatch
          </p>
        </div>

        {/* View Toggle & Sorting */}
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white border border-gray-200 rounded-xl p-1 text-xs">
            <span className="text-gray-500 px-2 font-medium">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent font-bold text-gray-800 pr-2 focus:outline-none cursor-pointer"
            >
              <option value="relevance">Relevance</option>
              <option value="price-low">Lowest Unit Price</option>
              <option value="price-high">Highest Unit Price</option>
              <option value="rating">Highest Yard Rating</option>
              <option value="distance">Closest Yard Distance</option>
            </select>
          </div>

          <div className="flex items-center bg-white border border-gray-200 rounded-xl p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'grid' ? 'bg-[#16324F] text-white' : 'text-gray-500 hover:text-gray-800'
              }`}
              title="Grid View"
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'list' ? 'bg-[#16324F] text-white' : 'text-gray-500 hover:text-gray-800'
              }`}
              title="List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 3. Main Grid with Sidebar Filter */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Filter Sidebar (3 Cols) */}
        <div className="lg:col-span-3 bg-white rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <span className="font-black text-sm text-[#16324F] flex items-center gap-1.5">
              <SlidersHorizontal className="w-4 h-4 text-[#F28C28]" />
              Filter Materials
            </span>
            <button
              onClick={() => {
                setSelectedCategory(null);
                setSelectedBrand('all');
                setMaxDistance(25);
                setDeliveryTypeFilter('all');
                setSearchQuery('');
              }}
              className="text-[11px] font-bold text-gray-400 hover:text-[#F28C28]"
            >
              Reset
            </button>
          </div>

          {/* Category Filter */}
          <div>
            <label className="block text-xs font-bold text-[#16324F] mb-2 uppercase tracking-wider">
              Category
            </label>
            <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between ${
                  selectedCategory === null ? 'bg-orange-50 text-[#F28C28] font-bold' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <span>All Categories</span>
                <span className="text-[10px] text-gray-400">{products.length}</span>
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between ${
                    selectedCategory === cat.id ? 'bg-orange-50 text-[#F28C28] font-bold' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <span>{cat.name}</span>
                  <span className="text-[10px] text-gray-400">
                    {products.filter((p) => p.category === cat.id).length}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Brand Filter */}
          <div>
            <label className="block text-xs font-bold text-[#16324F] mb-2 uppercase tracking-wider">
              Brand / Manufacturer
            </label>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 text-xs rounded-xl p-2.5 focus:outline-none focus:border-[#F28C28]"
            >
              <option value="all">All Brands</option>
              {allBrands.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>

          {/* Yard Distance Slider */}
          <div>
            <div className="flex items-center justify-between text-xs font-bold text-[#16324F] mb-1 uppercase tracking-wider">
              <span>Yard Proximity</span>
              <span className="text-[#F28C28]">{maxDistance} km</span>
            </div>
            <input
              type="range"
              min={2}
              max={30}
              value={maxDistance}
              onChange={(e) => setMaxDistance(Number(e.target.value))}
              className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#F28C28]"
            />
            <div className="flex justify-between text-[10px] text-gray-400 mt-1">
              <span>2 km (Express)</span>
              <span>15 km</span>
              <span>30 km (Metropolitan)</span>
            </div>
          </div>

          {/* Delivery Method Filter */}
          <div>
            <label className="block text-xs font-bold text-[#16324F] mb-2 uppercase tracking-wider">
              Delivery Logistics
            </label>
            <div className="space-y-1.5 text-xs text-gray-700">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="deliveryType"
                  checked={deliveryTypeFilter === 'all'}
                  onChange={() => setDeliveryTypeFilter('all')}
                  className="text-[#F28C28] focus:ring-[#F28C28]"
                />
                <span>All Delivery Options</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="deliveryType"
                  checked={deliveryTypeFilter === 'platform'}
                  onChange={() => setDeliveryTypeFilter('platform')}
                  className="text-[#F28C28] focus:ring-[#F28C28]"
                />
                <span>Platform Managed Fleet (Live GPS)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="deliveryType"
                  checked={deliveryTypeFilter === 'supplier'}
                  onChange={() => setDeliveryTypeFilter('supplier')}
                  className="text-[#F28C28] focus:ring-[#F28C28]"
                />
                <span>Supplier Self Delivery</span>
              </label>
            </div>
          </div>

          {/* In Stock Only Checkbox */}
          <div className="pt-2 border-t border-gray-100">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-gray-700">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="rounded text-[#159D80] focus:ring-[#159D80]"
              />
              <span>In Stock for Immediate Loading</span>
            </label>
          </div>
        </div>

        {/* Right Products Area (9 Cols) */}
        <div className="lg:col-span-9 space-y-4">
          {sortedProducts.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-gray-200">
              <div className="w-12 h-12 rounded-full bg-orange-100 text-[#F28C28] mx-auto flex items-center justify-center mb-3">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-[#16324F]">No materials matched your filter criteria</h3>
              <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
                Try widening your delivery radius or clearing active brand filters.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory(null);
                  setSelectedBrand('all');
                  setMaxDistance(30);
                  setSearchQuery('');
                }}
                className="mt-4 bg-[#F28C28] text-white px-4 py-2 rounded-xl text-xs font-bold"
              >
                Clear All Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            /* Grid View (3 columns) */
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {sortedProducts.map((product) => {
                const currentQty = getQty(product.id, product.moq);
                const wish = isWishlisted(product.id);

                return (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl border border-gray-200 hover:border-gray-300 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between overflow-hidden group"
                  >
                    <div className="relative h-44 bg-gray-100 overflow-hidden cursor-pointer" onClick={() => setActiveProductModal(product)}>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <button
                        onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
                        className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors shadow-xs"
                      >
                        <Heart className={`w-4 h-4 ${wish ? 'fill-red-500 text-red-500' : ''}`} />
                      </button>

                      <div className="absolute bottom-2 left-2.5 bg-black/70 backdrop-blur-sm text-white text-[10px] px-2 py-0.5 rounded">
                        In Stock: {product.stock.toLocaleString()} {product.unit.split(' ')[1] || 'units'}
                      </div>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="font-extrabold text-[#F28C28] text-[11px] uppercase">{product.brand}</span>
                          <div className="flex items-center gap-1 font-semibold text-gray-700 text-[11px]">
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                            <span>{product.rating}</span>
                          </div>
                        </div>

                        <h3 
                          onClick={() => setActiveProductModal(product)}
                          className="font-bold text-sm text-[#16324F] hover:text-[#F28C28] transition-colors line-clamp-2 cursor-pointer mb-2"
                        >
                          {product.name}
                        </h3>

                        <div className="bg-gray-50 p-2 rounded-lg text-xs space-y-1 mb-3 border border-gray-100">
                          <div className="flex items-center justify-between text-gray-600 text-[11px]">
                            <span className="truncate max-w-[150px] font-medium">{product.supplierName}</span>
                            <span className="text-[#F28C28] font-bold">{product.supplierDistance} km</span>
                          </div>
                          <div className="flex items-center justify-between text-gray-500 text-[11px]">
                            <span>Lead time:</span>
                            <span className="text-emerald-700 font-semibold">{product.estimatedDelivery}</span>
                          </div>
                        </div>

                        <div className="mb-3">
                          <span className="text-lg font-black text-[#16324F]">₹{product.price.toLocaleString()}</span>
                          <span className="text-xs text-gray-500 ml-1">/ {product.unit}</span>
                          <div className="text-[10px] text-gray-400">Min Order: {product.moq} {product.unit.split(' ')[1] || 'units'}</div>
                        </div>
                      </div>

                      <div className="space-y-2 pt-2 border-t border-gray-100">
                        <div className="flex items-center gap-2">
                          <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-gray-50">
                            <button
                              onClick={() => handleQtyChange(product.id, -1, product.moq)}
                              className="px-2 py-1 hover:bg-gray-200"
                            >
                              <Minus className="w-3 h-3 text-gray-600" />
                            </button>
                            <span className="px-2.5 py-1 text-xs font-bold text-[#16324F] min-w-8 text-center bg-white">
                              {currentQty}
                            </span>
                            <button
                              onClick={() => handleQtyChange(product.id, 1, product.moq)}
                              className="px-2 py-1 hover:bg-gray-200"
                            >
                              <Plus className="w-3 h-3 text-gray-600" />
                            </button>
                          </div>

                          <button
                            onClick={() => addToCart(product, currentQty)}
                            className="flex-1 bg-[#F28C28] hover:bg-[#D87518] text-white py-1.5 px-3 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                          >
                            <ShoppingCart className="w-3.5 h-3.5" />
                            <span>Add to Cart</span>
                          </button>
                        </div>

                        {product.quotes && product.quotes.length > 1 && (
                          <button
                            onClick={() => setActiveView('comparison')}
                            className="w-full text-center text-[11px] font-bold text-[#159D80] hover:underline flex items-center justify-center gap-1"
                          >
                            <GitCompare className="w-3 h-3" />
                            <span>Compare {product.quotes.length} yard prices</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* List View */
            <div className="space-y-3">
              {sortedProducts.map((product) => {
                const currentQty = getQty(product.id, product.moq);
                return (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl border border-gray-200 hover:border-gray-300 p-4 shadow-xs flex flex-col sm:flex-row items-center gap-4 group"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      onClick={() => setActiveProductModal(product)}
                      className="w-full sm:w-36 h-28 object-cover rounded-xl bg-gray-100 cursor-pointer shrink-0"
                    />

                    <div className="flex-1 space-y-1 text-left w-full">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-[#F28C28] uppercase">{product.brand}</span>
                        <div className="flex items-center gap-1 font-semibold text-xs text-gray-700">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>{product.rating}</span>
                        </div>
                      </div>

                      <h3
                        onClick={() => setActiveProductModal(product)}
                        className="font-bold text-sm text-[#16324F] hover:text-[#F28C28] cursor-pointer"
                      >
                        {product.name}
                      </h3>

                      <p className="text-xs text-gray-500 line-clamp-1">{product.description}</p>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 pt-1">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#F28C28]" />
                          {product.supplierName} ({product.supplierDistance} km)
                        </span>
                        <span className="flex items-center gap-1 text-emerald-700 font-medium">
                          <Clock className="w-3 h-3" />
                          {product.estimatedDelivery}
                        </span>
                      </div>
                    </div>

                    <div className="text-right shrink-0 flex flex-col justify-between sm:w-44 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100 w-full sm:w-auto">
                      <div>
                        <div className="text-xl font-black text-[#16324F]">₹{product.price.toLocaleString()}</div>
                        <div className="text-xs text-gray-400">/ {product.unit}</div>
                      </div>

                      <button
                        onClick={() => addToCart(product, currentQty)}
                        className="mt-3 bg-[#F28C28] hover:bg-[#D87518] text-white py-2 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        <span>Add ({currentQty})</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
