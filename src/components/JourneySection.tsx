import { Reveal } from './Reveal';

const DAYS = [
  {
    day: '01',
    label: 'Dia 01 — Da meta para o prato',
    description:
      'Entenda como distribuir melhor sua proteína e descubra onde estão as principais dificuldades da sua alimentação.',
  },
  {
    day: '02',
    label: 'Dia 02 — Café da manhã proteico sem viver de ovo',
    description:
      'Descubra novas combinações para incluir proteína na primeira refeição do dia.',
  },
  {
    day: '03',
    label: 'Dia 03 — Seu Plano B Proteico',
    description:
      'Encontre alternativas práticas para os dias de correria, pouco apetite e imprevistos.',
  },
  {
    day: '04',
    label: 'Dia 04 — Proteína na vida real',
    description:
      'Aprenda a fazer escolhas mais eficientes em restaurantes, delivery, viagens e finais de semana.',
  },
  {
    day: '05',
    label: 'Dia 05 — Monte seu dia possível',
    description:
      'Aprenda a combinar suas refeições e distribuir as fontes proteicas de maneira estratégica.',
  },
  {
    day: '06',
    label: 'Dia 06 — Quando nada sai como planejado',
    description:
      'Construa alternativas para os imprevistos sem depender de uma rotina perfeita.',
  },
  {
    day: '07',
    label: 'Dia 07 — Teste da autonomia',
    description:
      'Coloque em prática o aprendizado e construa seu próprio planejamento para continuar depois do desafio.',
  },
];

export function JourneySection() {
  return (
    <section id="jornada" className="py-16 sm:py-24 bg-[#FFFFFF]">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-[1.75rem] sm:text-[2.3rem] lg:text-[2.6rem] font-extrabold text-[#32123F] leading-tight">
            Sua jornada de 7 dias rumo à autonomia proteica.
          </h2>
        </Reveal>

        <div className="mt-12 sm:mt-16 relative">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-[27px] top-6 bottom-6 w-px bg-[#32123F]/15"
          />

          <ol className="space-y-4 sm:space-y-5">
            {DAYS.map((item, idx) => (
              <Reveal key={item.day} delay={idx * 0.04}>
                <li className="relative sm:pl-16">
                  <div
                    aria-hidden="true"
                    className="hidden sm:flex absolute left-0 top-6 w-14 h-14 rounded-2xl bg-[#F5EFE4] border border-[#929C49]/60 items-center justify-center font-display text-lg font-extrabold text-[#32123F] tabular-nums"
                  >
                    {item.day}
                  </div>

                  <div className="rounded-3xl bg-[#F5EFE4] border border-[#32123F]/10 p-5 sm:p-6">
                    <div className="flex items-center gap-3 sm:block">
                      <span className="sm:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#FFFFFF] border border-[#929C49]/50 font-display text-sm font-extrabold text-[#32123F] tabular-nums shrink-0">
                        {item.day}
                      </span>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#32123F] leading-snug">
                        {item.label}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm sm:text-base text-[#32123F]/80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delay={0.15} className="mt-12 text-center">
          <p className="font-display text-xl sm:text-2xl font-bold text-[#32123F] max-w-2xl mx-auto">
            São 7 dias de aprendizado e acesso vitalício para consultar sempre que precisar.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
