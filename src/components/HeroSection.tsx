import { ArrowRight, Compass } from 'lucide-react';
import { useState } from 'react';

interface HeroSectionProps {
  onStartAnalysis: () => void;
  totalNichesCount: number;
  totalNewsCount: number;
}

export function HeroSection({
  onStartAnalysis,
  totalNichesCount,
  totalNewsCount,
}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="pt-10 pb-12 sm:pt-14 sm:pb-16 border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs font-medium text-slate-500 tracking-wide mb-4">
                Osservatorio Mercato &amp; Strategia Competitiva · Edizione 2026
              </p>

              <h1
                className="text-slate-900 font-semibold tracking-tight leading-[1.08] mb-5"
                style={{
                  fontSize: 'clamp(2.25rem, 3.8vw, 3.4rem)',
                  textWrap: 'balance',
                }}
              >
                Costruisci un business su ciò che il mercato cerca già oggi.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
                Se vuoi avviare un’attività ma non sai da dove iniziare o su cosa puntare, Vettore analizza la domanda di ricerca reale, individua nicchie emergenti ad alto margine e definisce la specializzazione esatta per distinguerti dalla concorrenza.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <button
                type="button"
                onClick={onStartAnalysis}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] cursor-pointer"
              >
                <span>Crea la Tua Strategia Personalizzata</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#nicchie"
                className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Esplora le nicchie emergenti
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[260px] lg:min-h-[360px] relative">
              {!imgError ? (
                <img
                  src="/src/assets/images/hero_strategy_studio_1794947855672.jpg"
                  alt="Studio moderno di analisi di mercato e strategia imprenditoriale con postazione di lavoro luminosa"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover lg:absolute lg:inset-0"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-600">
                  <Compass className="w-10 h-10 mb-3 text-slate-500" aria-hidden="true" />
                  <p className="text-sm font-medium text-slate-800">
                    Osservatorio Strategico Vettore
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Analisi continua su domanda, ricerca e vantaggio competitivo
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-slate-200">
          <div className="lg:pr-6">
            <p className="text-xs text-slate-500 mb-1">Nicchie mappate nel radar</p>
            <p className="text-2xl sm:text-3xl font-semibold text-slate-900 font-mono tabular-nums">
              {totalNichesCount}
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Con analisi gap di domanda e capitale
            </p>
          </div>

          <div className="lg:px-6">
            <p className="text-xs text-slate-500 mb-1">Aggiornamenti &amp; trend attivi</p>
            <p className="text-2xl sm:text-3xl font-semibold text-slate-900 font-mono tabular-nums">
              {totalNewsCount}
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Aggiornabili in tempo reale via ricerca web
            </p>
          </div>

          <div className="lg:px-6">
            <p className="text-xs text-slate-500 mb-1">Crescita media ricerche YoY</p>
            <p className="text-2xl sm:text-3xl font-semibold text-[#059669] font-mono tabular-nums">
              +162%
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Su segmenti B2B e micro-SaaS verticali
            </p>
          </div>

          <div className="lg:pl-6 min-w-0">
            <p className="text-xs text-slate-500 mb-1">Finestra al primo ricavo</p>
            <p className="text-2xl sm:text-3xl font-semibold text-slate-900 font-mono tabular-nums">
              14–45gg
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Con modello di validazione ad alta specializzazione
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
