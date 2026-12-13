import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import {
  GroundingSource,
  MarketNewsItem,
  NicheDeepDiveResponse,
  RoadmapPlan,
  SectorCategory,
  UserProfileInput,
} from './src/types/market.ts';
import {
  buildStrategicDefaults,
  extractJsonFromModelText,
} from './src/utils/marketLogic.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const MODEL_NAME = 'gemini-4-hydrogen';

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY non configurata sul server.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function extractGroundingSources(
  response: Awaited<ReturnType<GoogleGenAI['models']['generateContent']>>
): GroundingSource[] {
  const chunks =
    response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
  const seen = new Set<string>();
  const sources: GroundingSource[] = [];

  for (const chunk of chunks) {
    const web = chunk?.web;
    if (web?.uri && !seen.has(web.uri)) {
      seen.add(web.uri);
      sources.push({
        title: web.title || web.uri,
        url: web.uri,
      });
    }
  }
  return sources.slice(0, 6);
}

function formatGeminiError(error: unknown): { status: number; message: string } {
  const raw = error instanceof Error ? error.message : String(error ?? '');
  if (raw.includes('GEMINI_API_KEY non configurata')) {
    return {
      status: 503,
      message:
        'Chiave API Gemini non configurata nel pannello Settings > Secrets.',
    };
  }
  if (raw.includes('429') || raw.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message:
        'Quota Gemini API temporaneamente esaurita (429). Puoi attendere qualche istante oppure collegare una chiave con piano attivo in Settings > Secrets.',
    };
  }
  if (raw.includes('403') || raw.includes('PERMISSION_DENIED')) {
    return {
      status: 403,
      message:
        'Permessi insufficienti per la chiave API configurata. Verifica la chiave in Settings > Secrets.',
    };
  }
  if (raw.includes('API_KEY_INVALID') || raw.includes('400')) {
    return {
      status: 400,
      message:
        'Chiave API Gemini non valida. Controlla la configurazione in Settings > Secrets.',
    };
  }
  return {
    status: 500,
    message:
      'Il servizio di analisi in tempo reale non è momentaneamente raggiungibile. Riprova tra poco.',
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', hasApiKey: Boolean(process.env.GEMINI_API_KEY) });
  });

  app.post('/api/market-news', async (req, res) => {
    try {
      const ai = getGeminiClient();
      const topic =
        typeof req.body?.topic === 'string' ? req.body.topic.trim() : '';
      const category =
        (typeof req.body?.category === 'string'
          ? req.body.category
          : 'Tutte') as SectorCategory;

      const focusInstruction =
        topic.length > 0
          ? `Concentrati su questo tema o settore specifico: "${topic}".`
          : category !== 'Tutte'
            ? `Concentrati sulla categoria: "${category}".`
            : 'Copri un mix equilibrato di AI & Automazione, Micro-SaaS, E-commerce Nicchia, Servizi B2B e Creator & Media.';

      const prompt = `Sei un analista senior di mercato e business intelligence.
Usa Google Search per identificare 4 notizie/tendenze reali e attuali (fine 2025/2026) su nicchie emergenti, domanda di ricerca in crescita e opportunità concrete di guadagno online o business B2B/D2C.
${focusInstruction}

Restituisci ESCLUSIVAMENTE un array JSON valido (senza testo prima o dopo, dentro un blocco \`\`\`json) con questa struttura esatta per ogni elemento:
[
  {
    "title": "Titolo giornalistico concreto e specifico in italiano",
    "category": "Una tra: AI & Automazione | Micro-SaaS | E-commerce Nicchia | Servizi B2B | Creator & Media",
    "publishedAt": "Data recente (es. 17 Nov 2026)",
    "demandSignal": "Segnale sintetico di domanda (es. +140% interesse B2B su ...)",
    "summary": "2 frasi che spiegano cosa sta succedendo nel mercato reale ora",
    "businessTakeaway": "2 frasi pratiche su come un utente ambizioso può posizionarsi e battere la concorrenza",
    "monetizationAngle": "Modello di ricavo consigliato in poche parole"
  }
]`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }],
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const rawText = response.text ?? '';
      const parsed = extractJsonFromModelText<
        Array<Omit<MarketNewsItem, 'id' | 'sources' | 'isLiveGrounded'>>
      >(rawText);

      if (!parsed || !Array.isArray(parsed) || parsed.length === 0) {
        res.status(502).json({
          error:
            'Impossibile strutturare gli aggiornamenti di mercato dal motore di ricerca. Riprova tra qualche secondo.',
        });
        return;
      }

      const sources = extractGroundingSources(response);
      const validCategories = new Set([
        'AI & Automazione',
        'Micro-SaaS',
        'E-commerce Nicchia',
        'Servizi B2B',
        'Creator & Media',
      ]);

      const items: MarketNewsItem[] = parsed.slice(0, 4).map((item, idx) => ({
        id: `live-news-${Date.now()}-${idx}`,
        title: String(item.title || 'Aggiornamento mercato emergente'),
        category: validCategories.has(item.category)
          ? item.category
          : 'AI & Automazione',
        publishedAt: String(item.publishedAt || 'Aggiornamento Live'),
        demandSignal: String(item.demandSignal || 'Domanda in crescita'),
        summary: String(item.summary || ''),
        businessTakeaway: String(item.businessTakeaway || ''),
        monetizationAngle: String(item.monetizationAngle || 'Servizio / Abbonamento'),
        sources,
        isLiveGrounded: true,
      }));

      res.json({ items, sources });
    } catch (error) {
      const formatted = formatGeminiError(error);
      console.error('Errore /api/market-news:', error);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post('/api/analyze-niche', async (req, res) => {
    try {
      const ai = getGeminiClient();
      const query =
        typeof req.body?.query === 'string' ? req.body.query.trim() : '';
      if (query.length < 3) {
        res.status(400).json({
          error: 'Inserisci una nicchia o parola chiave valida (minimo 3 caratteri).',
        });
        return;
      }

      const prompt = `Usa Google Search per analizzare la domanda di mercato reale, i trend di ricerca attuali e le opportunità competitive attorno a questa nicchia/idea: "${query}".

Restituisci ESCLUSIVAMENTE un oggetto JSON valido dentro un blocco \`\`\`json con questa struttura:
{
  "query": "${query.replace(/"/g, '\\"')}",
  "demandSummary": "Analisi chiara e concreta in italiano di cosa chiede oggi il mercato su questo tema e perché c'è spazio.",
  "whatMarketAsks": ["Bisogno reale 1", "Bisogno reale 2", "Bisogno reale 3"],
  "unfairEdgeAngles": ["Angolo di specializzazione per distinguersi 1", "Angolo 2", "Angolo 3"],
  "pitfallsToAvoid": ["Errore tipico da evitare 1", "Errore tipico da evitare 2"]
}`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }],
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const parsed = extractJsonFromModelText<
        Omit<NicheDeepDiveResponse, 'sources'>
      >(response.text ?? '');

      if (!parsed || !parsed.demandSummary) {
        res.status(502).json({
          error: 'Analisi non strutturata correttamente. Riprova con un termine più specifico.',
        });
        return;
      }

      const sources = extractGroundingSources(response);
      res.json({
        ...parsed,
        sources,
      } satisfies NicheDeepDiveResponse);
    } catch (error) {
      const formatted = formatGeminiError(error);
      console.error('Errore /api/analyze-niche:', error);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post('/api/personalize-roadmap', async (req, res) => {
    try {
      const ai = getGeminiClient();
      const profile = req.body as UserProfileInput;

      if (!profile || !profile.skills || profile.skills.trim().length < 4) {
        res.status(400).json({
          error:
            'Competenze o interessi mancanti. Specifica almeno 4 caratteri per generare una strategia personalizzata.',
        });
        return;
      }

      const prompt = `Sei un direttore strategico e analista finanziario per founder ambiziosi. Usa Google Search per verificare le tendenze di domanda attuali e progetta un BUSINESS PLAN completo, strategia di marketing, piano di disaster recovery, mantenimento e prevenzione ostacoli su misura per questo profilo:
- Competenze e interessi attuali: ${profile.skills.trim()}
- Budget iniziale disponibile: ${profile.budget}
- Tempo dedicabile: ${profile.weeklyHours}
- Obiettivo primario: ${profile.goal}
- Focus nicchia preferito (se indicato): ${profile.nicheFocus?.trim() || 'Nessuno specifico, proponi la migliore opportunità emergente compatibile'}

L'obiettivo è dare all'utente un VANTAGGIO COMPETITIVO CONCRETO su cui specializzarsi e lanciarsi subito, evitando mercati saturi e puntando su bisogni reali verificabili.

Restituisci ESCLUSIVAMENTE un oggetto JSON valido dentro un blocco \`\`\`json con questa esatta struttura:
{
  "recommendedBusinessTitle": "Nome concreto del business/posizionamento consigliato",
  "specializationFocus": "Esattamente su quale micro-competenza o verticale specializzarsi per diventare difficili da copiare",
  "competitiveAdvantage": "Perché questa combinazione crea un vantaggio competitivo difendibile rispetto ai generalisti",
  "marketDemandEvidence": "Sintesi chiara dei segnali di domanda attuale rilevati sul mercato",
  "targetCustomer": "Chi paga volentieri per questo e qual è il suo problema urgente",
  "monetizationModel": "Prezzi, struttura dell'offerta e margine atteso",
  "estimatedTimeToFirstRevenue": "Es. 21-40 giorni",
  "businessPlanPillars": {
    "goals": "Obiettivi misurabili a 90 giorni e 6 mesi",
    "marketing": "Canali e messaggi di acquisizione",
    "competitor": "Analisi concorrenti e perché il tuo approccio vince",
    "finance": "Struttura prezzi, margini e gestione capitale iniziale",
    "strategy": "Posizionamento e leva di crescita",
    "timeline": "Scansione temporale delle fasi di lancio",
    "operations": "Flusso operativo quotidiano dall'acquisizione alla consegna",
    "team": "Ruoli chiave iniziali e cosa delegare"
  },
  "marketingPlanning": {
    "definizioneObiettivi": "Obiettivi numerici di lead e vendite",
    "ricercheMercato": "Sintesi ricerche di mercato e parole chiave cercate",
    "puntiDiForza": ["Punto di forza 1", "Punto di forza 2", "Punto di forza 3"],
    "puntiDiDebolezza": ["Punto di debolezza da gestire 1", "Punto di debolezza 2", "Punto di debolezza 3"],
    "strategieMarketing": "Strategia pratica in 3 mosse",
    "definizioneBudget": "Come ripartire il budget iniziale"
  },
  "disasterRecovery": [
    {
      "scenario": "Crisi o blocco critico 1",
      "trigger": "Segnale di allarme",
      "impactLevel": "Alto",
      "immediateRecovery": "Cosa fare entro 24-72 ore",
      "preventiveBackup": "Cosa predisporre prima"
    },
    {
      "scenario": "Crisi o blocco critico 2",
      "trigger": "Segnale di allarme",
      "impactLevel": "Medio",
      "immediateRecovery": "Cosa fare entro 24-72 ore",
      "preventiveBackup": "Cosa predisporre prima"
    }
  ],
  "maintenancePlan": [
    { "cadence": "Settimanale", "focus": "Controllo operativo", "actions": ["Azione 1", "Azione 2"] },
    { "cadence": "Mensile", "focus": "Margini e clienti", "actions": ["Azione 1", "Azione 2"] },
    { "cadence": "Trimestrale", "focus": "Difesa e scala", "actions": ["Azione 1", "Azione 2"] }
  ],
  "preventableObstacles": [
    { "obstacle": "Ostacolo tipico 1", "severity": "Alta", "earlySignal": "Segnale precoce", "preventionAction": "Come prevenirlo" },
    { "obstacle": "Ostacolo tipico 2", "severity": "Media", "earlySignal": "Segnale precoce", "preventionAction": "Come prevenirlo" }
  ],
  "firstFiveActions": [
    "Azione concreta 1 da fare entro 48 ore",
    "Azione concreta 2",
    "Azione concreta 3",
    "Azione concreta 4",
    "Azione concreta 5"
  ],
  "phases": [
    {
      "phaseTitle": "Fase 1 · Validazione e Offerta",
      "timeframe": "Giorni 1–30",
      "objective": "Obiettivo misurabile della fase 1",
      "milestones": [
        { "title": "Milestone 1.1", "detail": "Dettaglio operativo" },
        { "title": "Milestone 1.2", "detail": "Dettaglio operativo" }
      ]
    },
    {
      "phaseTitle": "Fase 2 · Primi Clienti e Sistema",
      "timeframe": "Giorni 31–60",
      "objective": "Obiettivo misurabile della fase 2",
      "milestones": [
        { "title": "Milestone 2.1", "detail": "Dettaglio operativo" },
        { "title": "Milestone 2.2", "detail": "Dettaglio operativo" }
      ]
    },
    {
      "phaseTitle": "Fase 3 · Scala e Vantaggio Difendibile",
      "timeframe": "Giorni 61–90",
      "objective": "Obiettivo misurabile della fase 3",
      "milestones": [
        { "title": "Milestone 3.1", "detail": "Dettaglio operativo" },
        { "title": "Milestone 3.2", "detail": "Dettaglio operativo" }
      ]
    }
  ]
}`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }],
          thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
        },
      });

      const parsed = extractJsonFromModelText<{
        recommendedBusinessTitle: string;
        specializationFocus: string;
        competitiveAdvantage: string;
        marketDemandEvidence: string;
        targetCustomer: string;
        monetizationModel: string;
        estimatedTimeToFirstRevenue: string;
        businessPlanPillars?: Partial<RoadmapPlan['businessPlanPillars']>;
        marketingPlanning?: Partial<RoadmapPlan['marketingPlanning']>;
        disasterRecovery?: RoadmapPlan['disasterRecovery'];
        maintenancePlan?: RoadmapPlan['maintenancePlan'];
        preventableObstacles?: RoadmapPlan['preventableObstacles'];
        firstFiveActions: string[];
        phases: Array<{
          phaseTitle: string;
          timeframe: string;
          objective: string;
          milestones: Array<{ title: string; detail: string }>;
        }>;
      }>(response.text ?? '');

      if (!parsed || !parsed.recommendedBusinessTitle || !Array.isArray(parsed.phases)) {
        res.status(502).json({
          error: 'Impossibile generare il Business Plan strutturato. Riprova tra poco.',
        });
        return;
      }

      const defaults = buildStrategicDefaults({
        title: parsed.recommendedBusinessTitle,
        targetCustomer: parsed.targetCustomer || 'Clienti in target',
        budget: profile.budget,
        demandEvidence: parsed.marketDemandEvidence || '',
        specializationFocus: parsed.specializationFocus || '',
        competitiveAdvantage: parsed.competitiveAdvantage || '',
        timeToFirstRevenue: parsed.estimatedTimeToFirstRevenue || '30–60 giorni',
      });

      const sources = extractGroundingSources(response);
      const plan: RoadmapPlan = {
        id: `plan-${Date.now()}`,
        createdAt: new Date().toLocaleDateString('it-IT', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        profile,
        recommendedBusinessTitle: parsed.recommendedBusinessTitle,
        specializationFocus: parsed.specializationFocus,
        competitiveAdvantage: parsed.competitiveAdvantage,
        marketDemandEvidence: parsed.marketDemandEvidence,
        targetCustomer: parsed.targetCustomer,
        monetizationModel: parsed.monetizationModel,
        estimatedTimeToFirstRevenue: parsed.estimatedTimeToFirstRevenue,
        firstFiveActions: (parsed.firstFiveActions ?? []).slice(0, 5),
        phases: parsed.phases.map((phase, pIdx) => ({
          phaseTitle: phase.phaseTitle,
          timeframe: phase.timeframe,
          objective: phase.objective,
          milestones: (phase.milestones ?? []).map((m, mIdx) => ({
            id: `ms-${Date.now()}-${pIdx}-${mIdx}`,
            title: m.title,
            detail: m.detail,
            completed: false,
          })),
        })),
        businessPlanPillars: {
          ...defaults.businessPlanPillars,
          ...(parsed.businessPlanPillars ?? {}),
        },
        marketingPlanning: {
          ...defaults.marketingPlanning,
          ...(parsed.marketingPlanning ?? {}),
          puntiDiForza:
            parsed.marketingPlanning?.puntiDiForza?.length
              ? parsed.marketingPlanning.puntiDiForza
              : defaults.marketingPlanning.puntiDiForza,
          puntiDiDebolezza:
            parsed.marketingPlanning?.puntiDiDebolezza?.length
              ? parsed.marketingPlanning.puntiDiDebolezza
              : defaults.marketingPlanning.puntiDiDebolezza,
        },
        disasterRecovery:
          Array.isArray(parsed.disasterRecovery) && parsed.disasterRecovery.length > 0
            ? parsed.disasterRecovery.map((dr, idx) => ({
                id: dr.id || `dr-ai-${idx}`,
                scenario: dr.scenario,
                trigger: dr.trigger,
                impactLevel: dr.impactLevel === 'Medio' ? 'Medio' : 'Alto',
                immediateRecovery: dr.immediateRecovery,
                preventiveBackup: dr.preventiveBackup,
              }))
            : defaults.disasterRecovery,
        maintenancePlan:
          Array.isArray(parsed.maintenancePlan) && parsed.maintenancePlan.length === 3
            ? parsed.maintenancePlan
            : defaults.maintenancePlan,
        preventableObstacles:
          Array.isArray(parsed.preventableObstacles) && parsed.preventableObstacles.length > 0
            ? parsed.preventableObstacles.map((o, idx) => ({
                id: o.id || `obs-ai-${idx}`,
                obstacle: o.obstacle,
                severity: o.severity === 'Media' ? 'Media' : 'Alta',
                earlySignal: o.earlySignal,
                preventionAction: o.preventionAction,
              }))
            : defaults.preventableObstacles,
        defaultSimulation: defaults.defaultSimulation,
        sources,
      };

      res.json({ plan });
    } catch (error) {
      const formatted = formatGeminiError(error);
      console.error('Errore /api/personalize-roadmap:', error);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Vettore server in ascolto su http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Avvio server fallito:', err);
  process.exit(1);
});
