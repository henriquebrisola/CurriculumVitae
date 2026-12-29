(function () {
  const HOBBY_ICONS = {
    music: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
    sports: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M4.93 4.93c4.08 2.38 8.38 6.68 10.76 10.76M19.07 4.93c-2.38 4.08-6.68 8.38-10.76 10.76"/></svg>`,
    games: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="3"/><path d="M6 12h4m-2-2v4m7-3h.01M18 13h.01"/></svg>`,
    nature: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
  };

  const ABOUT_DATA = {
    pt: {
      pageTitle: "Além do Código — Cursos, Voluntariado & Hobbies · Henrique Brisola",
      eyebrow: "Aprendizado Contínuo · Comunidade · Interesses",
      title: "Além do Código",
      lead: "Formação técnica complementar, atuação como instrutor interno, trabalho voluntário em liderança comunitária e hobbies que fazem parte da minha rotina.",
      secCourses: "Cursos Técnicos",
      courses: [
        { name: "AZ-204: Developing Microsoft Azure Solutions", org: "Minsait" },
        { name: "Linux System Administrator", org: "Equinix Brasil" },
        { name: "Python — Programa Multiplicadores", org: "Equinix Brasil" },
        { name: "Semana da Computação em Nuvem", org: "Equinix Brasil" },
        { name: "SysOps Associate Course", org: "SoftwareONE Brasil" },
      ],
      secTeaching: "Docência & Multiplicação Técnica",
      teaching: [
        {
          title: "Engenharia de Dados Moderna com Databricks (16h)",
          meta: "Minsait · Set – Out 2026",
          desc: "Criação e ministração de treinamento interno para capacitação prática de equipes técnicas em Databricks e arquitetura Lakehouse.",
        },
        {
          title: "AWS Multiplicadores — IAM & VPC (5 sessões)",
          meta: "Equinix Brasil · Mar – Dez 2020",
          desc: "Elaboração de conteúdo e condução de 5 sessões internas compartilhando boas práticas de segurança (IAM) e redes (VPC) na AWS.",
        },
      ],
      secVolunteering: "Voluntariado & Liderança Comunitária",
      volunteering: [
        {
          org: "Igreja Presbiteriana do Parque",
          category: "Arte, Cultura & Áudio",
          period: "Ago 2023 – Atual",
          roles: [
            {
              title: "Líder da Equipe de Som e Gravação",
              period: "Mar 2025 – Atual",
              desc: "Liderança do time técnico da mesa de som, conduzindo planejamento, acompanhamento e melhorias contínuas para garantir qualidade, disponibilidade e evolução do serviço de áudio, captação e publicação no YouTube, em diálogo direto com a liderança de louvor e o conselho da igreja.",
            },
            {
              title: "Baterista",
              period: "Dez 2023 – Atual",
              desc: "Baterista da banda nos cultos dominicais e eventos especiais.",
            },
            {
              title: "Técnico de Som e Gravação",
              period: "Ago 2023 – Atual",
              desc: "Montagem, equalização e gravação dos cultos dominicais, ensaios, eventos e pregações.",
            },
          ],
        },
        {
          org: "Igreja Presbiteriana de Pinheiros",
          category: "Crianças & Logística",
          period: "Jul 2022 – Jul 2023",
          roles: [
            {
              title: "Auxiliar na Escola Bíblica Dominical",
              period: "Jul 2022 – Jul 2023",
              desc: "Responsável pela separação e distribuição de lanches para 15 salas e pelo processo seguro de entrega de aproximadamente 150 crianças (2 a 15 anos) aos pais.",
            },
          ],
        },
        {
          org: "Igreja Presbiteriana Independente do Ipiranga",
          category: "Liderança Jovem & Serviços Sociais",
          period: "Jan 2010 – Jan 2017",
          roles: [
            {
              title: "Liderança de Adolescentes",
              period: "Jan 2013 – Jan 2017",
              desc: "Atuação em conjunto com outros 3 líderes na organização de encontros e eventos, criando um ambiente acolhedor e motivado que ampliou a participação de 4–7 para 10–15 adolescentes, com formação de novos líderes jovens.",
            },
            {
              title: "Técnico de Som",
              period: "Jan 2010 – Dez 2013",
              desc: "Operação de sistema de som analógico para 1 a 4 bandas, elevando a qualidade de áudio e mantendo o padrão de entrega mesmo com redução da equipe (de 5 para 3 voluntários).",
            },
            {
              title: "Gravação e Mídia (YouTube)",
              period: "Jan 2010 – Dez 2013",
              desc: "Aprimoramento da qualidade de vídeos no YouTube integrando filmagem em alta definição ao sistema de som analógico, gerando apresentações mais nítidas e aumento de visualizações em poucas semanas.",
            },
          ],
        },
      ],
      secHobbies: "Hobbies & Interesses",
      hobbies: [
        { icon: "music", title: "Música", items: ["Bateria", "Guitarra"] },
        { icon: "sports", title: "Esportes", items: ["Vôlei", "Ping Pong", "Pebolim"] },
        { icon: "games", title: "Jogos & Estratégia", items: ["Jogos de Tabuleiro", "Videogames"] },
        { icon: "nature", title: "Cultivo & Foco", items: ["Bonsai"] },
      ],
    },

    en: {
      pageTitle: "Beyond Code — Courses, Volunteering & Hobbies · Henrique Brisola",
      eyebrow: "Continuous Learning · Community · Interests",
      title: "Beyond Code",
      lead: "Technical coursework, internal instruction, community leadership through volunteering, and hobbies that keep life balanced beyond engineering.",
      secCourses: "Technical Courses",
      courses: [
        { name: "AZ-204: Developing Microsoft Azure Solutions", org: "Minsait" },
        { name: "Linux System Administrator", org: "Equinix Brazil" },
        { name: "Python — Multipliers Program", org: "Equinix Brazil" },
        { name: "Cloud Computing Week", org: "Equinix Brazil" },
        { name: "SysOps Associate Course", org: "SoftwareONE Brazil" },
      ],
      secTeaching: "Teaching & Knowledge Sharing",
      teaching: [
        {
          title: "Modern Data Engineering with Databricks (16h)",
          meta: "Minsait · Sep – Oct 2026",
          desc: "Designed and taught a 16-hour internal course training technical teams on Databricks and Lakehouse engineering practices.",
        },
        {
          title: "AWS Multipliers — IAM & VPC (5 sessions)",
          meta: "Equinix Brazil · Mar – Dec 2020",
          desc: "Built course material and delivered 5 internal AWS training sessions covering security/access (IAM) and networking (VPC).",
        },
      ],
      secVolunteering: "Volunteering & Community Leadership",
      volunteering: [
        {
          org: "Igreja Presbiteriana do Parque",
          category: "Arts, Culture & Audio",
          period: "Aug 2023 – Present",
          roles: [
            {
              title: "Sound & Recording Team Leader",
              period: "Mar 2025 – Present",
              desc: "Lead the soundboard technical team—planning, tracking, and proposing continuous improvements for audio quality, availability, recording, and YouTube broadcasts alongside worship leadership and church elders.",
            },
            {
              title: "Drummer",
              period: "Dec 2023 – Present",
              desc: "Band drummer for weekly Sunday services and special events.",
            },
            {
              title: "Sound & Recording Technician",
              period: "Aug 2023 – Present",
              desc: "Setup, equalization, and recording of Sunday services, rehearsals, events, and sermons.",
            },
          ],
        },
        {
          org: "Igreja Presbiteriana de Pinheiros",
          category: "Children & Logistics",
          period: "Jul 2022 – Jul 2023",
          roles: [
            {
              title: "Sunday School Support Volunteer",
              period: "Jul 2022 – Jul 2023",
              desc: "Coordinated snack preparation/distribution across 15 classrooms and safe parent pick-up for roughly 150 children (ages 2 to 15).",
            },
          ],
        },
        {
          org: "Igreja Presbiteriana Independente do Ipiranga",
          category: "Youth Leadership & Social Services",
          period: "Jan 2010 – Jan 2017",
          roles: [
            {
              title: "Teenagers Ministry Leader",
              period: "Jan 2013 – Jan 2017",
              desc: "Partnered with 3 fellow leaders to organize schedules and events, fostering a welcoming group that grew from 4–7 to 10–15 teenagers while mentoring two teens into leadership roles.",
            },
            {
              title: "Sound Technician",
              period: "Jan 2010 – Dec 2013",
              desc: "Operated analog sound systems for 1 to 4 live bands, elevating audio quality and maintaining service standards even when staff size dropped from 5 to 3 volunteers.",
            },
            {
              title: "Media & YouTube Recording",
              period: "Jan 2010 – Dec 2013",
              desc: "Upgraded YouTube recordings by pairing HQ video capture with the analog audio board, delivering clearer presentations and higher views within weeks.",
            },
          ],
        },
      ],
      secHobbies: "Hobbies & Interests",
      hobbies: [
        { icon: "music", title: "Music", items: ["Drums", "Guitar"] },
        { icon: "sports", title: "Sports", items: ["Volleyball", "Table Tennis", "Foosball"] },
        { icon: "games", title: "Games & Strategy", items: ["Board Games", "Video Games"] },
        { icon: "nature", title: "Craft & Focus", items: ["Bonsai"] },
      ],
    },

    es: {
      pageTitle: "Más allá del Código — Cursos, Voluntariado y Hobbies · Henrique Brisola",
      eyebrow: "Aprendizaje Continuo · Comunidad · Intereses",
      title: "Más allá del Código",
      lead: "Formación técnica complementaria, experiencia como instructor interno, liderazgo comunitario en voluntariado y pasatiempos que equilibran mi rutina.",
      secCourses: "Cursos Técnicos",
      courses: [
        { name: "AZ-204: Developing Microsoft Azure Solutions", org: "Minsait" },
        { name: "Linux System Administrator", org: "Equinix Brasil" },
        { name: "Python — Programa Multiplicadores", org: "Equinix Brasil" },
        { name: "Semana de la Computación en la Nube", org: "Equinix Brasil" },
        { name: "SysOps Associate Course", org: "SoftwareONE Brasil" },
      ],
      secTeaching: "Docencia y Capacitación Técnica",
      teaching: [
        {
          title: "Ingeniería de Datos Moderna con Databricks (16h)",
          meta: "Minsait · Sep – Oct 2026",
          desc: "Diseño e impartición de curso interno de 16 horas capacitando equipos técnicos en Databricks y arquitectura Lakehouse.",
        },
        {
          title: "Multiplicadores AWS — IAM y VPC (5 sesiones)",
          meta: "Equinix Brasil · Mar – Dic 2020",
          desc: "Elaboración de contenidos y conducción de 5 sesiones internas sobre seguridad/accesos (IAM) y redes (VPC) en AWS.",
        },
      ],
      secVolunteering: "Voluntariado y Liderazgo Comunitario",
      volunteering: [
        {
          org: "Igreja Presbiteriana do Parque",
          category: "Arte, Cultura y Audio",
          period: "Ago 2023 – Actual",
          roles: [
            {
              title: "Líder del Equipo de Sonido y Grabación",
              period: "Mar 2025 – Actual",
              desc: "Liderazgo del equipo técnico de sonido, planificando mejoras continuas de calidad, disponibilidad, grabación y transmisión en YouTube en coordinación directa con los líderes y el consejo de la iglesia.",
            },
            {
              title: "Baterista",
              period: "Dic 2023 – Actual",
              desc: "Baterista de la banda en los cultos dominicales y eventos especiales.",
            },
            {
              title: "Técnico de Sonido y Grabación",
              period: "Ago 2023 – Actual",
              desc: "Montaje, ecualización y grabación de servicios dominicales, ensayos, eventos y prédicas.",
            },
          ],
        },
        {
          org: "Igreja Presbiteriana de Pinheiros",
          category: "Niñez y Logística",
          period: "Jul 2022 – Jul 2023",
          roles: [
            {
              title: "Auxiliar en Escuela Bíblica Dominical",
              period: "Jul 2022 – Jul 2023",
              desc: "Responsable de la distribución de meriendas para 15 aulas y entrega segura de alrededor de 150 niños (de 2 a 15 años) a sus padres.",
            },
          ],
        },
        {
          org: "Igreja Presbiteriana Independente do Ipiranga",
          category: "Liderazgo Juvenil y Servicio Social",
          period: "Ene 2010 – Ene 2017",
          roles: [
            {
              title: "Liderazgo de Adolescentes",
              period: "Ene 2013 – Ene 2017",
              desc: "Coordinación junto a otros 3 líderes de actividades y eventos, logrando aumentar la participación de 4–7 a 10–15 adolescentes y formando nuevos líderes jóvenes.",
            },
            {
              title: "Técnico de Sonido",
              period: "Ene 2010 – Dic 2013",
              desc: "Operación de consola analógica para 1 a 4 bandas, elevando la calidad de sonido y manteniendo el estándar incluso con equipo reducido (de 5 a 3 personas).",
            },
            {
              title: "Grabación y Medios (YouTube)",
              period: "Ene 2010 – Dic 2013",
              desc: "Mejora de grabaciones en YouTube combinando cámara de alta calidad con el sistema analógico de audio, incrementando claridad y visualizaciones en pocas semanas.",
            },
          ],
        },
      ],
      secHobbies: "Hobbies e Intereses",
      hobbies: [
        { icon: "music", title: "Música", items: ["Batería", "Guitarra"] },
        { icon: "sports", title: "Deportes", items: ["Vóley", "Ping Pong", "Futbolín"] },
        { icon: "games", title: "Juegos y Estrategia", items: ["Juegos de Mesa", "Videojuegos"] },
        { icon: "nature", title: "Cultivo y Enfoque", items: ["Bonsái"] },
      ],
    },

    de: {
      pageTitle: "Mehr als Code — Kurse, Ehrenamt & Hobbys · Henrique Brisola",
      eyebrow: "Weiterbildung · Engagement · Interessen",
      title: "Mehr als Code",
      lead: "Technische Weiterbildungen, interne Schulungstätigkeit, ehrenamtliche Führungsrollen und persönliche Hobbys als Ausgleich zur IT-Welt.",
      secCourses: "Technische Kurse",
      courses: [
        { name: "AZ-204: Developing Microsoft Azure Solutions", org: "Minsait" },
        { name: "Linux System Administrator", org: "Equinix Brasilien" },
        { name: "Python — Multiplikatoren-Programm", org: "Equinix Brasilien" },
        { name: "Cloud Computing Week", org: "Equinix Brasilien" },
        { name: "SysOps Associate Course", org: "SoftwareONE Brasilien" },
      ],
      secTeaching: "Training & Wissensvermittlung",
      teaching: [
        {
          title: "Modern Data Engineering mit Databricks (16 Std.)",
          meta: "Minsait · Sep – Okt 2026",
          desc: "Konzeption und Durchführung eines 16-stündigen internen Trainings zu Databricks und Lakehouse-Architektur.",
        },
        {
          title: "AWS-Multiplikatoren — IAM & VPC (5 Sessions)",
          meta: "Equinix Brasilien · Mär – Dez 2020",
          desc: "Erarbeitung von Schulungsmaterialien und Durchführung von 5 internen AWS-Workshops zu Sicherheit (IAM) und Netzwerken (VPC).",
        },
      ],
      secVolunteering: "Ehrenamt & Gemeindeleitung",
      volunteering: [
        {
          org: "Igreja Presbiteriana do Parque",
          category: "Kunst, Kultur & Tontechnik",
          period: "Aug 2023 – Heute",
          roles: [
            {
              title: "Leiter des Ton- & Aufnahmeteams",
              period: "Mär 2025 – Heute",
              desc: "Leitung des Tontechnik-Teams inklusive Planung, Qualitätssicherung und Weiterentwicklung von Live-Sound, Aufnahme und YouTube-Übertragungen in direkter Abstimmung mit Musik- und Gemeindeleitung.",
            },
            {
              title: "Schlagzeuger",
              period: "Dez 2023 – Heute",
              desc: "Schlagzeuger der Band bei Sonntagsgottesdiensten und Sonderveranstaltungen.",
            },
            {
              title: "Ton- & Aufnahmetechniker",
              period: "Aug 2023 – Heute",
              desc: "Aufbau, Abmischung und Aufnahme von Gottesdiensten, Proben, Events und Predigten.",
            },
          ],
        },
        {
          org: "Igreja Presbiteriana de Pinheiros",
          category: "Kinderarbeit & Logistik",
          period: "Jul 2022 – Jul 2023",
          roles: [
            {
              title: "Helfer in der Sonntagsschule",
              period: "Jul 2022 – Jul 2023",
              desc: "Organisation der Snack-Verteilung für 15 Gruppenräume sowie sichere Übergabe von rund 150 Kindern (2 bis 15 Jahre) an ihre Eltern.",
            },
          ],
        },
        {
          org: "Igreja Presbiteriana Independente do Ipiranga",
          category: "Jugendarbeit & Soziales",
          period: "Jan 2010 – Jan 2017",
          roles: [
            {
              title: "Jugendgruppenleitung",
              period: "Jan 2013 – Jan 2017",
              desc: "Planung von Treffen und Events im 4er-Leitungsteam; Steigerung der Teilnehmerzahl von 4–7 auf 10–15 Jugendliche sowie Förderung neuer Nachwuchsleiter.",
            },
            {
              title: "Tontechniker",
              period: "Jan 2010 – Dez 2013",
              desc: "Bedienung analoger Tonanlagen für 1 bis 4 Bands mit verbesserter Klangqualität trotz reduzierter Teamgröße (von 5 auf 3 Ehrenamtliche).",
            },
            {
              title: "Video- & YouTube-Aufnahme",
              period: "Jan 2010 – Dez 2013",
              desc: "Steigerung der YouTube-Videoqualität durch Kombination von HD-Kamera und analogem Mischpult mit deutlich höherer Klarheit und Reichweite.",
            },
          ],
        },
      ],
      secHobbies: "Hobbys & Interessen",
      hobbies: [
        { icon: "music", title: "Musik", items: ["Schlagzeug", "Gitarre"] },
        { icon: "sports", title: "Sport", items: ["Volleyball", "Tischtennis", "Tischfußball"] },
        { icon: "games", title: "Spiele & Strategie", items: ["Brettspiele", "Videospiele"] },
        { icon: "nature", title: "Natur & Fokus", items: ["Bonsai"] },
      ],
    },
  };

  function renderAbout(lang) {
    const t = ABOUT_DATA[lang] || ABOUT_DATA.en;

    document.title = t.pageTitle;
    document.getElementById("about-eyebrow").textContent = t.eyebrow;
    document.getElementById("about-title").textContent = t.title;
    document.getElementById("about-lead").textContent = t.lead;

    // Courses
    document.getElementById("sec-courses").textContent = t.secCourses;
    document.getElementById("courses-list").innerHTML = t.courses
      .map(
        (c) => `
        <li class="course-item">
          <span class="course-name">${c.name}</span>
          <span class="course-org">${c.org}</span>
        </li>`
      )
      .join("");

    // Teaching
    document.getElementById("sec-teaching").textContent = t.secTeaching;
    document.getElementById("teaching-list").innerHTML = t.teaching
      .map(
        (item) => `
        <div class="teaching-card">
          <div class="teaching-top">
            <h3>${item.title}</h3>
            <span class="subrole-period">${item.meta}</span>
          </div>
          <p>${item.desc}</p>
        </div>`
      )
      .join("");

    // Volunteering (grouped by institution)
    document.getElementById("sec-volunteering").textContent = t.secVolunteering;
    document.getElementById("volunteering-list").innerHTML = t.volunteering
      .map(
        (v) => `
        <article class="role">
          <div class="role-header">
            <div>
              <h3>${v.org}</h3>
              <p class="company">${v.category}</p>
            </div>
            <span class="period">${v.period}</span>
          </div>
          <div class="subroles">
            ${v.roles
              .map(
                (r) => `
              <div class="subrole">
                <div class="subrole-header">
                  <span class="subrole-title">${r.title}</span>
                  <span class="subrole-period">${r.period}</span>
                </div>
                <ul class="role-list"><li>${r.desc}</li></ul>
              </div>`
              )
              .join("")}
          </div>
        </article>`
      )
      .join("");

    // Hobbies
    document.getElementById("sec-hobbies").textContent = t.secHobbies;
    document.getElementById("hobbies-grid").innerHTML = t.hobbies
      .map(
        (h) => `
        <div class="hobby-card">
          <div class="hobby-header">
            <span class="hobby-icon">${HOBBY_ICONS[h.icon] || ""}</span>
            <h3>${h.title}</h3>
          </div>
          <div class="tags">
            ${h.items.map((item) => `<span class="tag">${item}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");
  }

  window.SiteCore.init(renderAbout);
})();
