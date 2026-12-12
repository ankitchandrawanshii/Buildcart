import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { api } from '../../services/api';
import { 
  X, 
  HardHat, 
  Store, 
  Truck, 
  ArrowRight,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  AlertCircle,
  ShieldCheck
} from 'lucide-react';
import { UserRole } from '../../types';

export const AuthModal: React.FC = () => {
  const { 
    isAuthModalOpen, 
    setIsAuthModalOpen, 
    setActiveView, 
    showToast, 
    loginUser,
    authPromptReason,
    authDefaultRole
  } = useStore();

  const [selectedRole, setSelectedRole] = useState<UserRole>(authDefaultRole || 'customer');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (isAuthModalOpen) {
      setSelectedRole(authDefaultRole || 'customer');
      setErrorMsg(null);
    }
  }, [isAuthModalOpen, authDefaultRole]);

  if (!isAuthModalOpen) return null;

  const navigateByRole = (role: UserRole) => {
    if (role === 'supplier') setActiveView('supplier-portal');
    else if (role === 'driver') setActiveView('driver-portal');
    else if (role === 'admin') setActiveView('admin-portal');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setIsLoading(true);

    try {
      let res;
      if (authMode === 'login') {
        res = await api.login(emailOrPhone.trim(), password);
      } else {
        if (!fullName.trim()) {
          setErrorMsg('Please enter your full name or company name.');
          setIsLoading(false);
          return;
        }
        if (password.length < 6) {
          setErrorMsg('Password must be at least 6 characters.');
          setIsLoading(false);
          return;
        }
        res = await api.register({
          name: fullName.trim(),
          emailOrPhone: emailOrPhone.trim(),
          password,
          role: selectedRole
        });
      }

      if (res?.success && res?.user && res?.token) {
        loginUser(res.user, res.token);
        setIsAuthModalOpen(false);
        setPassword('');
        showToast(res.message || `Signed in as ${res.user.name}`);
        navigateByRole(res.user.role);
      } else {
        setErrorMsg('Authentication failed. Please check your credentials.');
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Unable to connect to authentication server. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async (demoEmail: string) => {
    setAuthMode('login');
    setEmailOrPhone(demoEmail);
    setPassword('123456');
    setErrorMsg(null);
    setIsLoading(true);

    try {
      const res = await api.login(demoEmail, '123456');
      if (res?.success && res?.user && res?.token) {
        loginUser(res.user, res.token);
        setIsAuthModalOpen(false);
        setPassword('');
        showToast(res.message || `Signed in as ${res.user.name}`);
        navigateByRole(res.user.role);
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Demo login failed.');
    } finally {
      setIsLoading(false);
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
            aria-label="Close modal"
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
            {authMode === 'login' ? 'Sign In to BuildKart' : 'Create Your Account'}
          </h2>
          <p className="text-xs text-gray-300 mt-0.5">
            {authMode === 'login'
              ? 'Access orders, checkout & partner dashboards securely'
              : 'Join BuildKart to order materials or sell from your yard'}
          </p>
        </div>

        <div className="p-6 space-y-4">
          
          {/* Prompt Banner (if triggered by checkout or protected portal) */}
          {authPromptReason && (
            <div className="bg-orange-50 border border-orange-200 text-[#16324F] p-3 rounded-xl text-xs font-semibold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#F28C28] shrink-0" />
              <span>{authPromptReason}</span>
            </div>
          )}

          {/* Auth Mode Switcher */}
          <div className="grid grid-cols-2 gap-1 bg-gray-100 p-1 rounded-xl text-xs font-bold">
            <button
              type="button"
              onClick={() => { setAuthMode('login'); setErrorMsg(null); }}
              className={`py-2 rounded-lg transition-all ${
                authMode === 'login' ? 'bg-white text-[#16324F] shadow-xs' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => { setAuthMode('register'); setErrorMsg(null); }}
              className={`py-2 rounded-lg transition-all ${
                authMode === 'register' ? 'bg-white text-[#16324F] shadow-xs' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Error Banner */}
          {errorMsg && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl text-xs font-semibold flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            
            {authMode === 'register' && (
              <>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Account Type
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
                      <span>Customer</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedRole('supplier')}
                      className={`py-2 px-1 rounded-lg text-center transition-all flex flex-col items-center gap-1 ${
                        selectedRole === 'supplier' ? 'bg-white text-[#16324F] shadow-xs' : 'text-gray-500 hover:text-gray-900'
                      }`}
                    >
                      <Store className="w-3.5 h-3.5" />
                      <span>Supplier</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedRole('driver')}
                      className={`py-2 px-1 rounded-lg text-center transition-all flex flex-col items-center gap-1 ${
                        selectedRole === 'driver' ? 'bg-white text-[#16324F] shadow-xs' : 'text-gray-500 hover:text-gray-900'
                      }`}
                    >
                      <Truck className="w-3.5 h-3.5" />
                      <span>Driver</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-1">
                    {selectedRole === 'supplier' ? 'Company / Depot Name' : 'Full Name / Business Name'}
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={selectedRole === 'supplier' ? 'e.g. Apex Cement Depot' : 'e.g. Rajesh Builders'}
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl pl-9 pr-3 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#F28C28]"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-gray-700 font-semibold mb-1">
                Email Address or Mobile Number
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={emailOrPhone}
                  onChange={(e) => setEmailOrPhone(e.target.value)}
                  placeholder="contractor@buildkart.in or 9845012398"
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl pl-9 pr-3 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#F28C28]"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">
                Password {authMode === 'register' && <span className="text-gray-400 font-normal">(min 6 chars)</span>}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl pl-9 pr-10 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#F28C28]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#F28C28] hover:bg-[#D87518] disabled:opacity-60 text-white py-3 rounded-xl font-black text-xs flex items-center justify-center gap-2 shadow-md transition-all mt-2"
            >
              <span>
                {isLoading
                  ? 'Please wait...'
                  : authMode === 'login'
                  ? 'Sign In'
                  : 'Create Account'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Demo Accounts */}
          {authMode === 'login' && (
            <div className="pt-3 border-t border-gray-100">
              <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2 text-center">
                Quick 1-Click Demo Sign In (Password: 123456)
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[11px] font-bold">
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleDemoLogin('contractor@buildkart.in')}
                  className="py-1.5 px-2 rounded-lg bg-orange-50 hover:bg-orange-100 text-[#F28C28] border border-orange-200 transition-colors"
                >
                  Customer
                </button>
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleDemoLogin('supplier@buildkart.in')}
                  className="py-1.5 px-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#16324F] border border-blue-200 transition-colors"
                >
                  Supplier
                </button>
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleDemoLogin('driver@buildkart.in')}
                  className="py-1.5 px-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 transition-colors"
                >
                  Driver
                </button>
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleDemoLogin('admin@buildkart.in')}
                  className="py-1.5 px-2 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 transition-colors"
                >
                  Admin
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
