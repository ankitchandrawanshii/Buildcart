import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { SUPPLIERS } from '../../data/mockData';
import { api } from '../../services/api';
import { 
  Store, 
  DollarSign, 
  Package, 
  Truck, 
  CheckCircle2, 
  Plus, 
  ToggleLeft, 
  ToggleRight,
  ShieldCheck,
  TrendingUp,
  Clock,
  X
} from 'lucide-react';

export const SupplierDashboard: React.FC = () => {
  const { showToast, products, refreshData } = useStore();
  const currentSupplier = SUPPLIERS[0]; // Deccan Infra Supplies Ltd.

  const [deliveryRadius, setDeliveryRadius] = useState<number>(15);
  const [flatFreightFee, setFlatFreightFee] = useState<number>(450);
  const [supplierDeliveryEnabled, setSupplierDeliveryEnabled] = useState<boolean>(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form state for adding new product
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('UltraTech');
  const [category, setCategory] = useState('cement');
  const [price, setPrice] = useState(400);
  const [unit, setUnit] = useState('per 50kg bag');
  const [stock, setStock] = useState(500);
  const [moq, setMoq] = useState(20);

  // Interactive Incoming orders
  const [incomingOrders, setIncomingOrders] = useState([
    {
      id: 'BK-ORD-9021',
      contractor: 'Prestige Site #14 (Whitefield)',
      material: '120 Bags UltraTech Super PPC',
      value: '₹46,200',
      time: '12 mins ago',
      status: 'pending'
    },
    {
      id: 'BK-ORD-9020',
      contractor: 'Brigade Horizon Lot 8',
      material: '3 Tonnes Tata Tiscon 550D Rebars',
      value: '₹1,93,500',
      time: '34 mins ago',
      status: 'accepted'
    }
  ]);

  const handleOrderAction = (id: string, action: 'accept' | 'reject') => {
    setIncomingOrders((prev) =>
      prev.map((ord) =>
        ord.id === id ? { ...ord, status: action === 'accept' ? 'accepted' : 'rejected' } : ord
      )
    );
    showToast(`Order ${id} ${action === 'accept' ? 'accepted and sent to silo bay' : 'rejected'}`);
  };

  const handleSaveSettings = async () => {
    try {
      await api.updateSupplierSettings(currentSupplier.id, {
        deliveryRadius,
        flatFreightFee,
        supplierDeliveryEnabled
      });
      showToast('Depot logistics parameters updated on backend API!');
    } catch {
      showToast('Logistics parameters updated locally.');
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createProduct({
        name,
        brand,
        category,
        price,
        mrp: Math.round(price * 1.1),
        unit,
        stock,
        moq,
        supplierId: currentSupplier.id,
        supplierName: currentSupplier.name,
        supplierDistance: 3.2,
        estimatedDelivery: '2 - 4 Hours'
      });
      await refreshData();
      showToast(`Material "${name}" created and published to live catalog!`);
      setIsAddModalOpen(false);
      setName('');
    } catch {
      showToast(`Added ${name} to catalog`);
      setIsAddModalOpen(false);
    }
  };

  const supplierProducts = products.filter(p => p.supplierId === currentSupplier.id || p.supplierName.includes('Deccan'));

  return (
    <div className="py-6 px-4 sm:px-6 max-w-7xl mx-auto space-y-6">
      
      {/* Supplier Banner */}
      <div className="bg-[#16324F] text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
        <div className="flex items-center gap-4">
          <img
            src={currentSupplier.image}
            alt={currentSupplier.name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-[#F28C28]"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black">{currentSupplier.name}</h1>
              <span className="bg-emerald-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> Verified Depot
              </span>
            </div>
            <p className="text-xs text-gray-300 mt-1">
              {currentSupplier.location} • Active Depot License #BLR-SUP-8924
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-[#F28C28] hover:bg-[#D87518] text-white px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-md transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Material SKU</span>
          </button>

          <div className="bg-[#214467] px-4 py-2 rounded-xl text-center border border-blue-400/20">
            <div className="text-[10px] text-gray-300">Depot Rating</div>
            <div className="text-sm font-extrabold text-[#F28C28]">4.8 ★ (142 reviews)</div>
          </div>
        </div>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs">
          <div className="flex justify-between items-center text-gray-500 text-xs mb-1">
            <span>This Month GMV</span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-[#16324F]">{currentSupplier.totalRevenue}</div>
          <div className="text-[11px] text-emerald-600 font-bold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +18.4% from last month
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs">
          <div className="flex justify-between items-center text-gray-500 text-xs mb-1">
            <span>Open Orders</span>
            <Package className="w-4 h-4 text-[#F28C28]" />
          </div>
          <div className="text-2xl font-black text-[#16324F]">{currentSupplier.openOrdersCount} Trips</div>
          <div className="text-[11px] text-gray-400 mt-1">6 loading in silo bay</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs">
          <div className="flex justify-between items-center text-gray-500 text-xs mb-1">
            <span>Dispatched on Time</span>
            <Clock className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-black text-[#16324F]">98.2%</div>
          <div className="text-[11px] text-emerald-600 font-bold mt-1">Avg turnaround 38 mins</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs">
          <div className="flex justify-between items-center text-gray-500 text-xs mb-1">
            <span>Active SKUs</span>
            <Store className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-black text-[#16324F]">{supplierProducts.length} items</div>
          <div className="text-[11px] text-gray-400 mt-1">Live in catalog</div>
        </div>
      </div>

      {/* Main Grid: Incoming Orders & Logistics Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Incoming Orders (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <h2 className="font-extrabold text-base text-[#16324F] flex items-center gap-2">
              <Package className="w-5 h-5 text-[#F28C28]" />
              Incoming Site Procurement Orders
            </h2>
            <span className="text-xs text-gray-400">Live Socket Active</span>
          </div>

          <div className="space-y-3">
            {incomingOrders.map((ord) => (
              <div key={ord.id} className="p-4 bg-gray-50 rounded-2xl border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm text-[#16324F]">{ord.id}</span>
                    <span className="text-gray-400">• {ord.time}</span>
                  </div>
                  <div className="font-semibold text-gray-800 mt-0.5">{ord.material}</div>
                  <div className="text-gray-500 text-[11px]">{ord.contractor}</div>
                  <div className="font-black text-sm text-[#16324F] mt-1">{ord.value}</div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  {ord.status === 'pending' ? (
                    <>
                      <button
                        onClick={() => handleOrderAction(ord.id, 'reject')}
                        className="px-3 py-1.5 rounded-xl border border-red-300 text-red-600 hover:bg-red-50 font-bold"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => handleOrderAction(ord.id, 'accept')}
                        className="px-4 py-1.5 rounded-xl bg-[#159D80] hover:bg-[#0F7862] text-white font-bold flex items-center gap-1 shadow-xs"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Accept & Stage
                      </button>
                    </>
                  ) : ord.status === 'accepted' ? (
                    <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-xl font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Accepted (Loading)
                    </span>
                  ) : (
                    <span className="bg-red-100 text-red-800 px-3 py-1 rounded-xl font-bold">
                      Rejected
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Yard Delivery & Radius Settings (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-5">
          <div className="pb-3 border-b border-gray-100">
            <h2 className="font-extrabold text-base text-[#16324F] flex items-center gap-2">
              <Truck className="w-5 h-5 text-[#159D80]" />
              Depot Logistics & Dispatch Controls
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">Control your delivery boundary and transport rates</p>
          </div>

          {/* Delivery Radius Setting */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-bold text-[#16324F]">
              <span>Delivery Radius Boundary:</span>
              <span className="text-[#F28C28]">{deliveryRadius} km</span>
            </div>
            <input
              type="range"
              min={5}
              max={40}
              value={deliveryRadius}
              onChange={(e) => setDeliveryRadius(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#F28C28]"
            />
            <div className="text-[10px] text-gray-400 flex justify-between">
              <span>5 km (Local)</span>
              <span>40 km (Greater Bengaluru)</span>
            </div>
          </div>

          {/* Flat Freight Setting */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#16324F]">
              Base Freight Charge (per trip):
            </label>
            <div className="flex items-center gap-2">
              <span className="text-gray-500 text-xs">₹</span>
              <input
                type="number"
                value={flatFreightFee}
                onChange={(e) => setFlatFreightFee(Number(e.target.value))}
                className="bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs font-bold text-[#16324F] w-32 focus:outline-none"
              />
              <span className="text-[11px] text-gray-400">within {deliveryRadius} km</span>
            </div>
          </div>

          {/* Supplier-managed delivery toggle */}
          <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
            <div>
              <div className="font-bold text-xs text-[#16324F]">Yard Self-Managed Fleet</div>
              <div className="text-[11px] text-gray-500">Allow customers to choose your yard's own lorries</div>
            </div>
            <button
              onClick={() => setSupplierDeliveryEnabled(!supplierDeliveryEnabled)}
              className="text-2xl text-[#159D80]"
            >
              {supplierDeliveryEnabled ? <ToggleRight className="w-8 h-8 text-[#159D80]" /> : <ToggleLeft className="w-8 h-8 text-gray-400" />}
            </button>
          </div>

          <button
            onClick={handleSaveSettings}
            className="w-full bg-[#16324F] hover:bg-[#214467] text-white py-2.5 rounded-xl font-bold text-xs transition-colors"
          >
            Save Depot Parameters to Server
          </button>
        </div>

      </div>

      {/* Add Product Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-gray-200">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="font-extrabold text-base text-[#16324F]">Add Material SKU to Depot Inventory</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-gray-400 hover:text-black">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddProduct} className="space-y-3 text-xs">
              <div>
                <label className="block text-gray-700 font-semibold mb-1">Product Title</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. UltraTech Super Weather Plus PPC Cement"
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#F28C28]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Brand</label>
                  <input
                    type="text"
                    required
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#F28C28]"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#F28C28]"
                  >
                    <option value="cement">Cement</option>
                    <option value="steel">Steel & Iron</option>
                    <option value="sand">Sand & Aggregates</option>
                    <option value="bricks">Bricks & Blocks</option>
                    <option value="paints">Paints</option>
                    <option value="chemicals">Construction Chemicals</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Unit</label>
                  <input
                    type="text"
                    required
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    placeholder="per bag"
                    className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Stock</label>
                  <input
                    type="number"
                    required
                    value={stock}
                    onChange={(e) => setStock(Number(e.target.value))}
                    className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#F28C28] hover:bg-[#D87518] text-white py-2.5 rounded-xl font-bold mt-2 shadow-md"
              >
                Publish Material to Marketplace API
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
