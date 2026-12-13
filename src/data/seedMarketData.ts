import { EmergingNiche, MarketNewsItem } from '../types/market';

export const SEED_NEWS_ITEMS: MarketNewsItem[] = [
  {
    id: 'news-1',
    title: 'Domanda B2B in forte crescita per flussi di conformità e fatturazione automatizzata nelle PMI europee',
    category: 'AI & Automazione',
    publishedAt: '17 Nov 2026',
    demandSignal: '+214% ricerche B2B su automazione documentale',
    summary:
      'Le piccole imprese manifatturiere e gli studi professionali cercano soluzioni chiavi in mano per automatizzare riconciliazioni contabili, controllo fornitori e scadenze normative senza cambiare gestionale.',
    businessTakeaway:
      'Chi si specializza nell’integrazione verticale tra strumenti esistenti (ERP locali + agenti di estrazione dati) chiude contratti ricorrenti da 1.200–2.500 €/mese con concorrenza quasi nulla sul mercato italiano.',
    monetizationAngle: 'Setup iniziale + canone mensile di manutenzione e monitoraggio',
  },
  {
    id: 'news-2',
    title: 'Micro-SaaS verticali per la gestione di studi medici privati, fisioterapisti e centri estetici',
    category: 'Micro-SaaS',
    publishedAt: '16 Nov 2026',
    demandSignal: '+168% ricerche "software gestione appuntamenti + richiami"',
    summary:
      'I professionisti sanitari indipendenti abbandonano i software generici troppo complessi per micro-piattaforme focalizzate su riduzione dei no-show, richiami automatici WhatsApp e lista d’attesa dinamica.',
    businessTakeaway:
      'Costruire un micro-prodotto che risolve un singolo collo di bottiglia (es. riempire gli slot cancellati all’ultimo minuto) permette di vendere abbonamenti da 49–89 €/mese con churn bassissimo.',
    monetizationAngle: 'Abbonamento SaaS mensile a scaglioni per sede',
  },
  {
    id: 'news-3',
    title: 'Esplosione delle richieste per micro-brand sostenibili di ricambi, cura della casa e refill concentrati',
    category: 'E-commerce Nicchia',
    publishedAt: '15 Nov 2026',
    demandSignal: '+142% ricerche su ricariche ecologiche domestiche',
    summary:
      'I consumatori riducono gli acquisti impulsivi ma aumentano la spesa ricorrente su prodotti essenziali a basso ingombro, formule concentrate e materiali riparabili venduti direttamente online.',
    businessTakeaway:
      'Evitare il dropshipping generalista: puntare su un catalogo ultra-focalizzato da 3–5 SKU con modello ad abbonamento trimestrale e contenuti educativi ad alta fiducia.',
    monetizationAngle: 'Vendita diretta D2C + bundle in abbonamento ricorrente',
  },
  {
    id: 'news-4',
    title: 'Le aziende industriali cercano partner per video-documentazione tecnica e onboarding clienti',
    category: 'Servizi B2B',
    publishedAt: '14 Nov 2026',
    demandSignal: '+129% richieste per "manuali video interattivi B2B"',
    summary:
      'Macchinari complessi e software aziendali soffrono di lunghi tempi di assistenza post-vendita. I buyer preferiscono librerie video brevi e guide ricercabili rispetto ai manuali PDF tradizionali.',
    businessTakeaway:
      'Posizionarsi come agenzia verticale di "Knowledge & Onboarding Systems" trasforma una competenza di video/copywriting in un servizio B2B ad alto margine.',
    monetizationAngle: 'Pacchetto progetto chiavi in mano da 2.500–6.000 €',
  },
  {
    id: 'news-5',
    title: 'Newsletter B2B ultra-verticali e community private monetizzano meglio dei social generalisti',
    category: 'Creator & Media',
    publishedAt: '13 Nov 2026',
    demandSignal: '+155% crescita sponsorizzazioni su nicchie tecniche',
    summary:
      'Gli sponsor B2B tagliano il budget su influencer generici e investono su curatori di settore con 2.000–5.000 lettori altamente profilati (logistica, energia, edilizia, finanza personale).',
    businessTakeaway:
      'Con un pubblico ristretto ma decisionale, bastano 1.500 iscritti verificati per generare ricavi costanti tramite sponsorizzazioni mirate e report premium.',
    monetizationAngle: 'Sponsorizzazioni B2B + membership annuale per analisi di settore',
  },
  {
    id: 'news-6',
    title: 'Audit energetici digitali e ottimizzazione costi per affitti brevi e boutique hotel',
    category: 'AI & Automazione',
    publishedAt: '12 Nov 2026',
    demandSignal: '+176% ricerche su automazione check-in e risparmio energetico',
    summary:
      'I gestori di strutture extralberghiere cercano sistemi integrati per ridurre gli sprechi di climatizzazione a camere vuote e automatizzare l’accoglienza normativa degli ospiti.',
    businessTakeaway:
      'Unendo sensori smart standard e automazioni no-code si può offrire un pacchetto chiavi in mano con ritorno dell’investimento misurabile in meno di 4 mesi.',
    monetizationAngle: 'Installazione pacchetto + fee mensile per gestione remota',
  },
];

export const SEED_NICHES: EmergingNiche[] = [
  {
    id: 'niche-compliance-ai',
    name: 'Agenti AI per Compliance e Documenti PMI',
    sector: 'AI & Automazione',
    searchGrowthYoY: 214,
    monthlySearchTrend: [28, 34, 41, 52, 66, 84, 100],
    competition: 'Bassa',
    capitalRequired: '€0 – €300',
    timeToFirstRevenue: '21–45 giorni',
    potentialMonthlyRevenue: '€3.000 – €9.500/mese',
    marketGap:
      'Le PMI perdono 8–12 ore a settimana a controllare PDF di fornitori, DDT, scadenze e bandi; i grandi software enterprise costano troppo e non si adattano ai loro formati.',
    targetBuyer: 'Studi commercialisti, aziende logistiche, PMI manifatturiere (10–80 dipendenti)',
    entryAngle:
      'Offrire un audit gratuito su 10 documenti reali e consegnare un flusso pilota funzionante in 7 giorni.',
    recommendedSkills: ['Automazione workflow', 'Prompt engineering', 'Analisi processi B2B'],
  },
  {
    id: 'niche-noshow-saas',
    name: 'Micro-SaaS Anti No-Show per Studi Medici e Dentisti',
    sector: 'Micro-SaaS',
    searchGrowthYoY: 168,
    monthlySearchTrend: [32, 38, 44, 51, 63, 79, 94],
    competition: 'Bassa',
    capitalRequired: '€300 – €1.500',
    timeToFirstRevenue: '30–60 giorni',
    potentialMonthlyRevenue: '€2.500 – €7.000/mese',
    marketGap:
      'Ogni appuntamento saltato costa a uno studio tra 90 € e 250 €. I gestionali attuali inviano solo SMS statici senza riempire automaticamente lo slot libero dalla lista d’attesa.',
    targetBuyer: 'Studi dentistici, fisioterapisti, centri medici poliambulatoriali',
    entryAngle:
      'Proporre una garanzia basata sui risultati: "Primi 30 giorni gratuiti se non recuperiamo almeno 3 appuntamenti persi".',
    recommendedSkills: ['Sviluppo web o No-Code', 'Integrazioni WhatsApp/Calendar', 'Vendita diretta locale'],
  },
  {
    id: 'niche-b2b-onboarding',
    name: 'Sistemi di Video-Onboarding Tecnico B2B',
    sector: 'Servizi B2B',
    searchGrowthYoY: 129,
    monthlySearchTrend: [40, 45, 48, 56, 67, 74, 86],
    competition: 'Bassa',
    capitalRequired: '€0 – €300',
    timeToFirstRevenue: '14–30 giorni',
    potentialMonthlyRevenue: '€2.800 – €6.500/mese',
    marketGap:
      'Le aziende SaaS e i produttori di macchinari hanno team di supporto sommersi dalle stesse domande perché i loro manuali sono PDF illegibili.',
    targetBuyer: 'Aziende B2B software, distributori tecnici, produttori industriali',
    entryAngle:
      'Analizzare le 10 domande più frequenti del customer care del cliente e produrre gratuitamente 1 micro-video guida dimostrativo.',
    recommendedSkills: ['Chiarezza espositiva', 'Screen recording & editing', 'Strutturazione knowledge base'],
  },
  {
    id: 'niche-refill-eco',
    name: 'E-commerce Nicchia Refill & Cura Casa Concentrata',
    sector: 'E-commerce Nicchia',
    searchGrowthYoY: 142,
    monthlySearchTrend: [35, 39, 46, 54, 62, 72, 88],
    competition: 'Media',
    capitalRequired: '€1.500 – €5.000',
    timeToFirstRevenue: '45–75 giorni',
    potentialMonthlyRevenue: '€4.000 – €12.000/mese',
    marketGap:
      'I clienti vogliono ridurre plastica e ingombro ma i prodotti ecologici da supermercato hanno costi alti e packaging poco curato.',
    targetBuyer: 'Famiglie urbane 28–48 anni attente a sostenibilità e spazio domestico',
    entryAngle:
      'Lanciare un kit iniziale a margine controllato puntando tutto sul riacquisto trimestrale automatico delle ricariche.',
    recommendedSkills: ['Selezione fornitori EU', 'Performance marketing', 'Retention & Email marketing'],
  },
  {
    id: 'niche-vertical-newsletter',
    name: 'Media & Intelligence Verticale per Settori Tradizionali',
    sector: 'Creator & Media',
    searchGrowthYoY: 155,
    monthlySearchTrend: [30, 36, 43, 50, 61, 75, 91],
    competition: 'Bassa',
    capitalRequired: '€0 – €300',
    timeToFirstRevenue: '45–90 giorni',
    potentialMonthlyRevenue: '€2.000 – €6.000/mese',
    marketGap:
      'Settori ricchi come logistica, edilizia sostenibile, agroalimentare export o appalti pubblici non hanno analisi settimanali sintetiche e orientate alle decisioni.',
    targetBuyer: 'Imprenditori di settore, direttori acquisti, fornitori B2B interessati a sponsorizzare',
    entryAngle:
      'Curare 1 uscita settimanale da 5 minuti con dati reali, bandi e trend di mercato, costruendo autorità su LinkedIn.',
    recommendedSkills: ['Sintesi editoriale', 'Ricerca di mercato', 'Outreach B2B sponsor'],
  },
  {
    id: 'niche-hospitality-smart',
    name: 'Automazione Check-in & Efficienza Energetica Extralberghiera',
    sector: 'AI & Automazione',
    searchGrowthYoY: 176,
    monthlySearchTrend: [29, 35, 44, 55, 68, 81, 96],
    competition: 'Media',
    capitalRequired: '€300 – €1.500',
    timeToFirstRevenue: '25–50 giorni',
    potentialMonthlyRevenue: '€3.200 – €8.000/mese',
    marketGap:
      'I gestori con 5–30 appartamenti perdono margini in bollette incontrollate e ore di check-in manuali/invii questura.',
    targetBuyer: 'Property manager, boutique B&B, proprietari di case vacanza multi-unità',
    entryAngle:
      'Offrire un calcolatore di risparmio energetico gratuito basato sui consumi dell’ultimo trimestre della struttura.',
    recommendedSkills: ['Domotica base', 'Integrazioni PMS', 'Consulenza operativa'],
  },
  {
    id: 'niche-local-ai-seo',
    name: 'Local Authority & GEO Optimization per Attività Locali Premium',
    sector: 'Servizi B2B',
    searchGrowthYoY: 192,
    monthlySearchTrend: [22, 29, 39, 49, 64, 82, 99],
    competition: 'Media',
    capitalRequired: '€0 – €300',
    timeToFirstRevenue: '14–30 giorni',
    potentialMonthlyRevenue: '€2.400 – €7.500/mese',
    marketGap:
      'I clienti cercano sempre più spesso professionisti tramite motori AI e mappe locali, ma studi legali, cliniche e artigiani premium risultano invisibili alle nuove risposte generative.',
    targetBuyer: 'Cliniche private, studi notarili/legali, showroom architettura e design',
    entryAngle:
      'Presentare un report comparativo che mostra perché i motori AI raccomandano oggi i loro concorrenti locali.',
    recommendedSkills: ['SEO & GEO', 'Dati strutturati', 'Copywriting autorevole'],
  },
  {
    id: 'niche-ergonomic-gear',
    name: 'Micro-Brand Accessori Ergonomici per Lavoro Ibrido Compatto',
    sector: 'E-commerce Nicchia',
    searchGrowthYoY: 118,
    monthlySearchTrend: [44, 48, 52, 58, 65, 73, 82],
    competition: 'Alta',
    capitalRequired: '€5.000+',
    timeToFirstRevenue: '60–90 giorni',
    potentialMonthlyRevenue: '€5.000 – €15.000/mese',
    marketGap:
      'Chi lavora da appartamenti cittadini piccoli cerca soluzioni pieghevoli e di design europeo, non scrivanie ingombranti da ufficio.',
    targetBuyer: 'Lavoratori remoti e creativi in grandi centri urbani',
    entryAngle:
      'Differenziarsi con materiali pregiati (feltro riciclato, alluminio anodizzato, legno certificato) e vendita B2B a HR aziendali.',
    recommendedSkills: ['Design prodotto', 'Supply chain & qualità', 'Brand storytelling'],
  },
];

import { RoadmapPlan } from '../types/market';
import { buildStrategicDefaults } from '../utils/marketLogic';

export const SAMPLE_ROADMAP_PLAN: RoadmapPlan = {
  id: 'sample-plan-compliance-pmi',
  createdAt: '17 Nov 2026',
  profile: {
    skills: 'Automazione workflow e analisi processi B2B',
    budget: '€300 – €1.500',
    weeklyHours: '10–20 ore/settimana',
    goal: 'Primo reddito rapido (30–60 gg)',
    nicheFocus: 'Agenti AI per Compliance e Documenti PMI',
  },
  recommendedBusinessTitle:
    'Studio Verticale di Automazione Documentale & Compliance per PMI',
  specializationFocus:
    'Integrazione di estrazione dati da DDT, fatture fornitori e controlli scadenze normative direttamente nei gestionali già usati da studi commercialisti e PMI logistiche.',
  competitiveAdvantage:
    'A differenza delle software house generaliste, vendi un risultato misurabile in 7 giorni senza chiedere al cliente di cambiare gestionale né di imparare nuove interfacce.',
  marketDemandEvidence:
    '+214% di ricerche B2B nell’ultimo anno su automazione documentale per piccole imprese; 8–12 ore settimanali perse in data entry manuale su PDF.',
  targetCustomer:
    'Titolari di PMI manifatturiere/logistiche (10–80 dipendenti) e studi associati con alto volume di documenti ripetitivi.',
  monetizationModel:
    'Audit gratuito iniziale -> Setup pilota chiavi in mano da 1.400 € + canone mensile di monitoraggio e manutenzione da 490 €/mese.',
  estimatedTimeToFirstRevenue: '21–35 giorni',
  firstFiveActions: [
    'Identifica 15 PMI logistiche o studi commercialisti nella tua provincia tramite Google Maps e LinkedIn.',
    'Costruisci un prototipo dimostrativo su 5 PDF pubblici (estrazione automatica verso foglio strutturato e alert scadenze).',
    'Invia una proposta diretta di audit gratuito su 10 documenti reali con promessa di consegna in 72 ore.',
    'Registra un video di 90 secondi che mostra il risparmio di tempo reale sul documento tipo del cliente.',
    'Chiudi il primo progetto pilota a rischio zero: paghi il setup solo dopo la verifica su 50 documenti reali.',
  ],
  phases: [
    {
      phaseTitle: 'Fase 1 · Validazione e Offerta Verticale',
      timeframe: 'Giorni 1–30',
      objective: 'Ottenere i primi 2 audit reali e chiudere il primo contratto pilota pagante.',
      milestones: [
        {
          id: 'sample-ms-1',
          title: 'Prototipo di estrazione documentale testato',
          detail: 'Pipeline funzionante su DDT, fatture PDF e report CSV.',
          completed: true,
        },
        {
          id: 'sample-ms-2',
          title: '25 contatti diretti B2B inviati',
          detail: 'Messaggi mirati con micro-video dimostrativo personalizzato.',
          completed: false,
        },
        {
          id: 'sample-ms-3',
          title: 'Chiusura 1° cliente pilota',
          detail: 'Contratto di setup iniziale da 1.200–1.500 € con KPI di ore risparmiate.',
          completed: false,
        },
      ],
    },
    {
      phaseTitle: 'Fase 2 · Standardizzazione e Ricorrenza',
      timeframe: 'Giorni 31–60',
          objective: 'Trasformare il primo setup in un template riutilizzabile e introdurre il canone mensile.',
      milestones: [
        {
          id: 'sample-ms-4',
          title: 'Documentazione caso studio con metriche reali',
          detail: 'Raccogli ore risparmiate/mese e riduzione errori dal primo cliente.',
          completed: false,
        },
        {
          id: 'sample-ms-5',
          title: 'Attivazione canone ricorrente su 3 clienti',
          detail: 'Passaggio da lavoro una tantum a monitoraggio mensile ricorrente.',
          completed: false,
        },
      ],
    },
    {
      phaseTitle: 'Fase 3 · Difendibilità e Scala',
      timeframe: 'Giorni 61–90',
      objective: 'Consolidare la reputazione verticale e automatizzare l’acquisizione.',
      milestones: [
        {
          id: 'sample-ms-6',
          title: 'Partnership con 2 consulenti gestionali locali',
          detail: 'Accordo di segnalazione reciproca per clienti compatibili.',
          completed: false,
        },
        {
          id: 'sample-ms-7',
          title: 'Sistema modulare pronto per nuovi settori affini',
          detail: 'Estensione della stessa architettura a studi medici o edilizia.',
          completed: false,
        },
      ],
    },
  ],
  ...buildStrategicDefaults({
    title: 'Studio Verticale di Automazione Documentale & Compliance per PMI',
    targetCustomer:
      'Titolari di PMI manifatturiere/logistiche (10–80 dipendenti) e studi associati con alto volume di documenti ripetitivi.',
    budget: '€300 – €1.500',
    demandEvidence:
      '+214% di ricerche B2B nell’ultimo anno su automazione documentale per piccole imprese; 8–12 ore settimanali perse in data entry manuale su PDF.',
    specializationFocus:
      'Integrazione di estrazione dati da DDT, fatture fornitori e controlli scadenze normative direttamente nei gestionali già usati da studi commercialisti e PMI logistiche.',
    competitiveAdvantage:
      'A differenza delle software house generaliste, vendi un risultato misurabile in 7 giorni senza chiedere al cliente di cambiare gestionale né di imparare nuove interfacce.',
    timeToFirstRevenue: '21–35 giorni',
    sectorHint: 'AI & Automazione',
  }),
  sources: [],
};

