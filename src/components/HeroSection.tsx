import { ShieldCheck, Lock, Infinity as InfinityIcon } from 'lucide-react';
import { PRODUCT_CONFIG, formatBRL } from '../config/productConfig';
import { CheckoutButton } from './CheckoutButton';
import { HeroPhoneMockup } from './PhoneMockups';

export function HeroSection() {
  const refPrice = formatBRL(PRODUCT_CONFIG.referencePriceCents);
  const salePrice = formatBRL(PRODUCT_CONFIG.salePriceCents);

  return (
    <section
      id="inicio"
      className="relative bg-[#F5EFE4] pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-[#32123F]/10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col">
            <div className="space-y-1.5 mb-5">
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#8A3252]">
                Nutricionista Andreia Vaz apresenta
              </p>
              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-[#6E7733]">
                Desafio Meta Proteica em 7 Dias
              </p>
            </div>

            <h1 className="font-display text-[2rem] sm:text-[2.65rem] lg:text-[3.15rem] font-extrabold text-[#32123F] leading-[1.13] tracking-tight">
              A caneta diminuiu sua fome, mas bater sua meta de proteína virou um desafio?
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#32123F]/85 leading-relaxed max-w-[62ch]">
              Aprenda, em apenas 7 dias, a distribuir melhor sua proteína e fazer escolhas alimentares inteligentes, mesmo com pouco apetite, sem precisar se forçar a comer grandes quantidades.
            </p>

            <p className="mt-4 text-sm sm:text-base text-[#32123F]/75 leading-relaxed max-w-[60ch]">
              Aulas, missões práticas, calculadora de meta proteica e ferramentas de consulta diretamente no seu celular.
            </p>

            <p className="mt-4 font-display text-lg sm:text-xl text-[#8A3252] font-bold">
              Sua nutrição na palma da mão.
            </p>

            {/* Mobile-only Mockup positioned between promise and offer */}
            <div className="my-8 lg:hidden">
              <HeroPhoneMockup />
            </div>

            {/* Bloco de Oferta e CTA */}
            <div className="mt-2 lg:mt-8 pt-6 border-t border-[#32123F]/12 max-w-lg">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="text-sm text-[#32123F]/60 line-through tabular-nums">
                  De {refPrice}
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-sm font-semibold text-[#32123F]">
                    Por apenas:
                  </span>
                  <span className="font-display text-3xl sm:text-4xl font-extrabold text-[#32123F] tabular-nums">
                    {salePrice}
                  </span>
                </div>
              </div>
              <p className="mt-1 text-xs sm:text-sm font-medium text-[#32123F]/75">
                Pagamento único. Sem mensalidades.
              </p>

              <div className="mt-5">
                <CheckoutButton
                  label="QUERO SIMPLIFICAR MINHA META PROTEICA"
                  variant="primary"
                  size="lg"
                  fullWidth
                />
              </div>

              <ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#32123F]/80">
                <li className="inline-flex items-center gap-1.5">
                  <InfinityIcon className="w-3.5 h-3.5 text-[#929C49]" aria-hidden="true" />
                  <span>Acesso vitalício</span>
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#929C49]" aria-hidden="true" />
                  <span>Compra segura</span>
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#929C49]" aria-hidden="true" />
                  <span>Garantia de 7 dias</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Desktop Mockup Column */}
          <div className="hidden lg:flex lg:col-span-5 justify-center">
            <HeroPhoneMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
