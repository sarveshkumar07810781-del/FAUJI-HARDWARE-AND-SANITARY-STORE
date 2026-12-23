import {FormEvent, useState} from 'react';
import {CheckCircle2, Clock, MapPin, PhoneCall, Wrench} from 'lucide-react';
import {
  buildBookingWhatsAppUrl,
  PLUMBER_SERVICES,
  STORE_INFO,
  VISIT_TIME_OPTIONS,
} from '../data/store';
import {WhatsAppIcon} from './WhatsAppIcon';

export function PlumberBooking() {
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'Tap / Pipe Leakage Repair',
  ]);
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [address, setAddress] = useState('');
  const [visitTime, setVisitTime] = useState(VISIT_TIME_OPTIONS[0]);
  const [description, setDescription] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service]
    );
    if (submittedUrl) setSubmittedUrl(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanedName = fullName.trim();
    const cleanedMobile = mobile.replace(/\D/g, '');

    if (!cleanedName) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (cleanedMobile.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    setErrorMsg('');
    const waUrl = buildBookingWhatsAppUrl({
      fullName: cleanedName,
      mobile: mobile.trim(),
      address: address.trim() || 'Mubarikpur, Punhana',
      visitTime,
      services: selectedServices,
      description,
    });
    setSubmittedUrl(waUrl);
  };

  return (
    <section
      id="book-plumber"
      className="py-10 sm:py-14 lg:py-16 bg-[#F2ECE1] border-b border-[#D9CFBE]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Service Promise Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#EA580C] mb-1.5">
              Fast Home Plumber Service
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F2942] text-balance">
              Repairing Ke Liye Hamesha Taiyar
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
              Need an urgent leak fixed, a new bathroom fitted, or a water tank connected? Book a
              reliable local plumber for Mubarikpur, Punhana, and nearby villages.
            </p>

            <div className="mt-6 space-y-3.5 pt-5 border-t border-[#D9CFBE]">
              <div className="flex items-start gap-3">
                <span className="h-9 w-9 rounded-lg bg-[#FEEAD8] border border-[#FDBA74]/60 text-[#EA580C] flex items-center justify-center shrink-0">
                  <Clock className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#0F2942]">Quick Doorstep Response</h3>
                  <p className="text-xs sm:text-sm text-slate-700">
                    Same-day visit slots including urgent 2-hour leakage repair.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="h-9 w-9 rounded-lg bg-[#DCECF9] border border-[#93C5FD]/70 text-[#0284C7] flex items-center justify-center shrink-0">
                  <Wrench className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#0F2942]">Genuine Spare Parts On Hand</h3>
                  <p className="text-xs sm:text-sm text-slate-700">
                    Our plumbers carry quality valves, seals, taps, and CPVC fittings directly from
                    our retail counter.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="h-9 w-9 rounded-lg bg-[#E6F0FA] border border-[#CBD5E1] text-[#0F2942] flex items-center justify-center shrink-0">
                  <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#0F2942]">Local Service Coverage</h3>
                  <p className="text-xs sm:text-sm text-slate-700">
                    Serving Mubarikpur, Punhana town, and surrounding villages in Nuh, Haryana.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 rounded-xl bg-[#0F2942] text-[#F8FAFC] flex items-center justify-between gap-3 shadow-sm">
              <div className="min-w-0">
                <p className="text-xs text-sky-300 font-medium">Urgent repair call?</p>
                <p className="text-sm sm:text-base font-bold font-mono tabular-nums mt-0.5 truncate">
                  {STORE_INFO.callDisplay}
                </p>
              </div>
              <a
                href={STORE_INFO.callHref}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold bg-[#F7FAFC] text-[#0F2942] hover:bg-[#E6F0FA] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
              >
                <PhoneCall className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          {/* Right Compact Booking Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-[#F7FAFC] rounded-xl border border-[#CBD5E1] p-4 sm:p-6 shadow-sm">
              <div className="mb-4">
                <h3 className="text-base sm:text-lg font-bold text-[#0F2942]">
                  Instant Home Plumber Booking
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Select your work type and enter details to send directly to WhatsApp{' '}
                  <span className="font-mono tabular-nums font-semibold text-[#0F2942]">
                    {STORE_INFO.whatsappDisplay}
                  </span>
                  .
                </p>
              </div>

              {/* Quick Service Chips */}
              <div className="mb-4">
                <span className="block text-xs font-semibold text-[#0F2942] mb-2">
                  Select Service Needed
                </span>
                <div className="flex flex-wrap gap-2">
                  {PLUMBER_SERVICES.map((service) => {
                    const selected = selectedServices.includes(service);
                    return (
                      <button
                        key={service}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleService(service)}
                        className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors text-left min-h-[38px] cursor-pointer ${
                          selected
                            ? 'bg-[#0F2942] text-[#F8FAFC] border-[#0F2942]'
                            : 'bg-[#E6F0FA]/70 text-[#0F2942] border-[#CBD5E1] hover:border-[#0284C7]'
                        }`}
                      >
                        {service}
                      </button>
                    );
                  })}
                </div>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold text-[#0F2942] mb-1"
                    >
                      Full Name <span className="text-[#EA580C]">*</span>
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (submittedUrl) setSubmittedUrl(null);
                      }}
                      placeholder="Enter your name"
                      className="w-full px-3 py-2.5 text-sm bg-[#E6F0FA]/40 border border-[#CBD5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-mobile"
                      className="block text-xs font-semibold text-[#0F2942] mb-1"
                    >
                      Mobile Number <span className="text-[#EA580C]">*</span>
                    </label>
                    <input
                      id="booking-mobile"
                      type="tel"
                      inputMode="tel"
                      required
                      value={mobile}
                      onChange={(e) => {
                        setMobile(e.target.value);
                        if (submittedUrl) setSubmittedUrl(null);
                      }}
                      placeholder="Enter 10-digit mobile number"
                      className="w-full px-3 py-2.5 text-sm bg-[#E6F0FA]/40 border border-[#CBD5E1] rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="booking-address"
                      className="block text-xs font-semibold text-[#0F2942] mb-1"
                    >
                      Village / Colony Address
                    </label>
                    <input
                      id="booking-address"
                      type="text"
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value);
                        if (submittedUrl) setSubmittedUrl(null);
                      }}
                      placeholder="e.g., Mubarikpur, Punhana"
                      className="w-full px-3 py-2.5 text-sm bg-[#E6F0FA]/40 border border-[#CBD5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-time"
                      className="block text-xs font-semibold text-[#0F2942] mb-1"
                    >
                      Preferred Visit Time
                    </label>
                    <select
                      id="booking-time"
                      value={visitTime}
                      onChange={(e) => {
                        setVisitTime(e.target.value);
                        if (submittedUrl) setSubmittedUrl(null);
                      }}
                      className="w-full px-3 py-2.5 text-sm bg-[#E6F0FA]/40 border border-[#CBD5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7]"
                    >
                      {VISIT_TIME_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-description"
                    className="block text-xs font-semibold text-[#0F2942] mb-1"
                  >
                    Short Problem Description (Optional)
                  </label>
                  <textarea
                    id="booking-description"
                    rows={2}
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value);
                      if (submittedUrl) setSubmittedUrl(null);
                    }}
                    placeholder="Briefly describe the leak, fitting, or tank issue..."
                    className="w-full px-3 py-2 text-sm bg-[#E6F0FA]/40 border border-[#CBD5E1] rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7]"
                  />
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="text-xs font-semibold text-red-800 bg-red-100/80 border border-red-300 rounded-lg px-3 py-2"
                  >
                    {errorMsg}
                  </p>
                )}

                {!submittedUrl ? (
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold text-[#F8FAFC] bg-[#EA580C] hover:bg-[#C2410C] rounded-lg transition-colors min-h-[46px] cursor-pointer"
                  >
                    <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
                    <span>Confirm Plumber Booking on WhatsApp</span>
                  </button>
                ) : (
                  <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 space-y-3">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="h-5 w-5 text-[#16A34A] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="text-xs sm:text-sm text-emerald-950">
                        <p className="font-bold">Booking summary ready to send!</p>
                        <p className="text-emerald-900 mt-0.5">
                          Tap below to open WhatsApp ({STORE_INFO.whatsappDisplay}) with your
                          request pre-filled.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#F8FAFC] bg-[#16A34A] hover:bg-[#15803D] rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
                      >
                        <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
                        <span>Open WhatsApp &amp; Send</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedUrl(null)}
                        className="px-4 py-2.5 text-xs font-semibold text-[#0F2942] bg-[#F7FAFC] border border-[#CBD5E1] hover:bg-[#E6F0FA] rounded-lg whitespace-nowrap min-h-[44px] cursor-pointer"
                      >
                        Edit Details
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
