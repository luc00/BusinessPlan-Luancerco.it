import { useState } from 'react';
import { RoadmapPlan } from '../types/market';

interface MarketingPlanModuleProps {
  plan: RoadmapPlan;
}

export function MarketingPlanModule({ plan }: MarketingPlanModuleProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const flow = plan.marketingPlanning;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-base font-semibold text-[#141A17]">
          Pianificazione di Marketing in 5 Fasi Sequenziali
        </h2>
        <p className="text-xs text-[#4A5D52] mt-0.5">
          Dal traguardo numerico fino all&apos;allocazione del budget: segui l&apos;ordine esatto per evitare campagne in perdita.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-5">
          <div className="pt-3 border-t border-[#E7EFEA]">
            <p className="text-xs font-mono tabular-nums text-[#1E5631] font-semibold mb-1">
              01 · Definizione degli obiettivi
            </p>
            <p className="text-sm text-[#141A17] leading-relaxed">
              {flow.definizioneObiettivi}
            </p>
          </div>

          <div className="pt-4 border-t border-[#E7EFEA]">
            <p className="text-xs font-mono tabular-nums text-[#1E5631] font-semibold mb-1">
              02 · Ricerche di mercato
            </p>
            <p className="text-sm text-[#141A17] leading-relaxed">
              {flow.ricercheMercato}
            </p>
          </div>

          <div className="pt-4 border-t border-[#E7EFEA]">
            <p className="text-xs font-mono tabular-nums text-[#1E5631] font-semibold mb-3">
              03 · Valutazione dei punti di forza e dei punti di debolezza
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#F4F8F5] border border-[#D5E2DA] rounded-xl p-4">
                <h3 className="text-xs font-semibold text-[#1E5631] mb-2">
                  Punti di forza da amplificare
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#141A17] list-disc pl-4">
                  {flow.puntiDiForza.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#FAFDFB] border border-[#D5E2DA] rounded-xl p-4">
                <h3 className="text-xs font-semibold text-[#8A4B08] mb-2">
                  Punti di debolezza da compensare
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#141A17] list-disc pl-4">
                  {flow.puntiDiDebolezza.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E7EFEA]">
            <p className="text-xs font-mono tabular-nums text-[#1E5631] font-semibold mb-1">
              04 · Strategie di marketing
            </p>
            <p className="text-sm text-[#141A17] leading-relaxed">
              {flow.strategieMarketing}
            </p>
          </div>

          <div className="pt-4 border-t border-[#E7EFEA]">
            <p className="text-xs font-mono tabular-nums text-[#1E5631] font-semibold mb-1">
              05 · Definizione dei budget
            </p>
            <p className="text-sm text-[#141A17] leading-relaxed">
              {flow.definizioneBudget}
            </p>
          </div>
        </div>

        <aside className="lg:col-span-4 bg-[#FAFDFB] border border-[#D5E2DA] rounded-xl p-4">
          <p className="text-xs font-semibold text-[#141A17] mb-1">
            Flusso operativo di Pianificazione Marketing
          </p>
          <p className="text-[11px] text-[#4A5D52] mb-3">
            Schema sequenziale delle 5 fasi applicate al tuo progetto.
          </p>
          {!imgFailed ? (
            <img
              src="/assets/aistudio/PIanificazione-di-marketing1_c4b9aee8.bmp"
              alt="Diagramma di flusso Pianificazione di Marketing: Definizione degli obiettivi, Ricerche di mercato, Valutazione dei punti di forza e dei punti di debolezza, Strategie di marketing, Definizione dei budget"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full max-w-[260px] mx-auto h-auto rounded-lg border border-[#E7EFEA] bg-white object-contain"
            />
          ) : (
            <div className="p-4 rounded-lg border border-[#E7EFEA] bg-white text-xs text-[#4A5D52]">
              1. Definizione Obiettivi → 2. Ricerche di Mercato → 3. Forza &amp; Debolezza → 4. Strategie di Marketing → 5. Budget
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
