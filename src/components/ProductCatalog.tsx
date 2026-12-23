import {useState} from 'react';
import {Minus, Plus, ShoppingBag, Trash2, Wrench, X} from 'lucide-react';
import {
  buildInquiryWhatsAppUrl,
  CATEGORIES,
  ProductCategory,
  ProductItem,
  PRODUCTS,
} from '../data/store';
import {WhatsAppIcon} from './WhatsAppIcon';

interface ProductCatalogProps {
  inquiryCart: Record<string, number>;
  onAdd: (productId: string) => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onClear: () => void;
  drawerOpen: boolean;
  onOpenDrawer: () => void;
  onCloseDrawer: () => void;
}

function ProductImage({src, alt, title}: {src: string; alt: string; title: string}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#DCE8F4]">
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="h-full w-full bg-gradient-to-br from-[#DCE8F4] to-[#E6F0FA] flex flex-col items-center justify-center p-4 text-center">
          <Wrench className="h-7 w-7 text-[#0284C7] mb-2" aria-hidden="true" />
          <span className="text-xs font-medium text-[#0F2942]">{title}</span>
        </div>
      )}
    </div>
  );
}

export function ProductCatalog({
  inquiryCart,
  onAdd,
  onUpdateQty,
  onRemove,
  onClear,
  drawerOpen,
  onOpenDrawer,
  onCloseDrawer,
}: ProductCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All Items');
  const [customerNote, setCustomerNote] = useState('');

  const filteredProducts: ProductItem[] =
    activeCategory === 'All Items'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeCategory);

  const selectedEntries = PRODUCTS.filter((p) => (inquiryCart[p.id] || 0) > 0).map((product) => ({
    product,
    quantity: inquiryCart[product.id],
  }));

  const totalItems = selectedEntries.reduce((sum, entry) => sum + entry.quantity, 0);
  const inquiryWhatsAppUrl = buildInquiryWhatsAppUrl(selectedEntries, customerNote);

  return (
    <section
      id="products"
      className="py-10 sm:py-14 lg:py-16 bg-[#E6F0FA] border-b border-[#CBD5E1]"
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold text-[#0284C7] mb-1">Retail Counter Supply Catalog</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F2942] text-balance">
              Plumbing &amp; Sanitary Products
            </h2>
            <p className="mt-1.5 text-sm text-slate-700 max-w-xl">
              Add items to your inquiry list and send directly on WhatsApp to ask for retail prices
              and counter availability.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenDrawer}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#F8FAFC] bg-[#0F2942] hover:bg-[#173A5C] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto min-h-[42px] cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 text-sky-300 shrink-0" aria-hidden="true" />
            <span>Inquiry List</span>
            <span className="font-mono tabular-nums bg-sky-900/80 px-1.5 py-0.5 rounded text-xs">
              {totalItems}
            </span>
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-6 -mx-3.5 px-3.5 sm:mx-0 sm:px-0 overflow-x-auto pb-1">
          <div
            role="tablist"
            aria-label="Product categories"
            className="inline-flex items-center gap-1.5 p-1 bg-[#D2E3F3] border border-[#CBD5E1] rounded-lg min-w-max"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[38px] cursor-pointer ${
                    active
                      ? 'bg-[#0F2942] text-[#F8FAFC] shadow-sm'
                      : 'text-[#0F2942] hover:bg-[#F7FAFC]/80'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Mobile Grid / 3-Column Desktop Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-6">
          {filteredProducts.map((product) => {
            const qty = inquiryCart[product.id] || 0;
            return (
              <article
                key={product.id}
                className="group bg-[#F7FAFC] rounded-xl border border-[#CBD5E1] overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-md"
              >
                <ProductImage src={product.image} alt={product.imageAlt} title={product.name} />

                <div className="p-3 sm:p-4 flex flex-col flex-1">
                  <p className="text-[11px] font-medium text-[#0284C7] mb-1 truncate">
                    {product.category}
                  </p>

                  <h3 className="text-[13px] sm:text-base font-bold text-[#0F2942] leading-snug mb-1.5">
                    {product.name}
                  </h3>

                  <p className="text-[12px] sm:text-[13px] text-slate-600 leading-relaxed line-clamp-2 mb-3">
                    {product.spec}
                  </p>

                  <div className="mt-auto pt-2.5 border-t border-[#CBD5E1]/70">
                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => onAdd(product.id)}
                        className="w-full inline-flex items-center justify-center gap-1 px-2 sm:px-3 py-2 text-[11px] sm:text-xs font-semibold text-[#0F2942] bg-[#E6F0FA] hover:bg-[#0F2942] hover:text-[#F8FAFC] border border-[#CBD5E1] hover:border-[#0F2942] rounded-lg transition-colors whitespace-nowrap min-h-[38px] cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate">Add to Inquiry</span>
                      </button>
                    ) : (
                      <div className="flex items-center justify-between gap-1 bg-[#DCECF9] border border-[#93C5FD] rounded-lg p-1 min-h-[38px]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="h-7 w-7 rounded-md bg-[#F7FAFC] border border-[#CBD5E1] text-[#0F2942] hover:bg-[#E6F0FA] flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="text-xs font-bold text-[#0F2942] font-mono tabular-nums px-1">
                          {qty} added
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          aria-label={`Increase quantity of ${product.name}`}
                          className="h-7 w-7 rounded-md bg-[#0F2942] text-[#F8FAFC] hover:bg-[#0284C7] flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Inline WhatsApp Inquiry Summary Banner when items are added */}
        {totalItems > 0 && (
          <div className="mt-7 bg-[#F7FAFC] border border-[#86EFAC] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-bold text-[#0F2942]">
                <span className="font-mono tabular-nums text-[#16A34A]">{totalItems}</span>{' '}
                {totalItems === 1 ? 'item' : 'items'} ready in your inquiry list
              </p>
              <p className="text-xs text-slate-600 mt-0.5 truncate">
                {selectedEntries.map((entry) => entry.product.name).join(' · ')}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onOpenDrawer}
                className="px-3.5 py-2.5 text-xs font-semibold text-[#0F2942] bg-[#E6F0FA] hover:bg-[#D2E3F3] border border-[#CBD5E1] rounded-lg transition-colors whitespace-nowrap min-h-[40px] cursor-pointer"
              >
                Review List
              </button>
              <a
                href={inquiryWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] bg-[#16A34A] hover:bg-[#15803D] rounded-lg transition-colors whitespace-nowrap min-h-[40px]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Send Product List on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Slide-Over Inquiry Cart Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="WhatsApp Inquiry List"
        >
          <div
            className="fixed inset-0 bg-[#0F2942]/55 backdrop-blur-[2px]"
            onClick={onCloseDrawer}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-full max-w-md bg-[#F7FAFC] h-full shadow-2xl flex flex-col border-l border-[#CBD5E1]">
            <div className="px-5 py-4 bg-[#0F2942] text-[#F8FAFC] flex items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold">WhatsApp Inquiry List</h3>
                <p className="text-xs text-sky-200">
                  Check retail price &amp; stock directly on +91 90508 69178
                </p>
              </div>
              <button
                type="button"
                onClick={onCloseDrawer}
                aria-label="Close inquiry list"
                className="h-9 w-9 rounded-lg border border-sky-700/70 flex items-center justify-center text-[#F8FAFC] hover:bg-sky-900/60 cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {selectedEntries.length === 0 ? (
                <div className="py-16 text-center">
                  <div className="h-12 w-12 rounded-xl bg-[#E6F0FA] text-[#0284C7] border border-[#CBD5E1] flex items-center justify-center mx-auto mb-3">
                    <ShoppingBag className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-semibold text-[#0F2942]">Your inquiry list is empty</p>
                  <p className="text-xs text-slate-600 mt-1 max-w-xs mx-auto">
                    Tap &ldquo;+ Add to Inquiry&rdquo; on any pipe, tap, shower, basin, or tank to
                    build your list.
                  </p>
                  <button
                    type="button"
                    onClick={onCloseDrawer}
                    className="mt-5 px-4 py-2 text-xs font-semibold text-[#F8FAFC] bg-[#0F2942] hover:bg-[#173A5C] rounded-lg cursor-pointer"
                  >
                    Browse Products
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {selectedEntries.map(({product, quantity}) => (
                    <div
                      key={product.id}
                      className="flex items-start gap-3 p-3 rounded-lg border border-[#CBD5E1] bg-[#E6F0FA]/60"
                    >
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        referrerPolicy="no-referrer"
                        className="h-14 w-16 rounded-md object-cover shrink-0 bg-[#DCE8F4]"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-[#0F2942] leading-snug">
                          {product.name}
                        </p>
                        <p className="text-[11px] text-slate-600 mt-0.5">{product.unitLabel}</p>
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center gap-1.5 bg-[#F7FAFC] border border-[#CBD5E1] rounded-md p-0.5">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(product.id, -1)}
                              aria-label={`Decrease ${product.name}`}
                              className="h-6 w-6 rounded hover:bg-[#E6F0FA] flex items-center justify-center text-[#0F2942] cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="text-xs font-mono tabular-nums font-semibold px-1.5">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(product.id, 1)}
                              aria-label={`Increase ${product.name}`}
                              className="h-6 w-6 rounded hover:bg-[#E6F0FA] flex items-center justify-center text-[#0F2942] cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemove(product.id)}
                            aria-label={`Remove ${product.name}`}
                            className="p-1.5 text-slate-500 hover:text-red-700 rounded-md cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="pt-2">
                    <label
                      htmlFor="inquiry-note"
                      className="block text-xs font-semibold text-[#0F2942] mb-1.5"
                    >
                      Village / Pipe Size Note (Optional)
                    </label>
                    <input
                      id="inquiry-note"
                      type="text"
                      value={customerNote}
                      onChange={(e) => setCustomerNote(e.target.value)}
                      placeholder="e.g., Mubarikpur, need 1-inch CPVC & fittings"
                      className="w-full px-3 py-2.5 text-sm bg-[#F2ECE1]/60 border border-[#CBD5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7]"
                    />
                  </div>
                </div>
              )}
            </div>

            {selectedEntries.length > 0 && (
              <div className="p-5 border-t border-[#CBD5E1] bg-[#E6F0FA] space-y-2.5">
                <a
                  href={inquiryWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#F8FAFC] bg-[#16A34A] hover:bg-[#15803D] rounded-lg transition-colors whitespace-nowrap min-h-[46px]"
                >
                  <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
                  <span>Send Product List on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={onClear}
                  className="w-full py-2 text-xs font-medium text-slate-700 hover:text-[#0F2942] cursor-pointer"
                >
                  Clear All Items
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </section>
  );
}
