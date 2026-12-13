import { RoadmapPlan } from '../types/market';

interface ResilienceModuleProps {
  plan: RoadmapPlan;
}

export function ResilienceModule({ plan }: ResilienceModuleProps) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-base font-semibold text-[#141A17]">
          Piano di Disaster Recovery &amp; Continuità Operativa
        </h2>
        <p className="text-xs text-[#4A5D52] mt-0.5">
          Protocolli pronti all&apos;uso per non fermare il business in caso di imprevisti su traffico, fornitori, tecnologia o cassa.
        </p>

        <div className="mt-4 space-y-4">
          {plan.disasterRecovery.map((dr) => (
            <div
              key={dr.id}
              className="p-4 sm:p-5 rounded-xl bg-[#FAFDFB] border border-[#D5E2DA] space-y-2.5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#141A17]">
                  {dr.scenario}
                </h3>
                <span
                  className={`text-xs font-semibold ${
                    dr.impactLevel === 'Alto' ? 'text-red-700' : 'text-[#8A4B08]'
                  }`}
                >
                  Impatto {dr.impactLevel}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-[#E7EFEA] text-xs leading-relaxed">
                <div>
                  <p className="font-semibold text-[#4A5D52] mb-0.5">Segnale trigger</p>
                  <p className="text-[#141A17]">{dr.trigger}</p>
                </div>
                <div>
                  <p className="font-semibold text-[#1E5631] mb-0.5">
                    Ripristino immediato (24–72h)
                  </p>
                  <p className="text-[#141A17]">{dr.immediateRecovery}</p>
                </div>
                <div>
                  <p className="font-semibold text-[#4A5D52] mb-0.5">Backup preventivo</p>
                  <p className="text-[#141A17]">{dr.preventiveBackup}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-6 border-t border-[#E7EFEA]">
        <h2 className="text-base font-semibold text-[#141A17]">
          Piano di Mantenimento e Controllo Post-Lancio
        </h2>
        <p className="text-xs text-[#4A5D52] mt-0.5">
          Attività ricorrenti per mantenere margini, sito web, acquisizione clienti e qualità operativa nel tempo.
        </p>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-5">
          {plan.maintenancePlan.map((routine) => (
            <div
              key={routine.cadence}
              className="p-4 rounded-xl bg-white border border-[#D5E2DA] space-y-2.5"
            >
              <p className="text-xs font-mono font-semibold text-[#1E5631]">
                Cadenza {routine.cadence}
              </p>
              <h3 className="text-sm font-semibold text-[#141A17]">
                {routine.focus}
              </h3>
              <ul className="space-y-1.5 text-xs text-[#4A5D52] list-disc pl-4 leading-relaxed">
                {routine.actions.map((act, idx) => (
                  <li key={idx}>{act}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
