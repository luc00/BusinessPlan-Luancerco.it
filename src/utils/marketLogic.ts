import {
  BudgetTier,
  BusinessPlanPillars,
  CompetitionLevel,
  DisasterRecoveryScenario,
  EmergingNiche,
  IdeaInput,
  IdeaValidationResult,
  MaintenanceRoutine,
  MarketingPlanningFlow,
  MarketNewsItem,
  PreventableObstacle,
  ProfileValidationResult,
  RoadmapPlan,
  SectorCategory,
  SimulationInput,
  SimulationMonthPoint,
  SimulationResult,
  SimulationScenario,
  UserProfileInput,
} from '../types/market';

export type NicheSortField = 'growth' | 'name' | 'competition';

export interface NicheFilterState {
  sector: SectorCategory;
  competition: CompetitionLevel | 'Tutte';
  searchQuery: string;
  sortBy: NicheSortField;
}

const COMPETITION_RANK: Record<CompetitionLevel, number> = {
  Bassa: 1,
  Media: 2,
  Alta: 3,
};

const BUDGET_ORDER: Record<BudgetTier, number> = {
  '€0 – €300': 1,
  '€300 – €1.500': 2,
  '€1.500 – €5.000': 3,
  '€5.000+': 4,
};

const SCENARIO_MULTIPLIER: Record<SimulationScenario, number> = {
  Conservativo: 0.75,
  Base: 1,
  Ottimistico: 1.35,
  'Stress Test (-35% Domanda)': 0.65,
};

const BUDGET_TO_SIM_COSTS: Record<
  BudgetTier,
  { initialSetupCostEur: number; monthlyMarketingBudgetEur: number; monthlyFixedCostsEur: number }
> = {
  '€0 – €300': {
    initialSetupCostEur: 250,
    monthlyMarketingBudgetEur: 120,
    monthlyFixedCostsEur: 80,
  },
  '€300 – €1.500': {
    initialSetupCostEur: 900,
    monthlyMarketingBudgetEur: 300,
    monthlyFixedCostsEur: 180,
  },
  '€1.500 – €5.000': {
    initialSetupCostEur: 2800,
    monthlyMarketingBudgetEur: 650,
    monthlyFixedCostsEur: 350,
  },
  '€5.000+': {
    initialSetupCostEur: 5500,
    monthlyMarketingBudgetEur: 1200,
    monthlyFixedCostsEur: 700,
  },
};

export function runBusinessSimulation(input: SimulationInput): SimulationResult {
  const safePrice = Math.max(20, Math.round(input.averagePriceEur));
  const safeClients = Math.max(1, Math.round(input.targetMonthlyClients));
  const safeMarketing = Math.max(0, Math.round(input.monthlyMarketingBudgetEur));
  const safeFixed = Math.max(0, Math.round(input.monthlyFixedCostsEur));
  const safeSetup = Math.max(0, Math.round(input.initialSetupCostEur));
  const multiplier = SCENARIO_MULTIPLIER[input.scenario] ?? 1;

  const effectiveClientsAtScale = Math.max(1, Math.round(safeClients * multiplier));
  const monthlyRevenueAtScale = effectiveClientsAtScale * safePrice;
  const monthlyTotalCost = safeMarketing + safeFixed;
  const monthlyNetMargin = monthlyRevenueAtScale - monthlyTotalCost;

  const breakEvenClientsPerMonth =
    safePrice > 0 ? Math.ceil(monthlyTotalCost / safePrice) : null;

  // Ramp-up curve across 6 months (from initial traction to full scale)
  const rampWeights = [0.35, 0.55, 0.75, 0.9, 1.0, 1.05];
  const timeline: SimulationMonthPoint[] = [];
  let cumulativeCash = -safeSetup;
  let sixMonthRevenue = 0;
  let sixMonthNetProfit = -safeSetup;

  for (let idx = 0; idx < 6; idx++) {
    const month = idx + 1;
    const monthClients = Math.max(
      1,
      Math.round(effectiveClientsAtScale * rampWeights[idx])
    );
    const revenueEur = monthClients * safePrice;
    const totalCostsEur = monthlyTotalCost;
    const netProfitEur = revenueEur - totalCostsEur;

    cumulativeCash += netProfitEur;
    sixMonthRevenue += revenueEur;
    sixMonthNetProfit += netProfitEur;

    timeline.push({
      month,
      label: `Mese ${month}`,
      clients: monthClients,
      revenueEur,
      totalCostsEur,
      netProfitEur,
      cumulativeCashEur: cumulativeCash,
    });
  }

  const totalInvestmentSixMonths = safeSetup + monthlyTotalCost * 6;
  const roiSixMonthsPercent =
    totalInvestmentSixMonths > 0
      ? Math.round((sixMonthNetProfit / totalInvestmentSixMonths) * 100)
      : 0;

  return {
    effectiveClientsAtScale,
    monthlyRevenueAtScale,
    monthlyTotalCost,
    monthlyNetMargin,
    breakEvenClientsPerMonth,
    sixMonthRevenue,
    sixMonthNetProfit,
    roiSixMonthsPercent,
    timeline,
  };
}

export function buildStrategicDefaults(params: {
  title: string;
  targetCustomer: string;
  budget: BudgetTier;
  demandEvidence: string;
  specializationFocus: string;
  competitiveAdvantage: string;
  timeToFirstRevenue: string;
  sectorHint?: string;
}): {
  businessPlanPillars: BusinessPlanPillars;
  marketingPlanning: MarketingPlanningFlow;
  disasterRecovery: DisasterRecoveryScenario[];
  maintenancePlan: MaintenanceRoutine[];
  preventableObstacles: PreventableObstacle[];
  defaultSimulation: SimulationInput;
} {
  const budgetCost = BUDGET_TO_SIM_COSTS[params.budget];
  const isHighTicket =
    params.sectorHint === 'Servizi B2B' ||
    params.sectorHint === 'AI & Automazione' ||
    params.targetCustomer.toLowerCase().includes('b2b') ||
    params.targetCustomer.toLowerCase().includes('aziend') ||
    params.targetCustomer.toLowerCase().includes('studi');

  const defaultSimulation: SimulationInput = {
    averagePriceEur: isHighTicket ? 650 : 120,
    targetMonthlyClients: isHighTicket ? 6 : 28,
    monthlyMarketingBudgetEur: budgetCost.monthlyMarketingBudgetEur,
    monthlyFixedCostsEur: budgetCost.monthlyFixedCostsEur,
    initialSetupCostEur: budgetCost.initialSetupCostEur,
    scenario: 'Base',
  };

  const businessPlanPillars: BusinessPlanPillars = {
    goals: `Raggiungere i primi 3 clienti paganti entro ${params.timeToFirstRevenue} e consolidare un margine mensile positivo entro il 4° mese.`,
    marketing: `Acquisizione mirata per ${params.targetCustomer} tramite sito web ufficiale orientato alla conversione, outreach diretto e contenuti ad alto intento.`,
    competitor: `I concorrenti generalisti vendono a ore o a listino basso; tu entri con posizionamento verticale su "${params.title}" e promessa misurabile.`,
    finance: `Capitale iniziale contenuto (${params.budget}), struttura snella a costi fissi ridotti e validazione del prezzo prima di scalare gli investimenti.`,
    strategy: `${params.specializationFocus} ${params.competitiveAdvantage}`,
    timeline: `Giorni 1–30 validazione e offerta pilota; Giorni 31–60 lancio sito e primi contratti; Giorni 61–90 automatizzazione e crescita ricorrente.`,
    operations: `Flusso standardizzato: acquisizione contatto dal sito -> diagnosi rapida in 20 minuti -> erogazione su checklist -> raccolta testimonianza.`,
    team: `Fase iniziale snella gestita dal founder su vendite ed erogazione chiave; outsourcing selettivo per web design/automazioni non core.`,
  };

  const marketingPlanning: MarketingPlanningFlow = {
    definizioneObiettivi: `Generare almeno 12–18 richieste qualificate al mese da ${params.targetCustomer}, convertendo il 20–25% in clienti attivi nei primi 90 giorni.`,
    ricercheMercato: params.demandEvidence,
    puntiDiForza: [
      'Posizionamento iper-specifico senza dispersione su mercati generalisti',
      'Struttura snella a bassi costi fissi capace di adattarsi velocemente ai feedback',
      'Offerta orientata al risultato concreto anziché al semplice elenco di servizi',
    ],
    puntiDiDebolezza: [
      'Assenza iniziale di storicità e casi studio pubblici (da colmare con offerte pilota)',
      'Capacità operativa concentrata sul founder nella fase di avvio',
      'Visibilità organica da costruire da zero tramite sito web autorevole e traffico mirato',
    ],
    strategieMarketing: `1) Posizionamento chiaro sul sito web con promessa verticale; 2) Contatto diretto verso i primi 20 prospect in target con audit gratuito; 3) Contenuti e casi studio reali su ricerche ad alta intenzione.`,
    definizioneBudget: `Budget iniziale ${params.budget}: ~55% su presenza web e strumenti essenziali di conversione, ~30% su test di acquisizione mirati, ~15% come riserva operativa di sicurezza.`,
  };

  const disasterRecovery: DisasterRecoveryScenario[] = [
    {
      id: 'dr-traffic',
      scenario: 'Crollo improvviso dei lead o blocco canale pubblicitario',
      trigger: 'Meno di 3 richieste qualificate per 14 giorni consecutivi o sospensione account adv.',
      impactLevel: 'Alto',
      immediateRecovery:
        'Attivazione entro 24h del canale secondario (outreach diretto su database prospect + partner locali) e redirect campagne sulla landing page proprietaria.',
      preventiveBackup:
        'Non dipendere mai da un solo social o piattaforma: mantenere sempre un sito web proprietario e una lista email/contatti esportabile.',
    },
    {
      id: 'dr-tech',
      scenario: 'Fermo fornitore chiave, software critico o downtime sito',
      trigger: 'Interruzione del sito web, CRM o strumento di consegna superiore a 2 ore lavorative.',
      impactLevel: 'Alto',
      immediateRecovery:
        'Ripristino da backup automatico settimanale entro 4 ore, passaggio a modulo di contatto/prenotazione di emergenza e notifica trasparente ai clienti attivi.',
      preventiveBackup:
        'Backup automatici fuori sede ogni settimana, dominio di proprietà esclusiva e checklist alternative per erogare manualmente i primi 5 ordini.',
    },
    {
      id: 'dr-cashflow',
      scenario: 'Ritardo pagamenti o sforamento del budget iniziale',
      trigger: 'Cassa disponibile sotto i 45 giorni di costi fissi operativi.',
      impactLevel: 'Medio',
      immediateRecovery:
        'Congelamento immediato spese non essenziali e lancio offerta sprint prepagata (sconto 15% per saldo anticipato o pacchetto trimestrale) verso clienti caldi.',
      preventiveBackup:
        'Richiedere sempre acconto del 40–50% all’avvio o abbonamento automatico con carta e tenere almeno il 15% del budget come fondo cuscinetto.',
    },
  ];

  const maintenancePlan: MaintenanceRoutine[] = [
    {
      cadence: 'Settimanale',
      focus: 'Controllo acquisizione, conversioni e consegne attive',
      actions: [
        'Verifica tasso di risposta alle offerte e aggiornamento pipeline contatti',
        'Controllo funzionamento form di contatto, velocità del sito e tracciamento visite',
        'Follow-up entro 48h su ogni preventivo o richiesta ricevuta',
      ],
    },
    {
      cadence: 'Mensile',
      focus: 'Margini reali, fidelizzazione e aggiornamento offerta',
      actions: [
        'Confronto tra ricavi/costi effettivi e simulazione economica prevista',
        'Raccolta di 1 nuova recensione o caso studio misurabile dai clienti soddisfatti',
        'Eliminazione di attività o canali che generano contatti a bassa qualità',
      ],
    },
    {
      cadence: 'Trimestrale',
      focus: 'Difesa competitiva, prezzi e backup sistemi',
      actions: [
        'Revisione posizionamento rispetto ai nuovi concorrenti e aumento graduale del listino',
        'Test di ripristino backup di sito web, dati clienti e procedure operative',
        'Standardizzazione delle attività ripetitive tramite automazioni o collaboratori',
      ],
    },
  ];

  const preventableObstacles: PreventableObstacle[] = [
    {
      id: 'obs-no-website',
      obstacle: 'Partire senza un sito web credibile affidandosi solo ai social',
      severity: 'Alta',
      earlySignal:
        'I potenziali clienti chiedono rassicurazioni continue sul prezzo o spariscono dopo il primo contatto.',
      preventionAction:
        'Pubblica subito una casa digitale chiara con offerta, metodo e prova sociale prima di investire in pubblicità.',
    },
    {
      id: 'obs-broad-target',
      obstacle: 'Target troppo generico (“vendo a tutti”) che scatena guerra dei prezzi',
      severity: 'Alta',
      earlySignal:
        'Obiezioni frequenti sul costo e difficoltà a spiegare in 10 secondi perché scegliere te.',
      preventionAction:
        `Restringi la comunicazione su un bisogno preciso di ${params.targetCustomer} con risultato misurabile.`,
    },
    {
      id: 'obs-overbuild',
      obstacle: 'Costruire strumenti o magazzino complessi prima di validare la domanda',
      severity: 'Media',
      earlySignal:
        'Settimane di preparazione tecnica senza aver parlato con almeno 10 potenziali acquirenti.',
      preventionAction:
        'Vendi prima una versione pilota snella entro 14–21 giorni e finanzia le migliorie con i primi incassi.',
    },
    {
      id: 'obs-single-channel',
      obstacle: 'Dipendenza totale dal passaparola o da un unico algoritmo',
      severity: 'Media',
      earlySignal:
        'Settimane piene alternate a settimane completamente vuote di nuove richieste.',
      preventionAction:
        'Combina traffico da ricerche (SEO/sito web) con una routine fissa di contatti diretti settimanali.',
    },
  ];

  return {
    businessPlanPillars,
    marketingPlanning,
    disasterRecovery,
    maintenancePlan,
    preventableObstacles,
    defaultSimulation,
  };
}

export function filterAndSortNiches(
  niches: EmergingNiche[],
  filters: NicheFilterState
): EmergingNiche[] {
  const normalizedQuery = filters.searchQuery.trim().toLowerCase();

  const filtered = niches.filter((niche) => {
    if (filters.sector !== 'Tutte' && niche.sector !== filters.sector) {
      return false;
    }
    if (
      filters.competition !== 'Tutte' &&
      niche.competition !== filters.competition
    ) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const searchableText = [
        niche.name,
        niche.sector,
        niche.marketGap,
        niche.targetBuyer,
        ...niche.recommendedSkills,
      ]
        .join(' ')
        .toLowerCase();

      if (!searchableText.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });

  return [...filtered].sort((a, b) => {
    if (filters.sortBy === 'growth') {
      return b.searchGrowthYoY - a.searchGrowthYoY;
    }
    if (filters.sortBy === 'competition') {
      return COMPETITION_RANK[a.competition] - COMPETITION_RANK[b.competition];
    }
    return a.name.localeCompare(b.name, 'it');
  });
}

export function rankNichesForProfile(
  niches: EmergingNiche[],
  profile: UserProfileInput
): EmergingNiche[] {
  const userBudgetRank = BUDGET_ORDER[profile.budget];
  const keywords = profile.skills
    .toLowerCase()
    .split(/[\s,;.:]+/)
    .filter((w) => w.length >= 3);

  return [...niches]
    .map((niche) => {
      let score = niche.searchGrowthYoY / 20;
      const nicheBudgetRank = BUDGET_ORDER[niche.capitalRequired];

      if (nicheBudgetRank <= userBudgetRank) {
        score += 25;
      } else {
        score -= (nicheBudgetRank - userBudgetRank) * 18;
      }

      if (niche.competition === 'Bassa') {
        score += 15;
      } else if (niche.competition === 'Media') {
        score += 5;
      }

      if (
        profile.goal === 'Asset scalabile (Micro-SaaS o Prodotto)' &&
        (niche.sector === 'Micro-SaaS' || niche.sector === 'E-commerce Nicchia')
      ) {
        score += 18;
      } else if (
        profile.goal === 'Consulenza ad alto margine' &&
        (niche.sector === 'Servizi B2B' || niche.sector === 'AI & Automazione')
      ) {
        score += 18;
      }

      const haystack = [
        niche.name,
        niche.sector,
        niche.marketGap,
        niche.targetBuyer,
        ...niche.recommendedSkills,
      ]
        .join(' ')
        .toLowerCase();

      for (const word of keywords) {
        if (haystack.includes(word)) {
          score += 12;
        }
      }

      return { niche, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.niche);
}

export function filterNewsItems(
  items: MarketNewsItem[],
  category: SectorCategory,
  searchQuery: string
): MarketNewsItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return items.filter((item) => {
    if (category !== 'Tutte' && item.category !== category) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const text = [
        item.title,
        item.summary,
        item.businessTakeaway,
        item.demandSignal,
      ]
        .join(' ')
        .toLowerCase();
      if (!text.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });
}

export function validateProfileInput(
  input: UserProfileInput
): ProfileValidationResult {
  const errors: ProfileValidationResult['errors'] = {};
  const trimmedSkills = input.skills.trim();

  if (trimmedSkills.length < 4) {
    errors.skills =
      'Inserisci almeno una competenza, esperienza o area di interesse (minimo 4 caratteri).';
  } else if (trimmedSkills.length > 400) {
    errors.skills =
      'Descrivi competenze e interessi in massimo 400 caratteri.';
  }

  if (input.nicheFocus.trim().length > 160) {
    errors.nicheFocus =
      'Il focus sulla nicchia non può superare 160 caratteri.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateIdeaInput(input: IdeaInput): IdeaValidationResult {
  const errors: IdeaValidationResult['errors'] = {};
  const trimmed = input.ideaText.trim();

  if (trimmed.length < 5) {
    errors.ideaText =
      'Descrivi la tua idea di business in almeno 5 caratteri per analizzare la domanda di mercato.';
  } else if (trimmed.length > 400) {
    errors.ideaText = 'La descrizione dell’idea non può superare 400 caratteri.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildBlueprintFromNiche(
  niche: EmergingNiche,
  profile: UserProfileInput
): RoadmapPlan {
  const specializationFocus = `${niche.entryAngle} Focus verticale su ${niche.targetBuyer}.`;
  const competitiveAdvantage = `Mercato con crescita ricerche ${formatGrowthRate(niche.searchGrowthYoY)} e concorrenza ${niche.competition.toLowerCase()}: specializzarti su questo segmento ti permette di evitare la guerra dei prezzi.`;
  const marketDemandEvidence = `${niche.marketGap} (Crescita domanda YoY: ${formatGrowthRate(niche.searchGrowthYoY)}).`;

  const strategicDefaults = buildStrategicDefaults({
    title: niche.name,
    targetCustomer: niche.targetBuyer,
    budget: profile.budget,
    demandEvidence: marketDemandEvidence,
    specializationFocus,
    competitiveAdvantage,
    timeToFirstRevenue: niche.timeToFirstRevenue,
    sectorHint: niche.sector,
  });

  return {
    id: `plan-${niche.id}-${Date.now()}`,
    createdAt: new Date().toLocaleDateString('it-IT', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }),
    profile,
    recommendedBusinessTitle: niche.name,
    specializationFocus,
    competitiveAdvantage,
    marketDemandEvidence,
    targetCustomer: niche.targetBuyer,
    monetizationModel: `Potenziale stimato ${niche.potentialMonthlyRevenue} con capitale iniziale ${niche.capitalRequired}.`,
    estimatedTimeToFirstRevenue: niche.timeToFirstRevenue,
    firstFiveActions: [
      `Mappa 15 potenziali clienti reali nel segmento: ${niche.targetBuyer}.`,
      `Prepara un caso studio dimostrativo o prototipo leggero focalizzato sul problema: ${niche.marketGap.slice(0, 90)}...`,
      niche.entryAngle,
      'Raccogli 3 feedback diretti prima di investire in strumenti complessi.',
      'Lancia una presenza web autorevole con offerta chiara, prova sociale e presa appuntamenti.',
    ],
    phases: [
      {
        phaseTitle: 'Fase 1 · Validazione e Posizionamento',
        timeframe: 'Giorni 1–30',
        objective: 'Confermare la disponibilità a pagare dei primi clienti reali.',
        milestones: [
          {
            id: `ms-${niche.id}-1`,
            title: 'Definizione offerta verticale chiavi in mano',
            detail: `Proposta centrata su ${niche.targetBuyer} con promessa misurabile.`,
            completed: false,
          },
          {
            id: `ms-${niche.id}-2`,
            title: 'Prime 15 conversazioni o audit gratuiti',
            detail: niche.entryAngle,
            completed: false,
          },
        ],
      },
      {
        phaseTitle: 'Fase 2 · Lancio Sito & Primi Clienti',
        timeframe: 'Giorni 31–60',
        objective: 'Convertire l’interesse in contratti o ordini ricorrenti.',
        milestones: [
          {
            id: `ms-${niche.id}-3`,
            title: 'Pubblicazione sito web professionale e funnel di contatto',
            detail: 'Landing page dedicata alla nicchia per trasformare visite e ricerche in richieste.',
            completed: false,
          },
          {
            id: `ms-${niche.id}-4`,
            title: 'Chiusura primi 2–3 clienti paganti',
            detail: `Obiettivo finestra ricavo: ${niche.timeToFirstRevenue}.`,
            completed: false,
          },
        ],
      },
      {
        phaseTitle: 'Fase 3 · Consolidamento e Scala',
        timeframe: 'Giorni 61–90',
        objective: 'Trasformare i risultati iniziali in vantaggio competitivo stabile.',
        milestones: [
          {
            id: `ms-${niche.id}-5`,
            title: 'Pubblicazione casi studio con numeri verificabili',
            detail: 'Rafforza la fiducia e riduce i tempi di chiusura.',
            completed: false,
          },
        ],
      },
    ],
    ...strategicDefaults,
    sources: [],
  };
}

export function buildExecutionFrameworkFromIdea(input: IdeaInput): RoadmapPlan {
  const cleanIdea = input.ideaText.trim();
  const specializationFocus = `Riduci il raggio d'azione su un sottogruppo specifico di ${input.targetAudience.toLowerCase()} con un bisogno urgente e misurabile.`;
  const competitiveAdvantage =
    'Entrare con un posizionamento verticale chiaro, una pagina di presentazione credibile e una prova rapida elimina il confronto sul prezzo con i concorrenti generalisti.';
  const marketDemandEvidence =
    'Analisi della domanda strutturata su intenti di ricerca reali, problemi urgenti del target e disponibilità alla spesa.';

  const strategicDefaults = buildStrategicDefaults({
    title: cleanIdea,
    targetCustomer: input.targetAudience,
    budget: input.budget,
    demandEvidence: marketDemandEvidence,
    specializationFocus,
    competitiveAdvantage,
    timeToFirstRevenue: '21–45 giorni',
  });

  return {
    id: `idea-plan-${Date.now()}`,
    createdAt: new Date().toLocaleDateString('it-IT', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }),
    profile: {
      skills: cleanIdea,
      budget: input.budget,
      weeklyHours: '10–20 ore/settimana',
      goal: 'Primo reddito rapido (30–60 gg)',
      nicheFocus: cleanIdea,
    },
    recommendedBusinessTitle: cleanIdea,
    specializationFocus,
    competitiveAdvantage,
    marketDemandEvidence,
    targetCustomer: input.targetAudience,
    monetizationModel: `Offerta pilota iniziale compatibile con budget ${input.budget}, seguita da formula ricorrente o pacchetto premium.`,
    estimatedTimeToFirstRevenue: '21–45 giorni',
    firstFiveActions: [
      `Scrivi in una frase il problema esatto che "${cleanIdea}" risolve per ${input.targetAudience}.`,
      'Individua 10 potenziali clienti reali e verifica se stanno già pagando per soluzioni alternative.',
      'Prepara un’offerta pilota semplice con un risultato concreto entro 14 giorni.',
      'Raccogli il primo feedback pagante prima di complicare il prodotto o i costi fissi.',
      'Costruisci una casa digitale autorevole (sito web) per presentare l’offerta e ricevere contatti qualificati.',
    ],
    phases: [
      {
        phaseTitle: 'Passo 1 · Validazione Domanda Reale',
        timeframe: 'Settimane 1–2',
        objective: 'Confermare il problema urgente prima di spendere budget.',
        milestones: [
          {
            id: 'idea-ms-1',
            title: '10 interviste o verifiche con potenziali acquirenti',
            detail: 'Chiedi quanto costa loro oggi non avere una soluzione.',
            completed: false,
          },
          {
            id: 'idea-ms-2',
            title: 'Definizione offerta pilota e prezzo chiaro',
            detail: 'Una sola promessa forte, facile da capire in 10 secondi.',
            completed: false,
          },
        ],
      },
      {
        phaseTitle: 'Passo 2 · Infrastruttura Digitale & Lancio',
        timeframe: 'Settimane 3–5',
        objective: 'Rendere l’idea trovabile, credibile e acquistabile online.',
        milestones: [
          {
            id: 'idea-ms-3',
            title: 'Creazione del sito web ufficiale del business',
            detail: 'Senza sito nessun cliente B2B o B2C ti percepisce come realtà affidabile.',
            completed: false,
          },
          {
            id: 'idea-ms-4',
            title: 'Acquisizione primi 3 clienti o pre-ordini',
            detail: 'Usa testimonianze reali per rafforzare il posizionamento.',
            completed: false,
          },
        ],
      },
      {
        phaseTitle: 'Passo 3 · Ripetibilità e Crescita',
        timeframe: 'Settimane 6–12',
        objective: 'Ottimizzare acquisizione e margini.',
        milestones: [
          {
            id: 'idea-ms-5',
            title: 'Standardizzazione della consegna e referral',
            detail: 'Trasforma ogni cliente soddisfatto in nuovo passaparola e casi studio.',
            completed: false,
          },
        ],
      },
    ],
    ...strategicDefaults,
    sources: [],
  };
}

export function calculateRoadmapProgress(plan: RoadmapPlan): {
  completedCount: number;
  totalCount: number;
  percentage: number;
} {
  let completedCount = 0;
  let totalCount = 0;

  for (const phase of plan.phases) {
    for (const milestone of phase.milestones) {
      totalCount += 1;
      if (milestone.completed) {
        completedCount += 1;
      }
    }
  }

  const percentage =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  return { completedCount, totalCount, percentage };
}

export function formatGrowthRate(growthPercent: number): string {
  const rounded = Math.round(growthPercent);
  return rounded >= 0 ? `+${rounded}%` : `${rounded}%`;
}

export function extractJsonFromModelText<T>(rawText: string): T | null {
  if (!rawText || typeof rawText !== 'string') {
    return null;
  }

  const fencedMatch = rawText.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fencedMatch ? fencedMatch[1].trim() : rawText.trim();

  try {
    return JSON.parse(candidate) as T;
  } catch {
    const firstBrace = candidate.indexOf('{');
    const firstBracket = candidate.indexOf('[');
    let startIdx = -1;
    let endIdx = -1;

    if (
      firstBrace !== -1 &&
      (firstBracket === -1 || firstBrace < firstBracket)
    ) {
      startIdx = firstBrace;
      endIdx = candidate.lastIndexOf('}');
    } else if (firstBracket !== -1) {
      startIdx = firstBracket;
      endIdx = candidate.lastIndexOf(']');
    }

    if (startIdx !== -1 && endIdx > startIdx) {
      try {
        return JSON.parse(candidate.slice(startIdx, endIdx + 1)) as T;
      } catch {
        return null;
      }
    }
    return null;
  }
}

export function buildPlanMarkdown(
  plan: RoadmapPlan,
  simInput?: SimulationInput
): string {
  const progress = calculateRoadmapProgress(plan);
  const sim = runBusinessSimulation(simInput ?? plan.defaultSimulation);

  const lines: string[] = [
    `# Business Plan & Strategia: ${plan.recommendedBusinessTitle}`,
    '',
    `**Specializzazione chiave:** ${plan.specializationFocus}`,
    `**Vantaggio competitivo:** ${plan.competitiveAdvantage}`,
    `**Target ideale:** ${plan.targetCustomer}`,
    `**Modello di monetizzazione:** ${plan.monetizationModel}`,
    `**Stima al primo ricavo:** ${plan.estimatedTimeToFirstRevenue}`,
    `**Avanzamento checklist:** ${progress.completedCount}/${progress.totalCount} (${progress.percentage}%)`,
    '',
    '## 1. Business Plan (8 Pilastri)',
    `- **Goals (Obiettivi):** ${plan.businessPlanPillars.goals}`,
    `- **Marketing:** ${plan.businessPlanPillars.marketing}`,
    `- **Competitor:** ${plan.businessPlanPillars.competitor}`,
    `- **Finance:** ${plan.businessPlanPillars.finance}`,
    `- **Strategy:** ${plan.businessPlanPillars.strategy}`,
    `- **Timeline:** ${plan.businessPlanPillars.timeline}`,
    `- **Operations:** ${plan.businessPlanPillars.operations}`,
    `- **Team:** ${plan.businessPlanPillars.team}`,
    '',
    '## 2. Pianificazione di Marketing (5 Fasi)',
    `1. **Definizione degli Obiettivi:** ${plan.marketingPlanning.definizioneObiettivi}`,
    `2. **Ricerche di Mercato:** ${plan.marketingPlanning.ricercheMercato}`,
    '3. **Valutazione Punti di Forza e Debolezza:**',
    ...plan.marketingPlanning.puntiDiForza.map((s) => `   - Forza: ${s}`),
    ...plan.marketingPlanning.puntiDiDebolezza.map((w) => `   - Debolezza: ${w}`),
    `4. **Strategie di Marketing:** ${plan.marketingPlanning.strategieMarketing}`,
    `5. **Definizione dei Budget:** ${plan.marketingPlanning.definizioneBudget}`,
    '',
    '## 3. Simulazione Economica (Scenario ' + (simInput ?? plan.defaultSimulation).scenario + ')',
    `- Ricavo mensile a regime: €${sim.monthlyRevenueAtScale}`,
    `- Costi mensili totali: €${sim.monthlyTotalCost}`,
    `- Margine netto mensile: €${sim.monthlyNetMargin}`,
    `- Break-even: ${sim.breakEvenClientsPerMonth ?? 'N/A'} clienti/mese`,
    `- Profitto netto cumulato 6 mesi: €${sim.sixMonthNetProfit} (ROI ${sim.roiSixMonthsPercent}%)`,
    '',
    '## 4. Disaster Recovery & Continuità Operativa',
    ...plan.disasterRecovery.flatMap((dr) => [
      `### ${dr.scenario} (Impatto ${dr.impactLevel})`,
      `- **Trigger:** ${dr.trigger}`,
      `- **Ripristino immediato:** ${dr.immediateRecovery}`,
      `- **Backup preventivo:** ${dr.preventiveBackup}`,
      '',
    ]),
    '## 5. Piano di Mantenimento Post-Lancio',
    ...plan.maintenancePlan.flatMap((m) => [
      `### Cadenza ${m.cadence} · ${m.focus}`,
      ...m.actions.map((a) => `- ${a}`),
      '',
    ]),
    '## 6. Possibili Ostacoli da Prevenire',
    ...plan.preventableObstacles.map(
      (o) =>
        `- **[${o.severity}] ${o.obstacle}** — Segnale: ${o.earlySignal} | Prevenzione: ${o.preventionAction}`
    ),
    '',
    '## 7. Prime 5 mosse immediate & Roadmap operativa',
    ...plan.firstFiveActions.map((act, idx) => `${idx + 1}. ${act}`),
    '',
  ];

  for (const phase of plan.phases) {
    lines.push(`### ${phase.phaseTitle} (${phase.timeframe})`);
    lines.push(`Obiettivo: ${phase.objective}`);
    for (const m of phase.milestones) {
      lines.push(`- [${m.completed ? 'x' : ' '}] **${m.title}**: ${m.detail}`);
    }
    lines.push('');
  }

  lines.push('---');
  lines.push('Prossimo passo: Bene, ma un business non si può iniziare senza un sito — https://luancerco.it');

  if (plan.sources.length > 0) {
    lines.push('');
    lines.push('## Fonti di mercato verificate');
    for (const src of plan.sources) {
      lines.push(`- [${src.title}](${src.url})`);
    }
  }

  return lines.join('\n');
}
