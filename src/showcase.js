import './showcase.css'

const projects = [
  {
    name: 'Alliance Pro Net',
    category: 'Web',
    field: 'Site vitrine',
    image: 'alliance.webp',
    alt: 'Aperçu recomposé du site Alliance Pro Net',
    description: 'La refonte du site d’une entreprise de nettoyage à Strasbourg.',
    paragraphs: [
      'Alliance Pro Net accompagne les professionnels de Strasbourg et des environs. Le site devait aider chaque visiteur à repérer les prestations adaptées à ses locaux.',
      'J’ai retravaillé l’identité visuelle autour de l’ancrage alsacien de l’entreprise. J’ai ensuite organisé les prestations et intégré les animations qui accompagnent la navigation.',
    ],
    skills: 'Identité visuelle · Conception et développement web',
    links: [
      ['Visiter le site', 'https://alliancepronet.fr/'],
      ['Présentation sur LinkedIn', 'https://www.linkedin.com/feed/update/urn:li:activity:7517984998063534080/'],
    ],
  },
  {
    name: 'Roval Cosmétique',
    category: 'Métier',
    field: 'Logistique',
    image: 'roval.webp',
    alt: 'Illustration du suivi des lots chez Roval Cosmétique',
    description: 'Un portail pour retrouver chaque livraison à partir d’un numéro de lot.',
    paragraphs: [
      'Avec un code EAN ou un numéro de lot, un client peut rechercher un produit, consulter ses expéditions et télécharger l’historique de livraison en PDF.',
      'Pendant mon stage, j’ai conçu la base de données et développé le portail en C#. J’ai automatisé la synchronisation quotidienne entre SQL Server et Azure SQL avec Azure Data Factory.',
      'Après le déploiement sous IIS, j’ai testé le portail avec les utilisateurs et rédigé leur guide de prise en main.',
    ],
    skills: 'ASP.NET Core MVC · C# · SQL Server · Azure Data Factory · IIS',
  },
  {
    name: 'Korsa',
    category: 'Web',
    field: 'Auto-école',
    image: 'korsa.jpg',
    alt: 'Tableau de bord de Korsa',
    description: 'Un planning et un carnet de suivi partagés entre élèves et moniteurs.',
    paragraphs: [
      'J’ai conçu Korsa autour des trois personnes qui suivent une leçon de conduite. La direction planifie les séances, le moniteur rédige son compte rendu et l’élève suit sa progression.',
      'J’ai adapté les vues et les droits d’accès à chaque rôle. La plateforme propose aussi une aide à la rédaction des rapports et des quiz de code de la route.',
    ],
    skills: 'Next.js · TypeScript · Supabase · PostgreSQL',
    detail: ['korsa-planning.png', 'Planning des leçons dans Korsa'],
    links: [['Essayer Korsa', 'https://korsaweb.vercel.app/']],
  },
  {
    name: 'Scan de stock',
    category: 'Métier',
    field: 'ERP',
    image: 'scan.webp',
    alt: 'Illustration d’un mouvement de stock enregistré sur le terrain',
    description: 'Des terminaux de scan reliés à Microsoft Dynamics NAV.',
    paragraphs: [
      'L’opérateur scanne la destination, vérifie les articles et valide le mouvement. L’ERP enregistre l’opération et un récapitulatif peut être imprimé.',
      'Chez Lingenheld, j’ai participé au déploiement des terminaux, contrôlé leur rattachement au bon magasin et vérifié les accès des utilisateurs. J’ai ensuite testé les scans en conditions réelles.',
    ],
    skills: 'Microsoft Dynamics NAV · Configuration des terminaux · Recette fonctionnelle',
  },
  {
    name: 'NovaMind RH',
    category: 'Web',
    field: 'Recrutement · En cours',
    image: 'novamind.jpg',
    alt: 'Vue des recrutements en cours dans NovaMind RH',
    description: 'Le suivi d’une candidature, du premier CV à l’arrivée dans l’équipe.',
    paragraphs: [
      'Dans NovaMind RH, le recruteur publie une offre, consulte les dossiers reçus et programme les entretiens. Un tableau regroupe les candidatures par étape pour repérer les prochaines actions.',
      'Je développe cette application avec une interface Next.js, une API Spring Boot et une base PostgreSQL. Le suivi se prolonge après le recrutement avec la préparation de l’arrivée du collaborateur.',
    ],
    skills: 'Next.js · Spring Boot · PostgreSQL',
    detail: ['novamind-pipeline.png', 'Suivi des candidatures par étape'],
  },
  {
    name: 'In Another Story',
    category: 'Jeux',
    field: 'Jeu mobile',
    image: 'jeu.jpg',
    alt: 'Les personnages d’In Another Story face au portail',
    description: 'Un jeu de plateforme en pixel art que j’ai développé et publié en solo.',
    paragraphs: [
      'J’ai construit les niveaux autour de changements de gravité. Pour progresser, le joueur doit apprendre à se déplacer entre les plateformes avant d’affronter les boss.',
      'J’ai pris en charge la conception des niveaux, la programmation en C# sous Unity, les tests sur Android, la publication sur Google Play et les mises à jour.',
    ],
    skills: 'Unity · C# · Android',
    detail: ['lost-friends-forest.png', 'Niveau de la forêt dans In Another Story'],
    links: [['Voir sur Google Play', 'https://play.google.com/store/apps/details?id=com.YonbiDev.InAnotherStory&hl=fr']],
  },
]

function card(project, index) {
  return `
    <article class="work-item">
      <button type="button" aria-haspopup="dialog" aria-label="Découvrir ${project.name}" data-project="${index}">
        <span class="work-cover"><img src="/gallery/${project.image}" loading="lazy" alt="${project.alt}"></span>
        <span class="work-field">${project.field}</span>
        <span class="work-name">${project.name} <span aria-hidden="true">↗</span></span>
      </button>
      <p>${project.description}</p>
    </article>`
}

function openProject(dialog, project) {
  const [image, alt] = project.detail ?? []
  dialog.querySelector('.work-content').innerHTML = `
    <p class="work-field">${project.field}</p>
    <h3 id="work-title">${project.name}</h3>
    <img src="/gallery/${project.image}" alt="${project.alt}">
    ${project.paragraphs.map(text => `<p>${text}</p>`).join('')}
    <p class="work-skills">${project.skills}</p>
    ${image ? `<img src="/projects/${image}" alt="${alt}" loading="lazy">` : ''}
    ${(project.links ?? []).map(([title, url]) =>
      `<a href="${url}" rel="noopener" target="_blank">${title} ↗</a>`).join('')}`
  dialog.showModal()
  dialog.scrollTop = 0
}

export function mountProjects(element) {
  element.classList.add('showcase')
  const filters = ['Tous', ...new Set(projects.map(project => project.category))]
  element.innerHTML = `
    <div class="work-wrap">
      <div class="work-heading">
        <h2>Mes projets</h2>
        <div class="work-filters" role="group" aria-label="Filtrer les projets">
          ${filters.map(label => `<button type="button" aria-pressed="${label === 'Tous'}">${label}</button>`).join('')}
        </div>
      </div>
      <div class="work-grid">${projects.map(card).join('')}</div>
      <a class="work-games" id="jouer" href="https://benamara.vercel.app/projects" target="_blank" rel="noopener">Voir mon portfolio de jeux ↗</a>
    </div>
    <dialog class="work-dialog" aria-labelledby="work-title">
      <form method="dialog"><button autofocus aria-label="Fermer la fiche">×</button></form>
      <div class="work-content"></div>
    </dialog>`

  const dialog = element.querySelector('dialog')
  const cards = element.querySelectorAll('.work-item')
  const buttons = element.querySelectorAll('.work-filters button')
  buttons.forEach(button => {
    button.addEventListener('click', () => {
      buttons.forEach(item => item.setAttribute('aria-pressed', item === button))
      cards.forEach((item, index) => {
        item.hidden = button.textContent !== 'Tous' && button.textContent !== projects[index].category
      })
    })
  })
  element.querySelectorAll('[data-project]').forEach(button => {
    button.addEventListener('click', () => openProject(dialog, projects[button.dataset.project]))
  })
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return
    const bounds = dialog.getBoundingClientRect()
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close()
  })
}
