import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { api } from '../../services/api';
import { 
  Shield, 
  Users, 
  Store, 
  DollarSign, 
  CheckCircle2, 
  TrendingUp, 
  FileCheck 
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { showToast, refreshData } = useStore();
  const [metrics, setMetrics] = useState({
    totalGmv: '₹4.82 Crores',
    gmvGrowth: '+24% YoY',
    activeContractors: 2418,
    activeDepots: 84,
    activeLorries: 124,
    uptime: '99.98%'
  });

  const [pendingYards, setPendingYards] = useState([
    {
      id: 'REQ-881',
      name: 'Mysore Aggregates & Crusher Ltd.',
      location: 'Kengeri Industrial Belt, Bengaluru',
      capacity: '1,500 Tonnes/day',
      gstin: '29AAACM8829F1ZK',
      docs: 'Pollution Control & Mining Lease Verified'
    },
    {
      id: 'REQ-882',
      name: 'Nandi Bricks & Paver Blocks',
      location: 'Doddaballapur Road Kiln Yard',
      capacity: '50,000 Bricks/day',
      gstin: '29BBBNB7719A1ZZ',
      docs: 'Kiln License & BIS Certificate Submitted'
    }
  ]);

  useEffect(() => {
    api.getAdminMetrics().then(res => {
      if (res?.metrics) setMetrics(res.metrics);
    }).catch(() => {});

    api.getPendingSuppliers().then(res => {
      if (res?.pendingSuppliers) setPendingYards(res.pendingSuppliers);
    }).catch(() => {});
  }, []);

  const handleApprove = async (id: string, name: string) => {
    try {
      await api.approveSupplier(id);
      setPendingYards((prev) => prev.filter((y) => y.id !== id));
      await refreshData();
      showToast(`Supplier "${name}" approved & live on marketplace!`);
    } catch {
      setPendingYards((prev) => prev.filter((y) => y.id !== id));
      showToast(`Supplier "${name}" approved locally.`);
    }
  };

  const handleReject = async (id: string) => {
    try {
      await api.rejectSupplier(id);
      setPendingYards((prev) => prev.filter((y) => y.id !== id));
      showToast('Supplier application rejected.');
    } catch {
      setPendingYards((prev) => prev.filter((y) => y.id !== id));
    }
  };

  return (
    <div className="py-6 px-4 sm:px-6 max-w-7xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="bg-[#16324F] text-white rounded-3xl p-6 sm:p-8 flex items-center justify-between shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              BuildKart Marketplace Master Control
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black">Admin Oversight & Governance</h1>
          <p className="text-xs text-gray-300 mt-1">
            Real-time monitoring across 240 local depots, 2,400+ construction sites, and 180 fleet trucks
          </p>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <div className="bg-[#214467] px-4 py-2.5 rounded-2xl text-center border border-blue-400/20">
            <div className="text-[10px] text-gray-300">Platform Health</div>
            <div className="text-sm font-extrabold text-emerald-400">{metrics.uptime} Uptime</div>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs">
          <div className="flex justify-between items-center text-xs text-gray-500 mb-1">
            <span>Total Gross Marketplace Value</span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-[#16324F]">{metrics.totalGmv}</div>
          <div className="text-[11px] text-emerald-600 font-bold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> {metrics.gmvGrowth}
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs">
          <div className="flex justify-between items-center text-xs text-gray-500 mb-1">
            <span>Active Builders & Contractors</span>
            <Users className="w-4 h-4 text-[#F28C28]" />
          </div>
          <div className="text-2xl font-black text-[#16324F]">{metrics.activeContractors} Accounts</div>
          <div className="text-[11px] text-gray-400 mt-1">Active site procurement</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs">
          <div className="flex justify-between items-center text-xs text-gray-500 mb-1">
            <span>Licensed Supplier Depots</span>
            <Store className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-black text-[#16324F]">{metrics.activeDepots} Yards</div>
          <div className="text-[11px] text-orange-600 font-bold mt-1">{pendingYards.length} pending review</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs">
          <div className="flex justify-between items-center text-xs text-gray-500 mb-1">
            <span>Site Delivery Fleet</span>
            <Shield className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-black text-[#16324F]">{metrics.activeLorries} Active Lorries</div>
          <div className="text-[11px] text-emerald-600 font-bold mt-1">Live dispatch network</div>
        </div>
      </div>

      {/* Pending Supplier Verifications Table */}
      <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <div>
            <h2 className="font-extrabold text-base text-[#16324F] flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-[#F28C28]" />
              Pending Supplier Depot KYC & Approvals (Live API)
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Review mining lease permits, weighbridge calibration, and GST credentials before activating yard listings
            </p>
          </div>
          <span className="text-xs bg-orange-100 text-[#F28C28] px-2.5 py-1 rounded-full font-bold">
            {pendingYards.length} Pending
          </span>
        </div>

        {pendingYards.length === 0 ? (
          <div className="text-center py-8 text-xs text-gray-500">
            All supplier KYC requests have been reviewed and approved!
          </div>
        ) : (
          <div className="space-y-3">
            {pendingYards.map((yard) => (
              <div key={yard.id} className="p-4 bg-gray-50 rounded-2xl border border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm text-[#16324F]">{yard.name}</span>
                    <span className="text-gray-400 font-mono text-[11px]">({yard.id})</span>
                  </div>
                  <div className="text-gray-600 mt-0.5">{yard.location}</div>
                  <div className="text-gray-500 text-[11px] mt-1">
                    GSTIN: <strong className="text-gray-800">{yard.gstin}</strong> • Capacity: {yard.capacity}
                  </div>
                  <div className="text-[10px] text-emerald-700 font-bold mt-1 bg-emerald-50 px-2 py-0.5 rounded inline-block border border-emerald-100">
                    {yard.docs}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleApprove(yard.id, yard.name)}
                    className="bg-[#159D80] hover:bg-[#0F7862] text-white px-4 py-2 rounded-xl font-bold flex items-center gap-1.5 shadow-xs"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Approve & Enable Depot
                  </button>
                  <button
                    onClick={() => handleReject(yard.id)}
                    className="border border-red-300 text-red-600 hover:bg-red-50 px-3 py-2 rounded-xl font-bold"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
