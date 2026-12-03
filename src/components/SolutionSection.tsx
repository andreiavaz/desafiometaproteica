import { useState } from 'react';
import { Check, Utensils } from 'lucide-react';
import { PRODUCT_CONFIG } from '../config/productConfig';
import { Reveal } from './Reveal';

const HIGHLIGHTS = [
  'Sem dietas engessadas.',
  'Sem precisar viver fazendo contas.',
  'Sem transformar a alimentação em mais uma obrigação.',
];

interface MealPhotoProps {
  src: string;
  alt: string;
  caption: string;
  aspectClass?: string;
}

function MealPhotoCard({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[16/10]',
}: MealPhotoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#32123F]/10 shadow-sm">
      <div className={`${aspectClass} w-full overflow-hidden bg-[#E9DECB]`}>
        {!failed ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F5EFE4] text-[#32123F]">
            <Utensils className="w-8 h-8 text-[#929C49] mb-2" aria-hidden="true" />
            <span className="font-display text-base font-semibold">{caption}</span>
          </div>
        )}
      </div>
      <figcaption className="px-4 py-3 text-xs sm:text-sm font-semibold text-[#32123F]/85">
        {caption}
      </figcaption>
    </figure>
  );
}

export function SolutionSection() {
  const { balancedPlateUrl, foods } = PRODUCT_CONFIG.appAssets;

  return (
    <section id="solucao" className="py-16 sm:py-24 bg-[#F5EFE4]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-[1.75rem] sm:text-[2.25rem] lg:text-[2.6rem] font-extrabold text-[#32123F] leading-tight">
              Sua meta proteica não precisa ser um sofrimento.
            </h2>

            <p className="text-base sm:text-lg text-[#32123F]/85 leading-relaxed">
              Foi pensando nas mulheres que enfrentam essas dificuldades que nasceu o Desafio Meta Proteica em 7 Dias.
            </p>

            <p className="text-base text-[#32123F]/80 leading-relaxed">
              Uma jornada prática para transformar números em refeições possíveis, respeitando seu apetite e sua rotina.
            </p>

            <p className="text-base text-[#32123F]/80 leading-relaxed">
              Você vai aprender a reconhecer fontes de proteína, fazer substituições, organizar suas refeições e encontrar alternativas para os dias em que simplesmente não consegue comer muito.
            </p>

            <ul className="pt-2 space-y-3">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm sm:text-base font-bold text-[#32123F]"
                >
                  <span className="w-6 h-6 rounded-full bg-[#929C49]/20 text-[#6E7733] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="pt-4 font-display text-xl sm:text-2xl font-extrabold text-[#32123F] border-t border-[#32123F]/12">
              Menos complicação. Mais estratégia. Mais autonomia.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 space-y-4">
            {/* Prato equilibrado real retirado diretamente do app */}
            <MealPhotoCard
              src={balancedPlateUrl}
              alt="Desafio Meta Proteica — prato equilibrado com frango, quinoa, feijão preto, abacate, tomate-cereja e folhas"
              caption="Prato equilibrado da vida real: frango, quinoa, feijão preto, abacate e folhas"
              aspectClass="aspect-[16/9]"
            />

            {/* Exemplos reais de fontes proteicas do guia visual do app */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <MealPhotoCard
                src={foods.yogurt}
                alt="Iogurte natural desnatado (16 g de proteína em 1 pote de 170 g)"
                caption="Iogurte natural (16 g de proteína)"
                aspectClass="aspect-[4/3]"
              />
              <MealPhotoCard
                src={foods.salmon}
                alt="Salmão grelhado com legumes do guia de substituições"
                caption="Salmão grelhado em porção prática"
                aspectClass="aspect-[4/3]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
