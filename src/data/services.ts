import type { SeoOverride } from '../lib/cms';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServicePlanStep {
  phase: string;
  title: string;
  description: string;
  tags: string[];
}

export interface ServiceStepsBlock {
  type: 'steps';
  eyebrow: string;
  title: string;
  intro: string;
  steps: ServicePlanStep[];
}

export interface ServiceTextBlock {
  type: 'text';
  eyebrow: string;
  title: string;
  paragraphs?: string[];
  html?: string;
}

export interface ServiceChecklistBlock {
  type: 'checklist';
  eyebrow: string;
  title: string;
  items: string[];
}

export interface ServiceCalloutBlock {
  type: 'callout';
  eyebrow: string;
  title: string;
  text: string;
  buttonLabel?: string;
  buttonHref?: string;
}

export interface ServiceFaqBlock {
  type: 'faq';
  eyebrow: string;
  title: string;
  questions: ServiceFaq[];
}

export type ServiceSection = 'intro' | 'deliverables' | 'subservices' | 'knowledge' | 'faq';

export interface ServiceSectionMarker {
  type: 'section';
  section: ServiceSection;
}

export type CustomBlock = ServiceStepsBlock | ServiceTextBlock | ServiceChecklistBlock | ServiceCalloutBlock | ServiceFaqBlock;
export type ServiceContentBlock = CustomBlock | ServiceSectionMarker;

export const sectionLabels: Record<ServiceSection, string> = {
  intro: 'Introductie (uitleg of probleem en aanpak)',
  deliverables: 'Wat je krijgt',
  subservices: 'Subdiensten',
  knowledge: 'Verder lezen (kennisbank)',
  faq: 'Veelgestelde vragen',
};

const hubSections: ServiceSection[] = ['intro', 'deliverables', 'subservices', 'knowledge', 'faq'];
const subSections: ServiceSection[] = ['intro', 'deliverables', 'faq'];
const marker = (section: ServiceSection): ServiceSectionMarker => ({ type: 'section', section });

// Volgorde van de pagina: vaste secties en eigen blokken door elkaar. Zonder markeringen blijft de standaardvolgorde.
export function resolveLayout(blocks: ServiceContentBlock[] | undefined, isHub: boolean): ServiceContentBlock[] {
  const list = blocks ?? [];
  const core = isHub ? hubSections : subSections;
  if (!list.some((block) => block.type === 'section')) {
    const split = core.indexOf('deliverables') + 1;
    return [...core.slice(0, split).map(marker), ...list, ...core.slice(split).map(marker)];
  }
  const valid = list.filter((block) => block.type !== 'section' || core.includes(block.section));
  const present = new Set(valid.flatMap((block) => (block.type === 'section' ? [block.section] : [])));
  return [...valid, ...core.filter((section) => !present.has(section)).map(marker)];
}

export interface ServicePage {
  slug: string;
  name: string;
  title: string;
  description: string;
  summary: string;
  problem: string;
  approach: string;
  deliverables: string[];
  hub: string;
  faq: ServiceFaq[];
  contentBlocks?: ServiceContentBlock[];
  seo?: SeoOverride;
}

export interface ServiceHub extends ServicePage {
  audience: string;
  contentBlocks: ServiceContentBlock[];
  subservices: ServicePage[];
  category: string;
}

const hubFaq = (name: string): ServiceFaq[] => [
  { question: `Wat houdt ${name} in?`, answer: `${name} bestaat uit werkzaamheden die passen bij je website, doelen en beschikbare middelen. Ik begin met de vraag die je wilt oplossen.` },
  { question: `Voor wie is ${name} geschikt?`, answer: `${name} kan passen als je gericht aan je website wilt werken. In een gesprek bepaal ik samen met jou of dit aansluit op je situatie.` },
  { question: `Wat levert de samenwerking op?`, answer: `Je krijgt inzicht in de uitgevoerde werkzaamheden, gemaakte keuzes en concrete vervolgstappen. Resultaten verschillen per website en markt.` },
  { question: `Hoe lang duurt een traject?`, answer: `De doorlooptijd hangt af van de omvang van je website en de werkzaamheden. Ik stem de planning vooraf met je af.` },
  { question: `Hoe starten we?`, answer: `Ik bespreek je vraag, bekijk de huidige situatie en bepaal samen met jou een passende eerste stap. Je zit nergens aan vast.` },
];

const makeSubservice = (
  hub: string,
  name: string,
  slug: string,
  summary: string,
  problem: string,
  approach: string,
  deliverables: string[],
  contentBlocks?: ServiceContentBlock[],
): ServicePage => ({
  slug: `${hub}/${slug}`,
  hub,
  name,
  title: `${name} | CF Media`,
  description: `${summary} Ontdek de aanpak van CF Media.`,
  summary,
  problem,
  approach,
  deliverables,
  ...(contentBlocks ? { contentBlocks } : {}),
  faq: [
    { question: `Wat valt onder ${name.toLowerCase()}?`, answer: `${approach} De precieze werkzaamheden bepalen we op basis van je website en vraag.` },
    { question: `Wat ontvang ik?`, answer: `Je ontvangt ${deliverables.join(', ').toLowerCase()}. We lichten de keuzes en vervolgstappen toe.` },
    { question: `Kan ik dit combineren met andere diensten?`, answer: `Ja. We bekijken welke onderdelen elkaar aanvullen en stellen alleen werk voor dat aansluit op je doelen.` },
  ],
});

const seoSubservices = [
  makeSubservice('seo', 'SEO-audit', 'seo-audit', 'Een SEO-audit is een laagdrempelige eerste opdracht: je ziet wat je website belemmert en wat voorrang heeft.', 'Je wilt met SEO aan de slag, maar weet nog niet welke technische of inhoudelijke verbeteringen de meeste aandacht vragen.', 'We onderzoeken techniek, content en interne structuur en rangschikken bevindingen op impact en inspanning. Je krijgt een helder startpunt voor vervolgwerk.', ['een audit van je website', 'geprioriteerde bevindingen', 'een concreet actieplan']),
  makeSubservice('seo', 'Technische SEO', 'technische-seo', 'Technische SEO helpt zoekmachines je website goed te crawlen en begrijpen.', 'Pagina’s zijn traag, niet indexeerbaar of technisch moeilijk te begrijpen.', 'We onderzoeken de technische basis, prioriteren knelpunten en maken verbeteringen inzichtelijk.', ['een technische analyse', 'geprioriteerde verbeterpunten', 'advies voor implementatie']),
  makeSubservice(
    'seo', 'Contentstrategie', 'contentstrategie',
    'Een contentstrategie verbindt de vragen van je doelgroep aan inhoud op je website.',
    'Je publiceert zonder duidelijke keuzes in onderwerpen, zoekintentie of interne samenhang.',
    'We brengen zoekvragen en bestaande content in kaart en vertalen die naar een werkbare inhoudsplanning.',
    ['een analyse van kansen', 'onderwerpclusters', 'een praktische contentplanning'],
    [{
      type: 'steps',
      eyebrow: 'Van zoekvraag naar redactieplan',
      title: 'Zo bouwen we je contentstrategie op',
      intro: 'We verbinden zoekgedrag, bestaande inhoud en bedrijfsdoelen tot een plan waar je redactie mee verder kan.',
      steps: [
        { phase: 'Fase 1', title: 'Doelgroep en doelen', description: 'We brengen in kaart wie je wilt bereiken, welke vragen die mensen hebben en wat de inhoud voor je organisatie moet doen.', tags: ['Doelgroep', 'Doelen', 'Zoekintentie'] },
        { phase: 'Fase 2', title: 'Zoekvragen ordenen', description: 'We onderzoeken relevante zoekvragen en groeperen ze per onderwerp en fase in de klantreis.', tags: ['Zoekwoorden', 'Onderwerpen', 'Clustering'] },
        { phase: 'Fase 3', title: 'Bestaande inhoud beoordelen', description: 'We bekijken welke pagina’s bruikbaar zijn, welke hiaten er zijn en waar inhoud elkaar mogelijk overlapt.', tags: ['Contentaudit', 'Hiaten', 'Overlap'] },
        { phase: 'Fase 4', title: 'Prioriteren en plannen', description: 'Je krijgt een haalbare inhoudsplanning met onderwerpen, paginadoelen en interne links als uitgangspunt.', tags: ['Prioriteiten', 'Briefings', 'Planning'] },
      ],
    }],
  ),
  makeSubservice('seo', 'Linkbuilding', 'linkbuilding', 'Linkbuilding richt zich op relevante vermeldingen en verwijzingen naar je website.', 'Je website mist relevante verwijzingen of je weet niet welke inspanning verantwoord is.', 'We beoordelen je huidige linkprofiel en verkennen relevante, redactionele mogelijkheden.', ['een profielanalyse', 'kansrijke bronnen', 'een transparant voorstel']),
  makeSubservice('seo', 'Lokale SEO', 'lokale-seo', 'Lokale SEO maakt je bedrijf beter vindbaar voor mensen die lokaal zoeken.', 'Je bedrijf is lokaal moeilijk te vinden of je bedrijfsinformatie is niet overal gelijk.', 'We controleren je lokale vermeldingen, pagina’s en bedrijfsinformatie op duidelijkheid en consistentie.', ['een lokale vindbaarheidsanalyse', 'verbeterpunten voor je bedrijfsprofiel', 'advies voor lokale pagina’s']),
];

const geoSubservices = [
  makeSubservice('geo', 'AI-zichtbaarheid audit', 'ai-zichtbaarheid-audit', 'Een AI-zichtbaarheid audit is een laagdrempelige eerste scan van hoe je organisatie terugkomt in AI-zoekervaringen.', 'Je wilt weten of AI-systemen je organisatie herkennen, welke bronnen ze gebruiken en wat nog onduidelijk is.', 'We onderzoeken relevante vragen, bronnen en de duidelijkheid van je online informatie. Je ontvangt een nulmeting met praktische verbeterpunten.', ['een nulmeting', 'bevindingen per onderwerp', 'aanbevelingen voor vervolgstappen']),
  makeSubservice(
    'geo', 'ChatGPT-optimalisatie', 'chatgpt-optimalisatie',
    'ChatGPT-optimalisatie maakt betrouwbare informatie over je organisatie beter vindbaar en bruikbaar.',
    'Belangrijke informatie over je merk is online versnipperd, onduidelijk of lastig te controleren.',
    'We verbeteren de structuur, bronvermelding en samenhang van je openbare informatie.',
    ['een analyse van je online informatie', 'verbeterde inhoudsrichtlijnen', 'technische en redactionele aanbevelingen'],
    [
      {
        type: 'steps', eyebrow: 'Van nulmeting naar verbetering', title: 'Zo optimaliseren we je informatie',
        intro: 'We kijken niet alleen naar of je merk wordt genoemd, maar vooral naar de duidelijkheid en betrouwbaarheid van de informatie die AI-systemen over je kunnen vinden.',
        steps: [
          { phase: 'Stap 1', title: 'Relevante vragen bepalen', description: 'We kiezen vragen waarop je organisatie inhoudelijk, commercieel of lokaal gezien moet kunnen worden gevonden.', tags: ['Doelgroep', 'Vraagtypes', 'Diensten'] },
          { phase: 'Stap 2', title: 'Huidige antwoorden testen', description: 'We bekijken hoe ChatGPT en vergelijkbare systemen je merk, diensten en verschillen uitleggen en welke bronnen daarbij relevant zijn.', tags: ['Nulmeting', 'Bronnen', 'Antwoorden'] },
          { phase: 'Stap 3', title: 'Informatie verbeteren', description: 'We brengen hiaten, tegenstrijdigheden en onduidelijkheden terug in heldere pagina’s, bedrijvenprofielen en onderbouwende bronnen.', tags: ['Content', 'Structuur', 'Autoriteit'] },
          { phase: 'Stap 4', title: 'Meten en bijsturen', description: 'We herhalen relevante vragen, vergelijken antwoorden en bepalen welke verbetering de volgende grootste waarde heeft.', tags: ['Monitoring', 'Evaluatie', 'Vervolg'] },
        ],
      },
      {
        type: 'checklist', eyebrow: 'Praktische verbeterpunten', title: 'Waar we op controleren',
        items: ['Duidelijke omschrijvingen van wie je bent en wat je aanbiedt', 'Consistente bedrijfsgegevens op je eigen site en externe platforms', 'Antwoordgerichte pagina’s voor relevante vragen en diensten', 'Onderbouwende bronnen, voorbeelden en actuele informatie', 'Logische interne links tussen diensten, auteurschap en kennisbank'],
      },
    ],
  ),
  makeSubservice('geo', 'Google AI Overviews', 'google-ai-overviews', 'Optimalisatie voor Google AI Overviews versterkt de duidelijkheid en bruikbaarheid van je pagina’s.', 'Je wilt dat pagina’s vragen helder beantwoorden en hun informatie goed onderbouwen.', 'We verbinden zoekintentie, inhoudskwaliteit en technische toegankelijkheid in een gerichte analyse.', ['een pagina-analyse', 'advies voor antwoordgerichte inhoud', 'een lijst met verbeterpunten']),
];

const webdesignSubservices = [
  makeSubservice('webdesign', 'Website laten maken', 'website-laten-maken', 'Een nieuwe website die helder communiceert, snel werkt en aansluit op je doelen.', 'Je organisatie is gegroeid, je huidige website past niet meer bij je aanbod of je mist een goed fundament voor digitale groei.', 'We beginnen bij je doelgroep, aanbod en gesprekken die je wilt stimuleren. Daarna zetten we informatie, structuur en vormgeving om in een heldere, gebruiksvriendelijke website.', ['een heldere websitestructuur', 'een responsief ontwerp', 'een technische oplevering']),
  makeSubservice('webdesign', 'Website redesign', 'website-redesign-voorbereiden', 'Een gerichte herontwikkeling van je bestaande website, zonder onnodig of ondoordacht extra werk.', 'Je website ziet er verouderd uit, presteert slecht of staat inhoudelijk vol met keuzes uit het verleden.', 'We beoordelen bestaande inhoud, gebruikersbehoefte en prestaties. Vervolgens maken we keuzes voor structuur, inhoud en ontwerp voordat we de nieuwe site bouwen.', ['een redactiekader voor de herontwikkeling', 'een nieuwe sitemap', 'een gerichte migratie en oplevering']),
  makeSubservice('webdesign', 'Toegankelijke website', 'toegankelijke-website', 'Een website die voor meer mensen goed te gebruiken is, met heldere navigatie en toegankelijke interacties.', 'Je wilt voldoen aan toegankelijkheidsverwachtingen, maar weet niet welke problemen in je website spelen.', 'We onderzoeken navigatie, leesbaarheid, toetsenbordbediening en componenten en vertalen bevindingen naar praktische verbeteringen.', ['een toegankelijkheidscheck', 'geprioriteerde verbeterpunten', 'een concrete implementatielijst']),
];

export const services: ServiceHub[] = [
  {
    slug: 'seo', name: 'SEO', title: 'SEO: organische vindbaarheid verbeteren | CF Media',
    description: 'Verbeter de organische vindbaarheid van je website met technische SEO, contentstrategie, linkbuilding en lokale SEO.',
    summary: 'SEO helpt je website beter aansluiten op wat mensen zoeken en hoe zoekmachines pagina’s begrijpen.',
    problem: 'Je website krijgt weinig organisch bezoek of je weet niet welke verbeteringen het meeste verschil maken.',
    approach: 'We bekijken techniek, inhoud en structuur in samenhang. Daarna prioriteren we verbeteringen die passen bij je doelen.',
    deliverables: ['inzicht in je huidige vindbaarheid', 'geprioriteerd advies', 'ondersteuning bij uitvoering'],
    hub: 'seo', audience: 'SEO is relevant als je website structureel bezoekers uit zoekmachines moet aantrekken en je bereid bent te investeren in techniek en inhoud.',
    contentBlocks: [
      {
        type: 'steps', eyebrow: 'Van vraag naar plan', title: 'Zo pakken we SEO aan',
        intro: 'We beginnen met inzicht in je huidige situatie en werken toe naar verbeteringen die je team kan uitvoeren en volgen.',
        steps: [
          { phase: 'Fase 1', title: 'Doelen en uitgangspunt', description: 'We bespreken je doelen, doelgroep en huidige website. Samen bepalen we wat een goede nulmeting voor jouw situatie bevat.', tags: ['Doelen', 'Nulmeting', 'Zoekvragen'] },
          { phase: 'Fase 2', title: 'Onderzoek en prioriteiten', description: 'We onderzoeken techniek, inhoud en interne structuur. De bevindingen ordenen we op relevantie en benodigde inspanning.', tags: ['Techniek', 'Content', 'Structuur'] },
          { phase: 'Fase 3', title: 'Verbeterplan', description: 'Je krijgt een concreet plan met aanbevelingen, volgorde en uitleg voor de mensen die het werk uitvoeren.', tags: ['Aanbevelingen', 'Planning'] },
          { phase: 'Fase 4', title: 'Uitvoeren en bijsturen', description: 'We ondersteunen bij de uitvoering en bespreken wat er is aangepast en wat daarna aandacht verdient.', tags: ['Uitvoering', 'Evaluatie'] },
        ],
      },
      {
        type: 'text', eyebrow: 'Samenwerken', title: 'Inzicht vóór extra werk',
        paragraphs: ['Je weet vooraf waar we naar kijken en waarom iets prioriteit krijgt.', 'We stemmen de omvang van het werk af op je doelen, website en beschikbare middelen.'],
      },
    ],
    subservices: seoSubservices, category: 'seo', faq: hubFaq('SEO'),
  },
  {
    slug: 'geo', name: 'GEO', title: 'GEO: vindbaar in AI-zoekmachines | CF Media',
    description: 'GEO helpt je informatie beter vindbaar te maken in ChatGPT, Perplexity en Google AI Overviews.',
    summary: 'GEO staat voor Generative Engine Optimization: je informatie begrijpelijk en bruikbaar maken voor AI-zoekmachines zoals ChatGPT, Perplexity en Google AI Overviews.',
    problem: 'Je weet niet hoe AI-zoekmachines je organisatie vinden, begrijpen of noemen.',
    approach: 'We maken je openbare informatie duidelijk, controleerbaar en goed gestructureerd. GEO bouwt voort op een sterke inhoudelijke en technische basis.',
    deliverables: ['inzicht in je AI-vindbaarheid', 'advies voor betrouwbare informatie', 'prioriteiten voor je website'],
    hub: 'geo', audience: 'GEO past bij organisaties die hun informatie ook in nieuwe AI-zoekervaringen helder beschikbaar willen maken.',
    contentBlocks: [
      {
        type: 'steps', eyebrow: 'Onderzoek / verbeteren / evalueren', title: 'Een zorgvuldige GEO-aanpak',
        intro: 'GEO begint met vragen die voor je organisatie relevant zijn. We maken informatie controleerbaar voordat we verbeteringen voorstellen.',
        steps: [
          { phase: 'Fase 1', title: 'Kies relevante vragen', description: 'We bepalen welke onderwerpen en AI-zoekervaringen passen bij je doelgroep en diensten.', tags: ['Doelgroep', 'Vragen', 'Onderwerpen'] },
          { phase: 'Fase 2', title: 'Bekijk bronnen en antwoorden', description: 'We onderzoeken je website en relevante openbare bronnen. Antwoorden behandelen we als momentopname, niet als vaste belofte.', tags: ['Bronnen', 'Nulmeting'] },
          { phase: 'Fase 3', title: 'Maak informatie duidelijker', description: 'We verbeteren waar nodig de structuur, onderbouwing en samenhang van je openbare informatie.', tags: ['Inhoud', 'Bronvermelding', 'Structuur'] },
          { phase: 'Fase 4', title: 'Evalueer en stel bij', description: 'We bekijken opnieuw hoe je belangrijkste informatie wordt gevonden en bepalen welke vervolgstap passend is.', tags: ['Evaluatie', 'Vervolg'] },
        ],
      },
    ],
    subservices: geoSubservices, category: 'geo', faq: hubFaq('GEO'),
  },
  {
    slug: 'webdesign', name: 'Webdesign', title: 'Website laten maken: helder, snel en toegankelijk | CF Media',
    description: 'Laat een nieuwe website maken die duidelijk communiceert, goed werkt op elk apparaat en ruimte laat voor groei.',
    summary: 'Websites bouwen voor organisaties die helder willen communiceren, bezoekers goed willen begeleiden en een sterke basis nodig hebben voor SEO en conversie.',
    problem: 'Je huidige website beantwoordt niet goed genoeg wie je bent, wat je doet en waarom een bezoeker bij jou moet zijn.',
    approach: 'We bepalen samen wie je wilt bereiken en welke actie je website moet ondersteunen. Daarna combineren we strategie, informatiearchitectuur, ontwerp en techniek tot één bruikbare website.',
    deliverables: ['een strategie voor inhoud en gebruikers', 'een responsief, toegankelijk ontwerp', 'een website die klaar is voor de volgende fase'],
    hub: 'webdesign', audience: 'Webdesign past bij organisaties die een nieuwe website nodig hebben of hun bestaande site gericht willen vernieuwen.',
    contentBlocks: [
      {
        type: 'steps', eyebrow: 'Van doel naar live website', title: 'Zo maken we je website',
        intro: 'We beginnen met de keuzes die bepalen of de website werkt, niet met een willekeurig ontwerp. Elke fase levert een concreet beslispunt op.',
        steps: [
          { phase: 'Fase 1', title: 'Doel, doelgroep en inhoud', description: 'We brengen je aanbod, doelgroep, concurrentie en gewenste acties in kaart. Daardoor ontstaat een duidelijke basis voor de website.', tags: ['Doelen', 'Doelgroep', 'Bericht'] },
          { phase: 'Fase 2', title: 'Structuur en wireframes', description: 'We ordenen pagina’s en content tot een logische gebruikersreis. Alle belangrijke vragen krijgen een duidelijke plek.', tags: ['Sitemap', 'Structuur', 'Wireframes'] },
          { phase: 'Fase 3', title: 'Ontwerp en bouw', description: 'We maken het ontwerp visueel en bouwend responsief. We houden toegankelijkheid, leesbaarheid en beheerbaarheid in het proces.', tags: ['Ontwerp', 'Frontend', 'Toegankelijkheid'] },
          { phase: 'Fase 4', title: 'Controle, livegang en groei', description: 'We testen de website op relevante apparaten en browsers, controleren de technische basis en plannen een zorgvuldige livegang.', tags: ['Testen', 'SEO-basis', 'Livegang'] },
        ],
      },
    ],
    subservices: webdesignSubservices, category: 'webdesign', faq: hubFaq('Webdesign'),
  },
];

export const allServicePages = services.flatMap((service) => [service, ...service.subservices]);

export const serviceKey = (slug: string) => slug.replace('/', '-');

const overridable = ['summary', 'problem', 'approach', 'deliverables', 'audience', 'faq', 'contentBlocks'] as const;
const hasValue = (value: unknown) => (Array.isArray(value) ? value.length > 0 : typeof value === 'string' && value.trim() !== '');

export function applyServiceOverrides(overrides: Map<string, Record<string, any>>): ServiceHub[] {
  const merge = <T extends ServicePage>(page: T): T => {
    const data = overrides.get(serviceKey(page.slug));
    if (!data) return page;
    const next: Record<string, any> = { ...page };
    for (const key of overridable) if (hasValue(data[key])) next[key] = data[key];
    if (data.seo) {
      next.seo = data.seo;
      if (data.seo.title?.trim()) next.title = data.seo.title.trim();
      if (data.seo.description?.trim()) next.description = data.seo.description.trim();
    }
    return next as T;
  };
  return services.map((hub) => ({ ...merge(hub), subservices: hub.subservices.map(merge) }));
}