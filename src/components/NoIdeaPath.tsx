import { ArrowLeft, ArrowRight, ExternalLink, Loader2, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { SEED_NEWS_ITEMS, SEED_NICHES } from '../data/seedMarketData';
import {
  BudgetTier,
  EmergingNiche,
  MarketNewsItem,
  PrimaryGoal,
  RoadmapPlan,
  UserProfileInput,
  WeeklyCommitment,
} from '../types/market';
import {
  buildBlueprintFromNiche,
  formatGrowthRate,
  rankNichesForProfile,
  validateProfileInput,
} from '../utils/marketLogic';
import { LuancerFinale } from './LuancerFinale';
import { RoadmapView } from './RoadmapView';

interface NoIdeaPathProps {
  step: number;
  onStepChange: (nextStep: number) => void;
  onRestart: () => void;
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

const SKILL_PRESETS = [
  {
    label: 'Parto da zero (comunicazione & vendita)',
    text: 'Parto da zero sul lato tecnico, ma ho buone doti relazionali, ascolto i problemi delle persone e voglio un business pratico ad alto margine.',
  },
  {
    label: 'Marketing, social & contenuti',
    text: 'Conosco social, contenuti digitali e marketing base; vorrei trasformarlo in un servizio verticale o micro-media redditizio.',
  },
  {
    label: 'Tech, automazioni & analisi',
    text: 'Dimestichezza con strumenti digitali, automazioni no-code o sviluppo web; cerco una nicchia B2B poco presidiata.',
  },
];

export function NoIdeaPath({ step, onStepChange, onRestart }: NoIdeaPathProps) {
  const [skills, setSkills] = useState('');
  const [budget, setBudget] = useState<BudgetTier>('€300 – €1.500');
  const [weeklyHours, setWeeklyHours] = useState<WeeklyCommitment>('10–20 ore/settimana');
  const [goal, setGoal] = useState<PrimaryGoal>('Primo reddito rapido (30–60 gg)');
  const [skillsError, setSkillsError] = useState<string | null>(null);

  const [liveNews, setLiveNews] = useState<MarketNewsItem[]>(SEED_NEWS_ITEMS.slice(0, 3));
  const [isLoadingNews, setIsLoadingNews] = useState(false);
  const [newsError, setNewsError] = useState<string | null>(null);

  const [selectedNiche, setSelectedNiche] = useState<EmergingNiche | null>(null);
  const [activePlan, setActivePlan] = useState<RoadmapPlan | null>(null);
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);
  const [planError, setPlanError] = useState<string | null>(null);

  const profile: UserProfileInput = {
    skills,
    budget,
    weeklyHours,
    goal,
    nicheFocus: selectedNiche?.name ?? '',
  };

  const rankedNiches = rankNichesForProfile(SEED_NICHES, profile).slice(0, 4);

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateProfileInput({
      skills,
      budget,
      weeklyHours,
      goal,
      nicheFocus: '',
    });
    if (!check.valid) {
      setSkillsError(check.errors.skills ?? 'Compila questo campo per proseguire.');
      return;
    }
    setSkillsError(null);
    onStepChange(2);
  };

  const handleRefreshLiveNews = async () => {
    setIsLoadingNews(true);
    setNewsError(null);
    try {
      const res = await fetch('/api/market-news', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: 'Tutte',
          topic: skills.slice(0, 80),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Aggiornamento live non disponibile.');
      }
      if (Array.isArray(data.items) && data.items.length > 0) {
        setLiveNews(data.items.slice(0, 3));
      }
    } catch (err) {
      setNewsError(
        err instanceof Error ? err.message : 'Errore durante la ricerca di mercato live.'
      );
    } finally {
      setIsLoadingNews(false);
    }
  };

  const handleChooseNiche = async (niche: EmergingNiche) => {
    setSelectedNiche(niche);
    setIsGeneratingPlan(true);
    setPlanError(null);
    onStepChange(3);

    try {
      const res = await fetch('/api/personalize-roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...profile,
          nicheFocus: niche.name,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Impossibile generare la roadmap dal motore AI.');
      }
      setActivePlan(data.plan as RoadmapPlan);
    } catch (err) {
      setPlanError(
        err instanceof Error
          ? err.message
          : 'Errore nella generazione personalizzata.'
      );
      setActivePlan(null);
    } finally {
      setIsGeneratingPlan(false);
    }
  };

  const handleUseStructuredBlueprint = () => {
    const targetNiche = selectedNiche ?? rankedNiches[0];
    setPlanError(null);
    setActivePlan(buildBlueprintFromNiche(targetNiche, profile));
  };

  const handleToggleMilestone = (milestoneId: string) => {
    setActivePlan((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        phases: prev.phases.map((phase) => ({
          ...phase,
          milestones: phase.milestones.map((ms) =>
            ms.id === milestoneId ? { ...ms, completed: !ms.completed } : ms
          ),
        })),
      };
    });
  };

  if (step === 1) {
    return (
      <section className="max-w-2xl mx-auto">
        <p className="text-xs font-medium text-[#4A5D52] mb-2">
          Passo 1 · Il tuo punto di partenza
        </p>
        <h1
          className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#141A17] mb-3"
          style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
        >
          Analizziamo le tue risorse prima di scegliere il mercato
        </h1>
        <p className="text-sm sm:text-base text-[#4A5D52] mb-8 leading-relaxed">
          Per individuare una nicchia redditizia e sostenibile, partiamo da ciò che sai fare o vorresti imparare, dal tempo settimanale e dal capitale iniziale.
        </p>

        <form
          onSubmit={handleStep1Submit}
          noValidate
          className="bg-white border border-[#D5E2DA] rounded-2xl p-6 sm:p-8 space-y-6"
        >
          <div>
            <label
              htmlFor="no-idea-skills"
              className="block text-sm font-semibold text-[#141A17] mb-2"
            >
              Che esperienze, interessi o punti di forza hai oggi?
            </label>
            <textarea
              id="no-idea-skills"
              rows={3}
              value={skills}
              onChange={(e) => {
                setSkills(e.target.value);
                if (skillsError) setSkillsError(null);
              }}
              placeholder="Es. Ho esperienza nella ristorazione, oppure me la cavo con Excel, oppure parto da zero e cerco qualcosa di pratico..."
              aria-invalid={Boolean(skillsError)}
              className={`w-full px-4 py-3 text-sm bg-[#FAFDFB] border rounded-xl text-[#141A17] placeholder:text-[#7E9186] focus:outline-none ${
                skillsError
                  ? 'border-red-500 focus:border-red-600'
                  : 'border-[#C9D8CE] focus:border-[#141A17]'
              }`}
            />
            {skillsError && (
              <p role="alert" className="mt-1.5 text-xs text-red-700 font-medium">
                {skillsError}
              </p>
            )}

            <div className="mt-3 flex flex-wrap gap-2">
              {SKILL_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setSkills(preset.text);
                    setSkillsError(null);
                  }}
                  className="px-3 py-1.5 text-xs font-medium text-[#141A17] bg-[#E2EFE7]/70 hover:bg-[#E2EFE7] rounded-lg transition-colors cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="no-idea-budget"
                className="block text-xs font-semibold text-[#141A17] mb-1.5"
              >
                Budget iniziale disponibile
              </label>
              <select
                id="no-idea-budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value as BudgetTier)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAFDFB] border border-[#C9D8CE] rounded-xl text-[#141A17] focus:outline-none focus:border-[#141A17]"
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
                htmlFor="no-idea-hours"
                className="block text-xs font-semibold text-[#141A17] mb-1.5"
              >
                Tempo dedicabile
              </label>
              <select
                id="no-idea-hours"
                value={weeklyHours}
                onChange={(e) => setWeeklyHours(e.target.value as WeeklyCommitment)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAFDFB] border border-[#C9D8CE] rounded-xl text-[#141A17] focus:outline-none focus:border-[#141A17]"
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
              htmlFor="no-idea-goal"
              className="block text-xs font-semibold text-[#141A17] mb-1.5"
            >
              Cosa cerchi prioritariamente?
            </label>
            <select
              id="no-idea-goal"
              value={goal}
              onChange={(e) => setGoal(e.target.value as PrimaryGoal)}
              className="w-full px-3.5 py-2.5 text-sm bg-[#FAFDFB] border border-[#C9D8CE] rounded-xl text-[#141A17] focus:outline-none focus:border-[#141A17]"
            >
              {GOAL_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#141A17] hover:bg-[#24302A] rounded-xl transition-colors cursor-pointer"
          >
            <span>Analizza il Mercato per il Mio Profilo</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>
      </section>
    );
  }

  if (step === 2) {
    return (
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#4A5D52] mb-1.5">
              Passo 2 · Analisi del Mercato &amp; Opportunità compatibili
            </p>
            <h1
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141A17]"
              style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
            >
              Ecco cosa sta cercando il mercato in linea con il tuo profilo
            </h1>
            <p className="text-sm text-[#4A5D52] mt-1.5 max-w-2xl">
              Scegli la direzione che senti più tua per ricevere il piano operativo completo passo dopo passo.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onStepChange(1)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A5D52] hover:text-[#141A17] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Modifica profilo</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {rankedNiches.map((niche) => (
            <article
              key={niche.id}
              className="bg-white border border-[#D5E2DA] rounded-2xl p-6 flex flex-col justify-between hover:border-[#141A17] transition-colors"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A5D52] mb-2">
                  <span className="font-medium text-[#141A17]">{niche.sector}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums text-[#1E5631] font-medium">
                    {formatGrowthRate(niche.searchGrowthYoY)} ricerche
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Concorrenza {niche.competition}</span>
                </div>

                <h2 className="text-lg font-semibold text-[#141A17] leading-snug mb-3">
                  {niche.name}
                </h2>

                <p className="text-sm text-[#4A5D52] leading-relaxed mb-4">
                  {niche.marketGap}
                </p>

                <div className="text-xs text-[#4A5D52] space-y-1 pb-4 border-b border-[#E7EFEA]">
                  <p>
                    <strong className="text-[#141A17]">Chi paga:</strong> {niche.targetBuyer}
                  </p>
                  <p>
                    <strong className="text-[#141A17]">Potenziale:</strong>{' '}
                    <span className="font-mono tabular-nums">{niche.potentialMonthlyRevenue}</span> · Primi ricavi in{' '}
                    <span className="font-mono tabular-nums">{niche.timeToFirstRevenue}</span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleChooseNiche(niche)}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#141A17] hover:bg-[#24302A] rounded-xl transition-colors cursor-pointer"
              >
                <span>Scegli questa direzione</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>

        <div className="bg-white border border-[#D5E2DA] rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-base font-semibold text-[#141A17]">
                Tendenze e news recenti sulle nicchie emergenti
              </h2>
              <p className="text-xs text-[#4A5D52] mt-0.5">
                Segnali reali su cosa stanno cercando clienti e imprese online.
              </p>
            </div>
            <button
              type="button"
              onClick={handleRefreshLiveNews}
              disabled={isLoadingNews}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#141A17] bg-[#E2EFE7] hover:bg-[#D0E5D8] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${isLoadingNews ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>{isLoadingNews ? 'Ricerca Live...' : 'Aggiorna News Live'}</span>
            </button>
          </div>

          {newsError && (
            <div
              role="alert"
              className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"
            >
              {newsError}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {liveNews.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl bg-[#F4F8F5] border border-[#E1ECE5] flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-[#1E5631] font-mono tabular-nums mb-1.5">
                    {item.demandSignal}
                  </p>
                  <h3 className="text-sm font-semibold text-[#141A17] leading-snug mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#4A5D52] leading-relaxed">
                    {item.businessTakeaway}
                  </p>
                </div>

                {item.sources && item.sources.length > 0 && (
                  <div className="mt-3 pt-2 border-t border-[#D5E2DA] flex flex-wrap gap-2">
                    {item.sources.slice(0, 2).map((src, idx) => (
                      <a
                        key={idx}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] text-[#1E5631] hover:underline"
                      >
                        <span className="truncate max-w-[140px]">{src.title}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (step === 3) {
    return (
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => onStepChange(2)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A5D52] hover:text-[#141A17] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Torna alla scelta della nicchia</span>
          </button>
        </div>

        {isGeneratingPlan ? (
          <div
            aria-busy="true"
            className="bg-white border border-[#D5E2DA] rounded-2xl p-10 text-center space-y-4"
          >
            <Loader2 className="w-6 h-6 animate-spin text-[#141A17] mx-auto" aria-hidden="true" />
            <p className="text-base font-semibold text-[#141A17]">
              Analisi della domanda e preparazione del tuo piano su misura...
            </p>
            <p className="text-xs text-[#4A5D52]">
              Stiamo definendo la specializzazione esatta e le prime 5 mosse per &ldquo;{selectedNiche?.name}&rdquo;.
            </p>
          </div>
        ) : planError && !activePlan ? (
          <div className="bg-white border border-[#D5E2DA] rounded-2xl p-8 space-y-5">
            <div role="alert" className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800">
              {planError}
            </div>
            <p className="text-sm text-[#4A5D52] leading-relaxed">
              Puoi riprovare la generazione tramite ricerca live oppure aprire subito il piano operativo strutturato sui dati verificati per <strong>{selectedNiche?.name}</strong>.
            </p>
            <div className="flex flex-wrap gap-3">
              {selectedNiche && (
                <button
                  type="button"
                  onClick={() => handleChooseNiche(selectedNiche)}
                  className="px-4 py-2.5 text-xs font-semibold text-[#141A17] bg-[#E2EFE7] hover:bg-[#D0E5D8] rounded-lg transition-colors cursor-pointer"
                >
                  Riprova Analisi Live
                </button>
              )}
              <button
                type="button"
                onClick={handleUseStructuredBlueprint}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#141A17] hover:bg-[#24302A] rounded-lg transition-colors cursor-pointer"
              >
                <span>Apri Piano Operativo Guidato</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : activePlan ? (
          <RoadmapView
            plan={activePlan}
            onToggleMilestone={handleToggleMilestone}
            onProceedToFinale={() => onStepChange(4)}
            stepHeading="Passo 3 · Business Plan, Strategia, Simulazione & Continuità"
            stepSubtitle="Esplora il Business Plan completo, la pianificazione marketing, la simulazione finanziaria, il disaster recovery, il mantenimento e gli ostacoli da prevenire."
          />
        ) : null}
      </section>
    );
  }

  return (
    <LuancerFinale
      businessTitle={activePlan?.recommendedBusinessTitle ?? selectedNiche?.name}
      onBackToPlan={() => onStepChange(3)}
      onRestart={onRestart}
    />
  );
}
