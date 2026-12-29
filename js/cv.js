(function () {
  const CERT_URLS = {
    dbAnalyst2026: "https://credentials.databricks.com/b11092a4-ab02-47d3-a04b-ed563c689fed",
    dbEngineer2026: "https://credentials.databricks.com/76d68e9a-c954-4f26-b4ab-b03678945c16",
    dbEngineer2022: "https://credentials.databricks.com/32e77a6d-0e7c-41af-8584-9edfad4d722a",
    awsSaa2025: "https://www.credly.com/badges/bef3764b-0528-4cb9-bbcd-518b7f9d48e7/public_url",
    awsSaa2017: "https://www.credly.com/badges/0ac1d6cb-9821-452f-9032-938828d53ab0",
    az900: "https://www.credly.com/badges/e6920930-c52c-4383-8970-31e878443cc8/public_url",
    dbLakehouse2022: "https://credentials.databricks.com/3f47c1f9-dce4-4b49-8081-ea2e67d52850",
    awsSysops2017: "https://www.credly.com/badges/9bd03ca2-72dd-4dd6-95df-1935812cc98c",
    az70533: "https://www.credly.com/badges/3d94919b-5ca8-4027-bb44-77ade81f27f2/public_url",
  };

  const CV_DATA = {
    pt: {
      pageTitle: "Henrique Brisola — Arquiteto de Soluções & Engenharia de Dados | Databricks · Azure · AWS",
      eyebrow: "Arquiteto de Soluções & Engenharia de Dados · Databricks · Azure · AWS",
      location: "Indaiatuba, SP — Brasil",
      btnPdf: "Download PDF",
      pdfHref: "assets/Henrique-Brisola-CV-PT.pdf",
      pdfFilename: "Henrique-Brisola-CV-PT.pdf",
      btnEmail: "Enviar E-mail",
      emailSubject: "Contato profissional — Currículo",
      copyEmailTitle: "Copiar e-mail",
      copyEmailCopied: "Copiado!",
      highlights: [
        { value: "10+ anos", label: "Dados, Cloud & Automação" },
        { value: "Multi-Cloud", label: "Databricks · Azure · AWS · FinOps" },
        { value: "Setores Enterprise", label: "Telecom · Aviação · Bancário · Consumo" },
      ],
      secSummary: "Resumo",
      summaryHtml:
        "Arquiteto de Soluções e Engenheiro de Dados com <strong>10+ anos</strong> em <strong>Arquitetura e Infraestrutura de Dados</strong>, <strong>Cloud (Azure e AWS)</strong>, <strong>FinOps</strong> e <strong>DevOps</strong> nos setores de Telecom, Aviação, Bancário e Consumo. Especialista em migrações estratégicas para <strong>Databricks</strong> (Synapse e PostgreSQL), governança <strong>CI/CD (Azure DevOps)</strong>, <strong>Power BI</strong>, <strong>Terraform</strong> e operação segura e escalável.",
      secExperience: "Experiência Profissional",
      minsait: {
        role: "Arquiteto de Soluções & Engenharia de Dados",
        company: "Minsait",
        place: "São Paulo, SP",
        period: "Mai 2022 – Atual",
        subroles: [
          {
            title: "Engenheiro de Dados — Vivo",
            period: "Out 2026 – Atual",
            bullets: [
              "Consultoria, arquitetura e migração de dados <strong>PostgreSQL → Databricks</strong>, aplicando boas práticas de extração, transformação e gravação de objetos em Lakehouse.",
            ],
          },
          {
            title: "Arquiteto de Infraestrutura de Dados — GOL",
            period: "Jan 2025 – Out 2026",
            bullets: [
              "Migração <strong>Synapse → Databricks</strong> (3 Workspaces), <strong>Delta Sharing</strong> e deploy automatizado de <strong>Power BI</strong> (HML/PRD) via Azure DevOps.",
              "Gestão Azure (Databricks, SQL, VNets, IAM, Monitor, Containers/Superset), FinOps de clusters e alinhamento técnico com times globais.",
            ],
          },
          {
            title: "Engenheiro de Dados — B3",
            period: "Jun – Set 2026",
            bullets: [
              "Implementação de indicadores de <strong>Day Trade Pessoa Física</strong> com <strong>SQL</strong> e <strong>PySpark</strong> em Databricks.",
            ],
          },
          {
            title: "Engenheiro de Infraestrutura — Vivo",
            period: "Set 2025 – Jun 2026",
            bullets: [
              "Projeto de <strong>FinOps em Azure</strong> com <strong>Databricks, Terraform e Power BI</strong>; migração de recursos, logs e <strong>SSO com Microsoft Entra ID</strong>.",
            ],
          },
          {
            title: "Arquiteto de Soluções — Heineken & ISA CTEEP",
            period: "Mai 2022 – Mai 2025",
            bullets: [
              "Arquitetura ETL/Power BI, governança Azure DevOps em 4 ambientes e liderança técnica de 6 profissionais (ADF, Databricks, Python e Power BI).",
            ],
          },
        ],
      },
      otherRoles: [
        {
          role: "Engenheiro de Dados",
          company: "GOL Linhas Aéreas",
          place: "São Paulo, SP",
          period: "Set 2021 – Mai 2022",
          bullets: [
            "Pipelines ETL com <strong>Azure Data Factory</strong>, <strong>Databricks</strong> (Python, Spark, Pandas, SQL) e <strong>Azure Data Lake</strong> para apoio à decisão.",
          ],
        },
        {
          role: "Managed Services Enablement Analyst",
          company: "Equinix Brasil",
          place: "São Paulo, SP",
          period: "Mai 2019 – Ago 2021",
          bullets: [
            "Automações DevOps e APIs em <strong>Python</strong> (ServiceNow, DOME, Oracle Cloud, Zabbix), relatórios de SLA, <strong>Puppet</strong> e multiplicador interno de <strong>AWS</strong>, Docker e CI/CD.",
          ],
        },
        {
          role: "Technology Services Associate Consultant",
          company: "SoftwareONE Brasil",
          place: "São Paulo, SP",
          period: "Out 2014 – Abr 2019",
          bullets: [
            "Implementação, migração (266+ VMs) e <em>Cloud Assessments</em> (1.200+ servidores) em <strong>Azure e AWS</strong> (Itaú/RedeCard, Rodobens, Atento, Duratex, Yamaha) e padronização global de Cloud Advisory.",
          ],
        },
      ],
      secCerts: "Certificações",
      certVerifyLabel: "Verificar credencial",
      certs: [
        { name: "Data Analyst Associate", year: "Out 2026", issuer: "Databricks", url: CERT_URLS.dbAnalyst2026 },
        { name: "Data Engineer Associate", year: "Mar 2026", issuer: "Databricks", url: CERT_URLS.dbEngineer2026, prevLabel: "renov. 2022", prevUrl: CERT_URLS.dbEngineer2022 },
        { name: "Solutions Architect – Associate", year: "Fev 2025", issuer: "AWS", url: CERT_URLS.awsSaa2025, prevLabel: "renov. 2017", prevUrl: CERT_URLS.awsSaa2017 },
        { name: "Azure Fundamentals (AZ-900)", year: "Dez 2022", issuer: "Microsoft Azure", url: CERT_URLS.az900 },
        { name: "Lakehouse Fundamentals", year: "Mai 2022", issuer: "Databricks", url: CERT_URLS.dbLakehouse2022 },
        { name: "SysOps Administrator – Associate", year: "Dez 2017", issuer: "AWS", url: CERT_URLS.awsSysops2017 },
        { name: "Azure Infrastructure (70-533)", year: "Jun 2016", issuer: "Microsoft · MCPS", url: CERT_URLS.az70533 },
      ],
      secSkills: "Stack Principal",
      skillGroups: [
        {
          title: "Dados & Analytics",
          tags: ["Databricks", "PySpark", "Delta Lake / Sharing", "Data Factory", "Synapse", "PostgreSQL", "Power BI", "SQL"],
        },
        {
          title: "Cloud, Segurança & FinOps",
          tags: ["Azure", "AWS", "Entra ID (SSO)", "VNets / IAM", "Azure Monitor", "FinOps", "Data Lake"],
        },
        {
          title: "DevOps, IaC & Código",
          tags: ["Python", "Terraform", "Azure DevOps", "CI/CD", "Docker", "Kubernetes", "REST APIs", "Git"],
        },
      ],
      secEducation: "Formação",
      education: [
        { degree: "Pós em Gestão Estratégica de Negócios", school: "Univ. Presbiteriana Mackenzie", date: "2020 – 2021" },
        { degree: "Bacharelado em Sistemas de Informação", school: "Anhanguera Educacional", date: "2012 – 2017" },
        { degree: "Business & English Immersion", school: "ILSC · Toronto, Canadá", date: "2014 (6 meses)" },
      ],
      secLanguages: "Idiomas",
      languages: [
        { name: "Português", level: "Nativo" },
        { name: "Inglês", level: "Avançado (Profissional)" },
        { name: "Alemão", level: "Básico" },
        { name: "Espanhol", level: "Básico" },
      ],
    },

    en: {
      pageTitle: "Henrique Brisola — Solutions Architect & Data Engineering | Databricks · Azure · AWS",
      eyebrow: "Solutions Architect & Data Engineering · Databricks · Azure · AWS",
      location: "Indaiatuba, SP — Brazil",
      btnPdf: "Download PDF",
      pdfHref: "assets/Henrique-Brisola-CV-EN.pdf",
      pdfFilename: "Henrique-Brisola-CV-EN.pdf",
      btnEmail: "Send Email",
      emailSubject: "Professional Inquiry — Resume",
      copyEmailTitle: "Copy email",
      copyEmailCopied: "Copied!",
      highlights: [
        { value: "10+ years", label: "Data, Cloud & Automation" },
        { value: "Multi-Cloud", label: "Databricks · Azure · AWS · FinOps" },
        { value: "Enterprise Sectors", label: "Telecom · Aviation · Banking · CPG" },
      ],
      secSummary: "Summary",
      summaryHtml:
        "Solutions Architect & Data Engineer with <strong>10+ years</strong> in <strong>Data Architecture & Infrastructure</strong>, <strong>Cloud (Azure & AWS)</strong>, <strong>FinOps</strong>, and <strong>DevOps</strong> across Telecom, Aviation, Banking, and CPG. Specialist in strategic migrations to <strong>Databricks</strong> (Synapse & PostgreSQL), <strong>Azure DevOps CI/CD</strong> governance, <strong>Power BI</strong>, <strong>Terraform</strong>, and secure, scalable platforms.",
      secExperience: "Professional Experience",
      minsait: {
        role: "Solutions Architect & Data Engineering",
        company: "Minsait",
        place: "São Paulo, Brazil",
        period: "May 2022 – Present",
        subroles: [
          {
            title: "Data Engineer — Vivo (Telefónica)",
            period: "Oct 2026 – Present",
            bullets: [
              "Consulting, architecture, and <strong>PostgreSQL → Databricks</strong> data migration, applying Lakehouse best practices across extraction, transformation, and loading.",
            ],
          },
          {
            title: "Data Infrastructure Architect — GOL Airlines",
            period: "Jan 2025 – Oct 2026",
            bullets: [
              "Led <strong>Synapse → Databricks</strong> migration (3 Workspaces), <strong>Delta Sharing</strong>, and automated <strong>Power BI</strong> CI/CD deployments (Staging/Prod) via Azure DevOps.",
              "Managed Azure infrastructure (Databricks, SQL, VNets, IAM, Monitor, Containers/Superset), cluster FinOps, and alignment with global teams.",
            ],
          },
          {
            title: "Data Engineer — B3 (Brazilian Stock Exchange)",
            period: "Jun – Sep 2026",
            bullets: [
              "Built retail <strong>Day Trade</strong> analytical indicators using <strong>SQL</strong> and <strong>PySpark</strong> on Databricks.",
            ],
          },
          {
            title: "Infrastructure Engineer — Vivo (Telefónica)",
            period: "Sep 2025 – Jun 2026",
            bullets: [
              "Delivered <strong>Azure FinOps</strong> cost optimization with <strong>Databricks, Terraform & Power BI</strong>; resource migrations, logging, and <strong>Microsoft Entra ID SSO</strong>.",
            ],
          },
          {
            title: "Solutions Architect — Heineken & ISA CTEEP",
            period: "May 2022 – May 2025",
            bullets: [
              "ETL/Power BI architecture, Azure DevOps governance across 4 environments, and technical leadership of 6 engineers/analysts (ADF, Databricks, Python, Power BI).",
            ],
          },
        ],
      },
      otherRoles: [
        {
          role: "Data Engineer",
          company: "GOL Linhas Aéreas",
          place: "São Paulo, Brazil",
          period: "Sep 2021 – May 2022",
          bullets: [
            "Built ETL pipelines with <strong>Azure Data Factory</strong>, <strong>Databricks</strong> (Python, Spark, Pandas, SQL), and <strong>Azure Data Lake</strong> for executive decision support.",
          ],
        },
        {
          role: "Managed Services Enablement Analyst",
          company: "Equinix Brazil",
          place: "São Paulo, Brazil",
          period: "May 2019 – Aug 2021",
          bullets: [
            "<strong>Python</strong> DevOps automations and REST APIs (ServiceNow, DOME, Oracle Cloud, Zabbix), SLA reporting, <strong>Puppet</strong>, and internal <strong>AWS</strong>, Docker & CI/CD trainer.",
          ],
        },
        {
          role: "Technology Services Associate Consultant",
          company: "SoftwareONE Brazil",
          place: "São Paulo, Brazil",
          period: "Oct 2014 – Apr 2019",
          bullets: [
            "Cloud implementations, migrations (266+ VMs), and <em>Cloud Assessments</em> (1,200+ servers) on <strong>Azure & AWS</strong> (Itaú/RedeCard, Rodobens, Atento, Duratex, Yamaha) and global Cloud Advisory.",
          ],
        },
      ],
      secCerts: "Certifications",
      certVerifyLabel: "Verify credential",
      certs: [
        { name: "Data Analyst Associate", year: "Oct 2026", issuer: "Databricks", url: CERT_URLS.dbAnalyst2026 },
        { name: "Data Engineer Associate", year: "Mar 2026", issuer: "Databricks", url: CERT_URLS.dbEngineer2026, prevLabel: "ren. 2022", prevUrl: CERT_URLS.dbEngineer2022 },
        { name: "Solutions Architect – Associate", year: "Feb 2025", issuer: "AWS", url: CERT_URLS.awsSaa2025, prevLabel: "ren. 2017", prevUrl: CERT_URLS.awsSaa2017 },
        { name: "Azure Fundamentals (AZ-900)", year: "Dec 2022", issuer: "Microsoft Azure", url: CERT_URLS.az900 },
        { name: "Lakehouse Fundamentals", year: "May 2022", issuer: "Databricks", url: CERT_URLS.dbLakehouse2022 },
        { name: "SysOps Administrator – Associate", year: "Dec 2017", issuer: "AWS", url: CERT_URLS.awsSysops2017 },
        { name: "Azure Infrastructure (70-533)", year: "Jun 2016", issuer: "Microsoft · MCPS", url: CERT_URLS.az70533 },
      ],
      secSkills: "Core Stack",
      skillGroups: [
        {
          title: "Data & Analytics",
          tags: ["Databricks", "PySpark", "Delta Lake / Sharing", "Data Factory", "Synapse", "PostgreSQL", "Power BI", "SQL"],
        },
        {
          title: "Cloud, Security & FinOps",
          tags: ["Azure", "AWS", "Entra ID (SSO)", "VNets / IAM", "Azure Monitor", "FinOps", "Data Lake"],
        },
        {
          title: "DevOps, IaC & Code",
          tags: ["Python", "Terraform", "Azure DevOps", "CI/CD", "Docker", "Kubernetes", "REST APIs", "Git"],
        },
      ],
      secEducation: "Education",
      education: [
        { degree: "Postgrad in Strategic Business Management", school: "Mackenzie Presbyterian University", date: "2020 – 2021" },
        { degree: "B.Sc. in Information Systems", school: "Anhanguera Educacional", date: "2012 – 2017" },
        { degree: "Business & English Immersion", school: "ILSC · Toronto, Canada", date: "2014 (6 months)" },
      ],
      secLanguages: "Languages",
      languages: [
        { name: "Portuguese", level: "Native" },
        { name: "English", level: "Professional Working" },
        { name: "German", level: "Elementary" },
        { name: "Spanish", level: "Elementary" },
      ],
    },

    es: {
      pageTitle: "Henrique Brisola — Arquitecto de Soluciones e Ingeniería de Datos | Databricks · Azure · AWS",
      eyebrow: "Arquitecto de Soluciones e Ingeniería de Datos · Databricks · Azure · AWS",
      location: "Indaiatuba, SP — Brasil",
      btnPdf: "Descargar PDF",
      pdfHref: "assets/Henrique-Brisola-CV-ES.pdf",
      pdfFilename: "Henrique-Brisola-CV-ES.pdf",
      btnEmail: "Enviar Correo",
      emailSubject: "Contacto profesional — Currículum",
      copyEmailTitle: "Copiar correo",
      copyEmailCopied: "¡Copiado!",
      highlights: [
        { value: "10+ años", label: "Datos, Cloud y Automatización" },
        { value: "Multi-Cloud", label: "Databricks · Azure · AWS · FinOps" },
        { value: "Sectores Enterprise", label: "Telecom · Aviación · Banca · Consumo" },
      ],
      secSummary: "Resumen",
      summaryHtml:
        "Arquitecto de Soluciones e Ingeniero de Datos con <strong>10+ años</strong> en <strong>Arquitectura e Infraestructura de Datos</strong>, <strong>Cloud (Azure y AWS)</strong>, <strong>FinOps</strong> y <strong>DevOps</strong> en Telecom, Aviación, Banca y Consumo. Especialista en migraciones estratégicas a <strong>Databricks</strong> (Synapse y PostgreSQL), gobierno <strong>CI/CD (Azure DevOps)</strong>, <strong>Power BI</strong>, <strong>Terraform</strong> y operación escalable.",
      secExperience: "Experiencia Profesional",
      minsait: {
        role: "Arquitecto de Soluciones e Ingeniería de Datos",
        company: "Minsait",
        place: "São Paulo, Brasil",
        period: "May 2022 – Actual",
        subroles: [
          {
            title: "Ingeniero de Datos — Vivo (Telefónica)",
            period: "Oct 2026 – Actual",
            bullets: [
              "Consultoría, arquitectura y migración de datos <strong>PostgreSQL → Databricks</strong>, aplicando buenas prácticas de extracción, transformación y carga en Lakehouse.",
            ],
          },
          {
            title: "Arquitecto de Infraestructura de Datos — GOL",
            period: "Ene 2025 – Oct 2026",
            bullets: [
              "Migración <strong>Synapse → Databricks</strong> (3 Workspaces), <strong>Delta Sharing</strong> y despliegues automatizados de <strong>Power BI</strong> (HML/PRD) vía Azure DevOps.",
              "Gestión Azure (Databricks, SQL, VNets, IAM, Monitor, Containers/Superset), FinOps de clústeres y alineación técnica con equipos globales.",
            ],
          },
          {
            title: "Ingeniero de Datos — B3 (Bolsa de Brasil)",
            period: "Jun – Sep 2026",
            bullets: [
              "Implementación de indicadores de <strong>Day Trade Persona Física</strong> con <strong>SQL</strong> y <strong>PySpark</strong> en Databricks.",
            ],
          },
          {
            title: "Ingeniero de Infraestructura — Vivo (Telefónica)",
            period: "Sep 2025 – Jun 2026",
            bullets: [
              "Proyecto de <strong>FinOps en Azure</strong> con <strong>Databricks, Terraform y Power BI</strong>; migración de recursos, logs y <strong>SSO con Microsoft Entra ID</strong>.",
            ],
          },
          {
            title: "Arquitecto de Soluciones — Heineken e ISA CTEEP",
            period: "May 2022 – May 2025",
            bullets: [
              "Arquitectura ETL/Power BI, gobierno Azure DevOps en 4 entornos y liderazgo técnico de 6 profesionales (ADF, Databricks, Python y Power BI).",
            ],
          },
        ],
      },
      otherRoles: [
        {
          role: "Ingeniero de Datos",
          company: "GOL Linhas Aéreas",
          place: "São Paulo, Brasil",
          period: "Sep 2021 – May 2022",
          bullets: [
            "Pipelines ETL con <strong>Azure Data Factory</strong>, <strong>Databricks</strong> (Python, Spark, Pandas, SQL) y <strong>Azure Data Lake</strong> para apoyo a la toma de decisiones.",
          ],
        },
        {
          role: "Managed Services Enablement Analyst",
          company: "Equinix Brasil",
          place: "São Paulo, Brasil",
          period: "May 2019 – Ago 2021",
          bullets: [
            "Automatizaciones DevOps y APIs en <strong>Python</strong> (ServiceNow, DOME, Oracle Cloud, Zabbix), reportes de SLA, <strong>Puppet</strong> y formador interno de <strong>AWS</strong>, Docker y CI/CD.",
          ],
        },
        {
          role: "Technology Services Associate Consultant",
          company: "SoftwareONE Brasil",
          place: "São Paulo, Brasil",
          period: "Oct 2014 – Abr 2019",
          bullets: [
            "Implementación, migración (266+ VMs) y <em>Cloud Assessments</em> (1.200+ servidores) en <strong>Azure y AWS</strong> (Itaú/RedeCard, Rodobens, Atento, Duratex, Yamaha) y estandarización global de Cloud Advisory.",
          ],
        },
      ],
      secCerts: "Certificaciones",
      certVerifyLabel: "Verificar credencial",
      certs: [
        { name: "Data Analyst Associate", year: "Oct 2026", issuer: "Databricks", url: CERT_URLS.dbAnalyst2026 },
        { name: "Data Engineer Associate", year: "Mar 2026", issuer: "Databricks", url: CERT_URLS.dbEngineer2026, prevLabel: "renov. 2022", prevUrl: CERT_URLS.dbEngineer2022 },
        { name: "Solutions Architect – Associate", year: "Feb 2025", issuer: "AWS", url: CERT_URLS.awsSaa2025, prevLabel: "renov. 2017", prevUrl: CERT_URLS.awsSaa2017 },
        { name: "Azure Fundamentals (AZ-900)", year: "Dic 2022", issuer: "Microsoft Azure", url: CERT_URLS.az900 },
        { name: "Lakehouse Fundamentals", year: "May 2022", issuer: "Databricks", url: CERT_URLS.dbLakehouse2022 },
        { name: "SysOps Administrator – Associate", year: "Dic 2017", issuer: "AWS", url: CERT_URLS.awsSysops2017 },
        { name: "Azure Infrastructure (70-533)", year: "Jun 2016", issuer: "Microsoft · MCPS", url: CERT_URLS.az70533 },
      ],
      secSkills: "Stack Principal",
      skillGroups: [
        {
          title: "Datos y Analytics",
          tags: ["Databricks", "PySpark", "Delta Lake / Sharing", "Data Factory", "Synapse", "PostgreSQL", "Power BI", "SQL"],
        },
        {
          title: "Cloud, Seguridad y FinOps",
          tags: ["Azure", "AWS", "Entra ID (SSO)", "VNets / IAM", "Azure Monitor", "FinOps", "Data Lake"],
        },
        {
          title: "DevOps, IaC y Código",
          tags: ["Python", "Terraform", "Azure DevOps", "CI/CD", "Docker", "Kubernetes", "REST APIs", "Git"],
        },
      ],
      secEducation: "Formación",
      education: [
        { degree: "Posgrado en Gestión Estratégica de Negocios", school: "Univ. Presbiteriana Mackenzie", date: "2020 – 2021" },
        { degree: "Grado en Sistemas de Información", school: "Anhanguera Educacional", date: "2012 – 2017" },
        { degree: "Business & English Immersion", school: "ILSC · Toronto, Canadá", date: "2014 (6 meses)" },
      ],
      secLanguages: "Idiomas",
      languages: [
        { name: "Portugués", level: "Nativo" },
        { name: "Inglés", level: "Avanzado (Profesional)" },
        { name: "Alemán", level: "Básico" },
        { name: "Español", level: "Básico" },
      ],
    },

    de: {
      pageTitle: "Henrique Brisola — Solutions Architect & Data Engineering | Databricks · Azure · AWS",
      eyebrow: "Solutions Architect & Data Engineering · Databricks · Azure · AWS",
      location: "Indaiatuba, SP — Brasilien",
      btnPdf: "PDF herunterladen",
      pdfHref: "assets/Henrique-Brisola-CV-DE.pdf",
      pdfFilename: "Henrique-Brisola-CV-DE.pdf",
      btnEmail: "E-Mail senden",
      emailSubject: "Berufliche Anfrage — Lebenslauf",
      copyEmailTitle: "E-Mail kopieren",
      copyEmailCopied: "Kopiert!",
      highlights: [
        { value: "10+ Jahre", label: "Daten, Cloud & Automatisierung" },
        { value: "Multi-Cloud", label: "Databricks · Azure · AWS · FinOps" },
        { value: "Branchenfokus", label: "Telekom · Luftfahrt · Banken · Konsum" },
      ],
      secSummary: "Kurzprofil",
      summaryHtml:
        "Solutions Architect & Data Engineer mit <strong>10+ Jahren</strong> Erfahrung in <strong>Datenarchitektur & -infrastruktur</strong>, <strong>Cloud (Azure & AWS)</strong>, <strong>FinOps</strong> und <strong>DevOps</strong> in Telekom, Luftfahrt, Banken und Konsumgütern. Spezialisiert auf <strong>Databricks</strong>-Migrationen (Synapse & PostgreSQL), <strong>Azure DevOps CI/CD</strong>, <strong>Power BI</strong>, <strong>Terraform</strong> und skalierbare Plattformen.",
      secExperience: "Berufserfahrung",
      minsait: {
        role: "Solutions Architect & Data Engineering",
        company: "Minsait",
        place: "São Paulo, Brasilien",
        period: "Mai 2022 – Heute",
        subroles: [
          {
            title: "Data Engineer — Vivo (Telefónica)",
            period: "Okt 2026 – Heute",
            bullets: [
              "Beratung, Architektur und Datenmigration <strong>PostgreSQL → Databricks</strong> nach Lakehouse-Best-Practices für Extraktion, Transformation und Speicherung.",
            ],
          },
          {
            title: "Data Infrastructure Architect — GOL Airlines",
            period: "Jan 2025 – Okt 2026",
            bullets: [
              "Migration <strong>Synapse → Databricks</strong> (3 Workspaces), <strong>Delta Sharing</strong> und automatisierte <strong>Power-BI</strong>-Deployments (Test/Prod) via Azure DevOps.",
              "Azure-Infrastruktur (Databricks, SQL, VNets, IAM, Monitor, Container/Superset), Cluster-FinOps und Zusammenarbeit mit globalen Teams.",
            ],
          },
          {
            title: "Data Engineer — B3 (Brasilianische Börse)",
            period: "Jun – Sep 2026",
            bullets: [
              "Entwicklung von Kennzahlen für <strong>Retail Day Trading</strong> mit <strong>SQL</strong> und <strong>PySpark</strong> auf Databricks.",
            ],
          },
          {
            title: "Infrastructure Engineer — Vivo (Telefónica)",
            period: "Sep 2025 – Jun 2026",
            bullets: [
              "<strong>Azure-FinOps</strong> zur Kostenoptimierung mit <strong>Databricks, Terraform & Power BI</strong>; Ressourcenmigration, Logs und <strong>Microsoft Entra ID SSO</strong>.",
            ],
          },
          {
            title: "Solutions Architect — Heineken & ISA CTEEP",
            period: "Mai 2022 – Mai 2025",
            bullets: [
              "ETL/Power-BI-Architektur, Azure-DevOps-Governance in 4 Umgebungen und technische Leitung von 6 Spezialisten (ADF, Databricks, Python, Power BI).",
            ],
          },
        ],
      },
      otherRoles: [
        {
          role: "Data Engineer",
          company: "GOL Linhas Aéreas",
          place: "São Paulo, Brasilien",
          period: "Sep 2021 – Mai 2022",
          bullets: [
            "ETL-Pipelines mit <strong>Azure Data Factory</strong>, <strong>Databricks</strong> (Python, Spark, Pandas, SQL) und <strong>Azure Data Lake</strong> zur Entscheidungsunterstützung.",
          ],
        },
        {
          role: "Managed Services Enablement Analyst",
          company: "Equinix Brasil",
          place: "São Paulo, Brasilien",
          period: "Mai 2019 – Aug 2021",
          bullets: [
            "<strong>Python</strong>-DevOps-Automatisierung & REST-APIs (ServiceNow, DOME, Oracle Cloud, Zabbix), SLA-Berichte, <strong>Puppet</strong> sowie interner <strong>AWS</strong>-, Docker- & CI/CD-Trainer.",
          ],
        },
        {
          role: "Technology Services Associate Consultant",
          company: "SoftwareONE Brasil",
          place: "São Paulo, Brasilien",
          period: "Okt 2014 – Apr 2019",
          bullets: [
            "Implementierung, Migration (266+ VMs) & <em>Cloud Assessments</em> (1.200+ Server) in <strong>Azure & AWS</strong> (Itaú/RedeCard, Rodobens, Atento, Duratex, Yamaha) sowie globales Cloud Advisory.",
          ],
        },
      ],
      secCerts: "Zertifizierungen",
      certVerifyLabel: "Zertifikat prüfen",
      certs: [
        { name: "Data Analyst Associate", year: "Okt 2026", issuer: "Databricks", url: CERT_URLS.dbAnalyst2026 },
        { name: "Data Engineer Associate", year: "Mär 2026", issuer: "Databricks", url: CERT_URLS.dbEngineer2026, prevLabel: "ern. 2022", prevUrl: CERT_URLS.dbEngineer2022 },
        { name: "Solutions Architect – Associate", year: "Feb 2025", issuer: "AWS", url: CERT_URLS.awsSaa2025, prevLabel: "ern. 2017", prevUrl: CERT_URLS.awsSaa2017 },
        { name: "Azure Fundamentals (AZ-900)", year: "Dez 2022", issuer: "Microsoft Azure", url: CERT_URLS.az900 },
        { name: "Lakehouse Fundamentals", year: "Mai 2022", issuer: "Databricks", url: CERT_URLS.dbLakehouse2022 },
        { name: "SysOps Administrator – Associate", year: "Dez 2017", issuer: "AWS", url: CERT_URLS.awsSysops2017 },
        { name: "Azure Infrastructure (70-533)", year: "Jun 2016", issuer: "Microsoft · MCPS", url: CERT_URLS.az70533 },
      ],
      secSkills: "Kern-Stack",
      skillGroups: [
        {
          title: "Daten & Analytics",
          tags: ["Databricks", "PySpark", "Delta Lake / Sharing", "Data Factory", "Synapse", "PostgreSQL", "Power BI", "SQL"],
        },
        {
          title: "Cloud, Sicherheit & FinOps",
          tags: ["Azure", "AWS", "Entra ID (SSO)", "VNets / IAM", "Azure Monitor", "FinOps", "Data Lake"],
        },
        {
          title: "DevOps, IaC & Code",
          tags: ["Python", "Terraform", "Azure DevOps", "CI/CD", "Docker", "Kubernetes", "REST APIs", "Git"],
        },
      ],
      secEducation: "Ausbildung",
      education: [
        { degree: "Postgrad. Strategische Unternehmensführung", school: "Univ. Presbiteriana Mackenzie", date: "2020 – 2021" },
        { degree: "B.Sc. Informationssysteme", school: "Anhanguera Educacional", date: "2012 – 2017" },
        { degree: "Business & English Immersion", school: "ILSC · Toronto, Kanada", date: "2014 (6 Monate)" },
      ],
      secLanguages: "Sprachen",
      languages: [
        { name: "Portugiesisch", level: "Muttersprache" },
        { name: "Englisch", level: "Berufssicher (B2/C1)" },
        { name: "Deutsch", level: "Grundkenntnisse" },
        { name: "Spanisch", level: "Grundkenntnisse" },
      ],
    },
  };

  let copyResetTimer = null;

  function renderCV(lang) {
    const t = CV_DATA[lang] || CV_DATA.en;
    const EMAIL = window.SiteCore.EMAIL_ADDRESS;
    const EXT_ICON = window.SiteCore.EXT_LINK_ICON;

    document.title = t.pageTitle;
    document.getElementById("eyebrow").textContent = t.eyebrow;
    document.getElementById("location-text").textContent = t.location;

    const copyBtn = document.getElementById("btn-copy-email");
    if (copyBtn) {
      copyBtn.setAttribute("title", t.copyEmailTitle);
      copyBtn.setAttribute("aria-label", `${t.copyEmailTitle}: ${EMAIL}`);
      const label = document.getElementById("copy-email-label");
      if (label) label.textContent = EMAIL;
      copyBtn.classList.remove("copied");
    }

    const pdfBtn = document.getElementById("btn-pdf");
    pdfBtn.href = t.pdfHref;
    pdfBtn.setAttribute("download", t.pdfFilename);
    document.getElementById("btn-pdf-label").textContent = t.btnPdf;

    const emailBtn = document.getElementById("btn-email");
    emailBtn.href = `mailto:${EMAIL}?subject=${encodeURIComponent(t.emailSubject)}`;
    document.getElementById("btn-email-label").textContent = t.btnEmail;

    document.getElementById("highlights-bar").innerHTML = t.highlights
      .map(
        (h) => `
        <div class="highlight-item">
          <span class="highlight-value">${h.value}</span>
          <span class="highlight-label">${h.label}</span>
        </div>`
      )
      .join("");

    document.getElementById("sec-summary").textContent = t.secSummary;
    document.getElementById("summary-text").innerHTML = t.summaryHtml;

    document.getElementById("sec-experience").textContent = t.secExperience;
    const m = t.minsait;
    const minsaitHtml = `
      <article class="role">
        <div class="role-header">
          <div>
            <h3>${m.role}</h3>
            <p class="company">${m.company} <span class="sep">·</span> ${m.place}</p>
          </div>
          <span class="period">${m.period}</span>
        </div>
        <div class="subroles">
          ${m.subroles
            .map(
              (sr) => `
            <div class="subrole">
              <div class="subrole-header">
                <span class="subrole-title">${sr.title}</span>
                <span class="subrole-period">${sr.period}</span>
              </div>
              <ul class="role-list">
                ${sr.bullets.map((b) => `<li>${b}</li>`).join("")}
              </ul>
            </div>`
            )
            .join("")}
        </div>
      </article>`;

    const othersHtml = t.otherRoles
      .map(
        (r) => `
        <article class="role">
          <div class="role-header">
            <div>
              <h3>${r.role}</h3>
              <p class="company">${r.company} <span class="sep">·</span> ${r.place}</p>
            </div>
            <span class="period">${r.period}</span>
          </div>
          <ul class="role-list">
            ${r.bullets.map((b) => `<li>${b}</li>`).join("")}
          </ul>
        </article>`
      )
      .join("");

    document.getElementById("timeline").innerHTML = minsaitHtml + othersHtml;

    document.getElementById("sec-certs").textContent = t.secCerts;
    document.getElementById("cert-list").innerHTML = t.certs
      .map((c) => {
        const prevHtml = c.prevUrl
          ? ` · <a class="cert-prev-link" href="${c.prevUrl}" target="_blank" rel="noopener noreferrer" title="${t.certVerifyLabel}: ${c.name} (${c.prevLabel})">${c.prevLabel}</a>`
          : "";
        return `
        <li class="cert-item">
          <div class="cert-top">
            <a class="cert-link" href="${c.url}" target="_blank" rel="noopener noreferrer" title="${t.certVerifyLabel}: ${c.name}">
              <span class="cert-name">${c.name}</span>${EXT_ICON}
            </a>
            <span class="cert-year">${c.year}</span>
          </div>
          <span class="cert-issuer">${c.issuer}${prevHtml}</span>
        </li>`;
      })
      .join("");

    document.getElementById("sec-skills").textContent = t.secSkills;
    document.getElementById("skills-container").innerHTML = t.skillGroups
      .map(
        (g) => `
        <div class="skill-group">
          <h3>${g.title}</h3>
          <div class="tags">
            ${g.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");

    document.getElementById("sec-education").textContent = t.secEducation;
    document.getElementById("edu-list").innerHTML = t.education
      .map(
        (e) => `
        <div class="edu-item">
          <h3>${e.degree}</h3>
          <p class="edu-school">${e.school} <span class="sep">·</span> <span class="edu-date-inline">${e.date}</span></p>
        </div>`
      )
      .join("");

    document.getElementById("sec-languages").textContent = t.secLanguages;
    document.getElementById("lang-list").innerHTML = t.languages
      .map((l) => `<li><span>${l.name}</span><strong>${l.level}</strong></li>`)
      .join("");
  }

  async function copyEmailToClipboard() {
    const btn = document.getElementById("btn-copy-email");
    const label = document.getElementById("copy-email-label");
    if (!btn || !label) return;
    const EMAIL = window.SiteCore.EMAIL_ADDRESS;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(EMAIL);
      } else {
        const tmp = document.createElement("textarea");
        tmp.value = EMAIL;
        tmp.setAttribute("readonly", "");
        tmp.style.position = "absolute";
        tmp.style.left = "-9999px";
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
      }
      const t = CV_DATA[window.SiteCore.getLang()] || CV_DATA.en;
      btn.classList.add("copied");
      label.textContent = t.copyEmailCopied;
      if (copyResetTimer) clearTimeout(copyResetTimer);
      copyResetTimer = setTimeout(() => {
        btn.classList.remove("copied");
        label.textContent = EMAIL;
      }, 1800);
    } catch (_) {}
  }

  document.addEventListener("DOMContentLoaded", () => {
    const copyBtn = document.getElementById("btn-copy-email");
    if (copyBtn) copyBtn.addEventListener("click", copyEmailToClipboard);
  });

  window.SiteCore.init(renderCV);
})();
