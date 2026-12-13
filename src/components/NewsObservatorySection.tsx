import { ExternalLink, RefreshCw, Search } from 'lucide-react';
import { useState } from 'react';
import { MarketNewsItem, SectorCategory } from '../types/market';
import { filterNewsItems } from '../utils/marketLogic';

interface NewsObservatorySectionProps {
  newsItems: MarketNewsItem[];
  onUpdateLiveNews: (category: SectorCategory, topic: string) => Promise<void>;
  isLoadingLive: boolean;
  liveError: string | null;
  lastUpdatedLabel: string | null;
}

const CATEGORIES: SectorCategory[] = [
  'Tutte',
  'AI & Automazione',
  'Micro-SaaS',
  'E-commerce Nicchia',
  'Servizi B2B',
  'Creator & Media',
];

export function NewsObservatorySection({
  newsItems,
  onUpdateLiveNews,
  isLoadingLive,
  liveError,
  lastUpdatedLabel,
}: NewsObservatorySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<SectorCategory>('Tutte');
  const [searchQuery, setSearchQuery] = useState('');
  const [liveTopicInput, setLiveTopicInput] = useState('');
  const [imgErr1, setImgErr1] = useState(false);
  const [imgErr2, setImgErr2] = useState(false);

  const visibleNews = filterNewsItems(newsItems, selectedCategory, searchQuery);

  const handleLiveRefresh = async (e: React.FormEvent) => {
    e.preventDefault();
    await onUpdateLiveNews(selectedCategory, liveTopicInput);
  };

  return (
    <section id="osservatorio" className="py-14 sm:py-16 border-b border-slate-200 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-slate-500 mb-2">
              01. Osservatorio Trend &amp; Opportunità Online
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              News in tempo reale su nicchie emergenti e domanda reale
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
              Segnali concreti su cosa cercano aziende e consumatori oggi, tradotti in modelli di monetizzazione e posizionamento immediato.
            </p>
          </div>

          <form
            onSubmit={handleLiveRefresh}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto"
          >
            <label htmlFor="live-topic-input" className="sr-only">
              Argomento o settore da cercare in tempo reale
            </label>
            <input
              id="live-topic-input"
              type="text"
              value={liveTopicInput}
              onChange={(e) => setLiveTopicInput(e.target.value)}
              placeholder="Es. automazione studi legali, logistica..."
              className="px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8] sm:w-64"
            />
            <button
              type="submit"
              disabled={isLoadingLive}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw
                className={`w-4 h-4 ${isLoadingLive ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>{isLoadingLive ? 'Ricerca Live...' : 'Aggiorna News Live'}</span>
            </button>
          </form>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 min-w-0">
          <div
            role="tablist"
            aria-label="Filtra news per settore"
            className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg overflow-x-auto max-w-full min-w-0"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <label htmlFor="news-filter-input" className="sr-only">
              Filtra notizie per parola chiave
            </label>
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="news-filter-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cerca nell'osservatorio..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>
        </div>

        {lastUpdatedLabel && (
          <p className="text-xs text-[#059669] font-medium mb-4">
            Feed aggiornato con ricerca web verificata · {lastUpdatedLabel}
          </p>
        )}

        {liveError && (
          <div
            role="alert"
            className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
          >
            {liveError}
          </div>
        )}

        {isLoadingLive ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" aria-busy="true">
            {[1, 2, 3, 4].map((skeleton) => (
              <div
                key={skeleton}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-3 animate-pulse"
              >
                <div className="h-3 w-48 bg-slate-200 rounded" />
                <div className="h-5 w-4/5 bg-slate-200 rounded" />
                <div className="h-14 w-full bg-slate-100 rounded" />
                <div className="h-12 w-full bg-slate-100 rounded" />
              </div>
            ))}
          </div>
        ) : visibleNews.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
            <p className="text-sm font-medium text-slate-900">
              Nessuna notizia corrisponde ai filtri selezionati.
            </p>
            <p className="text-xs text-slate-500 mt-1 mb-4">
              Puoi azzerare i filtri locali o lanciare una ricerca live sul web.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Tutte');
                setSearchQuery('');
              }}
              className="px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              Mostra tutte le notizie
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleNews.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-slate-300 transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2.5">
                    <span className="font-medium text-slate-700">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{item.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#059669] font-medium font-mono tabular-nums">
                      {item.demandSignal}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-slate-900 leading-snug mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2.5">
                  <div>
                    <p className="text-xs font-semibold text-slate-800">
                      Vantaggio operativo per chi inizia ora
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-0.5">
                      {item.businessTakeaway}
                    </p>
                  </div>

                  <p className="text-xs text-slate-500">
                    Monetizzazione: <span className="text-slate-800 font-medium">{item.monetizationAngle}</span>
                  </p>

                  {item.sources && item.sources.length > 0 && (
                    <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                      {item.sources.slice(0, 3).map((src, idx) => (
                        <a
                          key={`${item.id}-src-${idx}`}
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-[#1D4ED8] hover:underline"
                        >
                          <span className="truncate max-w-[180px]">{src.title}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-5 items-stretch">
            <div className="sm:col-span-2 bg-slate-100 min-h-[160px] relative">
              {!imgErr1 ? (
                <img
                  src="/src/assets/images/editorial_automation_desk_1794947856420.jpg"
                  alt="Scrivania minimalista dedicata alla progettazione di flussi di lavoro e specializzazione B2B"
                  referrerPolicy="no-referrer"
                  onError={() => setImgErr1(true)}
                  className="w-full h-full object-cover sm:absolute sm:inset-0"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-4 text-xs text-slate-500">
                  Specializzazione B2B
                </div>
              )}
            </div>
            <div className="sm:col-span-3 p-5 flex flex-col justify-center">
              <p className="text-xs font-medium text-slate-500 mb-1">
                Principio di specializzazione · 01
              </p>
              <h3 className="text-base font-semibold text-slate-900 mb-1.5">
                Risolvi un collo di bottiglia costoso per pochi clienti chiari
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                I generalisti competono sul prezzo. Chi automatizza un singolo processo critico per un settore preciso ottiene margini fino al 75%.
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-5 items-stretch">
            <div className="sm:col-span-2 bg-slate-100 min-h-[160px] relative">
              {!imgErr2 ? (
                <img
                  src="/src/assets/images/editorial_craft_commerce_1794947856581.jpg"
                  alt="Packaging sostenibile minimale per micro-brand D2C"
                  referrerPolicy="no-referrer"
                  onError={() => setImgErr2(true)}
                  className="w-full h-full object-cover sm:absolute sm:inset-0"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-4 text-xs text-slate-500">
                  Micro-Brand di Nicchia
                </div>
              )}
            </div>
            <div className="sm:col-span-3 p-5 flex flex-col justify-center">
              <p className="text-xs font-medium text-slate-500 mb-1">
                Principio di specializzazione · 02
              </p>
              <h3 className="text-base font-semibold text-slate-900 mb-1.5">
                Entra prima della saturazione seguendo la velocità di ricerca
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Intercettare una nicchia tra +120% e +220% di crescita annua con bassa competizione riduce drasticamente i costi di acquisizione.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
