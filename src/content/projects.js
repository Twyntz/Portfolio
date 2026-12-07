// Contenu des fiches projets. Source : CV de décembre 2026 et fiches « Projets réalisés » du coffre.
// Aucun chiffre ici qui ne vienne pas de ces sources.

export const projects = [
  {
    slug: 'tlive',
    period: '2024 – 2026',
    company: 'Tschoeppe',
    stack: ['Java 8', 'Swing', 'H2', 'SQL Server', 'PHP 8.3'],
    image: { src: 'img/tlive.webp', width: 605, height: 327 },
    fr: {
      title: 'Tlive et la commande web',
      kicker: 'Configurateur produits, Java',
      summary:
        "Le configurateur utilisé en interne et par les partenaires. J'en étais le référent, et j'ai supprimé la ressaisie des commandes.",
      imageAlt:
        'Capture de Tlive : fenêtre de choix du modèle de portail, avec les familles Audace, Modernité, Harmonie, Héritage et Confort.',
      context:
        "Tlive est le configurateur produits de Tschoeppe : les commerciaux et les partenaires y composent portails et clôtures. Pour passer commande, ils exportaient des documents depuis plusieurs fenêtres et les envoyaient par plusieurs canaux. Le service client rassemblait le tout et ressaisissait chaque commande dans l'ERP.",
      did: [
        "Référent de l'application : évolutions, correctifs en production, déploiement chez les utilisateurs.",
        "Portage de la logique métier de l'ERP, écrite en procédures stockées SQL Server, vers Java et H2 dans Tlive.",
        "Observation du vrai circuit d'une commande avec le service client, avant d'écrire une ligne de code.",
        "Un formulaire web sécurisé, pré-rempli depuis Tlive : le client y joint ses documents, et le serveur complète le fichier de commande pour l'ERP.",
        "Un choix d'architecture assumé : compléter le fichier côté serveur plutôt que modifier l'ERP."
      ],
      result:
        'Les commandes arrivent complètes dès l’envoi, et le service client ne ressaisit plus rien.',
      shows:
        "Partir du besoin réel, arbitrer entre deux architectures, et faire vivre un logiciel utilisé tous les jours.",
      flowTitle: 'Le nouveau circuit d’une commande',
      flow: ['Configuration dans Tlive', 'Formulaire web pré-rempli', 'Documents joints par le client', 'Fichier de commande complété', "Import dans l'ERP"]
    },
    en: {
      title: 'Tlive and web ordering',
      kicker: 'Product configurator, Java',
      summary:
        'The configurator used in-house and by partners. I was its lead developer, and I removed manual order re-entry.',
      imageAlt:
        'Screenshot of Tlive: the gate model picker, with the Audace, Modernité, Harmonie, Héritage and Confort ranges.',
      context:
        "Tlive is Tschoeppe's product configurator: sales staff and partners use it to design gates and fences. To place an order, they exported documents from several windows and sent them through several channels. Customer service gathered everything and typed each order into the ERP by hand.",
      did: [
        'Lead developer for the application: new features, production fixes, rollout to users.',
        'Ported the ERP business logic, written as SQL Server stored procedures, to Java and H2 inside Tlive.',
        'Followed a real order through the company with customer service before writing any code.',
        'Built a secure web form, pre-filled from Tlive: the customer attaches their documents, and the server completes the order file for the ERP.',
        'A deliberate architecture choice: complete the file on the server rather than change the ERP.'
      ],
      result: 'Orders now arrive complete, and customer service no longer re-types anything.',
      shows: 'Starting from the real need, choosing between two architectures, and maintaining software people use every day.',
      flowTitle: 'The new path of an order',
      flow: ['Configured in Tlive', 'Pre-filled web form', 'Customer attaches documents', 'Order file completed', 'Imported into the ERP']
    }
  },
  {
    slug: 'outils-ia',
    period: '2024 – 2026',
    company: 'Tschoeppe',
    stack: ['Claude', 'Skills', 'Multimodal', 'Java', 'XML'],
    fr: {
      title: 'Deux outils IA au service du métier',
      kicker: 'IA générative, Claude',
      summary:
        "Un skill qui produit le XML d'un portail à partir d'une photo, et un agent qui repère les traductions Java devenues obsolètes.",
      context:
        "Configurer un portail demande un fichier XML qui respecte toutes les règles métier de Tschoeppe : long à écrire, et réservé à ceux qui connaissent ces règles. Par ailleurs, des fichiers FIM sont traduits en Java, et quand un fichier FIM change, sa traduction peut devenir fausse sans que personne ne le voie.",
      did: [
        "J'ai formalisé les règles métier des portails et je les ai réunies dans un skill Claude, un ensemble d'instructions réutilisables.",
        "On envoie une photo du portail et une description sommaire : le skill produit le XML conforme.",
        'Pour les fichiers FIM, un agent vérifie si chaque traduction Java est à jour.',
        "Quand elle ne l'est plus, l'agent fournit le fichier retraduit. Je le teste avant de l'intégrer : l'humain garde la main."
      ],
      result:
        "Une tâche d'expert devient accessible à quelqu'un qui ne connaît pas toutes les règles, et les traductions obsolètes ne passent plus inaperçues.",
      shows:
        "L'IA déplace la valeur du développeur sans la supprimer : ici, la valeur, ce sont les règles métier structurées, et le jugement porté sur le résultat.",
      flowTitle: 'De la photo au fichier XML',
      flow: ['Photo du portail', 'Description sommaire', 'Règles métier (skill Claude)', 'XML conforme'],
      flow2Title: 'Le suivi des traductions FIM',
      flow2: ['Fichier FIM modifié', "L'agent compare", 'Fichier Java retraduit', 'Je teste, puis j’intègre']
    },
    en: {
      title: 'Two AI tools for the business',
      kicker: 'Generative AI, Claude',
      summary:
        "A skill that turns a photo of a gate into its XML file, and an agent that spots Java translations that have gone stale.",
      context:
        "Configuring a gate requires an XML file that follows all of Tschoeppe's business rules: slow to write, and only possible for people who know those rules. Separately, FIM files are translated into Java, and when a FIM file changes, its translation can silently become wrong.",
      did: [
        'I wrote down the business rules for gates and packaged them as a Claude skill, a reusable set of instructions.',
        'You send a photo of the gate and a rough description: the skill returns a valid XML file.',
        'For FIM files, an agent checks whether each Java translation is up to date.',
        'When it is not, the agent provides the re-translated file. I test it before merging it: a human stays in charge.'
      ],
      result:
        'An expert task becomes possible for someone who does not know every rule, and stale translations no longer go unnoticed.',
      shows:
        "AI shifts a developer's value rather than removing it: here, the value lies in the structured business rules and in judging the output.",
      flowTitle: 'From a photo to an XML file',
      flow: ['Photo of the gate', 'Rough description', 'Business rules (Claude skill)', 'Valid XML'],
      flow2Title: 'Keeping FIM translations in sync',
      flow2: ['FIM file changes', 'The agent compares', 'Re-translated Java file', 'I test, then merge']
    }
  },
  {
    slug: 'izicello',
    period: '2024 – 2026',
    company: 'Tschoeppe',
    stack: ['Laravel', 'Tailwind', 'GSAP', 'Docker'],
    fr: {
      title: 'Izicello, le ticketing interne',
      kicker: 'Application web, Laravel',
      summary:
        "Un point d'entrée unique pour les demandes des services et les rapports de bug des clients, conçu et développé de A à Z.",
      context:
        "Les demandes des services étaient dispersées, difficiles à suivre et à prioriser. Il fallait un point d'entrée unique, y compris pour les rapports de bug des clients.",
      did: [
        "Conception et développement complets de l'outil, en Laravel, Tailwind et GSAP, déployé avec Docker.",
        'Côté équipes : chaque service dépose ses demandes au même endroit et suit leur avancement.',
        'Côté clients : une page web transforme chaque rapport de bug en ticket.'
      ],
      result: 'Les demandes internes et les bugs des clients sont centralisés et suivis au même endroit.',
      shows: 'Construire un produit complet pour plusieurs types d’utilisateurs, et l’intégrer au reste du système.',
      flowTitle: "D'où viennent les tickets",
      flow: ['Demande d’un service', 'Rapport de bug client (page web)', 'Ticket Izicello', 'Suivi de l’avancement']
    },
    en: {
      title: 'Izicello, internal ticketing',
      kicker: 'Web application, Laravel',
      summary:
        'A single entry point for internal requests and customer bug reports, designed and built from scratch.',
      context:
        'Requests from departments were scattered, hard to track and to prioritise. The company needed a single entry point, including for customer bug reports.',
      did: [
        'Designed and built the whole tool with Laravel, Tailwind and GSAP, deployed with Docker.',
        'For staff: every department files its requests in one place and follows their progress.',
        'For customers: a web page turns each bug report into a ticket.'
      ],
      result: 'Internal requests and customer bugs are now collected and tracked in one place.',
      shows: 'Building a complete product for several kinds of users, and fitting it into the rest of the system.',
      flowTitle: 'Where tickets come from',
      flow: ['Request from a department', 'Customer bug report (web page)', 'Izicello ticket', 'Progress tracking']
    }
  },
  {
    slug: 'supervision',
    period: '2024 – 2026',
    company: 'Tschoeppe',
    stack: ['Python', 'Flask', 'Services Windows'],
    fr: {
      title: 'La supervision des serveurs',
      kicker: 'Infrastructure, Python',
      summary: "Voir la panne avant l'utilisateur : un agent sur chaque serveur, un collecteur, un tableau de bord.",
      context:
        "Une panne de serveur, on l'apprenait par l'appel d'un utilisateur. L'objectif : la voir avant lui.",
      did: [
        "Un agent Python sur chaque serveur remonte son état. Sous Windows, il tourne comme un vrai service.",
        'Une API Flask collecte les mesures en continu.',
        'Un tableau de bord donne une vue unique sur la santé de tout le parc.'
      ],
      result: '100 % des serveurs de l’entreprise sont équipés et supervisés.',
      shows: 'Passer du développement à l’infrastructure, et penser en système plutôt qu’en écran.',
      flowTitle: "L'architecture",
      flow: ['Agent Python sur chaque serveur', 'API Flask (collecteur)', 'Tableau de bord du parc']
    },
    en: {
      title: 'Server monitoring',
      kicker: 'Infrastructure, Python',
      summary: 'Spot an outage before users do: an agent on each server, a collector, a dashboard.',
      context: 'Server outages were discovered when a user called. The goal: see them first.',
      did: [
        'A Python agent on each server reports its state. On Windows, it runs as a proper service.',
        'A Flask API collects the measurements continuously.',
        'A dashboard gives a single view of the health of every server.'
      ],
      result: "100% of the company's servers are equipped and monitored.",
      shows: 'Moving from development to infrastructure, and thinking in systems rather than screens.',
      flowTitle: 'The architecture',
      flow: ['Python agent on each server', 'Flask API (collector)', 'Fleet dashboard']
    }
  },
  {
    slug: 'e-commerce',
    period: '2022 – 2024',
    company: 'DGS Création',
    stack: ['PrestaShop', 'WooCommerce', 'WordPress', 'Stripe', 'Symfony'],
    image: { src: 'img/uberti.webp', width: 1400, height: 668 },
    fr: {
      title: 'Boutiques et marketplace',
      kicker: 'E-commerce, agence web',
      summary:
        "Des boutiques PrestaShop et WooCommerce, une marketplace multi-vendeurs, et des sites vitrines livrés en une semaine au lieu de trois ou quatre.",
      imageAlt: "Capture de la page d'accueil du site Uberti.shop.",
      context:
        "En alternance chez DGS Création, une agence web de Mulhouse : des projets variés, des délais courts, et des clients qui doivent pouvoir modifier leur site eux-mêmes.",
      did: [
        '1 envie 1 vin (PrestaShop) : la boutique complète à partir de la maquette, avec un thème sur mesure, des modules personnalisés et des animations.',
        'Une marketplace multi-vendeurs sous WooCommerce : espace vendeur, paiement partagé entre vendeur et commission via Stripe, livraison et click & collect.',
        'Des sites vitrines WordPress avec thème sur mesure, sans constructeur de pages, entièrement modifiables par le client (ACF, custom post types, blocs réutilisables).',
        'Des applications sur mesure avec Symfony.'
      ],
      result:
        "Le délai de livraison d'un site vitrine est passé de trois ou quatre semaines à une seule.",
      shows:
        "Une leçon aussi : sur la marketplace, la capacité du serveur nous a obligés à désactiver des fonctions vendeurs. Répondre vite a un prix, la dette technique, et je l'ai appris sur le terrain.",
      flowTitle: "Un achat sur la marketplace",
      flow: ['Panier multi-vendeurs', 'Paiement Stripe', 'Part vendeur et commission', 'Livraison ou click & collect']
    },
    en: {
      title: 'Online shops and a marketplace',
      kicker: 'E-commerce, web agency',
      summary:
        'PrestaShop and WooCommerce shops, a multi-vendor marketplace, and brochure sites delivered in one week instead of three or four.',
      imageAlt: 'Screenshot of the Uberti.shop home page.',
      context:
        'As a work-study developer at DGS Création, a web agency in Mulhouse: varied projects, short deadlines, and clients who need to edit their own site.',
      did: [
        '1 envie 1 vin (PrestaShop): the full shop from the mock-up, with a custom theme, custom modules and animations.',
        'A multi-vendor marketplace on WooCommerce: vendor area, split payment between vendor and commission with Stripe, delivery and click & collect.',
        'WordPress brochure sites with custom themes, no page builder, fully editable by the client (ACF, custom post types, reusable blocks).',
        'Custom applications built with Symfony.'
      ],
      result: 'Delivering a brochure site went from three or four weeks down to one.',
      shows:
        'A lesson too: on the marketplace, server capacity forced us to switch off some vendor features. Moving fast has a price, technical debt, and I learned it first-hand.',
      flowTitle: 'A purchase on the marketplace',
      flow: ['Multi-vendor cart', 'Stripe payment', 'Vendor share and commission', 'Delivery or click & collect']
    }
  },
  {
    slug: 'gpao',
    period: '2021 – 2022',
    company: 'Interpane',
    stack: ['PHP 8', 'Twig', 'MySQL', 'Informix', 'Chart.js', 'FPDF'],
    fr: {
      title: 'La GPAO d’Interpane, réécrite',
      kicker: 'Logiciel de production, PHP',
      summary:
        "Une application de gestion de production de 2002, en PHP 3, réécrite en PHP 8. J'étais le seul développeur.",
      context:
        "La GPAO intranet d'Interpane Hoerdt datait de 2002 et tournait en PHP 3. Le changement d'ERP, en février 2022, a été l'occasion de la moderniser. J'étais seul développeur, en deuxième année de DUT.",
      did: [
        'Réécriture complète en PHP 8 et Twig, avec une architecture claire : requêtes, gabarits et ressources séparés.',
        "Récupération des données de l'ERP Informix via ODBC, injectées dans MySQL.",
        'Tableaux triables (DataTables), graphiques (Chart.js) avec une redirection au clic que la librairie ne proposait pas.',
        'Éditions PDF (FPDF), avec une fonction maison pour y dessiner des graphiques.',
        'Droits d’accès revus : les horaires des salariés ne sont plus visibles par tous.'
      ],
      result: 'Environ 150 pages réécrites : 85 à 90 % développées, et 4 modules finalisés sur 10.',
      shows:
        "J'avais sous-estimé la charge, et la documentation est arrivée trop tard. Depuis, je découpe en Kanban et j'écris la documentation au fil du développement.",
      flowTitle: 'Le chemin des données',
      flow: ['ERP Informix', 'ODBC', 'MySQL', 'Application PHP 8 et Twig', 'Tableaux, graphiques, PDF']
    },
    en: {
      title: 'Rewriting Interpane’s production software',
      kicker: 'Manufacturing software, PHP',
      summary: 'A production-management application from 2002, in PHP 3, rewritten in PHP 8. I was the only developer.',
      context:
        "Interpane Hoerdt's intranet production software dated from 2002 and ran on PHP 3. A new ERP in February 2022 was the chance to modernise it. I was the only developer, in my second year of university.",
      did: [
        'Full rewrite in PHP 8 and Twig, with a clear structure: queries, templates and assets kept apart.',
        'Pulled data from the Informix ERP through ODBC and loaded it into MySQL.',
        'Sortable tables (DataTables) and charts (Chart.js), with click-through navigation the library did not offer.',
        'PDF reports (FPDF), with a home-made function to draw charts inside them.',
        "Reworked access rights: employees' working hours are no longer visible to everyone."
      ],
      result: 'About 150 pages rewritten: 85 to 90% built, and 4 of 10 modules finished.',
      shows:
        'I underestimated the workload, and the documentation came too late. Since then, I plan with Kanban and write documentation as I go.',
      flowTitle: 'How the data flows',
      flow: ['Informix ERP', 'ODBC', 'MySQL', 'PHP 8 and Twig app', 'Tables, charts, PDFs']
    }
  }
]

export const findProject = (slug) => projects.find((p) => p.slug === slug)
