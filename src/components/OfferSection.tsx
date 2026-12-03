import { Check, Coffee, CupSoda, Repeat, Scale } from 'lucide-react';
import { PRODUCT_CONFIG, formatBRL } from '../config/productConfig';
import { BonusGuideMockup3D } from './BonusesSection';
import { CheckoutButton } from './CheckoutButton';
import { Reveal } from './Reveal';

const INCLUDED_ITEMS = [
  'Desafio completo de 7 dias.',
  'Aulas com a Nutricionista Andreia Vaz.',
  'Missões práticas diárias.',
  'Calculadora de Meta Proteica.',
  'Tabela de alimentos e proteínas.',
  'Guia de Snacks e Barras Proteicas.',
  'Guia de Bebidas Proteicas.',
  'Guia de 100 g de Proteína.',
  'Guia de Substituições Proteicas.',
  'Acesso vitalício.',
];

function CompositeBundleVisual() {
  const realHero = PRODUCT_CONFIG.screenshots.heroMockupUrl;
  const { welcomeBannerUrl, balancedPlateUrl, foods } = PRODUCT_CONFIG.appAssets;

  return (
    <div className="relative flex flex-col items-center justify-center py-4">
      <div className="relative z-10 w-[204px] sm:w-[222px] rounded-[2rem] bg-[#32123F] p-2.5 shadow-2xl border border-[#DF82A0]/50">
        <div className="rounded-[1.5rem] bg-[#F5EFE4] overflow-hidden border border-[#32123F]/10">
          {realHero ? (
            <img
              src={realHero}
              alt="Desafio Meta Proteica em 7 Dias no celular"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-auto block object-cover"
            />
          ) : (
            <div className="text-[#32123F]">
              <img
                src={welcomeBannerUrl}
                alt="Capa de Boas-vindas do Desafio Meta Proteica"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-24 object-cover object-top"
              />
              <div className="p-3">
                <p className="font-display text-xs font-extrabold leading-snug text-[#32123F]">
                  Desafio Meta Proteica em 7 Dias
                </p>
                <div className="mt-2 space-y-1.5">
                  {[
                    'Aulas com a Nutri',
                    'Missões Diárias (7 dias)',
                    'Calculadora Proteica',
                    'Tabela de Proteínas',
                  ].map((label) => (
                    <div
                      key={label}
                      className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[#FFFFFF] border border-[#32123F]/10 text-[9.5px] font-semibold"
                    >
                      <Check className="w-3 h-3 text-[#929C49] shrink-0" aria-hidden="true" />
                      <span className="truncate">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 4 Bonus Mini Fan */}
      <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-md sm:max-w-lg">
        <div className="scale-[0.70] origin-top -mb-16">
          <BonusGuideMockup3D
            code="Bônus 01"
            title="Snacks e Barras"
            subtitle="Guia prático"
            coverUrl={PRODUCT_CONFIG.bonusCovers.snacksUrl}
            previewImageUrl={foods.snack}
            icon={Coffee}
            accentTheme="cream"
          />
        </div>
        <div className="scale-[0.70] origin-top -mb-16">
          <BonusGuideMockup3D
            code="Bônus 02"
            title="Bebidas Proteicas"
            subtitle="Pouco apetite"
            coverUrl={PRODUCT_CONFIG.bonusCovers.drinksUrl}
            previewImageUrl={foods.proteinPowder}
            icon={CupSoda}
            accentTheme="olive"
          />
        </div>
        <div className="scale-[0.70] origin-top -mb-16">
          <BonusGuideMockup3D
            code="Bônus 03"
            title="100 g de Proteína"
            subtitle="Referência visual"
            coverUrl={PRODUCT_CONFIG.bonusCovers.hundredGramsUrl}
            previewImageUrl={balancedPlateUrl}
            icon={Scale}
            accentTheme="rose"
          />
        </div>
        <div className="scale-[0.70] origin-top -mb-16">
          <BonusGuideMockup3D
            code="Bônus 04"
            title="Substituições"
            subtitle="Variedade diária"
            coverUrl={PRODUCT_CONFIG.bonusCovers.substitutionsUrl}
            previewImageUrl={foods.chickenFillet}
            icon={Repeat}
            accentTheme="plum"
          />
        </div>
      </div>
    </div>
  );
}

export function OfferSection() {
  const refPrice = formatBRL(PRODUCT_CONFIG.referencePriceCents);
  const salePrice = formatBRL(PRODUCT_CONFIG.salePriceCents);

  return (
    <section id="oferta" className="py-16 sm:py-24 bg-[#32123F]">
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-3xl mx-auto">
          <h2 className="font-display text-[1.75rem] sm:text-[2.35rem] lg:text-[2.75rem] font-extrabold text-[#FFFFFF] leading-tight">
            Tudo o que você precisa para simplificar sua meta proteica, em um único lugar.
          </h2>
        </Reveal>

        <Reveal delay={0.08} className="mt-10 sm:mt-14">
          <div className="rounded-[2rem] bg-[#F5EFE4] text-[#32123F] border border-[#DF82A0]/45 shadow-2xl p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-6">
                <CompositeBundleVisual />
              </div>

              <div className="lg:col-span-6 flex flex-col">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A3252]">
                  O que está incluso no seu acesso
                </p>

                <ul className="mt-4 space-y-2.5">
                  {INCLUDED_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#32123F]"
                    >
                      <Check
                        className="w-4 h-4 text-[#929C49] shrink-0 mt-1 stroke-[2.5]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 pt-6 border-t border-[#32123F]/12 text-center lg:text-left">
                  <p className="text-sm text-[#32123F]/60 line-through tabular-nums">
                    De {refPrice}
                  </p>
                  <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-[#8A3252]">
                    Hoje, por apenas
                  </p>
                  <p className="mt-1 font-display text-5xl sm:text-6xl font-extrabold text-[#32123F] tabular-nums tracking-tight">
                    {salePrice}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#32123F]/75">
                    Pagamento único. Sem mensalidades.
                  </p>

                  <div className="mt-6">
                    <CheckoutButton
                      label="SIM, QUERO COMEÇAR MEU DESAFIO"
                      variant="primary"
                      size="lg"
                      fullWidth
                    />
                  </div>

                  <p className="mt-4 text-xs text-[#32123F]/70 text-center">
                    Compra segura pela Eduzz <span aria-hidden="true">|</span> Acesso digital{' '}
                    <span aria-hidden="true">|</span> Garantia de 7 dias
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
