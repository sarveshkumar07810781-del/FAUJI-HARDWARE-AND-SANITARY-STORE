import {useEffect, useState} from 'react';
import {ShoppingBag} from 'lucide-react';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {PlumberBooking} from './components/PlumberBooking';
import {ProductCatalog} from './components/ProductCatalog';
import {StoreLocationFooter} from './components/StoreLocationFooter';
import {WhyChooseUs} from './components/WhyChooseUs';

const STORAGE_KEY = 'fauji_inquiry_cart_v1';

export default function App() {
  const [inquiryCart, setInquiryCart] = useState<Record<string, number>>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return parsed;
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return {};
  });

  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(inquiryCart));
    } catch {
      // Ignore storage write errors
    }
  }, [inquiryCart]);

  const handleAdd = (productId: string) => {
    setInquiryCart((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }));
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setInquiryCart((prev) => {
      const nextQty = (prev[productId] || 0) + delta;
      if (nextQty <= 0) {
        const next = {...prev};
        delete next[productId];
        return next;
      }
      return {...prev, [productId]: nextQty};
    });
  };

  const handleRemove = (productId: string) => {
    setInquiryCart((prev) => {
      const next = {...prev};
      delete next[productId];
      return next;
    });
  };

  const handleClear = () => {
    setInquiryCart({});
  };

  const inquiryCount = Object.values(inquiryCart).reduce((sum, count) => sum + count, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#E6F0FA] text-[#0F172A]">
      <Navbar inquiryCount={inquiryCount} onOpenInquiry={() => setDrawerOpen(true)} />

      <main className="flex-1">
        <HeroSection />
        <ProductCatalog
          inquiryCart={inquiryCart}
          onAdd={handleAdd}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemove}
          onClear={handleClear}
          drawerOpen={drawerOpen}
          onOpenDrawer={() => setDrawerOpen(true)}
          onCloseDrawer={() => setDrawerOpen(false)}
        />
        <PlumberBooking />
        <WhyChooseUs />
        <StoreLocationFooter />
      </main>

      {/* Compact Mobile Floating Inquiry Bar (only visible when items are added) */}
      {inquiryCount > 0 && !drawerOpen && (
        <div className="fixed bottom-3 inset-x-3 z-30 sm:hidden">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="w-full h-12 px-4 rounded-xl bg-[#0F2942] text-[#F8FAFC] border border-sky-700/70 shadow-lg flex items-center justify-between gap-3 cursor-pointer"
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold">
              <ShoppingBag className="h-4 w-4 text-sky-300 shrink-0" aria-hidden="true" />
              <span className="font-mono tabular-nums">{inquiryCount}</span>
              <span>{inquiryCount === 1 ? 'item' : 'items'} in Inquiry List</span>
            </span>
            <span className="text-xs font-semibold text-emerald-400 whitespace-nowrap">
              Send on WhatsApp →
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
