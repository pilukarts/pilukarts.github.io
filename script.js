const USER = 'pilukarts';
const grid = document.querySelector('#category-grid');
const categoryResults = document.querySelector('#category-results');
const message = document.querySelector('#message');
let repositories = [];
let selectedCategory = null;
const languages = { en: 'English', es: 'Español', fr: 'Français', de: 'Deutsch' };
const url = new URL(location.href);
let savedLanguage;
try {
  savedLanguage = localStorage.getItem('pilukarts-language');
} catch {
  // Storage may be disabled in private browsing.
}
const language = [url.searchParams.get('lang'), savedLanguage, 'en']
  .find(code => Object.hasOwn(languages, code));

// Spanish source text, English, French, German.
const copy = new Map([
  ["Ver proyectos","View projects","Voir les projets","Projekte ansehen"],
  ["Saltar a proyectos","Skip to projects","Aller aux projets","Zu den Projekten"],
  ["Mundos","Worlds","Mondes","Welten"],
  ["🎨 Comprar mis cuadros","🎨 Buy my paintings","🎨 Acheter mes tableaux","🎨 Bilder kaufen"],
  ["🛍 Tienda Pilukarts","🛍 Pilukarts shop","🛍 Boutique Pilukarts","🛍 Pilukarts-Shop"],
  ["Noticias","News","Actualités","Neuigkeiten"],
  ["Código","Code","Code","Code"],
  ["Contacto","Contact","Contact","Kontakt"],
  ["Apoyar en Ko-fi ↗","Support on Ko-fi ↗","Soutenir sur Ko-fi ↗","Auf Ko-fi unterstützen ↗"],
  ["Estadísticas","Statistics","Statistiques","Statistik"],
  ["PILUKARTS ORIGINAL UNIVERSE","PILUKARTS ORIGINAL UNIVERSE","UNIVERS ORIGINAL DE PILUKARTS","DAS PILUKARTS-UNIVERSUM"],
  ["Historias que","Stories that","Des histoires qui","Geschichten, die"],
  ["se convierten en mundos.","become worlds.","deviennent des mondes.","zu Welten werden."],
  ["Personajes, juegos y arte nacidos de un mismo universo creativo. Elige un portal y entra.","Characters, games and art from one creative universe. Choose a portal and step inside.","Personnages, jeux et œuvres issus du même univers créatif. Choisissez un portail et entrez.","Figuren, Spiele und Kunst aus einem kreativen Universum. Wähle ein Portal und tritt ein."],
  ["Explorar el universo","Explore the universe","Explorer l’univers","Universum entdecken"],
  ["Apoyar mi trabajo ↗","Support my work ↗","Soutenir mon travail ↗","Meine Arbeit unterstützen ↗"],
  ["Explorar la misión ↗","Explore the mission ↗","Découvrir la mission ↗","Mission erkunden ↗"],
  ["DESCUBRIR","DISCOVER","DÉCOUVRIR","ENTDECKEN"],
  ["Código · Diseño · Ideas","Code · Design · Ideas","Code · Design · Idées","Code · Design · Ideen"],
  ["Arte con lógica.","Art with logic.","De l’art avec de la logique.","Kunst mit Logik."],
  ["Código con alma.","Code with soul.","Du code avec une âme.","Code mit Seele."],
  ["Soy ilustradora y full stack developer. Diseño personajes, interfaces y sistemas que convierten ideas en experiencias completas.","I’m an illustrator and full-stack developer. I design characters, interfaces and systems that bring ideas to life.","Je suis illustratrice et développeuse full stack. Je crée des personnages, des interfaces et des systèmes pour donner vie aux idées.","Ich bin Illustratorin und Full-Stack-Entwicklerin. Mit Figuren, Benutzeroberflächen und Systemen erwecke ich Ideen zum Leben."],
  ["Explorar proyectos","Explore projects","Explorer les projets","Projekte entdecken"],
  ["Ver perfil ↗","View profile ↗","Voir le profil ↗","Profil ansehen ↗"],
  ["DISPONIBLE EN GITHUB","AVAILABLE ON GITHUB","SUR GITHUB","AUF GITHUB"],
  ["Repositorios","Repositories","Dépôts","Repositorys"],
  ["Seguidores","Followers","Abonnés","Follower"],
  ["Estrellas","Stars","Étoiles","Sterne"],
  ["01 / UNIVERSO PILUKARTS","01 / PILUKARTS UNIVERSE","01 / UNIVERS PILUKARTS","01 / PILUKARTS-UNIVERSUM"],
  ["Elige un mundo.","Choose a world.","Choisissez un monde.","Wähle eine Welt."],
  ["Empieza a jugar.","Start playing.","À vous de jouer.","Spiel los."],
  ["Cada planeta guarda una historia, un personaje y una forma distinta de jugar.","Each planet has its own story, character and way to play.","Chaque planète a son histoire, son personnage et sa façon de jouer.","Jeder Planet hat seine eigene Geschichte, seine eigene Figur und eine andere Spielweise."],
  ["● PORTAL ACTIVO","● PORTAL OPEN","● PORTAIL OUVERT","● PORTAL OFFEN"],
  ["Cuatro elementos. Una torre. El destino de los Lords en tus manos.","Four elements. One tower. The fate of the Lords is in your hands.","Quatre éléments. Une tour. Le destin des Lords est entre vos mains.","Vier Elemente. Ein Turm. Das Schicksal der Lords liegt in deinen Händen."],
  ["JUGAR ↗","PLAY ↗","JOUER ↗","SPIELEN ↗"],
  ["◌ PROYECTO EN DESARROLLO","◌ IN DEVELOPMENT","◌ EN DÉVELOPPEMENT","◌ IN ENTWICKLUNG"],
  ["Lidera la evacuación de la humanidad: reúne recursos, mejora tu comandante y construye el Ark-Forge.","Lead humanity’s evacuation, gather resources, upgrade your commander and build the Ark-Forge.","Dirigez l’évacuation de l’humanité, rassemblez des ressources, améliorez votre commandant et construisez l’Ark-Forge.","Leite die Evakuierung der Menschheit, sammle Ressourcen, verbessere deinen Kommandanten und baue die Ark-Forge."],
  ["EXPLORAR PROYECTO ↗","EXPLORE PROJECT ↗","VOIR LE PROJET ↗","PROJEKT ANSEHEN ↗"],
  ["◇ ARCHIVO CLASIFICADO","◇ CLASSIFIED FILE","◇ DOSSIER CLASSÉ SECRET","◇ GEHEIMAKTE"],
  ["Una heroína, poderes inesperados y un universo lleno de personalidad.","A heroine, unexpected powers and a universe full of personality.","Une héroïne, des pouvoirs inattendus et un univers de caractère.","Eine Heldin, unerwartete Kräfte und ein Universum voller Persönlichkeit."],
  ["PRÓXIMAMENTE","COMING SOON","BIENTÔT","DEMNÄCHST"],
  ["◌ SEÑAL DETECTADA","◌ SIGNAL DETECTED","◌ SIGNAL DÉTECTÉ","◌ SIGNAL ERKANNT"],
  ["Dioses, secretos y tesoros protegidos por un templo antiguo.","Gods, secrets and treasures guarded by an ancient temple.","Un temple antique protège des dieux, des secrets et des trésors.","Ein uralter Tempel bewacht Götter, Geheimnisse und Schätze."],
  ["Entra en la arena, domina el combate y conquista tu leyenda.","Enter the arena, master combat and forge your legend.","Entrez dans l’arène, maîtrisez le combat et écrivez votre légende.","Betritt die Arena, meistere den Kampf und werde zur Legende."],
  ["Treinta misiones a través de tres galaxias junto a Astro.","Thirty missions across three galaxies with Astro.","Trente missions dans trois galaxies avec Astro.","Dreißig Missionen in drei Galaxien mit Astro."],
  ["EN DESARROLLO","IN DEVELOPMENT","EN DÉVELOPPEMENT","IN ENTWICKLUNG"],
  ["Pequeñas patitas. Grandes aventuras.","Little paws. Big adventures.","Petites pattes. Grandes aventures.","Kleine Pfoten. Große Abenteuer."],
  ["Una gatita y un perrito con un mundo por descubrir. Cuídalos, juega a sus minijuegos y decora su hogar: un proyecto de mascotas virtuales con personalidad propia.","A kitten and a puppy with a world to explore. Care for your virtual pets, play mini-games and decorate their home.","Un chaton et un chiot ont tout un monde à découvrir. Prenez soin de vos animaux virtuels, jouez à des mini-jeux et décorez leur maison.","Ein Kätzchen und ein Welpe entdecken die Welt. Kümmere dich um deine virtuellen Haustiere, spiele Minispiele und richte ihr Zuhause ein."],
  ["Cuidados y cariño","Love and care","Soins et câlins","Pflege und Zuneigung"],
  ["Minijuegos","Mini-games","Mini-jeux","Minispiele"],
  ["Decoración","Decoration","Décoration","Einrichtung"],
  ["Seguir el desarrollo en GitHub ↗","Follow development on GitHub ↗","Suivre le développement sur GitHub ↗","Entwicklung auf GitHub verfolgen ↗"],
  ["Adelanto del proyecto. El acceso público al juego se anunciará próximamente.","Project preview. Public access to the game will be announced soon.","Aperçu du projet. L’ouverture du jeu au public sera annoncée prochainement.","Projektvorschau. Wann das Spiel öffentlich zugänglich wird, erfährst du bald hier."],
  ["02 / TRANSMISIONES","02 / TRANSMISSIONS","02 / TRANSMISSIONS","02 / FUNKSPRÜCHE"],
  ["Señales del","Signals from the","Signaux du","Signale aus dem"],
  ["laboratorio.","lab.","laboratoire.","Labor."],
  ["Pequeñas noticias de software generadas a partir de la actividad real de mis proyectos.","Software updates based on recent activity in my projects.","Des nouvelles issues de l’activité récente de mes projets logiciels.","Neuigkeiten aus meinen Softwareprojekten auf Basis der letzten Änderungen."],
  ["Nuevo","New","Nouveau","Neu"],
  ["Reciente","Recent","Récent","Aktuell"],
  ["Archivo","Archive","Archives","Archiv"],
  ["Conectando con el laboratorio…","Connecting to the lab…","Connexion au laboratoire…","Verbindung zum Labor wird hergestellt…"],
  ["03 / PROTOCOLO ASTRO","03 / ASTRO PROTOCOL","03 / PROTOCOLE ASTRO","03 / ASTRO-PROTOKOLL"],
  ["Del juego al","From game to","Du jeu à","Vom Spiel zum"],
  ["coleccionable digital.","digital collectible.","l’objet de collection numérique.","digitalen Sammlerstück."],
  ["Astro nació en un juego de Telegram y evolucionará hacia una colección NFT y nuevas experiencias Web3. Esta área documenta el proceso con transparencia.","Astro began as a Telegram game. An NFT collection and new Web3 experiences are planned. Follow the process here.","Astro est né dans un jeu Telegram. Une collection NFT et de nouvelles expériences Web3 sont prévues. Suivez leur évolution ici.","Astro entstand in einem Telegram-Spiel. Eine NFT-Kollektion und neue Web3-Erlebnisse sind geplant. Hier kannst du die Entwicklung verfolgen."],
  ["FASE DE DESARROLLO","DEVELOPMENT PHASE","PHASE DE DÉVELOPPEMENT","ENTWICKLUNGSPHASE"],
  ["No hay venta, airdrop ni contrato activo.","No sale, airdrop or contract is active.","Aucune vente, aucun airdrop ni contrat en cours.","Kein aktiver Verkauf, Airdrop oder Vertrag."],
  ["Juego de Telegram","Telegram game","Jeu Telegram","Telegram-Spiel"],
  ["Experiencia jugable publicada","Playable version released","Version jouable publiée","Spielbare Version veröffentlicht"],
  ["Diseño de colección","Collection design","Création de la collection","Kollektion entwerfen"],
  ["Arte, atributos y utilidad","Art, traits and utility","Art, attributs et usages","Kunst, Eigenschaften und Nutzen"],
  ["NFT + contrato","NFT + contract","NFT + contrat","NFT + Vertrag"],
  ["Solo se enlazará tras su verificación","Link available only after verification","Lien disponible après vérification uniquement","Link erst nach Prüfung verfügbar"],
  ["Sin campaña oficial activa","No active official campaign","Aucune campagne officielle en cours","Keine aktive offizielle Kampagne"],
  ["OBJETIVO DE FINANCIACIÓN / ASTRO","FUNDING GOAL / ASTRO","OBJECTIF DE FINANCEMENT / ASTRO","FINANZIERUNGSZIEL / ASTRO"],
  ["Impulsar la próxima fase","Support the next phase","Soutenir la prochaine étape","Die nächste Phase unterstützen"],
  ["El progreso y la meta económica se publicarán cuando estén definidos. Todos los apoyos se gestionan exclusivamente desde Ko-fi.","Progress and the funding goal will be posted once defined. All support goes through Ko-fi.","L’avancement et l’objectif financier seront publiés une fois définis. Tout soutien passe par Ko-fi.","Fortschritt und Finanzierungsziel werden veröffentlicht, sobald sie feststehen. Unterstützung ist ausschließlich über Ko-fi möglich."],
  ["ESTADO DEL OBJETIVO","GOAL STATUS","ÉTAT DE L’OBJECTIF","ZIELSTATUS"],
  ["PREPARANDO LANZAMIENTO","PREPARING TO LAUNCH","LANCEMENT EN PRÉPARATION","START IN VORBEREITUNG"],
  ["APOYAR EN KO-FI ↗","SUPPORT ON KO-FI ↗","SOUTENIR SUR KO-FI ↗","AUF KO-FI UNTERSTÜTZEN ↗"],
  ["03 / RECOMPENSAS CÓSMICAS","03 / COSMIC REWARDS","03 / RÉCOMPENSES COSMIQUES","03 / KOSMISCHE BELOHNUNGEN"],
  ["Airdrops y","Airdrops and","Airdrops et","Airdrops und"],
  ["eventos.","events.","événements.","Events."],
  ["Recompensas digitales, cosméticos de Astro y premios de temporada. La primera misión se anunciará aquí.","Digital rewards, cosmetic items for Astro and seasonal prizes. The first mission will be announced here.","Récompenses numériques, accessoires pour Astro et prix saisonniers. La première mission sera annoncée ici.","Digitale Belohnungen, Outfits für Astro und saisonale Preise. Die erste Mission wird hier angekündigt."],
  ["PRÓXIMAMENTE · SIN AIRDROP ACTIVO","COMING SOON · NO ACTIVE AIRDROP","BIENTÔT · AUCUN AIRDROP EN COURS","DEMNÄCHST · KEIN AKTIVER AIRDROP"],
  ["No conectes una cartera ni envíes fondos: actualmente no existe ninguna campaña oficial activa.","Do not connect a wallet or send funds. There is currently no active official campaign.","Ne connectez pas de portefeuille et n’envoyez pas de fonds. Aucune campagne officielle n’est en cours.","Verbinde keine Wallet und sende kein Geld. Derzeit läuft keine offizielle Kampagne."],
  ["04 / ARCHIVO DIGITAL","04 / DIGITAL ARCHIVE","04 / ARCHIVES NUMÉRIQUES","04 / DIGITALES ARCHIV"],
  ["NFTs y","NFTs and","NFT et","NFTs und"],
  ["coleccionables.","collectibles.","objets de collection.","Sammlerstücke."],
  ["Obras y personajes digitales del universo Pilukarts. Los enlaces de contrato se publicarán solo después de verificarlos.","Digital art and characters from the Pilukarts universe. Contract links will only be posted after verification.","Œuvres et personnages numériques de l’univers Pilukarts. Les liens vers les contrats seront publiés après vérification uniquement.","Digitale Werke und Figuren aus dem Pilukarts-Universum. Vertragslinks werden erst nach Prüfung veröffentlicht."],
  ["ARCHIVO PILUKARTS","PILUKARTS ARCHIVE","ARCHIVES PILUKARTS","PILUKARTS-ARCHIV"],
  ["COLECCIÓN DIGITAL","DIGITAL COLLECTION","COLLECTION NUMÉRIQUE","DIGITALE KOLLEKTION"],
  ["05 / REPOSITORIO","05 / REPOSITORY","05 / DÉPÔT","05 / REPOSITORY"],
  ["El código detrás","The code behind","Le code derrière","Der Code hinter"],
  ["del universo.","the universe.","l’univers.","dem Universum."],
  ["Perfil profesional de Pilukarts en GitHub. Los juegos y experiencias públicas se descubren desde sus planetas.","Pilukarts’ professional GitHub profile. Explore the planets to find games and public experiences.","Profil professionnel de Pilukarts sur GitHub. Explorez les planètes pour découvrir les jeux et les expériences accessibles au public.","Das GitHub-Profil von Pilukarts. Auf den Planeten findest du Spiele und öffentliche Projekte."],
  ["seguidores","followers","abonnés","Follower"],
  ["proyectos públicos","public projects","projets publics","öffentliche Projekte"],
  ["estrellas","stars","étoiles","Sterne"],
  ["SEGUIR A PILUKARTS ↗","FOLLOW PILUKARTS ↗","SUIVRE PILUKARTS ↗","PILUKARTS FOLGEN ↗"],
  ["proyectos catalogados","catalogued projects","projets répertoriés","erfasste Projekte"],
  ["repositorios originales","original repositories","dépôts originaux","eigene Repositorys"],
  ["experiencias web","web experiences","expériences web","Webprojekte"],
  ["última actualización","last update","dernière mise à jour","letzte Aktualisierung"],
  ["CAPACIDADES / POR CATEGORÍA","SKILLS / BY CATEGORY","COMPÉTENCES / PAR CATÉGORIE","KOMPETENZEN / NACH KATEGORIE"],
  ["Una vista de alto nivel.","An overview.","Vue d’ensemble.","Ein Überblick."],
  ["Los proyectos individuales permanecen en GitHub. Aquí se muestra únicamente la arquitectura general de mi trabajo.","Individual projects are on GitHub. This is an overview of how my work is organised.","Les projets individuels sont sur GitHub. Voici un aperçu de l’organisation de mon travail.","Die einzelnen Projekte findest du auf GitHub. Hier siehst du, wie meine Arbeit aufgebaut ist."],
  ["06 / CANALES ABIERTOS","06 / OPEN CHANNELS","06 / CANAUX OUVERTS","06 / OFFENE KANÄLE"],
  ["Conecta con","Connect with","Retrouvez","Kontakt zu"],
  ["Arte, desarrollo, procesos creativos y nuevas señales del universo Pilukarts.","Art, development, creative processes and news from the Pilukarts universe.","Art, développement, processus créatifs et actualités de l’univers Pilukarts.","Kunst, Entwicklung, kreative Prozesse und Neuigkeiten aus dem Pilukarts-Universum."],
  ["Perfil profesional","Professional profile","Profil professionnel","Berufliches Profil"],
  ["KO-FI · APOYAR MI TRABAJO ↗","KO-FI · SUPPORT MY WORK ↗","KO-FI · SOUTENIR MON TRAVAIL ↗","KO-FI · MEINE ARBEIT UNTERSTÜTZEN ↗"],
  ["HECHO CON CÓDIGO Y CURIOSIDAD","MADE WITH CODE AND CURIOSITY","CRÉÉ AVEC DU CODE ET DE LA CURIOSITÉ","MIT CODE UND NEUGIER GEMACHT"],
  ["Cambiar idioma","Change language","Changer de langue","Sprache wechseln"],
  ["Pilukarts, inicio","Pilukarts, home","Pilukarts, accueil","Pilukarts, Startseite"],
  ["Navegación principal","Main navigation","Navigation principale","Hauptnavigation"],
  ["Explorar Astro Cosmic Blocks","Explore Astro Cosmic Blocks","Découvrir Astro Cosmic Blocks","Astro Cosmic Blocks entdecken"],
  ["Astro observa un planeta mineral atravesado por señales luminosas","Astro watches a rocky planet crossed by light signals","Astro observe une planète rocheuse traversée de signaux lumineux","Astro betrachtet einen felsigen Planeten voller Lichtsignale"],
  ["Perfil de GitHub","GitHub profile","Profil GitHub","GitHub-Profil"],
  ["Avatar de Pilukarts","Pilukarts avatar","Avatar de Pilukarts","Pilukarts-Avatar"],
  ["Katty y Perri en una casita morada con luna, juguetes y calabazas","Katty and Perri in a purple cottage with a moon, toys and pumpkins","Katty et Perri dans une maison violette avec une lune, des jouets et des citrouilles","Katty und Perri in einem lila Häuschen mit Mond, Spielzeug und Kürbissen"],
  ["Portafolio y repositorios públicos de Pilukarts en GitHub.","Pilukarts portfolio and public GitHub repositories.","Portfolio et dépôts publics de Pilukarts sur GitHub.","Portfolio und öffentliche GitHub-Repositorys von Pilukarts."],
  ["CATEGORÍA ACTIVA","ACTIVE CATEGORY","CATÉGORIE ACTIVE","AKTIVE KATEGORIE"],
  ["Cerrar","Close","Fermer","Schließen"],
  ["Repositorio público en GitHub.","Public repository on GitHub.","Dépôt public sur GitHub.","Öffentliches GitHub-Repository."],
  ["No hay repositorios públicos en esta categoría.","There are no public repositories in this category.","Aucun dépôt public dans cette catégorie.","Keine öffentlichen Repositorys in dieser Kategorie."],
  ["Otros","Other","Autres","Sonstige"],
  ["Proyecto digital","Digital project","Projet numérique","Digitales Projekt"],
  ["Actualización del laboratorio Pilukarts.","Update from the Pilukarts lab.","Actualité du laboratoire Pilukarts.","Neues aus dem Pilukarts-Labor."],
  ["Ver actualización ↗","View update ↗","Voir la mise à jour ↗","Update ansehen ↗"],
  ["Proyectos, experimentos y código abierto de Pilukarts.","Projects, experiments and open source from Pilukarts.","Projets, expériences et logiciels libres de Pilukarts.","Projekte, Experimente und Open Source von Pilukarts."],
  ["No se pudieron cargar los repositorios ahora.","Unable to load repositories.","Impossible de charger les dépôts.","Repositorys konnten nicht geladen werden."],
  ["Verlos directamente en GitHub","View on GitHub","Voir sur GitHub","Auf GitHub ansehen"],
  ["Aplicaciones tipadas, interfaces y sistemas web.","Typed applications, interfaces and web systems.","Applications typées, interfaces et systèmes web.","Typisierte Anwendungen, Oberflächen und Websysteme."],
  ["Experiencias interactivas, juegos y prototipos.","Interactive experiences, games and prototypes.","Expériences interactives, jeux et prototypes.","Interaktive Erlebnisse, Spiele und Prototypen."],
  ["Arquitectura, lógica y desarrollo multiplataforma.","Architecture, logic and cross-platform development.","Architecture, logique et développement multiplateforme.","Architektur, Logik und plattformübergreifende Entwicklung."],
  ["Automatización, datos y herramientas creativas.","Automation, data and creative tools.","Automatisation, données et outils créatifs.","Automatisierung, Daten und kreative Werkzeuge."],
  ["Despliegue, infraestructura y servicios conectados.","Deployment, infrastructure and connected services.","Déploiement, infrastructure et services connectés.","Bereitstellung, Infrastruktur und vernetzte Dienste."]
].map(([es, en, fr, de]) => [es, { es, en, fr, de }]));

function translate(text) {
  return copy.get(text)?.[language] ?? text;
}

function applyLanguage() {
  document.documentElement.lang = language;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement.matches('style, script')) continue;
    const source = node.nodeValue.trim();
    if (copy.has(source)) node.nodeValue = node.nodeValue.replace(source, translate(source));
  }

  for (const attribute of ['aria-label', 'alt']) {
    for (const element of document.querySelectorAll('[' + attribute + ']')) {
      element.setAttribute(attribute, translate(element.getAttribute(attribute)));
    }
  }
  const description = document.querySelector('meta[name="description"]');
  description.content = translate(description.content);

  const button = document.querySelector('#lang-toggle');
  const selector = document.createElement('select');
  selector.id = button.id;
  selector.className = button.className;
  selector.setAttribute('aria-label', translate('Cambiar idioma'));
  for (const [code, name] of Object.entries(languages)) {
    const option = new Option(code.toUpperCase(), code);
    option.lang = code;
    option.setAttribute('aria-label', name);
    selector.add(option);
  }
  selector.value = language;
  selector.addEventListener('change', () => {
    url.searchParams.set('lang', selector.value);
    url.hash = location.hash;
    try {
      localStorage.setItem('pilukarts-language', selector.value);
    } catch {
      // The URL keeps the selected language even when storage is disabled.
    }
    location.assign(url.href);
  });
  button.replaceWith(selector);
}

const escapeHTML = (value = '') => value.replace(/[&<>'"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));
const compact = number => new Intl.NumberFormat(language, { notation: 'compact' }).format(number || 0);
const date = value => new Intl.DateTimeFormat(language, { month: 'short', year: 'numeric' }).format(new Date(value));

function renderCategories() {
  const cloudPattern = /cloud|cloudflare|aws|azure|gcp|docker|kubernetes|serverless|worker/i;
  const categories = [
    { name: 'TypeScript', code: 'TS', es: 'Aplicaciones tipadas, interfaces y sistemas web.' },
    { name: 'JavaScript', code: 'JS', es: 'Experiencias interactivas, juegos y prototipos.' },
    { name: 'Java', code: 'JV', es: 'Arquitectura, lógica y desarrollo multiplataforma.' },
    { name: 'Python', code: 'PY', es: 'Automatización, datos y herramientas creativas.' },
    { name: 'Cloud', code: 'CL', es: 'Despliegue, infraestructura y servicios conectados.', cloud: true }
  ];
  grid.innerHTML = categories.map((category, index) => {
    const count = repositories.filter(repo => category.cloud
      ? cloudPattern.test(`${repo.name} ${repo.description || ''} ${(repo.topics || []).join(' ')}`)
      : repo.language === category.name).length;
    return `<button class="category-card ${selectedCategory===category.name?'active':''}" data-category="${category.name}" aria-expanded="${selectedCategory===category.name}" style="--category-index:${index}">
      <div class="category-code">${category.code}</div>
      <span class="category-number">0${index + 1}</span>
      <h4>${category.name}</h4>
      <p>${translate(category.es)}</p>
      <div class="category-count"><strong>${count}</strong><span>${translate('proyectos catalogados')}</span><i>${translate('Ver proyectos')} ↓</i></div>
    </button>`;
  }).join('');
  if(selectedCategory) renderCategoryResults(categories.find(category=>category.name===selectedCategory),cloudPattern);
  message.hidden = true;
}

function renderCategoryResults(category,cloudPattern){
  const visible=repositories.filter(repo=>category.cloud
    ? cloudPattern.test(`${repo.name} ${repo.description||''} ${(repo.topics||[]).join(' ')}`)
    : repo.language===category.name);
  categoryResults.hidden=false;
  categoryResults.innerHTML=`<div class="results-head"><div><small>${translate('CATEGORÍA ACTIVA')}</small><h4>${category.name}</h4></div><button type="button" data-close-category>${translate('Cerrar')} ×</button></div><div class="results-list">${visible.map(repo=>`<a href="${repo.html_url}" target="_blank" rel="noreferrer"><span>${escapeHTML(repo.name)}</span><small>${escapeHTML(repo.description||(translate('Repositorio público en GitHub.')))}</small><b>GitHub ↗</b></a>`).join('')||`<p>${translate('No hay repositorios públicos en esta categoría.')}</p>`}</div>`;
}

function renderChart() {
  const counts = repositories.reduce((acc, repo) => { const lang = repo.language || translate('Otros'); acc[lang] = (acc[lang] || 0) + 1; return acc; }, {});
  const rows = Object.entries(counts).sort((a,b) => b[1]-a[1]).slice(0,6);
  const max = Math.max(...rows.map(([,count]) => count), 1);
  document.querySelector('#language-chart').innerHTML = rows.map(([lang,count]) => `
    <div class="lang-row"><span>${escapeHTML(lang)}</span><div class="bar"><i style="width:${count/max*100}%"></i></div><b>${count}</b></div>`).join('') || '<p>Aún no hay datos de lenguajes.</p>';
}

function renderDevSignals(){
  const container=document.querySelector('#dev-signals');
  if(!container)return;
  const now=Date.now();
  const signals=[...repositories]
    .filter(repo=>repo.name!=='pilukarts.github.io')
    .sort((a,b)=>new Date(b.updated_at)-new Date(a.updated_at))
    .slice(0,3);
  container.innerHTML=signals.map(repo=>{
    const days=Math.max(0,Math.floor((now-new Date(repo.updated_at).getTime())/86400000));
    const state=days<=30?{key:'fresh',es:'Nuevo'}:days<=180?{key:'recent',es:'Reciente'}:{key:'archive',es:'Archivo'};
    const updated=new Intl.DateTimeFormat(language === 'en' ? 'en-GB' : language,{day:'numeric',month:'short',year:'numeric'}).format(new Date(repo.updated_at));
    return `<a class="dev-signal ${state.key}" href="${repo.html_url}" target="_blank" rel="noreferrer">
      <div class="signal-state"><span></span><b>${translate(state.es)}</b><time datetime="${repo.updated_at}">${updated}</time></div>
      <small>${escapeHTML(repo.language||(translate('Proyecto digital')))}</small>
      <h3>${escapeHTML(repo.name)}</h3>
      <p>${escapeHTML(repo.description||(translate('Actualización del laboratorio Pilukarts.')))}</p>
      <i>${translate('Ver actualización ↗')}</i>
    </a>`;
  }).join('');
}

async function loadGitHub() {
  try {
    const [profileResponse, reposResponse] = await Promise.all([
      fetch(`https://api.github.com/users/${USER}`),
      fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`)
    ]);
    if (!profileResponse.ok || !reposResponse.ok) throw new Error('GitHub API unavailable');
    const profile = await profileResponse.json();
    repositories = (await reposResponse.json()).filter(repo => !repo.archived);
    document.querySelector('#avatar').src = profile.avatar_url;
    document.querySelector('#profile-name').textContent = profile.name || profile.login;
    document.querySelector('#bio').textContent = profile.bio || translate('Proyectos, experimentos y código abierto de Pilukarts.');
    document.querySelector('#repo-count').textContent = compact(profile.public_repos);
    document.querySelector('#follower-count').textContent = compact(profile.followers);
    const totalStars = repositories.reduce((sum, repo) => sum + repo.stargazers_count, 0);
    document.querySelector('#star-count').textContent = compact(totalStars);
    const gatewayFollowers = document.querySelector('#gateway-followers');
    const gatewayRepositories = document.querySelector('#gateway-repositories');
    const gatewayStars = document.querySelector('#gateway-stars');
    if (gatewayFollowers) gatewayFollowers.textContent = compact(profile.followers);
    if (gatewayRepositories) gatewayRepositories.textContent = compact(profile.public_repos);
    if (gatewayStars) gatewayStars.textContent = compact(totalStars);
    document.querySelector('#total-projects').textContent = repositories.length;
    document.querySelector('#original-count').textContent = repositories.filter(repo => !repo.fork).length;
    document.querySelector('#website-count').textContent = repositories.filter(repo => repo.homepage).length;
    document.querySelector('#last-update').textContent = repositories.length ? date(repositories[0].updated_at) : '—';
    renderCategories(); renderChart(); renderDevSignals();
  } catch (error) {
    grid.innerHTML = '';
    message.hidden = false;
    message.innerHTML = `${translate('No se pudieron cargar los repositorios ahora.')} <a class="repo-link" href="https://github.com/pilukarts">${translate('Verlos directamente en GitHub')}</a>.`;
  }
}

document.querySelector('#year').textContent = new Date().getFullYear();

grid.addEventListener('click',event=>{
  const card=event.target.closest('[data-category]');
  if(!card)return;
  selectedCategory=selectedCategory===card.dataset.category?null:card.dataset.category;
  if(!selectedCategory)categoryResults.hidden=true;
  renderCategories();
  if(selectedCategory)categoryResults.scrollIntoView({behavior:'smooth',block:'nearest'});
});
categoryResults.addEventListener('click',event=>{
  if(!event.target.closest('[data-close-category]'))return;
  selectedCategory=null;categoryResults.hidden=true;renderCategories();
});
applyLanguage();
loadGitHub();

const worlds = [...document.querySelectorAll('.reveal-world')];
const worldObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      worldObserver.unobserve(entry.target);
    }
  });
}, { threshold: .18 });
worlds.forEach((world, index) => {
  world.style.setProperty('--reveal-delay', `${index * 70}ms`);
  worldObserver.observe(world);
});
