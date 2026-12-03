import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Reveal } from './Reveal';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Preciso usar canetas emagrecedoras para participar?',
    answer:
      'Não. O desafio foi desenvolvido pensando especialmente nas dificuldades das mulheres que utilizam essas medicações, mas também pode ajudar quem deseja organizar melhor seu consumo de proteína.',
  },
  {
    question: 'Como vou receber o desafio?',
    answer:
      'Após a confirmação do pagamento, você receberá as instruções de acesso ao conteúdo digital, que poderá consultar diretamente pelo celular.',
  },
  {
    question: 'Preciso entrar em uma área de membros?',
    answer:
      'Não. O desafio foi desenvolvido em um formato digital simplificado, para que você tenha o conteúdo e as ferramentas na palma da mão.',
  },
  {
    question: 'Preciso comprar suplementos?',
    answer:
      'Não. Você aprenderá a reconhecer diferentes fontes de proteína. Suplementos são apresentados como alternativas, não como uma obrigação.',
  },
  {
    question: 'Por quanto tempo terei acesso?',
    answer:
      'O acesso é vitalício. Você poderá concluir os sete dias e continuar consultando os materiais sempre que precisar.',
  },
  {
    question: 'Preciso seguir uma dieta específica?',
    answer:
      'Não. A proposta é ensinar estratégias para fazer escolhas proteicas dentro da sua realidade.',
  },
  {
    question: 'O desafio substitui uma consulta nutricional?',
    answer:
      'Não. O conteúdo é educativo e não substitui acompanhamento nutricional individualizado ou acompanhamento médico.',
  },
  {
    question: 'Existe alguma mensalidade?',
    answer: 'Não. Você paga apenas R$ 27,00 uma única vez.',
  },
  {
    question: 'E se eu não gostar?',
    answer: 'Você tem 7 dias de garantia para solicitar o reembolso.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="duvidas" className="py-16 sm:py-24 bg-[#FFFFFF]">
      <div className="max-w-[860px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-[1.75rem] sm:text-[2.25rem] lg:text-[2.5rem] font-extrabold text-[#32123F]">
            Perguntas Frequentes
          </h2>
        </Reveal>

        <div className="mt-10 sm:mt-12 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-btn-${idx}`;

            return (
              <div
                key={item.question}
                className="rounded-2xl bg-[#F5EFE4] border border-[#32123F]/10 overflow-hidden transition-colors"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(idx)}
                    className="w-full px-5 sm:px-7 py-5 text-left flex items-center justify-between gap-4 text-[#32123F] font-bold text-base sm:text-lg hover:bg-[#E9DECB]/55 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#32123F]"
                  >
                    <span className="font-display leading-snug">{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#8A3252] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-7 pb-5 pt-1 text-sm sm:text-base text-[#32123F]/80 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
