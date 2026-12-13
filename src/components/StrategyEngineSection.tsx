import {
  BookmarkCheck,
  BookmarkPlus,
  Download,
  ExternalLink,
  Loader2,
  Target,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  BudgetTier,
  PrimaryGoal,
  RoadmapPlan,
  UserProfileInput,
  WeeklyCommitment,
} from '../types/market';
import {
  buildPlanMarkdown,
  calculateRoadmapProgress,
  validateProfileInput,
} from '../utils/marketLogic';

interface StrategyEngineSectionProps {
  prefilledNicheFocus: string;
  activePlan: RoadmapPlan | null;
  onGenerateRoadmap: (input: UserProfileInput) => Promise<void>;
  isGenerating: boolean;
  generationError: string | null;
  onToggleMilestone: (planId: string, milestoneId: string) => void;
  onSavePlan: (plan: RoadmapPlan) => void;
  isPlanSaved: (planId: string) => boolean;
  onLoadSamplePlan: () => void;
}

const BUDGET_OPTIONS: BudgetTier[] = [
  '€0 – €300',
  '€300 – €1.500',
  '€1.500 – €5.000',
  '€5.000+',
];

const HOURS_OPTIONS: WeeklyCommitment[] = [
  '5–10 ore/settimana',
  '10–20 ore/settimana',
  '35+ ore/settimana (Full-time)',
];

const GOAL_OPTIONS: PrimaryGoal[] = [
  'Primo reddito rapido (30–60 gg)',
  'Asset scalabile (Micro-SaaS o Prodotto)',
  'Consulenza ad alto margine',
];

const PRESET_PROFILES = [
  {
    label: 'Automazione & Marketing B2B',
    skills: 'Conosco i social e il marketing base, imparo velocemente tool AI e no-code per ottimizzare processi aziendali',
  },
  {
    label: 'Profilo Tecnico / Web',
    skills: 'Sviluppo web full-stack, API e automazioni; cerco un micro-prodotto verticale B2B ad alto margine',
  },
  {
    label: 'Parto da zero (orientato alla vendita)',
    skills: 'Nessuna competenza tecnica avanzata, ma ottima comunicazione, ascolto clienti e voglia di specializzarmi su un bisogno concreto',
  },
];

export function StrategyEngineSection({
  prefilledNicheFocus,
  activePlan,
  onGenerateRoadmap,
  isGenerating,
  generationError,
  onToggleMilestone,
  onSavePlan,
  isPlanSaved,
  onLoadSamplePlan,
}: StrategyEngineSectionProps) {
  const [skills, setSkills] = useState('');
  const [budget, setBudget] = useState<BudgetTier>('€300 – €1.500');
  const [weeklyHours, setWeeklyHours] = useState<WeeklyCommitment>('10–20 ore/settimana');
  const [goal, setGoal] = useState<PrimaryGoal>('Primo reddito rapido (30–60 gg)');
  const [nicheFocus, setNicheFocus] = useState(prefilledNicheFocus);
  const [validationErrors, setValidationErrors] = useState<{
    skills?: string;
    nicheFocus?: string;
  }>({});

  useEffect(() => {
    if (prefilledNicheFocus) {
      setNicheFocus(prefilledNicheFocus);
    }
  }, [prefilledNicheFocus]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload: UserProfileInput = {
      skills,
      budget,
      weeklyHours,
      goal,
      nicheFocus,
    };

    const check = validateProfileInput(payload);
    if (!check.valid) {
      setValidationErrors(check.errors);
      return;
    }

    setValidationErrors({});
    await onGenerateRoadmap(payload);
  };

  const handleExportMarkdown = (plan: RoadmapPlan) => {
    const markdown = buildPlanMarkdown(plan);
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `vettore-strategia-${plan.id}.md`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  const progress = activePlan ? calculateRoadmapProgress(activePlan) : null;
  const saved = activePlan ? isPlanSaved(activePlan.id) : false;

  return (
    <section id="percorso" className="py-14 sm:py-16 border-b border-slate-200 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-slate-500 mb-2">
            03. Motore di Specializzazione &amp; Vantaggio Competitivo
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Su cosa specializzarti per battere il mercato
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
            Inserisci competenze, budget e disponibilità. Il sistema incrocia le tendenze di ricerca attuali per disegnare la tua nicchia, l’angolo competitivo e il piano operativo in 90 giorni.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-5 min-w-0 bg-white border border-slate-200 rounded-xl p-6 space-y-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label
                  htmlFor="profile-skills-input"
                  className="block text-sm font-semibold text-slate-900"
                >
                  Competenze, esperienze o interessi
                </label>
                <span className="text-xs text-slate-500">Obbligatorio</span>
              </div>

              <textarea
                id="profile-skills-input"
                rows={3}
                value={skills}
                onChange={(e) => {
                  setSkills(e.target.value);
                  if (validationErrors.skills) {
                    setValidationErrors((prev) => ({ ...prev, skills: undefined }));
                  }
                }}
                placeholder="Es. Ho esperienza commerciale nel B2B, conosco bene Excel e vorrei creare un servizio digitale o micro-agenzia..."
                aria-invalid={Boolean(validationErrors.skills)}
                aria-describedby={validationErrors.skills ? 'skills-error' : undefined}
                className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none ${
                  validationErrors.skills
                    ? 'border-red-500 focus:border-red-600'
                    : 'border-slate-300 focus:border-[#1D4ED8]'
                }`}
              />

              {validationErrors.skills && (
                <p id="skills-error" role="alert" className="mt-1.5 text-xs text-red-700 font-medium">
                  {validationErrors.skills}
                </p>
              )}

              <div className="mt-2.5 flex flex-wrap gap-2">
                {PRESET_PROFILES.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setSkills(preset.skills);
                      setValidationErrors((prev) => ({ ...prev, skills: undefined }));
                    }}
                    className="px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="profile-budget-select"
                  className="block text-xs font-semibold text-slate-800 mb-1.5"
                >
                  Budget iniziale disponibile
                </label>
                <select
                  id="profile-budget-select"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value as BudgetTier)}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#1D4ED8]"
                >
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="profile-hours-select"
                  className="block text-xs font-semibold text-slate-800 mb-1.5"
                >
                  Tempo dedicabile
                </label>
                <select
                  id="profile-hours-select"
                  value={weeklyHours}
                  onChange={(e) => setWeeklyHours(e.target.value as WeeklyCommitment)}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#1D4ED8]"
                >
                  {HOURS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="profile-goal-select"
                className="block text-xs font-semibold text-slate-800 mb-1.5"
              >
                Obiettivo prioritario
              </label>
              <select
                id="profile-goal-select"
                value={goal}
                onChange={(e) => setGoal(e.target.value as PrimaryGoal)}
                className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#1D4ED8]"
              >
                {GOAL_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="profile-niche-input"
                className="block text-xs font-semibold text-slate-800 mb-1.5"
              >
                Nicchia o settore di interesse (opzionale)
              </label>
              <input
                id="profile-niche-input"
                type="text"
                value={nicheFocus}
                onChange={(e) => setNicheFocus(e.target.value)}
                placeholder="Lascia vuoto per ricevere la migliore proposta"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8]"
              />
              {validationErrors.nicheFocus && (
                <p role="alert" className="mt-1 text-xs text-red-700">
                  {validationErrors.nicheFocus}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isGenerating}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Analisi domanda &amp; generazione strategia...</span>
                </>
              ) : (
                <>
                  <Target className="w-4 h-4" aria-hidden="true" />
                  <span>Genera Strategia e Roadmap</span>
                </>
              )}
            </button>
          </form>

          <div className="lg:col-span-7 min-w-0">
            {generationError && (
              <div
                role="alert"
                className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800"
              >
                {generationError}
              </div>
            )}

            {isGenerating ? (
              <div
                aria-busy="true"
                className="bg-white border border-slate-200 rounded-xl p-8 space-y-5"
              >
                <div className="flex items-center gap-3 text-sm font-medium text-slate-700">
                  <Loader2 className="w-4 h-4 animate-spin text-[#1D4ED8]" aria-hidden="true" />
                  <span>Verifica trend di ricerca reali e costruzione del vantaggio competitivo...</span>
                </div>
                <div className="space-y-3 animate-pulse">
                  <div className="h-6 w-3/4 bg-slate-200 rounded" />
                  <div className="h-20 w-full bg-slate-100 rounded" />
                  <div className="h-28 w-full bg-slate-100 rounded" />
                </div>
              </div>
            ) : activePlan ? (
              <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-200">
                  <div>
                    <p className="text-xs text-slate-500 mb-1">
                      Strategia generata il {activePlan.createdAt} · Stima primo ricavo:{' '}
                      <span className="font-mono tabular-nums text-slate-800 font-medium">
                        {activePlan.estimatedTimeToFirstRevenue}
                      </span>
                    </p>
                    <h3 className="text-2xl font-semibold text-slate-900 leading-tight">
                      {activePlan.recommendedBusinessTitle}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onSavePlan(activePlan)}
                      disabled={saved}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        saved
                          ? 'bg-[#059669]/10 text-[#059669] border border-[#059669]/20'
                          : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                    >
                      {saved ? (
                        <>
                          <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Salvata</span>
                        </>
                      ) : (
                        <>
                          <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Salva nel Piano</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleExportMarkdown(activePlan)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Esporta .md</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-xs font-semibold text-slate-800 mb-1">
                      Su cosa specializzarti esattamente
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {activePlan.specializationFocus}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-slate-800 mb-1">
                      Il tuo vantaggio competitivo concreto
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {activePlan.competitiveAdvantage}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-5 text-sm">
                  <div>
                    <h4 className="text-xs font-semibold text-slate-800 mb-1">
                      Evidenza domanda attuale
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {activePlan.marketDemandEvidence}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-800 mb-1">
                      Cliente pagante ideale
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {activePlan.targetCustomer}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-800 mb-1">
                      Modello di monetizzazione
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {activePlan.monetizationModel}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">
                    Prime 5 mosse operative (entro 48–72 ore)
                  </h4>
                  <ol className="space-y-2">
                    {activePlan.firstFiveActions.map((action, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                        <span className="font-mono tabular-nums text-xs font-semibold text-[#1D4ED8] mt-0.5 shrink-0">
                          0{idx + 1}.
                        </span>
                        <span>{action}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <h4 className="text-sm font-semibold text-slate-900">
                      Roadmap esecutiva 90 giorni
                    </h4>
                    {progress && (
                      <span className="text-xs font-mono tabular-nums text-slate-600">
                        {progress.completedCount}/{progress.totalCount} completate ({progress.percentage}%)
                      </span>
                    )}
                  </div>

                  <div className="space-y-5">
                    {activePlan.phases.map((phase, pIdx) => (
                      <div key={pIdx} className="pt-4 border-t border-slate-100 first:border-t-0 first:pt-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                          <h5 className="text-sm font-semibold text-slate-900">
                            {phase.phaseTitle}
                          </h5>
                          <span className="text-xs font-mono tabular-nums text-slate-500">
                            {phase.timeframe}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mb-3">{phase.objective}</p>

                        <div className="space-y-2">
                          {phase.milestones.map((milestone) => (
                            <label
                              key={milestone.id}
                              className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors"
                            >
                              <input
                                type="checkbox"
                                checked={milestone.completed}
                                onChange={() => onToggleMilestone(activePlan.id, milestone.id)}
                                className="w-5 h-5 mt-0.5 rounded border-slate-300 accent-[#059669] shrink-0 cursor-pointer"
                              />
                              <span className="text-sm">
                                <span
                                  className={`block font-medium ${
                                    milestone.completed
                                      ? 'line-through text-slate-400'
                                      : 'text-slate-900'
                                  }`}
                                >
                                  {milestone.title}
                                </span>
                                <span className="block text-xs text-slate-500 mt-0.5">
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

                {activePlan.sources.length > 0 && (
                  <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    <span className="text-xs text-slate-500">Fonti web consultate:</span>
                    {activePlan.sources.map((src, i) => (
                      <a
                        key={i}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-[#1D4ED8] hover:underline"
                      >
                        <span className="truncate max-w-[200px]">{src.title}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-xl p-8 sm:p-10">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  Il tuo blueprint personalizzato apparirà qui
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Compila il profilo a sinistra oppure seleziona una nicchia dal Radar precedente. Analizzeremo le ricerche reali di mercato per dirti:
                </p>
                <ul className="space-y-3 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-[#1D4ED8] font-semibold mt-0.5">01.</span>
                    <span>Su quale micro-competenza specializzarti per evitare la guerra dei prezzi</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-[#1D4ED8] font-semibold mt-0.5">02.</span>
                    <span>Come strutturare offerta, prezzi e validazione con i primi clienti reali</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-[#1D4ED8] font-semibold mt-0.5">03.</span>
                    <span>Una roadmap interattiva di 90 giorni esportabile e salvabile nel tuo piano</span>
                  </li>
                </ul>
                <div className="mt-6 pt-5 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={onLoadSamplePlan}
                    className="px-4 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                  >
                    Visualizza Esempio Blueprint Completo
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
