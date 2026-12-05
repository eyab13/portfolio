/* ==========================================================
   ALL YOUR TEXT LIVES HERE.
   Edit the values below, save, refresh the page. No other file
   needs to change for text edits. Keep the quotes and commas.
   ========================================================== */

window.SITE = {
  name: "Eya Ben Della",
  email: "eyabendanna@gmail.com",
  phone: "21650997923",              // digits only, with country code ("" hides it)
  whatsapp: "21693367929",           // digits only, with country code ("" hides it)
  showNumbers: true,                 // true = display the numbers on the page
  linkedin: "https://www.linkedin.com/in/eya-ben-della-7b95351ba",
  github: "",                        // optional, hidden while empty
  photo: "assets/img/eya.jpg",
  cv: { en: "assets/cv/Eya-Ben-Della-CV-EN.pdf", fr: "assets/cv/Eya-Ben-Della-CV-FR.pdf" }
};

window.I18N = {
  /* ------------------------------------------------------------------ */
  en: {
    meta: {
      title: "Eya Ben Della | Digital solutions, MES and LIMS Technical Project Manager",
      description: "Technical Project Manager who helps you digitalise your work, solve your problems and turn them into digital solutions that help you grow in an AI world. MES, QMES and LIMS delivery across 5+ countries. Open to contracts in Dubai and the UAE."
    },
    nav: { about: "About", work: "Work", experience: "Experience", ai: "AI", skills: "Skills", contact: "Contact", skip: "Skip to content", menu: "Menu" },
    hero: {
      title: "An expert who helps you digitalise your work, solve your problems and turn them into digital solutions that help you grow in an AI world.",
      lead: "I'm Eya, a Technical Project Manager and former full-stack developer. 4+ years delivering MES and LIMS platforms, connecting them with ERP and making sure they follow ISO standards, for national and international large-scale clients in the manufacturing, food and pharmaceutical industries in 5+ countries.",
      availability: "Based in Tunisia, open to relocate, open to work remotely.",
      ctaWork: "See my work",
      ctaContact: "Get in touch",
      ctaCv: "Download CV"
    },
    board: {
      title: "Where my systems run",
      cols: { site: "Site", client: "Clients", system: "System" },
      status: "Deployed",
      rows: [
        { site: "Tunisia", client: "A major regional FMCG producer, national automotive manufacturing units, an industrial electrical manufacturing client", system: "QMES (MES)" },
        { site: "Tunisia", client: "A premier dry-food manufacturer, an agri-food technical institute, regional pharmaceutical producers", system: "QLABO (LIMS)" },
        { site: "France", client: "International automotive client", system: "QMES (MES)" },
        { site: "China", client: "International automotive client", system: "QMES (MES)" },
        { site: "Mexico", client: "International automotive client", system: "QMES (MES)" },
        { site: "India", client: "International automotive client", system: "QMES (MES)" }
      ],
      note: "Customer-facing deployments I have conceived, delivered, supported and supervised."
    },
    about: {
      title: "About",
      p1: "I started as a full-stack developer and grew into a decision-making role as a technical project manager. I detect issues, translate clients' needs into effective solutions and bring my team together to deliver more efficiently and effectively.",
      p2: "Today I run projects end to end. I gather requirements, turn them into technical plans, coordinate a team of 10+, and stay with the client through deployment and support. I work in Arabic, French, English and Spanish with clients in Europe, Africa, Asia and Latin America.",
      factsTitle: "At a glance",
      facts: [
        ["Current role", "Technical Project Manager, BQUBE ITS"],
        ["Experience", "4+ years in industrial software delivery"],
        ["Focus", "MES / QMES, LIMS / QLABO, ERP integration, Industry 4.0, AI proficiency and automation, Customer success and engagement"],
        ["Education", "Bachelor in Computer Science Engineering and Information Systems, Faculty of Sciences of Tunis"],
        ["Languages", "Arabic (native), French (C1), English (C1), Spanish (conversational)"],
        ["Location", "Tunisia, open to relocate, open to work remotely"]
      ],
      photoAlt: "Portrait of Eya Ben Della"
    },
    strengths: {
      title: "What I bring",
      lead: "The qualities that will help take your team and your company to the next level.",
      items: [
        ["Leadership", "I started my leadership journey early, as a team leader in AIESEC. Today I make an impact with my professional team of 10+ members and interns."],
        ["Organisation", "Structured task allocation, clear priorities and early removal of blockers took our average task delivery time from 3–7 days to 1–3 days."],
        ["Business development", "I spot new opportunities inside client accounts. One partnership of 4+ years led to 9 additional opportunities, and I identified the QLABO to QMES integration and a customer portal project."],
        ["Client engagement", "I listen first and stay close to the client. That is how we reached 95% client satisfaction, with delivery issues resolved within 24 hours."],
        ["Solution oriented", "I focus on fixes, not just problems: I detect the issue early, find the root cause and propose a solution that works."],
        ["Digitalisation specialist", "I find out what the client struggles with every day, then turn those problems into digital solutions that make daily work easier."]
      ]
    },
    results: {
      title: "Results I can point to",
      lead: "Figures from my delivery work at BQUBE ITS.",
      items: [
        ["95%", "client satisfaction across 8 national and 4 international manufacturing clients, with delivery issues resolved within 24 hours."],
        ["1–3 days", "average task delivery time, down from 3–7 days, through structured allocation and removing blockers early."],
        ["83%", "fewer recurring incidents over 3 months across 7 client projects, using shared incident documentation and tracking."],
        ["100,000+", "daily production events and quality KPIs processed by the dashboards I built."],
        ["9", "additional business opportunities that grew out of one client partnership lasting 4+ years."],
        ["75%", "lower scrap rate at a national automotive unit after real-time weight checks and automated production tracking."],
        ["85%", "alignment between what I deliver and the client's contract and actual needs."],
        ["80%", "faster problem resolution, from gathering needs accurately and delivering solutions that work."]
      ]
    },
    ai: {
      title: "Working with AI",
      lead: "AI is part of how I design and deliver, and I use it with care.",
      items: [
        ["Automate day-to-day project ops", "I automate recurring project tasks such as follow-ups, tracking and reporting, so the team spends its time on delivery."],
        ["Use AI agents to code with thorough prompts", "I brief AI agents such as Claude with thorough prompts to produce code, mockups and architecture, then refine the output."],
        ["Status reports and translation", "AI drafts my status reports and translates them between English, French, Arabic and Spanish, so every stakeholder gets the update in their language."],
        ["Risk and dependency signals", "AI helps me surface risks and dependencies across projects early, so I can act before they turn into delays."]
      ],
      processTitle: "How a prompt becomes a better result",
      steps: [
        ["Brief", "I write a detailed prompt covering the client's problem, the users, the constraints and the output I expect."],
        ["Draft", "Claude produces a first mockup, piece of code or architecture."],
        ["Refine", "I review it, rewrite the prompt and improve the result until it is clearer, better and fit for the client."]
      ]
    },
    diagram: {
      title: "How the pieces fit",
      caption: "A simplified view of the integrations I deliver. It is not specific to any one client.",
      floor: ["Shop floor", "Machines, sensors and operators"],
      mes: ["QMES (MES)", "Traceability, quality control, SPC, dashboards"],
      erp: ["ERP", "SRA ERP, Sage"],
      lims: ["QLABO (LIMS)", "Laboratory workflow, analyses, inventory. Shares data with QMES."],
      portal: ["Customer portal", "Customer-facing web portal"],
      out: ["KPI dashboards and alerts", "Daily and weekly reports, critical alerts"],
      api: "REST API",
      sync: "Shared data"
    },
    work: {
      title: "Selected work",
      lead: "Industrial and laboratory digitalisation projects. Select a row to read the details.",
      filters: { all: "All", mes: "MES", lims: "LIMS", integration: "Integration", discovery: "Scoping" },
      projects: [
        {
          id: "food", tags: ["mes"], client: "A major regional FMCG producer", period: "2024 to present",
          title: "QMES and micro-stop tracking for a large food plant",
          summary: "Quality control and production closing flows digitalised for a large food manufacturing site, validated with international auditors.",
          points: [
            "Ran the initial business and technical requirements analysis to set implementation priorities.",
            "Contributed to the design and development of the Micro-Stop project alongside the QMES rollout.",
            "Delivered real-time data integrity and consistency reports covering discrepancies, scrap, defects and micro-stoppages.",
            "Coordinated solution validation and audit activities with international auditors.",
            "Identified and developed a new opportunity to integrate QLABO (LIMS) with QMES (MES).",
            "Planned the rollout, managed scope and risks, and reported progress to stakeholders."
          ]
        },
        {
          id: "drylab", tags: ["lims"], client: "A premier Tunisian dry-food manufacturer", period: "2022 to present",
          title: "End-to-end LIMS for a manufacturer's laboratory",
          summary: "A LIMS covering the full analytical workflow, with a client partnership now past four years.",
          points: [
            "Led design, development and implementation of a LIMS aligned with ISO standards and quality objectives.",
            "Coordinated implementation, client support and post-deployment follow-up.",
            "Maintained a 4+ year partnership that led to 9 additional business opportunities.",
            "Owned the delivery plan and client communication, and the support after go-live."
          ]
        },
        {
          id: "tti", tags: ["mes", "integration"], client: "Industrial Electrical Manufacturing Client", period: "2025 to present",
          title: "MES with ERP integration (SRA ERP and Sage)",
          summary: "A manufacturing execution system connected by REST APIs to the company's ERP and accounting systems.",
          points: [
            "Implemented an MES to digitalise and streamline manufacturing operations.",
            "Designed and built REST API integrations between the MES, SRA ERP and Sage for automated data exchange.",
            "Coordinated technical implementation to keep connected applications consistent and interoperable.",
            "Managed scope, timeline and technical dependencies between the MES and ERP sides."
          ]
        },
        {
          id: "intl", tags: ["mes"], client: "International automotive clients: Mexico, India, France, China", period: "2023 to present",
          title: "International QMES deployments",
          summary: "QMES rolled out across four countries in multilingual environments.",
          points: [
            "Supported deployment of production traceability, quality control, SPC, user-rights management, dashboards and reporting modules.",
            "Coordinated international stakeholders, technical teams and deployment activities.",
            "Managed operational follow-up and ERP/MES integration alongside production needs.",
            "Planned deployments and kept stakeholders aligned across four countries."
          ]
        },
        {
          id: "institute", tags: ["lims", "integration"], client: "A premier agri-food technical institute, funded by GIZ Tunisia", period: "2025 to 2026",
          title: "Laboratory digitalisation and customer portal",
          summary: "A LIMS covering inventory, goods reception and analysis, plus a customer-facing web portal.",
          points: [
            "Led delivery from scoping and requirements through development, testing, deployment and support.",
            "Translated client needs into technical steps for connecting the customer portal to QLABO (LIMS).",
            "Designed automated reporting and notification flows for operational KPIs, daily lab statistics and critical system alerts.",
            "Identified and initiated the new opportunity to build the portal.",
            "Coordinated project management, development teams and client stakeholders on needs, priorities, dependencies and milestones."
          ]
        },
        {
          id: "pharma", tags: ["discovery"], client: "An established regional pharmaceutical producer", period: "2026",
          title: "Pharmaceutical manufacturing digitalisation",
          summary: "Scoping a digitalisation programme for a pharmaceutical manufacturer, aligned with European Pharmacopoeia requirements.",
          points: [
            "Led project scoping and requirements gathering.",
            "Coordinated client stakeholders and technical teams to map existing processes and agree implementation priorities.",
            "Translated operational and regulatory requirements into structured technical requirements and project objectives.",
            "Defined project scope, objectives and a first delivery roadmap."
          ]
        },
        {
          id: "defects", tags: ["mes"], client: "National automotive manufacturing unit", period: "2022 to present",
          title: "Production and defect tracking",
          summary: "A weight-based micro-part counting mechanism with real-time verification.",
          points: [
            "Designed and developed, with the technical team, a weight-based counting mechanism with real-time checks and feedback loops.",
            "Reached a 75% reduction in scrap rate through tighter real-time control and automated production tracking.",
            "Coordinated the team and client feedback through each release."
          ]
        },
        {
          id: "dash", tags: ["mes"], client: "National automotive manufacturing unit", period: "2022 to present",
          title: "Production performance dashboards",
          summary: "Plant-wide visibility into production, quality and traceability.",
          points: [
            "Designed and deployed operational dashboards for production performance, quality indicators and traceability.",
            "Automated daily and weekly reports so teams get the numbers they need to protect quality.",
            "Provided technical support during quality audits.",
            "Kept stakeholders informed with regular progress and quality reporting."
          ]
        },
        {
          id: "varat", tags: ["mes"], client: "National automotive manufacturing unit", period: "",
          title: "MES solution for an automotive plant",
          summary: "A QMES solution delivered as part of my national manufacturing portfolio.",
          points: [
            "Delivered an MES solution for the plant.",
            "Managed the delivery plan and the link between the client and the development team."
          ]
        },
        {
          id: "pharma2", tags: ["discovery"], client: "An established regional pharmaceutical producer", period: "2026",
          title: "Project initiation",
          summary: "Early-stage assessment of a new pharmaceutical project.",
          points: [
            "Contributed to initiating and assessing the opportunity.",
            "Took part in budgeting and resource allocation to set initial requirements."
          ]
        }
      ]
    },
    experience: {
      title: "Experience",
      roles: [
        {
          title: "Technical Project Manager", company: "BQUBE ITS", period: "Nov 2025 to present",
          points: [
            "Lead end-to-end delivery of 5+ complex QLABO (LIMS) and QMES (MES) solutions for manufacturers, food laboratories and the pharmaceutical industry, from scoping through deployment and support.",
            "Manage 8 national and 4 international manufacturing clients at a 95% satisfaction rate, resolving delivery issues within 24 hours.",
            "Act as the technical link between international clients, product owners, development teams and stakeholders, aligning scope, priorities, dependencies and risks.",
            "Coordinate a technical team of 10+ people, balancing workload against project priorities and timelines.",
            "Cut average task delivery time from 3–7 days to 1–3 days (about 60% faster) with structured allocation, early blocker removal and AI-assisted coding and testing.",
            "Reduced recurring incidents by 83% over 3 months across 7 client projects through cross-client incident documentation and corrective-action follow-up.",
            "Built KPI dashboards and automated reporting for 9 clients, cutting manual reporting from 12–48 hours to 5–15 minutes a day.",
            "Manage multi-project roadmaps, SLA performance, escalations and root-cause analysis.",
            "Manage deployment readiness, knowledge transfer and post-deployment support to protect business continuity."
          ]
        },
        {
          title: "Technical Lead and Full-Stack Developer", company: "BQUBE ITS", period: "Jun 2022 to Oct 2025",
          points: [
            "Delivered and supported scalable QLABO (LIMS) and QMES (MES) applications for industrial clients across 5+ countries and 4 languages.",
            "Took the technical lead across the application lifecycle, from needs analysis and design to deployment and production support.",
            "Designed and built REST APIs and system integrations connecting business applications and operational systems.",
            "Built operational dashboards processing and visualising 100,000+ daily production events and quality KPIs.",
            "Translated business needs into technical solutions, implementation plans and development priorities.",
            "Led technical troubleshooting, production releases and resolution of application and integration issues.",
            "Improved deployment efficiency by up to 70% through stronger technical planning, solution standardisation and proactive problem resolution."
          ]
        },
        {
          title: "End-of-Study Intern", company: "BQUBE ITS", period: "Feb 2022 to Jun 2022",
          points: ["Completed the graduation internship that led to a full-time position in June 2022.", "Built a PWA solution that helps agriculture clients track and operate their day-to-day work online and offline, for fieldwork."]
        },
        {
          title: "UI/UX Developer Intern", company: "DIGID", period: "Jul 2021 to Sep 2021",
          points: ["Designed and built user interfaces as a UI/UX developer during a summer internship.", "Rebuilt a personal website according to the client's needs."]
        }
      ]
    },
    skills: {
      title: "Skills",
      groups: [
        ["Project delivery", "Lifecycle coordination, requirements gathering, scope and planning, sprint reviews, backlog prioritisation, risk and dependency management, stakeholder communication, UAT, deployment, operational handover, documentation and reporting, AI workflow leadership"],
        ["Engineering", "PHP, Python, TypeScript, JavaScript, Angular, React, Java, HTML5, CSS3, Bootstrap, DevExtreme, UI/UX, REST and SOAP APIs, JWT, Microservices, Event-driven systems, IoT data integration, PWA"],
        ["AI and automation", "Vibe coding, AI-assisted coding and testing, prompt engineering, Claude, UI/UX mockups, solution architecture, n8n"],
        ["Data", "PostgreSQL, MongoDB, SQL, query optimisation, data modelling, schema design, ORM, data synchronisation"],
        ["Industrial systems", "QMES (MES), QLABO (LIMS), ERP/MES integration, production traceability, quality management, laboratory workflows"],
        ["Tools and methods", "Jira, Confluence, Notion, Slack, Microsoft Teams, Power BI, Grafana, GLPI, Excel, Agile, Scrum, SAFe, Kanban, Waterfall"],
        ["Working style", "Leadership and team coordination, root-cause analysis, cross-cultural communication, stakeholder management, ownership, prioritisation"]
      ]
    },
    more: {
      title: "Education and community",
      education: { title: "Education", items: [["Bachelor in Computer Science Engineering and Information Systems", "Faculty of Sciences of Tunis, 2019 to 2022"]] },
      certs: { title: "Certifications", items: [["SAFe (Scaled Agile Framework) training", "PFI Consulting, 2023"], ["Scrum coaching and framework implementation", "PFI Consulting, 2023"], ["AI prompting certification", "1 Million Prompters, 2026"]] },
      community: { title: "Community", items: [["Talent Acquisition Specialist and Recruiter", "WYSE 2.0, Women and Youth Sustainable Employment, Tunis, 2026"], ["Team Leader, AIESEC in Tunisia", "Joined in January 2020, promoted to team leader in 2021 and 2022"], ["AIESEC in Finland", "2021"]] }
    },
    personal: {
      title: "Get to know me",
      lead: "A little about who I am outside of work. Hover over or tap a card to read more.",
      items: [
        ["Community Philanthropy", "Volunteering and organizing local initiatives to drive positive community impact."],
        ["Fitness & Equestrianism", "Strength training, cardio conditioning, and occasional horseback riding."],
        ["Reading", "Avid reader of psychological thrillers and contemporary fiction (favorite authors include Freida McFadden, Colleen Hoover, and Alex Michaelides)."],
        ["Culinary Arts", "Exploring diverse cuisines and home cooking."],
        ["Freelance Instructor & Workshop Facilitator", "2020 to 2022. Delivered tailored training sessions in English communication, Canva graphic design, leadership, and team management."]
      ]
    },
    contact: {
      title1: "Hiring for your team?", title2: "I'd love to connect.",
      lead: "I'm looking for contract roles in Dubai and the UAE, and I'm happy to start remotely from Tunisia. Send me a message and I'll reply within a day.",
      email: "Email", phone: "Phone", whatsapp: "WhatsApp", linkedin: "LinkedIn", linkedinValue: "Eya Ben Della", github: "GitHub", cv: "Download CV",
      mailSubject: "Opportunity for Eya"
    },
    footer: { rights: "All rights reserved.", top: "Back to top" }
  },

  /* ------------------------------------------------------------------ */
  fr: {
    meta: {
      title: "Eya Ben Della | Solutions digitales, cheffe de projet technique MES et LIMS",
      description: "Cheffe de projet technique qui vous aide à digitaliser votre travail, résoudre vos problèmes et les transformer en solutions numériques pour grandir dans un monde d'IA. Déploiements MES, QMES et LIMS dans plus de 5 pays. Ouverte aux missions à Dubaï et aux Émirats arabes unis."
    },
    nav: { about: "À propos", work: "Projets", experience: "Expérience", ai: "IA", skills: "Compétences", contact: "Contact", skip: "Aller au contenu", menu: "Menu" },
    hero: {
      title: "Une experte qui vous aide à digitaliser votre travail, résoudre vos problèmes et les transformer en solutions numériques pour grandir dans un monde d'IA.",
      lead: "Je suis Eya, cheffe de projet technique et ancienne développeuse full-stack. Plus de 4 ans à livrer des plateformes MES et LIMS, à les connecter à l'ERP et à garantir leur conformité aux normes ISO, pour de grands clients nationaux et internationaux des secteurs industriel, agroalimentaire et pharmaceutique, dans plus de 5 pays.",
      availability: "Basée en Tunisie, ouverte à la relocalisation, ouverte au travail à distance.",
      ctaWork: "Voir mes projets",
      ctaContact: "Me contacter",
      ctaCv: "Télécharger le CV"
    },
    board: {
      title: "Où tournent mes systèmes",
      cols: { site: "Site", client: "Clients", system: "Système" },
      status: "Déployé",
      rows: [
        { site: "Tunisie", client: "Un grand producteur régional de produits de grande consommation, des unités automobiles nationales, un client industriel de fabrication électrique", system: "QMES (MES)" },
        { site: "Tunisie", client: "Un fabricant tunisien de référence en produits secs, un institut technique agroalimentaire, des producteurs pharmaceutiques régionaux", system: "QLABO (LIMS)" },
        { site: "France", client: "Client automobile international", system: "QMES (MES)" },
        { site: "Chine", client: "Client automobile international", system: "QMES (MES)" },
        { site: "Mexique", client: "Client automobile international", system: "QMES (MES)" },
        { site: "Inde", client: "Client automobile international", system: "QMES (MES)" }
      ],
      note: "Déploiements clients que j'ai conçus, livrés, accompagnés et supervisés."
    },
    about: {
      title: "À propos",
      p1: "J'ai débuté comme développeuse full-stack avant d'accéder à un rôle décisionnel dans mon entreprise en tant que cheffe de projet technique. Je détecte les problèmes, je traduis les besoins des clients en solutions efficaces et je fédère mon équipe pour livrer plus vite et mieux.",
      p2: "Aujourd'hui, je pilote les projets de bout en bout. Je recueille les besoins, je les traduis en plans techniques, je coordonne une équipe de plus de 10 personnes et j'accompagne le client jusqu'au déploiement et au support. Je travaille en arabe, français, anglais et espagnol avec des clients en Europe, en Afrique, en Asie et en Amérique latine.",
      factsTitle: "En bref",
      facts: [
        ["Poste actuel", "Cheffe de projet technique, BQUBE ITS"],
        ["Expérience", "Plus de 4 ans en livraison de logiciels industriels"],
        ["Domaines", "MES / QMES, LIMS / QLABO, intégration ERP, Industrie 4.0, maîtrise de l'IA et automatisation, succès et engagement client"],
        ["Formation", "Licence en génie logiciel et systèmes d'information, Faculté des Sciences de Tunis"],
        ["Langues", "Arabe (maternelle), français (C1), anglais (C1), espagnol (conversationnel)"],
        ["Localisation", "Tunisie, ouverte à la relocalisation, ouverte au travail à distance"]
      ],
      photoAlt: "Portrait d'Eya Ben Della"
    },
    strengths: {
      title: "Ce que j'apporte",
      lead: "Les qualités qui aideront votre équipe et votre entreprise à passer au niveau supérieur.",
      items: [
        ["Leadership", "J'ai commencé tôt mon parcours de leadership, comme team leader à AIESEC. Aujourd'hui, j'ai de l'impact avec mon équipe professionnelle de plus de 10 membres et stagiaires."],
        ["Organisation", "Une répartition structurée des tâches, des priorités claires et la levée rapide des blocages ont ramené notre délai moyen par tâche de 3–7 jours à 1–3 jours."],
        ["Développement commercial", "Je repère de nouvelles opportunités au sein des comptes clients. Un partenariat de plus de 4 ans a généré 9 opportunités supplémentaires, et j'ai identifié l'intégration QLABO vers QMES ainsi qu'un projet de portail client."],
        ["Engagement client", "J'écoute d'abord et je reste proche du client. C'est ainsi que nous atteignons 95 % de satisfaction, avec des problèmes de livraison résolus sous 24 heures."],
        ["Orientée solutions", "Je me concentre sur les solutions, pas seulement sur les problèmes : je détecte tôt le souci, je trouve la cause racine et je propose une solution qui fonctionne."],
        ["Spécialiste de la digitalisation", "Je comprends ce qui complique le quotidien du client, puis je transforme ces problèmes en solutions numériques qui facilitent son travail."]
      ]
    },
    results: {
      title: "Des résultats concrets",
      lead: "Chiffres issus de mon travail de livraison chez BQUBE ITS.",
      items: [
        ["95 %", "de satisfaction client sur 8 clients industriels nationaux et 4 internationaux, avec des problèmes de livraison résolus sous 24 heures."],
        ["1 à 3 jours", "de délai moyen par tâche, contre 3 à 7 jours auparavant, grâce à une répartition structurée et à la levée rapide des blocages."],
        ["83 %", "d'incidents récurrents en moins en 3 mois sur 7 projets clients, grâce à une documentation et un suivi partagés."],
        ["100 000+", "événements de production et KPI qualité traités chaque jour par les tableaux de bord que j'ai conçus."],
        ["9", "opportunités commerciales supplémentaires nées d'un partenariat client de plus de 4 ans."],
        ["75 %", "de taux de rebut en moins dans une unité automobile nationale grâce au contrôle de poids en temps réel et au suivi automatisé de la production."],
        ["85 %", "d'adéquation entre ce que je livre et le contrat ainsi que les besoins réels du client."],
        ["80 %", "de résolution de problèmes plus rapide, grâce à un recueil précis des besoins et à des solutions qui fonctionnent."]
      ]
    },
    ai: {
      title: "Travailler avec l'IA",
      lead: "L'IA fait partie de ma façon de concevoir et de livrer, et je l'utilise avec soin.",
      items: [
        ["Automatiser les opérations projet au quotidien", "J'automatise les tâches projet récurrentes comme les relances, le suivi et le reporting, pour que l'équipe se concentre sur la livraison."],
        ["Coder avec des agents IA et des prompts détaillés", "Je briefe des agents IA comme Claude avec des prompts détaillés pour produire du code, des maquettes et des architectures, puis j'affine le résultat."],
        ["Rapports d'avancement et traduction", "L'IA rédige mes rapports d'avancement et les traduit entre l'anglais, le français, l'arabe et l'espagnol, pour que chaque partie prenante reçoive l'information dans sa langue."],
        ["Signaux de risques et de dépendances", "L'IA m'aide à repérer tôt les risques et les dépendances entre projets, pour agir avant qu'ils ne causent des retards."]
      ],
      processTitle: "Comment un prompt devient un meilleur résultat",
      steps: [
        ["Cadrer", "J'écris un prompt détaillé : le problème du client, les utilisateurs, les contraintes et le résultat attendu."],
        ["Produire", "Claude produit une première maquette, un code ou une architecture."],
        ["Affiner", "Je relis, je réécris le prompt et j'améliore le résultat jusqu'à ce qu'il soit plus clair, meilleur et adapté au client."]
      ]
    },
    diagram: {
      title: "Comment les pièces s'assemblent",
      caption: "Vue simplifiée des intégrations que je livre. Elle ne correspond à aucun client en particulier.",
      floor: ["Atelier", "Machines, capteurs et opérateurs"],
      mes: ["QMES (MES)", "Traçabilité, contrôle qualité, SPC, tableaux de bord"],
      erp: ["ERP", "SRA ERP, Sage"],
      lims: ["QLABO (LIMS)", "Flux de laboratoire, analyses, stocks. Partage des données avec QMES."],
      portal: ["Portail client", "Portail web destiné aux clients"],
      out: ["Tableaux de bord KPI et alertes", "Rapports quotidiens et hebdomadaires, alertes critiques"],
      api: "API REST",
      sync: "Données partagées"
    },
    work: {
      title: "Projets sélectionnés",
      lead: "Projets de digitalisation industrielle et de laboratoire. Sélectionnez une ligne pour lire le détail.",
      filters: { all: "Tous", mes: "MES", lims: "LIMS", integration: "Intégration", discovery: "Cadrage" },
      projects: [
        {
          id: "food", tags: ["mes"], client: "Un grand producteur régional de produits de grande consommation", period: "2024 à aujourd'hui",
          title: "QMES et suivi des micro-arrêts pour un grand site agroalimentaire",
          summary: "Contrôle qualité et clôture de production digitalisés pour un grand site de fabrication alimentaire, validés avec des auditeurs internationaux.",
          points: [
            "Analyse initiale des besoins métier et techniques pour définir les priorités de mise en œuvre.",
            "Participation à la conception et au développement du projet Micro-arrêts en parallèle du déploiement du QMES.",
            "Rapports temps réel sur l'intégrité et la cohérence des données : écarts, rebuts, défauts et micro-arrêts.",
            "Coordination de la validation de la solution et des audits avec des auditeurs internationaux.",
            "Identification et développement d'une nouvelle opportunité : intégrer QLABO (LIMS) à QMES (MES).",
            "Planification du déploiement, gestion du périmètre et des risques, et reporting d'avancement aux parties prenantes."
          ]
        },
        {
          id: "drylab", tags: ["lims"], client: "Un fabricant tunisien de référence en produits secs", period: "2022 à aujourd'hui",
          title: "LIMS de bout en bout pour le laboratoire d'un industriel",
          summary: "Un LIMS couvrant tout le flux analytique, avec un partenariat client de plus de quatre ans.",
          points: [
            "Pilotage de la conception, du développement et de la mise en œuvre d'un LIMS aligné sur les normes ISO et les objectifs qualité.",
            "Coordination de la mise en œuvre, du support client et du suivi après déploiement.",
            "Partenariat de plus de 4 ans ayant généré 9 opportunités commerciales supplémentaires.",
            "Responsable du plan de livraison, de la communication client et du support après la mise en production."
          ]
        },
        {
          id: "tti", tags: ["mes", "integration"], client: "Client industriel de fabrication électrique", period: "2025 à aujourd'hui",
          title: "MES avec intégration ERP (SRA ERP et Sage)",
          summary: "Un système d'exécution de la production relié par API REST à l'ERP et au logiciel de gestion de l'entreprise.",
          points: [
            "Mise en place d'un MES pour digitaliser et fluidifier les opérations de fabrication.",
            "Conception et réalisation des intégrations API REST entre le MES, SRA ERP et Sage pour des échanges de données automatisés.",
            "Coordination technique pour garantir la cohérence et l'interopérabilité des applications connectées.",
            "Gestion du périmètre, du calendrier et des dépendances techniques entre les côtés MES et ERP."
          ]
        },
        {
          id: "intl", tags: ["mes"], client: "Clients automobiles internationaux : Mexique, Inde, France, Chine", period: "2023 à aujourd'hui",
          title: "Déploiements QMES internationaux",
          summary: "QMES déployé dans quatre pays, en environnements multilingues.",
          points: [
            "Appui au déploiement des modules de traçabilité, contrôle qualité, SPC, gestion des droits, tableaux de bord et reporting.",
            "Coordination des parties prenantes internationales, des équipes techniques et des activités de déploiement.",
            "Suivi opérationnel et intégration ERP/MES selon les besoins de production.",
            "Planification des déploiements et alignement des parties prenantes dans quatre pays."
          ]
        },
        {
          id: "institute", tags: ["lims", "integration"], client: "Un institut technique agroalimentaire de référence, financé par GIZ Tunisie", period: "2025 à 2026",
          title: "Digitalisation du laboratoire et portail client",
          summary: "Un LIMS couvrant stocks, réception et analyses, plus un portail web destiné aux clients.",
          points: [
            "Pilotage de la livraison, du cadrage et du recueil des besoins jusqu'au développement, aux tests, au déploiement et au support.",
            "Traduction des besoins du client en étapes techniques pour connecter le portail client à QLABO (LIMS).",
            "Conception de flux automatisés de reporting et de notification : KPI opérationnels, statistiques quotidiennes du laboratoire, alertes système critiques.",
            "Identification et lancement de la nouvelle opportunité de développement du portail.",
            "Coordination entre gestion de projet, équipes de développement et parties prenantes sur les besoins, priorités, dépendances et jalons."
          ]
        },
        {
          id: "pharma", tags: ["discovery"], client: "Un producteur pharmaceutique régional reconnu", period: "2026",
          title: "Digitalisation de la production pharmaceutique",
          summary: "Cadrage d'un programme de digitalisation pour un fabricant pharmaceutique, selon les exigences de la Pharmacopée européenne.",
          points: [
            "Pilotage du cadrage du projet et du recueil des besoins.",
            "Coordination des parties prenantes et des équipes techniques pour cartographier les processus existants et fixer les priorités.",
            "Traduction des exigences opérationnelles et réglementaires en besoins techniques et objectifs de projet structurés.",
            "Définition du périmètre, des objectifs et d'une première feuille de route de livraison."
          ]
        },
        {
          id: "defects", tags: ["mes"], client: "Unité de fabrication automobile nationale", period: "2022 à aujourd'hui",
          title: "Suivi de production et des défauts",
          summary: "Un mécanisme de comptage de micro-pièces basé sur le poids, avec vérification en temps réel.",
          points: [
            "Conception et développement, avec l'équipe technique, d'un comptage par le poids avec vérification temps réel et boucles de rétroaction.",
            "Réduction de 75 % du taux de rebut grâce à un meilleur contrôle en temps réel et à un suivi automatisé de la production.",
            "Coordination de l'équipe et des retours client à chaque version."
          ]
        },
        {
          id: "dash", tags: ["mes"], client: "Unité de fabrication automobile nationale", period: "2022 à aujourd'hui",
          title: "Tableaux de bord de performance de production",
          summary: "Visibilité à l'échelle de l'usine sur la production, la qualité et la traçabilité.",
          points: [
            "Conception et déploiement de tableaux de bord sur la performance, les indicateurs qualité et la traçabilité.",
            "Automatisation des rapports quotidiens et hebdomadaires pour fournir aux équipes les chiffres utiles.",
            "Support technique pendant les audits qualité.",
            "Information régulière des parties prenantes avec un reporting d'avancement et de qualité."
          ]
        },
        {
          id: "varat", tags: ["mes"], client: "Unité de fabrication automobile nationale", period: "",
          title: "Solution MES pour une usine automobile",
          summary: "Une solution QMES livrée dans le cadre de mon portefeuille industriel national.",
          points: [
            "Livraison d'une solution MES pour l'usine.",
            "Gestion du plan de livraison et du lien entre le client et l'équipe de développement."
          ]
        },
        {
          id: "pharma2", tags: ["discovery"], client: "Un producteur pharmaceutique régional reconnu", period: "2026",
          title: "Lancement de projet",
          summary: "Évaluation initiale d'un nouveau projet pharmaceutique.",
          points: [
            "Participation au lancement et à l'évaluation de l'opportunité.",
            "Participation au budget et à l'allocation des ressources pour poser les besoins initiaux."
          ]
        }
      ]
    },
    experience: {
      title: "Expérience",
      roles: [
        {
          title: "Responsable de projet technique", company: "BQUBE ITS", period: "Nov. 2025 à aujourd'hui",
          points: [
            "Pilote de bout en bout plus de 5 solutions QLABO (LIMS) et QMES (MES) complexes pour des industriels, des laboratoires agroalimentaires et l'industrie pharmaceutique, du cadrage au déploiement et au support.",
            "Gère 8 clients industriels nationaux et 4 internationaux avec 95 % de satisfaction, en résolvant les problèmes de livraison sous 24 heures.",
            "Interlocutrice technique entre les clients internationaux, les product owners, les équipes de développement et les parties prenantes : périmètre, priorités, dépendances et risques.",
            "Coordonne une équipe technique de plus de 10 personnes en équilibrant charge de travail, priorités et délais.",
            "Ramène le délai moyen des tâches de 3–7 jours à 1–3 jours (environ 60 % plus rapide) grâce à une répartition structurée, à la levée rapide des blocages et au codage et aux tests assistés par IA.",
            "Réduit de 83 % les incidents récurrents en 3 mois sur 7 projets clients grâce à une documentation multi-clients et au suivi des actions correctives.",
            "Conçoit des tableaux de bord KPI et des rapports automatisés pour 9 clients, faisant passer le reporting manuel de 12–48 heures à 5–15 minutes par jour.",
            "Gère les feuilles de route multi-projets, la performance des SLA, les escalades et l'analyse des causes racines.",
            "Gère la préparation au déploiement, le transfert de connaissances et le support post-livraison pour assurer la continuité d'activité."
          ]
        },
        {
          title: "Responsable technique et développeuse full-stack", company: "BQUBE ITS", period: "Juin 2022 à oct. 2025",
          points: [
            "Développement et maintenance d'applications QLABO (LIMS) et QMES (MES) évolutives pour des clients industriels dans plus de 5 pays et 4 langues.",
            "Leadership technique sur l'ensemble du cycle de vie applicatif, de l'analyse des besoins et de la conception jusqu'au déploiement et au support en production.",
            "Conception et développement d'API REST et d'intégrations reliant applications métier et systèmes opérationnels.",
            "Conception de tableaux de bord opérationnels traitant plus de 100 000 événements de production quotidiens et des KPI qualité.",
            "Traduction des besoins métier en solutions techniques, plans de mise en œuvre et priorités de développement.",
            "Pilotage du dépannage technique, des mises en production et de la résolution des problèmes d'application et d'intégration.",
            "Amélioration de l'efficacité de déploiement jusqu'à 70 % grâce à une planification technique renforcée, à la standardisation des solutions et à une résolution proactive des problèmes."
          ]
        },
        {
          title: "Stagiaire de fin d'études", company: "BQUBE ITS", period: "Févr. 2022 à juin 2022",
          points: ["Stage de fin d'études ayant mené à un poste à temps plein en juin 2022.", "Développement d'une solution PWA permettant aux clients agricoles de suivre et d'exécuter leur travail quotidien en ligne et hors ligne, pour le travail de terrain."]
        },
        {
          title: "Stagiaire développeuse UI/UX", company: "DIGID", period: "Juil. 2021 à sept. 2021",
          points: ["Conception et développement d'interfaces utilisateur en tant que développeuse UI/UX lors d'un stage d'été.", "Reconstruction d'un site web personnel selon les besoins du client."]
        }
      ]
    },
    skills: {
      title: "Compétences",
      groups: [
        ["Gestion de projet", "Coordination du cycle de vie, recueil des besoins, cadrage et planification, revues de sprint, priorisation du backlog, gestion des risques et dépendances, communication avec les parties prenantes, recette (UAT), déploiement, passation opérationnelle, documentation et reporting, pilotage de workflows IA"],
        ["Ingénierie", "PHP, Python, TypeScript, JavaScript, Angular, React, Java, HTML5, CSS3, Bootstrap, DevExtreme, UI/UX, API REST et SOAP, JWT, microservices, systèmes événementiels, intégration de données IoT, PWA"],
        ["IA et automatisation", "Vibe coding, codage et tests assistés par IA, prompt engineering, Claude, maquettes UI/UX, architecture de solutions, n8n"],
        ["Données", "PostgreSQL, MongoDB, SQL, optimisation de requêtes, modélisation de données, conception de schémas, ORM, synchronisation de données"],
        ["Systèmes industriels", "QMES (MES), QLABO (LIMS), intégration ERP/MES, traçabilité de production, gestion de la qualité, flux de laboratoire"],
        ["Outils et méthodes", "Jira, Confluence, Notion, Slack, Microsoft Teams, Power BI, Grafana, GLPI, Excel, Agile, Scrum, SAFe, Kanban, Waterfall"],
        ["Savoir-être", "Leadership et coordination d'équipe, analyse des causes racines, communication interculturelle, gestion des parties prenantes, autonomie, priorisation"]
      ]
    },
    more: {
      title: "Formation et engagement",
      education: { title: "Formation", items: [["Licence en génie logiciel et systèmes d'information", "Faculté des Sciences de Tunis, 2019 à 2022"]] },
      certs: { title: "Certifications", items: [["Formation SAFe (Scaled Agile Framework)", "PFI Consulting, 2023"], ["Coaching Scrum et mise en œuvre du framework", "PFI Consulting, 2023"], ["Certification en prompting IA", "1 Million Prompters, 2026"]] },
      community: { title: "Engagement", items: [["Spécialiste en acquisition de talents et recruteuse", "WYSE 2.0, Emploi durable pour les femmes et les jeunes, Tunis, 2026"], ["Team Leader, AIESEC Tunisie", "Membre depuis janvier 2020, promue team leader en 2021 et 2022"], ["AIESEC Finlande", "2021"]] }
    },
    personal: {
      title: "Faire ma connaissance",
      lead: "Un peu de moi en dehors du travail. Survolez ou touchez une carte pour en savoir plus.",
      items: [
        ["Philanthropie communautaire", "Bénévolat et organisation d'initiatives locales pour un impact positif sur la communauté."],
        ["Fitness et équitation", "Musculation, cardio et équitation à l'occasion."],
        ["Lecture", "Lectrice assidue de thrillers psychologiques et de fiction contemporaine (parmi mes autrices et auteurs préférés : Freida McFadden, Colleen Hoover et Alex Michaelides)."],
        ["Arts culinaires", "Découverte de cuisines variées et cuisine à la maison."],
        ["Formatrice freelance et animatrice d'ateliers", "2020 à 2022. Animation de sessions de formation sur mesure en communication en anglais, design graphique avec Canva, leadership et gestion d'équipe."]
      ]
    },
    contact: {
      title1: "Vous recrutez pour votre équipe ?", title2: "Ce serait un plaisir d'échanger.",
      lead: "Je cherche des missions à Dubaï et aux Émirats, et je peux démarrer à distance depuis la Tunisie. Envoyez-moi un message, je réponds sous un jour.",
      email: "E-mail", phone: "Téléphone", whatsapp: "WhatsApp", linkedin: "LinkedIn", linkedinValue: "Eya Ben Della", github: "GitHub", cv: "Télécharger le CV",
      mailSubject: "Opportunité pour Eya"
    },
    footer: { rights: "Tous droits réservés.", top: "Haut de page" }
  }
};
