import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildBlueprintFromNiche,
  buildExecutionFrameworkFromIdea,
  buildPlanMarkdown,
  calculateRoadmapProgress,
  extractJsonFromModelText,
  filterAndSortNiches,
  filterNewsItems,
  formatGrowthRate,
  rankNichesForProfile,
  runBusinessSimulation,
  validateIdeaInput,
  validateProfileInput,
} from './marketLogic';
import { SEED_NEWS_ITEMS, SEED_NICHES } from '../data/seedMarketData';

test('filterAndSortNiches filters by sector and sorts by growth descending', () => {
  const result = filterAndSortNiches(SEED_NICHES, {
    sector: 'AI & Automazione',
    competition: 'Tutte',
    searchQuery: '',
    sortBy: 'growth',
  });

  assert.ok(result.length >= 2);
  assert.ok(result.every((n) => n.sector === 'AI & Automazione'));
  assert.ok(result[0].searchGrowthYoY >= result[1].searchGrowthYoY);
});

test('rankNichesForProfile prioritizes low-budget niches matching skills', () => {
  const ranked = rankNichesForProfile(SEED_NICHES, {
    skills: 'Automazione workflow e processi B2B',
    budget: '€0 – €300',
    weeklyHours: '10–20 ore/settimana',
    goal: 'Consulenza ad alto margine',
    nicheFocus: '',
  });

  assert.equal(ranked.length, SEED_NICHES.length);
  assert.equal(ranked[0].capitalRequired, '€0 – €300');
});

test('validateIdeaInput rejects empty or short ideas and accepts valid ones', () => {
  const invalid = validateIdeaInput({
    ideaText: '  ab ',
    targetAudience: 'Privati (B2C)',
    budget: '€0 – €300',
    experienceLevel: 'Parto da zero',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.ideaText);

  const valid = validateIdeaInput({
    ideaText: 'Servizio di automazione prenotazioni per palestre',
    targetAudience: 'Aziende & Professionisti (B2B)',
    budget: '€300 – €1.500',
    experienceLevel: 'Parto da zero',
  });
  assert.equal(valid.valid, true);
});

test('buildBlueprintFromNiche and buildExecutionFrameworkFromIdea populate full Business Plan, Marketing, DR, Maintenance & Obstacles', () => {
  const nichePlan = buildBlueprintFromNiche(SEED_NICHES[0], {
    skills: 'Automazione',
    budget: '€0 – €300',
    weeklyHours: '10–20 ore/settimana',
    goal: 'Primo reddito rapido (30–60 gg)',
    nicheFocus: '',
  });
  assert.equal(nichePlan.recommendedBusinessTitle, SEED_NICHES[0].name);
  assert.equal(nichePlan.phases.length, 3);
  assert.ok(nichePlan.businessPlanPillars.goals.length > 10);
  assert.ok(nichePlan.businessPlanPillars.competitor.length > 10);
  assert.ok(nichePlan.businessPlanPillars.team.length > 10);
  assert.ok(nichePlan.marketingPlanning.puntiDiForza.length >= 3);
  assert.ok(nichePlan.marketingPlanning.puntiDiDebolezza.length >= 3);
  assert.ok(nichePlan.disasterRecovery.length >= 3);
  assert.equal(nichePlan.maintenancePlan.length, 3);
  assert.ok(nichePlan.preventableObstacles.length >= 3);

  const ideaPlan = buildExecutionFrameworkFromIdea({
    ideaText: 'Agenzia video B2B',
    targetAudience: 'Aziende & Professionisti (B2B)',
    budget: '€300 – €1.500',
    experienceLevel: 'Parto da zero',
  });
  assert.equal(ideaPlan.recommendedBusinessTitle, 'Agenzia video B2B');
  assert.equal(ideaPlan.firstFiveActions.length, 5);
  assert.ok(ideaPlan.defaultSimulation.averagePriceEur > 0);
});

test('runBusinessSimulation calculates monthly margin, break-even, and 6-month projection accurately across scenarios', () => {
  const baseSim = runBusinessSimulation({
    averagePriceEur: 500,
    targetMonthlyClients: 10,
    monthlyMarketingBudgetEur: 600,
    monthlyFixedCostsEur: 400,
    initialSetupCostEur: 1000,
    scenario: 'Base',
  });

  assert.equal(baseSim.effectiveClientsAtScale, 10);
  assert.equal(baseSim.monthlyRevenueAtScale, 5000);
  assert.equal(baseSim.monthlyTotalCost, 1000);
  assert.equal(baseSim.monthlyNetMargin, 4000);
  assert.equal(baseSim.breakEvenClientsPerMonth, 2);
  assert.equal(baseSim.timeline.length, 6);

  const stressSim = runBusinessSimulation({
    averagePriceEur: 500,
    targetMonthlyClients: 10,
    monthlyMarketingBudgetEur: 600,
    monthlyFixedCostsEur: 400,
    initialSetupCostEur: 1000,
    scenario: 'Stress Test (-35% Domanda)',
  });

  assert.equal(stressSim.effectiveClientsAtScale, 7);
  assert.ok(stressSim.monthlyRevenueAtScale < baseSim.monthlyRevenueAtScale);
  assert.ok(stressSim.sixMonthNetProfit < baseSim.sixMonthNetProfit);
});

test('filterNewsItems matches category and query across summary/takeaway', () => {
  const result = filterNewsItems(SEED_NEWS_ITEMS, 'Micro-SaaS', 'no-show');
  assert.equal(result.length, 1);
  assert.equal(result[0].id, 'news-2');
});

test('validateProfileInput rejects empty or overly short skills', () => {
  const invalidEmpty = validateProfileInput({
    skills: '   ',
    budget: '€0 – €300',
    weeklyHours: '5–10 ore/settimana',
    goal: 'Primo reddito rapido (30–60 gg)',
    nicheFocus: '',
  });
  assert.equal(invalidEmpty.valid, false);
  assert.ok(invalidEmpty.errors.skills);
});

test('calculateRoadmapProgress and buildPlanMarkdown include all business plan sections', () => {
  const samplePlan = buildExecutionFrameworkFromIdea({
    ideaText: 'Agenzia GEO Locale',
    targetAudience: 'Aziende & Professionisti (B2B)',
    budget: '€300 – €1.500',
    experienceLevel: 'Parto da zero',
  });
  samplePlan.phases[0].milestones[0].completed = true;

  const progress = calculateRoadmapProgress(samplePlan);
  assert.equal(progress.completedCount, 1);
  assert.equal(progress.totalCount, 5);
  assert.equal(progress.percentage, 20);

  const md = buildPlanMarkdown(samplePlan);
  assert.match(md, /Business Plan \(8 Pilastri\)/);
  assert.match(md, /Pianificazione di Marketing/);
  assert.match(md, /Disaster Recovery/);
  assert.match(md, /Mantenimento/);
  assert.match(md, /Ostacoli da Prevenire/);
  assert.match(md, /luancerco\.it/);
  assert.equal(formatGrowthRate(185.4), '+185%');
  assert.deepEqual(extractJsonFromModelText<{ ok: boolean }>('```json\n{"ok":true}\n```'), {
    ok: true,
  });
});
