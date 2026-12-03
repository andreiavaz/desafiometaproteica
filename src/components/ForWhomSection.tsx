import { CheckCircle2 } from 'lucide-react';
import { Reveal } from './Reveal';

const AUDIENCE_ITEMS = [
  'Está utilizando canetas emagrecedoras e tem dificuldade de consumir proteína.',
  'Está emagrecendo e quer cuidar melhor da sua alimentação.',
  'Tem pouco apetite e precisa de opções práticas.',
  'Quer entender como distribuir sua meta proteica.',
  'Está cansada de comer sempre os mesmos alimentos.',
  'Não sabe como escolher produtos proteicos no supermercado.',
  'Deseja desenvolver autonomia alimentar.',
];

export function ForWhomSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#F5EFE4]">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-[1.75rem] sm:text-[2.25rem] lg:text-[2.5rem] font-extrabold text-[#32123F] leading-tight">
            Este desafio foi feito para você que...
          </h2>
        </Reveal>

        <Reveal delay={0.08} className="mt-10 sm:mt-12 rounded-3xl bg-[#FFFFFF] border border-[#32123F]/10 p-6 sm:p-10">
          <ul className="space-y-4">
            {AUDIENCE_ITEMS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3.5 pb-4 last:pb-0 border-b last:border-b-0 border-[#32123F]/10"
              >
                <CheckCircle2
                  className="w-5 h-5 text-[#929C49] shrink-0 mt-0.5 stroke-[2]"
                  aria-hidden="true"
                />
                <span className="text-base sm:text-lg text-[#32123F] leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 pt-6 border-t border-[#DF82A0]/40">
            <p className="text-sm sm:text-base text-[#32123F]/75 leading-relaxed text-center max-w-2xl mx-auto">
              Você não precisa utilizar canetas emagrecedoras para participar. Se sua dificuldade é organizar o consumo de proteína durante o emagrecimento, este desafio também é para você.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
