import {Clock, MapPin, PhoneCall, Store, Wrench} from 'lucide-react';
import {buildGeneralWhatsAppUrl, STORE_INFO} from '../data/store';
import {WhatsAppIcon} from './WhatsAppIcon';

export function StoreLocationFooter() {
  const whatsappUrl = buildGeneralWhatsAppUrl();

  return (
    <>
      {/* Store Address & Timings (Text Only — No Map) */}
      <section
        id="store-address"
        className="py-10 sm:py-14 lg:py-16 bg-[#F2ECE1]"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-6 sm:mb-8">
            <p className="text-xs font-semibold text-[#0284C7] mb-1">Visit Our Retail Counter</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F2942] text-balance">
              Store Address &amp; Timings
            </h2>
            <p className="mt-1.5 text-sm text-slate-700">
              Retail Counter Sale &amp; Fast Doorstep Plumbing Services — Mubarikpur, Punhana.
            </p>
          </div>

          <div className="bg-[#F7FAFC] rounded-xl border border-[#CBD5E1] p-5 sm:p-8 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              {/* Store Text Details */}
              <div className="md:col-span-7 space-y-4">
                <div className="flex items-start gap-3">
                  <span className="h-10 w-10 rounded-lg bg-[#0F2942] text-sky-300 flex items-center justify-center shrink-0">
                    <Store className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Store Name</p>
                    <h3 className="text-base sm:text-lg font-bold text-[#0F2942]">
                      {STORE_INFO.name}
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#CBD5E1]/80">
                  <div className="flex items-start gap-2.5 sm:col-span-2">
                    <MapPin
                      className="h-4.5 w-4.5 text-[#0284C7] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium text-slate-500">Address</p>
                      <p className="text-sm font-semibold text-[#0F2942] leading-snug">
                        {STORE_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <PhoneCall
                      className="h-4.5 w-4.5 text-[#0284C7] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium text-slate-500">Calling Number</p>
                      <a
                        href={STORE_INFO.callHref}
                        className="text-sm font-bold font-mono tabular-nums text-[#0F2942] hover:text-[#0284C7] transition-colors"
                      >
                        {STORE_INFO.callDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <WhatsAppIcon className="h-4.5 w-4.5 text-[#16A34A] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-slate-500">WhatsApp Number</p>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-bold font-mono tabular-nums text-[#0F2942] hover:text-[#16A34A] transition-colors"
                      >
                        {STORE_INFO.whatsappDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 sm:col-span-2">
                    <Clock
                      className="h-4.5 w-4.5 text-[#0284C7] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium text-slate-500">Timings</p>
                      <p className="text-sm font-semibold tabular-nums text-[#0F2942]">
                        {STORE_INFO.hours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons Column */}
              <div className="md:col-span-5 md:border-l md:border-[#CBD5E1]/80 md:pl-6 flex flex-col gap-3">
                <a
                  href={STORE_INFO.callHref}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#F8FAFC] bg-[#0F2942] hover:bg-[#173A5C] rounded-lg transition-colors whitespace-nowrap min-h-[46px]"
                >
                  <PhoneCall className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                  <span>Call Store Now</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#F8FAFC] bg-[#16A34A] hover:bg-[#15803D] rounded-lg transition-colors whitespace-nowrap min-h-[46px]"
                >
                  <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
                  <span>Chat on WhatsApp</span>
                </a>

                <p className="text-[11px] text-slate-600 text-center pt-1">
                  {STORE_INFO.serviceTag} · Mubarikpur &amp; Punhana
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Navy Footer */}
      <footer className="bg-[#0F2942] text-slate-300 border-t border-sky-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-6 border-b border-sky-800/60">
            <div>
              <div className="flex items-center gap-2 text-[#F8FAFC] font-bold text-base">
                <Wrench className="h-4.5 w-4.5 text-sky-300 shrink-0" aria-hidden="true" />
                <span>{STORE_INFO.name}</span>
              </div>
              <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
                {STORE_INFO.tagline}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-[#F8FAFC] mb-2.5">Quick Links</h4>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm">
                <a href="#home" className="hover:text-[#F8FAFC] transition-colors">
                  Home
                </a>
                <a href="#products" className="hover:text-[#F8FAFC] transition-colors">
                  Plumbing Products
                </a>
                <a href="#book-plumber" className="hover:text-[#F8FAFC] transition-colors">
                  Book a Plumber
                </a>
                <a href="#why-us" className="hover:text-[#F8FAFC] transition-colors">
                  Why Us
                </a>
                <a href="#store-address" className="hover:text-[#F8FAFC] transition-colors">
                  Store Address
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-[#F8FAFC] mb-2.5">Contact &amp; Hours</h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-snug">{STORE_INFO.address}</p>
              <p className="text-xs text-sky-200 mt-1.5 tabular-nums">
                Call: {STORE_INFO.callDisplay} · WhatsApp: {STORE_INFO.whatsappDisplay}
              </p>
              <p className="text-xs text-slate-400 mt-1 tabular-nums">{STORE_INFO.hours}</p>
            </div>
          </div>

          <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] sm:text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} {STORE_INFO.name}. All rights reserved.
            </p>
            <p>Retail Counter Sale &amp; Doorstep Home Plumber Services</p>
          </div>
        </div>
      </footer>
    </>
  );
}
