import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { PRODUCT_CONFIG, type TestimonialItem } from '../config/productConfig';
import { Reveal } from './Reveal';

function TestimonialCard({ item }: { item: TestimonialItem }) {
  const hasAuthorMeta = Boolean(
    item.participantName || item.photoUrl || item.context
  );

  return (
    <article className="h-full rounded-3xl bg-[#F5EFE4] border border-[#32123F]/10 p-4 sm:p-5 flex flex-col justify-between gap-4">
      {item.whatsappPrintUrl && (
        <div className="rounded-2xl overflow-hidden border border-[#32123F]/10 bg-[#FFFFFF] shadow-xs">
          <img
            src={item.whatsappPrintUrl}
            alt={
              item.whatsappPrintAlt ??
              (item.participantName
                ? `Depoimento enviado por ${item.participantName}`
                : 'Depoimento de participante enviado pelo WhatsApp')
            }
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-auto block object-contain"
          />
        </div>
      )}

      {item.quote && (
        <div className="px-1">
          <Quote className="w-5 h-5 text-[#DF82A0] mb-3" aria-hidden="true" />
          <p className="text-sm sm:text-base text-[#32123F] leading-relaxed">
            “{item.quote}”
          </p>
        </div>
      )}

      {hasAuthorMeta && (
        <div className="flex items-center gap-3 pt-3 border-t border-[#32123F]/10 px-1">
          {item.photoUrl && (
            <img
              src={item.photoUrl}
              alt={`Foto de ${item.participantName ?? 'participante'}`}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover border border-[#DF82A0]/50 shrink-0"
            />
          )}
          <div>
            {item.participantName && (
              <p className="text-sm font-bold text-[#32123F]">
                {item.participantName}
              </p>
            )}
            {item.context && (
              <p className="text-xs text-[#32123F]/70">{item.context}</p>
            )}
          </div>
        </div>
      )}
    </article>
  );
}

export function TestimonialsSection() {
  const items = PRODUCT_CONFIG.testimonials.slice(0, 6);
  const [activeIndex, setActiveIndex] = useState(0);

  if (items.length === 0) {
    return null;
  }

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-16 sm:py-24 bg-[#FFFFFF]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-[1.75rem] sm:text-[2.25rem] lg:text-[2.5rem] font-extrabold text-[#32123F] leading-tight">
            Mulheres reais. Rotinas reais. Escolhas possíveis.
          </h2>
        </Reveal>

        <div className="mt-10 md:hidden">
          <TestimonialCard item={items[activeIndex]} />

          {items.length > 1 && (
            <div className="mt-5 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Depoimento anterior"
                className="w-11 h-11 rounded-xl border border-[#32123F]/20 bg-[#F5EFE4] text-[#32123F] flex items-center justify-center hover:bg-[#E9DECB] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-2" role="tablist" aria-label="Navegação de depoimentos">
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Ver depoimento ${idx + 1}`}
                    aria-selected={idx === activeIndex}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeIndex
                        ? 'w-6 bg-[#32123F]'
                        : 'w-2 bg-[#DF82A0]/55'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Próximo depoimento"
                className="w-11 h-11 rounded-xl border border-[#32123F]/20 bg-[#F5EFE4] text-[#32123F] flex items-center justify-center hover:bg-[#E9DECB] transition-colors"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <TestimonialCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
