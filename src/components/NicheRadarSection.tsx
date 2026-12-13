import { ArrowUpRight, ExternalLink, Search, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import {
  CompetitionLevel,
  EmergingNiche,
  NicheDeepDiveResponse,
  SectorCategory,
} from '../types/market';
import {
  filterAndSortNiches,
  formatGrowthRate,
  NicheSortField,
} from '../utils/marketLogic';

interface NicheRadarSectionProps {
  niches: EmergingNiche[];
  onSelectNicheForRoadmap: (niche: EmergingNiche) => void;
  onRunNicheDeepDive: (query: string) => Promise<NicheDeepDiveResponse | null>;
  isDeepDiveLoading: boolean;
  deepDiveError: string | null;
  deepDiveResult: NicheDeepDiveResponse | null;
}

const SECTORS: SectorCategory[] = [
  'Tutte',
  'AI & Automazione',
  'Micro-SaaS',
  'E-commerce Nicchia',
  'Servizi B2B',
  'Creator & Media',
];

export function NicheRadarSection({
  niches,
  onSelectNicheForRoadmap,
  onRunNicheDeepDive,
  isDeepDiveLoading,
  deepDiveError,
  deepDiveResult,
}: NicheRadarSectionProps) {
  const [sector, setSector] = useState<SectorCategory>('Tutte');
  const [competition, setCompetition] = useState<CompetitionLevel | 'Tutte'>('Tutte');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<NicheSortField>('growth');
  const [selectedNicheId, setSelectedNicheId] = useState<string>(niches[0]?.id ?? '');
  const [customProbeQuery, setCustomProbeQuery] = useState('');

  const filteredNiches = filterAndSortNiches(niches, {
    sector,
    competition,
    searchQuery,
    sortBy,
  });

  const activeNiche =
    filteredNiches.find((n) => n.id === selectedNicheId) ?? filteredNiches[0] ?? null;

  const handleProbeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customProbeQuery.trim()) return;
    await onRunNicheDeepDive(customProbeQuery.trim());
  };

  const renderTrendChart = (niche: EmergingNiche) => {
    const points = niche.monthlySearchTrend;
    const width = 320;
    const height = 96;
    const padX = 12;
    const padY = 12;
    const maxVal = Math.max(...points, 100);
    const minVal = Math.min(...points, 0);
    const range = Math.max(maxVal - minVal, 1);

    const coords = points.map((val, index) => {
      const x = padX + (index / Math.max(points.length - 1, 1)) * (width - padX * 2);
      const y = height - padY - ((val - minVal) / range) * (height - padY * 2);
      return { x, y };
    });

    const linePath = coords
      .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
      .join(' ');
    const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${height - padY} L ${coords[0].x.toFixed(1)} ${height - padY} Z`;

    return (
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-24 overflow-visible"
        role="img"
        aria-label={`Andamento domanda ultimi 7 mesi per ${niche.name}`}
      >
        <path d={areaPath} fill="rgba(29, 78, 216, 0.08)" />
        <path
          d={linePath}
          fill="none"
          stroke="#1D4ED8"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {coords.map((pt, i) => (
          <circle
            key={i}
            cx={pt.x}
            cy={pt.y}
            r={i === coords.length - 1 ? 4 : 2.5}
            fill={i === coords.length - 1 ? '#1D4ED8' : '#FFFFFF'}
            stroke="#1D4ED8"
            strokeWidth="1.5"
          />
        ))}
      </svg>
    );
  };

  return (
    <section id="nicchie" className="py-14 sm:py-16 border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-slate-500 mb-2">
              02. Radar Nicchie &amp; Domanda Insoddisfatta
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              Dove la domanda supera l’offerta disponibile
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
              Confronta velocità di ricerca, livello di concorrenza, capitale necessario e divario di mercato per scegliere dove posizionarti.
            </p>
          </div>

          <form
            onSubmit={handleProbeSubmit}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto"
          >
            <label htmlFor="custom-niche-probe" className="sr-only">
              Analizza una nicchia specifica sul mercato attuale
            </label>
            <input
              id="custom-niche-probe"
              type="text"
              value={customProbeQuery}
              onChange={(e) => setCustomProbeQuery(e.target.value)}
              placeholder="Sonda una tua idea (es. pet tech, edilizia)..."
              className="px-3.5 py-2.5 text-sm bg-[#F8F9FA] border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8] sm:w-72"
            />
            <button
              type="submit"
              disabled={isDeepDiveLoading || customProbeQuery.trim().length < 3}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <TrendingUp className="w-4 h-4" aria-hidden="true" />
              <span>{isDeepDiveLoading ? 'Analisi in corso...' : 'Verifica Domanda'}</span>
            </button>
          </form>
        </div>

        {deepDiveError && (
          <div
            role="alert"
            className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
          >
            {deepDiveError}
          </div>
        )}

        {deepDiveResult && (
          <div className="mb-8 p-6 rounded-xl bg-[#F8F9FA] border border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200 mb-4">
              <div>
                <p className="text-xs font-medium text-[#1D4ED8]">
                  Verifica live su ricerca web · "{deepDiveResult.query}"
                </p>
                <h3 className="text-lg font-semibold text-slate-900 mt-0.5">
                  Cosa chiede il mercato e come ottenere vantaggio competitivo
                </h3>
              </div>
              <button
                type="button"
                onClick={() =>
                  onSelectNicheForRoadmap({
                    id: 'custom-probe',
                    name: deepDiveResult.query,
                    sector: 'AI & Automazione',
                    searchGrowthYoY: 150,
                    monthlySearchTrend: [40, 50, 60, 70, 80, 90, 100],
                    competition: 'Bassa',
                    capitalRequired: '€0 – €300',
                    timeToFirstRevenue: '30 giorni',
                    potentialMonthlyRevenue: 'Da definire',
                    marketGap: deepDiveResult.demandSummary,
                    targetBuyer: 'Target identificato dalla ricerca',
                    entryAngle: deepDiveResult.unfairEdgeAngles[0] ?? '',
                    recommendedSkills: [],
                  })
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Costruisci Strategia su "{deepDiveResult.query}"</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed mb-5">
              {deepDiveResult.demandSummary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="text-xs font-semibold text-slate-900 mb-2">
                  Bisogni rilevati nelle ricerche
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 list-disc pl-4">
                  {deepDiveResult.whatMarketAsks.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-slate-900 mb-2">
                  Angoli di specializzazione consigliati
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 list-disc pl-4">
                  {deepDiveResult.unfairEdgeAngles.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-slate-900 mb-2">
                  Errori da evitare all’ingresso
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 list-disc pl-4">
                  {deepDiveResult.pitfallsToAvoid.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {deepDiveResult.sources.length > 0 && (
              <div className="mt-4 pt-3 border-t border-slate-200 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="text-xs text-slate-500">Fonti verificate:</span>
                {deepDiveResult.sources.map((src, i) => (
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
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-3">
            <div>
              <label htmlFor="niche-sector-filter" className="sr-only">
                Settore
              </label>
              <select
                id="niche-sector-filter"
                value={sector}
                onChange={(e) => setSector(e.target.value as SectorCategory)}
                className="px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:border-[#1D4ED8]"
              >
                {SECTORS.map((s) => (
                  <option key={s} value={s}>
                    Settore: {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="niche-comp-filter" className="sr-only">
                Concorrenza
              </label>
              <select
                id="niche-comp-filter"
                value={competition}
                onChange={(e) =>
                  setCompetition(e.target.value as CompetitionLevel | 'Tutte')
                }
                className="px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:border-[#1D4ED8]"
              >
                <option value="Tutte">Concorrenza: Tutte</option>
                <option value="Bassa">Concorrenza: Bassa</option>
                <option value="Media">Concorrenza: Media</option>
                <option value="Alta">Concorrenza: Alta</option>
              </select>
            </div>

            <div>
              <label htmlFor="niche-sort-select" className="sr-only">
                Ordina per
              </label>
              <select
                id="niche-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as NicheSortField)}
                className="px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:border-[#1D4ED8]"
              >
                <option value="growth">Ordina: Crescita ricerche</option>
                <option value="competition">Ordina: Minor concorrenza</option>
                <option value="name">Ordina: Nome A–Z</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <label htmlFor="niche-search-input" className="sr-only">
                Filtra nicchie
              </label>
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="niche-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cerca nicchia, buyer o skill..."
                className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>
            <span className="text-xs text-slate-500 font-mono tabular-nums whitespace-nowrap shrink-0">
              {filteredNiches.length} risultati
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 min-w-0 border border-slate-200 rounded-xl overflow-hidden bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-[#F8F9FA] text-xs font-medium text-slate-500">
                    <th className="py-3 px-4">Nicchia / Opportunità</th>
                    <th className="py-3 px-3 text-right whitespace-nowrap">Ricerche YoY</th>
                    <th className="py-3 px-3 whitespace-nowrap">Concorrenza</th>
                    <th className="py-3 px-4 text-right whitespace-nowrap">Capitale</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {filteredNiches.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-10 px-4 text-center text-slate-500">
                        Nessuna nicchia trovata con questi criteri.
                      </td>
                    </tr>
                  ) : (
                    filteredNiches.map((niche) => {
                      const isSelected = activeNiche?.id === niche.id;
                      const compColor =
                        niche.competition === 'Bassa'
                          ? 'text-[#059669]'
                          : niche.competition === 'Media'
                            ? 'text-amber-700'
                            : 'text-red-700';

                      return (
                        <tr
                          key={niche.id}
                          className={`transition-colors ${
                            isSelected ? 'bg-[#1D4ED8]/[0.05]' : 'hover:bg-slate-50'
                          }`}
                        >
                          <td className="py-3 px-4">
                            <button
                              type="button"
                              onClick={() => setSelectedNicheId(niche.id)}
                              className="text-left w-full group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
                            >
                              <span
                                className={`block font-medium leading-snug ${
                                  isSelected
                                    ? 'text-[#1D4ED8]'
                                    : 'text-slate-900 group-hover:text-[#1D4ED8]'
                                }`}
                              >
                                {niche.name}
                              </span>
                              <span className="block text-xs text-slate-500 mt-0.5">
                                {niche.sector} · {niche.timeToFirstRevenue}
                              </span>
                            </button>
                          </td>
                          <td className="py-3 px-3 text-right font-mono tabular-nums font-medium text-[#059669] whitespace-nowrap">
                            {formatGrowthRate(niche.searchGrowthYoY)}
                          </td>
                          <td className={`py-3 px-3 text-xs font-medium whitespace-nowrap ${compColor}`}>
                            {niche.competition}
                          </td>
                          <td className="py-3 px-4 text-right font-mono tabular-nums text-xs text-slate-700 whitespace-nowrap">
                            {niche.capitalRequired}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5 min-w-0">
            {activeNiche ? (
              <div className="border border-slate-200 rounded-xl p-6 bg-[#F8F9FA]">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                  <span>{activeNiche.sector}</span>
                  <span className="font-mono tabular-nums text-[#059669] font-medium">
                    {formatGrowthRate(activeNiche.searchGrowthYoY)} ricerche YoY
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-slate-900 leading-snug mb-4">
                  {activeNiche.name}
                </h3>

                <div className="mb-5 pb-4 border-b border-slate-200">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span>Traiettoria interesse di ricerca (7 mesi)</span>
                    <span className="font-mono tabular-nums text-slate-700">
                      Indice {activeNiche.monthlySearchTrend[activeNiche.monthlySearchTrend.length - 1]}/100
                    </span>
                  </div>
                  {renderTrendChart(activeNiche)}
                </div>

                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="text-xs font-semibold text-slate-800">
                      Cosa chiede il mercato (Gap reale)
                    </dt>
                    <dd className="text-slate-600 mt-0.5 leading-relaxed">
                      {activeNiche.marketGap}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-semibold text-slate-800">
                      Cliente pagante ideale
                    </dt>
                    <dd className="text-slate-600 mt-0.5">{activeNiche.targetBuyer}</dd>
                  </div>

                  <div>
                    <dt className="text-xs font-semibold text-slate-800">
                      Mossa per entrare con vantaggio competitivo
                    </dt>
                    <dd className="text-slate-600 mt-0.5 leading-relaxed">
                      {activeNiche.entryAngle}
                    </dd>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-200">
                    <div>
                      <dt className="text-xs text-slate-500">Potenziale mensile</dt>
                      <dd className="font-mono tabular-nums text-sm font-semibold text-slate-900 mt-0.5">
                        {activeNiche.potentialMonthlyRevenue}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Tempo al 1° ricavo</dt>
                      <dd className="font-mono tabular-nums text-sm font-semibold text-slate-900 mt-0.5">
                        {activeNiche.timeToFirstRevenue}
                      </dd>
                    </div>
                  </div>

                  <div>
                    <dt className="text-xs text-slate-500 mb-1">Competenze chiave</dt>
                    <dd className="text-xs text-slate-700">
                      {activeNiche.recommendedSkills.join(' · ')}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => onSelectNicheForRoadmap(activeNiche)}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                >
                  <span>Costruisci Strategia su Questa Nicchia</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <div className="border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-500 bg-[#F8F9FA]">
                Seleziona una nicchia dalla tabella per analizzare domanda e angolo di ingresso.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
