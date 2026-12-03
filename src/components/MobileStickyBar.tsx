import { useEffect, useState } from 'react';
import { PRODUCT_CONFIG, buildCheckoutUrl, formatBRL } from '../config/productConfig';
import { trackInitiateCheckout } from '../utils/tracking';

export function MobileStickyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById('inicio');
    if (!heroEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  const salePrice = formatBRL(PRODUCT_CONFIG.salePriceCents);
  const checkoutUrl = buildCheckoutUrl();

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#FFFFFF]/95 backdrop-blur-md border-t border-[#32123F]/15 px-4 py-2.5 shadow-[0_-6px_24px_rgba(50,18,63,0.14)]"
      role="region"
      aria-label="Barra rápida de inscrição"
    >
      <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
        <div className="leading-tight">
          <span className="block text-[10px] uppercase tracking-[0.1em] text-[#32123F]/65 font-semibold">
            Pagamento único
          </span>
          <span className="font-display text-xl font-extrabold text-[#32123F] tabular-nums">
            {salePrice}
          </span>
        </div>

        <a
          href={checkoutUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={trackInitiateCheckout}
          className="flex-1 max-w-[220px] min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-[#32123F] text-[#F5EFE4] text-xs font-bold uppercase tracking-[0.05em] whitespace-nowrap hover:bg-[#471B59] active:scale-[0.99] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#32123F]"
        >
          QUERO COMEÇAR
        </a>
      </div>
    </div>
  );
}
