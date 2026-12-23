import {useState} from 'react';
import {ArrowDown, Clock, MapPin, PhoneCall, ShieldCheck, Wrench} from 'lucide-react';
import {PRODUCTS, STORE_INFO} from '../data/store';

const HERO_BG_IMAGE = '/src/assets/images/hero_3d_sanitary_bg_1798042412410.jpg';

function HeroPhotoTile({src, alt, label}: {src: string; alt: string; label: string}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#163859] border border-white/10">
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.04]"
        />
      ) : (
        <div className="h-full w-full flex flex-col items-center justify-center p-3 text-sky-200">
          <Wrench className="h-6 w-6 mb-1.5" aria-hidden="true" />
          <span className="text-xs font-medium text-center text-[#FFFFFF]">{label}</span>
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A1C2E]/90 via-[#0A1C2E]/40 to-transparent px-2.5 pb-2 pt-6">
        <p className="text-[11px] sm:text-xs font-medium text-[#FFFFFF] truncate">{label}</p>
      </div>
    </div>
  );
}

export function HeroSection() {
  const [bgFailed, setBgFailed] = useState(false);

  const featured = [
    {product: PRODUCTS[0], label: 'CPVC & UPVC Pipes'},
    {product: PRODUCTS[1], label: 'Brass Wall Mixers'},
    {product: PRODUCTS[2], label: 'Rain Showers & Jets'},
    {product: PRODUCTS[3], label: 'Sanitaryware & Basins'},
  ];

  return (
    <section id="home" className="relative bg-[#0F2942] border-b border-sky-900/60 overflow-hidden">
      {/* 3D Architectural Plumbing & Sanitaryware Background Layer */}
      <div className="relative">
        {!bgFailed && (
          <img
            src={HERO_BG_IMAGE}
            alt="Modern 3D luxury sanitaryware showroom with chrome rain shower, mixer faucet, ceramic basin, and copper piping"
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        )}

        {/* Exact Rich Dark Navy-Slate 3D Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(135deg,rgba(15,41,66,0.90),rgba(15,41,66,0.80))]"
        />

        {/* Subtle Ambient Depth Highlights */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#38BDF8]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-10 h-64 w-64 rounded-full bg-[#EA580C]/15 blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-9 pb-9 sm:pt-14 sm:pb-14 lg:pt-16 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Copy & Actions */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              {/* Glassmorphism Location Badge in Bright Sky-Gold */}
              <div className="mb-4 flex">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#0F2942]/55 backdrop-blur-md border border-[#38BDF8]/40 shadow-[0_4px_18px_rgba(2,132,199,0.2)] text-xs sm:text-sm font-semibold text-[#FBBF24]">
                  <MapPin className="h-3.5 w-3.5 text-[#38BDF8] shrink-0" aria-hidden="true" />
                  <span>Near Abdulla Masjid · Mubarikpur, Punhana, Nuh</span>
                </span>
              </div>

              <h1 className="text-[1.85rem] sm:text-[2.45rem] lg:text-[2.85rem] font-extrabold leading-[1.14] tracking-tight text-[#FFFFFF] text-balance max-w-2xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
                All Plumbing &amp; Sanitary Supplies Under One Roof — Plus Expert Plumbers at Your
                Doorstep
              </h1>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#E2E8F0] max-w-xl">
                Your trusted store near Abdulla Masjid, Mubarikpur (Punhana) for branded CPVC/UPVC
                pipes, bathroom fittings, water tanks, and fast home plumbing repair services.
              </p>

              {/* Hero CTAs with subtle 3D depth glow */}
              <div className="relative mt-7 flex flex-col sm:flex-row sm:items-center gap-3">
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute -inset-x-2 -inset-y-2 rounded-2xl bg-[radial-gradient(ellipse_at_left,rgba(234,88,12,0.28),transparent_60%)] blur-xl"
                />

                <a
                  href="#book-plumber"
                  className="relative z-10 inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#FFFFFF] bg-[#EA580C] hover:bg-[#C2410C] rounded-xl border border-orange-400/40 shadow-[0_10px_28px_rgba(234,88,12,0.42)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap min-h-[48px]"
                >
                  <Wrench className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Book Home Plumber Now</span>
                </a>

                <a
                  href="#products"
                  className="relative z-10 inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#FFFFFF] bg-[#F7FAFC]/12 hover:bg-[#F7FAFC]/22 border border-[#38BDF8]/50 backdrop-blur-md shadow-[0_8px_24px_rgba(15,41,66,0.45)] rounded-xl transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap min-h-[48px]"
                >
                  <span>Browse Plumbing Items</span>
                  <ArrowDown className="h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Frosted Glass Product Showcase Card */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="bg-[#0F2942]/55 backdrop-blur-md border border-[#38BDF8]/25 rounded-xl p-3.5 sm:p-4 h-full flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.42)]">
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  {featured.map((entry) => (
                    <HeroPhotoTile
                      key={entry.product.id}
                      src={entry.product.image}
                      alt={entry.product.imageAlt}
                      label={entry.label}
                    />
                  ))}
                </div>
                <div className="mt-3 pt-3 border-t border-white/15 flex items-center justify-between gap-3 text-xs text-[#E2E8F0]">
                  <span className="font-semibold text-[#FFFFFF] truncate">
                    Retail Counter Sale &amp; Home Repairs
                  </span>
                  <span className="font-semibold text-[#FBBF24] whitespace-nowrap shrink-0">
                    Mubarikpur
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Info Strip */}
      <div className="relative z-10 bg-[#0A1C2E]/95 border-t border-sky-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5">
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center justify-between gap-y-2 gap-x-6 text-xs sm:text-sm text-[#E2E8F0]">
            <span className="inline-flex items-center gap-2 font-semibold text-[#FFFFFF]">
              <ShieldCheck className="h-4 w-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
              <span>{STORE_INFO.serviceTag}</span>
            </span>

            <span className="hidden sm:inline text-sky-700" aria-hidden="true">
              |
            </span>

            <a
              href={STORE_INFO.callHref}
              className="inline-flex items-center gap-2 font-semibold text-[#FFFFFF] hover:text-[#38BDF8] transition-colors tabular-nums"
            >
              <PhoneCall className="h-4 w-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
              <span>Call: {STORE_INFO.callDisplay}</span>
            </a>

            <span className="hidden sm:inline text-sky-700" aria-hidden="true">
              |
            </span>

            <span className="inline-flex items-center gap-2 font-medium text-[#E2E8F0] tabular-nums">
              <Clock className="h-4 w-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
              <span>{STORE_INFO.hours}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
