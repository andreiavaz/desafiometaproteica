import { useState } from 'react';
import {
  BookOpen,
  Calculator,
  CheckCircle2,
  Play,
  Table2,
  Target,
} from 'lucide-react';
import { PRODUCT_CONFIG } from '../config/productConfig';

const JOURNEY_PREVIEW = [
  { day: 'Dia 01', title: 'Da meta para o prato', done: true },
  { day: 'Dia 02', title: 'Café da manhã sem viver de ovo', done: true },
  { day: 'Dia 03', title: 'Seu Plano B Proteico', done: false },
  { day: 'Dia 04', title: 'Proteína na vida real', done: false },
  { day: 'Dia 05', title: 'Monte seu dia possível', done: false },
  { day: 'Dia 06', title: 'Quando nada sai como planejado', done: false },
  { day: 'Dia 07', title: 'Teste da autonomia', done: false },
];

export function HeroPhoneMockup() {
  const [selectedDay, setSelectedDay] = useState(0);
  const realImage = PRODUCT_CONFIG.screenshots.heroMockupUrl;
  const welcomeBanner = PRODUCT_CONFIG.appAssets.welcomeBannerUrl;

  if (realImage) {
    return (
      <div className="flex flex-col items-center">
        <div className="relative w-[278px] sm:w-[300px] rounded-[2.5rem] bg-[#32123F] p-3 shadow-2xl shadow-[#32123F]/25 border border-[#DF82A0]/40">
          <div className="rounded-[2rem] overflow-hidden bg-[#F5EFE4]">
            <img
              src={realImage}
              alt="Interface do Desafio Meta Proteica em 7 Dias no celular"
              referrerPolicy="no-referrer"
              className="w-full h-auto block object-cover"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center">
      <div
        className="relative w-[282px] sm:w-[304px] rounded-[2.6rem] bg-[#32123F] p-3 shadow-2xl shadow-[#32123F]/25 border border-[#DF82A0]/40"
        aria-label="Visualização ilustrativa da ferramenta digital no celular"
      >
        {/* Notch discreto */}
        <div className="w-24 h-4 bg-[#220B2B] rounded-full mx-auto mb-2 flex items-center justify-center">
          <div className="w-8 h-1 rounded-full bg-[#F5EFE4]/20" />
        </div>

        <div className="rounded-[2rem] bg-[#F5EFE4] text-[#32123F] overflow-hidden border border-[#32123F]/10">
          {/* App Header */}
          <div className="bg-[#32123F] px-4 pt-3.5 pb-4 text-[#F5EFE4]">
            <p className="text-[10px] uppercase tracking-[0.12em] text-[#DF82A0] font-semibold">
              por Nutri Andreia Vaz
            </p>
            <p className="font-display text-base font-extrabold leading-tight mt-0.5 text-[#FFFFFF]">
              Desafio Meta Proteica — 7 Dias
            </p>
            <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#F5EFE4]/85">
              <span>Sua jornada de 7 dias</span>
              <span className="tabular-nums font-bold text-[#929C49]">
                02 / 07
              </span>
            </div>
            <div className="mt-1.5 h-1.5 w-full rounded-full bg-[#FFFFFF]/15 overflow-hidden">
              <div className="h-full w-2/7 rounded-full bg-[#929C49]" />
            </div>
          </div>

          {/* Real Welcome Banner Preview from App */}
          <div className="bg-[#FFFFFF] border-b border-[#32123F]/10">
            <img
              src={welcomeBanner}
              alt="Capa de Boas-vindas do Desafio Meta Proteica com Nutri Andreia Vaz"
              referrerPolicy="no-referrer"
              className="w-full h-24 object-cover object-top"
            />
          </div>

          {/* Tool Shortcuts inside Mockup */}
          <div className="px-3 py-2.5 grid grid-cols-4 gap-1.5 bg-[#FFFFFF] border-b border-[#32123F]/10">
            <div className="flex flex-col items-center text-center py-0.5">
              <div className="w-7 h-7 rounded-xl bg-[#F5EFE4] flex items-center justify-center text-[#32123F]">
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              <span className="text-[9px] font-semibold text-[#32123F] mt-1">Aulas</span>
            </div>
            <div className="flex flex-col items-center text-center py-0.5">
              <div className="w-7 h-7 rounded-xl bg-[#F5EFE4] flex items-center justify-center text-[#8A3252]">
                <Target className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              <span className="text-[9px] font-semibold text-[#32123F] mt-1">Missões</span>
            </div>
            <div className="flex flex-col items-center text-center py-0.5">
              <div className="w-7 h-7 rounded-xl bg-[#F5EFE4] flex items-center justify-center text-[#6E7733]">
                <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              <span className="text-[9px] font-semibold text-[#32123F] mt-1">Calculadora</span>
            </div>
            <div className="flex flex-col items-center text-center py-0.5">
              <div className="w-7 h-7 rounded-xl bg-[#F5EFE4] flex items-center justify-center text-[#32123F]">
                <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              <span className="text-[9px] font-semibold text-[#32123F] mt-1">Tabela</span>
            </div>
          </div>

          {/* 7-day List */}
          <div className="p-3 space-y-1.5">
            {JOURNEY_PREVIEW.map((item, idx) => {
              const isSelected = selectedDay === idx;
              return (
                <button
                  key={item.day}
                  type="button"
                  onClick={() => setSelectedDay(idx)}
                  className={`w-full text-left px-3 py-1.5 rounded-xl flex items-center justify-between gap-2 transition-colors ${
                    isSelected
                      ? 'bg-[#32123F] text-[#F5EFE4]'
                      : 'bg-[#FFFFFF] text-[#32123F] hover:bg-[#E9DECB]/60 border border-[#32123F]/10'
                  }`}
                >
                  <div className="min-w-0">
                    <span
                      className={`block text-[9px] uppercase tracking-[0.1em] font-bold ${
                        isSelected ? 'text-[#DF82A0]' : 'text-[#6E7733]'
                      }`}
                    >
                      {item.day}
                    </span>
                    <span className="block text-[10.5px] font-semibold truncate">
                      {item.title}
                    </span>
                  </div>
                  <CheckCircle2
                    className={`w-3.5 h-3.5 shrink-0 ${
                      item.done
                        ? isSelected
                          ? 'text-[#DF82A0]'
                          : 'text-[#929C49]'
                        : isSelected
                          ? 'text-[#F5EFE4]/40'
                          : 'text-[#32123F]/20'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <p className="mt-3 text-[11px] text-[#32123F]/70 text-center">
        Mockup ilustrativo da interface real no celular
      </p>
    </div>
  );
}

export type FeatureMockupType = 'calculator' | 'lessons' | 'missions' | 'table';

interface FeaturePhoneMockupProps {
  type: FeatureMockupType;
  screenshotUrl?: string;
  alt: string;
}

export function FeaturePhoneMockup({
  type,
  screenshotUrl,
  alt,
}: FeaturePhoneMockupProps) {
  const [mealSplit, setMealSplit] = useState<'3' | '4'>('3');
  const { appAssets } = PRODUCT_CONFIG;

  if (screenshotUrl) {
    return (
      <div className="mx-auto w-[224px] sm:w-[240px] rounded-[2rem] bg-[#32123F] p-2.5 shadow-lg shadow-[#32123F]/20 border border-[#DF82A0]/35">
        <div className="rounded-[1.5rem] overflow-hidden bg-[#F5EFE4]">
          <img
            src={screenshotUrl}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-auto block object-cover"
          />
        </div>
      </div>
    );
  }

  const mealDistribution =
    mealSplit === '3'
      ? [
          ['Café da manhã', '≈ 30 g'],
          ['Almoço', '≈ 35 g'],
          ['Jantar', '≈ 35 g'],
        ]
      : [
          ['Café da manhã', '≈ 25 g'],
          ['Almoço', '≈ 30 g'],
          ['Lanche prático', '≈ 20 g'],
          ['Jantar leve', '≈ 25 g'],
        ];

  return (
    <div
      className="mx-auto w-[236px] sm:w-[248px] rounded-[2.1rem] bg-[#32123F] p-2.5 shadow-lg shadow-[#32123F]/20 border border-[#DF82A0]/35"
      aria-label={alt}
    >
      <div className="w-16 h-3 bg-[#220B2B] rounded-full mx-auto mb-1.5" />
      <div className="rounded-[1.55rem] bg-[#F5EFE4] text-[#32123F] p-3.5 min-h-[328px] flex flex-col justify-between border border-[#32123F]/10">
        {type === 'calculator' && (
          <>
            <div>
              <div className="flex items-center justify-between border-b border-[#32123F]/10 pb-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#32123F]">
                  Estimativa diária
                </span>
                <Calculator className="w-3.5 h-3.5 text-[#929C49]" aria-hidden="true" />
              </div>

              <p className="text-[9.5px] text-[#32123F]/70 mt-1.5">
                Exemplo ilustrativo do app (1,6 g/kg · 100 g/dia)
              </p>

              {/* Cards fiéis aos do aplicativo real */}
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                <div className="rounded-xl bg-[#32123F] p-2 text-[#F5EFE4]">
                  <span className="block text-[8.5px] text-[#F5EFE4]/75">
                    Valor Calórico
                  </span>
                  <span className="font-display text-xs font-extrabold tabular-nums">
                    1.550 kcal
                  </span>
                </div>
                <div className="rounded-xl bg-[#FFFFFF] p-2 border border-[#929C49]/45">
                  <span className="block text-[8.5px] text-[#6E7733] font-bold">
                    Proteína/dia
                  </span>
                  <span className="font-display text-xs font-extrabold text-[#32123F] tabular-nums">
                    100 g
                  </span>
                </div>
              </div>

              {/* Divisão por refeição */}
              <div className="mt-2.5 flex items-center justify-between gap-1">
                <span className="text-[9.5px] font-bold text-[#32123F]">
                  Proteína por refeição:
                </span>
                <div className="flex items-center gap-1 bg-[#FFFFFF] rounded-lg p-0.5 border border-[#32123F]/10">
                  <button
                    type="button"
                    onClick={() => setMealSplit('3')}
                    className={`px-1.5 py-0.5 rounded text-[9px] font-bold transition-colors ${
                      mealSplit === '3'
                        ? 'bg-[#32123F] text-[#F5EFE4]'
                        : 'text-[#32123F]/70'
                    }`}
                  >
                    3 ref.
                  </button>
                  <button
                    type="button"
                    onClick={() => setMealSplit('4')}
                    className={`px-1.5 py-0.5 rounded text-[9px] font-bold transition-colors ${
                      mealSplit === '4'
                        ? 'bg-[#32123F] text-[#F5EFE4]'
                        : 'text-[#32123F]/70'
                    }`}
                  >
                    4 ref.
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-1.5 mt-2">
              {mealDistribution.map(([meal, grams]) => (
                <div
                  key={meal}
                  className="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-[#FFFFFF] border border-[#DF82A0]/35 text-[10.5px]"
                >
                  <span className="text-[#32123F] font-medium">{meal}</span>
                  <span className="font-bold text-[#8A3252] tabular-nums">
                    {grams}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}

        {type === 'lessons' && (
          <>
            <div>
              <div className="flex items-center justify-between border-b border-[#32123F]/10 pb-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#32123F]">
                  Aulas com a Nutri
                </span>
                <BookOpen className="w-3.5 h-3.5 text-[#8A3252]" aria-hidden="true" />
              </div>

              <div className="mt-2.5 rounded-xl overflow-hidden border border-[#32123F]/15 bg-[#32123F] relative">
                <img
                  src={appAssets.day1BannerUrl}
                  alt="Capa da aula Dia 1: Da Meta para o Prato"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-24 object-cover opacity-90"
                />
                <div className="p-2.5 text-[#F5EFE4] flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-[#DF82A0] text-[#32123F] flex items-center justify-center shrink-0">
                    <Play className="w-3.5 h-3.5 ml-0.5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 text-left">
                    <p className="font-display text-[11px] font-bold leading-tight truncate">
                      Dia 1: Da meta para o prato
                    </p>
                    <p className="text-[9.5px] text-[#F5EFE4]/75 truncate">
                      Nutri Andreia Vaz
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-1.5 mt-3">
              {[
                'Boas-vindas · Escolhas possíveis',
                'Dia 2 · Café da manhã sem viver de ovo',
                'Dia 3 · Seu Plano B Proteico',
              ].map((lesson) => (
                <div
                  key={lesson}
                  className="px-2.5 py-2 rounded-xl bg-[#FFFFFF] border border-[#32123F]/10 text-[10px] font-semibold text-[#32123F] truncate text-left"
                >
                  {lesson}
                </div>
              ))}
            </div>
          </>
        )}

        {type === 'missions' && (
          <>
            <div>
              <div className="flex items-center justify-between border-b border-[#32123F]/10 pb-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#32123F]">
                  Missões Diárias
                </span>
                <Target className="w-3.5 h-3.5 text-[#929C49]" aria-hidden="true" />
              </div>

              <div className="mt-2 rounded-xl overflow-hidden border border-[#32123F]/10">
                <img
                  src={appAssets.day5BannerUrl}
                  alt="Dia 5: Monte seu dia possível e proteico"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-20 object-cover"
                />
              </div>

              <p className="font-display text-xs font-bold text-[#32123F] mt-2 text-left">
                Checklist da sua jornada
              </p>
            </div>

            <div className="space-y-1.5 mt-2">
              {[
                {
                  label: 'Observei meu dia sem tentar deixá-lo perfeito.',
                  done: true,
                },
                {
                  label: 'Terei proteína no café da manhã?',
                  done: true,
                },
                {
                  label: 'Tenho um Plano B se precisar?',
                  done: false,
                },
              ].map((task) => (
                <div
                  key={task.label}
                  className="flex items-start gap-2 p-2 rounded-xl bg-[#FFFFFF] border border-[#32123F]/10 text-left"
                >
                  <CheckCircle2
                    className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                      task.done ? 'text-[#929C49]' : 'text-[#32123F]/25'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-[10px] leading-snug text-[#32123F]">
                    {task.label}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}

        {type === 'table' && (
          <>
            <div>
              <div className="flex items-center justify-between border-b border-[#32123F]/10 pb-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#32123F]">
                  Biblioteca Visual
                </span>
                <Table2 className="w-3.5 h-3.5 text-[#8A3252]" aria-hidden="true" />
              </div>
              <p className="text-[9.5px] text-[#32123F]/75 mt-1.5 text-left">
                Porções e gramas de proteína do guia
              </p>
            </div>

            <div className="space-y-1.5 mt-2">
              {[
                {
                  name: 'Frango desfiado (100g)',
                  prot: '25 g',
                  img: appAssets.foods.chickenShredded,
                },
                {
                  name: 'Iogurte desnatado (170g)',
                  prot: '16 g',
                  img: appAssets.foods.yogurt,
                },
                {
                  name: 'Ovo cozido (2 un)',
                  prot: '15 g',
                  img: appAssets.foods.boiledEgg,
                },
                {
                  name: 'Queijo cottage (100g)',
                  prot: '11 g',
                  img: appAssets.foods.cottage,
                },
              ].map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-xl bg-[#FFFFFF] border border-[#32123F]/10 text-[10px]"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <img
                      src={item.img}
                      alt={item.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-6 h-6 rounded-lg object-cover shrink-0 bg-[#F5EFE4]"
                    />
                    <span className="text-[#32123F] font-medium truncate">
                      {item.name}
                    </span>
                  </div>
                  <span className="font-bold text-[#6E7733] tabular-nums shrink-0">
                    {item.prot}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
