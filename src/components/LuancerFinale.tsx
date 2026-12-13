import { ArrowLeft, ArrowUpRight, RotateCcw } from 'lucide-react';

interface LuancerFinaleProps {
  businessTitle?: string;
  onBackToPlan?: () => void;
  onRestart: () => void;
}

export function LuancerFinale({
  businessTitle,
  onBackToPlan,
  onRestart,
}: LuancerFinaleProps) {
  return (
    <section className="py-2 sm:py-4">
      <div className="bg-[#E2EFE7] border border-[#C3D6CA] rounded-2xl px-6 py-8 sm:px-14 sm:py-11 text-center">
        {businessTitle && (
          <p className="text-xs font-medium text-[#4A5D52] mb-4">
            Percorso completato · {businessTitle}
          </p>
        )}

        <h1
          className="text-[#141A17] font-semibold tracking-tight leading-[1.12] max-w-3xl mx-auto mb-7"
          style={{
            fontSize: 'clamp(1.75rem, 4vw, 3.1rem)',
            fontFamily: 'var(--font-display)',
            textWrap: 'balance',
          }}
        >
          Bene, ma un business non si può iniziare senza un sito, visita Luancerco.it
        </h1>

        <div className="flex flex-col items-center gap-5">
          <a
            href="https://luancerco.it"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex flex-col items-center gap-3.5 bg-white hover:bg-[#FAFDFB] border-2 border-[#141A17] rounded-2xl px-8 py-5 sm:px-11 sm:py-6 shadow-sm hover:shadow-md transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141A17]"
          >
            <img
              src="/assets/aistudio/logo_LUANCER_d035bfad.PNG"
              alt="Logo Luancer and Co. — Visita Luancerco.it"
              referrerPolicy="no-referrer"
              className="w-44 sm:w-52 h-auto object-contain rounded-lg"
            />
            <span className="inline-flex items-center gap-2 px-6 py-2.5 text-sm sm:text-base font-semibold text-white bg-[#141A17] group-hover:bg-[#24302A] rounded-xl transition-colors whitespace-nowrap">
              <span>Visita Luancerco.it</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </a>

          <p className="text-xs sm:text-sm text-[#4A5D52] max-w-lg leading-relaxed">
            Trasforma la tua analisi di mercato in una presenza online credibile, veloce e progettata per convertire i primi clienti.
          </p>
        </div>

        <div className="mt-7 pt-5 border-t border-[#C3D6CA] flex flex-wrap items-center justify-center gap-4">
          {onBackToPlan && (
            <button
              type="button"
              onClick={onBackToPlan}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#141A17] hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Rivedi il tuo piano</span>
            </button>
          )}
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#4A5D52] hover:text-[#141A17] cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Torna alla scelta iniziale</span>
          </button>
        </div>
      </div>
    </section>
  );
}
