import { useState } from 'react';
import { X } from 'lucide-react';
import { PRODUCT_CONFIG } from '../config/productConfig';

type LegalModalType = 'privacy' | 'terms' | null;

export function FooterSection() {
  const [modal, setModal] = useState<LegalModalType>(null);
  const { crn } = PRODUCT_CONFIG.nutritionist;
  const { contactLabel, contactHref, privacyPolicyUrl, termsOfUseUrl } =
    PRODUCT_CONFIG.support;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#220B2B] text-[#F5EFE4]/80 border-t border-[#DF82A0]/20 pt-12 pb-24 md:pb-12">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-8 border-b border-[#F5EFE4]/12">
          <div>
            <p className="font-display text-lg font-extrabold text-[#FFFFFF]">
              Nutricionista Andreia Vaz
            </p>
            <p className="text-sm text-[#DF82A0] mt-0.5 font-medium">
              Desafio Meta Proteica em 7 Dias
            </p>
            {crn && <p className="text-xs text-[#F5EFE4]/70 mt-1">{crn}</p>}
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm">
            {contactLabel && contactHref && (
              <a
                href={contactHref}
                className="hover:text-[#FFFFFF] underline-offset-4 hover:underline transition-colors"
              >
                {contactLabel}
              </a>
            )}

            {privacyPolicyUrl ? (
              <a
                href={privacyPolicyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FFFFFF] underline-offset-4 hover:underline transition-colors"
              >
                Política de privacidade
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setModal('privacy')}
                className="hover:text-[#FFFFFF] underline-offset-4 hover:underline transition-colors"
              >
                Política de privacidade
              </button>
            )}

            {termsOfUseUrl ? (
              <a
                href={termsOfUseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FFFFFF] underline-offset-4 hover:underline transition-colors"
              >
                Termos de uso
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setModal('terms')}
                className="hover:text-[#FFFFFF] underline-offset-4 hover:underline transition-colors"
              >
                Termos de uso
              </button>
            )}
          </div>
        </div>

        <div className="pt-8 space-y-4 text-xs text-[#F5EFE4]/70 leading-relaxed">
          <p>
            Este produto possui caráter educativo e não substitui acompanhamento médico ou nutricional individualizado. As necessidades nutricionais variam de pessoa para pessoa. Os exemplos apresentados não constituem prescrição alimentar individual ou garantia de resultados. O uso de medicamentos para emagrecimento deve ser acompanhado por profissional habilitado.
          </p>
          <p className="text-[#F5EFE4]/55">
            © {currentYear} Nutricionista Andreia Vaz · Desafio Meta Proteica em 7 Dias. Todos os direitos reservados.
          </p>
        </div>
      </div>

      {modal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="max-w-lg w-full rounded-2xl bg-[#F5EFE4] text-[#32123F] p-6 sm:p-8 shadow-2xl border border-[#DF82A0]/45">
            <div className="flex items-start justify-between gap-4">
              <h2
                id="legal-modal-title"
                className="font-display text-xl font-bold text-[#32123F]"
              >
                {modal === 'privacy'
                  ? 'Política de Privacidade'
                  : 'Termos de Uso'}
              </h2>
              <button
                type="button"
                onClick={() => setModal(null)}
                aria-label="Fechar janela"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-[#32123F] hover:bg-[#E9DECB] transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm text-[#32123F]/85 leading-relaxed">
              {modal === 'privacy' ? (
                <>
                  <p>
                    Esta página de apresentação do Desafio Meta Proteica em 7 Dias não coleta formulários de saúde, peso, histórico médico ou dados pessoais sensíveis.
                  </p>
                  <p>
                    Ao clicar nos botões de inscrição, você é direcionada com segurança para o ambiente oficial de pagamento da Eduzz, que processa sua compra conforme suas políticas de segurança e privacidade.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    O Desafio Meta Proteica em 7 Dias é um produto digital de caráter exclusivamente educativo, desenvolvido pela Nutricionista Andreia Vaz.
                  </p>
                  <p>
                    O acesso é pessoal e vitalício, com garantia incondicional de 7 dias após a confirmação do pagamento pela plataforma Eduzz. Este material não substitui consultas nutricionais ou médicas individualizadas.
                  </p>
                </>
              )}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setModal(null)}
                className="px-5 py-2.5 rounded-xl bg-[#32123F] text-[#F5EFE4] text-xs font-bold uppercase tracking-[0.05em] hover:bg-[#471B59] transition-colors"
              >
                Entendi
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
