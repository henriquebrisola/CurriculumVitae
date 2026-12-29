(function () {
  const UI_TEXT = {
    pt: {
      pageTitle: "Projetos & Portfólio — Henrique Brisola",
      eyebrow: "Portfólio Técnico · 2015 – 2026",
      title: "Projetos & Entregas",
      lead: "Seleção de projetos em <strong>Arquitetura e Engenharia de Dados</strong>, <strong>Cloud (Azure & AWS)</strong>, <strong>FinOps</strong>, <strong>DevOps</strong> e iniciativas <strong>Open Source</strong> — com os 5 Cloud Assessments da SoftwareONE consolidados em um único estudo executivo.",
      secFeatured: "Projetos em Destaque · 2022 – 2026 & Pessoal",
      subFeatured: "Minsait (Vivo, GOL, Heineken, ISA CTEEP) e Projetos Independentes",
      secHistory: "Histórico Corporativo · 2015 – 2021",
      subHistory: "Equinix Brasil e SoftwareONE Brasil (clientes anonimizados por setor)",
      empty: "Nenhum projeto encontrado nesta categoria.",
      filters: [
        { id: "all", label: "Todos" },
        { id: "data", label: "Dados & Databricks" },
        { id: "cloud", label: "Cloud & DevOps" },
        { id: "oss", label: "Open Source & Pessoal" },
        { id: "consulting", label: "Consultoria & Migrações" },
      ],
    },
    en: {
      pageTitle: "Projects & Portfolio — Henrique Brisola",
      eyebrow: "Technical Portfolio · 2015 – 2026",
      title: "Projects & Engagements",
      lead: "Curated portfolio across <strong>Data Architecture & Engineering</strong>, <strong>Cloud (Azure & AWS)</strong>, <strong>FinOps</strong>, <strong>DevOps</strong>, and <strong>Open Source</strong> — with the 5 SoftwareONE Cloud Assessments consolidated into a single executive overview.",
      secFeatured: "Featured Projects · 2022 – 2026 & Independent",
      subFeatured: "Minsait (Vivo, GOL, Heineken, ISA CTEEP) & Personal Initiatives",
      secHistory: "Corporate Project History · 2015 – 2021",
      subHistory: "Equinix Brazil & SoftwareONE Brazil (enterprise clients anonymized by sector)",
      empty: "No projects found in this category.",
      filters: [
        { id: "all", label: "All" },
        { id: "data", label: "Data & Databricks" },
        { id: "cloud", label: "Cloud & DevOps" },
        { id: "oss", label: "Open Source & Personal" },
        { id: "consulting", label: "Advisory & Migrations" },
      ],
    },
    es: {
      pageTitle: "Proyectos y Portafolio — Henrique Brisola",
      eyebrow: "Portafolio Técnico · 2015 – 2026",
      title: "Proyectos y Entregas",
      lead: "Selección de proyectos en <strong>Arquitectura e Ingeniería de Datos</strong>, <strong>Cloud (Azure y AWS)</strong>, <strong>FinOps</strong>, <strong>DevOps</strong> e iniciativas <strong>Open Source</strong> — con los 5 Cloud Assessments de SoftwareONE consolidados en un resumen ejecutivo.",
      secFeatured: "Proyectos Destacados · 2022 – 2026 y Personal",
      subFeatured: "Minsait (Vivo, GOL, Heineken, ISA CTEEP) e Iniciativas Independientes",
      secHistory: "Historial Corporativo · 2015 – 2021",
      subHistory: "Equinix Brasil y SoftwareONE Brasil (clientes anonimizados por sector)",
      empty: "No se encontraron proyectos en esta categoría.",
      filters: [
        { id: "all", label: "Todos" },
        { id: "data", label: "Datos y Databricks" },
        { id: "cloud", label: "Cloud y DevOps" },
        { id: "oss", label: "Open Source y Personal" },
        { id: "consulting", label: "Consultoría y Migraciones" },
      ],
    },
    de: {
      pageTitle: "Projekte & Portfolio — Henrique Brisola",
      eyebrow: "Technisches Portfolio · 2015 – 2026",
      title: "Projekte & Referenzen",
      lead: "Auswahl an Projekten in <strong>Datenarchitektur & -engineering</strong>, <strong>Cloud (Azure & AWS)</strong>, <strong>FinOps</strong>, <strong>DevOps</strong> und <strong>Open Source</strong> — einschließlich der 5 konsolidierten SoftwareONE Cloud Assessments.",
      secFeatured: "Ausgewählte Projekte · 2022 – 2026 & Privat",
      subFeatured: "Minsait (Vivo, GOL, Heineken, ISA CTEEP) & Unabhängige Projekte",
      secHistory: "Projektverlauf · 2015 – 2021",
      subHistory: "Equinix Brasilien & SoftwareONE Brasilien (Kunden nach Branche anonymisiert)",
      empty: "Keine Projekte in dieser Kategorie gefunden.",
      filters: [
        { id: "all", label: "Alle" },
        { id: "data", label: "Daten & Databricks" },
        { id: "cloud", label: "Cloud & DevOps" },
        { id: "oss", label: "Open Source & Privat" },
        { id: "consulting", label: "Beratung & Migrationen" },
      ],
    },
  };

  const PROJECTS = [
    // ===== FEATURED (2022–2026 & Open Source) =====
    {
      tier: "featured",
      cat: "data",
      tags: ["Databricks", "PostgreSQL", "PySpark", "SQL", "Lakehouse"],
      pt: {
        title: "Migração de Dados PostgreSQL → Databricks — Vivo",
        org: "Minsait · Telecom",
        period: "Out 2026 – Atual",
        desc: "Consultoria, desenvolvimento, definição de arquitetura e planejamento de migração de dados de PostgreSQL para Databricks, aplicando boas práticas de extração, transformação e gravação de objetos em arquitetura Lakehouse.",
      },
      en: {
        title: "PostgreSQL → Databricks Data Migration — Vivo",
        org: "Minsait · Telecom",
        period: "Oct 2026 – Present",
        desc: "Consulting, architecture design, planning, and implementation of data migration from PostgreSQL to Databricks, applying Lakehouse best practices across extraction, transformation, and data persistence.",
      },
      es: {
        title: "Migración de Datos PostgreSQL → Databricks — Vivo",
        org: "Minsait · Telecom",
        period: "Oct 2026 – Actual",
        desc: "Consultoría, diseño de arquitectura, planificación y desarrollo de la migración de datos desde PostgreSQL hacia Databricks, aplicando buenas prácticas de extracción, transformación y carga en Lakehouse.",
      },
      de: {
        title: "Datenmigration PostgreSQL → Databricks — Vivo",
        org: "Minsait · Telekom",
        period: "Okt 2026 – Heute",
        desc: "Beratung, Architekturentwurf, Planung und Umsetzung der Datenmigration von PostgreSQL zu Databricks nach Lakehouse-Best-Practices für Extraktion, Transformation und Speicherung.",
      },
    },
    {
      tier: "featured",
      cat: "oss",
      tags: ["Kotlin", "Jetpack Compose", "Python", "GitHub Actions", "REST APIs", "GitHub Pages"],
      url: "https://henriquebrisola.github.io/",
      pt: {
        title: "Portfólio Pessoal, Apps Android & Automações Open Source",
        org: "Projeto Independente",
        period: "Out 2025 – Atual",
        desc: "Desenvolvimento independente de aplicativos, ferramentas de automação e páginas web em código aberto: app Android nativo em Kotlin/Jetpack Compose (<strong>CeTap</strong>), pipelines de monitoramento de preços e mídia com Python, IA e GitHub Actions, e páginas responsivas multi-idioma.",
        linkLabel: "Abrir portfólio (henriquebrisola.github.io)",
      },
      en: {
        title: "Personal Portfolio, Android Apps & Open Source Automations",
        org: "Independent Project",
        period: "Oct 2025 – Present",
        desc: "Independent development of open-source apps, automations, and web tools: native Android app in Kotlin/Jetpack Compose (<strong>CeTap</strong>), Python price/media monitoring pipelines with AI and GitHub Actions, and responsive multi-language sites.",
        linkLabel: "Open portfolio (henriquebrisola.github.io)",
      },
      es: {
        title: "Portafolio Personal, Apps Android y Automatizaciones Open Source",
        org: "Proyecto Independiente",
        period: "Oct 2025 – Actual",
        desc: "Desarrollo independiente de aplicaciones y automatizaciones en código abierto: app Android nativa en Kotlin/Jetpack Compose (<strong>CeTap</strong>), pipelines en Python con IA y GitHub Actions, y sitios web responsivos multi-idioma.",
        linkLabel: "Abrir portafolio (henriquebrisola.github.io)",
      },
      de: {
        title: "Persönliches Portfolio, Android-Apps & Open-Source-Automatisierung",
        org: "Unabhängiges Projekt",
        period: "Okt 2025 – Heute",
        desc: "Unabhängige Entwicklung von Open-Source-Apps, Automatisierungen und Web-Projekten: native Android-App in Kotlin/Jetpack Compose (<strong>CeTap</strong>), Python-Pipelines mit KI und GitHub Actions sowie mehrsprachige Web-Apps.",
        linkLabel: "Portfolio öffnen (henriquebrisola.github.io)",
      },
    },
    {
      tier: "featured",
      cat: "data",
      tags: ["Databricks", "Azure Synapse", "Delta Sharing", "Power BI", "Azure DevOps"],
      pt: {
        title: "Arquitetura e Sustentação ETL — GOL",
        org: "Minsait · Aviação",
        period: "Dez 2024 – Out 2026",
        desc: "Modernização e sustentação do ecossistema de dados em Azure, liderando a migração de Synapse Analytics para Databricks (3 Workspaces), implementação de Delta Sharing e deploy automatizado de Power BI.",
      },
      en: {
        title: "ETL Architecture & Operations — GOL Airlines",
        org: "Minsait · Aviation",
        period: "Dec 2024 – Oct 2026",
        desc: "Modernization and operations of the Azure data ecosystem, leading Synapse Analytics to Databricks migration (3 Workspaces), Delta Sharing implementation, and automated Power BI deployments.",
      },
      es: {
        title: "Arquitectura y Sustentación ETL — GOL",
        org: "Minsait · Aviación",
        period: "Dic 2024 – Oct 2026",
        desc: "Modernización y operación del ecosistema de datos en Azure, liderando la migración de Synapse Analytics a Databricks (3 Workspaces), Delta Sharing y despliegue automatizado de Power BI.",
      },
      de: {
        title: "ETL-Architektur & Betrieb — GOL Airlines",
        org: "Minsait · Luftfahrt",
        period: "Dez 2024 – Okt 2026",
        desc: "Modernisierung und Betrieb des Azure-Datenökosystems inklusive Migration von Synapse Analytics zu Databricks (3 Workspaces), Delta Sharing und automatisierten Power-BI-Deployments.",
      },
    },
    {
      tier: "featured",
      cat: "cloud",
      tags: ["Azure Containers", "NGINX", "Apache Superset", "Airflow", "CI/CD", "IAM"],
      pt: {
        title: "Gestão de Infraestrutura Azure & CI/CD (5 Containers) — Vivo",
        org: "Minsait · Telecom",
        period: "Set 2025 – Out 2026",
        desc: "Migração e estruturação de 5 containers (<strong>NGINX, Front-End, Back-End, Superset e Airflow</strong>), com criação de repositórios, pipelines CI/CD automatizados, ajustes de conectividade, fluxo de acesso e permissionamento.",
      },
      en: {
        title: "Azure Infrastructure & CI/CD (5 Containers) — Vivo",
        org: "Minsait · Telecom",
        period: "Sep 2025 – Oct 2026",
        desc: "Migration and architecture of 5 containers (<strong>NGINX, Front-End, Back-End, Superset, and Airflow</strong>), implementing repositories, automated CI/CD pipelines, networking, access flows, and permissions.",
      },
      es: {
        title: "Gestión de Infraestructura Azure y CI/CD (5 Contenedores) — Vivo",
        org: "Minsait · Telecom",
        period: "Sep 2025 – Oct 2026",
        desc: "Migración y estructuración de 5 contenedores (<strong>NGINX, Front-End, Back-End, Superset y Airflow</strong>), creación de repositorios, pipelines CI/CD, conectividad, flujos de acceso y permisos.",
      },
      de: {
        title: "Azure-Infrastruktur & CI/CD (5 Container) — Vivo",
        org: "Minsait · Telekom",
        period: "Sep 2025 – Okt 2026",
        desc: "Migration und Aufbau von 5 Containern (<strong>NGINX, Frontend, Backend, Superset und Airflow</strong>) inklusive Repositories, automatisierter CI/CD-Pipelines, Netzwerkkonnektivität und Berechtigungskonzept.",
      },
    },
    {
      tier: "featured",
      cat: "cloud",
      tags: ["FinOps", "Azure", "Databricks", "Terraform", "Power BI", "Entra ID"],
      pt: {
        title: "FinOps em Nuvem Azure — Vivo",
        org: "Minsait · Telecom",
        period: "Set 2025 – Jan 2026",
        desc: "Estruturação de iniciativa de FinOps para monitoramento, governança e redução de custos de infraestrutura e cargas analíticas em Azure, combinando Databricks, Terraform, Power BI e autenticação SSO com Microsoft Entra ID.",
      },
      en: {
        title: "Azure Cloud FinOps — Vivo",
        org: "Minsait · Telecom",
        period: "Sep 2025 – Jan 2026",
        desc: "Built an Azure FinOps initiative for cost visibility, governance, and optimization across infrastructure and analytics workloads using Databricks, Terraform, Power BI, and Microsoft Entra ID SSO.",
      },
      es: {
        title: "FinOps en Nube Azure — Vivo",
        org: "Minsait · Telecom",
        period: "Sep 2025 – Ene 2026",
        desc: "Iniciativa de FinOps en Azure para visibilidad, gobierno y reducción de costos de infraestructura y cargas analíticas con Databricks, Terraform, Power BI y SSO con Microsoft Entra ID.",
      },
      de: {
        title: "Azure Cloud FinOps — Vivo",
        org: "Minsait · Telekom",
        period: "Sep 2025 – Jan 2026",
        desc: "Aufbau einer Azure-FinOps-Initiative zur Kostentransparenz, Governance und Optimierung von Infrastruktur- und Daten-Workloads mit Databricks, Terraform, Power BI und Microsoft Entra ID SSO.",
      },
    },
    {
      tier: "featured",
      cat: "data",
      tags: ["Databricks", "Docência", "Lakehouse", "PySpark", "16h"],
      pt: {
        title: "Treinamento Ministrado: Engenharia de Dados Moderna com Databricks",
        org: "Minsait · Capacitação Interna",
        period: "Set – Out 2026",
        desc: "Responsável por estruturar e ministrar o treinamento interno <em>Engenharia de Dados Moderna com Databricks</em> (carga horária de 16 horas), capacitando equipes técnicas em arquitetura Lakehouse e boas práticas.",
      },
      en: {
        title: "Instructor: Modern Data Engineering with Databricks (16h)",
        org: "Minsait · Internal Training",
        period: "Sep – Oct 2026",
        desc: "Designed and delivered the 16-hour internal training <em>Modern Data Engineering with Databricks</em>, upskilling technical teams in Lakehouse architecture and production best practices.",
      },
      es: {
        title: "Instructor: Ingeniería de Datos Moderna con Databricks (16h)",
        org: "Minsait · Capacitación Interna",
        period: "Sep – Oct 2026",
        desc: "Diseño e impartición del curso interno de 16 horas <em>Ingeniería de Datos Moderna con Databricks</em>, capacitando equipos técnicos en arquitectura Lakehouse y buenas prácticas.",
      },
      de: {
        title: "Trainer: Modern Data Engineering mit Databricks (16 Std.)",
        org: "Minsait · Interne Schulung",
        period: "Sep – Okt 2026",
        desc: "Konzeption und Durchführung der 16-stündigen internen Schulung <em>Modern Data Engineering mit Databricks</em> zu Lakehouse-Architektur und Best Practices.",
      },
    },
    {
      tier: "featured",
      cat: "data",
      tags: ["Azure Data Factory", "Databricks", "Power BI", "Liderança N2", "Plataforma"],
      pt: {
        title: "Arquitetura ETL & Liderança Operações N2 — Heineken",
        org: "Minsait · Consumo",
        period: "Set 2022 – Mai 2025",
        desc: "Liderança técnica de squad multidisciplinar (engenheiros e analistas) em operações N2, participação ativa no fórum de Plataforma para adaptação de padrões globais ao cenário local e elaboração de especificações técnicas de arquitetura, esforço e cronograma.",
      },
      en: {
        title: "ETL Architecture & L2 Technical Leadership — Heineken",
        org: "Minsait · Consumer Goods",
        period: "Sep 2022 – May 2025",
        desc: "Technical leadership of a multidisciplinary L2 squad (engineers and analysts), active member of the Platform forum adapting global proposals to local reality, and author of technical specs covering architecture, effort, and timeline.",
      },
      es: {
        title: "Arquitectura ETL y Liderazgo Operaciones N2 — Heineken",
        org: "Minsait · Consumo",
        period: "Sep 2022 – May 2025",
        desc: "Liderazgo técnico de equipo multidisciplinario en operaciones N2, participación activa en el foro de Plataforma adaptando estándares globales y elaboración de especificaciones técnicas de arquitectura, esfuerzo y cronograma.",
      },
      de: {
        title: "ETL-Architektur & Technische Leitung 2nd-Level — Heineken",
        org: "Minsait · Konsumgüter",
        period: "Sep 2022 – Mai 2025",
        desc: "Technische Leitung eines interdisziplinären 2nd-Level-Teams, Mitarbeit im Plattform-Forum zur lokalen Anpassung globaler Standards sowie Erstellung technischer Spezifikationen für Architektur, Aufwand und Zeitplan.",
      },
    },
    {
      tier: "featured",
      cat: "cloud",
      tags: ["Azure DevOps", "Azure Pipelines", "CI/CD", "4 Ambientes", "Governança"],
      pt: {
        title: "Estabilização de Esteira DevOps (4 Ambientes) — Heineken",
        org: "Minsait · Consumo",
        period: "Jun – Nov 2022",
        desc: "Diagnóstico completo do ambiente, revisão de boas práticas em Azure DevOps, ajuste de Azure Pipelines de ingestão nos 4 ambientes (DEV, HML, Espelho e PRD), validação de tempo de execução, deploy em produção e passagem de conhecimento.",
      },
      en: {
        title: "DevOps Pipeline Stabilization (4 Environments) — Heineken",
        org: "Minsait · Consumer Goods",
        period: "Jun – Nov 2022",
        desc: "End-to-end environment assessment, Azure DevOps best practices review, ingestion pipeline tuning across 4 environments (DEV, Staging, Mirror, Prod), runtime validation, production rollout, and knowledge transfer.",
      },
      es: {
        title: "Estabilización de Pipeline DevOps (4 Entornos) — Heineken",
        org: "Minsait · Consumo",
        period: "Jun – Nov 2022",
        desc: "Diagnóstico integral del entorno, revisión de buenas prácticas en Azure DevOps, ajuste de Azure Pipelines de ingesta en 4 entornos (DEV, HML, Espejo y PRD), despliegue en producción y transferencia de conocimiento.",
      },
      de: {
        title: "Stabilisierung der DevOps-Pipeline (4 Umgebungen) — Heineken",
        org: "Minsait · Konsumgüter",
        period: "Jun – Nov 2022",
        desc: "Umfassende Umgebungsanalyse, Optimierung von Azure Pipelines über 4 Umgebungen (DEV, Test, Mirror, Prod), Laufzeitvalidierung, Produktivsetzung sowie Wissenstransfer an Betriebsteams.",
      },
    },
    {
      tier: "featured",
      cat: "data",
      tags: ["Arquitetura de Dados", "Liderança Técnica", "Back-End & Front-End"],
      pt: {
        title: "Digitalização de Indicadores — ISA CTEEP",
        org: "Minsait · Energia",
        period: "Ago – Nov 2022",
        desc: "Desenho da arquitetura de coleta, transformação e disponibilização de indicadores, construção de planejamento/cronograma e liderança técnica de engenheiros de front-end e back-end em conjunto com gestão de projetos.",
      },
      en: {
        title: "KPI Digitalization — ISA CTEEP",
        org: "Minsait · Energy",
        period: "Aug – Nov 2022",
        desc: "Architected end-to-end data collection, transformation, and KPI delivery, built project schedule, and led front-end and back-end engineers alongside functional and project management.",
      },
      es: {
        title: "Digitalización de Indicadores — ISA CTEEP",
        org: "Minsait · Energía",
        period: "Ago – Nov 2022",
        desc: "Diseño de arquitectura de recolección, transformación y publicación de indicadores, planificación de cronograma y liderazgo técnico de ingenieros front-end y back-end junto a gestión de proyectos.",
      },
      de: {
        title: "Digitalisierung von Kennzahlen — ISA CTEEP",
        org: "Minsait · Energie",
        period: "Aug – Nov 2022",
        desc: "Architektur für Datenerfassung, Transformation und Kennzahlenbereitstellung sowie technische Leitung von Frontend- und Backend-Ingenieuren inklusive Projektplanung.",
      },
    },
    {
      tier: "featured",
      cat: "oss",
      tags: ["YouTube", "Edição de Vídeo", "Conteúdo em Inglês", "Criação Digital"],
      url: "https://www.youtube.com/@HickShowdown",
      pt: {
        title: "Canal no YouTube — @HickShowdown",
        org: "Projeto Pessoal",
        period: "Jan – Mar 2025",
        desc: "Projeto pessoal de captura, edição e publicação de vídeos e Shorts de entretenimento com gestão completa do canal e conteúdo majoritariamente em inglês.",
        linkLabel: "Acessar canal (@HickShowdown)",
      },
      en: {
        title: "YouTube Channel — @HickShowdown",
        org: "Personal Project",
        period: "Jan – Mar 2025",
        desc: "Personal content creation project covering capture, video/Shorts editing, publishing, and channel management, produced primarily in English.",
        linkLabel: "Visit channel (@HickShowdown)",
      },
      es: {
        title: "Canal de YouTube — @HickShowdown",
        org: "Proyecto Personal",
        period: "Ene – Mar 2025",
        desc: "Proyecto personal de captura, edición y publicación de videos y Shorts de entretenimiento con gestión integral del canal y contenido mayoritariamente en inglés.",
        linkLabel: "Visitar canal (@HickShowdown)",
      },
      de: {
        title: "YouTube-Kanal — @HickShowdown",
        org: "Privates Projekt",
        period: "Jan – Mär 2025",
        desc: "Privates Content-Projekt rund um Aufnahme, Videoschnitt, Shorts-Produktion und Kanalverwaltung, überwiegend auf Englisch.",
        linkLabel: "Kanal öffnen (@HickShowdown)",
      },
    },

    // ===== CORPORATE HISTORY (2015–2021) =====
    {
      tier: "history",
      cat: "consulting",
      wide: true,
      tags: ["Azure", "AWS", "Cloud Assessment", "Business Case", "1.124 Servidores"],
      pt: {
        title: "Cloud Assessments Azure & AWS — 1.124 Servidores Analisados (5 Clientes)",
        org: "SoftwareONE Brasil · Estudos Técnico-Financeiros",
        period: "Nov 2017 – Abr 2019",
        desc: "Consolidação de 5 projetos executivos de análise de infraestrutura on-premises (servidores físicos e virtuais) com estudos técnicos, financeiros (<em>business case</em>) e plano de migração para Azure e AWS:",
        bullets: [
          "<strong>Contact Center (América Latina):</strong> 633 servidores analisados para Azure e AWS cobrindo Argentina, Chile, Peru e Colômbia (Abr – Jun 2018).",
          "<strong>Logística e Transportes:</strong> 251 servidores avaliados com documento executivo de viabilidade para Azure/AWS (Mar – Mai 2018).",
          "<strong>Fabricante de Madeira e Instalações Sanitárias:</strong> 156 servidores analisados com plano de migração para Azure (Set 2018 – Abr 2019).",
          "<strong>Empresa de Motores:</strong> 51 servidores analisados para apoio à decisão executiva de nuvem pública (Nov – Dez 2017).",
          "<strong>Produtora de Materiais de Construção:</strong> 33 servidores avaliados com business case para AWS (Out 2018 – Abr 2019).",
        ],
      },
      en: {
        title: "Azure & AWS Cloud Assessments — 1,124 Servers Analyzed (5 Clients)",
        org: "SoftwareONE Brazil · Technical & Financial Business Cases",
        period: "Nov 2017 – Apr 2019",
        desc: "Consolidated delivery of 5 enterprise assessments covering on-premises physical/virtual infrastructure, TCO business cases, and Azure/AWS migration roadmaps:",
        bullets: [
          "<strong>Contact Center (Latin America):</strong> 633 servers assessed for Azure & AWS across Argentina, Chile, Peru, and Colombia (Apr – Jun 2018).",
          "<strong>Logistics & Transportation:</strong> 251 servers analyzed with executive migration feasibility study (Mar – May 2018).",
          "<strong>Wood & Sanitary Ware Manufacturer:</strong> 156 servers assessed with Azure migration plan (Sep 2018 – Apr 2019).",
          "<strong>Engines Manufacturer:</strong> 51 servers evaluated for public cloud decision-making (Nov – Dec 2017).",
          "<strong>Construction Materials Producer:</strong> 33 servers assessed with AWS business case (Oct 2018 – Apr 2019).",
        ],
      },
      es: {
        title: "Cloud Assessments Azure y AWS — 1.124 Servidores Analizados (5 Clientes)",
        org: "SoftwareONE Brasil · Estudios Técnico-Financieros",
        period: "Nov 2017 – Abr 2019",
        desc: "Consolidación de 5 proyectos ejecutivos de análisis de infraestructura on-premises (física y virtual) con estudios técnicos, financieros (<em>business case</em>) y plan de migración a Azure y AWS:",
        bullets: [
          "<strong>Contact Center (Latinoamérica):</strong> 633 servidores analizados para Azure y AWS en Argentina, Chile, Perú y Colombia (Abr – Jun 2018).",
          "<strong>Logística y Transportes:</strong> 251 servidores evaluados con estudio ejecutivo de viabilidad (Mar – May 2018).",
          "<strong>Fabricante de Madera e Instalaciones Sanitarias:</strong> 156 servidores con plan de migración a Azure (Sep 2018 – Abr 2019).",
          "<strong>Empresa de Motores:</strong> 51 servidores analizados para decisiones de nube pública (Nov – Dic 2017).",
          "<strong>Productora de Materiales de Construcción:</strong> 33 servidores evaluados con business case para AWS (Oct 2018 – Abr 2019).",
        ],
      },
      de: {
        title: "Azure & AWS Cloud Assessments — 1.124 Server analysiert (5 Kunden)",
        org: "SoftwareONE Brasilien · Technisch-wirtschaftliche Business Cases",
        period: "Nov 2017 – Apr 2019",
        desc: "Konsolidierung von 5 Enterprise-Assessments physischer und virtueller On-Premises-Infrastrukturen inklusive Business Cases und Migrationsplänen für Azure und AWS:",
        bullets: [
          "<strong>Contact Center (Lateinamerika):</strong> 633 Server für Azure & AWS in Argentinien, Chile, Peru und Kolumbien (Apr – Jun 2018).",
          "<strong>Logistik & Transport:</strong> 251 Server mit Machbarkeitsstudie für Azure/AWS (Mär – Mai 2018).",
          "<strong>Holz- & Sanitärhersteller:</strong> 156 Server mit Azure-Migrationsplan (Sep 2018 – Apr 2019).",
          "<strong>Motorenhersteller:</strong> 51 Server zur Entscheidungsunterstützung für Public Cloud (Nov – Dez 2017).",
          "<strong>Baustoffproduzent:</strong> 33 Server mit AWS-Business-Case (Okt 2018 – Apr 2019).",
        ],
      },
    },
    {
      tier: "history",
      cat: "cloud",
      tags: ["Python", "ServiceNow", "Zabbix", "PowerPoint / Word", "Automação"],
      pt: {
        title: "RNS — Automação de Relatórios de Atendimento",
        org: "Equinix Brasil",
        period: "Mar 2020 – Ago 2021",
        desc: "Aplicação em Python que automatizou a geração de relatórios em PowerPoint e Word para clientes externos integrando dados do ServiceNow, Zabbix e BCM (chamados, SLAs de atendimento/backup e infraestrutura) para o time de Customer Success.",
      },
      en: {
        title: "RNS — Automated Service Reporting",
        org: "Equinix Brazil",
        period: "Mar 2020 – Aug 2021",
        desc: "Python application automating executive PowerPoint and Word client reports by integrating ServiceNow tickets, Zabbix monitoring, and BCM hardware telemetry (SLAs, backup, capacity) for Customer Success teams.",
      },
      es: {
        title: "RNS — Automatización de Reportes de Servicio",
        org: "Equinix Brasil",
        period: "Mar 2020 – Ago 2021",
        desc: "Aplicación en Python para generar automáticamente reportes en PowerPoint y Word integrando ServiceNow, Zabbix y BCM (incidentes, SLAs de atención/backup e infraestructura) para el equipo de Customer Success.",
      },
      de: {
        title: "RNS — Automatisierung von Service-Berichten",
        org: "Equinix Brasilien",
        period: "Mär 2020 – Aug 2021",
        desc: "Python-Anwendung zur automatisierten Erstellung von PowerPoint- und Word-Kundenberichten aus ServiceNow, Zabbix und BCM (Tickets, SLAs, Backup, Hardware-Metriken) für Customer Success.",
      },
    },
    {
      tier: "history",
      cat: "cloud",
      tags: ["AWS", "IAM", "VPC", "Treinamento Interno"],
      pt: {
        title: "AWS Multiplicadores — IAM & VPC",
        org: "Equinix Brasil",
        period: "Mar – Dez 2020",
        desc: "Desenvolvimento de material técnico e condução de 5 sessões internas de treinamento em Amazon Web Services, liderando os módulos de IAM (acesso e segurança) e VPC (redes).",
      },
      en: {
        title: "AWS Internal Multipliers — IAM & VPC",
        org: "Equinix Brazil",
        period: "Mar – Dec 2020",
        desc: "Co-developed internal AWS training curriculum and delivered 5 training sessions focused on AWS IAM (security & access) and VPC networking.",
      },
      es: {
        title: "Multiplicadores AWS — IAM y VPC",
        org: "Equinix Brasil",
        period: "Mar – Dic 2020",
        desc: "Elaboración de contenido técnico e impartición de 5 sesiones internas de capacitación en AWS, enfocadas en IAM (seguridad y accesos) y VPC (redes).",
      },
      de: {
        title: "AWS-Multiplikatoren — IAM & VPC",
        org: "Equinix Brasilien",
        period: "Mär – Dez 2020",
        desc: "Erstellung interner Schulungsinhalte und Durchführung von 5 AWS-Trainingseinheiten mit Schwerpunkt auf IAM (Zugriff & Sicherheit) und VPC (Netzwerke).",
      },
    },
    {
      tier: "history",
      cat: "cloud",
      tags: ["Python", "REST API", "Dell DOME", "Oracle Exadata", "ServiceNow"],
      pt: {
        title: "Integrações ServiceNow (Dell DOME & Oracle Cloud Control)",
        org: "Equinix Brasil",
        period: "Jul – Nov 2019",
        desc: "Desenvolvimento em Python de APIs e integrações conectando Dell Operations Manager Enterprise (DOME) e Oracle Cloud Control (Exadata) ao ServiceNow para abertura automática de chamados em falhas ou indisponibilidades de hardware.",
      },
      en: {
        title: "ServiceNow Integrations (Dell DOME & Oracle Cloud Control)",
        org: "Equinix Brazil",
        period: "Jul – Nov 2019",
        desc: "Built Python REST API integrations connecting Dell Operations Manager Enterprise (DOME) and Oracle Cloud Control (Exadata) to ServiceNow for automated incident ticketing on hardware failures.",
      },
      es: {
        title: "Integraciones ServiceNow (Dell DOME y Oracle Cloud Control)",
        org: "Equinix Brasil",
        period: "Jul – Nov 2019",
        desc: "Desarrollo en Python de APIs e integraciones entre Dell DOME y Oracle Cloud Control (Exadata) con ServiceNow para apertura automática de tickets ante fallas de hardware.",
      },
      de: {
        title: "ServiceNow-Integrationen (Dell DOME & Oracle Cloud Control)",
        org: "Equinix Brasilien",
        period: "Jul – Nov 2019",
        desc: "Entwicklung von Python-API-Integrationen zwischen Dell DOME, Oracle Cloud Control (Exadata) und ServiceNow zur automatisierten Ticketerstellung bei Hardware-Ausfällen.",
      },
    },
    {
      tier: "history",
      cat: "consulting",
      tags: ["Azure", "Migração 266 VMs", "WAF", "Automação de Custos"],
      pt: {
        title: "Cloud Migration — Consórcios & Financeira (266 Servidores)",
        org: "SoftwareONE Brasil",
        period: "Jan 2018 – Abr 2019",
        desc: "Migração on-premises para Microsoft Azure de 266 servidores, com suporte a WAF, automação de desligamento de VMs fora do horário comercial via Tags, precificação de cenários e previsão de consumo para até 2 anos.",
      },
      en: {
        title: "Cloud Migration — Financial & Consortium Group (266 Servers)",
        org: "SoftwareONE Brazil",
        period: "Jan 2018 – Apr 2019",
        desc: "On-premises to Microsoft Azure migration of 266 servers, including WAF support, tag-based off-hours VM shutdown automation, scenario pricing, and 2-year consumption forecasting.",
      },
      es: {
        title: "Cloud Migration — Consorcios y Financiera (266 Servidores)",
        org: "SoftwareONE Brasil",
        period: "Ene 2018 – Abr 2019",
        desc: "Migración on-premises a Microsoft Azure de 266 servidores, con soporte WAF, apagado automático de VMs mediante etiquetas, costeo de escenarios y proyección de consumo a 2 años.",
      },
      de: {
        title: "Cloud-Migration — Finanz- & Konsortialgruppe (266 Server)",
        org: "SoftwareONE Brasilien",
        period: "Jan 2018 – Apr 2019",
        desc: "Migration von 266 On-Premises-Servern zu Microsoft Azure inklusive WAF, tag-basierter VM-Abschaltautomatisierung, Preisszenarien und 2-Jahres-Verbrauchsprognose.",
      },
    },
    {
      tier: "history",
      cat: "consulting",
      tags: ["Cloud Advisory", "Padronização Global", "Automação"],
      pt: {
        title: "Globalização da Entrega de Cloud Advisory",
        org: "SoftwareONE Brasil · Future Datacenter",
        period: "Nov 2018 – Abr 2019",
        desc: "Atuação direta com o Head Global de entrega de serviços na melhoria, automação e compartilhamento global da metodologia de Cloud Advisory, oferta principal da área de Future Datacenter.",
      },
      en: {
        title: "Global Cloud Advisory Standardization",
        org: "SoftwareONE Brazil · Future Datacenter",
        period: "Nov 2018 – Apr 2019",
        desc: "Partnered with the Global Head of Service Delivery to standardize, automate, and scale the flagship Cloud Advisory offering within the Future Datacenter practice.",
      },
      es: {
        title: "Globalización de Cloud Advisory",
        org: "SoftwareONE Brasil · Future Datacenter",
        period: "Nov 2018 – Abr 2019",
        desc: "Colaboración directa con el Head Global de entrega de servicios para mejorar, automatizar y estandarizar globalmente la oferta de Cloud Advisory en el área de Future Datacenter.",
      },
      de: {
        title: "Globale Standardisierung von Cloud Advisory",
        org: "SoftwareONE Brasilien · Future Datacenter",
        period: "Nov 2018 – Apr 2019",
        desc: "Zusammenarbeit mit dem Global Head of Service Delivery zur Verbesserung, Automatisierung und weltweiten Skalierung des Cloud-Advisory-Angebots.",
      },
    },
    {
      tier: "history",
      cat: "consulting",
      tags: ["Microsoft EA", "Software Assurance", "Azure", "95 mil funcionários"],
      pt: {
        title: "Serviços Gerenciados Software Assurance — Banco & Adquirente",
        org: "SoftwareONE Brasil · Enterprise (95 mil func.)",
        period: "Abr 2015 – Abr 2019",
        desc: "Gestão contínua dos benefícios do contrato Microsoft para instituição financeira com mais de 95 mil funcionários: relatórios de consumo Azure e benefícios, Planning Services, Visual Studio, campanhas HUP/e-learning e treinamentos oficiais.",
      },
      en: {
        title: "Managed Software Assurance — Bank & Acquirer (95k Employees)",
        org: "SoftwareONE Brazil · Financial Sector",
        period: "Apr 2015 – Apr 2019",
        desc: "End-to-end Microsoft Enterprise Agreement benefit management for a 95,000+ employee bank and card acquirer: Azure/benefit reporting, Planning Services vouchers, Visual Studio licensing, HUP, and official training.",
      },
      es: {
        title: "Servicios Gestionados Software Assurance — Banco y Adquirente",
        org: "SoftwareONE Brasil · Enterprise (95 mil empl.)",
        period: "Abr 2015 – Abr 2019",
        desc: "Gestión integral de beneficios Microsoft para institución financiera de más de 95 mil empleados: reportes de consumo Azure, Planning Services, licencias Visual Studio, HUP y capacitaciones oficiales.",
      },
      de: {
        title: "Managed Software Assurance — Bank & Acquirer (95.000 MA)",
        org: "SoftwareONE Brasilien · Finanzsektor",
        period: "Apr 2015 – Apr 2019",
        desc: "Betreuung der Microsoft-Enterprise-Agreement-Leistungen für eine Bank mit über 95.000 Mitarbeitenden: Azure-Verbrauchsberichte, Planning Services, Visual Studio, HUP und offizielle Trainings.",
      },
    },
    {
      tier: "history",
      cat: "consulting",
      tags: ["Azure Site Recovery", "Microsoft Intune", "VMs & VPN", "ASM → ARM"],
      pt: {
        title: "Implementações Azure, Site Recovery & Microsoft Intune",
        org: "SoftwareONE Brasil · Agronegócio, Energia & Saúde",
        period: "2015 – Abr 2019",
        desc: "Entregas técnicas diversas em nuvem Microsoft: backup de File Server via Azure Site Recovery (Fabricante de Sementes), ambientes HML/PRD Azure para empresa sucroenergética (17 mil func.), MDM com Microsoft Intune para operadora de saúde (~10 mil func.), migração ASM → ARM e projeto interno de Ciclo Operacional.",
      },
      en: {
        title: "Azure Deployments, Site Recovery & Microsoft Intune",
        org: "SoftwareONE Brazil · Agribusiness, Energy & Healthcare",
        period: "2015 – Apr 2019",
        desc: "Multiple Microsoft cloud deliveries: File Server backup with Azure Site Recovery (Agribusiness), Staging/Prod Azure environments for a 17k-employee energy producer, Microsoft Intune MDM for a ~10k-employee healthcare provider, ASM → ARM migration, and internal Operational Cycle optimization.",
      },
      es: {
        title: "Implementaciones Azure, Site Recovery y Microsoft Intune",
        org: "SoftwareONE Brasil · Agroindustria, Energía y Salud",
        period: "2015 – Abr 2019",
        desc: "Diversas entregas en nube Microsoft: backup de File Server con Azure Site Recovery (Agroindustria), entornos HML/PRD Azure para sector sucroenergético (17 mil empl.), MDM Microsoft Intune para salud (~10 mil empl.), migración ASM → ARM y optimización de Ciclo Operacional.",
      },
      de: {
        title: "Azure-Implementierungen, Site Recovery & Microsoft Intune",
        org: "SoftwareONE Brasilien · Agrar, Energie & Gesundheit",
        period: "2015 – Apr 2019",
        desc: "Vielfältige Microsoft-Cloud-Projekte: File-Server-Backup via Azure Site Recovery (Saatguthersteller), Azure-Test-/Prod-Umgebungen (Energiebranche, 17.000 MA), Microsoft Intune MDM (Gesundheitswesen, ~10.000 MA), ASM→ARM-Migration und Prozessoptimierung.",
      },
    },
  ];

  let activeFilter = "all";

  function renderCard(p, lang) {
    const loc = p[lang] || p.en;
    const EXT_ICON = window.SiteCore.EXT_LINK_ICON;
    const bulletsHtml = loc.bullets
      ? `<ul class="project-bullets">${loc.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`
      : "";
    const linkHtml = p.url
      ? `<a class="project-link" href="${p.url}" target="_blank" rel="noopener noreferrer">${loc.linkLabel || p.url}${EXT_ICON}</a>`
      : "";

    return `
      <article class="project-card${p.wide ? " featured-wide" : ""}">
        <div class="project-card-top">
          <div>
            <h3>${loc.title}</h3>
            <p class="project-org">${loc.org}</p>
          </div>
          <span class="period">${loc.period}</span>
        </div>
        <p class="project-desc">${loc.desc}</p>
        ${bulletsHtml}
        <div class="project-card-footer">
          <div class="tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
          ${linkHtml}
        </div>
      </article>`;
  }

  function renderProjects(lang) {
    const ui = UI_TEXT[lang] || UI_TEXT.en;
    document.title = ui.pageTitle;
    document.getElementById("proj-eyebrow").textContent = ui.eyebrow;
    document.getElementById("proj-title").textContent = ui.title;
    document.getElementById("proj-lead").innerHTML = ui.lead;
    document.getElementById("sec-featured").textContent = ui.secFeatured;
    document.getElementById("sub-featured").textContent = ui.subFeatured;
    document.getElementById("sec-history").textContent = ui.secHistory;
    document.getElementById("sub-history").textContent = ui.subHistory;

    const filterBar = document.getElementById("filter-bar");
    filterBar.innerHTML = ui.filters
      .map((f) => {
        const count = f.id === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.cat === f.id).length;
        const active = f.id === activeFilter;
        return `<button type="button" class="filter-btn${active ? " active" : ""}" data-filter="${f.id}" aria-pressed="${active}">${f.label}<span class="filter-count">(${count})</span></button>`;
      })
      .join("");

    filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        renderProjects(window.SiteCore.getLang());
      });
    });

    const filtered = activeFilter === "all" ? PROJECTS : PROJECTS.filter((p) => p.cat === activeFilter);
    const featured = filtered.filter((p) => p.tier === "featured");
    const history = filtered.filter((p) => p.tier === "history");

    const featuredBlock = document.getElementById("block-featured");
    const historyBlock = document.getElementById("block-history");

    featuredBlock.style.display = featured.length > 0 ? "" : "none";
    historyBlock.style.display = history.length > 0 ? "" : "none";

    document.getElementById("grid-featured").innerHTML = featured.map((p) => renderCard(p, lang)).join("");
    document.getElementById("grid-history").innerHTML = history.map((p) => renderCard(p, lang)).join("");
  }

  window.SiteCore.init(renderProjects);
})();
