import {useState} from 'react';
import {Menu, Wrench, X} from 'lucide-react';
import {buildGeneralWhatsAppUrl, STORE_INFO} from '../data/store';
import {WhatsAppIcon} from './WhatsAppIcon';

interface NavbarProps {
  inquiryCount: number;
  onOpenInquiry: () => void;
}

const NAV_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'Plumbing Products', href: '#products'},
  {label: 'Book a Plumber', href: '#book-plumber'},
  {label: 'Why Us', href: '#why-us'},
  {label: 'Store Address', href: '#store-address'},
];

export function Navbar({inquiryCount, onOpenInquiry}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const whatsappUrl = buildGeneralWhatsAppUrl();

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0F2942] border-b border-sky-900/60 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2.5 sm:gap-4">
        {/* Brand Logo & Name */}
        <a
          href="#home"
          className="flex items-center gap-2.5 min-w-0 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md"
        >
          <span className="h-9 w-9 rounded-lg bg-[#0284C7] text-[#F8FAFC] flex items-center justify-center shrink-0">
            <Wrench className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight min-w-0">
            <span className="text-[13px] sm:text-[15px] font-bold tracking-tight text-[#F8FAFC] whitespace-nowrap truncate">
              {STORE_INFO.shortName}
            </span>
            <span className="text-[10px] sm:text-[11px] font-medium text-sky-200 whitespace-nowrap">
              Trusted Local Store
            </span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-xs xl:text-sm font-medium text-slate-200"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-[#F8FAFC] transition-colors py-1 border-b-2 border-transparent hover:border-[#0284C7]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          {inquiryCount > 0 && (
            <button
              type="button"
              onClick={onOpenInquiry}
              className="hidden sm:inline-flex lg:hidden items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#F8FAFC] bg-sky-900/70 hover:bg-sky-800/80 border border-sky-700/60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>List</span>
              <span className="font-mono tabular-nums text-sky-200">({inquiryCount})</span>
            </button>
          )}

          <a
            href="#book-plumber"
            className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] bg-[#EA580C] hover:bg-[#C2410C] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
          >
            <span className="sm:hidden">Book</span>
            <span className="hidden sm:inline">Book Plumber</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Us"
            className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] bg-[#16A34A] hover:bg-[#15803D] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">WhatsApp Us</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center h-[38px] w-[38px] rounded-lg border border-sky-700/70 text-[#F8FAFC] hover:bg-sky-900/60 transition-colors shrink-0 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-sky-800/70 bg-[#0A1C2E] px-4 py-3 shadow-lg"
        >
          <div className="flex flex-col divide-y divide-sky-900/70">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 text-sm font-medium text-slate-200 hover:text-[#F8FAFC] flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="text-sky-300 text-xs" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
            <div className="pt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquiry();
                }}
                className="flex-1 py-2.5 px-3 text-xs font-semibold text-[#F8FAFC] bg-sky-900/70 hover:bg-sky-800/80 border border-sky-700/60 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                Inquiry List ({inquiryCount})
              </button>
              <a
                href={STORE_INFO.callHref}
                className="flex-1 py-2.5 px-3 text-xs font-semibold text-center text-[#F8FAFC] bg-[#0284C7] hover:bg-[#0369A1] rounded-lg whitespace-nowrap"
              >
                Call Store
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
