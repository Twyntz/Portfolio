// Textes du site (hors fiches projets). Source : CV de décembre 2026 et soutenance de Mastère.

export const site = {
  fr: {
    meta: {
      title: 'Téo Ulgen · Développeur fullstack',
      description:
        "Téo Ulgen, développeur fullstack et ingénieur logiciel à Strasbourg : PHP et Laravel, Java, e-commerce et IA générative. Disponible immédiatement."
    },
    skip: 'Aller au contenu',
    nav: { work: 'Projets', path: 'Parcours', contact: 'Contact', cv: 'CV (PDF)', lang: 'English', langShort: 'EN', home: 'Accueil' },
    cover: {
      title: ['Logiciels', 'utiles.'],
      lede:
        "Je suis Téo Ulgen, développeur fullstack. Je conçois des outils métier de bout en bout, de l'analyse du besoin au déploiement, et j'y intègre l'IA générative quand elle apporte une vraie valeur.",
      status: 'Strasbourg · disponible immédiatement',
      ctaWork: 'Lire les projets',
      ctaCv: 'Télécharger le CV (PDF)'
    },
    featured: { label: 'À la une', read: 'Lire le cas Tlive' },
    index: { label: 'Sommaire', read: 'Lire' },
    facts: {
      label: 'Les faits',
      items: [
        { value: '100 %', text: 'des serveurs de Tschoeppe supervisés par l’agent Python que j’ai écrit.' },
        { value: '1 semaine', text: 'pour livrer un site vitrine chez DGS Création, au lieu de trois ou quatre.' },
        { value: '~150 pages', text: 'de gestion de production réécrites de PHP 3 à PHP 8, en seul développeur.' }
      ]
    },
    portrait: {
      label: 'Portrait',
      photoAlt: 'Portrait de Téo Ulgen',
      paragraphs: [
        "Cinq ans d'expérience, en alternance puis en CDI, en agence web puis dans l'industrie. Diplômé d'un Mastère Expert en ingénierie du logiciel.",
        "Mon fil rouge : traduire un besoin métier en logiciel, arbitrer entre les solutions, et garantir que l'outil tient dans la durée. Je commence toujours par regarder comment les gens travaillent vraiment."
      ],
      quote:
        "L'IA déplace la valeur du développeur, elle ne la supprime pas. Comprendre le besoin, concevoir, arbitrer et juger le résultat deviennent déterminants.",
      quoteSource: 'Extrait de ma soutenance de Mastère'
    },
    path: {
      label: 'Parcours',
      workTitle: 'Expérience',
      schoolTitle: 'Formation',
      work: [
        { years: '2024 – 2026', role: 'Chargé de développement informatique', place: 'Tschoeppe (Groupe Synergie Développement), Hoerdt', note: 'Alternance, puis CDI' },
        { years: '2022 – 2024', role: 'Développeur web', place: 'DGS Création, Mulhouse', note: 'Alternance' },
        { years: '2021 – 2022', role: 'Développeur web', place: 'Interpane, Hoerdt', note: 'Alternance' }
      ],
      school: [
        { years: '2023 – 2025', role: 'Mastère Expert en ingénierie du logiciel', place: 'ISCOD', note: 'Diplômé en 2026' },
        { years: '2022 – 2023', role: 'Licence pro Développement web et conception d’interface', place: 'IUT de Haguenau', note: '' },
        { years: '2020 – 2022', role: 'DUT Métiers du multimédia et de l’internet', place: 'IUT de Haguenau', note: '' }
      ]
    },
    tools: {
      label: 'Boîte à outils',
      groups: [
        { name: 'Langages', items: ['PHP', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'Python', 'HTML et CSS (Sass)'] },
        { name: 'Frameworks et CMS', items: ['Laravel', 'Symfony', 'Twig', 'Tailwind CSS', 'WordPress et WooCommerce', 'PrestaShop', 'Flask', 'GSAP', 'Vue 3 (ce site)'] },
        { name: 'IA générative', items: ['Claude : skills, prompt engineering, multimodal', 'Intégration dans des outils métier'] },
        { name: 'Données', items: ['SQL Server (procédures stockées)', 'MySQL', 'H2', 'Informix via ODBC'] },
        { name: 'Infra et outils', items: ['Docker', 'Apache', 'Git', 'Supervision de serveurs', 'Microsoft 365 et Teams'] },
        { name: 'Méthode', items: ['Analyse du besoin', 'Kanban', 'Documentation technique'] },
        { name: 'Langues', items: ['Français', 'Anglais B1', 'Allemand A2'] }
      ]
    },
    contact: {
      label: 'Contact',
      title: 'Écrire à Téo',
      text: 'Un poste, une mission, une question sur un projet : je réponds par mail.',
      linkedin: 'LinkedIn',
      github: 'GitHub'
    },
    footer: {
      colophon: 'Composé en Playfair Display, Source Serif 4 et JetBrains Mono. Développé avec Vue 3, Vite et GSAP.',
      source: 'Code source sur GitHub'
    },
    project: {
      back: 'Retour au sommaire',
      context: 'Le contexte',
      did: 'Ce que j’ai fait',
      result: 'Le résultat',
      shows: 'Ce que ça montre',
      stack: 'Outils',
      period: 'Période',
      company: 'Chez',
      next: 'Projet suivant',
      prev: 'Projet précédent'
    },
    notFound: {
      title: 'Page introuvable',
      text: "Cette page n'existe pas, ou plus. Le sommaire, lui, est toujours là.",
      back: 'Revenir au sommaire'
    }
  },
  en: {
    meta: {
      title: 'Téo Ulgen · Full-stack developer',
      description:
        'Téo Ulgen, full-stack developer and software engineer in Strasbourg, France: PHP and Laravel, Java, e-commerce and generative AI. Available now.'
    },
    skip: 'Skip to content',
    nav: { work: 'Work', path: 'Background', contact: 'Contact', cv: 'CV (PDF, French)', lang: 'Français', langShort: 'FR', home: 'Home' },
    cover: {
      title: ['Useful', 'software.'],
      lede:
        "I'm Téo Ulgen, a full-stack developer. I build business tools end to end, from understanding the need to deployment, and I add generative AI where it genuinely helps.",
      status: 'Strasbourg, France · available now',
      ctaWork: 'Read the work',
      ctaCv: 'Download my CV (PDF, French)'
    },
    featured: { label: 'Featured', read: 'Read the Tlive case' },
    index: { label: 'Contents', read: 'Read' },
    facts: {
      label: 'The facts',
      items: [
        { value: '100%', text: "of Tschoeppe's servers monitored by the Python agent I wrote." },
        { value: '1 week', text: 'to deliver a brochure site at DGS Création, down from three or four.' },
        { value: '~150 pages', text: 'of production software rewritten from PHP 3 to PHP 8, as the only developer.' }
      ]
    },
    portrait: {
      label: 'Portrait',
      photoAlt: 'Portrait of Téo Ulgen',
      paragraphs: [
        "Five years of experience, first as a work-study student, then full-time, in a web agency and then in manufacturing. I hold a master's degree in software engineering.",
        'What I do best: turn a business need into software, weigh the options, and make sure the tool holds up over time. I always start by watching how people actually work.'
      ],
      quote:
        "AI shifts a developer's value, it doesn't remove it. Understanding the need, designing, weighing options and judging the result become what matters.",
      quoteSource: "From my master's thesis defence"
    },
    path: {
      label: 'Background',
      workTitle: 'Experience',
      schoolTitle: 'Education',
      work: [
        { years: '2024 – 2026', role: 'Software developer', place: 'Tschoeppe (Groupe Synergie Développement), Hoerdt', note: 'Work-study, then permanent contract' },
        { years: '2022 – 2024', role: 'Web developer', place: 'DGS Création, Mulhouse', note: 'Work-study' },
        { years: '2021 – 2022', role: 'Web developer', place: 'Interpane, Hoerdt', note: 'Work-study' }
      ],
      school: [
        { years: '2023 – 2025', role: "Master's degree, software engineering", place: 'ISCOD', note: 'Graduated 2026' },
        { years: '2022 – 2023', role: "Bachelor's degree, web development and interface design", place: 'IUT de Haguenau', note: '' },
        { years: '2020 – 2022', role: 'Two-year degree, multimedia and internet', place: 'IUT de Haguenau', note: '' }
      ]
    },
    tools: {
      label: 'Toolbox',
      groups: [
        { name: 'Languages', items: ['PHP', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'Python', 'HTML and CSS (Sass)'] },
        { name: 'Frameworks and CMS', items: ['Laravel', 'Symfony', 'Twig', 'Tailwind CSS', 'WordPress and WooCommerce', 'PrestaShop', 'Flask', 'GSAP', 'Vue 3 (this site)'] },
        { name: 'Generative AI', items: ['Claude: skills, prompt engineering, multimodal', 'Integration into business tools'] },
        { name: 'Data', items: ['SQL Server (stored procedures)', 'MySQL', 'H2', 'Informix via ODBC'] },
        { name: 'Infrastructure and tools', items: ['Docker', 'Apache', 'Git', 'Server monitoring', 'Microsoft 365 and Teams'] },
        { name: 'Method', items: ['Requirements analysis', 'Kanban', 'Technical documentation'] },
        { name: 'Languages spoken', items: ['French (native)', 'English B1', 'German A2'] }
      ]
    },
    contact: {
      label: 'Contact',
      title: 'Write to Téo',
      text: 'A role, a contract, a question about a project: I reply by email.',
      linkedin: 'LinkedIn',
      github: 'GitHub'
    },
    footer: {
      colophon: 'Set in Playfair Display, Source Serif 4 and JetBrains Mono. Built with Vue 3, Vite and GSAP.',
      source: 'Source code on GitHub'
    },
    project: {
      back: 'Back to contents',
      context: 'Context',
      did: 'What I did',
      result: 'Result',
      shows: 'What it shows',
      stack: 'Tools',
      period: 'Period',
      company: 'At',
      next: 'Next project',
      prev: 'Previous project'
    },
    notFound: {
      title: 'Page not found',
      text: 'This page does not exist, or no longer does. The contents page is still here.',
      back: 'Back to contents'
    }
  }
}

export const links = {
  email: 'teoulgen.pro@gmail.com',
  linkedin: 'https://www.linkedin.com/in/t%C3%A9o-ulgen-25b677203/',
  github: 'https://github.com/Twyntz',
  source: 'https://github.com/Twyntz/Portfolio',
  cv: 'cv/CV-Teo-Ulgen-Developpeur-Fullstack.pdf'
}
