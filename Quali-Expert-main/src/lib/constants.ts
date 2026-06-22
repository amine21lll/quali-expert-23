// ============================================================
// QUALI-EXPERT — Données centralisées
// Toutes les données texte du site. Zéro string hardcodée
// dans les composants JSX.
// ============================================================

// ─── Contact ────────────────────────────────────────────────
export const CONTACT = {
  phone: "+212 661 056 313",
  phoneRaw: "212661056313",
  phoneTel: "tel:+212661056313",
  email: "contact@quali-expert.info",
  emailHref: "mailto:contact@quali-expert.info",
  whatsappUrl:
    "https://wa.me/212661056313?text=Bonjour%20QUALI-EXPERT%2C%20je%20souhaite%20un%20diagnostic.",
  location: "Casablanca, Maroc",
  linkedinUrl: "https://www.linkedin.com/company/quali-expert/",
  siteUrl: "www.quali-expert.com",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3326.708524838039!2d-7.7075204!3d33.5089598!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda62b071006c9e9%3A0x3b628b50722bbc1d!2sQuali-Expert!5e0!3m2!1sfr!2sma!4v1777410644563!5m2!1sfr!2sma",
} as const;

// ─── Company ────────────────────────────────────────────────
export const COMPANY = {
  name: "QUALI-EXPERT",
  tagline: "Cabinet de Conseil en Qualité, Sécurité Alimentaire et Certifications Internationales",
  founded: 2009, // 15+ years experience from 2024
  location: "Casablanca, Maroc",
  employees: "11–50",
  siteUrl: "https://www.quali-expert.com",
  logoUrl: "/logo.png", // Added logo support
} as const;

// ─── Navigation ─────────────────────────────────────────────
export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Accueil", href: "#accueil" },
  { label: "Services", href: "#services" },
  { label: "Secteurs", href: "#secteurs" },
  { label: "Méthode", href: "#methode" },
  { label: "Contact", href: "#contact" },
];

// ─── Hero ───────────────────────────────────────────────────
export const HERO = {
  badge: "Casablanca · Maroc",
  titleLine1: "Cabinet de Conseil en Qualité,",
  titleLine2: "Sécurité Alimentaire et",
  titleLine3: "Certifications Internationales",
  subtitle:
    "Accompagnement des entreprises vers la conformité ISO, ONSSA et normes internationales (BRCGS, FSSC 22000, SMETA) pour réussir au Maroc et à l’export.",
  goldHighlight:
    "Cabinet référencé avec les programmes d’appui (Maroc PME, BERD).",
  ctaPrimary: "Demander un devis gratuit",
  ctaSecondary: "Audit diagnostic offert",
  normsStrip: [
    "ISO 9001",
    "ISO 14001",
    "ISO 45001",
    "ISO 22000",
    "FSSC 22000",
    "BRCGS",
    "SMETA",
  ],
  normsMore: "et autres référentiels",
  diagnosticCard: {
    title: "Accompagnement Expert",
    bars: [
      { label: "Conformité ISO", pct: 100 },
      { label: "Sécurité Alimentaire", pct: 100 },
      { label: "Certifications Internationales", pct: 100 },
    ],
    badge: "Réussite Garantie",
    counter: "Vers l'excellence opérationnelle",
  },
} as const;

// ─── Stats ──────────────────────────────────────────────────
export interface Stat {
  value: number;
  suffix: string;
  label: string;
  context: string;
}

export const STATS: Stat[] = [
  {
    value: 15,
    suffix: "+",
    label: "Années d'expérience",
    context: "Qualité et agroalimentaire",
  },
  {
    value: 100,
    suffix: "+",
    label: "Entreprises accompagnées",
    context: "Réussite et conformité",
  },
  {
    value: 100,
    suffix: "%",
    label: "Engagement de résultat",
    context: "Accompagnement certifié",
  },
  {
    value: 100,
    suffix: "%",
    label: "Expertise reconnue",
    context: "ISO, HACCP, ONSSA, Maroc PME",
  },
];

// ─── Contractual Commitment ─────────────────────────────────
export const COMMITMENT = {
  badge: "NOTRE CRÉDIBILITÉ",
  title: "Une expertise reconnue pour vous convaincre immédiatement.",
  text: "Nous mettons plus de 15 ans d'expérience en qualité et agroalimentaire à votre service. Cabinet de conseil référencé auprès de Maroc PME et de la BERD, nous garantissons un niveau d'excellence inégalé.",
  pillars: [
    {
      icon: "Target" as const,
      title: "+15 ans d'expérience",
      description: "En qualité et agroalimentaire, une expertise pointue.",
    },
    {
      icon: "Building2" as const,
      title: "+100 entreprises",
      description: "Accompagnées avec succès dans leur démarche de certification.",
    },
    {
      icon: "Award" as const,
      title: "Cabinet référencé",
      description: "Reconnu par les programmes d'appui : Maroc PME, BERD.",
    },
  ],
  cta: "Découvrir notre approche",
} as const;

// ─── Services — 4 Pôles (Nos Domaines d'Expertise) ────────────────────────────────────
export interface ServiceItem {
  icon: string;
  name: string;
  fullName: string;
  value: string;
  sectors: string[];
}

export interface ServicePole {
  id: string;
  icon: string;
  label: string;
  services: ServiceItem[];
  badge?: string;
}

export const SERVICE_POLES: ServicePole[] = [
  {
    id: "qhse",
    icon: "Factory",
    label: "Qualité & Management",
    services: [
      {
        icon: "Award",
        name: "ISO 9001",
        fullName: "Management de la Qualité",
        value: "Structurez vos processus et améliorez la satisfaction client.",
        sectors: ["Tous secteurs"],
      },
      {
        icon: "Leaf",
        name: "ISO 14001",
        fullName: "Management Environnemental",
        value: "Réduisez votre impact environnemental et valorisez votre démarche.",
        sectors: ["Industrie", "BTP", "Logistique"],
      },
      {
        icon: "ShieldCheck",
        name: "ISO 45001",
        fullName: "Santé & Sécurité au Travail",
        value: "Protégez vos collaborateurs avec un système SST conforme.",
        sectors: ["BTP", "Industrie", "Énergie"],
      },
    ],
  },
  {
    id: "agro",
    icon: "UtensilsCrossed",
    label: "Sécurité Alimentaire",
    services: [
      {
        icon: "ClipboardCheck",
        name: "HACCP",
        fullName: "Codex Alimentarius",
        value: "Identifiez et maîtrisez les dangers liés à la sécurité des aliments.",
        sectors: ["Agroalimentaire", "Restauration"],
      },
      {
        icon: "ShieldAlert",
        name: "ISO 22000",
        fullName: "Sécurité des Denrées Alimentaires",
        value: "Maîtrisez les risques alimentaires à chaque étape de la chaîne.",
        sectors: ["Agroalimentaire"],
      },
      {
        icon: "FileCheck",
        name: "Conformité ONSSA",
        fullName: "Agréments & Autorisations",
        value: "Obtenez vos autorisations sanitaires et restez conforme.",
        sectors: ["Agroalimentaire", "Restauration"],
      },
    ],
  },
  {
    id: "international",
    icon: "Globe",
    label: "Certifications Internationales",
    badge: "Pour l'Export",
    services: [
      {
        icon: "Store",
        name: "BRCGS",
        fullName: "British Retail Consortium",
        value: "Ouvrez les portes du retail international avec cette norme clé.",
        sectors: ["Agroalimentaire", "Exportateurs"],
      },
      {
        icon: "BadgeCheck",
        name: "FSSC 22000",
        fullName: "Norme GFSI",
        value: "Accédez aux exigences mondiales GFSI pour la distribution.",
        sectors: ["Agroalimentaire", "Exportateurs"],
      },
      {
        icon: "Users",
        name: "SMETA",
        fullName: "Audit Éthique et Social",
        value: "Démontrez votre responsabilité sociale et éthique envers les acheteurs mondiaux.",
        sectors: ["Industrie", "Agroalimentaire", "Exportateurs"],
      },
    ],
  },
  {
    id: "autres",
    icon: "Sparkles",
    label: "Autres Référentiels",
    services: [
      {
        icon: "FlaskConical",
        name: "ISO 22716",
        fullName: "Bonnes Pratiques de Fabrication Cosmétiques",
        value: "Garantissez la qualité et la sécurité de vos produits cosmétiques.",
        sectors: ["Cosmétique"],
      },
      {
        icon: "ShieldCheck",
        name: "IFS",
        fullName: "International Featured Standard",
        value: "Certifiez la sécurité et la qualité des processus et produits.",
        sectors: ["Agroalimentaire", "Logistique"],
      },
    ],
  },
];

// ─── Nos Services (Blocs Clairs) ──────────────────────────────────────
export const SERVICES_BLOCS = {
  badge: "NOS SERVICES",
  title: "Une offre complète et structurée",
  subtitle: "Nous vous accompagnons de A à Z dans votre démarche de certification et de conformité.",
  blocs: [
    {
      icon: "ClipboardList",
      title: "Mise en place de systèmes de management",
      points: [
        "ISO 9001 / 14001 / 22000",
        "Documentation complète",
      ],
    },
    {
      icon: "Search",
      title: "Audit & diagnostic",
      points: [
        "Audit interne ISO",
        "Préparation à la certification",
      ],
    },
    {
      icon: "UtensilsCrossed",
      title: "HACCP & sécurité alimentaire",
      points: [
        "Étude HACCP complète",
        "Plans de maîtrise sanitaire",
      ],
    },
    {
      icon: "FileCheck",
      title: "Conformité ONSSA",
      points: [
        "Autorisation sanitaire",
        "Mise à niveau réglementaire",
      ],
    },
    {
      icon: "Globe",
      title: "Accompagnement export",
      points: [
        "Mise en conformité GFSI",
        "Accès aux marchés internationaux",
      ],
    },
  ],
} as const;

// ─── Sectors ────────────────────────────────────────────────
export interface Sector {
  icon: string;
  name: string;
  description: string;
}

export const SECTORS: Sector[] = [
  {
    icon: "Wheat",
    name: "Agroalimentaire",
    description: "Boissons, thé, conserves et toute industrie de transformation alimentaire.",
  },
  {
    icon: "Factory",
    name: "Industrie",
    description: "Secteurs manufacturiers, emballage, automobile et industries lourdes.",
  },
  {
    icon: "FlaskConical",
    name: "Cosmétique",
    description: "Laboratoires, unités de production de soins et produits de beauté.",
  },
  {
    icon: "UtensilsCrossed",
    name: "Restauration",
    description: "Restauration commerciale, collective et cuisines centrales.",
  },
  {
    icon: "Globe",
    name: "Exportateurs",
    description: "Entreprises ciblant les marchés internationaux (Europe, USA, etc.).",
  },
];

// ─── Methodology (Process) ────────────────────────────────────────────
export interface MethodStep {
  number: string;
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
}

export const METHOD_STEPS: MethodStep[] = [
  {
    number: "01",
    icon: "Search",
    title: "Diagnostic initial",
    subtitle: "État des lieux",
    description: "Analyse complète pour évaluer l'écart par rapport aux exigences normatives.",
    duration: "Rapide",
  },
  {
    number: "02",
    icon: "Map",
    title: "Plan d'action personnalisé",
    subtitle: "Feuille de route",
    description: "Définition des étapes clés et des ressources nécessaires à votre projet.",
    duration: "Clair",
  },
  {
    number: "03",
    icon: "Settings",
    title: "Mise en place du système",
    subtitle: "Action",
    description: "Déploiement opérationnel des processus et de la documentation requise.",
    duration: "Opérationnel",
  },
  {
    number: "04",
    icon: "GraduationCap",
    title: "Formation des équipes",
    subtitle: "Compétences",
    description: "Sensibilisation et transfert de compétences pour assurer l'appropriation.",
    duration: "Adapté",
  },
  {
    number: "05",
    icon: "ClipboardCheck",
    title: "Audit interne",
    subtitle: "Vérification",
    description: "Évaluation du système avant l'audit final pour garantir la conformité.",
    duration: "Rigoureux",
  },
  {
    number: "06",
    icon: "Award",
    title: "Accompagnement certification",
    subtitle: "Objectif atteint",
    description: "Soutien lors de l'audit de certification jusqu'à l'obtention de votre certificat.",
    duration: "Jusqu'au bout",
  },
];

// ─── Philosophy (Pourquoi nous choisir) ───────────────────────────────────
export const PHILOSOPHY = {
  badge: "POURQUOI NOUS CHOISIR ?",
  title: "Un positionnement premium pour des résultats garantis",
  subtitle:
    "Nous sommes le partenaire de confiance pour structurer votre entreprise et atteindre vos objectifs réglementaires et commerciaux.",
  propositions: [
    {
      number: "01",
      title: "Expertise terrain",
      description: "Une maîtrise concrète dans l'agroalimentaire, l'industrie et la cosmétique.",
    },
    {
      number: "02",
      title: "Approche pratique et opérationnelle",
      description: "Pas de théorie inutile, des solutions directement applicables sur le terrain.",
    },
    {
      number: "03",
      title: "Accompagnement jusqu'à certification",
      description: "Nous ne nous arrêtons pas tant que l'objectif n'est pas atteint.",
    },
    {
      number: "04",
      title: "Solutions adaptées aux PME",
      description: "Des outils et une méthodologie pensés pour la réalité des PME marocaines.",
    },
    {
      number: "05",
      title: "Gain de temps, conformité garantie",
      description: "Accélérez vos projets tout en vous assurant d'une conformité totale.",
    },
    {
      number: "06",
      title: "Référencement institutionnel",
      description: "Cabinet agréé et référencé (Maroc PME, BERD), un gage supplémentaire de confiance.",
    },
  ],
} as const;

// ─── Social Proof ───────────────────────────────────────────
export const SOCIAL_PROOF = {
  badge: "ILS NOUS FONT CONFIANCE",
  subtitle: "Découvrez les retours d'expérience de nos clients certifiés",
  testimonials: [
    {
      name: "Directeur Qualité",
      role: "Responsable",
      company: "Industrie Agroalimentaire",
      quote:
        "Grâce à Quali-Expert, nous avons obtenu notre certification ISO rapidement et efficacement. Leur approche terrain fait toute la différence.",
      rating: 5,
    },
    {
      name: "Gérant",
      role: "Direction",
      company: "PME Exportatrice",
      quote:
        "L'accompagnement pour la norme BRCGS a été déterminant pour ouvrir de nouveaux marchés. Un vrai partenariat de confiance.",
      rating: 5,
    },
    {
      name: "Responsable QHSE",
      role: "Qualité",
      company: "Secteur Cosmétique",
      quote:
        "Une maîtrise parfaite des exigences réglementaires (ONSSA, ISO 22716). Nous recommandons vivement leurs services.",
      rating: 5,
    },
  ],
} as const;

// ─── Contact Form Options ───────────────────────────────────
export const FORM_SECTEURS = [
  "Agroalimentaire (boissons, conserves...)",
  "Industrie",
  "Cosmétique",
  "Restauration & cuisines centrales",
  "Exportateur",
  "Autre",
];

export const FORM_BESOINS = [
  "Mise en place de systèmes",
  "Audit & diagnostic",
  "HACCP & sécurité alimentaire",
  "Conformité ONSSA",
  "Accompagnement export"
];

export const FORM_NORMES = [
  "ISO 9001",
  "ISO 14001",
  "ISO 45001",
  "ISO 22000",
  "FSSC 22000",
  "BRCGS",
  "SMETA",
  "ISO 22716",
  "IFS",
  "ONSSA"
];

export const FORM_TAILLES = [
  "1 – 10 salariés",
  "11 – 50 salariés",
  "51 – 250 salariés",
  "+ de 250 salariés",
];

export const FORM_URGENCES = [
  "Immédiat (sous 2 semaines)",
  "Sous 1 mois",
  "Sous 3 à 6 mois",
  "Information uniquement",
];

// ─── Footer ─────────────────────────────────────────────────
export const FOOTER = {
  tagline:
    "Cabinet de Conseil en Qualité, Sécurité Alimentaire et Certifications Internationales.",
  quickServices: [
    "ISO 9001 / 14001 / 45001",
    "ISO 22000 & HACCP",
    "FSSC 22000 & BRCGS",
    "Conformité ONSSA",
    "SMETA & ISO 22716",
  ],
  legalLinks: [
    { label: "Mentions Légales", href: "/mentions-legales" },
    { label: "Politique de Confidentialité", href: "/politique-de-confidentialite" },
  ],
  copyrightYear: 2024,
} as const;

// ─── CTA Texts ──────────────────────────────────────────────
export const CTA = {
  primary: "Demander un devis",
  secondary: "Être rappelé",
  whatsapp: "Discuter maintenant sur WhatsApp",
  form: "Demander mon diagnostic — Sans engagement",
  phone: `Appeler directement : ${CONTACT.phone}`,
  footer: "Vous souhaitez obtenir une certification ou être conforme ONSSA ?",
} as const;

// ─── SEO Metadata ───────────────────────────────────────────
export const SEO = {
  title: {
    default:
      "QUALI-EXPERT | Conseil Qualité, Sécurité Alimentaire & Certifications ISO Maroc",
    template: "%s | QUALI-EXPERT",
  },
  description:
    "Cabinet de Conseil en Qualité, Sécurité Alimentaire et Certifications Internationales au Maroc. Accompagnement ISO 9001, 22000, HACCP, BRCGS, FSSC 22000, ONSSA, SMETA.",
  keywords: [
    "conseil qualité Maroc",
    "sécurité alimentaire Maroc",
    "certification ISO Casablanca",
    "HACCP Maroc",
    "conformité ONSSA",
    "certification BRCGS Maroc",
    "certification FSSC 22000 Maroc",
    "audit SMETA Maroc",
    "ISO 9001 Casablanca",
    "ISO 22000 agroalimentaire Maroc",
  ],
  ogImage: "/og-image.png",
} as const;
