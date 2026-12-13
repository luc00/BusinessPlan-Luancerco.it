import { useState } from 'react';
import { BusinessPlanPillars, RoadmapPlan } from '../types/market';

interface BusinessPlanModuleProps {
  plan: RoadmapPlan;
}

const PILLAR_LABELS: Array<{
  key: keyof BusinessPlanPillars;
  index: string;
  label: string;
  subtitle: string;
}> = [
  { key: 'goals', index: '01', label: 'Goals · Obiettivi', subtitle: 'Traguardi a 90 giorni e 6 mesi' },
  { key: 'marketing', index: '02', label: 'Marketing', subtitle: 'Canali di acquisizione e funnel' },
  { key: 'competitor', index: '03', label: 'Competitor', subtitle: 'Analisi concorrenti e spazio vuoto' },
  { key: 'finance', index: '04', label: 'Finance · Finanza', subtitle: 'Budget iniziale e sostenibilità' },
  { key: 'strategy', index: '05', label: 'Strategy · Strategia', subtitle: 'Posizionamento e vantaggio difendibile' },
  { key: 'timeline', index: '06', label: 'Timeline', subtitle: 'Scansione operativa delle fasi' },
  { key: 'operations', index: '07', label: 'Operations', subtitle: 'Processo dalla vendita alla consegna' },
  { key: 'team', index: '08', label: 'Team & Ruoli', subtitle: 'Competenze interne ed esterne' },
];

export function BusinessPlanModule({ plan }: BusinessPlanModuleProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-[#E7EFEA]">
        <div>
          <h2 className="text-xs font-semibold text-[#4A5D52] mb-1.5">
            Su cosa specializzarti esattamente
          </h2>
          <p className="text-sm text-[#141A17] leading-relaxed">
            {plan.specializationFocus}
          </p>
        </div>

        <div>
          <h2 className="text-xs font-semibold text-[#4A5D52] mb-1.5">
            Vantaggio competitivo concreto
          </h2>
          <p className="text-sm text-[#141A17] leading-relaxed">
            {plan.competitiveAdvantage}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pb-6 border-b border-[#E7EFEA]">
        <div>
          <h3 className="text-xs font-semibold text-[#4A5D52] mb-1">
            Evidenza della domanda
          </h3>
          <p className="text-xs sm:text-sm text-[#141A17] leading-relaxed">
            {plan.marketDemandEvidence}
          </p>
        </div>
        <div>
          <h3 className="text-xs font-semibold text-[#4A5D52] mb-1">
            Cliente ideale
          </h3>
          <p className="text-xs sm:text-sm text-[#141A17] leading-relaxed">
            {plan.targetCustomer}
          </p>
        </div>
        <div>
          <h3 className="text-xs font-semibold text-[#4A5D52] mb-1">
            Modello di monetizzazione
          </h3>
          <p className="text-xs sm:text-sm text-[#141A17] leading-relaxed">
            {plan.monetizationModel}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8">
          <div className="mb-4">
            <h2 className="text-base font-semibold text-[#141A17]">
              Struttura completa del Business Plan (8 Pilastri)
            </h2>
            <p className="text-xs text-[#4A5D52] mt-0.5">
              Ogni pilastro traduce l&apos;analisi di mercato in decisioni operative concrete prima del lancio.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
            {PILLAR_LABELS.map((pillar) => (
              <div
                key={pillar.key}
                className="pt-3 border-t border-[#E7EFEA]"
              >
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="font-mono tabular-nums text-xs font-semibold text-[#1E5631]">
                    {pillar.index}
                  </span>
                  <h3 className="text-sm font-semibold text-[#141A17]">
                    {pillar.label}
                  </h3>
                </div>
                <p className="text-[11px] text-[#4A5D52] mb-1.5">
                  {pillar.subtitle}
                </p>
                <p className="text-xs sm:text-sm text-[#141A17] leading-relaxed">
                  {plan.businessPlanPillars[pillar.key]}
                </p>
              </div>
            ))}
          </div>
        </div>

        <aside className="lg:col-span-4 bg-[#FAFDFB] border border-[#D5E2DA] rounded-xl p-4">
          <p className="text-xs font-semibold text-[#141A17] mb-1">
            Mappa di riferimento Business Plan
          </p>
          <p className="text-[11px] text-[#4A5D52] mb-3">
            Modello a 8 dimensioni integrato nel piano rilasciato.
          </p>
          {!imgFailed ? (
            <img
              src="/assets/aistudio/Definizione-caratteristiche-e-importanza-di-un-Business-Plan-per-startup_e8d81bb0.jpg"
              alt="Diagramma Business Plan: Goals, Marketing, Competitor, Finance, Strategy, Timeline, Operations, Team"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-auto rounded-lg border border-[#E7EFEA] bg-white object-contain"
            />
          ) : (
            <div className="p-4 rounded-lg border border-[#E7EFEA] bg-white text-xs text-[#4A5D52]">
              Schema 8 Pilastri: Goals · Marketing · Competitor · Finance · Strategy · Timeline · Operations · Team
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
