export interface TierDefault { name: string; scope: string; includes: string[] }

export const pageDefaults = {
  home: {
    heroEyebrow: 'Fabian Clemens · SEO & GEO freelancer',
    heroTitle: 'Gevonden worden is geen toeval. Het is vakwerk.',
    heroIntro: 'Ik help je om beter gevonden te worden in zoekmachines en AI-zoekervaringen. Met SEO en GEO die daadwerkelijk resulteren.',
    heroLinkLabel: 'Daag me uit',
    servicesTitle: 'Zichtbaar waar je klant zoekt. In Google én in AI.',
    servicesIntro: 'Organische vindbaarheid en AI-herkenning hangen samen. Pas als je SEO en GEO goed invult, haal je het maximale uit je zoekvindingsstrategie.',
    caseTitle: 'Goed werk laat zich zien.',
    caseText: 'Ik deel cases zodra de klantnaam, aanpak en uitkomst goedgekeurd zijn.',
    processTitle: 'Van eerste vraag tot campagnes die blijven groeien.',
    processIntro: 'Elke samenwerking volgt dezelfde stappen. Zo weet je vooraf precies waar ik aan werk en hoe we van start naar resultaat komen.',
    founderTitle: 'Fabian Clemens',
    founderRole: 'SEO & GEO freelancer',
    founderText: 'Ik help organisaties met SEO en GEO. Mijn persoonlijke verhaal voeg ik later toe.',
    ctaTitle: 'Plan een kennismakingsgesprek.',
    ctaText: 'Vertel waar je aan werkt. Ik denk mee over een passende eerste stap voor je website.',
  },
  tarieven: {
    heroTitle: 'Een pakket dat past bij je website.',
    heroIntro: 'SEO en GEO bied ik in drie niveaus aan. De juiste omvang hangt af van je website, aanbod en doelen. Bedragen bespreek ik in een voorstel op basis van de afgesproken scope.',
    groupName: 'SEO + GEO',
    groupIntro: 'In elk niveau combineer ik organische vindbaarheid met zichtbaarheid in AI-zoekervaringen. De omvang bepaalt hoe diep ik je website, content en bronnen onderzoek.',
    tiers: [
      { name: 'Fundament', scope: 'Voor een compacte website en een eerste, afgebakende optimalisatieslag.', includes: ['SEO: techniek, indexeerbaarheid en belangrijkste pagina’s', 'GEO: AI-zichtbaarheid van je belangrijkste diensten', 'Gecombineerde prioriteitenlijst voor de eerste verbeteringen'] },
      { name: 'Groei', scope: 'Voor websites met meerdere diensten, doelgroepen of contentclusters.', includes: ['SEO: techniek, content en interne links per thema', 'GEO: vragen, bronnen en inhoud per onderwerpcluster', 'Werkplan met prioriteiten per onderdeel'] },
      { name: 'Schaal', scope: 'Voor grote websites, uitgebreide contentstructuren of meerdere locaties.', includes: ['SEO: brede technische en inhoudelijke analyse', 'GEO: zichtbaarheid en bronstructuur over meerdere onderdelen', 'Gefaseerde roadmap voor SEO- en GEO-verbeteringen'] },
    ] as TierDefault[],
    customEyebrow: 'Voor meer wensen',
    customTitle: 'Jouw situatie vraagt om een eigen aanpak.',
    customText: 'Als je SEO en GEO wilt combineren met andere diensten of aangepaste werkzaamheden, bepaal ik samen met jou een plan dat past.',
    customPoints: ['SEO-audit of GEO-audit', 'Contentstrategie en linkbuilding', 'Lokale SEO of AI-optimalisatie'],
    notesTitle: 'Dit spreken we samen af.',
    notes: ['De werkzaamheden en grenzen van de opdracht.', 'De prijs en eventuele btw in het voorstel.', 'De planning en wat we van elkaar nodig hebben.', 'Hoe we omgaan met wijzigingen buiten de afgesproken scope.'],
    ctaTitle: 'Leg je situatie aan mij voor.',
  },
  'over-mij': {
    name: 'Fabian Clemens',
    role: 'SEO & GEO freelancer in Den Haag',
    intro: 'Ik ben Fabian Clemens, SEO & GEO freelancer. Mijn persoonlijke verhaal voeg ik later toe.',
    storyTitle: 'Mijn verhaal volgt.',
    story: '[Mijn verhaal later toevoegen.]',
    expertise: ['SEO', 'GEO'],
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/fabian-clemens-0675bbaa/' },
      { label: 'Frankwatching', href: 'https://www.frankwatching.com/archive/author/fabian-clemens/' },
    ],
    ctaTitle: 'Heb je een vraag over je website of content?',
  },
};

export type PageSlug = keyof typeof pageDefaults;

export const pageLabels: Record<PageSlug, { label: string; path: string }> = {
  home: { label: 'Homepage', path: '/' },
  tarieven: { label: 'Tarieven', path: '/tarieven/' },
  'over-mij': { label: 'Over mij', path: '/over-mij/' },
};
