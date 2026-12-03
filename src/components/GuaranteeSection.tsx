import { Reveal } from './Reveal';

function GuaranteeSeal() {
  return (
    <div
      className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[#32123F] text-[#F5EFE4] flex flex-col items-center justify-center text-center p-4 shadow-lg border-2 border-[#DF82A0]"
      aria-label="Selo de Garantia de 7 dias"
    >
      <div
        aria-hidden="true"
        className="absolute inset-2 rounded-full border border-[#DF82A0]/45"
      />
      <span className="text-[10px] uppercase tracking-[0.16em] text-[#DF82A0] font-bold">
        Garantia
      </span>
      <span className="font-display text-4xl sm:text-5xl font-extrabold leading-none mt-1 tabular-nums text-[#FFFFFF]">
        7
      </span>
      <span className="text-xs uppercase tracking-[0.14em] font-bold mt-1 text-[#F5EFE4]">
        Dias
      </span>
      <span className="text-[9px] text-[#DF82A0] mt-1 tracking-wide">
        Decisão tranquila
      </span>
    </div>
  );
}

export function GuaranteeSection() {
  return (
    <section className="py-16 sm:py-20 bg-[#FFFFFF]">
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl bg-[#F5EFE4] border border-[#DF82A0]/45 p-7 sm:p-11 flex flex-col md:flex-row items-center gap-8 sm:gap-10">
            <div className="shrink-0">
              <GuaranteeSeal />
            </div>

            <div className="text-center md:text-left space-y-3.5">
              <h2 className="font-display text-[1.65rem] sm:text-[2.1rem] font-extrabold text-[#32123F] leading-tight">
                Você tem 7 dias para conhecer o desafio.
              </h2>

              <p className="text-base text-[#32123F]/80 leading-relaxed">
                Quero que você tome essa decisão com tranquilidade.
              </p>

              <p className="text-base text-[#32123F]/80 leading-relaxed">
                Por isso, você tem 7 dias de garantia a partir da compra. Se dentro desse período perceber que o desafio não é para você, poderá solicitar o reembolso do valor investido.
              </p>

              <p className="text-base font-bold text-[#32123F] leading-relaxed">
                Comece com tranquilidade e conheça uma nova forma de organizar sua alimentação.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
