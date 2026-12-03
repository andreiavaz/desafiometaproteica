import { Coffee, CupSoda, Repeat, Scale } from 'lucide-react';
import { PRODUCT_CONFIG, formatBRL } from '../config/productConfig';
import { Reveal } from './Reveal';

interface BonusSpec {
  code: string;
  title: string;
  subtitle: string;
  description: string;
  coverUrl: string;
  previewImageUrl: string;
  icon: typeof Coffee;
  accentTheme: 'cream' | 'olive' | 'rose' | 'plum';
}

export function BonusGuideMockup3D({
  code,
  title,
  subtitle,
  coverUrl,
  previewImageUrl,
  icon: Icon,
  accentTheme,
}: Omit<BonusSpec, 'description'>) {
  if (coverUrl) {
    return (
      <div className="relative mx-auto w-36 sm:w-40 aspect-[3/4] rounded-r-xl rounded-l-sm shadow-xl overflow-hidden border border-[#DF82A0]/45">
        <img
          src={coverUrl}
          alt={title}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  const coverStyles = {
    cream: 'bg-[#FFFFFF] text-[#32123F] border-[#DF82A0]/50',
    olive: 'bg-[#E9DECB] text-[#32123F] border-[#929C49]/55',
    rose: 'bg-[#F5EFE4] text-[#32123F] border-[#DF82A0]/60',
    plum: 'bg-[#471B59] text-[#F5EFE4] border-[#DF82A0]/55',
  }[accentTheme];

  const isDark = accentTheme === 'plum';

  return (
    <div className="relative mx-auto w-36 sm:w-40 h-52 sm:h-56 [perspective:900px]">
      <div
        aria-hidden="true"
        className="absolute inset-y-1.5 -right-2 left-2 rounded-r-xl bg-[#DF82A0]/80 shadow-lg transform rotate-y-[-14deg]"
      />
      <div
        className={`relative h-full w-full rounded-r-xl rounded-l-[4px] border p-3.5 flex flex-col justify-between shadow-xl transform transition-transform duration-300 group-hover:-translate-y-1 ${coverStyles}`}
        style={{
          boxShadow:
            '-6px 10px 24px rgba(0,0,0,0.28), inset 4px 0 0 rgba(223,130,160,0.45)',
        }}
      >
        <div>
          <div className="flex items-center justify-between">
            <span
              className={`text-[9px] font-bold uppercase tracking-[0.12em] ${
                isDark ? 'text-[#DF82A0]' : 'text-[#8A3252]'
              }`}
            >
              {code}
            </span>
            <Icon
              className={`w-3.5 h-3.5 ${isDark ? 'text-[#DF82A0]' : 'text-[#929C49]'}`}
              aria-hidden="true"
            />
          </div>

          <div className="mt-2 rounded-lg overflow-hidden h-16 border border-black/10 bg-[#F5EFE4]">
            <img
              src={previewImageUrl}
              alt={title}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <p className="mt-2.5 font-display text-xs font-extrabold leading-snug">
            {title}
          </p>
          <p
            className={`mt-0.5 text-[9.5px] leading-tight ${
              isDark ? 'text-[#F5EFE4]/75' : 'text-[#32123F]/70'
            }`}
          >
            {subtitle}
          </p>
        </div>

        <div
          className={`pt-1.5 border-t text-[8.5px] uppercase tracking-[0.1em] font-semibold ${
            isDark
              ? 'border-[#F5EFE4]/15 text-[#DF82A0]'
              : 'border-[#32123F]/12 text-[#32123F]/75'
          }`}
        >
          Nutri Andreia Vaz
        </div>
      </div>
    </div>
  );
}

export function BonusesSection() {
  const salePrice = formatBRL(PRODUCT_CONFIG.salePriceCents);
  const { foods, balancedPlateUrl } = PRODUCT_CONFIG.appAssets;

  const bonuses: BonusSpec[] = [
    {
      code: 'Bônus 01',
      title: 'Guia de Snacks e Barras Proteicas',
      subtitle: 'Opções práticas para o dia a dia',
      description:
        'Descubra opções práticas para levar na bolsa, consumir no trabalho e utilizar nos dias mais corridos.',
      coverUrl: PRODUCT_CONFIG.bonusCovers.snacksUrl,
      previewImageUrl: foods.snack,
      icon: Coffee,
      accentTheme: 'cream',
    },
    {
      code: 'Bônus 02',
      title: 'Guia de Bebidas Proteicas',
      subtitle: 'Alternativas leves para pouco apetite',
      description:
        'Conheça alternativas que podem facilitar o consumo de proteína, especialmente nos dias de pouco apetite.',
      coverUrl: PRODUCT_CONFIG.bonusCovers.drinksUrl,
      previewImageUrl: foods.proteinPowder,
      icon: CupSoda,
      accentTheme: 'olive',
    },
    {
      code: 'Bônus 03',
      title: 'Guia de 100 g de Proteína',
      subtitle: 'Referência visual educativa',
      description:
        'Visualize exemplos práticos de distribuição de 100 gramas de proteína ao longo do dia, como referência educativa e não como prescrição individual.',
      coverUrl: PRODUCT_CONFIG.bonusCovers.hundredGramsUrl,
      previewImageUrl: balancedPlateUrl,
      icon: Scale,
      accentTheme: 'rose',
    },
    {
      code: 'Bônus 04',
      title: 'Guia de Substituições Proteicas',
      subtitle: 'Variedade sem complicação',
      description:
        'Aprenda a variar suas fontes de proteína sem ficar presa aos mesmos alimentos.',
      coverUrl: PRODUCT_CONFIG.bonusCovers.substitutionsUrl,
      previewImageUrl: foods.chickenFillet,
      icon: Repeat,
      accentTheme: 'plum',
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#32123F] text-[#F5EFE4]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl mx-auto text-center">
          <div className="inline-block w-12 h-0.5 bg-[#DF82A0] mb-4" aria-hidden="true" />
          <h2 className="font-display text-[1.75rem] sm:text-[2.3rem] lg:text-[2.65rem] font-extrabold text-[#FFFFFF] leading-tight">
            Você ainda recebe 4 bônus especiais para facilitar sua alimentação.
          </h2>
        </Reveal>

        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          {bonuses.map((bonus, idx) => (
            <Reveal key={bonus.code} delay={idx * 0.06}>
              <article className="group h-full rounded-3xl bg-[#F5EFE4] text-[#32123F] p-6 sm:p-8 border border-[#DF82A0]/35 flex flex-col sm:flex-row items-center gap-6 sm:gap-7">
                <div className="shrink-0">
                  <BonusGuideMockup3D
                    code={bonus.code}
                    title={bonus.title}
                    subtitle={bonus.subtitle}
                    coverUrl={bonus.coverUrl}
                    previewImageUrl={bonus.previewImageUrl}
                    icon={bonus.icon}
                    accentTheme={bonus.accentTheme}
                  />
                </div>

                <div className="flex-1 text-center sm:text-left">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-[11px] font-bold uppercase tracking-[0.12em]">
                    <span className="text-[#8A3252]">{bonus.code}</span>
                    <span className="text-[#929C49]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#6E7733]">INCLUSO NA SUA COMPRA</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl sm:text-2xl font-bold text-[#32123F] leading-snug">
                    {bonus.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-[#32123F]/80 leading-relaxed">
                    {bonus.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.18} className="mt-12 text-center">
          <p className="inline-block font-display text-lg sm:text-xl text-[#F5EFE4] border-t border-b border-[#DF82A0]/45 py-4 px-6">
            Todos os quatro bônus estão inclusos no valor de{' '}
            <span className="text-[#DF82A0] font-extrabold tabular-nums">
              {salePrice}
            </span>
            , sem custo adicional.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
