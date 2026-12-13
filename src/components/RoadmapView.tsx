import { ArrowRight, Download, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { RoadmapPlan, SimulationInput } from '../types/market';
import { buildPlanMarkdown, calculateRoadmapProgress } from '../utils/marketLogic';
import { BusinessPlanModule } from './BusinessPlanModule';
import { MarketingPlanModule } from './MarketingPlanModule';
import { ResilienceModule } from './ResilienceModule';
import { SimulationModule } from './SimulationModule';

interface RoadmapViewProps {
  plan: RoadmapPlan;
  onToggleMilestone: (milestoneId: string) => void;
  onProceedToFinale: () => void;
  stepHeading: string;
  stepSubtitle: string;
}

type StudioTab =
  | 'business-plan'
  | 'marketing'
  | 'simulation'
  | 'resilience'
  | 'obstacles-checklist';

const TABS: Array<{ id: StudioTab; label: string }> = [
  { id: 'business-plan', label: 'Business Plan (8 Pilastri)' },
  { id: 'marketing', label: 'Pianificazione Marketing' },
  { id: 'simulation', label: 'Simulazione Economica' },
  { id: 'resilience', label: 'Disaster Recovery & Mantenimento' },
  { id: 'obstacles-checklist', label: 'Ostacoli & Checklist' },
];

export function RoadmapView({
  plan,
  onToggleMilestone,
  onProceedToFinale,
  stepHeading,
  stepSubtitle,
}: RoadmapViewProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('business-plan');
  const [simInput, setSimInput] = useState<SimulationInput>(plan.defaultSimulation);

  const progress = calculateRoadmapProgress(plan);

  const handleExportMarkdown = () => {
    const markdown = buildPlanMarkdown(plan, simInput);
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `business-plan-${plan.id}.md`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#4A5D52] mb-1.5">
            {stepHeading}
          </p>
          <h1
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141A17]"
            style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
          >
            {plan.recommendedBusinessTitle}
          </h1>
          <p className="text-sm text-[#4A5D52] mt-1.5 max-w-2xl">
            {stepSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportMarkdown}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#141A17] bg-white border border-[#C9D8CE] hover:border-[#141A17] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>Scarica Business Plan (.md)</span>
        </button>
      </div>

      <div
        role="tablist"
        aria-label="Sezioni del Business Plan"
        className="flex flex-wrap gap-1.5 p-1.5 bg-[#E2EFE7]/70 border border-[#D5E2DA] rounded-xl"
      >
        {TABS.map((tab) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                isSelected
                  ? 'bg-[#141A17] text-white'
                  : 'text-[#4A5D52] hover:text-[#141A17] hover:bg-white/60'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="bg-white border border-[#D5E2DA] rounded-2xl p-6 sm:p-8 space-y-6"
      >
        {activeTab === 'business-plan' && <BusinessPlanModule plan={plan} />}

        {activeTab === 'marketing' && <MarketingPlanModule plan={plan} />}

        {activeTab === 'simulation' && (
          <SimulationModule simInput={simInput} onChangeSimInput={setSimInput} />
        )}

        {activeTab === 'resilience' && <ResilienceModule plan={plan} />}

        {activeTab === 'obstacles-checklist' && (
          <div className="space-y-8">
            <div>
              <h2 className="text-base font-semibold text-[#141A17]">
                Possibili Ostacoli da Prevenire Prima del Lancio
              </h2>
              <p className="text-xs text-[#4A5D52] mt-0.5">
                Riconosci in anticipo i blocchi più frequenti e applica la contromisura preventiva.
              </p>

              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                {plan.preventableObstacles.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl bg-[#FAFDFB] border border-[#D5E2DA] space-y-2"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#141A17]">
                        {item.obstacle}
                      </h3>
                      <span
                        className={`text-xs font-semibold shrink-0 ${
                          item.severity === 'Alta' ? 'text-red-700' : 'text-[#8A4B08]'
                        }`}
                      >
                        Priorità {item.severity}
                      </span>
                    </div>
                    <p className="text-xs text-[#4A5D52]">
                      <strong className="text-[#141A17]">Segnale precoce:</strong>{' '}
                      {item.earlySignal}
                    </p>
                    <p className="text-xs text-[#1E5631]">
                      <strong>Come prevenirlo:</strong> {item.preventionAction}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-[#E7EFEA]">
              <h2 className="text-sm font-semibold text-[#141A17] mb-3">
                Prime 5 azioni immediate da fare subito
              </h2>
              <ol className="space-y-2.5">
                {plan.firstFiveActions.map((action, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#141A17]">
                    <span className="font-mono tabular-nums text-xs font-semibold text-[#1E5631] mt-0.5 shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{action}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="pt-6 border-t border-[#E7EFEA] space-y-5">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-sm font-semibold text-[#141A17]">
                  Checklist operativa passo dopo passo
                </h2>
                <span className="text-xs font-mono tabular-nums text-[#4A5D52]">
                  {progress.completedCount}/{progress.totalCount} completate ({progress.percentage}%)
                </span>
              </div>

              <div className="space-y-5">
                {plan.phases.map((phase, pIdx) => (
                  <div
                    key={pIdx}
                    className="pt-4 border-t border-[#E7EFEA] first:border-t-0 first:pt-0"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                      <h3 className="text-sm font-semibold text-[#141A17]">
                        {phase.phaseTitle}
                      </h3>
                      <span className="text-xs font-mono tabular-nums text-[#4A5D52]">
                        {phase.timeframe}
                      </span>
                    </div>
                    <p className="text-xs text-[#4A5D52] mb-3">{phase.objective}</p>

                    <div className="space-y-1.5">
                      {phase.milestones.map((milestone) => (
                        <label
                          key={milestone.id}
                          className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-[#F4F8F5] cursor-pointer transition-colors"
                        >
                          <input
                            type="checkbox"
                            checked={milestone.completed}
                            onChange={() => onToggleMilestone(milestone.id)}
                            className="w-5 h-5 mt-0.5 rounded border-[#C9D8CE] accent-[#1E5631] shrink-0 cursor-pointer"
                          />
                          <span className="text-sm">
                            <span
                              className={`block font-medium ${
                                milestone.completed
                                  ? 'line-through text-[#7E9186]'
                                  : 'text-[#141A17]'
                              }`}
                            >
                              {milestone.title}
                            </span>
                            <span className="block text-xs text-[#4A5D52] mt-0.5">
                              {milestone.detail}
                            </span>
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {plan.sources.length > 0 && (
          <div className="pt-4 border-t border-[#E7EFEA] flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span className="text-xs text-[#4A5D52]">Fonti verificate:</span>
            {plan.sources.map((src, i) => (
              <a
                key={i}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-[#1E5631] hover:underline"
              >
                <span className="truncate max-w-[200px]">{src.title}</span>
                <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onProceedToFinale}
          className="inline-flex items-center gap-2.5 px-7 py-4 text-sm sm:text-base font-semibold text-white bg-[#141A17] hover:bg-[#24302A] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
        >
          <span>Completa il Percorso</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
