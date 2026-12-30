// One place for the content. Swap these for Supabase queries and nothing else changes.
export const SECTIONS = [
  { key: 'objectifs', folder: 'sequins', label: 'Objectifs',  sub: '3 actifs',           to: '/objectifs' },
  { key: 'budget',    folder: 'croc',    label: 'Budget',     sub: "53 $ aujourd'hui",   to: '/budget'    },
  { key: 'sante',     folder: 'satin',   label: 'Santé',      sub: 'Jour 14 du cycle',   to: '/sante'     },
  { key: 'eau',       folder: 'mirror',  label: 'Eau',        sub: '5 verres sur 8',     to: '/eau'       },
  { key: 'cuisine',   folder: 'silk',    label: 'Cuisine',    sub: '3 repas prévus',     to: '/cuisine'   },
  { key: 'habitudes', folder: 'pleats',  label: 'Habitudes',  sub: '12 jours de suite',  to: '/habitudes' },
  { key: 'journal',   folder: 'caviar',  label: 'Journal',    sub: 'Écrit hier soir',    to: '/journal'   },
  { key: 'creation',  folder: 'skyline', label: 'Création',   sub: '2 projets en cours', to: '/creation'  },
  { key: 'mouvement', folder: 'leopard', label: 'Mouvement',  sub: '4 marches',          to: '/mouvement' },
]

export const WEEK = [
  { d: 'L', n: 28, done: 3 }, { d: 'M', n: 29, done: 2 }, { d: 'M', n: 30, done: 2, today: true },
  { d: 'J', n: 31, done: 0 }, { d: 'V', n: 1, done: 0 }, { d: 'S', n: 2, done: 0 }, { d: 'D', n: 3, done: 0 },
]

export const TASKS = [
  { id: 1, label: 'Écrire 500 mots', done: true },
  { id: 2, label: 'Marcher 30 minutes', done: false },
  { id: 3, label: 'Préparer le dîner de demain', done: false },
]

export const GOALS = [
  { id: 1, name: 'Écrire 500 mots par jour', note: 'Le livre, chapitre 9', done: 5, total: 7, streak: 12 },
  { id: 2, name: 'Bouger trois fois par semaine', note: 'Marche ou gym', done: 2, total: 3, streak: 4 },
  { id: 3, name: 'Mettre 200 $ de côté', note: 'Objectif de décembre', done: 150, total: 200, streak: 0 },
]

export const WATER = { drunk: 5, goal: 8 }

// Ses playlists Apple Music. Pour en ajouter une: copier le lien et ajouter une ligne.
export const PLAYLISTS = [
  { id: 'hot-holly-baddie', title: 'HOT HOLLY BADDIE', count: 13,
    url: 'https://music.apple.com/ca/playlist/hot-holly-baddie/pl.u-LdbqEpdt2Nm3xPg' },
  { id: 'lord', title: 'LORD', count: 41,
    url: 'https://music.apple.com/ca/playlist/lord/pl.u-AkAmPlyUxELb2eg' },
  { id: 'pka', title: 'pka', count: 69,
    url: 'https://music.apple.com/ca/playlist/pka/pl.u-AkAmPNbFxELb2eg' },
  { id: 'lovaaa', title: 'LOVAAA', count: 12,
    url: 'https://music.apple.com/ca/playlist/lovaaa/pl.u-leyl0JLfMWZ7jGm' },
  { id: 'dekwale', title: 'DEKWALÉ', count: 4,
    url: 'https://music.apple.com/ca/playlist/dekwal%C3%A9/pl.u-Ymb09W0Sg3bWPNB' },
  { id: 'ahb', title: 'AHB', count: 12,
    url: 'https://music.apple.com/ca/playlist/ahb/pl.u-leyl0Y6tMWZ7jGm' },
]

// Celle mise en avant sur la carte lecteur.
export const PLAYLIST = { ...PLAYLISTS[0], at: '1:53', left: '-1:20', progress: 59 }

export const MEALS = [
  { when: 'Matin', what: 'Gruau, banane, beurre d\u2019arachide', tag: 'Rassasiée' },
  { when: 'Midi',  what: 'Restes de poulet et riz', tag: 'Pressée' },
  { when: 'Soir',  what: 'Saumon, patates douces', tag: null, planned: true },
]

export const PROOFS = [
  { text: 'Envoyé le livre à trois personnes sans relire quinze fois.', date: '22 décembre', latest: true },
  { text: 'Dit non à un contrat mal payé.', date: '14 décembre' },
  { text: 'Trente jours de suite sans casser la chaîne.', date: '3 décembre' },
]

export const CYCLE = { day: 14, phase: 'Phase ovulatoire', nextIn: 14, period: [1, 2, 3, 4], fertile: [12, 13, 14, 15, 16], length: 28 }
export const BUDGET = { today: '53,00 $', left: '1 367 $ restants ce mois-ci' }
