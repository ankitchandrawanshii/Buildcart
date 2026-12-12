import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { api } from '../../services/api';
import { 
  X, 
  HardHat, 
  Store, 
  Truck, 
  ShieldCheck, 
  ArrowRight,
  Phone,
  Mail,
  Lock,
  Building2
} from 'lucide-react';
import { UserRole } from '../../types';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, setUserRole, setActiveView, showToast } = useStore();
  const [selectedRole, setSelectedRole] = useState<UserRole>('customer');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');

  if (!isAuthModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (authMode === 'login') {
        await api.login(emailOrPhone, selectedRole);
      } else {
        await api.register({ companyName: emailOrPhone, role: selectedRole });
      }
    } catch {}

    setUserRole(selectedRole);
    setIsAuthModalOpen(false);

    if (selectedRole === 'supplier') {
      setActiveView('supplier-portal');
      showToast('Logged into Supplier Depot Portal');
    } else if (selectedRole === 'driver') {
      setActiveView('driver-portal');
      showToast('Logged into Delivery Fleet Portal');
    } else if (selectedRole === 'admin') {
      setActiveView('admin-portal');
      showToast('Logged into Admin Dashboard');
    } else {
      setActiveView('home');
      showToast('Welcome back, Contractor!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-gray-200 overflow-hidden relative text-gray-800">
        
        {/* Header */}
        <div className="bg-[#16324F] text-white p-6 relative">
          <button
            onClick={() => setIsAuthModalOpen(false)}
            className="absolute top-4 right-4 text-gray-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-xl bg-[#F28C28] flex items-center justify-center text-white font-black text-sm">
              <HardHat className="w-5 h-5" />
            </div>
            <span className="text-xl font-black">Build<span className="text-[#F28C28]">Kart</span></span>
          </div>

          <h2 className="text-lg font-bold">
            {authMode === 'login' ? 'Sign In to Your Site Account' : 'Register New Construction Account'}
          </h2>
          <p className="text-xs text-gray-300 mt-0.5">
            Access verified materials, contractor credit lines & live site tracking
          </p>
        </div>

        <div className="p-6 space-y-5">
          
          {/* Role Selector Tabs */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Select Your Role:
            </label>
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-gray-100 rounded-xl text-xs font-bold">
              <button
                type="button"
                onClick={() => setSelectedRole('customer')}
                className={`py-2 px-1 rounded-lg text-center transition-all flex flex-col items-center gap-1 ${
                  selectedRole === 'customer' ? 'bg-white text-[#16324F] shadow-xs' : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <HardHat className="w-3.5 h-3.5" />
                <span>Contractor</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedRole('supplier')}
                className={`py-2 px-1 rounded-lg text-center transition-all flex flex-col items-center gap-1 ${
                  selectedRole === 'supplier' ? 'bg-white text-[#16324F] shadow-xs' : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <Store className="w-3.5 h-3.5" />
                <span>Depot / Yard</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedRole('driver')}
                className={`py-2 px-1 rounded-lg text-center transition-all flex flex-col items-center gap-1 ${
                  selectedRole === 'driver' ? 'bg-white text-[#16324F] shadow-xs' : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <Truck className="w-3.5 h-3.5" />
                <span>Fleet Driver</span>
              </button>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            <div>
              <label className="block text-gray-700 font-semibold mb-1">
                {selectedRole === 'customer' ? 'Contractor Mobile or GST Email' : 'Registered Business Identifier'}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={emailOrPhone}
                  onChange={(e) => setEmailOrPhone(e.target.value)}
                  placeholder="contractor@site.com or 98450 12398"
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl pl-9 pr-3 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#F28C28]"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-gray-700 font-semibold">Password</label>
                <a href="#forgot" onClick={(e) => { e.preventDefault(); alert('Password reset OTP sent to registered site supervisor number'); }} className="text-[#F28C28] hover:underline font-bold text-[11px]">
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl pl-9 pr-3 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#F28C28]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#F28C28] hover:bg-[#D87518] text-white py-3 rounded-xl font-black text-xs flex items-center justify-center gap-2 shadow-md transition-all active:scale-98 mt-2"
            >
              <span>{authMode === 'login' ? 'Sign In to Dashboard' : 'Complete Registration'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Toggle between login and register */}
          <div className="text-center pt-2 text-xs text-gray-500">
            {authMode === 'login' ? (
              <span>
                Don't have an account?{' '}
                <button
                  onClick={() => setAuthMode('register')}
                  className="text-[#16324F] font-bold hover:underline"
                >
                  Register your construction firm
                </button>
              </span>
            ) : (
              <span>
                Already registered?{' '}
                <button
                  onClick={() => setAuthMode('login')}
                  className="text-[#16324F] font-bold hover:underline"
                >
                  Sign In
                </button>
              </span>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
