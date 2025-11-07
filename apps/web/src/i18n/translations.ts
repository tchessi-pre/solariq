export type Language = 'fr' | 'en';

export const translations = {
  fr: {
    // Navigation
    nav: {
      home: 'Accueil',
      simulator: 'Simulateur',
      history: 'Historique',
      about: 'À propos',
      contact: 'Contact',
    },
    // Home page
    home: {
      hero: {
        title: 'Calculez votre potentiel solaire',
        subtitle: 'le simulateur solaire intelligent pour l’Afrique',
        description: 'Dimensionnez votre installation photovoltaïque et estimez votre retour sur investissement en quelques clics',
        cta: 'Démarrer la simulation',
      },
      stats: {
        savings: 'Économisez jusqu\'à 80% de votre facture',
        offline: 'Fonctionne hors ligne',
        free: '100% gratuit',
      },
    },
    // Simulator page
    simulator: {
      title: 'Simulateur solaire',
      description: 'Calculez votre installation solaire idéale',
      parameters: 'Paramètres de simulation',
      region: 'Région / Ville',
      regionHelp: 'L\'irradiation varie selon la région',
      surface: 'Surface disponible du toit',
      surfaceHelp: 'Surface exploitable sur votre toit',
      consumption: 'Consommation électrique mensuelle',
      consumptionHelp: 'Vérifiez votre facture',
      cost: 'Coût de l\'électricité (par kWh)',
      calculate: 'Calculer mon potentiel solaire',
      steps: {
        location: 'Localisation',
        consumption: 'Consommation',
        roof: 'Toiture',
        system: 'Système',
      },
    },
    // Results page
    results: {
      title: 'Résultats de votre simulation',
      production: 'Production annuelle estimée',
      panels: 'Nombre de panneaux requis',
      cost: 'Coût total estimé',
      savings: 'Économies sur 10 ans',
      roi: 'Retour sur investissement',
      downloadPdf: 'Télécharger le rapport PDF',
      share: 'Partager',
      newSimulation: 'Nouvelle simulation',
    },
    // History page
    history: {
      title: 'Historique des simulations',
      description: 'Retrouvez toutes vos simulations précédentes',
      empty: 'Aucune simulation enregistrée',
      startSimulation: 'Démarrer une simulation',
      date: 'Date',
      location: 'Localisation',
      production: 'Production',
      view: 'Voir',
    },
    // About page
    about: {
      title: 'À propos d\'SolarIQ',
      subtitle: 'Promouvoir l\'énergie solaire accessible pour tous en Afrique',
      mission: {
        title: 'Notre Mission',
        description: 'Démocratiser l\'accès à l\'énergie solaire en Afrique grâce à des outils simples et éducatifs.',
      },
      vision: {
        title: 'Notre Vision',
        description: 'Permettre à chaque foyer et entreprise d\'évaluer facilement leur potentiel solaire.',
      },
      values: {
        title: 'Nos Valeurs',
        description: 'Accessibilité, durabilité et impact positif pour les communautés africaines.',
      },
      project: {
        title: 'Le projet SolarIQ',
        subtitle: 'Une initiative pour l\'énergie propre et accessible',
        content1: 'SolarIQ est né d\'un constat simple : l\'Afrique possède un potentiel solaire exceptionnel, mais les outils de simulation et de calcul restent complexes ou inaccessibles.',
        content2: 'Notre plateforme offre une solution gratuite, hors ligne et éducative pour calculer le potentiel solaire de tout bâtiment, estimer les économies et dimensionner une installation.',
        sources: 'Sources de données',
        sourcesDesc: 'Nos calculs sont basés sur les données officielles de PVGIS (Photovoltaic Geographical Information System) et NREL (National Renewable Energy Laboratory).',
      },
    },
    // Contact page
    contact: {
      title: 'Contactez-nous',
      subtitle: 'Une question ? Une suggestion ? Nous sommes à votre écoute',
      form: {
        name: 'Nom complet',
        email: 'Email',
        subject: 'Sujet',
        message: 'Message',
        send: 'Envoyer le message',
        sending: 'Envoi en cours...',
        success: 'Message envoyé avec succès !',
        error: 'Erreur lors de l\'envoi du message',
      },
      info: {
        title: 'Informations de contact',
        email: 'Email',
        phone: 'Téléphone',
        address: 'Adresse',
      },
      partnership: {
        title: 'Partenariats',
        description: 'Vous êtes une entreprise, une ONG ou un acteur de l\'énergie solaire ? Collaborons ensemble pour démocratiser l\'accès à l\'énergie propre en Afrique.',
      },
    },
    // Offline page
    offline: {
      title: 'Vous êtes hors ligne',
      description: 'Vos dernières données sont toujours disponibles.',
      retry: 'Réessayer',
    },
    // Footer
    footer: {
      tagline: 'Énergie solaire accessible pour l\'Afrique',
      navigation: 'Navigation',
      information: 'Informations',
      legal: 'Mentions légales',
      rights: 'Tous droits réservés',
    },
    // PWA
    pwa: {
      install: 'Installer l\'application',
      installDesc: 'Installez SolarIQ pour un accès rapide et hors ligne',
      later: 'Plus tard',
      offlineAlert: 'Vous êtes hors ligne. Certaines fonctionnalités peuvent être limitées.',
      onlineAlert: 'Vous êtes de nouveau en ligne !',
    },
  },
  en: {
    // Navigation
    nav: {
      home: 'Home',
      simulator: 'Simulator',
      history: 'History',
      about: 'About',
      contact: 'Contact',
    },
    // Home page
    home: {
      hero: {
        title: 'Calculate your solar potential',
        subtitle: 'Free solar simulator for Africa',
        description: 'Size your photovoltaic installation and estimate your return on investment in a few clicks',
        cta: 'Start simulation',
      },
      stats: {
        savings: 'Save up to 80% on your bill',
        offline: 'Works offline',
        free: '100% free',
      },
    },
    // Simulator page
    simulator: {
      title: 'Solar simulator',
      description: 'Calculate your ideal solar installation',
      parameters: 'Simulation parameters',
      region: 'Region / City',
      regionHelp: 'Irradiation varies by region',
      surface: 'Available roof surface',
      surfaceHelp: 'Usable surface on your roof',
      consumption: 'Monthly electricity consumption',
      consumptionHelp: 'Check your electricity bill',
      cost: 'Electricity cost (per kWh)',
      calculate: 'Calculate my solar potential',
      steps: {
        location: 'Location',
        consumption: 'Consumption',
        roof: 'Roof',
        system: 'System',
      },
    },
    // Results page
    results: {
      title: 'Your simulation results',
      production: 'Estimated annual production',
      panels: 'Required number of panels',
      cost: 'Estimated total cost',
      savings: 'Savings over 10 years',
      roi: 'Return on investment',
      downloadPdf: 'Download PDF report',
      share: 'Share',
      newSimulation: 'New simulation',
    },
    // History page
    history: {
      title: 'Simulation history',
      description: 'Find all your previous simulations',
      empty: 'No saved simulations',
      startSimulation: 'Start a simulation',
      date: 'Date',
      location: 'Location',
      production: 'Production',
      view: 'View',
    },
    // About page
    about: {
      title: 'About SolarIQ Solar',
      subtitle: 'Promoting accessible solar energy for all in Africa',
      mission: {
        title: 'Our Mission',
        description: 'Democratize access to solar energy in Africa through simple and educational tools.',
      },
      vision: {
        title: 'Our Vision',
        description: 'Enable every household and business to easily assess their solar potential.',
      },
      values: {
        title: 'Our Values',
        description: 'Accessibility, sustainability and positive impact for African communities.',
      },
      project: {
        title: 'The SolarIQ project',
        subtitle: 'An initiative for clean and accessible energy',
        content1: 'SolarIQ Solar was born from a simple observation: Africa has exceptional solar potential, but simulation and calculation tools remain complex or inaccessible.',
        content2: 'Our platform offers a free, offline and educational solution to calculate the solar potential of any building, estimate savings and size an installation.',
        sources: 'Data sources',
        sourcesDesc: 'Our calculations are based on official data from PVGIS (Photovoltaic Geographical Information System) and NREL (National Renewable Energy Laboratory).',
      },
    },
    // Contact page
    contact: {
      title: 'Contact us',
      subtitle: 'A question? A suggestion? We\'re here to help',
      form: {
        name: 'Full name',
        email: 'Email',
        subject: 'Subject',
        message: 'Message',
        send: 'Send message',
        sending: 'Sending...',
        success: 'Message sent successfully!',
        error: 'Error sending message',
      },
      info: {
        title: 'Contact information',
        email: 'Email',
        phone: 'Phone',
        address: 'Address',
      },
      partnership: {
        title: 'Partnerships',
        description: 'Are you a company, an NGO or a solar energy stakeholder? Let\'s work together to democratize access to clean energy in Africa.',
      },
    },
    // Offline page
    offline: {
      title: 'You are offline',
      description: 'Your latest data is still available.',
      retry: 'Retry',
    },
    // Footer
    footer: {
      tagline: 'Accessible solar energy for Africa',
      navigation: 'Navigation',
      information: 'Information',
      legal: 'Legal notice',
      rights: 'All rights reserved',
    },
    // PWA
    pwa: {
      install: 'Install app',
      installDesc: 'Install SolarIQ Solar for quick and offline access',
      later: 'Later',
      offlineAlert: 'You are offline. Some features may be limited.',
      onlineAlert: 'You are back online!',
    },
  },
};
