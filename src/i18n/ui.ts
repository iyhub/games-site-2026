export const languages = {
  en: 'English',
  de: 'Deutsch',
  fr: 'Français',
  es: 'Español',
} as const;

export const defaultLang = 'en' as const;

export type Lang = keyof typeof languages;

export const ui = {
  en: {
    // Header
    'nav.home': 'HOME',
    'nav.games': 'GAMES',

    // Game Player
    'game.start': 'START GAME',
    'game.loading': 'LOADING...',
    'game.fullscreen': 'FULLSCREEN',
    'game.exit': 'EXIT',

    // Game Info
    'game.about': 'ABOUT THIS GAME',
    'game.published': 'Published',

    // Sidebar
    'sidebar.trending': 'TRENDING GAMES',
    'sidebar.popular': ' POPULAR GAMES',

    // Comments
    'comments.title': 'COMMENTS',
    'comments.name': 'Your name...',
    'comments.placeholder': 'Write a comment...',
    'comments.rating': 'Rating:',
    'comments.submit': 'SUBMIT',

    // Share
    'share.title': 'SHARE:',

    // Footer
    'footer.rights': '© 2024 PokePath TD. All rights reserved.',

    // Empty state
    'empty.noGames': 'No games available yet.',
    'empty.addGames': 'Add games to src/data/games/ to get started.',
  },
  de: {
    // Header
    'nav.home': 'START',
    'nav.games': 'SPIELE',

    // Game Player
    'game.start': 'SPIEL STARTEN',
    'game.loading': 'LADEN...',
    'game.fullscreen': 'VOLLBILD',
    'game.exit': 'BEENDEN',

    // Game Info
    'game.about': 'ÜBER DIESES SPIEL',
    'game.published': 'Veröffentlicht',

    // Sidebar
    'sidebar.trending': 'BELIEBTE SPIELE',
    'sidebar.popular': ' TOP SPIELE',

    // Comments
    'comments.title': 'KOMMENTARE',
    'comments.name': 'Dein Name...',
    'comments.placeholder': 'Schreibe einen Kommentar...',
    'comments.rating': 'Bewertung:',
    'comments.submit': 'SENDEN',

    // Share
    'share.title': 'TEILEN:',

    // Footer
    'footer.rights': '© 2024 PokePath TD. Alle Rechte vorbehalten.',

    // Empty state
    'empty.noGames': 'Noch keine Spiele verfügbar.',
    'empty.addGames': 'Füge Spiele zu src/data/games/ hinzu.',
  },
  fr: {
    // Header
    'nav.home': 'ACCUEIL',
    'nav.games': 'JEUX',

    // Game Player
    'game.start': 'JOUER',
    'game.loading': 'CHARGEMENT...',
    'game.fullscreen': 'PLEIN ÉCRAN',
    'game.exit': 'QUITTER',

    // Game Info
    'game.about': 'À PROPOS DU JEU',
    'game.published': 'Publié',

    // Sidebar
    'sidebar.trending': 'JEUX TENDANCE',
    'sidebar.popular': ' JEUX POPULAIRES',

    // Comments
    'comments.title': 'COMMENTAIRES',
    'comments.name': 'Votre nom...',
    'comments.placeholder': 'Écrire un commentaire...',
    'comments.rating': 'Note:',
    'comments.submit': 'ENVOYER',

    // Share
    'share.title': 'PARTAGER:',

    // Footer
    'footer.rights': '© 2024 PokePath TD. Tous droits réservés.',

    // Empty state
    'empty.noGames': 'Aucun jeu disponible.',
    'empty.addGames': 'Ajoutez des jeux dans src/data/games/.',
  },
  es: {
    // Header
    'nav.home': 'INICIO',
    'nav.games': 'JUEGOS',

    // Game Player
    'game.start': 'JUGAR',
    'game.loading': 'CARGANDO...',
    'game.fullscreen': 'PANTALLA COMPLETA',
    'game.exit': 'SALIR',

    // Game Info
    'game.about': 'SOBRE ESTE JUEGO',
    'game.published': 'Publicado',

    // Sidebar
    'sidebar.trending': 'JUEGOS TENDENCIA',
    'sidebar.popular': ' JUEGOS POPULARES',

    // Comments
    'comments.title': 'COMENTARIOS',
    'comments.name': 'Tu nombre...',
    'comments.placeholder': 'Escribe un comentario...',
    'comments.rating': 'Puntuación:',
    'comments.submit': 'ENVIAR',

    // Share
    'share.title': 'COMPARTIR:',

    // Footer
    'footer.rights': '© 2024 PokePath TD. Todos los derechos reservados.',

    // Empty state
    'empty.noGames': 'No hay juegos disponibles.',
    'empty.addGames': 'Añade juegos en src/data/games/.',
  },
} as const;
