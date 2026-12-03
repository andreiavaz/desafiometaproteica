import { useState } from 'react';
import { PRODUCT_CONFIG } from '../config/productConfig';
import { Reveal } from './Reveal';

export function AboutNutritionistSection() {
  const { photoUrl, photoAlt, crn, authorityHighlights } =
    PRODUCT_CONFIG.nutritionist;
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = Boolean(photoUrl) && !imgFailed;

  return (
    <section className="py-16 sm:py-24 bg-[#F5EFE4] border-t border-[#32123F]/10">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[360px] rounded-[2rem] overflow-hidden border border-[#DF82A0]/50 bg-[#FFFFFF] p-3 shadow-sm">
              {showPhoto ? (
                <div className="aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-[#E9DECB]">
                  <img
                    src={photoUrl}
                    alt={photoAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              ) : (
                <div className="aspect-[4/5] rounded-[1.5rem] bg-[#32123F] text-[#F5EFE4] p-8 flex flex-col items-center justify-center text-center">
                  <div className="w-24 h-24 rounded-full border border-[#DF82A0]/60 flex items-center justify-center">
                    <span className="font-display text-3xl font-extrabold text-[#DF82A0]">
                      AV
                    </span>
                  </div>
                  <p className="mt-5 font-display text-2xl font-bold text-[#FFFFFF]">
                    Andreia Vaz
                  </p>
                </div>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 space-y-5">
            <div>
              <h2 className="font-display text-[1.9rem] sm:text-[2.4rem] lg:text-[2.75rem] font-extrabold text-[#32123F] leading-tight">
                Prazer, eu sou Andreia Vaz!
              </h2>
              <p className="mt-2 text-base sm:text-lg font-bold text-[#8A3252]">
                Nutricionista especialista em emagrecimento feminino.
              </p>
              {crn && (
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-[#32123F]/70">
                  {crn}
                </p>
              )}
            </div>

            <div className="space-y-4 text-base text-[#32123F]/85 leading-relaxed">
              <p>
                Ajudo mulheres a emagrecerem e desenvolverem habilidades alimentares para manter seus resultados.
              </p>
              <p>
                Acredito que emagrecer não deveria significar viver presa a um cardápio, depender de regras alimentares ou ter medo de fazer escolhas sozinha.
              </p>
              <p>
                Ao trabalhar com mulheres em processo de emagrecimento, especialmente aquelas que utilizam canetas emagrecedoras, percebo uma dificuldade muito comum: saber que precisam consumir proteína, mas não conseguir colocar isso em prática.
              </p>
              <p>
                Foi por isso que desenvolvi o Desafio Meta Proteica. Quero ajudar você a sair da teoria e começar a fazer escolhas mais eficientes, respeitando sua realidade.
              </p>
            </div>

            {authorityHighlights.length > 0 && (
              <ul className="pt-1 space-y-1.5 text-sm text-[#32123F]/75">
                {authorityHighlights.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            )}

            <blockquote className="pt-4 pb-2 border-y border-[#DF82A0]/45">
              <p className="font-display text-xl sm:text-2xl font-bold text-[#32123F] leading-snug">
                “A caneta pode ajudar você a comer menos. Eu ensino você a escolher melhor.”
              </p>
            </blockquote>

            <div className="pt-1 text-sm sm:text-base text-[#32123F]">
              <p>Com carinho,</p>
              <p className="font-display text-lg font-extrabold text-[#32123F] mt-0.5">
                Nutricionista Andreia Vaz
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
