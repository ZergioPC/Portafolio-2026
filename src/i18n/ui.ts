export const languages = {
  es: 'Español',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'es';

/**
 * UI strings for every locale.
 *
 * - Keys are the single source of truth: `en` must satisfy the same shape as `es`.
 * - Add a new language by: (1) adding it to `languages`, (2) adding a same-shaped
 *   entry here, (3) registering the locale in `astro.config.mjs`.
 *
 * Keep keys grouped by feature/area. Use short, stable names.
 */
const es = {
  // Site / meta
  'site.title': 'Sergio Palacios',
  'site.titleSuffix': 'Sergio Palacios',

  // Navigation
  'nav.home': 'Inicio',
  'nav.projects': 'Proyectos',
  'nav.skills': 'Skills',
  'nav.about': 'Sobre mí',
  'nav.contact': 'Contacto',
  'nav.blog': 'Blog',
  'nav.programming': 'Programación',
  'nav.music': 'Música',
  'nav.animation': 'Animación',
  'nav.openMenu': 'Abrir menú',
  'nav.backToHome': 'Volver al inicio',
  'nav.backToTop': 'Volver arriba',
  'nav.footerLabel': 'Navegación del pie de página',

  // Hero
  'hero.description': 'Ingeniero multimedia, apasionado por el entretenimiento y contar buenas historias.',
  'hero.roles.programmer': 'Programador',
  'hero.roles.musician': 'Músico',
  'hero.roles.videogames': 'Videojuegos',
  'hero.roles.3d': 'Modelado 3D',
  'hero.roles.animation': 'Animación',
  'hero.roles.multimedia': 'Multimedia',
  'hero.roles.audiovisual': 'Audiovisuales',

  // Home sections
  'home.featuredProjects': 'Proyectos Destacados',
  'home.skills': 'Skills',
  'home.about': 'Quien Soy',
  'home.contact': 'Contacto y Redes',

  // About
  'about.photoAlt.main': 'Foto de Sergio Palacios',
  'about.photoAlt.1': 'Sergio foto 1',
  'about.photoAlt.2': 'Sergio foto 2',
  'about.photoAlt.3': 'Sergio foto 3',
  'about.photoAlt.4': 'Sergio foto 4',
  'about.photoPlaceholder.main': 'Foto principal',
  'about.photoPlaceholder.1': 'Foto 1',
  'about.photoPlaceholder.2': 'Foto 2',
  'about.photoPlaceholder.3': 'Foto 3',
  'about.photoPlaceholder.4': 'Foto 4',
  'about.intro': '¡Hola! Soy <strong>Sergio Palacios</strong>, ingeniero multimedia apasionado por crear experiencias que mezclen tecnología, arte y narrativa.',
  'about.body': 'Aquí puedes escribir una descripción más personal sobre ti: tu trayectoria, lo que te inspira, tus intereses y lo que te motiva a crear. Este texto es un placeholder para que lo reemplaces con tu historia.',

  // Contact
  'contact.title': 'Contacto',
  'contact.socialsTitle': 'Redes',
  'contact.emailLabel': 'Correo',
  'contact.wantToContact': '¿Quieres contactarme?',

  // Footer
  'footer.iconsBy': 'Icons by SVG Repo',
  'footer.copyright': 'Sergio Palacios',

  // Skills
  'skills.tools': 'Programas',
  'skills.specialties': 'Especialidades',

  // Featured projects / carousel
  'featured.eyebrow': 'Portafolio',
  'featured.title': 'Lo que construyo',
  'featured.description': 'Desarrollo proyectos que mezclan creatividad y tecnología: experiencias web interactivas, herramientas, videojuegos y productos digitales. Cada proyecto es una oportunidad para aprender, experimentar y construir algo que se sienta vivo.',
  'featured.allProjects': 'Ver más proyectos',
  'featured.carouselLabel': 'Proyectos destacados',
  'featured.carouselRole': 'carrusel',
  'featured.viewProject': 'Ver proyecto',
  'featured.prevSlide': 'Proyecto anterior',
  'featured.nextSlide': 'Proyecto siguiente',
  'featured.goToSlide': 'Ir a la diapositiva',
  'featured.projectImageAlt': 'Captura del proyecto',

  // Projects index
  'projects.pageTitle': 'Proyectos - Sergio Palacios',
  'projects.eyebrow': 'Portafolio',
  'projects.title': 'Proyectos',
  'projects.lead': 'Explora cada proyecto en detalle. Usa las etiquetas para filtrar por tecnología, tipo de contenido o área de trabajo.',
  'projects.searchLabel': 'Buscar proyectos',
  'projects.searchPlaceholder': 'Buscar por título, resumen o etiqueta…',
  'projects.filterLabel': 'Filtrar por etiqueta',
  'projects.all': 'Todos',
  'projects.empty': 'No hay proyectos que coincidan con la búsqueda.',
  'projects.count': '{visible} de {total} proyectos',
  'projects.moreTitle': 'Más proyectos',
  'projects.carouselLabel': 'Carrusel de proyectos',
  'projects.prev': 'Proyecto anterior',
  'projects.next': 'Proyecto siguiente',

  // Project detail
  'project.pageTitleSuffix': 'Sergio Palacios',
  'project.eyebrow': 'Proyecto',
  'project.tagsLabel': 'Etiquetas del proyecto',
  'project.coverAlt': 'Portada del proyecto',
  'project.viewAll': '← Ver todos los proyectos',
  'project.backToTop': 'Volver arriba ↑',
  'project.navLabel': 'Navegación entre proyectos',
  'project.translationBadge': 'ES',
  'project.translationNotice': 'Contenido disponible en español; la traducción completa al inglés está en progreso.',
  'project.cardCta': 'Ver proyecto',
  'project.cardCoverAlt': 'Portada de',

  // Blog
  'blog.pageTitle': 'Blog - Sergio Palacios',
  'blog.title': 'Blog',
  'blog.label': 'Blog',
  'blog.imageAlt': 'Imagen del blog',

  // Common / aria
  'common.backToTop': 'Volver arriba',
  'common.email': 'Correo electrónico',
  'common.seeMore': 'Ver más',
  'music.loading': 'Cargando video...',
  'legacy.mainProject1': 'Este es el <strong>primer proyecto</strong> de videojuego que realizo de forma <strong>profesional,</strong> tanto el apartado visual, la música, el diseño de sonido y la programación',
  'legacy.mainProject2': 'Este proyecto busca la creación de una <strong>Plataforma Comunitaria</strong> mediante la cual se de gestión y promoción al <strong>Imaginatio,</strong> evento organizado por la carrera de <strong>Ingeniería Multimedia</strong> en la <strong>Universidad Militar Nueva Granada.</strong>',
  };

const en: typeof es = {
  // Site / meta
  'site.title': 'Sergio Palacios',
  'site.titleSuffix': 'Sergio Palacios',

  // Navigation
  'nav.home': 'Home',
  'nav.projects': 'Projects',
  'nav.skills': 'Skills',
  'nav.about': 'About me',
  'nav.contact': 'Contact',
  'nav.blog': 'Blog',
  'nav.programming': 'Programming',
  'nav.music': 'Music',
  'nav.animation': 'Animation',
  'nav.openMenu': 'Open menu',
  'nav.backToHome': 'Back to home',
  'nav.backToTop': 'Back to top',
  'nav.footerLabel': 'Footer navigation',

  // Hero
  'hero.description': 'Multimedia engineer, passionate about entertainment and telling great stories.',
  'hero.roles.programmer': 'Programmer',
  'hero.roles.musician': 'Musician',
  'hero.roles.videogames': 'Video Games',
  'hero.roles.3d': '3D Modeling',
  'hero.roles.animation': 'Animation',
  'hero.roles.multimedia': 'Multimedia',
  'hero.roles.audiovisual': 'Audiovisual',

  // Home sections
  'home.featuredProjects': 'Featured Projects',
  'home.skills': 'Skills',
  'home.about': 'About Me',
  'home.contact': 'Contact & Socials',

  // About
  'about.photoAlt.main': 'Photo of Sergio Palacios',
  'about.photoAlt.1': 'Sergio photo 1',
  'about.photoAlt.2': 'Sergio photo 2',
  'about.photoAlt.3': 'Sergio photo 3',
  'about.photoAlt.4': 'Sergio photo 4',
  'about.photoPlaceholder.main': 'Main photo',
  'about.photoPlaceholder.1': 'Photo 1',
  'about.photoPlaceholder.2': 'Photo 2',
  'about.photoPlaceholder.3': 'Photo 3',
  'about.photoPlaceholder.4': 'Photo 4',
  'about.intro': "Hi! I'm <strong>Sergio Palacios</strong>, a multimedia engineer passionate about creating experiences that blend technology, art, and storytelling.",
  'about.body': "Here you can write a more personal description about yourself: your background, what inspires you, your interests, and what motivates you to create. This text is a placeholder for you to replace with your story.",

  // Contact
  'contact.title': 'Contact',
  'contact.socialsTitle': 'Socials',
  'contact.emailLabel': 'Email',
  'contact.wantToContact': 'Want to get in touch?',

  // Footer
  'footer.iconsBy': 'Icons by SVG Repo',
  'footer.copyright': 'Sergio Palacios',

  // Skills
  'skills.tools': 'Tools',
  'skills.specialties': 'Specialties',

  // Featured projects / carousel
  'featured.eyebrow': 'Portfolio',
  'featured.title': 'What I build',
  'featured.description': 'I build projects that blend creativity and technology: interactive web experiences, tools, video games, and digital products. Each project is a chance to learn, experiment, and build something that feels alive.',
  'featured.allProjects': 'See more projects',
  'featured.carouselLabel': 'Featured projects',
  'featured.carouselRole': 'carousel',
  'featured.viewProject': 'View project',
  'featured.prevSlide': 'Previous project',
  'featured.nextSlide': 'Next project',
  'featured.goToSlide': 'Go to slide',
  'featured.projectImageAlt': 'Screenshot of project',

  // Projects index
  'projects.pageTitle': 'Projects - Sergio Palacios',
  'projects.eyebrow': 'Portfolio',
  'projects.title': 'Projects',
  'projects.lead': 'Explore each project in detail. Use the tags to filter by technology, content type, or area of work.',
  'projects.searchLabel': 'Search projects',
  'projects.searchPlaceholder': 'Search by title, summary, or tag…',
  'projects.filterLabel': 'Filter by tag',
  'projects.all': 'All',
  'projects.empty': 'No projects match your search.',
  'projects.count': '{visible} of {total} projects',
  'projects.moreTitle': 'More projects',
  'projects.carouselLabel': 'Projects carousel',
  'projects.prev': 'Previous project',
  'projects.next': 'Next project',

  // Project detail
  'project.pageTitleSuffix': 'Sergio Palacios',
  'project.eyebrow': 'Project',
  'project.tagsLabel': 'Project tags',
  'project.coverAlt': 'Project cover',
  'project.viewAll': '← See all projects',
  'project.backToTop': 'Back to top ↑',
  'project.navLabel': 'Project navigation',
  'project.translationBadge': 'ES',
  'project.translationNotice': 'Content available in Spanish; the full English translation is in progress.',
  'project.cardCta': 'View project',
  'project.cardCoverAlt': 'Cover of',

  // Blog
  'blog.pageTitle': 'Blog - Sergio Palacios',
  'blog.title': 'Blog',
  'blog.label': 'Blog',
  'blog.imageAlt': 'Blog image',

  // Common / aria
  'common.backToTop': 'Back to top',
  'common.email': 'Email',
  'common.seeMore': 'See more',
  'music.loading': 'Loading video...',
  'legacy.mainProject1': 'This is the <strong>first video game project</strong> I made <strong>professionally,</strong> covering the visuals, music, sound design, and programming',
  'legacy.mainProject2': 'This project aims to create a <strong>Community Platform</strong> to manage and promote <strong>Imaginatio,</strong> an event organized by the <strong>Multimedia Engineering</strong> program at the <strong>Universidad Militar Nueva Granada.</strong>',
};

export const ui = { es, en } as const;

export type UIKey = keyof typeof es;
