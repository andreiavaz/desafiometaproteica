import { buildCheckoutUrl } from '../config/productConfig';
import { trackInitiateCheckout } from '../utils/tracking';

export function HeaderNav() {
  const checkoutUrl = buildCheckoutUrl();

  return (
    <header className="w-full bg-[#F5EFE4]/95 backdrop-blur-md border-b border-[#32123F]/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#inicio"
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#32123F] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#32123F] rounded"
        >
          Desafio Meta Proteica
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#32123F]/75"
        >
          <a
            href="#solucao"
            className="hover:text-[#32123F] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            O Desafio
          </a>
          <a
            href="#ferramentas"
            className="hover:text-[#32123F] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Ferramentas
          </a>
          <a
            href="#jornada"
            className="hover:text-[#32123F] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Jornada
          </a>
          <a
            href="#duvidas"
            className="hover:text-[#32123F] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Dúvidas
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href={checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={trackInitiateCheckout}
            className="px-4 py-2.5 text-xs font-bold uppercase tracking-[0.05em] text-[#F5EFE4] bg-[#32123F] rounded-xl hover:bg-[#471B59] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#32123F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5EFE4]"
          >
            Quero Começar
          </a>
        </div>
      </div>
    </header>
  );
}
