import { ArrowLeft, ArrowRight, ExternalLink, Loader2 } from 'lucide-react';
import { useState } from 'react';
import {
  BudgetTier,
  IdeaInput,
  NicheDeepDiveResponse,
  RoadmapPlan,
} from '../types/market';
import {
  buildExecutionFrameworkFromIdea,
  validateIdeaInput,
} from '../utils/marketLogic';
import { LuancerFinale } from './LuancerFinale';
import { RoadmapView } from './RoadmapView';

interface HasIdeaPathProps {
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

const IDEA_PRESETS = [
  'Consulenza di automazione AI per agenzie immobiliari locali',
  'Micro-brand di caffè specialty in abbonamento per uffici',
  'Servizio di video-onboarding e manuali interattivi per aziende B2B',
];

export function HasIdeaPath({ step, onStepChange, onRestart }: HasIdeaPathProps) {
  const [ideaText, setIdeaText] = useState('');
  const [targetAudience, setTargetAudience] =
    useState<IdeaInput['targetAudience']>('Aziende & Professionisti (B2B)');
  const [budget, setBudget] = useState<BudgetTier>('€300 – €1.500');
  const [experienceLevel, setExperienceLevel] =
    useState<IdeaInput['experienceLevel']>('Parto da zero');
  const [ideaError, setIdeaError] = useState<string | null>(null);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] =
    useState<NicheDeepDiveResponse | null>(null);

  const [activePlan, setActivePlan] = useState<RoadmapPlan | null>(null);
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);
  const [planError, setPlanError] = useState<string | null>(null);

  const ideaInput: IdeaInput = {
    ideaText,
    targetAudience,
    budget,
    experienceLevel,
  };

  const runMarketAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysisError(null);
    try {
      const res = await fetch('/api/analyze-niche', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: ideaText.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Impossibile analizzare la domanda dal web.');
      }
      setAnalysisResult(data as NicheDeepDiveResponse);
    } catch (err) {
      setAnalysisError(
        err instanceof Error
          ? err.message
          : 'Errore durante la verifica di mercato sulla tua idea.'
      );
      setAnalysisResult(null);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleStep1Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateIdeaInput(ideaInput);
    if (!check.valid) {
      setIdeaError(check.errors.ideaText ?? 'Inserisci una descrizione valida.');
      return;
    }
    setIdeaError(null);
    onStepChange(2);
    await runMarketAnalysis();
  };

  const handleGenerateStep3Plan = async () => {
    setIsGeneratingPlan(true);
    setPlanError(null);
    onStepChange(3);

    try {
      const res = await fetch('/api/personalize-roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skills: `${experienceLevel}. Target: ${targetAudience}. Idea: ${ideaText.trim()}`,
          budget,
          weeklyHours: '10–20 ore/settimana',
          goal: 'Primo reddito rapido (30–60 gg)',
          nicheFocus: ideaText.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Generazione roadmap live non riuscita.');
      }
      setActivePlan(data.plan as RoadmapPlan);
    } catch (err) {
      setPlanError(
        err instanceof Error ? err.message : 'Errore generazione piano operativo.'
      );
      setActivePlan(null);
    } finally {
      setIsGeneratingPlan(false);
    }
  };

  const handleUseIdeaFramework = () => {
    setPlanError(null);
    setActivePlan(buildExecutionFrameworkFromIdea(ideaInput));
    onStepChange(3);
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
          Passo 1 · La tua idea di business
        </p>
        <h1
          className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#141A17] mb-3"
          style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
        >
          Raccontaci la tua idea per verificare cosa chiede il mercato
        </h1>
        <p className="text-sm sm:text-base text-[#4A5D52] mb-8 leading-relaxed">
          Prima di investire tempo o denaro, controlliamo la domanda reale, i bisogni insoddisfatti dei clienti e il percorso più rapido per iniziare.
        </p>

        <form
          onSubmit={handleStep1Submit}
          noValidate
          className="bg-white border border-[#D5E2DA] rounded-2xl p-6 sm:p-8 space-y-6"
        >
          <div>
            <label
              htmlFor="has-idea-text"
              className="block text-sm font-semibold text-[#141A17] mb-2"
            >
              Qual è l&apos;idea che vuoi avviare?
            </label>
            <textarea
              id="has-idea-text"
              rows={3}
              value={ideaText}
              onChange={(e) => {
                setIdeaText(e.target.value);
                if (ideaError) setIdeaError(null);
              }}
              placeholder="Es. Voglio aprire un servizio di consulenza nutrizionale per sportivi amatoriali, oppure un e-commerce di..."
              aria-invalid={Boolean(ideaError)}
              className={`w-full px-4 py-3 text-sm bg-[#FAFDFB] border rounded-xl text-[#141A17] placeholder:text-[#7E9186] focus:outline-none ${
                ideaError
                  ? 'border-red-500 focus:border-red-600'
                  : 'border-[#C9D8CE] focus:border-[#141A17]'
              }`}
            />
            {ideaError && (
              <p role="alert" className="mt-1.5 text-xs text-red-700 font-medium">
                {ideaError}
              </p>
            )}

            <div className="mt-3 flex flex-wrap gap-2">
              {IDEA_PRESETS.map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => {
                    setIdeaText(sample);
                    setIdeaError(null);
                  }}
                  className="px-3 py-1.5 text-xs font-medium text-[#141A17] bg-[#E2EFE7]/70 hover:bg-[#E2EFE7] rounded-lg transition-colors text-left cursor-pointer"
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="has-idea-target"
                className="block text-xs font-semibold text-[#141A17] mb-1.5"
              >
                A chi ti rivolgi?
              </label>
              <select
                id="has-idea-target"
                value={targetAudience}
                onChange={(e) =>
                  setTargetAudience(e.target.value as IdeaInput['targetAudience'])
                }
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAFDFB] border border-[#C9D8CE] rounded-xl text-[#141A17] focus:outline-none focus:border-[#141A17]"
              >
                <option value="Aziende & Professionisti (B2B)">
                  Aziende &amp; Professionisti (B2B)
                </option>
                <option value="Privati (B2C)">Privati (B2C)</option>
                <option value="Entrambi">Entrambi</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="has-idea-budget"
                className="block text-xs font-semibold text-[#141A17] mb-1.5"
              >
                Budget iniziale
              </label>
              <select
                id="has-idea-budget"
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
          </div>

          <div>
            <label
              htmlFor="has-idea-experience"
              className="block text-xs font-semibold text-[#141A17] mb-1.5"
            >
              A che punto sei adesso?
            </label>
            <select
              id="has-idea-experience"
              value={experienceLevel}
              onChange={(e) =>
                setExperienceLevel(e.target.value as IdeaInput['experienceLevel'])
              }
              className="w-full px-3.5 py-2.5 text-sm bg-[#FAFDFB] border border-[#C9D8CE] rounded-xl text-[#141A17] focus:outline-none focus:border-[#141A17]"
            >
              <option value="Parto da zero">Parto da zero</option>
              <option value="Ho già qualche cliente/competenza">
                Ho già qualche cliente o competenza
              </option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#141A17] hover:bg-[#24302A] rounded-xl transition-colors cursor-pointer"
          >
            <span>Analizza Domanda di Mercato</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>
      </section>
    );
  }

  if (step === 2) {
    return (
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#4A5D52] mb-1.5">
              Passo 2 · Verifica della domanda reale
            </p>
            <h1
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141A17]"
              style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
            >
              Analisi di mercato su &ldquo;{ideaText.trim()}&rdquo;
            </h1>
          </div>

          <button
            type="button"
            onClick={() => onStepChange(1)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A5D52] hover:text-[#141A17] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Modifica idea</span>
          </button>
        </div>

        {isAnalyzing ? (
          <div
            aria-busy="true"
            className="bg-white border border-[#D5E2DA] rounded-2xl p-10 text-center space-y-4"
          >
            <Loader2 className="w-6 h-6 animate-spin text-[#141A17] mx-auto" aria-hidden="true" />
            <p className="text-base font-semibold text-[#141A17]">
              Stiamo interrogando il mercato e le tendenze di ricerca attuali...
            </p>
            <p className="text-xs text-[#4A5D52]">
              Cerchiamo bisogni reali, angoli di differenziazione e rischi da evitare.
            </p>
          </div>
        ) : analysisError ? (
          <div className="bg-white border border-[#D5E2DA] rounded-2xl p-6 sm:p-8 space-y-5">
            <div
              role="alert"
              className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800"
            >
              {analysisError}
            </div>

            <div className="space-y-3 text-sm text-[#4A5D52] leading-relaxed">
              <p className="font-semibold text-[#141A17]">
                Cosa valutare subito prima di proseguire su &ldquo;{ideaText.trim()}&rdquo;:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Identifica il problema più urgente per <strong>{targetAudience}</strong> che già genera costi o perdite di tempo.</li>
                <li>Evita di offrire tutto a tutti: specializzati su un sotto-segmento preciso per non competere sul prezzo.</li>
                <li>Verifica che i clienti siano raggiungibili online e cerca cosa digitano oggi prima di costruire il prodotto.</li>
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={runMarketAnalysis}
                className="px-4 py-2.5 text-xs font-semibold text-[#141A17] bg-[#E2EFE7] hover:bg-[#D0E5D8] rounded-lg transition-colors cursor-pointer"
              >
                Riprova Analisi Web Live
              </button>
              <button
                type="button"
                onClick={handleUseIdeaFramework}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#141A17] hover:bg-[#24302A] rounded-lg transition-colors cursor-pointer"
              >
                <span>Prosegui al Piano Passo Passo</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : analysisResult ? (
          <div className="bg-white border border-[#D5E2DA] rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-xs font-semibold text-[#4A5D52] mb-1.5">
                Sintesi della domanda attuale
              </h2>
              <p className="text-sm sm:text-base text-[#141A17] leading-relaxed">
                {analysisResult.demandSummary}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-5 border-t border-[#E7EFEA]">
              <div>
                <h3 className="text-xs font-semibold text-[#141A17] mb-2">
                  Cosa chiede oggi il mercato
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#4A5D52] list-disc pl-4">
                  {analysisResult.whatMarketAsks.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-[#141A17] mb-2">
                  Come specializzarti e vincere
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#4A5D52] list-disc pl-4">
                  {analysisResult.unfairEdgeAngles.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-[#141A17] mb-2">
                  Errori da evitare all&apos;inizio
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#4A5D52] list-disc pl-4">
                  {analysisResult.pitfallsToAvoid.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {analysisResult.sources.length > 0 && (
              <div className="pt-4 border-t border-[#E7EFEA] flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="text-xs text-[#4A5D52]">Fonti verificate:</span>
                {analysisResult.sources.map((src, i) => (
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

            <div className="pt-4 border-t border-[#E7EFEA] flex justify-end">
              <button
                type="button"
                onClick={handleGenerateStep3Plan}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#141A17] hover:bg-[#24302A] rounded-xl transition-colors cursor-pointer"
              >
                <span>Crea il Piano Passo Passo</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}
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
            <span>Torna all&apos;analisi di mercato</span>
          </button>
        </div>

        {isGeneratingPlan ? (
          <div
            aria-busy="true"
            className="bg-white border border-[#D5E2DA] rounded-2xl p-10 text-center space-y-4"
          >
            <Loader2 className="w-6 h-6 animate-spin text-[#141A17] mx-auto" aria-hidden="true" />
            <p className="text-base font-semibold text-[#141A17]">
              Costruzione della roadmap operativa per la tua idea...
            </p>
          </div>
        ) : planError && !activePlan ? (
          <div className="bg-white border border-[#D5E2DA] rounded-2xl p-8 space-y-5">
            <div
              role="alert"
              className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800"
            >
              {planError}
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleGenerateStep3Plan}
                className="px-4 py-2.5 text-xs font-semibold text-[#141A17] bg-[#E2EFE7] hover:bg-[#D0E5D8] rounded-lg transition-colors cursor-pointer"
              >
                Riprova Generazione Live
              </button>
              <button
                type="button"
                onClick={handleUseIdeaFramework}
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
            stepSubtitle="Esplora il Business Plan completo, la pianificazione marketing, la simulazione economica, il disaster recovery, il mantenimento e gli ostacoli da prevenire."
          />
        ) : null}
      </section>
    );
  }

  return (
    <LuancerFinale
      businessTitle={activePlan?.recommendedBusinessTitle ?? ideaText.trim()}
      onBackToPlan={() => onStepChange(3)}
      onRestart={onRestart}
    />
  );
}
