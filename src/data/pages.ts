export interface TierDefault { name: string; scope: string; includes: string[] }

export const pageDefaults = {
  home: {
    heroEyebrow: 'Freelance SEO specialist · 9+ jaar ervaring',
    heroTitle: 'Gevonden in Google. Gekozen door AI.',
    heroIntro: 'Ik ben freelance seo specialist en help je om beter gevonden te worden in zoekmachines en AI-zoekervaringen. Met SEO en GEO die daadwerkelijk resulteren.',
    heroLinkLabel: 'Daag me uit',
    servicesTitle: 'Zichtbaar waar je klant zoekt. In Google én in AI.',
    servicesIntro: 'Organische vindbaarheid en AI-herkenning hangen samen. Pas als je SEO en GEO goed invult, haal je het maximale uit je zoekvindingsstrategie.',
    caseTitle: 'Goed werk laat zich zien.',
    caseText: 'Ik deel cases zodra de klantnaam, aanpak en uitkomst goedgekeurd zijn.',
    processTitle: 'Van eerste vraag tot campagnes die blijven groeien.',
    processIntro: 'Elke samenwerking volgt dezelfde stappen. Zo weet je vooraf precies waar ik aan werk en hoe we van start naar resultaat komen.',
    founderTitle: 'Fabian Clemens',
    founderRole: 'Freelance SEO & GEO specialist',
    founderText: 'Als freelance seo specialist help ik organisaties met SEO en GEO. Mijn persoonlijke verhaal voeg ik later toe.',
    ctaTitle: 'Plan een kennismakingsgesprek.',
    ctaText: 'Vertel waar je aan werkt. Ik denk mee over een passende eerste stap voor je website.',
  },
  'over-mij': {
    name: 'Fabian Clemens',
    role: 'Freelance SEO specialist in Den Haag',
    intro: 'Ik ben Fabian Clemens, freelance seo specialist. Mijn persoonlijke verhaal voeg ik later toe.',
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
  'over-mij': { label: 'Over mij', path: '/over-mij/' },
};
