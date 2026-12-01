/**
 * =========================================================================
 *                   FICHIER DE CONFIGURATION DU PROFIL
 *               TEMPLATE PORTFOLIO - SANA ALI (COMPTABLE)
 * =========================================================================
 * 
 * Ce fichier regroupe toutes les données affichées sur votre site vitrine.
 * Vous pouvez facilement modifier, ajouter ou supprimer des éléments ci-dessous.
 * Toutes les modifications seront automatiquement répercutées sur le site.
 */

export const profileData = {
  heroCarouselImages: [
    "src/images-sana/WhatsApp Image 2026-10-27 at 10.15.00.jpeg",
    "src/images-sana/WhatsApp Image 2026-10-27 at 10.15.00 (1).jpeg",
    "src/images-sana/WhatsApp Image 2026-10-27 at 10.15.00 (2).jpeg",
    "src/images-sana/WhatsApp Image 2026-10-27 at 10.15.00 (3).jpeg",
    "src/images-sana/WhatsApp Image 2026-10-27 at 10.15.01.jpeg",
    "src/images-sana/WhatsApp Image 2026-10-27 at 10.15.01 (1).jpeg"
  ],
  // --- 1. INFORMATIONS PERSONNELLES (CV - Qui suis-je) ---
  personal: {
    fullName: "SANA Ali",
    role: "Auditeur Comptable & Financier",
    badgeStatus: "Disponible pour de nouvelles missions & accompagnements",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    shortBio: "Auditeur comptable et financier au cabinet SEC DIARRA, j'accompagne les entreprises dans la tenue comptable, la fiscalité, la paie et l'audit. Rigueur, conformité et outils modernes au service de votre gestion.",
    fullBio: "Diplômé en Finance Comptabilité et actuellement en Master Audit et Contrôle de Gestion, je mets mon expertise au service des entreprises burkinabè et internationales. De la tenue courante des comptes aux missions d'audit et de commissariat aux comptes, en passant par la fiscalité et la paie, j'apporte clarté, sérénité et conformité réglementaire.",
    location: "Ouagadougou, Burkina Faso",
    languages: ["Français (Excellent)", "Anglais (Passable)", "Mooré (Bon)"],
    email: "sanaaly81@gmail.com",
    phone: "+226 79 62 62 59 / 63 45 36 28",
    whatsapp: "+22679626259",
    linkedin: "https://linkedin.com/in/sana-ali",
    cvLink: "CV SANA ALI VF..pdf",
    // Détails CV - Identité
    cvIdentity: {
      nom: "SANA",
      prenom: "Ali",
      dateNaissance: "23/05/1995",
      nationalite: "Burkinabé",
      telephone: "(226) 79 62 62 59 / 63 45 36 28",
      email: "sanaaly81@gmail.com"
    }
  },

  // --- 2. CHIFFRES CLÉS / STATISTIQUES ---
  stats: [
    { label: "Années d'expérience", value: 7, suffix: "+" },
    { label: "Bilans & Liasses clôturés", value: 350, suffix: "+" },
    { label: "Entreprises accompagnées", value: 120, suffix: "+" },
    { label: "Taux de satisfaction client", value: 99, suffix: "%" },
  ],

  // --- 3. VALEURS & ATOUTS CLÉS (Bento Grid) ---
  highlights: [
    {
      title: "Rigueur & Conformité Zéro Défaut",
      description: "Respect strict des normes comptables (SYSCOHADA, IFRS, PCG) et veille fiscale permanente pour protéger votre structure.",
      icon: "shield-check",
      tag: "Sécurité"
    },
    {
      title: "Transition Numérique & Outils Cloud",
      description: "Automatisation de la saisie, dématérialisation des factures et tableaux de bord financiers connectés en temps réel.",
      icon: "cpu",
      tag: "Productivité"
    },
    {
      title: "Optimisation Fiscale Stratégique",
      description: "Maximisation légale de vos déductions et crédits d'impôt pour préserver votre rentabilité nette.",
      icon: "trending-up",
      tag: "Rentabilité"
    },
    {
      title: "Disponibilité & Réactivité 48h",
      description: "Un interlocuteur dédié qui répond à vos urgences comptables et éclaire vos décisions d'investissement.",
      icon: "clock",
      tag: "Proximité"
    }
  ],

  // --- 4. PRESTATIONS & SERVICES DÉTAILLÉS ---
  services: [
    {
      id: "tenue",
      title: "Tenue Comptable & Révision",
      category: "Quotidien",
      icon: "book-open",
      shortDesc: "Gestion intégrale de votre comptabilité générale et analytique avec saisie et rapprochements bancaires rigoureux.",
      features: [
        "Saisie comptable des achats, ventes et banques",
        "Rapprochement bancaire mensuel automatisé",
        "Lettrage des comptes clients et fournisseurs",
        "Suivi des encaissements et relances impayés"
      ],
      popular: true
    },
    {
      id: "fiscalite",
      title: "Fiscalité & Clôture Annuelle",
      category: "Fiscalité",
      icon: "calculator",
      shortDesc: "Établissement du bilan annuel, du compte de résultat et des liasses fiscales en parfaite conformité.",
      features: [
        "Préparation et télétransmission des déclarations TVA",
        "Calcul et déclaration de l'impôt sur les sociétés (IS)",
        "Bilan comptable, compte de résultat et annexe",
        "Assistance en cas de contrôle fiscal ou d'audit"
      ],
      popular: false
    },
    {
      id: "social",
      title: "Gestion Sociale & Paie",
      category: "Ressources Humaines",
      icon: "users",
      shortDesc: "Émission des fiches de paie conformes et gestion de toutes les déclarations sociales obligatoires.",
      features: [
        "Édition mensuelle des bulletins de salaire",
        "Déclarations sociales périodiques (CNSS, Retraite, etc.)",
        "Gestion des entrées/sorties (contrats, soldes de tout compte)",
        "Suivi des congés payés et arrêts maladie"
      ],
      popular: false
    },
    {
      id: "conseil",
      title: "Pilotage Financier & Business Plan",
      category: "Stratégie",
      icon: "line-chart",
      shortDesc: "Élaboration de prévisionnels financiers solides pour lever des fonds et piloter votre croissance.",
      features: [
        "Tableaux de bord mensuels et indicateurs KPI",
        "Budgets de trésorerie prévisionnels",
        "Business plan financier pour banques et investisseurs",
        "Analyse de rentabilité par projet ou département"
      ],
      popular: true
    },
    {
      id: "audit",
      title: "Audit & Assainissement Comptable",
      category: "Audit",
      icon: "file-search",
      shortDesc: "Diagnostic approfondi de votre comptabilité pour identifier les anomalies et régulariser votre situation.",
      features: [
        "Audit des procédures de contrôle interne",
        "Régularisation des exercices antérieurs en retard",
        "Revue des risques fiscaux et sociaux",
        "Recommandations d'optimisation opérationnelle"
      ],
      popular: false
    },
    {
      id: "creation",
      title: "Aide à la Création d'Entreprise",
      category: "Création",
      icon: "rocket",
      shortDesc: "Accompagnement de A à Z pour choisir le bon statut juridique et démarrer votre activité sur des bases saines.",
      features: [
        "Choix de la forme juridique la plus avantageuse",
        "Simulation de charges sociales et fiscales",
        "Plan de financement initial et seuil de rentabilité",
        "Mise en place de votre plan comptable sur mesure"
      ],
      popular: false
    }
  ],

  // --- 5. LOGICIELS & OUTILS MAÎTRISÉS ---
  tools: [
    { name: "Quadra Comptabilité", level: 95, category: "Comptabilité", icon: "database" },
    { name: "Sage 100 / Sage Saari", level: 90, category: "Comptabilité & Paie", icon: "database" },
    { name: "Excel Avancé", level: 98, category: "Modélisation & Tableaux de bord", icon: "bar-chart-2" },
    { name: "SYSCOHADA Révisé", level: 96, category: "Norme Comptable", icon: "file-text" },
    { name: "IFRS", level: 80, category: "Normes Comptables", icon: "file-text" },
    { name: "SYCEBNL", level: 85, category: "Normes Comptables", icon: "file-text" },
    { name: "Google Workspace / Office 365", level: 95, category: "Productivité & Collaboration", icon: "terminal" },
  ],

  // --- 6. SIMULATEUR DE TARIF / MISSION INTERACTIF ---
  // Vous pouvez ajuster les montants de base pour refléter votre grille tarifaire
  calculatorConfig: {
    currency: "FCFA", // ou "EUR", "USD"
    basePrice: 50000,
    companyTypes: [
      { id: "freelance", label: "Consultant / Profession Libérale", multiplier: 1.0 },
      { id: "sasu", label: "SASU / EURL / Petite TPE", multiplier: 1.3 },
      { id: "sarl", label: "SARL / SAS (1 à 10 salariés)", multiplier: 1.8 },
      { id: "pme", label: "PME en croissance (> 10 salariés)", multiplier: 2.5 }
    ],
    servicesList: [
      { id: "tenue", label: "Tenue comptable mensuelle & Révision", price: 60000 },
      { id: "bilan", label: "Bilan annuel & Liasses fiscales", price: 100000 },
      { id: "paie", label: "Gestion de la paie & Déclarations sociales", price: 15000, perEmployee: true },
      { id: "tva", label: "Déclarations fiscales mensuelles (TVA, etc.)", price: 30000 },
      { id: "dashboard", label: "Tableau de bord & Conseil mensuel", price: 45000 }
    ]
  },

  // --- 7. PARCOURS & DIPLÔMES / CERTIFICATIONS ---
  timeline: [
    {
      year: "Févr. 2022 - Présent",
      title: "Auditeur Comptable et Financier",
      organization: "Société d'Expertise Comptable DIARRA (SEC DIARRA)",
      description: "Tenue courante des comptes, gestion fiscale et sociale, paie, rapprochements bancaires, imputation et saisie dans Quadra comptabilité, participation aux missions d'audit comptable et financier et de commissariat aux comptes."
    },
    {
      year: "Sept. 2019 - Mars 2021",
      title: "Assistant Comptable",
      organization: "OKAZ TRADING",
      description: "Imputations, saisies et classement des pièces comptables, analyse et lettrage des comptes tiers."
    },
    {
      year: "Juin - Sept. 2019",
      title: "Stagiaire Assistant Comptable",
      organization: "COIS ASSURANCES VIE",
      description: "Imputations, saisies et classement des pièces comptables, états de rapprochement bancaire."
    },
    {
      year: "Formation & Diplômes",
      title: "Master en Audit et Contrôle de Gestion (en cours)",
      organization: "Ecole Supérieure de Commerce",
      description: "2024 - 2025, en cours."
    },
    {
      year: "Formation & Diplômes",
      title: "Licence en Finance Comptabilité",
      organization: "Université Saint Thomas d'Aquin",
      description: "2019 - 2020."
    },
    {
      year: "Formation & Diplômes",
      title: "Baccalauréat technique (Série G2 : Comptabilité)",
      organization: "Lycée",
      description: "2016 - 2017."
    }
  ],

  // --- 8. TÉMOIGNAGES CLIENTS ---
  testimonials: [
    {
      author: "Moussa Traoré",
      role: "Directeur Général, Sahel Logistics",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
      content: "Grâce à SANA Ali, nous avons enfin une visibilité en temps réel sur nos marges et notre trésorerie. Les bilans sont bouclés dans les délais avec une précision exemplaire."
    },
    {
      author: "Fatou Ouédraogo",
      role: "Fondatrice, Faso Bio Cosmétiques",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
      content: "Un comptable rigoureux, toujours disponible et qui sait vulgariser les chiffres. Il nous a permis d'optimiser notre fiscalité dès notre deuxième exercice."
    },
    {
      author: "Alain Kaboré",
      role: "Associé Gérant, TechConsult SARL",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
      content: "La transition vers la comptabilité dématérialisée s'est faite sans douleur. Sérieux, discret et d'un professionnalisme sans faille. Je recommande vivement !"
    }
  ],

  // --- 9. IMAGES DU CARROUSEL HOME (images-sana) ---
  heroCarouselImages: [
    "src/images-sana/WhatsApp Image 2026-10-27 at 10.15.00.jpeg",
    "src/images-sana/WhatsApp Image 2026-10-27 at 10.15.00 (1).jpeg",
    "src/images-sana/WhatsApp Image 2026-10-27 at 10.15.00 (2).jpeg",
    "src/images-sana/WhatsApp Image 2026-10-27 at 10.15.00 (3).jpeg",
    "src/images-sana/WhatsApp Image 2026-10-27 at 10.15.01.jpeg",
    "src/images-sana/WhatsApp Image 2026-10-27 at 10.15.01 (1).jpeg"
  ],

  // --- 10. QUESTIONS FRÉQUENTES (FAQ) ---
  faqs: [
    {
      question: "Comment se déroule notre première collaboration ?",
      answer: "Nous commençons par un diagnostic gratuit de 30 minutes de votre situation comptable et fiscale. Ensuite, je vous propose une formule sur mesure adaptée à votre volume et votre secteur."
    },
    {
      question: "Travaillez-vous à distance ou sur site ?",
      answer: "Les deux ! Grâce aux outils cloud modernes, 90% des échanges et transmissions de pièces se font de manière sécurisée en ligne. Des points en présentiel sont également possibles selon vos préférences."
    },
    {
      question: "Puis-je changer de comptable en cours d'exercice ?",
      answer: "Absolument. La transition est simple et encadrée par le code de déontologie. Je me charge de la reprise de votre historique comptable sans aucune interruption de service."
    },
    {
      question: "Comment obtenir un devis personnalisé ?",
      answer: "Vous pouvez utiliser le simulateur interactif sur ce site pour obtenir une estimation instantanée, ou me contacter directement via WhatsApp ou formulaire."
    }
  ]
};
