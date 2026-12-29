# Curriculum Vitae — Henrique Brisola Almeida Fogaça

Site estático multi-página de currículo e portfólio publicado via **GitHub Pages** (sem framework ou etapa de build).

## Páginas

- `index.html` — **Currículo executivo** calibrado para caber em **1 única página A4** (origem dos 4 PDFs).
- `projects.html` — **Projetos & Portfólio** com filtros interativos por categoria, projetos recentes/open source e histórico corporativo (incluindo os 5 Cloud Assessments consolidados).
- `about.html` — **Além do Código** com cursos técnicos, docência/multiplicação, voluntariado agrupado por instituição e hobbies.

## Recursos

- **Modo escuro por padrão** com alternância para **modo claro** sincronizada entre todas as páginas.
- **Detecção automática de idioma**: identifica o idioma do navegador (`PT`, `EN`, `ES`, `DE`) com fallback automático para **Inglês (`EN`)** para outros idiomas.
- **Multi-idioma em todas as páginas**: seletor **PT · EN · ES · DE** propagado automaticamente na navegação e na URL (`?lang=pt|en|es|de`).
- **Download em PDF por idioma**: baixa a versão em 1 página A4 correspondente ao idioma ativo com links diretos clicáveis para verificação de todas as certificações.
- **Privacidade**: sem exposição de número de celular ou endereço residencial completo.

## Estrutura

- `index.html`, `projects.html`, `about.html` — Páginas estáticas.
- `styles.css` — Estilos compartilhados (modo escuro, modo claro, responsivo e impressão A4).
- `js/core.js` — Navegação, tema, detecção automática de idioma e sincronização de URL.
- `js/cv.js`, `js/projects.js`, `js/about.js` — Dados nos 4 idiomas e renderização de cada página.
- `assets/profile.jpg` — Foto de perfil recortada (sem filtros).
- `assets/Henrique-Brisola-CV-{PT,EN,ES,DE}.pdf` — Currículos em PDF (1 página A4).
