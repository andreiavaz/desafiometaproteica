import { PRODUCT_CONFIG, formatBRL } from '../config/productConfig';
import { CheckoutButton } from './CheckoutButton';
import { HeroPhoneMockup } from './PhoneMockups';
import { Reveal } from './Reveal';

export function FinalCtaSection() {
  const refPrice = formatBRL(PRODUCT_CONFIG.referencePriceCents);
  const salePrice = formatBRL(PRODUCT_CONFIG.salePriceCents);

  return (
    <section className="py-16 sm:py-24 bg-[#32123F] text-[#F5EFE4]">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <Reveal className="lg:col-span-7 space-y-5 text-center lg:text-left">
            <h2 className="font-display text-[1.75rem] sm:text-[2.35rem] lg:text-[2.7rem] font-extrabold text-[#FFFFFF] leading-tight">
              Você não precisa transformar sua meta proteica em mais uma cobrança.
            </h2>

            <p className="text-base sm:text-lg text-[#F5EFE4]/85 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Aprenda a fazer escolhas mais eficientes durante o emagrecimento, mesmo com pouco apetite e nos dias em que sua rotina não sai como planejado.
            </p>

            <p className="text-base text-[#F5EFE4]/80 leading-relaxed max-w-xl mx-auto lg:mx-0">
              São sete dias de aprendizado e ferramentas para consultar sempre que precisar.
            </p>

            <div className="pt-4 mt-4 border-t border-[#DF82A0]/30">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#DF82A0]">
                Desafio Meta Proteica em 7 Dias
              </p>

              <div className="mt-3 flex flex-wrap items-baseline justify-center lg:justify-start gap-x-4 gap-y-1">
                <span className="text-sm text-[#F5EFE4]/65 line-through tabular-nums">
                  De {refPrice}
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-sm text-[#F5EFE4]/90">Por apenas:</span>
                  <span className="font-display text-4xl sm:text-5xl font-extrabold text-[#FFFFFF] tabular-nums">
                    {salePrice}
                  </span>
                </div>
              </div>

              <div className="mt-6 max-w-md mx-auto lg:mx-0">
                <CheckoutButton
                  label="QUERO COMEÇAR MEU DESAFIO AGORA"
                  variant="rose"
                  size="lg"
                  fullWidth
                />
              </div>

              <p className="mt-4 text-xs text-[#F5EFE4]/75">
                Acesso vitalício <span aria-hidden="true">|</span> Pagamento único{' '}
                <span aria-hidden="true">|</span> Garantia de 7 dias
              </p>

              <p className="mt-8 font-display text-xl sm:text-2xl font-bold text-[#DF82A0]">
                Sua meta proteica. Sua rotina. Sua autonomia.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 flex justify-center">
            <div className="rounded-[2.5rem] bg-[#220B2B] p-6 sm:p-8 border border-[#DF82A0]/35">
              <HeroPhoneMockup />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
