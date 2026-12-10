// Interface text in English, Portuguese and Spanish.
// English is the default and the company's first language.
// Spanish and Portuguese here are drafts for SGA to review.

export type Lang = "en" | "pt" | "es";
export const LANGS: Lang[] = ["en", "pt", "es"];
export const LANG_COOKIE = "sga_lang";

export type Localized = { en: string; pt?: string; es?: string };

/** Pick the text for a language, falling back to English when a translation is missing. */
export function L(text: Localized | string | undefined, lang: Lang): string {
  if (!text) return "";
  if (typeof text === "string") return text;
  return text[lang] || text.en;
}

export function parseLang(value: string | undefined | null): Lang {
  return value === "pt" || value === "es" ? value : "en";
}

const T = {
  // Navigation (short label in the top bar, full label in cards and page titles)
  "nav.home": { en: "Home", pt: "Início", es: "Inicio" },
  "nav.sessions": { en: "Sessions", pt: "Sessões", es: "Sesiones" },
  "nav.dashboards": { en: "Dashboards", pt: "Dashboards", es: "Dashboards" },
  "nav.concepts": { en: "Concepts", pt: "Conceitos", es: "Conceptos" },
  "nav.indicators": { en: "Indicators", pt: "Indicadores", es: "Indicadores" },
  "nav.reports": { en: "Reports", pt: "Relatórios", es: "Informes" },
  "nav.individual": { en: "Player Refs", pt: "Refs do Atleta", es: "Refs del Atleta" },
  "nav.team": { en: "Game Model", pt: "Modelo de Jogo", es: "Modelo de Juego" },
  "nav.iq": { en: "Tactical IQ", pt: "QI Tático", es: "CI Táctico" },
  "nav.services": { en: "Hub Services", pt: "Serviços", es: "Servicios" },
  "nav.achievements": { en: "SGA Achievements", pt: "Conquistas SGA", es: "Logros SGA" },

  "label.home": { en: "Home", pt: "Início", es: "Inicio" },
  "label.sessions": { en: "Sessions", pt: "Sessões", es: "Sesiones" },
  "label.dashboards": { en: "Dashboards", pt: "Dashboards", es: "Dashboards" },
  "label.concepts": { en: "General Concepts", pt: "Conceitos Gerais", es: "Conceptos Generales" },
  "label.indicators": { en: "Player Indicators References", pt: "Referências de Indicadores", es: "Referencias de Indicadores" },
  "label.reports": { en: "Report Template", pt: "Modelos de Relatório", es: "Plantillas de Informe" },
  "label.individual": { en: "Player References", pt: "Referências do Atleta", es: "Referencias del Atleta" },
  "label.team": { en: "Game Model", pt: "Modelo de Jogo", es: "Modelo de Juego" },
  "label.iq": { en: "Tactical IQ Test", pt: "Teste de QI Tático", es: "Test de CI Táctico" },
  "label.services": { en: "SGA Hub Services", pt: "Serviços SGA Hub", es: "Servicios SGA Hub" },
  "label.achievements": { en: "SGA Player Achievements", pt: "Conquistas dos Atletas SGA", es: "Logros de los Atletas SGA" },

  "desc.home": { en: "Every section of the Hub in one place.", pt: "Todas as seções do Hub em um só lugar.", es: "Todas las secciones del Hub en un solo lugar." },
  "desc.sessions": { en: "Future access to the session folders.", pt: "Acesso futuro às pastas das sessões.", es: "Acceso futuro a las carpetas de las sesiones." },
  "desc.dashboards": { en: "Athlete stats dashboards, one per player.", pt: "Dashboards de estatísticas, um por atleta.", es: "Dashboards de estadísticas, uno por atleta." },
  "desc.concepts": { en: "The 30-week tactical development journey — one concept per week.", pt: "A jornada de desenvolvimento tático de 30 semanas — um conceito por semana.", es: "El recorrido de desarrollo táctico de 30 semanas — un concepto por semana." },
  "desc.indicators": { en: "The SGA indicator bank by position and profile, with reference videos.", pt: "O banco de indicadores SGA por posição e perfil, com vídeos de referência.", es: "El banco de indicadores SGA por posición y perfil, con videos de referencia." },
  "desc.reports": { en: "SGA report templates for individual and team analysis.", pt: "Modelos de relatório SGA para análise individual e de equipe.", es: "Plantillas de informe SGA para análisis individual y de equipo." },
  "desc.individual": { en: "Reference material for individual analysis, ready for sessions.", pt: "Material de referência para análise individual, pronto para as sessões.", es: "Material de referencia para el análisis individual, listo para las sesiones." },
  "desc.team": { en: "How teams play: formations, coaches, styles, pressing, counter-attack, possession and set pieces.", pt: "Como as equipes jogam: formações, treinadores, estilos, pressão, contra-ataque, posse e bolas paradas.", es: "Cómo juegan los equipos: formaciones, entrenadores, estilos, presión, contraataque, posesión y balón parado." },
  "desc.iq": { en: "Study guide for athletes: real plays and tactical questions.", pt: "Guia de estudo para atletas: lances reais e perguntas táticas.", es: "Guía de estudio para atletas: jugadas reales y preguntas tácticas." },
  "desc.services": { en: "Examples of the services SGA delivers.", pt: "Exemplos dos serviços que a SGA entrega.", es: "Ejemplos de los servicios que ofrece SGA." },
  "desc.achievements": { en: "Athletes who reached a pro or national team.", pt: "Atletas que chegaram a um time profissional ou à seleção.", es: "Atletas que llegaron a un equipo profesional o a la selección." },

  "cta.home": { en: "Home", pt: "Início", es: "Inicio" },
  "cta.sessions": { en: "Open sessions", pt: "Abrir sessões", es: "Abrir sesiones" },
  "cta.dashboards": { en: "Open dashboards", pt: "Abrir dashboards", es: "Abrir dashboards" },
  "cta.concepts": { en: "Open the journey", pt: "Abrir a jornada", es: "Abrir el recorrido" },
  "cta.indicators": { en: "Explore indicators", pt: "Explorar indicadores", es: "Explorar indicadores" },
  "cta.reports": { en: "Open templates", pt: "Abrir modelos", es: "Abrir plantillas" },
  "cta.individual": { en: "Open library", pt: "Abrir biblioteca", es: "Abrir biblioteca" },
  "cta.team": { en: "Open Game Model", pt: "Abrir Modelo de Jogo", es: "Abrir Modelo de Juego" },
  "cta.iq": { en: "Start studying", pt: "Começar a estudar", es: "Empezar a estudiar" },
  "cta.services": { en: "See services", pt: "Ver serviços", es: "Ver servicios" },
  "cta.achievements": { en: "See athletes", pt: "Ver atletas", es: "Ver atletas" },

  // Top bar groups
  "group.methodology": { en: "SGA Methodology", pt: "Metodologia SGA", es: "Metodología SGA" },
  "group.references": { en: "Reference Analysis", pt: "Análise de Referências", es: "Análisis de Referencias" },
  "menu.indicators": { en: "Player Indicators", pt: "Indicadores do Atleta", es: "Indicadores del Atleta" },
  "menu.individual": { en: "Player References", pt: "Referências do Atleta", es: "Referencias del Atleta" },
  "menu.team": { en: "Game Model", pt: "Modelo de Jogo", es: "Modelo de Juego" },

  // Shell and login
  "shell.signout": { en: "Sign out", pt: "Sair", es: "Cerrar sesión" },
  "shell.language": { en: "Language", pt: "Idioma", es: "Idioma" },
  "login.eyebrow": { en: "SGA Hub", pt: "SGA Hub", es: "SGA Hub" },
  "login.title": { en: "Sign in", pt: "Entrar", es: "Iniciar sesión" },
  "login.sub": { en: "Access dashboards, references and performance services.", pt: "Acesse dashboards, referências e serviços de performance.", es: "Accede a dashboards, referencias y servicios de rendimiento." },
  "login.user": { en: "Email or username", pt: "E-mail ou usuário", es: "Correo o usuario" },
  "login.password": { en: "Password", pt: "Senha", es: "Contraseña" },
  "login.error": { en: "Invalid username or password.", pt: "Usuário ou senha inválidos.", es: "Usuario o contraseña no válidos." },
  "login.button": { en: "Enter the Hub", pt: "Entrar no Hub", es: "Entrar al Hub" },
  "login.hint": { en: "Prototype access:", pt: "Acesso de protótipo:", es: "Acceso de prototipo:" },

  // Home
  "home.eyebrow": { en: "SGA Performance · Hub", pt: "SGA Performance · Hub", es: "SGA Performance · Hub" },
  "home.title1": { en: "Tactical IQ development", pt: "Desenvolvimento do QI tático", es: "Desarrollo del CI táctico" },
  "home.title2": { en: "in soccer, in one place.", pt: "no futebol, em um só lugar.", es: "en el fútbol, en un solo lugar." },
  "home.lede": {
    en: "Dashboards, indicators, references and tactical learning — everything SGA uses to unlock the full potential of each player.",
    pt: "Dashboards, indicadores, referências e aprendizado tático — tudo o que a SGA usa para liberar todo o potencial de cada atleta.",
    es: "Dashboards, indicadores, referencias y aprendizaje táctico — todo lo que SGA usa para desarrollar el máximo potencial de cada atleta.",
  },
  "home.explore": { en: "Explore dashboards", pt: "Explorar dashboards", es: "Explorar dashboards" },
  "home.iq": { en: "Tactical IQ study guide", pt: "Guia de estudo de QI Tático", es: "Guía de estudio de CI Táctico" },
  "home.stat.dashboards": { en: "Athlete dashboards", pt: "Dashboards de atletas", es: "Dashboards de atletas" },
  "home.stat.positions": { en: "Positions mapped", pt: "Posições mapeadas", es: "Posiciones mapeadas" },
  "home.stat.indicators": { en: "Sub-indicators in the bank", pt: "Sub-indicadores no banco", es: "Subindicadores en el banco" },
  "home.stat.sections": { en: "Sections", pt: "Seções", es: "Secciones" },
  "home.achievementsBtn": { en: "Player Achievements", pt: "Conquistas dos Atletas", es: "Logros de los Atletas" },
  "home.highlights": { en: "Highlights", pt: "Destaques", es: "Destacados" },
  "home.start": { en: "Start here", pt: "Comece aqui", es: "Empieza aquí" },
  "home.else": { en: "Everything else", pt: "Todo o resto", es: "Todo lo demás" },
  "home.more": { en: "More sections", pt: "Mais seções", es: "Más secciones" },

  // Page headers
  "page.sessions.eyebrow": { en: "Analysis workspace", pt: "Espaço de análise", es: "Espacio de análisis" },
  "page.sessions.desc": { en: "Coming soon: direct access to the session folders.", pt: "Em breve: acesso direto às pastas das sessões.", es: "Próximamente: acceso directo a las carpetas de las sesiones." },
  "page.sessions.meta": { en: "Coming soon", pt: "Em breve", es: "Próximamente" },
  "page.sessions.emptyTitle": { en: "Session folders will live here", pt: "As pastas das sessões ficarão aqui", es: "Las carpetas de las sesiones estarán aquí" },
  "page.sessions.emptyText": { en: "Each session will open its own folder with material, clips and notes. Nothing is connected yet.", pt: "Cada sessão abrirá sua própria pasta com material, clipes e anotações. Nada está conectado ainda.", es: "Cada sesión abrirá su propia carpeta con material, clips y notas. Todavía no hay nada conectado." },

  "page.dashboards.eyebrow": { en: "Athlete intelligence", pt: "Inteligência do atleta", es: "Inteligencia del atleta" },
  "page.dashboards.desc": { en: "Click an athlete to open his stats dashboard — match-by-match numbers, clips and season totals.", pt: "Clique em um atleta para abrir o dashboard — números por jogo, clipes e totais da temporada.", es: "Haz clic en un atleta para abrir su dashboard — números por partido, clips y totales de la temporada." },
  "page.dashboards.athletes": { en: "athletes", pt: "atletas", es: "atletas" },
  "page.dashboards.matches": { en: "matches", pt: "jogos", es: "partidos" },
  "page.dashboards.match": { en: "match", pt: "jogo", es: "partido" },
  "page.dashboards.open": { en: "Open dashboard", pt: "Abrir dashboard", es: "Abrir dashboard" },
  "page.dashboards.none": { en: "No athletes are assigned to you yet.", pt: "Nenhum atleta foi atribuído a você ainda.", es: "Todavía no tienes atletas asignados." },

  "page.concepts.eyebrow": { en: "Tactical Academy", pt: "Academia Tática", es: "Academia Táctica" },
  "page.concepts.desc": {
    en: "The Player Tactical Development Journey: 30 weeks, 6 progressive stages, one concept per week.",
    pt: "A Jornada de Desenvolvimento Tático do Atleta: 30 semanas, 6 etapas progressivas, um conceito por semana.",
    es: "El Recorrido de Desarrollo Táctico del Atleta: 30 semanas, 6 etapas progresivas, un concepto por semana.",
  },
  "page.concepts.meta": { en: "30 weeks · 6 stages", pt: "30 semanas · 6 etapas", es: "30 semanas · 6 etapas" },
  "page.concepts.stage": { en: "Stage", pt: "Etapa", es: "Etapa" },
  "page.concepts.weeks": { en: "Weeks", pt: "Semanas", es: "Semanas" },
  "page.concepts.week": { en: "Week", pt: "Semana", es: "Semana" },
  "page.concepts.outcome": { en: "Expected learning outcome", pt: "Resultado de aprendizagem esperado", es: "Resultado de aprendizaje esperado" },

  "page.indicators.eyebrow": { en: "Methodology library", pt: "Biblioteca de metodologia", es: "Biblioteca de metodología" },
  "page.indicators.desc": {
    en: "The SGA indicator bank by position and profile — sub-moment, indicator, aspect and sub-indicator. Each indicator opens its reference videos.",
    pt: "O banco de indicadores SGA por posição e perfil — submomento, indicador, aspecto e sub-indicador. Cada indicador abre seus vídeos de referência.",
    es: "El banco de indicadores SGA por posición y perfil — submomento, indicador, aspecto y subindicador. Cada indicador abre sus videos de referencia.",
  },
  "page.indicators.mapEyebrow": { en: "Visual reference", pt: "Referência visual", es: "Referencia visual" },
  "page.indicators.mapTitle": { en: "Interactive mind map", pt: "Mapa mental interativo", es: "Mapa mental interactivo" },

  "page.individual.eyebrow": { en: "Reference Analysis", pt: "Análise de Referência", es: "Análisis de Referencia" },
  "page.individual.desc": { en: "Reference players for each position and playing style, each with a scout card and videos.", pt: "Atletas de referência para cada posição e estilo de jogo, cada um com ficha e vídeos.", es: "Jugadores de referencia para cada posición y estilo de juego, cada uno con ficha y videos." },
  "page.team.eyebrow": { en: "Reference Analysis", pt: "Análise de Referência", es: "Análisis de Referencia" },
  "page.team.desc": { en: "How teams play: the principle behind each idea, with reference videos.", pt: "Como as equipes jogam: o princípio por trás de cada ideia, com vídeos de referência.", es: "Cómo juegan los equipos: el principio detrás de cada idea, con videos de referencia." },
  "page.library.meta": { en: "Library", pt: "Biblioteca", es: "Biblioteca" },
  "page.iq.eyebrow": { en: "Athlete learning", pt: "Aprendizado do atleta", es: "Aprendizaje del atleta" },
  "page.iq.desc": { en: "Five levels of real plays and questions across every phase of the game. Complete a level to save the result.", pt: "Cinco níveis de lances reais e perguntas em todas as fases do jogo. Conclua um nível para salvar o resultado.", es: "Cinco niveles de jugadas reales y preguntas en todas las fases del juego. Completa un nivel para guardar el resultado." },
  "page.iq.meta": { en: "5 levels · 50 questions", pt: "5 níveis · 50 perguntas", es: "5 niveles · 50 preguntas" },
  "page.services.eyebrow": { en: "What we deliver", pt: "O que entregamos", es: "Lo que ofrecemos" },
  "page.services.desc": { en: "Examples of the services SGA offers to athletes, families and clubs.", pt: "Exemplos dos serviços que a SGA oferece a atletas, famílias e clubes.", es: "Ejemplos de los servicios que SGA ofrece a atletas, familias y clubes." },
  "page.services.analysisEyebrow": { en: "Performance", pt: "Performance", es: "Rendimiento" },
  "page.services.analysisTitle": { en: "Analysis & development", pt: "Análise e desenvolvimento", es: "Análisis y desarrollo" },
  "page.services.mediaEyebrow": { en: "Marketing / Media", pt: "Marketing / Mídia", es: "Marketing / Medios" },
  "page.services.mediaTitle": { en: "Player marketing & media", pt: "Marketing e mídia do atleta", es: "Marketing y medios del atleta" },
  "page.services.count": { en: "services", pt: "serviços", es: "servicios" },
  "page.achievements.eyebrow": { en: "Player recognition", pt: "Reconhecimento dos atletas", es: "Reconocimiento de los atletas" },
  "page.achievements.desc": { en: "Athletes who reached a professional or national team.", pt: "Atletas que chegaram a um time profissional ou à seleção.", es: "Atletas que llegaron a un equipo profesional o a la selección." },
  "page.achievements.count": { en: "athletes", pt: "atletas", es: "atletas" },
  "page.achievements.reached": { en: "Achievement", pt: "Conquista", es: "Logro" },
  "page.achievements.national": { en: "National call-ups", pt: "Convocações para seleções", es: "Convocatorias a selecciones" },
  "page.achievements.academy": { en: "Academy to pro", pt: "Da base ao profissional", es: "De la cantera al profesionalismo" },
  "page.achievements.college": { en: "College to pro", pt: "Da universidade ao profissional", es: "De la universidad al profesionalismo" },
  "page.achievements.empty": { en: "Athlete photos will appear here.", pt: "As fotos dos atletas aparecerão aqui.", es: "Las fotos de los atletas aparecerán aquí." },

  "page.reports.eyebrow": { en: "Deliverables", pt: "Entregáveis", es: "Entregables" },
  "page.reports.desc": { en: "The SGA report templates, one for each type of analysis.", pt: "Os modelos de relatório SGA, um para cada tipo de análise.", es: "Las plantillas de informe SGA, una para cada tipo de análisis." },
  "page.reports.meta": { en: "6 templates", pt: "6 modelos", es: "6 plantillas" },
  "page.reports.individual": { en: "Individual Analysis Reports", pt: "Relatórios de Análise Individual", es: "Informes de Análisis Individual" },
  "page.reports.team": { en: "Team Analysis Reports", pt: "Relatórios de Análise de Equipe", es: "Informes de Análisis de Equipo" },
  "page.reports.pending": { en: "Template PDF to be added.", pt: "PDF do modelo a ser adicionado.", es: "PDF de la plantilla por agregar." },
  "report.post": { en: "Post-Game Analysis", pt: "Análise Pós-Jogo", es: "Análisis Post-Partido" },
  "report.xray": { en: "X-Ray Analysis", pt: "Análise Raio-X", es: "Análisis Rayos X" },
  "report.reference": { en: "Reference Analysis", pt: "Análise de Referência", es: "Análisis de Referencia" },
  "report.pre": { en: "Pre-Game Analysis", pt: "Análise Pré-Jogo", es: "Análisis Pre-Partido" },

  // Indicator browser
  "ind.search": { en: "Search indicators…", pt: "Buscar indicadores…", es: "Buscar indicadores…" },
  "gm.search": { en: "Search formation, team, coach or idea…", pt: "Buscar formação, equipe, treinador ou ideia…", es: "Buscar formación, equipo, entrenador o idea…" },
  "gm.none": { en: "Nothing found. Try another word.", pt: "Nada encontrado. Tente outra palavra.", es: "Nada encontrado. Prueba otra palabra." },
  "gm.subjects": { en: "subjects", pt: "assuntos", es: "temas" },
  "gm.videos": { en: "videos", pt: "vídeos", es: "videos" },
  "gm.principle": { en: "Principle:", pt: "Princípio:", es: "Principio:" },
  "gm.defending": { en: "Defending", pt: "Defendendo", es: "Defendiendo" },
  "gm.pressing": { en: "Pressing", pt: "Pressionando", es: "Presionando" },
  "gm.building": { en: "Building", pt: "Construindo", es: "Construyendo" },
  "gm.finalThird": { en: "Final third", pt: "Último terço", es: "Último tercio" },
  "gm.todo": { en: "SGA principle to be written.", pt: "Princípio SGA a escrever.", es: "Principio SGA por escribir." },
  "gm.watch": { en: "Watch videos", pt: "Ver vídeos", es: "Ver videos" },
  "gm.noVideos": { en: "Videos are added once Dropbox is connected.", pt: "Os vídeos entram quando o Dropbox estiver conectado.", es: "Los videos se agregan cuando Dropbox esté conectado." },
  "gm.further": { en: "Further reading", pt: "Leitura complementar", es: "Lectura complementaria" },
  "pr.bestAt": { en: "Reference for", pt: "Referência em", es: "Referencia en" },
  "pr.all": { en: "All styles", pt: "Todos os estilos", es: "Todos los estilos" },
  "pr.style": { en: "Playing style", pt: "Estilo de jogo", es: "Estilo de juego" },
  "pr.suggested": { en: "Suggested players to start with. We can swap or add more anytime.", pt: "Atletas sugeridos para começar. Podemos trocar ou adicionar mais a qualquer momento.", es: "Jugadores sugeridos para empezar. Podemos cambiar o agregar más en cualquier momento." },
  "pr.overview": { en: "Overview", pt: "Visão geral", es: "Visión general" },
  "pr.styleOfPlay": { en: "Style of play", pt: "Estilo de jogo", es: "Estilo de juego" },
  "pr.strengths": { en: "Strengths", pt: "Pontos fortes", es: "Puntos fuertes" },
  "pr.improve": { en: "Areas to improve", pt: "A melhorar", es: "A mejorar" },
  "pr.lessons": { en: "What our players can learn", pt: "O que nossos atletas podem aprender", es: "Lo que nuestros jugadores pueden aprender" },
  "pr.todo": { en: "To be written by SGA.", pt: "A ser escrito pela SGA.", es: "Por escribir por SGA." },
  "pr.card": { en: "Scout card", pt: "Ficha do atleta", es: "Ficha del jugador" },
  "gc.extraEyebrow": { en: "Extra topics", pt: "Temas extras", es: "Temas extra" },
  "gc.extraTitle": { en: "Going deeper", pt: "Aprofundando", es: "Profundizando" },
  "ind.expand": { en: "Expand all", pt: "Expandir tudo", es: "Expandir todo" },
  "ind.collapse": { en: "Collapse all", pt: "Recolher tudo", es: "Contraer todo" },
  "ind.how": { en: "How it works", pt: "Como funciona", es: "Cómo funciona" },
  "ind.hide": { en: "Hide", pt: "Ocultar", es: "Ocultar" },
  "ind.profile": { en: "Profile", pt: "Perfil", es: "Perfil" },
  "ind.differential": { en: "Differential indicators", pt: "Indicadores diferenciais", es: "Indicadores diferenciales" },
  "ind.differentialSub": { en: "The rare actions that separate a player at this position.", pt: "As ações raras que diferenciam um atleta nesta posição.", es: "Las acciones poco comunes que distinguen a un atleta en esta posición." },
  "ind.indicators": { en: "indicators", pt: "indicadores", es: "indicadores" },
  "ind.indicator": { en: "indicator", pt: "indicador", es: "indicador" },
  "ind.subIndicators": { en: "sub-indicators", pt: "sub-indicadores", es: "subindicadores" },
  "ind.subMoments": { en: "sub-moments", pt: "submomentos", es: "submomentos" },
  "ind.inPosition": { en: "unique in this position", pt: "únicos nesta posição", es: "únicos en esta posición" },
  "ind.videos": { en: "Videos", pt: "Vídeos", es: "Videos" },
  "ind.source": { en: "Source", pt: "Fonte", es: "Fuente" },
  "ind.esPending": { en: "", pt: "", es: "Los nombres de los indicadores se muestran en inglés hasta que se complete la traducción al español." },
  "ind.guide1": { en: "Pick a position, then the profile the player is being asked to play. Each profile shows only the indicators that define it.", pt: "Escolha uma posição e depois o perfil que o atleta está sendo chamado a jogar. Cada perfil mostra apenas os indicadores que o definem.", es: "Elige una posición y luego el perfil que se le pide jugar al atleta. Cada perfil muestra solo los indicadores que lo definen." },
  "ind.guide2": { en: "Each indicator opens into its Cognitive aspects (the read, the preparation, the choice) and Motor aspects (the execution itself).", pt: "Cada indicador se abre em aspectos Cognitivos (a leitura, a preparação, a escolha) e Motores (a execução em si).", es: "Cada indicador se abre en aspectos Cognitivos (la lectura, la preparación, la decisión) y Motores (la ejecución en sí)." },
  "ind.guide3": { en: "An indicator relevant to two profiles appears under both — and shares the same reference videos.", pt: "Um indicador relevante para dois perfis aparece nos dois — e compartilha os mesmos vídeos de referência.", es: "Un indicador relevante para dos perfiles aparece en ambos — y comparte los mismos videos de referencia." },
  "ind.note": { en: "The indicator bank comes from the SGA Profile Map workbook. To change it, update the workbook and the Hub is rebuilt from it.", pt: "O banco de indicadores vem da planilha SGA Profile Map. Para alterá-lo, atualize a planilha e o Hub é reconstruído a partir dela.", es: "El banco de indicadores proviene de la planilla SGA Profile Map. Para cambiarlo, se actualiza la planilla y el Hub se reconstruye a partir de ella." },

  // Tactical IQ
  "iq.level": { en: "Level", pt: "Nível", es: "Nivel" },
  "iq.all": { en: "All phases", pt: "Todas as fases", es: "Todas las fases" },
  "iq.answered": { en: "answered", pt: "respondidas", es: "respondidas" },
  "iq.correct": { en: "correct", pt: "corretas", es: "correctas" },
  "iq.complete": { en: "Complete level", pt: "Concluir nível", es: "Completar nivel" },
  "iq.completeHint": { en: "Answer all 10 questions to complete the level.", pt: "Responda as 10 perguntas para concluir o nível.", es: "Responde las 10 preguntas para completar el nivel." },
  "iq.restart": { en: "Restart level", pt: "Reiniciar nível", es: "Reiniciar nivel" },
  "iq.saved": { en: "Level completed and saved to the results history:", pt: "Nível concluído e salvo no histórico de resultados:", es: "Nivel completado y guardado en el historial de resultados:" },
  "iq.historyEyebrow": { en: "Progress", pt: "Progresso", es: "Progreso" },
  "iq.history": { en: "Results history", pt: "Histórico de resultados", es: "Historial de resultados" },
  "iq.noHistory": { en: "No level completed yet. Complete a level and the result is saved here with the date and time.", pt: "Nenhum nível concluído ainda. Conclua um nível e o resultado fica salvo aqui com data e hora.", es: "Todavía no hay niveles completados. Completa un nivel y el resultado queda guardado aquí con fecha y hora." },
  "iq.colLevel": { en: "Level", pt: "Nível", es: "Nivel" },
  "iq.colResult": { en: "Result", pt: "Resultado", es: "Resultado" },
  "iq.colDate": { en: "Date and time", pt: "Data e hora", es: "Fecha y hora" },
  "iq.clip": { en: "Clip", pt: "Clipe", es: "Clip" },
  "iq.right": { en: "Correct.", pt: "Correto.", es: "Correcto." },
  "iq.wrong": { en: "Not quite.", pt: "Não exatamente.", es: "No exactamente." },
  "iq.note": { en: "Progress and history are saved on this device. Questions are drafts for SGA review.", pt: "O progresso e o histórico ficam salvos neste dispositivo. As perguntas são rascunhos para revisão da SGA.", es: "El progreso y el historial se guardan en este dispositivo. Las preguntas son borradores para revisión de SGA." },

  // Media
  "media.title": { en: "Reference videos", pt: "Vídeos de referência", es: "Videos de referencia" },
  "media.none": { en: "No videos have been added here yet.", pt: "Nenhum vídeo foi adicionado aqui ainda.", es: "Todavía no se han agregado videos aquí." },
  "media.loading": { en: "Loading…", pt: "Carregando…", es: "Cargando…" },
  "media.close": { en: "Close", pt: "Fechar", es: "Cerrar" },
  "media.error": { en: "This video could not be loaded.", pt: "Não foi possível carregar este vídeo.", es: "No se pudo cargar este video." },
} as const;

export type TKey = keyof typeof T;

export function t(key: TKey, lang: Lang): string {
  const v = T[key] as Localized;
  return v[lang] || v.en;
}
