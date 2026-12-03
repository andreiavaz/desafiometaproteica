import {
  Clock,
  UtensilsCrossed,
  EggOff,
  ShoppingBag,
  Layers,
  Activity,
  MapPin,
} from 'lucide-react';
import { Reveal } from './Reveal';

const PAIN_POINTS = [
  {
    icon: Clock,
    text: 'Chega ao final do dia sem conseguir bater sua meta proteica.',
  },
  {
    icon: UtensilsCrossed,
    text: 'Sente pouca fome e não consegue comer grandes porções.',
  },
  {
    icon: EggOff,
    text: 'Não aguenta mais comer ovos todos os dias.',
  },
  {
    icon: ShoppingBag,
    text: 'Compra produtos proteicos sem saber quais escolher.',
  },
  {
    icon: Layers,
    text: 'Não sabe como distribuir a proteína entre as refeições.',
  },
  {
    icon: Activity,
    text: 'Tem receio de perder massa muscular durante o emagrecimento.',
  },
  {
    icon: MapPin,
    text: 'Fica perdida na hora de escolher o que comer fora de casa.',
  },
];

export function PainPointsSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#FFFFFF]">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-[1.75rem] sm:text-[2.25rem] lg:text-[2.5rem] font-extrabold text-[#32123F] leading-tight">
            Você está emagrecendo, mas será que está conseguindo se nutrir adequadamente?
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#32123F]/80 leading-relaxed">
            Você começou seu processo de emagrecimento, seu apetite diminuiu e agora surgiu um novo desafio: consumir proteína suficiente ao longo do dia.
          </p>
        </Reveal>

        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {PAIN_POINTS.map((item, index) => {
            const Icon = item.icon;
            const isLast = index === PAIN_POINTS.length - 1;
            return (
              <Reveal
                key={item.text}
                delay={index * 0.04}
                className={isLast ? 'sm:col-span-2 lg:col-span-1' : ''}
              >
                <div className="h-full rounded-2xl bg-[#F5EFE4] border border-[#32123F]/10 p-6 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] border border-[#DF82A0]/35 flex items-center justify-center shrink-0 text-[#8A3252]">
                    <Icon className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                  </div>
                  <p className="text-sm sm:text-base text-[#32123F] leading-relaxed font-medium">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2} className="mt-12 sm:mt-14 text-center">
          <p className="inline-block font-display text-xl sm:text-2xl lg:text-[1.75rem] font-bold text-[#32123F] px-6 py-4 rounded-2xl bg-[#F5EFE4] border border-[#DF82A0]/50">
            Você não precisa de mais regras. Precisa de estratégia.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
