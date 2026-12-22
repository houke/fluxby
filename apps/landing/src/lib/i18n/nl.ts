import { webMcpNl, type LandingWebMcpCopy } from './webmcp';
import {
  transactionReviewHelpNl,
  type TransactionReviewHelp,
} from './transaction-review-help';
// Dutch translations for the Fluxby landing page

export interface LandingTranslationKeys {
  webMcp: LandingWebMcpCopy;
  transactionReviewHelp: TransactionReviewHelp;
  nav: {
    features: string;
    screenshots: string;
    getStarted: string;
  };
  downloads: {
    title: string;
    description: string;
    mac: {
      name: string;
      description: string;
      aarchLabel: string;
      x64Label: string;
    };
    windows: {
      name: string;
      description: string;
      label: string;
      x64Label: string;
      arm64Label: string;
    };
    linux: {
      name: string;
      description: string;
      label: string;
      appimageLabel: string;
      debLabel: string;
      rpmLabel: string;
    };
    pwa: {
      name: string;
      description: string;
      installButton: string;
      installedBadge: string;
      openButton: string;
      browserInstructions: {
        ios: string;
        android: string;
        desktop: string;
      };
    };
    note: string;
  };
  common: {
    copied: string;
  };
  metadata: {
    default: { title: string; description: string };
    pages: {
      features: { title: string; description: string };
      pricing: { title: string; description: string };
      updates: { title: string; description: string };
      about: { title: string; description: string };
      docs: { title: string; description: string };
      help: { title: string; description: string };
    };
  };
  hero: {
    title: string;
    subtitle: string;
    description: string;
    getStarted: string;
    scrollDown: string;
  };
  features: {
    title: string;
    titleHighlight: string;
    subtitle: string;
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  screenshots: {
    title: string;
    titleHighlight: string;
    titleEnd: string;
    subtitle: string;
    items: Array<{
      title: string;
      description: string;
      features: string[];
    }>;
  };
  developer: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    features: Array<{
      title: string;
      description: string;
    }>;
    endpoints: Array<{
      method: string;
      path: string;
      description: string;
    }>;
    endpointsTitle: string;
    moreEndpoints: string;
    viewDocs: string;
    tryApp: string;
  };
  cta: {
    title: {
      part1: string;
      highlight: string;
      part2: string;
    };
    description: string;
    getStarted: string;
  };
  footer: {
    description: string;
    product: {
      title: string;
      features: string;
      pricing: string;
      updates: string;
      about: string;
    };
    support: {
      title: string;
      helpCenter: string;
      developerDocs: string;
      privacyPolicy: string;
      termsOfService: string;
    };
    copyright: string;
    github: string;
  };
  testimonials: {
    title: string;
    titleHighlight: string;
    subtitle: string;
    items: Array<{
      name: string;
      role: string;
      content: string;
      avatar: string;
    }>;
    stats: {
      users: string;
      usersLabel: string;
      saved: string;
      savedLabel: string;
      rating: string;
      ratingLabel: string;
      countries: string;
      countriesLabel: string;
    };
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  helpSection: Record<string, any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  docs: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  helpCenter: Record<string, any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  legal: Record<string, any>;
  errors: {
    notFound: string;
    notFoundDescription: string;
    goHome: string;
    goBack: string;
  };
  animations: {
    dashboard: {
      total: string;
      categories: Record<string, string>;
    };
    transactions: {
      date: string;
      income: string;
      categories: Record<string, string>;
    };
    categories: {
      groups: Record<string, string>;
      subcategories: Record<string, string>;
    };
    budgets: {
      leftThisMonth: string;
      spent: string;
      budget: string;
      remaining: string;
      overBudget: string;
      categories: Record<string, string>;
    };
    analytics: {
      title: string;
      month: string;
      total: string;
      income: string;
      expenses: string;
      months: string[];
    };
    subscriptions: {
      monthlyTotal: string;
      active: string;
      pending: string;
      frequencies: Record<string, string>;
      gym: string;
      nextPayment: string;
      priceIncrease: string;
      update: string;
    };
    import: {
      dropzone: string;
      or: string;
      browse: string;
      uploading: string;
      processing: string;
      detecting: string;
      importing: string;
      done: string;
      fileName: string;
      transactionsImported: string;
      dragHint: string;
    };
    sync: {
      discovering: string;
      connecting: string;
      syncing: string;
      complete: string;
      device1: string;
      device2: string;
      transactions: string;
      categories: string;
      p2pEncrypted: string;
    };
  };
}

export const nl: LandingTranslationKeys = {
  webMcp: webMcpNl,
  transactionReviewHelp: transactionReviewHelpNl,
  metadata: {
    default: {
      title: 'Fluxby - Maakt geldbeheer leuk',
      description:
        'Ontdek Fluxby, de leukste manier om je financiën te beheren. Volg transacties, budgetten en meer met onze schattige digitale mascotte.',
    },
    pages: {
      features: {
        title: 'Functies / Fluxby',
        description:
          'Ontdek waarom Fluxby meer is dan alleen een finance app. Je financiële mascotte die geldbeheer leuk en stressvrij maakt.',
      },
      pricing: {
        title: 'Prijzen / Fluxby',
        description:
          'Fluxby is en blijft volledig gratis. Geen verborgen kosten, geen premium versie, geen abonnement.',
      },
      updates: {
        title: 'Updates / Fluxby',
        description:
          'Blijf op de hoogte van de nieuwste ontwikkelingen en verbeteringen in Fluxby.',
      },
      about: {
        title: 'Over / Fluxby',
        description:
          '1 developer, 2.5 weken, 4 LLM modellen, 375 prompts, 0 regels code',
      },
      docs: {
        title: 'API Documentatie / Fluxby',
        description:
          'Volledige API documentatie voor Fluxby. Leer hoe je integraties bouwt met onze lokale finance API.',
      },
      help: {
        title: 'Help Centrum / Fluxby',
        description:
          'Vind antwoorden op je vragen over Fluxby. Gebruikershandleidingen, tutorials en ontwikkelaarsdocumentatie.',
      },
    },
  },
  // Navigation
  nav: {
    features: 'Functies',
    screenshots: 'Screenshots',
    getStarted: 'Aan de slag',
  },
  downloads: {
    title: 'Download Fluxby',
    description:
      'Kies je platform en begin vandaag nog met het beheren van je financiën.',
    mac: {
      name: 'macOS',
      description: 'Voor Apple Silicon en Intel Macs',
      aarchLabel: 'Apple Silicon',
      x64Label: 'Intel Mac',
    },
    windows: {
      name: 'Windows',
      description: 'Voor Windows 10 en 11',
      label: 'Download voor Windows',
      x64Label: 'x64',
      arm64Label: 'ARM64',
    },
    linux: {
      name: 'Linux',
      description: 'Packages voor alle grote Linux distributies.',
      label: 'Download',
      appimageLabel: 'AppImage',
      debLabel: 'DEB',
      rpmLabel: 'RPM',
    },
    pwa: {
      name: 'Browser (PWA)',
      description:
        'Installeer direct vanuit je browser. Geen download nodig, werkt offline.',
      installButton: 'Installeren als app',
      installedBadge: 'Geïnstalleerd',
      openButton: 'Fluxby openen',
      browserInstructions: {
        ios: 'Tik in Fluxby op het Deel-icoon en dan "Zet op beginscherm"',
        android:
          'Tik in Fluxby op het menu (⋮) en dan "Toevoegen aan startscherm"',
        desktop:
          'Open Fluxby in je browser en klik daarna op het installatie-icoon in de adresbalk',
      },
    },
    note: 'Je hoeft niets te installeren om Fluxby te gebruiken; het werkt volledig in je browser. Deze downloads zijn beschikbaar voor gebruikers die de voorkeur geven aan een dedicated applicatie op hun systeem.',
  },
  common: {
    copied: 'Gekopieerd!',
  },

  // Hero
  hero: {
    title: 'Ontmoet',
    subtitle: 'je schattige financiële mascotte!',
    description:
      'Maak geldbeheer leuk met je eigen digitale mascotte. Volg uitgaven, stel doelen en krijg betere inzichten in je uitgaven! Volledig gratis voor altijd.',
    getStarted: 'Beginnen 🚀',
    scrollDown: 'Scroll naar beneden',
  },

  // Features
  features: {
    title: 'Waarom kiezen voor',
    titleHighlight: 'Fluxby',
    subtitle:
      'Meer dan alleen een financiële app - Fluxby is je financiële mascotte die geldbeheer heerlijk en stressvrij maakt.',
    items: [
      {
        title: 'Slimme transactie tracking',
        description:
          'Categoriseer uitgaven en inkomsten met je eigen regels. Optionele TypeSafe AI helpt bij transacties zonder passende regel wanneer je je API-sleutel toevoegt.',
      },
      {
        title: 'Mooie analytics',
        description:
          'Prachtige grafieken die het begrijpen van je financiën leuk maken. Zie je geld groeien met interactieve visualisaties.',
      },
      {
        title: 'Budget doelen',
        description:
          'Stel schattige budgetdoelen in met Fluxby die je aanmoedigt. Bekijk je voortgang met leuke animaties en feestelijke confetti.',
      },
      {
        title: '100% lokaal & privé',
        description:
          'Je financiële database blijft op je apparaat. Optionele synchronisatie deelt gegevens met gekoppelde apparaten; optionele TypeSafe AI verstuurt beperkte gegevens voor de functies die je inschakelt.',
      },
      {
        title: 'Apparaat synchronisatie',
        description:
          'Synchroniseer gegevens tussen gekoppelde apparaten terwijl beide online zijn. Peer-to-peersynchronisatie deelt gegevens zonder centrale financiële database.',
      },
      {
        title: 'Bank CSV import',
        description:
          'Exporteer eenvoudig transacties van je bank en importeer ze in Fluxby. Werkt met meerdere banken.',
      },
    ],
  },

  // Screenshots
  screenshots: {
    title: 'Zie',
    titleHighlight: 'Fluxby',
    titleEnd: 'in actie',
    subtitle:
      'Mooie, intuïtieve interface ontworpen om financieel beheer leuk te maken voor iedereen.',
    items: [
      {
        title: 'Dashboard overzicht',
        description:
          'Krijg een compleet beeld van je financiële gezondheid in één oogopslag. Zie je maandelijkse inkomsten, uitgaven en spaartrend met mooie visualisaties.',
        features: [
          'Realtime saldo updates',
          'Maandelijkse inkomsten vs uitgaven grafiek',
          'Recente transacties lijst',
        ],
      },
      {
        title: 'Transactie beheer',
        description:
          'Categoriseer en volg eenvoudig al je uitgaven en inkomsten. Slimme categorisatie helpt je uitgavenpatronen te begrijpen.',
        features: [
          'Auto-categorisatie',
          'Zoeken en filteren',
          'Bulk bewerking',
        ],
      },
      {
        title: 'Budget planning',
        description:
          'Stel je uitgavendoelen in en monitor ze met visuele voortgangsbalken. Blijf op koers en krijg meldingen wanneer je limieten nadert.',
        features: [
          'Aangepaste budget categorieën',
          'Voortgang tracking',
          'Uitgaven alerts',
        ],
      },
      {
        title: 'Analytics & inzichten',
        description:
          'Duik diep in je financiële data met uitgebreide analytics. Begrijp waar je geld naartoe gaat met categorie-indelingen.',
        features: [
          'Categorie cirkeldiagrammen',
          'Trend analyse',
          'Jaar-op-jaar vergelijking',
        ],
      },
      {
        title: 'Categorie beheer',
        description:
          'Maak en pas categorieën aan die passen bij je levensstijl. Wijs kleuren, iconen toe en stel automatische categorisatie regels in.',
        features: [
          'Aangepaste kleuren & iconen',
          'Auto-categorisatie regels',
          'Subcategorie ondersteuning',
        ],
      },
      {
        title: 'Abonnementen tracker',
        description:
          'Houd al je terugkerende betalingen bij. Fluxby detecteert automatisch je abonnementen en waarschuwt bij prijswijzigingen.',
        features: [
          'Automatische detectie',
          'Prijswijziging alerts',
          'Maandelijks overzicht',
        ],
      },
      {
        title: 'Eenvoudige CSV import',
        description:
          'Importeer je banktransacties in seconden. Sleep je CSV-export en Fluxby doet de rest.',
        features: [
          'Drag & drop upload',
          'Meerdere bank ondersteuning',
          'Duplicaat detectie',
        ],
      },
      {
        title: 'Apparaat synchronisatie',
        description:
          'Houd je data gesynchroniseerd op al je apparaten. Peer-to-peer sync betekent dat je data direct tussen apparaten reist - geen cloud nodig.',
        features: [
          'Directe apparaat-naar-apparaat sync',
          'End-to-end versleuteld',
          'Werkt op lokaal netwerk',
        ],
      },
    ],
  },

  // Developer
  developer: {
    badge: 'Developer API',
    title: 'Bouw met',
    titleHighlight: 'Fluxby API',
    subtitle:
      'Krijg programmatisch toegang tot je financiële data. Maak aangepaste integraties, dashboards of automatiseer je workflows.',
    features: [
      {
        title: 'RESTful API',
        description:
          'Schone REST endpoints voor alle data operaties. Transacties, categorieën, budgetten en analytics.',
      },
      {
        title: 'OpenAPI/Swagger',
        description:
          'Interactieve API documentatie op /api/docs. Probeer endpoints direct in je browser.',
      },
      {
        title: 'Eenvoudige integratie',
        description:
          'JSON responses, standaard HTTP methodes. Bouw aangepaste dashboards of automatiseringen.',
      },
    ],
    endpoints: [
      {
        method: 'GET',
        path: '/api/transactions',
        description: 'Transacties weergeven',
      },
      {
        method: 'GET',
        path: '/api/analytics/dashboard',
        description: 'Dashboardstatistieken',
      },
      {
        method: 'GET',
        path: '/api/categories',
        description: 'Alle categorieën',
      },
      {
        method: 'POST',
        path: '/api/import/csv',
        description: 'Bank-CSV importeren',
      },
    ],
    endpointsTitle: 'API endpoints',
    moreEndpoints: '... en 20+ meer endpoints',
    viewDocs: 'Bekijk API docs',
    tryApp: 'Probeer de app',
  },

  // Help Center Section (Landing)
  helpSection: {
    badge: 'Helpcentrum',
    title: 'Hulp nodig?',
    titleHighlight: 'We staan voor je klaar',
    subtitle:
      'Van startgidsen tot gedetailleerde API-documentatie, vind alles wat je nodig hebt om het meeste uit Fluxby te halen.',
    avatarBadge: 'Hier om te helpen!',
    cardTitle: 'Je vriendelijke gids voor Fluxby',
    cardDescription:
      'Of je nu net begint of op zoek bent naar geavanceerde tips, ons Helpcentrum heeft alles wat je nodig hebt. Blader door gidsen, leer over budgetteren of duik in de API.',
    visitHelpCenter: 'Naar Helpcentrum',
    viewApiDocs: 'API Docs',
    features: [
      {
        title: 'Gebruikershandleiding',
        description:
          'Stap-voor-stap gidsen om je op weg te helpen en alle functies van Fluxby te leren beheersen.',
      },
      {
        title: 'API Documentatie',
        description:
          'Complete API-referentie voor developers die integraties willen bouwen.',
      },
      {
        title: 'Privacy & Beveiliging',
        description:
          'Leer hoe Fluxby je financiële data lokaal privé en veilig houdt.',
      },
    ],
    quickLinks: 'Snelle links:',
    linkBankConnection: 'Bank koppelen',
    linkBudgeting: 'Budgetteren',
    linkPrivacy: 'Privacy',
  },

  // CTA
  cta: {
    title: {
      part1: 'Klaar om te zien',
      highlight: 'waar',
      part2: 'je geld naartoe gaat?',
    },
    description:
      'Begin vandaag met Fluxby om transacties te volgen, uitgaven te categoriseren en te begrijpen waar je geld naartoe gaat — snel, privé en duidelijk.',
    getStarted: 'Beginnen 🚀',
  },

  // Footer
  footer: {
    description:
      'Fluxby is je persoonlijke financiële mascotte die geldbeheer leuk en stressvrij maakt. 100% lokaal, privé en schattig.',
    product: {
      title: 'Product',
      features: 'Functies',
      pricing: 'Prijzen',
      updates: 'Updates',
      about: 'Over',
    },
    support: {
      title: 'Ondersteuning',
      helpCenter: 'Helpcentrum',
      developerDocs: 'Developer Docs',
      privacyPolicy: 'Privacybeleid',
      termsOfService: 'Gebruiksvoorwaarden',
    },
    copyright: '© Fluxby. Alle rechten voorbehouden.',
    github: 'Bekijk op GitHub',
  },
  testimonials: {
    title: 'Geliefd door',
    titleHighlight: 'Iedereen',
    subtitle:
      'Sluit je aan bij duizenden blije gebruikers die hun relatie met geld hebben getransformeerd.',
    items: [
      {
        name: 'Sarah Chen',
        role: 'Freelance Designer',
        content:
          'Fluxby maakte het beheren van mijn freelance inkomsten zo leuk! De schattige animaties motiveren me echt om regelmatig mijn financiën te checken.',
        avatar: '👩‍🎨',
      },
      {
        name: 'Marcus Johnson',
        role: 'Kleine Ondernemer',
        content:
          'Eindelijk een financiële app die niet als een verplichting voelt. De interface van Fluxby is prachtig en de inzichten zijn echt nuttig.',
        avatar: '👨‍💼',
      },
      {
        name: 'Emma Rodriguez',
        role: 'Student',
        content:
          'Als iemand die een hekel had aan budgetteren, heeft Fluxby alles veranderd. De digitale mascotte maakt sparen belonend!',
        avatar: '👩‍🎓',
      },
    ],
    stats: {
      users: '10K+',
      usersLabel: 'Blije Gebruikers',
      saved: '€2M+',
      savedLabel: 'Geld Bespaard',
      rating: '4.9⭐',
      ratingLabel: 'App Store Score',
      countries: '50+',
      countriesLabel: 'Landen',
    },
  },
  docs: {
    badge: 'Docs',
    backToHome: 'Terug naar Home',
    swaggerDocs: 'Swagger Docs',
    footerText: 'Gebouwd met ❤️ voor developers.',
    nav: {
      gettingStarted: 'Aan de slag',
      introduction: 'Introductie',
      authentication: 'Authenticatie',
      architecture: 'Architectuur',
      profiles: 'Profielen & Multi-Tenancy',
      errors: 'Foutafhandeling',
      coreResources: 'Belangrijkste onderdelen',
      accounts: 'Rekeningen',
      transactions: 'Transacties',
      categories: 'Categorieën',
      budgets: 'Budgetten',
      subscriptions: 'Abonnementen',
      analytics: 'Analytics',
      addressBook: 'Adresboek',
      import: 'Import',
      data: 'Data beheer',
      tools: 'Hulpmiddelen',
      openapi: 'OpenAPI Spec',
      apiReference: 'Swagger Docs',
      helpCenter: 'Helpcentrum',
      ai: 'TypeSafe AI',
    },
    // Introduction page
    introduction: {
      title: 'Fluxby API Documentatie',
      subtitle:
        'Bouw krachtige integraties met je financiële gegevens. Toegang tot transacties, categorieën, budgetten en analyses via onze RESTful API.',
      quickStartTitle: 'Snelstart',
      quickStartText:
        'Ga binnen enkele minuten aan de slag. De API draait lokaal op http://localhost:3001/api zonder authenticatie voor lokale ontwikkeling.',
      whatCanYouBuildTitle: 'Wat kun je bouwen?',
      useCases: [
        {
          title: 'Aangepaste dashboards',
          description:
            'Bouw gepersonaliseerde financiële dashboards met je favoriete visualisatie library.',
        },
        {
          title: 'Automatiseringen',
          description:
            'Maak scripts die automatisch transacties categoriseren of rapporten genereren.',
        },
        {
          title: 'Mobiele apps',
          description:
            'Bouw mobiele companion apps die synchroniseren met je Fluxby data.',
        },
        {
          title: 'Notificaties',
          description:
            'Stel alerts in voor budgetlimieten, ongebruikelijke uitgaven of terugkerende betalingen.',
        },
      ],
      makeFirstRequest: 'Maak je eerste request',
      makeFirstRequestText:
        'Hier is een eenvoudig voorbeeld om je dashboard statistieken op te halen:',
      requestTitle: 'Request',
      responseTitle: 'Response',
      baseUrlTitle: 'Base URL',
      baseUrlText: 'Alle API endpoints zijn relatief aan de base URL:',
      nextStepsTitle: 'Volgende stappen',
      nextSteps: [
        'Leer over Authenticatie',
        'Begrijp Profielen & Multi-Tenancy',
        'Verken de Transacties API',
      ],
    },
    // Authentication page
    authentication: {
      title: 'Authenticatie',
      subtitle: 'Leer hoe je je API requests authenticeert met Fluxby.',
      localNote: 'Lokale Ontwikkeling',
      localNoteText:
        'De ontwikkelaars-API luistert standaard op 127.0.0.1. Externe toegang vereist HOST=0.0.0.0, API_ALLOW_REMOTE=1, een API_AUTH_TOKEN van minimaal 32 tekens en een expliciete CORS_ORIGIN. Stuur het token als Authorization: Bearer <token>.',
      profileIdTitle: 'De Profiel ID gebruiken',
      profileIdText:
        'X-Profile-ID selecteert de API-gegevensset. Het is geen authenticatie en geeft geen toegang tot de aparte webdatabase.',
      getProfileIdTitle: 'Je Profiel ID ophalen',
      option1Title: 'Gebruik een profiel uit de API-database',
      option1Text:
        'De API gebruikt een aparte database. Haal het profiel-ID op via GET /api/profiles; profiel-UUID’s uit de browser selecteren geen API-profielen.',
      option2Title: 'API-profielen ophalen',
      option2Text: 'Lijst alle profielen via het profielen endpoint:',
      errorHandlingTitle: 'Standaardprofiel selecteren',
      errorHandlingText:
        'Bij profielgebonden routes selecteert een verzoek zonder X-Profile-ID het oudste profiel van de API-gebruiker (met ID 1 als terugval). Stuur een numeriek profiel-ID om een andere gegevensset te selecteren. Een 401-antwoord wijst op een ontbrekend of ongeldig bearer-token wanneer tokenauthenticatie is ingeschakeld.',
      errorResponse: 'Foutmelding Response',
    },

    // Architecture page
    architecture: {
      title: 'Local-First Architectuur',
      subtitle:
        'Fluxby gebruikt een local-first architectuur waarbij al je data lokaal wordt opgeslagen en versleuteld. Geen cloud, geen servers die je data kunnen lezen.',
      zeroKnowledgeTitle: 'Zero-Knowledge Design',
      zeroKnowledgeText:
        'De ontgrendelde hoofdsleutel staat in het geheugen. Een kopie, versleuteld met een sleutel afgeleid van je wachtwoord, wordt lokaal opgeslagen zodat je de database opnieuw kunt ontgrendelen.',
      platformsTitle: 'Ondersteunde Platformen',
      webDesc:
        'Draait in de browser met SQLite WASM. Data opgeslagen in OPFS (Origin Private File System).',
      desktopDesc: 'Native app voor Windows, macOS en Linux met Tauri 2.0.',
      headlessDesc:
        'Lokale API server voor scripts, automations en externe tools.',
      securityExample:
        'Opgeslagen database: versleutelde pagina’s in OPFS\nWachtwoordcontrole: PBKDF2-hash met salt in OPFS\nHoofdsleutel: versleuteld in OPFS; ontgrendeld in geheugen\nBack-ups: standaard apart versleutelde JSON met wachtwoord\nOntwikkelaars-API: aparte SQLite-database zonder versleuteling',
      securityTitle: 'Privacy Lock & Beveiliging',
      securityText:
        'De webdatabase gebruikt paginaversleuteling met een willekeurige hoofdsleutel. PBKDF2-SHA256 (100.000 iteraties) leidt de wachtwoordsleutel af die deze beschermt. Verificatiegegevens en de versleutelde hoofdsleutel staan in OPFS.',
      privacyNote:
        'Versleuteling beschermt opgeslagen databasepagina’s. Een ontgrendelde sessie kan je gegevens lezen. Optionele AI stuurt de beperkte context die je toestaat naar TypeSafe; gekoppelde synchronisatie stuurt gegevens naar het apparaat dat je goedkeurt. De ontwikkelaars-API gebruikt een aparte SQLite-database zonder versleuteling.',
      autoLockTitle: 'Auto-Lock',
      autoLockWeb: 'Master key wordt gewist bij page refresh of tab sluiten',
      autoLockDesktop: 'Master key wordt gewist bij app sluiten',
      autoLockIdle:
        'Vergrendelt standaard na 15 minuten inactiviteit; pas dit aan via Instellingen → Beveiliging',
      syncTitle: 'Synchronisatie',
      syncText:
        'Fluxby koppelt een expliciet goedgekeurd profiel tussen apparaten via WebRTC. Financiële gegevens gaan naar gekoppelde apparaten; signalerings- en relaydiensten kunnen de verbinding helpen opzetten. Wachtwoorden en lokale apparaatgegevens worden uitgesloten.',
      syncSchemaTitle: 'Sync Schema',
      conflictTitle: 'Conflict Resolutie (LWW)',
      conflictText:
        'Bij conflicten wint de meest recente wijziging (Last-Write-Wins). Bij gelijke timestamps beslist de device_id.',
      storageTitle: 'Storage Adapters',
      backupTitle: 'Backup & Herstel',
      backupText:
        'Instellingen → Gegevens & back-ups exporteert alle financiële tabellen. Herstellen valideert het bestand en toont de inhoud voordat gegevens worden vervangen. Vooraf wordt een herstelkopie opgeslagen.',
      backupDesktop:
        'Gebruik Instellingen → Gegevens & back-ups om een back-up te exporteren.',
      backupWeb:
        'Instellingen → Gegevens & back-ups start een JSON-back-updownload.',
      backupFormat:
        'JSON-back-ups bevatten een schemaversie, tabeloverzicht en controlesommen. Wachtwoordversleuteling staat standaard aan; een onversleutelde export bevat leesbare financiële gegevens.',
      tipTitle: 'Tip',
      tipText:
        'Bewaar back-ups buiten dit apparaat en onthoud het wachtwoord. Een gestarte download bewijst niet dat het bestand is opgeslagen; succesvol herstellen bevestigt dat de back-up leesbaar is.',

      apiVsWebTitle: 'API Server vs Web App: aparte databases',
      apiVsWebIntro:
        'Het is belangrijk om te begrijpen dat de API server en de web app volledig gescheiden databases gebruiken. Dit is een bewuste architectuurbeslissing voor maximale privacy.',
      importantTitle: 'Belangrijk',
      apiSeparateDbText:
        'De API-server heeft geen toegang tot de versleutelde webdatabase en ontvangt je hoofdwachtwoord niet. Webback-ups en API-exports hebben verschillende schema’s en zijn niet rechtstreeks uitwisselbaar. Gebruik een bank-CSV voor de API of bouw een gecontroleerde omzetting van gegevens en ID’s.',
      dataFlowTitle: 'De ontwikkelaars-API gebruiken',
      dataFlowText:
        'Om je data te gebruiken met de API server voor automations of custom integraties:',
      whySeparateTitle: 'Waarom gescheiden databases?',
      whySeparate1:
        'Zero-Knowledge: je master password verlaat nooit de browser. De API server kan je versleutelde data niet ontcijferen.',
      whySeparate2:
        'Privacy: je financiële data in de web app is volledig geïsoleerd en versleuteld.',
      whySeparate3:
        'Flexibiliteit: ontwikkelaars kunnen werken met een aparte, onversleutelde database zonder risico voor echte data.',
      whySeparate4:
        'Serverless: de web app werkt volledig offline (bijv. GitHub Pages) - geen server nodig.',
    },
    // Profiles page
    profiles: {
      title: 'Profielen & Multi-Tenancy',
      subtitle:
        'Beheer meerdere financiële profielen voor verschillende doeleinden - persoonlijk, zakelijk of project-gebaseerde tracking.',
      useCaseTitle: 'Toepassingen',
      useCase1: 'Scheid persoonlijke en zakelijke financiën',
      useCase2: 'Volg uitgaven voor specifieke projecten',
      useCase3: 'Beheer financiën voor meerdere gezinsleden',
      howItWorksTitle: 'Hoe Multi-Tenancy werkt',
      howItWorksText:
        'Elk profiel fungeert als een volledig geïsoleerde omgeving. Transacties, categorieën, budgetten en analytics zijn allemaal gebonden aan een specifiek profiel.',
      isolation: 'Data Isolatie',
      isolationDesc:
        'Elk profiel heeft zijn eigen transacties, categorieën en budgetten.',
      switching: 'Makkelijk Wisselen',
      switchingDesc:
        'Wissel tussen profielen door de X-Profile-ID header aan te passen.',
      customization: 'Volledige Aanpassing',
      customizationDesc:
        'Elk profiel kan verschillende categorieën, budgetten en instellingen hebben.',
      listProfilesTitle: 'Profielen Ophalen',
      listProfilesText: 'Haal alle profielen op om te zien wat beschikbaar is:',
      createProfileTitle: 'Profiel Aanmaken',
      createProfileText:
        'Maak een nieuw profiel aan met een naam en type (personal of business). Stel X-Language in op en of nl voor de standaardcategorieën. Maak demogegevens met een POST naar /api/profiles/{id}/seed-demo en language in de JSON-body; dit gaat voor X-Language. Zonder taalkeuze wordt Nederlands gebruikt. Bestaande gegevens behouden de taal waarin ze zijn aangemaakt.',
      profileTypesTitle: 'Profiel Types',
      tableType: 'Type',
      tableDescription: 'Beschrijving',
      personalDesc:
        'Voor het bijhouden van persoonlijke financiën, huishoudelijke uitgaven en spaardoelen.',
      businessDesc:
        'Voor freelance inkomsten, zakelijke uitgaven en project-gebaseerde tracking.',
      profileTypes: [
        {
          type: 'personal',
          description: 'Persoonlijke financiën',
          emoji: '👤',
        },
        {
          type: 'business',
          description: 'Zakelijke/freelance financiën',
          emoji: '💼',
        },
        {
          type: 'shared',
          description: 'Gezamenlijke/huishouden financiën',
          emoji: '👥',
        },
        { type: 'savings', description: 'Spaardoelen tracking', emoji: '🎯' },
        {
          type: 'investing',
          description: "Beleggingsportfolio's",
          emoji: '📈',
        },
      ],
      endpointsTitle: 'Profiel Endpoints',
      listProfiles: 'Lijst alle profielen',
      createProfile: 'Maak nieuw profiel',
      getProfile: 'Haal profiel op op ID',
      updateProfile: 'Update profiel',
      deleteProfile: 'Verwijder profiel',
      switchProfile: 'Wissel actief profiel',
      exampleTitle: 'Voorbeeld: Maak een Profiel',
      requestTitle: 'Request',
      responseTitle: 'Response',
      dataIsolationTitle: 'Data Isolatie',
      dataIsolationText: 'Elk profiel bevat zijn eigen:',
      dataIsolationItems: [
        'Bankrekeningen',
        'Transacties',
        'Categorieën en auto-categorisatie regels',
        'Budgetten',
        'Adresboek contacten',
      ],
      dataIsolationNote:
        'Data wordt nooit gedeeld tussen profielen. Het verwijderen van een profiel verwijdert permanent alle bijbehorende data.',
    },
    // Errors page
    errors: {
      title: 'Foutafhandeling',
      subtitle:
        'Leer hoe je fouten van de Fluxby API interpreteert en afhandelt.',
      httpStatusTitle: 'HTTP Status Codes',
      httpStatusText: 'De API gebruikt standaard HTTP status codes:',
      statusCodes: [
        { code: '200', description: 'OK - Request succesvol' },
        { code: '201', description: 'Created - Resource succesvol aangemaakt' },
        {
          code: '400',
          description: 'Bad Request - Ongeldige request parameters',
        },
        { code: '404', description: 'Not Found - Resource niet gevonden' },
        {
          code: '500',
          description: 'Internal Server Error - Er ging iets mis',
        },
      ],
      errorResponseTitle: 'Fout Response Formaat',
      errorResponseText:
        'Wanneer een fout optreedt, retourneert de API een JSON response met details:',
      commonErrorsTitle: 'Veelvoorkomende Fouten',
      invalidProfileTitle: 'Ongeldig Profiel ID',
      invalidProfileText:
        'Dit treedt op wanneer de X-Profile-ID header een ID bevat dat niet bestaat.',
      missingFieldsTitle: 'Verplichte Velden Ontbreken',
      missingFieldsText:
        'Dit treedt op wanneer verplichte velden niet zijn opgegeven in de request body.',
      resourceNotFoundTitle: 'Resource Niet Gevonden',
      resourceNotFoundText:
        'Dit treedt op wanneer je een resource probeert te benaderen die niet bestaat.',
      bestPracticesTitle: 'Best Practices',
      bestPractices: [
        'Controleer altijd de HTTP status code voordat je de response body parsed',
        'Implementeer retry logica voor 5xx fouten',
        'Log foutdetails voor debugging doeleinden',
        'Toon gebruikersvriendelijke foutmeldingen aan eindgebruikers',
      ],
    },
    // Accounts page
    accounts: {
      title: 'Rekeningen',
      subtitle:
        'Beheer bankrekeningen en volg saldi over al je financiële rekeningen.',
      listTitle: 'Rekeningen ophalen',
      listText: 'Haal alle rekeningen op voor het huidige profiel:',
      createTitle: 'Rekening aanmaken',
      createText: 'Voeg een nieuwe bankrekening toe:',
      requestBody: 'Request body',
      tableField: 'Veld',
      tableType: 'Type',
      tableRequired: 'Verplicht',
      tableDescription: 'Beschrijving',
      nameDesc: 'Weergavenaam voor de rekening',
      typeDesc: 'checking, savings of credit',
      ibanDesc: 'IBAN van de rekening',
      balanceDesc: 'Startsaldo (standaard: 0)',
      deleteTitle: 'Rekening verwijderen',
      deleteText:
        'Verwijder een rekening. Transacties gekoppeld aan deze rekening blijven behouden maar worden ontkoppeld.',
      deleteAllTitle: 'Alle rekeningen verwijderen',
      deleteAllText:
        'Verwijder alle rekeningen voor het huidige profiel. Alle transacties blijven behouden maar worden ontkoppeld van hun rekeningen.',
      noteTitle: 'Let op',
      noteText:
        'Beide verwijder endpoints behouden transacties door hun account_id op NULL te zetten. Transacties blijven toegankelijk maar zijn niet langer gekoppeld aan een rekening.',
      endpointsTitle: 'Rekening Endpoints',
      endpoints: {
        list: 'Lijst alle rekeningen',
        create: 'Maak nieuwe rekening',
        get: 'Haal rekening op op ID',
        update: 'Update rekening',
        delete: 'Verwijder rekening',
        reorder: 'Verander rekening volgorde',
      },
      accountObjectTitle: 'Het Rekening Object',
      fieldsTitle: 'Velden',
      fields: {
        id: 'Unieke identifier',
        iban: 'IBAN rekeningnummer',
        name: 'Display naam',
        type: 'Rekening type (checking, savings, credit)',
        currentBalance: 'Huidig saldo',
        sortOrder: 'Display volgorde',
        createdAt: 'Aanmaak timestamp',
      },
      createAccountTitle: 'Maak een Rekening',
      requestTitle: 'Request',
      responseTitle: 'Response',
      accountTypesTitle: 'Rekening Types',
      accountTypes: [
        { type: 'checking', description: 'Standaard betaalrekening' },
        { type: 'savings', description: 'Spaarrekening' },
        { type: 'credit', description: 'Creditcard rekening' },
      ],
    },
    // Transactions page
    transactions: {
      title: 'Transacties',
      subtitle:
        'Zoek, filter en beheer je financiële transacties. Importeer vanuit bankexports of maak handmatig aan.',
      listTitle: 'Transacties ophalen',
      listText: 'Haal transacties op met krachtige filteropties:',
      queryParams: 'Query parameters',
      startDateDesc: 'Filter vanaf deze datum (JJJJ-MM-DD)',
      endDateDesc: 'Filter tot deze datum (JJJJ-MM-DD)',
      categoryDesc: 'Filter op categorie ID of naam',
      typeDesc: 'inkomsten of uitgaven',
      searchDesc: 'Zoek in omschrijving en tegenpartij',
      limitDesc: 'Aantal resultaten (standaard: 50, max: 500)',
      pageDesc: 'Paginanummer voor paginering',
      updateTitle: 'Transactie bijwerken',
      updateText:
        'Wijzig een transactie om de categorie te veranderen, notities toe te voegen of andere velden bij te werken:',
      importTitle: 'Importeren vanuit CSV',
      importText: 'Bulk import transacties vanuit je bankexport:',
      supportedBanks: 'Ondersteunde banken',
      supportedBanksText:
        'Momenteel worden ING en ASN Bank CSV exports ondersteund. Meer banken worden toegevoegd in toekomstige updates.',
      endpointsTitle: 'Transactie Endpoints',
      endpoints: {
        list: 'Lijst transacties (met filters)',
        get: 'Haal transactie op op ID',
        update: 'Update transactie',
        delete: 'Verwijder transactie',
        deleteAll: 'Verwijder alle transacties',
      },
      transactionObjectTitle: 'Het Transactie Object',
      fieldsTitle: 'Velden',
      fields: {
        id: 'Unieke identifier',
        accountId: 'Gekoppelde rekening ID',
        date: 'Transactie datum',
        amount: 'Bedrag (positief = inkomsten, negatief = uitgaven)',
        description: 'Transactie omschrijving',
        opposingAccountIban: 'Tegenrekening IBAN',
        opposingAccountName: 'Tegenrekening naam',
        categoryId: 'Gekoppelde categorie ID',
        type: 'Type: income of expense',
        notes: 'Gebruiker notities',
      },
      filteringTitle: 'Transacties Filteren',
      filteringText:
        'Het GET /api/transactions endpoint ondersteunt uitgebreide filtering:',
      filterParams: {
        accountId: 'Filter op rekening',
        categoryId: 'Filter op categorie',
        startDate: 'Transacties vanaf datum',
        endDate: 'Transacties tot datum',
        type: 'Filter op type (income/expense)',
        search: 'Zoek in omschrijving',
        minAmount: 'Minimum bedrag',
        maxAmount: 'Maximum bedrag',
      },
      exampleTitle: 'Voorbeeld: Gefilterde Transacties',
      requestTitle: 'Request',
      responseTitle: 'Response',
    },
    // Categories page
    categories: {
      title: 'Categorieën',
      subtitle:
        'Organiseer je transacties met aangepaste categorieën. Stel kleuren, iconen en automatische categorisatieregels in.',
      listTitle: 'Categorieën ophalen',
      listText: 'Haal alle categorieën op met transactie-aantallen:',
      createTitle: 'Categorie aanmaken',
      createText: 'Voeg een nieuwe categorie toe met aangepaste stijl:',
      requestBody: 'Request body',
      nameDesc: 'Weergavenaam van de categorie',
      colorDesc: 'Hex kleurcode (bijv. #22c55e)',
      iconDesc: 'Emoji icoon voor de categorie',
      typeDesc: 'inkomsten of uitgaven',
      updateTitle: 'Categorie bijwerken',
      updateText: 'Wijzig een bestaande categorie:',
      deleteTitle: 'Categorie verwijderen',
      deleteText:
        'Verwijder een categorie. Transacties worden ongecategoriseerd:',
      autoCategorizationTitle: 'Auto-categorisatie',
      autoCategorizationText:
        'Fluxby kan transacties automatisch categoriseren op basis van regels die je definieert. Stel regels in via de app onder Categorieën → Regels, of gebruik de API voor aangepaste automatisering.',
      endpointsTitle: 'Categorie Endpoints',
      endpoints: {
        list: 'Lijst alle categorieën',
        create: 'Maak nieuwe categorie',
        get: 'Haal categorie op op ID',
        update: 'Update categorie',
        delete: 'Verwijder categorie',
      },
      categoryObjectTitle: 'Het Categorie Object',
      fieldsTitle: 'Velden',
      fields: {
        id: 'Unieke identifier',
        name: 'Categorie naam',
        icon: 'Emoji icoon',
        color: 'Hex kleur code',
        description: 'Optionele beschrijving',
      },
      createCategoryTitle: 'Maak een Categorie',
      requestTitle: 'Request',
      responseTitle: 'Response',
      ruleEndpoints: {
        list: 'Lijst alle regels',
        create: 'Maak nieuwe regel',
        delete: 'Verwijder regel',
        apply: 'Pas regel toe op bestaande transacties',
        applyAll: 'Pas alle regels toe',
      },
      ruleExampleTitle: 'Voorbeeld: Maak een Regel',
      ruleExampleText:
        "Dit zal automatisch alle transacties die 'albert heijn' of 'jumbo' bevatten categoriseren:",
    },
    // Budgets page
    budgets: {
      title: 'Budgetten',
      subtitle:
        'Stel bestedingslimieten in en volg je voortgang. Ontvang meldingen wanneer je budgetlimieten nadert of overschrijdt.',
      listTitle: 'Budgetten ophalen',
      listText: 'Haal alle budgetten op met huidige bestedingsvoortgang:',
      progressNote: 'Voortgang bijhouden',
      progressNoteText:
        'De API berekent automatisch het bestede bedrag, resterend budget en percentage voor elke budgetperiode.',
      createTitle: 'Budget aanmaken',
      createText: 'Stel een nieuw budget in met een bestedingslimiet:',
      requestBody: 'Request body',
      nameDesc: 'Weergavenaam van het budget',
      amountDesc: "Budgetlimiet in euro's",
      categoryIdDesc: 'Koppeling aan een specifieke categorie',
      periodDesc: 'wekelijks, maandelijks of jaarlijks',
      updateTitle: 'Budget bijwerken',
      updateText: 'Wijzig een budgetlimiet of instellingen:',
      deleteTitle: 'Budget verwijderen',
      deleteText: 'Verwijder een budget:',
      endpointsTitle: 'Budget Endpoints',
      endpoints: {
        list: 'Lijst alle budgetten met voortgang',
        create: 'Maak nieuw budget',
        update: 'Update budget',
        delete: 'Verwijder budget',
      },
      budgetObjectTitle: 'Het Budget Object',
      fieldsTitle: 'Velden',
      fields: {
        id: 'Unieke identifier',
        categoryId: 'Gekoppelde categorie (null voor totaal budget)',
        amount: 'Budget limiet in euros',
        period: 'Budget periode',
        spent: 'Uitgegeven dit periode (berekend)',
        remaining: 'Resterend budget (berekend)',
        percentage: 'Percentage gebruikt (berekend)',
      },
      createBudgetTitle: 'Maak een Budget',
      requestTitle: 'Request',
      responseTitle: 'Response',
      budgetTypesTitle: 'Budget Types',
      budgetTypes: [
        {
          type: 'Categorie Budget',
          description:
            'Stel een limiet in voor een specifieke categorie (bijv. €500 voor Boodschappen)',
        },
        {
          type: 'Totaal Budget',
          description:
            'Stel een overall maandelijkse uitgavenlimiet in door categoryId weg te laten',
        },
      ],
      progressTrackingTitle: 'Voortgang Volgen',
      progressTrackingText:
        'Wanneer je budgetten ophaalt, zijn de spent, remaining en percentage velden automatisch berekend op basis van transacties in de huidige periode.',
    },
    // Subscriptions page
    subscriptions: {
      title: 'Abonnementen',
      subtitle:
        'Detecteer en beheer terugkerende betalingen automatisch. Krijg inzicht in je maandelijkse vaste lasten.',
      detectionNote: 'Automatische detectie',
      detectionNoteText:
        'Fluxby analyseert je transactiehistorie en detecteert automatisch terugkerende patronen. Patronen worden gedetecteerd wanneer dezelfde merchant minimaal 3 keer voorkomt met regelmatige intervallen.',
      objectTitle: 'Het Patroon Object',
      objectText:
        'Een recurring pattern representeert een gedetecteerd abonnement of terugkerende betaling.',
      fields: {
        id: 'Unieke identifier',
        merchantName: 'Naam van de merchant',
        patternType: 'weekly, biweekly, monthly, quarterly, yearly',
        avgAmount: 'Gemiddeld bedrag (negatief voor uitgaven)',
        lastAmount: 'Laatste afgeschreven bedrag',
        nextExpectedDate: 'Verwachte volgende afschrijfdatum',
        isConfirmed: 'Of het patroon door de gebruiker is bevestigd',
        isVariable: 'Of het bedrag varieert (>10% afwijking)',
        transactionCount: 'Aantal keer dat dit patroon is gedetecteerd',
      },
      listTitle: 'Patronen ophalen',
      listText: 'Haal alle gedetecteerde terugkerende patronen op:',
      params: {
        activeOnly: 'Alleen actieve patronen (default: true)',
        startDate: 'Startdatum',
        endDate: 'Einddatum',
      },
      statsTitle: 'Statistieken ophalen',
      statsText: 'Krijg een overzicht van je terugkerende kosten:',
      calendarTitle: 'Verwachte betalingen',
      calendarText: 'Haal verwachte betalingen op voor een datumbereik:',
      detectTitle: 'Patronen detecteren',
      detectText: 'Voer patroondetectie uit op je transactiehistorie:',
      detectNote: 'Detectie criteria',
      detectCriteria: {
        minTransactions: 'Minimaal 3 transacties van dezelfde merchant',
        minSpan: 'Transacties moeten over minimaal 2 maanden verspreid zijn',
        consistency: 'Consistente intervallen (±3 dagen tolerantie)',
      },
      actionsTitle: 'Patronen beheren',
      actionsText:
        'Bevestig patronen als echte abonnementen of negeer false positives:',
      confirmTitle: 'Patroon bevestigen',
      dismissTitle: 'Patroon negeren',
      deleteTitle: 'Patroon verwijderen',
      patternTypesTitle: 'Patroon types',
      patternTypesText: 'Fluxby detecteert de volgende patronen:',
      intervalColumn: 'Interval',
      exampleColumn: 'Voorbeeld',
      days: 'dagen',
      examples: {
        weekly: 'Wekelijkse boodschappen',
        biweekly: 'Tweewekelijkse loon',
        monthly: 'Netflix, Spotify, huur',
        quarterly: 'Kwartaalabonnement',
        yearly: 'Jaarabonnement, verzekering',
      },
      endpointsTitle: 'Alle Endpoints',
      endpoints: {
        list: 'Lijst alle patronen op',
        stats: 'Haal statistieken op',
        calendar: 'Haal verwachte betalingen op',
        detect: 'Voer patroondetectie uit',
        confirm: 'Bevestig een patroon',
        dismiss: 'Negeer een patroon',
        delete: 'Verwijder een patroon',
      },
    },
    // Analytics page
    analytics: {
      title: 'Analyses',
      subtitle:
        'Krijg inzicht in je bestedingspatronen met uitgebreide analyse-endpoints.',
      dashboardTitle: 'Dashboard statistieken',
      dashboardText: 'Krijg een overzicht van je financiële gezondheid:',
      monthlyTitle: 'Maandelijkse data',
      monthlyText:
        'Haal gedetailleerde maandstatistieken op met dagelijkse uitsplitsing:',
      queryParams: 'Query parameters',
      yearDesc: 'Jaar (bijv. 2024)',
      monthDesc: 'Maand (1-12)',
      categoriesTitle: 'Categorie uitsplitsing',
      categoriesText: 'Bekijk hoe uitgaven verdeeld zijn over categorieën:',
      tipTitle: 'Pro tip',
      tipText:
        'Combineer analyse-endpoints met transactiefilters om aangepaste rapporten te maken. Vergelijk bijvoorbeeld uitgaven tussen maanden of volg categorie trends over tijd.',
      endpointsTitle: 'Analytics Endpoints',
      endpoints: {
        dashboard: 'Dashboard statistieken overzicht',
        monthly: 'Maandelijkse breakdown',
        categories: 'Uitgaven per categorie',
        trends: 'Inkomsten/uitgaven trends',
      },
      dashboardFieldsTitle: 'Response Velden',
      dashboardFields: {
        totalIncome: 'Totaal inkomsten in periode',
        totalExpenses: 'Totaal uitgaven in periode',
        balance: 'Netto balans (inkomsten - uitgaven)',
        transactionCount: 'Aantal transacties',
        topCategories: 'Top uitgave categorieën',
      },
      categoryTitle: 'Categorie Analytics',
      categoryText: 'Analyseer uitgaven per categorie:',
    },
    // Address Book page
    addressBook: {
      title: 'Adresboek',
      subtitle:
        'Beheer contacten en tegenpartijen uit je transacties. Koppel automatisch transacties aan contacten, schoon namen op en beheer gedeelde IBANs.',
      overviewTitle: '📒 Wat is het adresboek?',
      overviewText:
        'Het adresboek haalt automatisch tegenpartijen uit je transacties op basis van IBAN en naam. Het helpt je bij het organiseren van contacten, opschonen van rommelige banknamen en bijhouden van uitgaven per handelaar.',
      endpointsTitle: 'Adresboek endpoints',
      listTitle: 'Contacten ophalen',
      listText:
        'Haal alle contacten op met transactiestatistieken. Ondersteunt filteren en sorteren.',
      createTitle: 'Contact aanmaken',
      createText:
        'Handmatig een nieuw adresboekcontact aanmaken. Transacties worden automatisch gekoppeld.',
      cleanupRulesTitle: 'Naam opschoonregels',
      cleanupRulesText:
        'Maak regels om automatisch rommelige banknamen op te schonen. Regels kunnen letterlijke tekst of regex patronen gebruiken.',
      sharedIbansTitle: 'Gedeelde IBANs (betalingsverwerkers)',
      sharedIbansText:
        'Sommige IBANs worden gedeeld door meerdere handelaren (zoals iDEAL of PayPal). Markeer deze als gedeeld om contact-tracking op handelaarsniveau mogelijk te maken.',
      sharedIbansNote: 'Waarom gedeelde IBANs?',
      sharedIbansExplanation:
        'Betalingsverwerkers zoals iDEAL, Mollie en PayPal gebruiken één IBAN voor duizenden verschillende handelaren. Door deze als gedeeld te markeren, volgt Fluxby de werkelijke handelaarsnaam in plaats van alleen de IBAN.',
      mergeTitle: 'Contacten samenvoegen & splitsen',
      mergeText:
        'Combineer dubbele contacten of splits contacten die meerdere handelaren vertegenwoordigen.',
      multiIbanTitle: 'Multi-IBAN contacten',
      multiIbanText:
        'Sommige contacten (zoals grote bedrijven) kunnen meerdere IBANs hebben. Je kunt extra IBANs aan één contact koppelen.',
      objectTitle: 'Het contact object',
      endpoints: {
        list: 'Lijst alle contacten met transactie statistieken',
        create: 'Maak nieuw contact',
        get: 'Haal contact op met ID',
        update: 'Update contact',
        delete: 'Contacten verwijderen',
      },
      params: {
        search: 'Zoek op naam of IBAN',
        sortBy:
          'Sorteer veld: name, transactionCount, totalExpenses, lastTransactionDate',
        sortOrder: 'Sorteer richting: asc of desc',
      },
      cleanupEndpoints: {
        list: 'Lijst alle opschoon regels',
        create: 'Maak opschoon regel',
        delete: 'Verwijder opschoon regel',
        apply: 'Pas alle regels toe op contacten',
      },
      sharedEndpoints: {
        list: 'Lijst alle gedeelde IBANs',
        create: 'Voeg gedeelde IBAN toe',
        delete: 'Verwijder gedeelde IBAN',
        detect: 'Auto-detecteer gedeelde IBANs',
      },
      sharedIbanExampleTitle: 'Een gedeelde IBAN toevoegen',
      mergeEndpoints: {
        merge: 'Voeg contacten samen tot één',
        duplicates: 'Auto-detecteer en voeg duplicaten samen',
        split: 'Splits contact in meerdere',
      },
      ibanEndpoints: {
        list: 'Lijst IBANs voor contact',
        add: 'Voeg IBAN toe aan contact',
        remove: 'Verwijder IBAN van contact',
      },
      fields: {
        id: 'Unieke identifier',
        iban: 'Primaire IBAN',
        name: 'Weergavenaam (kan opgeschoond zijn)',
        originalName: 'Originele banknaam (voor gedeelde IBANs)',
        description: 'Optionele beschrijving',
        notes: 'Gebruiker notities',
        transactionCount: 'Aantal gekoppelde transacties',
        totalIncome: 'Totaal inkomsten van dit contact',
        totalExpenses: 'Totaal uitgaven aan dit contact',
        netAmount: 'Netto bedrag (inkomsten - uitgaven)',
        lastTransactionDate: 'Datum van meest recente transactie',
      },
    },
    // Import page
    import: {
      title: 'Import',
      subtitle:
        'Importeer banktransacties vanuit CSV-bestanden. Ondersteunt momenteel ING bankformaat met automatische accountdetectie en duplicaatpreventie.',
      csvTitle: 'CSV importeren',
      csvText:
        'Upload en importeer een CSV-bestand met banktransacties. Het systeem detecteert automatisch accounts, voorkomt duplicaten, past categorieregels toe en schoont tegenpartijnamen op met je opschoonregels.',
      formData: 'Form Data',
      fileDesc: 'CSV-bestand (max 10MB)',
      bankDesc:
        "Banktype (standaard: 'ing'). Momenteel wordt alleen 'ing' ondersteund.",
      previewTitle: 'CSV voorvertoning',
      previewText:
        'Bekijk een CSV-bestand voordat je importeert. Toont gedetecteerde accounts, datumbereik en voorbeeldtransacties.',
      historyTitle: 'Importgeschiedenis',
      historyText:
        'Haal een lijst op van alle eerdere imports met hun status en transactieaantallen.',
      tipTitle: 'Tip',
      tipText:
        'Het importsysteem past automatisch je categorieregels toe om transacties te categoriseren, past naam-opschoonregels toe om tegenpartijnamen op te schonen en voegt nieuwe contacten toe aan je adresboek.',
    },
    // Data management page
    data: {
      title: 'Data beheer',
      subtitle:
        'Exporteer en importeer volledige datasets voor backupdoeleinden, of reset alle data naar de demo-status.',
      exportTitle: 'Data exporteren',
      exportText:
        'Exporteer alle data als JSON-bestand voor backup of migratie doeleinden.',
      importTitle: 'Data importeren',
      importText:
        'Stuur het data-object uit een API-JSON-export rechtstreeks als aanvraaginhoud. Dit vervangt de financiële API-tabellen voor alle profielen; X-Profile-ID beperkt deze handeling niet. Webback-ups hebben een ander schema en kunnen niet rechtstreeks worden geïmporteerd.',
      resetTitle: 'Data resetten',
      resetText:
        'Reset alle data en herstel de demo-status. Dit verwijdert ALLE data over alle profielen en maakt een nieuw demo-profiel aan met standaard categorieën. Dit kan niet ongedaan gemaakt worden.',
      warningTitle: 'Let op',
      warningText:
        'De reset endpoint verwijdert ALLE data over ALLE profielen. Dit is bedoeld voor een volledige reset naar factory settings. Maak eerst een backup met de export functie als je je data wilt behouden.',
    },
    // OpenAPI specification page
    openapi: {
      title: 'OpenAPI Specificatie',
      subtitle:
        'Download de complete OpenAPI 3.0 specificatie voor de Fluxby API.',
      download: 'Download JSON',
      copy: 'Kopieer naar klembord',
      openInSwagger: 'Open in Swagger UI',
      howToUse: 'Hoe te gebruiken',
      withSwagger: 'Met Swagger UI',
      swaggerStep1: 'Ga naar /api/docs in je browser',
      swaggerStep2: 'Bekijk alle beschikbare endpoints',
      swaggerStep3: 'Test endpoints direct in de browser',
      swaggerStep4: 'Bekijk request/response voorbeelden',
      withPostman: 'Met Postman',
      postmanStep1: 'Importeer de OpenAPI spec in Postman',
      postmanStep2: 'Genereer een collectie van alle endpoints',
      postmanStep3: 'Configureer environment variables',
      postmanStep4: 'Test endpoints met automatisch gegenereerde requests',
      withCode: 'In je code',
      codeDescription:
        'Gebruik de OpenAPI spec om client libraries te genereren voor je favoriete programmeertaal.',
      withBruno: 'Met Bruno',
      brunoDescription:
        'Bruno is een open-source API client die perfect werkt met OpenAPI specs.',
      brunoStep1: 'Importeer de OpenAPI spec in Bruno',
      brunoStep2: 'Genereer een collectie van alle endpoints',
      brunoStep3: 'Configureer environment variables',
      brunoStep4: 'Test endpoints met automatisch gegenereerde requests',
      downloadBruno: 'Download Bruno',
      viewCollection: 'Bekijk Fluxby Collectie',
      specPreview: 'OpenAPI Specificatie Voorvertoning',
    },
    // Common docs strings
    common: {
      method: 'Methode',
      endpoint: 'Endpoint',
      description: 'Beschrijving',
      queryParams: 'Query Parameters',
      param: 'Parameter',
      type: 'Type',
      field: 'Veld',
      tableField: 'Veld',
      tableType: 'Type',
      tableRequired: 'Verplicht',
      tableDescription: 'Beschrijving',
      yes: 'Ja',
      no: 'Nee',
    },
  },
  helpCenter: {
    badge: 'Helpcentrum',
    userGuide: 'Gebruikersgids',
    developerHub: 'Developer Hub',
    footerText: 'We helpen je graag verder.',
    search: 'Zoeken...',
    userSubtitle: 'Leer hoe je Fluxby gebruikt',
    devSubtitle: 'Bouw met de Fluxby API',
    userNav: {
      gettingStarted: 'Aan de slag',
      welcome: 'Welkom',
      bankConnection: 'Banktransacties importeren',
      firstSteps: 'Eerste stappen',
      installation: 'Installatie',
      features: 'Functies',
      transactions: 'Transacties',
      bulkDelete: 'Bulk verwijderen',
      categories: 'Categorieën',
      accounts: 'Rekeningen',
      addressBook: 'Adresboek',
      budgeting: 'Budgetteren & Analytics',
      createBudget: 'Budget maken',
      subscriptions: 'Abonnementen',
      understandAnalytics: 'Analytics begrijpen',
      security: 'Beveiliging & Privacy',
      sync: 'Apparaat synchronisatie',
      dataPrivacy: 'Je data & privacy',
      ai: 'Slimme AI functies',
    },
    devNav: {
      gettingStarted: 'Aan de slag',
      introduction: 'Introductie',
      apiKeys: 'API Keys',
      apiReference: 'API Referentie',
      endpoints: 'Endpoints',
      webhooks: 'Webhooks',
      resources: 'Resources',
      swagger: 'Swagger Docs',
      devDocs: 'Developer Docs',
    },
    home: {
      title: 'Hoe kunnen we je helpen?',
      subtitle: 'Vind antwoorden op je vragen over Fluxby',
      userGuideTitle: 'Gebruikersgids',
      userGuideDesc:
        'Leer hoe je je geld beheert, budgetten instelt en uitgaven volgt met Fluxby.',
      userItem1: 'Importeer je banktransacties',
      userItem2: 'Maak maandbudgetten',
      userItem3: 'Begrijp je privacy',
      devHubTitle: 'Developer Hub',
      devHubDesc:
        'Bouw integraties met de Fluxby API. Toegang tot documentatie, endpoints en webhooks.',
      getStarted: 'Aan de slag',
      viewDocs: 'Bekijk documentatie',
      popularArticles: 'Populaire artikelen',
      article1: 'Banktransacties importeren',
      article1Desc: 'Importeer een CSV-bestand van je bank',
      article2: 'Een budget maken',
      article2Desc: 'Stel je eerste maandbudget in',
      article3: 'API documentatie',
      article3Desc: 'Volledige API referentie voor developers',
    },
    firstSteps: {
      title: 'Eerste stappen met Fluxby',
      subtitle:
        'Stel Fluxby in, importeer een CSV-bestand en ontdek je financiële overzicht.',
      step1Title: 'Stap 1: Fluxby instellen',
      step1Text:
        'Kies je taal, vul je naam in en stel een wachtwoord van minimaal 8 tekens in. Fluxby maakt een lokaal demo-profiel met categorieën, rekeningnamen en voorbeeldtransacties in de gekozen taal en opent daarna de rondleiding. Ook nieuwe profielen krijgen standaardcategorieën in je huidige taal. Als je later de taal van de interface wijzigt, blijven bestaande gegevens zoals ze zijn aangemaakt. Je hoeft niet in te loggen op een online Fluxby-account.',
      step2Title: 'Stap 2: Exporteer een CSV bij je bank',
      step2Text:
        'Log in op de website of app van je bank en exporteer je transacties als CSV-bestand. De meeste banken bieden deze optie in de "Export" of "Download" sectie.',
      step3Title: 'Stap 3: Importeer je transacties',
      step3Text:
        'Open Importeren, kies je CSV-bestand en selecteer zo nodig een bankpreset of handmatige kolommapping. Controleer de voorbeeldregels voordat je de import bevestigt.',
      step4Title: 'Stap 4: Categoriseer transacties',
      step4Text:
        'Open Transacties en pas een categorie aan via het categorielabel. Regels worden toegepast op toekomstige transacties. Na een handmatige wijziging kan Fluxby voorstellen een regel te maken. Met je eigen TypeSafe-sleutel kun je ook optionele Jev-functies gebruiken voor transacties die niet door een regel worden herkend.',
      step5Title: 'Stap 5: Verken je dashboard',
      step5Text:
        'Ga nu naar het Dashboard om je financiële overzicht te zien! Je ziet je saldo, uitgaven per categorie en recente transacties.',
      nextStepsTitle: 'Wat nu?',
      next1: 'Stel maandbudgetten per categorie in om je uitgaven te volgen',
      next2: 'Maak aangepaste categorieën voor betere organisatie',
      next3:
        'Voeg contacten toe in het Adresboek om bij te houden met wie je transacties doet',
      next4:
        'Importeer regelmatig transacties om je gegevens up-to-date te houden',
    },
    installation: {
      title: 'Fluxby installeren',
      subtitle:
        'Fluxby werkt in je browser zonder installatie, maar je kunt het ook als app installeren voor een betere ervaring.',
      desktopTitle: 'Desktop (Windows, macOS, Linux)',
      desktopText:
        'Download de native app via de pagina Downloads. Je financiële gegevens worden lokaal opgeslagen; synchronisatie en optionele TypeSafe AI-functies hebben internet nodig.',
      browserTitle: 'Webbrowser',
      browserText:
        'Fluxby werkt direct in je browser, zonder aparte installatie. In ondersteunde browsers kun je de webapp ook als PWA op je beginscherm installeren. Je gegevens worden lokaal in die browser opgeslagen.',
      iosTitle: 'iPhone & iPad',
      iosIntro:
        'Fluxby kan als Progressive Web App (PWA) worden geïnstalleerd op je iPhone of iPad. Dit geeft je een app-achtige ervaring met een beginscherm icoon.',
      iosStep1Title: 'Open in Safari',
      iosStep1Text:
        'Open Fluxby in Safari (niet Chrome of een andere browser). Safari is vereist voor PWA installatie op iOS.',
      iosStep2Title: 'Tik op de Deel knop',
      iosStep2Text:
        'Tik op de Deel knop onderaan Safari (het vierkant met een pijl omhoog).',
      iosStep3Title: 'Zet op beginscherm',
      iosStep3Text:
        'Scroll naar beneden en tik op "Zet op beginscherm". Je moet mogelijk naar rechts scrollen om deze optie te vinden.',
      iosStep4Title: 'Bevestigen',
      iosStep4Text:
        'Tik op "Voeg toe" rechtsboven. Fluxby verschijnt nu op je beginscherm zoals elke andere app.',
      iosTipTitle: 'Tip',
      iosTipText:
        'Eenmaal geïnstalleerd opent Fluxby in volledig scherm zonder de Safari-adresbalk. Elke installatie heeft eigen lokale gegevens; koppel apparaten via Instellingen en gebruik synchronisatie als je gegevens wilt delen.',
      androidTitle: 'Android',
      androidIntro:
        'Op Android kun je Fluxby als PWA installeren vanuit Chrome of andere browsers.',
      androidStep1Title: 'Open in Chrome',
      androidStep1Text:
        'Open Fluxby in Chrome (of een andere compatibele browser zoals Edge).',
      androidStep2Title: 'Zoek naar de installatieprompt',
      androidStep2Text:
        'Chrome kan een "App installeren" banner onderaan tonen. Als je deze ziet, tik op "Installeren".',
      androidStep3Title: 'Of gebruik het menu',
      androidStep3Text:
        'Tik op het drie-puntjes menu in Chrome en selecteer "App installeren" of "Toevoegen aan startscherm".',
      dataStorageTitle: 'Over je data',
      dataStorageText:
        'Je gegevens staan lokaal in de browser of desktopapp. Elke installatie heeft eigen lokale gegevens; synchroniseer via Instellingen om ze tussen gekoppelde apparaten te delen. Optionele TypeSafe AI verstuurt alleen gegevens die nodig zijn voor de gekozen aanvraag; zie Slimme AI-functies.',
    },
    bankConnection: {
      title: 'Banktransacties importeren (CSV)',
      subtitle:
        'Importeer een CSV-bestand van je bank om je financiën te volgen.',
      howItWorksTitle: 'Geen directe bankkoppeling',
      howItWorksText:
        'Fluxby haalt geen transacties rechtstreeks bij je bank op. Exporteer een CSV-bestand bij je bank en importeer dat in Fluxby. De import wordt lokaal verwerkt. Alleen als je een optionele Jev-functie gebruikt, worden daarvoor benodigde gegevens naar TypeSafe gestuurd; zie de uitleg bij Slimme AI-functies.',
      step1Title: 'Stap 1: Exporteer een CSV bij je bank',
      step1Text:
        'Log in op je online banking en download je transactiegeschiedenis als CSV-bestand. De meeste banken bieden deze optie in de rekening overzichten of transactie geschiedenis sectie.',
      step2Title: 'Stap 2: Importeren in Fluxby',
      step2Text:
        'Open Importeren en kies je CSV-bestand. Selecteer een beschikbare bankpreset of gebruik Andere / handmatig om de kolommen toe te wijzen.',
      step3Title: 'Stap 3: Controleren en categoriseren',
      step3Text:
        'Fluxby past bestaande categorisatieregels toe. Controleer na het importeren de transacties, overgeslagen regels en categorieën; pas categorieën zo nodig aan.',
      tipTitle: 'Pro Tip',
      tipText:
        'Wanneer je handmatig een transactie categoriseert, kan Fluxby voorstellen een regel te maken voor vergelijkbare toekomstige transacties.',
      supportedTitle: 'Beschikbare CSV-opties',
      supportedText:
        'Er zijn presets voor ING en ASN Bank. Kies voor andere CSV-bestanden Andere / handmatig en koppel de verplichte kolommen Datum, Bedrag en Omschrijving. Controleer het voorbeeld en eventuele overgeslagen regels voordat je de import bevestigt. Optionele velden zijn IBAN, tegenpartij, saldo, richting, betaalmethode en notities.',
    },
    budgeting: {
      title: 'Maandbudgetten beheren',
      subtitle:
        'Stel maandelijkse uitgavenlimieten per categorie in en volg je voortgang.',
      whatIsTitle: 'Wat is een budget?',
      whatIsText:
        'Een budget is een maandelijkse uitgavenlimiet voor een categorie. Fluxby vergelijkt de transacties in de gekozen periode met die limiet.',
      createTitle: 'Een categorie-budget maken',
      step1: 'Navigeer naar de Budgetten pagina vanuit de zijbalk',
      step2: 'Klik op Budget toevoegen om het formulier te openen',
      step3:
        'Kies een categorie; voor een nieuw budget is een categorie verplicht',
      step4: 'Voer het maandbedrag in',
      step5: 'Klik op Opslaan om je budget te maken',
      bestPracticeTitle: 'Best Practice',
      bestPracticeText:
        'Begin met categorieën waarvan je de uitgaven actief wilt volgen. Je kunt voorgestelde budgetten beoordelen wanneer Fluxby genoeg transactiegegevens heeft.',
      trackingTitle: 'Je voortgang volgen',
      trackingText:
        'Budgetkaarten tonen je uitgaven ten opzichte van de limiet met een voortgangsbalk. Gebruik de periodekiezer om andere maanden te bekijken.',
      suggestedTitle: 'Voorgestelde budgetten',
      suggestedText:
        'Wanneer er genoeg transactiegegevens zijn, kan Fluxby budgetten per categorie voorstellen. Bekijk en selecteer zelf welke voorstellen je wilt toevoegen.',
    },
    subscriptions: {
      title: 'Abonnementen beheren',
      subtitle:
        'Houd terugkerende betalingen bij en beoordeel prijs- en betaalalerts.',
      whatIsTitle: 'Wat zijn abonnementen in Fluxby?',
      whatIsText:
        'Fluxby zoekt in je transacties naar terugkerende betalingen, zoals streamingdiensten en vaste lasten. Bevestig zelf welke gevonden patronen je als abonnement wilt volgen.',
      detectionTitle: 'Hoe werkt automatische detectie?',
      detectionText:
        'Na een import controleert Fluxby op wekelijkse, maandelijkse, kwartaal- en jaarpatronen. Je kunt de detectie ook zelf starten op de pagina Abonnementen. Beoordeel de resultaten, want niet elk patroon is een abonnement.',
      jevReviewTitle: 'Gewijzigde betalingen controleren met Jev',
      jevReviewText:
        'Als je TypeSafe hebt ingesteld, kan Jev matches voorstellen wanneer de naam, IBAN of het bedrag van een terugkerende betaling verandert. Beoordeel en bevestig elke match zelf; Jev wijzigt abonnementen niet automatisch.',
      step1: 'Importeer je transacties via de Import pagina',
      step2:
        'Bekijk gevonden patronen op de pagina Abonnementen en start daar zo nodig de detectie',
      step3: 'Bevestig gedetecteerde abonnementen of wijs ze af',
      step4: 'Bekijk je totale maandelijkse vaste lasten in het overzicht',
      confirmTitle: 'Abonnementen bevestigen of afwijzen',
      confirmText:
        'Niet alle gedetecteerde patronen zijn daadwerkelijk abonnementen. Je kunt zelf aangeven welke terugkerende betalingen je als abonnement wilt bijhouden:',
      confirmButton: 'Bevestigen',
      confirmButtonText:
        'Het patroon wordt toegevoegd aan je actieve abonnementen',
      dismissButton: 'Afwijzen',
      dismissButtonText: 'Het patroon wordt genegeerd en niet meer getoond',
      tipTitle: 'Tip',
      tipText:
        'Bevestig alleen echte abonnementen die je wilt volgen. Dit houdt je overzicht overzichtelijk en je maandelijkse totaal nauwkeurig.',
      priceAlertsTitle: 'Prijs- en betaalalerts beoordelen',
      priceAlertsText:
        'Bekijk op de pagina Abonnementen meldingen over prijswijzigingen, gemiste betalingen en verouderde patronen. Gebruik de beschikbare actie om een prijswijziging te accepteren of een melding te negeren.',
      priceIncreaseTitle: 'Prijsstijging',
      priceIncreaseText:
        'Een rood pijltje omhoog geeft aan dat een abonnement duurder is geworden. Dit kan betekenen dat de dienst haar prijzen heeft verhoogd.',
      priceDecreaseTitle: 'Prijsdaling',
      priceDecreaseText:
        'Een groen pijltje omlaag geeft aan dat je minder hebt betaald dan normaal. Dit kan een tijdelijke korting of promotie zijn.',
      monthlyOverviewTitle: 'Maandelijks overzicht',
      monthlyOverviewText:
        'Bovenaan zie je het maandtotaal en aantallen bevestigde abonnementen en patronen die nog op bevestiging wachten.',
      viewsTitle: 'Lijst- en kalenderweergave',
      viewsText:
        'Schakel tussen de lijst met gevonden abonnementen en de kalender met verwachte betalingen voor deze maand.',
      bestPracticeTitle: 'Best practice',
      bestPracticeText:
        'Controleer regelmatig je abonnementen. Veel mensen betalen voor diensten die ze niet meer gebruiken. Door je abonnementen te monitoren kun je eenvoudig geld besparen.',
    },
    privacy: {
      settingsTitle: 'Je instellingen vinden',
      settingsText:
        'Open Instellingen en kies een onderwerp: Algemeen, Profielen & rekeningen, Beveiliging, Gegevens & back-ups, Apparaten & synchronisatie of AI & automatisering. Via Alle instellingen keer je terug naar het overzicht. Hulp & over Fluxby bevat de rondleiding en app-updates. Bij Beveiliging kies je na hoeveel minuten zonder activiteit Fluxby vergrendelt, standaard 15. De rekeningen horen bij het actieve profiel; back-ups bevatten alle profielen.',
      title: 'Je data & privacy',
      subtitle:
        'Fluxby bewaart je financiële gegevens lokaal. Synchronisatie en AI zijn optionele netwerkfuncties.',
      localFirstTitle: 'Lokale opslag',
      localFirstText:
        'Je transacties, budgetten en categorieën staan standaard in een lokale database. Als je apparaten synchroniseert, worden gegevens tussen die apparaten gedeeld. Als je optionele TypeSafe AI gebruikt, worden beperkte gegevens voor die aanvraag naar TypeSafe gestuurd; zie Slimme AI-functies.',
      noCloud: 'Geen centrale database',
      noCloudDesc: 'Je financiële database wordt niet centraal opgeslagen',
      noTracking: 'Geen advertentietracking',
      noTrackingDesc:
        'Je financiële gegevens worden niet voor advertenties gebruikt',
      fullControl: 'Volledige controle',
      fullControlDesc: 'Verwijder alle data op elk moment',
      howWorksTitle: 'Hoe het werkt',
      howWorksText:
        'De webapp gebruikt een lokale SQLite-database in je browser; de desktopapp bewaart gegevens lokaal op je apparaat. Peer-to-peer-synchronisatie en optionele TypeSafe AI gebruiken internet, maar zijn niet nodig voor de basisfuncties.',
      dataLocationTitle: 'Waar wordt mijn data opgeslagen?',
      dataLocationText:
        'In de webapp staan gegevens in OPFS (Origin Private File System); de desktopapp gebruikt lokale app-opslag. Synchronisatie kopieert gegevens naar gekoppelde apparaten. Jev-aanvragen sturen beperkte gegevens naar TypeSafe, zoals beschreven bij Slimme AI-functies.',
      backupTitle: 'Een back-up maken en herstellen',
      backupText:
        'Open Instellingen > Gegevens & back-ups om een JSON-back-up te exporteren, standaard versleuteld. Herstel deze vanuit dezelfde sectie en controleer het voorbeeld voordat je gegevens vervangt. Voor versleutelde bestanden heb je het back-upwachtwoord nodig.',
      deleteDataTitle: 'Je data verwijderen',
      deleteDataText:
        'Gebruik Instellingen > Gegevens & back-ups > Gegevens wissen om je Fluxby-gegevens te verwijderen. Je kunt ook de browsergegevens wissen van de browser waarin je Fluxby gebruikt. Maak eerst een back-up als je de gegevens later wilt terugzetten.',
      warningTitle: 'Belangrijk',
      warningText:
        'Synchronisatie deelt gegevens tussen gekoppelde apparaten, maar is geen aparte back-up. Bewaar een geëxporteerde JSON-back-up als je een onafhankelijke herstelkopie wilt.',
    },
    devIntro: {
      title: 'Developer Hub',
      subtitle:
        'Bouw integraties met de Fluxby API. Krijg programmatisch toegang tot je financiële data.',
      quickStartTitle: 'Snel aan de slag',
      quickStartText:
        'Voor ontwikkeling en headless mode, draai de Fluxby API server lokaal op http://localhost:3001/api. De hoofd web app draait volledig in je browser - geen backend nodig.',
      whatCanBuildTitle: 'Wat kun je bouwen?',
      customDashboards: 'Aangepaste Dashboards',
      customDashboardsDesc:
        'Bouw gepersonaliseerde visualisaties met je favoriete charting library',
      automations: 'Automatiseringen',
      automationsDesc:
        'Maak scripts die transacties categoriseren of rapporten genereren',
      mobileApps: 'Mobiele Apps',
      mobileAppsDesc:
        'Bouw mobiele companions die synchroniseren met je Fluxby data',
      notifications: 'Notificaties',
      notificationsDesc:
        'Stel alerts in voor budgetlimieten of ongewone uitgaven',
      resourcesTitle: 'Resources',
      fullDocsTitle: 'Volledige API Documentatie',
      fullDocsDesc: 'Complete referentie voor alle endpoints',
      swaggerTitle: 'Swagger UI',
      swaggerDesc: 'Interactieve API explorer',
    },
    placeholders: {
      bankExport: 'Bank Export Scherm',
      bankExportDesc:
        'Toon het bank selectie scherm met grote banken (ING, Rabobank, ABN AMRO). Markeer de export/download optie.',
      importPage: 'Import Pagina',
      importPageDesc:
        'Toon de Fluxby import pagina met het drag & drop gebied gemarkeerd. Voeg een voorbeeld toe van een succesvolle import met transactie telling.',
      budgetOverview: 'Budget Overzicht',
      budgetOverviewDesc:
        'Toon de Budget pagina met meerdere budget kaarten. Voeg een budget toe op 75% benutting met de circulaire voortgangsbalk, en categorie breakdown eronder.',
      budgetProgress: 'Budget Voortgang',
      budgetProgressDesc:
        'Toon een budget kaart met de circulaire voortgangsindicator in verschillende stadia (25%, 75%, 100%). Toon de bestede vs resterende bedragen.',
    },
    animations: {
      profile: {
        title: 'Nieuw profiel',
        placeholder: 'Persoonlijk',
        button: 'Aanmaken',
      },
      import: {
        dropText: 'Sleep CSV hier',
        fileName: 'transacties.csv',
        processing: 'Verwerken...',
      },
      dashboard: {
        balance: 'Saldo',
        income: 'Inkomsten',
        expenses: 'Uitgaven',
        categories: ['Boodschappen', 'Vervoer', 'Wonen', 'Overig'],
      },
      transactions: {
        search: 'Zoeken...',
        items: ['🛒 Albert Heijn', '⛽ Shell', '🍽️ Restaurant', '📺 Netflix'],
      },
      categories: {
        items: [
          { emoji: '🛒', name: 'Boodschappen', color: '#34D399' },
          { emoji: '🚗', name: 'Vervoer', color: '#3B82F6' },
          { emoji: '🍽️', name: 'Uit eten', color: '#F97316' },
          { emoji: '🎬', name: 'Entertainment', color: '#8B5CF6' },
        ],
      },
      budget: {
        title: 'Budget',
        spent: 'Uitgegeven',
        remaining: 'Resterend',
      },
      subscriptions: {
        title: 'Abonnementen',
        monthly: 'Maandelijks',
        netflix: 'Netflix',
        spotify: 'Spotify',
        gym: 'Sportschool',
      },
      accounts: {
        checking: 'Betaalrekening',
        savings: 'Spaarrekening',
      },
      trends: {
        months: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei'],
        income: 'Inkomsten',
        expenses: 'Uitgaven',
      },
      addressBook: {
        contacts: [
          { name: 'Albert Heijn', count: 24 },
          { name: 'Shell', count: 12 },
          { name: 'NS', count: 8 },
        ],
      },
      export: {
        formats: ['JSON', 'CSV'],
        exporting: 'Exporteren...',
      },
    },
  },

  // Legal pages
  legal: {
    privacyTitle: 'Privacybeleid',
    termsTitle: 'Gebruiksvoorwaarden',
    privacy: {
      lastUpdated: 'Laatst bijgewerkt:',
      lastUpdatedDate: '7 oktober 2026',
      introTitle: '1. Introductie',
      introText:
        'Dit Privacybeleid beschrijft hoe Fluxby ("wij", "ons" of "de App") met jouw gegevens omgaat.',
      introPhilosophy:
        'Je financiële database wordt lokaal opgeslagen. Je hebt geen online Fluxby-account nodig en we gebruiken geen advertentietrackers. Optionele synchronisatie gebruikt verbindingsdiensten en de web-app gebruikt een Fluxby-gateway voor optionele TypeSafe-verzoeken.',
      localFirstTitle: '2. De "Local-First" Architectuur',
      localFirstSubtitle: 'Je financiële database staat op je apparaat.',
      localFirstText:
        'Deze App werkt als een standalone hulpmiddel. Wanneer je uitgaven invoert, transacties categoriseert, of bankafschriften importeert, wordt die informatie lokaal opgeslagen in de interne opslag van jouw apparaat.',
      noCloudTitle: 'Geen Cloud Sync:',
      noCloudText: 'Wij synchroniseren jouw gegevens niet naar cloudservers.',
      noAccountsTitle: 'Geen Accounts:',
      noAccountsText:
        'Je hoeft geen gebruikersnaam of wachtwoord bij ons aan te maken.',
      noAITitle: 'Optionele TypeSafe AI:',
      noAIText:
        'AI is optioneel en vereist je eigen TypeSafe API-sleutel. Ingeschakelde functies sturen beperkte context, zoals winkelnamen, omschrijvingen, bedragen of mogelijke contactnamen, naar TypeSafe. De web-app gebruikt een Fluxby-gateway; de desktop-app maakt rechtstreeks verbinding. Zie Slimme AI-functies voor de gegevens per functie.',
      dataAccessTitle: '3. Gegevens Die We Benaderen',
      dataAccessText:
        'Om functionaliteit te bieden, kan de App toestemming vragen om specifieke gegevens op jouw apparaat te benaderen.',
      transactionDataTitle: 'A. Financiële Transactiegegevens',
      transactionDataText:
        'CSV-verwerking, grafieken en categorisatie op basis van regels werken op je apparaat. Als je TypeSafe AI instelt, versturen ingeschakelde AI-functies beperkte transactiecontext via het hierboven beschreven transport.',
      localStorageTitle: 'B. Lokale opslag',
      localStorageText:
        'De App bewaart transacties, categorieën, budgetten en instellingen lokaal. Optionele synchronisatie deelt financiële gegevens met gekoppelde apparaten. Optionele AI verstuurt beperkte aanvraaggegevens naar TypeSafe. Geëxporteerde back-ups bevatten de gegevens die je exporteert.',
      addressBookTitle: 'B. Adresboek / Contacten',
      addressBookText:
        'Het adresboek bewaart contacten die je toevoegt of bevestigt uit transactiesuggesties. Fluxby leest niet de contactenlijst van je besturingssysteem. Gekoppelde synchronisatie neemt adresboekgegevens mee; optionele Jev-matching verstuurt mogelijke contactnamen voor de gekozen controle.',
      fileStorageTitle: 'C. Bestandsopslag',
      fileStorageText:
        'De App heeft toegang tot je bestandsopslag nodig om bankafschriften te importeren en back-ups van je administratie op te slaan.',
      aiDisclosureTitle: '4. AI-Ontwikkeling Disclosure',
      aiDisclosureText:
        'Let op: de codebase voor deze App is volledig gegenereerd met behulp van Kunstmatige Intelligentie.',
      aiDisclosureDetails:
        'Vanuit een privacyperspectief betekent dit dat de app is ontworpen om te functioneren op basis van logica gegenereerd door AI-prompts. Hoewel we de AI hebben geïnstrueerd om strikt vast te houden aan lokale opslagprincipes, is er geen menselijk toezichtteam dat een backend database monitort—omdat er geen backend database is.',
      securityTitle: '5. Gegevensbeveiliging en Back-ups',
      securityText:
        'Omdat wij jouw gegevens niet opslaan, kunnen wij jouw gegevens niet herstellen als ze verloren gaan.',
      yourResponsibilityTitle: 'Jouw Verantwoordelijkheid:',
      yourResponsibilityText:
        'Jij bent verantwoordelijk voor de beveiliging van je fysieke apparaat.',
      backupsTitle: 'Back-ups:',
      backupsText:
        'Browseropslag wissen, de App verwijderen of een apparaat verliezen kan je gegevens verwijderen. Exporteer een met een wachtwoord versleutelde back-up en bewaar die buiten het apparaat. Synchronisatie en systeemkopieën zijn geen geverifieerde herstelkopie; test het herstellen van een geëxporteerde back-up.',
      thirdPartyTitle: '6. Third-Party Diensten',
      thirdPartyText:
        'De App integreert niet met third-party analytics of advertentienetwerken.',
      thirdPartyOS:
        'De App draait echter op een besturingssysteem (iOS of Android) dat mogelijk gebruiksstatistieken verzamelt onafhankelijk van onze App. Raadpleeg het privacybeleid van Apple of Google over hoe zij app-gebruiksgegevens verwerken.',
      changesTitle: '7. Wijzigingen in Dit Beleid',
      changesText:
        'We kunnen dit Privacybeleid van tijd tot tijd bijwerken. Aangezien we geen e-mailadressen verzamelen, kunnen we je niet direct informeren over wijzigingen. Je wordt geadviseerd deze pagina periodiek te bekijken voor eventuele wijzigingen.',
      contactTitle: '8. Contact',
      contactText:
        'Als je vragen hebt over hoe de App lokaal werkt op jouw apparaat, kun je',
      contactGithub: 'contact met mij opnemen op GitHub',
    },
    terms: {
      lastUpdated: 'Laatst bijgewerkt:',
      lastUpdatedDate: '4 januari 2026',
      aiDisclaimerTitle:
        '1. De "Vibe Coded" Disclaimer (AI-Gegenereerde Software)',
      aiDisclaimerImportant:
        'BELANGRIJK: Je erkent en gaat ermee akkoord dat deze Applicatie volledig is geschreven en ontwikkeld door Kunstmatige Intelligentie (AI) op basis van prompts verstrekt door de ontwikkelaar.',
      experimentalNatureTitle: 'Experimentele Aard:',
      experimentalNatureText:
        'Deze software moet worden beschouwd als experimenteel.',
      noHumanReviewTitle: 'Geen Menselijke Code Review:',
      noHumanReviewText:
        'De code heeft geen professionele menselijke beveiligingsaudit of standaard enterprise-niveau kwaliteitsborging (QA) ondergaan.',
      unpredictabilityTitle: 'Onvoorspelbaarheid:',
      unpredictabilityText:
        'AI-gegenereerde code kan hallucinaties, logische fouten, of onverwacht gedrag bevatten dat een menselijke ontwikkelaar zou vermijden.',
      useAtOwnRisk: 'Je gebruikt deze applicatie volledig op eigen risico.',
      noFinancialAdviceTitle: '2. Geen Financieel Advies',
      noFinancialAdviceText:
        'Deze App is een hulpmiddel voor organisatie en visualisatie. Het is geen financieel adviseur, accountant of belastingprofessional.',
      calculationErrorsTitle: 'Rekenfouten:',
      calculationErrorsText:
        'Door de AI-gegenereerde aard van de code, kan de App wiskundige fouten maken, transacties verkeerd categoriseren, of onjuiste totalen weergeven.',
      noRelianceTitle: 'Geen Afhankelijkheid:',
      noRelianceText:
        'Je mag nooit uitsluitend op deze App vertrouwen voor belastingaangifte, bedrijfsboekhouding, of kritieke financiële beslissingen. Controleer cijfers altijd met je daadwerkelijke bankafschriften.',
      licenseTitle: '3. Gebruikslicentie',
      licenseText:
        'Wij verlenen je een persoonlijke, herroepbare, niet-exclusieve, niet-overdraagbare licentie om de App op je apparaat te gebruiken. Wij behouden het recht voor om de App op elk moment zonder kennisgeving stop te zetten.',
      userDataTitle: '4. Gebruikersgegevens en Verantwoordelijkheid',
      userDataText:
        'Zoals vermeld in ons Privacybeleid, werkt deze App offline en slaat gegevens lokaal op.',
      dataControllerTitle: 'Jij bent de Data Controller:',
      dataControllerText:
        'Jij bent als enige verantwoordelijk voor het maken van back-ups van je gegevens.',
      dataLossTitle: 'Gegevensverlies:',
      dataLossText:
        'De Ontwikkelaar is niet verantwoordelijk voor enig verlies van gegevens, corruptie van bestanden, of onmogelijkheid om je uitgavengeschiedenis te benaderen.',
      liabilityTitle: '5. Beperking van Aansprakelijkheid',
      liabilityText:
        'VOOR ZOVER WETTELIJK TOEGESTAAN, IS DE ONTWIKKELAAR NIET AANSPRAKELIJK VOOR ENIGE SCHADE.',
      liabilityIncludes: 'Dit omvat, maar is niet beperkt tot:',
      directDamagesTitle: 'Directe, Indirecte of Gevolgschade:',
      directDamagesText: 'Verlies van winst, gegevens of goodwill.',
      financialDiscrepanciesTitle: 'Financiële Discrepanties:',
      financialDiscrepanciesText:
        'Eventuele financiële verliezen als gevolg van vertrouwen op de berekeningen of categoriseringen van de App.',
      bugsTitle: 'Bugs en Glitches:',
      bugsText:
        'Eventuele problemen voortkomend uit de AI-gegenereerde codebase.',
      soleRemedy:
        'Je enige remedie voor ontevredenheid met de App is om de App niet meer te gebruiken.',
      asIsTitle: '6. "AS IS" en "AS AVAILABLE"',
      asIsText:
        'De App wordt geleverd op een "AS IS" basis. De Ontwikkelaar wijst expliciet alle garanties af, expliciet of impliciet, inclusief garanties van verkoopbaarheid, geschiktheid voor een bepaald doel, en niet-inbreuk.',
      noGuarantee: 'Wij garanderen niet dat:',
      requirementsGuarantee: 'De App aan je eisen zal voldoen.',
      uninterruptedGuarantee:
        'De App ononderbroken, tijdig, veilig of foutloos zal zijn.',
      resultsGuarantee:
        'De resultaten verkregen uit het gebruik van de App nauwkeurig of betrouwbaar zullen zijn.',
      indemnificationTitle: '7. Vrijwaring',
      indemnificationText:
        'Je gaat ermee akkoord de Ontwikkelaar te vrijwaren en schadeloos te stellen voor alle claims, schade, aansprakelijkheden, kosten en uitgaven (inclusief juridische kosten) voortvloeiend uit jouw gebruik van de App of jouw schending van deze Voorwaarden.',
      governingLawTitle: '8. Toepasselijk Recht',
      governingLawText:
        'Deze Voorwaarden worden beheerst door het recht van Nederland, zonder rekening te houden met de bepalingen inzake conflicten van wetgeving.',
      acknowledgement:
        'Door Fluxby te gebruiken, erken je dat je deze overeenkomst hebt gelezen, begrijpt, en akkoord gaat met het feit dat dit een AI-gegenereerde tool is die zonder garantie wordt geleverd.',
    },
    featuresTitle: 'Alle functies',
    featuresPage: {
      intro:
        'Ontdek alles wat Fluxby te bieden heeft. Van slimme transactie tracking tot prachtige analytics - alles wat je nodig hebt om je financiën te beheren.',
      smartTracking: {
        title: 'Slimme transactie tracking',
        description:
          'Categoriseer uitgaven en inkomsten met je eigen regels. Optionele TypeSafe AI helpt bij transacties zonder passende regel wanneer je je API-sleutel toevoegt.',
        highlights: [
          'Automatische categorisatie',
          'Patroonherkenning',
          'Slimme suggesties',
        ],
      },
      analytics: {
        title: 'Mooie analytics',
        description:
          'Prachtige grafieken die het begrijpen van je financiën leuk maken. Zie je geld groeien met interactieve visualisaties.',
        highlights: [
          'Interactieve grafieken',
          'Trend analyse',
          'Categorie verdeling',
        ],
      },
      budgets: {
        title: 'Budget doelen',
        description:
          'Stel schattige budgetdoelen in met Fluxby die je aanmoedigt. Bekijk je voortgang met leuke animaties.',
        highlights: [
          'Maandelijkse limieten',
          'Voortgang tracking',
          'Overschrijding alerts',
        ],
      },
      privacy: {
        title: '100% lokaal & privé',
        description:
          'Je financiële database staat op je apparaat. Optionele synchronisatie deelt gegevens met gekoppelde apparaten; optionele TypeSafe AI verwerkt beperkte aanvraaggegevens.',
        highlights: [
          'Geen cloud opslag',
          'Geen accounts nodig',
          'Volledige privacy',
        ],
      },
      bankImport: {
        title: 'Bank CSV import',
        description:
          'Exporteer eenvoudig transacties van je bank en importeer ze in Fluxby. Werkt met meerdere banken.',
        highlights: [
          'Meerdere banken ondersteuning',
          'Drag & drop upload',
          'Duplicaat detectie',
        ],
      },
      customization: {
        title: 'Persoonlijke ervaring',
        description:
          "Pas Fluxby aan met verschillende thema's en instellingen. Maak financieel beheer uniek van jou.",
        highlights: [
          'Donkere modus',
          'Aanpasbare categorieën',
          'Eigen kleuren & iconen',
        ],
      },
      peer2peer: {
        title: 'Peer-to-peer sync',
        description:
          'Synchroniseer je data veilig tussen apparaten zonder cloud server. Je apparaten praten direct met elkaar.',
        highlights: [
          'End-to-end encryptie',
          'Geen centrale server',
          'Sync tussen apparaten',
        ],
      },
      multiProfile: {
        title: 'Meerdere profielen',
        description:
          'Maak aparte profielen voor persoonlijk, zakelijk of gezinsfinanciën. Houd alles georganiseerd maar gescheiden.',
        highlights: ['Aparte werkruimtes', 'Vlot wisselen', 'Gescheiden data'],
      },
      realtime: {
        title: 'Realtime updates',
        description:
          'Zie je financiële overzicht direct veranderen wanneer je transacties toevoegt of bewerkt.',
        highlights: [
          'Directe dashboard updates',
          'Live grafieken',
          'Automatische herberekening',
        ],
      },
      ai: {
        title: 'Slimme categorisatie regels',
        description:
          'Maak aangepaste regels om je transacties automatisch te categoriseren. Stel patronen in voor handelaren, bedragen en beschrijvingen om je financiën moeiteloos georganiseerd te houden.',
        highlights: [
          'Aangepaste categorisatie regels',
          'Patroon matching',
          'Automatische organisatie',
        ],
      },
      multiAccount: {
        title: 'Meerdere rekeningen',
        description:
          'Beheer al je bankrekeningen op één plek. Zie je totale vermogen en cashflow overzichtelijk.',
        highlights: [
          'Onbeperkt rekeningen',
          'Gecombineerd overzicht',
          'Per rekening filteren',
        ],
      },
      addressBook: {
        title: 'Adresboek',
        description:
          'Koppel transacties aan contacten. Zie hoeveel je uitgeeft aan specifieke winkels of personen.',
        highlights: [
          'Contact koppeling',
          'Uitgaven per contact',
          'Auto-suggesties',
        ],
      },
      security: {
        title: 'Veilig & betrouwbaar',
        description:
          'Geen externe verbindingen betekent geen risico op datalekken. Je data is zo veilig als je apparaat.',
        highlights: [
          'Offline beschikbaar',
          'Geen externe API calls',
          'Lokale database',
        ],
      },
      sync: {
        title: 'Export & backup',
        description:
          'Exporteer je data wanneer je wilt. Maak back-ups voor gemoedsrust.',
        highlights: ['JSON export', 'CSV export', 'Database backup'],
      },
      languages: {
        title: 'Nederlands & Engels',
        description:
          'Gebruik Fluxby in je voorkeurstaal. Volledig vertaald interface.',
        highlights: ['Nederlandse UI', 'Engelse UI', 'Makkelijk wisselen'],
      },
      openSource: {
        title: 'Open source',
        description:
          'Volledig open source en transparant. Bekijk de code, draag bij, of pas het aan.',
        highlights: [
          'GitHub repository',
          'Community driven',
          'Transparante code',
        ],
      },
      ctaTitle: 'Klaar om te beginnen?',
      ctaDescription:
        'Download Fluxby en neem vandaag nog controle over je financiën.',
      ctaButton: 'Beginnen',
    },
    downloads: {
      title: 'Download Fluxby',
      description:
        'Kies jouw platform en begin direct met het visualiseren van je financiën. Alles blijft 100% lokaal op je eigen apparaat.',
      mac: {
        name: 'macOS',
        description: 'Native ervaring voor Apple Silicon & Intel Macs.',
        aarchLabel: 'Apple Silicon',
        x64Label: 'Intel',
      },
      windows: {
        name: 'Windows',
        description: 'Eenvoudige installatie voor Windows 10 & 11.',
        label: 'Download',
      },
      linux: {
        name: 'Linux',
        description: 'Packages voor alle grote Linux distributies.',
        label: 'Download',
        appimageLabel: 'AppImage',
        debLabel: 'DEB',
        rpmLabel: 'RPM',
      },
      note: 'Je hoeft niets te installeren om Fluxby te gebruiken; het werkt volledig in je browser. Deze downloads zijn beschikbaar voor wie de voorkeur geeft aan een dedicated applicatie op hun systeem.',
    },
    pricingTitle: 'Prijzen',
    pricingPage: {
      intro:
        'Fluxby is en blijft volledig gratis. Geen verborgen kosten, geen premium versie, geen abonnement.',
      freeTitle: 'Gratis',
      freeSubtitle: 'Voor altijd',
      perMonth: 'maand',
      feature1: 'Onbeperkt transacties importeren',
      feature2: 'Alle analytics en grafieken',
      feature3: 'Budget tracking en doelen',
      feature4: 'Meerdere bankrekeningen',
      feature5: 'Adresboek functionaliteit',
      feature6: 'Export naar JSON/CSV',
      feature7: 'Donkere modus',
      feature8: 'Toekomstige updates',
      whyFreeTitle: 'Waarom gratis?',
      whyFreeText:
        'Fluxby is gratis te gebruiken en bewaart je financiële database lokaal. De kernfuncties werken zonder betaalde diensten. Optionele TypeSafe AI gebruikt je eigen API-sleutel en providertegoed; bekijk TypeSafe voor actuele prijzen.',
      promiseTitle: 'Onze belofte',
      promiseText:
        'Er komt geen premium versie. Er komt geen abonnement. Er komen geen "pro" features achter een betaalmuur. Alles wat we bouwen blijft gratis beschikbaar voor iedereen.',
      coffeeTitle: 'Koop een koffie',
      coffeeDescription:
        'Waardeer je Fluxby? Een kopje koffie is altijd welkom!',
      contributeTitle: 'Help mee ontwikkelen',
      contributeDescription:
        'Draag bij aan de code of vraag nieuwe features aan op GitHub.',
    },
    updatesTitle: 'Updates',
    updatesPage: {
      intro:
        'Bekijk wat er nieuw is in Fluxby. Hier vind je alle updates en nieuwe features.',
      v1161Date: '22 december 2026',
      v1161Title: 'Release 1.16.1',
      v1161Description:
        'Sneller verbinden tussen je apparaten en een soepelere Fluxby op tragere computers.',
      v1161F1Title: 'Betrouwbaarder verbinden',
      v1161F1Desc:
        'Het koppelen of opnieuw verbinden van twee apparaten kon soms meer dan 20 seconden duren, omdat een bericht verloren ging. Dat is opgelost.',
      v1161F2Title: 'Soepelere Fluxby',
      v1161F2Desc:
        'De geanimeerde Fluxby vraagt veel minder van computers zonder grafische kaart.',
      v1161F3Title: 'Beveiligingsupdates',
      v1161F3Desc:
        'Onderdelen van andere makers zijn bijgewerkt, waaronder twee met een bekend beveiligingsprobleem.',
      v1160Date: '22 december 2026',
      v1160Title: 'Release 1.16.0',
      v1160Description:
        'Versleuteling voor de desktopapp, automatisch vergrendelen en betere synchronisatie.',
      v1160F1Title: 'Versleutelde database in de desktopapp',
      v1160F1Desc:
        'De desktopapp versleutelt je gegevens nu net als de webapp. Bestaande gegevens worden bij de eerste keer ontgrendelen eenmalig versleuteld. Maak vooraf een backup: oudere versies kunnen de versleutelde gegevens niet openen.',
      v1160F2Title: 'Automatisch vergrendelen',
      v1160F2Desc:
        'Fluxby vergrendelt na 15 minuten zonder activiteit. Je kunt een andere tijd kiezen, het uitzetten of meteen vergrendelen.',
      v1160F3Title: 'Betere synchronisatie',
      v1160F3Desc:
        'Gekoppelde apparaten verbinden na een herstart vanzelf opnieuw, en koppelen is beter beveiligd. Werk al je apparaten bij naar deze versie.',
      v1160F4Title: 'Meer grip op je financiën',
      v1160F4Desc:
        'Nieuw zijn onder meer spaardoelen, vermogensoverzicht, vrij te besteden bedrag, gesplitste categorieën en een maandelijkse controle.',
      v1160F5Title: 'Overzichtelijke instellingen',
      v1160F5Desc:
        'De instellingen zijn ingedeeld in duidelijke onderwerpen en de rondleiding legt alle nieuwe functies uit.',
      v1160F6Title: 'Veiligere updates en backups',
      v1160F6Desc:
        'De desktopapp maakt voortaan een versleutelde backup voordat een update wordt geïnstalleerd, en verwijdert je database niet meer als openen mislukt.',
      v1160F7Title: 'Verbeteringen en oplossingen',
      v1160F7Desc:
        'Onmogelijke datums worden bij het importeren gemeld, Amerikaanse datums verschuiven geen dag meer en de menubalk van de desktopapp werkt. Het controleren van transacties reageert veel sneller.',
      v1150Date: '1 oktober 2026',
      v1150Title: 'Release 1.15.0',
      v1150Description: '1 nieuwe functie en 3 bugfixes.',
      v1150F1Title:
        'WebMCP-tools met toegangscontrole en documentatie toegevoegd',
      v1150F1Desc: 'Er is weer wat bijgekomen. Ontdek het zelf!',
      v1150F2Title: 'Hovergedrag in de test voor transactieselectie hersteld',
      v1150F2Desc: 'Dit had niet moeten gebeuren, maar nu is het gefixed!',
      v1150F3Title: 'Kwetsbaarheden uit npm audit opgelost',
      v1150F3Desc: 'Bugs gedood, app verbeterd.',
      v1150F4Title: 'Herhaald herladen na een migratie-update voorkomen',
      v1150F4Desc: 'Dit had niet moeten gebeuren, maar nu is het gefixed!',
      v1142Date: '28 september 2026',
      v1142Title: 'Release 1.14.2',
      v1142Description: '1 bugfix.',
      v1142F1Title: 'Status behouden bij uitloggen en opnieuw inloggen',
      v1142F1Desc: 'Kleine fix, groot verschil.',
      v1141Date: '28 september 2026',
      v1141Title: 'Release 1.14.1',
      v1141Description: '3 bugfixes.',
      v1141F1Title: 'Demogegevens aanmaken in de geselecteerde taal',
      v1141F1Desc: 'Kleine fix, groot verschil.',
      v1141F2Title: 'Tweetalige release-informatie genereren en controleren',
      v1141F2Desc: 'Een vervelend probleempje opgelost.',
      v1141F3Title: 'Releaseteksten gecorrigeerd en terugvalteksten verwijderd',
      v1141F3Desc: 'Bugs gedood, app verbeterd.',
      v1140Date: '26 september 2026',
      v1140Title: 'Release 1.14.0',
      v1140Description: '3 nieuwe functies en 9 bugfixes.',
      v1140F1Title: 'Controleer wijzigingen in betalingen met Jev',
      v1140F1Desc:
        'Beoordeel wijzigingen in terugkerende betalingen met hulp van Jev.',
      v1140F2Title: 'Jev-suggesties toevoegen en ING-werkboeken herkennen',
      v1140F2Desc: 'Jev kan nu suggesties doen en ING-werkboeken herkennen.',
      v1140F3Title: 'Transactiecategorieën verwijderen',
      v1140F3Desc: 'Je kunt nu een categorie van een transactie verwijderen.',
      v1140F4Title: 'Bugfixes',
      v1140F4Desc: '9 bugs opgelost. Zie changelog voor details.',
      v101Date: '4 januari 2026',
      v101Title: 'Release 1.0.1',
      v101Description: 'Nieuwe verbeteringen en bugfixes.',
      v101F1Title: 'Versiecontrole per bestand geïmplementeerd',
      v101F1Desc: 'Bekijk de changelog voor meer informatie.',
      v1133Date: '22 september 2026',
      v1133Title: 'Release 1.13.3',
      v1133Description: '1 bugfix.',
      v1133F1Title: 'Ondersteuning voor de oude Tauri-database toegevoegd',
      v1133F1Desc: 'Dit had niet mogen gebeuren, maar het is nu opgelost!',
      v1132Date: '22 september 2026',
      v1132Title: 'Release 1.13.2',
      v1132Description: '1 bugfix.',
      v1132F1Title:
        'Eerste rondleiding hersteld en Jev-verzoeken gebundeld via de native app',
      v1132F1Desc: 'Een vervelend probleempje opgelost.',
      v1131Date: '21 september 2026',
      v1131Title: 'Release 1.13.1',
      v1131Description: '1 bugfix.',
      v1131F1Title: 'Eerste-startstatus bewaren en Jev inschakelen',
      v1131F1Desc: 'Fouten opgelost en de app verbeterd.',
      v1130Date: '21 september 2026',
      v1130Title: 'Release 1.13.0',
      v1130Description: '1 nieuwe feature en 1 bugfix.',
      v1130F1Title: 'Webproxy en verbeteringen voor responsieve documentatie',
      v1130F1Desc:
        'We hebben iets nieuws voor je! Bekijk de release notes voor alle details.',
      v1130F2Title: 'Frame-ancestorsbeleid verplaatst naar antwoordheaders',
      v1130F2Desc: 'Kleine fix, groot verschil.',
      v1122Date: '21 september 2026',
      v1122Title: 'Release 1.12.2',
      v1122Description: '13 bugfixes.',
      v1122F1Title: 'Bugfixes',
      v1122F1Desc: '13 bugs opgelost. Zie changelog voor details.',
      v1121Date: '20 september 2026',
      v1121Title: 'Release 1.12.1',
      v1121Description: '2 bugfixes.',
      v1121F1Title: 'Web app verbeteringen',
      v1121F1Desc: '2 bugfixes. Bekijk de release op GitHub!',
      v1120Date: '20 september 2026',
      v1120Title: 'Release 1.12.0',
      v1120Description: '1 nieuwe feature en 4 bugfixes.',
      v1120F1Title:
        'Scrollpositie bij tabwisselingen en verwerking van categorietekens hersteld',
      v1120F1Desc:
        'We hebben iets nieuws voor je! Bekijk de release notes voor alle details.',
      v1120F2Title: 'Bugfixes',
      v1120F2Desc: '4 bugs opgelost. Zie changelog voor details.',
      v1110Date: '19 september 2026',
      v1110Title: 'Release 1.11.0',
      v1110Description: '3 nieuwe features en 11 bugfixes.',
      v1110F1Title:
        'TypeSafe AI-documentatie toegevoegd aan de ontwikkelaars- en helpsectie',
      v1110F1Desc: 'Er is weer wat bijgekomen. Ontdek het zelf!',
      v1110F2Title: 'Nieuwe web app mogelijkheden',
      v1110F2Desc: '2 nieuwe features. Bekijk de release op GitHub!',
      v1110F3Title: 'Bugfixes',
      v1110F3Desc: '11 bugs opgelost. Zie changelog voor details.',
      v1100Date: '8 september 2026',
      v1100Title: 'Release 1.10.0',
      v1100Description: '14 nieuwe features en 24 bugfixes.',
      v1100F1Title: 'Web app uitbreidingen',
      v1100F1Desc:
        '6 nieuwe mogelijkheden om te ontdekken. Bekijk de release notes!',
      v1100F2Title: 'CSP-headers toegevoegd ter bescherming tegen XSS',
      v1100F2Desc:
        'We hebben iets nieuws voor je! Bekijk de release notes voor alle details.',
      v1100F3Title: 'API verbeteringen',
      v1100F3Desc:
        '5 nieuwe mogelijkheden om te ontdekken. Bekijk de release notes!',
      v1100F4Title: 'Gedeelde functionaliteit',
      v1100F4Desc: '2 nieuwe features. Bekijk de release op GitHub!',
      v1100F5Title: 'Bugfixes',
      v1100F5Desc: '24 bugs opgelost. Zie changelog voor details.',
      v190Date: '8 maart 2026',
      v190Title: 'Release 1.9.0',
      v190Description: '3 nieuwe features en 2 bugfixes.',
      v190F1Title: 'Nieuwe web app mogelijkheden',
      v190F1Desc: '3 nieuwe features. Bekijk de release op GitHub!',
      v190F2Title: 'Betere web ervaring',
      v190F2Desc: '2 bugfixes. Bekijk de release op GitHub!',
      v182Date: '8 maart 2026',
      v182Title: 'Release 1.8.2',
      v182Description: '1 bugfix.',
      v182F1Title: 'WASM-geheugentoegangsfout in transactionAsync opgelost',
      v182F1Desc: 'Bugs gedood, app verbeterd.',
      v181Date: '8 maart 2026',
      v181Title: 'Release 1.8.1',
      v181Description: 'Nieuwe verbeteringen en bugfixes.',
      v180Date: '7 maart 2026',
      v180Title: 'Release 1.8.0',
      v180Description: '3 nieuwe features en 9 bugfixes.',
      v180F1Title: 'Volledige codecontrole met 19 verbeteringen',
      v180F1Desc:
        'We hebben iets nieuws voor je! Bekijk de release notes voor alle details.',
      v180F2Title:
        'Meerdere transacties verwijderen met ondersteuning voor ongedaan maken',
      v180F2Desc: 'Nieuwe functionaliteit waar je iets aan hebt.',
      v180F3Title: 'Installatie-instructies voor de web-app op iOS toegevoegd',
      v180F3Desc: 'Nieuwe functionaliteit waar je iets aan hebt.',
      v180F4Title: 'Bugfixes',
      v180F4Desc: '9 bugs opgelost. Zie changelog voor details.',
      v171Date: '22 januari 2026',
      v171Title: 'Release 1.7.1',
      v171Description: '3 bugfixes.',
      v171F1Title: 'macOS-updater ingeschakeld en bouwwaarschuwingen opgelost',
      v171F1Desc: 'Een vervelend probleempje opgelost.',
      v171F2Title: 'Web app verbeteringen',
      v171F2Desc: '2 bugfixes. Bekijk de release op GitHub!',
      v170Date: '19 januari 2026',
      v170Title: 'Release 1.7.0',
      v170Description: '2 nieuwe features en 10 bugfixes.',
      v170F1Title: 'Vaste y-assen toegevoegd aan grafieken en opmaak verbeterd',
      v170F1Desc:
        'We hebben iets nieuws voor je! Bekijk de release notes voor alle details.',
      v170F2Title: 'Een periode van 180 dagen vereist bij zes transacties',
      v170F2Desc: 'Dit maakt Fluxby nog beter.',
      v170F3Title: 'Bugfixes',
      v170F3Desc: '10 bugs opgelost. Zie changelog voor details.',
      v160Date: '17 januari 2026',
      v160Title: 'Release 1.6.0',
      v160Description: '6 nieuwe features en 24 bugfixes.',
      v160F1Title: 'Analyse verbeterd',
      v160F1Desc: '2 nieuwe features. Bekijk de release op GitHub!',
      v160F2Title: 'Nieuwe web app mogelijkheden',
      v160F2Desc: '3 nieuwe features. Bekijk de release op GitHub!',
      v160F3Title:
        'Bedragen slim groeperen voor patronen met meerdere prijsniveaus',
      v160F3Desc: 'Nieuwe functionaliteit waar je iets aan hebt.',
      v160F4Title: 'Bugfixes',
      v160F4Desc: '24 bugs opgelost. Zie changelog voor details.',
      v151Date: '14 januari 2026',
      v151Title: 'Release 1.5.1',
      v151Description: '3 bugfixes.',
      v151F1Title: 'Betere web ervaring',
      v151F1Desc: '2 bugfixes. Bekijk de release op GitHub!',
      v151F2Title:
        'Overgestapt op een universele macOS-app en overbodige bestanden verwijderd',
      v151F2Desc: 'Kleine fix, groot verschil.',
      v150Date: '11 januari 2026',
      v150Title: 'Release 1.5.0',
      v150Description: '2 nieuwe features.',
      v150F1Title: 'Synchronisatie verbeterd',
      v150F1Desc: '2 nieuwe features. Bekijk de release op GitHub!',
      v142Date: '11 januari 2026',
      v142Title: 'Release 1.4.2',
      v142Description: '1 bugfix.',
      v142F1Title:
        'Apparaatsynchronisatie verbeterd en verbindingsproblemen opgelost',
      v142F1Desc: 'Dit had niet moeten gebeuren, maar nu is het gefixed!',
      v141Date: '11 januari 2026',
      v141Title: 'Release 1.4.1',
      v141Description: '1 bugfix.',
      v141F1Title: 'Bouwfout door ontbrekende imports opgelost',
      v141F1Desc: 'Bugs gedood, app verbeterd.',
      v140Date: '11 januari 2026',
      v140Title: 'Release 1.4.0',
      v140Description: '29 nieuwe features en 32 bugfixes.',
      v140F1Title: 'Nieuwe web app mogelijkheden',
      v140F1Desc:
        '18 nieuwe mogelijkheden om te ontdekken. Bekijk de release notes!',
      v140F2Title:
        'Menu-items toegevoegd en apparaatsynchronisatie betrouwbaarder gemaakt',
      v140F2Desc:
        'We hebben iets nieuws voor je! Bekijk de release notes voor alle details.',
      v140F3Title: 'Updates in de app via GitHub Releases toegevoegd',
      v140F3Desc: 'Dit maakt Fluxby nog beter.',
      v140F4Title: 'Nieuwe data mogelijkheden',
      v140F4Desc:
        '4 nieuwe mogelijkheden om te ontdekken. Bekijk de release notes!',
      v140F5Title: 'Terugkerende transacties en demogegevens toegevoegd',
      v140F5Desc: 'Nieuwe functionaliteit waar je iets aan hebt.',
      v140F6Title: 'Abonnementen verbeterd',
      v140F6Desc: '2 nieuwe features. Bekijk de release op GitHub!',
      v140F7Title: 'Zoekwoorden voor Spotlight vertaalbaar gemaakt',
      v140F7Desc: 'Nieuwe functionaliteit waar je iets aan hebt.',
      v140F8Title: 'Automatische migratiemelding bij versie-updates toegevoegd',
      v140F8Desc: 'Dit maakt Fluxby nog beter.',
      v140F9Title: 'Bugfixes',
      v140F9Desc: '32 bugs opgelost. Zie changelog voor details.',
      v131Date: '9 januari 2026',
      v131Title: 'Release 1.3.1',
      v131Description: '3 bugfixes.',
      v131F1Title: 'Release verbeteringen',
      v131F1Desc: '2 bugfixes. Bekijk de release op GitHub!',
      v131F2Title:
        'useLanguage-import hersteld en BarChart3-pictogram toegevoegd',
      v131F2Desc: 'Bugs gedood, app verbeterd.',
      v130Date: '8 januari 2026',
      v130Title: 'Release 1.3.0',
      v130Description: '10 nieuwe features en 15 bugfixes.',
      v130F1Title: 'Web app uitbreidingen',
      v130F1Desc:
        '7 nieuwe mogelijkheden om te ontdekken. Bekijk de release notes!',
      v130F2Title: 'Migraties per bestand en centrale logregistratie ingevoerd',
      v130F2Desc: 'Nieuwe functionaliteit waar je iets aan hebt.',
      v130F3Title:
        'Animatie van apparaatsynchronisatie toegevoegd aan de schermafbeeldingen',
      v130F3Desc: 'Er is weer wat bijgekomen. Ontdek het zelf!',
      v130F4Title: 'Apparaatsynchronisatie afgerond en gedocumenteerd',
      v130F4Desc: 'Dit maakt Fluxby nog beter.',
      v130F5Title: 'Bugfixes',
      v130F5Desc: '15 bugs opgelost. Zie changelog voor details.',
      viewRelease: 'Bekijk release',
      v120Date: '6 januari 2026',
      v120Title: 'Release 1.2.0',
      v120Description: '7 nieuwe features en 15 bugfixes.',
      v120F1Title: 'Diverse verbeteringen',
      v120F1Desc: '4 nieuwe features. Zie changelog voor details.',
      v120F2Title: 'Landingspagina verbeteringen',
      v120F2Desc: '2 nieuwe features. Zie changelog voor details.',
      v120F3Title: 'Databaseadapter voor peer-to-peersynchronisatie toegevoegd',
      v120F3Desc: 'Nieuwe functionaliteit toegevoegd.',
      v120F4Title: 'Bugfixes',
      v120F4Desc: '15 bugs opgelost. Zie changelog voor details.',
      v110Date: '5 januari 2026',
      v110Title: 'Release 1.1.0',
      v110Description: '7 nieuwe features en 10 bugfixes.',
      v110F1Title: 'Installatiekaart verwijderd uit de app-instellingen',
      v110F1Desc: 'Nieuwe functionaliteit toegevoegd.',
      v110F2Title: 'Web app verbeteringen',
      v110F2Desc: '3 nieuwe features. Zie changelog voor details.',
      v110F3Title: 'Landingspagina verbeteringen',
      v110F3Desc: '3 nieuwe features. Zie changelog voor details.',
      v110F4Title: 'Bugfixes',
      v110F4Desc: '10 bugs opgelost. Zie changelog voor details.',
      v104Date: '4 januari 2026',
      v104Title: 'Release 1.0.4',
      v104Description: 'Nieuwe verbeteringen en bugfixes.',
      v103Date: '4 januari 2026',
      v103Title: 'Release 1.0.3',
      v103Description: '1 bugfix.',
      v103F1Title:
        'Versies in Tauri-bestanden gelijkgetrokken en dubbele releases opgelost',
      v103F1Desc: 'Bug opgelost.',
      v102Date: '4 januari 2026',
      v102Title: 'Release 1.0.2',
      v102Description: '5 bugfixes.',
      v102F1Title: 'Bugfixes',
      v102F1Desc: '5 bugs opgelost. Zie changelog voor details.',
      v100Date: '03 januari 2026',
      v100Title: 'Eerste release',
      v100Description:
        'De eerste officiële versie van Fluxby is live! Dit is alles wat erin zit:',
      f1Title: 'CSV Import',
      f1Desc:
        'Importeer je banktransacties eenvoudig via CSV-export van je bank. Op dit moment wordt ING ondersteund, met meer banken in de toekomst.',
      f2Title: 'Dashboard & Analytics',
      f2Desc:
        'Krijg direct inzicht in je financiën met een overzichtelijk dashboard. Bekijk je inkomsten, uitgaven en trends in mooie interactieve grafieken.',
      f3Title: 'Slimme categorisatie',
      f3Desc:
        'Transacties worden automatisch gecategoriseerd. Je kunt ook eigen categorieën maken met aangepaste kleuren en iconen.',
      f4Title: 'Budget tracking',
      f4Desc:
        'Stel maandelijkse budgetten in per categorie en houd je voortgang bij. Krijg visueel overzicht van hoeveel je nog kunt uitgeven.',
      f5Title: 'Meerdere rekeningen',
      f5Desc:
        'Beheer al je bankrekeningen op één plek. Betaalrekening, spaarrekening, creditcard - alles gecombineerd in één overzicht.',
      f6Title: 'Adresboek',
      f6Desc:
        'Koppel transacties aan contacten en zie hoeveel je uitgeeft bij specifieke winkels of personen. Automatische suggesties maken het makkelijk.',
      f7Title: '100% Privacy',
      f7Desc:
        'Je financiële database blijft lokaal. Je hebt geen online Fluxby-account nodig. Optionele synchronisatie en TypeSafe AI delen alleen de gegevens die voor die functies nodig zijn.',
      f8Title: 'AI-gestuurde herkenning',
      f8Desc:
        'Lokale AI helpt bij het herkennen en categoriseren van transacties zonder je data te delen met externe diensten.',
      f9Title: 'Donkere modus',
      f9Desc:
        "Werk in de modus die bij je past. Schakel makkelijk tussen lichte en donkere thema's.",
      f10Title: 'Nederlands & Engels',
      f10Desc:
        'Volledig vertaalde interface in het Nederlands en Engels. Wissel wanneer je wilt.',
      f11Title: 'Export functionaliteit',
      f11Desc:
        'Exporteer je data naar JSON of CSV formaat. Maak back-ups wanneer je wilt voor gemoedsrust.',
      f12Title: 'Developer API',
      f12Desc:
        'Volledige REST API documentatie voor developers die willen integreren of uitbreiden. Swagger UI inbegrepen.',
      comingSoonTitle: 'Meer updates komen eraan',
      comingSoonText:
        'We werken continu aan nieuwe features en verbeteringen. Houd deze pagina in de gaten!',
    },
    aboutTitle: 'Over Fluxby',
    aboutPage: {
      heroStats: {
        developer: '1 developer',
        weeks: '2,5 weken',
        models: '4 LLM modellen',
        prompts: '~375 prompts',
        codeLines: '0 regels code',
        cost: '€30 totale kosten',
      },
      intro: {
        title: 'Het verhaal van Fluxby',
        content:
          'Dit is het enige door mensen geschreven stuk content in dit hele project, en zelfs dit is door AI geherformatteerd voordat het aan de pagina werd toegevoegd. Al het andere wat je ziet - prachtige visuele designs, inhoud, documentatie en letterlijk elke regel code - is tot stand gekomen door AI prompts. Dit is niet zomaar een app - het is een bewijs dat AI capabel genoeg is geworden om samen met een developer een volledige, professionele applicatie te bouwen zonder dat de developer zelf code hoeft te schrijven. Ik zat in mijn kerstvakantie en had geen zin om traditioneel code te schrijven, dus besloot ik dit experiment aan te gaan. Geen coderen van mij. Alleen prompts, feedback, en het kijken hoe AI ideeën in werkelijkheid omzet.',
      },
      background: {
        title: 'Waarom ik dit deed',
        content1:
          'Ik ben frontend developer en hou van coderen. Maar gedurende dit jaar is AI een cruciaal onderdeel geworden van mijn ontwikkelwerk en mijn interesse verschoof sterk naar het benutten ervan. Toen ik begin december 2025 toegang kreeg tot Claude Opus 4.5 was ik direct onder de indruk van de output - dit was fundamenteel anders dan alles wat ik tot nu toe had gebruikt. De kwaliteit van de gegenereerde code, de architecturale suggesties, en de manier waarop het complexe problemen begreep was echt indrukwekkend.',
        content2:
          "Tot nu toe werkte ik met degelijke modellen, maar we hadden 'instructies' en constraints nodig om ervoor te zorgen dat modellen op een behoorlijk niveau werkten. De simpele, saaie, vervelende taken kon ik overlaten maar de echt moeilijke, creatieve taken hadden meestal mijn volle aandacht nodig. Dit veranderde fundamenteel met Claude Opus voor mij. Plotseling kon ik complexe architecturale problemen beschrijven en ze in slechts enkele prompts opgelost krijgen. De kwaliteit sprong dramatisch omhoog.",
      },
      experiment: {
        title: 'Het grote experiment',
        content:
          "Tijdens mijn kerstvakantie besloot ik het model voor een echt uitgebreide test in te zetten. Het idee was briljant eenvoudig: ik wilde een kleine app bouwen die echt nuttig zou zijn voor mij en mijn vrouw, zonder zelf code te schrijven. Dus zou ik 'vibe coden' - de complete app ontwikkelen zonder me druk te maken over hoe de code eruit zag, maar wel intensief focussen op hoe de interface eruitzag en hoe alles aanvoelde voor de eindgebruiker. Geen zorgen over code quality, architectuur patterns, of best practices. Alleen focussen op: werkt het, ziet het er goed uit, voelt het goed aan?",
        goal: 'Het doel werd om een volledig professioneel ogende, goed werkende financiële app te maken die mijn vrouw en ik echt zouden gaan gebruiken in ons dagelijks leven - allemaal zonder dat ik zelf een enkele regel code hoefde te schrijven.',
      },
      features: {
        title: 'De geweldige functies',
        categorization: {
          title: 'Slimme categorisatie met regels',
          content:
            'Ik vroeg om een mooie categoriestructuur met subcategorieën voor persoonlijke financiën. Het antwoord was een elegant regel-gebaseerd systeem waar je trefwoorden kon toevoegen die automatisch transacties categoriseren. Zo simpel toch ingewikkeld in de implementatie. Nu kan je bijvoorbeeld zeggen: "elke keer dat ik ALBERT HEIJN in de transactie naam zie, categorieer het automatisch als groceries" en bam, het werkt voor altijd. Het LLM begreep dat dit een herhaalbave operatie moest zijn en bouwde alles zo in dat je dit makkelijk kon beheren.',
        },
        addressBook: {
          title: 'Slim adresboek met IBAN tracking',
          content:
            'Een adresboek die ontzettend slim is. Als het een IBAN aan een naam kon koppelen, werd het automatisch toegevoegd aan je contacten. Nog cooler: het merkte zelfs betaalproviders op in transactienamen (via Mollie, via Buckaroo, etc.) en stelde voor om slimme regels te introduceren die deze providers automatisch uit transactie namen zouden strippen. Dat soort intelligentie wilde ik juist zien - niet alleen code schrijven, maar ook begrijpen wat het probleem is en proactief een oplossing suggereren.',
        },
        sharedIban: {
          title: 'Gedeelde IBANs (de grappige edge case)',
          content:
            'Hier gebeurde iets grappigs en ingewikkelds tegelijk. Betaalproviders gebruiken namelijk een gedeelde IBAN waarbij ze zelf zorgen dat het geld bij de juiste merchant terechtkomt. Dus plotseling hadden we zowel Lidl als H&M voor dezelfde IBAN, wat verwarrend was. Het model begreep het probleem volledig en stelde een gedeelde IBAN interface voor waarbij je kon kiezen of je deze wilde samenvoegen als dezelfde merchant (als het eigenlijk dezelfde plek was met andere spelling) of juist splitsen als verschillende merchants (als het echt verschillende winkels waren die dezelfde provider gebruikten). Dit is precies het soort complexe UX probleem dat je graag door AI wilt zien ontdekt en opgelost.',
        },
        multiTenancy: {
          title: 'Multi-account tracking',
          content:
            'Meerdere rekeningen tracken in dezelfde app was essentieel. Je wilt je persoonlijke rekening kunnen tracken, een gedeelde huishoudbudget rekening, en misschien zelfs een zakelijke rekening - allemaal in Fluxby. Dit is wat multi-tenancy heet - ondersteuning voor meerdere gescheiden "werkruimten" in dezelfde applicatie. Met één plan werden alle views en endpoints bijgewerkt om altijd correct rekening te houden met welke profiel/account je ingelogd was. Het LLM moest begrijpen dat dit een fundamentele feature was die door het hele systeem heen moest werken.',
        },
      },
      challenges: {
        title: 'De echte uitdagingen',
        ui: {
          title: '😅 UI inconsistentie overal',
          content:
            'Een rode draad door dit hele project was de inconsistente UI die Claude zou toevoegen. Ik kreeg 3 verschillende soorten badges in dezelfde app, verschillende button implementaties, hover-effecten die niet op elkaar afgestemd waren. Soms zou een delete button rood zijn, soms oranje. Soms was een badge met icoon, soms tekst-only. Dit frustreerde me echt omdat ik veel met design systems werk en dit definitief niet door onze design rules zou kunnen. Achteraf had ik een specifiek design systeem in mijn prompt kunnen specificeren maar ik wilde juist de UI capabilities van het LLM testen. Dit kostte me wel ~100 prompts aan het einde om elke view correct, consistent en mooi te maken. Belangrijke les: AI kan coderen maar design systems volgen en consistent toepassen? Dat is veel moeilijker.',
        },
        addressBookBugs: {
          title: '🐛 Adresboek edge cases',
          content:
            'Dit was absoluut de moeilijkste feature. Ik bleef bugs tegenkomen en rare edge cases die ik niet verwachtte. Ik denk dat ik 50-70 prompts aan deze functie heb besteed, wat ongeveer 20% van alle prompts was. En eerlijk gezegd kan ik nog steeds niet garanderen dat het 100% bugvrij is. De combinatie van betaalproviders, gedeelde IBANs, merchant variaties, verschillende spellingen van dezelfde bedrijf... het was complex. Het LLM worstelde eraan, ik moest telkens weer de edge cases uitleggen, en fixes van de ene kant creëerden problemen aan de andere kant.',
        },
        darkMode: {
          title: '🌙 Dark mode overal implementeren',
          content:
            'Dark mode toevoegen aan alles tegelijk? Slecht idee. Dus deed ik het per sectie (frontend, landing page, docs, help center). Maar het LLM had er echt moeite mee de kleurwaarden correct aan te passen. Het bleef zeggen dat alles in orde was, dat dark mode volledig geïmplementeerd was, maar wanneer ik het toggle aanzette en uitzette zag ik geen verandering. De darkMode context was er, de classNames waren daar, maar ergens faalde de logica. Uiteindelijk moest ik dit volledig van scratch herdoen. Soms is het gewoon makkelijker om het zelf te doen... maar dat mocht niet van mezelf volgens de regels van dit experiment.',
        },
      },
      polish: {
        title: 'De mooie afwerking ✨',
        landing:
          'Toen de branding eindelijk was gemaakt (Fluxby! wat een geweldige naam), vroeg ik om een prachtige, moderne landingspagina. Een paar prompts later en we hadden een ongelooflijk mooi uitziende one-pager die de app echt goed laat zien. Met hero section, features, screenshots, testimonials, CTA buttons - alles wat je nodig hebt.',
        docs: 'Ik vroeg om Swagger/OpenAPI docs voor letterlijk alle 30+ endpoints en op basis daarvan professionele developer documentatie te maken zoals Stripe heeft. Compleet met interactieve voorbeelden, request/response voorbeelden, en zijde navigatie. Dit was complex omdat het LLM moest begrijpen wat goede dev docs zijn en consistent format moest blijven.',
        onboarding:
          'Een complete, immersieve onboarding ervaring waar elke feature rustig en duidelijk wordt uitgelegd aan nieuwe gebruikers, compleet met voortgang tracking zodat je altijd weet waar je bent in de tutorial. Dit moest intuïtief voelen en niet overwhelm zijn.',
        mascot:
          'Ik begon te brainstormen over een naam - Fluxby! Toen vroeg ik om een mascotte te maken met als doel: pluizig, benaderbaar en schattig. Iets wat finance minder serieus en intimiderend maakt. Toen liet ik het ademen, liet het je cursor volgen met zijn ogen, en voegde leuke animaties toe. Het voelt echt als een companion.',
      },
      costs: {
        title: 'De financiën van dit experiment 💰',
        freeLabel: 'Gratis',
        content:
          'Ik bereikte al snel mijn premium request limiet in mijn GitHub Copilot abonnement. Dit kwam doordat Claude Opus een 3x multiplier heeft, elke Opus prompt telt als 3 requests in je limiet. Om dit experiment voort te zetten stond ik een budget van $25 toe voor extra premium credits en ontwikkelde ik een slimme strategie voor wanneer welk model te gebruiken. Dit was strategisch resource management in plaats van gewoon blindelings geld uitgeven. Uiteindelijk besteedde ik ongeveer $30 (abonnementskosten en extra request kosten) totaal aan LLM kosten voor het hele project, wat ongelooflijk goedkoop is voor een volledige applicatie.',
        strategy: {
          free: 'Kleine refactors of content wijzigingen → gratis modellen (Grok Code Fast 1, Raptor mini) want deze zijn goedkoop en goed genoeg voor kleine taken',
          gemini:
            'Grotere wijzigingen in bestaande code → Google Gemini 3 Pro want die biedt een goede balans tussen prijs en prestatie voor middelgrote taken',
          opus: 'Complexe architecturale wijzigingen of wanneer Gemini faalde → Claude Opus 4.5 omdat dit de beste en meest capable model is',
        },
      },
      improvements: {
        title: 'Wat nog beter kan (en gaat)',
        items: [
          'Toegankelijkheid (a11y) - heel veel verbeteringen mogelijk, niet alles is WCAG 2.1 AA compliant op dit moment',
          'UI consistentie verder doorvoeren - badges, buttons, en spacing kunnen nog uniformer worden',
          'Gedeelde database logica refactoren - er is veel duplication die we kunnen consolideren',
          'E2E tests toevoegen - echte testers hebben bugs gevonden die automated tests hadden moeten pakken',
          'Performance optimalisaties - sommige charts laden soms langzaam, vooral met veel data',
          'Meer edge case handling in categorization engine - meer testgevallen nodig',
        ],
      },
      conclusion: {
        title: 'Het einde (en het begin)',
        paragraphs: [
          'Dus hier zijn we, ongeveer 375 prompts en 2,5 weken later. Een professioneel ogende, goed werkende financiële applicatie met features die ik niet eens initieel had gepland, compleet gebouwd door AI op basis van mijn prompts, feedback en voortdurende iteraties. De onderliggende regel was dat ik geen code zelf zou schrijven of repareren - ik mocht dit experiment niet "vals spelen" door zelf in de code te duiken.',
          'Sterker nog, ik heb de codebase letterlijk helemaal niet bekeken. Ik gebruikte alleen de chat interface en accepteerde (of suggereerde aanpassingen op) elke wijziging die het model voorstelde. Dit was belangrijk omdat het me dwingt het model echt te gebruiken als een "AI developer" in plaats van als een hulptool.',
          'Dit experiment bewijst dat AI nu echt capabel is voor real-world applicaties. Niet voor alles - edge cases zijn nog steeds lastig, bugs in edge cases lijken vaker voor te komen dan ik had verwacht, en het volgen van design systems is moeilijker dan ik dacht. Maar voor het merendeel van het werk? Absoluut ja. Een single developer kan nu echt sneller productieklare applicaties bouwen door AI als partner in te zetten.',
          'De toekomst ziet er veelbelovend uit. Als je me verteld had een jaar geleden dat ik in twee weken een volledige financiële app kon bouwen zonder zelf code te schrijven, zou ik je niet geloofd hebben. Toch is het gebeurd. De vraag is niet meer "kan AI software bouwen?" maar eerder "hoe bouwen we het meest effectief met AI?" en "welke problemen kunnen we nu oplossen die voordien te duur waren?"',
        ],
      },
      exploreMore: {
        title: 'Ontdek meer',
        app: {
          title: 'Probeer Fluxby nu',
          description:
            'Ervaar de magie zelf! Duik in de app en ontdek hoe AI-gestuurde financiën beheren aanvoelt.',
        },
        docs: {
          title: 'Developer documentatie',
          description:
            'Voor developers die willen bouwen met Fluxby. Volledige API documentatie, voorbeelden en integratiegidsen.',
        },
        help: {
          title: 'Helpcentrum',
          description:
            'Ontdek alle mogelijkheden! Gidsen, tips en alles wat je nodig hebt om het maximale uit Fluxby te halen.',
        },
        github: {
          title: 'Bijdragen op GitHub',
          description:
            'Help Fluxby nog beter te maken! Meld bugs, stel features voor of draag code bij aan het project.',
        },
      },
      personalMessage: {
        text: 'Ik hoop dat je net zoveel plezier hebt met Fluxby als ik had bij het bouwen ervan! Bekijk de demo — ik heb gezorgd dat er een volledig werkend demo profiel beschikbaar is om alles uit te proberen! 🚀',
        signature: 'Houke',
      },
    },
  },
  errors: {
    notFound: 'Pagina niet gevonden',
    notFoundDescription:
      'De pagina die je zoekt bestaat niet of is verplaatst.',
    goHome: 'Naar homepage',
    goBack: 'Ga terug',
  },
  // Screenshot animation translations
  animations: {
    dashboard: {
      total: 'totaal',
      categories: {
        supermarkt: 'Supermarkt',
        restaurant: 'Restaurant',
        brandstof: 'Brandstof',
        energie: 'Energie',
        streaming: 'Streaming',
        transport: 'Transport',
      },
    },
    transactions: {
      date: 'dec',
      income: 'Inkomen',
      categories: {
        supermarkt: 'Supermarkt',
        inkomen: 'Inkomen',
        brandstof: 'Brandstof',
        streaming: 'Streaming',
        restaurant: 'Restaurant',
        energie: 'Energie',
        transport: 'Transport',
        inrichting: 'Inrichting',
        drogisterij: 'Drogisterij',
      },
    },
    budgets: {
      leftThisMonth: 'over deze maand',
      spent: 'Uitgegeven',
      budget: 'Budget',
      remaining: 'over',
      overBudget: 'over budget!',
      categories: {
        boodschappen: 'Boodschappen',
        uiteten: 'Uit eten',
        brandstof: 'Brandstof',
        streaming: 'Streaming',
      },
    },
    categories: {
      groups: {
        wonen: 'Wonen & Huisvesting',
        huishouden: 'Huishouden & Boodschappen',
        vervoer: 'Vervoer & Transport',
        eten: 'Eten & Drinken',
      },
      subcategories: {
        huur: 'Huur & Hypotheek',
        energie: 'Energie & Water',
        inrichting: 'Inrichting & Tuin',
        supermarkt: 'Supermarkt',
        drogisterij: 'Drogisterij',
        huisdieren: 'Huisdieren',
        brandstof: 'Brandstof & Laden',
        ov: 'Openbaar Vervoer',
        parkeren: 'Parkeren & Taxi',
        restaurant: 'Restaurant',
        bezorging: 'Bezorging',
        koffie: 'Koffie & Snacks',
      },
    },
    analytics: {
      title: 'Uitgaven per categorie',
      month: 'december',
      total: 'Totaal uitgegeven',
      income: 'Inkomsten',
      expenses: 'Uitgaven',
      months: [
        'Jan',
        'Feb',
        'Mrt',
        'Apr',
        'Mei',
        'Jun',
        'Jul',
        'Aug',
        'Sep',
        'Okt',
        'Nov',
        'Dec',
      ],
    },
    subscriptions: {
      monthlyTotal: 'Maandelijks totaal',
      active: 'Actief',
      pending: 'In afwachting',
      frequencies: {
        weekly: 'Wekelijks',
        biweekly: 'Tweewekelijks',
        monthly: 'Maandelijks',
        quarterly: 'Per kwartaal',
        yearly: 'Jaarlijks',
      },
      gym: 'Sportschool',
      nextPayment: 'Volgende',
      priceIncrease: 'Prijsstijging gedetecteerd',
      update: 'Bijwerken',
    },
    import: {
      dropzone: 'Sleep je CSV bestand hier',
      or: 'of',
      browse: 'blader',
      uploading: 'Uploaden...',
      processing: 'Verwerken...',
      detecting: 'Duplicaten worden gedetecteerd...',
      importing: 'Importeren',
      done: 'Import voltooid!',
      fileName: 'transacties.csv',
      transactionsImported: 'transacties geïmporteerd',
      dragHint: 'Sleep je CSV bestand hierheen',
    },
    sync: {
      discovering: 'Apparaten zoeken...',
      connecting: 'Verbinden...',
      syncing: 'Data synchroniseren...',
      complete: 'Synchronisatie voltooid!',
      device1: 'Laptop',
      device2: 'Telefoon',
      transactions: 'transacties',
      categories: 'categorieën',
      p2pEncrypted: 'Peer-to-peer versleuteld',
    },
  },
};

Object.assign(nl, {
  docs: {
    ...nl.docs,
    profiles: {
      ...nl.docs.profiles,
      whatIsProfileTitle: 'Wat is een profiel?',
      whatIsProfileText:
        'Een profiel in Fluxby is een volledig geïsoleerde financiële omgeving. Je kunt profielen gebruiken om:',
      useCases: [
        'Persoonlijke en zakelijke financiën gescheiden te houden',
        'Financiën van verschillende gezinsleden te beheren',
        'Hypothetische budgetten of planningsscenario’s te testen',
      ],
    },
  },
  helpCenter: {
    ...(nl.helpCenter ?? {}),
    transactions: {
      title: 'Transacties beheren',
      subtitle:
        'Bekijk, zoek, filter en categoriseer je geïmporteerde transacties.',
      tipTitle: 'Snelle tip',
      tipText:
        'Gebruik de zoekbalk en filters om transacties te vinden op datum, rekening, categorie, contact, type of omschrijving.',
      viewingTitle: 'Transacties bekijken',
      viewingText:
        'De pagina Transacties toont je geïmporteerde transacties in een overzichtelijke lijst die zich aanpast aan je scherm. Elke transactie toont:',
      field1: 'Datum van de transactie',
      field2: 'Omschrijving of naam van de tegenpartij',
      field3: 'Categorie (indien toegewezen)',
      field4: 'Bedrag (inkomsten groen, uitgaven rood)',
      filteringTitle: 'Transacties filteren',
      filteringText: 'Gebruik het filterpaneel om je transacties te verfijnen:',
      dateFilter: 'Datumbereik',
      dateFilterDesc: 'Filter op een maand, jaar of aangepast datumbereik.',
      categoryFilter: 'Categorie',
      categoryFilterDesc: 'Toon alleen transacties uit bepaalde categorieën.',
      typeFilter: 'Transactietype',
      typeFilterDesc: 'Filter op inkomsten, uitgaven of alle transacties.',
      searchFilter: 'Zoeken',
      searchFilterDesc: 'Zoek op omschrijving, tegenpartij of notities.',
      categorizingTitle: 'Transacties categoriseren',
      categorizingText: 'Je kunt transacties op twee manieren categoriseren:',
      manualMethod: 'Handmatig',
      manualMethodDesc:
        'Wijzig de categorie via het categorielabel van de transactie.',
      autoMethod: 'Automatisch categoriseren',
      autoMethodDesc:
        'Bestaande regels wijzen categorieën toe bij toekomstige transacties. Fluxby leert niet automatisch van categoriewijzigingen.',
      proTip: 'Tip',
      proTipText:
        'Na handmatig categoriseren kan Fluxby een regel voorstellen. Zo bespaar je tijd bij volgende imports van dezelfde winkel.',
    },
    categories: {
      title: 'Categorieën beheren',
      subtitle:
        'Organiseer transacties met eigen categorieën en regels voor automatische categorisatie.',
      whatAreTitle: 'Wat zijn categorieën?',
      whatAreText:
        'Categorieën groeperen transacties, bijvoorbeeld boodschappen, vervoer en entertainment. Zo krijg je inzicht in je uitgaven en kun je budgetten maken.',
      defaultTitle: 'Voorbeelden van categorieën',
      defaultText:
        'Dit zijn voorbeelden van categorieën die je zelf kunt gebruiken of aanpassen:',
      examples: [
        {
          emoji: '🏠',
          name: 'Wonen',
          color: '#1E40AF',
          description: 'Huur, hypotheek, vaste lasten',
        },
        {
          emoji: '🛒',
          name: 'Boodschappen',
          color: '#34D399',
          description: 'Supermarkt, huishoudelijke artikelen',
        },
        {
          emoji: '🚗',
          name: 'Vervoer',
          color: '#3B82F6',
          description: 'Brandstof, openbaar vervoer, parkeren',
        },
        {
          emoji: '🍽️',
          name: 'Eten & drinken',
          color: '#F97316',
          description: 'Restaurants, bezorging, koffie',
        },
        {
          emoji: '🛍️',
          name: 'Winkelen',
          color: '#EC4899',
          description: 'Kleding, schoenen, elektronica',
        },
        {
          emoji: '💪',
          name: 'Gezondheid',
          color: '#EF4444',
          description: 'Verzekering, apotheek, sport',
        },
        {
          emoji: '🎬',
          name: 'Vrije tijd',
          color: '#8B5CF6',
          description: 'Streaming, uitjes, hobby’s',
        },
        {
          emoji: '💼',
          name: 'Inkomen',
          color: '#22C55E',
          description: 'Salaris, freelance, uitkering',
        },
        {
          emoji: '💰',
          name: 'Sparen & beleggen',
          color: '#14B8A8',
          description: 'Spaarrekening, beleggingen',
        },
      ],
      createTitle: 'Een categorie maken',
      createText: 'Zo maak je een nieuwe categorie:',
      step1: 'Ga in de zijbalk naar Categorieën',
      step2: 'Klik op Nieuwe categorie',
      step3: 'Voer een naam in en kies een pictogram',
      step4: 'Kies een kleur om de categorie herkenbaar te maken',
      step5: 'Klik op Opslaan',
      rulesTitle: 'Regels voor automatische categorisatie',
      rulesText:
        'Regels wijzen categorieën toe op basis van woorden in de omschrijving. Je kunt bijvoorbeeld transacties met “Albert Heijn” of “Jumbo” automatisch aan Boodschappen toewijzen.',
      subcategoryTitle: 'Subcategorieën gebruiken',
      subcategoryText:
        'Klap op de pagina Categorieën een hoofdcategorie open en kies Subcategorie toevoegen. Subcategorieën groeperen verwante transacties onder één hoofdcategorie.',
      tipTitle: 'Snelle tip',
      tipText:
        'Wanneer je zelf een transactie categoriseert, kan Fluxby aanbieden om daar een regel van te maken. Dat bespaart tijd bij volgende imports.',
      deleteTitle: 'Een categorie verwijderen',
      deleteText:
        'Bij het verwijderen kun je de bijbehorende transacties naar een andere categorie verplaatsen of ongecategoriseerd laten. Standaardcategorieën kun je niet verwijderen.',
    },
    accounts: {
      title: 'Rekeningen beheren',
      subtitle: 'Beheer rekeningen die bij je geïmporteerde transacties horen.',
      overviewTitle: 'Rekeningoverzicht',
      overviewText:
        'Beheer rekeningen via Instellingen > Profielen & rekeningen > Bankrekeningen. Rekeningkaarten en saldi zijn ook zichtbaar op het Dashboard en de pagina Transacties.',
      addTitle: 'Een rekening toevoegen',
      addText: 'Zo voeg je handmatig een rekening toe:',
      addStep1:
        'Ga naar Instellingen > Profielen & rekeningen > Bankrekeningen',
      addStep2: 'Zoek het formulier Rekening toevoegen onder je rekeninglijst',
      addStep3:
        'Vul een naam en rekeningtype in. Voor betaal-, spaar- en kredietrekeningen is een IBAN vereist; voor contant geld, leningen en beleggingen niet.',
      addStep4: 'Klik op Toevoegen om de rekening aan te maken',
      filterTitle: 'Filteren op rekening',
      filterText:
        'Gebruik op de pagina Transacties het rekeningfilter om één rekening of alle rekeningen te bekijken.',
      noteTitle: 'Let op',
      noteText:
        'Importeer transacties van al je rekeningen voor een compleet overzicht van je financiën.',
      balanceTitle: 'Saldo’s begrijpen',
      balanceText:
        'Fluxby haalt geen live saldo bij je bank op. Rekeninginformatie is gebaseerd op de CSV-bestanden die je hebt geïmporteerd; importeer recentere bestanden om die bij te werken.',
      deleteTitle: 'Een rekening verwijderen',
      deleteText:
        'Het verwijderen van een rekening verwijdert ook de gekoppelde transacties. Dit kan niet ongedaan worden gemaakt.',
      warningTitle: 'Waarschuwing',
      warningText:
        'Een rekening verwijderen wist permanent alle bijbehorende transacties. Exporteer je gegevens vooraf als je ze later nodig kunt hebben.',
    },
    addressBook: {
      title: 'Adresboek beheren',
      subtitle:
        'Beoordeel tegenpartijen uit transacties, beheer contacten en maak bankomschrijvingen leesbaarder.',
      tipTitle: 'Snelle tip',
      tipText:
        'Nieuwe tegenpartijen kunnen na een import onder Voorgestelde contacten verschijnen. Voeg alleen contacten toe die je wilt bewaren.',
      whatAreTitle: 'Wat is het adresboek?',
      whatAreText:
        'Met het adresboek beheer je contacten, ruim je bankomschrijvingen op en bekijk je transacties per tegenpartij.',
      featuresTitle: 'Belangrijkste functies',
      autoExtractionTitle: 'Voorgestelde contacten',
      autoExtractionText:
        'Na een import kunnen tegenpartijen met een nieuwe IBAN bij Voorgestelde contacten verschijnen. Beoordeel en voeg elk contact zelf toe; een import voegt contacten niet automatisch toe.',
      jevMatchesTitle: 'Matches met Jev beoordelen',
      jevMatchesText:
        'Als je je TypeSafe-sleutel hebt ingesteld, kan Jev voorstellen dat een onbekende IBAN bij een bestaand contact hoort. Bevestig of sla elke suggestie over; contacten worden niet automatisch samengevoegd.',
      nameCleanupTitle: 'Namen opschonen',
      nameCleanupText:
        'Banken voegen soms technische tekst toe aan transactienamen, zoals “via Mollie”. Maak regels om die tekst automatisch te verwijderen.',
      sharedIbansTitle: 'Gedeelde IBAN’s',
      sharedIbansText:
        'Betaalproviders gebruiken soms één IBAN voor meerdere winkels. Bepaal of die namen bij dezelfde winkel horen of apart moeten blijven.',
      managingTitle: 'Contacten beheren',
      managingText:
        'Je kunt contacten toevoegen, bewerken en opschoonregels instellen:',
      manage1: 'Klik op een contact om de gegevens te bekijken',
      manage2: 'Zoek contacten met de zoekbalk',
      manage3: 'Maak opschoonregels voor betere categorisatie',
      manage4:
        'Klap een contact uit om de transactiegeschiedenis te bekijken. Gebruik Vorige en Volgende om door oudere transacties te bladeren.',
    },
    analytics: {
      title: 'Analyses en inzichten',
      subtitle:
        'Krijg inzicht in je uitgavenpatronen met analyses en grafieken.',
      dashboardTitle: 'Dashboardoverzicht',
      dashboardText:
        'Het dashboard geeft een snel overzicht van je financiën, waaronder je saldo, maandelijkse uitgaven en recente transacties.',
      categoriesTitle: 'Uitgaven per categorie',
      categoriesText:
        'Bekijk hoe je uitgaven over categorieën zijn verdeeld en waar je geld naartoe gaat.',
      pieChartTitle: 'Taartdiagram',
      pieChartText:
        'Bekijk de verdeling van uitgaven per categorie. Klik op een segment om de transacties te zien.',
      barChartTitle: 'Staafdiagram',
      barChartText:
        'Vergelijk uitgaven per categorie en ontdek waar je het meest aan uitgeeft.',
      trendsTitle: 'Maandelijkse trends',
      trendsText:
        'Volg veranderingen in je uitgaven en vergelijk per maand je inkomsten met je uitgaven.',
      filtersTitle: 'Filters gebruiken',
      filtersText:
        'Kies de kalenderjaren die je wilt bekijken. Gebruik de pagina Transacties voor lijsten die je per rekening wilt filteren.',
      filter1:
        'Kies een vaste periode of datumbereik; analyses groeperen resultaten per kalenderjaar.',
      filter2: 'Vergelijk trends tussen de geselecteerde jaren.',
      filter3:
        'Gebruik Transacties om losse regels per rekening of categorie te filteren.',
      tipTitle: 'Tip',
      tipText:
        'Vergelijk dezelfde maand in verschillende jaren om rekening te houden met seizoensuitgaven, zoals feestdagen of vakanties.',
    },
  },
});

Object.assign(nl, {
  helpCenter: {
    ...nl.helpCenter,
    privacy: {
      ...nl.helpCenter?.privacy,
      storageLabel: 'Browser-OPFS / desktopappgegevens',
    },
  },
});

Object.assign(nl, {
  helpCenter: {
    ...nl.helpCenter,
    devNav: {
      ...nl.helpCenter?.devNav,
      tools: 'Hulpmiddelen',
      developerDocs: 'Ontwikkelaarsdocumentatie',
    },
    common: {
      ...nl.helpCenter?.common,
      openMenu: 'Menu openen',
      home: 'Startpagina',
      switchToLightMode: 'Overschakelen naar licht thema',
      switchToDarkMode: 'Overschakelen naar donker thema',
      close: 'Sluiten',
      missingAsset: 'Afbeelding ontbreekt',
      loading: 'Inhoud laden...',
    },
    ai: {
      title: 'Slimme AI-functies',
      intro:
        'Fluxby kan TypeSafe AI optioneel gebruiken om transacties te categoriseren, onbekende importkolommen te herkennen, mogelijke adresboekmatches te vinden en betaalplatforms te herkennen.',
      notice:
        'TypeSafe AI werkt in de desktop-app en in de web-app. De webversie gebruikt een kleine Fluxby-gateway voor browsercommunicatie; de desktop-app maakt rechtstreeks verbinding. In beide versies moet je eerst je eigen TypeSafe API-sleutel toevoegen. Zonder sleutel worden geen AI-verzoeken gedaan.',
      whatTitle: 'Wat is TypeSafe AI?',
      whatText:
        'TypeSafe AI is een dienst die gerichte AI-beslissingen teruggeeft als gestructureerde antwoorden. Fluxby past bestaande regels eerst toe; Jev helpt daarna bij betalingen die nog geen match hebben. Sommige categorie- en betaalprovideracties passen een betrouwbaar voorstel automatisch toe wanneer je ze start.',
      optionalTitle: 'Volledig optioneel.',
      optionalText:
        'Zonder API-sleutel werkt Fluxby precies zoals altijd. Met een sleutel worden bepaalde functies slimmer.',
      benefitsTitle: 'Wat verbetert AI?',
      features: [
        {
          emoji: '🏷️',
          title: 'Automatisch categoriseren',
          description:
            'Pas bestaande regels toe en laat de AI daarna een categorie kiezen op basis van winkelnaam, omschrijving en bedrag. Alleen automatisch toegewezen bij meer dan 60% zekerheid.',
        },
        {
          emoji: '🧠',
          title: 'Categorisatieregels ontdekken',
          description:
            'TypeSafe beoordeelt terugkerende winkels zonder categorie. Fluxby maakt alleen een herbruikbare regel als de categorie met meer dan 60% zekerheid past.',
        },
        {
          emoji: '📊',
          title: 'Importkolommen voorstellen',
          description:
            'Als verplichte CSV-velden ontbreken of dubbelzinnig zijn, kan Jev een kolom voorstellen. Controleer de koppeling en het transactievoorbeeld voordat je importeert.',
        },
        {
          emoji: '📒',
          title: 'Adresboekmatches voorstellen',
          description:
            'Jev vergelijkt onbekende tegenpartijen met bestaande contacten. Jij bevestigt elke IBAN-koppeling; contacten worden nooit automatisch samengevoegd.',
        },
        {
          emoji: '📥',
          title: 'CSV-import: richting herkennen',
          description:
            'Banken buiten Nederland gebruiken soms afwijkende codes voor debet en credit, zoals het Duitse Belastung en Gutschrift. AI herkent deze, zodat imports het juiste teken krijgen.',
        },
        {
          emoji: '📅',
          title: 'CSV-import: datumnotatie herkennen',
          description:
            'Is 01/02/2024 1 februari of 2 januari? AI kan de datumnotatie voorstellen op basis van voorbeeldregels. Controleer de koppeling en het voorbeeld; een AI-voorstel kan onjuist zijn.',
        },
        {
          emoji: '💳',
          title: 'Betaalplatforms herkennen',
          description:
            'Tikkie, PayPal, Mollie en nieuwe platforms worden herkend aan de hand van IBAN en transactieomschrijving, ook als ze nog niet in je patronenlijst staan.',
        },
        {
          emoji: '🔄',
          title: 'Abonnementen samenvoegen',
          description:
            'Netflix en Netflix Premium bij dezelfde IBAN kunnen hetzelfde abonnement zijn. AI groepeert zulke varianten, zodat patroondetectie de volledige transactiegeschiedenis kan gebruiken.',
        },
        {
          emoji: '🔍',
          title: 'Dubbele transacties opsporen',
          description:
            'Transacties met hetzelfde bedrag en bijna dezelfde datum, maar een iets andere omschrijving, worden aangeboden ter controle. Fluxby verwijdert nooit automatisch; jij beslist.',
        },
        {
          emoji: '🔄',
          title: 'Interne overboekingen controleren',
          description:
            'Jev beoordeelt mogelijke tegenboekingen op verschillende rekeningen. Jij bevestigt een paar voordat Fluxby beide transacties als overboeking markeert.',
        },
      ],
      setupTitle: 'Hoe schakel ik AI in?',
      setupSteps: [
        'Ga naar Instellingen → AI & automatisering → TypeSafe AI.',
        'Plak de sleutel in het invoerveld en sla op.',
        'Gebruik de knoppen om te categoriseren, regels te vinden, betaalplatforms te herkennen, dubbele transacties te controleren en mogelijke overboekingen te beoordelen. Jev kan ook importkolommen en adresboekmatches voorstellen.',
      ],
      setupKeyPrefix: 'Haal een gratis API-sleutel op via',
      setupKeyLabel: 'console.typesafe.ai/keys',
      removeKeyNotice:
        'Je kunt de sleutel op elk moment verwijderen. Daarna worden er geen AI-verzoeken meer gedaan.',
      demoDataNotice:
        'In nieuwe demogegevens blijven betalingen van Salon Nova en Bistro Kora zonder categorie. Gebruik ze om Jev-categorisering en het vinden van terugkerende categorisatieregels te proberen.',
      privacyTitle: 'Privacy — welke gegevens worden verstuurd?',
      privacyText:
        'Fluxby verstuurt alleen de minimale gegevens die nodig zijn voor de beslissing. Volledige transactielijsten worden nooit verstuurd. Je persoonlijke IBAN’s blijven lokaal; providerherkenning kan wel een IBAN van een tegenpartij meesturen wanneer je die actie start.',
      dataTableFeature: 'Functie',
      dataTableSent: 'Wat wordt verstuurd',
      dataRows: [
        ['Categoriseren', 'Winkelnaam, omschrijving en bedrag'],
        ['CSV-richting', 'Unieke richtingswaarden uit het bestand'],
        ['CSV-datum', 'Maximaal 10 datumteksten uit het CSV-bestand'],
        [
          'CSV-kolommen',
          'Kolomnamen en maximaal twee beperkte voorbeeldregels',
        ],
        ['Betaalplatform', 'IBAN en winkelnamen'],
        [
          'Adresboekmatch',
          'Tegenpartijnaam, aantal transacties en mogelijke contactnamen; geen IBAN',
        ],
        ['Abonnementen', 'IBAN en genormaliseerde winkelnamen'],
        ['Dubbele transacties', 'Datum, bedrag en omschrijving van elk paar'],
        [
          'Overboekingen',
          'Rekeningnamen, datum, bedrag en omschrijving van elk paar',
        ],
      ],
      privacyLinkPrefix: 'Bekijk het',
      privacyLinkLabel: 'TypeSafe-privacybeleid',
      privacyLinkSuffix:
        'voor details over hoe TypeSafe met je gegevens omgaat.',
      faqTitle: 'Veelgestelde vragen',
      faqs: [
        {
          question: 'Werkt Fluxby zonder AI?',
          answer:
            'Ja, volledig. Alle AI-functies zijn een optionele laag boven op de bestaande logica. Zonder API-sleutel gedraagt de app zich precies hetzelfde als voorheen.',
        },
        {
          question: 'Kan de AI mijn transacties verwijderen?',
          answer:
            'Nee. De AI doet alleen voorstellen; de code en jij nemen alle beslissingen. Dubbele transacties worden aangeboden ter controle en nooit automatisch verwijderd.',
        },
        {
          question: 'Kost TypeSafe geld?',
          answerPrefix:
            'Tegoed en tarieven van TypeSafe kunnen veranderen. Controleer de actuele informatie op',
          linkLabel: 'typesafe.ai',
          answerSuffix: '.',
        },
        {
          question: 'Wat is “Jev”?',
          answer:
            'Jev is het vlaggenschipmodel System One van TypeSafe. Het geeft gestructureerde antwoorden terug, zoals kansen en keuzes, in plaats van vrije tekst. Fluxby gebruikt Jev via de TypeSafe HTTP API.',
        },
      ],
    },
  },
  docs: {
    ...nl.docs,
    common: {
      ...nl.docs.common,
      openMenu: 'Menu openen',
      home: 'Startpagina',
      switchToLightMode: 'Overschakelen naar licht thema',
      switchToDarkMode: 'Overschakelen naar donker thema',
      copy: 'Kopiëren',
      copied: 'Gekopieerd!',
      request: 'Verzoek',
      response: 'Antwoord',
      code: 'Code',
      description: 'Beschrijving',
    },
    ai: {
      title: 'TypeSafe AI / Jev',
      subtitle:
        'Zo gebruikt Fluxby het System One-model Jev van TypeSafe om kwetsbare regexregels te vervangen door gekalibreerde, gestructureerde AI-beoordelingen.',
      examples: {
        request: {
          merchant: 'Albert Heijn',
          description: 'PIN betaling',
          category: 'Supermarkt',
          instructions:
            'Welke uitgavencategorie past het beste bij de banktransactie in `merchant`, `description` en `amount`?',
          restaurants: 'Restaurants & cafés',
          transport: 'Vervoer',
          noCategory: 'Past bij geen van deze categorieën',
        },
        client: {
          merchant: 'Albert Heijn',
          description: 'PIN betaling',
          keyComment:
            '// Sleutel van gebruiker uit OPFS-instellingen — alleen aanwezig na opt-in',
          fallbackComment: 'netjes overslaan',
          writeComment:
            'De code schrijft de wijziging weg; TypeSafe gaf alleen een waarschijnlijkheid terug',
        },
        direction: {
          beforeLoopComment: '// Voor de rijlus in importCsv()',
          batchComment:
            '// TypeSafe classificeert elke onbekende richtingswaarde één keer, parallel',
          debitInstruction:
            'Een bank-CSV heeft een richtingskolom met de waarde "Belastung". Betekent dit dat er geld van de rekening afgaat of binnenkomt?',
          debitMeaning: 'Geld verlaat de rekening (betaling, uitgave, opname)',
          creditInstruction:
            'Een bank-CSV heeft een richtingskolom met de waarde "Gutschrift". Betekent dit dat er geld binnenkomt of van de rekening afgaat?',
          creditMeaning: 'Geld komt binnen (inkomen, storting, terugbetaling)',
          unknownMeaning: 'Niet af te leiden uit alleen deze waarde',
        },
      },
      whatTitle: 'Wat is TypeSafe AI?',
      whatText:
        'TypeSafe bouwt System One-modellen: kleine, snelle AI-primitieven die gestructureerde antwoorden geven in plaats van tekst te genereren. Jev is het vlaggenschipmodel van TypeSafe. Op basis van een status (JSON of tekst) en een of meer getypeerde vragen geeft het kansen voor Choice-, Score- of Noul-antwoorden (ja/nee).',
      controlText:
        'De code beheert de besturingsstroom. Jev behandelt alleen taken die semantisch begrip van ongestructureerde tekst vereisen, zoals “welke categorie past bij deze winkelnaam?” of “is deze IBAN van een betaalbemiddelaar?”.',
      architectureTitle: 'Architectuur',
      architectureIntro:
        'Fluxby volgt TypeSafe’s patroon voor AI-aangedreven software: houd deterministisch werk in code en zet AI alleen in waar heuristieken tekortschieten.',
      decisionHeaders: ['Beslissing', 'Primitief', 'Vervangt'],
      decisions: [
        ['Transactiecategorie', 'Choice', 'Terugvaloptie voor regexregels'],
        ['CSV-datumnotatie', 'Choice', 'Gok op basis van vaste volgorde'],
        [
          'Waarden in de richtingskolom',
          'Choice',
          'Vaste lijst met af/bij/debet',
        ],
        ['Betaalprovider herkennen', 'Noul', 'Lijst met deeltekenpatronen'],
        [
          'Terugkerende winkels groeperen',
          'Noul',
          'Verwijderen van Nederlandse maandnamen',
        ],
        [
          'Semantische duplicaatcontrole',
          'Noul',
          'Deduplicatie op basis van alleen een hash',
        ],
      ],
      optInTitle: 'Optioneel — functies blijven werken zonder AI',
      optInText:
        'Elke TypeSafe-integratie controleert op een API-sleutel voordat de dienst wordt aangeroepen. Zonder sleutel werkt de deterministische logica. Sommige herkenningsfuncties vallen bij fouten daarop terug; expliciete categorisatieacties melden aanvraagfouten zodat je het opnieuw kunt proberen.',
      implementationTitle: 'Clientimplementatie',
      implementationText:
        'Fluxby blijft lokaal werken en gebruikt geen gedeelde TypeSafe-sleutel. De desktop-app roept TypeSafe rechtstreeks aan. De web-app op GitHub Pages stuurt dezelfde aanvraag via de optionele Fluxby Cloudflare Worker, zodat de browser de CORS-preflight veilig kan uitvoeren. apps/web/src/lib/typesafe-client.ts kiest het transport en biedt functies per domein.',
      workerText:
        'De Worker wordt één keer voor Fluxby uitgerold, niet één keer per gebruiker. De installatie staat beschreven in workers/typesafe-proxy/README.md. Gebruikers moeten nog steeds hun eigen TypeSafe API-sleutel toevoegen voordat er een aanvraag wordt verstuurd.',
      categoryExampleTitle: 'Voorbeeld: transacties categoriseren',
      categoryExampleText:
        'Als de regexregelengine geen transactie kan koppelen, stuurt Fluxby de winkelnaam, omschrijving en het bedrag samen met de eigen categorielijst van de gebruiker naar Jev. Jev geeft voor elke categorie een kans terug.',
      request: 'Aanvraag',
      response: 'Antwoord',
      confidenceText:
        'Fluxby bundelt onafhankelijke transactievragen in één aanvraag en past een voorstel alleen toe wanneer confidence > 0.6. Bij of onder die grens blijft de transactie ongecategoriseerd voor handmatige controle. Terugkerende winkels kunnen ook exacte tekstregels opleveren wanneer ze dezelfde grens halen.',
      directionExampleTitle: 'Voorbeeld: CSV-richtingskolom herkennen',
      directionText:
        'Bij bankbestanden met afwijkende waarden in de richtingskolom, bijvoorbeeld het Duitse “Belastung” en “Gutschrift”, vraagt Fluxby Jev om elke unieke waarde in één parallelle groep te classificeren voordat de rijen worden verwerkt.',
      thresholdsTitle: 'Zekerheidsdrempels',
      thresholdHeaders: [
        'Functie',
        'Primitief',
        'Drempel',
        'Actie bij behalen',
      ],
      thresholds: [
        [
          'Categorisatievoorstel',
          'Choice confidence',
          '> 0.6',
          'Categorie automatisch toewijzen',
        ],
        [
          'Datumnotatie herkennen',
          'Choice confidence',
          '≥ 0.8',
          'Standaardinstelling van parser vervangen',
        ],
        [
          'Richting herkennen',
          'Choice',
          '—',
          'Gebruiken als het antwoord niet “unknown” is',
        ],
        [
          'Betaalprovider',
          'Noul',
          '≥ 0.75',
          'Markeren als door AI herkende provider',
        ],
        [
          'Terugkerende betalingen groeperen',
          'Noul',
          '≥ 0.75',
          'Winkelgroepen samenvoegen',
        ],
        [
          'Duplicaten herkennen',
          'Noul',
          '≥ 0.75',
          'Aan gebruiker tonen ter controle',
        ],
      ],
      privacyTitle: 'Privacy en gegevensstroom',
      privacyIntro:
        'Als TypeSafe AI is ingeschakeld, worden bij elke aanvraag de volgende gegevens naar de TypeSafe API gestuurd:',
      privacyItems: [
        [
          'Categorisatievoorstel',
          'Winkelnaam, omschrijving en transactiebedrag',
        ],
        [
          'Richting herkennen',
          'Unieke waarden uit de richtingskolom van het CSV-voorbeeld',
        ],
        [
          'Datumnotatie herkennen',
          'Maximaal 10 voorbeeld datums uit het CSV-bestand',
        ],
        ['Betaalprovider herkennen', 'IBAN en winkelnamen'],
        [
          'Terugkerende betalingen groeperen',
          'IBAN en genormaliseerde winkelnamen',
        ],
        [
          'Duplicaten herkennen',
          'Datum, bedrag en omschrijving van mogelijke transactieparen',
        ],
      ],
      privacyFooterPrefix:
        'TypeSafe wordt alleen aangeroepen wanneer de gebruiker een API-sleutel heeft ingesteld. Lees het',
      privacyLink: 'privacybeleid van TypeSafe',
      privacyFooterSuffix: 'voor meer informatie over gegevensverwerking.',
      furtherReadingTitle: 'Verder lezen',
      furtherReading: [
        ['TypeSafe-documentatie', 'https://docs.typesafe.ai'],
        [
          'Bouwen met System One',
          'https://docs.typesafe.ai/concepts/how-to-build-with-system-one',
        ],
        [
          'Primitieven (Choice, Score, Noul)',
          'https://docs.typesafe.ai/primitives',
        ],
        ['Zekerheid en drempels', 'https://docs.typesafe.ai/confidence'],
        [
          'Kookboek voor extractie van vooraf geparseerde waarden',
          'https://docs.typesafe.ai/cookbooks/pre_parsed_value_extraction_cookbook',
        ],
        [
          'Kookboek voor hiërarchische classificatie',
          'https://docs.typesafe.ai/cookbooks/hierarchical_classification',
        ],
        [
          'Interne referentie: docs/TYPESAFE-INTEGRATION.md',
          'https://github.com/fluxby-app/fluxby/blob/main/docs/TYPESAFE-INTEGRATION.md',
        ],
      ],
    },
    architecture: {
      ...nl.docs.architecture,
      pageCopy: {
        webTitle: 'Web (PWA)',
        webFeatures: [
          'Offline beschikbaar',
          'Als PWA te installeren',
          'Automatische updates',
        ],
        desktopTitle: 'Desktop (Tauri)',
        desktopFeatures: [
          'Native prestaties',
          'Integratie met het systeemvak',
          'Native back-ups',
        ],
        headlessTitle: 'Headless (API)',
        headlessFeatures: [
          'REST API',
          'Swagger-documentatie',
          'Integratie met Zapier/n8n',
        ],
        noteTitle: 'Let op',
        autoLockLabels: ['Web:', 'Desktop:', 'Inactiviteit:'],
        storageHeaders: ['Platform', 'Opslag', 'Locatie'],
        storageRows: [
          ['Web', 'OPFS (Origin Private File System)', 'Browseromgeving'],
          [
            'Desktop (Tauri)',
            'IndexedDB, versleuteld door Fluxby',
            'Webview-gegevens van de app',
          ],
          ['Headless (Node)', 'Node.js fs-module', 'Instelbaar pad'],
        ],
        backupLabels: ['Desktop:', 'Web:', 'Formaat:'],
        comparisonHeaders: ['Aspect', 'Web-app (OPFS)', 'API-server (Node.js)'],
        comparisonRows: [
          [
            'Databaselocatie',
            'Browser-OPFS (sandbox)',
            'map data/ in het project',
          ],
          [
            'Beveiliging',
            'Versleutelde databasepagina’s en wachtwoordvergrendeling',
            'Aparte SQLite zonder versleuteling; standaard loopback; token vereist voor externe toegang',
          ],
          [
            'Toegang',
            'Alleen via je browser met je wachtwoord',
            'REST API op localhost:3001',
          ],
          [
            'Gebruik',
            'Dagelijks gebruik door eindgebruikers',
            'Ontwikkeling, scripts en automatisering',
          ],
        ],
        dataFlowSteps: [
          [
            'Je webgegevens bewaren',
            'Exporteer een versleutelde back-up vanuit Instellingen → Gegevens & back-ups. Stuur deze niet naar /api/data/import.',
          ],
          ['De API-server starten', 'npm run dev:api'],
          [
            'Banktransacties importeren',
            'Importeer een bank-CSV via /api/import/csv. /api/data/import verwacht het afzonderlijke API-exportformaat en vervangt API-gegevens.',
          ],
          [
            'Je integratie bouwen',
            'Gebruik de REST API voor je scripts en automatisering',
          ],
        ],
        whySeparateLabels: [
          'Privacy:',
          'Isolatie:',
          'Flexibiliteit:',
          'Serverloos:',
        ],
      },
    },
  },
});

Object.assign(nl, {
  helpCenter: {
    ...(nl.helpCenter ?? {}),
    bulkDelete: {
      title: 'Meerdere transacties beheren',
      subtitle: 'Selecteer en verwijder meerdere transacties tegelijk.',
      tipTitle: 'Handig om te weten',
      tipText:
        'Verwijderen via de selectie kun je tot 5 minuten na verwijdering ongedaan maken. Dit geldt niet voor verwijderen op datumbereik.',
      selectionModeTitle: 'Selectiemodus activeren',
      selectionModeText:
        'Schakel eerst de selectiemodus in om meerdere transacties te kiezen:',
      step1: 'Ga via het menu naar Transacties',
      step2: 'Klik naast een transactie op het vinkje',
      step3:
        'Onderin verschijnt een actiebalk voor de geselecteerde transacties',
      selectingTitle: 'Transacties selecteren',
      selectingText:
        'Je kunt transacties op verschillende manieren selecteren:',
      singleSelect: 'Afzonderlijk selecteren',
      singleSelectDesc: 'Klik bij elke gewenste transactie op het vinkje.',
      rangeSelect: 'Een bereik selecteren',
      rangeSelectDesc:
        'Houd Shift ingedrukt en klik op een andere transactie om alles ertussen te selecteren (alleen op desktop).',
      selectAll: 'Alles selecteren',
      selectAllDesc:
        'Gebruik Alles selecteren in de actiebalk om alle zichtbare transacties te selecteren.',
      deselectAll: 'Selectie opheffen',
      deselectAllDesc:
        'Klik op Annuleren of druk op Escape om de selectiemodus te verlaten.',
      deletingTitle: 'Geselecteerde transacties verwijderen',
      deletingText: 'Verwijder geselecteerde transacties als volgt:',
      deleteStep1: 'Klik onderin de actiebalk op Verwijderen',
      deleteStep2: 'Bevestig de verwijdering in het dialoogvenster',
      deleteStep3: 'Het rekeningsaldo wordt automatisch opnieuw berekend',
      dateRangeTitle: 'Verwijderen op datumbereik',
      dateRangeText:
        'Je kunt ook transacties uit een bepaalde periode verwijderen:',
      dateRangeStep1: 'Klik op Verwijderen op datum in de actiebalk',
      dateRangeStep2: 'Kies de begin- en einddatum',
      dateRangeStep3: 'Filter eventueel op een specifieke rekening',
      dateRangeStep4: 'Bevestig het verwijderen van transacties in die periode',
      cautionTitle: 'Let op',
      cautionText:
        'Verwijderen op datumbereik kan veel transacties tegelijk wissen en kan niet ongedaan worden gemaakt. Controleer eerst de voorbeeldweergave en het aantal transacties.',
      undoTitle: 'Een geselecteerde verwijdering ongedaan maken',
      undoText:
        'Herstel een verwijdering via de transactieselectie binnen 5 minuten:',
      undoPoint1:
        'Na het verwijderen verschijnt een melding met Ongedaan maken',
      undoPoint2: 'Klik op Ongedaan maken om transacties te herstellen',
      undoPoint3:
        'De melding verdwijnt na 5 minuten; daarna kun je niet meer herstellen',
      balanceTitle: 'Effect op het rekeningsaldo',
      balanceText:
        'Na het verwijderen wordt het saldo opnieuw berekend op basis van de overgebleven transacties.',
      bestPracticeTitle: 'Aanbevolen werkwijze',
      bestPracticeText:
        'Gebruik filters om de transacties te controleren voordat je ze verwijdert.',
    },
    sync: {
      title: 'Synchronisatie tussen apparaten',
      subtitle:
        'Houd je gegevens tussen apparaten gesynchroniseerd zonder cloud.',
      howItWorksTitle: 'Hoe het werkt',
      howItWorksText:
        'Fluxby synchroniseert goedgekeurde profielen via een versleutelde peer-to-peerverbinding. Signalerings- en relaydiensten kunnen de apparaten verbinden; Fluxby bewaart geen centrale financiële database.',
      directConnection: 'Directe verbinding',
      laptop: 'Laptop',
      phone: 'Telefoon',
      setupTitle: 'Synchronisatie instellen',
      step1Title: 'Stap 1: Open Instellingen',
      step1Text:
        'Open de sectie Apparaten synchroniseren om je apparaat te bekijken en andere apparaten te koppelen.',
      step2Title: 'Stap 2: Maak een koppelcode',
      step2Text:
        'Toon de QR-code en scan die met je andere apparaat, of voer de code daar handmatig in. Een code werkt één keer en 2 minuten lang; na een mislukte poging of als hij verloopt, verschijnt vanzelf een nieuwe code.',
      step3Title: 'Stap 3: Verbind je apparaten',
      step3Text:
        'Open dezelfde instellingen op het tweede apparaat en scan of voer de koppelcode in.',
      step4Title: 'Stap 4: Synchroniseer je apparaten',
      step4Text:
        'Als automatisch synchroniseren is ingeschakeld, worden wijzigingen gedeeld zolang beide apparaten ontgrendeld en online zijn. Je koppelt maar één keer: na een herstart of herladen verbinden gekoppelde apparaten vanzelf opnieuw en halen ze gemiste wijzigingen in. Je kunt ook handmatig synchroniseren.',
      troubleshootingTitle: 'Problemen oplossen',
      troubleshooting1Title: 'Apparaten vinden elkaar niet',
      troubleshooting1Text:
        'Controleer of beide apparaten online zijn. Beveiligingsinstellingen van het netwerk of een firewall kunnen peer-to-peerverbindingen blokkeren.',
      troubleshooting2Title: 'Synchronisatie mislukt',
      troubleshooting2Text:
        'Controleer de internetverbinding, of automatisch synchroniseren is ingeschakeld en of op beide apparaten het gekoppelde profiel is ontgrendeld. Kies bij het apparaat Nu opnieuw verbinden of probeer handmatige synchronisatie. Staat er dat je beide apparaten moet bijwerken, installeer dan dezelfde versie; daarna verbinden ze vanzelf. Staat er Koppel opnieuw (bijvoorbeeld na verwijderen op het andere apparaat of een koppeling uit een oudere versie), verwijder het apparaat dan en koppel opnieuw.',
      troubleshooting3Title: 'Tegenstrijdige wijzigingen',
      troubleshooting3Text:
        'Bij gelijktijdige wijzigingen bewaart Fluxby automatisch de meest recente versie (Last-Write-Wins).',
      securityTitle: 'Privacy en beveiliging',
      securityText:
        'Je financiële gegevens blijven op je eigen apparaten. Synchronisatie verloopt via versleutelde peer-to-peerverbindingen; Fluxby bewaart ze niet in de cloud. Fluxby maakt alleen verbinding met de signaleringsserver terwijl je een apparaat koppelt of als het ontgrendelde profiel gekoppelde apparaten heeft. Zonder synchronisatie wordt je IP-adres dus niet met die server gedeeld. De koppelcode zelf wordt nooit verstuurd: elk apparaat bewijst dat het de code kent met een waarde die vastzit aan de versleutelingssleutels van die verbinding. Zo kan de signaleringsserver er niet tussen gaan zitten, en geldt een code voor één poging. Bij het koppelen krijgen beide apparaten een geheime sleutel, versleuteld opgeslagen met je wachtwoord. Daarmee bewijzen ze bij elke nieuwe verbinding dat ze bij elkaar horen, zodat een ander apparaat zich niet als je gekoppelde apparaat kan voordoen. Zolang synchronisatie actief is, meldt je apparaat zich bij de server met een vaste, willekeurige apparaat-ID zodat gekoppelde apparaten het terugvinden.',
    },
  },
});

Object.assign(nl, {
  docs: {
    ...nl.docs,
    errors: {
      ...nl.docs.errors,
      codeHeader: 'Code',
      descriptionHeader: 'Beschrijving',
    },
  },
  helpCenter: {
    ...(nl.helpCenter ?? {}),
    transactions: {
      manualEntryTitle: 'Een transactie handmatig toevoegen',
      manualEntryText:
        'Klik op Transactie toevoegen op de pagina Transacties. Kies inkomsten, uitgaven of overboeking en vul een positief bedrag en een datum in. Een rekening, categorie en tegenpartij zijn optioneel. Kies bij overboekingen of het geld binnenkomt of weggaat. Klik op Toevoegen om op te slaan.',
      ...nl.helpCenter?.transactions,
      bulkTitle: 'Meerdere transacties tegelijk wijzigen',
      bulkText:
        'Selecteer meerdere transacties om in één keer acties toe te passen, zoals categoriseren of verwijderen.',
    },
    categories: {
      ...nl.helpCenter?.categories,
      createStep1: 'Ga naar Categorieën in de zijbalk',
      createStep2: 'Klik op Nieuwe categorie',
      createStep3: 'Kies een naam, pictogram en kleur',
      createStep4: 'Klik op Opslaan om de categorie te maken',
      rulesTip: 'Tip',
      rulesTipText:
        'Hoe specifieker je regels zijn, hoe nauwkeuriger de categorisatie. Gebruik winkelnamen of woorden uit banktransacties.',
    },
  },
  legal: {
    ...nl.legal,
    downloads: nl.downloads,
  },
});

Object.assign(nl, {
  helpCenter: {
    ...nl.helpCenter,
    planning: {
      title: 'Financiële planning en transactiehulpmiddelen',
      intro:
        'Reserveer geld en controleer je financiën via Planning. Gebruik de hulpmiddelen bij Transacties om gegevens te onderzoeken en afschriften te vergelijken. Alle gegevens horen bij het actieve profiel.',
      sections: [
        {
          title: 'Spaardoelen en bijdragen',
          text: 'Open Planning → Spaardoelen. Maak een doel met een streefbedrag, maandbijdrage en optionele einddatum en registreer bijdragen via de kaart. Onder Huishoudplanning kun je inkomsten of overboekingen koppelen en een doel archiveren of herstellen. Bijdragen volgen de voortgang; ze maken geen banktransacties en verplaatsen geen geld.',
        },
        {
          title: 'Vrij te besteden',
          text: 'Stel in Planning een minimumsaldo en extra reserveringen in. De prognose trekt komende terugkerende uitgaven, doelreserveringen en het minimumsaldo af van geregistreerde rekeningsaldi. Importeer recente transacties en controleer abonnementsdatums voordat je het resultaat gebruikt. Het is een planningsschatting, geen banksaldo.',
        },
        {
          title: 'Budget meenemen',
          text: 'Schakel het meenemen van ongebruikt budget in bij een maandbudget. Het oorspronkelijke maandbedrag blijft bewerkbaar; periodetotalen en meegenomen bedragen worden apart getoond.',
        },
        {
          title: 'Nettovermogen en maandcontrole',
          text: 'Voeg in Planning beleggingen, andere bezittingen of openstaande schulden toe. Het nettovermogen combineert die waardes met rekeningsaldi. Werk waarderingen regelmatig bij. De maandcontrole bewaart checklistvoortgang per maand en profiel.',
        },
        {
          title: 'Abonnementsherinneringen',
          text: 'Leg bij Abonnementen een verlengdatum en opzegdeadline vast. De app markeert naderende deadlines zolang deze open is; er komen geen meldingen als de app gesloten is. Controleer de voorwaarden van de aanbieder voordat je opzegt.',
        },
        {
          title: 'Compacte transacties',
          text: 'Kies onder de transactiefilters Compacte weergave om meer transacties tegelijk te zien. In dezelfde actierij kun je transacties controleren en de gefilterde selectie als CSV downloaden. Ruime weergave herstelt de gebruikelijke rijhoogte.',
        },
        {
          title: 'Back-upvoorbeeld, herstelkopie en status',
          text: 'Exporteer via Instellingen → Gegevens & back-ups een JSON-back-up met wachtwoordversleuteling. Bewaar het bestand buiten dit apparaat en onthoud het wachtwoord. Een gestarte download wordt apart gemeld van een gecontroleerd herstel. Voor herstellen valideert de app het tabeloverzicht, controlesommen en relaties en toont een voorbeeld. Voor vervanging wordt eerst een versleutelde herstelkopie op dit apparaat opgeslagen. Download deze kopie als je het herstel wilt terugdraaien; browseropslag vervangt geen externe back-up.',
        },
      ],
    },
  },
});
