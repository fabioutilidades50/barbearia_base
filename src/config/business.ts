import { type RouteId } from '../hooks/useRouter';
import {
  type DailyScheduleEntry,
  type OpenStatusLabels,
} from '../utils/openStatus';

/**
 * Ficheiro único de configuração do negócio (Single Source of Truth).
 * Para adaptar este site-base a outra barbearia em 10 minutos,
 * edite apenas os valores deste objeto mantendo a estrutura de tipos.
 */

export type ServiceCategoryId =
  | 'todos'
  | 'cortes'
  | 'barba'
  | 'rituais'
  | 'produtos'
  | 'vales';
export type GalleryCategoryId = 'todos' | 'classico' | 'fade' | 'barba' | 'ritual';
export type LegalRouteId = 'termos' | 'privacidade' | 'cookies' | 'litigios';

export interface NavItem {
  label: string;
  route: RouteId;
}

export interface RitualPhase {
  id: string;
  shortLabel: string;
  titlePrefix: string;
  titleAccent: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  meta: {
    durationLabel: string;
    duration: string;
    techniqueLabel: string;
    technique: string;
    toolsLabel: string;
    tools: string;
  };
}

export interface ServiceCatalogItem {
  number: string;
  name: string;
  description: string;
  detail: string;
  duration: string;
  price: string;
  badge?: string;
  category: Exclude<ServiceCategoryId, 'todos' | 'produtos' | 'vales'>;
  bookingUrl?: string;
}

export interface ServiceGroup {
  id: Exclude<ServiceCategoryId, 'todos' | 'produtos' | 'vales'>;
  eyebrow: string;
  title: string;
  items: ServiceCatalogItem[];
}

export interface ProductItem {
  number: string;
  name: string;
  volume: string;
  notes: string;
  description: string;
  price: string;
  badge?: string;
  imageUrl: string;
  imageAlt: string;
}

export interface GiftCardTier {
  number: string;
  name: string;
  includes: string;
  price: string;
  badge?: string;
}

export interface BarberMember {
  id: string;
  name: string;
  firstName: string;
  role: string;
  experience: string;
  specialty: string;
  imageUrl: string;
  imageAlt: string;
}

export interface GalleryWorkItem {
  number: string;
  title: string;
  category: Exclude<GalleryCategoryId, 'todos'>;
  categoryLabel: string;
  description: string;
  idealFor: string;
  maintenance: string;
  recommendedService: string;
  imageUrl: string;
  imageAlt: string;
}

export interface OpeningHour {
  days: string;
  time: string;
}

export interface ReviewItem {
  author: string;
  service: string;
  date: string;
  rating: number;
  quote: string;
}

export interface FaqItem {
  number: string;
  question: string;
  answer: string;
}

export interface LegalClause {
  number: string;
  heading: string;
  paragraphs: string[];
}

export interface LegalDocumentPage {
  route: LegalRouteId;
  tabLabel: string;
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  summary: string;
  clauses: LegalClause[];
}

export interface BusinessConfig {
  brand: {
    name: string;
    shortName: string;
    wordmark: string;
    watermarkLetter: string;
    city: string;
    tagline: string;
    established: string;
    copyrightNote: string;
  };
  seo: {
    siteUrl: string;
    ogImageUrl: string;
    priceRange: string;
    pages: Record<RouteId, { title: string; description: string }>;
  };
  navigation: {
    items: NavItem[];
    ctaLabel: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
    skipToContentLabel: string;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    whatsappBaseUrl: string;
    whatsappUrl: string;
    whatsappLabel: string;
    instagramHandle: string;
    instagramUrl: string;
  };
  booking: {
    url: string;
    providerLabel: string;
    ctaPrimary: string;
    ctaHero: string;
    ctaService: string;
  };
  location: {
    street: string;
    postalCode: string;
    postalCity: string;
    countryCode: string;
    timezone: string;
    geo: { lat: number; lng: number };
    landmark: string;
    coordinatesLabel: string;
    mapsEmbedUrl: string;
    mapsDirectUrl: string;
    spacePhotoUrl: string;
    spacePhotoAlt: string;
    hours: OpeningHour[];
    schedule: DailyScheduleEntry[];
    openStatusLabels: OpenStatusLabels;
  };
  hero: {
    ariaLabel: string;
    skipLabel: string;
    stepNavLabel: string;
    phases: RitualPhase[];
  };
  interlude: {
    imageUrl: string;
    imageAlt: string;
    caption: string;
  };
  home: {
    manifesto: {
      eyebrow: string;
      titleInk: string;
      titleAlabaster: string;
      lead: string;
      pillars: { number: string; title: string; body: string }[];
      ctaServicesLabel: string;
    };
    house: {
      eyebrow: string;
      titlePrefix: string;
      titleAccent: string;
      paragraphs: string[];
      imageUrl: string;
      imageAlt: string;
      imageCaption: string;
      teamLabel: string;
      teamBookPrefix: string;
      team: BarberMember[];
      ctaLocationLabel: string;
      ctaBookingLabel: string;
    };
    cutsPreview: {
      eyebrow: string;
      titlePrefix: string;
      titleAccent: string;
      lead: string;
      ctaGalleryLabel: string;
      ctaLocationLabel: string;
    };
    bridge: {
      eyebrow: string;
      title: string;
      description: string;
      ctaServices: string;
      ctaLocation: string;
    };
  };
  reviews: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    ratingValue: number;
    ratingCount: number;
    ratingSummaryLabel: string;
    googleReviewsUrl: string;
    ctaLabel: string;
    items: ReviewItem[];
  };
  servicesPage: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    lead: string;
    vatNote: string;
    filterLabel: string;
    categories: { id: ServiceCategoryId; label: string }[];
    spotlight: {
      badge: string;
      name: string;
      subtitle: string;
      duration: string;
      price: string;
      includesLabel: string;
      includes: string[];
      imageUrl: string;
      imageAlt: string;
      ctaLabel: string;
    };
    menuGroups: ServiceGroup[];
    productsSection: {
      eyebrow: string;
      titlePrefix: string;
      titleAccent: string;
      lead: string;
      ctaLabel: string;
      items: ProductItem[];
    };
    giftCards: {
      eyebrow: string;
      titleInk: string;
      titleAlabaster: string;
      lead: string;
      validityNote: string;
      ctaLabel: string;
      whatsappPrefix: string;
      tiers: GiftCardTier[];
    };
    policiesStrip: { number: string; title: string; detail: string }[];
  };
  galleryPage: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    lead: string;
    filterLabel: string;
    categories: { id: GalleryCategoryId; label: string }[];
    specLabels: {
      idealFor: string;
      maintenance: string;
      service: string;
      bookStyle: string;
    };
    works: GalleryWorkItem[];
    strengthsSection: {
      eyebrow: string;
      titlePrefix: string;
      titleAccent: string;
      pillars: { number: string; title: string; description: string }[];
    };
    styleGuide: {
      eyebrow: string;
      titleInk: string;
      titleAlabaster: string;
      ctaLabel: string;
      headers: {
        profile: string;
        frequency: string;
        recommendation: string;
        service: string;
      };
      rows: {
        profile: string;
        frequency: string;
        recommendation: string;
        service: string;
      }[];
    };
  };
  locationPage: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    lead: string;
    practicalInfo: { number: string; title: string; detail: string }[];
    mapConsent: {
      eyebrow: string;
      title: string;
      description: string;
      enableLabel: string;
      openExternalLabel: string;
    };
  };
  faq: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    lead: string;
    items: FaqItem[];
  };
  bookingModal: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    closeLabel: string;
    stepServiceLabel: string;
    stepBarberLabel: string;
    stepSlotLabel: string;
    anyBarberLabel: string;
    slots: string[];
    summaryLabel: string;
    whatsappCtaLabel: string;
    directCtaLabel: string;
    whatsappGreeting: string;
    mobileBarBookLabel: string;
  };
  visit: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    hoursHeading: string;
    mapTabLabel: string;
    spaceTabLabel: string;
    openMapsLabel: string;
    mapTitle: string;
  };
  legal: {
    entity: {
      legalName: string;
      nif: string;
      cae: string;
      registeredAddress: string;
      contactEmail: string;
      lastUpdated: string;
      vatNote: string;
      labels: {
        legalName: string;
        nif: string;
        cae: string;
        address: string;
        email: string;
        updated: string;
      };
    };
    links: {
      complaintsBookLabel: string;
      complaintsBookUrl: string;
      cnpdLabel: string;
      cnpdUrl: string;
      ralEntityName: string;
      ralEntityUrl: string;
      cniaccLabel: string;
      cniaccUrl: string;
      consumerPortalLabel: string;
      consumerPortalUrl: string;
    };
    cookieBanner: {
      eyebrow: string;
      title: string;
      description: string;
      acceptAllLabel: string;
      essentialOnlyLabel: string;
      settingsLabel: string;
      saveLabel: string;
      closeLabel: string;
      policyLinkLabel: string;
      manageFooterLabel: string;
      categories: {
        essentialTitle: string;
        essentialStatus: string;
        essentialDesc: string;
        externalTitle: string;
        externalDesc: string;
        externalActiveLabel: string;
        externalInactiveLabel: string;
      };
    };
    pages: Record<LegalRouteId, LegalDocumentPage>;
    cookiesManageCta: string;
    ralSectionLabel: string;
  };
  footer: {
    inviteEyebrow: string;
    inviteText: string;
    navEyebrow: string;
    addressEyebrow: string;
    legalBarEyebrow: string;
    legalSuffix: string;
  };
}

export const business: BusinessConfig = {
  brand: {
    name: 'Barbearia do Castelo',
    shortName: 'Castelo',
    wordmark: 'CASTELO',
    watermarkLetter: 'C',
    city: 'Torres Vedras',
    tagline: 'Corte clássico, fade de precisão e navalha tradicional.',
    established: 'Est. 2018',
    copyrightNote: 'Todos os direitos reservados.',
  },
  seo: {
    siteUrl: 'https://barbeariadocastelo.pt',
    ogImageUrl:
      'https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=1800&q=84',
    priceRange: '€€',
    pages: {
      ritual: {
        title: 'Barbearia do Castelo — Torres Vedras | O Ritual',
        description:
          'Barbearia editorial no centro de Torres Vedras. Conheça o ritual em quatro etapas, a equipa, avaliações Google e a casa junto ao Castelo.',
      },
      servicos: {
        title: 'Serviços, Produtos & Vales-Oferta — Barbearia do Castelo',
        description:
          'Carta completa de cortes, barba à navalha, ritual completo recomendado, produtos de bancada e vales-oferta em Torres Vedras.',
      },
      galeria: {
        title: 'Galeria & Especialidades — Barbearia do Castelo | Torres Vedras',
        description:
          'Cortes reais executados na bancada: clássico à tesoura, skin fade, barba com toalha quente e guia de estilo masculino.',
      },
      localizacao: {
        title: 'Localização, Horários & FAQ — Barbearia do Castelo | Torres Vedras',
        description:
          'Rua Serpa Pinto, 42 em Torres Vedras. Estado em tempo real, horários, mapa, estacionamento e perguntas frequentes.',
      },
      termos: {
        title: 'Termos e Condições — Barbearia do Castelo',
        description:
          'Termos e condições de utilização do website e marcações da Barbearia do Castelo em Torres Vedras.',
      },
      privacidade: {
        title: 'Política de Privacidade & RGPD — Barbearia do Castelo',
        description:
          'Informação sobre tratamento de dados pessoais ao abrigo do RGPD e legislação portuguesa.',
      },
      cookies: {
        title: 'Política de Cookies — Barbearia do Castelo',
        description:
          'Categorias de cookies utilizados e gestão de preferências de consentimento.',
      },
      litigios: {
        title: 'Resolução Alternativa de Litígios (RAL) — Barbearia do Castelo',
        description:
          'Informação obrigatória ao consumidor nos termos da Lei n.º 144/2015 e acesso ao Livro de Reclamações Eletrónico.',
      },
    },
  },
  navigation: {
    items: [
      { label: 'O Ritual', route: 'ritual' },
      { label: 'Serviços', route: 'servicos' },
      { label: 'Galeria', route: 'galeria' },
      { label: 'Localização', route: 'localizacao' },
    ],
    ctaLabel: 'Marcar',
    menuOpenLabel: 'Abrir menu',
    menuCloseLabel: 'Fechar menu',
    skipToContentLabel: 'Saltar para o conteúdo principal',
  },
  contact: {
    phoneDisplay: '+351 261 000 000',
    phoneHref: 'tel:+351261000000',
    email: 'reservas@barbeariadocastelo.pt',
    whatsappBaseUrl: 'https://wa.me/351910000000',
    whatsappUrl:
      'https://wa.me/351910000000?text=Ol%C3%A1%2C%20gostaria%20de%20marcar%20hor%C3%A1rio%20na%20Barbearia%20do%20Castelo.',
    whatsappLabel: 'WhatsApp',
    instagramHandle: '@barbeariadocastelo.tv',
    instagramUrl: 'https://instagram.com/barbeariadocastelo.tv',
  },
  booking: {
    url: 'https://www.fresha.com/',
    providerLabel: 'Fresha',
    ctaPrimary: 'Marcar online',
    ctaHero: 'Marcar horário',
    ctaService: 'Marcar',
  },
  location: {
    street: 'Rua Serpa Pinto, 42',
    postalCode: '2560-361',
    postalCity: '2560-361 Torres Vedras',
    countryCode: 'PT',
    timezone: 'Europe/Lisbon',
    geo: { lat: 39.0914, lng: -9.2589 },
    landmark: 'A dois minutos da Praça da República, na encosta do Castelo.',
    coordinatesLabel: '39°05\'29"N · 9°15\'32"W — Torres Vedras',
    mapsEmbedUrl: 'https://www.google.com/maps?q=39.0914,-9.2589&z=16&output=embed',
    mapsDirectUrl: 'https://www.google.com/maps?q=39.0914,-9.2589',
    spacePhotoUrl:
      'https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=1400',
    spacePhotoAlt:
      'Barbeiros em atividade na bancada da Barbearia do Castelo em Torres Vedras',
    hours: [
      { days: 'Terça a Sexta', time: '09:30 – 19:30' },
      { days: 'Sábado', time: '09:00 – 18:00' },
      { days: 'Domingo e Segunda', time: 'Encerrado' },
    ],
    schedule: [
      { dayOfWeek: 0, schemaDay: 'Sunday', ptLabel: 'Domingo', open: null, close: null },
      { dayOfWeek: 1, schemaDay: 'Monday', ptLabel: 'Segunda', open: null, close: null },
      { dayOfWeek: 2, schemaDay: 'Tuesday', ptLabel: 'Terça', open: '09:30', close: '19:30' },
      { dayOfWeek: 3, schemaDay: 'Wednesday', ptLabel: 'Quarta', open: '09:30', close: '19:30' },
      { dayOfWeek: 4, schemaDay: 'Thursday', ptLabel: 'Quinta', open: '09:30', close: '19:30' },
      { dayOfWeek: 5, schemaDay: 'Friday', ptLabel: 'Sexta', open: '09:30', close: '19:30' },
      { dayOfWeek: 6, schemaDay: 'Saturday', ptLabel: 'Sábado', open: '09:00', close: '18:00' },
    ],
    openStatusLabels: {
      openNow: 'Aberto agora',
      closedNow: 'Encerrado',
      closesAtPrefix: 'Fecha às',
      opensTodayPrefix: 'Abre hoje às',
      opensTomorrowPrefix: 'Abre amanhã às',
      opensOnPrefix: 'Abre',
      atConnector: 'às',
    },
  },
  hero: {
    ariaLabel: 'O Ritual da Barbearia do Castelo em quatro etapas',
    skipLabel: 'Saltar',
    stepNavLabel: 'Etapas do ritual',
    phases: [
      {
        id: '01',
        shortLabel: 'Diagnóstico',
        titlePrefix: 'Leitura do',
        titleAccent: 'crescimento',
        description:
          'Cada atendimento começa com cinco minutos de escuta: densidade, redemoinhos e estrutura óssea definem o desenho antes da primeira passagem.',
        imageUrl:
          'https://images.pexels.com/photos/1570807/pexels-photo-1570807.jpeg?auto=compress&cs=tinysrgb&w=1200',
        imageAlt:
          'Barbeiro a avaliar a direção natural do cabelo com pente antes do corte',
        meta: {
          durationLabel: 'Duração',
          duration: '05 min',
          techniqueLabel: 'Técnica',
          technique: 'Análise de redemoinhos e proporção facial',
          toolsLabel: 'Bancada',
          tools: 'Pente de carbono · Diagnóstico a seco',
        },
      },
      {
        id: '02',
        shortLabel: 'Corte',
        titlePrefix: 'Estrutura em',
        titleAccent: 'tesoura',
        description:
          'Construção limpa a tesoura e pente ou degradê progressivo sem marcas. Um corte pensado para assentar naturalmente semanas após sair da cadeira.',
        imageUrl:
          'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1200&q=82',
        imageAlt:
          'Corte masculino de precisão executado à tesoura e pente em ambiente escuro',
        meta: {
          durationLabel: 'Duração',
          duration: '25 min',
          techniqueLabel: 'Técnica',
          technique: 'Tesoura japonesa e transição limpa',
          toolsLabel: 'Bancada',
          tools: 'Tesoura 6.0" · Máquina de contorno 0.0',
        },
      },
      {
        id: '03',
        shortLabel: 'Navalha',
        titlePrefix: 'Vapor quente e',
        titleAccent: 'fio único',
        description:
          'Toalha húmida aromatizada para abrir o poro, espuma batida em taça e passagem de navalha no sentido certo da barba para uma pele sem irritação.',
        imageUrl:
          'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=82',
        imageAlt:
          'Cliente reclinado durante ritual tradicional de barba à navalha',
        meta: {
          durationLabel: 'Duração',
          duration: '15 min',
          techniqueLabel: 'Técnica',
          technique: 'Toalha a vapor e desenho de precisão',
          toolsLabel: 'Bancada',
          tools: 'Navalha clássica · Sabão de sândalo',
        },
      },
      {
        id: '04',
        shortLabel: 'Acabamento',
        titlePrefix: 'Detalhe sem',
        titleAccent: 'artifício',
        description:
          'Lavagem tónica, compressa fria para fechar o poro e finalização leve em argila mate ou óleo seco de cedro. Pronto para o dia em Torres Vedras.',
        imageUrl:
          'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1200&q=82',
        imageAlt:
          'Ferramentas de barbeiro, tesouras, máquinas e óleos de acabamento sobre pedra escura',
        meta: {
          durationLabel: 'Duração',
          duration: '05 min',
          techniqueLabel: 'Técnica',
          technique: 'Lavagem tónica, secagem e fixação mate',
          toolsLabel: 'Bancada',
          tools: 'Argila seca · Óleo de cedro',
        },
      },
    ],
  },
  interlude: {
    imageUrl:
      'https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=1800&q=84',
    imageAlt:
      'Cadeira clássica de barbearia em pele castanha sob iluminação quente',
    caption: 'Rua Serpa Pinto, 42 · Torres Vedras · 39°05\'29"N',
  },
  home: {
    manifesto: {
      eyebrow: '01 · Manifesto da Casa',
      titleInk: 'Precisão clássica.',
      titleAlabaster: 'Sem pressas.',
      lead: 'Não trabalhamos por volume de cadeira nem por cortes em série. Cada marcação reserva tempo fechado na bancada, toalha quente e acabamento à navalha incluído.',
      pillars: [
        {
          number: '01',
          title: 'Tempo fechado por cadeira',
          body: '40 a 70 minutos dedicados sem interrupções nem filas de espera.',
        },
        {
          number: '02',
          title: 'Navalha e vapor incluídos',
          body: 'Contornos limpos à lâmina e dupla toalha quente no ritual de barba.',
        },
        {
          number: '03',
          title: 'Bancada em Torres Vedras',
          body: 'Atendimento apenas por marcação no centro histórico, junto ao Castelo.',
        },
      ],
      ctaServicesLabel: 'Explorar serviços e produtos',
    },
    house: {
      eyebrow: '02 · A Casa & Equipa',
      titlePrefix: 'Ofício de bancada, ritmo de',
      titleAccent: 'Torres Vedras.',
      paragraphs: [
        'A Barbearia do Castelo abriu portas em 2018 na Rua Serpa Pinto com uma regra simples: devolver ao corte masculino a calma de um atelier. Madeira escura, pedra natural e silêncio quando o trabalho o pede.',
        'Três barbeiros com formação clássica e domínio de geometria contemporânea trabalham lado a lado, sempre com marcação prévia para que nunca espere de pé.',
      ],
      imageUrl:
        'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1400&q=82',
      imageAlt:
        'Interior da Barbearia do Castelo com cadeiras clássicas, espelhos emoldurados e parede de tijolo',
      imageCaption: 'Rua Serpa Pinto, 42 — Centro Histórico de Torres Vedras',
      teamLabel: 'Equipa · Escolha o seu barbeiro',
      teamBookPrefix: 'Marcar com',
      team: [
        {
          id: 'henrique',
          name: 'Henrique Duarte',
          firstName: 'Henrique',
          role: 'Barbeiro Fundador',
          experience: '12 anos de ofício',
          specialty: 'Corte clássico à tesoura & visagismo masculino',
          imageUrl:
            'https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=1400',
          imageAlt:
            'Henrique Duarte a trabalhar na bancada principal da Barbearia do Castelo',
        },
        {
          id: 'tiago',
          name: 'Tiago Mendes',
          firstName: 'Tiago',
          role: 'Fade & Navalha',
          experience: '7 anos de ofício',
          specialty: 'Skin fade gradual, desenho frontal & barba curta',
          imageUrl:
            'https://images.pexels.com/photos/1570807/pexels-photo-1570807.jpeg?auto=compress&cs=tinysrgb&w=1200',
          imageAlt:
            'Tiago Mendes durante corte técnico de precisão com pente e máquina',
        },
        {
          id: 'diogo',
          name: 'Diogo Lopes',
          firstName: 'Diogo',
          role: 'Corte & Barba Tradicional',
          experience: '6 anos de ofício',
          specialty: 'Barba comprida, toalha quente & textura média',
          imageUrl:
            'https://images.pexels.com/photos/3998429/pexels-photo-3998429.jpeg?auto=compress&cs=tinysrgb&w=1000',
          imageAlt:
            'Diogo Lopes a ajustar o contorno lateral à tesoura',
        },
      ],
      ctaLocationLabel: 'Ver morada e horários',
      ctaBookingLabel: 'Marcar horário',
    },
    cutsPreview: {
      eyebrow: '03 · Cortes & Assinatura',
      titlePrefix: 'Quatro gestos,',
      titleAccent: 'uma assinatura.',
      lead: 'Uma amostra do que sai diariamente das nossas cadeiras. Veja os detalhes técnicos, recomendações de manutenção e seis trabalhos na galeria.',
      ctaGalleryLabel: 'Abrir galeria completa',
      ctaLocationLabel: 'Visitar o espaço',
    },
    bridge: {
      eyebrow: '05 · Próximo Passo',
      title: 'Escolha o serviço ou passe pela bancada.',
      description:
        'Consulte a carta completa com preços, produtos e vales-oferta ou veja como chegar à Rua Serpa Pinto em Torres Vedras.',
      ctaServices: 'Ver carta de serviços',
      ctaLocation: 'Localização & horários',
    },
  },
  reviews: {
    eyebrow: '04 · Avaliações Google',
    titlePrefix: 'Quem passa pela bancada,',
    titleAccent: 'volta.',
    ratingValue: 4.9,
    ratingCount: 184,
    ratingSummaryLabel: '184 avaliações verificadas no Google · Torres Vedras',
    googleReviewsUrl: 'https://www.google.com/maps?q=39.0914,-9.2589',
    ctaLabel: 'Ver avaliações no Google',
    items: [
      {
        author: 'Gonçalo Ferreira',
        service: 'Ritual Completo',
        date: 'Há 2 semanas',
        rating: 5,
        quote:
          'Pontualidade britânica e atenção real ao redemoinho antes de tocar na tesoura. Saí sem um fio fora do sítio e o corte manteve forma quase um mês.',
      },
      {
        author: 'Rui Nogueira',
        service: 'Skin Fade & Contorno',
        date: 'Há 1 mês',
        rating: 5,
        quote:
          'O degradê do Tiago é cirúrgico. Ambiente calmo, sem música estridente nem pressas de despacho. Melhor barbearia do centro de Torres Vedras.',
      },
      {
        author: 'Miguel Antunes',
        service: 'Barba & Toalha Quente',
        date: 'Há 1 mês',
        rating: 5,
        quote:
          'Tenho pele sensível e costumava ficar irritado noutras casas. Aqui a preparação com toalha quente e navalha limpa mudou tudo.',
      },
    ],
  },
  servicesPage: {
    eyebrow: 'Serviços, Produtos & Vales · Carta da Bancada',
    titlePrefix: 'Carta de',
    titleAccent: 'serviços e produtos.',
    lead: 'Cada marcação inclui diagnóstico prévio, lavagem tónica e finalização com produtos selecionados. Sem extras ocultos na fatura.',
    vatNote: 'Todos os preços apresentados incluem IVA à taxa legal em vigor (Portugal).',
    filterLabel: 'Filtrar carta de serviços e produtos',
    categories: [
      { id: 'todos', label: 'Todos' },
      { id: 'cortes', label: 'Cortes' },
      { id: 'barba', label: 'Barba' },
      { id: 'rituais', label: 'Rituais' },
      { id: 'produtos', label: 'Produtos' },
      { id: 'vales', label: 'Vales-Oferta' },
    ],
    spotlight: {
      badge: 'Mais recomendado · Escolha da casa',
      name: 'Ritual Completo do Castelo',
      subtitle:
        'A experiência integral de bancada: unimos o corte de precisão ao ritual tradicional de barba com dupla toalha quente e acabamento à navalha.',
      duration: '70 min',
      price: '30 €',
      includesLabel: 'O que está incluído',
      includes: [
        '01 · Diagnóstico a seco de cabelo, redemoinhos e barba',
        '02 · Corte Clássico à tesoura ou Skin Fade gradual',
        '03 · Dupla toalha quente aromatizada e barbear à navalha',
        '04 · Lavagem tónica, compressa fria, argila mate e óleo de cedro',
      ],
      imageUrl:
        'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=82',
      imageAlt:
        'Cliente reclinado em cadeira de barbearia durante o Ritual Completo do Castelo',
      ctaLabel: 'Marcar ritual completo',
    },
    menuGroups: [
      {
        id: 'cortes',
        eyebrow: '01 · Cabelo',
        title: 'Cortes & Degradês',
        items: [
          {
            number: '01',
            name: 'Corte Clássico',
            description:
              'Construção integral à tesoura ou combinação clássica com máquina para caimento natural duradouro.',
            detail: 'Inclui lavagem tónica e acabamento a seco',
            duration: '40 min',
            price: '18 €',
            badge: 'Clássico',
            category: 'cortes',
          },
          {
            number: '02',
            name: 'Skin Fade & Contorno',
            description:
              'Degradê gradual a zero com navalha ou shaver, topo texturizado e definição limpa de patilhas e nuca.',
            detail: 'Inclui acabamento à lâmina e argila mate',
            duration: '45 min',
            price: '20 €',
            badge: 'Mais pedido',
            category: 'cortes',
          },
          {
            number: '03',
            name: 'Corte Tesoura Longo',
            description:
              'Trabalho dedicado exclusivamente a tesoura para comprimentos médios ou longos com movimento controlado.',
            detail: 'Inclui secagem direcionada e tónico leve',
            duration: '50 min',
            price: '22 €',
            category: 'cortes',
          },
          {
            number: '04',
            name: 'Corte Júnior',
            description:
              'Corte cuidado para crianças e jovens até aos 12 anos, com o mesmo rigor de acabamento natural.',
            detail: 'Até aos 12 anos · Terça a Sexta',
            duration: '30 min',
            price: '12 €',
            category: 'cortes',
          },
        ],
      },
      {
        id: 'barba',
        eyebrow: '02 · Rosto',
        title: 'Barba & Navalha',
        items: [
          {
            number: '05',
            name: 'Barba & Toalha Quente',
            description:
              'Alinhamento geométrico do volume, dupla toalha quente com eucalipto, espuma batida e navalha.',
            detail: 'Inclui compressa fria e bálsamo pós-barba',
            duration: '30 min',
            price: '15 €',
            badge: 'Recomendado',
            category: 'barba',
          },
          {
            number: '06',
            name: 'Barbear Tradicional Integral',
            description:
              'Remoção total a duas passagens de navalha clássica com sabão artesanal de sândalo e vapor.',
            detail: 'Duas toalhas quentes + pedra-húme + óleo',
            duration: '35 min',
            price: '18 €',
            category: 'barba',
          },
        ],
      },
      {
        id: 'rituais',
        eyebrow: '03 · Manutenção & Rituais',
        title: 'Combos & Acertos',
        items: [
          {
            number: '07',
            name: 'Ritual Completo do Castelo',
            description:
              'Corte Clássico ou Skin Fade combinado com Barba & Toalha Quente numa sessão única sem pressas.',
            detail: 'Poupança de 3 € face aos serviços separados',
            duration: '70 min',
            price: '30 €',
            badge: 'Mais recomendado',
            category: 'rituais',
          },
          {
            number: '08',
            name: 'Acerto de Contorno',
            description:
              'Manutenção rápida de nuca, orelhas e linhas de barba entre visitas principais.',
            detail: 'Serviço expresso de 20 minutos',
            duration: '20 min',
            price: '10 €',
            category: 'rituais',
          },
        ],
      },
    ],
    productsSection: {
      eyebrow: '04 · Bancada & Loja da Casa',
      titlePrefix: 'O que usamos na cadeira,',
      titleAccent: 'para levar.',
      lead: 'Fórmulas curtas, sem brilho artificial e testadas diariamente na nossa bancada em Torres Vedras. Reserve por WhatsApp e levante na sua visita.',
      ctaLabel: 'Reservar na bancada',
      items: [
        {
          number: '01',
          name: 'Argila Mate de Fixação Seca',
          volume: '100 ml',
          notes: 'Fixação média-alta · Sem brilho · Aroma cedro',
          description:
            'Textura seca fácil de trabalhar nas mãos. Mantém o volume natural o dia inteiro sem empastar o fio.',
          price: '19 €',
          badge: 'Mais recomendado',
          imageUrl:
            'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1200&q=82',
          imageAlt:
            'Frasco de argila mate e ferramentas de corte dispostos sobre pedra escura',
        },
        {
          number: '02',
          name: 'Óleo de Barba Cedro & Sândalo',
          volume: '50 ml',
          notes: 'Pressão a frio · Absorção rápida · Conta-gotas',
          description:
            'Óleo leve de jojoba e argão para amaciar o pelo grosso e hidratar a pele por baixo da barba.',
          price: '22 €',
          badge: 'Mais vendido',
          imageUrl:
            'https://images.pexels.com/photos/1319461/pexels-photo-1319461.jpeg?auto=compress&cs=tinysrgb&w=1000',
          imageAlt:
            'Cuidado detalhado de barba com navalha clássica e hidratação',
        },
        {
          number: '03',
          name: 'Bálsamo Calmante Pós-Barba',
          volume: '100 ml',
          notes: 'Sem álcool · Aloé vera & bisabolol',
          description:
            'Acalma a vermelhidão logo após a passagem da lâmina, fechando o poro com frescura discreta.',
          price: '18 €',
          imageUrl:
            'https://images.unsplash.com/photo-1532710093739-9470acff878f?auto=format&fit=crop&w=1000&q=82',
          imageAlt:
            'Preparação tradicional de barba com pincel antes da aplicação de bálsamo',
        },
        {
          number: '04',
          name: 'Pente de Carbono de Bancada',
          volume: 'Edição Casa',
          notes: 'Antiestático · Dentes duplos · 18 cm',
          description:
            'O mesmo pente usado pelos nossos barbeiros para alinhar o corte clássico e distribuir óleo na barba.',
          price: '14 €',
          imageUrl:
            'https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=1800&q=84',
          imageAlt:
            'Cadeira clássica de barbearia onde os pentes e acessórios de bancada são usados',
        },
      ],
    },
    giftCards: {
      eyebrow: '05 · Vales-Oferta da Casa',
      titleInk: 'Ofereça uma hora',
      titleAlabaster: 'sem pressas.',
      lead: 'Cartão físico impresso em papel de algodão ou vale digital enviado no próprio dia. Ideal para aniversários, Dia do Pai ou ocasiões especiais.',
      validityNote: 'Validade de 6 meses após emissão · Levantamento na bancada ou envio digital.',
      ctaLabel: 'Pedir vale-oferta',
      whatsappPrefix: 'Olá, gostaria de encomendar um Vale-Oferta',
      tiers: [
        {
          number: '01',
          name: 'Vale Corte Clássico',
          includes: 'Corte Clássico à tesoura ou máquina, lavagem tónica e acabamento a seco.',
          price: '18 €',
        },
        {
          number: '02',
          name: 'Vale Ritual Completo',
          includes: 'Corte Clássico ou Skin Fade + Barba & dupla toalha quente à navalha.',
          price: '30 €',
          badge: 'Mais oferecido',
        },
        {
          number: '03',
          name: 'Vale Bancada & Produto',
          includes: 'Ritual Completo do Castelo + 1 produto de bancada à escolha (argila ou óleo).',
          price: '48 €',
        },
      ],
    },
    policiesStrip: [
      {
        number: '01',
        title: 'Cancelamento até 4h antes',
        detail: 'Alterações ou desmarcações gratuitas diretamente na plataforma ou por telefone.',
      },
      {
        number: '02',
        title: 'Pagamentos na bancada',
        detail: 'Aceitamos Multibanco, MB Way e numerário. Preços finais com IVA incluído.',
      },
      {
        number: '03',
        title: 'Pontualidade de atelier',
        detail: 'Recomendamos chegar 5 minutos antes para um café expresso sem pressa.',
      },
    ],
  },
  galleryPage: {
    eyebrow: 'Galeria & Ofício · Cortes Reais',
    titlePrefix: 'Cortes reais,',
    titleAccent: 'acabamento à lupa.',
    lead: 'Não fotografamos efeitos de estúdio irreais: cada trabalho abaixo representa proporções reais executadas diariamente na bancada de Torres Vedras.',
    filterLabel: 'Filtrar trabalhos por especialidade',
    categories: [
      { id: 'todos', label: 'Todos' },
      { id: 'classico', label: 'Corte Clássico' },
      { id: 'fade', label: 'Skin Fade' },
      { id: 'barba', label: 'Barba & Navalha' },
      { id: 'ritual', label: 'Ritual' },
    ],
    specLabels: {
      idealFor: 'Ideal para',
      maintenance: 'Manutenção',
      service: 'Serviço',
      bookStyle: 'Pedir este estilo',
    },
    works: [
      {
        number: '01',
        title: 'Corte Clássico Executivo',
        category: 'classico',
        categoryLabel: 'Corte Clássico',
        description:
          'Laterais afiladas a tesoura e pente com topo estruturado para risca lateral natural sem rigidez.',
        idealFor: 'Cabelo liso ou ondulado de densidade média',
        maintenance: '3 a 4 semanas',
        recommendedService: 'Corte Clássico',
        imageUrl:
          'https://images.pexels.com/photos/3998429/pexels-photo-3998429.jpeg?auto=compress&cs=tinysrgb&w=1000',
        imageAlt:
          'Barbeiro a aparar lateral do cabelo com tesoura de precisão',
      },
      {
        number: '02',
        title: 'Skin Fade Baixo & Contorno',
        category: 'fade',
        categoryLabel: 'Skin Fade',
        description:
          'Degradê limpo a partir da têmpora com transição suave e linha frontal respeitada à navalha.',
        idealFor: 'Quem procura definição nítida nas têmporas e nuca',
        maintenance: '2 a 3 semanas',
        recommendedService: 'Skin Fade & Contorno',
        imageUrl:
          'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1000&q=82',
        imageAlt:
          'Acabamento de contorno com navalha sobre fade lateral limpo',
      },
      {
        number: '03',
        title: 'Barba Estruturada & Navalha',
        category: 'barba',
        categoryLabel: 'Barba & Navalha',
        description:
          'Equilíbrio de volume no maxilar com linha de pescoço limpa e desenho de maçã do rosto à lâmina.',
        idealFor: 'Barbas médias ou cheias que perdem forma lateral',
        maintenance: '10 a 15 dias',
        recommendedService: 'Barba & Toalha Quente',
        imageUrl:
          'https://images.pexels.com/photos/1319461/pexels-photo-1319461.jpeg?auto=compress&cs=tinysrgb&w=1000',
        imageAlt:
          'Barbear tradicional à navalha com espuma sobre a face',
      },
      {
        number: '04',
        title: 'Ritual de Bancada Tradicional',
        category: 'ritual',
        categoryLabel: 'Ritual',
        description:
          'Espuma batida em pincel de texugo, dupla toalha quente e relaxamento completo com óleo de cedro.',
        idealFor: 'Peles sensíveis ou preparação para ocasião especial',
        maintenance: 'A pedido',
        recommendedService: 'Ritual Completo do Castelo',
        imageUrl:
          'https://images.unsplash.com/photo-1532710093739-9470acff878f?auto=format&fit=crop&w=1000&q=82',
        imageAlt:
          'Aplicação de espuma com pincel clássico de barbear a preto e branco',
      },
      {
        number: '05',
        title: 'Textura Curta à Tesoura',
        category: 'classico',
        categoryLabel: 'Corte Clássico',
        description:
          'Topo desconectado com leveza nas pontas para estilizar em 30 segundos apenas com argila mate.',
        idealFor: 'Cabelo espesso ou com redemoinhos marcados',
        maintenance: '3 semanas',
        recommendedService: 'Corte Clássico',
        imageUrl:
          'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1200&q=82',
        imageAlt:
          'Corte curto texturizado executado à tesoura em ambiente escuro',
      },
      {
        number: '06',
        title: 'Leitura & Alinhamento de Topo',
        category: 'ritual',
        categoryLabel: 'Ritual',
        description:
          'Correção de cortes anteriores desnivelados, devolvendo simetria entre laterais e coroa.',
        idealFor: 'Transição de corte curto para comprimento médio',
        maintenance: '4 semanas',
        recommendedService: 'Corte Tesoura Longo',
        imageUrl:
          'https://images.pexels.com/photos/1570807/pexels-photo-1570807.jpeg?auto=compress&cs=tinysrgb&w=1200',
        imageAlt:
          'Avaliação de alinhamento e crescimento natural do cabelo na bancada',
      },
    ],
    strengthsSection: {
      eyebrow: 'O que fazemos melhor',
      titlePrefix: 'Três critérios que não',
      titleAccent: 'negociamos.',
      pillars: [
        {
          number: '01',
          title: 'Visagismo & Crescimento Natural',
          description:
            'Respeitamos os seus redemoinhos e linha frontal para que o cabelo mantenha a forma três semanas depois, mesmo sem secador.',
        },
        {
          number: '02',
          title: 'Degradês Sem Degraus',
          description:
            'Trabalhamos cada transição à vista desarmada e sob luz direta da bancada, garantindo graduação contínua sem marcas.',
        },
        {
          number: '03',
          title: 'Barba Sem Irritação',
          description:
            'Preparação demorada com toalha a vapor, sabão hidratante e passagem única no sentido do pelo para proteger a pele.',
        },
      ],
    },
    styleGuide: {
      eyebrow: 'Guia Prático de Bancada',
      titleInk: 'Qual o estilo',
      titleAlabaster: 'certo para si?',
      ctaLabel: 'Marcar diagnóstico na bancada',
      headers: {
        profile: 'O que procura',
        frequency: 'Frequência',
        recommendation: 'Recomendação da casa',
        service: 'Serviço',
      },
      rows: [
        {
          profile: 'Visual discreto de escritório, zero esforço matinal',
          frequency: '3–4 semanas',
          recommendation: 'Laterais à tesoura + argila mate leve',
          service: 'Corte Clássico (18 €)',
        },
        {
          profile: 'Contorno limpo e contrastado junto às orelhas',
          frequency: '2–3 semanas',
          recommendation: 'Fade baixo ou médio com acabamento a navalha',
          service: 'Skin Fade (20 €)',
        },
        {
          profile: 'Barba comprida a perder volume nas bochechas',
          frequency: '2 semanas',
          recommendation: 'Esculpida em ângulo + óleo de cedro diário',
          service: 'Barba & Toalha Quente (15 €)',
        },
        {
          profile: 'Reunião, casamento ou pausa completa da semana',
          frequency: 'Mensal',
          recommendation: 'Sessão dupla cabelo + barba com vapor',
          service: 'Ritual Completo (30 €)',
        },
      ],
    },
  },
  locationPage: {
    eyebrow: 'Localização & Horários · Torres Vedras',
    titlePrefix: 'A nossa bancada junto ao',
    titleAccent: 'Castelo.',
    lead: 'Fácil acesso a pé no centro histórico de Torres Vedras. Reserve online em segundos ou envie mensagem direta para o WhatsApp da bancada.',
    practicalInfo: [
      {
        number: '01',
        title: 'Estacionamento próximo',
        detail:
          'Parque do Mercado Municipal a 3 minutos a pé e lugares tarifados na Avenida Tenente Valadim.',
      },
      {
        number: '02',
        title: 'Chegada & Pagamento',
        detail:
          'Atendimento por marcação. Aceitamos Multibanco, MB Way e numerário com emissão imediata de fatura.',
      },
      {
        number: '03',
        title: 'Falar com a bancada',
        detail:
          'Dúvidas sobre horários ou produtos? Ligue para o +351 261 000 000 ou escreva por WhatsApp.',
      },
    ],
    mapConsent: {
      eyebrow: 'Conteúdo Externo · Google Maps',
      title: 'Ativar mapa interativo',
      description:
        'Por respeito ao RGPD e às suas preferências de cookies, o mapa do Google só é carregado após a sua autorização.',
      enableLabel: 'Ativar mapa Google',
      openExternalLabel: 'Abrir diretamente no Google Maps',
    },
  },
  faq: {
    eyebrow: 'Perguntas Frequentes',
    titlePrefix: 'Dúvidas antes da',
    titleAccent: 'primeira visita.',
    lead: 'Respostas diretas sobre marcações, atrasos, crianças, estacionamento e vales-oferta em Torres Vedras.',
    items: [
      {
        number: '01',
        question: 'Atendem sem marcação prévia?',
        answer:
          'Trabalhamos prioritariamente por marcação para garantir tempo fechado e zero espera. Caso tenha urgência no próprio dia, ligue ou envie mensagem por WhatsApp para verificarmos eventuais vagas de última hora.',
      },
      {
        number: '02',
        question: 'Com quanta antecedência posso alterar ou cancelar?',
        answer:
          'Pode alterar ou cancelar gratuitamente até 4 horas antes do horário marcado. Em caso de atraso superior a 10 minutos, avisamos que poderemos ajustar o serviço para não prejudicar o cliente seguinte.',
      },
      {
        number: '03',
        question: 'Onde é melhor estacionar junto à barbearia?',
        answer:
          'O Parque do Mercado Municipal fica a cerca de 3 minutos a pé da Rua Serpa Pinto. Existem também lugares tarifados na Avenida Tenente Valadim e junto à Praça da República.',
      },
      {
        number: '04',
        question: 'Qual a idade mínima para o Corte Júnior?',
        answer:
          'O Corte Júnior aplica-se até aos 12 anos, de Terça a Sexta. Recomendamos que a criança consiga permanecer sentada confortavelmente durante 30 minutos.',
      },
      {
        number: '05',
        question: 'Como funcionam os Vales-Oferta?',
        answer:
          'Pode pedir o vale presencialmente na bancada (impresso em cartão de algodão) ou em formato PDF pronto a oferecer por WhatsApp. Todos os vales têm validade de 6 meses.',
      },
      {
        number: '06',
        question: 'Que meios de pagamento aceitam?',
        answer:
          'Aceitamos Multibanco (contactless), MB Way e numerário diretamente na bancada no final do atendimento, com emissão imediata de fatura.',
      },
    ],
  },
  bookingModal: {
    eyebrow: 'Marcação Rápida · 30 Segundos',
    titlePrefix: 'Escolha serviço e',
    titleAccent: 'barbeiro.',
    closeLabel: 'Fechar janela de marcação',
    stepServiceLabel: '01 · Serviço',
    stepBarberLabel: '02 · Barbeiro',
    stepSlotLabel: '03 · Preferência de horário',
    anyBarberLabel: 'Sem preferência (primeiro livre)',
    slots: [
      'Manhã (09:30 – 13:00)',
      'Tarde (14:00 – 19:30)',
      'Sábado',
      'Primeiro horário livre',
    ],
    summaryLabel: 'Resumo do pedido',
    whatsappCtaLabel: 'Pedir por WhatsApp',
    directCtaLabel: 'Agenda online Fresha',
    whatsappGreeting: 'Olá! Gostaria de marcar horário na Barbearia do Castelo:',
    mobileBarBookLabel: 'Marcar horário',
  },
  visit: {
    eyebrow: '04 · Visita & Marcação',
    titlePrefix: 'Passe pelo',
    titleAccent: 'Castelo.',
    hoursHeading: 'Horário',
    mapTabLabel: 'Mapa',
    spaceTabLabel: 'Espaço',
    openMapsLabel: 'Abrir no Google Maps',
    mapTitle: 'Mapa da localização da Barbearia do Castelo em Torres Vedras',
  },
  legal: {
    entity: {
      legalName: 'Barbearia do Castelo, Unipessoal Lda. (Demo Comercial)',
      nif: '500 000 000',
      cae: '96022 — Institutos de beleza e barbearias',
      registeredAddress: 'Rua Serpa Pinto, 42, 2560-361 Torres Vedras, Portugal',
      contactEmail: 'privacidade@barbeariadocastelo.pt',
      lastUpdated: 'Dezembro de 2026',
      vatNote: 'Todos os preços incluem IVA à taxa legal em vigor.',
      labels: {
        legalName: 'Entidade',
        nif: 'NIPC / NIF',
        cae: 'CAE Principal',
        address: 'Sede / Estabelecimento',
        email: 'Contacto Legal / RGPD',
        updated: 'Última atualização',
      },
    },
    links: {
      complaintsBookLabel: 'Livro de Reclamações Eletrónico',
      complaintsBookUrl: 'https://www.livroreclamacoes.pt/',
      cnpdLabel: 'CNPD — Comissão Nacional de Proteção de Dados',
      cnpdUrl: 'https://www.cnpd.pt/',
      ralEntityName: 'CACCL — Centro de Arbitragem de Conflitos de Consumo de Lisboa',
      ralEntityUrl: 'http://www.centroarbitragemlisboa.pt/',
      cniaccLabel: 'CNIACC — Centro Nacional de Informação e Arbitragem de Conflitos de Consumo',
      cniaccUrl: 'https://www.cniacc.pt/',
      consumerPortalLabel: 'Portal do Consumidor (DGC)',
      consumerPortalUrl: 'https://www.consumidor.gov.pt/',
    },
    cookieBanner: {
      eyebrow: 'Privacidade & Cookies (PT / UE)',
      title: 'A sua privacidade na bancada digital.',
      description:
        'Utilizamos armazenamento essencial para guardar as suas preferências e apenas carregamos o mapa interativo do Google mediante o seu consentimento explícito.',
      acceptAllLabel: 'Aceitar todos',
      essentialOnlyLabel: 'Apenas essenciais',
      settingsLabel: 'Definições',
      saveLabel: 'Guardar preferências',
      closeLabel: 'Fechar definições',
      policyLinkLabel: 'Política de Cookies',
      manageFooterLabel: 'Gerir Cookies',
      categories: {
        essentialTitle: 'Armazenamento Estritamente Necessário',
        essentialStatus: 'Sempre ativo',
        essentialDesc:
          'Guarda apenas a sua escolha de consentimento no navegador (sem rastreio publicitário nem criação de perfil).',
        externalTitle: 'Conteúdo Externo · Google Maps',
        externalDesc:
          'Permite carregar o mapa interativo da localização em Torres Vedras diretamente nesta página (pode transferir o endereço IP para a Google).',
        externalActiveLabel: 'Ativo',
        externalInactiveLabel: 'Desativado',
      },
    },
    cookiesManageCta: 'Alterar preferências de cookies',
    ralSectionLabel: 'Entidades oficiais e links legais',
    pages: {
      termos: {
        route: 'termos',
        tabLabel: 'Termos e Condições',
        eyebrow: 'Informação Legal · Portugal',
        titlePrefix: 'Termos e',
        titleAccent: 'Condições.',
        summary:
          'Regras aplicáveis ao acesso a este website institucional, à consulta da carta de serviços e produtos e ao encaminhamento de marcações.',
        clauses: [
          {
            number: '01',
            heading: 'Identificação do Prestador (DL n.º 7/2004)',
            paragraphs: [
              'O presente website é operado pela Barbearia do Castelo (identificada na tabela de entidade acima), com estabelecimento aberto ao público na Rua Serpa Pinto, 42, 2560-361 Torres Vedras.',
              'Este projeto constitui uma demonstração editorial comercial configurável através do ficheiro central de negócio; antes de publicação em produção para um cliente real, o NIPC, razão social e contactos devem ser substituídos pelos dados oficiais do estabelecimento.',
            ],
          },
          {
            number: '02',
            heading: 'Objeto, Marcações e Cancelamentos',
            paragraphs: [
              'O website apresenta os serviços de barbearia, produtos de bancada, horários e canais de contacto. As marcações online são encaminhadas para a plataforma de agendamento parceira ou efetuadas por telefone e WhatsApp.',
              'Agradecemos que qualquer alteração ou desmarcação seja comunicada com pelo menos 4 horas de antecedência, permitindo disponibilizar o horário a outro cliente.',
            ],
          },
          {
            number: '03',
            heading: 'Preços, IVA e Pagamentos',
            paragraphs: [
              'Todos os preços indicados em euros (€) incluem IVA à taxa legal em vigor em Portugal continental e referem-se ao serviço ou produto descrito na data de consulta.',
              'O pagamento dos serviços e produtos reservados na bancada é efetuado presencialmente no estabelecimento através de Multibanco, MB Way ou numerário, com emissão da respetiva fatura.',
            ],
          },
          {
            number: '04',
            heading: 'Propriedade Intelectual e Conteúdos',
            paragraphs: [
              'A arquitetura gráfica, textos editoriais, marca e organização dos conteúdos pertencem ao titular do website, não sendo permitida a sua reprodução comercial não autorizada.',
            ],
          },
          {
            number: '05',
            heading: 'Lei Aplicável e Foro Competente',
            paragraphs: [
              'Os presentes Termos regem-se pela legislação portuguesa. Em caso de litígio de consumo, o cliente dispõe dos meios de Resolução Alternativa de Litígios indicados na página dedicada e dos tribunais portugueses competentes.',
            ],
          },
        ],
      },
      privacidade: {
        route: 'privacidade',
        tabLabel: 'Privacidade & RGPD',
        eyebrow: 'Regulamento (UE) 2016/679 · Lei n.º 58/2019',
        titlePrefix: 'Privacidade e',
        titleAccent: 'Proteção de Dados.',
        summary:
          'Explicamos de forma clara como tratamos os seus dados pessoais em conformidade com o Regulamento Geral sobre a Proteção de Dados (RGPD) e a legislação nacional.',
        clauses: [
          {
            number: '01',
            heading: 'Responsável pelo Tratamento',
            paragraphs: [
              'O responsável pelo tratamento dos dados pessoais recolhidos através dos canais de contacto diretos indicados neste website é a entidade identificada no cabeçalho desta secção, contactável pelo endereço de correio eletrónico indicado para assuntos de privacidade.',
            ],
          },
          {
            number: '02',
            heading: 'Dados Tratados e Finalidades (Art. 6.º RGPD)',
            paragraphs: [
              'Este website estático não contém formulários de registo de conta nem bases de dados próprias. Apenas tratamos os dados que nos envia voluntariamente ao contactar-nos por telefone, correio eletrónico ou WhatsApp (nome, contacto e pedido de marcação/reserva de produto) com fundamento na execução de diligências pré-contratuais e prestação do serviço.',
              'Quando acede à plataforma externa de agendamento online, o tratamento adicional rege-se igualmente pela política de privacidade do respetivo prestador.',
            ],
          },
          {
            number: '03',
            heading: 'Prazos de Conservação',
            paragraphs: [
              'Os contactos trocados para marcações são conservados apenas pelo período necessário à gestão do atendimento ou cumprimento de obrigações legais e fiscais aplicáveis em Portugal.',
            ],
          },
          {
            number: '04',
            heading: 'Direitos dos Titulares dos Dados',
            paragraphs: [
              'Nos termos do RGPD, pode solicitar a qualquer momento o acesso, retificação, apagamento, limitação ou oposição ao tratamento dos seus dados, bem como a portabilidade, enviando pedido para o email de privacidade.',
              'Assiste-lhe ainda o direito de apresentar reclamação junto da Comissão Nacional de Proteção de Dados (CNPD).',
            ],
          },
        ],
      },
      cookies: {
        route: 'cookies',
        tabLabel: 'Política de Cookies',
        eyebrow: 'Lei n.º 41/2004 · Diretiva ePrivacy',
        titlePrefix: 'Política de',
        titleAccent: 'Cookies.',
        summary:
          'Este website adota uma abordagem minimalista: zero cookies de publicidade ou analítica invasiva, e bloqueio prévio de conteúdos externos até consentimento.',
        clauses: [
          {
            number: '01',
            heading: 'O que são Cookies e Armazenamento Local',
            paragraphs: [
              'Cookies e chaves de armazenamento local são pequenos ficheiros guardados no seu navegador para assegurar funcionalidades básicas ou integrar serviços externos solicitados pelo utilizador.',
            ],
          },
          {
            number: '02',
            heading: 'Categorias Utilizadas Neste Website',
            paragraphs: [
              '1) Estritamente Necessários (sempre ativos): registam exclusivamente a sua decisão no aviso de cookies através da chave local "barbearia_cookie_consent_v1", sem identificar o utilizador.',
              '2) Conteúdo Externo — Google Maps (opcional, mediante consentimento): só é carregado na página de Localização quando aceita esta categoria ou clica em "Ativar mapa Google". Ao ativá-lo, a Google poderá definir cookies técnicos ou processar o seu endereço IP segundo as políticas da Google.',
            ],
          },
          {
            number: '03',
            heading: 'Como Gerir ou Revogar o Consentimento',
            paragraphs: [
              'Pode rever, ativar ou revogar a sua escolha a qualquer momento clicando no botão abaixo ou em "Gerir Cookies" no rodapé de qualquer página, bem como eliminar dados diretamente nas definições do seu navegador.',
            ],
          },
        ],
      },
      litigios: {
        route: 'litigios',
        tabLabel: 'Litígios & Reclamações',
        eyebrow: 'Lei n.º 144/2015 · DL n.º 156/2005',
        titlePrefix: 'Resolução de',
        titleAccent: 'Litígios (RAL).',
        summary:
          'Informação legal obrigatória em Portugal sobre mecanismos de resolução alternativa de litígios de consumo e acesso ao Livro de Reclamações Eletrónico.',
        clauses: [
          {
            number: '01',
            heading: 'Informação ao Consumidor (Lei n.º 144/2015)',
            paragraphs: [
              'Em caso de litígio de consumo, o consumidor pode recorrer a uma Entidade de Resolução Alternativa de Litígios de Consumo (RAL). Para a área de Torres Vedras e Área Metropolitana de Lisboa, é competente o Centro de Arbitragem de Conflitos de Consumo de Lisboa (CACCL).',
              'Em alternativa ou para território nacional sem cobertura específica, poderá consultar o Centro Nacional de Informação e Arbitragem de Conflitos de Consumo (CNIACC) e a lista atualizada no Portal do Consumidor.',
            ],
          },
          {
            number: '02',
            heading: 'Livro de Reclamações Eletrónico (DL n.º 156/2005)',
            paragraphs: [
              'Disponibilizamos acesso direto à plataforma oficial do Livro de Reclamações Eletrónico em livroreclamacoes.pt, além do livro físico disponível no estabelecimento em Torres Vedras.',
            ],
          },
        ],
      },
    },
  },
  footer: {
    inviteEyebrow: 'Marcação Direta',
    inviteText:
      'Reserve a sua cadeira em menos de um minuto ou contacte diretamente a bancada.',
    navEyebrow: 'Navegação',
    addressEyebrow: 'Torres Vedras',
    legalBarEyebrow: 'Conformidade Legal (Portugal & UE)',
    legalSuffix: 'Torres Vedras, Portugal',
  },
};
