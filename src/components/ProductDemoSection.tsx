import { useState } from 'react';
import {
  Briefcase,
  Calculator,
  CookingPot,
  PlayCircle,
  ShoppingCart,
  Smartphone,
  Table2,
  Target,
  Utensils,
} from 'lucide-react';
import { PRODUCT_CONFIG } from '../config/productConfig';
import { CheckoutButton } from './CheckoutButton';
import { FeaturePhoneMockup, type FeatureMockupType } from './PhoneMockups';
import { Reveal } from './Reveal';

interface FeatureSpec {
  id: FeatureMockupType;
  title: string;
  description: string;
  screenshotUrl: string;
  icon: typeof Calculator;
}

const FEATURES: FeatureSpec[] = [
  {
    id: 'calculator',
    title: 'Calculadora de Meta Proteica',
    description:
      'Compreenda referências diárias e de proteína por refeição de maneira prática.',
    screenshotUrl: PRODUCT_CONFIG.screenshots.calculatorUrl,
    icon: Calculator,
  },
  {
    id: 'lessons',
    title: 'Aulas com a Nutri',
    description: 'Aprenda estratégias para fazer escolhas alimentares mais eficientes.',
    screenshotUrl: PRODUCT_CONFIG.screenshots.lessonsUrl,
    icon: PlayCircle,
  },
  {
    id: 'missions',
    title: 'Missões Diárias',
    description: 'Transforme conhecimento em pequenas ações durante os sete dias.',
    screenshotUrl: PRODUCT_CONFIG.screenshots.missionsUrl,
    icon: Target,
  },
  {
    id: 'table',
    title: 'Tabela de Proteínas',
    description:
      'Consulte alimentos e suas quantidades de proteína na hora de fazer suas escolhas.',
    screenshotUrl: PRODUCT_CONFIG.screenshots.proteinTableUrl,
    icon: Table2,
  },
];

const CONTEXTS = [
  { icon: CookingPot, label: 'Na cozinha.' },
  { icon: ShoppingCart, label: 'No supermercado.' },
  { icon: Utensils, label: 'No restaurante.' },
  { icon: Briefcase, label: 'No trabalho ou durante viagens.' },
];

export function ProductDemoSection() {
  const [activeTab, setActiveTab] = useState<FeatureMockupType>('calculator');
  const currentFeature =
    FEATURES.find((f) => f.id === activeTab) ?? FEATURES[0];

  return (
    <section id="ferramentas" className="py-16 sm:py-24 bg-[#FFFFFF]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-[1.75rem] sm:text-[2.35rem] lg:text-[2.75rem] font-extrabold text-[#32123F] leading-tight">
            Tudo o que você precisa, na palma da sua mão.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#32123F]/75">
            Sua ferramenta de consulta para a vida real, sempre que precisar.
          </p>
        </Reveal>

        {/* Interactive Feature Tabs on Mobile/Tablet */}
        <div className="mt-10 lg:hidden">
          <div
            role="tablist"
            aria-label="Funcionalidades do Desafio Meta Proteica"
            className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-[#F5EFE4] border border-[#32123F]/10"
          >
            {FEATURES.map((feat) => {
              const isSelected = feat.id === activeTab;
              return (
                <button
                  key={feat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(feat.id)}
                  className={`px-3 py-2.5 rounded-xl text-xs font-bold text-center transition-colors ${
                    isSelected
                      ? 'bg-[#32123F] text-[#F5EFE4] shadow-sm'
                      : 'text-[#32123F] hover:bg-[#FFFFFF]/80'
                  }`}
                >
                  {feat.title}
                </button>
              );
            })}
          </div>

          <div className="mt-6 rounded-3xl bg-[#F5EFE4] border border-[#32123F]/10 p-6 text-center">
            <FeaturePhoneMockup
              type={currentFeature.id}
              screenshotUrl={currentFeature.screenshotUrl}
              alt={`Prévia da funcionalidade ${currentFeature.title}`}
            />
            <h3 className="mt-6 font-display text-xl font-bold text-[#32123F]">
              {currentFeature.title}
            </h3>
            <p className="mt-2 text-sm text-[#32123F]/80 leading-relaxed max-w-sm mx-auto">
              {currentFeature.description}
            </p>
          </div>
        </div>

        {/* 4-Column Showcase on Desktop */}
        <div className="hidden lg:grid lg:grid-cols-4 gap-6 mt-14">
          {FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <Reveal key={feat.id} delay={idx * 0.06}>
                <article className="h-full rounded-3xl bg-[#F5EFE4] border border-[#32123F]/10 p-5 flex flex-col items-center text-center">
                  <FeaturePhoneMockup
                    type={feat.id}
                    screenshotUrl={feat.screenshotUrl}
                    alt={`Prévia da funcionalidade ${feat.title}`}
                  />
                  <div className="mt-6 flex items-center justify-center gap-2 text-[#32123F]">
                    <Icon className="w-4 h-4 text-[#6E7733] shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-lg font-bold leading-snug">
                      {feat.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm text-[#32123F]/80 leading-relaxed">
                    {feat.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Contextual Usage Strip */}
        <Reveal delay={0.12} className="mt-14 sm:mt-16 rounded-3xl bg-[#F5EFE4] border border-[#32123F]/12 p-7 sm:p-10">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#32123F]">
              Leve sua nutrição para onde você for.
            </h3>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CONTEXTS.map((ctx) => {
              const Icon = ctx.icon;
              return (
                <div
                  key={ctx.label}
                  className="rounded-2xl bg-[#FFFFFF] border border-[#32123F]/10 p-5 flex items-center gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F5EFE4] flex items-center justify-center text-[#32123F] shrink-0">
                    <Icon className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                  </div>
                  <span className="text-sm sm:text-base font-semibold text-[#32123F]">
                    {ctx.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-8 pt-7 border-t border-[#32123F]/10 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-3.5 max-w-2xl text-center lg:text-left">
              <div className="hidden sm:flex w-10 h-10 rounded-xl bg-[#32123F] text-[#DF82A0] items-center justify-center shrink-0 mt-0.5">
                <Smartphone className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm sm:text-base font-bold text-[#32123F]">
                  Sem precisar navegar por uma área de membros convencional.
                </p>
                <p className="mt-1 text-sm text-[#32123F]/75 leading-relaxed">
                  Acesse pelo celular e adicione o desafio à sua tela inicial para consultar sempre que precisar.
                </p>
              </div>
            </div>

            <div className="w-full lg:w-auto shrink-0">
              <CheckoutButton
                label="QUERO TER ESSA FERRAMENTA NO MEU CELULAR"
                variant="primary"
                size="lg"
                fullWidth
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
