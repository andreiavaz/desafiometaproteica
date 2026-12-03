import { Compass, CreditCard, MailCheck } from 'lucide-react';
import { PRODUCT_CONFIG, formatBRL } from '../config/productConfig';
import { Reveal } from './Reveal';

export function HowItWorksSection() {
  const salePrice = formatBRL(PRODUCT_CONFIG.salePriceCents);

  const steps = [
    {
      number: '01',
      title: 'Faça sua inscrição',
      description: `Adquira o desafio por apenas ${salePrice}.`,
      icon: CreditCard,
    },
    {
      number: '02',
      title: 'Receba seu acesso',
      description:
        'Após a confirmação do pagamento, receba as instruções para acessar o desafio pelo celular.',
      icon: MailCheck,
    },
    {
      number: '03',
      title: 'Comece sua transformação',
      description:
        'Assista às aulas, realize suas missões e consulte as ferramentas sempre que precisar.',
      icon: Compass,
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#F5EFE4] border-y border-[#32123F]/10">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-[1.75rem] sm:text-[2.25rem] lg:text-[2.5rem] font-extrabold text-[#32123F]">
            Começar é muito simples.
          </h2>
        </Reveal>

        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.number} delay={idx * 0.08}>
                <div className="h-full rounded-3xl bg-[#FFFFFF] border border-[#32123F]/10 p-7 flex flex-col">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl font-extrabold text-[#DF82A0] tabular-nums">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#F5EFE4] text-[#32123F] flex items-center justify-center">
                      <Icon className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-[#32123F]">
                    {step.number} — {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#32123F]/80 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2} className="mt-10 text-center">
          <p className="font-display text-lg sm:text-xl text-[#8A3252] font-bold">
            No seu ritmo. Na sua rotina. Sem complicação.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
