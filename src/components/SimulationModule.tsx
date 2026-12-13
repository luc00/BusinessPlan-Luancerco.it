import { SimulationInput, SimulationScenario } from '../types/market';
import { runBusinessSimulation } from '../utils/marketLogic';

interface SimulationModuleProps {
  simInput: SimulationInput;
  onChangeSimInput: (next: SimulationInput) => void;
}

const SCENARIOS: SimulationScenario[] = [
  'Conservativo',
  'Base',
  'Ottimistico',
  'Stress Test (-35% Domanda)',
];

function formatEur(value: number): string {
  const sign = value < 0 ? '-' : '';
  return `${sign}€${Math.abs(Math.round(value)).toLocaleString('it-IT')}`;
}

export function SimulationModule({
  simInput,
  onChangeSimInput,
}: SimulationModuleProps) {
  const result = runBusinessSimulation(simInput);
  const maxRevenue = Math.max(
    100,
    ...result.timeline.map((pt) => Math.max(pt.revenueEur, pt.totalCostsEur))
  );

  return (
    <div className="space-y-7">
      <div className="space-y-3">
        <div>
          <h2 className="text-base font-semibold text-[#141A17]">
            Simulazione Economica, Break-Even &amp; Stress Test a 6 Mesi
          </h2>
          <p className="text-xs text-[#4A5D52] mt-0.5">
            Regola prezzi, clienti e costi per testare la tenuta del business anche in scenario di calo della domanda.
          </p>
        </div>

        <div
          role="group"
          aria-label="Seleziona scenario di simulazione"
          className="inline-flex flex-wrap gap-1.5 bg-[#F4F8F5] p-1 rounded-xl border border-[#D5E2DA]"
        >
          {SCENARIOS.map((sc) => {
            const active = simInput.scenario === sc;
            return (
              <button
                key={sc}
                type="button"
                onClick={() => onChangeSimInput({ ...simInput, scenario: sc })}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#141A17] text-white'
                    : 'text-[#4A5D52] hover:text-[#141A17]'
                }`}
              >
                {sc}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 py-4 border-y border-[#E7EFEA]">
        <div>
          <p className="text-xs text-[#4A5D52] mb-1">Ricavo mensile a regime</p>
          <p className="text-xl font-semibold font-mono tabular-nums text-[#141A17]">
            {formatEur(result.monthlyRevenueAtScale)}
          </p>
          <p className="text-[11px] font-mono tabular-nums text-[#4A5D52] mt-0.5">
            {result.effectiveClientsAtScale}{' '}
            {result.effectiveClientsAtScale === 1 ? 'cliente' : 'clienti'}/mese
          </p>
        </div>

        <div>
          <p className="text-xs text-[#4A5D52] mb-1">Margine netto mensile</p>
          <p
            className={`text-xl font-semibold font-mono tabular-nums ${
              result.monthlyNetMargin >= 0 ? 'text-[#1E5631]' : 'text-red-700'
            }`}
          >
            {formatEur(result.monthlyNetMargin)}
          </p>
          <p className="text-[11px] font-mono tabular-nums text-[#4A5D52] mt-0.5">
            Costi: {formatEur(result.monthlyTotalCost)}/mese
          </p>
        </div>

        <div>
          <p className="text-xs text-[#4A5D52] mb-1">Punto di pareggio</p>
          <p className="text-xl font-semibold font-mono tabular-nums text-[#141A17]">
            {result.breakEvenClientsPerMonth ?? '—'}{' '}
            {result.breakEvenClientsPerMonth === 1 ? 'cliente' : 'clienti'}
          </p>
          <p className="text-[11px] text-[#4A5D52] mt-0.5">
            Soglia minima mensile
          </p>
        </div>

        <div>
          <p className="text-xs text-[#4A5D52] mb-1">Profitto netto 6 mesi</p>
          <p
            className={`text-xl font-semibold font-mono tabular-nums ${
              result.sixMonthNetProfit >= 0 ? 'text-[#1E5631]' : 'text-red-700'
            }`}
          >
            {formatEur(result.sixMonthNetProfit)}
          </p>
          <p className="text-[11px] font-mono tabular-nums text-[#4A5D52] mt-0.5">
            ROI stimato: {result.roiSixMonthsPercent}%
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="sim-price" className="font-semibold text-[#141A17]">
                Prezzo medio per cliente/ordine
              </label>
              <span className="font-mono tabular-nums font-semibold text-[#1E5631]">
                {formatEur(simInput.averagePriceEur)}
              </span>
            </div>
            <input
              id="sim-price"
              type="range"
              min={30}
              max={2500}
              step={10}
              value={simInput.averagePriceEur}
              onChange={(e) =>
                onChangeSimInput({
                  ...simInput,
                  averagePriceEur: Number(e.target.value),
                })
              }
              className="w-full accent-[#141A17] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="sim-clients" className="font-semibold text-[#141A17]">
                Clienti target al mese (scenario Base)
              </label>
              <span className="font-mono tabular-nums font-semibold text-[#1E5631]">
                {simInput.targetMonthlyClients}
              </span>
            </div>
            <input
              id="sim-clients"
              type="range"
              min={1}
              max={60}
              step={1}
              value={simInput.targetMonthlyClients}
              onChange={(e) =>
                onChangeSimInput({
                  ...simInput,
                  targetMonthlyClients: Number(e.target.value),
                })
              }
              className="w-full accent-[#141A17] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="sim-marketing" className="font-semibold text-[#141A17]">
                Budget marketing mensile
              </label>
              <span className="font-mono tabular-nums font-semibold text-[#141A17]">
                {formatEur(simInput.monthlyMarketingBudgetEur)}
              </span>
            </div>
            <input
              id="sim-marketing"
              type="range"
              min={0}
              max={3000}
              step={50}
              value={simInput.monthlyMarketingBudgetEur}
              onChange={(e) =>
                onChangeSimInput({
                  ...simInput,
                  monthlyMarketingBudgetEur: Number(e.target.value),
                })
              }
              className="w-full accent-[#141A17] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="sim-fixed" className="font-semibold text-[#141A17]">
                Costi operativi fissi mensili
              </label>
              <span className="font-mono tabular-nums font-semibold text-[#141A17]">
                {formatEur(simInput.monthlyFixedCostsEur)}
              </span>
            </div>
            <input
              id="sim-fixed"
              type="range"
              min={0}
              max={2500}
              step={10}
              value={simInput.monthlyFixedCostsEur}
              onChange={(e) =>
                onChangeSimInput({
                  ...simInput,
                  monthlyFixedCostsEur: Number(e.target.value),
                })
              }
              className="w-full accent-[#141A17] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="sim-setup" className="font-semibold text-[#141A17]">
                Investimento iniziale di avvio
              </label>
              <span className="font-mono tabular-nums font-semibold text-[#141A17]">
                {formatEur(simInput.initialSetupCostEur)}
              </span>
            </div>
            <input
              id="sim-setup"
              type="range"
              min={0}
              max={6000}
              step={50}
              value={simInput.initialSetupCostEur}
              onChange={(e) =>
                onChangeSimInput({
                  ...simInput,
                  initialSetupCostEur: Number(e.target.value),
                })
              }
              className="w-full accent-[#141A17] cursor-pointer"
            />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="bg-[#FAFDFB] border border-[#D5E2DA] rounded-xl p-4">
            <div className="flex items-center justify-between gap-2 mb-3">
              <p className="text-xs font-semibold text-[#141A17]">
                Proiezione Ricavi vs Costi (Primi 6 Mesi)
              </p>
              <span className="text-[11px] text-[#4A5D52]">
                Scenario: {simInput.scenario}
              </span>
            </div>

            <div className="grid grid-cols-6 gap-2 items-end h-36 pt-2">
              {result.timeline.map((point) => {
                const revH = Math.max(8, Math.round((point.revenueEur / maxRevenue) * 100));
                const costH = Math.max(6, Math.round((point.totalCostsEur / maxRevenue) * 100));
                return (
                  <div key={point.month} className="flex flex-col items-center h-full justify-end gap-1.5">
                    <div className="w-full flex items-end justify-center gap-1 flex-1">
                      <div
                        title={`Ricavi ${point.label}: ${formatEur(point.revenueEur)}`}
                        style={{ height: `${revH}%` }}
                        className="w-3 sm:w-4 bg-[#1E5631] rounded-t"
                      />
                      <div
                        title={`Costi ${point.label}: ${formatEur(point.totalCostsEur)}`}
                        style={{ height: `${costH}%` }}
                        className="w-3 sm:w-4 bg-[#C3D6CA] rounded-t"
                      />
                    </div>
                    <span className="text-[11px] font-mono tabular-nums text-[#4A5D52]">
                      M{point.month}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center gap-4 text-[11px] text-[#4A5D52] mt-3 pt-2 border-t border-[#E7EFEA]">
              <span>Verde scuro: Ricavi stimati</span>
              <span>Grigio salvia: Costi mensili</span>
            </div>
          </div>

          <div className="overflow-x-auto border border-[#D5E2DA] rounded-xl">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#F4F8F5] border-b border-[#D5E2DA] text-[#4A5D52]">
                  <th className="py-2.5 px-3 font-semibold">Periodo</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Clienti</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Ricavi</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Margine</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Cassa Cumulata</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7EFEA] bg-white">
                {result.timeline.map((pt) => (
                  <tr key={pt.month}>
                    <td className="py-2 px-3 font-medium text-[#141A17]">{pt.label}</td>
                    <td className="py-2 px-3 text-right font-mono tabular-nums text-[#4A5D52]">
                      {pt.clients}
                    </td>
                    <td className="py-2 px-3 text-right font-mono tabular-nums text-[#141A17]">
                      {formatEur(pt.revenueEur)}
                    </td>
                    <td
                      className={`py-2 px-3 text-right font-mono tabular-nums font-medium ${
                        pt.netProfitEur >= 0 ? 'text-[#1E5631]' : 'text-red-700'
                      }`}
                    >
                      {formatEur(pt.netProfitEur)}
                    </td>
                    <td
                      className={`py-2 px-3 text-right font-mono tabular-nums font-semibold ${
                        pt.cumulativeCashEur >= 0 ? 'text-[#141A17]' : 'text-[#8A4B08]'
                      }`}
                    >
                      {formatEur(pt.cumulativeCashEur)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
