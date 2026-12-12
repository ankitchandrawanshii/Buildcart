import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/common/Header';
import { MobileHeader } from './components/common/MobileHeader';
import { BottomNav } from './components/common/BottomNav';
import { Footer } from './components/common/Footer';
import { MainContentRenderer } from './components/MainContentRenderer';
import { ProductDetailModal } from './components/shop/ProductDetailModal';
import { CartDrawer } from './components/checkout/CartDrawer';
import { AuthModal } from './components/common/AuthModal';
import { CheckCircle2 } from 'lucide-react';

const AppContent: React.FC = () => {
  const { toastMessage } = useStore();

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#202B38] flex flex-col font-['Plus_Jakarta_Sans',sans-serif] selection:bg-[#F28C28] selection:text-white">

      {/* Responsive Navigation Header:
          - Desktop & Tablet (>= 768px): Full multi-column Header
          - Mobile (< 768px): Streamlined MobileHeader with site selector & search */}
      <div className="hidden md:block sticky top-0 z-40">
        <Header />
      </div>
      <div className="block md:hidden sticky top-0 z-40">
        <MobileHeader />
      </div>

      {/* Main Fluid Content (Auto-resizes cleanly across mobile, tablet, and desktop) */}
      <main className="flex-1 w-full pb-16 md:pb-0">
        <MainContentRenderer />
      </main>

      {/* Footer (Responsive multi-column) */}
      <Footer />

      {/* Mobile Bottom Navigation (Only visible on mobile screens < 768px) */}
      <div className="block md:hidden fixed bottom-0 left-0 right-0 z-40">
        <BottomNav />
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 bg-[#16324F] text-white px-4 py-3 rounded-2xl shadow-2xl border border-[#F28C28]/40 flex items-center gap-2.5 text-xs font-semibold animate-slideUp">
          <div className="w-5 h-5 rounded-full bg-[#159D80] flex items-center justify-center text-white">
            <CheckCircle2 className="w-3.5 h-3.5" />
          </div>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Global Modals */}
      <ProductDetailModal />
      <CartDrawer />
      <AuthModal />

    </div>
  );
};

export function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}

export default App;
