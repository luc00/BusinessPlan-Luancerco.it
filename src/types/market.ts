export type SectorCategory =
  | 'Tutte'
  | 'AI & Automazione'
  | 'Micro-SaaS'
  | 'E-commerce Nicchia'
  | 'Servizi B2B'
  | 'Creator & Media';

export type CompetitionLevel = 'Bassa' | 'Media' | 'Alta';

export type BudgetTier =
  | '€0 – €300'
  | '€300 – €1.500'
  | '€1.500 – €5.000'
  | '€5.000+';

export type WeeklyCommitment =
  | '5–10 ore/settimana'
  | '10–20 ore/settimana'
  | '35+ ore/settimana (Full-time)';

export type PrimaryGoal =
  | 'Primo reddito rapido (30–60 gg)'
  | 'Asset scalabile (Micro-SaaS o Prodotto)'
  | 'Consulenza ad alto margine';

export type WizardPath = 'no-idea' | 'has-idea';

export interface GroundingSource {
  title: string;
  url: string;
}

export interface MarketNewsItem {
  id: string;
  title: string;
  category: Exclude<SectorCategory, 'Tutte'>;
  publishedAt: string;
  demandSignal: string;
  summary: string;
  businessTakeaway: string;
  monetizationAngle: string;
  sources?: GroundingSource[];
  isLiveGrounded?: boolean;
}

export interface EmergingNiche {
  id: string;
  name: string;
  sector: Exclude<SectorCategory, 'Tutte'>;
  searchGrowthYoY: number;
  monthlySearchTrend: number[];
  competition: CompetitionLevel;
  capitalRequired: BudgetTier;
  timeToFirstRevenue: string;
  potentialMonthlyRevenue: string;
  marketGap: string;
  targetBuyer: string;
  entryAngle: string;
  recommendedSkills: string[];
}

export interface UserProfileInput {
  skills: string;
  budget: BudgetTier;
  weeklyHours: WeeklyCommitment;
  goal: PrimaryGoal;
  nicheFocus: string;
}

export interface IdeaInput {
  ideaText: string;
  targetAudience: 'Privati (B2C)' | 'Aziende & Professionisti (B2B)' | 'Entrambi';
  budget: BudgetTier;
  experienceLevel: 'Parto da zero' | 'Ho già qualche cliente/competenza';
}

export interface ProfileValidationResult {
  valid: boolean;
  errors: {
    skills?: string;
    nicheFocus?: string;
  };
}

export interface IdeaValidationResult {
  valid: boolean;
  errors: {
    ideaText?: string;
  };
}

export interface RoadmapMilestone {
  id: string;
  title: string;
  detail: string;
  completed: boolean;
}

export interface RoadmapPhase {
  phaseTitle: string;
  timeframe: string;
  objective: string;
  milestones: RoadmapMilestone[];
}

export interface BusinessPlanPillars {
  goals: string;
  marketing: string;
  competitor: string;
  finance: string;
  strategy: string;
  timeline: string;
  operations: string;
  team: string;
}

export interface MarketingPlanningFlow {
  definizioneObiettivi: string;
  ricercheMercato: string;
  puntiDiForza: string[];
  puntiDiDebolezza: string[];
  strategieMarketing: string;
  definizioneBudget: string;
}

export interface DisasterRecoveryScenario {
  id: string;
  scenario: string;
  trigger: string;
  impactLevel: 'Alto' | 'Medio';
  immediateRecovery: string;
  preventiveBackup: string;
}

export interface MaintenanceRoutine {
  cadence: 'Settimanale' | 'Mensile' | 'Trimestrale';
  focus: string;
  actions: string[];
}

export interface PreventableObstacle {
  id: string;
  obstacle: string;
  severity: 'Alta' | 'Media';
  earlySignal: string;
  preventionAction: string;
}

export type SimulationScenario =
  | 'Conservativo'
  | 'Base'
  | 'Ottimistico'
  | 'Stress Test (-35% Domanda)';

export interface SimulationInput {
  averagePriceEur: number;
  targetMonthlyClients: number;
  monthlyMarketingBudgetEur: number;
  monthlyFixedCostsEur: number;
  initialSetupCostEur: number;
  scenario: SimulationScenario;
}

export interface SimulationMonthPoint {
  month: number;
  label: string;
  clients: number;
  revenueEur: number;
  totalCostsEur: number;
  netProfitEur: number;
  cumulativeCashEur: number;
}

export interface SimulationResult {
  effectiveClientsAtScale: number;
  monthlyRevenueAtScale: number;
  monthlyTotalCost: number;
  monthlyNetMargin: number;
  breakEvenClientsPerMonth: number | null;
  sixMonthRevenue: number;
  sixMonthNetProfit: number;
  roiSixMonthsPercent: number;
  timeline: SimulationMonthPoint[];
}

export interface RoadmapPlan {
  id: string;
  createdAt: string;
  profile: UserProfileInput;
  recommendedBusinessTitle: string;
  specializationFocus: string;
  competitiveAdvantage: string;
  marketDemandEvidence: string;
  targetCustomer: string;
  monetizationModel: string;
  estimatedTimeToFirstRevenue: string;
  firstFiveActions: string[];
  phases: RoadmapPhase[];
  businessPlanPillars: BusinessPlanPillars;
  marketingPlanning: MarketingPlanningFlow;
  disasterRecovery: DisasterRecoveryScenario[];
  maintenancePlan: MaintenanceRoutine[];
  preventableObstacles: PreventableObstacle[];
  defaultSimulation: SimulationInput;
  sources: GroundingSource[];
}

export interface NicheDeepDiveResponse {
  query: string;
  demandSummary: string;
  whatMarketAsks: string[];
  unfairEdgeAngles: string[];
  pitfallsToAvoid: string[];
  sources: GroundingSource[];
}
