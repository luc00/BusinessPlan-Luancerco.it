import { ArrowUpRight, Trash2 } from 'lucide-react';
import { RoadmapPlan } from '../types/market';
import { calculateRoadmapProgress } from '../utils/marketLogic';

interface SavedPlansSectionProps {
  savedPlans: RoadmapPlan[];
  activePlanId: string | null;
  onSelectPlan: (plan: RoadmapPlan) => void;
  onDeletePlan: (planId: string) => void;
  onJumpToEngine: () => void;
}

export function SavedPlansSection({
  savedPlans,
  activePlanId,
  onSelectPlan,
  onDeletePlan,
  onJumpToEngine,
}: SavedPlansSectionProps) {
  return (
    <section id="piano" className="py-14 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium text-slate-500 mb-2">
              04. Archivio Esecutivo Personale
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              I tuoi piani salvati e stato di avanzamento
            </h2>
          </div>

          <span className="text-xs font-mono tabular-nums text-slate-500">
            {savedPlans.length} {savedPlans.length === 1 ? 'strategia salvata' : 'strategie salvate'}
          </span>
        </div>

        {savedPlans.length === 0 ? (
          <div className="border border-slate-200 rounded-xl p-10 text-center bg-[#F8F9FA]">
            <h3 className="text-base font-semibold text-slate-900">
              Nessuna strategia salvata nel tuo browser
            </h3>
            <p className="text-sm text-slate-600 mt-1.5 max-w-md mx-auto mb-5">
              Genera una roadmap personalizzata nella sezione precedente e clicca &ldquo;Salva nel Piano&rdquo; per monitorare i progressi giorno per giorno.
            </p>
            <button
              type="button"
              onClick={onJumpToEngine}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              <span>Crea il Primo Piano</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedPlans.map((plan) => {
              const progress = calculateRoadmapProgress(plan);
              const isActive = activePlanId === plan.id;

              return (
                <article
                  key={plan.id}
                  className={`border rounded-xl p-6 flex flex-col justify-between transition-colors ${
                    isActive
                      ? 'border-[#1D4ED8] bg-[#1D4ED8]/[0.02]'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                      <span className="tabular-nums">{plan.createdAt}</span>
                      <span className="font-mono tabular-nums text-slate-700">
                        {plan.profile.budget}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-slate-900 leading-snug mb-2">
                      {plan.recommendedBusinessTitle}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                      {plan.specializationFocus}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 space-y-4">
                    <div>
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="text-slate-500">Avanzamento esecuzione</span>
                        <span className="font-mono tabular-nums font-medium text-slate-900">
                          {progress.percentage}% ({progress.completedCount}/{progress.totalCount})
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#059669] transition-all duration-200"
                          style={{ width: `${progress.percentage}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectPlan(plan)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                      >
                        <span>Apri Roadmap</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeletePlan(plan.id)}
                        aria-label={`Elimina il piano ${plan.recommendedBusinessTitle}`}
                        className="inline-flex items-center justify-center w-9 h-9 text-slate-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
